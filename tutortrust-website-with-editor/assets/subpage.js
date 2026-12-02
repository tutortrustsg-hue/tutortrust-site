/* Shared script for the Subjects pages: language picker, menu, cart count, quick request form. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var get = function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  var set = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var CODES = { en: "EN", zh: "中文", ms: "BM", ta: "தமிழ்" };
  var LANG = get("tt-lang", "en"); if (!CODES[LANG]) LANG = "en";

  /* When opened from your computer (not the live site), make folder links open their index.html */
  if (location.protocol === "file:") {
    $$("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (/^(https?:|mailto:|tel:|#)/.test(h)) return;
      var parts = h.split("#");
      if (parts[0] === "" || /\/$/.test(parts[0])) a.setAttribute("href", parts[0] + "index.html" + (parts[1] !== undefined ? "#" + parts[1] : ""));
    });
  }

  function applyLang() {
    document.documentElement.lang = LANG === "zh" ? "zh-Hans" : LANG;
    $$("[data-zh]").forEach(function (el) {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = LANG === "en" ? el.dataset.en : (el.dataset[LANG] || el.dataset.en);
    });
    $$("[data-zh-ph]").forEach(function (el) {
      if (el.dataset.enPh === undefined) el.dataset.enPh = el.placeholder;
      el.placeholder = LANG === "en" ? el.dataset.enPh : (el.dataset[LANG + "Ph"] || el.dataset.enPh);
    });
    $$("[data-lang]").forEach(function (el) { el.hidden = el.dataset.lang.split(/\s+/).indexOf(LANG) < 0; });
    $("#langSel").value = LANG; $("#langCode").textContent = CODES[LANG];
    checkNav(); setTimeout(checkNav, 600);
  }
  $("#langSel").addEventListener("change", function (e) { LANG = e.target.value; set("tt-lang", LANG); applyLang(); });

  /* Header: one row → hide button → links on a second row → menu button */
  function checkNav() {
    var header = $("header.site"), nav = $(".nav"), links = $("#navLinks");
    var over = function () { return nav.scrollWidth > nav.clientWidth + 1; };
    var linksOver = function () { return over() || links.scrollWidth > links.clientWidth + 1; };
    header.classList.remove("compact", "tight", "stacked", "wrapped");
    if (window.innerWidth < 760) { header.classList.add("compact"); return; }
    if (!over()) return;
    header.classList.add("tight"); if (!over()) return;
    header.classList.remove("tight"); header.classList.add("stacked"); if (!linksOver()) return;
    header.classList.add("tight"); if (!linksOver()) return;
    if (window.innerWidth >= 1000) { header.classList.add("wrapped"); if (!over()) return; header.classList.remove("wrapped"); }
    header.classList.remove("tight", "stacked"); header.classList.add("compact");
  }
  window.addEventListener("resize", checkNav);
  window.addEventListener("load", checkNav);
  if (document.fonts) { document.fonts.ready.then(checkNav); if (document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", checkNav); }
  $("#burger").addEventListener("click", function () {
    var open = $("#navLinks").classList.toggle("open"); this.setAttribute("aria-expanded", open);
  });

  /* Cart count from the shop */
  var cart = get("tt-cart", []), badge = $("#cartCount");
  if (badge) { badge.textContent = cart.length; badge.hidden = cart.length === 0; }

  /* Footer quick request → WhatsApp */
  var mini = $("#miniForm");
  if (mini) mini.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = { name: mini.name.value.trim(), phone: mini.phone.value.trim(), subject: mini.subject.value.trim() };
    var missing = ["name", "phone", "subject"].filter(function (k) { return !d[k]; });
    $$("input", mini).forEach(function (i) { i.style.borderColor = missing.indexOf(i.name) >= 0 ? "#ff8a80" : ""; });
    if (missing.length) return;
    var zh = LANG === "zh";
    var lines = zh ? ["您好 Tutor Trust SG，我想申请补习老师。", "", "姓名：" + d.name, "电话号码：" + d.phone, "科目和年级：" + d.subject]
                   : ["Hi Tutor Trust SG, I'd like to request a tutor.", "", "Name: " + d.name, "Contact no.: " + d.phone, "Subject & level: " + d.subject];
    window.open("https://wa.me/6593888700?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });

  /* Contact page request form → WhatsApp */
  var cf = $("#contactForm");
  if (cf) {
    var WA = {
      en: { hello: "Hi Tutor Trust SG, I'd like to request a tutor.", name: "Name", phone: "Contact no.", subject: "Subject & level", loc: "Location of lessons", region: "Postal code / region", budget: "Budget", perHour: "/hour", locs: { home: "At student's house", online: "Online" }, required: "Please fill in all required fields." },
      zh: { hello: "您好 Tutor Trust SG，我想申请补习老师。", name: "姓名", phone: "电话号码", subject: "科目和年级", loc: "上课地点", region: "邮区编号 / 地区", budget: "预算", perHour: "/小时", locs: { home: "学生家中", online: "网课" }, required: "请填写所有必填项。" }
    };
    var REQ = { ms: "Sila isi semua ruangan wajib." };
    var updLoc = function () {
      var online = cf.loc.value === "online";
      $("#regionField").hidden = online; cf.region.required = !online;
      if (online) cf.region.style.borderColor = "";
    };
    $$("input[name=loc]", cf).forEach(function (r) { r.addEventListener("change", updLoc); });
    updLoc();
    cf.addEventListener("submit", function (e) {
      e.preventDefault();
      var w = WA[LANG] || WA.en, sep = LANG === "zh" ? "：" : ": ", msg = $("#formMsg");
      var d = {}; ["name", "phone", "subject", "region", "budget"].forEach(function (k) { d[k] = (cf[k] && cf[k].value || "").trim(); });
      var online = cf.loc.value === "online";
      var need = ["name", "phone", "subject"].concat(online ? [] : ["region"]);
      var missing = need.filter(function (k) { return !d[k]; });
      $$("input[required]", cf).forEach(function (i) { i.style.borderColor = missing.indexOf(i.name) >= 0 ? "#d33" : ""; });
      if (missing.length) { msg.textContent = REQ[LANG] || w.required; msg.style.display = "block"; return; }
      msg.style.display = "none";
      var lines = [w.hello, "", w.name + sep + d.name, w.phone + sep + d.phone, w.subject + sep + d.subject, w.loc + sep + w.locs[cf.loc.value],
                   online ? "" : w.region + sep + d.region, d.budget ? w.budget + sep + "$" + d.budget + w.perHour : ""];
      window.open("https://wa.me/6593888700?text=" + encodeURIComponent(lines.filter(Boolean).join("\n")), "_blank", "noopener");
    });
  }

  /* Tuition rates: highlight one tutor type in every rate table */
  function hl(col) {
    $$(".rate-table").forEach(function (t) { if (col === "0") t.removeAttribute("data-hl"); else t.setAttribute("data-hl", col); });
    $$(".tt-chip").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.col === col)); });
  }
  $$(".tt-chip").forEach(function (b) { b.addEventListener("click", function () { hl(b.dataset.col); }); });
  $$(".tt-show").forEach(function (b) { b.addEventListener("click", function () {
    hl(b.dataset.col); var t = $("#rates-table"); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }); });

  /* Budget calculator (tuition rates page) – reads the live rate tables */
  var bc = $("#budget-calculator");
  if (bc) {
    var esc2 = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
    var TYPES = [{ name: "Part-time tutor", rec: true }, { name: "Full-time tutor", rec: true }, { name: "Current / ex-MOE teacher" }];
    var LV = [];
    $$(".rate-table").forEach(function (t, ti) {
      $$("tbody tr", t).forEach(function (tr) {
        var r = [].map.call(tr.querySelectorAll("td"), function (td) {
          var n = (td.textContent.match(/\d+(?:\.\d+)?/g) || []).map(Number); return n.length ? [n[0], n[n.length - 1]] : null; });
        LV.push({ g: ti === 0 ? "Local syllabus (MOE)" : "IB, IGCSE & international", name: tr.querySelector("th").textContent.trim(), r: r });
      });
    });
    var sel = $("#bcLevel"), opt = "", grp = "", def = 0;
    LV.forEach(function (l, i) {
      if (l.g !== grp) { opt += (grp ? "</optgroup>" : "") + '<optgroup label="' + esc2(l.g) + '">'; grp = l.g; }
      opt += '<option value="' + i + '">' + esc2(l.name) + "</option>"; if (/PSLE/.test(l.name)) def = i;
    });
    sel.innerHTML = opt + "</optgroup>"; sel.value = String(def);
    var $$m = function (n) { return "$" + Math.floor(n).toLocaleString("en-SG"); };
    var calc = function () {
      var budget = Math.max(0, parseFloat($("#bcBudget").value) || 0), hrs = +$("#bcHours").value, wk = +$("#bcWeekly").value;
      var lv = LV[+sel.value], perMonth = hrs * wk * 4, cap = perMonth ? budget / perMonth : 0, fits = 0;
      var rows = TYPES.map(function (t, i) {
        var r = lv.r[i]; if (!r) return "";
        var st, lab;
        if (cap >= r[1]) { st = "ok"; lab = "✓ Within budget"; fits++; }
        else if (cap >= r[0]) { st = "part"; lab = "Some tutors · up to " + $$m(cap) + "/hr"; fits++; }
        else { st = "no"; lab = "From " + $$m(r[0] * perMonth) + "/month"; }
        return '<li class="bc-' + st + (t.rec ? " bc-rec" : "") + '"><div><b>' + t.name + "</b><small>Typically " + $$m(r[0]) + "–" + $$m(r[1]) + "/hr · " +
          $$m(r[0] * perMonth) + "–" + $$m(r[1] * perMonth) + "/month</small></div><span>" + lab + "</span></li>";
      }).join("");
      var tip = "";
      var pt = lv.r[0];
      if (!fits && pt) {
        var alt = budget / 4;
        tip = alt >= pt[0] && (hrs > 1 || wk > 1)
          ? "Tip: with one 1-hour lesson a week, your budget covers up to " + $$m(alt) + "/hr, enough for a part-time tutor at this level."
          : "A part-time tutor at this level starts from about " + $$m(pt[0] * perMonth) + " a month for this lesson plan. WhatsApp us and we'll suggest the best option for your budget.";
      } else if (/bc-ok/.test(rows)) {
        tip = "Good news: your budget works. We'll shortlist tutors within it, usually within 24 hours.";
      } else if (fits) {
        tip = "Your budget fits some tutors at this level. We'll shortlist the ones within it, usually within 24 hours.";
      }
      var msg = "Hi Tutor Trust SG, my monthly tuition budget is $" + Math.round(budget) + " for " + lv.name + ", " + wk + " lesson" + (wk > 1 ? "s" : "") + " a week of " + hrs + " hour" + (hrs === 1 ? "" : "s") + ". Can you recommend suitable tutors?";
      $("#bcOut").innerHTML = '<p class="bc-cap"><span>Your budget covers up to</span><b>' + $$m(cap) + "<small>/hr</small></b><span>" +
        perMonth + " hours of lessons a month (" + wk * 4 + " lessons × " + hrs + " hr)</span></p><ul class=\"bc-list\">" + rows + "</ul>" +
        (tip ? '<p class="bc-tip">' + tip + "</p>" : "") +
        '<a class="btn btn-wa" href="https://wa.me/6593888700?text=' + encodeURIComponent(msg) + '" target="_blank" rel="noopener">Get tutor options on WhatsApp</a>';
    };
    ["#bcBudget", "#bcLevel", "#bcHours", "#bcWeekly"].forEach(function (id) { $(id).addEventListener("input", calc); $(id).addEventListener("change", calc); });
    calc();
  }

  /* Tutor of the Month: view poster in a pop-up */
  var dlg = $("#posterDlg");
  if (dlg && dlg.showModal) {
    $$("[data-poster]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault(); var im = dlg.querySelector("img"); im.src = a.getAttribute("href"); im.alt = a.dataset.alt || ""; dlg.showModal();
      });
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest(".lb-close")) dlg.close(); });
  }

  /* Shop thank-you page: show download buttons for a paid Stripe order */
  var orderRoot = $("#orderRoot");
  if (orderRoot) {
    try { localStorage.removeItem("tt-cart"); localStorage.removeItem("tt-order"); } catch (e) {}
    var cc = $("#cartCount"); if (cc) { cc.textContent = "0"; cc.hidden = true; }
    var sid = new URLSearchParams(location.search).get("session_id");
    var e2 = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
    var show = function (h) { orderRoot.innerHTML = h; };
    var fallback = "<p>Your download links have been emailed to you. Please check your inbox (and spam folder). If they haven't arrived within 15 minutes, WhatsApp us at 9388 8700.</p>";
    if (!sid) show(fallback);
    else fetch("/api/order?session_id=" + encodeURIComponent(sid)).then(function (r) { return r.json(); }).then(function (j) {
      if (j.paid && j.items && j.items.length) {
        var until = new Date(j.expires * 1000).toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" });
        show('<ul class="dl-list">' + j.items.map(function (i) {
          return '<li><span>' + e2(i.name) + '</span><a class="btn btn-gold" href="' + e2(i.url) + '">Download</a></li>'; }).join("") + "</ul>" +
          "<p class=\"muted\">We've also emailed these links" + (j.email ? " to <b>" + e2(j.email) + "</b>" : "") + ". They work until " + until + ", so please save the files to your device.</p>");
      } else if (j.paid && j.expired) {
        show("<p>These download links have expired. WhatsApp us at 9388 8700 with your order email and we'll send fresh links.</p>");
      } else if (j.paid === false) {
        show("<p>Your payment is still being confirmed. We'll email your download links as soon as it goes through, usually within a few minutes.</p>");
      } else show(fallback);
    }).catch(function () { show(fallback); });
  }

  applyLang();
})();
