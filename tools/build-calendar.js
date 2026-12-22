/* 2027 Singapore school calendar (/school-calendar-2027/) + an .ics file parents can add to their phone calendar.
   Sources (checked Dec 2026): MOE press release "School terms and holidays for 2027" (14 Jul 2026) and the
   Government Gazette list of 2027 public holidays. SEAB had not published the 2027 PSLE, SEC or A-Level timetables,
   so exams are shown as the usual window only. When SEAB publishes them, add exact dates to EXAMS and rebuild. */
module.exports = ({ ROOT, BASE, esc, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG }) => {
  const fs = require("fs"), path = require("path");
  const Y = 2027;
  const TERMS = [
    ["Term 1", "2027-01-04", "2027-03-12", "P1 and K1 start Mon 4 Jan; P2 to P6 and K2 start Tue 5 Jan."],
    ["Term 2", "2027-03-22", "2027-05-28", ""],
    ["Term 3", "2027-06-28", "2027-09-03", ""],
    ["Term 4", "2027-09-13", "2027-11-19", "Schools used as SEC written exam venues end on Fri 29 Oct."],
  ];
  const HOLS = [
    ["March holidays", "2027-03-13", "2027-03-21"], ["June holidays", "2027-05-29", "2027-06-27"],
    ["September holidays", "2027-09-04", "2027-09-12"], ["Year-end holidays", "2027-11-20", "2027-12-31"],
  ];
  const JC = [
    ["JC1 and MI1 Term 1", "2027-02-03", "2027-03-12"], ["JC1 and MI1 Term 2", "2027-03-22", "2027-05-28"], ["JC1 and MI1 Term 3", "2027-06-28", "2027-09-03"], ["JC1 and MI1 Term 4", "2027-09-13", "2027-11-26"],
  ];
  const SCHOOL_HOLS = [["Youth Day (school holiday Mon 5 Jul)", "2027-07-05"], ["Day after National Day", "2027-08-10"], ["Teachers' Day", "2027-09-03"], ["Children's Day (primary schools)", "2027-10-08"],
    ["Off-in-lieu for Chinese New Year (schools closed)", "2027-02-09"], ["Off-in-lieu for Labour Day (schools closed)", "2027-05-03"], ["Off-in-lieu for Christmas (schools closed)", "2027-12-27"]];
  const PH = [["New Year's Day", "2027-01-01"], ["Chinese New Year", "2027-02-06"], ["Chinese New Year (day 2)", "2027-02-07"], ["Chinese New Year holiday (Monday)", "2027-02-08"],
    ["Hari Raya Puasa", "2027-03-10"], ["Good Friday", "2027-03-26"], ["Labour Day", "2027-05-01"], ["Hari Raya Haji", "2027-05-17"], ["Vesak Day", "2027-05-20"],
    ["National Day", "2027-08-09"], ["Deepavali", "2027-10-28"], ["Christmas Day", "2027-12-25"]];
  const EXAMS = [
    ["PSLE", "Orals usually mid-August, Listening Comprehension mid-September, written papers late September to early October, results in late November.", "In 2026: orals 12 and 13 Aug, written papers 24 to 30 Sep, results 24 Nov."],
    ["SEC (replaces O-Level and N-Level from 2027)", "Orals, listening and practicals first; English and Mother Tongue written papers in September; all other written papers from October.", "First year of the SEC. Results are expected in January 2028."],
    ["GCE A-Level", "Written papers usually run from October to November. SEAB normally publishes the timetable early in the year.", "JC2 and MI3 Term 4 runs from 13 Sep to the end of the A-Level exams."],
  ];
  const d = s => new Date(s + "T00:00:00+08:00");
  const fmt = (s, o = { weekday: "short", day: "numeric", month: "short" }) => d(s).toLocaleDateString("en-SG", { ...o, timeZone: "Asia/Singapore" });
  const span = (a, b) => `${fmt(a)} to ${fmt(b)}`;
  const weeks = (a, b) => Math.round((d(b) - d(a)) / 864e5 / 7 + 0.15);
  const CSS = `<style>.cal-t{width:100%;border-collapse:collapse;background:#fff;font-size:.95rem;border:1px solid var(--line);border-radius:12px;overflow:hidden;margin:8px 0 22px}.cal-t th,.cal-t td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}.cal-t thead th{background:var(--blue-soft);font-size:.85rem}.cal-t td small{display:block;color:var(--muted);font-size:.82rem;margin-top:2px}
.cal-hl{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:6px 0 24px}.cal-hl div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px}.cal-hl b{display:block;color:var(--blue);font-size:1.05rem}.cal-hl span{color:var(--muted);font-size:.9rem}
.cal-note{background:var(--gold-soft);border:1px solid #f1d98a;border-radius:14px;padding:12px 16px;margin:0 0 18px;font-size:.95rem}
@media(max-width:760px){.cal-hl{grid-template-columns:1fr 1fr}.cal-t{font-size:.88rem}.cal-t th,.cal-t td{padding:8px}}</style>`;
  // ---------- .ics
  const ics = [];
  const ymd = s => s.replace(/-/g, "");
  const next = s => { const t = d(s); t.setDate(t.getDate() + 1); return t.toLocaleDateString("en-CA", { timeZone: "Asia/Singapore" }).replace(/-/g, ""); };
  const ev = (name, a, b, uid) => ics.push(["BEGIN:VEVENT", `UID:${uid}-${Y}@tutortrust.sg`, "DTSTAMP:20261223T000000Z", `DTSTART;VALUE=DATE:${ymd(a)}`, `DTEND;VALUE=DATE:${next(b || a)}`, `SUMMARY:${name}`, "TRANSP:TRANSPARENT", "END:VEVENT"].join("\r\n"));
  TERMS.forEach(([n, a, b], i) => { ev(`${n} starts (primary and secondary)`, a, a, "term-start-" + i); ev(`${n} ends (primary and secondary)`, b, b, "term-end-" + i); });
  HOLS.forEach(([n, a, b], i) => ev(`School ${n.toLowerCase()}`, a, b, "hol-" + i));
  SCHOOL_HOLS.forEach(([n, a], i) => ev(n, a, a, "sch-" + i));
  PH.forEach(([n, a], i) => ev(`${n} (public holiday)`, a, a, "ph-" + i));
  const icsText = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Tutor Trust SG//School Calendar 2027//EN", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Singapore School Calendar 2027 (Tutor Trust SG)", "X-WR-TIMEZONE:Asia/Singapore", ...ics, "END:VCALENDAR"].join("\r\n") + "\r\n";
  const outDir = path.join(ROOT, "dist", "downloads"); fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "singapore-school-calendar-2027.ics"), icsText);

  const url = "/school-calendar-2027/";
  const ans = `The ${Y} school year for MOE kindergartens, primary and secondary schools runs from Monday 4 January to Friday 19 November ${Y}. Term 1 is ${span(...TERMS[0].slice(1, 3))}, Term 2 is ${span(...TERMS[1].slice(1, 3))}, Term 3 is ${span(...TERMS[2].slice(1, 3))} and Term 4 is ${span(...TERMS[3].slice(1, 3))}. The school holidays are ${HOLS.map(h => `${h[0]} (${fmt(h[1], { day: "numeric", month: "long" })} to ${fmt(h[2], { day: "numeric", month: "long" })})`).join(", ")}. Primary 1 starts on Monday 4 January and Primary 2 to 6 on Tuesday 5 January.`;
  const FAQS = [
    [`When does school start in ${Y}?`, `Monday 4 January ${Y} for Primary 1, Kindergarten 1 and secondary students. Primary 2 to 6 and Kindergarten 2 start on Tuesday 5 January. JC1 starts on Wednesday 3 February.`],
    [`When are the ${Y} school holidays?`, HOLS.map(h => `${h[0]}: ${span(h[1], h[2])}`).join(". ") + "."],
    [`When is PSLE ${Y}?`, `SEAB has not published the ${Y} PSLE timetable yet. The PSLE usually has orals in mid-August, Listening Comprehension in mid-September and written papers from late September into early October, with results in late November. In 2026 the written papers ran from 24 to 30 September.`],
    [`When are the ${Y} SEC (O-Level) exams?`, `${Y} is the first year of the Singapore-Cambridge Secondary Education Certificate (SEC), which replaces the O-Level and N-Level. SEAB has said English and Mother Tongue written papers are in September and the other written papers from October. The exact timetable is not out yet.`],
    [`What are the public holidays in ${Y}?`, PH.map(p => `${p[0]} ${fmt(p[1], { weekday: "short", day: "numeric", month: "short" })}`).join(", ") + "."],
    ["Are schools closed on the day after a public holiday that falls on a weekend?", "Schools are closed on the off-in-lieu days MOE lists: Tue 9 Feb (Chinese New Year), Mon 3 May (Labour Day) and Mon 27 Dec (Christmas). Mon 5 Jul (after Youth Day) is also a school holiday."],
    ["When is the best time to start tuition for the year?", "Before the March holidays. Term 1 is 10 weeks long and sets the pace for the year, and the March holidays are a good time to fix weak topics before Term 2 tests."],
  ];
  const row = (n, a, b, note) => `<tr><th scope="row">${esc(n)}${note ? `<small>${esc(note)}</small>` : ""}</th><td>${span(a, b)}</td><td>${weeks(a, b)} weeks</td></tr>`;
  const main = `${CSS}<section class="page-hero slim"><div class="wrap">
    ${crumbs(1, [["Free Tools", "free-tools/"], [`School Calendar ${Y}`]])}
    <h1>Singapore School Calendar ${Y}: Terms, Holidays and Exams</h1>
    <p>MOE's ${Y} school terms and holidays, public holidays and the usual PSLE, SEC and A-Level exam windows, in one place. Add every date to your phone in one tap.</p>
  </div></section>
  <section class="section"><div class="wrap narrow">
    <div class="cal-hl"><div><b>Mon 4 Jan</b><span>School starts (P1, K1, Sec)</span></div><div><b>13 to 21 Mar</b><span>March holidays</span></div><div><b>29 May to 27 Jun</b><span>June holidays</span></div><div><b>Fri 19 Nov</b><span>Last day of school</span></div></div>
    <p class="nh-cta" style="margin:0 0 22px"><a class="btn btn-gold" href="../downloads/singapore-school-calendar-2027.ics" download data-cta="calendar-ics">📅 Add all ${Y} dates to my calendar</a></p>
    <div class="answer-box" style="margin-top:0"><h2>${Y} school terms at a glance</h2><p>${esc(ans)}</p></div>
    <h2 id="terms">School Terms ${Y} (Primary and Secondary)</h2>
    <table class="cal-t"><thead><tr><th scope="col">Term</th><th scope="col">Dates</th><th scope="col">Length</th></tr></thead><tbody>${TERMS.map(t => row(...t)).join("")}</tbody></table>
    <h2 id="holidays">School Holidays ${Y}</h2>
    <table class="cal-t"><thead><tr><th scope="col">Holiday</th><th scope="col">Dates</th><th scope="col">Length</th></tr></thead><tbody>${HOLS.map(h => row(h[0], h[1], h[2], "")).join("")}</tbody></table>
    <h2 id="school-holidays">Scheduled School Holidays and Off-in-Lieu Days</h2>
    <table class="cal-t"><thead><tr><th scope="col">Day</th><th scope="col">Date</th></tr></thead><tbody>${SCHOOL_HOLS.map(([n, a]) => `<tr><th scope="row">${esc(n)}</th><td>${fmt(a, { weekday: "long", day: "numeric", month: "long" })}</td></tr>`).join("")}</tbody></table>
    <h2 id="public-holidays">Public Holidays ${Y}</h2>
    <table class="cal-t"><thead><tr><th scope="col">Holiday</th><th scope="col">Date</th></tr></thead><tbody>${PH.map(([n, a]) => `<tr><th scope="row">${esc(n)}</th><td>${fmt(a, { weekday: "long", day: "numeric", month: "long" })}</td></tr>`).join("")}</tbody></table>
    <h2 id="exams">PSLE, SEC and A-Level ${Y} Exam Dates</h2>
    <div class="cal-note">SEAB had not published the ${Y} exam timetables when we last checked (23 December 2026). These are the usual windows; we'll add exact dates when SEAB releases them.</div>
    <table class="cal-t"><thead><tr><th scope="col">Exam</th><th scope="col">Usual timing</th></tr></thead><tbody>${EXAMS.map(([n, w, x]) => `<tr><th scope="row">${esc(n)}</th><td>${esc(w)}<small>${esc(x)}</small></td></tr>`).join("")}</tbody></table>
    <h2 id="jc">JC1 and MI Terms ${Y}</h2>
    <table class="cal-t"><thead><tr><th scope="col">Term</th><th scope="col">Dates</th><th scope="col">Length</th></tr></thead><tbody>${JC.map(t => row(t[0], t[1], t[2], "")).join("")}</tbody></table>
    <p class="cop-src" style="font-size:.88rem;color:var(--muted)">Sources: MOE, School terms and holidays for ${Y} (press release, 14 July 2026); Government Gazette, public holidays for ${Y}. Checked by Tutor Trust SG on 23 December 2026.</p>
  </div></section>
  <section class="section white"><div class="wrap">
    <div class="callout"><div><h3>Plan the year with a tutor from Term 1</h3><p>Starting early gives your child the whole of Term 1 to build good habits before the first tests. Tell us the level and subject, and we'll send vetted tutor profiles within 24 hours.</p></div>
      <div class="btn-row"><a class="btn btn-wa" href="${waLink(`Hi Tutor Trust SG, I'd like a tutor starting Term 1 ${Y}. Level and subject: `)}" target="_blank" rel="noopener" data-cta="calendar-wa">${WA_ICON}<span>WhatsApp us</span></a><a class="btn btn-outline" href="../guides/psle-sec-2027-term-1-checklist/">${Y} Term 1 checklist</a></div></div>
  </div></section>
  <section class="section" id="faq"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">FAQ</span><h2>School Calendar ${Y}: Common Questions</h2></div>
    <div class="faq-list">
