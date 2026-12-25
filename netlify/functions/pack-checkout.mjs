// POST /api/pack-checkout {topics:["percentage","ratio"]} → {url} of a Stripe Checkout page for those Power Packs.
import { order, createCheckout, env, json } from "../lib/packs.mjs";
export const config = { path: "/api/pack-checkout" };
export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  if (!env("STRIPE_SECRET_KEY")) return json({ error: "not_ready" }, 503);
  const body = await req.json().catch(() => ({}));
  const o = order(body.topics);
  if (!o) return json({ error: "Choose at least one topic." }, 400);
  try { const s = await createCheckout(o); return json({ url: s.url }); }
  catch (e) { console.error(e.message); return json({ error: "checkout_failed" }, 502); }
};
