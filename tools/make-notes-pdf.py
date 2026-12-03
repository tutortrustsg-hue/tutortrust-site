# Rebuilds the downloadable notes PDFs in downloads/ from the built notes pages.
# Usage: node build.js && (cd dist && python3 -m http.server 8765 &) && python3 tools/make-notes-pdf.py .
# Needs Python Playwright with Chromium. Re-run after editing notes, then commit the PDFs.
import json, sys, re
from playwright.sync_api import sync_playwright
BASE='http://localhost:8765'
SETS=[('sec-1-e-maths','downloads/sec-1-e-maths-notes.pdf','#1f3c88','Secondary 1 E-Maths','Topical Notes','For Sec 1 (G3 and G2) Mathematics · Key ideas, worked examples, diagrams, common mistakes and practice questions with answers'),
      ('general-paper','downloads/general-paper-notes.pdf','#17784a','JC General Paper','Notes by Topic','Essay and comprehension skills · Key issues, balanced arguments, Singapore and global examples, practice questions')]
OUT=sys.argv[1]
JS='''() => { const pick = s => document.querySelector(s);
  const body = pick('.article-body').cloneNode(true);
  body.querySelectorAll('img').forEach(i => i.setAttribute('src', i.src));
  body.querySelectorAll('a').forEach(a => { const h = a.href.replace('http://localhost:8765', 'https://tutortrust.sg'); a.setAttribute('href', h); });
  body.querySelectorAll('details').forEach(d => { d.setAttribute('open', ''); const sm = d.querySelector('summary'); if (sm && /Show answers/.test(sm.textContent)) sm.textContent = 'Answers'; });
  return { title: pick('h1').textContent.trim(), short: (pick('.notes-hero p:not(.article-meta)')||{}).textContent || '',
    color: pick('.note-article').style.getPropertyValue('--c'), ico: pick('.nh-ico').outerHTML, body: body.innerHTML }; }'''
