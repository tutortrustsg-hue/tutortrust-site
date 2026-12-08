// Telegram bot webhook: https://tutortrust.sg/api/telegram (staff approvals and commands, plus test mode)
import { handleTelegram, handleWhatsApp } from "../lib/assistant.mjs";
import { readEnv, blobStore, tgClient, aiClient } from "../lib/services.mjs";

export const config = { path: "/api/telegram" };

export default async (req) => {
  const E = readEnv();
  const url = new URL(req.url);

  // One-time setup: https://tutortrust.sg/api/telegram?setup=<TG_WEBHOOK_SECRET>
  // Connects the bot to this address (the bot token stays in Netlify, nobody has to paste it into a URL).
  if (req.method === "GET") {
    if (!E.TG_WEBHOOK_SECRET || url.searchParams.get("setup") !== E.TG_WEBHOOK_SECRET) return new Response("ok", { status: 200 });
    const tg = tgClient(E);
    if (!E.TG_BOT_TOKEN) return Response.json({ ok: false, problem: "TG_BOT_TOKEN is not set in Netlify yet" });
    const me = await tg.call("getMe", {});
    const hook = await tg.call("setWebhook", { url: `${url.origin}/api/telegram`, secret_token: E.TG_WEBHOOK_SECRET, allowed_updates: ["message", "callback_query", "channel_post"], drop_pending_updates: true });
    return Response.json({ ok: !!hook, bot: me && `@${me.username}`, webhook: hook ? "connected" : "failed", test_mode: E.TEST_MODE === "on", ai_key_set: !!E.ANTHROPIC_API_KEY, staff_chat_set: !!E.TG_STAFF_CHAT, channel: E.TG_CHANNEL || "(not set)" });
  }
  if (req.method !== "POST") return new Response("ok", { status: 200 });
  if (!E.TG_WEBHOOK_SECRET || req.headers.get("x-telegram-bot-api-secret-token") !== E.TG_WEBHOOK_SECRET) return new Response("forbidden", { status: 403 });
  let update; try { update = await req.json(); } catch { return new Response("bad json", { status: 400 }); }

  const tg = tgClient(E), store = blobStore();
  try {
    const m = update.message;
    // TEST MODE: chatting with the bot privately = pretending to be a parent on WhatsApp
    if (m && m.chat?.type === "private" && E.TEST_MODE === "on" && !/^\/id\b/.test(m.text || "")) {
      const allowed = (E.TEST_USERS || "").split(/[\s,]+/).filter(Boolean);
      if (allowed.length && !allowed.includes(String(m.from?.id))) return new Response("ok");
      const from = `tg${m.chat.id}`;
      if (/^\/(start|reset)\b/.test(m.text || "")) {
        await store.del(`chat:${from}`);
        await tg.call("sendMessage", { chat_id: m.chat.id, text: "🧪 Test mode. Pretend you're a parent messaging Tutor Trust SG on WhatsApp. Send /reset anytime to start a new conversation." });
        return new Response("ok");
      }
      const wa = { send: (to, text) => tg.call("sendMessage", { chat_id: m.chat.id, text }) };
      await handleWhatsApp({ store, wa, tg, ai: aiClient(E), env: { ...E, BOT_ENABLED: "on" } },
        { id: `tg-${m.chat.id}-${m.message_id}`, from, name: `${m.from?.first_name || "Tester"} (Telegram test)`, type: m.text ? "text" : "other", text: m.text || m.caption || "" });
      return new Response("ok");
    }
    await handleTelegram({ store, tg, env: E }, update);
  } catch (e) { console.error("telegram", e); }
  return new Response("ok", { status: 200 });
};
