// Lead capture: valid enquiry, honeypot, invalid payload, duplicate id, webhook failure.
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { handleLead } from "../netlify/lib/leads.mjs";

function memStore() {
  const db = new Map();
  return {
    db,
    get: async k => (db.has(k) ? structuredClone(db.get(k)) : null),
    set: async (k, v) => db.set(k, structuredClone(v)),
  };
}

function req(body, { method = "POST", origin = "https://tutortrust.sg", url = "https://tutortrust.sg/api/lead" } = {}) {
  const headers = { "content-type": "application/json" };
  if (origin) headers.origin = origin;
  return new Request(url, {
    method,
    headers,
    body: body === undefined || method === "GET" ? undefined : (typeof body === "string" ? body : JSON.stringify(body)),
  });
}

const valid = {
  form: "miniForm",
  name: "Mrs <b>Tan</b>",
  phone: "+65 9123 4567",
  subject: "P5 Maths",
  company: "",
  leadId: "11111111-2222-4333-8444-555555555555",
  page: "https://tutortrust.sg/?utm_source=sassymama",
  landingPage: "/",
  referrer: "https://www.sassymama.com/",
  utm_source: "sassymama",
  utm_medium: "referral",
  utm_campaign: "dec",
  utm_content: "footer",
  gclid: "CjwKtest",
  ttSource: { l: "/", s: "sassymama" },
  trafficSource: "sassymama",
  language: "en",
  timestamp: "2026-12-11T15:00:00.000Z",
};

const ok = (name, fn) => fn().then(() => console.log("✓", name)).catch(e => { console.error("✗", name, "\n ", e); process.exitCode = 1; });

await ok("valid lead is stored once and forwarded", async () => {
  const store = memStore();
  const hooks = [];
  const deps = {
    store,
    env: { LEADS_WEBHOOK_URL: "https://hooks.example/sheet", LEADS_WEBHOOK_SECRET: "sek" },
    fetchImpl: async (url, init) => { hooks.push({ url, headers: init.headers, body: JSON.parse(init.body), rawBody: init.body }); return { ok: true }; },
    now: () => new Date("2026-12-11T15:00:01.000Z"),
  };
  const res = await handleLead(req(valid), deps);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.duplicate, undefined);
  assert.equal(store.db.size, 1);
  const saved = store.db.get("lead:11111111-2222-4333-8444-555555555555:miniForm");
  assert.equal(saved.name, "Mrs Tan");
  assert.equal(saved.phone, "+65 9123 4567");
  assert.equal(saved.subject, "P5 Maths");
  assert.equal(saved.utm_source, "sassymama");
  assert.equal(saved.utm_medium, "referral");
  assert.equal(saved.gclid, "CjwKtest");
  assert.equal(saved.trafficSource, "sassymama");
  assert.deepEqual(saved.ttSource, { l: "/", s: "sassymama" });
  assert.equal(saved.landingPage, "/");
  assert.equal(saved.referrer, "https://www.sassymama.com/");
  assert.equal(saved.receivedAt, "2026-12-11T15:00:01.000Z");
  assert.equal(saved.secret, undefined);
  assert.equal(hooks.length, 1);
  assert.equal(hooks[0].url, "https://hooks.example/sheet");
  assert.equal(hooks[0].headers["x-leads-secret"], "sek");
  const ts = Math.floor(deps.now().getTime() / 1000);
  const sig = createHmac("sha256", "sek").update(`${ts}.${hooks[0].rawBody}`).digest("hex");
  assert.equal(hooks[0].headers["x-leads-signature"], `t=${ts},v1=${sig}`);
  assert.equal(hooks[0].body.secret, "sek");
  assert.equal(hooks[0].body.event, "created");
  assert.equal(hooks[0].body.utm_source, "sassymama");

  const again = await handleLead(req(valid), deps);
  assert.equal((await again.json()).duplicate, true);
  assert.equal(store.db.size, 1);
  assert.equal(hooks.length, 1, "identical double-click does not forward a second time");
});