${FAQS.map(([q, a]) => `      <details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("\n")}
    </div>
  </div></section>`;
  const events = [...TERMS.map(t => ({ "@type": "Event", name: `${t[0]} ${Y} (MOE primary and secondary schools)`, startDate: t[1], endDate: t[2] })),
    ...HOLS.map(h => ({ "@type": "Event", name: `${h[0]} ${Y} (MOE schools)`, startDate: h[1], endDate: h[2] }))]
    .map(e => ({ ...e, eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", location: { "@type": "Place", name: "Singapore", address: { "@type": "PostalAddress", addressCountry: "SG" } }, organizer: { "@type": "GovernmentOrganization", name: "Ministry of Education, Singapore", url: "https://www.moe.gov.sg" } }));
  writeOut("school-calendar-2027/index.html", page({ depth: 1, nav: "tools", url,
    title: `Singapore School Calendar ${Y}: Terms, Holidays, PSLE and SEC Dates | Tutor Trust SG`,
    desc: `MOE school terms and holidays for ${Y}, public holidays, and the usual PSLE, SEC and A-Level exam windows. Add every date to your phone calendar in one tap.`,
    lds: [crumbLD([["Free Tools", "/free-tools/"], [`School Calendar ${Y}`, url]]),
      { "@context": "https://schema.org", "@type": "WebPage", name: `Singapore School Calendar ${Y}`, url: BASE + url, dateModified: "2026-12-23", publisher: ORG, about: "MOE school terms and holidays", mainEntity: { "@type": "ItemList", itemListElement: events.map((e, i) => ({ "@type": "ListItem", position: i + 1, item: e })) } },
      { "@context": "https://schema.org", "@type": "FAQPage", url: BASE + url, mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
    main }), ["tools/build-calendar.js"]);
};
