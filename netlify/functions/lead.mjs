// Parent enquiries from the website forms: https://tutortrust.sg/api/lead
// Every valid lead is stored in Netlify Blobs (store name "leads", key lead:{leadId}:{form})
// so nothing is lost before a spreadsheet webhook is configured.
//
// Optional environment variables (Netlify → Site configuration → Environment variables):
//   LEADS_WEBHOOK_URL     https endpoint that receives each new or updated lead as JSON
//   LEADS_WEBHOOK_SECRET  sent as the x-leads-secret header and as JSON field "secret"
// The webhook payload is one flat object (name, phone, subject, format, region, postalCode,
// budget, notes, page, landingPage, referrer, utm_*, gclid, oppref, ttSource, language, timestamp,
// receivedAt, leadId, form, event). form may be miniForm, contactForm, tutorForm, guideForm, or
// lpForm (the /get-a-tutor/ parent form). A tutor registration also includes email, category,
// subjects, regions, rate and experience. lpForm may include email and notes. Upsert on leadId + form.
// event is "created" or "updated".
// A double-click with the same details does not write a second row and does not call the webhook again.
import { getStore } from "@netlify/blobs";
import { handleLead } from "../lib/leads.mjs";

export const config = { path: "/api/lead" };

const env = k => (globalThis.Netlify?.env?.get?.(k) ?? process.env[k] ?? "");

export default async (req) => {
  const store = getStore({ name: "leads", consistency: "strong" });
  return handleLead(req, {
    store: {
      get: k => store.get(k, { type: "json" }),
      set: (k, v) => store.setJSON(k, v),
    },
    env: {
      LEADS_WEBHOOK_URL: env("LEADS_WEBHOOK_URL"),
      LEADS_WEBHOOK_SECRET: env("LEADS_WEBHOOK_SECRET"),
    },
  });
};