await ok("contact form keeps format, region, postal code and budget on one row", async () => {
  const store = memStore();
  const res = await handleLead(req({
    ...valid,
    form: "contactForm",
    format: "home",
    region: "540123 / Sengkang",
    budget: "$40-50",
    language: "zh",
  }), { store, env: {} });
  assert.equal(res.status, 200);
  const saved = store.db.get("lead:11111111-2222-4333-8444-555555555555:contactForm");
  assert.equal(saved.format, "home");
  assert.equal(saved.region, "540123 / Sengkang");
  assert.equal(saved.postalCode, "540123");
  assert.equal(saved.budget, "$40-50");
  assert.equal(saved.language, "zh");
  assert.equal(store.db.size, 1);
});

await ok("a corrected resubmit updates the same row", async () => {
  const store = memStore();
  const deps = { store, env: { LEADS_WEBHOOK_URL: "https://hooks.example/sheet" }, fetchImpl: async () => ({ ok: true }), now: () => new Date("2026-12-11T15:00:01.000Z") };
  await handleLead(req(valid), deps);
  const hooks = [];
  deps.fetchImpl = async (url, init) => { hooks.push({ ...JSON.parse(init.body), headers: init.headers }); return { ok: true }; };
  deps.now = () => new Date("2026-12-11T15:05:00.000Z");
  const res = await handleLead(req({ ...valid, subject: "P6 Science" }), deps);
  assert.equal((await res.json()).duplicate, true);
  assert.equal(store.db.size, 1);
  const saved = store.db.get("lead:11111111-2222-4333-8444-555555555555:miniForm");
  assert.equal(saved.subject, "P6 Science");
  assert.equal(saved.receivedAt, "2026-12-11T15:00:01.000Z");
  assert.equal(saved.updatedAt, "2026-12-11T15:05:00.000Z");
  assert.equal(hooks.length, 1);
  assert.equal(hooks[0].event, "updated");
  assert.equal(hooks[0].secret, undefined);
  assert.equal(hooks[0].headers["x-leads-signature"], undefined);
});

await ok("honeypot is rejected and not stored", async () => {
  const store = memStore();
  for (const extra of [{ company: "http://spam.example" }, { "bot-field": "bot" }, { website: "buy now" }]) {
    const res = await handleLead(req({ ...valid, ...extra, leadId: "22222222-2222-4333-8444-555555555555" }), { store, env: {} });
    assert.equal(res.status, 400);
    assert.equal((await res.json()).error, "rejected");
  }
  assert.equal(store.db.size, 0);
});

await ok("invalid payloads are rejected", async () => {
  const store = memStore();
  const cases = [
    "not-json",
    {},
    { form: "other", name: "A", phone: "91234567", subject: "Maths", leadId: "33333333-3333-4333-8333-333333333333" },
    { form: "miniForm", name: "", phone: "91234567", subject: "Maths", leadId: "33333333-3333-4333-8333-333333333333" },
    { form: "miniForm", name: "Ann", phone: "123", subject: "Maths", leadId: "33333333-3333-4333-8333-333333333333" },
    { form: "miniForm", name: "Ann", phone: "91234567", subject: "Maths", leadId: "nope" },
    [],
  ];
  for (const body of cases) {
    const res = await handleLead(req(body), { store, env: {} });
    assert.equal(res.status, 400, JSON.stringify(body));
    assert.equal((await res.json()).ok, false);
  }
  const get = await handleLead(req(undefined, { method: "GET" }), { store, env: {} });
  assert.equal(get.status, 405);
  const cross = await handleLead(req(valid, { origin: "https://evil.example" }), { store, env: {} });
  assert.equal(cross.status, 403);
  assert.equal(store.db.size, 0);
});

