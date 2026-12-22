"""Printable revision planners with the Tutor Trust SG logo (A4 landscape).
python3 planner.py  -> ../../downloads/revision-planner/*.pdf and ../../images/planner-*.webp previews"""
import os, sys, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
sys.argv = [sys.argv[0], 'sets.s1_maths']  # render.py reads argv[1] at import; harmless here
import render as R
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUTD = os.path.join(ROOT, 'downloads', 'revision-planner'); os.makedirs(OUTD, exist_ok=True)
DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
TERMS = [('Term 1', '4 Jan – 12 Mar'), ('Term 2', '22 Mar – 28 May'), ('Term 3', '28 Jun – 3 Sep'), ('Term 4', '13 Sep – 19 Nov')]

CSS = '''@page{size:A4 landscape;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Inter,"DejaVu Sans",sans-serif;color:#121a33;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:297mm;height:210mm;padding:10mm 12mm 9mm;position:relative;page-break-after:always;overflow:hidden}
.top{display:flex;align-items:center;justify-content:space-between;border-bottom:2.5px solid #1f3c88;padding-bottom:3mm;margin-bottom:4mm}
.top h1{font-size:19pt;margin:0;color:#1f3c88;letter-spacing:.01em}.top h1 span{color:#d39e00}.top .r{text-align:right;font-size:8.5pt;color:#444}
.fields{display:flex;gap:6mm;font-size:9pt;margin:0 0 3.5mm}.fields div{flex:1;border-bottom:1px solid #999;padding-bottom:1mm}.fields b{color:#1f3c88}
table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #b7c3df}th{background:#1f3c88;color:#fff;font-size:9pt;padding:1.6mm}
td{height:12mm;font-size:8pt;vertical-align:top;padding:1mm 1.5mm;color:#666}td.s{background:#eef3fc;color:#1f3c88;font-weight:800;font-size:9pt;width:30mm;vertical-align:middle}
.row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm;margin-top:4mm}.box{border:1.4px solid #1f3c88;border-radius:3mm;padding:2.5mm 3.5mm;min-height:31mm}.box h3{margin:0 0 1.5mm;font-size:9.5pt;color:#1f3c88}
.ln{border-bottom:1px solid #c9d2e3;height:6mm}.ck{display:flex;align-items:center;gap:2mm;font-size:8.5pt;height:6mm;border-bottom:1px solid #e2e7f2}.ck i{width:3.6mm;height:3.6mm;border:1.3px solid #1f3c88;border-radius:1mm;display:inline-block;flex:none}
.foot{position:absolute;left:12mm;right:12mm;bottom:4.5mm;display:flex;justify-content:space-between;font-size:7pt;color:#777}
.wm{position:absolute;right:14mm;bottom:12mm;opacity:.06;width:60mm}
.tip{font-size:8pt;color:#444;background:#fff6d6;border-radius:2mm;padding:1.6mm 3mm;margin-top:3mm}
.terms{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}.term{border:1.4px solid #1f3c88;border-radius:3mm;overflow:hidden}.term h3{margin:0;background:#1f3c88;color:#fff;font-size:10pt;padding:2mm 3mm}.term h3 small{float:right;font-weight:500;opacity:.9}
.wk{display:grid;grid-template-columns:12mm 1fr;border-top:1px solid #d6deef;height:13.4mm;font-size:8pt}.wk b{background:#eef3fc;color:#1f3c88;display:grid;place-items:center}.wk span{padding:1mm 2mm;color:#888}
.ml td{height:10.2mm}
'''

def head(title, sub, who):
    return f'''<div class="top"><div style="display:flex;align-items:center;gap:5mm">{R.LOGO_IMG('14mm')}<h1>{title} <span>{sub}</span></h1></div>
<div class="r">Free printable by <b>Tutor Trust SG</b> · <b>tutortrust.sg</b><br>{who}</div></div>'''

def foot():
    return f'<div class="foot"><span>© 2026 Tutor Trust SG · Free to print for personal use. Not for resale.</span><span>Need a tutor? WhatsApp <b>+65 9388 8700</b> · tutortrust.sg/contact</span></div>'

