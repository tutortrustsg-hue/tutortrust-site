# Rebuilds the downloadable notes PDFs in downloads/ from the built notes pages.
# Usage: node build.js && (cd dist && python3 -m http.server 8765 &) && python3 tools/make-notes-pdf.py . [set-id ...]
# Needs Python Playwright (Chromium) and pypdf. Re-run after editing notes, then commit the PDFs.
import sys, os, json
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter
BASE = 'http://localhost:8765'
ROOT = sys.argv[1]
ONLY = set(sys.argv[2:])
# set id -> (also make a single PDF of the whole set?, colour, title line 1, title line 2, subtitle)
SETS = []
for d in sorted(os.listdir(os.path.join(ROOT, 'content', 'notes'))):
    f = os.path.join(ROOT, 'content', 'notes', d, 'set.json')
    if os.path.exists(f):
        c = json.load(open(f))
        SETS.append({'id': d, 'full': c.get('fullPdf', False), 'pdf': f'downloads/{d}-notes.pdf', 'color': c['color'],
                     't1': c.get('pdf_t1', c['short']), 't2': c.get('pdf_t2', 'Topical Notes'), 'sub': c.get('pdf_sub', c['intro']), 'compact': c.get('pdfCompact', False)})
JS = '''() => { const pick = s => document.querySelector(s);
  const body = pick('.article-body').cloneNode(true);
  body.querySelectorAll('img').forEach(i => i.setAttribute('src', i.src));
  body.querySelectorAll('a').forEach(a => a.setAttribute('href', a.href.replace('http://localhost:8765', 'https://tutortrust.sg')));
  body.querySelectorAll('details').forEach(d => { d.setAttribute('open', ''); const sm = d.querySelector('summary'); if (sm && /Show answers/.test(sm.textContent)) sm.textContent = 'Answers'; });
  return { title: pick('h1').textContent.trim(), short: (pick('.notes-hero p:not(.article-meta)')||{}).textContent || '',
    color: pick('.note-article').style.getPropertyValue('--c'), ico: pick('.nh-ico').outerHTML, body: body.innerHTML,
    url: location.href.replace('http://localhost:8765', 'https://tutortrust.sg') }; }'''
