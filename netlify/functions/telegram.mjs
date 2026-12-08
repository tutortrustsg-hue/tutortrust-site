// Telegram bot webhook: https://tutortrust.sg/api/telegram (staff approvals and commands)
import { handleTelegram } from "../lib/assistant.mjs";
import { readEnv, blobStore, tgClient } from "../lib/services.mjs";

export const config = { path: "/api/telegram" };

export default async (req) => {
  const E = readEnv();
  if (req.method !== "POST") return new Response("ok", { status: 200 });
  if (!E.TG_WEBHOOK_SECRET || req.headers.get("x-telegram-bot-api-secret-token") !== E.TG_WEBHOOK_SECRET) return new Response("forbidden", { status: 403 });
  let update; try { update = await req.json(); } catch { return new Response("bad json", { status: 400 }); }
  try { await handleTelegram({ store: blobStore(), tg: tgClient(E), env: E }, update); }
  catch (e) { console.error("handleTelegram", e); }
  return new Response("ok", { status: 200 });
};
