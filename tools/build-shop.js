/* PSLE Maths Power Pack shop: /psle-maths-power-pack/ (sales page, Fractions free) and
   /psle-maths-power-pack/thank-you/ (after Stripe Checkout; noindex, not in the sitemap).
   Payment and delivery run in netlify/functions/pack-*.mjs and stripe-webhook.mjs. */
module.exports = ({ ROOT, OUT, BASE, esc, page, writeOut, crumbs, crumbLD, waLink, WA_ICON, ORG }) => {
  const fs = require("fs"), path = require("path");
  const url = "/psle-maths-power-pack/";
  const T = [["percentage", "Percentage", "Discount, GST at 9%, percentage change and percentage of the remainder."],
    ["ratio", "Ratio", "Sharing, combining ratios, and before-and-after questions where one part stays the same."],
    ["speed", "Speed", "Average speed, meeting and catching-up questions, and time of arrival."],
    ["algebra", "Algebra", "Simplifying, evaluating, forming expressions and solving equations from the P6 syllabus."],
    ["circles", "Circles", "Circumference, area, semicircles, quarter circles and shaded parts, with drawn figures."]];
  const PRICE = { 1: 7.9, 2: 14.9, 3: 17.9, 4: 24.9, 5: 29 };
  const FAQS = [
    ["How do I get the PDFs after paying?", "Right after payment you see download buttons on the thank-you page, and we email the same download links to the email address you used at checkout. The links keep working for 12 months."],
    ["How can I pay?", "Checkout runs on a secure, licensed payment gateway. You can pay by PayNow or card. Tutor Trust SG never sees your card details."],
    ["What is inside each pack?", "Each topic has 100 PSLE-style questions: 40 Foundation, 40 Standard and 20 Challenge. There are also key ideas with a worked example, a common mistakes page, tutor tips and a step-by-step solution for every question."],
    ["Does it follow the MOE syllabus?", "Yes. The questions follow the Singapore MOE Primary Mathematics syllabus for P5 and P6 and the style of PSLE Paper 2. The packs are created by Tutor Trust SG and checked by our ex-MOE tutors."],
    ["Can I print it?", "Yes. Each pack is an A4 PDF with space for working under every question, so you can print it or use it on a tablet. Please keep it for your own family's use."],
    ["Is the Fractions pack really free?", "Yes. Download it below with no sign-up, so you can see the quality before you buy the other topics."]];
  const CSS = `<style>
.pp-hero{background:linear-gradient(160deg,#fff4ec 0%,#f1ecff 100%);padding:34px 0 30px}
.pp-hero .wrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:30px;align-items:center}
.pp-hero h1{margin:6px 0 10px;font-size:clamp(30px,4.4vw,44px);line-height:1.1;color:#1d2b53}
.pp-hero p.lead{font-size:1.1rem;color:#3d4766;max-width:56ch}
.pp-hero img{width:100%;height:auto;border-radius:18px;box-shadow:0 16px 40px rgba(46,36,110,.18)}
.pp-badges{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 18px;padding:0;list-style:none}.pp-badges li{background:#fff;border-radius:99px;padding:6px 14px;font-weight:600;font-size:.92rem;color:#1d2b53;box-shadow:0 0 0 1px #e6e2f5}
.pp-cta{display:flex;flex-wrap:wrap;gap:12px}.pp-btn{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:99px;padding:14px 24px;font-weight:700;font-size:1.05rem;text-decoration:none;cursor:pointer}
.pp-btn.buy{background:#ff6a3d;color:#fff;box-shadow:0 6px 0 #d9502c}.pp-btn.free{background:#fff;color:#1d2b53;box-shadow:0 0 0 2px #1d2b53 inset}
.pp-btn.buy:disabled{opacity:.55;cursor:not-allowed}
.pp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.pp-grid img{width:100%;height:auto;border-radius:12px;box-shadow:0 6px 20px rgba(46,36,110,.14)}
.pp-grid figcaption{text-align:center;font-weight:600;margin-top:8px;color:#3d4766}
.pp-shop{background:#fff;border-radius:22px;box-shadow:0 0 0 1px #e6e2f5,0 14px 40px rgba(46,36,110,.10);padding:22px;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:24px}
.pp-topic{display:grid;grid-template-columns:28px 64px minmax(0,1fr);gap:12px;align-items:center;padding:12px;border-radius:14px;cursor:pointer;border:2px solid transparent}
.pp-topic:hover{background:#faf8ff}.pp-topic.on{border-color:#7c5cff;background:#f6f2ff}
.pp-topic input{width:22px;height:22px;accent-color:#7c5cff}.pp-topic img{width:64px;height:auto;border-radius:6px}
.pp-topic b{display:block;color:#1d2b53}.pp-topic small{color:#5b6787}
.pp-free{display:grid;grid-template-columns:28px 64px minmax(0,1fr);gap:12px;align-items:center;padding:12px;border-radius:14px;background:#effbf4}
.pp-free a{font-weight:700}.pp-free b,.pp-free small{display:block}.pp-free small{color:#3d4766}
.pp-sum{position:sticky;top:90px;align-self:start;background:#1d2b53;color:#fff;border-radius:18px;padding:20px}
.pp-sum .amt{font-size:2.4rem;font-weight:800;margin:4px 0}.pp-sum small{color:#c9d3f0}
.pp-tiers{list-style:none;padding:0;margin:12px 0 16px;display:grid;gap:6px}.pp-tiers li{display:flex;justify-content:space-between;color:#dfe6fb;font-size:.95rem}.pp-tiers li.on{color:#ffd25a;font-weight:700}
.pp-sum .pp-btn.buy{width:100%;justify-content:center}.pp-all{margin-top:10px;width:100%;background:transparent;color:#ffd25a;border:2px solid #ffd25a;border-radius:99px;padding:10px;font-weight:700;cursor:pointer}
.pp-email{display:block;font-size:.9rem;color:#c9d3f0;margin:0 0 6px}.pp-email-in{width:100%;box-sizing:border-box;border:0;border-radius:12px;padding:12px 14px;font:inherit;margin-bottom:12px;color:#1d2b53}
.pp-msg{margin-top:10px;font-size:.92rem;color:#ffd9cc;min-height:1.2em}
.pp-soon{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.pp-soon-c{display:flex;flex-direction:column;gap:6px;background:#fff;border-radius:16px;padding:18px;box-shadow:0 0 0 1px #e6e2f5;color:inherit;text-decoration:none;transition:box-shadow .2s}
.pp-soon-c:hover{box-shadow:0 0 0 2px #7c5cff,0 8px 22px rgba(46,36,110,.12)}.pp-soon-c b{font-size:1.1rem;color:#1d2b53}.pp-soon-c small{color:#5b6787;flex:1}.pp-soon-c span{font-weight:700;color:#1a8f4a;font-size:.9rem}
.pp-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.pp-steps div{background:#fff;border-radius:14px;padding:16px;box-shadow:0 0 0 1px #e6e2f5}.pp-steps b{display:block;margin-bottom:4px;color:#1d2b53}
@media(max-width:980px){.pp-soon{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:820px){.pp-hero .wrap,.pp-shop{grid-template-columns:1fr}.pp-grid,.pp-steps,.pp-soon{grid-template-columns:1fr}.pp-sum{position:static}}
</style>`;
  const pick = T.map(([k, n, d]) => `<label class="pp-topic" data-k="${k}"><input type="checkbox" value="${k}" aria-label="${n}"><img src="../images/power-pack/cover-${k}.webp" alt="${n} pack cover" width="64" height="91" loading="lazy"><span><b>${n}</b><small>${esc(d)}</small></span></label>`).join("\n          ");
  const main = `${CSS}<section class="pp-hero"><div class="wrap">
    <div>
      ${crumbs(1, [["Free Resources", "resources/"], ["PSLE Maths Power Pack"]])}
      <h1>PSLE Maths Power Pack: 100 questions per topic</h1>
      <p class="lead">Six printable PSLE Maths topic packs, from the basics to AL1 problem sums, with a step-by-step solution for every question. Created by Tutor Trust SG, checked by our ex-MOE tutors, following the Singapore MOE syllabus.</p>
      <ul class="pp-badges"><li>100 questions per topic</li><li>Full worked solutions</li><li>Common mistakes and tutor tips</li><li>Fractions pack free</li></ul>
      <div class="pp-cta"><a class="pp-btn buy" href="#buy" data-cta="pp-hero-buy">Choose your topics</a><a class="pp-btn free" href="../downloads/psle-maths-power-pack-fractions-free.pdf" download data-cta="pp-free-download">Download Fractions free</a></div>
    </div>
    <img src="../images/power-pack/all-6-topics.webp" alt="Covers of the six PSLE Maths Power Pack topics: Fractions, Percentage, Ratio, Speed, Algebra and Circles" width="1200" height="1200">
  </div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">Inside every pack</span><h2>What your child gets</h2><p class="lead">Each topic is a 26 to 33 page A4 PDF: key ideas and a worked example, a common mistakes page, then 40 Foundation, 40 Standard and 20 Challenge questions, and worked solutions at the back.</p></div>
    <div class="pp-grid">
      <figure><img src="../images/power-pack/inside-mistakes.webp" alt="Common mistakes page from the Fractions pack, with wrong and right working side by side" width="700" height="990" loading="lazy"><figcaption>Common mistakes, with wrong and right working</figcaption></figure>
      <figure><img src="../images/power-pack/inside-questions.webp" alt="Foundation questions page from the Fractions pack" width="700" height="990" loading="lazy"><figcaption>100 questions in 3 levels</figcaption></figure>
      <figure><img src="../images/power-pack/inside-solutions.webp" alt="Worked solutions page from the Fractions pack" width="700" height="990" loading="lazy"><figcaption>A worked solution for every question</figcaption></figure>
    </div>
  </div></section>
  <section class="section white" id="buy"><div class="wrap">
    <div class="section-head"><span class="eyebrow">Pick your topics</span><h2>Buy the PSLE Maths Power Pack</h2><p class="lead">Choose the topics your child needs. The more you pick, the less each costs. The PDFs are emailed to you as soon as you pay.</p></div>
    <div class="pp-shop">
      <div>
        <div class="pp-free"><span aria-hidden="true">✓</span><img src="../images/power-pack/cover-fractions.webp" alt="Fractions pack cover" width="64" height="91" loading="lazy"><span><b>Fractions: free</b><small>Remainder questions, fraction of a set and "same amount left" problem sums. <a href="../downloads/psle-maths-power-pack-fractions-free.pdf" download data-cta="pp-free-download-2">Download now</a></small></span></div>
          ${pick}
      </div>
      <aside class="pp-sum" aria-live="polite">
        <small>Your total</small><div class="amt" id="ppAmt">$0</div><small id="ppWhat">Tick a topic to start</small>
        <ul class="pp-tiers">${Object.entries(PRICE).map(([n, p]) => `<li data-n="${n}"><span>${n == 5 ? "All 6 topics (Fractions included)" : `${n} topic${n > 1 ? "s" : ""}`}</span><span>$${p.toFixed(2)}</span></li>`).join("")}</ul>
        <label class="pp-email" for="ppEmail">Email for your PDFs</label><input class="pp-email-in" id="ppEmail" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required>
        <button class="pp-btn buy" id="ppBuy" type="button" disabled>Buy and get the PDFs</button>
        <button class="pp-all" id="ppAll" type="button">Best value: all 6 topics for $29</button>
        <p class="pp-msg" id="ppMsg"></p>
        <small>Secure checkout. Pay by PayNow or card.</small>
      </aside>
    </div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">More Power Packs</span><h2>Coming soon: English, Science and Chinese</h2><p class="lead">We're writing Power Packs for the other PSLE subjects and for Secondary 1 (G1, G2 and G3). Each one gets a free topic too. Tap a subject and we'll WhatsApp you when it's ready.</p></div>
    <div class="pp-soon">${[["PSLE English", "english", "Grammar, vocabulary, synthesis and transformation, editing and comprehension"], ["PSLE Science", "science", "Diversity, cycles, systems, energy and interactions, with open-ended answers"], ["PSLE Chinese 华文", "chinese", "词语、语文应用、阅读理解和作文好词好句"], ["Secondary 1", "sec1", "Maths, English, Chinese, Science, History and Social Studies for G1, G2 and G3"]].map(([n, k, d]) => `<a class="pp-soon-c" href="${waLink(`Hi Tutor Trust SG, please tell me when the ${n} Power Pack is ready.\nMy child's level: `)}" target="_blank" rel="noopener" data-cta="pp-soon-${k}"><b>${esc(n)}</b><small>${esc(d)}</small><span>Coming soon · tell me on WhatsApp</span></a>`).join("")}</div>
  </div></section>
  <section class="section white"><div class="wrap">
    <div class="section-head"><span class="eyebrow">How it works</span><h2>From checkout to printing in 2 minutes</h2></div>
    <div class="pp-steps"><div><b>1. Pick your topics</b>Tick the topics above, or take all 6 for $29.</div><div><b>2. Pay securely</b>Pay by PayNow or card on a secure checkout page.</div><div><b>3. Download and print</b>Download straight away, and find the links in your email too.</div></div>
  </div></section>
  <section class="section"><div class="wrap narrow">
    <div class="section-head"><span class="eyebrow">FAQ</span><h2>Questions parents ask</h2></div>
    <div class="faq-list">${FAQS.map(([q, a]) => { const id = "q-" + q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); return `<details class="faq-d" id="${id}"><summary><span>${esc(q)}</span><a class="faq-link" href="#${id}" aria-label="Link to this question">#</a></summary><div class="faq-a"><p>${esc(a)}</p></div></details>`; }).join("")}</div>
    <div class="callout" style="margin-top:26px"><div><h3>Want a tutor to go through it with your child?</h3><p>Tutor Trust SG matches you with a trusted PSLE Maths tutor, with $0 agency fee. Tell us your child's level and we'll send tutor profiles, usually within 24 hours.</p></div><a class="btn btn-wa" href="${waLink("Hi Tutor Trust SG, I'm looking at the PSLE Maths Power Pack and I'd like a PSLE Maths tutor.\nMy child's level: ")}" target="_blank" rel="noopener" data-cta="pp-wa">${WA_ICON}<span>WhatsApp us</span></a></div>
  </div></section>
<script>
(function(){var P=${JSON.stringify(PRICE)},boxes=[].slice.call(document.querySelectorAll('.pp-topic input')),amt=document.getElementById('ppAmt'),what=document.getElementById('ppWhat'),buy=document.getElementById('ppBuy'),msg=document.getElementById('ppMsg');
function upd(){var on=boxes.filter(function(b){return b.checked}),n=on.length;boxes.forEach(function(b){b.closest('.pp-topic').classList.toggle('on',b.checked)});
 amt.textContent=n?'\\u0024'+P[n].toFixed(2):'\\u00240';what.textContent=n===5?'All 6 topics, Fractions included':n?on.map(function(b){return b.getAttribute('aria-label')}).join(', ')+(n<5?' · add more to save':''):'Tick a topic to start';
 [].forEach.call(document.querySelectorAll('.pp-tiers li'),function(li){li.classList.toggle('on',+li.getAttribute('data-n')===n)});buy.disabled=!n;msg.textContent=''}
boxes.forEach(function(b){b.addEventListener('change',upd)});
document.getElementById('ppAll').addEventListener('click',function(){boxes.forEach(function(b){b.checked=true});upd();buy.focus()});
buy.addEventListener('click',function(){var t=boxes.filter(function(b){return b.checked}).map(function(b){return b.value}),em=document.getElementById('ppEmail');
 if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(em.value.trim())){msg.textContent='Please enter your email, so we can send you the PDFs.';em.focus();return}
 buy.disabled=true;buy.textContent='Opening secure checkout…';
 try{window.gtag&&gtag('event','begin_checkout',{currency:'SGD',value:P[t.length],items:t.map(function(x){return{item_id:x}})})}catch(e){}
 fetch('/api/pack-checkout',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({topics:t,email:em.value.trim()})}).then(function(r){return r.json().then(function(j){return{s:r.status,j:j}})}).then(function(x){
  if(x.j.url){location.href=x.j.url;return}
  if(x.s===400&&x.j.error){msg.textContent=x.j.error;buy.disabled=false;buy.textContent='Buy and get the PDFs';return}
  msg.innerHTML=x.s===503?'Online payment opens very soon. <a style="color:#ffd25a" href="${waLink("Hi Tutor Trust SG, I would like to buy the PSLE Maths Power Pack.")}" target="_blank" rel="noopener">WhatsApp us</a> to buy now and we will send the PDFs.':'Sorry, checkout did not open. Please try again or WhatsApp us.';buy.disabled=false;buy.textContent='Buy and get the PDFs'})
 .catch(function(){msg.textContent='Sorry, checkout did not open. Please check your connection and try again.';buy.disabled=false;buy.textContent='Buy and get the PDFs'})});
upd()})();
</script>`;
  const title = "PSLE Maths Power Pack: 100 Questions per Topic | Tutor Trust SG";
  const desc = "Printable PSLE Maths topic packs: 100 questions each on Fractions, Percentage, Ratio, Speed, Algebra and Circles, with worked solutions. Fractions free.";
  writeOut("psle-maths-power-pack/index.html", page({ depth: 1, nav: "resources", title, desc, url, ogImage: BASE + "/images/power-pack/all-6-topics.webp", main,
    lds: [crumbLD([["Free Resources", "/resources/"], ["PSLE Maths Power Pack", url]]),
      { "@context": "https://schema.org", "@type": "Product", name: "PSLE Maths Power Pack", image: BASE + "/images/power-pack/all-6-topics.webp", url: BASE + url,
        description: "Six printable PSLE Maths topic packs (Fractions, Percentage, Ratio, Speed, Algebra, Circles), each with 100 questions in three levels, common mistakes, tutor tips and full worked solutions. Follows the Singapore MOE syllabus.",
        brand: { "@type": "Brand", name: "Tutor Trust SG" },
        offers: { "@type": "AggregateOffer", priceCurrency: "SGD", lowPrice: "7.90", highPrice: "29.00", offerCount: 5, availability: "https://schema.org/InStock", url: BASE + url + "#buy" } },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] }),
    ["tools/build-shop.js"]);

  /* thank-you page: shows download buttons for the paid session, not indexed and not in the sitemap */
  const ty = page({ depth: 2, nav: "resources", noindex: true, title: "Thank you: your PSLE Maths Power Pack | Tutor Trust SG", desc: "Download your PSLE Maths Power Pack PDFs.", url: url + "thank-you/",
    main: `${CSS}<section class="pp-hero"><div class="wrap" style="grid-template-columns:1fr"><div>
      <h1 id="tyH">Getting your packs…</h1><p class="lead" id="tyP">One moment while we confirm your payment with Stripe.</p>
      <div class="pp-cta" id="tyL" style="flex-direction:column;align-items:flex-start"></div>
      <p style="margin-top:18px">Need help? <a href="${waLink("Hi Tutor Trust SG, I bought the PSLE Maths Power Pack and need help with my download.")}" target="_blank" rel="noopener">WhatsApp us</a>.</p></div></div></section>
