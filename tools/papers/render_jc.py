"""JC (A-Level) Maths practice paper renderer: python3 render_jc.py jc_h2_maths"""
import sys, os, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
import render as R
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

def marks(qs): return sum(p[2] for q in qs for p in q['parts'])

def cover(S, pp):
    total = marks(pp['qs'])
    sec = '' if not pp.get('split') else f'<li>Section A (Pure Mathematics) is worth {marks(pp["qs"][:pp["split"]])} marks and Section B (Probability and Statistics) is worth {marks(pp["qs"][pp["split"]:])} marks.</li>'
    return f'''<section class="cover">
<div class="top">{R.LOGO_IMG('17mm')}<div class="tag">Free practice paper by Tutor Trust SG<br><b>tutortrust.sg</b> · WhatsApp +65 9388 8700</div></div>
<h1>JC2 · A-Level Preliminary Practice</h1>
<h2>{S["name"]}</h2>
<h3>{pp["name"]} &nbsp;·&nbsp; {pp["title"]} &nbsp;·&nbsp; Set A</h3>
<div class="dur">{pp["dur"]} &nbsp;·&nbsp; {total} marks</div>
<div class="idbox"><div>NAME</div><div>CLASS</div><div>DATE</div></div>
<div class="instr"><b class="h">READ THESE INSTRUCTIONS FIRST</b><ul>
<li>Answer <b>all</b> questions. Write your answers on your own paper or in the spaces provided.</li>{sec}
<li>Give non-exact numerical answers correct to 3 significant figures, or 1 decimal place for angles in degrees, unless a different level of accuracy is specified.</li>
<li>You are expected to use an approved graphing calculator. Unsupported answers from a graphing calculator are allowed unless a question specifically states otherwise.</li>
<li>Where unsupported answers from a graphing calculator are not allowed, you are required to present the mathematical steps using mathematical notations and not calculator commands.</li>
<li>You are reminded of the need for clear presentation in your answers. The List of Formulae (MF27) may be used.</li>
<li>The number of marks is given in brackets [ ] at the end of each question or part question. The total number of marks for this paper is {total}.</li></ul></div>
<div class="bottom"><div class="marksbox">For marker’s use<div class="m">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ {total}</div></div>
<div class="promo">Written by <b>Tutor Trust SG</b> to follow the SEAB {S["name"]} syllabus and examination format. All questions are original. Answers are in the separate answer key.<br>
<b>Need an H2 Maths tutor?</b> Free matching with vetted home and online tutors: <b>tutortrust.sg</b> · WhatsApp <b>+65 9388 8700</b></div></div>
</section>'''

def papers_html(S):
    out = ''
    for k, pp in enumerate(S['papers']):
        out += ('<div class="newpaper"></div>' if k else '') + cover(S, pp)
        for i, q in enumerate(pp['qs']):
            if pp.get('split') is not None and i == 0: out += '<div class="sech">SECTION A: PURE MATHEMATICS <span>[40 marks]</span></div>'
            if pp.get('split') and i == pp['split']: out += '<div class="sech" style="break-before:page">SECTION B: PROBABILITY AND STATISTICS <span>[60 marks]</span></div>'
            out += R.q_html(i + 1, q)
        out += R.END.replace('If you scored below 30 out of 50', 'If you scored below 50%').replace('NOTESLINK', S['notes'])
    return out

def key_html(S):
    out = f'''<div class="akcover">{R.LOGO_IMG('14mm')}<div style="text-align:right"><h1>Answer Key</h1><p>JC2 {S["name"]} · Paper 1 and Paper 2 (Set A)</p></div></div>
<div class="note">M = method mark, A = accuracy mark, B = independent mark. Accept equivalent answers and correct alternative methods, including graphing calculator answers where unsupported answers are allowed.</div>'''
    for k, pp in enumerate(S['papers']):
        out += f'<h2 style="{"break-before:page" if k else ""}">{pp["name"]}: {pp["title"]}</h2><table><tr><th>Qn</th><th>Answer</th><th>Working / marking notes</th><th>Marks</th></tr>'
        for i, q in enumerate(pp['qs']):
            for lab, tx, mk, space, line, ans, work in q['parts']:
                out += f'<tr><td class="n">{i+1}{lab}</td><td class="a">{ans}</td><td class="w">{work}</td><td class="m">{mk}</td></tr>'
        out += f'<tr><td></td><td class="a">Total</td><td></td><td class="m"><b>{marks(pp["qs"])}</b></td></tr></table>'
    out += '<div class="endbox" style="margin-top:6mm"><b>Want a tutor to go through the mistakes?</b> Tutor Trust SG matches JC students with vetted 1-to-1 tutors at home or online. Matching is free for parents. <b>tutortrust.sg/contact</b> · WhatsApp <b>+65 9388 8700</b></div>'
    return out

CSS_X = '.sech{break-after:avoid;background:#1f3c88;color:#fff;font-weight:800;letter-spacing:.04em;padding:2mm 4mm;border-radius:2mm;margin:4mm 0 1mm;font-size:10.5pt}.sech span{font-weight:500;margin-left:3mm}'
def main(mod):
    S = importlib.import_module(mod).SET
    for pp, T in zip(S['papers'], S['topics']): assert len(pp['qs']) == len(T), (pp['name'], len(pp['qs']), len(T))
    assert [marks(pp['qs']) for pp in S['papers']] == [100, 100], [marks(pp['qs']) for pp in S['papers']]
    with sync_playwright() as pw:
        br = pw.chromium.launch(); pg = br.new_page()
        for kind, body, label in (('Practice Paper', papers_html(S), f'JC2 {S["name"]} · Practice Paper Set A'), ('Answer Key', key_html(S), f'JC2 {S["name"]} · Answer Key')):
            pg.set_content(R.page(body).replace('</style>', CSS_X + '</style>', 1), wait_until='load')
            path = f'{R.OUT}/{S["stem"]} {kind}.pdf'
            pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True, header_template=R.header(label), footer_template=R.footer(), margin=dict(top='21mm', bottom='17mm', left='17mm', right='15mm'))
            w = PdfWriter(clone_from=path); w.add_metadata({'/Title': f'JC2 {S["name"]} {kind} (Set A) - Tutor Trust SG', '/Author': 'Tutor Trust SG (tutortrust.sg)', '/Creator': 'Tutor Trust SG'}); w.write(path)
            print(path, len(PdfReader(path).pages), 'pages')
        br.close()

if __name__ == '__main__':
    main(sys.argv[1])
