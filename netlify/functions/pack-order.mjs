// GET /api/pack-order?s=cs_... (Stripe) or ?pp=<token> (HitPay) → {paid, email, files:[{t,name,url}]} for the thank-you page.
// If the webhook has not emailed the buyer yet, this sends the email too (once).
import { getStore } from "@netlify/blobs";
import { paidOrder, fulfil, downloadUrl, hitpayIdFor, provider, TOPICS, json } from "../lib/packs.mjs";
export const config = { path: "/api/pack-order" };
export default async (req) => {
  if (!provider()) return json({ error: "not_ready" }, 503);
  const q = new URL(req.url).searchParams, store = getStore({ name: "pack-orders", consistency: "strong" });
  try {
    let id = q.get("s");
    if (q.get("pp")) { const hp = await hitpayIdFor(store, q.get("pp")); if (!hp) return json({ error: "not found" }, 404); id = "hp_" + hp; }
    const o = await paidOrder(id);
    if (!o) return json({ error: "not found" }, 404);
    if (!o.paid) return json({ paid: false });
    let mail = {};
    try { mail = await fulfil(store, o, id); } catch (e) { console.error("email", e.message); mail = { error: "email_failed" }; }
    return json({ paid: true, email: o.email, emailed: !!(mail.sent || mail.already), files: o.files.map(t => ({ t, name: TOPICS[t], url: downloadUrl(id, t) })) });
  } catch (e) { console.error(e.message); return json({ error: "lookup_failed" }, 502); }
};
