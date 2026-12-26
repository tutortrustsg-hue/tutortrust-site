"""Science practice papers (MCQ + structured with Section A/B).
Usage: python3 render_sci.py <module> [slug ...]   module defines SETS (list of science set dicts)
Set: dict(sec, slug, stem, name, subj, code, exam, notes, data, fmt, papers=[...])
  mcq paper: dict(kind='mcq', name, title, dur, qs=[M(...)])
  struct paper: dict(kind='struct', name, title, dur, subj, A=[S(...)], B=[S(...), S(...)])
"""
import sys, os, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sets'))
import render as R
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

WORD = {1: 'One', 2: 'Two', 3: 'Three', 4: 'Four'}

def M(topic, slug, t, o, a, w='', fig=None):
    assert a in 'ABCD' and len(o) == 4
    return dict(topic=topic, slug=slug, t=t, o=o, a=a, w=w, fig=fig)

def S(topic, slug, text='', parts=(), fig=None, ansfig=None, figat=None):
    q = R_Q(text, parts, fig, ansfig, figat); q.update(topic=topic, slug=slug); return q

def R_Q(text, parts, fig, ansfig, figat):
    return dict(text=text, parts=list(parts), fig=fig, ansfig=ansfig, figat=figat)

def p(label, text, marks, space=14, ans='', work='', line=None):
    """structured part: answer lines are drawn by default (space mm of ruled lines)"""
    return (label, text, marks, space, line, ans, work)

def qmarks(q): return sum(x[2] for x in q['parts'])
def pmarks(pp):
    if pp['kind'] == 'mcq': return len(pp['qs'])
    return sum(qmarks(q) for q in pp['A']) + qmarks(pp['B'][0])

CSS_SCI = '''
.ws { background: repeating-linear-gradient(to bottom, transparent 0, transparent 7.7mm, #9aa 7.7mm, #9aa 8mm); }
.mcq { display: flex; gap: 3mm; padding: 2.4mm 0 2mm; border-bottom: 1px solid #e3e3e3; break-inside: avoid; }
.mcq .qb p { margin: 0 0 1.5mm; }
.opts { display: grid; gap: 1mm 6mm; margin-top: 1mm; }
.opts.c4 { grid-template-columns: repeat(4, 1fr); } .opts.c2 { grid-template-columns: repeat(2, 1fr); } .opts.c1 { grid-template-columns: 1fr; }
.opts div { display: flex; gap: 2.5mm; } .opts b { flex: none; width: 4mm; }
table.otab { border-collapse: collapse; margin: 1mm 0 0; font-size: 10pt; }
table.otab td, table.otab th { border: 1px solid #999; padding: .8mm 3mm; text-align: center; }
table.otab th { background: #f2f6fc; }
table.dt { border-collapse: collapse; margin: 2mm auto; font-size: 10pt; }
table.dt td, table.dt th { border: 1px solid #555; padding: 1mm 3.5mm; text-align: center; }
table.dt th { background: #f2f6fc; }
.sech { break-after: avoid; background: #1f3c88; color: #fff; font-weight: 800; letter-spacing: .06em; padding: 2mm 4mm; border-radius: 2mm; margin: 4mm 0 1mm; font-size: 10.5pt; }
.sech span { font-weight: 500; letter-spacing: 0; margin-left: 3mm; opacity: .9; }
.eo { font-weight: 800; text-align: center; letter-spacing: .2em; margin: 3mm 0 0; }
.grid40 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0 8mm; margin-top: 4mm; }
.grid40 div { display: flex; align-items: center; gap: 2mm; padding: 1.2mm 0; border-bottom: 1px solid #eee; font-size: 9.5pt; }
.grid40 b { width: 7mm; } .grid40 span { display: inline-flex; width: 6mm; height: 4.6mm; border: 1px solid #555; border-radius: 1.2mm; align-items: center; justify-content: center; font-size: 7.5pt; color: #555; }
.databox { border: 1px solid #ccd6ea; background: #f7f9fd; border-radius: 3mm; padding: 3mm 5mm; font-size: 9.4pt; margin-top: 4mm; }
'''

def mcq_html(i, q):
    o = q['o']; long = max(len(x) for x in o)
    cls = 'c1' if any('<table' in x or '<svg' in x for x in o) or long > 34 else ('c4' if long <= 12 else 'c2')
    fig = f'<div class="figwrap">{q["fig"]}</div>' if q['fig'] else ''
    opts = ''.join(f'<div><b>{L}</b><span>{x}</span></div>' for L, x in zip('ABCD', o))
    return f'<div class="mcq"><div class="qn">{i}</div><div class="qb"><p>{q["t"]}</p>{fig}<div class="opts {cls}">{opts}</div></div></div>'

