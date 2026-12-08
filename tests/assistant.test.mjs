// Simulated conversations for the WhatsApp assistant (no real WhatsApp, Telegram or AI calls).
import assert from "node:assert/strict";
import { handleWhatsApp, handleStaffEcho, handleTelegram } from "../netlify/lib/assistant.mjs";
import { formatPost, looksLikeFilledProfile, findCode, TUTOR_FORM } from "../netlify/lib/format.mjs";
import { areaFromPostal } from "../netlify/lib/areas.mjs";
import { systemPrompt, think } from "../netlify/lib/ai.mjs";

function harness(aiScript = []) {
  const db = new Map(), sent = [], tgCalls = [];
  let msgId = 100, clock = Date.parse("2026-12-08T15:00:00Z");
  const deps = {
    store: { get: async k => (db.has(k) ? structuredClone(db.get(k)) : null), set: async (k, v) => db.set(k, structuredClone(v)), del: async k => db.delete(k) },
    wa: { send: async (to, text) => sent.push({ to, text }) },
    tg: { call: async (method, params) => { tgCalls.push({ method, params }); return { message_id: ++msgId }; } },
    ai: async (history, fields) => { const next = aiScript.shift(); if (!next) throw new Error("no scripted AI reply"); return typeof next === "function" ? next(history, fields) : next; },
    env: { BOT_ENABLED: "on", TG_STAFF_CHAT: "-100777", TG_CHANNEL: "@TutorTrustJobs", FIRST_CODE: "846" },
    now: () => clock,
  };
  return { deps, db, sent, tgCalls, advance: ms => (clock += ms) };
}
let n = 0; const id = () => `wamid.${++n}`;
const ok = (name, fn) => fn().then(() => console.log("✓", name)).catch(e => { console.error("✗", name, "\n ", e); process.exitCode = 1; });

