/* POST /api/stripe-webhook – Stripe tells us a payment succeeded → email the download links */
import { cfg, json, loadShop, downloadLinks, sendDownloadEmail, verifyStripeSignature } from "../lib/shop.mjs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const c = cfg();
  if (!c.webhookSecret || !c.resendKey || !c.secret) return json({ error: "not_configured" }, 503);
  const raw = await req.text();
  if (!verifyStripeSignature(raw, req.headers.get("stripe-signature"), c.webhookSecret)) return json({ error: "bad_signature" }, 400);
  const event = JSON.parse(raw);
  const handled = ["checkout.session.completed", "checkout.session.async_payment_succeeded"];
  if (!handled.includes(event.type)) return json({ received: true });
  const session = event.data?.object || {};
  if (session.payment_status !== "paid") return json({ received: true, waiting: session.payment_status });
  try {
    const links = downloadLinks(session, loadShop(), c);
    if (!links.items.length) throw new Error("no items in session " + session.id);
    const to = await sendDownloadEmail(c, session, links);
    console.log(`Sent ${links.items.length} download link(s) for ${session.id} to ${to}`);
    return json({ received: true, emailed: true });
  } catch (e) {
    console.error(e);
    return json({ error: "email_failed" }, 500);   // Stripe retries; the email is de-duplicated
  }
};
export const config = { path: "/api/stripe-webhook" };
