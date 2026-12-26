// PSLE Power Pack shop (Maths, Science, English): catalogue, prices, Stripe calls, the purchase email and file decryption.
// Paid PDFs live encrypted in netlify/packs/<slug>.enc (AES-256-GCM: 12-byte IV, 16-byte tag, then ciphertext),
// so the public GitHub repo never holds a readable copy. They are decrypted only for a paid Stripe session.
//
// Environment variables (Netlify → Site configuration → Environment variables):
//   STRIPE_SECRET_KEY      sk_live_... (or sk_test_... while testing)
//   STRIPE_WEBHOOK_SECRET  whsec_... from the Stripe webhook for https://tutortrust.sg/api/stripe-webhook
//   PACK_KEY               base64 key that decrypts the packs (given to the owner as a file, never in the repo)
//   RESEND_API_KEY         re_... for sending the download email (domain tutortrust.sg verified in Resend)
//   PACK_EMAIL_FROM        optional, default "Tutor Trust SG <packs@tutortrust.sg>"
// Or, instead of Stripe, HitPay (Singapore gateway, PayNow and cards):
//   HITPAY_API_KEY         from HitPay Settings > API Keys
//   HITPAY_WEBHOOK_SALT    the salt of the webhook endpoint https://tutortrust.sg/api/hitpay-webhook (Developers > Webhook Endpoints)
//   HITPAY_SANDBOX         "1" while testing against the HitPay sandbox
// Stripe is used when STRIPE_SECRET_KEY is set, otherwise HitPay when HITPAY_API_KEY is set.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const SITE = "https://tutortrust.sg";
import CAT from "../../content/power-packs.json" with { type: "json" };
/* series: maths, science, english (content/power-packs.json). Topic slugs are unique across all series. */
export const SERIES = Object.fromEntries(Object.entries(CAT.series).map(([k, v]) => [k, { ...v, key: k,
  slugs: v.topics.map(t => t[0]), paid: v.topics.map(t => t[0]).filter(t => t !== v.free) }]));
export const TOPICS = Object.fromEntries(Object.values(SERIES).flatMap(s => s.topics.map(([t, n]) => [t, n])));
export const seriesOf = t => Object.values(SERIES).find(s => s.slugs.includes(t)) || null;
export const PAID = SERIES.maths.paid;   // kept for older code and tests: the Maths paid topics
export const priceFor = (n, total) => n >= total ? CAT.price.all : CAT.price[n];
export const PRICE = Object.fromEntries([1, 2, 3, 4, 5].map(n => [n, priceFor(n, PAID.length)]));   // Maths prices

export const env = k => (globalThis.Netlify?.env?.get?.(k) ?? process.env[k] ?? "");
export const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

/* The topics a buyer gets for a list of chosen paid topics (all from one series). */
export function order(topics) {
  const want = [...new Set((topics || []).map(String))];
  const se = seriesOf(want.find(t => TOPICS[t]) || "");
  if (!se) return null;
  const pick = want.filter(t => se.paid.includes(t)).sort((a, b) => se.paid.indexOf(a) - se.paid.indexOf(b));
  if (!pick.length) return null;
  const all = pick.length === se.paid.length;
  const files = all ? se.slugs : pick;
  return { series: se.key, pick, files, all, amount: priceFor(pick.length, se.paid.length),
    name: all ? `${se.name}: all ${se.slugs.length} topics` : `${se.name}: ${pick.map(t => TOPICS[t]).join(", ")}` };
}
const pathOf = o => SERIES[o.series || "maths"].path;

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

export const provider = () => env("STRIPE_SECRET_KEY") ? "stripe" : env("HITPAY_API_KEY") ? "hitpay" : "";
export const validEmail = e => typeof e === "string" && e.length < 200 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());

/* ---------- HitPay ---------- */
const hpBase = () => env("HITPAY_SANDBOX") === "1" ? "https://api.sandbox.hit-pay.com/v1" : "https://api.hit-pay.com/v1";
async function hitpay(method, pathname, form) {
  const r = await fetch(hpBase() + pathname, {
    method, headers: { "X-BUSINESS-API-KEY": env("HITPAY_API_KEY"), "X-Requested-With": "XMLHttpRequest", "content-type": "application/x-www-form-urlencoded" },
    body: form ? new URLSearchParams(form).toString() : undefined,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`hitpay ${r.status}: ${JSON.stringify(data).slice(0, 200)}`);
  return data;
}
const money2 = cents => (cents / 100).toFixed(2);
/* token: our own random id in the redirect link, mapped to HitPay's payment request id in Blobs */
export async function createHitpay(o, email, store) {
  const token = crypto.randomBytes(12).toString("hex");
  const pr = await hitpay("POST", "/payment-requests", [
    ["amount", money2(o.amount)], ["currency", "SGD"], ["email", email.trim()], ["purpose", o.name],
    ["reference_number", `PP-${o.files.join(".")}-${token.slice(0, 8)}`], ["redirect_url", `${SITE}/${pathOf(o)}/thank-you/?pp=${token}`],
    ["payment_methods[]", "paynow_online"], ["payment_methods[]", "card"], ["allow_repeated_payments", "false"]]);
  await store.setJSON(`hp:${token}`, { id: pr.id, createdAt: new Date().toISOString() });
  return { url: pr.url, id: pr.id };
}
export async function hitpayIdFor(store, token) {
  if (!/^[a-f0-9]{24}$/.test(token || "")) return null;
  return (await store.get(`hp:${token}`, { type: "json" }).catch(() => null))?.id || null;
}
export function verifyHitpay(raw, sig, salt) {
  if (!sig || !salt) return false;
  const want = crypto.createHmac("sha256", salt).update(raw).digest("hex");
  return sig.length === want.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want));
}

