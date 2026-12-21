import sys, os, base64, re
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter
import importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sets'))
OUT = 'out'
LOGO = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ttsg-logo.png')
ONLY = [a for a in sys.argv[2:]]   # optional slugs filter
SETS = importlib.import_module(sys.argv[1]).SETS if __name__ == '__main__' else []
os.makedirs(OUT, exist_ok=True)
NAVY, GOLD = '#1f3c88', '#f5b800'

if LOGO and os.path.exists(LOGO):
    mime = 'image/png' if LOGO.lower().endswith('png') else 'image/jpeg'
    uri = f'data:{mime};base64,' + base64.b64encode(open(LOGO, 'rb').read()).decode()
    LOGO_IMG = lambda h, extra='': f'<img src="{uri}" style="height:{h};width:auto;display:block;{extra}" alt="Tutor Trust SG">'
else:
    def LOGO_IMG(h, extra=''):
        return (f'<div style="display:flex;align-items:center;gap:.35em;height:{h};font-size:calc({h} * .42);{extra}">'
                f'<span style="display:inline-flex;align-items:center;justify-content:center;height:{h};width:{h};border-radius:22%;background:{NAVY};color:#fff;font-weight:800;font-family:Inter,sans-serif;font-size:calc({h} * .36);letter-spacing:-.02em">TTSG</span>'
                f'<span style="font-family:Inter,sans-serif;font-weight:800;color:{NAVY};line-height:1;white-space:nowrap">Tutor Trust SG</span></div>')

