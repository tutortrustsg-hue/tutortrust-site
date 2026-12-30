/* Growth pages: the free parent talk (/talks/psle-2027-plan/) and the referral programme (/refer-a-friend/).
   Both forms go through the normal lead capture (assets/track.js → /api/lead, forms talkForm and referForm),
   then open WhatsApp with a ready message. */
module.exports = ({ BASE, esc, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG }) => {
  const faqBlock = faqs => `<div class="faq-list">${faqs.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>`;
  const faqLD = faqs => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  const formScript = (id, waIntro, fields) => `<script>
(function () {
  var f = document.getElementById("${id}"); if (!f) return;
  var msg = document.getElementById("${id}Msg");
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var need = ${JSON.stringify(fields)};
    var miss = need.filter(function (k) { return !(f[k] && f[k].value.trim()); });
    need.forEach(function (k) { if (f[k]) f[k].style.borderColor = miss.indexOf(k) >= 0 ? "#d33" : ""; });
    if (f.consent && !f.consent.checked) miss.push("consent");
    if (miss.length) { msg.style.display = "block"; msg.textContent = "Please fill in all required fields."; return; }
    msg.style.display = "none";
    if (window.ttCaptureLead) window.ttCaptureLead(f);
    var lines = [${JSON.stringify(waIntro)}, ""];
    need.concat(["email", "notes"]).forEach(function (k) { if (f[k] && f[k].value.trim()) lines.push((f[k].getAttribute("data-label") || k) + ": " + f[k].value.trim()); });
    f.innerHTML = '<p style="font-weight:700;margin:0">Thank you! We have your details. Please also send the WhatsApp message that just opened, so we can reply to you there.</p>';
    window.open("https://wa.me/6593888700?text=" + encodeURIComponent(lines.join("\\n")), "_blank", "noopener");
  });
})();
</script>`;
  const input = (id, name, label, req, extra = "") => `<label class="f${/full/.test(extra) ? " full" : ""}" for="${id}"><span>${esc(label)}</span>${req ? ' <em class="req">*</em>' : ""}<input id="${id}" name="${name}" data-label="${esc(label)}"${req ? " required" : ""} ${extra.replace("full", "")}></label>`;

  /* ---------------- free talk ---------------- */
  {
    const url = "/talks/psle-2027-plan/";
    const title = "Free PSLE 2027 Talk for Parents: Sat 23 Jan, 10am (Zoom)";
    const desc = "Free Zoom talk for P6 parents: the PSLE 2027 year plan, AL scoring, posting groups and a term-by-term study plan. Saturday 23 January 2027, 10am. Sign up free.";
    const faqs = [
      ["Is the PSLE 2027 talk free?", "Yes. The talk is free and online. Sign up with your name and mobile number, and we will send you the Zoom link before the talk."],
      ["When is the talk?", "Saturday 23 January 2027, 10am to 11am Singapore time, on Zoom."],
      ["Who is the talk for?", "Parents of children in Primary 6 in 2027, and Primary 5 parents who want to plan ahead."],
      ["Will there be a recording?", "Sign up even if you cannot attend live. We will tell everyone who signed up if a recording or the slides are shared afterwards."],
      ["Do I have to sign up for tuition?", "No. The talk is free with no obligation. If you would like a tutor afterwards, we can send profiles, with $0 agency fees and no deposit."],
    ];
    const ev = { "@context": "https://schema.org", "@type": "EducationEvent", name: "PSLE 2027 Game Plan for Parents (free Zoom talk)", description: desc,
      startDate: "2027-01-23T10:00:00+08:00", endDate: "2027-01-23T11:00:00+08:00", eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      location: { "@type": "VirtualLocation", url: BASE + url }, organizer: { "@id": BASE + "/#organization" }, performer: { "@type": "Person", name: "Rachel", jobTitle: "Founder, Tutor Trust SG", url: BASE + "/authors/rachel/" },
      offers: { "@type": "Offer", price: "0", priceCurrency: "SGD", availability: "https://schema.org/InStock", url: BASE + url, validFrom: "2026-12-31T00:00:00+08:00" },
      isAccessibleForFree: true, inLanguage: "en-SG", audience: { "@type": "EducationalAudience", educationalRole: "parent" }, image: [BASE + "/images/share/p6-maths.jpg"] };
    const main = `<section><div class="page-hero"><div class="wrap">
      ${crumbs(2, [["PSLE 2027 Plan talk", null]])}
      <span class="eyebrow">Free Zoom talk · Saturday 23 January 2027 · 10am</span>
      <h1>PSLE 2027 Game Plan for Parents</h1>
      <p>A free one-hour talk for P6 parents: how the PSLE year runs, how AL scores turn into a posting group, and a term-by-term plan for Maths, Science, English and Mother Tongue. Hosted by Rachel, founder of Tutor Trust SG.</p>
      <div class="btn-row" style="margin-top:14px"><a class="btn btn-gold" href="#signup" data-cta="talk-hero">Save my free seat</a></div>
    </div></div><div class="section"><div class="wrap narrow">
      <div class="rate-ans"><p><b>When:</b> Saturday 23 January 2027, 10am to 11am (Singapore time)<br><b>Where:</b> Zoom. We send the link to everyone who signs up.<br><b>Cost:</b> Free, no obligation<br><b>Speaker:</b> <a href="../../authors/rachel/">Rachel</a>, private tutor and founder of Tutor Trust SG</p></div>
      <h2>What we will cover</h2>
      <ol>
        <li><b>The PSLE 2027 year at a glance:</b> school terms, weighted assessments, prelims, the oral and listening exams and the written papers.</li>
        <li><b>How scoring works:</b> Achievement Levels, the PSLE score and how it becomes a Posting Group (G1, G2 or G3), with this year's cut-off points.</li>
        <li><b>A term-by-term study plan:</b> what to fix in Term 1, when to start timed papers, and how to avoid burnout before October.</li>
        <li><b>Subject by subject:</b> Maths problem sums, Science open-ended answers (the most-downloaded topic on our site), English composition and Mother Tongue oral.</li>
        <li><b>Your questions:</b> live Q&amp;A.</li>
      </ol>
      <div class="form-card" id="signup" style="margin:26px 0">
        <h2 style="font-size:1.4rem;margin:0 0 6px">Save your free seat</h2>
        <p class="hint">We send the Zoom link by WhatsApp (and email if you add one) before the talk.</p>
        <form id="talkForm" novalidate>
          <div class="fgrid">
            ${input("tName", "name", "Your name", true, 'autocomplete="name"')}
            ${input("tPhone", "phone", "WhatsApp / mobile", true, 'inputmode="tel" autocomplete="tel" placeholder="e.g. 9123 4567"')}
            ${input("tSubj", "subject", "Your child's level in 2027", true, 'placeholder="e.g. P6"')}
            ${input("tEmail", "email", "Email (optional)", false, 'type="email" autocomplete="email"')}
            ${input("tNotes", "notes", "A question for Rachel (optional)", false, "full")}
          </div>
          <input type="text" name="company" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
          <div class="form-foot"><small>Free. Submitting saves your seat and opens WhatsApp with a message you can send.</small><button class="btn btn-gold" type="submit">Save my seat</button></div>
          <p id="talkFormMsg" role="status" style="color:#c0392b;font-weight:600;margin:12px 0 0;display:none"></p>
        </form>
      </div>
      <h2>Free resources to bring</h2>
      <ul>
        <li><a href="../../psle-score-calculator/">PSLE score calculator</a> and <a href="../../secondary-schools/">every secondary school's cut-off point</a></li>
        <li><a href="../../resources/psle-practice-papers/">Free PSLE practice papers with answers</a></li>
        <li><a href="../../resources/p6-science/psle-science-answering/">PSLE Science: answering open-ended questions</a></li>
      </ul>
      <h2>Frequently asked questions</h2>
      ${faqBlock(faqs)}
    </div></div></section>
    ${formScript("talkForm", "Hi Tutor Trust SG, I signed up for the free PSLE 2027 talk on Saturday 23 January, 10am. Please send me the Zoom link.", ["name", "phone", "subject"])}`;
    writeOut("talks/psle-2027-plan/index.html", page({ depth: 2, nav: "", url, title, desc, ogType: "website",
      lds: [crumbLD([["PSLE 2027 Plan talk", url]]), ev, faqLD(faqs)], main }), ["tools/build-growth.js"]);
  }

  /* ---------------- referral ---------------- */
  {
    const url = "/refer-a-friend/";
    const title = "Refer a Friend or Sibling: Get a S$30 Voucher | Tutor Trust SG";
    const desc = "Refer a friend or add a sibling and get a S$30 NTUC FairPrice or Grab voucher after their 4th lesson. No limit on referrals. $0 agency fees for parents.";
    const faqs = [
      ["How do I get the S$30 voucher?", "Refer a new family, or ask us for a tutor for your other child. After their 4th paid lesson with a Tutor Trust SG tutor, we send you a S$30 NTUC FairPrice or Grab voucher, your choice."],
      ["What is the sibling code?", "Use the code SIBLING30 when you ask us for a tutor for a brother or sister of a child we already match. You get the S$30 voucher after the sibling's 4th paid lesson."],
      ["How does my friend mention me?", "Your friend gives us your name and mobile number when they contact us, or you fill in the form on this page with their permission. Either way works."],
      ["Is there a limit?", "No. You get a S$30 voucher for each new family or sibling who completes 4 paid lessons."],
      ["When will I receive the voucher?", "Within 14 days after the 4th paid lesson, by WhatsApp or email."],
    ];
    const main = `<section><div class="page-hero"><div class="wrap">
      ${crumbs(1, [["Refer a Friend", null]])}
      <span class="eyebrow">Referral programme · S$30 per family</span>
      <h1>Refer a Friend or Sibling, Get a S$30 Voucher</h1>
      <p>Happy with your tutor? Share Tutor Trust SG with a friend, or get a tutor for your other child. After their 4th lesson, we send you a S$30 NTUC FairPrice or Grab voucher.</p>
      <div class="btn-row" style="margin-top:14px"><a class="btn btn-gold" href="#refer" data-cta="refer-hero">Refer a friend</a><a class="btn btn-outline" href="${waLink("Hi Tutor Trust SG, I'd like a tutor for my other child. Code: SIBLING30\nChild's level and subject: ")}" target="_blank" rel="noopener" data-cta="refer-sibling">Add a sibling (code SIBLING30)</a></div>
    </div></div><div class="section"><div class="wrap narrow">
      <h2>How it works</h2>
      <ol>
        <li><b>Refer:</b> your friend mentions your name and mobile number when they contact us, or you fill in the form below with their permission. For a brother or sister, use the code <b>SIBLING30</b>.</li>
        <li><b>They start lessons:</b> we send tutor profiles, usually within 24 hours. Parents pay $0 agency fees and no deposit.</li>
        <li><b>You get S$30:</b> after their 4th paid lesson, we send you a S$30 NTUC FairPrice or Grab voucher, within 14 days.</li>
      </ol>
      <div class="form-card" id="refer" style="margin:26px 0">
        <h2 style="font-size:1.4rem;margin:0 0 6px">Refer a friend</h2>
        <p class="hint">Only share your friend's details if they have agreed to hear from us.</p>
        <form id="referForm" novalidate>
          <div class="fgrid">
            ${input("rName", "name", "Your name", true, 'autocomplete="name"')}
            ${input("rPhone", "phone", "Your mobile", true, 'inputmode="tel" autocomplete="tel"')}
            ${input("rSubj", "subject", "Friend's name, their child's level and subject", true, 'placeholder="e.g. Mei Ling, P5 Maths" full')}
            ${input("rNotes", "notes", "Friend's mobile (optional)", false, 'inputmode="tel"')}
          </div>
          <label style="display:flex;gap:8px;align-items:flex-start;margin:10px 0;font-size:.93rem"><input type="checkbox" name="consent" style="margin-top:3px"> My friend agreed that Tutor Trust SG may contact them.</label>
          <input type="text" name="company" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
          <div class="form-foot"><small>Submitting saves the referral and opens WhatsApp with a message you can send.</small><button class="btn btn-gold" type="submit">Send referral</button></div>
          <p id="referFormMsg" role="status" style="color:#c0392b;font-weight:600;margin:12px 0 0;display:none"></p>
        </form>
      </div>
      <h2>Terms</h2>
      <ul style="font-size:.95rem">
        <li>One S$30 voucher for each new family, or each sibling, who completes 4 paid lessons with a Tutor Trust SG tutor.</li>
        <li>A new family is one that has not contacted Tutor Trust SG before the referral.</li>
        <li>Vouchers are sent within 14 days of the 4th paid lesson and cannot be exchanged for cash.</li>
        <li>Tutor Trust SG may change or end this programme with notice on this page; referrals made before then still count.</li>
      </ul>
      <h2>Frequently asked questions</h2>
      ${faqBlock(faqs)}
    </div></div></section>
    ${formScript("referForm", "Hi Tutor Trust SG, I'd like to refer a friend for the S$30 referral voucher.", ["name", "phone", "subject"])}`;
    writeOut("refer-a-friend/index.html", page({ depth: 1, nav: "", url, title, desc,
      lds: [crumbLD([["Refer a Friend", url]]), { "@context": "https://schema.org", "@type": "WebPage", "@id": BASE + url, url: BASE + url, name: title, description: desc, inLanguage: "en-SG", isPartOf: { "@id": BASE + "/#website" } }, faqLD(faqs)], main }),
      ["tools/build-growth.js"]);
  }
};
