/* POST /api/checkout  {items:[slug], email, name, phone, ref}  →  {url} of a Stripe Checkout page (PayNow + cards) */
import { cfg, json, loadShop, privateFile, stripe } from "../lib/shop.mjs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const c = cfg();
  if (!c.stripeKey || !c.secret) return json({ error: "not_configured" }, 503);
  let body; try { body = await req.json(); } catch (e) { return json({ error: "bad_request" }, 400); }
  const slugs = [...new Set((Array.isArray(body.items) ? body.items : []).map(String))].slice(0, 20);
  if (!slugs.length) return json({ error: "empty_cart" }, 400);
  const products = loadShop();
  const items = slugs.map(s => products.find(p => p.slug === s));
  if (items.some(p => !p)) return json({ error: "unknown_product" }, 400);
  const missing = items.filter(p => !privateFile(p)).map(p => p.slug);
  if (missing.length) return json({ error: "file_missing", missing }, 409);   // site falls back to manual PayNow
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(body.email || "").trim()) ? String(body.email).trim() : undefined;
  const img = u => (!u ? undefined : /^https?:\/\//.test(u) ? u : c.site + (u.startsWith("/") ? u : "/" + u));
  const form = {
    mode: "payment",
    success_url: `${c.site}/shop/thank-you/?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${c.site}/#cart`,
    customer_email: email,
    locale: "auto",
    line_items: Object.fromEntries(items.map((p, i) => [i, {
      quantity: 1,
      price_data: { currency: "sgd", unit_amount: Math.round(Number(p.price) * 100),
        product_data: { name: p.name.slice(0, 250), ...(img(p.image) ? { images: { 0: img(p.image) } } : {}) } },
    }])),
    metadata: { items: slugs.join(",").slice(0, 490), ref: String(body.ref || "").slice(0, 40), name: String(body.name || "").slice(0, 100),
                phone: String(body.phone || "").slice(0, 40) },
    payment_intent_data: { description: "Tutor Trust SG worksheets: " + items.map(p => p.name).join(", ").slice(0, 400) },
  };
  try {
    const s = await stripe(c, "checkout/sessions", { method: "POST", form });
    return json({ url: s.url });
  } catch (e) {
    console.error(e);
    return json({ error: "stripe_error" }, 502);
  }
};
export const config = { path: "/api/checkout" };
