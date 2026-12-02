/* GET /api/order?session_id=cs_… – used by the thank-you page to show download buttons straight away */
import { cfg, json, loadShop, downloadLinks, stripe } from "../lib/shop.mjs";

export default async (req) => {
  const c = cfg();
  if (!c.stripeKey || !c.secret) return json({ error: "not_configured" }, 503);
  const id = new URL(req.url).searchParams.get("session_id") || "";
  if (!/^cs_[A-Za-z0-9_]+$/.test(id)) return json({ error: "bad_request" }, 400);
  let s;
  try { s = await stripe(c, "checkout/sessions/" + encodeURIComponent(id)); } catch (e) { return json({ error: "not_found" }, 404); }
  if (s.payment_status !== "paid") return json({ paid: false, status: s.payment_status });
  const age = Date.now() / 1000 - (s.created || 0);
  if (age > c.days * 86400) return json({ paid: true, expired: true });
  const links = downloadLinks(s, loadShop(), c, s.created);    // same expiry as the email
  return json({ paid: true, email: s.customer_details?.email || s.customer_email || "", expires: links.expires,
    items: links.items.map(i => ({ name: i.name, url: i.url })) });
};
export const config = { path: "/api/order" };
