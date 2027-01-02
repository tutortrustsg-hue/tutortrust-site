/* Site search: opens from the magnifier in the header (or any [data-search-open]).
   The page list (/search-index.json) loads only when search is opened. */
(function () {
  "use strict";
  var me = document.currentScript || document.querySelector('script[src*="assets/search.js"]');
  var ROOT = me ? me.src.replace(/assets\/search\.js.*$/, "") : "/";
  var TEXT = {
    en: ["Search notes, papers and tutors", "Try “P5 science”, “sec 1 maths paper” or “Tampines”", "No pages found. Ask us on WhatsApp", "Close", "Popular"],
    zh: ["搜索笔记、试卷和老师", "试试 “P5 science” 或 “sec 1 maths paper”", "没有找到。通过 WhatsApp 询问我们", "关闭", "热门"],
    ms: ["Cari nota, kertas dan tutor", "Cuba “P5 science” atau “sec 1 maths paper”", "Tiada halaman ditemui. Tanya kami di WhatsApp", "Tutup", "Popular"],
    ta: ["குறிப்புகள், தாள்கள், ஆசிரியர்களைத் தேடுங்கள்", "“P5 science” அல்லது “sec 1 maths paper” என முயலுங்கள்", "பக்கம் இல்லை. WhatsApp-இல் கேளுங்கள்", "மூடு", "பிரபலமானவை"]
  };
  var POPULAR = [["Get a tutor", "get-a-tutor/"], ["Tuition rates 2027", "tuition-rates/"], ["Practice papers with answers", "resources/practice-papers/"], ["PSLE score calculator", "psle-score-calculator/"], ["O-Level results 2027", "resources/o-level-results-2027-jae-guide/"]];
  var box, input, list, note, data, loading, last, timer, sent = "";

  function norm(s) {
    return " " + s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9\u00c0-\uffff]+/g, " ")
      .replace(/\bprimary ?([1-6])\b/g, "p$1").replace(/\b(?:secondary|s) ?([1-5])\b/g, "sec $1").replace(/\bsec([1-5])\b/g, "sec $1")
      .replace(/\bjc ([12])\b/g, "jc$1").replace(/\bmathematics\b|\bmaths\b/g, "math").replace(/\bchem\b/g, "chemistry").replace(/\bbio\b/g, "biology")
      .replace(/\bexams?\b/g, "exam").replace(/\bpapers\b/g, "paper").replace(/\btutors\b/g, "tutor").replace(/\bcentres?\b|\bcenters?\b/g, "centre").trim() + " ";
  }
  function load() {
    if (data || loading) return;
    loading = true;
    fetch(ROOT + "search-index.json").then(function (r) { return r.json(); }).then(function (j) {
      data = j.map(function (x) { return { t: x[0], u: x[1], k: x[2], n: norm(x[0] + " " + x[1].replace(/[\/-]/g, " ")), h: norm(x[0]) }; });
      run();
    }).catch(function () { loading = false; });
  }
  function find(q) {
    var words = norm(q).trim().split(" ").filter(Boolean), skip = { the: 1, a: 1, for: 1, in: 1, of: 1, and: 1, to: 1, free: 1, singapore: 1, with: 1 };
    var keep = words.filter(function (w) { return !skip[w]; }); if (!keep.length) keep = words;
    if (!keep.length) return [];
    var out = [];
    data.forEach(function (d) {
      var hit = 0, s = 0;
      keep.forEach(function (w) {
        var inTitle = d.h.indexOf(" " + w + " ") > -1, whole = inTitle || d.n.indexOf(" " + w + " ") > -1;
        if (whole || (w.length > 1 && d.n.indexOf(" " + w) > -1)) { hit++; s += inTitle ? 6 : whole ? 4 : 2; }
      });
      if (!hit || hit < Math.max(1, Math.ceil(keep.length * 0.6))) return;
      s += hit === keep.length ? 20 : 0;
      if (d.h.indexOf(" " + keep.join(" ")) > -1) s += 8;
      s -= d.u.split("/").length * 1.2 + d.t.length / 60;
      out.push([s, d, hit]);
    });
    var full = out.filter(function (o) { return o[2] === keep.length; });
    return (full.length ? full : out).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 12).map(function (o) { return o[1]; });
  }
  function row(title, url, kind) {
    var li = document.createElement("li"), a = document.createElement("a"), b = document.createElement("b"), s = document.createElement("span");
    a.href = ROOT + url; b.textContent = title; a.appendChild(b);
    if (kind) { s.textContent = kind; a.appendChild(s); }
    li.appendChild(a); list.appendChild(li);
  }
  function lang() { var l = document.getElementById("langSel"); return TEXT[l && l.value] || TEXT.en; }
  function run() {
    var q = input.value.trim(), T = lang(); list.textContent = ""; note.textContent = "";
    if (q.length < 2) { note.textContent = T[4]; POPULAR.forEach(function (p) { row(p[0], p[1]); }); return; }
    if (!data) { note.textContent = "…"; load(); return; }
    var r = find(q);
    r.forEach(function (d) { row(d.t, d.u, d.k); });
    if (!r.length) {
      var a = document.createElement("a"); a.href = "https://wa.me/6593888700?text=" + encodeURIComponent("Hi Tutor Trust SG, I'm looking for: " + q);
      a.target = "_blank"; a.rel = "noopener"; a.textContent = T[2]; note.appendChild(a);
    }
    clearTimeout(timer);
    timer = setTimeout(function () { if (q !== sent && window.gtag && !/\d{6,}|@/.test(q)) { sent = q; window.gtag("event", "search", { search_term: q.slice(0, 60), results: r.length }); } }, 1500);
  }
  function build() {
    box = document.createElement("div"); box.className = "ss"; box.hidden = true;
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
    box.innerHTML = '<div class="ss-in"><div class="ss-bar"><input type="search" autocomplete="off" enterkeyhint="search"><button type="button" class="ss-x"></button></div><p class="ss-note" aria-live="polite"></p><ul class="ss-list"></ul></div>';
    document.body.appendChild(box);
    input = box.querySelector("input"); list = box.querySelector("ul"); note = box.querySelector(".ss-note");
    input.addEventListener("input", run);
    box.addEventListener("click", function (e) { if (e.target === box || e.target.classList.contains("ss-x")) shut(); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { shut(); return; }
      if (e.key === "Enter" && e.target === input) { var f = list.querySelector("a"); if (f && input.value.trim().length > 1) location.href = f.href; return; }
      var f2 = [].slice.call(box.querySelectorAll("input,button,a")), i = f2.indexOf(document.activeElement);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); var links = [].slice.call(list.querySelectorAll("a")), k = links.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1); (links[k] || input).focus(); }
      if (e.key === "Tab" && ((e.shiftKey && i === 0) || (!e.shiftKey && i === f2.length - 1))) { e.preventDefault(); f2[e.shiftKey ? f2.length - 1 : 0].focus(); }
    });
  }
  function open(e) {
    if (e) e.preventDefault();
    if (!box) build();
    var T = lang(); last = document.activeElement;
    box.setAttribute("aria-label", T[0]); input.setAttribute("aria-label", T[0]); input.placeholder = T[1]; box.querySelector(".ss-x").textContent = T[3];
    box.hidden = false; document.documentElement.style.overflow = "hidden"; input.focus(); load(); run();
  }
  function shut() { box.hidden = true; document.documentElement.style.overflow = ""; if (last && last.focus) last.focus(); }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-search-open]"); if (b) open(e); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !/^(input|textarea|select)$/i.test((e.target.tagName || "")) && !e.target.isContentEditable && (!box || box.hidden)) open(e);
  });
})();
