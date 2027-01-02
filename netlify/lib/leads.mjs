// Parent enquiry capture. Kept separate from Netlify so tests can use a fake store.
// A lead is one row: key lead:{leadId}:{form}. The same id on a double-click updates that row instead of inserting another.
import { createHmac } from "node:crypto";

const FORMS = new Set(["miniForm", "contactForm", "tutorForm", "guideForm", "lpForm", "talkForm", "referForm", "courseForm"]);
const TUTOR_CATEGORIES = ["MOE", "Ex-MOE", "Full-Time", "Part-Time", "Undergrad"];

export function cleanText(value, max) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

const digits = s => String(s).replace(/\D/g, "");

export function validateLead(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { ok: false, status: 400, error: "invalid payload" };

  const honeypot = [raw.company, raw["bot-field"], raw.honeypot, raw.website].map(v => cleanText(v, 200)).find(Boolean) || "";
  if (honeypot) return { ok: false, status: 400, error: "rejected" };

  const form = cleanText(raw.form, 40);
  if (!FORMS.has(form)) return { ok: false, status: 400, error: "invalid payload" };

  const name = cleanText(raw.name, 80);
  const phone = cleanText(raw.phone, 40);
  const subjects = cleanText(raw.subjects, 400);
  const subject = cleanText(raw.subject, 200) || (form === "tutorForm" ? subjects : "");
  if (!name) return { ok: false, status: 400, error: "invalid payload" };
  if (digits(phone).length < 6) return { ok: false, status: 400, error: "invalid payload" };
  if (!subject) return { ok: false, status: 400, error: "invalid payload" };

  const leadId = cleanText(raw.leadId, 80);
  if (!/^[A-Za-z0-9_-]{8,80}$/.test(leadId)) return { ok: false, status: 400, error: "invalid payload" };

  const tt = raw.ttSource && typeof raw.ttSource === "object" && !Array.isArray(raw.ttSource) ? raw.ttSource : {};
  const q = tt.q && typeof tt.q === "object" ? tt.q : {};
  const pick = (key, max) => cleanText(raw[key] || q[key], max);

  let format = cleanText(raw.format ?? raw.loc, 40).toLowerCase();
  if (format !== "home" && format !== "online") format = format === "" ? "" : format.slice(0, 40);

  const regions = cleanText(raw.regions, 200);
  const region = cleanText(raw.region, 120) || (form === "tutorForm" ? regions : "");
  const postal = region.match(/(\d{6})/);
  let language = cleanText(raw.language, 16) || "en";
  if (!/^[A-Za-z-]{2,16}$/.test(language)) language = "en";

  let page = cleanText(raw.page, 500);
  if (page && !/^https?:\/\/\S+$/i.test(page)) page = "";

  let timestamp = cleanText(raw.timestamp, 40);
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(timestamp)) timestamp = "";

  const lead = {
    leadId,
    form,
    name,
    phone,
    subject,
    format,
    region,
    postalCode: postal ? postal[1] : "",
    budget: cleanText(raw.budget, 40),
    page,
    landingPage: cleanText(raw.landingPage || tt.l, 300),
    referrer: cleanText(raw.referrer, 500),
    utm_source: pick("utm_source", 200),
    utm_medium: pick("utm_medium", 200),
    utm_campaign: pick("utm_campaign", 200),
    utm_content: pick("utm_content", 200),
    utm_term: pick("utm_term", 200),
    gclid: pick("gclid", 200),
    oppref: pick("oppref", 500),
    trafficSource: cleanText(raw.trafficSource || tt.s, 200),
    ttSource: { l: cleanText(tt.l, 300), s: cleanText(tt.s, 200) },
    language,
    timestamp,
  };
  const notes = cleanText(raw.notes, 500);
  if (notes) lead.notes = notes;
  if (form === "lpForm" || form === "talkForm" || form === "referForm" || form === "courseForm") {
    const email = cleanText(raw.email, 160);
    if (email) lead.email = email;
  }
  if (form === "tutorForm") {
    const category = cleanText(raw.category, 40);
    lead.email = cleanText(raw.email, 160);
    lead.category = TUTOR_CATEGORIES.includes(category) ? category : "";
    lead.subjects = subjects || subject;
    lead.regions = regions || region;
    lead.rate = cleanText(raw.rate, 40);
    lead.experience = cleanText(raw.experience, 2000);
  }
  return { ok: true, lead };
}

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

const SAME = ["name", "phone", "subject", "format", "region", "postalCode", "budget", "page", "landingPage", "referrer",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "oppref", "trafficSource", "language",
  "email", "category", "subjects", "regions", "rate", "experience", "notes"];

async function forward(deps, record, event) {
  const hook = String(deps.env?.LEADS_WEBHOOK_URL || "").trim();
  if (!/^https:\/\/\S+$/i.test(hook)) return;
  const secret = String(deps.env?.LEADS_WEBHOOK_SECRET || "");
  const headers = { "content-type": "application/json" };
  if (secret) headers["x-leads-secret"] = secret;
  const payload = { ...record, event };
  if (secret) payload.secret = secret;
  const bodyStr = JSON.stringify(payload);
  if (secret) {
    const ts = Math.floor((deps.now ? deps.now() : new Date()).getTime() / 1000);
    const sig = createHmac("sha256", secret).update(`${ts}.${bodyStr}`).digest("hex");
    headers["x-leads-signature"] = `t=${ts},v1=${sig}`;
  }
  const fetchImpl = deps.fetchImpl || fetch;
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 4000);
  try {
    const res = await fetchImpl(hook, { method: "POST", headers, body: bodyStr, signal: ac.signal });
    if (!res.ok) console.error("leads webhook", res.status);
  } catch (e) {
    console.error("leads webhook", e && e.message);
  } finally {
    clearTimeout(timer);
  }
}

export async function handleLead(req, deps) {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: { allow: "POST, OPTIONS" } });
  if (req.method !== "POST") return json(405, { ok: false, error: "method not allowed" });

  const origin = req.headers.get("origin");
  let requestOrigin = "";
  try { requestOrigin = new URL(req.url).origin; } catch { requestOrigin = ""; }
  if (origin && requestOrigin && origin !== requestOrigin) return json(403, { ok: false, error: "forbidden" });

  const rawText = await req.text();
  if (rawText.length > 20000) return json(400, { ok: false, error: "invalid payload" });
  let body;
  try { body = JSON.parse(rawText); } catch { return json(400, { ok: false, error: "invalid payload" }); }

  const checked = validateLead(body);
  if (!checked.ok) return json(checked.status, { ok: false, error: checked.error });

  const lead = checked.lead;
  const key = `lead:${lead.leadId}:${lead.form}`;
  const now = (deps.now ? deps.now() : new Date()).toISOString();
  const existing = await deps.store.get(key);

  if (existing) {
    const changed = SAME.some(k => (existing[k] || "") !== (lead[k] || ""));
    if (changed) {
      const updated = { ...existing, ...lead, receivedAt: existing.receivedAt || now, updatedAt: now };
      await deps.store.set(key, updated);
      await forward(deps, updated, "updated");
    }
    return json(200, { ok: true, duplicate: true, leadId: lead.leadId });
  }

  const record = { ...lead, receivedAt: now };
  await deps.store.set(key, record);
  await forward(deps, record, "created");
  return json(200, { ok: true, leadId: lead.leadId });
}
