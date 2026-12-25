// GET /api/pack-order?s=cs_... → {paid, email, files:[{t,name,url}]} for the thank-you page.
// If the webhook has not emailed the buyer yet, this sends the email too (once).
import { getStore } from "@netlify/blobs";
import { paidOrder, fulfil, downloadUrl, TOPICS, env, json } from "../lib/packs.mjs";
export const config = { path: "/api/pack-order" };
export default async (req) => {
  if (!env("STRIPE_SECRET_KEY")) return json({ error: "not_ready" }, 503);
  const id = new URL(req.url).searchParams.get("s");
  try {
    const o = await paidOrder(id);
    if (!o) return json({ error: "not found" }, 404);
    if (!o.paid) return json({ paid: false });
    let mail = {};
    try { mail = await fulfil(getStore({ name: "pack-orders", consistency: "strong" }), o, id); } catch (e) { console.error("email", e.message); mail = { error: "email_failed" }; }
    return json({ paid: true, email: o.email, emailed: !!(mail.sent || mail.already), files: o.files.map(t => ({ t, name: TOPICS[t], url: downloadUrl(id, t) })) });
  } catch (e) { console.error(e.message); return json({ error: "lookup_failed" }, 502); }
};