/* ---------- Stripe ---------- */
export function createCheckout(o, email) {
  return stripe("POST", "/checkout/sessions", {
    ...(validEmail(email) ? { customer_email: email.trim() } : {}),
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
    success_url: `${SITE}/${pathOf(o)}/thank-you/?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${SITE}/${pathOf(o)}/#buy`,
  });
}

export const getSession = id => stripe("GET", `/checkout/sessions/${encodeURIComponent(id)}`);

/* An order key is a Stripe session id (cs_...) or "hp_" + a HitPay payment request id. Both only come back from
   the payment provider after checkout, so they are safe to use as the buyer's download key. */
export async function paidOrder(sessionId) {
  if (/^hp_[a-f0-9-]{20,64}$/.test(sessionId || "")) return paidHitpay(sessionId);
  if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(sessionId || "")) return null;
  const s = await getSession(sessionId);
  if (s?.metadata?.kind !== "powerpack" || s.payment_status !== "paid") return { session: s, paid: false };
  const files = String(s.metadata.topics || "").split(",").filter(t => TOPICS[t]);
  return { session: s, paid: true, files, email: s.customer_details?.email || s.customer_email || "" };
}

async function paidHitpay(key) {
  const pr = await hitpay("GET", `/payment-requests/${key.slice(3)}`);
  const m = /^PP-([a-z_.]+)-[a-f0-9]{8}$/.exec(pr?.reference_number || "");
  const files = m ? m[1].split(".").filter(t => TOPICS[t]) : [];
  const want = order(files);
  const paid = !!m && pr.status === "completed" && !!want && money2(want.amount) === Number(pr.amount).toFixed(2);
  const created = Math.floor(new Date(pr.created_at || Date.now()).getTime() / 1000);
  const email = pr.email || pr.payments?.[0]?.buyer_email || "";
  const session = { id: key, created, amount_total: Math.round(Number(pr.amount) * 100), currency: "sgd" };
  return paid ? { session, paid: true, files, email } : { session, paid: false };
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

/* PACK_KEY is a 44-character base64 key; anything pasted around it (a label, quotes, spaces) is ignored */
export function packKeyBytes() {
  const m = /[A-Za-z0-9+/]{43}=/.exec(env("PACK_KEY") || "");
  const key = m ? Buffer.from(m[0], "base64") : Buffer.alloc(0);
  if (key.length !== 32) throw new Error(env("PACK_KEY") ? "PACK_KEY is not a 44-character key" : "PACK_KEY missing");
  return key;
}
/* Encrypted packs: Maths ships inside the function (netlify/packs); newer series are published encrypted at /pk/<slug>.enc
   (useless without PACK_KEY, and the repo is public anyway) so the function bundle stays small. */
export async function packBytes(slug) {
  const candidates = [path.join(process.cwd(), "netlify/packs", slug + ".enc"), path.join(process.cwd(), "pk", slug + ".enc"), path.join(path.dirname(new URL(import.meta.url).pathname), "../packs", slug + ".enc")];
  const file = candidates.find(f => fs.existsSync(f));
  if (file) return fs.readFileSync(file);
  const r = await fetch(`${SITE}/pk/${slug}.enc`);
  if (!r.ok) throw new Error("pack file missing: " + slug);
  return Buffer.from(await r.arrayBuffer());
}
export async function decryptPack(slug) {
  const key = packKeyBytes();
  const buf = await packBytes(slug);
  const d = crypto.createDecipheriv("aes-256-gcm", key, buf.subarray(0, 12));
  d.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([d.update(buf.subarray(28)), d.final()]);
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export function emailFor(sessionId, files) {
  const se = seriesOf(files[0]) || SERIES.maths, N = se.name;
  const list = files.map(t => ({ t, name: TOPICS[t], url: downloadUrl(sessionId, t) }));
  const subject = files.length === se.slugs.length ? `Your ${N} (all ${se.slugs.length} topics)` : `Your ${N}: ${list.map(x => x.name).join(", ")}`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#1d2b53;max-width:560px">
<p>Hi,</p><p>Thank you for buying the ${esc(N)} from Tutor Trust SG. Here ${list.length > 1 ? "are your packs" : "is your pack"}:</p>
<table cellpadding="0" cellspacing="0" style="margin:8px 0 16px">${list.map(x => `<tr><td style="padding:6px 0"><a href="${esc(x.url)}" style="display:inline-block;background:#ff6a3d;color:#fff;text-decoration:none;font-weight:bold;padding:10px 18px;border-radius:999px">Download ${esc(x.name)} (PDF)</a></td></tr>`).join("")}</table>
<p>Each pack has 100 questions (Foundation, Standard and Challenge), common mistakes, tutor tips and full worked solutions. The links keep working for 12 months, so you can download again on another device.</p>
<p>Questions, or need a home tutor? Reply to this email or WhatsApp us. Tutor Trust SG matches you with a trusted tutor, with $0 agency fee.</p>
<p>Tutor Trust SG<br><a href="${SITE}/">tutortrust.sg</a></p></div>`;
  const text = `Thank you for buying the ${N} from Tutor Trust SG.\n\n${list.map(x => `${x.name}: ${x.url}`).join("\n")}\n\nThe links keep working for 12 months.\n\nTutor Trust SG\n${SITE}/`;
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