CSS = f'''
@page {{ size: A4; margin: 21mm 15mm 17mm 17mm; }}
* {{ box-sizing: border-box; }}
html, body {{ margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
body {{ font-family: Inter, "DejaVu Sans", sans-serif; font-size: 10.8pt; line-height: 1.45; color: #111; }}
i {{ font-family: "DejaVu Serif", serif; font-style: italic; }}
.wm {{ position: fixed; left: 0; right: 0; top: 0; bottom: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; z-index: 0; }}
.wm > div {{ transform: rotate(-30deg); opacity: .07; display:flex; flex-direction:column; align-items:center; gap: 6mm; }}
.wm .t {{ font-weight: 800; font-size: 22pt; text-align: center; line-height: 1.25; color: {NAVY}; letter-spacing: .08em; white-space: nowrap; }}
.content {{ position: relative; z-index: 1; }}
.fr {{ display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; margin: 0 .12em; line-height: 1.15; font-size: .95em; }}
.fr > span:first-child {{ border-bottom: 1px solid #111; padding: 0 .2em .05em; }}
.fr > span:last-child {{ padding: .05em .2em 0; }}
.ov {{ border-top: 1px solid #111; padding: 0 .1em; }}
.cover {{ height: 255mm; display: flex; flex-direction: column; break-after: page; }}
.cover .top {{ display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid {NAVY}; padding-bottom: 5mm; }}
.cover .tag {{ text-align: right; font-size: 9pt; color: #444; line-height: 1.5; }}
.cover h1 {{ font-size: 13pt; letter-spacing: .12em; text-transform: uppercase; margin: 9mm 0 2mm; color: #333; font-weight: 700; }}
.cover h2 {{ font-size: 26pt; margin: 0; color: {NAVY}; line-height: 1.1; }}
.cover h3 {{ font-size: 17pt; margin: 2mm 0 0; font-weight: 700; }}
.cover .dur {{ font-size: 11pt; margin-top: 2mm; color: #333; }}
.idbox {{ display: grid; grid-template-columns: 1fr 34mm 30mm; gap: 4mm; margin: 8mm 0 6mm; }}
.idbox div {{ border: 1.4px solid #111; border-radius: 2mm; padding: 2mm 3mm 7mm; font-size: 8.5pt; font-weight: 700; color: #444; }}
.instr {{ border: 1px solid #ccc; border-radius: 3mm; padding: 4mm 6mm; font-size: 9.8pt; }}
.instr b.h {{ display: block; letter-spacing: .08em; margin-bottom: 1.5mm; }}
.instr ul {{ margin: 0; padding-left: 5mm; }} .instr li {{ margin: .8mm 0; }}
.cover .bottom {{ margin-top: auto; display: flex; gap: 6mm; align-items: stretch; }}
.marksbox {{ border: 1.6px solid #111; border-radius: 3mm; width: 52mm; padding: 3mm; text-align: center; font-size: 9pt; }}
.marksbox .m {{ font-size: 24pt; font-weight: 800; margin-top: 6mm; }}
.promo {{ flex: 1; background: #f2f6fc; border-left: 4px solid {NAVY}; border-radius: 3mm; padding: 3.5mm 5mm; font-size: 9.2pt; line-height: 1.5; }}
.promo b {{ color: {NAVY}; }}
.q {{ display: flex; gap: 3mm; padding: 3mm 0 2mm; border-bottom: 1px solid #e3e3e3; break-inside: avoid; }}
.q.long {{ break-inside: auto; }}
.qn {{ font-weight: 800; width: 8mm; flex: none; font-size: 11.5pt; }}
.qb {{ flex: 1; min-width: 0; }}
.stem {{ margin: 0 0 1.5mm; }}
.row {{ display: flex; gap: 2mm; margin-top: 1.5mm; }}
.row .pl {{ width: 8mm; flex: none; }}
.row .tx {{ flex: 1; }}
.mk {{ flex: none; font-weight: 600; white-space: nowrap; padding-left: 3mm; }}
.stem .mk {{ float: right; }}
.ws {{ }}
.al {{ text-align: right; margin: 1mm 0 2mm; line-height: 2.1; }}
.al .lab {{ font-weight: 700; margin-right: 2mm; }}
.bl {{ display: inline-block; width: 36mm; border-bottom: 1px solid #111; height: 1.1em; vertical-align: baseline; }}
.figwrap {{ text-align: center; margin: 2mm 0; }}
.figwrap svg {{ max-width: 100%; height: auto; }}
.figwrap svg.grid {{ height: auto; }}
table.vt {{ border-collapse: collapse; margin: 2mm 0 0; }} table.vt td {{ border: 1px solid #111; padding: 1mm 4mm; text-align: center; min-width: 11mm; }}
table.plans {{ border-collapse: collapse; margin: 1.5mm 0; width: 100%; font-size: 10pt; }} table.plans th, table.plans td {{ border: 1px solid #999; padding: 1.5mm 3mm; text-align: left; }} table.plans th {{ width: 20mm; background: #f2f6fc; }}
/* */ .endwrap {{ break-inside: avoid; display: block; }} .endp {{ break-after: avoid; text-align: center; font-weight: 800; letter-spacing: .15em; margin: 8mm 0 4mm; }}
.endbox {{ border: 1px solid #ccd6ea; background: #f7f9fd; border-radius: 3mm; padding: 4mm 6mm; font-size: 9.6pt; break-inside: avoid; }}
.endbox b {{ color: {NAVY}; }}
.newpaper {{ break-before: page; }}
/* answer key */
.ak h2 {{ font-size: 15pt; color: {NAVY}; margin: 2mm 0 3mm; border-bottom: 2px solid {NAVY}; padding-bottom: 1.5mm; }}
.ak table {{ width: 100%; border-collapse: collapse; font-size: 9.6pt; }}
.ak th {{ background: {NAVY}; color: #fff; text-align: left; padding: 1.6mm 2mm; font-size: 8.6pt; }}
.ak td {{ border-bottom: 1px solid #e1e1e1; padding: 1.6mm 2mm; vertical-align: top; }}
.ak tr {{ break-inside: avoid; }}
.ak td.n {{ font-weight: 800; width: 12mm; }} .ak td.a {{ font-weight: 700; width: 56mm; }} .ak td.m {{ width: 10mm; text-align: center; }}
.ak td.w {{ color: #333; }}
.ak .fig {{ break-inside: avoid; text-align: center; margin: 2mm 0 4mm; }}
.ak .fig svg {{ max-width: 100%; height: auto; }}
.ak .figcap {{ font-size: 9pt; font-weight: 700; color: {NAVY}; }}
.akcover {{ display:flex; justify-content: space-between; align-items: center; border-bottom: 3px solid {NAVY}; padding-bottom: 4mm; margin-bottom: 4mm; }}
.akcover h1 {{ margin: 0; font-size: 18pt; color: {NAVY}; }} .akcover p {{ margin: 1mm 0 0; font-size: 9.5pt; color: #444; }}
.note {{ font-size: 9pt; color: #444; background: #f7f9fd; border-radius: 2mm; padding: 2.5mm 4mm; margin-bottom: 4mm; }}
'''

def blanks(s):
    return s.replace('______', '<span class="bl"></span>')

