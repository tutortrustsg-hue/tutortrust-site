/* OpenAI Ads matching helpers. Loaded before assets/track.js.
   Normalizes identifiers the way the Measurement Pixel documents them, then SHA-256 hashes
   in the browser. Also labels ChatGPT Ads traffic from oppref, UTMs and the referrer.
   No cookies are written here. Raw email, phone and name never leave this file. */
(function (root) {
  "use strict";

  function rawQueryParam(search, key) {
    var q = String(search || "").replace(/^\?/, "");
    if (!q || !key) return "";
    var parts = q.split("&");
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      var eq = part.indexOf("=");
      var k = eq < 0 ? part : part.slice(0, eq);
      try { k = decodeURIComponent(k.replace(/\+/g, " ")); } catch (e) { continue; }
      if (k !== key) continue;
      var raw = eq < 0 ? "" : part.slice(eq + 1);
      try { return decodeURIComponent(raw.replace(/\+/g, "%2B")); } catch (e2) { return ""; }
    }
    return "";
  }

  function isOpenAiUtmSource(utm) {
    var s = String(utm || "").trim().toLowerCase();
    if (!s) return false;
    return s === "oai" || s.indexOf("chatgpt") >= 0 || s.indexOf("chat-gpt") >= 0 || s.indexOf("openai") >= 0;
  }

  function campaignFromSearch(search) {
    var q = new URLSearchParams(String(search || ""));
    var o = {};
    var keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid"];
    for (var i = 0; i < keys.length; i++) {
      var v = q.get(keys[i]);
      if (v) o[keys[i]] = String(v).slice(0, 200);
    }
    var op = rawQueryParam(search, "oppref");
    if (!op && isOpenAiUtmSource(o.utm_source)) op = rawQueryParam(search, "click_id");
    if (op) o.oppref = String(op).slice(0, 500);
    return o;
  }

  function hasCampaign(o) {
    return !!(o && (o.utm_source || o.utm_medium || o.utm_campaign || o.utm_content || o.utm_term || o.gclid || o.gbraid || o.wbraid || o.oppref));
  }

  function referrerHost(referrer) {
    try { return referrer ? new URL(referrer).hostname.replace(/^www\./, "") : ""; } catch (e) { return ""; }
  }

  function referrerLabel(referrer, hostname) {
    var h = referrerHost(referrer);
    var self = String(hostname || "").replace(/^www\./, "");
    if (!h || h === self) return "Direct";
    var rules = [
      [/(^|\.)google\./, "Google search"],
      [/bing\.com$/, "Bing search"],
      [/duckduckgo\.com$/, "DuckDuckGo"],
      [/yahoo\./, "Yahoo search"],
      [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$|(^|\.)openai\.com$/, "ChatGPT"],
      [/perplexity\.ai$/, "Perplexity"],
      [/claude\.ai$/, "Claude"],
      [/gemini\.google\.com$/, "Gemini"],
      [/copilot\.microsoft\.com$/, "Copilot"],
      [/(facebook\.com|fb\.com|m\.facebook\.com|l\.facebook\.com)$/, "Facebook"],
      [/instagram\.com$/, "Instagram"],
      [/(linkedin\.com|lnkd\.in)$/, "LinkedIn"],
      [/(t\.co|twitter\.com|x\.com)$/, "X"],
      [/(share\.google|maps\.google\.)/, "Google Maps"]
    ];
    for (var i = 0; i < rules.length; i++) if (rules[i][0].test(h)) return rules[i][1];
    return h;
  }

  /* opts.search, opts.referrer, opts.hostname, opts.cookieOppref (only used when nothing else identifies the visit). */
  function sourceLabel(opts) {
    opts = opts || {};
    var camp = campaignFromSearch(opts.search || "");
    if (camp.oppref || isOpenAiUtmSource(camp.utm_source)) return "ChatGPT Ads";
    if (camp.utm_source) return camp.utm_source + (camp.utm_medium ? " / " + camp.utm_medium : "");
    if (camp.gclid || camp.gbraid || camp.wbraid) return "Google Ads";
    var ref = referrerLabel(opts.referrer, opts.hostname);
    if (ref !== "Direct") return ref;
    if (opts.cookieOppref) return "ChatGPT Ads";
    return "Direct";
  }

  function normalizeEmail(raw) {
    var s = String(raw == null ? "" : raw).trim().toLowerCase();
    if (!s || s.indexOf("@") < 1 || /\s/.test(s)) return "";
    return s;
  }

  /* Keep the country calling code. Singapore numbers typed as 8 local digits get 65 prefixed.
     +65 9123 4567, 91234567 and 065-9123-4567 all become 6591234567. */
  function normalizePhone(raw) {
    var s = String(raw == null ? "" : raw).replace(/[\s().\-]/g, "");
    if (s.charAt(0) === "+") s = s.slice(1);
    s = s.replace(/^0+/, "");
    if (!/^\d+$/.test(s)) s = s.replace(/\D/g, "").replace(/^0+/, "");
    if (!s) return "";
    if (s.length === 8) s = "65" + s;
    if (s.length < 8 || s.length > 15) return "";
    return s;
  }

  function normalizeNamePart(raw) {
    return String(raw == null ? "" : raw)
      .toLowerCase()
      .replace(/[\u0000-\u0020!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/g, "");
  }

  function splitName(raw) {
    var parts = String(raw == null ? "" : raw).trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return { first: "", last: "" };
    return {
      first: normalizeNamePart(parts[0]),
      last: normalizeNamePart(parts.slice(1).join(" "))
    };
  }

  function sha256Hex(value) {
    try {
      if (!value || !root.crypto || !root.crypto.subtle || typeof root.TextEncoder !== "function") return Promise.resolve("");
      return root.crypto.subtle.digest("SHA-256", new root.TextEncoder().encode(value)).then(function (buf) {
        var bytes = new Uint8Array(buf);
        var hex = "";
        for (var i = 0; i < bytes.length; i++) {
          var b = bytes[i].toString(16);
          hex += b.length === 1 ? "0" + b : b;
        }
        return hex;
      }, function () { return ""; });
    } catch (e) {
      return Promise.resolve("");
    }
  }

  root.ttOaiMatch = {
    rawQueryParam: rawQueryParam,
    isOpenAiUtmSource: isOpenAiUtmSource,
    campaignFromSearch: campaignFromSearch,
    hasCampaign: hasCampaign,
    referrerLabel: referrerLabel,
    sourceLabel: sourceLabel,
    normalizeEmail: normalizeEmail,
    normalizePhone: normalizePhone,
    normalizeNamePart: normalizeNamePart,
    splitName: splitName,
    sha256Hex: sha256Hex
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