<script>
(function(){var u=new URLSearchParams(location.search),s=u.get('session_id')||'',pp=u.get('pp')||'',H=document.getElementById('tyH'),P=document.getElementById('tyP'),L=document.getElementById('tyL'),n=0;
function go(){fetch('/api/pack-order?'+(pp?'pp='+encodeURIComponent(pp):'s='+encodeURIComponent(s))).then(function(r){return r.json()}).then(function(j){
 if(j.paid){H.textContent='Thank you! Your packs are ready';P.textContent=j.emailed?'We have also emailed these links to '+j.email+'. They keep working for 12 months.':'Download them below. Save this page, as the links keep working for 12 months.';
  L.innerHTML=j.files.map(function(f){return '<a class="pp-btn buy" href="'+f.url+'">Download '+f.name+' (PDF)</a>'}).join('');
  try{if(!sessionStorage.getItem('pp-'+(s||pp))){sessionStorage.setItem('pp-'+(s||pp),1);window.gtag&&gtag('event','purchase',{transaction_id:s||pp,currency:'SGD'})}}catch(e){}return}
 if(j.paid===false&&n++<20){P.textContent='Waiting for your payment to be confirmed…';setTimeout(go,3000);return}
 H.textContent='We could not find your order';P.textContent='If you have paid, please WhatsApp us and we will send your PDFs right away.'}).catch(function(){if(n++<5)setTimeout(go,3000)})}
go()})();
</script>` });
  fs.mkdirSync(path.join(OUT, "psle-maths-power-pack/thank-you"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "psle-maths-power-pack/thank-you/index.html"), ty);
};
