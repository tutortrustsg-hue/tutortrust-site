"""JC General Paper (8881) practice paper: python3 render_gp.py jc_gp"""
import sys, os, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
import render as R
from render_en import CSS_EN, lines
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

def cover(title, dur, marks, ins):
    return f'''<section class="cover">
<div class="top">{R.LOGO_IMG('17mm')}<div class="tag">Free practice paper by Tutor Trust SG<br><b>tutortrust.sg</b> · WhatsApp +65 9388 8700</div></div>
<h1>JC · A-Level Preliminary Practice</h1><h2>General Paper (8881)</h2><h3>{title} &nbsp;·&nbsp; Set A</h3>
<div class="dur">{dur} &nbsp;·&nbsp; {marks} marks</div>
<div class="idbox"><div>NAME</div><div>CLASS</div><div>DATE</div></div>
<div class="instr"><b class="h">READ THESE INSTRUCTIONS FIRST</b><ul>{''.join(f'<li>{x}</li>' for x in ins)}</ul></div>
<div class="bottom"><div class="marksbox">For marker’s use<div class="m">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ {marks}</div></div>
<div class="promo">Written by <b>Tutor Trust SG</b> to follow the SEAB General Paper (8881) syllabus and examination format. All questions and passages are original. Marking guides are in the separate answer key.<br>
<b>Need a GP tutor?</b> Free matching with vetted home and online tutors: <b>tutortrust.sg</b> · WhatsApp <b>+65 9388 8700</b></div></div></section>'''
END = R.END.replace('If you scored below 30 out of 50', 'If you scored below 25 out of 50').replace('NOTESLINK', 'general-paper')

def passage(n, title, paras):
    return f'<div class="passage" style="break-inside:auto"><h4>Passage {n}: {title}</h4>' + ''.join(f'<p><span class="pn">{i}</span>{t}</p>' for i, t in enumerate(paras, 1)) + '</div>'

def paper1(S):
    h = cover('Paper 1 · Essay', '1 hour 30 minutes', 50, ['Answer <b>one</b> question.', 'Write your essay on your own writing paper.', 'Note that 20 of the 50 marks are for your use of English.', 'The number of marks for this paper is 50.'])
    h += '<div class="sech" style="break-before:page">Answer one question. Your essay should be between 500 and 800 words long.</div><ol class="topics" style="font-size:11.5pt;line-height:1.7">' + ''.join(f'<li>{q}</li>' for q, _ in S['ESSAYS']) + '</ol>'
    return h + END

def paper2(S):
    h = cover('Paper 2 · Comprehension', '1 hour 30 minutes', 50, ['Read the three passages and answer <b>all</b> the questions.', 'Note that 15 marks are for the quality and accuracy of your use of English in the summary and the application question.', 'Use your own words as far as possible where the question asks you to.', 'The number of marks is given in brackets [ ] at the end of each question.'])
    h += '<div style="break-before:page"></div>' + ''.join(passage(i, t, p) for i, (t, p) in enumerate(S['passages'], 1))
    h += '<div class="sech" style="break-before:page">Questions</div>'
    last = None
    for i, q in enumerate(S['QS'], 1):
        lab = {'1': 'Passage 1', '2': 'Passage 2', '1+3': 'Passages 1 and 3', '2+3': 'Passages 2 and 3', 'app': 'All passages'}[q['p']]
        if lab != last: h += f'<div class="sec-i" style="margin-top:3mm;font-weight:700;font-style:normal">{lab}</div>'; last = lab
        h += f'<div style="break-inside:avoid"><div class="q2"><span class="qn">{i}</span><span class="tx">{q["t"]}</span><span class="mk">[{q["m"]}]</span></div>{lines(q["l"])}</div>'
    return h + END

def key(S):
    o = f'''<div class="akcover">{R.LOGO_IMG('14mm')}<div style="text-align:right"><h1>Answer Key and Marking Guide</h1><p>JC General Paper (8881) · Paper 1 and Paper 2 (Set A)</p></div></div>
<div class="note">Suggested answers. Accept other answers that show the same understanding. Where a question asks for your own words, lifted phrases should not be credited.</div>'''
    o += '<h2>Paper 1: Essay planning notes</h2><div class="note">Marked out of 50: content 30 (relevance, depth of argument, range and quality of examples, balance) and language 20 (clarity, organisation, accuracy and range).</div><table><tr><th>Qn</th><th>What a strong answer does</th></tr>' + ''.join(f'<tr><td class="n">{i}</td><td class="w">{g}</td></tr>' for i, (_, g) in enumerate(S['ESSAYS'], 1)) + '</table>'
    o += '<h2 style="break-before:page">Paper 2: Comprehension</h2><table><tr><th>Qn</th><th>Suggested answer</th><th>Marks</th></tr>'
    for i, q in enumerate(S['QS'], 1):
        if q['a'] == 'summary':
            a = '<b>Content points</b> (1 mark each, maximum 8):<ol>' + ''.join(f'<li>{p}</li>' for p in S['SUMMARY_POINTS']) + f'</ol><b>Model summary:</b> <i>{S["SUMMARY_MODEL"]}</i>'
        elif q['a'] == 'app':
            a = ''.join(f'<p style="margin:0 0 2mm">{g}</p>' for g in S['APP_GUIDE'])
        else: a = q['a']
        o += f'<tr><td class="n">{i}</td><td class="w">{a}</td><td class="m">{q["m"]}</td></tr>'
    o += '<tr><td></td><td class="w"><b>Language</b> (summary and application question)</td><td class="m">15</td></tr><tr><td></td><td class="a">Total</td><td class="m"><b>50</b></td></tr></table>'
    o += '<div class="endbox" style="margin-top:6mm"><b>Want a tutor to mark your essays?</b> Tutor Trust SG matches JC students with vetted 1-to-1 GP tutors at home or online. Matching is free for parents. <b>tutortrust.sg/contact</b> · WhatsApp <b>+65 9388 8700</b></div>'
    return o

CSS_X = '.sech{break-after:avoid;background:#1f3c88;color:#fff;font-weight:800;padding:2mm 4mm;border-radius:2mm;margin:4mm 0 2mm;font-size:10.5pt}'
def main(mod):
    S = importlib.import_module(mod).SET
    assert sum(q['m'] for q in S['QS']) == 35
    with sync_playwright() as pw:
        br = pw.chromium.launch(); pg = br.new_page()
        for kind, body, label in (('Practice Paper', paper1(S) + '<div class="newpaper"></div>' + paper2(S), 'JC General Paper (8881) · Practice Paper Set A'), ('Answer Key', key(S), 'JC General Paper (8881) · Answer Key')):
            pg.set_content(R.page(body).replace('</style>', CSS_EN + CSS_X + '</style>', 1), wait_until='load')
            path = f'{R.OUT}/{S["stem"]} {kind}.pdf'
            pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True, header_template=R.header(label), footer_template=R.footer(), margin=dict(top='21mm', bottom='17mm', left='17mm', right='15mm'))
            w = PdfWriter(clone_from=path); w.add_metadata({'/Title': f'JC General Paper (8881) {kind} (Set A) - Tutor Trust SG', '/Author': 'Tutor Trust SG (tutortrust.sg)', '/Creator': 'Tutor Trust SG'}); w.write(path)
            print(path, len(PdfReader(path).pages), 'pages')
        br.close()

if __name__ == '__main__':
    main(sys.argv[1])
