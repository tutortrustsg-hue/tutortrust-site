"""English Paper 1 (Writing) and Paper 2 (Comprehension) practice papers.
python3 render_en.py en_s1 [en_s2 ...]   -> out/TTSG Sec N G3 English Practice Paper.pdf / Answer Key.pdf"""
import sys, os, importlib, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, 'sets'))
import render as R
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

CSS_EN = '''
.sec-h{font-size:12.5pt;font-weight:800;margin:4mm 0 1mm;letter-spacing:.02em}
.sec-i{font-style:italic;color:#333;margin:0 0 3mm}
.edit{width:100%;border-collapse:collapse;font-size:10.8pt}
.edit td{padding:1.6mm 1mm;vertical-align:bottom;border-bottom:1px solid #e6e6e6}
.edit td.n{width:7mm;color:#555;font-size:9pt}
.edit td.b{width:38mm}
.edit td.b span{display:inline-block;width:34mm;border-bottom:1px solid #111;height:1.2em}
.stim{border:1.4px solid #111;border-radius:2mm;padding:3mm 5mm;margin:3mm 0;background:#fafafa;break-inside:avoid}
.stim h4{margin:0 0 1.5mm;font-size:11pt}
.stim ul{margin:1mm 0;padding-left:5mm}
.task ul{margin:1mm 0 2mm;padding-left:6mm}
.topics li{margin:2.5mm 0}
.passage{font-family:"DejaVu Serif",Georgia,serif;font-size:10.4pt;line-height:1.6;margin:2mm 0 4mm}
.passage h4{font-family:Inter,sans-serif;text-align:center;margin:0 0 2mm;font-size:11.5pt}
.passage p{margin:0 0 2.2mm;position:relative;padding-left:8mm;text-align:justify}
.passage p .pn{position:absolute;left:0;top:0;font-family:Inter,sans-serif;font-size:8.5pt;color:#555;font-weight:700}
.q2{display:flex;gap:3mm;margin:2.5mm 0 1mm;break-inside:avoid}
.q2 .qn{font-weight:800;width:8mm;flex:none}
.q2 .tx{flex:1}
.q2 .mk{font-weight:600;white-space:nowrap}
.rl{height:8mm;border-bottom:1px solid #9a9a9a}
.lines{margin:0 0 2mm 11mm;break-inside:avoid}
.vt{text-align:center;margin:2mm 0;break-inside:avoid}.vt svg{max-width:100%;height:auto}
.flow{display:flex;gap:2mm;align-items:stretch;margin:2mm 0 1mm 11mm}.flow div{flex:1;border:1px solid #111;border-radius:2mm;padding:2mm;font-size:9.5pt;min-height:16mm}
.vocab{border-collapse:collapse;margin:2mm 0 2mm 11mm;width:calc(100% - 11mm)}.vocab td,.vocab th{border:1px solid #999;padding:2mm;font-size:10pt;text-align:left}.vocab td.w{width:28mm}
.writehere{border:1px dashed #999;border-radius:2mm;padding:3mm 4mm;color:#555;font-size:9.5pt;margin:3mm 0}
'''

def lines(n):
    return '<div class="lines">' + '<div class="rl"></div>' * n + '</div>' if n else ''

def cover(E, name, dur, marks, instr):
    return f'''<section class="cover">
<div class="top">{R.LOGO_IMG('17mm')}<div class="tag">Free practice paper by Tutor Trust SG<br><b>tutortrust.sg</b> · WhatsApp +65 9388 8700</div></div>
<h1>Secondary {E['word']} · {E.get('exam', 'End-of-Year Practice')}</h1>
<h2>English Language (G3)</h2>
<h3>{name} &nbsp;·&nbsp; Set A</h3>
<div class="dur">{dur} &nbsp;·&nbsp; {marks} marks</div>
<div class="idbox"><div>NAME</div><div>CLASS</div><div>DATE</div></div>
<div class="instr"><b class="h">READ THESE INSTRUCTIONS FIRST</b><ul>{''.join(f'<li>{i}</li>' for i in instr)}</ul></div>
<div class="bottom"><div class="marksbox">For marker’s use<div class="m">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ {marks}</div></div>
<div class="promo">Written by <b>Tutor Trust SG</b> to follow the MOE G3 English Language syllabus for Secondary {E['sec']} and the format of {E.get('fmt', 'recent school end-of-year exams')}. All passages and tasks are original. Answers and marking guides are in the separate answer key.<br>
<b>Need an English tutor?</b> Free matching with vetted home and online tutors: <b>tutortrust.sg</b> · WhatsApp <b>+65 9388 8700</b></div></div>
</section>'''

def passage(title, paras, start=1):
    return '<div class="passage">' + (f'<h4>{title}</h4>' if title else '') + ''.join(f'<p><span class="pn">{i}</span>{t}</p>' for i, t in enumerate(paras, start)) + '</div>'

