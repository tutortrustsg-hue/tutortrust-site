// Core logic, kept separate from Netlify so it can be tested with fake WhatsApp/Telegram/AI.
// deps: { store, wa, tg, ai, env, now }
//   store: get(key) -> obj|null, set(key, obj), del(key)
//   wa.send(to, text)
//   tg.call(method, params) -> result
//   ai(history, fields) -> { reply, intent, fields, ready_to_confirm, confirmed, handoff, handoff_reason }
import { formatPost, TUTOR_FORM, looksLikeFilledProfile, findCode } from "./format.mjs";
import { areaFromPostal } from "./areas.mjs";

const HOUR = 3600e3;
const fmtPhone = p => String(p).startsWith("tg") ? "Telegram test" : String(p).replace(/^65(\d{8})$/, "+65 $1");
const esc = s => String(s ?? "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

function staffKeyboard(id) {
  return { inline_keyboard: [[{ text: "✅ Post to channel", callback_data: `post:${id}` }, { text: "✏️ Edit", callback_data: `edit:${id}` }, { text: "❌ Reject", callback_data: `reject:${id}` }]] };
}

async function notifyStaff(deps, html, extra = {}) {
  if (!deps.env.TG_STAFF_CHAT) return null;
  return deps.tg.call("sendMessage", { chat_id: deps.env.TG_STAFF_CHAT, text: html, parse_mode: "HTML", disable_web_page_preview: true, ...extra });
}

async function nextCode(deps) {
  const c = (await deps.store.get("counter")) || { n: Number(deps.env.FIRST_CODE || 846) - 1 };
  c.n += 1;
  await deps.store.set("counter", c);
  return `C${c.n}`;
}

// ---------- WhatsApp: one incoming message ----------
export async function handleWhatsApp(deps, msg) {
  const { store, wa, env } = deps;
  const now = deps.now ? deps.now() : Date.now();
  if (msg.id) {
    if (await store.get(`seen:${msg.id}`)) return { skipped: "duplicate" };
    await store.set(`seen:${msg.id}`, { t: now });
  }
  const key = `chat:${msg.from}`;
  const chat = (await store.get(key)) || { history: [], fields: {}, status: "new", created: now };
  if (msg.name) chat.name = msg.name;
  const text = (msg.text || "").trim();
  chat.history.push({ role: "user", text: text || `[${msg.type || "non-text"} message]`, t: now });
  chat.history = chat.history.slice(-30);
  const save = () => store.set(key, chat);
  const reply = async body => { await wa.send(msg.from, body); chat.history.push({ role: "assistant", text: body, t: now }); };
  const who = `${esc(chat.name || "WhatsApp user")} (${fmtPhone(msg.from)})`;

  // Switched off, or a staff member is handling this chat: stay quiet
  if (env.BOT_ENABLED !== "on") { await save(); return { skipped: "bot off" }; }
  if (chat.pausedUntil && chat.pausedUntil > now) { await save(); return { skipped: "staff handling" }; }

  // Voice notes, photos without text, etc.
  if (!text) {
    await reply("Sorry, I can only read text messages 🙏 Could you type your message? A staff member will also see this.");
    await notifyStaff(deps, `🎤 ${who} sent a ${esc(msg.type || "non-text")} message the assistant can't read. Please check WhatsApp.`);
    await save(); return { action: "non-text" };
  }

  // ----- Tutors applying -----
  if (looksLikeFilledProfile(text)) {
    const code = findCode(text) || chat.applyingFor || "(no code given)";
    chat.tutorProfile = text; chat.role = "tutor";
    await reply(`Thank you! We've received your profile for ${code} and will forward it to the client. We'll get back to you if you're selected! 😊`);
    await notifyStaff(deps, `🧑‍🏫 <b>Tutor application for ${esc(code)}</b>\nFrom ${who}\n\n${esc(text).slice(0, 3500)}`);
    chat.applyingFor = null; await save(); return { action: "tutor-profile", code };
  }
  const code = findCode(text);
  const tutorish = code || (chat.role === "tutor" && /apply|interested|keen|assignment|job/i.test(text));
  if (tutorish && chat.status !== "collecting") {
    chat.role = "tutor"; chat.applyingFor = code || chat.applyingFor;
    if (chat.tutorProfile) {
      chat.awaitingReuse = true;
      await reply(`Thanks for applying${code ? ` for ${code}` : ""}! Reply *YES* to send the profile you gave us before, or paste an updated profile.`);
    } else {
      await reply(TUTOR_FORM);
    }
    await save(); return { action: "tutor-form", code };
  }
  if (chat.awaitingReuse && /^\s*(yes|y|ok|okay|sure)\b/i.test(text) && chat.tutorProfile) {
    chat.awaitingReuse = false;
    const c = chat.applyingFor || "(no code given)";
    await reply(`Done! We've sent your profile for ${c} to our team. We'll get back to you if you're selected 😊`);
    await notifyStaff(deps, `🧑‍🏫 <b>Tutor application for ${esc(c)}</b> (saved profile)\nFrom ${who}\n\n${esc(chat.tutorProfile).slice(0, 3500)}`);
    chat.applyingFor = null; await save(); return { action: "tutor-reuse", code: c };
  }

  // ----- Parents (AI) -----
  let out;
  try {
    out = await deps.ai(chat.history, chat.fields);
  } catch (e) {
    await reply("Thanks for reaching out to Tutor Trust SG! 😊 Our team will reply to you shortly.");
    await notifyStaff(deps, `⚠️ Assistant error for ${who}. Please reply on WhatsApp.\n<i>${esc(String(e.message || e)).slice(0, 300)}</i>\n\nLast message: ${esc(text).slice(0, 500)}`);
    chat.pausedUntil = now + 2 * HOUR; await save(); return { action: "ai-error" };
  }
  chat.fields = { ...chat.fields, ...(out.fields || {}) };
  chat.intent = out.intent;

  if (out.intent === "tutor") {
    chat.role = "tutor";
    await reply(out.reply || "Thanks! To apply, please send the assignment code (e.g. C846).");
    await save(); return { action: "tutor-chat" };
  }
  if (out.handoff || out.intent === "existing" || out.intent === "other") {
    await reply(out.reply || "Thanks! I've passed this to our team and they'll get back to you shortly.");
    if (out.intent !== "other" || out.handoff) {
      await notifyStaff(deps, `🙋 <b>Needs a staff reply</b>: ${who}\nReason: ${esc(out.handoff_reason || out.intent)}\n\nLast message: ${esc(text).slice(0, 800)}`,
        { reply_markup: { inline_keyboard: [[{ text: "🙋 I'll take over (pause assistant 24h)", callback_data: `pause:${msg.from}` }]] } });
    }
    chat.pausedUntil = now + 12 * HOUR; chat.status = "handoff";
    await save(); return { action: "handoff" };
  }

  chat.status = "collecting";
  await reply(out.reply);

  if (out.confirmed && !chat.draftId) {
    const id = await nextCode(deps);
    const f = chat.fields;
    const post = formatPost(id, f, { tg: env.TG_APPLY_HANDLE || "@sgtutortrust", wa: env.WA_DISPLAY_NUMBER || "93888700" });
    const draft = { id, wa: msg.from, name: chat.name || "", post, status: "pending", created: now, fields: f };
    const priv = [
      `📝 <b>New request ${id}</b> from ${who}`,
      f.parent_name ? `Parent: ${esc(f.parent_name)}` : "",
      /online/i.test(f.mode || "") ? "Mode: online" : `Postal code: ${esc(f.postal_code || "?")} (${esc(areaFromPostal(f.postal_code) || "area unknown")})${f.nearest_mrt ? `, MRT: ${esc(f.nearest_mrt)}` : ""}`,
      f.tutor_type ? `Tutor type: ${esc(f.tutor_type)}` : "",
      "", "<b>Draft channel post:</b>", `<pre>${esc(post)}</pre>`,
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
    const sent = await notifyStaff(deps, priv, { reply_markup: staffKeyboard(id) });
    draft.staffMsgId = sent && sent.message_id;
    await store.set(`draft:${id}`, draft);
    chat.draftId = id; chat.status = "submitted";
  }
  await save();
  return { action: out.confirmed ? "submitted" : "collecting" };
}

// Staff typed a reply on the WhatsApp Business app (coexistence echo): pause the assistant for that chat
export async function handleStaffEcho(deps, customer, hours = 12) {
  const key = `chat:${customer}`;
  const chat = (await deps.store.get(key)) || { history: [], fields: {}, status: "new" };
  chat.pausedUntil = (deps.now ? deps.now() : Date.now()) + hours * HOUR;
  await deps.store.set(key, chat);
  return { paused: customer };
}

// ---------- Telegram: staff buttons and commands ----------
export async function handleTelegram(deps, update) {
  const { store, tg, env } = deps;
  const now = deps.now ? deps.now() : Date.now();
  const staffChat = String(env.TG_STAFF_CHAT || "");

  if (update.callback_query) {
    const q = update.callback_query;
    const fromChat = String(q.message?.chat?.id || "");
    if (staffChat && fromChat !== staffChat) return tg.call("answerCallbackQuery", { callback_query_id: q.id, text: "Not allowed here." });
    const by = q.from?.first_name || "staff";
    const [act, id] = String(q.data || "").split(":");
    if (act === "pause") {
      await handleStaffEcho(deps, id, 24);
      await tg.call("answerCallbackQuery", { callback_query_id: q.id, text: "Assistant paused for 24h for this chat." });
      return tg.call("editMessageReplyMarkup", { chat_id: fromChat, message_id: q.message.message_id, reply_markup: { inline_keyboard: [[{ text: `🙋 ${by} is handling this`, callback_data: "noop:0" }]] } });
    }
    const draft = await store.get(`draft:${id}`);
    if (!draft) return tg.call("answerCallbackQuery", { callback_query_id: q.id, text: "Draft not found." });
    if (draft.status === "posted") return tg.call("answerCallbackQuery", { callback_query_id: q.id, text: "Already posted." });
    if (act === "post") {
      const posted = await tg.call("sendMessage", { chat_id: env.TG_CHANNEL, text: draft.post, disable_web_page_preview: true });
      draft.status = "posted"; draft.postedBy = by; draft.postedAt = now; draft.channelMsgId = posted && posted.message_id;
      await store.set(`draft:${id}`, draft);
      await tg.call("answerCallbackQuery", { callback_query_id: q.id, text: "Posted ✅" });
      return tg.call("editMessageReplyMarkup", { chat_id: fromChat, message_id: q.message.message_id, reply_markup: { inline_keyboard: [[{ text: `✅ Posted by ${by}`, callback_data: "noop:0" }]] } });
    }
    if (act === "reject") {
      draft.status = "rejected"; await store.set(`draft:${id}`, draft);
      await tg.call("answerCallbackQuery", { callback_query_id: q.id, text: "Rejected. Nothing was posted." });
      return tg.call("editMessageReplyMarkup", { chat_id: fromChat, message_id: q.message.message_id, reply_markup: { inline_keyboard: [[{ text: `❌ Rejected by ${by}`, callback_data: "noop:0" }]] } });
    }
    if (act === "edit") {
      await tg.call("answerCallbackQuery", { callback_query_id: q.id });
      const m = await tg.call("sendMessage", { chat_id: fromChat, text: `✏️ Reply to THIS message with the full corrected post for ${id}. I'll show it back with the Post button.\n\nCurrent text:\n\n${draft.post}`, reply_markup: { force_reply: true, selective: true } });
      draft.editPromptId = m && m.message_id; await store.set(`draft:${id}`, draft);
      return { action: "edit-prompt" };
    }
    return tg.call("answerCallbackQuery", { callback_query_id: q.id });
  }

  const m = update.message || update.channel_post;
  if (!m || !m.text) return { skipped: "no text" };
  const chatId = String(m.chat.id);
  const text = m.text.trim();

  if (/^\/id\b/.test(text)) return tg.call("sendMessage", { chat_id: chatId, text: `This chat's ID is ${chatId}` });
  if (staffChat && chatId !== staffChat) return { skipped: "not staff chat" };

  // Edited post: staff replied to the edit prompt
  if (m.reply_to_message && /Reply to THIS message with the full corrected post for (C\d+)/.test(m.reply_to_message.text || "")) {
    const id = m.reply_to_message.text.match(/for (C\d+)/)[1];
    const draft = await store.get(`draft:${id}`);
    if (!draft) return tg.call("sendMessage", { chat_id: chatId, text: `Draft ${id} not found.` });
    draft.post = text; await store.set(`draft:${id}`, draft);
    return tg.call("sendMessage", { chat_id: chatId, text: `Updated ${id}:\n\n${text}`, reply_markup: staffKeyboard(id) });
  }
  let mm;
  if ((mm = text.match(/^\/setcode\s+C?(\d+)/i))) {
    await store.set("counter", { n: Number(mm[1]) - 1 });
    return tg.call("sendMessage", { chat_id: chatId, text: `OK. The next assignment code will be C${mm[1]}.` });
  }
  if ((mm = text.match(/^\/(pause|resume)\s+\+?(\d[\d\s]+)/i))) {
    let num = mm[2].replace(/\s/g, ""); if (num.length === 8) num = "65" + num;
    const key = `chat:${num}`; const chat = (await store.get(key)) || { history: [], fields: {}, status: "new" };
    chat.pausedUntil = mm[1].toLowerCase() === "pause" ? now + 24 * HOUR : 0; await store.set(key, chat);
    return tg.call("sendMessage", { chat_id: chatId, text: mm[1].toLowerCase() === "pause" ? `Assistant paused for ${fmtPhone(num)} for 24 hours.` : `Assistant resumed for ${fmtPhone(num)}.` });
  }
  if (/^\/help\b/.test(text)) {
    return tg.call("sendMessage", { chat_id: chatId, text: "Commands:\n/setcode 846 – set the next assignment code\n/pause 91234567 – stop the assistant replying to a parent for 24h\n/resume 91234567 – let it reply again\n/id – show this chat's ID" });
  }
  return { skipped: "unhandled" };
}
