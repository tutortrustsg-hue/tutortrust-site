// POST /api/pack-checkout {topics:["percentage","ratio"], email} → {url} of a Stripe or HitPay checkout page.
import { getStore } from "@netlify/blobs";
import { order, createCheckout, createHitpay, provider, validEmail, json } from "../lib/packs.mjs";
export const config = { path: "/api/pack-checkout" };
export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  const p = provider();
  if (!p) return json({ error: "not_ready" }, 503);
  const body = await req.json().catch(() => ({}));
  const o = order(body.topics);
  if (!o) return json({ error: "Choose at least one topic." }, 400);
  if (!validEmail(body.email)) return json({ error: "Please enter your email address, so we can send you the PDFs." }, 400);
  try {
    if (p === "hitpay") return json({ url: (await createHitpay(o, body.email, getStore({ name: "pack-orders", consistency: "strong" }))).url });
    return json({ url: (await createCheckout(o, body.email)).url });
  } catch (e) { console.error(e.message); return json({ error: "checkout_failed" }, 502); }
};