def q_html(i, q):
    parts = q['parts']
    single = len(parts) == 1 and parts[0][0] == '' and parts[0][1] == ''
    h = f'<div class="q"><div class="qn">{i}</div><div class="qb">'
    if q['text']:
        mk = f'<span class="mk">[{parts[0][2]}]</span>' if single else ''
        h += f'<div class="stem">{mk}{q["text"]}</div>'
    fig = f'<div class="figwrap">{q["fig"]}</div>' if q['fig'] else ''
    if fig and q.get('figat') is None: h += fig
    deferred = ''
    for k, (lab, tx, mk, space, line, ans, work) in enumerate(parts):
        if not single:
            h += f'<div class="row"><span class="pl">{lab}</span><span class="tx">{tx}</span><span class="mk">[{mk}]</span></div>'
        if space: h += f'<div class="ws" style="height:{space}mm"></div>'
        if line is not None:
            al = f'<div class="al"><span class="lab">Answer {lab}</span>{blanks(line)}</div>'
            if space: h += al
            else: deferred += al
        if fig and q.get('figat') == k: h += fig
    return h + deferred + '</div></div>'

def cover(cfg, pp, note=''):
    level = cfg['g']; pname = pp['name']; total = pp['marks']
    calc = 'You may use an approved scientific calculator.'
    acc = ('If the degree of accuracy is not specified in the question, and if the answer is not exact, give the answer to three significant figures. Give answers in degrees to one decimal place.' if cfg['acc'] else
           'If the answer is not exact, give the answer to two decimal places unless the question says otherwise.')
    return f'''<section class="cover">
<div class="top">{LOGO_IMG('17mm')}<div class="tag">Free practice paper by Tutor Trust SG<br><b>tutortrust.sg</b> · WhatsApp +65 9388 8700</div></div>
<h1>Secondary {cfg['word']} · {cfg['exam']}</h1>
<h2>{cfg["name"]}</h2>
<h3>{pname} &nbsp;·&nbsp; Set A</h3>
<div class="dur">{pp["dur"]} &nbsp;·&nbsp; {total} marks{note}</div>
<div class="idbox"><div>NAME</div><div>CLASS</div><div>DATE</div></div>
<div class="instr"><b class="h">READ THESE INSTRUCTIONS FIRST</b><ul>
<li>Write your name, class and the date in the boxes above.</li>
<li>Write in dark blue or black pen. You may use an HB pencil for any diagrams or graphs.</li>
<li>Answer <b>all</b> questions in the spaces provided.</li>
<li>If working is needed for any question it must be shown with the answer. Omission of essential working will result in loss of marks.</li>
<li>{calc}</li>
<li>{acc}</li>
<li>For π, use either your calculator value or 3.142, unless the question requires the answer in terms of π.</li>
<li>The number of marks is given in brackets [ ] at the end of each question or part question.</li>
<li>The total number of marks for this paper is {total}.</li></ul></div>
<div class="bottom"><div class="marksbox">For marker’s use<div class="m">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ {total}</div></div>
<div class="promo">Written by <b>Tutor Trust SG</b> to follow the MOE {cfg['name'].split(' (')[0]} syllabus at {level} level for Secondary {cfg['sec']} and the format of {cfg['fmt'] or 'recent school end-of-year exams'}. Answers are in the separate answer key.<br>
<b>Need a Maths tutor?</b> Free matching with vetted home and online tutors: <b>tutortrust.sg</b> · WhatsApp <b>+65 9388 8700</b></div></div>
</section>'''

END = '''<div class="endwrap"><div class="endp">— END OF PAPER —</div><div class="endbox"><b>How did you do?</b> Mark your work with the Tutor Trust SG answer key. If you scored below 30 out of 50, or kept losing marks on the same topic, a few weeks of focused 1-to-1 help can make a big difference before the next exam.<br>
Free notes for every topic: <b>tutortrust.sg/resources/NOTESLINK</b> &nbsp;·&nbsp; Request a tutor: <b>tutortrust.sg/contact</b> &nbsp;·&nbsp; WhatsApp <b>+65 9388 8700</b></div></div>'''

def wm():
    return f'<div class="wm"><div>{LOGO_IMG("30mm")}<div class="t">TUTOR TRUST SG<br>tutortrust.sg</div></div></div>'

def page(body):
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{wm()}<div class="content">{body}</div></body></html>'

