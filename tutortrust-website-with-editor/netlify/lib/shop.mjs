/*
 * Shared code for the shop's payment & download functions (no npm packages needed).
 * Settings come from Netlify → Site configuration → Environment variables:
 *   STRIPE_SECRET_KEY      sk_live_… (or sk_test_… while testing)
 *   STRIPE_WEBHOOK_SECRET  whsec_…  (from the Stripe webhook you create)
 *   RESEND_API_KEY         re_…     (from resend.com, for sending the download email)
 *   EMAIL_FROM             e.g. Tutor Trust SG <orders@tutortrust.sg>
 *   DOWNLOAD_SECRET        any long random text (signs the download links)
 *   ORDER_NOTIFY_EMAIL     optional – gets a copy of every order, e.g. tutortrustsg@gmail.com
 *   DOWNLOAD_LINK_DAYS     optional – how long links work (default 7)
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const env = k => {
  try { const v = globalThis.Netlify?.env?.get?.(k); if (v) return v; } catch (e) { /* not on Netlify */ }
  return process.env[k];
};
export const cfg = () => ({
  stripeKey: env("STRIPE_SECRET_KEY"),
  webhookSecret: env("STRIPE_WEBHOOK_SECRET"),
  resendKey: env("RESEND_API_KEY"),
  from: env("EMAIL_FROM") || "Tutor Trust SG <onboarding@resend.dev>",
  notify: env("ORDER_NOTIFY_EMAIL") || "",
  secret: env("DOWNLOAD_SECRET"),
  site: (env("SITE_URL") || env("URL") || "https://tutortrust.sg").replace(/\/$/, ""),
  days: Math.max(1, Number(env("DOWNLOAD_LINK_DAYS")) || 7),
});

export const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- files bundled with the functions (see netlify.toml included_files) */
const HERE = path.dirname(fileURLToPath(import.meta.url));
function locate(rel) {
  const roots = [process.cwd(), env("LAMBDA_TASK_ROOT"), HERE, path.join(HERE, ".."), path.join(HERE, "../.."), path.join(HERE, "../../..")].filter(Boolean);
  for (const r of roots) { const p = path.join(r, rel); if (existsSync(p)) return p; }
  return null;
}
export function loadShop() {
  const p = locate("content/settings/shop.json");
  if (!p) throw new Error("shop.json not found");
  const shop = JSON.parse(readFileSync(p, "utf8"));
  return (shop.products || []).filter(x => x.published !== false && x.slug);
}
export const fileName = p => (p && p.file ? path.basename(String(p.file)) : "");
export function privateFile(product) {
  const name = fileName(product); if (!name) return null;
  const p = locate(path.join("private-downloads", name));
  return p ? { name, path: p } : null;
}

/* ---------- signed, expiring download links */
const b64u = buf => Buffer.from(buf).toString("base64url");
export function signToken(payload, secret) {
  const body = b64u(JSON.stringify(payload));
  return body + "." + b64u(createHmac("sha256", secret).update(body).digest());
}
export function verifyToken(token, secret) {
  const [body, sig] = String(token || "").split(".");
  if (!body || !sig) return { ok: false, reason: "bad" };
  const want = Buffer.from(b64u(createHmac("sha256", secret).update(body).digest()));
  const got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return { ok: false, reason: "bad" };
  let data; try { data = JSON.parse(Buffer.from(body, "base64url").toString("utf8")); } catch (e) { return { ok: false, reason: "bad" }; }
  if (!data.x || Date.now() / 1000 > data.x) return { ok: false, reason: "expired", data };
  return { ok: true, data };
}
export function downloadLinks(session, products, c, fromTime = Date.now() / 1000) {
  const slugs = String(session.metadata?.items || "").split(",").filter(Boolean);
  const exp = Math.floor(fromTime + c.days * 86400);
  return {
    expires: exp,
    items: slugs.map(s => products.find(p => p.slug === s)).filter(Boolean).map(p => ({
      slug: p.slug, name: p.name,
      url: `${c.site}/api/download?t=${signToken({ s: session.id, p: p.slug, x: exp }, c.secret)}`,
    })),
  };
}