await ok("webhook failure still keeps the lead", async () => {
  const store = memStore();
  const res = await handleLead(req({ ...valid, leadId: "44444444-4444-4444-8444-444444444444" }), {
    store,
    env: { LEADS_WEBHOOK_URL: "https://hooks.example/sheet", LEADS_WEBHOOK_SECRET: "sek" },
    fetchImpl: async () => { throw new Error("down"); },
  });
  assert.equal(res.status, 200);
  assert.equal(store.db.size, 1);
  assert.equal(store.db.get("lead:44444444-4444-4444-8444-444444444444:miniForm").name, "Mrs Tan");
});

await ok("utm values can come from ttSource.q", async () => {
  const store = memStore();
  const res = await handleLead(req({
    ...valid,
    leadId: "55555555-5555-4555-8555-555555555555",
    landingPage: "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
    gclid: "",
    trafficSource: "",
    ttSource: { l: "/contact/", s: "sassymama", q: { utm_source: "sassymama", utm_medium: "social" } },
  }), { store, env: {} });
  assert.equal(res.status, 200);
  const saved = store.db.get("lead:55555555-5555-4555-8555-555555555555:miniForm");
  assert.equal(saved.utm_source, "sassymama");
  assert.equal(saved.utm_medium, "social");
  assert.equal(saved.landingPage, "/contact/");
  assert.equal(saved.trafficSource, "sassymama");
});

await ok("tutorForm keeps category, email and experience with the standard lead fields", async () => {
  const store = memStore();
  const hooks = [];
  const deps = {
    store,
    env: { LEADS_WEBHOOK_URL: "https://hooks.example/sheet", LEADS_WEBHOOK_SECRET: "sek" },
    fetchImpl: async (url, init) => { hooks.push({ url, headers: init.headers, body: JSON.parse(init.body), rawBody: init.body }); return { ok: true }; },
    now: () => new Date("2026-12-11T15:00:01.000Z"),
  };
  const res = await handleLead(req({
    form: "tutorForm",
    name: "Alya Tan",
    phone: "91234567",
    email: "alya@example.com",
    category: "Part-Time",
    subjects: "P5 Maths, Sec 1 Science",
    regions: "East or online",
    rate: "40-50",
    experience: "3 years of primary maths. Last student improved from AL5 to AL2.",
    leadId: "66666666-6666-4666-8666-666666666666",
    page: "https://tutortrust.sg/become-a-tutor/",
    landingPage: "/become-a-tutor/",
    language: "en",
    timestamp: "2026-12-11T15:00:00.000Z",
  }), deps);
  assert.equal(res.status, 200);
  const saved = store.db.get("lead:66666666-6666-4666-8666-666666666666:tutorForm");
  assert.equal(saved.name, "Alya Tan");
  assert.equal(saved.phone, "91234567");
  assert.equal(saved.subject, "P5 Maths, Sec 1 Science");
  assert.equal(saved.region, "East or online");
  assert.equal(saved.email, "alya@example.com");
  assert.equal(saved.category, "Part-Time");
  assert.equal(saved.experience, "3 years of primary maths. Last student improved from AL5 to AL2.");
  assert.equal(saved.rate, "40-50");
  assert.equal(hooks.length, 1);
  assert.equal(hooks[0].body.event, "created");
  assert.equal(hooks[0].body.category, "Part-Time");
  assert.equal(hooks[0].body.email, "alya@example.com");
  const ts = Math.floor(deps.now().getTime() / 1000);
  const sig = createHmac("sha256", "sek").update(`${ts}.${hooks[0].rawBody}`).digest("hex");
  assert.equal(hooks[0].headers["x-leads-signature"], `t=${ts},v1=${sig}`);
  const parent = await handleLead(req({ ...valid, experience: "should not copy", category: "MOE" }), { store: memStore(), env: {} });
  assert.equal(parent.status, 200);
  const parentSaved = (await parent.json());
  assert.equal(parentSaved.ok, true);
});