def struct_q(i, q):
    q = dict(q); parts = []
    for lab, tx, mk, sp, line, ans, work in q['parts']:
        if sp: sp = max(2, round(sp * 1.5 / 8)) * 8
        parts.append((lab, tx, mk, sp, line, ans, work))
    q['parts'] = parts
    return R.q_html(i, q)

def cover(cfg, pp):
    total = pmarks(pp); kind = pp['kind']
    if kind == 'mcq':
        n = len(pp['qs'])
        ins = [f'There are <b>{n}</b> questions in this paper. Answer <b>all</b> questions.',
               'For each question there are four possible answers, <b>A</b>, <b>B</b>, <b>C</b> and <b>D</b>. Choose the <b>one</b> you consider correct and shade it in the answer grid on the last page.',
               'Each correct answer scores one mark. A mark will not be deducted for a wrong answer.',
               'Any rough working should be done in this booklet.']
        if pp.get('split'): ins.insert(1, pp['split'])
    else:
        b = qmarks(pp['B'][0])
        ins = ['<b>Section A</b>: answer <b>all</b> questions in the spaces provided.',
               f'<b>Section B</b>: answer <b>one</b> question ({b} marks). Write your answer in the space provided.',
               'Write in dark blue or black pen. You may use an HB pencil for diagrams and graphs.',
               'Show your working clearly and give units where appropriate.']
    ins += pp.get('extra', [])
    ins += ['You may use an approved scientific calculator.', 'The number of marks is given in brackets [ ] at the end of each question or part question.',
            f'The total number of marks for this paper is {total}.']
    data = cfg.get('data', '')
    return f'''<section class="cover">
<div class="top">{R.LOGO_IMG('17mm')}<div class="tag">Free practice paper by Tutor Trust SG<br><b>tutortrust.sg</b> · WhatsApp +65 9388 8700</div></div>
<h1>Secondary {WORD[cfg['sec']]} · {cfg['exam']}</h1>
<h2>{cfg["name"]}</h2>
<h3>{pp['name']} &nbsp;·&nbsp; {pp['title']}</h3>
<div class="dur">{pp["dur"]} &nbsp;·&nbsp; {total} marks &nbsp;·&nbsp; Set A</div>
<div class="idbox"><div>NAME</div><div>CLASS</div><div>DATE</div></div>
<div class="instr"><b class="h">READ THESE INSTRUCTIONS FIRST</b><ul>{''.join(f'<li>{x}</li>' for x in ins)}</ul></div>
{f'<div class="databox">{data}</div>' if data and pp.get('data', True) else ''}
<div class="bottom"><div class="marksbox">For marker’s use<div class="m">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ {total}</div></div>
<div class="promo">Written by <b>Tutor Trust SG</b> to follow the MOE {cfg['syl']} syllabus for Secondary {cfg['sec']} and the format of {cfg['fmt']}. Answers are in the separate answer key.<br>
<b>Need a {cfg['tutor']} tutor?</b> Free matching with vetted home and online tutors: <b>tutortrust.sg</b> · WhatsApp <b>+65 9388 8700</b></div></div>
</section>'''

def grid(n):
    cells = ''.join(f'<div><b>{i}</b>' + ''.join(f'<span>{L}</span>' for L in 'ABCD') + '</div>' for i in range(1, n+1))
    return f'<div class="newpaper"></div><h2 style="color:#1f3c88;margin:0 0 1mm">Answer grid</h2><p style="margin:0">Name: ______________________ &nbsp; Class: ________ &nbsp; Shade one letter for each question.</p><div class="grid40">{cells}</div>'

END = R.END

def paper_html(cfg, pp):
    h = cover(cfg, pp)
    if pp['kind'] == 'mcq':
        h += ''.join(mcq_html(i+1, q) for i, q in enumerate(pp['qs']))
        h += END.replace('If you scored below 30 out of 50', 'If you scored below 60%').replace('NOTESLINK', cfg['notes']) + grid(len(pp['qs']))
    else:
        a = sum(qmarks(q) for q in pp['A']); b = qmarks(pp['B'][0])
        h += f'<div class="sech">SECTION A<span>({a} marks) Answer all questions.</span></div>'
        n = 0
        for q in pp['A']:
            n += 1; h += struct_q(n, q)
        h += f'<div class="sech" style="break-before:page">SECTION B<span>({b} marks) Answer one question.</span></div>'
        for k, q in enumerate(pp['B']):
            n += 1
            h += f'<div class="eo">{"EITHER" if k == 0 else "OR"}</div>' + struct_q(n, q)
        h += END.replace('If you scored below 30 out of 50', 'If you scored below 60%').replace('NOTESLINK', cfg['notes'])
    return h

