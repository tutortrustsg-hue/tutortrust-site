// POST /api/stripe-webhook (Stripe → events checkout.session.completed and checkout.session.async_payment_succeeded).
// Checks Stripe's signature, then emails the buyer their download links once per paid session.
import { getStore } from "@netlify/blobs";
import { verifyStripe, paidOrder, fulfil, env, json } from "../lib/packs.mjs";
export const config = { path: "/api/stripe-webhook" };
export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  const raw = await req.text();
  if (!verifyStripe(raw, req.headers.get("stripe-signature"), env("STRIPE_WEBHOOK_SECRET"))) return json({ error: "bad signature" }, 400);
  const ev = JSON.parse(raw);
  if (!["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(ev.type)) return json({ ignored: ev.type });
  const id = ev.data?.object?.id;
  try {
    const o = await paidOrder(id);               // re-read from Stripe rather than trusting the event body
    if (!o || !o.paid) return json({ waiting: true });
    const r = await fulfil(getStore({ name: "pack-orders", consistency: "strong" }), o, id);
    return json(r);
  } catch (e) { console.error("webhook", e.message); return json({ error: "retry" }, 500); }   // 500 makes Stripe retry
};
