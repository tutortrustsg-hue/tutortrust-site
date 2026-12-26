// PSLE Power Pack shop (Maths, Science, English): prices, Stripe signature check, paid-only downloads, one email per order.
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
const L = await import("../netlify/lib/packs.mjs");

// prices and what each choice delivers
assert.equal(L.order([]), null);
assert.equal(L.order(["fractions"]), null);                       // Fractions alone is free, not sold
assert.deepEqual(L.order(["ratio"]).files, ["ratio"]); assert.equal(L.order(["ratio"]).amount, 790);
assert.equal(L.order(["speed", "ratio", "ratio"]).amount, 1490);   // duplicates ignored
assert.equal(L.order(["percentage", "ratio", "speed"]).amount, 1790);
const all = L.order(L.PAID); assert.equal(all.amount, 2900); assert.equal(all.files.length, 6); assert.ok(all.all);
assert.equal(L.order(["hack"]), null);
// Science and English: 6 paid topics each, the free topic is added when all 6 are bought
assert.equal(L.order(["sci_heat"]), null); assert.equal(L.order(["eng_grammar"]), null);
assert.equal(L.order(["sci_light"]).amount, 790); assert.equal(L.order(["sci_light"]).series, "science");
const sciAll = L.order(L.SERIES.science.paid); assert.equal(sciAll.amount, 2900); assert.equal(sciAll.files.length, 7); assert.ok(sciAll.files.includes("sci_heat"));
assert.equal(L.order(L.SERIES.english.paid.slice(0, 5)).amount, 2790);
assert.equal(L.order(["chi_lang", "chi_cloze"]).amount, 1490);
assert.equal(L.order(L.SERIES.chinese.paid).amount, 2900);
assert.deepEqual(L.order(["eng_vocab", "ratio"]).files, ["eng_vocab"]);   // one series per order: the first topic decides
assert.equal(new Set(Object.keys(L.TOPICS)).size, 27);

// Stripe webhook signatures
const secret = "whsec_test123", body = JSON.stringify({ type: "checkout.session.completed" }), t = Math.floor(Date.now() / 1000);
const sig = crypto.createHmac("sha256", secret).update(`${t}.${body}`).digest("hex");
assert.ok(L.verifyStripe(body, `t=${t},v1=${sig}`, secret));
assert.ok(!L.verifyStripe(body + " ", `t=${t},v1=${sig}`, secret));
assert.ok(!L.verifyStripe(body, `t=${t - 3600},v1=${crypto.createHmac("sha256", secret).update(`${t - 3600}.${body}`).digest("hex")}`, secret));
assert.ok(!L.verifyStripe(body, "", secret));

// every paid topic has an encrypted file; none of them is a readable PDF in the repo
for (const k of Object.keys(L.TOPICS)) { const b = fs.readFileSync(fs.existsSync(`netlify/packs/${k}.enc`) ? `netlify/packs/${k}.enc` : `pk/${k}.enc`); assert.ok(b.length > 100000); assert.notEqual(b.subarray(28, 33).toString(), "%PDF-"); }
for (const f of ["psle-maths-power-pack-fractions-free", "psle-science-power-pack-heat-free", "psle-english-power-pack-grammar-free", "psle-chinese-power-pack-vocabulary-free"]) assert.ok(fs.readFileSync(`downloads/${f}.pdf`).subarray(0, 5).toString() === "%PDF-");

