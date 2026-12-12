// OpenAI Ads identifier normalization and traffic-source labelling.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import vm from "node:vm";

const sandbox = { crypto, TextEncoder, URL, URLSearchParams };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(new URL("../assets/oai-match.js", import.meta.url), "utf8"), sandbox);
const M = sandbox.ttOaiMatch;
assert.ok(M, "ttOaiMatch is installed");

const sha = s => createHash("sha256").update(s).digest("hex");

assert.equal(M.normalizePhone("+65 9123 4567"), "6591234567");
assert.equal(M.normalizePhone("91234567"), "6591234567");
assert.equal(M.normalizePhone("+65 (9123) 4567"), "6591234567");
assert.equal(M.normalizePhone("065-9123-4567"), "6591234567");
assert.equal(M.normalizePhone("65.9123.4567"), "6591234567");
assert.equal(M.normalizePhone("+1 (415) 555-2671"), "14155552671");
assert.equal(M.normalizePhone("123"), "");
assert.equal(M.normalizePhone(""), "");

assert.equal(M.normalizeEmail("  Test@Example.COM "), "test@example.com");
assert.equal(M.normalizeEmail("not-an-email"), "");
assert.equal(M.normalizeEmail(""), "");

assert.equal(M.normalizeNamePart("O'Connor"), "oconnor");
assert.equal(M.normalizeNamePart("Mary Jane"), "maryjane");
assert.equal(M.normalizeNamePart("José"), "josé");
assert.equal(JSON.stringify(M.splitName("Alya Tan")), JSON.stringify({ first: "alya", last: "tan" }));
assert.equal(JSON.stringify(M.splitName("Mary Jane Watson")), JSON.stringify({ first: "mary", last: "janewatson" }));
assert.equal(JSON.stringify(M.splitName("José")), JSON.stringify({ first: "josé", last: "" }));

assert.equal(await M.sha256Hex("test@example.com"), sha("test@example.com"));
assert.equal(await M.sha256Hex(M.normalizePhone("+65 9123 4567")), sha("6591234567"));
assert.equal(await M.sha256Hex(M.normalizePhone("91234567")), await M.sha256Hex(M.normalizePhone("+65 9123 4567")));
assert.equal(await M.sha256Hex(""), "");

const camp = M.campaignFromSearch("?utm_source=chatgpt&utm_medium=cpc&click_id=abc%2Bdef&utm_term=psle");
assert.equal(camp.utm_source, "chatgpt");
assert.equal(camp.utm_medium, "cpc");
assert.equal(camp.utm_term, "psle");
assert.equal(camp.oppref, "abc+def");
assert.equal(M.campaignFromSearch("?oppref=gAAAAA+token").oppref, "gAAAAA+token");
assert.equal(M.campaignFromSearch("?oppref=gAAAAA%2Btoken").oppref, "gAAAAA+token");
assert.equal(M.campaignFromSearch("?click_id=nope&utm_source=facebook").oppref, undefined);

assert.equal(M.sourceLabel({ search: "?oppref=gAAAAA", referrer: "", hostname: "tutortrust.sg" }), "ChatGPT Ads");
assert.equal(M.sourceLabel({ search: "?utm_source=chatgpt&utm_medium=cpc", hostname: "tutortrust.sg" }), "ChatGPT Ads");
assert.equal(M.sourceLabel({ search: "?utm_source=openai", hostname: "tutortrust.sg" }), "ChatGPT Ads");
assert.equal(M.sourceLabel({ search: "?utm_source=facebook&utm_medium=cpc", hostname: "tutortrust.sg" }), "facebook / cpc");
assert.equal(M.sourceLabel({ search: "?gclid=abc", hostname: "tutortrust.sg" }), "Google Ads");
assert.equal(M.sourceLabel({ search: "", referrer: "https://chatgpt.com/c/123", hostname: "tutortrust.sg" }), "ChatGPT");
assert.equal(M.sourceLabel({ search: "", referrer: "https://www.google.com/search?q=tutor", hostname: "tutortrust.sg" }), "Google search");
assert.equal(M.sourceLabel({ search: "", referrer: "", hostname: "tutortrust.sg" }), "Direct");
assert.equal(M.sourceLabel({ search: "", referrer: "", hostname: "tutortrust.sg", cookieOppref: "stored" }), "ChatGPT Ads");
assert.equal(M.sourceLabel({ search: "", referrer: "https://www.google.com/search?q=tutor", hostname: "tutortrust.sg", cookieOppref: "stored" }), "Google search");
assert.equal(M.sourceLabel({ search: "?gclid=abc", referrer: "", hostname: "tutortrust.sg", cookieOppref: "stored" }), "Google Ads");
assert.equal(M.isOpenAiUtmSource("ChatGPT"), true);
assert.equal(M.isOpenAiUtmSource("facebook"), false);

console.log("oai-match tests passed");