await ok("an unknown tutor category is stored blank and a parent form does not keep tutor-only fields", async () => {
  const store = memStore();
  const tutor = await handleLead(req({
    form: "tutorForm", name: "Alya Tan", phone: "91234567", subjects: "Maths", category: "Super Tutor",
    leadId: "77777777-7777-4777-8777-777777777777",
  }), { store, env: {} });
  assert.equal(tutor.status, 200);
  const saved = store.db.get("lead:77777777-7777-4777-8777-777777777777:tutorForm");
  assert.equal(saved.category, "");
  assert.equal(saved.subject, "Maths");
  const parentStore = memStore();
  await handleLead(req({ ...valid, experience: "should not copy", email: "parent@example.com" }), { store: parentStore, env: {} });
  const parent = parentStore.db.get("lead:11111111-2222-4333-8444-555555555555:miniForm");
  assert.equal(parent.experience, undefined);
  assert.equal(parent.email, undefined);
  assert.equal(parent.category, undefined);
});

await ok("guide checklist form is stored and forwarded like the other parent forms", async () => {
  const store = memStore();
  const hooks = [];
  const deps = {
    store,
    env: { LEADS_WEBHOOK_URL: "https://hooks.example/sheet", LEADS_WEBHOOK_SECRET: "sek" },
    fetchImpl: async (url, init) => { hooks.push({ url, headers: init.headers, body: JSON.parse(init.body), rawBody: init.body }); return { ok: true }; },
    now: () => new Date("2026-12-11T16:00:00.000Z"),
  };
  const res = await handleLead(req({
    form: "guideForm",
    name: "Mr Lim",
    phone: "9388 1111",
    subject: "P6 Maths, PSLE 2027",
    page: "https://tutortrust.sg/guides/psle-sec-2027-term-1-checklist/",
    landingPage: "/guides/psle-sec-2027-term-1-checklist/",
    leadId: "88888888-8888-4888-8888-888888888888",
    language: "en",
    timestamp: "2026-12-11T16:00:00.000Z",
  }), deps);
  assert.equal(res.status, 200);
  const saved = store.db.get("lead:88888888-8888-4888-8888-888888888888:guideForm");
  assert.equal(saved.form, "guideForm");
  assert.equal(saved.name, "Mr Lim");
  assert.equal(saved.subject, "P6 Maths, PSLE 2027");
  assert.equal(saved.page, "https://tutortrust.sg/guides/psle-sec-2027-term-1-checklist/");
  assert.equal(hooks.length, 1);
  assert.equal(hooks[0].body.event, "created");
  assert.equal(hooks[0].headers["x-leads-secret"], "sek");
  const ts = Math.floor(deps.now().getTime() / 1000);
  const sig = createHmac("sha256", "sek").update(`${ts}.${hooks[0].rawBody}`).digest("hex");
  assert.equal(hooks[0].headers["x-leads-signature"], `t=${ts},v1=${sig}`);
});

