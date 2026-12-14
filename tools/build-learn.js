/* Tutor Trust Learn: interactive lessons + games for kids, hosted by Tutu (TutorTrust's chick mascot).
   /learn/                hub: courses (P1 English live, the rest coming soon)
   /learn/p1-english/     course page: Chapter 1 (free) lesson + game in a frame, chapters 2-8 coming soon
   /learn/p1-english/play/ the game itself (noindex, not in the sitemap; audio clips sit beside it in play/audio/) */
module.exports = ({ ROOT, OUT, BASE, esc, up, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG }) => {
  const fs = require("fs"), path = require("path");
  const play = fs.readFileSync(path.join(ROOT, "content/learn/p1-english-play.html"), "utf8");
  fs.mkdirSync(path.join(OUT, "learn/p1-english/play"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "learn/p1-english/play/index.html"), play);
  fs.mkdirSync(path.join(OUT, "learn/p1-english/short-e/play"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "learn/p1-english/short-e/play/index.html"), fs.readFileSync(path.join(ROOT, "content/learn/p1-english-short-e-play.html"), "utf8"));

  const CSS = `<style>
.tl-hero{background:linear-gradient(#4cc3ff,#a8e4ff);padding:28px 0 34px}
.tl-hero h1{margin:6px 0 6px;color:#1d2b53}
.tl-hero p.lead{color:#1d2b53;max-width:62ch}
.tl-frame{position:relative;width:100%;aspect-ratio:16/10;border-radius:24px;overflow:hidden;box-shadow:0 0 0 5px #1d2b53;background:#4cc3ff;margin-top:18px}
.tl-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
@media(max-width:640px){.tl-frame{aspect-ratio:3/4;border-radius:18px}}
.tl-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:14px;margin-top:8px}
.tl-steps div{background:#fff;border-radius:18px;padding:16px 18px;box-shadow:0 0 0 1px #e3e7f2}
.tl-steps b{display:block;font-size:17px;margin-bottom:4px}
.tl-ch{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:12px;margin-top:8px}
.tl-ch div,.tl-ch a{display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:12px;align-items:center;background:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 0 0 1px #e3e7f2;color:inherit;text-decoration:none}
.tl-ch .n{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-weight:800;font-size:20px;background:#ffd23f;color:#1d2b53}
.tl-ch .soon .n{background:#eef1f8;color:#7a849e}
.tl-ch small{display:block;color:#5b6787}
.tl-pill{font-size:13px;font-weight:700;border-radius:99px;padding:3px 10px;white-space:nowrap}
.tl-free{background:#3ccf6e;color:#06331a}.tl-soon{background:#eef1f8;color:#5b6787}
.tl-courses{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:14px}
.tl-course{display:block;background:#fff;border-radius:20px;padding:18px;box-shadow:0 0 0 1px #e3e7f2;color:inherit;text-decoration:none}
.tl-course b{display:block;font-size:19px;margin:6px 0 2px}
.tl-course small{color:#5b6787}
.tl-course.live{box-shadow:0 0 0 3px #ffd23f}
.tl-course.soon{opacity:.75}
</style>`;
  const notify = (what, tag) => `<a class="btn btn-wa" href="${waLink(`Hi Tutor Trust SG, please tell me when ${what} is ready.\nMy child's level: `)}" target="_blank" rel="noopener" data-cta="${tag}">${WA_ICON}<span>Get notified on WhatsApp</span></a>`;

  /* course page */
  const CH = [["The short a sound", "cat, hat, bag, fan"], ["The short e sound", "pen, bed, hen"], ["The short i sound", "pig, sit, fish"], ["The short o and u sounds", "dog, sun, cup"], ["Sight words 1", "I, the, is, a, my"], ["Naming words (nouns)", "people, animals, things"], ["Describing words", "big, red, happy"], ["My first sentences", "capital letters and full stops"]];
  const LIVE = { 0: "", 1: "short-e/" };
  const chList = (depthFromCourse, here) => CH.map((c, i) => {
    const live = i in LIVE, href = (depthFromCourse === 3 ? "../" : "") + LIVE[i];
    const inner = `<span class="n">${i + 1}</span><span><b>${esc(c[0])}</b><small>${esc(c[1])}</small></span><span class="tl-pill ${live ? "tl-free" : "tl-soon"}">${i === here ? "You are here" : live ? "Free · play now" : "Coming soon"}</span>`;
    return live && i !== here ? `<a href="${href}">${inner}</a>` : `<div class="${live ? "" : "soon"}">${inner}</div>`;
  }).join("");
  const faq = [
    ["Is the P1 English lesson free?", "Yes. Chapter 1 (the short a sound) and Chapter 2 (the short e sound) are free to play, with no sign-up. Chapters 3 to 8 are coming soon."],
    ["What age is it for?", "Primary 1 children (6 to 7 years old) and K2 children getting ready for Primary 1. It follows the phonics order used in Singapore primary schools."],
    ["How does it work?", "Part 1 is a short tap-along lesson with Tutu the chick: hear the sound, blend letters into words and change the first letter to make new words. Part 2 unlocks four mini games that practise reading short a words."],
    ["Does it work on a phone or tablet?", "Yes. It works in the browser on phones, tablets and computers. Turn the sound on so your child can hear Tutu."],
  ];
  const cmain = `${CSS}
<div class="tl-hero"><div class="wrap">
  ${crumbs(2, [["Learn", "learn/"], ["P1 English", ""]])}
  <h1>P1 English with Tutu: the short a sound</h1>
  <p class="lead">A free phonics lesson and game for Primary 1. Tutu the chick teaches the short a sound in cat, hat, bag and fan, then your child plays four mini games to practise.</p>
  <div class="tl-frame"><iframe src="play/" title="Tutu's Short-a Island: P1 English lesson and game" allow="autoplay; fullscreen" loading="eager"></iframe></div>
  <p style="margin-top:10px;color:#1d2b53">Turn the sound on. <a href="play/" target="_blank" rel="noopener">Open full screen →</a></p>
</div></div>
<div class="section white"><div class="wrap">
  <div class="section-head"><h2>How the lesson works</h2></div>
  <div class="tl-steps">
    <div><b>1. Learn with Tutu</b>Tutu says the short a sound, then your child taps letters to hear c–a–t blend into “cat”.</div>
    <div><b>2. Make new words</b>Swap the first letter to turn cat into hat and fan into van.</div>
    <div><b>3. Play four games</b>Pop word balloons, fix the word train, feed the hungry cat and build a letter bridge.</div>
    <div><b>4. Collect stars</b>Up to 3 stars per game. Fewer wrong taps earns more stars.</div>
  </div>
</div></div>
<div class="section"><div class="wrap">
  <div class="section-head"><h2>P1 English chapters</h2><p class="lead">Chapters 1 and 2 are free to play now. New chapters are coming soon.</p></div>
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
    desc: "Free Primary 1 English phonics lesson and game. Tutu the chick teaches the short a sound in cat, hat, bag and fan, then kids play 4 mini games. No sign-up.",
    lds: [crumbLD([["Learn", "/learn/"], ["P1 English", "/learn/p1-english/"]]),
      { "@context": "https://schema.org", "@type": "LearningResource", "@id": BASE + "/learn/p1-english/#lesson", name: "P1 English with Tutu: the short a sound", url: BASE + "/learn/p1-english/",
        description: "Interactive phonics lesson and four mini games on the short a sound for Primary 1 children in Singapore.", learningResourceType: ["Interactive lesson", "Game"], educationalLevel: "Primary 1",
        inLanguage: "en-SG", isAccessibleForFree: true, teaches: "Short a sound (CVC words: cat, hat, bag, fan, van, map)", audience: { "@type": "EducationalAudience", educationalRole: "student" }, provider: ORG },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
    main: cmain }), ["content/learn/p1-english-play.html"]);

  /* chapter 2: short e */
  const c2main = `${CSS}
<div class="tl-hero"><div class="wrap">
  ${crumbs(3, [["Learn", "learn/"], ["P1 English", "learn/p1-english/"], ["Short e", ""]])}
  <h1>P1 English with Tutu: the short e sound</h1>
  <p class="lead">Chapter 2 of Tutu's free P1 phonics course. Learn the short e sound in pen, bed, hen and net, then play four mini games on Tutu's Short-e Island.</p>
  <div class="tl-frame"><iframe src="play/" title="Tutu's Short-e Island: P1 English Chapter 2" allow="autoplay; fullscreen" loading="eager"></iframe></div>
  <p style="margin-top:10px;color:#1d2b53">Turn the sound on. <a href="play/" target="_blank" rel="noopener">Open full screen →</a> · <a href="../">Back to Chapter 1 (short a)</a></p>
</div></div>
<div class="section white"><div class="wrap">
  <div class="section-head"><h2>What your child learns</h2></div>
  <div class="tl-steps">
    <div><b>Hear the sound</b>Tutu says the short e sound, like the start of “egg”.</div>
    <div><b>Blend words</b>Tap p–e–n, b–e–d and h–e–n to blend each word.</div>
    <div><b>Word families</b>Swap the first letter: pen to hen, net to jet.</div>
    <div><b>Play and practise</b>Balloon Pop, Word Train, Feed the Cat and Tutu's Bridge, all with short e words.</div>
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
    desc: "Free Primary 1 phonics lesson and game on the short e sound: pen, bed, hen, net and jet. Tutu the chick teaches, then kids play 4 mini games. No sign-up.",
    lds: [crumbLD([["Learn", "/learn/"], ["P1 English", "/learn/p1-english/"], ["Short e", "/learn/p1-english/short-e/"]]),
      { "@context": "https://schema.org", "@type": "LearningResource", name: "P1 English with Tutu: the short e sound", url: BASE + "/learn/p1-english/short-e/",
        description: "Interactive phonics lesson and four mini games on the short e sound for Primary 1 children in Singapore.", learningResourceType: ["Interactive lesson", "Game"], educationalLevel: "Primary 1",
        inLanguage: "en-SG", isAccessibleForFree: true, teaches: "Short e sound (CVC words: pen, bed, hen, net, jet, ten)", isPartOf: { "@id": BASE + "/learn/p1-english/#lesson" }, provider: ORG }],
    main: c2main }), ["content/learn/p1-english-short-e-play.html"]);

  /* hub */
  const COURSES = [["P1 English", "Phonics with Tutu · Chapters 1 and 2 free", "p1-english/", true], ["P1 Maths", "Numbers to 100, adding and taking away"], ["P2 English", "Blends, sight words and grammar"], ["P2 Maths", "Multiplication, money and time"], ["P3 Science", "Living things, materials and magnets"], ["P3 Chinese", "Hanyu Pinyin and 识字"]];
  const hmain = `${CSS}
<div class="tl-hero"><div class="wrap">
  ${crumbs(1, [["Learn", ""]])}
  <h1>Learn with Tutu</h1>
  <p class="lead">Free interactive lessons and games for Singapore primary school kids. Each chapter has a short tap-along lesson with Tutu the chick, then mini games to practise.</p>
</div></div>
<div class="section white"><div class="wrap">
  <div class="tl-courses">${COURSES.map(([n, s, href, live]) => live
    ? `<a class="tl-course live" href="${href}"><span class="tl-pill tl-free">Play now</span><b>${esc(n)}</b><small>${esc(s)}</small></a>`
    : `<div class="tl-course soon"><span class="tl-pill tl-soon">Coming soon</span><b>${esc(n)}</b><small>${esc(s)}</small></div>`).join("")}</div>
  <p style="margin-top:20px">${notify("new Tutu lessons", "learn-hub-notify")}</p>
  <p style="margin-top:12px">Looking for notes instead? <a href="${up(1)}resources/">Free study notes by level and subject →</a></p>
</div></div>`;
  writeOut("learn/index.html", page({ depth: 1, nav: "resources", url: "/learn/",
    title: "Free Learning Games for Primary Kids | Learn with Tutu",
    desc: "Free interactive lessons and games for Singapore primary school kids with Tutu the chick. Start with P1 English phonics; Maths, Science and Chinese coming soon.",
    lds: [crumbLD([["Learn", "/learn/"]]), { "@context": "https://schema.org", "@type": "CollectionPage", url: BASE + "/learn/", name: "Learn with Tutu", publisher: ORG }],
    main: hmain }), ["content/learn/p1-english-play.html"]);
};
