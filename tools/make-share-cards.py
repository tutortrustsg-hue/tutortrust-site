# Makes the 1200x630 share images (og:image) for every notes hub and notes topic page:
# images/share/<set>.jpg and images/share/<set>/<topic-slug>.jpg
# Run: python3 tools/make-share-cards.py   (only missing or outdated cards are redrawn; add --all to redo every card)
import base64, glob, html, json, os, re, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOGO = base64.b64encode(open(os.path.join(ROOT, 'tools/papers/ttsg-logo.png'), 'rb').read()).decode()
OUT = os.path.join(ROOT, 'images/share')

def front(md):
    s = open(md, encoding='utf-8').read()
    m = re.match(r'---\n(.*?)\n---', s, re.S)
    d = {}
    for line in (m.group(1).splitlines() if m else []):
        k, _, v = line.partition(':')
        if v.strip():
            d[k.strip()] = v.strip().strip('"')
    return d

def clean(t):
    # keep Latin and Chinese text; the share-card fonts have no Tamil glyphs
    t = re.sub(r'\s*\([^)]*[\u0B80-\u0BFF][^)]*\)', '', t)
    t = re.sub(r'[\u0B80-\u0BFF]+', '', t)
    return re.sub(r'\s+', ' ', t).strip(' :–-')

def card(color, chip, title, sub, pdf=True):
    size = 76 if len(title) <= 34 else 64 if len(title) <= 56 else 54
    return f'''<html><head><style>
*{{margin:0;box-sizing:border-box}} body{{width:1200px;height:630px;font-family:Inter,"Noto Sans CJK SC",sans-serif;background:#fff;overflow:hidden}}
.band{{position:absolute;left:0;top:0;bottom:0;width:28px;background:{color}}}
.wrap{{position:absolute;left:92px;right:80px;top:70px;bottom:60px;display:flex;flex-direction:column}}
.top{{display:flex;justify-content:space-between;align-items:center}}
.chip{{display:inline-block;background:{color};color:#fff;font-weight:800;font-size:30px;padding:12px 26px;border-radius:40px;letter-spacing:.3px}}
img{{height:92px}}
h1{{margin-top:auto;font-size:{size}px;line-height:1.12;font-weight:800;color:#0f1f4d;letter-spacing:-1px}}
.sub{{margin-top:26px;font-size:30px;line-height:1.3;color:#334155;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}
.foot{{margin-top:auto;display:flex;justify-content:space-between;align-items:center;border-top:3px solid #e2e8f0;padding-top:24px;font-size:28px;font-weight:700;color:#1f3c88}}
.foot b{{background:#fbbf24;color:#0f1f4d;padding:8px 20px;border-radius:10px}}
</style></head><body><div class="band"></div><div class="wrap">
<div class="top"><span class="chip">{html.escape(chip)}</span><img src="data:image/png;base64,{LOGO}"></div>
<h1>{html.escape(title)}</h1><div class="sub">{html.escape(sub)}</div>
<div class="foot"><span>tutortrust.sg</span><b>{'Free notes + PDF' if pdf else 'Free notes'}</b></div></div></body></html>'''

def main():
    redo = '--all' in sys.argv
    jobs = []
    for sj in sorted(glob.glob(os.path.join(ROOT, 'content/notes/*/set.json'))):
        sid = os.path.basename(os.path.dirname(sj)); S = json.load(open(sj, encoding='utf-8'))
        color, short = S.get('color', '#1f3c88'), S.get('short', sid)
        jobs.append((os.path.join(OUT, f'{sid}.jpg'), [sj], card(color, f'{short} Notes', clean(S.get('title', short)), 'Every topic: key ideas, worked examples and practice', S.get('fullPdf', False) or bool(glob.glob(os.path.join(ROOT, 'downloads', sid, '*.pdf'))))))
        for md in sorted(glob.glob(os.path.join(os.path.dirname(sj), '*.md'))):
            T = front(md); slug = T.get('slug') or re.sub(r'^\d+-', '', os.path.basename(md)[:-3])
            sub = clean(T.get('short', '')) or 'Key ideas, worked examples and practice'
            jobs.append((os.path.join(OUT, sid, f'{slug}.jpg'), [md, sj], card(color, short, clean(T.get('title', slug)), sub, os.path.exists(os.path.join(ROOT, 'downloads', sid, slug + '.pdf')))))
    jobs = [j for j in jobs if redo or not os.path.exists(j[0]) or os.path.getmtime(j[0]) < max(os.path.getmtime(s) for s in j[1])]
    print(len(jobs), 'cards to draw')
    with sync_playwright() as p:
        br = p.chromium.launch(); pg = br.new_page(viewport={'width': 1200, 'height': 630})
        for out, _, h in jobs:
            os.makedirs(os.path.dirname(out), exist_ok=True)
            pg.set_content(h, wait_until='load'); pg.screenshot(path=out, type='jpeg', quality=82)
        br.close()

if __name__ == '__main__':
    main()