CSS = '''
html,body{background:#fff!important}
body.pdf{font-family:Inter,"DejaVu Sans","Noto Sans CJK SC","TTSG Tamil","FreeSans","FreeSerif",sans-serif;font-size:10.4pt;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact;orphans:3;widows:3}
.pdf *{font-family:Inter,"DejaVu Sans","Noto Sans CJK SC","TTSG Tamil","FreeSans","FreeSerif",sans-serif}
.cover{height:255mm;display:flex;flex-direction:column;justify-content:space-between;padding:20mm 15mm;border-radius:9mm;color:#fff;background:linear-gradient(140deg,var(--c),color-mix(in srgb,var(--c) 50%,#0b1533));break-after:page;box-sizing:border-box}
.cover .brand{font-weight:800;font-size:12pt;letter-spacing:.06em;text-transform:uppercase;opacity:.9}
.cover h1{font-size:36pt;line-height:1.05;margin:0 0 6mm;color:#fff}.cover h1 span{display:block;color:#ffd24d}
.cover p{font-size:12pt;max-width:150mm;line-height:1.5;opacity:.95}
.cover .chips{display:flex;flex-wrap:wrap;gap:2.5mm;margin-top:8mm}
.cover .chips span{color:#fff!important;font-weight:600;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:1.8mm 3.6mm;font-size:9pt}
.cover .foot{font-size:9.5pt;opacity:.92;line-height:1.6}.cover .foot a{color:#fff}
.toc{break-after:page}.toc h2{font-size:21pt;margin:0 0 5mm}
.toc ol{list-style:none;padding:0;margin:0;display:grid;gap:2mm}
.toc li{display:flex;align-items:center;gap:4mm;padding:2mm 4mm;border:1px solid #e2e8f0;border-left:5px solid var(--c);border-radius:3mm;break-inside:avoid}
.toc li b{display:block;font-size:11pt}.toc li small{color:#64748b;font-size:8.8pt}.toc .n{font-weight:800;color:var(--c);width:8mm}
.topic+.topic{break-before:page}
.thead{display:flex;gap:5mm;align-items:center;padding:6mm 7mm;border-radius:5mm;color:#fff;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 55%,#0b1533));margin-bottom:4mm;break-inside:avoid}
.thead .nh-ico{width:15mm;height:15mm;font-size:16pt;border-radius:4mm;box-shadow:none}.thead .nh-ico svg{width:7.5mm;height:7.5mm}
.thead small{display:block;text-transform:uppercase;letter-spacing:.08em;font-weight:800;font-size:8.3pt;color:#ffd24d}
.thead h2{margin:1mm 0 0;font-size:18pt;color:#fff;line-height:1.15}.thead p{margin:1.5mm 0 0;font-size:9.3pt;opacity:.92}
.online{font-size:8.8pt;color:#64748b;margin:0 0 3mm}.online a{color:var(--c);font-weight:700}
.pdf .note-article .article-body{font-size:10.3pt;line-height:1.5}
.pdf .note-article .nb{box-shadow:none;margin:3.5mm 0;padding:1mm 5mm 2.5mm;border-radius:3.5mm;break-inside:avoid;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.pdf .note-article .nb.big{break-inside:auto}
.pdf .note-article .nb h2{font-size:13pt;margin:2.5mm 0 1.8mm;break-after:avoid}
.pdf .note-article .nb-ico{width:7.5mm;height:7.5mm;border-radius:2.3mm}.pdf .note-article .nb-ico svg{width:4.3mm;height:4.3mm}
.pdf .note-article .ex,.pdf .note-article img,.pdf .note-ans,.pdf li,.pdf tr,.pdf .note-article p{break-inside:avoid}
.pdf .note-article .ex h3,.pdf .note-article h3{break-after:avoid}
.pdf .note-article .article-body img{max-width:100%;max-height:60mm;padding:1.5mm}
.pdf .note-article .table-wrap table{min-width:0;width:100%;font-size:9.3pt}
.pdf .note-ans summary{list-style:none}.pdf .note-ans summary::-webkit-details-marker{display:none}
.pdf a{color:inherit;text-decoration:none}
.end{break-before:page;padding:12mm;border-radius:7mm;background:#f4f7fd;border:1px solid #e2e8f0;break-inside:avoid}
.end h2{font-size:19pt;margin:0 0 4mm;color:var(--c)}.end p{font-size:10.8pt;line-height:1.6}.end a{color:var(--c);font-weight:700}
'''
PAGE_H_PX = 900  # roughly one A4 page of content at print scale: boxes taller than this may split
COMPACT_CSS = """
body.pdf.compact{font-size:9.2pt}
.pdf.compact .note-article .nb{break-inside:auto;margin:2.5mm 0;padding:0.5mm 4mm 2mm}
.pdf.compact .note-article h2{font-size:12pt;margin:2mm 0 1.5mm}
.pdf.compact .note-article table{font-size:8.6pt}
.pdf.compact .note-article th,.pdf.compact .note-article td{padding:1.2mm 2.2mm}
.pdf.compact .note-article p,.pdf.compact .note-article li{margin:1mm 0}
"""
def doc(color, cover, inner, end, compact=False):
    return f'''<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="{BASE}/assets/site.css"><style>{CSS}{COMPACT_CSS if compact else ""}</style></head>
<body class="pdf{' compact' if compact else ''}" style="--c:{color}">{cover}{inner}{end}
<script>document.querySelectorAll('.nb').forEach(n => {{ if (n.getBoundingClientRect().height > {PAGE_H_PX} * 0.45) n.classList.add('big'); }});</script></body></html>'''
def topic_html(t, label, i, n):
    return f'''<section class="topic"><div class="thead" style="--c:{t["color"]}">{t["ico"]}<div><small>{label} · Topic {i+1} of {n}</small><h2>{t["title"]}</h2><p>{t["short"]}</p></div></div>
<p class="online" style="--c:{t["color"]}">Online version with more free notes: <a href="{t["url"]}">{t["url"].replace("https://","")}</a></p>
<article class="note-article" style="--c:{t["color"]}"><div class="article-body">{t["body"]}</div></article></section>'''
def end_html(color, url):
    return f'''<div class="end" style="--c:{color}"><h2>Need more help?</h2><p>Tutor Trust SG matches students with vetted 1-to-1 home and online tutors across Singapore, from Primary and PSLE to Secondary, SEC, JC, IB and IGCSE. Matching is free for parents, with no agency fees or deposits.</p>
<p><b>More free notes:</b> <a href="{url}">{url.replace("https://","")}</a><br><b>Request a tutor:</b> <a href="https://tutortrust.sg/contact/">tutortrust.sg/contact</a><br><b>WhatsApp:</b> +65 9388 8700</p>
<p style="font-size:9pt;color:#64748b">© 2026 Tutor Trust SG. Free for personal study and classroom use. Not for resale.</p></div>'''
def save(pg, path, footer_label, meta):
    pg.emulate_media(media='print')
    foot = f'<div style="width:100%;font-size:8px;color:#64748b;font-family:Inter,sans-serif;padding:0 14mm;display:flex;justify-content:space-between"><span>Tutor Trust SG · {footer_label} · tutortrust.sg</span><span class="pageNumber"></span></div>'
    os.makedirs(os.path.dirname(path), exist_ok=True)
    pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True, header_template='<div></div>', footer_template=foot,
           margin={'top': '13mm', 'bottom': '15mm', 'left': '13mm', 'right': '13mm'})
    r = PdfReader(path); w = PdfWriter(clone_from=r); w.add_metadata(meta); w.write(path)