def papers_html(cfg):
    return ''.join(('<div class="newpaper"></div>' if k else '') + paper_html(cfg, pp) for k, pp in enumerate(cfg['papers']))

def key_html(cfg):
    out = f'''<div class="akcover">{R.LOGO_IMG('14mm')}<div style="text-align:right"><h1>Answer Key</h1><p>Secondary {cfg["sec"]} {cfg["name"]} · {" and ".join(p["name"] for p in cfg["papers"])} (Set A)</p></div></div>
<div class="note">Accept answers with the same meaning. For calculations, award marks for correct working even if the final answer is wrong (error carried forward). Points separated by ";" are separate marking points.</div>'''
    for k, pp in enumerate(cfg['papers']):
        out += f'<h2 style="{"break-before:page" if k else ""}">{pp["name"]}: {pp["title"]}</h2>'
        if pp['kind'] == 'mcq':
            out += '<table><tr><th>Qn</th><th>Key</th><th>Why</th><th>Topic</th></tr>'
            for i, q in enumerate(pp['qs']):
                out += f'<tr><td class="n">{i+1}</td><td class="m"><b>{q["a"]}</b></td><td class="w">{q["w"]}</td><td style="width:34mm;font-size:8.6pt;color:#555">{q["topic"]}</td></tr>'
            out += '</table>'
        else:
            out += '<table><tr><th>Qn</th><th>Answer</th><th>Marking notes</th><th>Marks</th></tr>'
            n = 0; figs = []
            for sec, qs in (('A', pp['A']), ('B', pp['B'])):
                if sec == 'B': out += '<tr><td colspan="4" style="background:#f2f6fc;font-weight:800">Section B (answer one question)</td></tr>'
                for q in qs:
                    n += 1
                    for lab, tx, mk, sp, line, ans, work in q['parts']:
                        out += f'<tr><td class="n">{n}{lab}</td><td class="a">{ans}</td><td class="w">{work}</td><td class="m">{mk}</td></tr>'
                    if q.get('ansfig'): figs.append((n, q['ansfig']))
            out += f'<tr><td></td><td class="a">Total</td><td>Section A + one Section B question</td><td class="m"><b>{pmarks(pp)}</b></td></tr></table>'
            for m_, f in figs:
                out += f'<div class="fig"><div class="figcap">{pp["name"]}, Question {m_}: model answer</div>{f}</div>'
    out += f'<div class="endbox" style="margin-top:6mm"><b>Want a tutor to go through the mistakes?</b> Tutor Trust SG matches secondary students with vetted 1-to-1 {cfg["tutor"]} tutors at home or online. Matching is free for parents. <b>tutortrust.sg/contact</b> · WhatsApp <b>+65 9388 8700</b></div>'
    return out

def page(body):
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{R.CSS}{CSS_SCI}</style></head><body>{R.wm()}<div class="content">{body}</div></body></html>'

def check(cfg):
    for pp in cfg['papers']:
        if pp['kind'] == 'mcq':
            assert len(pp['qs']) == pp.get('n', 40), (cfg['slug'], pp['name'], len(pp['qs']))
        else:
            bm = {qmarks(q) for q in pp['B']}
            assert len(bm) == 1, (cfg['slug'], pp['name'], 'B marks differ', bm)
            assert pmarks(pp) == pp['total'], (cfg['slug'], pp['name'], pmarks(pp), [qmarks(q) for q in pp['A']])

def main(mod, only):
    sets = importlib.import_module(mod).SETS
    for cfg in sets: check(cfg)
    with sync_playwright() as pw:
        br = pw.chromium.launch(); pg = br.new_page()
        for cfg in sets:
            if only and cfg['slug'] not in only: continue
            for kind, body, label in (('Practice Paper', papers_html(cfg), f'Secondary {cfg["sec"]} {cfg["name"]} · Practice Paper Set A'),
                                      ('Answer Key', key_html(cfg), f'Secondary {cfg["sec"]} {cfg["name"]} · Answer Key')):
                pg.set_content(page(body), wait_until='load')
                path = f'{R.OUT}/{cfg["stem"]} {kind}.pdf'
                pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True,
                       header_template=R.header(label), footer_template=R.footer(),
                       margin=dict(top='21mm', bottom='17mm', left='17mm', right='15mm'))
                w = PdfWriter(clone_from=path)
                w.add_metadata({'/Title': f'Secondary {cfg["sec"]} {cfg["name"]} {kind} (Set A) - Tutor Trust SG', '/Author': 'Tutor Trust SG (tutortrust.sg)', '/Subject': f'Sec {cfg["sec"]} {cfg["subj"]} practice', '/Creator': 'Tutor Trust SG'})
                w.write(path)
                print(path, len(PdfReader(path).pages), 'pages', [pmarks(x) for x in cfg['papers']])
        br.close()

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2:])
