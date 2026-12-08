// WhatsApp webhook: https://tutortrust.sg/api/whatsapp
import crypto from "node:crypto";
import { handleWhatsApp, handleStaffEcho } from "../lib/assistant.mjs";
import { readEnv, blobStore, waClient, tgClient, aiClient } from "../lib/services.mjs";

export const config = { path: "/api/whatsapp" };

export default async (req) => {
  const E = readEnv();
  const url = new URL(req.url);

  // Meta's one-time webhook check
  if (req.method === "GET") {
    if (url.searchParams.get("hub.mode") === "subscribe" && E.WA_VERIFY_TOKEN && url.searchParams.get("hub.verify_token") === E.WA_VERIFY_TOKEN)
      return new Response(url.searchParams.get("hub.challenge") || "", { status: 200 });
    return new Response("ok", { status: 200 });
  }
  if (req.method !== "POST") return new Response("method not allowed", { status: 405 });

  const raw = await req.text();
  // Only accept calls that really come from WhatsApp / the partner
  if (E.WA_APP_SECRET) {
    const sig = req.headers.get("x-hub-signature-256") || "";
    const want = "sha256=" + crypto.createHmac("sha256", E.WA_APP_SECRET).update(raw).digest("hex");
    if (sig.length !== want.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want))) return new Response("bad signature", { status: 401 });
  } else if (E.WA_WEBHOOK_KEY) {
    if (url.searchParams.get("key") !== E.WA_WEBHOOK_KEY) return new Response("forbidden", { status: 403 });
  } else {
    return new Response("webhook not configured", { status: 503 });
  }

  let body; try { body = JSON.parse(raw); } catch { return new Response("bad json", { status: 400 }); }
  const deps = { store: blobStore(), wa: waClient(E), tg: tgClient(E), ai: aiClient(E), env: E };
  const values = (body.entry || []).flatMap(e => (e.changes || []).map(c => ({ field: c.field, value: c.value || {} })));
  for (const { field, value } of values) {
    // Staff replied from the WhatsApp Business app on the phone -> pause the assistant in that chat
    for (const echo of value.message_echoes || []) if (echo.to) await handleStaffEcho(deps, echo.to).catch(e => console.error(e));
    if (field && field !== "messages") continue;
    const names = Object.fromEntries((value.contacts || []).map(c => [c.wa_id, c.profile?.name]));
    for (const m of value.messages || []) {
      const text = m.text?.body || m.button?.text || m.interactive?.button_reply?.title || m.interactive?.list_reply?.title || m.image?.caption || m.document?.caption || "";
      try { await handleWhatsApp(deps, { id: m.id, from: m.from, name: names[m.from], type: m.type, text }); }
      catch (e) { console.error("handleWhatsApp", e); }
    }
  }
  return new Response("ok", { status: 200 });
};