/* ---------- Stripe REST API (form-encoded) */
export function formEncode(obj, prefix, out = []) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null || v === "") continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object") formEncode(v, key, out);
    else out.push(encodeURIComponent(key) + "=" + encodeURIComponent(String(v)));
  }
  return out.join("&");
}
export async function stripe(c, pathname, { method = "GET", form } = {}) {
  const res = await fetch("https://api.stripe.com/v1/" + pathname, {
    method, headers: { authorization: `Bearer ${c.stripeKey}`, ...(form ? { "content-type": "application/x-www-form-urlencoded" } : {}) },
    body: form ? formEncode(form) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Stripe ${res.status}: ${data.error?.message || "error"}`);
  return data;
}
export function verifyStripeSignature(raw, header, secret, toleranceSec = 300) {
  const parts = Object.fromEntries(String(header || "").split(",").map(kv => kv.split("=")).filter(x => x.length === 2).map(([k, v]) => [k.trim(), v]));
  const sigs = String(header || "").split(",").filter(x => x.trim().startsWith("v1=")).map(x => x.trim().slice(3));
  const t = Number(parts.t);
  if (!t || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - t) > toleranceSec) return false;
  const want = createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  return sigs.some(s => s.length === want.length && timingSafeEqual(Buffer.from(s), Buffer.from(want)));
}

/* ---------- email (Resend) */
export async function sendDownloadEmail(c, session, links) {
  const to = session.customer_details?.email || session.customer_email;
  if (!to) throw new Error("no customer email");
  const name = session.metadata?.name || session.customer_details?.name || "";
  const until = new Date(links.expires * 1000).toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Singapore" });
  const total = session.amount_total != null ? `S$${(session.amount_total / 100).toFixed(2)}` : "";
  const rows = links.items.map(i => `<tr><td style="padding:12px 0;border-bottom:1px solid #e3e8f2;font:600 15px/1.4 Arial,sans-serif;color:#121a33">${esc(i.name)}</td>
      <td style="padding:12px 0 12px 16px;border-bottom:1px solid #e3e8f2;text-align:right"><a href="${esc(i.url)}" style="display:inline-block;background:#f2b705;color:#121a33;font:700 14px Arial,sans-serif;padding:10px 16px;border-radius:999px;text-decoration:none">Download</a></td></tr>`).join("");
  const html = `<div style="background:#f5f7fc;padding:24px 0"><table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;padding:28px" cellpadding="0" cellspacing="0">
    <tr><td><p style="font:800 20px Arial,sans-serif;color:#1f3c88;margin:0 0 6px">Tutor Trust SG</p>
    <h1 style="font:800 22px/1.3 Arial,sans-serif;color:#121a33;margin:16px 0 8px">Thank you${name ? ", " + esc(name) : ""}! Your worksheets are ready.</h1>
    <p style="font:15px/1.6 Arial,sans-serif;color:#555e75;margin:0 0 16px">Payment received${total ? ` (${total})` : ""}. Click to download your files. The links work until <b>${until}</b>, so please save the files to your device.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
    <p style="font:14px/1.6 Arial,sans-serif;color:#555e75;margin:20px 0 0">Need help? Reply to this email or WhatsApp us at <a href="https://wa.me/6593888700" style="color:#1f3c88">9388 8700</a>.</p>
    <p style="font:13px/1.6 Arial,sans-serif;color:#8a93a8;margin:16px 0 0">Order reference: ${esc(session.metadata?.ref || session.id)}</p></td></tr></table></div>`;
  const text = `Thank you${name ? ", " + name : ""}! Payment received${total ? ` (${total})` : ""}.\n\nDownload your worksheets (links work until ${until}):\n` +
    links.items.map(i => `- ${i.name}: ${i.url}`).join("\n") + `\n\nNeed help? WhatsApp 9388 8700.\nOrder reference: ${session.metadata?.ref || session.id}`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${c.resendKey}`, "content-type": "application/json", "idempotency-key": `order-${session.id}` },
    body: JSON.stringify({ from: c.from, to: [to], subject: "Your Tutor Trust SG worksheets are ready to download", html, text,
      ...(c.notify ? { bcc: [c.notify], reply_to: c.notify } : {}) }),
  });
  if (!res.ok) throw new Error(`Email failed ${res.status}: ${await res.text().catch(() => "")}`);
  return to;
}
