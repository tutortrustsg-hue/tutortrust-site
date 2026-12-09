/* Lead attribution for Tutor Trust SG.
   Remembers how a visitor first arrived (search engine, AI assistant, social, direct) and which page they landed on,
   adds a short note to WhatsApp enquiries, and sends a "generate_lead" event to Google Analytics when it is installed.
   Stores nothing outside this browser tab (sessionStorage), sets no cookies of its own. */
(function () {
  "use strict";
  var KEY = "tt-src";
  function srcFromReferrer() {
    var q = new URLSearchParams(location.search);
    if (q.get("utm_source")) return q.get("utm_source") + (q.get("utm_medium") ? " / " + q.get("utm_medium") : "");
    if (q.get("gclid") || q.get("gbraid") || q.get("wbraid")) return "Google Ads";
    var r = document.referrer, h = "";
    try { h = r ? new URL(r).hostname.replace(/^www\./, "") : ""; } catch (e) { h = ""; }
    if (!h || h === location.hostname.replace(/^www\./, "")) return "Direct";
    var M = [[/(^|\.)google\./, "Google search"], [/bing\.com$/, "Bing search"], [/duckduckgo\.com$/, "DuckDuckGo"], [/yahoo\./, "Yahoo search"],
      [/(chatgpt\.com|chat\.openai\.com|openai\.com)$/, "ChatGPT"], [/perplexity\.ai$/, "Perplexity"], [/claude\.ai$/, "Claude"],
      [/gemini\.google\.com$/, "Gemini"], [/copilot\.microsoft\.com$/, "Copilot"],
      [/(facebook\.com|fb\.com|m\.facebook\.com|l\.facebook\.com)$/, "Facebook"], [/instagram\.com$/, "Instagram"],
      [/(linkedin\.com|lnkd\.in)$/, "LinkedIn"], [/(t\.co|twitter\.com|x\.com)$/, "X"], [/(share\.google|maps\.google\.)/, "Google Maps"]];
    for (var i = 0; i < M.length; i++) if (M[i][0].test(h)) return M[i][1];
    return h;
  }
  var src = null;
  try { src = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { src = null; }
  if (!src) {
    src = { l: location.pathname, s: srcFromReferrer() };
    try { sessionStorage.setItem(KEY, JSON.stringify(src)); } catch (e) {}
  }
  window.ttSource = src;
  // short note added to WhatsApp messages, e.g. " · via Google search · first page /tuition-rates/"
  window.ttSrcNote = function () {
    var parts = [];
    if (src.s && src.s !== "Direct") parts.push("via " + src.s);
    if (src.l && src.l !== location.pathname) parts.push("first page " + src.l);
    return parts.length ? " · " + parts.join(" · ") : "";
  };
  function lead(kind, el) {
    var data = { event: "generate_lead", lead_channel: kind, page_path: location.pathname, landing_page: src.l, traffic_source: src.s,
      cta: (el && el.tagName === "A" && (el.getAttribute("data-cta") || (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60))) || kind };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(data);
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", { lead_channel: kind, landing_page: src.l, traffic_source: src.s, cta: data.cta });
    }
    // ChatGPT ads conversion (OpenAI pixel). One per channel per visit, so double taps don't count twice.
    if (typeof window.oaiq === "function") {
      var k = "tt-oai-" + kind;
      var done = false; try { done = sessionStorage.getItem(k) === "1"; sessionStorage.setItem(k, "1"); } catch (e) {}
      if (!done) window.oaiq("measure", "lead_created", { type: "customer_action" });
    }
  }
  window.ttLead = lead;
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"], a[href^="tel:"], a[href^="mailto:"]');
    if (!a) return;
    var h = a.getAttribute("href");
    lead(/wa\.me/.test(h) ? "whatsapp" : /^tel:/.test(h) ? "phone" : "email", a);
  }, true);
})();