await ok("openai click id is kept for ChatGPT Ads leads, including from ttSource.q", async () => {
  const store = memStore();
  const hooks = [];
  const deps = {
    store,
    env: { LEADS_WEBHOOK_URL: "https://hooks.example/sheet" },
    fetchImpl: async (_url, init) => { hooks.push(JSON.parse(init.body)); return { ok: true }; },
  };
  const res = await handleLead(req({
    ...valid,
    leadId: "99999999-9999-4999-8999-999999999999",
    utm_source: "chatgpt",
    utm_medium: "cpc",
    utm_campaign: "sg-home",
    utm_term: "psle maths",
    gclid: "",
    oppref: "gAAAAA+token",
    trafficSource: "ChatGPT Ads",
    landingPage: "/get-a-tutor/",
    ttSource: { l: "/get-a-tutor/", s: "ChatGPT Ads", q: { oppref: "ignored-when-top-level-set" } },
  }), deps);
  assert.equal(res.status, 200);
  const saved = store.db.get("lead:99999999-9999-4999-8999-999999999999:miniForm");
  assert.equal(saved.oppref, "gAAAAA+token");
  assert.equal(saved.utm_source, "chatgpt");
  assert.equal(saved.utm_medium, "cpc");
  assert.equal(saved.utm_term, "psle maths");
  assert.equal(saved.trafficSource, "ChatGPT Ads");
  assert.equal(saved.ttSource.s, "ChatGPT Ads");
  assert.equal(hooks[0].oppref, "gAAAAA+token");
  assert.equal(hooks[0].trafficSource, "ChatGPT Ads");

  const fromQuery = memStore();
  const qRes = await handleLead(req({
    ...valid,
    leadId: "99999999-9999-4999-8999-999999999998",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
    gclid: "",
    trafficSource: "",
    ttSource: { l: "/", s: "ChatGPT Ads", q: { oppref: "from-session", utm_source: "openai", utm_term: "tutor" } },
  }), { store: fromQuery, env: {} });
  assert.equal(qRes.status, 200);
  const qSaved = fromQuery.db.get("lead:99999999-9999-4999-8999-999999999998:miniForm");
  assert.equal(qSaved.oppref, "from-session");
  assert.equal(qSaved.utm_source, "openai");
  assert.equal(qSaved.utm_term, "tutor");
  assert.equal(qSaved.trafficSource, "ChatGPT Ads");
});

await ok("get-a-tutor form keeps area, budget, notes and email", async () => {
  const store = memStore();
  const hooks = [];
  const deps = {
    store,
    env: { LEADS_WEBHOOK_URL: "https://hooks.example/sheet", LEADS_WEBHOOK_SECRET: "sek" },
    fetchImpl: async (url, init) => { hooks.push({ headers: init.headers, body: JSON.parse(init.body), rawBody: init.body }); return { ok: true }; },
    now: () => new Date("2026-12-12T04:00:00.000Z"),
  };
  const res = await handleLead(req({
    form: "lpForm",
    name: "Rachel Lau",
    phone: "+65 9123 4567",
    email: "Rachel@Example.com",
    subject: "P5 Maths",
    region: "Tampines",
    budget: "40",
    notes: "Weekday evenings, home tuition",
    trafficSource: "ChatGPT Ads",
    oppref: "gAAAAA+token",
    page: "https://tutortrust.sg/get-a-tutor/?utm_source=chatgpt&utm_medium=cpc",
    landingPage: "/get-a-tutor/",
    utm_source: "chatgpt",
    utm_medium: "cpc",
    leadId: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
    language: "en",
    timestamp: "2026-12-12T04:00:00.000Z",
  }), deps);
  assert.equal(res.status, 200);
  const saved = store.db.get("lead:aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa:lpForm");
  assert.equal(saved.form, "lpForm");
  assert.equal(saved.name, "Rachel Lau");
  assert.equal(saved.phone, "+65 9123 4567");
  assert.equal(saved.email, "Rachel@Example.com");
  assert.equal(saved.subject, "P5 Maths");
  assert.equal(saved.region, "Tampines");
  assert.equal(saved.budget, "40");
  assert.equal(saved.notes, "Weekday evenings, home tuition");
  assert.equal(saved.trafficSource, "ChatGPT Ads");
  assert.equal(saved.oppref, "gAAAAA+token");
  assert.equal(saved.utm_source, "chatgpt");
  assert.equal(hooks.length, 1);
  assert.equal(hooks[0].body.event, "created");
  assert.equal(hooks[0].body.notes, "Weekday evenings, home tuition");
  assert.equal(hooks[0].body.trafficSource, "ChatGPT Ads");
  assert.equal(hooks[0].headers["x-leads-secret"], "sek");
  const ts = Math.floor(deps.now().getTime() / 1000);
  const sig = createHmac("sha256", "sek").update(`${ts}.${hooks[0].rawBody}`).digest("hex");
  assert.equal(hooks[0].headers["x-leads-signature"], `t=${ts},v1=${sig}`);
});

if (process.exitCode) process.exit(process.exitCode);
console.log("lead tests passed");