def qblock(n, q):
    """q: dict(t=text, m=marks, l=lines, a=answer, kind=None|'flow'|'vocab', extra=...)"""
    h = f'<div class="q2"><span class="qn">{n}</span><span class="tx">{q["t"]}</span><span class="mk">[{q["m"]}]</span></div>'
    if q.get('kind') == 'flow':
        h += '<div class="flow">' + ''.join(f'<div>{c}</div>' for c in q['cells']) + '</div>'
    elif q.get('kind') == 'vocab':
        h += '<table class="vocab"><tr><th>Word or phrase from the passage</th><th>Meaning</th></tr>' + ''.join(f'<tr><td class="w">({chr(97+i)}) …………</td><td>{m}</td></tr>' for i, (w, m) in enumerate(q['items'])) + '</table>'
    h += lines(q.get('l', 0))
    return f'<div style="break-inside:avoid">{h}</div>'

def paper1(E):
    ed, sw, cw = E['editing'], E['sw'], E['cw']
    h = cover(E, 'Paper 1 · Writing', '1 hour 50 minutes', 70, [
        'Write your name, class and the date in the boxes above.', 'Answer <b>all</b> questions in Section A and Section B.',
        'In Section C, answer <b>one</b> question only.', 'Write your answers to Sections B and C on your own writing paper. Write your answers to Section A in the spaces provided.',
        'You are advised to spend about 10 minutes on Section A, 40 minutes on Section B and 60 minutes on Section C.',
        'The number of marks is given in brackets [ ] at the end of each section. The total number of marks for this paper is 70.'])
    h += '<div class="sec-h">Section A: Editing [10 marks]</div><div class="sec-i">The passage below contains some errors. The first and last lines are correct. In ten of the other lines there is one grammatical error. Underline the error and write the correct word in the space on the right. If a line has no error, put a tick (✓) in the space.</div>'
    h += '<table class="edit">' + ''.join(f'<tr><td class="n">{i}</td><td>{t}</td><td class="b">{"<i>(correct)</i>" if i in (1, len(ed["lines"])) else "<span></span>"}</td></tr>' for i, t in enumerate(ed['lines'], 1)) + '</table>'
    h += f'<div class="newpaper"></div><div class="sec-h">Section B: Situational Writing [30 marks]</div><div class="sec-i">You are advised to write between 250 and 350 words. Look carefully at the information given and decide what you are going to write.</div><div class="task">{sw["task"]}</div><div class="stim">{sw["stimulus"]}</div>'
    h += f'<div class="sec-i">Your answer will be marked for content, organisation, purpose and audience (10 marks) and for language and expression (20 marks).</div>'
    h += f'<div class="newpaper"></div><div class="sec-h">Section C: Continuous Writing [30 marks]</div><div class="sec-i">Write between 350 and 500 words on <b>one</b> of the following topics. Write the number of your chosen topic at the top of your answer.</div><ol class="topics">' + ''.join(f'<li>{t}</li>' for t in cw['topics']) + '</ol>'
    h += '<div class="writehere">Your essay will be marked for content and development of ideas (10 marks) and for language and organisation (20 marks). Plan your essay before you start writing.</div>'
    return h + R.END.replace('NOTESLINK', f"sec-{E['sec']}-english")

def paper2(E):
    vt, na, nn = E['visual'], E['narr'], E['nonn']
    h = cover(E, 'Paper 2 · Comprehension', '1 hour 50 minutes', 50, [
        'Write your name, class and the date in the boxes above.', 'Answer <b>all</b> questions in the spaces provided.',
        'Write in complete sentences where the question asks you to explain. Use your own words where the question asks you to.',
        'The number of marks is given in brackets [ ] at the end of each question or part question. The total number of marks for this paper is 50.'])
    n = 1
    h += f'<div class="sec-h">Section A [5 marks]</div><div class="sec-i">{vt["intro"]}</div><div class="vt">{vt["svg"]}</div>'
    for q in vt['qs']: h += qblock(n, q); n += 1
    h += f'<div class="newpaper"></div><div class="sec-h">Section B [20 marks]</div><div class="sec-i">Read the passage below and answer the questions that follow.</div>' + passage(na['title'], na['paras'])
    for q in na['qs']: h += qblock(n, q); n += 1
    h += f'<div class="newpaper"></div><div class="sec-h">Section C [25 marks]</div><div class="sec-i">Read the passage below and answer the questions that follow.</div>' + passage(nn['title'], nn['paras'])
    for q in nn['qs']: h += qblock(n, q); n += 1
    s = nn['summary']
    h += f'<div style="break-before:page"></div><div class="q2"><span class="qn">{n}</span><span class="tx">{s["task"]}<br><br>Your summary must be in continuous writing (not note form). It must not be longer than 80 words, not counting the words given below to help you begin.</span><span class="mk">[15]</span></div><div class="lines"><div style="padding:2mm 0;font-style:italic">{s["start"]} …</div>' + '<div class="rl"></div>' * 12 + '</div>'
    E['_nsum'] = n
    return h + R.END.replace('NOTESLINK', f"sec-{E['sec']}-english")

