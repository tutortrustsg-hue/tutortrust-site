/* Lead attribution for Tutor Trust SG.
   Remembers how a visitor first arrived (search engine, AI assistant, ads, social, direct) and which page they landed on,
   adds a short note to WhatsApp enquiries, and sends a "generate_lead" event to Google Analytics when it is installed.
   An OpenAI click id (oppref), a ChatGPT/OpenAI UTM source, or the pixel's __oppref cookie is labelled "ChatGPT Ads".
   A chatgpt.com referrer without those signals stays "ChatGPT". The WhatsApp note and the /api/lead row use that label.
   lead_created is sent to the OpenAI pixel on a real enquiry: a successful form submit, or a WhatsApp / phone / email tap.
   A second tap on the same channel within 5 seconds is ignored. Hashed email, phone and name are attached when the form has them.
   Also sends Quick Request and contact-form enquiries to /api/lead before WhatsApp opens.
   Sets no cookies. First-touch source and the session lead id stay in sessionStorage. */
(function () {
  "use strict";
  var KEY = "tt-src";
  var DEDUP_MS = 5000;
  var M = window.ttOaiMatch || {};
  function saveSrc() { try { sessionStorage.setItem(KEY, JSON.stringify(src)); } catch (e) {} }
  function cookieVal(name) {
    var parts = String(document.cookie || "").split("; ");
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      var eq = p.indexOf("=");
      if ((eq < 0 ? p : p.slice(0, eq)) !== name) continue;
      try { return decodeURIComponent(eq < 0 ? "" : p.slice(eq + 1)).slice(0, 500); } catch (e) { return ""; }
    }
    return "";
  }
  function campaignQuery() {
    if (M.campaignFromSearch) return M.campaignFromSearch(location.search);
    return {};
  }
  function hasCampaign(o) { return M.hasCampaign ? M.hasCampaign(o) : !!(o && (o.utm_source || o.gclid || o.oppref)); }
  function labelFor(search, allowCookie) {
    if (!M.sourceLabel) return "Direct";
    return M.sourceLabel({
      search: search,
      referrer: document.referrer,
      hostname: location.hostname,
      cookieOppref: allowCookie ? cookieVal("__oppref") : ""
    });
  }
  var src = null;
  try { src = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { src = null; }
  var liveQ = campaignQuery();
  var liveLabel = labelFor(location.search, !hasCampaign(liveQ));
  if (liveLabel === "ChatGPT Ads" && !liveQ.oppref) {
    var cookieOp = cookieVal("__oppref");
    if (cookieOp) liveQ.oppref = cookieOp;
  }
  if (!src || typeof src !== "object" || Array.isArray(src)) {
    src = { l: location.pathname, s: liveLabel, q: liveQ };
    saveSrc();
  } else if (liveQ.oppref || (M.isOpenAiUtmSource && M.isOpenAiUtmSource(liveQ.utm_source))) {
    src.s = "ChatGPT Ads";
    src.q = Object.assign({}, src.q || {}, liveQ);
    saveSrc();
  } else if (!hasCampaign(src.q) && hasCampaign(liveQ)) {
    src.q = liveQ;
    if (liveLabel && liveLabel !== "Direct") src.s = liveLabel;
    saveSrc();
  }
  window.ttSource = src;
  // short note added to WhatsApp messages, e.g. " · via ChatGPT Ads · first page /get-a-tutor/"
  window.ttSrcNote = function () {
    var parts = [];
    if (src.s && src.s !== "Direct") parts.push("via " + src.s);
    if (src.l && src.l !== location.pathname) parts.push("first page " + src.l);
    return parts.length ? " · " + parts.join(" · ") : "";
  };
  function keepCampaignOnSite(e) {
    var q = (src && src.q) || {};
    var a = e.target && e.target.closest && e.target.closest("a[href]");
    if (!a || !hasCampaign(q)) return;
    var u;
    try { u = new URL(a.href, location.href); } catch (err) { return; }
    if (u.origin !== location.origin) return;
    var keys = ["oppref", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid"];
    var changed = false;
    for (var i = 0; i < keys.length; i++) {
      if (q[keys[i]] && !u.searchParams.get(keys[i])) {
        u.searchParams.set(keys[i], q[keys[i]]);
        changed = true;
      }
    }
    if (changed) a.href = u.pathname + u.search + u.hash;
  }
  document.addEventListener("click", keepCampaignOnSite, true);
  function fieldBits(el) {
    var out = { name: "", phone: "", email: "", externalId: sessionLeadId() };
    if (!el || !el.elements) return out;
    ["name", "phone", "email"].forEach(function (k) {
      var f = el.elements[k];
      if (f && f.value) out[k] = String(f.value).trim();
    });
    return out;
  }
  function hashedUser(bits) {
    var user = { country: "SG" };
    if (!M.sha256Hex) return Promise.resolve(user);
    var names = M.splitName ? M.splitName(bits.name) : { first: "", last: "" };
    var jobs = [];
    function add(field, value) {
      if (!value) return;
      jobs.push(M.sha256Hex(value).then(function (hex) {
        if (hex && /^[0-9a-f]{64}$/.test(hex)) user[field] = hex;
      }));
    }
    add("email_sha256", M.normalizeEmail ? M.normalizeEmail(bits.email) : "");
    add("phone_number_sha256", M.normalizePhone ? M.normalizePhone(bits.phone) : "");
    add("external_id_sha256", String(bits.externalId || "").trim());
    add("first_name_sha256", names.first);
    add("last_name_sha256", names.last);
    return Promise.all(jobs).then(function () { return user; });
  }
  function publishLead(user, eventId) {
    if (typeof window.oaiq !== "function") return;
    try {
      var cfg = { user: user && user.country ? user : { country: "SG" } };
      if (typeof window.ttOaiPixel === "string" && /^[A-Za-z0-9_-]{8,64}$/.test(window.ttOaiPixel)) cfg.pixelId = window.ttOaiPixel;
      window.oaiq("init", cfg);
      window.oaiq("measure", "lead_created", { type: "customer_action" }, { event_id: eventId });
    } catch (e) {}
  }
  function lead(kind, el) {
    var now = Date.now();
    var dedupKey = "tt-oai-" + kind;
    var prev = 0;
    try { prev = parseInt(sessionStorage.getItem(dedupKey) || "0", 10) || 0; } catch (e) {}
    if (prev && now - prev < DEDUP_MS) return;
    try { sessionStorage.setItem(dedupKey, String(now)); } catch (e) {}
    var data = { event: "generate_lead", lead_channel: kind, page_path: location.pathname, landing_page: src.l, traffic_source: src.s,
      cta: (el && el.tagName === "A" && (el.getAttribute("data-cta") || (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60))) || kind };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(data);
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", { lead_channel: kind, landing_page: src.l, traffic_source: src.s, cta: data.cta });
    }
    var bits = fieldBits(el);
    var eventId = String(bits.externalId + "-" + kind + "-" + now.toString(36)).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 120);
    var countryOnly = { country: "SG" };
    var pending = hashedUser(bits);
    var timeout = new Promise(function (resolve) { setTimeout(function () { resolve(countryOnly); }, 1500); });
    Promise.race([pending, timeout]).then(function (user) { publishLead(user, eventId); }, function () { publishLead(countryOnly, eventId); });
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
    if (!form || (form.id !== "miniForm" && form.id !== "contactForm" && form.id !== "tutorForm" && form.id !== "guideForm" && form.id !== "lpForm" && form.id !== "talkForm" && form.id !== "referForm" && form.id !== "courseForm") || form._ttLeadLock) return;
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
      utm_term: pick("utm_term"),
      gclid: pick("gclid"),
      oppref: pick("oppref"),
      ttSource: src ? { l: src.l, s: src.s, q: q } : null,
      trafficSource: (src && src.s) || "",
      language: siteLang(),
      timestamp: new Date().toISOString(),
      leadId: sessionLeadId()
    };
    var notes = fieldVal(form, "notes");
    if (notes) payload.notes = notes;
    if (form.id === "talkForm" || form.id === "referForm" || form.id === "courseForm") { var em2 = fieldVal(form, "email"); if (em2) payload.email = em2; }
    if (form.id === "lpForm") {
      var email = fieldVal(form, "email");
      if (email) payload.email = email;
    }
    if (tutor) {
      payload.email = fieldVal(form, "email");
      payload.category = fieldVal(form, "category");
      payload.subjects = fieldVal(form, "subjects");
      payload.regions = fieldVal(form, "regions");
      payload.rate = fieldVal(form, "rate");
      payload.experience = fieldVal(form, "experience");
    }
    sendLead(JSON.stringify(payload));
    if (form.id !== "lpForm") showConfirm(form);
  }
  window.ttCaptureLead = capture;
  function submitLandingForm(form) {
    var name = fieldVal(form, "name");
    var phone = M.normalizePhone ? M.normalizePhone(fieldVal(form, "phone")) : fieldVal(form, "phone");
    var subject = fieldVal(form, "subject");
    var msg = document.getElementById("lpMsg");
    Array.prototype.forEach.call(form.querySelectorAll("input"), function (el) {
      if (!el.name || el.name === "company") return;
      var bad = (el.name === "name" && !name) || (el.name === "phone" && !phone) || (el.name === "subject" && !subject);
      el.style.borderColor = bad ? "#d33" : "";
      if (el.setAttribute) el.setAttribute("aria-invalid", bad ? "true" : "false");
    });
    if (!name || !phone || !subject) {
      if (msg) {
        msg.hidden = false;
        msg.className = "is-err";
        msg.textContent = "Please add your name, a WhatsApp number, and your child's level and subject.";
      }
      return;
    }
    capture(form);
    lead("form", form);
    if (msg) {
      msg.hidden = false;
      msg.className = "is-ok";
      msg.textContent = "We've received your request. We'll WhatsApp you a vetted tutor shortlist, usually within 24 hours.";
    }
  }
  function armForms() {
    try { ["miniForm", "contactForm", "tutorForm", "guideForm", "lpForm", "talkForm", "referForm", "courseForm"].forEach(function (id) { armHoneypot(document.getElementById(id)); }); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", armForms);
  else armForms();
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
    if (form.id === "lpForm") {
      e.preventDefault();
      submitLandingForm(form);
      return;
    }
    if (form.id !== "miniForm" && form.id !== "contactForm" && form.id !== "guideForm") return;
    capture(form);
  }, false);

  function onContactClick(e) {
    if (e.type === "auxclick" && e.button !== 1) return;
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"], a[href^="tel:"], a[href^="mailto:"]');
    if (!a) return;
    var h = a.getAttribute("href") || "";
    lead(/wa\.me/.test(h) ? "whatsapp" : /^tel:/.test(h) ? "phone" : "email", a);
  }
  document.addEventListener("click", onContactClick, true);
  document.addEventListener("auxclick", onContactClick, true);
})();
