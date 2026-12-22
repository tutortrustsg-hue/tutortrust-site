"""PSLE-style (Primary 6) practice papers: Booklet A MCQ with options (1)-(4), short-answer and structured questions.
python3 render_psle.py <module>   module defines SET = dict(slug, stem, name, subj, notes, papers=[...])
paper: dict(name, title, dur, calc(bool), sections=[dict(kind='mcq'|'q', head, note, qs=[...])])"""
import sys, os, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
import render as R
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

def MQ(topic, slug, t, o, a, w='', marks=1, fig=None):
    assert a in (1, 2, 3, 4) and len(o) == 4
    return dict(kind='mcq', topic=topic, slug=slug, t=t, o=o, a=a, w=w, marks=marks, fig=fig)
def SQ(topic, slug, q):
    q = dict(q); q.update(topic=topic, slug=slug, kind='q'); return q

def qm(q): return q['marks'] if q['kind'] == 'mcq' else sum(p[2] for p in q['parts'])
def pmarks(pp): return sum(qm(q) for s in pp['sections'] for q in s['qs'])

CSS_P = '''
.mcq{display:flex;gap:3mm;padding:2.6mm 0 2.2mm;border-bottom:1px solid #e3e3e3;break-inside:avoid}
.mcq .qb{flex:1}.mcq .qb p{margin:0 0 1.5mm}
.opts{display:grid;gap:1mm 6mm;margin-top:1mm}.opts.c4{grid-template-columns:repeat(4,1fr)}.opts.c2{grid-template-columns:repeat(2,1fr)}.opts.c1{grid-template-columns:1fr}
.opts div{display:flex;gap:2mm}.opts b{flex:none}
.br{flex:none;align-self:flex-end;font-weight:600;white-space:nowrap}
.sech{break-after:avoid;background:#1f3c88;color:#fff;font-weight:800;letter-spacing:.04em;padding:2mm 4mm;border-radius:2mm;margin:4mm 0 1mm;font-size:10.5pt}
.sech span{font-weight:500;letter-spacing:0;margin-left:3mm;opacity:.92}
.ws{border:1px dashed #c9d2e3;border-radius:1.5mm;background:#fcfdff}
'''

def mcq_html(i, q):
    import re
    o = q['o']; L = max(len(re.sub('<[^>]+>', '', x)) for x in o)
    cls = 'c1' if L > 34 else ('c4' if L <= 11 else 'c2')
    fig = f'<div class="figwrap">{q["fig"]}</div>' if q.get('fig') else ''
    opts = ''.join(f'<div><b>({k})</b><span>{x}</span></div>' for k, x in zip((1, 2, 3, 4), o))
    return f'<div class="mcq"><div class="qn">{i}</div><div class="qb"><p>{q["t"]}</p>{fig}<div class="opts {cls}">{opts}</div></div><div class="br">(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</div></div>'

def cover(S, pp):
    total = pmarks(pp)
    ins = ['Write your name, class and index number in the spaces provided.', 'Answer <b>all</b> questions.']
    for s in pp['sections']:
        if s.get('cover'): ins.append(s['cover'])
    ins += ['The use of calculators is <b>allowed</b>.' if pp['calc'] else 'The use of calculators is <b>not allowed</b>.',
            'The number of marks is shown in brackets [ ] at the end of each question.', f'The total number of marks for this paper is {total}.']
    return f'''<section class="cover">
<div class="top">{R.LOGO_IMG('17mm')}<div class="tag">Free practice paper by Tutor Trust SG<br><b>tutortrust.sg</b> · WhatsApp +65 9388 8700</div></div>
<h1>{S.get('lvl', 'Primary 6')} · {S['exam']}</h1>
<h2>{S["name"]}</h2>
<h3>{pp['name']} &nbsp;·&nbsp; {pp['title']}</h3>
<div class="dur">{pp["dur"]} &nbsp;·&nbsp; {total} marks &nbsp;·&nbsp; Set A</div>
<div class="idbox"><div>NAME</div><div>CLASS</div><div>DATE</div></div>
<div class="instr"><b class="h">INSTRUCTIONS TO CANDIDATES</b><ul>{''.join(f'<li>{x}</li>' for x in ins)}</ul></div>
<div class="bottom"><div class="marksbox">For marker’s use<div class="m">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ {total}</div></div>
<div class="promo">Written by <b>Tutor Trust SG</b> to follow the MOE {S['syl']} syllabus and the {S['fmt']} format. All questions are original. Answers are in the separate answer key.<br>
<b>Need a {S.get('tutorword', 'PSLE ' + S['tutor'])} tutor?</b> Free matching with vetted home and online tutors: <b>tutortrust.sg</b> · WhatsApp <b>+65 9388 8700</b></div></div>
</section>'''

