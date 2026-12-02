/* GET /api/download?t=… – checks the signed link, then sends the private file */
import { readFileSync } from "node:fs";
import { cfg, loadShop, privateFile, verifyToken } from "../lib/shop.mjs";

const TYPES = { pdf: "application/pdf", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  zip: "application/zip", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation" };
const page = (title, msg, status) => new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${title} | Tutor Trust SG</title></head>
<body style="font-family:system-ui,Arial,sans-serif;background:#f5f7fc;color:#121a33;display:grid;place-items:center;min-height:100vh;margin:0;padding:20px">
<div style="max-width:460px;background:#fff;border-radius:18px;padding:28px;box-shadow:0 8px 24px rgba(18,26,51,.08)"><h1 style="margin:0 0 10px;font-size:1.4rem">${title}</h1><p style="line-height:1.6;color:#555e75">${msg}</p>
<p><a href="https://wa.me/6593888700" style="display:inline-block;background:#25d366;color:#fff;font-weight:700;padding:12px 18px;border-radius:999px;text-decoration:none">WhatsApp us</a>
<a href="/shop/" style="margin-left:12px;color:#1f3c88;font-weight:700">Back to shop</a></p></div></body></html>`,
  { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });

export default async (req) => {
  const c = cfg();
  if (!c.secret) return page("Downloads are not set up yet", "Please contact us and we'll send your worksheet by email.", 503);
  const v = verifyToken(new URL(req.url).searchParams.get("t"), c.secret);
  if (!v.ok && v.reason === "expired") return page("This download link has expired", "Download links work for a limited time. WhatsApp us with your order email and we'll send you a fresh link.", 410);
  if (!v.ok) return page("This link isn't valid", "Please use the download button in your order email, or contact us for help.", 403);
  const product = loadShop().find(p => p.slug === v.data.p);
  const file = product && privateFile(product);
  if (!file) return page("File not available", "Sorry, we couldn't find this file. WhatsApp us and we'll email it to you.", 404);
  const ext = file.name.split(".").pop().toLowerCase();
  return new Response(readFileSync(file.path), { status: 200, headers: {
    "content-type": TYPES[ext] || "application/octet-stream",
    "content-disposition": `attachment; filename="${file.name.replace(/"/g, "")}"`,
    "cache-control": "private, no-store", "x-robots-tag": "noindex" } });
};
export const config = { path: "/api/download" };
