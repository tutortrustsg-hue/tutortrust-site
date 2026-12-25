// PSLE Maths Power Pack shop: catalogue, prices, Stripe calls, the purchase email and file decryption.
// Paid PDFs live encrypted in netlify/packs/<slug>.enc (AES-256-GCM: 12-byte IV, 16-byte tag, then ciphertext),
// so the public GitHub repo never holds a readable copy. They are decrypted only for a paid Stripe session.
//
// Environment variables (Netlify → Site configuration → Environment variables):
//   STRIPE_SECRET_KEY      sk_live_... (or sk_test_... while testing)
//   STRIPE_WEBHOOK_SECRET  whsec_... from the Stripe webhook for https://tutortrust.sg/api/stripe-webhook
//   PACK_KEY               base64 key that decrypts the packs (given to the owner as a file, never in the repo)
//   RESEND_API_KEY         re_... for sending the download email (domain tutortrust.sg verified in Resend)
//   PACK_EMAIL_FROM        optional, default "Tutor Trust SG <packs@tutortrust.sg>"
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const SITE = "https://tutortrust.sg";
export const TOPICS = {
  fractions: "Fractions", percentage: "Percentage", ratio: "Ratio",
  speed: "Speed", algebra: "Algebra", circles: "Circles",
};
export const PAID = ["percentage", "ratio", "speed", "algebra", "circles"];   // Fractions is the free pack
// price in cents by how many paid topics are chosen; all 5 paid topics = the full 6-topic pack (Fractions included)
export const PRICE = { 1: 790, 2: 1490, 3: 1790, 4: 2490, 5: 2900 };

export const env = k => (globalThis.Netlify?.env?.get?.(k) ?? process.env[k] ?? "");
export const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

/* The topics a buyer gets for a list of chosen paid topics. */
export function order(topics) {
  const pick = [...new Set((topics || []).map(String).filter(t => PAID.includes(t)))].sort((a, b) => PAID.indexOf(a) - PAID.indexOf(b));
  if (!pick.length) return null;
  const all = pick.length === PAID.length;
  const files = all ? Object.keys(TOPICS) : pick;
  return { pick, files, all, amount: PRICE[pick.length], name: all ? "PSLE Maths Power Pack: all 6 topics" : `PSLE Maths Power Pack: ${pick.map(t => TOPICS[t]).join(", ")}` };
}

async function stripe(method, pathname, form) {
  const key = env("STRIPE_SECRET_KEY");
  const r = await fetch("https://api.stripe.com/v1" + pathname, {
    method, headers: { authorization: `Bearer ${key}`, "content-type": "application/x-www-form-urlencoded" },
    body: form ? new URLSearchParams(form).toString() : undefined,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`stripe ${r.status}: ${data?.error?.message || "error"}`);
  return data;
}

export function createCheckout(o) {
  return stripe("POST", "/checkout/sessions", {
    mode: "payment",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "sgd",
    "line_items[0][price_data][unit_amount]": String(o.amount),
    "line_items[0][price_data][product_data][name]": o.name,
    "line_items[0][price_data][product_data][description]": `${o.files.length} PDF${o.files.length > 1 ? "s" : ""}, 100 questions each with worked solutions. Emailed to you after payment.`,
    "metadata[kind]": "powerpack",
    "metadata[topics]": o.files.join(","),
    "payment_intent_data[description]": o.name,
    allow_promotion_codes: "true",
    success_url: `${SITE}/psle-maths-power-pack/thank-you/?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${SITE}/psle-maths-power-pack/#buy`,
  });
}

export const getSession = id => stripe("GET", `/checkout/sessions/${encodeURIComponent(id)}`);

/* A session id only ever comes back from Stripe, so it is safe to use as the buyer's download key. */
export async function paidOrder(sessionId) {
  if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(sessionId || "")) return null;
  const s = await getSession(sessionId);
  if (s?.metadata?.kind !== "powerpack" || s.payment_status !== "paid") return { session: s, paid: false };
  const files = String(s.metadata.topics || "").split(",").filter(t => TOPICS[t]);
  return { session: s, paid: true, files, email: s.customer_details?.email || s.customer_email || "" };
}

export const downloadUrl = (sessionId, t) => `${SITE}/api/pack-download?s=${encodeURIComponent(sessionId)}&t=${t}`;

