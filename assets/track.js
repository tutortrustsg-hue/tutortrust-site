/* Lead attribution for Tutor Trust SG.
   Remembers how a visitor first arrived (search engine, AI assistant, social, direct) and which page they landed on,
   adds a short note to WhatsApp enquiries, and sends a "generate_lead" event to Google Analytics when it is installed.
   Also sends Quick Request and contact-form enquiries to /api/lead before WhatsApp opens.
   Sets no cookies. First-touch source and the session lead id stay in sessionStorage. */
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
  function campaignQuery() {
    var q = new URLSearchParams(location.search), o = {}, keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "gclid"];
    for (var i = 0; i < keys.length; i++) {
      var v = q.get(keys[i]);
      if (v) o[keys[i]] = String(v).slice(0, 200);
    }
    return o;
  }
  function hasCampaign(o) { return !!(o && (o.utm_source || o.utm_medium || o.utm_campaign || o.utm_content || o.gclid)); }
  var src = null;
  try { src = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { src = null; }
  if (!src) {
    src = { l: location.pathname, s: srcFromReferrer(), q: campaignQuery() };
    try { sessionStorage.setItem(KEY, JSON.stringify(src)); } catch (e) {}
  } else if (!hasCampaign(src.q) && hasCampaign(campaignQuery())) {
    src.q = campaignQuery();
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

  /* Save the enquiry before WhatsApp opens, so it is kept even if the parent never presses Send.
     Deferred with the rest of this file. The confirmation is inserted only after a valid submit.
     The honeypot is a 1px field and does not change the form's layout. */
  var CONFIRM = {
    en: "We've received your request. If WhatsApp didn't open, we'll reach out to you shortly.",
    zh: "我们已收到您的申请。如果 WhatsApp 没有打开，我们会尽快与您联系。",
    ms: "Kami telah menerima permintaan anda. Jika WhatsApp tidak terbuka, kami akan menghubungi anda sebentar lagi.",
    ta: "உங்கள் கோரிக்கையைப் பெற்றுள்ளோம். WhatsApp திறக்காவிட்டால், விரைவில் உங்களைத் தொடர்புகொள்வோம்."
  };
  function siteLang() {
    try {
      var v = JSON.parse(localStorage.getItem("tt-lang") || "null");
      if (v && CONFIRM[v]) return v;
    } catch (e) {}
    var h = (document.documentElement.lang || "").toLowerCase();
    if (h.indexOf("zh") === 0) return "zh";
    if (h === "ms" || h === "ta") return h;
    return "en";
  }
  function sessionLeadId() {
    var idKey = "tt-lead-id";
    try {
      var id = sessionStorage.getItem(idKey);
      if (id && /^[A-Za-z0-9-]{8,80}$/.test(id)) return id;
      id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : ("tt" + Date.now().toString(36) + Math.random().toString(36).slice(2, 12));
      sessionStorage.setItem(idKey, id);
      return id;
    } catch (e) {
      return "tt" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    }
  }
  function fieldVal(form, name) {
    var el = form.elements[name];
    return el ? String(el.value || "").trim() : "";
  }
  function formReady(form) {
    if (form.id === "tutorForm") {
      return ["name", "phone", "email", "category", "subjects", "regions", "rate", "experience"].every(function (k) { return fieldVal(form, k); });
    }
    if (!fieldVal(form, "name") || !fieldVal(form, "phone") || !fieldVal(form, "subject")) return false;
    if (form.id === "contactForm" && fieldVal(form, "loc") !== "online" && !fieldVal(form, "region")) return false;
    return true;
  }
  function showConfirm(form) {
    var el = form.nextElementSibling;
    if (!el || !el.classList || !el.classList.contains("lead-confirm")) {
      el = document.createElement("p");
      el.className = "lead-confirm";
      el.setAttribute("role", "status");
      el.setAttribute("data-en", CONFIRM.en);
      el.setAttribute("data-zh", CONFIRM.zh);
      el.setAttribute("data-ms", CONFIRM.ms);
      el.setAttribute("data-ta", CONFIRM.ta);
      form.insertAdjacentElement("afterend", el);
    }
    var code = siteLang();
    el.textContent = CONFIRM[code] || CONFIRM.en;
    el.classList.add("is-on");
  }
  function armHoneypot(form) {
    if (!form || form.querySelector('input[name="company"]')) return;
    if (window.getComputedStyle(form).position === "static") form.style.position = "relative";
    var input = document.createElement("input");
    input.type = "text";
    input.name = "company";
    input.tabIndex = -1;
    input.autocomplete = "off";
    input.setAttribute("aria-hidden", "true");
    input.setAttribute("data-lpignore", "true");
    input.style.cssText = "position:absolute;left:0;top:0;width:1px;height:1px;margin:0;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0)";
    form.appendChild(input);
  }
  function sendLead(body) {
    var url = "/api/lead";
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: "application/json" }))) return;
    } catch (e) {}
    try {
      fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: body, keepalive: true, credentials: "same-origin" });
    } catch (e) {}
  }
  function capture(form) {
    if (!form || (form.id !== "miniForm" && form.id !== "contactForm" && form.id !== "tutorForm" && form.id !== "guideForm") || form._ttLeadLock) return;
    if (!formReady(form)) return;
    form._ttLeadLock = true;
    setTimeout(function () { form._ttLeadLock = false; }, 0);
    var q = (src && src.q) || {}, live = campaignQuery();
    function pick(k) { return q[k] || live[k] || ""; }
    var tutor = form.id === "tutorForm";
    var payload = {
      form: form.id,
      name: fieldVal(form, "name"),
      phone: fieldVal(form, "phone"),
      subject: tutor ? fieldVal(form, "subjects") : fieldVal(form, "subject"),
      format: fieldVal(form, "loc"),
      region: tutor ? fieldVal(form, "regions") : fieldVal(form, "region"),
      budget: fieldVal(form, "budget"),
      company: fieldVal(form, "company"),
      page: location.href,
      landingPage: (src && src.l) || location.pathname,
      referrer: document.referrer || "",
      utm_source: pick("utm_source"),
      utm_medium: pick("utm_medium"),
      utm_campaign: pick("utm_campaign"),
      utm_content: pick("utm_content"),
      gclid: pick("gclid"),
      ttSource: src ? { l: src.l, s: src.s, q: q } : null,
      trafficSource: (src && src.s) || "",
      language: siteLang(),
      timestamp: new Date().toISOString(),
      leadId: sessionLeadId()
    };
    if (tutor) {
      payload.email = fieldVal(form, "email");
      payload.category = fieldVal(form, "category");
      payload.subjects = fieldVal(form, "subjects");
      payload.regions = fieldVal(form, "regions");
      payload.rate = fieldVal(form, "rate");
      payload.experience = fieldVal(form, "experience");
    }
    sendLead(JSON.stringify(payload));
    showConfirm(form);
  }
  window.ttCaptureLead = capture;
  try { ["miniForm", "contactForm", "tutorForm", "guideForm"].forEach(function (id) { armHoneypot(document.getElementById(id)); }); } catch (e) {}
  var REQUIRED_MSG = {
    en: "Please fill in all required fields.",
    zh: "请填写所有必填项。",
    ms: "Sila isi semua ruangan wajib.",
    ta: "அனைத்துக் கட்டாய புலங்களையும் நிரப்புங்கள்."
  };
  function openTutorWhatsApp(form) {
    var lines = [
      "Hi Tutor Trust SG, I'd like to register as a tutor.",
      "",
      "Name: " + fieldVal(form, "name"),
      "WhatsApp / phone: " + fieldVal(form, "phone"),
      "Email: " + fieldVal(form, "email"),
      "Tutor category: " + fieldVal(form, "category"),
      "Subjects & levels: " + fieldVal(form, "subjects"),
      "Preferred regions or online: " + fieldVal(form, "regions"),
      "Expected hourly rate: " + fieldVal(form, "rate"),
      "Teaching experience: " + fieldVal(form, "experience")
    ];
    var text = lines.join("\n") + "\n\n(Sent from tutortrust.sg" + location.pathname + (location.hash || "") + (window.ttSrcNote ? window.ttSrcNote() : "") + ")";
    lead("whatsapp-form", form);
    window.open("https://wa.me/6593888700?text=" + encodeURIComponent(text), "_blank", "noopener");
  }
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form) return;
    if (form.id === "tutorForm") {
      e.preventDefault();
      var fields = ["name", "phone", "email", "category", "subjects", "regions", "rate", "experience"];
      var missing = fields.filter(function (k) { return !fieldVal(form, k); });
      Array.prototype.forEach.call(form.querySelectorAll("input, select, textarea"), function (el) {
        if (el.name && el.name !== "company") el.style.borderColor = missing.indexOf(el.name) >= 0 ? "#d33" : "";
      });
      var msg = document.getElementById("tutorMsg");
      if (missing.length) {
        if (msg) { msg.style.display = "block"; msg.style.color = "#c0392b"; msg.textContent = REQUIRED_MSG[siteLang()] || REQUIRED_MSG.en; }
        return;
      }
      if (msg) msg.style.display = "none";
      capture(form);
      openTutorWhatsApp(form);
      return;
    }
    if (form.id !== "miniForm" && form.id !== "contactForm" && form.id !== "guideForm") return;
    capture(form);
  }, false);

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"], a[href^="tel:"], a[href^="mailto:"]');
    if (!a) return;
    var h = a.getAttribute("href");
    lead(/wa\.me/.test(h) ? "whatsapp" : /^tel:/.test(h) ? "phone" : "email", a);
  }, true);
})();
