/* Free tools hub (/free-tools/): one place that links every calculator, data page and free resource.
   Also returns `strip(depth)`, a compact row of the most-used tools for the homepage and the Free Notes page.
   Add new tools to TOOLS (url without the leading slash); `top: true` puts it in the strip. */
module.exports = ({ BASE, esc, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG }) => {
  const TOOLS = [
    { g: "PSLE and Secondary 1", ico: "🧮", top: true, url: "psle-score-calculator/", name: "PSLE Score Calculator", short: "PSLE score + schools", desc: "Add up the 4 ALs, see the Posting Group and every secondary school the score met." },
    { g: "PSLE and Secondary 1", ico: "🏫", top: true, url: "secondary-school-cut-off-points/", name: "Secondary School Cut-Off Points", short: "Sec school cut-offs", desc: "Latest MOE cut-off points for all 139 secondary schools: IP, Posting Groups 3, 2, 1 and affiliated." },
    { g: "PSLE and Secondary 1", ico: "📝", url: "resources/psle-practice-papers/", name: "Free PSLE Practice Papers", desc: "PSLE English, Maths and Science papers in the latest formats, with answer keys." },
    { g: "PSLE and Secondary 1", ico: "🏅", url: "resources/dsa-sec-guide-singapore/", name: "DSA-Sec Guide", desc: "Talent areas, the May to June application window, trials and what a confirmed offer means." },
    { g: "PSLE and Secondary 1", ico: "📋", url: "resources/secondary-1-posting-explained/", name: "Secondary 1 Posting Explained", desc: "Posting Groups, 6 choices, tie-breakers and what to do after the results." },
    { g: "O-Level, JC and Poly", ico: "🎯", top: true, url: "l1r5-calculator/", name: "L1R5 and ELR2B2 Calculator", short: "L1R5 calculator", desc: "Best L1R5 and ELR2B2 scores from O-Level grades, with bonus points and the JCs your score met." },
    { g: "O-Level, JC and Poly", ico: "🎓", url: "jc-cut-off-points/", name: "JC Cut-Off Points", desc: "Net L1R5 ranges for Arts, Science and IB at every junior college, plus Millennia Institute." },
    { g: "O-Level, JC and Poly", ico: "📝", url: "resources/practice-papers/", name: "Free Secondary Exam Papers", desc: "Sec 1 to 4 Maths, English, Science and Chinese papers with answer keys." },
    { g: "Tuition costs", ico: "💰", top: true, url: "tuition-budget-calculator/", name: "Tuition Budget Calculator", short: "Budget calculator", desc: "See which tutors your monthly budget covers, by level and tutor type." },
    { g: "Tuition costs", ico: "📊", url: "tuition-rates/2027-report/", name: "2027 Tuition Rates Report", desc: "Hourly and monthly home tuition rates in Singapore for 2027, with a free data download." },
    { g: "Tuition costs", ico: "💵", url: "tuition-rates/", name: "Tuition Rates Table", desc: "2026/2027 rates for part-time, full-time and MOE teachers, Preschool to JC, IB and IGCSE." },
    { g: "Free learning", ico: "📚", top: true, url: "resources/", name: "Free Topical Notes", short: "Free notes", desc: "Notes, worked examples and practice questions for Primary, Secondary and JC, with PDFs." },
    { g: "Free learning", ico: "🐥", url: "learn/", name: "Kids Learning Games", desc: "Short lessons and games for Primary 1 English, Maths, Science and Chinese with Tutu." },
    { g: "Free learning", ico: "🎒", url: "resources/p1-registration-guide-singapore/", name: "P1 Registration 2027 Guide", desc: "Each phase, the new 60 Phase 2C places, the Two-Track Scheme and balloting." },
    { g: "Free learning", ico: "📅", top: true, url: "school-calendar-2027/", name: "School Calendar 2027", short: "2027 calendar", desc: "MOE 2027 terms and holidays, public holidays and exam windows. Add them to your phone in one tap." },
    { g: "Free learning", ico: "🗓️", url: "guides/psle-sec-2027-term-1-checklist/", name: "2027 Term 1 Checklist", desc: "What to prepare for PSLE and secondary school in Term 1 of 2027." },
    { g: "Choosing a tutor", ico: "🏠", url: "resources/home-vs-online-tuition-singapore/", name: "Home vs Online Tuition", desc: "Which format suits your child's age, focus and schedule." },
    { g: "Choosing a tutor", ico: "👥", url: "resources/group-vs-one-to-one-tuition-singapore/", name: "Group vs 1-to-1 Tuition", desc: "Pace, attention and cost compared, with a simple checklist." },
    { g: "Choosing a tutor", ico: "⏱️", url: "resources/how-many-hours-of-tuition-per-week/", name: "How Many Hours of Tuition?", desc: "Suggested weekly tuition hours from P1 to JC, and signs of too much or too little." },
    { g: "Choosing a tutor", ico: "⚖️", url: "resources/part-time-vs-full-time-tutor-singapore/", name: "Part-Time vs Full-Time vs MOE Tutor", desc: "Cost, experience and teaching style compared." },
    { g: "For tutors", ico: "🧑‍🏫", url: "resources/how-to-become-a-home-tutor-singapore/", name: "How to Become a Home Tutor", desc: "What you need, how to set your rate and find your first students." },
    { g: "For tutors", ico: "💲", url: "resources/home-tutor-rates-guide-for-tutors/", name: "How Much to Charge as a Tutor", desc: "Typical rates by level and tutor category, and how to raise your rate fairly." },
    { g: "For tutors", ico: "✍️", url: "become-a-tutor/", name: "Register as a Tutor", desc: "Free registration. Commission only after the 2nd lesson." },
  ];
  const CSS = `<style>.ft-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin:12px 0 30px}.ft-card{display:flex;gap:12px;align-items:flex-start;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px;text-decoration:none;color:inherit;box-shadow:var(--shadow);transition:transform .15s,border-color .15s}.ft-card:hover{transform:translateY(-2px);border-color:var(--blue-line)}.ft-card i{font-style:normal;font-size:1.6rem;line-height:1;flex:none}.ft-card b{display:block;color:var(--blue);margin-bottom:3px}.ft-card span{font-size:.92rem;color:var(--muted)}
.ft-strip{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 10px;scrollbar-width:thin}.ft-strip a{flex:none;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:99px;padding:10px 16px;font-weight:700;color:var(--blue);text-decoration:none;box-shadow:var(--shadow);white-space:nowrap}.ft-strip a:hover{border-color:var(--blue-line)}.ft-strip a.all{background:var(--blue);color:#fff;border-color:var(--blue)}
@media(max-width:640px){.ft-grid{grid-template-columns:1fr;gap:10px}.ft-card{padding:13px}}</style>`;
  const groups = [...new Set(TOOLS.map(t => t.g))];
  const url = "/free-tools/";
  const main = `${CSS}<section class="page-hero slim"><div class="wrap">
    ${crumbs(1, [["Free Tools"]])}
    <h1>Free Tools for Parents and Students</h1>
    <p>Calculators, cut-off points, exam papers and notes in one place. All free, no sign-up.</p>
  </div></section>
  <section class="section"><div class="wrap">
${groups.map(g => `    <h2 style="font-size:1.25rem;margin:6px 0 0">${esc(g)}</h2>
    <div class="ft-grid">${TOOLS.filter(t => t.g === g).map(t => `<a class="ft-card" href="../${t.url}" data-cta="tools-${t.url.replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}"><i aria-hidden="true">${t.ico}</i><div><b>${esc(t.name)}</b><span>${esc(t.desc)}</span></div></a>`).join("")}</div>`).join("\n")}
    <div class="callout"><div><h3>Want a tutor to help with the next step?</h3><p>Tell us your child's level, subject and goal. We'll send vetted tutor profiles, usually within 24 hours. Matching is free.</p></div>
      <div class="btn-row"><a class="btn btn-wa" href="${waLink("Hi Tutor Trust SG, I'd like tutor options. Level and subject: ")}" target="_blank" rel="noopener" data-cta="tools-hub-wa">${WA_ICON}<span>WhatsApp us</span></a><a class="btn btn-outline" href="../contact/">Request a tutor</a></div></div>
  </div></section>`;
  writeOut("free-tools/index.html", page({ depth: 1, nav: "tools", url, title: "Free Tools for Parents: PSLE, L1R5 and Tuition Calculators | Tutor Trust SG",
    desc: "Free tools for Singapore parents and students: PSLE score calculator, secondary school and JC cut-off points, L1R5 calculator, tuition budget calculator, exam papers and notes.",
    lds: [crumbLD([["Free Tools", url]]), { "@context": "https://schema.org", "@type": "CollectionPage", name: "Free Tools for Parents and Students", url: BASE + url, publisher: ORG,
      mainEntity: { "@type": "ItemList", itemListElement: TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: `${BASE}/${t.url}` })) } }], main }), ["tools/build-tools.js"]);
  const up = d => "../".repeat(d);
  const strip = depth => `${CSS}<nav class="ft-strip" aria-label="Free tools">${TOOLS.filter(t => t.top).map(t => `<a href="${up(depth)}${t.url}" data-cta="strip-${t.url.replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}"><span aria-hidden="true">${t.ico}</span>${esc(t.short || t.name)}</a>`).join("")}<a class="all" href="${up(depth)}free-tools/" data-cta="strip-all-tools">All free tools →</a></nav>`;
  return { strip };
};