def header(label):
    return (f'<div style="width:100%;padding:0 15mm 0 17mm;display:flex;justify-content:space-between;align-items:center;font-family:Inter,sans-serif;font-size:8px;color:#555;-webkit-print-color-adjust:exact">'
            f'{LOGO_IMG("10mm")}<span>{label}</span></div>')
def footer():
    return ('<div style="width:100%;padding:0 15mm 0 17mm;display:flex;justify-content:space-between;font-family:Inter,sans-serif;font-size:7.5px;color:#666">'
            '<span>© 2026 Tutor Trust SG · tutortrust.sg · Free to print for personal practice. Not for resale.</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>')

def papers_html(cfg):
    out = ''
    for k, pp in enumerate(cfg['papers']):
        qs = pp['qs']
        note = ' &nbsp;·&nbsp; <b>Print at 100% (actual size)</b>' if any('Print this page' in q['text'] for q in qs) else ''
        out += ('<div class="newpaper"></div>' if k else '') + cover(cfg, pp, note=note)
        out += ''.join(q_html(i+1, q) for i, q in enumerate(qs)) + END.replace('NOTESLINK', cfg['notes'])
    return out

def key_html(cfg):
    out = f'''<div class="akcover">{LOGO_IMG('14mm')}<div style="text-align:right"><h1>Answer Key</h1><p>Secondary {cfg["sec"]} {cfg["name"]} · {" and ".join(p["name"] for p in cfg["papers"])} (Set A)</p></div></div>
<div class="note">M = method mark, A = accuracy mark, B = independent mark. Accept equivalent answers and correct alternative methods. Answers that are not exact are given to 3 significant figures unless the question says otherwise.</div>'''
    for k, pp in enumerate(cfg['papers']):
        pname, qs = pp['name'], pp['qs']
        out += f'<h2 style="{"break-before:page" if k else ""}">{pname}</h2><table><tr><th>Qn</th><th>Answer</th><th>Working / marking notes</th><th>Marks</th></tr>'
        figs = []
        for i, q in enumerate(qs):
            for lab, tx, mk, space, line, ans, work in q['parts']:
                out += f'<tr><td class="n">{i+1}{lab}</td><td class="a">{ans}</td><td class="w">{work}</td><td class="m">{mk}</td></tr>'
            if q.get('ansfig'): figs.append((i+1, q['ansfig']))
        out += f'<tr><td></td><td class="a">Total</td><td></td><td class="m"><b>{sum(p[2] for q in qs for p in q["parts"])}</b></td></tr></table>'
        for n, f in figs:
            out += f'<div class="fig"><div class="figcap">{pname}, Question {n}: model answer</div>{f}</div>'
    out += '<div class="endbox" style="margin-top:6mm"><b>Want a tutor to go through the mistakes?</b> Tutor Trust SG matches secondary students with vetted 1-to-1 Maths tutors at home or online. Matching is free for parents. <b>tutortrust.sg/contact</b> · WhatsApp <b>+65 9388 8700</b></div>'
    return out

def main():
    os.makedirs(OUT, exist_ok=True)
    with sync_playwright() as p:
        br = p.chromium.launch()
        pg = br.new_page()
        for cfg in SETS:
            if ONLY and cfg['slug'] not in ONLY: continue
            for kind, body, label in (('Practice Paper', papers_html(cfg), f'Secondary {cfg["sec"]} {cfg["name"]} · Practice Paper Set A'),
                                      ('Answer Key', key_html(cfg), f'Secondary {cfg["sec"]} {cfg["name"]} · Answer Key')):
                html = page(body)
                pg.set_content(html, wait_until='load')
                path = f'{OUT}/{cfg["stem"]} {kind}.pdf'
                pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True,
                       header_template=header(label), footer_template=footer(),
                       margin=dict(top='21mm', bottom='17mm', left='17mm', right='15mm'))
                w = PdfWriter(clone_from=path)
                w.add_metadata({'/Title': f'Secondary {cfg["sec"]} {cfg["name"]} {kind} (Set A) - Tutor Trust SG', '/Author': 'Tutor Trust SG (tutortrust.sg)', '/Subject': f'Sec {cfg["sec"]} {cfg["g"]} {cfg["subj"]} practice', '/Creator': 'Tutor Trust SG'})
                w.write(path)
                print(path, len(PdfReader(path).pages), 'pages', [pp['marks'] for pp in cfg['papers']])
        br.close()

if __name__ == '__main__':
    main()