def paper_html(S, pp):
    h = cover(S, pp); n = 0
    for s in pp['sections']:
        h += f'<div class="sech"{" style=&quot;break-before:page&quot;" if s.get("newpage") else ""}>{s["head"]}<span>{s.get("note", "")}</span></div>'.replace('&quot;', '"')
        for q in s['qs']:
            n += 1
            h += mcq_html(n, q) if q['kind'] == 'mcq' else R.q_html(n, q)
    return h + R.END.replace('If you scored below 30 out of 50', 'If you scored below 60%').replace('NOTESLINK', S['notes'])

def key_html(S):
    out = f'''<div class="akcover">{R.LOGO_IMG('14mm')}<div style="text-align:right"><h1>Answer Key</h1><p>{S.get('lvl', 'Primary 6')} {S["name"]} · {" and ".join(p["name"] for p in S["papers"])} (Set A)</p></div></div>
<div class="note">{S.get('keynote', 'Award method marks for correct working even if the final answer is wrong. Accept equivalent answers.')}</div>'''
    for k, pp in enumerate(S['papers']):
        out += f'<h2 style="{"break-before:page" if k else ""}">{pp["name"]}: {pp["title"]}</h2><table><tr><th>Qn</th><th>Answer</th><th>Working / marking notes</th><th>Marks</th></tr>'
        n = 0; figs = []
        for s in pp['sections']:
            for q in s['qs']:
                n += 1
                if q['kind'] == 'mcq':
                    out += f'<tr><td class="n">{n}</td><td class="a"><b>({q["a"]})</b> {q["o"][q["a"] - 1]}</td><td class="w">{q["w"]}</td><td class="m">{q["marks"]}</td></tr>'
                else:
                    for lab, tx, mk, sp, line, ans, work in q['parts']:
                        out += f'<tr><td class="n">{n}{lab}</td><td class="a">{ans}</td><td class="w">{work}</td><td class="m">{mk}</td></tr>'
                    if q.get('ansfig'): figs.append((n, q['ansfig']))
        out += f'<tr><td></td><td class="a">Total</td><td></td><td class="m"><b>{pmarks(pp)}</b></td></tr></table>'
        for m_, f in figs: out += f'<div class="fig"><div class="figcap">{pp["name"]}, Question {m_}: answer</div>{f}</div>'
    out += f'<div class="endbox" style="margin-top:6mm"><b>Want a tutor to go through the mistakes?</b> Tutor Trust SG matches {S.get('who', 'P6')} students with vetted 1-to-1 {S.get('tutorword', 'PSLE ' + S['tutor'])} tutors at home or online. Matching is free for parents. <b>tutortrust.sg/contact</b> · WhatsApp <b>+65 9388 8700</b></div>'
    return out

def page(body):
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{R.CSS}{CSS_P}</style></head><body>{R.wm()}<div class="content">{body}</div></body></html>'

def main(mod):
    S = importlib.import_module(mod).SET
    for pp in S['papers']:
        assert pmarks(pp) == pp['total'], (pp['name'], pmarks(pp))
    with sync_playwright() as pw:
        br = pw.chromium.launch(); pg = br.new_page()
        for kind, body, label in (('Practice Paper', ''.join(('<div class="newpaper"></div>' if k else '') + paper_html(S, pp) for k, pp in enumerate(S['papers'])), f'{S.get("lvl", "Primary 6")} {S["name"]} · Practice Paper Set A'),
                                  ('Answer Key', key_html(S), f'{S.get("lvl", "Primary 6")} {S["name"]} · Answer Key')):
            pg.set_content(page(body), wait_until='load')
            path = f'{R.OUT}/{S["stem"]} {kind}.pdf'
            pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True, header_template=R.header(label), footer_template=R.footer(),
                   margin=dict(top='21mm', bottom='17mm', left='17mm', right='15mm'))
            w = PdfWriter(clone_from=path)
            w.add_metadata({'/Title': f'{S.get("lvl", "Primary 6")} {S["name"]} {kind} (Set A) - Tutor Trust SG', '/Author': 'Tutor Trust SG (tutortrust.sg)', '/Subject': f'PSLE {S["subj"]} practice', '/Creator': 'Tutor Trust SG'})
            w.write(path); print(path, len(PdfReader(path).pages), 'pages', [pmarks(p) for p in S['papers']])
        br.close()

if __name__ == '__main__':
    main(sys.argv[1])
