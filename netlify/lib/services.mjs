// Real connections: Netlify Blobs storage, WhatsApp Cloud API (direct or via a partner such as 360dialog), Telegram Bot API, Claude.
import { getStore } from "@netlify/blobs";
import { think } from "./ai.mjs";

const env = k => (globalThis.Netlify?.env?.get?.(k) ?? process.env[k] ?? "");
export const ENV_KEYS = ["BOT_ENABLED", "ANTHROPIC_API_KEY", "AI_MODEL", "WA_API_BASE", "WA_TOKEN", "WA_AUTH_HEADER", "WA_VERIFY_TOKEN",
  "WA_APP_SECRET", "WA_WEBHOOK_KEY", "TG_BOT_TOKEN", "TG_CHANNEL", "TG_STAFF_CHAT", "TG_WEBHOOK_SECRET", "TG_APPLY_HANDLE", "WA_DISPLAY_NUMBER", "FIRST_CODE", "TEST_MODE", "TEST_USERS"];
export const readEnv = () => Object.fromEntries(ENV_KEYS.map(k => [k, env(k)]));

export function blobStore() {
  const s = getStore({ name: "whatsapp-assistant", consistency: "strong" });
  return {
    get: async k => (await s.get(k, { type: "json" })) ?? null,
    set: (k, v) => s.setJSON(k, v),
    del: k => s.delete(k),
  };
}

export function waClient(E, fetchImpl = fetch) {
  // Direct Meta:  WA_API_BASE = https://graph.facebook.com/v23.0/<PHONE_NUMBER_ID>, WA_AUTH_HEADER = Authorization (token sent as "Bearer ...")
  // 360dialog:    WA_API_BASE = https://waba-v2.360dialog.io, WA_AUTH_HEADER = D360-API-KEY
  const header = E.WA_AUTH_HEADER || "Authorization";
  const auth = header.toLowerCase() === "authorization" ? `Bearer ${E.WA_TOKEN}` : E.WA_TOKEN;
  return {
    async send(to, body) {
      const r = await fetchImpl(`${E.WA_API_BASE.replace(/\/$/, "")}/messages`, {
        method: "POST", headers: { "content-type": "application/json", [header]: auth },
        body: JSON.stringify({ messaging_product: "whatsapp", recipient_type: "individual", to, type: "text", text: { body: String(body).slice(0, 4000), preview_url: false } }),
      });
      if (!r.ok) throw new Error(`WhatsApp send ${r.status}: ${(await r.text()).slice(0, 200)}`);
      return r.json();
    },
  };
}

export function tgClient(E, fetchImpl = fetch) {
  return {
    async call(method, params) {
      if (!E.TG_BOT_TOKEN) return null;
      const r = await fetchImpl(`https://api.telegram.org/bot${E.TG_BOT_TOKEN}/${method}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(params) });
      const j = await r.json().catch(() => ({}));
      if (!j.ok) console.error("Telegram", method, j.description);
      return j.result ?? null;
    },
  };
}

export function aiClient(E) {
  return (history, fields) => think({ history, fields, apiKey: E.ANTHROPIC_API_KEY, model: E.AI_MODEL || "claude-haiku-5-5" });
}