// ---------- pure helpers ----------
await ok("area from postal code", async () => {
  assert.equal(areaFromPostal("512526"), "Tampines / Pasir Ris");
  assert.equal(areaFromPostal("820123"), "Punggol");
  assert.equal(areaFromPostal("5125"), null);
});
await ok("post format: home lessons show area + MRT only, never the postal code", async () => {
  const p = formatPost("C846", { level: "Sec 2 G3", subjects: "Math", mode: "home", postal_code: "512526", nearest_mrt: "Pasir Ris MRT", budget: "$40-50 per hour",
    duration: "1.5 hours", lessons_per_week: "1", schedule: "Friday 4-5:30pm or Wednesday 4:30-6pm", remarks: ["To cover Sec 2 Maths and strengthen Sec 1 foundation"] });
  assert.match(p, /^#C846 Sec 2 G3 Math \$40-50\/h\nLocation: Tampines \/ Pasir Ris area \(near Pasir Ris MRT\)\nDuration: 1\.5h\nLessons per week: 1x\nTutoring days: Friday/);
  assert.ok(!p.includes("512526"));
  assert.match(p, /\*50% of first month fees goes to agency\n\nText assignment code to @sgtutortrust or Whatsapp 93888700 to apply!$/);
});
await ok("post format: online lessons", async () => {
  const p = formatPost("C847", { level: "Sec 2", subjects: "Geography", mode: "online", budget: "30-45", duration: "1.5h", lessons_per_week: "1", schedule: "Wednesday or Saturday", tutor_preference: "Prefer part-time tutors" });
  assert.match(p, /^#C847 Sec 2 Geography \$30-45\/h\nONLINE\nDuration: 1\.5h/);
  assert.match(p, /Remarks:\n- Prefer part-time tutors/);
});
await ok("assignment code and filled profile detection", async () => {
  assert.equal(findCode("Hi, keen on #C845-D"), "C845-D");
  assert.equal(findCode("apply c846 pls"), "C846");
  assert.equal(findCode("I live at blk 512"), null);
  assert.equal(looksLikeFilledProfile(TUTOR_FORM), false, "blank form is not a filled profile");
  const filled = TUTOR_FORM.replace(/\*Name:\* ?/, "*Name:* Alex").replace(/\*Contact no\.:\* ?/, "*Contact no.:* 91234567")
    .replace(/\*Highest Qualification:\* ?/, "*Highest Qualification:* Degree").replace(/\*Tutor Type \(FT\/PT\/Ex-\/current MOE\):\* ?/, "*Tutor Type (FT/PT/Ex-/current MOE):* PT");
  assert.equal(looksLikeFilledProfile(filled), true);
});
await ok("system prompt includes live rates and the $0 agency fee", async () => {
  const s = systemPrompt(new Date("2026-12-08T03:00:00Z"));
  assert.match(s, /Upper Primary \(P5–P6 \/ PSLE\): part-time \$30-40/);
  assert.match(s, /\$0 agency fee/);
});
await ok("AI call: sends a well-formed request and reads the tool result", async () => {
  let req;
  const fake = async (url, init) => { req = { url, ...init, body: JSON.parse(init.body) }; return { ok: true, json: async () => ({ content: [{ type: "tool_use", name: "respond", input: { reply: "Hi!", intent: "parent", fields: {}, ready_to_confirm: false, confirmed: false, handoff: false } }] }) }; };
  const out = await think({ history: [{ role: "assistant", text: "earlier" }, { role: "user", text: "Hi need tutor" }, { role: "user", text: "P5 maths" }], fields: { level: "P5" }, apiKey: "k", fetchImpl: fake });
  assert.equal(out.reply, "Hi!");
  assert.equal(req.body.model, "claude-haiku-5-5");
  assert.equal(req.body.tool_choice.name, "respond");
  assert.equal(req.body.messages[0].role, "user", "must start with the user");
  assert.equal(req.body.messages.length, 1, "consecutive user turns merged");
  assert.match(req.body.messages[0].content, /P5 maths[\s\S]*Details recorded so far/);
});

// ---------- whole conversations ----------
const parent = "6591234567";
await ok("parent: full enquiry -> confirm -> draft to staff -> staff posts to channel", async () => {
  const h = harness([
    { reply: "Hi! I'm Tutor Trust SG's assistant 😊 Which level and subject?", intent: "parent", fields: {}, ready_to_confirm: false, confirmed: false, handoff: false },
    { reply: "Home or online?", intent: "parent", fields: { level: "P5", subjects: "Maths" }, ready_to_confirm: false, confirmed: false, handoff: false },
    { reply: "Summary... reply YES to confirm", intent: "parent", fields: { mode: "home", postal_code: "520123", nearest_mrt: "Tampines", budget: "$40-50", duration: "1.5h", lessons_per_week: "1", schedule: "Sat morning", remarks: ["Weak in problem sums"], parent_name: "Mrs Tan" }, ready_to_confirm: true, confirmed: false, handoff: false },
    { reply: "Thank you! We usually send tutor profiles within 24 hours.", intent: "parent", fields: {}, ready_to_confirm: false, confirmed: true, handoff: false },
  ]);
  await handleWhatsApp(h.deps, { id: id(), from: parent, name: "Mrs Tan", type: "text", text: "Hi, looking for a tutor" });
  await handleWhatsApp(h.deps, { id: id(), from: parent, type: "text", text: "P5 maths" });
  await handleWhatsApp(h.deps, { id: id(), from: parent, type: "text", text: "home, 520123, near Tampines MRT, $40-50, 1.5h once a week sat morning, weak in problem sums" });
  assert.equal(h.tgCalls.length, 0, "nothing sent to staff before confirmation");
  await handleWhatsApp(h.deps, { id: id(), from: parent, type: "text", text: "Yes correct" });
  assert.equal(h.sent.length, 4);
  const draftMsg = h.tgCalls.find(c => c.method === "sendMessage");
  assert.equal(draftMsg.params.chat_id, "-100777");
  assert.match(draftMsg.params.text, /New request C846/);
  assert.match(draftMsg.params.text, /Postal code: 520123/, "staff see the postal code");
  assert.match(draftMsg.params.text, /#C846 P5 Maths \$40-50\/h\nLocation: Tampines \/ Pasir Ris area \(near Tampines MRT\)/);
  const draft = h.db.get("draft:C846");
  assert.ok(!draft.post.includes("520123"), "public post has no postal code");
  // staff taps Post
  await handleTelegram(h.deps, { callback_query: { id: "cb1", data: "post:C846", from: { first_name: "Amy" }, message: { message_id: draftMsg.params ? 101 : 0, chat: { id: -100777 } } } });
  const channel = h.tgCalls.find(c => c.method === "sendMessage" && c.params.chat_id === "@TutorTrustJobs");
  assert.ok(channel, "posted to channel");
  assert.equal(channel.params.text, draft.post);
  assert.equal(h.db.get("draft:C846").status, "posted");
  // double tap does not double post
  await handleTelegram(h.deps, { callback_query: { id: "cb2", data: "post:C846", from: { first_name: "Amy" }, message: { message_id: 101, chat: { id: -100777 } } } });
  assert.equal(h.tgCalls.filter(c => c.params?.chat_id === "@TutorTrustJobs").length, 1);
  // a second confirmation from the same parent does not create another draft
});
await ok("parent: duplicate WhatsApp delivery is ignored", async () => {
  const h = harness([{ reply: "Hi!", intent: "parent", fields: {}, ready_to_confirm: false, confirmed: false, handoff: false }]);
  const m = { id: "wamid.same", from: parent, type: "text", text: "hello" };
  await handleWhatsApp(h.deps, m); const r = await handleWhatsApp(h.deps, m);
  assert.equal(r.skipped, "duplicate"); assert.equal(h.sent.length, 1);
});
await ok("staff replying from the WhatsApp app pauses the assistant in that chat", async () => {
  const h = harness([{ reply: "x", intent: "parent", fields: {}, ready_to_confirm: false, confirmed: false, handoff: false }]);
  await handleStaffEcho(h.deps, parent);
  const r = await handleWhatsApp(h.deps, { id: id(), from: parent, type: "text", text: "ok thanks" });
  assert.equal(r.skipped, "staff handling"); assert.equal(h.sent.length, 0);
  h.advance(13 * 3600e3);
  await handleWhatsApp(h.deps, { id: id(), from: parent, type: "text", text: "hi again" });
  assert.equal(h.sent.length, 1, "replies again after the pause ends");
});
await ok("existing client / complaint -> handoff to staff, assistant goes quiet", async () => {
  const h = harness([{ reply: "Thanks, I've passed this to our team.", intent: "existing", fields: {}, ready_to_confirm: false, confirmed: false, handoff: true, handoff_reason: "Payment question" }]);
  await handleWhatsApp(h.deps, { id: id(), from: parent, type: "text", text: "Hi, the tutor didn't turn up today, can I get a refund?" });
  const note = h.tgCalls.find(c => c.method === "sendMessage");
  assert.match(note.params.text, /Needs a staff reply/); assert.match(note.params.text, /Payment question/);
  const r = await handleWhatsApp(h.deps, { id: id(), from: parent, type: "text", text: "hello?" });
  assert.equal(r.skipped, "staff handling");
});
await ok("tutor: code -> blank form -> filled profile forwarded to staff -> next time reuses saved profile", async () => {
  const tutor = "6588887777";
  const h = harness([]);
  await handleWhatsApp(h.deps, { id: id(), from: tutor, type: "text", text: "Hi keen on C846" });
  assert.equal(h.sent[0].text, TUTOR_FORM);
  const filled = TUTOR_FORM.replace(/\*Name:\* ?/, "*Name:* Alex").replace(/\*Contact no\.:\* ?/, "*Contact no.:* 88887777")
    .replace(/\*Highest Qualification:\* ?/, "*Highest Qualification:* Degree").replace(/\*Tutor Type \(FT\/PT\/Ex-\/current MOE\):\* ?/, "*Tutor Type (FT/PT/Ex-/current MOE):* PT");
  await handleWhatsApp(h.deps, { id: id(), from: tutor, type: "text", text: filled });
  assert.match(h.sent[1].text, /received your profile for C846/);
  const app = h.tgCalls.find(c => c.method === "sendMessage");
  assert.match(app.params.text, /Tutor application for C846/); assert.match(app.params.text, /Alex/);
  await handleWhatsApp(h.deps, { id: id(), from: tutor, type: "text", text: "Applying for C850 too" });
  assert.match(h.sent[2].text, /Reply \*YES\* to send the profile/);
  await handleWhatsApp(h.deps, { id: id(), from: tutor, type: "text", text: "yes" });
  assert.match(h.sent[3].text, /sent your profile for C850/);
  assert.equal(h.tgCalls.filter(c => /Tutor application for C850/.test(c.params?.text || "")).length, 1);
});
await ok("voice note -> asks for text and alerts staff", async () => {
  const h = harness([]);
  await handleWhatsApp(h.deps, { id: id(), from: parent, type: "audio", text: "" });
  assert.match(h.sent[0].text, /only read text/); assert.match(h.tgCalls[0].params.text, /audio/);
});
await ok("AI failure -> polite holding reply + staff alert, no crash", async () => {
  const h = harness([() => { throw new Error("timeout"); }]);
  const r = await handleWhatsApp(h.deps, { id: id(), from: parent, type: "text", text: "need tutor" });
  assert.equal(r.action, "ai-error"); assert.match(h.sent[0].text, /team will reply/); assert.match(h.tgCalls[0].params.text, /Assistant error/);
});
await ok("switched off (BOT_ENABLED not 'on') -> never replies", async () => {
  const h = harness([]); h.deps.env.BOT_ENABLED = "";
  const r = await handleWhatsApp(h.deps, { id: id(), from: parent, type: "text", text: "hi" });
  assert.equal(r.skipped, "bot off"); assert.equal(h.sent.length, 0);
});
await ok("staff: edit a draft, then post the edited version; reject; setcode; only staff chat allowed", async () => {
  const h = harness([]);
  await h.deps.store.set("draft:C900", { id: "C900", post: "#C900 old", status: "pending" });
  await handleTelegram(h.deps, { callback_query: { id: "e", data: "edit:C900", from: { first_name: "Amy" }, message: { message_id: 5, chat: { id: -100777 } } } });
  const prompt = h.tgCalls.find(c => c.method === "sendMessage");
  await handleTelegram(h.deps, { message: { chat: { id: -100777 }, text: "#C900 new text", reply_to_message: { text: prompt.params.text } } });
  assert.equal(h.db.get("draft:C900").post, "#C900 new text");
  await handleTelegram(h.deps, { callback_query: { id: "p", data: "post:C900", from: { first_name: "Amy" }, message: { message_id: 6, chat: { id: -100777 } } } });
  assert.equal(h.tgCalls.find(c => c.params?.chat_id === "@TutorTrustJobs").params.text, "#C900 new text");
  await h.deps.store.set("draft:C901", { id: "C901", post: "x", status: "pending" });
  await handleTelegram(h.deps, { callback_query: { id: "r", data: "reject:C901", from: { first_name: "Amy" }, message: { message_id: 7, chat: { id: -100777 } } } });
  assert.equal(h.db.get("draft:C901").status, "rejected");
  await handleTelegram(h.deps, { message: { chat: { id: -100777 }, text: "/setcode 900" } });
  assert.equal(h.db.get("counter").n, 899);
  const before = h.tgCalls.length;
  await handleTelegram(h.deps, { callback_query: { id: "x", data: "post:C901", from: { first_name: "Eve" }, message: { message_id: 8, chat: { id: 12345 } } } });
  assert.equal(h.tgCalls.filter(c => c.params?.chat_id === "@TutorTrustJobs").length, 1, "other chats cannot post");
  assert.ok(h.tgCalls.length > before);
});
