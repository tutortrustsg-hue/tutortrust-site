"""PSLE English practice paper (Paper 1 Writing + Paper 2 Language Use and Comprehension).
python3 render_psle_en.py psle_english  -> out/TTSG P6 PSLE English Practice Paper.pdf / Answer Key.pdf"""
import sys, os, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
import render as R
from render_psle import CSS_P, mcq_html
from render_en import CSS_EN, lines, passage
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

CSS_X = '''
.pics{display:flex;gap:4mm;justify-content:center;margin:3mm 0}.pics figure{margin:0;text-align:center;border:1px solid #bbb;border-radius:2mm;padding:2mm}
.pics figcaption{font-size:9pt;color:#444;margin-top:1mm}
.box{border:1.4px solid #111;border-radius:2mm;padding:2.5mm 4mm;margin:2mm 0 3mm;display:grid;grid-template-columns:repeat(5,1fr);gap:1.5mm 3mm;font-size:10.5pt}
.box span b{display:inline-block;width:6mm}
.clz{font-family:"DejaVu Serif",Georgia,serif;font-size:10.6pt;line-height:2.05;text-align:justify;margin:2mm 0}
.ansgrid{display:grid;grid-template-columns:repeat(5,1fr);gap:2mm 4mm;margin:2mm 0 3mm;font-size:10pt}.ansgrid div{border-bottom:1px solid #777;padding:3mm 0 .5mm}
.ed u{text-decoration:underline;text-decoration-thickness:1.4px;font-weight:600}.ed sup{font-family:Inter,sans-serif;font-weight:800;font-size:8pt;margin-left:.5mm}
.syn{margin:3mm 0;break-inside:avoid}.syn .s{margin:0 0 1.5mm}.syn .fill{display:flex;gap:2mm;align-items:flex-end;margin-left:11mm}.syn .fill i{flex:1;border-bottom:1px solid #111;height:7mm}
.syn .fill2{margin:2mm 0 0 11mm;border-bottom:1px solid #111;height:7mm}
'''

def cover(S, name, title, dur, marks, ins):
    return f'''<section class="cover">
<div class="top">{R.LOGO_IMG('17mm')}<div class="tag">Free practice paper by Tutor Trust SG<br><b>tutortrust.sg</b> · WhatsApp +65 9388 8700</div></div>
<h1>{S.get('lvl', 'Primary 6')} · {S['exam']}</h1>
<h2>{S["name"]}</h2>
<h3>{name} &nbsp;·&nbsp; {title}</h3>
<div class="dur">{dur} &nbsp;·&nbsp; {marks} marks &nbsp;·&nbsp; Set A</div>
<div class="idbox"><div>NAME</div><div>CLASS</div><div>DATE</div></div>
<div class="instr"><b class="h">INSTRUCTIONS TO CANDIDATES</b><ul>{''.join(f'<li>{x}</li>' for x in ins)}</ul></div>
<div class="bottom"><div class="marksbox">For marker’s use<div class="m">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ {marks}</div></div>
<div class="promo">Written by <b>Tutor Trust SG</b> to follow the MOE English Language Syllabus 2020 and {S.get('fmtline', 'the PSLE Standard English Language format examined from 2025')}. All passages, pictures and questions are original. Answers are in the separate answer key.<br>
<b>Need a {S.get('tutorword', 'PSLE English')} tutor?</b> Free matching with vetted home and online tutors: <b>tutortrust.sg</b> · WhatsApp <b>+65 9388 8700</b></div></div>
</section>'''

def sech(t, note='', newpage=False):
    return f'<div class="sech"{" style=\"break-before:page\"" if newpage else ""}>{t}<span>{note}</span></div>'

END = R.END.replace('If you scored below 30 out of 50', 'If you scored below 60%')

def paper1(S):
    sw, cw = S['sw'], S['cw']
    h = cover(S, 'Paper 1', 'Writing', '1 hour 10 minutes', 50, [
        'Write your name, class and the date in the boxes above.', 'This paper has two parts. Answer <b>both</b> Situational Writing and Continuous Writing.',
        'Write your answers on your own writing paper.', 'Situational Writing is worth 14 marks and Continuous Writing is worth 36 marks.',
        'You are advised to spend about 20 minutes on Situational Writing and 50 minutes on Continuous Writing.'])
    h += sech('SITUATIONAL WRITING', '[14 marks]')
    h += f'<div class="sec-i">Study the poster and the notes below carefully before you write.</div><div class="vt">{sw["poster"]}</div><div class="stim">{sw["notes"]}</div><div class="task">{sw["task"]}</div>'
    h += sech('CONTINUOUS WRITING', '[36 marks]', True)
    h += f'<p style="font-size:11.5pt;margin:2mm 0 1mm">{cw["topic"]}</p><div class="pics">' + ''.join(f'<figure>{S["pic"](k)}<figcaption>Picture {i}: {c}</figcaption></figure>' for i, (k, c) in enumerate(cw['pics'], 1)) + '</div>'
    h += f'<div class="task">{cw["note"]}</div><div class="writehere">Your composition will be marked for content (18 marks) and for language (18 marks). Plan your composition before you start writing, and write at least {S.get('minwords', 150)} words.</div>'
    return h + END.replace('NOTESLINK', S['notes'])