// paidOrder + download + fulfil against a fake Stripe and a fake email service
const sessions = {
  cs_test_paid: { id: "cs_test_paid", created: Math.floor(Date.now() / 1000), payment_status: "paid", amount_total: 1790, currency: "sgd", metadata: { kind: "powerpack", topics: "percentage,ratio,speed" }, customer_details: { email: "parent@example.com" } },
  cs_test_unpaid: { id: "cs_test_unpaid", created: Math.floor(Date.now() / 1000), payment_status: "unpaid", metadata: { kind: "powerpack", topics: "ratio" } },
  cs_test_other: { id: "cs_test_other", created: Math.floor(Date.now() / 1000), payment_status: "paid", metadata: { kind: "something-else" } },
};
const sent = [];
globalThis.fetch = async (u, o = {}) => {
  u = String(u);
  if (u.startsWith("https://api.stripe.com/v1/checkout/sessions/")) { const id = decodeURIComponent(u.split("/").pop()); return new Response(JSON.stringify(sessions[id] || { error: { message: "No such session" } }), { status: sessions[id] ? 200 : 404 }); }
  if (u === "https://api.stripe.com/v1/checkout/sessions") { const f = new URLSearchParams(o.body); assert.equal(f.get("line_items[0][price_data][currency]"), "sgd"); return new Response(JSON.stringify({ id: "cs_test_new", url: "https://checkout.stripe.com/c/pay/cs_test_new", _amount: f.get("line_items[0][price_data][unit_amount]"), _topics: f.get("metadata[topics]") })); }
  if (u === "https://api.resend.com/emails") { sent.push(JSON.parse(o.body)); return new Response(JSON.stringify({ id: "em_1" })); }
  throw new Error("unexpected fetch " + u);
};
process.env.STRIPE_SECRET_KEY = "sk_test_x"; process.env.RESEND_API_KEY = "re_x";
const s = await L.createCheckout(L.order(["circles", "algebra"])); assert.equal(s._amount, "1490"); assert.equal(s._topics, "algebra,circles");
assert.equal(await L.paidOrder("not-a-session"), null);
assert.equal((await L.paidOrder("cs_test_unpaid")).paid, false);
assert.equal((await L.paidOrder("cs_test_other")).paid, false);
const o = await L.paidOrder("cs_test_paid"); assert.ok(o.paid); assert.deepEqual(o.files, ["percentage", "ratio", "speed"]); assert.equal(o.email, "parent@example.com");
const mem = new Map(), store = { get: async k => mem.get(k) ?? null, setJSON: async (k, v) => { mem.set(k, structuredClone(v)) } };
assert.ok((await L.fulfil(store, o, "cs_test_paid")).sent);
assert.ok((await L.fulfil(store, o, "cs_test_paid")).already);     // the webhook and the thank-you page don't send twice
assert.equal(sent.length, 1); assert.deepEqual(sent[0].to, ["parent@example.com"]); assert.match(sent[0].html, /pack-download\?s=cs_test_paid&amp;t=ratio/);

