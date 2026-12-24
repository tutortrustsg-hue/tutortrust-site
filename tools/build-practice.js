/* Online Practice: free adaptive online practice for P3 to P6 (/learn/practice/), alongside the P1 learning games (/learn/).
   /learn/practice/                 hub (12 level/subject pages)
   /learn/practice/<p3..p6>-<maths|science|english>/   practice page (questions run in the browser)
   /learn/practice/report/          parent progress report (noindex, kept out of the sitemap)
   Engine: content/learn/practice.js. Question bank: content/learn/practice-bank.json (tools/papers/export_practice.py). */
module.exports = ({ ROOT, OUT, BASE, esc, up, page, writeOut, crumbs, crumbLD, ORG, GA4_TAG }) => {
  const fs = require("fs"), path = require("path");
  const PLAYER = fs.readFileSync(path.join(ROOT, "content/learn/player-viz.js"), "utf8") + "\n" + fs.readFileSync(path.join(ROOT, "content/learn/player.js"), "utf8");
  const PLV = require("crypto").createHash("md5").update(PLAYER).digest("hex").slice(0, 8);
  const ENG = fs.readFileSync(path.join(ROOT, "content/learn/practice.js"), "utf8").replace("__PLV__", PLV);
  const BANK = JSON.parse(fs.readFileSync(path.join(ROOT, "content/learn/practice-bank.json"), "utf8"));
  fs.mkdirSync(path.join(OUT, "learn/practice"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "learn/practice/practice.js"), ENG);
  fs.writeFileSync(path.join(OUT, "learn/practice/player.js"), PLAYER);
  /* installable app (PWA): manifest, service worker for /learn/, iPad/iPhone home-screen tags */
  fs.writeFileSync(path.join(OUT, "learn/practice/manifest.webmanifest"), JSON.stringify({ name: "Tutor Trust SG Online Practice", short_name: "TT Practice", description: "Free P3 to P6 Maths, Science, English and Chinese practice with lessons, instant marking and a parent report.",
    id: "/learn/practice/", start_url: "/learn/practice/?app=1", scope: "/learn/", display: "standalone", orientation: "any", background_color: "#ffffff", theme_color: "#1f3c88", lang: "en-SG", categories: ["education", "kids"],
    icons: [{ src: "/images/app/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/images/app/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/images/app/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }] }, null, 2));
  const SWV = require("crypto").createHash("md5").update(ENG + PLAYER + JSON.stringify(BANK)).digest("hex").slice(0, 8);
  fs.writeFileSync(path.join(OUT, "learn/sw.js"), `/* Online Practice app: keeps practice pages working on a weak connection. Version ${SWV} */
const C = "ttp-${SWV}";
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(["/learn/practice/", "/learn/practice/practice.js", "/images/app/icon-192.png"])).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("ttp-") && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  if (e.request.mode === "navigate") { e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("/learn/practice/")))); return; }
  if (u.pathname.startsWith("/learn/") || u.pathname.startsWith("/images/app/")) e.respondWith(caches.match(e.request).then(hit => { const net = fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r; }); return hit || net; }));
});
`);
  const APPHEAD = `<link rel="manifest" href="/learn/practice/manifest.webmanifest"><link rel="apple-touch-icon" href="/images/app/apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="TT Practice"><meta name="apple-mobile-web-app-status-bar-style" content="default"><style>@media (display-mode: standalone){.topbar{display:none!important}}</style><script>if("serviceWorker" in navigator)addEventListener("load",function(){navigator.serviceWorker.register("/learn/sw.js",{scope:"/learn/"}).catch(function(){})});</script>`;
  /* Story video lessons on the Tutor Trust SG YouTube channel (Panda and Bunny). Shown as a light click-to-play embed with VideoObject markup. */
  const YTV = { "p3-maths": [{ id: "QBhaZlHGr8A", title: "Multiplication for Kids: Times Tables Made Easy (P3 Maths)", topic: "Multiplication", thumb: "/images/videos/p3-multiplication-times-tables.jpg",
    desc: "Learn multiplication with Panda and Bunny at Bunny's birthday party: equal groups (4 groups of 3 make 12), rows and columns (4 × 3 = 3 × 4), and the split trick for harder facts (6 × 7 = 6 × 5 + 6 × 2 = 42). Follows the Singapore MOE primary maths syllabus.",
    date: "2026-12-24T16:05:00+08:00", dur: "PT1M52S" }] };
  const ytCard = v => `<figure class="yt-card"><div class="yt-lite" data-id="${v.id}" role="button" tabindex="0" aria-label="Play video: ${esc(v.title)}"><img src="${v.thumb}" alt="${esc(v.title)}" width="1280" height="720" loading="lazy" decoding="async"><span class="yt-play" aria-hidden="true"><svg viewBox="0 0 68 48"><path d="M66.5 7.7A8.5 8.5 0 0 0 60.5 1.7C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4A8.5 8.5 0 0 0 1.5 7.7C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#f00"/><path d="M45 24 27 14v20z" fill="#fff"/></svg></span></div><figcaption><b>${esc(v.title)}</b><span>${esc(v.desc)}</span></figcaption></figure>`;
  const ytLD = (v, pageUrl) => ({ "@context": "https://schema.org", "@type": "VideoObject", name: v.title, description: v.desc, thumbnailUrl: [BASE + v.thumb], uploadDate: v.date, duration: v.dur,
    embedUrl: "https://www.youtube.com/embed/" + v.id, contentUrl: "https://www.youtube.com/watch?v=" + v.id, isFamilyFriendly: true, inLanguage: "en-SG", educationalLevel: "Primary 3", teaches: v.topic,
    publisher: { "@type": "Organization", name: "Tutor Trust SG", url: BASE + "/", logo: { "@type": "ImageObject", url: BASE + "/images/app/icon-512.png" } }, mainEntityOfPage: BASE + pageUrl });
  const YTJS = `<script>document.addEventListener("click",function(e){var d=e.target.closest&&e.target.closest(".yt-lite");if(!d)return;var f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+d.dataset.id+"?autoplay=1&rel=0";f.title=d.getAttribute("aria-label");f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;d.replaceWith(f);try{gtag("event","video_play",{video_id:d.dataset.id})}catch(x){}});document.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&e.target.classList&&e.target.classList.contains("yt-lite")){e.preventDefault();e.target.click()}});</script>`;
  const YTCSS = `.yt-card{margin:0 0 8px;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:22px;align-items:center;background:#fff;border:1px solid #e3e8f4;border-radius:18px;padding:14px}.yt-lite,.yt-card iframe{position:relative;display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:12px;overflow:hidden;cursor:pointer;background:#000}.yt-lite img{width:100%;height:100%;object-fit:cover;display:block}.yt-play{position:absolute;left:50%;top:50%;width:68px;height:48px;transform:translate(-50%,-50%);transition:transform .15s}.yt-lite:hover .yt-play{transform:translate(-50%,-50%) scale(1.1)}.yt-card figcaption b{display:block;font-size:1.15rem;color:#1d2b53;margin-bottom:6px}.yt-card figcaption span{color:#4a5675;line-height:1.55}@media(max-width:760px){.yt-card{grid-template-columns:1fr;gap:12px}}`;
  const SRC = ["content/learn/practice.js", "content/learn/player.js", "content/learn/player-viz.js", "content/learn/practice-bank.json", "tools/build-practice.js"];
  const LV = { p3: "P3", p4: "P4", p5: "P5", p6: "P6 (PSLE)" }, LVL = { p3: "Primary 3", p4: "Primary 4", p5: "Primary 5", p6: "Primary 6" };
  const SUB = { maths: "Maths", science: "Science", english: "English", chinese: "Chinese" };
  const MTOP = {
    p3: ["Addition and subtraction", "Multiplication", "Division", "Fractions", "Money", "Time", "Length, mass and volume", "Area and perimeter"],
    p4: ["Factors and multiples", "Multiplication and division", "Fraction of a set", "Mixed numbers and improper fractions", "Decimals", "Rounding", "Area and perimeter", "Angles and turns"],
    p5: ["Order of operations", "Fractions: multiply and divide", "Decimals", "Percentage", "Ratio", "Rate", "Area of triangle", "Volume", "Average"],
    p6: ["Algebra", "Percentage change", "Circles", "Speed", "Fractions: remainder problems", "Ratio", "Percentage", "Volume"] };
  const SCIT = { p3: ["Classifying animals", "Materials and their properties", "Magnets"], p4: ["States of matter", "Heat and temperature", "Light and shadows", "Digestive system", "Life cycles"], p5: ["Cells", "Body and plant systems", "Electricity", "Water cycle and changes of state"], p6: ["Energy conversion", "Forces", "Food chains", "Adaptations", "Cells", "Electricity", "Water cycle and changes of state"] };
  const ENT = ["Past tense verbs", "Plurals", "Comparing words", "Subject–verb agreement", "Spelling", "Words with similar meanings", "Joining words"];
  const ZHT = { p3: ["汉语拼音 Hanyu Pinyin", "词语意思 Word meanings", "量词 Measure words", "反义词 Opposite words", "选词填空 Fill in the blank", "阅读理解 Reading"] };
  ["p4", "p5", "p6"].forEach(l => { ZHT[l] = ["汉语拼音 Hanyu Pinyin", "词语意思 Word meanings", "量词 Measure words", "近义词 Similar words", "反义词 Opposite words", "选词填空 Fill in the blank", "阅读理解 Reading"].concat(l !== "p4" ? ["成语 Idioms", "高级华文词语 Higher Chinese words"] : [], l === "p6" ? ["语文应用 Exam-style questions"] : []); });
  const MID = { p3: ["p3-add", "p3-mul", "p3-div", "p3-frac", "p3-money", "p3-time", "p3-meas", "p3-area"], p4: ["p4-fm", "p4-mul", "p4-fset", "p4-mixed", "p4-dec", "p4-round", "p4-ap", "p4-ang"], p5: ["p5-ops", "p5-frac", "p5-dec", "p5-pct", "p5-ratio", "p5-rate", "p5-tri", "p5-vol", "p5-avg"], p6: ["p6-alg", "p6-pct", "p6-circ", "p6-speed", "p6-frac", "p5-ratio", "p5-pct", "p5-vol"] };
  const SID = { p3: ["sci-animals", "sci-materials", "sci-magnets"], p4: ["sci-matter", "sci-heat", "sci-light", "sci-digest", "sci-cycles"], p5: ["sci-cells", "sci-systems", "sci-elec", "sci-water"], p6: ["sci-energy", "sci-forces", "sci-food", "sci-adapt", "sci-cells", "sci-elec", "sci-water"] };
  const EID = ["en-past", "en-plural", "en-compare", "en-sva", "en-spell", "en-syn", "en-conj"];
  const topicsOf = (lv, sub) => sub === "chinese" ? ZHT[lv] : sub === "maths" ? MTOP[lv].concat(["Exam-style MCQ"]) : [...new Set((sub === "science" ? SCIT[lv] : []).concat(BANK[lv][sub].map(q => q.topic.split(":")[0].trim()), sub === "english" ? ENT : []))];
  const PAPERS = { p3: "resources/primary-practice-papers/p3-", p4: "resources/primary-practice-papers/p4-", p5: "resources/primary-practice-papers/p5-", p6: "resources/psle-practice-papers/" };
  const paperUrl = (lv, sub) => lv === "p6" ? `resources/psle-practice-papers/${sub}/` : sub === "chinese" ? `resources/${lv}-chinese/` : `${PAPERS[lv]}${sub}/`;
  const CSS = `<style>
#ttp{max-width:880px;margin:0 auto;--n:#1f3c88;--nd:#142a66;--g:#f2b705;--gs:#fff6d6;--s:#eaf0fb;--l:#e3e8f2;--ink:#121a33;--mu:#5a6479}
#ttp button{font:inherit}
.ttp-dash{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;padding:12px 16px;border:1px solid var(--l);border-radius:12px;background:#fff;margin-bottom:14px}
.ttp-who{display:flex;align-items:center;gap:8px;font-weight:600;color:var(--mu);margin-right:auto}
.ttp-who select{font:inherit;font-weight:700;color:var(--ink);padding:6px 10px;border:1px solid var(--l);border-radius:8px;background:#fff;width:auto}
.ttp-stat{display:inline-flex;align-items:center;gap:6px;color:var(--mu);font-size:.92rem}.ttp-stat svg{width:20px;height:20px}.ttp-stat b{color:var(--ink)}
.ttp-daily{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:16px 18px;border-radius:12px;background:linear-gradient(160deg,var(--n),var(--nd));color:#fff;margin-bottom:22px}
.ttp-daily b{display:block;font-size:1.05rem}.ttp-daily span{color:#c9d6f2;font-size:.92rem}.ttp-daily.done{background:var(--s);color:var(--ink)}.ttp-daily.done span{color:var(--mu)}
.ttp-dgo{flex:none;background:var(--g);color:var(--ink);border:0;border-radius:8px;padding:10px 22px;font-weight:700;cursor:pointer}
.ttp-h{font-size:1.1rem;margin:0 0 10px;color:var(--ink)}
.ttp-topics{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin-bottom:22px}
.ttp-topic{display:flex;flex-direction:column;align-items:stretch;gap:5px;text-align:left;padding:13px 15px;border:1px solid var(--l);border-radius:12px;background:#fff;cursor:pointer;transition:border-color .15s,box-shadow .15s}
.ttp-topic:hover{border-color:var(--n);box-shadow:0 4px 14px rgba(20,42,102,.08)}.ttp-topic b{color:var(--ink);font-size:.98rem}.ttp-topic small{color:var(--mu);font-size:.84rem}
.ttp-topic.rec{border-left:4px solid var(--g)}
.ttp-m{display:block;height:5px;border-radius:9px;background:var(--s);overflow:hidden}.ttp-m i{display:block;height:100%}
.ttp-card{background:#fff;border:1px solid var(--l);border-radius:14px;padding:22px 24px;box-shadow:0 6px 20px rgba(20,42,102,.06);margin-bottom:16px}
.ttp-top{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:.86rem;color:var(--mu);font-weight:600}
.ttp-c{display:inline-flex;align-items:center;gap:4px;color:var(--ink)}.ttp-c svg{width:16px;height:16px}
.ttp-bar{height:5px;background:var(--s);border-radius:9px;margin:10px 0 18px;overflow:hidden}.ttp-bar i{display:block;height:100%;background:var(--n);transition:width .3s}
.ttp-q{font-size:1.12rem;line-height:1.6;color:var(--ink);margin-bottom:14px}.ttp-q table{font-size:.95rem}
.ttp-ctx{background:#f6f8fc;border-left:3px solid var(--n);border-radius:6px;padding:10px 14px;margin-top:10px}
.ttp-fig svg{max-width:100%;height:auto}.ttp-fig{margin:10px 0}
.ttp-in{width:100%;max-width:420px;font:inherit;font-size:1.1rem;padding:11px 14px;border:1px solid #c9d4ea;border-radius:10px;background:#fff}.ttp-in:focus{outline:2px solid var(--n);outline-offset:1px}
.ttp-hint{font-size:.82rem;color:var(--mu);margin:6px 0 0}
.ttp-hbtn{margin-top:10px;background:none;border:0;color:var(--n);font-weight:600;text-decoration:underline;cursor:pointer;padding:0}
.ttp-htxt{margin-top:8px;padding:9px 12px;border-radius:8px;background:var(--gs);color:#5c4300;font-size:.95rem}
.ttp-opts{display:grid;gap:8px}.ttp-opt{display:flex;gap:12px;align-items:center;text-align:left;padding:11px 14px;border:1px solid #c9d4ea;border-radius:10px;background:#fff;cursor:pointer;color:var(--ink)}
.ttp-opt span{flex:none;width:26px;height:26px;border-radius:6px;background:var(--s);display:grid;place-items:center;font-weight:700;color:var(--n)}
.ttp-opt:hover{border-color:var(--n)}.ttp-opt:disabled{color:var(--ink);opacity:1;cursor:default}
.ttp-opt.sel{border-color:var(--n);background:#f3f6fd;box-shadow:inset 0 0 0 1px var(--n)}.ttp-opt.ok{border-color:#16a34a;background:#effaf3}.ttp-opt.bad{border-color:#dc2626;background:#fdf2f2}
.ttp-act{margin-top:18px;display:flex;gap:10px;flex-wrap:wrap}
.ttp-act button,.ttp-self,.ttp-print,.ttp-clear{font-weight:700;padding:11px 22px;border-radius:8px;border:0;cursor:pointer}
.ttp-go,.ttp-again,.ttp-self[data-ok="1"],.ttp-print{background:var(--n);color:#fff}.ttp-go:hover,.ttp-again:hover{background:var(--nd)}
.ttp-skip,.ttp-back,.ttp-self[data-ok="0"],.ttp-clear{background:var(--s);color:var(--n)}
.ttp-bud{display:flex;align-items:flex-end;gap:10px;margin:-4px 0 8px}.ttp-bud img{width:auto;height:110px;flex:none;filter:drop-shadow(0 6px 8px rgba(30,30,70,.18))}.ttp-bub{position:relative;background:#fff;color:#1d2b53;font-weight:700;border-radius:16px;padding:10px 14px;margin-bottom:34px;box-shadow:0 4px 14px rgba(30,40,90,.12);line-height:1.35}.ttp-bub:before{content:"";position:absolute;left:-7px;bottom:14px;border:8px solid transparent;border-right-color:#fff;border-left:0}.ttp-pair{display:flex;justify-content:center;gap:6px;margin:-6px 0 4px}.ttp-pair img{height:126px;width:auto;filter:drop-shadow(0 6px 8px rgba(30,30,70,.18))}.ttp-hero{position:relative}.ttp-hero-bud{position:absolute;right:14px;bottom:0;height:120px;width:auto;filter:drop-shadow(0 6px 8px rgba(0,0,0,.18))}.ttp-hero>h2,.ttp-hero>p{max-width:calc(100% - 100px)}@media(max-width:640px){.ttp-hero-bud{height:84px;right:6px}.ttp-hero>h2,.ttp-hero>p{max-width:calc(100% - 70px)}.ttp-bud img{height:88px}.ttp-pair img{height:100px}}.ttp-fb{margin-top:16px;padding:12px 14px;border-radius:10px;background:#f6f8fc;line-height:1.6}.ttp-fb.ok{background:#effaf3;color:#14532d;border-left:3px solid #16a34a}.ttp-fb.bad{background:#fdf2f2;color:#7f1d1d;border-left:3px solid #dc2626}
.ttp-plus{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;background:var(--gs);color:#6b4e00;font-size:.85rem;font-weight:700}
.ttp-sol{margin-top:6px;color:var(--ink)}
.ttp-end{text-align:center}.ttp-end h2{margin:6px 0}.ttp-end .ttp-act{justify-content:center}
.ttp-stars{display:flex;justify-content:center;gap:6px}.ttp-stars svg{width:40px;height:40px;fill:#dfe6f3}.ttp-stars svg.on{fill:var(--g)}
.ttp-earn{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--ink)}.ttp-earn svg{width:20px;height:20px}
.ttp-newb{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:10px 0}
.ttp-newb span,.ttp-badges span{display:inline-flex;flex-direction:column;align-items:center;gap:2px;padding:10px 12px;border:1px solid var(--l);border-radius:10px;background:#fff;min-width:120px;text-align:center}
.ttp-newb svg,.ttp-badges svg{width:30px;height:30px}.ttp-newb b,.ttp-badges b{font-size:.88rem;color:var(--ink)}.ttp-newb small,.ttp-badges small{font-size:.74rem;color:var(--mu)}
.ttp-badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-top:10px}.ttp-badges span:not(.got){opacity:.45;filter:grayscale(1)}
.ttp-note{font-size:.9rem;color:var(--mu);margin-top:14px}.ttp-sum{color:var(--mu)}
.ttp-rep{width:100%;border-collapse:collapse;font-size:.95rem}.ttp-rep td,.ttp-rep th{padding:8px 10px;border-bottom:1px solid #eef1f7;text-align:left}
.ttp-pbar{display:inline-block;width:90px;height:7px;background:#eef1f7;border-radius:9px;vertical-align:middle;overflow:hidden}.ttp-pbar i{display:block;height:100%}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 .15em;line-height:1.15;font-size:.92em}.fr>span:first-child{border-bottom:1.5px solid currentColor;padding:0 .2em}
.tp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.tp-lv{border:1px solid #e3e8f2;border-radius:12px;padding:16px 18px;background:#fff}
.tp-lv h3{margin:0 0 8px;color:#121a33}.tp-lv a{display:inline-block;margin:4px 6px 4px 0;padding:7px 14px;border-radius:8px;background:#eaf0fb;color:#1f3c88;font-weight:700;text-decoration:none}
.tp-lv a:hover{background:#1f3c88;color:#fff}
.ttp-dash .ttp-av{flex:none;border-radius:50%}.ttp-who{margin-right:auto}
.ttp-links{display:flex;gap:6px;flex-wrap:wrap}.ttp-lk{background:none;border:1px solid var(--l);border-radius:8px;padding:6px 10px;font-weight:600;color:var(--n);cursor:pointer;font-size:.86rem}.ttp-lk:hover{border-color:var(--n)}
.ttp-modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;margin-bottom:22px}.ttp-modes .ttp-daily{margin:0}
.ttp-speed{background:linear-gradient(160deg,#f2b705,#e09d00)!important;color:#121a33!important}.ttp-speed span{color:#4b3a00!important}.ttp-sgo{flex:none;background:#121a33;color:#fff;border:0;border-radius:8px;padding:10px 22px;font-weight:700;cursor:pointer}
.ttp-tools{display:inline-flex;align-items:center;gap:10px}.ttp-say{display:inline-grid;place-items:center;width:32px;height:32px;border-radius:8px;border:1px solid var(--l);background:#fff;color:var(--n);cursor:pointer}.ttp-say:hover{border-color:var(--n)}
.ttp-clock{font-size:1.1rem;color:var(--n);font-weight:800;min-width:44px;text-align:right}
.ttp-shop{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-top:10px}.ttp-item{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px;border:1px solid var(--l);border-radius:12px;background:#fff}
.ttp-item.on{border-color:var(--n);box-shadow:inset 0 0 0 1px var(--n)}.ttp-item button{display:inline-flex;align-items:center;gap:5px;font-weight:700;padding:6px 12px;border-radius:8px;border:0;background:var(--n);color:#fff;cursor:pointer}.ttp-item button svg{width:14px;height:14px}.ttp-item button:disabled{background:#c9d4ea;cursor:not-allowed}
.ttp-tag{font-size:.8rem;font-weight:700;color:var(--n);padding:6px 0}.ttp-code{font-size:1.8rem;font-weight:800;letter-spacing:.12em;color:var(--n);margin:6px 0}
.ttp-sn,.ttp-new,.ttp-join{background:var(--n);color:#fff}.ttp-off{background:var(--s);color:var(--n)}
.ttp-step{display:flex;gap:14px;padding:14px 0;border-top:1px solid #eef1f7;opacity:0;transform:translateY(8px);transition:.45s}.ttp-step.on{opacity:1;transform:none}.ttp-step p{margin:4px 0 0;line-height:1.6}
.ttp-sn1{flex:none;width:30px;height:30px;border-radius:8px;background:var(--s);color:var(--n);display:grid;place-items:center;font-weight:800}
.ttp-exq{font-size:1.05rem;color:var(--ink)}.ttp-exs{margin-top:8px;padding:10px 12px;border-radius:8px;background:#effaf3;border-left:3px solid #16a34a}
.ttp-reveal{margin-top:8px;background:none;border:1px solid #cfdaf3;border-radius:8px;padding:7px 12px;font-weight:700;color:var(--n);cursor:pointer}.ttp-les{background:var(--s);color:var(--n)}
.ttp-wa{display:inline-block;font-weight:700;padding:11px 22px;border-radius:8px;background:#25d366;color:#fff;text-decoration:none}
.ttp-install{display:flex;align-items:center;gap:12px;max-width:880px;margin:0 auto 14px;padding:10px 14px;border:1px solid #cfdaf3;border-radius:12px;background:#f6f8fc;font-size:.92rem}.ttp-install img{border-radius:10px}.ttp-install>span{flex:1}
.ttp-install button{font:inherit;font-weight:700;border:0;border-radius:8px;cursor:pointer}#ttpInsGo{background:#1f3c88;color:#fff;padding:8px 14px}#ttpInsX{background:none;font-size:1.4rem;color:#5a6479;padding:0 6px}
.lp-app{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center}.lp-steps{counter-reset:s;list-style:none;padding:0;margin:14px 0 0}.lp-steps li{counter-increment:s;padding:10px 0 10px 44px;position:relative;border-top:1px solid #e3e8f2}.lp-steps li:before{content:counter(s);position:absolute;left:0;top:8px;width:30px;height:30px;border-radius:8px;background:#1f3c88;color:#fff;display:grid;place-items:center;font-weight:800}
.lp-tablet{background:#121a33;border-radius:28px;padding:16px;max-width:440px;margin:0 auto;box-shadow:0 24px 50px rgba(5,14,40,.25)}.lp-screen{background:#f6f8fc;border-radius:14px;padding:16px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.lp-app-ic{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:.72rem;color:#121a33}.lp-app-ic i{width:54px;height:54px;border-radius:13px;background:#dfe6f3;display:block}.lp-app-ic img{width:54px;height:54px;border-radius:13px;box-shadow:0 4px 10px rgba(20,42,102,.25)}
@media(max-width:900px){.lp-app{grid-template-columns:1fr}}
.ttp-rev{background:#fff!important;color:#121a33!important;border:1px solid #f5c2c2;border-left:4px solid #dc2626}.ttp-rev span{color:#5a6479!important}.ttp-rgo{flex:none;background:#dc2626;color:#fff;border:0;border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer}
.ttp-test{background:#fff!important;color:#121a33!important;border:1px solid #cfdaf3;border-left:4px solid #1f3c88}.ttp-test span{color:#5a6479!important}.ttp-tb{display:flex;gap:6px;flex:none}.ttp-tgo{background:#1f3c88;color:#fff;border:0;border-radius:8px;padding:10px 14px;font-weight:700;cursor:pointer}.ttp-tgo[data-k=paper]{background:#eaf0fb;color:#1f3c88}
.ttp-grid{display:flex;flex-wrap:wrap;gap:5px;margin:10px 0 16px}.ttp-grid button{width:34px;height:34px;border-radius:7px;border:1px solid #cfdaf3;background:#fff;font-weight:700;color:#5a6479;cursor:pointer}.ttp-grid button.done{background:#eaf0fb;color:#1f3c88;border-color:#1f3c88}.ttp-grid button.cur{box-shadow:0 0 0 2px #f2b705}
.ttp-clock.low{color:#dc2626}.ttp-prev:disabled{opacity:.45;cursor:default}.ttp-sub{background:#f2b705;color:#121a33}
.ttp-res{border-top:1px solid #eef1f7;padding:10px 0}.ttp-res summary{cursor:pointer;font-weight:600}.ttp-res.ok summary{color:#15803d}.ttp-res.bad summary{color:#b91c1c}.ttp-res .ttp-q{font-size:1rem;margin:10px 0}
.ttp-passage{line-height:1.9;font-size:1.02rem;max-height:340px;overflow:auto;margin:0 0 12px}
.ttp-watch{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 0 14px}.ttp-wgo{display:inline-flex;align-items:center;gap:10px;font-weight:800;padding:11px 18px;border-radius:10px;border:0;background:#121a33;color:#fff;cursor:pointer}.ttp-watch span{color:#5a6479;font-size:.88rem}
.ttp-player .pl-stage{position:relative;background:linear-gradient(160deg,#1f3c88,#142a66);color:#fff;border-radius:14px;min-height:340px;padding:26px 28px 84px;margin-top:12px;overflow:hidden}
.pl-title{font-size:.8rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#f2b705;margin-bottom:12px}
.pl-body{opacity:0;transform:translateY(10px);transition:.5s}.pl-body.go{opacity:1;transform:none}.pl-big{font-size:1.35rem;line-height:1.55;margin:0}.pl-q{font-size:1.25rem;line-height:1.55;margin:0 0 12px}
.pl-steps{margin:0;padding-left:22px;font-size:1.08rem;line-height:1.7}.pl-steps li.new{color:#f2b705;animation:plin .5s}.pl-ans{display:inline-block;background:#f2b705;color:#121a33;font-weight:800;font-size:1.3rem;padding:8px 16px;border-radius:10px;animation:plin .5s}
@keyframes plin{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}
.pl-cap{position:absolute;left:18px;right:18px;bottom:14px;background:rgba(0,0,0,.35);border-radius:8px;padding:8px 12px;font-size:.92rem;color:#e9eefb}
.pl-bar{height:4px;background:#eaf0fb;border-radius:9px;margin-top:10px;overflow:hidden}.pl-bar i{display:block;height:100%;background:#f2b705;transition:width .4s}
.vz{width:100%;max-width:520px;display:block;margin:4px auto 0}.vz-cell{fill:rgba(255,255,255,.08);stroke:#c9d6f2;stroke-width:1.5;transition:fill .5s}.vz-cell.vz-on.in{fill:#f2b705}.vz-cell.vz-on2.in{fill:#6ea8fe}.vz-cell.vz-on3.in{fill:rgba(255,255,255,.12)}
.vz-dot{fill:#c9d6f2;transition:fill .5s}.vz-dot.vz-on.in{fill:#f2b705}.vz-box{fill:none;stroke:#f2b705;stroke-width:2;stroke-dasharray:4 4;opacity:0;transition:opacity .5s}.vz-box.in{opacity:1}
.vz-tri{fill:#f2b705;opacity:0;transition:opacity .8s}.vz-tri.in{opacity:.9}.vz-t{fill:#fff;font-weight:700;font-size:15px}.vz-late{opacity:0;transition:opacity .6s}.vz-late.in{opacity:1}
.ttp-start{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:14px;margin:0 0 30px}
.ttp-hero{background:linear-gradient(150deg,#1f3c88,#142a66);color:#fff;border-radius:16px;padding:24px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;position:relative;overflow:hidden;min-height:200px}
.ttp-hero::after{content:"";position:absolute;right:-50px;bottom:-60px;width:190px;height:190px;border-radius:50%;background:rgba(242,183,5,.15)}
.ttp-kick{font-size:.74rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#f2b705}
.ttp-hero h2{margin:0;font-size:1.45rem;line-height:1.25;color:#fff}.ttp-hero p{margin:0 0 10px;color:#c9d6f2;font-size:.95rem;max-width:36ch}
.ttp-hero button{margin-top:auto;background:#f2b705;color:#121a33;border:0;border-radius:10px;padding:12px 20px;font-weight:800;font-size:1rem;cursor:pointer;position:relative;z-index:1}
.ttp-hero.done{background:#eaf0fb}.ttp-hero.done h2{color:#121a33}.ttp-hero.done p{color:#5a6479}.ttp-hero.done .ttp-kick{color:#15803d}
.ttp-rows{display:flex;flex-direction:column;border:1px solid #e3e8f2;border-radius:16px;background:#fff;overflow:hidden}
.ttp-row{display:flex;align-items:center;gap:14px;padding:14px 16px;border-top:1px solid #eef1f7}.ttp-row:first-child{border-top:0}
.ttp-ri{flex:none;width:40px;height:40px;border-radius:10px;background:#eaf0fb;color:#1f3c88;display:grid;place-items:center}.ttp-ri svg{width:22px;height:22px}
.ttp-row.hot .ttp-ri{background:#fde8e8;color:#b91c1c}.ttp-row.hot .ttp-rb button{background:#b91c1c}
.ttp-rt{flex:1;min-width:0}.ttp-rt b{display:block;color:#121a33;font-size:.98rem}.ttp-rt span{display:block;color:#5a6479;font-size:.86rem;line-height:1.4}
.ttp-rb{display:flex;gap:6px;flex:none}.ttp-rb button{background:#1f3c88;color:#fff;border:0;border-radius:9px;padding:9px 14px;font-weight:700;font-size:.88rem;cursor:pointer;white-space:nowrap}.ttp-rb button.alt{background:#eaf0fb;color:#1f3c88}.ttp-rb .ttp-off{background:#f3f5f9!important;color:#8a93a6;cursor:default}
.ttp-hs{margin:-4px 0 12px;color:#5a6479;font-size:.92rem}
.ttp-vids{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:14px;margin-bottom:30px}
.ttp-vid{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:4px;border-radius:12px}
.ttp-vth{position:relative;display:block;border-radius:10px;overflow:hidden;transition:transform .15s,box-shadow .15s}.ttp-vth svg{display:block;width:100%;height:auto}
.ttp-vth i{position:absolute;left:12px;top:10px;right:12px;color:#fff;font-style:normal;font-weight:800;font-size:.95rem;line-height:1.25;text-align:left;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.ttp-vth em{left:8px;right:auto!important;position:absolute;right:8px;bottom:8px;background:rgba(0,0,0,.55);color:#fff;font-style:normal;font-size:.72rem;font-weight:700;padding:2px 7px;border-radius:6px}
.ttp-vid:hover .ttp-vth{transform:translateY(-2px);box-shadow:0 8px 18px rgba(20,42,102,.18)}.ttp-vid:focus-visible{outline:3px solid #f2b705;outline-offset:3px}
.ttp-vid b{color:#121a33;font-size:.92rem;line-height:1.3;margin-top:4px}.ttp-vid small{color:#5a6479;font-size:.8rem}
.ttp-topics .ttp-topic{flex-direction:row;padding:0;gap:0;overflow:hidden;cursor:default}
.ttp-tmain{all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;padding:13px 15px}.ttp-tmain:focus-visible,.ttp-tw:focus-visible{outline:3px solid #f2b705;outline-offset:-3px}
.ttp-tw{all:unset;box-sizing:border-box;cursor:pointer;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;width:62px;border-left:1px solid #eef1f7;color:#1f3c88;font-size:.72rem;font-weight:700}.ttp-tw svg{width:22px;height:22px}.ttp-tw:hover{background:#eaf0fb}
.pl-opts{margin:10px 0 0;padding-left:22px;line-height:1.7}.ttp-player .pl-opts{font-size:1.08rem}.pl-opts li.ok{color:#f2b705;font-weight:800}
.ttp-tip{margin-top:12px;padding:12px 14px;border-radius:10px;background:#fff6d6;color:#4a3a00;font-size:.9rem;line-height:1.5}
.tps{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:16px}.tps>div{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.tps small{color:#c9d5f5;font-weight:700;font-size:.74rem;letter-spacing:.06em;text-transform:uppercase;margin-right:2px}
.tps a{color:#fff;text-decoration:none;font-weight:700;font-size:.86rem;padding:6px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.28)}.tps a:hover{background:rgba(255,255,255,.12)}.tps a.on{background:#f2b705;border-color:#f2b705;color:#121a33}
@media(max-width:760px){.ttp-start{grid-template-columns:1fr}.ttp-hero{min-height:0}}
@media(max-width:520px){.ttp-row{flex-wrap:wrap}.ttp-rb{width:100%;padding-left:54px}.ttp-rb button{flex:1}.ttp-vids{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:640px){.ttp-card{padding:18px 16px}.ttp-who{width:100%}.ttp-daily{flex-wrap:wrap}}
@media print{header.site,.topbar,footer,.page-hero,.ttp-note,.wa-float,.ttp-dash{display:none!important}}
</style>`;
  const bankFor = (lv, sub) => JSON.stringify(BANK[lv][sub]).replace(/</g, "\\u003c");
  const FAQ = (lv, sub) => [
    [`Is this ${LV[lv]} ${SUB[sub]} practice free?`, "Yes. It is free, with no sign-up and no subscription. Progress is saved on your device."],
    [`What does it cover?`, sub === "maths" ? `${topicsOf(lv, sub).length - 1} ${LVL[lv]} Maths topics with questions generated fresh each time, so the practice never runs out, plus exam-style multiple-choice questions. Questions get harder as your child gets them right.` : `${LVL[lv]} ${SUB[sub]} topics from the MOE syllabus, with an explanation for every answer. ${sub === "science" ? "Science question sets are generated fresh, so practice never runs out." : sub === "chinese" ? "Hanyu Pinyin, word meanings, measure words (量词), similar and opposite words fill-in-the-blank and reading comprehension questions are mixed fresh every time, P5 and P6 add 成语 idioms and Higher Chinese words, and every question can be read aloud in Mandarin." : "Grammar, spelling, vocabulary and joining-word drills are generated fresh, so practice never runs out."}`],
    ["How do I see my child's progress?", "Open the parent progress report. It shows each topic's score and which topics need more work, and you can print it."],
    ["Does it follow the MOE syllabus?", `Yes. The topics follow the MOE ${LVL[lv]} ${SUB[sub]} syllabus, and the questions are written by Tutor Trust SG.`]];
  const pages = [];
  for (const lv of Object.keys(LV)) for (const sub of Object.keys(SUB)) {
    const url = `/learn/practice/${lv}-${sub}/`, name = `${LV[lv]} ${SUB[sub]}`, tops = topicsOf(lv, sub), faq = FAQ(lv, sub);
    pages.push({ lv, sub, url, name });
    const lead = sub === "maths" ? `Free online ${LVL[lv]} Maths practice that adapts to your child: pick a topic, answer 10 questions, and get instant marking with worked solutions.`
      : sub === "chinese" ? `Free online ${LVL[lv]} Chinese (华文) practice: Hanyu Pinyin, 量词, 近义词, 反义词 and fill-in-the-blank questions with instant marking and explanations.`
      : `Free online ${LVL[lv]} ${SUB[sub]} practice: pick a topic, answer the questions, and get instant marking with an explanation for every answer.`;
    const main = `${CSS}
<section class="page-hero slim"><div class="wrap">
  ${crumbs(3, [["Learn", "learn/"], ["Online Practice", "learn/practice/"], [name, ""]])}
  <h1>Free ${esc(name)} Practice Online${sub === "chinese" ? " (华文)" : ""}</h1>
  <p>${esc(lead)} No sign-up.</p>
  <nav class="tps" aria-label="Choose a level and subject"><div><small>Level</small>${Object.keys(LV).map(l => `<a href="../${l}-${sub}/"${l === lv ? ' class="on" aria-current="page"' : ""}>${l.toUpperCase()}</a>`).join("")}</div><div><small>Subject</small>${Object.keys(SUB).map(x => `<a href="../${lv}-${x}/"${x === sub ? ' class="on" aria-current="page"' : ""}>${SUB[x]}</a>`).join("")}</div></nav>
</div></section>
<div class="section white"><div class="wrap">
  <div class="ttp-install" id="ttpInstall" hidden><img src="/images/app/icon-192.png" alt="" width="40" height="40"><span><b>Get the app</b> <span id="ttpInsTxt">Add Online Practice to your home screen.</span></span><button id="ttpInsGo" hidden>Install</button><button id="ttpInsX" aria-label="Close">×</button></div>
<script>(function(){var b=document.getElementById("ttpInstall");if(!b)return;var sa=matchMedia("(display-mode: standalone)").matches||navigator.standalone;try{if(sa||localStorage.getItem("ttp-ins-x"))return}catch(e){}
var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),ev=null;
if(ios){document.getElementById("ttpInsTxt").innerHTML="On iPad or iPhone: tap <b>Share</b> (the square with an arrow), then <b>Add to Home Screen</b>.";b.hidden=false}
addEventListener("beforeinstallprompt",function(e){e.preventDefault();ev=e;var g=document.getElementById("ttpInsGo");g.hidden=false;b.hidden=false;g.onclick=function(){ev.prompt();b.hidden=true}});
document.getElementById("ttpInsX").onclick=function(){b.hidden=true;try{localStorage.setItem("ttp-ins-x","1")}catch(e){}}})();</script>
  <div id="ttp" data-level="${lv}" data-subject="${sub}" data-report="../report/" data-tutor="${up(3)}get-a-tutor/"><p>Loading practice…</p><noscript>Please turn on JavaScript to practise.</noscript></div>
</div></div>
${YTV[lv + "-" + sub] ? `<div class="section"><div class="wrap" style="max-width:1000px"><style>${YTCSS}</style><h2>Watch the story lesson</h2><p>Learn with Panda and Bunny in a short animated story, then practise the same topic above.</p>${YTV[lv + "-" + sub].map(ytCard).join("")}</div></div>${YTJS}` : ""}
<div class="section"><div class="wrap" style="max-width:860px">
  <h2>About this ${esc(name)} practice</h2>
  <p>This online practice is free from Tutor Trust SG. ${sub === "chinese" ? "Every question comes with the answer and an explanation, and a read-aloud button in Mandarin." : `Every ${SUB[sub]} topic has a short animated video lesson with a narrator, and a step-by-step lesson with worked examples. ` + (sub === "maths" ? "Questions are generated fresh, so your child never runs out of practice, and each topic has three levels: three right answers in a row moves up a level, and two wrong answers moves down. Try the 60-second Speed Round too." : "Every question comes with the answer and an explanation, and a read-aloud button.")}</p>
  <p><b>Topics:</b> ${tops.map(esc).join(", ")}.</p>
  <h2 style="margin-top:28px">Questions parents ask</h2>
  <div class="faq-list">${faq.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>
  <p style="margin-top:20px">${sub === "chinese" && lv !== "p6" ? `Want notes too? <a href="${up(3)}${paperUrl(lv, sub)}">Free ${esc(name)} notes →</a>` : `Want a full paper? <a href="${up(3)}${paperUrl(lv, sub)}">Free ${esc(name)} exam paper with answers →</a>`}<br>Need 1-to-1 help? <a href="${up(3)}get-a-tutor/">Get free home tutor profiles in 24 hours →</a></p>
</div></div>
<script>window.TTP_BANK=${bankFor(lv, sub)};</script><script src="../practice.js" defer></script>`;
    writeOut(url.slice(1) + "index.html", page({ depth: 3, nav: "resources", url, extraHead: APPHEAD,
      title: sub === "chinese" ? `Free ${name} Practice Online (华文练习) | Tutor Trust SG` : `Free ${name} Practice Online with Answers | Tutor Trust SG`,
      desc: `Free ${LVL[lv]} ${SUB[sub]} practice online for Singapore pupils: ${tops.slice(0, 4).join(", ").toLowerCase()} and more. Instant marking, worked answers, no sign-up.`,
      lds: [crumbLD([["Learn", "/learn/"], ["Online Practice", "/learn/practice/"], [name, url]]),
        { "@context": "https://schema.org", "@type": "LearningResource", "@id": BASE + url + "#practice", name: `${name} online practice`, url: BASE + url, description: lead, learningResourceType: ["Quiz", "Practice problems"], educationalLevel: LVL[lv], teaches: tops.join(", "), inLanguage: sub === "chinese" ? "zh-SG" : "en-SG", isAccessibleForFree: true, provider: ORG, audience: { "@type": "EducationalAudience", educationalRole: "student" } },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }].concat((YTV[lv + "-" + sub] || []).map(v => ytLD(v, url))),
      main }), SRC);
  }
  /* hub: landing page with a live demo question and real product snippets (personalised learning, learning science, rewards, parent report) */
  const HFAQ = [["Is the online practice free?", "Yes. All 16 practice sets (P3 to P6 Maths, Science, English and Chinese) are free, with no sign-up and no ads."],
    ["How is it different from an assessment book?", "Every answer is marked straight away with a worked solution, Maths questions never run out, and the difficulty adjusts to your child. Coins, badges and a daily challenge keep children coming back, and a parent report shows strong and weak topics."],
    ["Can I track more than one child?", "Yes. Add each child by first name or nickname, and each gets their own coins, badges, avatar and progress report."],
    ["Can we use it on more than one device?", "Yes. Tap Sync devices to get an 8-character code, then enter it on your other phone, tablet or computer. No email or sign-up is needed."],
    ["Are there video lessons?", "Yes. Every Maths, Science and English topic has a short animated lesson that plays like a video, about a minute long, with a narrator. Find them under Video lessons on this page or on any subject page. Every question also has a read-aloud button."],
    ["What happens to wrong answers?", "They go into Review my mistakes and come back after 1, 3 and 7 days, until your child gets them right three times. This spaced review is how children remember for the exam."],
    ["Can my child do a timed test?", "Yes. Every subject has a 30-minute mock test, and most have Booklet A online: the exam-style multiple-choice questions from our practice papers, timed and marked when your child submits."],
    ["Does it follow the MOE syllabus?", "Yes. Topics follow the MOE primary syllabus for each level, and every question is written or checked by Tutor Trust SG."],
    ["Is there an app for iPad?", "Yes. Open the Online Practice page in Safari, tap Share, then Add to Home Screen. It then opens full screen from its own icon, like an app. On Android or a computer, use the Install button."]];
  const DEMO = [
    { tag: "P5 Maths · Fractions", q: `Find the value of <span class="fr"><span>2</span><span>3</span></span> × 18.`, type: "in", ans: ["12"], sol: "18 ÷ 3 × 2 = 12" },
    { tag: "P4 Science · Heat", q: "Why are the handles of cooking pots usually made of plastic?", type: "mcq", o: ["Plastic is shiny.", "Plastic is a poor conductor of heat.", "Plastic is heavy.", "Plastic is a good conductor of heat."], a: 1, sol: "A poor conductor of heat stops the handle from getting too hot to hold." },
    { tag: "P3 English · Grammar", q: "Yesterday, Mei ______ (bring) an umbrella to school.", type: "in", ans: ["brought"], sol: "“bring” is an irregular verb. Its past tense is “brought”." },
    { tag: "P6 Maths · Speed", q: "A bus travels 216 km in 3 hours. Find its average speed in km/h.", type: "in", ans: ["72", "72km/h"], sol: "216 ÷ 3 = 72 km/h" }];
  const HCSS = `<style>
.lp-hero{background:linear-gradient(160deg,#1f3c88 0%,#142a66 100%);color:#fff;padding:46px 0 54px;overflow:hidden}
.lp-hero .wrap{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:44px;align-items:center}
.lp-hero .crumbs-light,.lp-hero .crumbs-light span{color:#c9d5f5}.lp-hero .crumbs-light a{color:#fff}
.lp-hero h1{color:#fff;font-size:clamp(2rem,4vw,2.9rem);line-height:1.1;margin:10px 0 14px}.lp-hero p.sub{color:#cdd8f2;font-size:1.08rem;max-width:520px}
.lp-pts{display:flex;flex-wrap:wrap;gap:8px 18px;margin:18px 0 24px;padding:0;list-style:none;color:#e6ecfa;font-size:.95rem}.lp-pts li:before{content:"";display:inline-block;width:7px;height:7px;border-radius:2px;background:#f2b705;margin-right:8px;vertical-align:middle}
.lp-cta{display:flex;gap:10px;flex-wrap:wrap}.lp-cta a{padding:12px 22px;border-radius:8px;font-weight:700;text-decoration:none}.lp-cta .p{background:#f2b705;color:#121a33}.lp-cta .s{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.3)}
.lp-demo{background:#fff;color:#121a33;border-radius:16px;padding:20px 22px;box-shadow:0 24px 60px rgba(5,14,40,.45);position:relative}
.lp-demo .bar{display:flex;justify-content:space-between;align-items:center;font-size:.82rem;color:#5a6479;font-weight:600;margin-bottom:10px}
.lp-demo .tag{background:#eaf0fb;color:#1f3c88;padding:3px 10px;border-radius:6px}.lp-demo .coins{display:inline-flex;align-items:center;gap:5px;color:#121a33}.lp-demo .coins i{width:16px;height:16px;border-radius:50%;background:#f2b705;box-shadow:inset 0 0 0 3px #ffd75a}
.lp-demo .q{font-size:1.1rem;line-height:1.55;min-height:58px}.lp-demo input{width:100%;font:inherit;font-size:1.05rem;padding:10px 12px;border:1px solid #c9d4ea;border-radius:9px;margin-top:10px}
.lp-demo .opts{display:grid;gap:7px;margin-top:10px}.lp-demo .opt{text-align:left;font:inherit;padding:9px 12px;border:1px solid #c9d4ea;border-radius:9px;background:#fff;cursor:pointer;color:#121a33}.lp-demo .opt.sel{border-color:#1f3c88;box-shadow:inset 0 0 0 1px #1f3c88}.lp-demo .opt.ok{border-color:#16a34a;background:#effaf3}.lp-demo .opt.bad{border-color:#dc2626;background:#fdf2f2}
.lp-demo .row{display:flex;gap:8px;align-items:center;margin-top:12px}.lp-demo .go{font:inherit;font-weight:700;padding:10px 18px;border:0;border-radius:8px;background:#1f3c88;color:#fff;cursor:pointer}
.lp-demo .fb{margin-top:10px;padding:9px 12px;border-radius:9px;font-size:.95rem;display:none}.lp-demo .fb.ok{display:block;background:#effaf3;color:#14532d;border-left:3px solid #16a34a}.lp-demo .fb.bad{display:block;background:#fdf2f2;color:#7f1d1d;border-left:3px solid #dc2626}
.lp-demo .dots{display:flex;gap:6px;justify-content:center;margin-top:14px}.lp-demo .dots b{width:8px;height:8px;border-radius:50%;background:#dbe3f3}.lp-demo .dots b.on{background:#1f3c88}
.lp-pop{position:absolute;right:18px;top:40px;background:#fff6d6;color:#6b4e00;font-weight:800;padding:3px 10px;border-radius:99px;opacity:0;transform:translateY(6px);transition:.4s}.lp-pop.show{opacity:1;transform:none}
.lp-label{position:absolute;left:-14px;top:-12px;background:#f2b705;color:#121a33;font-size:.78rem;font-weight:800;padding:4px 10px;border-radius:6px;transform:rotate(-3deg)}
.lp-sec{padding:64px 0}.lp-sec.alt{background:#f6f8fc}.lp-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center}
.lp-eyebrow{color:#b58600;font-weight:800;font-size:.8rem;letter-spacing:.08em;text-transform:uppercase}.lp-sec h2{font-size:clamp(1.5rem,3vw,2.1rem);margin:8px 0 12px;color:#121a33}.lp-sec p{color:#4a5578;line-height:1.65}
.lp-list{list-style:none;padding:0;margin:16px 0 0}.lp-list li{padding:10px 0 10px 30px;position:relative;border-top:1px solid #e3e8f2;color:#121a33}.lp-list li:before{content:"";position:absolute;left:4px;top:15px;width:14px;height:8px;border-left:3px solid #1f3c88;border-bottom:3px solid #1f3c88;transform:rotate(-45deg)}
.snip{background:#fff;border:1px solid #e3e8f2;border-radius:14px;padding:18px;box-shadow:0 16px 40px rgba(20,42,102,.1)}
.snip h4{margin:0 0 10px;font-size:.95rem;color:#121a33}.snip .mrow{display:grid;grid-template-columns:1fr 120px 44px;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #eef1f7;font-size:.92rem}
.snip .mb{height:7px;border-radius:9px;background:#eef1f7;overflow:hidden}.snip .mb i{display:block;height:100%;width:0;transition:width 1.2s cubic-bezier(.2,.8,.2,1)}
.snip .lvl{display:flex;align-items:center;gap:8px;margin:14px 0 4px}.snip .lvl span{flex:1;text-align:center;padding:8px 0;border-radius:8px;background:#eef1f7;color:#5a6479;font-weight:700;font-size:.85rem;transition:.4s}.snip .lvl span.on{background:#1f3c88;color:#fff}.snip .lvl em{color:#b58600;font-style:normal;font-weight:800}
.snip .note{font-size:.82rem;color:#5a6479;margin-top:6px}.snip .rec{display:inline-block;margin-top:12px;padding:7px 12px;border-left:4px solid #f2b705;background:#fffbea;border-radius:6px;font-size:.88rem}
.lp-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:22px 0 18px}.lp-tabs button{font:inherit;font-weight:700;padding:9px 14px;border-radius:8px;border:1px solid #cfdaf3;background:#fff;color:#1f3c88;cursor:pointer}.lp-tabs button.on{background:#1f3c88;color:#fff;border-color:#1f3c88}
.lp-pane{display:none}.lp-pane.on{display:grid}.lp-cite{font-size:.8rem;color:#6b7591;margin-top:10px}
.sq{font-size:.98rem;line-height:1.5}.sq .opt2{display:block;padding:7px 10px;border:1px solid #c9d4ea;border-radius:8px;margin-top:6px}.sq .opt2.ok{border-color:#16a34a;background:#effaf3}.sq .opt2.bad{border-color:#dc2626;background:#fdf2f2}
.sq .ws{margin-top:10px;padding:10px 12px;border-radius:8px;background:#effaf3;border-left:3px solid #16a34a;font-size:.92rem}.sq .wsx{margin-top:10px;padding:10px 12px;border-radius:8px;background:#fdf2f2;border-left:3px solid #dc2626;font-size:.92rem}
.mix{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.mix span{padding:6px 10px;border-radius:6px;background:#eaf0fb;color:#1f3c88;font-weight:700;font-size:.82rem}.mix span:nth-child(2n){background:#fff6d6;color:#6b4e00}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:12px}.cal b{aspect-ratio:1;border-radius:6px;background:#eef1f7;display:grid;place-items:center;font-size:.72rem;color:#8a93a8;font-weight:600}.cal b.on{background:#1f3c88;color:#fff}
.bdg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.bdg button{font:inherit;display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 6px;border:1px solid #e3e8f2;border-radius:10px;background:#fff;cursor:pointer;color:#121a33;transition:transform .2s}.bdg button:hover{transform:translateY(-2px)}
.bdg svg{width:34px;height:34px}.bdg button.lock{filter:grayscale(1);opacity:.45}.bdg small{font-size:.74rem;color:#5a6479}.bdg b{font-size:.85rem}
.stat3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}.stat3 div{background:#f6f8fc;border-radius:10px;padding:10px;text-align:center}.stat3 b{display:block;font-size:1.3rem;color:#1f3c88}.stat3 small{color:#5a6479;font-size:.78rem}
.lp-vl{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:20px}.lp-vc{background:#fff;border:1px solid #e3e8f2;border-radius:14px;padding:16px 16px 10px}.lp-vc h3{margin:0 0 6px;color:#121a33}.lp-vc h4{margin:12px 0 4px;font-size:.76rem;letter-spacing:.07em;text-transform:uppercase;color:#5a6479}
.lp-vc ul{list-style:none;margin:0;padding:0}.lp-vc li a{display:flex;align-items:center;gap:8px;padding:5px 0;color:#1f3c88;font-weight:600;font-size:.9rem;text-decoration:none}.lp-vc li a::before{content:"";flex:none;width:18px;height:18px;border-radius:50%;background:#f2b705 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'%3E%3Cpath d='M7 5l6 4-6 4z' fill='%23121a33'/%3E%3C/svg%3E") center/18px no-repeat}.lp-vc li a:hover{text-decoration:underline}
@media(max-width:900px){.lp-vl{grid-template-columns:repeat(2,1fr)}}@media(max-width:520px){.lp-vl{grid-template-columns:1fr}}
.lp-levels{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:22px}.lp-lv{border:1px solid #e3e8f2;border-radius:14px;padding:18px;background:#fff}.lp-lv h3{margin:0 0 4px}.lp-lv p{margin:0 0 12px;font-size:.88rem;min-height:2.8em}
.lp-lv a{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:8px;background:#f6f8fc;color:#121a33;font-weight:700;text-decoration:none;margin-top:6px}.lp-lv a:hover{background:#1f3c88;color:#fff}.lp-lv a small{font-weight:600;color:inherit;opacity:.7}
.lp-p1{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:18px;padding:16px 18px;border-radius:12px;background:#fff6d6}
@media(max-width:900px){.lp-hero .wrap,.lp-split{grid-template-columns:1fr}.lp-levels{grid-template-columns:1fr 1fr}.lp-split .snip{order:2}}
@media(max-width:520px){.lp-levels{grid-template-columns:1fr}.lp-label{left:8px}.snip .mrow{grid-template-columns:1fr 80px 38px}.lp-p1{flex-direction:column;align-items:flex-start}}
</style>`;
  const MEDAL = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h3l1 5-3 1zM16 2h-3l-1 5 3 1z" fill="#1f3c88"/><circle cx="12" cy="15" r="7" fill="#f2b705"/><path d="m12 11 1.2 2.6 2.8.3-2.1 1.9.6 2.8L12 17.2l-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="#fff"/></svg>`;
  const LVTOP = { p3: "Fractions, money, time", p4: "Decimals, factors, angles", p5: "Ratio, percentage, volume", p6: "Algebra, circles, speed" };
  const hmain = `${CSS}${HCSS}
<section class="lp-hero"><div class="wrap">
  <div>
    ${crumbs(2, [["Learn", "learn/"], ["Online Practice", ""]])}
    <h1>Free online practice for P3 to P6</h1>
    <p class="sub">Maths, Science, English and Chinese practice that marks every answer straight away, explains the working, and gets harder as your child improves.</p>
    <ul class="lp-pts"><li>MOE syllabus</li><li>Animated lessons</li><li>Timed tests</li><li>Mistakes review</li><li>Parent report</li><li>No sign-up</li></ul>
    <div class="lp-cta"><a class="p" href="#levels" data-cta="practice-hero-start">Choose a level</a><a class="s" href="report/">Parent report</a></div>
  </div>
  <div class="lp-demo" id="lpDemo"><span class="lp-label">Try one now</span><span class="lp-pop" id="lpPop">+10 coins</span>
    <div class="bar"><span class="tag" id="lpTag"></span><span class="coins"><i></i><b id="lpCoins">0</b></span></div>
    <div class="q" id="lpQ"></div><div id="lpBody"></div>
    <div class="row"><button class="go" id="lpGo">Check</button></div>
    <div class="fb" id="lpFb"></div><div class="dots" id="lpDots"></div>
  </div>
</div></section>

<section class="lp-sec" id="levels"><div class="wrap">
  <span class="lp-eyebrow">Start here</span><h2>Pick your child’s level</h2>
  <div class="lp-levels">${Object.keys(LV).map(lv => `<div class="lp-lv"><h3>${LV[lv]}</h3><p>${LVTOP[lv]} and more</p>${Object.keys(SUB).map(sub => `<a href="${lv}-${sub}/">${SUB[sub]}<small>Unlimited</small></a>`).join("")}</div>`).join("")}</div>
  <div class="lp-p1"><span><b>Younger child?</b> Our P1 learning games teach phonics, counting and early science with short lessons and mini games.</span><a href="../" style="font-weight:700;white-space:nowrap">P1 learning games →</a></div>
</div></section>

<section class="lp-sec alt" id="videos"><div class="wrap">
  <span class="lp-eyebrow">Watch and learn</span><h2>Video lessons for every topic</h2>
  <style>${YTCSS}</style><h3 style="margin:14px 0 10px">New: story lessons with Panda and Bunny</h3>${Object.values(YTV).flat().map(ytCard).join("")}${YTJS}
  <p style="max-width:68ch">Short animated lessons that play like a video, about a minute each, with a narrator. Each one explains the key idea, works through an example step by step, and points out a common mistake. Tap a topic to start watching.</p>
  <div class="lp-vl">${Object.keys(LV).map(lv => `<div class="lp-vc"><h3>${LV[lv]}</h3>
    <h4>Maths</h4><ul>${MTOP[lv].map((n, i) => `<li><a href="${lv}-maths/#lesson-${MID[lv][i]}">${esc(n)}</a></li>`).join("")}</ul>
    <h4>Science</h4><ul>${SCIT[lv].map((n, i) => `<li><a href="${lv}-science/#lesson-${SID[lv][i]}">${esc(n)}</a></li>`).join("")}</ul>
    <h4>English</h4><ul>${ENT.map((n, i) => `<li><a href="${lv}-english/#lesson-${EID[i]}">${esc(n)}</a></li>`).join("")}</ul></div>`).join("")}</div>
</div></section>


<section class="lp-sec alt"><div class="wrap lp-split">
  <div>
    <span class="lp-eyebrow">Personalised learning</span><h2>Practice that adjusts to your child</h2>
    <p>Every Maths topic has three levels. Three right answers in a row moves your child up a level, and two wrong answers moves them back down, so questions are never too easy for long or too hard to try.</p>
    <ul class="lp-list"><li>Weak topics are recommended first</li><li>Questions are generated fresh, so practice never runs out</li><li>Wrong answers come back after 1, 3 and 7 days in Review my mistakes</li><li>Mastery for every topic, updated after each answer</li></ul>
  </div>
  <div class="snip" id="snipM"><h4>P5 Maths · your child’s topics</h4>
    <div class="mrow"><span>Percentage</span><span class="mb"><i data-w="88" style="background:#16a34a"></i></span><b>88%</b></div>
    <div class="mrow"><span>Ratio</span><span class="mb"><i data-w="71" style="background:#f2b705"></i></span><b>71%</b></div>
    <div class="mrow"><span>Area of triangle</span><span class="mb"><i data-w="64" style="background:#f2b705"></i></span><b>64%</b></div>
    <div class="mrow"><span>Fractions: multiply and divide</span><span class="mb"><i data-w="42" style="background:#dc2626"></i></span><b>42%</b></div>
    <div class="lvl"><span class="on">Level 1</span><em>→</em><span id="lv2">Level 2</span><em>→</em><span id="lv3">Level 3</span></div>
    <p class="note">Ratio: 3 right in a row, moving up a level</p>
    <span class="rec"><b>Recommended next:</b> Fractions: multiply and divide</span>
  </div>
</div></section>

<section class="lp-sec"><div class="wrap">
  <span class="lp-eyebrow">Built on learning science</span><h2>Designed the way children remember best</h2>
  <p style="max-width:720px">Three well-researched study habits are built into every practice set. Tap each one to see it in action.</p>
  <div class="lp-tabs" id="lpTabs"><button class="on" data-t="0">Practise by answering</button><button data-t="1">Feedback straight away</button><button data-t="2">Mixed, little and often</button></div>
  <div class="lp-pane on lp-split">
    <div><h3>Answering questions beats re-reading notes</h3><p>Pulling an answer from memory strengthens it more than reading the same page again. That is why every set is questions, not notes.</p><p class="lp-cite">Research: Roediger &amp; Karpicke (2006), “Test-enhanced learning”, <i>Psychological Science</i>.</p></div>
    <div class="snip sq"><h4>P4 Science · Question 3 of 10</h4>Which material is the best conductor of heat?<span class="opt2">plastic</span><span class="opt2">wood</span><span class="opt2 ok">metal</span><span class="opt2">cloth</span></div>
  </div>
  <div class="lp-pane lp-split">
    <div><h3>Mistakes are fixed while they are fresh</h3><p>Each answer is marked the moment your child checks it, with the working shown, so a wrong method is corrected before it becomes a habit.</p><p class="lp-cite">Research: Hattie &amp; Timperley (2007), “The power of feedback”, <i>Review of Educational Research</i>.</p></div>
    <div class="snip sq"><h4>P5 Maths · Percentage</h4>A bag costs $80. It is sold at a 15% discount. What is the sale price?<div class="wsx">Your answer: $12 · Not quite.</div><div class="ws"><b>Answer: $68</b><br>Discount = 15% of $80 = $12; $80 − $12 = $68</div></div>
  </div>
  <div class="lp-pane lp-split">
    <div><h3>Short, mixed sessions every day</h3><p>Spreading practice over days, and mixing topics instead of doing one at a time, helps children remember longer and choose the right method. The 5-question daily challenge does both.</p><p class="lp-cite">Research: Cepeda et al. (2006), <i>Psychological Bulletin</i>; Rohrer &amp; Taylor (2007), <i>Instructional Science</i>.</p></div>
    <div class="snip"><h4>Today’s challenge · 5 mixed questions</h4><div class="mix"><span>Ratio</span><span>Volume</span><span>Percentage</span><span>Rate</span><span>Average</span></div>
      <p class="note" style="margin-top:14px">This month</p><div class="cal">${Array.from({ length: 21 }, (_, i) => `<b class="${[1, 2, 3, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 17, 19, 20].includes(i) ? "on" : ""}">${i + 1}</b>`).join("")}</div></div>
  </div>
</div></section>

<section class="lp-sec alt"><div class="wrap lp-split">
  <div class="snip"><h4>Badges to collect</h4><div class="bdg" id="lpBdg">${[["First step", "Answer a question"], ["Ten right", "10 right answers"], ["Perfect set", "10 out of 10"], ["3-day streak", "3 days in a row"], ["Top level", "Level 3 in Maths"], ["All-rounder", "All 3 subjects"]].map(([b, s], i) => `<button class="${i > 2 ? "lock" : ""}" title="${s}">${MEDAL}<b>${b}</b><small>${s}</small></button>`).join("")}</div></div>
  <div>
    <span class="lp-eyebrow">Rewards</span><h2>Coins, streaks and badges keep them coming back</h2>
    <p>Children earn coins for every right answer, a bonus for three in a row, and double coins in the daily challenge. Coins buy new avatars in the shop. Practising on consecutive days builds a streak, 11 badges mark the milestones, and the 60-second Speed Round is a race against their own best score.</p>
    <ul class="lp-list"><li>Fewer coins when a hint is used, so children try first</li><li>Each child in the family has their own coins and badges</li></ul>
  </div>
</div></section>

<section class="lp-sec"><div class="wrap lp-split">
  <div>
    <span class="lp-eyebrow">For parents</span><h2>See exactly where your child needs help</h2>
    <p>The parent report lists every topic from weakest to strongest, with mastery, accuracy and the number of questions done. Print it, or bring it to your child’s tutor.</p>
    <div class="lp-cta" style="margin-top:18px"><a class="p" href="#levels">Start practising</a><a class="s" href="report/" style="color:#1f3c88;border-color:#cfdaf3;background:#fff">Open the report</a></div>
  </div>
  <div class="snip" id="snipR"><h4>Parent report · Primary 5</h4>
    <div class="stat3"><div><b>146</b><small>questions</small></div><div><b>78%</b><small>correct</small></div><div><b>6</b><small>day streak</small></div></div>
    <div class="mrow"><span>Fractions</span><span class="mb"><i data-w="42" style="background:#dc2626"></i></span><b>42%</b></div>
    <div class="mrow"><span>Area of triangle</span><span class="mb"><i data-w="64" style="background:#f2b705"></i></span><b>64%</b></div>
    <div class="mrow"><span>Ratio</span><span class="mb"><i data-w="71" style="background:#f2b705"></i></span><b>71%</b></div>
    <div class="mrow"><span>Percentage</span><span class="mb"><i data-w="88" style="background:#16a34a"></i></span><b>88%</b></div>
    <p class="note">Sample report for illustration.</p>
  </div>
</div></section>

<section class="lp-sec alt" id="app"><div class="wrap lp-app">
  <div>
    <span class="lp-eyebrow">On iPad and phones</span><h2>Add it to your child’s home screen</h2>
    <p>Online Practice works like an app: it opens full screen from its own icon, with no app store and no download size to worry about.</p>
    <ol class="lp-steps"><li>On the iPad, open this page in <b>Safari</b>.</li><li>Tap <b>Share</b> (the square with an arrow pointing up).</li><li>Tap <b>Add to Home Screen</b>, then <b>Add</b>. On Android or a computer, use the Install button instead.</li></ol>
    <div class="lp-cta" style="margin-top:18px"><a class="p" href="#" id="lpInstall" hidden>Install the app</a></div>
  </div>
  <div class="lp-tablet"><div class="lp-screen">${["Photos", "Notes", "Calendar", "", "Clock", "Camera", "", "Maps"].map(n => `<span class="lp-app-ic"><i></i>${n}</span>`).join("")}<span class="lp-app-ic"><img src="/images/app/icon-192.png" alt="Online Practice app icon">TT Practice</span>${["Music", "", "Books"].map(n => `<span class="lp-app-ic"><i></i>${n}</span>`).join("")}</div></div>
</div></section>
<script>addEventListener("beforeinstallprompt",function(e){e.preventDefault();var b=document.getElementById("lpInstall");if(!b)return;b.hidden=false;b.onclick=function(x){x.preventDefault();e.prompt()}});</script>
<section class="lp-sec"><div class="wrap" style="max-width:860px">
  <h2>Questions parents ask</h2>
  <div class="faq-list">${HFAQ.map(([q, a]) => `<details class="faq-d"><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>
  <p style="margin-top:20px">Need 1-to-1 help as well? <a href="${up(2)}get-a-tutor/">Get free home tutor profiles in 24 hours →</a></p>
</div></section>
<script>(function(){var D=${JSON.stringify(DEMO).replace(/</g, "\\u003c")},i=0,coins=0,pick=null,done=false,$=function(id){return document.getElementById(id)};
function show(){var d=D[i];done=false;pick=null;$("lpTag").textContent=d.tag;$("lpQ").innerHTML=d.q;$("lpFb").className="fb";$("lpGo").textContent="Check";
$("lpBody").innerHTML=d.type==="mcq"?'<div class="opts">'+d.o.map(function(o,k){return '<button class="opt" data-k="'+k+'">'+o+"</button>"}).join("")+"</div>":'<input id="lpIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer">';
$("lpDots").innerHTML=D.map(function(_,k){return '<b class="'+(k===i?"on":"")+'"></b>'}).join("");
[].forEach.call(document.querySelectorAll("#lpBody .opt"),function(b){b.onclick=function(){if(done)return;[].forEach.call(document.querySelectorAll("#lpBody .opt"),function(x){x.classList.remove("sel")});b.classList.add("sel");pick=+b.dataset.k}});
var inp=$("lpIn");if(inp)inp.onkeydown=function(e){if(e.key==="Enter")$("lpGo").click()}}
$("lpGo").onclick=function(){var d=D[i];if(done){i=(i+1)%D.length;return show()}var ok;
if(d.type==="mcq"){if(pick==null)return;ok=pick===d.a;[].forEach.call(document.querySelectorAll("#lpBody .opt"),function(b,k){if(k===d.a)b.classList.add("ok");else if(k===pick)b.classList.add("bad")})}
else{var v=($("lpIn").value||"").toLowerCase().replace(/\\s+/g,"");if(!v)return;ok=d.ans.indexOf(v)>=0;$("lpIn").disabled=true}
done=true;$("lpFb").className="fb "+(ok?"ok":"bad");$("lpFb").innerHTML=(ok?"<b>Correct!</b> ":"<b>Not quite.</b> ")+d.sol;$("lpGo").textContent="Next question";
if(ok){coins+=10;$("lpCoins").textContent=coins;var p=$("lpPop");p.classList.add("show");setTimeout(function(){p.classList.remove("show")},1200)}
try{if(window.gtag)gtag("event","practice_demo_answer",{ok:ok?1:0})}catch(e){}};
show();
var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;[].forEach.call(e.target.querySelectorAll(".mb i"),function(b){b.style.width=b.dataset.w+"%"});
if(e.target.id==="snipM"){setTimeout(function(){$("lv2").classList.add("on")},900);setTimeout(function(){$("lv3").classList.add("on")},1900)}io.unobserve(e.target)})},{threshold:.35}):null;
["snipM","snipR"].forEach(function(id){var el=$(id);if(io)io.observe(el);else [].forEach.call(el.querySelectorAll(".mb i"),function(b){b.style.width=b.dataset.w+"%"})});
var tabs=document.querySelectorAll("#lpTabs button"),panes=document.querySelectorAll(".lp-pane"),auto=setInterval(function(){var n=([].indexOf.call(tabs,document.querySelector("#lpTabs .on"))+1)%tabs.length;sel(n)},6000);
function sel(n){[].forEach.call(tabs,function(t,k){t.classList.toggle("on",k===n)});[].forEach.call(panes,function(p,k){p.classList.toggle("on",k===n)})}
[].forEach.call(tabs,function(t){t.onclick=function(){clearInterval(auto);sel(+t.dataset.t)}});
[].forEach.call(document.querySelectorAll("#lpBdg button"),function(b){b.onclick=function(){b.classList.toggle("lock")}});})();</script>`;
  writeOut("learn/practice/index.html", page({ depth: 2, nav: "resources", url: "/learn/practice/", extraHead: APPHEAD,
    title: "Free Online Practice for P3 to P6: Maths, Science, English, Chinese | Tutor Trust SG",
    desc: "Free online practice for Singapore P3 to P6 pupils in Maths, Science, English and Chinese. Instant marking, worked solutions, adaptive Maths and a parent progress report. No sign-up.",
    lds: [crumbLD([["Learn", "/learn/"], ["Online Practice", "/learn/practice/"]]),
      { "@context": "https://schema.org", "@type": "CollectionPage", url: BASE + "/learn/practice/", name: "Free P3 to P6 online practice", description: "Adaptive online practice for Singapore primary pupils with instant marking, worked solutions and a parent progress report.", inLanguage: "en-SG", publisher: ORG, isAccessibleForFree: true,
        mainEntity: { "@type": "ItemList", itemListElement: pages.map((p, k) => ({ "@type": "ListItem", position: k + 1, url: BASE + p.url, name: p.name + " practice" })) } },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: HFAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
    main: hmain }), SRC);
  /* parent report: noindex and not in the sitemap (written directly, not through writeOut) */
  const rmain = `${CSS}
<section class="page-hero slim"><div class="wrap">
  ${crumbs(3, [["Learn", "learn/"], ["Online Practice", "learn/practice/"], ["Parent report", ""]])}
  <h1>Parent Progress Report</h1>
  <p>Your child's mastery by topic on this device, from the weakest topic to the strongest.</p>
</div></section>
<div class="section white"><div class="wrap"><div id="ttp" data-mode="report" data-hub="../"><p>Loading…</p></div></div></div>
<script src="../practice.js" defer></script>`;
  fs.mkdirSync(path.join(OUT, "learn/practice/report"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "learn/practice/report/index.html"), page({ depth: 3, nav: "resources", url: "/learn/practice/report/", noindex: true, extraHead: APPHEAD,
    title: "Parent Progress Report | Tutor Trust SG", desc: "See your child's practice scores by topic.", main: rmain }));
  return pages;
};