/* Stripe webhook signature: header "t=...,v1=..." and HMAC-SHA256 of "t.body" with the whsec secret. */
export function verifyStripe(raw, header, secret, toleranceSec = 600) {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(header.split(",").map(p => p.split("=")).filter(p => p.length === 2).map(([k, v]) => [k, v]));
  const sigs = header.split(",").filter(p => p.startsWith("v1=")).map(p => p.slice(3));
  const t = Number(parts.t);
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - t) > toleranceSec) return false;
  const want = crypto.createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  return sigs.some(s => s.length === want.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(want)));
}

export function decryptPack(slug) {
  const key = Buffer.from(env("PACK_KEY"), "base64");
  if (key.length !== 32) throw new Error("PACK_KEY missing");
  const candidates = [path.join(process.cwd(), "netlify/packs", slug + ".enc"), path.join(path.dirname(new URL(import.meta.url).pathname), "../packs", slug + ".enc")];
  const file = candidates.find(f => fs.existsSync(f));
  if (!file) throw new Error("pack file missing: " + slug);
  const buf = fs.readFileSync(file);
  const d = crypto.createDecipheriv("aes-256-gcm", key, buf.subarray(0, 12));
  d.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([d.update(buf.subarray(28)), d.final()]);
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export function emailFor(sessionId, files) {
  const list = files.map(t => ({ t, name: TOPICS[t], url: downloadUrl(sessionId, t) }));
  const subject = files.length === 6 ? "Your PSLE Maths Power Pack (all 6 topics)" : `Your PSLE Maths Power Pack: ${list.map(x => x.name).join(", ")}`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#1d2b53;max-width:560px">
<p>Hi,</p><p>Thank you for buying the PSLE Maths Power Pack from Tutor Trust SG. Here ${list.length > 1 ? "are your packs" : "is your pack"}:</p>
<table cellpadding="0" cellspacing="0" style="margin:8px 0 16px">${list.map(x => `<tr><td style="padding:6px 0"><a href="${esc(x.url)}" style="display:inline-block;background:#ff6a3d;color:#fff;text-decoration:none;font-weight:bold;padding:10px 18px;border-radius:999px">Download ${esc(x.name)} (PDF)</a></td></tr>`).join("")}</table>
<p>Each pack has 100 questions (Foundation, Standard and Challenge), common mistakes, tutor tips and full worked solutions. The links keep working for 12 months, so you can download again on another device.</p>
<p>Questions, or need a home tutor? Reply to this email or WhatsApp us. Tutor Trust SG matches you with a trusted tutor, with $0 agency fee.</p>
<p>Tutor Trust SG<br><a href="${SITE}/">tutortrust.sg</a></p></div>`;
  const text = `Thank you for buying the PSLE Maths Power Pack from Tutor Trust SG.\n\n${list.map(x => `${x.name}: ${x.url}`).join("\n")}\n\nThe links keep working for 12 months.\n\nTutor Trust SG\n${SITE}/`;
  return { subject, html, text };
}

export async function sendEmail(to, { subject, html, text }) {
  const key = env("RESEND_API_KEY");
  if (!key) throw new Error("RESEND_API_KEY missing");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({ from: env("PACK_EMAIL_FROM") || "Tutor Trust SG <packs@tutortrust.sg>", to: [to], reply_to: "tutortrustsg@gmail.com", subject, html, text }),
  });
  if (!r.ok) throw new Error(`resend ${r.status}: ${(await r.text()).slice(0, 200)}`);
  return r.json();
}

/* Send the download email once per paid session (the webhook and the thank-you page can both ask). */
export async function fulfil(store, o, sessionId) {
  const k = `order:${sessionId}`;
  const prev = await store.get(k, { type: "json" }).catch(() => null);
  if (prev?.emailedAt) return { already: true, emailedAt: prev.emailedAt };
  const rec = { sessionId, email: o.email, files: o.files, amount: o.session.amount_total, currency: o.session.currency, createdAt: prev?.createdAt || new Date().toISOString() };
  await store.setJSON(k, rec);
  if (!o.email) return { error: "no email" };
  await sendEmail(o.email, emailFor(sessionId, o.files));
  rec.emailedAt = new Date().toISOString();
  await store.setJSON(k, rec);
  return { sent: true, emailedAt: rec.emailedAt };
}