def paper2(S):
    h = cover(S, 'Paper 2', 'Language Use and Comprehension', '1 hour 50 minutes', 90, [
        'Write your name, class and the date in the boxes above.', 'Answer <b>all</b> questions.',
        'Booklet A (Questions 1 to 25): for each question, four options are given. Choose the correct answer and write its number (1, 2, 3 or 4) in the brackets provided.',
        'Booklet B (Questions 26 to 75): write your answers in the spaces provided.',
        'The number of marks is shown in brackets [ ] at the end of each section or question. The total number of marks for this paper is 90.'])
    n = 0
    h += sech('BOOKLET A', '25 marks')
    h += '<div class="sec-i">Grammar (Questions 1 to 10). Choose the correct answer. [10 marks]</div>'
    for q in S['grammar']: n += 1; h += mcq_html(n, q)
    h += '<div class="sec-i" style="margin-top:4mm">Vocabulary (Questions 11 to 15). Choose the word that best completes each sentence. [5 marks]</div>'
    for q in S['vocab']: n += 1; h += mcq_html(n, q)
    h += f'<div class="sec-i" style="margin-top:4mm;break-before:page">Vocabulary Cloze (Questions 16 to 20). Read the passage. For each blank, choose the most suitable word. [5 marks]</div><div class="clz">{S["vcloze_text"]}</div>'
    for q in S['vcloze']:
        n += 1; q = dict(q); q['t'] = f'Blank {q["t"]}'; h += mcq_html(n, q)
    h += '<div class="sec-i" style="margin-top:4mm;break-before:page">Visual Text Comprehension (Questions 21 to 25). Study Text 1 and Text 2, then answer the questions. [5 marks]</div>'
    h += f'<div class="vt"><div style="font-weight:800;text-align:left;margin-bottom:1mm">Text 1</div>{S["vt1"]}</div>{S["vt2"]}'
    for q in S['vt']: n += 1; h += mcq_html(n, q)
    # Booklet B
    h += sech('BOOKLET B', '65 marks', True)
    h += '<div class="sec-i">Grammar Cloze (Questions 26 to 35). Fill in each blank with a suitable word from the box. Each word can be used only <b>once</b>. Write the word in the answer space. [10 marks]</div>'
    h += '<div class="box">' + ''.join(f'<span>{w}</span>' for w in S['gc_box']) + '</div>' + f'<div class="clz">{S["gc_text"]}</div>'
    h += '<div class="ansgrid">' + ''.join(f'<div>({k})</div>' for k in range(26, 36)) + '</div>'
    h += '<div class="sec-i" style="margin-top:4mm">Editing for Spelling and Grammar (Questions 36 to 45). Each underlined word is either wrongly spelt or grammatically incorrect. Write the correct word in the answer space. [10 marks]</div>'
    k = 35; txt = ''
    for a, w, b in S['ed']:
        if a: txt += a + ' '
        if w: k += 1; txt += f'<u>{w}</u><sup>({k})</sup> '
        if b: txt += b + ' '
    h += f'<div class="clz ed">{txt}</div><div class="ansgrid">' + ''.join(f'<div>({k})</div>' for k in range(36, 46)) + '</div>'
    h += f'<div class="sec-i" style="margin-top:4mm;break-before:page">Comprehension Cloze (Questions 46 to 60). Fill in each blank with <b>one</b> suitable word. [15 marks]</div><div class="clz">{S["cc_text"]}</div>'
    h += '<div class="ansgrid">' + ''.join(f'<div>({k})</div>' for k in range(46, 61)) + '</div>'
    h += '<div class="sec-i" style="margin-top:4mm;break-before:page">Synthesis and Transformation (Questions 61 to 65). Rewrite the given sentence(s) using the word(s) provided. Your answer must be one sentence. The meaning must stay the same. [10 marks]</div>'
    for i, (s, start, end, _) in enumerate(S['syn'], 61):
        fill = f'<div class="fill"><span>{start}</span><i></i>' + (f'<span>{end}</span>' if end else '') + '</div><div class="fill2"></div>'
        h += f'<div class="syn"><div class="q2"><span class="qn">{i}</span><span class="tx">{s}</span><span class="mk">[2]</span></div>{fill}</div>'
    h += f'<div class="sec-i" style="margin-top:4mm;break-before:page">Comprehension OE (Questions 66 to 75). Read the passage and answer the questions that follow. [20 marks]</div>' + passage(S['comp_title'], S['comp'])
    for i, q in enumerate(S['oe'], 66):
        h += f'<div style="break-inside:avoid"><div class="q2"><span class="qn">{i}</span><span class="tx">{q["t"]}</span><span class="mk">[{q["m"]}]</span></div>{lines(q["l"])}</div>'
    return h + END.replace('NOTESLINK', S['notes'])

