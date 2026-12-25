// POST /api/hitpay-webhook (HitPay → event payment_request.completed). Checks the Hitpay-Signature,
// re-reads the payment request from HitPay, then emails the buyer their download links once.
import { getStore } from "@netlify/blobs";
import { verifyHitpay, paidOrder, fulfil, env, json } from "../lib/packs.mjs";
export const config = { path: "/api/hitpay-webhook" };
export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  const raw = await req.text();
  if (!verifyHitpay(raw, req.headers.get("hitpay-signature"), env("HITPAY_WEBHOOK_SALT"))) return json({ error: "bad signature" }, 401);
  let ev = {}; try { ev = JSON.parse(raw); } catch { return json({ error: "bad body" }, 400); }
  if (!ev.id || ev.status !== "completed") return json({ ignored: ev.status || "no status" });
  const key = "hp_" + ev.id;
  try {
    const o = await paidOrder(key);
    if (!o || !o.paid) return json({ waiting: true });
    return json(await fulfil(getStore({ name: "pack-orders", consistency: "strong" }), o, key));
  } catch (e) { console.error("hitpay webhook", e.message); return json({ error: "retry" }, 500); }
};