def key(E):
    ed, sw, cw, vt, na, nn = E['editing'], E['sw'], E['cw'], E['visual'], E['narr'], E['nonn']
    out = f'''<div class="akcover">{R.LOGO_IMG('14mm')}<div style="text-align:right"><h1>Answer Key and Marking Guide</h1><p>Secondary {E["sec"]} English Language (G3) · Paper 1 and Paper 2 (Set A)</p></div></div>
<div class="note">Suggested answers are given. Accept other answers that show the same understanding. For questions that ask for your own words, copied phrases from the passage should not be credited.</div>'''
    out += '<h2>Paper 1, Section A: Editing</h2><table><tr><th>Line</th><th>Error</th><th>Correction</th><th>Marks</th></tr>' + ''.join(f'<tr><td class="n">{ln}</td><td class="a">{w}</td><td class="w">{c}</td><td class="m">1</td></tr>' for ln, (w, c) in sorted(ed['errors'].items())) + '<tr><td></td><td class="a">Total</td><td></td><td class="m"><b>10</b></td></tr></table>'
    out += f'<h2>Paper 1, Section B: Situational Writing</h2><div class="note">{sw["guide"]}</div><p><b>Model answer (outline and key paragraphs):</b></p><div class="passage" style="font-size:10pt">{sw["model"]}</div>'
    out += '<h2>Paper 1, Section C: Continuous Writing</h2><div class="note">Marked out of 30: content and development (10) and language and organisation (20). Higher bands need a clear focus on the question, well-developed ideas with specific details, varied sentences and precise vocabulary.</div><table><tr><th>Topic</th><th>Planning ideas</th></tr>' + ''.join(f'<tr><td class="n">{i}</td><td class="w">{g}</td></tr>' for i, g in enumerate(cw['guide'], 1)) + '</table>'
    out += '<h2 style="break-before:page">Paper 2: Comprehension</h2><table><tr><th>Qn</th><th>Suggested answer</th><th>Marks</th></tr>'
    n = 1
    for sect in (vt['qs'], na['qs'], nn['qs']):
        for q in sect:
            out += f'<tr><td class="n">{n}</td><td class="w">{q["a"]}</td><td class="m">{q["m"]}</td></tr>'; n += 1
    s = nn['summary']
    out += f'<tr><td class="n">{n}</td><td class="w"><b>Summary content points</b> (1 mark each, maximum 8):<ol>' + ''.join(f'<li>{p}</li>' for p in s['points']) + f'</ol><b>Language</b> (7 marks): use of own words, linking and concision.<br><b>Model summary:</b> <i>{s["model"]}</i></td><td class="m">15</td></tr></table>'
    out += '<div class="endbox" style="margin-top:6mm"><b>Want help with English writing and comprehension?</b> Tutor Trust SG matches students with vetted 1-to-1 English tutors at home or online. Matching is free for parents. <b>tutortrust.sg/contact</b> · WhatsApp <b>+65 9388 8700</b></div>'
    return out

def build(E):
    p1 = paper1(E); p2 = paper2(E); k = key(E)
    return p1 + '<div class="newpaper"></div>' + p2, k

def main():
    os.makedirs('out', exist_ok=True)
    with sync_playwright() as p:
        br = p.chromium.launch(); pg = br.new_page()
        for mod in sys.argv[1:]:
            E = importlib.import_module(mod).EN
            body, k = build(E)
            for kind, html_body, label in (('Practice Paper', body, f'Secondary {E["sec"]} English Language (G3) · Practice Paper Set A'), ('Answer Key', k, f'Secondary {E["sec"]} English Language (G3) · Answer Key')):
                html = R.page(html_body).replace('</style>', CSS_EN + '</style>', 1)
                pg.set_content(html, wait_until='load')
                path = f'out/TTSG Sec {E["sec"]} G3 English {kind}.pdf'
                pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True, header_template=R.header(label), footer_template=R.footer(), margin=dict(top='21mm', bottom='17mm', left='17mm', right='15mm'))
                w = PdfWriter(clone_from=path); w.add_metadata({'/Title': f'Secondary {E["sec"]} English Language (G3) {kind} (Set A) - Tutor Trust SG', '/Author': 'Tutor Trust SG (tutortrust.sg)', '/Creator': 'Tutor Trust SG'}); w.write(path)
                print(path, len(PdfReader(path).pages), 'pages')
        br.close()

if __name__ == '__main__':
    main()