// HitPay: signed webhook, our own redirect token, and the amount must match the topics
assert.ok(L.verifyHitpay('{"id":"x"}', crypto.createHmac("sha256", "salt1").update('{"id":"x"}').digest("hex"), "salt1"));
assert.ok(!L.verifyHitpay('{"id":"y"}', crypto.createHmac("sha256", "salt1").update('{"id":"x"}').digest("hex"), "salt1"));
assert.ok(!L.verifyHitpay('{"id":"x"}', "", "salt1"));
assert.ok(L.validEmail("mum@example.com") && !L.validEmail("mum@") && !L.validEmail(""));
const HP = {}; const prevFetch = globalThis.fetch;
globalThis.fetch = async (u, o = {}) => {
  u = String(u);
  if (u === "https://api.hit-pay.com/v1/payment-requests") {
    assert.equal(o.headers["X-BUSINESS-API-KEY"], "hp_key"); const f = new URLSearchParams(o.body);
    assert.deepEqual(f.getAll("payment_methods[]"), ["paynow_online", "card"]);
    const id = "9e9be41b-1111-2222-3333-444455556666"; HP[id] = { id, status: "pending", amount: f.get("amount"), email: f.get("email"), reference_number: f.get("reference_number"), created_at: new Date().toISOString(), _redirect: f.get("redirect_url") };
    return new Response(JSON.stringify({ ...HP[id], url: "https://securecheckout.hit-pay.com/payment-request/@tutortrust/" + id }));
  }
  const m = /^https:\/\/api\.hit-pay\.com\/v1\/payment-requests\/(.+)$/.exec(u);
  if (m) return HP[m[1]] ? new Response(JSON.stringify(HP[m[1]])) : new Response("{}", { status: 404 });
  return prevFetch(u, o);
};
delete process.env.STRIPE_SECRET_KEY; process.env.HITPAY_API_KEY = "hp_key"; assert.equal(L.provider(), "hitpay");
const hmem = new Map(), hstore = { get: async k => hmem.get(k) ?? null, setJSON: async (k, v) => { hmem.set(k, structuredClone(v)) } };
const made = await L.createHitpay(L.order(["speed", "percentage", "ratio"]), " dad@example.com ", hstore);
const rec = HP[made.id]; assert.equal(rec.amount, "17.90"); assert.equal(rec.email, "dad@example.com"); assert.match(rec.reference_number, /^PP-percentage\.ratio\.speed-[a-f0-9]{8}$/);
const token = new URL(rec._redirect).searchParams.get("pp"); assert.equal(await L.hitpayIdFor(hstore, token), made.id); assert.equal(await L.hitpayIdFor(hstore, "bad"), null);
assert.equal((await L.paidOrder("hp_" + made.id)).paid, false);           // still pending
rec.status = "completed"; const ho = await L.paidOrder("hp_" + made.id); assert.ok(ho.paid); assert.deepEqual(ho.files, ["percentage", "ratio", "speed"]); assert.equal(ho.email, "dad@example.com");
rec.amount = "7.90"; assert.equal((await L.paidOrder("hp_" + made.id)).paid, false); rec.amount = "17.90";   // underpaid
const n0 = sent.length; assert.ok((await L.fulfil(hstore, ho, "hp_" + made.id)).sent); assert.ok((await L.fulfil(hstore, ho, "hp_" + made.id)).already); assert.equal(sent.length, n0 + 1);
assert.match(sent.at(-1).html, /pack-download\?s=hp_9e9be41b/);
// a Science order on HitPay: underscores in the reference, and the thank-you page of the Science pack
const sm = await L.createHitpay(L.order(["sci_webs", "sci_light"]), "mum@example.com", hstore); const srec = HP[sm.id];
assert.match(srec.reference_number, /^PP-sci_light\.sci_webs-[a-f0-9]{8}$/); assert.match(srec._redirect, /\/psle-science-power-pack\/thank-you\/\?pp=/);
srec.status = "completed"; const so = await L.paidOrder("hp_" + sm.id); assert.ok(so.paid); assert.deepEqual(so.files, ["sci_light", "sci_webs"]);
assert.match(L.emailFor("hp_x", so.files).subject, /PSLE Science Power Pack: Light, Food Webs/);
globalThis.fetch = prevFetch; process.env.STRIPE_SECRET_KEY = "sk_test_x";

// the download function only serves paid topics, and the file decrypts to the original PDF
const key = crypto.randomBytes(32), pdf = Buffer.from("%PDF-1.7 test pack");
const iv = crypto.randomBytes(12), c = crypto.createCipheriv("aes-256-gcm", key, iv), ct = Buffer.concat([c.update(pdf), c.final()]);
fs.mkdirSync("/tmp/packtest/netlify/packs", { recursive: true }); fs.writeFileSync("/tmp/packtest/netlify/packs/ratio.enc", Buffer.concat([iv, c.getAuthTag(), ct]));
const cwd = process.cwd(); process.chdir("/tmp/packtest"); process.env.PACK_KEY = key.toString("base64");
const dl = (await import("../netlify/functions/pack-download.mjs")).default;
let r = await dl(new Request("https://tutortrust.sg/api/pack-download?s=cs_test_paid&t=ratio")); assert.equal(r.status, 200); assert.equal(Buffer.from(await r.arrayBuffer()).toString(), "%PDF-1.7 test pack");
r = await dl(new Request("https://tutortrust.sg/api/pack-download?s=cs_test_paid&t=circles")); assert.equal(r.status, 403);
r = await dl(new Request("https://tutortrust.sg/api/pack-download?s=cs_test_unpaid&t=ratio")); assert.equal(r.status, 403);
r = await dl(new Request("https://tutortrust.sg/api/pack-download?s=cs_test_paid&t=../../etc")); assert.equal(r.status, 404);
process.chdir(cwd);
// the shop and thank-you pages' scripts must parse (a stray $' or apostrophe once broke the picker)
for (const f of ["maths", "science", "english", "chinese"].flatMap(k => [`dist/psle-${k}-power-pack/index.html`, `dist/psle-${k}-power-pack/thank-you/index.html`])) {
  const html = fs.readFileSync(f, "utf8");
  const js = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(x => /pp|pack-order/.test(x));
  assert.ok(js.length, "no shop script in " + f);
  for (const x of js) new Function(x);
}
console.log("power pack shop tests passed");