def weekly(subjects, who, tip):
    hh = round(96 / len(subjects), 1)
    rows = ''.join(f'<tr style="height:{hh}mm"><td class="s">{s}</td>' + ''.join('<td></td>' for _ in DAYS) + '</tr>' for s in subjects)
    return f'''<section class="pg">{head('Weekly Revision Planner', '2027', who)}
<div class="fields"><div><b>Name:</b></div><div><b>Week of:</b></div><div><b>Next test / exam:</b></div><div><b>Days to go:</b></div></div>
<table><tr><th style="width:30mm">Subject</th>{''.join(f'<th>{d}</th>' for d in DAYS)}</tr>{rows}</table>
<div class="row"><div class="box"><h3>🎯 This week's goals</h3>{'<div class="ln"></div>' * 4}</div>
<div class="box"><h3>✅ Done this week</h3>{''.join('<div class="ck"><i></i></div>' for _ in range(4))}</div>
<div class="box"><h3>🔁 Mistakes to fix (redo by Sunday)</h3>{'<div class="ln"></div>' * 4}</div></div>
<div class="tip"><b>Tip:</b> {tip}</div>{foot()}</section>'''

def term_overview(who):
    terms = ''.join(f'<div class="term"><h3>{t} <small>{d}</small></h3>' + ''.join(f'<div class="wk"><b>W{w}</b><span></span></div>' for w in range(1, 11)) + '</div>' for t, d in TERMS)
    return f'''<section class="pg">{head('Year Planner', '2027', who)}
<div class="fields"><div><b>Name:</b></div><div><b>Level:</b></div><div><b>My target for 2027:</b></div></div>
<div class="terms">{terms}</div>
<div class="tip"><b>Use it for:</b> test dates, project deadlines, CCA events and topics to revise. MOE 2027 term dates shown; check your school's calendar for test weeks. Holidays: 13 – 21 Mar, 29 May – 27 Jun, 4 – 12 Sep, from 20 Nov.</div>{foot()}</section>'''

def mistake_log(who):
    rows = ''.join('<tr>' + ''.join('<td></td>' for _ in range(6)) + '</tr>' for _ in range(12))
    return f'''<section class="pg ml">{head('Mistake Log', '', who)}
<table><tr><th style="width:24mm">Date</th><th style="width:30mm">Subject</th><th style="width:44mm">Topic / question</th><th>What went wrong</th><th>The right way</th><th style="width:22mm">Redone ✓</th></tr>{rows}</table>
<div class="tip"><b>Why it works:</b> most marks are lost on the same few mistakes. Write each one down, the correct method next to it, and redo the question a week later without looking.</div>{foot()}</section>'''

PLANNERS = [
    ('primary-revision-planner', 'Primary (P1 to P6)', ['English', 'Mother Tongue', 'Maths', 'Science', 'Reading', 'Other'],
     'P5 and P6: 30 to 40 minutes of focused work per subject a day is plenty. Do one timed practice paper a week in the last term before exams.'),
    ('secondary-revision-planner', 'Secondary (Sec 1 to Sec 5)', ['English', 'Mother Tongue', 'Maths / A-Math', 'Science 1', 'Science 2', 'Humanities', 'Other'],
     'Plan 2 to 3 short sessions a day. Review notes on the same day as the lesson, and practise past-year questions every weekend.'),
    ('jc-revision-planner', 'JC (A-Level)', ['H1 / GP', 'H2 subject 1', 'H2 subject 2', 'H2 subject 3', 'Project Work / H1', 'Tutorials due'],
     'Finish tutorials before the lesson, not after. Keep one evening a week for timed practice on the subject you find hardest.'),
]

def page(body):
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{body}</body></html>'

with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page()
    for slug, who, subj, tip in PLANNERS:
        body = weekly(subj, who, tip) + term_overview(who) + mistake_log(who)
        pg.set_content(page(body), wait_until='load')
        path = os.path.join(OUTD, f'{slug}-2027.pdf')
        pg.pdf(path=path, width='297mm', height='210mm', print_background=True, margin=dict(top='0', bottom='0', left='0', right='0'))
        subprocess.run(['pdftoppm', '-r', '50', '-png', '-f', '1', '-l', '1', '-singlefile', path, '/tmp/_pl'], check=True)
        im = Image.open('/tmp/_pl.png').convert('RGB'); im = im.resize((560, int(560 * im.height / im.width))); im.save(os.path.join(ROOT, 'images', f'{slug}-2027.webp'), quality=82)
        print(path, os.path.getsize(path) // 1024, 'KB')
    br.close()