CSS='''
@page{size:A4;margin:16mm 15mm 18mm}
html,body{background:#fff!important}
body.pdf{font-family:Inter,"DejaVu Sans",sans-serif;font-size:10.4pt;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pdf *{font-family:Inter,"DejaVu Sans",sans-serif}
.cover{height:262mm;display:flex;flex-direction:column;justify-content:space-between;padding:22mm 16mm;border-radius:10mm;color:#fff;background:linear-gradient(140deg,var(--c),color-mix(in srgb,var(--c) 50%,#0b1533));page-break-after:always;box-sizing:border-box}
.cover .brand{font-weight:800;font-size:13pt;letter-spacing:.06em;text-transform:uppercase;opacity:.9}
.cover h1{font-size:38pt;line-height:1.05;margin:0 0 6mm;color:#fff}
.cover h1 span{display:block;color:#ffd24d}
.cover p{font-size:12.5pt;max-width:150mm;line-height:1.5;opacity:.95}
.cover .chips{display:flex;flex-wrap:wrap;gap:3mm;margin-top:8mm}
.cover .chips span{color:#fff!important;font-weight:600;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:2mm 4mm;font-size:9.5pt}
.cover .foot{font-size:10pt;opacity:.9;line-height:1.6}
.toc{page-break-after:always}
.toc h2{font-size:22pt;margin:0 0 6mm}
.toc ol{list-style:none;padding:0;margin:0;display:grid;gap:2mm}
.toc li{display:flex;align-items:center;gap:4mm;padding:2mm 4mm;border:1px solid #e2e8f0;border-left:5px solid var(--c);border-radius:4mm}
.toc li b{display:block;font-size:11.5pt}.toc li small{color:#64748b;font-size:9pt}
.toc .n{font-weight:800;color:var(--c);width:8mm}
.topic{page-break-before:always}
.thead{display:flex;gap:5mm;align-items:center;padding:7mm 8mm;border-radius:6mm;color:#fff;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 55%,#0b1533));margin-bottom:5mm}
.thead .nh-ico{width:16mm;height:16mm;font-size:17pt;border-radius:4mm;box-shadow:none}
.thead .nh-ico svg{width:8mm;height:8mm}
.thead small{display:block;text-transform:uppercase;letter-spacing:.08em;font-weight:800;font-size:8.5pt;color:#ffd24d}
.thead h2{margin:1mm 0 0;font-size:19pt;color:#fff;line-height:1.15}
.thead p{margin:1.5mm 0 0;font-size:9.5pt;opacity:.92}
.pdf .note-article .article-body{font-size:10.4pt;line-height:1.55}
.pdf .note-article .nb{box-shadow:none;margin:4mm 0;padding:1mm 5mm 3mm;border-radius:4mm}
.pdf .note-article .nb h2{font-size:13.5pt;margin:3mm 0 2mm}
.pdf .note-article .nb-ico{width:8mm;height:8mm;border-radius:2.5mm}
.pdf .note-article .nb-ico svg{width:4.5mm;height:4.5mm}
.pdf .note-article img,.pdf .note-ans,.pdf li,.pdf tr{break-inside:avoid}.pdf .note-article .ex{break-inside:auto}
.pdf .note-article .nb h2,.pdf .note-article .ex h3{break-after:avoid}
.pdf .note-article .article-body img{max-width:100%;max-height:62mm;padding:1.5mm}
.pdf .note-article .table-wrap table{min-width:0;width:100%;font-size:9.5pt}
.pdf .note-ans summary{list-style:none}.pdf .note-ans summary::-webkit-details-marker{display:none}
.pdf .note-ans summary::after{content:""}
.pdf a{color:inherit;text-decoration:none}
.end{page-break-before:always;padding:14mm;border-radius:8mm;background:#f4f7fd;border:1px solid #e2e8f0}
.end h2{font-size:20pt;margin:0 0 4mm;color:var(--c)}
.end p{font-size:11pt;line-height:1.6}
'''
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page()
    for sid,pdf,color,t1,t2,sub in SETS:
        pg.goto(f'{BASE}/resources/{sid}/'); links=pg.eval_on_selector_all('.topic-grid a','els=>els.map(e=>e.href)')
        topics=[]
        for u in links:
            pg.goto(u); pg.wait_for_load_state('networkidle'); topics.append(pg.evaluate(JS))
        toc=''.join(f'<li style="--c:{t["color"]}"><span class="n">{i+1:02d}</span><div><b>{t["title"]}</b><small>{t["short"]}</small></div></li>' for i,t in enumerate(topics))
        secs=''.join(f'''<section class="topic"><div class="thead" style="--c:{t["color"]}">{t["ico"]}<div><small>{t1} · Topic {i+1} of {len(topics)}</small><h2>{t["title"]}</h2><p>{t["short"]}</p></div></div>
          <article class="note-article" style="--c:{t["color"]}"><div class="article-body">{t["body"]}</div></article></section>''' for i,t in enumerate(topics))
        html=f'''<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="{BASE}/assets/site.css"><style>{CSS}</style></head>
<body class="pdf" style="--c:{color}">
<div class="cover"><div class="brand">Tutor Trust SG · Free Notes</div>
<div><h1>{t1}<span>{t2}</span></h1><p>{sub}</p><div class="chips">{''.join(f"<span>{i+1}. {t['title']}</span>" for i,t in enumerate(topics))}</div></div>
<div class="foot">Updated December 2026 · tutortrust.sg/resources/{sid}/<br>© 2026 Tutor Trust SG. Free for personal study and classroom use. Not for resale.</div></div>
<div class="toc" style="--c:{color}"><h2>Contents</h2><ol>{toc}</ol></div>
{secs}
<div class="end" style="--c:{color}"><h2>Need more help?</h2><p>Tutor Trust SG matches students with vetted 1-to-1 home and online tutors across Singapore, from Primary and PSLE to Secondary, SEC, JC, IB and IGCSE. Matching is free for parents, with no agency fees or deposits.</p>
<p><b>Request a tutor:</b> tutortrust.sg/contact<br><b>WhatsApp:</b> +65 9388 8700<br><b>More free notes:</b> tutortrust.sg/resources</p></div>
</body></html>'''
        pg.set_content(html, wait_until='networkidle'); pg.emulate_media(media='print')
        foot=f'<div style="width:100%;font-size:8px;color:#64748b;font-family:Inter,sans-serif;padding:0 15mm;display:flex;justify-content:space-between"><span>Tutor Trust SG · {t1} {t2} · tutortrust.sg</span><span class="pageNumber"></span></div>'
        pg.pdf(path=f'{OUT}/{pdf}', format='A4', print_background=True, display_header_footer=True, header_template='<div></div>', footer_template=foot,
               margin={'top':'14mm','bottom':'16mm','left':'14mm','right':'14mm'})
        print('wrote', pdf, len(topics))
    b.close()