def key(S):
    sw, cw = S['sw'], S['cw']
    o = f'''<div class="akcover">{R.LOGO_IMG('14mm')}<div style="text-align:right"><h1>Answer Key and Marking Guide</h1><p>{S.get('full', 'Primary 6 PSLE Standard English Language')} · Paper 1 and Paper 2 (Set A)</p></div></div>
<div class="note">Suggested answers are given. For open-ended questions, accept other answers that show the same understanding. In Booklet B, spelling and grammar must be correct for the mark unless stated otherwise.</div>'''
    o += f'<h2>Paper 1: Situational Writing (14 marks)</h2><div class="note">{sw["guide"]}</div><p><b>Model answer:</b></p><div class="passage" style="font-size:10pt">{sw["model"]}</div>'
    o += '<h2>Paper 1: Continuous Writing (36 marks)</h2>' + ''.join(f'<div class="note">{g}</div>' for g in cw['guide'])
    o += '<h2 style="break-before:page">Paper 2, Booklet A (25 marks)</h2><table><tr><th>Qn</th><th>Answer</th><th>Why</th><th>Marks</th></tr>'
    n = 0
    for q in S['grammar'] + S['vocab'] + S['vcloze'] + S['vt']:
        n += 1; o += f'<tr><td class="n">{n}</td><td class="a"><b>({q["a"]})</b> {q["o"][q["a"] - 1]}</td><td class="w">{q["w"]}</td><td class="m">1</td></tr>'
    o += '<tr><td></td><td class="a">Total</td><td></td><td class="m"><b>25</b></td></tr></table>'
    o += '<h2>Paper 2, Booklet B (65 marks)</h2><table><tr><th>Qn</th><th>Answer</th><th>Notes</th><th>Marks</th></tr>'
    for i, a in enumerate(S['gc_ans'], 26): o += f'<tr><td class="n">{i}</td><td class="a">{a}</td><td class="w">{"Each word in the box is used only once." if i == 26 else ""}</td><td class="m">1</td></tr>'
    for i, (w, c, kind) in enumerate(S['ed_ans'], 36): o += f'<tr><td class="n">{i}</td><td class="a">{c}</td><td class="w">“{w}”: {kind} error</td><td class="m">1</td></tr>'
    for i, a in enumerate(S['cc_ans'], 46): o += f'<tr><td class="n">{i}</td><td class="a">{a}</td><td class="w">{"Accept other words that fit both the meaning and the grammar." if i == 46 else ""}</td><td class="m">1</td></tr>'
    for i, s in enumerate(S['syn'], 61): o += f'<tr><td class="n">{i}</td><td class="a" colspan="2">{s[3]}</td><td class="m">2</td></tr>'
    for i, q in enumerate(S['oe'], 66): o += f'<tr><td class="n">{i}</td><td class="a" colspan="2">{q["a"]}</td><td class="m">{q["m"]}</td></tr>'
    o += '<tr><td></td><td class="a">Total</td><td></td><td class="m"><b>65</b></td></tr></table><div class="note">Synthesis: 2 marks for a fully correct sentence; 1 mark if there is one minor error and the meaning is kept; 0 if the meaning changes.</div>'
    o += f'<div class="endbox" style="margin-top:6mm"><b>Want a tutor to go through the mistakes?</b> Tutor Trust SG matches {S.get("who", "P6")} students with vetted 1-to-1 {S.get("tutorword", "PSLE English")} tutors at home or online. Matching is free for parents. <b>tutortrust.sg/contact</b> · WhatsApp <b>+65 9388 8700</b></div>'
    return o

def page(body):
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{R.CSS}{CSS_P}{CSS_EN}{CSS_X}</style></head><body>{R.wm()}<div class="content">{body}</div></body></html>'

def main(mod):
    S = importlib.import_module(mod).SET
    assert sum(q['m'] for q in S['oe']) == 20 and len(S['oe']) == 10 and len(S['cc_ans']) == 15 and len(S['gc_ans']) == 10
    assert all(a in S['gc_box'] for a in S['gc_ans']) and len(set(S['gc_ans'])) == 10
    with sync_playwright() as pw:
        br = pw.chromium.launch(); pg = br.new_page()
        for kind, body, label in (('Practice Paper', paper1(S) + '<div class="newpaper"></div>' + paper2(S), f'{S.get("short", "Primary 6 PSLE English Language")} · Practice Paper Set A'),
                                  ('Answer Key', key(S), f'{S.get("short", "Primary 6 PSLE English Language")} · Answer Key')):
            pg.set_content(page(body), wait_until='load')
            path = f'{R.OUT}/{S["stem"]} {kind}.pdf'
            pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True, header_template=R.header(label), footer_template=R.footer(),
                   margin=dict(top='21mm', bottom='17mm', left='17mm', right='15mm'))
            w = PdfWriter(clone_from=path)
            w.add_metadata({'/Title': f'{S.get("full", "Primary 6 PSLE Standard English Language")} {kind} (Set A) - Tutor Trust SG', '/Author': 'Tutor Trust SG (tutortrust.sg)', '/Subject': 'PSLE English practice', '/Creator': 'Tutor Trust SG'})
            w.write(path); print(path, len(PdfReader(path).pages), 'pages')
        br.close()

if __name__ == '__main__':
    main(sys.argv[1])
