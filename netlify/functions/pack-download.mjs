// GET /api/pack-download?s=cs_...&t=percentage (or sci_light, eng_vocab, ...) → the PDF, only for a paid session that bought that topic (12 months).
import { paidOrder, decryptPack, TOPICS, seriesOf } from "../lib/packs.mjs";
export const config = { path: "/api/pack-download" };
const page = (msg, status) => new Response(`<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Tutor Trust SG Power Pack</title><body style="font-family:Arial,sans-serif;max-width:520px;margin:60px auto;padding:0 20px;color:#1d2b53"><h1 style="font-size:22px">Tutor Trust SG Power Pack</h1><p>${msg}</p><p><a href="https://tutortrust.sg/power-packs/">Back to the Power Packs</a> · WhatsApp us if you need help.</p></body>`, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
export default async (req) => {
  const q = new URL(req.url).searchParams, id = q.get("s"), t = q.get("t");
  if (!TOPICS[t]) return page("That topic doesn't exist.", 404);
  try {
    const o = await paidOrder(id);
    if (!o || !o.paid) return page("We couldn't find a paid order for this link.", 403);
    if (!o.files.includes(t)) return page("This order doesn't include that topic.", 403);
    if (Date.now() / 1000 - o.session.created > 366 * 86400) return page("This download link has expired. WhatsApp us and we'll send a new one.", 410);
    const pdf = await decryptPack(t);
    return new Response(pdf, { headers: { "content-type": "application/pdf", "content-disposition": `attachment; filename="${seriesOf(t).name} - ${TOPICS[t]}.pdf"`, "cache-control": "private, no-store" } });
  } catch (e) { console.error(e.message); return page("Something went wrong. Please try again in a minute.", 500); }
};
