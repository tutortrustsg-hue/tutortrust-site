/* Tutor Trust Learn: interactive lessons + games for kids, with a chick guide.
   /learn/                hub: courses (P1 English live, the rest coming soon)
   /learn/p1-english/     course page: Chapter 1 (free) lesson + game in a frame, chapters 2-8 coming soon
   /learn/p1-english/play/ the game itself (noindex, not in the sitemap; audio clips sit beside it in play/audio/) */
module.exports = ({ ROOT, OUT, BASE, esc, up, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG, GA4_TAG }) => {
  const fs = require("fs"), path = require("path");
  const play = fs.readFileSync(path.join(ROOT, "content/learn/p1-english-play.html"), "utf8");
  fs.mkdirSync(path.join(OUT, "learn/p1-english/play"), { recursive: true });
  /* play tracking (GA4): page views of each game, plus lesson/game/level events */
  const RAINBOW = (html) => html.replace(/(<svg class="scenery"[^>]*>)[\s\S]*?(<\/svg>)/, (m, o, c) => o + require(path.join(ROOT, "content/learn/themes.js")).english.svg + c);
  const TRACK = (id) => `${GA4_TAG || ""}<script>document.addEventListener("click",function(e){try{if(!window.gtag)return;var t=e.target.closest("#segL,#nxt,.lv,#nx");if(!t)return;var ev=t.id==="segL"?"tutu_lesson_start":t.id==="nxt"&&/Play the game/.test(t.textContent)?"tutu_lesson_complete":t.classList.contains("lv")?"tutu_game_start":t.id==="nx"?"tutu_level_complete":"";if(ev)gtag("event",ev,{chapter:"${id}"})}catch(x){}},true)</script>\n</body>`;
  fs.writeFileSync(path.join(OUT, "learn/p1-english/play/index.html"), RAINBOW(play).replace("</body>", TRACK("p1-english-short-a")));
  fs.mkdirSync(path.join(OUT, "learn/p1-english/short-e/play"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "learn/p1-english/short-e/play/index.html"), RAINBOW(fs.readFileSync(path.join(ROOT, "content/learn/p1-english-short-e-play.html"), "utf8")).replace("</body>", TRACK("p1-english-short-e")));
  /* engine chapters: one shared engine + a config per chapter (content/learn/chapters/<id>.js) */
  const ENG = fs.readFileSync(path.join(ROOT, "content/learn/engine.js"), "utf8"), ENG_HEAD = fs.readFileSync(path.join(ROOT, "content/learn/engine-head.html"), "utf8");
  const THEMES = require(path.join(ROOT, "content/learn/themes.js"));
  const buildPlay = (id, dir, title, canon) => {
    const cfg = fs.readFileSync(path.join(ROOT, `content/learn/chapters/${id}.js`), "utf8");
    const theme = id.split("-")[1], T = THEMES[theme] || THEMES.english;
    /* P1 Maths chapters use the same sets as their story videos */
    const SET = { "p1-maths-numbers": "market", "p1-maths-addition": "busstop", "p1-maths-subtraction": "kitchen", "p1-maths-numbers-20": "campsite", "p1-maths-shapes": "playroom", "p1-maths-length": "garden", "p1-maths-money": "toyshop", "p1-maths-time": "bedroom", "p1-maths-numbers-100": "campsite", "p1-maths-ordinal": "racetrack" }[id];
    const head = ENG_HEAD.replace('<div class="game" id="game">', `<div class="game theme-${theme}" id="game"${SET ? ` style="--bgimg:url(/images/learn/stage/${SET}.webp)"` : ""}>`)
      .replace(/(<svg class="scenery"[^>]*>)[\s\S]*?(<\/svg>)/, (m, o, c) => o + T.svg + c).replace("</style>", T.css + "\n</style>");
    /* P1 Maths voice clips live in one shared folder; the page gets the list so it never asks for a clip that isn't there */
    const VDIR = path.join(ROOT, "images/learn/voice/p1m"), walk = (d, pre) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name), pre + e.name + "/") : e.name.endsWith(".mp3") ? [pre + e.name.slice(0, -4)] : []) : [];
    const has = id.startsWith("p1-maths") ? `<script>window.TT_HAS=${JSON.stringify(walk(VDIR, ""))};</script>\n` : "";
    const html = head.replace("%%TITLE%%", title).replace("%%CANON%%", canon).replace("%%GA%%", GA4_TAG || "") + has + "<script>\n{\n" + ENG.replace("/*CONFIG*/", cfg) + "\n}\n</script>\n</body>\n</html>\n";
    fs.mkdirSync(path.join(OUT, dir), { recursive: true });
    fs.writeFileSync(path.join(OUT, dir, "index.html"), html);
  };

  const CSS = `<style>
.tl-hero{background:linear-gradient(160deg,#1f3c88 0%,#142a66 100%);padding:40px 0 40px;color:#fff}
.tl-hero h1{margin:6px 0 8px;color:#fff}
.tl-hero p.lead{color:#dbe4f7;max-width:62ch}
.tl-frame{position:relative;width:100%;aspect-ratio:16/10;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(20,42,102,.18),0 0 0 1px #cfdaf3;background:#142a66;margin-top:18px}
.tl-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
@media(max-width:640px){.tl-frame{aspect-ratio:3/4;border-radius:18px}}
.tl-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:14px;margin-top:8px}
.tl-steps div{background:#fff;border-radius:12px;padding:16px 18px;box-shadow:0 0 0 1px #e3e7f2}
.tl-steps b{display:block;font-size:17px;margin-bottom:4px}
.tl-ch{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:12px;margin-top:8px}
.tl-ch div,.tl-ch a{display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:12px;align-items:center;background:#fff;border-radius:12px;padding:12px 14px;box-shadow:0 0 0 1px #e3e8f2;color:inherit;text-decoration:none}
.tl-ch .n{width:46px;height:46px;border-radius:10px;display:grid;place-items:center;font-weight:800;font-size:20px;background:#eaf0fb;color:#1f3c88}
.tl-ch .soon .n{background:#eef1f8;color:#7a849e}
.tl-ch small{display:block;color:#5b6787}
.tl-pill{font-size:13px;font-weight:700;border-radius:99px;padding:3px 10px;white-space:nowrap}
.tl-free{background:#fff6d6;color:#6b4e00}.tl-soon{background:#eef1f8;color:#5b6787}
.tl-courses{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:14px}
.tl-course{display:block;background:#fff;border-radius:12px;padding:18px;box-shadow:0 0 0 1px #e3e7f2;color:inherit;text-decoration:none}
.tl-course b{display:block;font-size:19px;margin:6px 0 2px}
.tl-course small{color:#5b6787}
.tl-course.live{box-shadow:0 0 0 1px #cfdaf3;border-top:4px solid #f2b705}.tl-course.live:hover{box-shadow:0 0 0 1px #1f3c88,0 6px 18px rgba(20,42,102,.08)}
.tl-course.soon{opacity:.75}
.tl-hero p a{color:#f2b705}
.tl-hero .crumbs-light,.tl-hero .crumbs-light span{color:#c9d5f5}.tl-hero .crumbs-light a{color:#fff}
</style>`;
  const notify = (what, tag) => `<a class="btn btn-wa" href="${waLink(`Hi Tutor Trust SG, please tell me when ${what} is ready.\nMy child's level: `)}" target="_blank" rel="noopener" data-cta="${tag}">${WA_ICON}<span>Get notified on WhatsApp</span></a>`;

  /* course page */
  const CH = [["The short a sound", "cat, hat, bag, fan"], ["The short e sound", "pen, bed, hen"], ["The short i sound", "pig, pin, bin"], ["The short o sound", "dog, pot, box"], ["The short u sound", "sun, cup, bus"], ["Sight words 1", "I, the, is, a, my"], ["Naming words (nouns)", "people, animals, things"], ["Describing words", "big, red, happy"], ["My first sentences", "capital letters and full stops"]];
  const LIVE = { 0: "", 1: "short-e/", 2: "short-i/", 3: "short-o/" };
  const chList = (depthFromCourse, here) => CH.map((c, i) => {
    const live = i in LIVE, href = (depthFromCourse === 3 ? "../" : "") + LIVE[i];
    const inner = `<span class="n">${i + 1}</span><span><b>${esc(c[0])}</b><small>${esc(c[1])}</small></span><span class="tl-pill ${live ? "tl-free" : "tl-soon"}">${i === here ? "You are here" : live ? "Free · play now" : "Coming soon"}</span>`;
    return live && i !== here ? `<a href="${href}">${inner}</a>` : `<div class="${live ? "" : "soon"}">${inner}</div>`;
  }).join("");
  const faq = [
    ["Is the P1 English lesson free?", "Yes. Chapters 1 to 4 (the short a, e, i and o sounds) are free to play, with no sign-up. More chapters are coming soon."],
    ["What age is it for?", "Primary 1 children (6 to 7 years old) and K2 children getting ready for Primary 1. It follows the phonics order used in Singapore primary schools."],
    ["How does it work?", "Part 1 is a short tap-along lesson: hear the sound, blend letters into words and change the first letter to make new words. Part 2 unlocks four mini games that practise reading short a words."],
    ["Does it work on a phone or tablet?", "Yes. It works in the browser on phones, tablets and computers. Turn the sound on so your child can hear the lesson."],
  ];
  const cmain = `${CSS}
<div class="tl-hero"><div class="wrap">
  ${crumbs(2, [["Learn", "learn/"], ["P1 English", ""]])}
  <h1>P1 English game: the short a sound</h1>
  <p class="lead">A free phonics lesson and game for Primary 1. A short lesson teaches the short a sound in cat, hat, bag and fan, then your child plays four mini games to practise.</p>
  <div class="tl-frame"><iframe src="play/" title="Short-a Island: P1 English lesson and game" allow="autoplay; fullscreen" loading="eager"></iframe></div>
  <p style="margin-top:10px;color:#1d2b53">Turn the sound on. <a href="play/" target="_blank" rel="noopener">Open full screen →</a></p>
</div></div>
<div class="section white"><div class="wrap">
  <div class="section-head"><h2>How the lesson works</h2></div>
  <div class="tl-steps">
    <div><b>1. Learn the sound</b>Your child hears the short a sound, then taps letters to hear c–a–t blend into “cat”.</div>
    <div><b>2. Make new words</b>Swap the first letter to turn cat into hat and fan into van.</div>
    <div><b>3. Play four games</b>Pop word balloons, fix the word train, feed the hungry cat and build a letter bridge.</div>
    <div><b>4. Collect stars</b>Up to 3 stars per game. Fewer wrong taps earns more stars.</div>
  </div>
</div></div>
<div class="section"><div class="wrap">
  <div class="section-head"><h2>P1 English chapters</h2><p class="lead">Chapters 1 to 4 are free to play now. New chapters are coming soon.</p></div>
  <div class="tl-ch">${chList(2, 0)}</div>
  <p style="margin-top:18px">${notify("the next P1 English chapters", "learn-p1-notify")}</p>
</div></div>
<div class="section white"><div class="wrap">
  <div class="section-head"><h2>Questions from parents</h2></div>
  <div class="faq-list">${faq.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>
  <p style="margin-top:18px">Want a P1 English tutor at home? <a href="${up(2)}get-a-tutor/">Get free tutor profiles in 24 hours →</a></p>
</div></div>`;
  writeOut("learn/p1-english/index.html", page({ depth: 2, nav: "resources", url: "/learn/p1-english/",
    title: "Free P1 English Phonics Game: Short a Sound | Tutor Trust SG",
    desc: "Free Primary 1 English phonics lesson and game. A short lesson teaches the short a sound in cat, hat, bag and fan, then kids play 4 mini games. No sign-up.",
    lds: [crumbLD([["Learn", "/learn/"], ["P1 English", "/learn/p1-english/"]]),
      { "@context": "https://schema.org", "@type": "LearningResource", "@id": BASE + "/learn/p1-english/#lesson", name: "P1 English game: the short a sound", url: BASE + "/learn/p1-english/",
        description: "Interactive phonics lesson and four mini games on the short a sound for Primary 1 children in Singapore.", learningResourceType: ["Interactive lesson", "Game"], educationalLevel: "Primary 1",
        inLanguage: "en-SG", isAccessibleForFree: true, teaches: "Short a sound (CVC words: cat, hat, bag, fan, van, map)", audience: { "@type": "EducationalAudience", educationalRole: "student" }, provider: ORG },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
    main: cmain }), ["content/learn/p1-english-play.html"]);

  /* chapter 2: short e */
  const c2main = `${CSS}
<div class="tl-hero"><div class="wrap">
  ${crumbs(3, [["Learn", "learn/"], ["P1 English", "learn/p1-english/"], ["Short e", ""]])}
  <h1>P1 English game: the short e sound</h1>
  <p class="lead">Chapter 2 of our free P1 phonics course. Learn the short e sound in pen, bed, hen and net, then play four mini games on Short-e Island.</p>
  <div class="tl-frame"><iframe src="play/" title="Short-e Island: P1 English Chapter 2" allow="autoplay; fullscreen" loading="eager"></iframe></div>
  <p style="margin-top:10px;color:#1d2b53">Turn the sound on. <a href="play/" target="_blank" rel="noopener">Open full screen →</a> · <a href="../">Back to Chapter 1 (short a)</a></p>
</div></div>
<div class="section white"><div class="wrap">
  <div class="section-head"><h2>What your child learns</h2></div>
  <div class="tl-steps">
    <div><b>Hear the sound</b>Your child hears the short e sound, like the start of “egg”.</div>
    <div><b>Blend words</b>Tap p–e–n, b–e–d and h–e–n to blend each word.</div>
    <div><b>Word families</b>Swap the first letter: pen to hen, net to jet.</div>
    <div><b>Play and practise</b>Balloon Pop, Word Train, Feed the Cat and Bridge Builder, all with short e words.</div>
  </div>
</div></div>
<div class="section"><div class="wrap">
  <div class="section-head"><h2>P1 English chapters</h2></div>
  <div class="tl-ch">${chList(3, 1)}</div>
  <p style="margin-top:18px">${notify("the next P1 English chapters", "learn-p1e-notify")}</p>
  <p style="margin-top:12px">Want a P1 English tutor at home? <a href="${up(3)}get-a-tutor/">Get free tutor profiles in 24 hours →</a></p>
</div></div>`;
  writeOut("learn/p1-english/short-e/index.html", page({ depth: 3, nav: "resources", url: "/learn/p1-english/short-e/",
    title: "Free P1 English Phonics Game: Short e Sound | Tutor Trust SG",
    desc: "Free Primary 1 phonics lesson and game on the short e sound: pen, bed, hen, net and jet. A short lesson teaches, then kids play 4 mini games. No sign-up.",
    lds: [crumbLD([["Learn", "/learn/"], ["P1 English", "/learn/p1-english/"], ["Short e", "/learn/p1-english/short-e/"]]),
      { "@context": "https://schema.org", "@type": "LearningResource", name: "P1 English game: the short e sound", url: BASE + "/learn/p1-english/short-e/",
        description: "Interactive phonics lesson and four mini games on the short e sound for Primary 1 children in Singapore.", learningResourceType: ["Interactive lesson", "Game"], educationalLevel: "Primary 1",
        inLanguage: "en-SG", isAccessibleForFree: true, teaches: "Short e sound (CVC words: pen, bed, hen, net, jet, ten)", isPartOf: { "@id": BASE + "/learn/p1-english/#lesson" }, provider: ORG }],
    main: c2main }), ["content/learn/p1-english-short-e-play.html"]);

  /* engine chapters: English 3-4, Maths 1-2 */
  const MCH = [["Numbers to 10", "count, read and order 1 to 10"], ["Addition within 10", "put together and count on"], ["Subtraction within 10", "take away and count back"], ["Numbers to 20", "tens and ones"], ["Shapes and patterns", "circle, square, triangle, rectangle"], ["Length", "longer and shorter"], ["Money", "coins and notes"], ["Time", "o'clock and half past"], ["Numbers to 100", "tens and ones to 100"], ["Ordinal numbers", "1st, 2nd, 3rd and more"]];
  const MLIVE = { 0: "", 1: "addition/", 2: "subtraction/", 3: "numbers-to-20/", 4: "shapes/", 5: "length/", 6: "money/", 7: "time/", 8: "numbers-to-100/", 9: "ordinal-numbers/" };
  const listFor = (CHS, LV, toCourse, here) => CHS.map((c, i) => {
    const live = i in LV, href = toCourse + LV[i];
    const inner = `<span class="n">${i + 1}</span><span><b>${esc(c[0])}</b><small>${esc(c[1])}</small></span><span class="tl-pill ${live ? "tl-free" : "tl-soon"}">${i === here ? "You are here" : live ? "Free · play now" : "Coming soon"}</span>`;
    return live && i !== here ? `<a href="${href || "./"}">${inner}</a>` : `<div class="${live ? "" : "soon"}">${inner}</div>`;
  }).join("");
  const { ytCard, ytLD, YTJS, YTCSS, P1V } = require(path.join(ROOT, "content/learn/yt.js"))({ BASE, esc });
  const chapterPage = (o) => {
    const depth = o.url.split("/").filter(Boolean).length;
    /* P1 Maths story videos: the course page lists every one, each chapter page shows its own topics */
    const vids = !o.cfg.startsWith("p1-maths") ? [] : o.url === "/learn/p1-maths/" ? P1V : P1V.filter(v => v.page && "/learn/p1-maths/" + v.page === o.url);
    const vidSec = vids.length ? `<div class="section"><div class="wrap" style="max-width:1000px"><style>${YTCSS}</style>
  <div class="section-head"><h2>${o.url === "/learn/p1-maths/" ? "P1 Maths story lessons with Panda and Bunny" : "Watch the story lesson"}</h2><p class="lead">Short animated stories, about a minute each, that teach a Primary 1 Maths topic. Watch one, then play the game above to practise.</p></div>
  ${vids.map(ytCard).join("")}</div></div>${YTJS}` : "";
    buildPlay(o.cfg, o.url.slice(1) + "play", o.gameTitle + " | Tutor Trust SG", BASE + o.url);
    const isCourse = o.toCourse === "";
    const main = `${CSS}
<div class="tl-hero tl-${o.cfg.split("-")[1]}"><div class="wrap">
  ${crumbs(depth, o.crumbs.map(([n, h]) => [n, h]))}
  <h1>${esc(o.h1)}</h1>
  <p class="lead">${esc(o.lead)}</p>
  <div class="tl-frame"><iframe src="play/" title="${esc(o.gameTitle)}" allow="autoplay; fullscreen" loading="eager"></iframe></div>
  <p style="margin-top:10px;color:#1d2b53">Turn the sound on. <a href="play/" target="_blank" rel="noopener">Open full screen →</a></p>
</div></div>
${vidSec}
<div class="section white"><div class="wrap">
  <div class="section-head"><h2>What your child learns</h2></div>
  <div class="tl-steps">${o.steps.map(([b, t]) => `<div><b>${esc(b)}</b>${esc(t)}</div>`).join("")}</div>
</div></div>
<div class="section"><div class="wrap">
  <div class="section-head"><h2>${esc(o.courseName)} chapters</h2></div>
  <div class="tl-ch">${listFor(o.CHS, o.LV, o.toCourse, o.here)}</div>
  <p style="margin-top:18px">${notify(`the next ${o.courseName} chapters`, o.notifyTag)}</p>
</div></div>
${o.faq ? `<div class="section white"><div class="wrap">
  <div class="section-head"><h2>Questions from parents</h2></div>
  <div class="faq-list">${o.faq.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>
</div></div>` : ""}
<div class="section"><div class="wrap"><p>Want a ${esc(o.courseName)} tutor at home? <a href="${up(depth)}get-a-tutor/">Get free tutor profiles in 24 hours →</a></p></div></div>`;
    const lds = [crumbLD(o.crumbs.map(([n], i) => [n, "/" + o.crumbUrls[i]])),
      { "@context": "https://schema.org", "@type": "LearningResource", "@id": BASE + o.url + "#lesson", name: o.h1, url: BASE + o.url, description: o.lead, learningResourceType: ["Interactive lesson", "Game"], educationalLevel: "Primary 1", inLanguage: "en-SG", isAccessibleForFree: true, teaches: o.teaches, provider: ORG }];
    vids.forEach(v => lds.push(ytLD(v, o.url)));
    if (o.faq) lds.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: o.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
    writeOut(o.url.slice(1) + "index.html", page({ depth, nav: "resources", url: o.url, title: o.title, desc: o.desc, lds, main }), ["content/learn/engine.js", `content/learn/chapters/${o.cfg}.js`]);
  };
  const EN = { CHS: CH, LV: LIVE, toCourse: "../", courseName: "P1 English", notifyTag: "learn-p1-notify" };
  chapterPage({ ...EN, here: 2, cfg: "p1-english-short-i", url: "/learn/p1-english/short-i/", gameTitle: "Short-i Island: P1 English Chapter 3",
    crumbs: [["Learn", "learn/"], ["P1 English", "learn/p1-english/"], ["Short i", ""]], crumbUrls: ["learn/", "learn/p1-english/", "learn/p1-english/short-i/"],
    h1: "P1 English game: the short i sound", lead: "Chapter 3 of our free P1 phonics course. Learn the short i sound in pig, pin and bin, then play four mini games on Short-i Island.",
    title: "Free P1 English Phonics Game: Short i Sound | Tutor Trust SG", desc: "Free Primary 1 phonics lesson and game on the short i sound: pig, pin, bin, lip and wig. A short lesson teaches, then kids play 4 mini games. No sign-up.",
    teaches: "Short i sound (CVC words: pig, pin, bin, lip, wig, six)",
    steps: [["Hear the sound", "Your child hears the short i sound, like the start of “igloo”."], ["Blend words", "Tap p–i–g, p–i–n and b–i–n to blend each word."], ["Word families", "Swap the first letter: pin to bin, pig to wig."], ["Play and practise", "Balloon Pop, Word Train, Feed the Cat and Bridge Builder, all with short i words."]] });
  chapterPage({ ...EN, here: 3, cfg: "p1-english-short-o", url: "/learn/p1-english/short-o/", gameTitle: "Short-o Island: P1 English Chapter 4",
    crumbs: [["Learn", "learn/"], ["P1 English", "learn/p1-english/"], ["Short o", ""]], crumbUrls: ["learn/", "learn/p1-english/", "learn/p1-english/short-o/"],
    h1: "P1 English game: the short o sound", lead: "Chapter 4 of our free P1 phonics course. Learn the short o sound in dog, pot and box, then play four mini games on Short-o Island.",
    title: "Free P1 English Phonics Game: Short o Sound | Tutor Trust SG", desc: "Free Primary 1 phonics lesson and game on the short o sound: dog, pot, box, mop and log. A short lesson teaches, then kids play 4 mini games. No sign-up.",
    teaches: "Short o sound (CVC words: dog, pot, box, mop, log, top)",
    steps: [["Hear the sound", "Your child hears the short o sound, like the start of “octopus”."], ["Blend words", "Tap d–o–g, p–o–t and b–o–x to blend each word."], ["Word families", "Swap the first letter: dog to log, mop to top."], ["Play and practise", "Balloon Pop, Word Train, Feed the Cat and Bridge Builder, all with short o words."]] });
  const MA = { CHS: MCH, LV: MLIVE, courseName: "P1 Maths", notifyTag: "learn-p1m-notify" };
  const mfaq = [["Is the P1 Maths game free?", "Yes. All 10 chapters are free to play, with no sign-up: numbers to 10, addition, subtraction, numbers to 20, shapes, length, money, time, numbers to 100 and ordinal numbers."],
    ["What age is it for?", "Primary 1 children (6 to 7 years old) and K2 children getting ready for Primary 1. It follows the topics in the Singapore Primary 1 Maths syllabus."],
    ["How does it work?", "Each chapter starts with a short tap-along lesson, then unlocks four mini games, such as Balloon Pop, Number Bus, Feed the Kitten and Bridge Builder."],
    ["Does it work on a phone or tablet?", "Yes. It works in the browser on phones, tablets and computers."]];
  chapterPage({ ...MA, here: 0, toCourse: "", cfg: "p1-maths-numbers", url: "/learn/p1-maths/", gameTitle: "Number Island: P1 Maths Chapter 1",
    crumbs: [["Learn", "learn/"], ["P1 Maths", ""]], crumbUrls: ["learn/", "learn/p1-maths/"], faq: mfaq,
    h1: "P1 Maths game: numbers to 10", lead: "A free maths lesson and game for Primary 1. A short lesson helps your child count, read and order numbers from 1 to 10, then they play four mini games to practise.",
    title: "Free P1 Maths Game: Counting Numbers to 10 | Tutor Trust SG", desc: "Free Primary 1 Maths lesson and game: count objects, read numbers and put 1 to 10 in order, then play 4 mini games. No sign-up, works on phones.",
    teaches: "Counting and ordering numbers 1 to 10",
    steps: [["Count along", "Tap each apple and star to count, and see that the last number tells you how many."], ["Number line", "Hop along the number line from 1 to 10 in order."], ["Play four games", "Count & Pop, Number Bus, Feed the Kitten (numbers more than 5) and Bridge Builder (smallest to biggest)."], ["Collect stars", "Up to 3 stars per game. Fewer wrong taps earns more stars."]] });
  chapterPage({ ...MA, here: 1, toCourse: "../", cfg: "p1-maths-addition", url: "/learn/p1-maths/addition/", gameTitle: "Adding Island: P1 Maths Chapter 2",
    crumbs: [["Learn", "learn/"], ["P1 Maths", "learn/p1-maths/"], ["Addition", ""]], crumbUrls: ["learn/", "learn/p1-maths/", "learn/p1-maths/addition/"],
    h1: "P1 Maths game: addition within 10", lead: "Chapter 2 of our free P1 Maths course. Your child learns to add by putting groups together and counting on, then plays four mini games with sums up to 10.",
    title: "Free P1 Maths Game: Addition Within 10 | Tutor Trust SG", desc: "Free Primary 1 addition lesson and game: put groups together, count on along a number line and make 5 and 6. 4 mini games, no sign-up.",
    teaches: "Addition within 10 (putting together, counting on, number bonds)",
    steps: [["Put together", "Join 3 apples and 2 apples to see 3 + 2 = 5."], ["Count on", "Start at 6 and hop 2 more on the number line."], ["Number bonds", "See all the ways to make 5: 1 + 4, 2 + 3, 3 + 2 and 4 + 1."], ["Play four games", "Add & Pop, Number Bus, Feed the Kitten (sums that make 6) and Bridge Builder."]] });

  const MS = (here, cfg, slug, name, h1, lead, title, desc, teaches, steps) => chapterPage({ ...MA, here, toCourse: "../", cfg, url: `/learn/p1-maths/${slug}/`, gameTitle: `${name}: P1 Maths Chapter ${here + 1}`,
    crumbs: [["Learn", "learn/"], ["P1 Maths", "learn/p1-maths/"], [h1.split(": ")[1].replace(/^./, c => c.toUpperCase()), ""]], crumbUrls: ["learn/", "learn/p1-maths/", `learn/p1-maths/${slug}/`], h1, lead, title, desc, teaches, steps,
    faq: [[`What does the ${name} game teach?`, `It teaches ${teaches.replace(/^./, c => c.toLowerCase())}, which is part of the Singapore MOE Primary 1 Mathematics syllabus. ${steps.slice(0, 3).map(x => x[1]).join(" ")}`],
      ["Is this P1 Maths game free?", "Yes. The lesson and all four mini games are free to play in a web browser on a phone, tablet or computer, with no sign-up and no app to install."]] });
  MS(2, "p1-maths-subtraction", "subtraction", "Take-Away Island", "P1 Maths game: subtraction within 10", "Chapter 3 of our free P1 Maths course. Your child learns to subtract by taking away and counting back, then plays four mini games with take-away sums up to 10.",
    "Free P1 Maths Game: Subtraction Within 10 | Tutor Trust SG", "Free Primary 1 subtraction lesson and game: take away apples, count back on a number line and find sums that make 3. 4 mini games, no sign-up.",
    "Subtraction within 10 (taking away, counting back)", [["Take away", "Tap apples to take them away and see 5 − 2 = 3."], ["Count back", "Start at 8 and hop back 3 on the number line."], ["Number sentences", "Read and write subtraction sentences like 7 − 3 = 4."], ["Play four games", "Take-Away Pop, Number Bus, Feed the Kitten and Bridge Builder."]]);
  MS(3, "p1-maths-numbers-20", "numbers-to-20", "Twenty Island", "P1 Maths game: numbers to 20", "Chapter 4 of our free P1 Maths course. Your child counts to 20, sees numbers as tens and ones, then plays four mini games with numbers 11 to 20.",
    "Free P1 Maths Game: Numbers to 20, Tens and Ones | Tutor Trust SG", "Free Primary 1 Maths lesson and game on numbers 11 to 20: tens and ones, counting on a number line and ordering numbers. 4 mini games, no sign-up.",
    "Numbers 11 to 20 (tens and ones, counting, ordering)", [["Tens and ones", "See 10 stars and 3 more make 13."], ["Count to 20", "Hop along the number line from 11 to 20."], ["Compare numbers", "Find numbers more than 15."], ["Play four games", "Count & Pop, Number Bus, Feed the Kitten and Bridge Builder."]]);
  MS(4, "p1-maths-shapes", "shapes", "Shape Island", "P1 Maths game: shapes and patterns", "Chapter 5 of our free P1 Maths course. Your child learns circles, squares, triangles and rectangles, counts their sides and continues patterns, then plays four mini games.",
    "Free P1 Maths Game: Shapes and Patterns | Tutor Trust SG", "Free Primary 1 Maths lesson and game on shapes: circle, square, triangle and rectangle, counting sides and repeating patterns. 4 mini games, no sign-up.",
    "2D shapes (circle, square, triangle, rectangle), sides and patterns", [["Name the shapes", "Tap to learn circle, square, triangle and rectangle."], ["Count the sides", "A triangle has 3 sides; squares and rectangles have 4."], ["Shapes around us", "Find shapes in a ball, a box and the sun."], ["Play four games", "Shape Pop, Pattern Bus, Feed the Kitten (circles only) and Bridge Builder."]]);

  MS(5, "p1-maths-length", "length", "Length Island", "P1 Maths game: length", "Chapter 6 of our free P1 Maths course. Your child measures sticks and a worm with paper clips, compares longer and shorter, then plays four mini games.",
    "Free P1 Maths Game: Measuring Length | Tutor Trust SG", "Free Primary 1 Maths lesson and game on length: measure with paper clips, compare longer and shorter, and order sticks by length. No sign-up.",
    "Length (measuring with non-standard units, longer and shorter)", [["Measure with clips", "Tap paper clips to find how long a stick and a worm are."], ["Longer or shorter", "Compare two lengths and say which is longer."], ["Order by length", "Put sticks in order from shortest to longest."], ["Play four games", "Measure & Pop, Growing Bus, Feed the Kitten and Bridge Builder."]]);
  MS(6, "p1-maths-money", "money", "Money Island", "P1 Maths game: money", "Chapter 7 of our free P1 Maths course. Your child learns Singapore coins and notes, counts money in tens and pays the exact price at the shop, then plays four mini games.",
    "Free P1 Maths Game: Money, Coins and Notes | Tutor Trust SG", "Free Primary 1 Maths lesson and game on money: Singapore coins and notes, counting in tens, and paying the exact price. 4 mini games, no sign-up.",
    "Money (coins and notes, counting money, paying the exact amount)", [["Coins and notes", "Tap each coin and note to see what it is worth."], ["Count in tens", "Count 10-cent coins: 10, 20, 30, 40, 50."], ["Go shopping", "Tap coins to pay exactly 30¢ for an apple and 70¢ for a cupcake."], ["Play four games", "Count & Pop, Money Bus, Fill the Piggy Bank and Bridge Builder."]]);
  MS(7, "p1-maths-time", "time", "Clock Island", "P1 Maths game: telling time", "Chapter 8 of our free P1 Maths course. Your child reads o'clock and half past, turns the hands of a clock to set the time, then plays four mini games.",
    "Free P1 Maths Game: Telling Time, O'clock and Half Past | Tutor Trust SG", "Free Primary 1 Maths lesson and game on telling time: read o'clock and half past and set the clock hands yourself. 4 mini games, no sign-up.",
    "Telling time (o'clock and half past)", [["Read the clock", "The short hand shows the hour; the long hand shows o'clock or half past."], ["Set the time", "Turn the hands to show 4 o'clock and half past 6."], ["Earlier and later", "Put clocks in order from earliest to latest."], ["Play four games", "Time & Pop, Clock Bus, Feed the Kitten and Bridge Builder."]]);
  MS(8, "p1-maths-numbers-100", "numbers-to-100", "Hundred Island", "P1 Maths game: numbers to 100", "Chapter 9 of our free P1 Maths course. Your child counts in tens to 100, builds numbers from tens and ones, then plays four mini games with numbers up to 100.",
    "Free P1 Maths Game: Numbers to 100, Tens and Ones | Tutor Trust SG", "Free Primary 1 Maths lesson and game on numbers to 100: count in tens, tens and ones, and compare and order numbers. No sign-up.",
    "Numbers to 100 (counting in tens, tens and ones, ordering)", [["Count in tens", "Tap bundles of 10 sticks: 10, 20, 30 … 100."], ["Tens and ones", "3 tens and 4 ones make 34."], ["Compare numbers", "Find numbers more than 50."], ["Play four games", "Tens & Pop, Number Bus, Feed the Kitten and Bridge Builder."]]);
  MS(9, "p1-maths-ordinal", "ordinal-numbers", "Race Island", "P1 Maths game: ordinal numbers", "Chapter 10 of our free P1 Maths course. On race day, your child learns 1st, 2nd, 3rd and more, finds animals by their place in a line, then plays four mini games.",
    "Free P1 Maths Game: Ordinal Numbers 1st to 10th | Tutor Trust SG", "Free Primary 1 Maths lesson and game on ordinal numbers: 1st, 2nd, 3rd to 10th, and finding places in a line-up. 4 mini games, no sign-up.",
    "Ordinal numbers (1st to 10th, position in a line)", [["Finish line-up", "Tap each animal to see its place: 1st, 2nd, 3rd …"], ["Find the place", "Tap the 3rd, 1st and 5th animals in the line."], ["Put in order", "Order places from 1st onwards."], ["Play four games", "Place & Pop, Order Bus, Feed the Kitten and Bridge Builder."]]);

  /* P1 Science (early science: MOE Science starts in P3) */
  const SCH = [["Living and non-living things", "what grows, breathes and needs food"], ["My five senses", "see, hear, smell, taste, touch"], ["Parts of a plant", "roots, stem, leaves, flowers"], ["Animals around us", "where they live and what they eat"], ["Day and night", "the sun, moon and stars"]];
  const SC = { CHS: SCH, LV: { 0: "", 1: "five-senses/" }, courseName: "P1 Science", notifyTag: "learn-p1s-notify" };
  const sfaq = [["Is there Science in Primary 1?", "Science becomes a school subject in Primary 3 in Singapore. These early science lessons build curiosity and the basic ideas, such as living and non-living things and our senses, that P3 Science builds on."],
    ["Is it free?", "Yes. Chapter 1 (living and non-living things) and Chapter 2 (my five senses) are free to play, with no sign-up."],
    ["How does it work?", "Each chapter starts with a short tap-along lesson, then unlocks four mini games."]];
  chapterPage({ ...SC, here: 0, toCourse: "", cfg: "p1-science-living", url: "/learn/p1-science/", gameTitle: "Nature Island: P1 Science Chapter 1", faq: sfaq,
    crumbs: [["Learn", "learn/"], ["P1 Science", ""]], crumbUrls: ["learn/", "learn/p1-science/"],
    h1: "P1 Science game: living and non-living things", lead: "A free early science lesson and game for Primary 1. A short lesson shows what makes something living, sorts living and non-living things, and how living things grow.",
    title: "Free Science Game for Kids: Living and Non-Living Things | Tutor Trust SG", desc: "Free early science lesson and game for P1 kids: living vs non-living things, what living things need and how they grow (egg, chick, hen). With a friendly chick, no sign-up.",
    teaches: "Living and non-living things; life cycles",
    steps: [["What is living?", "Living things grow, breathe, move and need food and water."], ["Sort them", "Decide if a cat, tree, rock or ball is living or non-living."], ["How things grow", "Egg to chick to hen, seed to sprout to tree."], ["Play four games", "Living or Not?, Growing Train, Living Collector and Bridge Builder."]] });
  chapterPage({ ...SC, here: 1, toCourse: "../", cfg: "p1-science-senses", url: "/learn/p1-science/five-senses/", gameTitle: "Senses Island: P1 Science Chapter 2",
    crumbs: [["Learn", "learn/"], ["P1 Science", "learn/p1-science/"], ["Five senses", ""]], crumbUrls: ["learn/", "learn/p1-science/", "learn/p1-science/five-senses/"],
    h1: "P1 Science game: my five senses", lead: "Chapter 2 of our free early science course. Your child learns the five senses and the body parts we use for each, then plays four mini games.",
    title: "Free Five Senses Game for Kids | Tutor Trust SG", desc: "Free early science lesson and game on the 5 senses: see, hear, smell, taste and touch, and the eyes, ears, nose, mouth and hands we use. With a friendly chick, no sign-up.",
    teaches: "The five senses and sense organs",
    steps: [["Five senses", "We see, hear, smell, taste and touch."], ["Body parts", "Eyes, ears, nose, mouth and hands."], ["Which sense?", "A bell we hear, a flower we smell."], ["Play four games", "Sense Pop, Sense Train, Sound Collector and Bridge Builder."]] });

  /* P1 Chinese */
  const CCH = [["数字 Numbers 一 to 十", "yī, èr, sān … shí"], ["我的家 My family", "爸爸、妈妈、哥哥、姐姐"], ["颜色 Colours", "红、黄、蓝、绿"], ["身体 My body", "眼睛、耳朵、鼻子、嘴巴"], ["汉语拼音 Hanyu Pinyin", "a o e i u ü"]];
  chapterPage({ CHS: CCH, LV: { 0: "" }, courseName: "P1 Chinese", notifyTag: "learn-p1c-notify", here: 0, toCourse: "", cfg: "p1-chinese-numbers", url: "/learn/p1-chinese/", gameTitle: "Number Island: P1 Chinese Chapter 1",
    crumbs: [["Learn", "learn/"], ["P1 Chinese", ""]], crumbUrls: ["learn/", "learn/p1-chinese/"],
    faq: [["Is the P1 Chinese game free?", "Yes. Chapter 1 (numbers 一 to 十) is free to play, with no sign-up. More chapters are coming soon."], ["Does my child need to read pinyin?", "No. Each number shows the Chinese character, the hanyu pinyin and the digit, so children can match them."]],
    h1: "P1 Chinese game: numbers 一 to 十", lead: "A free Chinese lesson and game for Primary 1. A short lesson teaches the Chinese numbers 一 to 十 with hanyu pinyin, then your child plays four mini games.",
    title: "Free P1 Chinese Game: Numbers 一 to 十 | Tutor Trust SG", desc: "Free Primary 1 Chinese lesson and game: learn 一 二 三 to 十 with hanyu pinyin (yī, èr, sān), then play 4 mini games. No sign-up.",
    teaches: "Chinese numbers 1 to 10 (一 to 十) with hanyu pinyin",
    steps: [["Meet the numbers", "Tap 一 to 五, then 六 to 十, to see the pinyin."], ["Read and say", "Match each character to its digit and sound."], ["Order them", "Put Chinese numbers from smallest to biggest."], ["Play four games", "数字气球, 数字火车, 喂小猫 and 小桥."]] });

  /* hub */
  const COURSES = [["P1 English", "Phonics · Chapters 1 to 4 free", "p1-english/", true], ["P1 Maths", "Counting, adding, shapes, money and time · 10 chapters free", "p1-maths/", true], ["P1 Science", "Living things and my 5 senses · Chapters 1 and 2 free", "p1-science/", true], ["P1 Chinese", "数字 Numbers 一 to 十 · Chapter 1 free", "p1-chinese/", true], ["P2 English", "Blends, sight words and grammar"], ["P2 Maths", "Multiplication, money and time"], ["P3 Science", "Living things, materials and magnets"]];
  const HFAQ = [
    ["Are the games really free?", "Yes. Every live chapter is free to play, with no sign-up, no subscription, no ads and no in-app purchases. It is made by Tutor Trust SG, a Singapore home tuition agency."],
    ["What age and level is it for?", "Primary 1 children (6 to 7 years old) and K2 children getting ready for Primary 1. Each lesson follows the Singapore MOE Primary 1 topics."],
    ["Which subjects can my child play?", "P1 English phonics (4 chapters), P1 Maths (5 chapters: numbers to 10, addition, subtraction, numbers to 20, shapes), early Science (living things and the five senses) and P1 Chinese (numbers 一 to 十). P2 English, P2 Maths and P3 Science are coming next."],
    ["Does it work on an iPad, tablet or phone?", "Yes. It runs in the web browser on iPads, Android tablets, phones and computers. There is nothing to download or install."],
    ["How long is each lesson?", "About 10 to 15 minutes: a short tap-along lesson, then four mini games. Children earn up to 3 stars per game, so they want to replay and improve."],
    ["Does my child's progress get saved?", "Stars are saved in the browser on the device your child uses, so no account is needed. We only collect anonymous usage statistics, such as which games are played, to improve the lessons."],
    ["What if my child needs more help?", "For older levels, use our free notes and exam papers. If your child needs 1-to-1 help, Tutor Trust SG can match a vetted home tutor, with free tutor profiles in 24 hours."]];
  const hmain = `${CSS}
<div class="tl-hero"><div class="wrap">
  ${crumbs(1, [["Learn", ""]])}
  <h1>Free Learning Games for Primary 1</h1>
  <p class="lead">Free online lessons and games for Singapore primary kids: P1 games in English, Maths, Science and Chinese, plus adaptive P3 to P6 practice. No sign-up, no subscription, works on iPad and phones.</p>
</div></div>
<div class="section white"><div class="wrap">
  <p style="max-width:780px;margin:0 0 22px">Our <b>free learning games</b> are by Tutor Trust SG for Singapore primary school children. Each chapter is a short tap-along lesson, followed by four mini games, and follows the MOE Primary 1 syllabus.</p>
  <div class="tl-courses">${COURSES.map(([n, s, href, live]) => live
    ? `<a class="tl-course live" href="${href}"><span class="tl-pill tl-free">Play now</span><b>${esc(n)}</b><small>${esc(s)}</small></a>`
    : `<div class="tl-course soon"><span class="tl-pill tl-soon">Coming soon</span><b>${esc(n)}</b><small>${esc(s)}</small></div>`).join("")}</div>
  <p style="margin-top:20px">${notify("new learning games", "learn-hub-notify")}</p>
  <div style="margin-top:26px;padding:20px 22px;border-radius:14px;background:#eaf0fb;border-left:4px solid #f2b705;color:#121a33;max-width:860px">
    <b style="font-size:1.2rem">New: free P3 to P6 practice</b>
    <p style="margin:6px 0 12px;color:#5a6479">Adaptive Maths, Science and English practice with instant marking, worked solutions, coins, badges, a daily challenge and a parent progress report.</p>
    ${["p3", "p4", "p5", "p6"].map(l => `<a href="practice/${l}-maths/" style="display:inline-block;margin:4px 6px 4px 0;padding:8px 14px;border-radius:8px;background:#1f3c88;color:#fff;font-weight:700;text-decoration:none">${l.toUpperCase()} Maths</a>`).join("")}
    <a href="practice/" style="display:inline-block;margin:4px 0;padding:8px 14px;border-radius:8px;background:#fff;color:#1f3c88;font-weight:700;text-decoration:none;border:1px solid #cfdaf3">All levels and subjects →</a>
  </div>
</div></div>
<div class="section"><div class="wrap">
  <h2>How the games work</h2>
  <ol style="max-width:780px;line-height:1.7"><li><b>Learn:</b> A short lesson explains one idea at a time, with sounds and pictures your child taps along with.</li>
  <li><b>Play:</b> four mini games (Balloon Pop, Word or Number Train, Feed the Cat and Bridge Builder) practise the same idea.</li>
  <li><b>Earn stars:</b> up to 3 stars a game, so children replay to beat their score. Each chapter takes about 10 to 15 minutes.</li></ol>
  <h2 style="margin-top:34px">Questions parents ask</h2>
  <div class="faq-list">${HFAQ.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>
  <h2 style="margin-top:34px">More free learning from Tutor Trust SG</h2>
  <ul style="line-height:1.8"><li><a href="${up(1)}resources/">Free study notes</a> for Primary, Secondary and JC</li>
  <li><a href="${up(1)}resources/primary-practice-papers/">Free P3 to P5 exam papers with answers</a> and <a href="${up(1)}resources/psle-practice-papers/">PSLE practice papers</a></li>
  <li><a href="${up(1)}free-tools/">Free tools</a> such as the PSLE score calculator and revision planner</li>
  <li><a href="${up(1)}get-a-tutor/">Free home tutor profiles in 24 hours</a></li></ul>
</div></div>`;
  writeOut("learn/index.html", page({ depth: 1, nav: "resources", url: "/learn/",
    title: "Free Learning Games for Kids in Singapore | Tutor Trust SG",
    desc: "Free online learning games for Singapore Primary 1 kids: English phonics, Maths, Science and Chinese. MOE-aligned, no sign-up, no subscription.",
    lds: [crumbLD([["Learn", "/learn/"]]),
      { "@context": "https://schema.org", "@type": "CollectionPage", url: BASE + "/learn/", name: "Free learning games for kids", description: "Free interactive lessons and games for Singapore Primary 1 children in English, Maths, Science and Chinese.", inLanguage: "en-SG", isAccessibleForFree: true, publisher: ORG,
        mainEntity: { "@type": "ItemList", itemListElement: COURSES.filter(c => c[3]).map(([n, d, href], k) => ({ "@type": "ListItem", position: k + 1, item: { "@type": "LearningResource", name: `${n} learning game`, description: d, url: BASE + "/learn/" + href, educationalLevel: "Primary 1", learningResourceType: ["Interactive lesson", "Game"], isAccessibleForFree: true, inLanguage: n === "P1 Chinese" ? "zh-SG" : "en-SG", provider: ORG } })) } },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: HFAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
    main: hmain }), ["content/learn/p1-english-play.html"]);
};
