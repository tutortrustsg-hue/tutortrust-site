"""JC H2 Economics (9570) practice paper: python3 render_econ.py jc_h2_econs"""
import sys, os, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
import render as R
from render_en import CSS_EN, lines
from render_gp import cover as gp_cover
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

def cover(title, dur, marks, ins):
    return gp_cover(title, dur, marks, ins).replace('General Paper (8881)', 'H2 Economics (9570)').replace('Need a GP tutor?', 'Need an Economics tutor?').replace('SEAB General Paper (8881) syllabus', 'SEAB H2 Economics (9570) syllabus')
END = R.END.replace('If you scored below 30 out of 50', 'If you scored below 50%').replace('NOTESLINK', 'jc2-economics')

def paper1(S):
    h = cover('Paper 1 · Case Studies', '2 hours 30 minutes', 60, ['Answer <b>all</b> questions in both case studies.', 'You may use a calculator.', 'Each case study carries 30 marks.', 'The number of marks is given in brackets [ ] at the end of each question or part question.'])
    for k, cs in enumerate(S['CS']):
        h += f'<div class="sech" style="break-before:page">{cs["title"]}</div>' + S['NOTE']
        for d in cs['data']:
            h += d if isinstance(d, str) else f'<div class="stim"><h4>{d[0]}</h4><p style="margin:0;text-align:justify;line-height:1.55">{d[1]}</p></div>'
        h += '<div class="sec-i" style="margin-top:3mm;font-weight:700;font-style:normal">Questions</div>'
        for q in cs['qs']:
            h += f'<div style="break-inside:avoid"><div class="q2"><span class="tx">{q["t"]}</span><span class="mk">[{q["m"]}]</span></div>{lines(q["l"])}</div>'
    return h + END

def paper2(S):
    h = cover('Paper 2 · Essays', '2 hours 30 minutes', 75, ['Answer <b>three</b> questions.', 'Answer at least <b>one</b> question from Section A and at least <b>one</b> from Section B.', 'Each question carries 25 marks.', 'You may use a calculator.'])
    for sec, lab in (('A', 'Section A (Microeconomics)'), ('B', 'Section B (Macroeconomics)')):
        h += f'<div class="sech"{" style=\"break-before:page\"" if sec == "A" else ""}>{lab}</div><ol class="topics" start="{1 if sec == "A" else 4}" style="line-height:1.7">' + ''.join(f'<li style="margin-bottom:4mm">{q}</li>' for s, q, _ in S['ESSAYS'] if s == sec) + '</ol>'
    return h + END

def key(S):
    o = f'''<div class="akcover">{R.LOGO_IMG('14mm')}<div style="text-align:right"><h1>Answer Key and Marking Guide</h1><p>JC H2 Economics (9570) · Paper 1 and Paper 2 (Set A)</p></div></div>
<div class="note">Suggested answers and marking points. Credit other valid economic reasoning. Diagrams must be correctly labelled to earn marks.</div>'''
    for cs in S['CS']:
        o += f'<h2>{cs["title"]}</h2><table><tr><th>Qn</th><th>Suggested answer / marking points</th><th>Marks</th></tr>'
        for q in cs['qs']:
            o += f'<tr><td class="n">{__import__("re").match(r"(\([a-z]\)(\([ivx]+\))?)", q["t"]).group(1)}</td><td class="w">{q.get("guide") if q["a"] == "essay" else q["a"]}</td><td class="m">{q["m"]}</td></tr>'
        o += f'<tr><td></td><td class="a">Total</td><td class="m"><b>{sum(q["m"] for q in cs["qs"])}</b></td></tr></table>'
    o += '<h2 style="break-before:page">Paper 2: Essay outlines</h2><div class="note">Part (a), 10 marks: L1 (1–4) descriptive, L2 (5–7) some analysis, L3 (8–10) thorough, well-explained analysis. Part (b), 15 marks: L1 (1–5), L2 (6–9), L3 (10–12) for analysis, plus up to 3 marks for evaluation (a reasoned, supported judgement).</div><table><tr><th>Qn</th><th>Points a strong answer covers</th></tr>'
    for i, (s, q, g) in enumerate(S['ESSAYS'], 1):
        o += f'<tr><td class="n">{i}</td><td class="w">{g}</td></tr>'
    o += '</table><div class="endbox" style="margin-top:6mm"><b>Want an Economics tutor to mark your essays?</b> Tutor Trust SG matches JC students with vetted 1-to-1 tutors at home or online. Matching is free for parents. <b>tutortrust.sg/contact</b> · WhatsApp <b>+65 9388 8700</b></div>'
    return o

CSS_X = '.sech{break-after:avoid;background:#1f3c88;color:#fff;font-weight:800;padding:2mm 4mm;border-radius:2mm;margin:4mm 0 2mm;font-size:10.5pt}.q2 .tx{font-weight:500}'
def main(mod):
    S = importlib.import_module(mod).SET
    assert [sum(q['m'] for q in cs['qs']) for cs in S['CS']] == [30, 30]
    with sync_playwright() as pw:
        br = pw.chromium.launch(); pg = br.new_page()
        for kind, body, label in (('Practice Paper', paper1(S) + '<div class="newpaper"></div>' + paper2(S), 'JC H2 Economics (9570) · Practice Paper Set A'), ('Answer Key', key(S), 'JC H2 Economics (9570) · Answer Key')):
            pg.set_content(R.page(body).replace('</style>', CSS_EN + CSS_X + '</style>', 1), wait_until='load')
            path = f'{R.OUT}/{S["stem"]} {kind}.pdf'
            pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True, header_template=R.header(label), footer_template=R.footer(), margin=dict(top='21mm', bottom='17mm', left='17mm', right='15mm'))
            w = PdfWriter(clone_from=path); w.add_metadata({'/Title': f'JC H2 Economics (9570) {kind} (Set A) - Tutor Trust SG', '/Author': 'Tutor Trust SG (tutortrust.sg)', '/Creator': 'Tutor Trust SG'}); w.write(path)
            print(path, len(PdfReader(path).pages), 'pages')
        br.close()

if __name__ == '__main__':
    main(sys.argv[1])