# Modern-script Tamil font (FreeSans without the pre-1978 ணா/னா/றா ligatures), installed for Chromium
_fd = os.path.expanduser("~/.local/share/fonts")
_src = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts", "TTSGTamil-Regular.ttf")
if os.path.exists(_src) and not os.path.exists(os.path.join(_fd, "TTSGTamil-Regular.ttf")):
    os.makedirs(_fd, exist_ok=True)
    import shutil, subprocess
    shutil.copy(_src, _fd)
    subprocess.run(["fc-cache", "-f", _fd], check=False)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    for s in SETS:
        sid = s['id']
        if ONLY and sid not in ONLY: continue
        pg.goto(f'{BASE}/resources/{sid}/'); links = pg.eval_on_selector_all('.topic-grid a', 'els=>els.map(e=>e.href)')
        topics = []
        for u in links:
            pg.goto(u); pg.wait_for_load_state('networkidle'); topics.append(pg.evaluate(JS))
        hub = f'https://tutortrust.sg/resources/{sid}/'
        label = f"{s['t1']} {s['t2']}"
        for i, t in enumerate(topics):
            slug = t['url'].rstrip('/').split('/')[-1]
            html = doc(t['color'], '', topic_html(t, s['t1'], i, len(topics)), end_html(t['color'], hub), s['compact'])
            pg.set_content(html, wait_until='networkidle')
            save(pg, os.path.join(ROOT, 'downloads', sid, slug + '.pdf'), f"{s['t1']}: {t['title']}",
                 {'/Title': f"{t['title']} | {s['t1']} Notes | Tutor Trust SG", '/Author': 'Tutor Trust SG', '/Subject': t['short'],
                  '/Keywords': f"{s['t1']}, {t['title']}, free notes, Singapore, Tutor Trust SG, {hub}"})
        if s.get('full'):
            toc = ''.join(f'<li style="--c:{t["color"]}"><span class="n">{i+1:02d}</span><div><b>{t["title"]}</b><small>{t["short"]}</small></div></li>' for i, t in enumerate(topics))
            cover = f'''<div class="cover"><div class="brand">Tutor Trust SG · Free Notes</div>
<div><h1>{s["t1"]}<span>{s["t2"]}</span></h1><p>{s["sub"]}</p><div class="chips">{"".join(f"<span>{i+1}. {t['title']}</span>" for i, t in enumerate(topics))}</div></div>
<div class="foot">Updated {s.get("updated","December 2026")} · <a href="{hub}">{hub.replace("https://","")}</a><br>© 2026 Tutor Trust SG. Free for personal study and classroom use. Not for resale.</div></div>
<div class="toc" style="--c:{s["color"]}"><h2>Contents</h2><ol>{toc}</ol></div>'''
            inner = ''.join(topic_html(t, s['t1'], i, len(topics)) for i, t in enumerate(topics))
            pg.set_content(doc(s['color'], cover, inner, end_html(s['color'], hub), s['compact']), wait_until='networkidle')
            save(pg, os.path.join(ROOT, s['pdf']), label, {'/Title': f"{label} (Free PDF) | Tutor Trust SG", '/Author': 'Tutor Trust SG', '/Subject': s['sub'],
                 '/Keywords': f"{label}, free notes, PDF, Singapore, Tutor Trust SG, {hub}"})
        print('done', sid, len(topics))
    b.close()
