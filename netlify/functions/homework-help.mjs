// Photo homework helper: https://tutortrust.sg/api/homework-help
// A student uploads a photo of one question. Claude reads it and writes a short, MOE-aligned
// step-by-step explanation; ElevenLabs reads each step aloud. The page plays the steps like a video.
// The photo is not stored: it is sent to the AI provider once and then discarded.
//
// Environment variables (Netlify → Site configuration → Environment variables):
//   ANTHROPIC_API_KEY    required. Claude API key from console.anthropic.com
//   ELEVENLABS_API_KEY   optional. Without it the explanation is shown with captions only
//   ELEVENLABS_VOICE_ID  optional. Defaults to a warm premade voice
//   CLAUDE_MODEL         optional. Defaults to claude-sonnet-5-5
//   HW_DAILY_CAP         optional. Explanations for the whole site per day (default 1, for the pilot)
//   HW_PER_VISITOR       optional. Explanations per visitor per day (default 3)
//   HW_MAX_CHARS         optional. Most characters of narration per explanation (default 480)
import { getStore } from "@netlify/blobs";
import { createHash } from "node:crypto";
import { SYSTEM, parseReply } from "../lib/homework.mjs";

export const config = { path: "/api/homework-help" };

const env = k => (globalThis.Netlify?.env?.get?.(k) ?? process.env[k] ?? "");
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const sgDate = () => new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);

async function solve(image, mediaType, maxChars) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": env("ANTHROPIC_API_KEY").trim(), "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: env("CLAUDE_MODEL") || "claude-sonnet-5-5", max_tokens: 1500, system: SYSTEM(maxChars),
      messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: mediaType, data: image } }, { type: "text", text: "Please explain this question step by step." }] }] }),
  });
  if (!r.ok) { let t = ""; try { t = (await r.json())?.error?.message || ""; } catch (e) {} throw new Error(`ai ${r.status} ${t}`.slice(0, 160)); }
  const j = await r.json();
  return parseReply((j.content || []).filter(c => c.type === "text").map(c => c.text).join(""));
}

async function speak(text) {
  const key = env("ELEVENLABS_API_KEY").trim(); if (!key || !text) return "";
  const voice = env("ELEVENLABS_VOICE_ID") || "21m00Tcm4TlvDq8ikWAM";
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_64`, {
    method: "POST", headers: { "xi-api-key": key, "content-type": "application/json", accept: "audio/mpeg" },
    body: JSON.stringify({ text, model_id: "eleven_flash_v2_5", voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.2, use_speaker_boost: true } }),
  });
  if (!r.ok) return "";
  return "data:audio/mpeg;base64," + Buffer.from(await r.arrayBuffer()).toString("base64");
}

export default async (req, context) => {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  if (!env("ANTHROPIC_API_KEY")) return json({ error: "not_ready" }, 503);
  let body; try { body = await req.json(); } catch (e) { return json({ error: "bad_request" }, 400); }
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(body.image || ""));
  if (!m || m[2].length > 5_000_000) return json({ error: "bad_image" }, 400);

  // limits: per visitor per day, and for the whole site per day
  const store = getStore({ name: "homework-help", consistency: "strong" });
  const day = sgDate(), ip = context?.ip || req.headers.get("x-nf-client-connection-ip") || "unknown";
  const who = createHash("sha256").update(ip + day).digest("hex").slice(0, 24);
  const per = +(env("HW_PER_VISITOR") || 3), cap = +(env("HW_DAILY_CAP") || 1);
  const [mine, all] = await Promise.all([store.get(`v:${day}:${who}`, { type: "json" }), store.get(`d:${day}`, { type: "json" })]);
  if ((mine?.n || 0) >= per) return json({ error: "limit_visitor" }, 429);
  if ((all?.n || 0) >= cap) return json({ error: "limit_site" }, 429);

  let out;
  try { out = await solve(m[2], m[1], +(env("HW_MAX_CHARS") || 480)); } catch (e) { console.log("homework-help", e.message); return json({ error: "ai_failed", detail: e.message }, 502); }
  // count the attempt once the AI has answered (a failed call does not use up a turn)
  await Promise.all([store.setJSON(`v:${day}:${who}`, { n: (mine?.n || 0) + 1 }), store.setJSON(`d:${day}`, { n: (all?.n || 0) + 1 })]);
  if (!out) return json({ error: "ai_failed", detail: "unreadable reply" }, 502);
  if (out.error) return json(out, 200);
  const audio = await Promise.all(out.steps.map(st => speak(st.say).catch(() => "")));
  out.steps.forEach((st, i) => { st.audio = audio[i]; });
  return json(out);
};
