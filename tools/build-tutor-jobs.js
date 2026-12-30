/* Tutor-side landing pages: tuition jobs / assignments, and jobs for MOE and ex-MOE teachers.
   Rates come from the same Tutor Trust SG rates table as the parent pages (RATE_ROWS). */
module.exports = function ({ BASE, esc, up, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, RATE_ROWS }) {
  const CHANNEL = "https://t.me/TutorTrustAssignments";
  const CONTACT = "https://t.me/sgtutortrust";
  const $ = n => `$${n}`;
  const rows = RATE_ROWS.filter(r => /Preschool|Lower Primary|Upper Primary|Lower Secondary|Upper Secondary|Junior College|IB Diploma|IGCSE/.test(r.name));
  const rateTable = (focus) => `<div class="table-wrap"><table class="ra-table"><caption>Hourly rates (SGD) parents typically pay, 2026/2027, from the Tutor Trust SG rates table.</caption>
    <thead><tr><th scope="col">Level</th><th scope="col">Part-time tutor</th><th scope="col">Full-time tutor</th><th scope="col"${focus ? ' style="background:#fff6d6"' : ""}>Current / ex-MOE teacher</th></tr></thead>
    <tbody>${rows.map(r => `<tr><th scope="row">${esc(r.name)}</th>${[0, 1, 2].map(i => `<td${focus && i === 2 ? ' style="background:#fff6d6;font-weight:700"' : ""}>${r.r[i] ? `${$(r.r[i][0])}–${$(r.r[i][1])}` : "–"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <p class="ra-more"><a href="${up(1)}resources/home-tutor-rates-guide-for-tutors/">How much to charge as a home tutor</a> · <a href="${up(1)}tuition-rates/">Full rates table</a></p>`;

  const cta = `<div class="btn-row" style="margin:18px 0 6px">
      <a class="btn btn-gold" href="${CHANNEL}" target="_blank" rel="noopener" data-cta="tutorjobs-channel">Join the assignments channel (Telegram)</a>
      <a class="btn btn-outline" href="${up(1)}become-a-tutor/" data-cta="tutorjobs-register">Register as a tutor (free)</a>
    </div>`;
  const faqHtml = faqs => `<div class="faq-list">${faqs.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>`;
  const faqLD = faqs => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  const webLD = (url, name, desc) => ({ "@context": "https://schema.org", "@type": "WebPage", "@id": BASE + url, url: BASE + url, name, description: desc, inLanguage: "en-SG", isPartOf: { "@id": BASE + "/#website" }, about: { "@id": BASE + "/#organization" } });
  const shell = (crumb, eyebrow, h1, lead, body) => `<section><div class="page-hero"><div class="wrap">
    ${crumbs(1, [["Become a Tutor", "become-a-tutor/"], [crumb, null]])}
    <span class="eyebrow">${esc(eyebrow)}</span>
    <h1>${esc(h1)}</h1>
    <p>${esc(lead)}</p>
    ${cta}
  </div></div><div class="section"><div class="wrap narrow">${body}</div></div></section>`;

  /* ---------- 1. Tuition jobs / assignments ---------- */
  {
    const url = "/tuition-jobs/";
    const title = "Tuition Jobs Singapore: Home Tuition Assignments for Tutors";
    const desc = "Home tuition jobs in Singapore for part-time, full-time and MOE tutors. New assignments on our Telegram channel daily. Free to register.";
    const faqs = [
      ["Where do I find Tutor Trust SG tuition assignments?", "On our Telegram channel, t.me/TutorTrustAssignments. Each post lists the level, subject, location, lesson frequency, rate and the parent's requests. To apply, message the assignment code to @sgtutortrust on Telegram or WhatsApp 9388 8700."],
      ["How much commission does Tutor Trust SG charge?", "50% of the first month's lesson fees for each successful assignment, as stated on each post. It is due only after the 2nd lesson. There is no registration fee and no deposit."],
      ["Do I need to register before applying?", "Registering your profile is free and helps us send your profile to parents faster. You can also apply straight from the Telegram channel with the assignment code."],
      ["What rates can I ask for?", "It depends on the level and your profile. The table on this page shows the hourly rates parents typically pay in 2026/2027 for part-time tutors, full-time tutors and current or ex-MOE teachers."],
      ["Can undergraduates and polytechnic students apply?", "Yes. Many primary and lower secondary assignments suit undergraduates, especially from NUS, NTU, SMU and SUTD. Parents choose from the profiles we send."],
      ["How fast do assignments get taken?", "Popular assignments often close within a day, so turn on notifications for the channel and reply with your assignment code as soon as you see one that fits."],
    ];
    const body = `
    <div class="rate-ans"><p><b>In short:</b> Tutor Trust SG posts new home and online tuition assignments on our Telegram channel, <a href="${CHANNEL}" target="_blank" rel="noopener">t.me/TutorTrustAssignments</a>. Each post shows the level, subject, location, frequency and rate. Message the assignment code to <a href="${CONTACT}" target="_blank" rel="noopener">@sgtutortrust</a> to apply. Registration is free, and our commission is 50% of the first month's fees, due only after the 2nd lesson.</p></div>

    <h2>How to get tuition assignments</h2>
    <ol>
      <li><b>Join the channel</b> <a href="${CHANNEL}" target="_blank" rel="noopener">t.me/TutorTrustAssignments</a> and turn on notifications.</li>
      <li><b>Register your profile</b> on the <a href="${up(1)}become-a-tutor/">Become a Tutor</a> page: levels, subjects, areas, rates and qualifications.</li>
      <li><b>Apply fast:</b> message the assignment code to <a href="${CONTACT}" target="_blank" rel="noopener">@sgtutortrust</a> on Telegram or WhatsApp 9388 8700.</li>
      <li><b>We send your profile to the parent.</b> If they choose you, we confirm the lesson details with you before anything is arranged.</li>
    </ol>

    <h2>What an assignment post looks like</h2>
    <p>This is the format we use. The details below are an example, not a live job.</p>
    <pre style="white-space:pre-wrap;background:#f6f8fc;border:1px solid var(--line);border-radius:12px;padding:14px;font-size:.92rem">P5 English
Location: Tampines (S52xxxx)
Lessons: 1 x a week, 1.5 hours
Rate: $35–45/h (tutor to propose)
Remarks: prefers a female tutor with experience
50% of first month fees goes to agency
Text the assignment code to @sgtutortrust to apply</pre>

    <h2>Rates parents pay in 2026/2027</h2>
    ${rateTable(false)}

    <h2>Which tutors parents ask for most</h2>
    <ul>
      <li><b>Current and ex-MOE teachers</b> for PSLE, SEC and A-Level years. See <a href="${up(1)}moe-teacher-tuition-jobs/">tuition jobs for MOE and ex-MOE teachers</a>.</li>
      <li><b>Science and Maths tutors</b> at every level: in December 2026 these were the subjects families downloaded most from our free notes (see our <a href="${up(1)}reports/singapore-study-trends-december-2026/">study trends report</a>).</li>
      <li><b>Mother tongue tutors</b> for Chinese, Malay and Tamil, including Higher Chinese.</li>
      <li><b>JC tutors</b> for H2 Maths, Chemistry, Physics, Economics and General Paper.</li>
      <li><b>Tutors who live near the family,</b> or who can teach online.</li>
    </ul>

    <h2>How to win more assignments</h2>
    <ul>
      <li>Reply within minutes: good assignments are often taken within a day.</li>
      <li>Write a short, specific profile: levels and subjects, schools taught or attended, results students achieved, and your teaching style.</li>
      <li>Propose a fair rate for your experience, using the table above.</li>
      <li>Be clear about the days and times you can teach.</li>
    </ul>

    <h2>Frequently asked questions</h2>
    ${faqHtml(faqs)}
    <div class="card card-pad" style="margin-top:24px"><h2 style="font-size:1.15rem;margin:0 0 8px">Questions before you apply?</h2>
      <p style="margin:0 0 14px">WhatsApp us at 9388 8700 or message @sgtutortrust on Telegram.</p>
      <a class="btn btn-wa" href="${waLink("Hi Tutor Trust SG, I'm a tutor and would like to receive tuition assignments.\nLevels and subjects: \nAreas: ")}" target="_blank" rel="noopener" data-cta="tutorjobs-wa">${WA_ICON} WhatsApp us</a></div>`;
    writeOut("tuition-jobs/index.html", page({ depth: 1, nav: "", url, title, desc,
      lds: [crumbLD([["Become a Tutor", "/become-a-tutor/"], ["Tuition Jobs", url]]), webLD(url, title, desc), faqLD(faqs)],
      main: shell("Tuition Jobs", "For tutors · Free to register", "Tuition Jobs in Singapore: Home Tuition Assignments", "Home and online tuition assignments for part-time tutors, full-time tutors, undergraduates and current or ex-MOE teachers, posted daily on our Telegram channel.", body) }),
      ["tools/build-tutor-jobs.js", "tuition-rates/index.html"]);
  }

  /* ---------- 2. MOE and ex-MOE teachers ---------- */
  {
    const url = "/moe-teacher-tuition-jobs/";
    const title = "Tuition Jobs for MOE and Ex-MOE Teachers in Singapore";
    const desc = "Home tuition assignments for current and ex-MOE teachers in Singapore: the rates parents pay, what to put in your profile and how to apply. Free to register.";
    const faqs = [
      ["Do parents pay more for MOE teachers?", "Yes. In our 2026/2027 rates table, current and ex-MOE teachers are the highest-paid tutor type at every level. The table on this page shows the hourly ranges."],
      ["Can current MOE teachers give private tuition?", "Current MOE teachers must follow MOE's rules on work outside school, including any approval or declaration MOE requires. Please check these rules with your school before you take an assignment. Ex-MOE teachers can apply directly."],
      ["What should I put in my profile?", "Your years of MOE teaching, the levels and subjects you taught, any roles such as subject head or HOD, exam marking or setting experience, and the results your students achieved."],
      ["How much commission does Tutor Trust SG charge?", "50% of the first month's lesson fees for each successful assignment, due only after the 2nd lesson. Registration is free, with no deposit."],
      ["How do I apply for assignments?", "Join t.me/TutorTrustAssignments and message the assignment code to @sgtutortrust, or register your profile on our Become a Tutor page so we can send it to parents who ask for MOE teachers."],
    ];
    const body = `
    <div class="rate-ans"><p><b>In short:</b> Many Singapore parents ask specifically for a current or ex-MOE teacher, especially for the PSLE, SEC and A-Level years, and they pay the highest rates for it. Tutor Trust SG posts these assignments on <a href="${CHANNEL}" target="_blank" rel="noopener">our Telegram channel</a>. Registration is free; commission is 50% of the first month's fees, due only after the 2nd lesson.</p></div>

    <h2>Rates for MOE and ex-MOE teachers, 2026/2027</h2>
    ${rateTable(true)}

    <h2>Why parents ask for MOE teachers</h2>
    <ul>
      <li>You know the MOE syllabus, the exam format and how marks are awarded.</li>
      <li>You have taught a whole class at that level, so you know the common mistakes.</li>
      <li>Parents trust school experience for high-stakes years: P5–P6, Sec 3–4 and JC.</li>
    </ul>

    <h2>What makes a strong MOE teacher profile</h2>
    <ul>
      <li>Years of MOE teaching and the schools or school types you taught in.</li>
      <li>Levels and subjects, including Higher Mother Tongue, G1 to G3 or IP if relevant.</li>
      <li>Roles such as subject head, level head or HOD, and any exam setting or marking.</li>
      <li>A short line on how you teach: diagnosing gaps, timed practice, marking scripts.</li>
    </ul>
    <p>One of our authors is a former MOE head of department, so we know what parents look for in an MOE teacher's profile.</p>

    <h2>For current MOE teachers</h2>
    <p>Please follow MOE's rules on work outside school, including any approval or declaration MOE requires, before taking an assignment. Ex-MOE teachers can apply directly.</p>

    <h2>Frequently asked questions</h2>
    ${faqHtml(faqs)}
    <p style="margin-top:20px">Looking for general assignments? See all <a href="${up(1)}tuition-jobs/">tuition jobs in Singapore</a>.</p>`;
    writeOut("moe-teacher-tuition-jobs/index.html", page({ depth: 1, nav: "", url, title, desc,
      lds: [crumbLD([["Become a Tutor", "/become-a-tutor/"], ["Jobs for MOE Teachers", url]]), webLD(url, title, desc), faqLD(faqs)],
      main: shell("Jobs for MOE Teachers", "For current and ex-MOE teachers", "Tuition Jobs for MOE and Ex-MOE Teachers", "Home and online tuition assignments from parents who ask for a current or ex-MOE teacher, at the highest rates in our table.", body) }),
      ["tools/build-tutor-jobs.js", "tuition-rates/index.html"]);
  }
};
