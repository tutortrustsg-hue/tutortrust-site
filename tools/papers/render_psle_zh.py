"""PSLE Standard Chinese practice paper: Paper 1 作文 + Paper 2 语文应用与阅读理解.
python3 render_psle_zh.py psle_chinese"""
import sys, os, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
import render as R
from render_zh import CSS_ZH, lines
from render_psle import CSS_P
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter
import figs as F

LV = dict(h1='小学六年级 · 小六会考模拟卷 PSLE Practice', fmt='小学华文课程及小六会考普通华文（0005）的考试格式', notes='p6-chinese', notesName='小六', key='小六会考 普通华文模拟卷', who='小六', label='Primary 6 PSLE Chinese', meta='Primary 6 PSLE Standard Chinese')

def cover(title, dur, marks, ins):
    return f'''<section class="cover">
<div class="top">{R.LOGO_IMG('17mm')}<div class="tag">Free practice paper by Tutor Trust SG<br><b>tutortrust.sg</b> · WhatsApp +65 9388 8700</div></div>
<h1>{LV['h1']}</h1>
<h2>华文（普通华文）Standard Chinese Language</h2>
<h3>{title} &nbsp;·&nbsp; Set A</h3>
<div class="dur">{dur} &nbsp;·&nbsp; {marks} 分</div>
<div class="idbox"><div>姓名 NAME</div><div>班级 CLASS</div><div>日期 DATE</div></div>
<div class="instr"><b class="h">考生须知</b><ul>{''.join(f'<li>{i}</li>' for i in ins)}</ul></div>
<div class="bottom"><div class="marksbox">评分 For marker’s use<div class="m">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ {marks}</div></div>
<div class="promo">本试卷由 <b>Tutor Trust SG</b> 根据新加坡教育部{LV['fmt']}编写，所有篇章、图画与题目均为原创。答案与评分指引另附。<br>
<b>需要华文补习老师？</b> 免费为您配对合格的家教或网课老师：<b>tutortrust.sg</b> · WhatsApp <b>+65 9388 8700</b></div></div>
</section>'''

def END():
    return ('<div class="endwrap"><div class="endp">— 试卷完 END OF PAPER —</div><div class="endbox"><b>考得怎么样？</b> 用 Tutor Trust SG 的答案自己批改。如果得分低于六成，或者总在同一类题目失分，几个星期的一对一辅导会很有帮助。<br>'
            f'免费{LV["notesName"]}华文笔记：<b>tutortrust.sg/resources/{LV["notes"]}</b> &nbsp;·&nbsp; 找老师：<b>tutortrust.sg/contact</b> &nbsp;·&nbsp; WhatsApp <b>+65 9388 8700</b></div></div>')

def person(x, y, c='#2563eb', s=1):
    return f'<g transform="translate({x} {y}) scale({s})"><circle cx="0" cy="-34" r="9" fill="#fde2c4" stroke="#111" stroke-width="1.4"/><path d="M-9 -24 h18 v24 h-18 z" fill="{c}" stroke="#111" stroke-width="1.2"/><path d="M-6 0 v18 M6 0 v18" stroke="#111" stroke-width="3"/></g>'
def grandma(x, y):
    return f'<g transform="translate({x} {y})"><circle cx="0" cy="-36" r="9" fill="#fde2c4" stroke="#111" stroke-width="1.4"/><path d="M-9 -42 q9 -10 18 0" fill="#d1d5db" stroke="#111"/><path d="M-11 -26 h22 l4 28 h-30 z" fill="#a78bfa" stroke="#111" stroke-width="1.2"/></g>'
def wallet(x, y):
    return f'<rect x="{x}" y="{y}" width="22" height="14" rx="3" fill="#92400e" stroke="#111" stroke-width="1.3"/>'
def panels():
    p = []
    p.append('<rect x="0" y="95" width="200" height="25" fill="#bbf7d0"/><path d="M150 40 v55 M135 40 q15 -30 30 0" stroke="#166534" stroke-width="5" fill="#22c55e"/>' + person(60, 95) + wallet(95, 100) + '<path d="M70 60 l20 28" stroke="#111" stroke-dasharray="3 3"/>')
    p.append('<rect x="0" y="95" width="200" height="25" fill="#bbf7d0"/>' + person(80, 95) + wallet(92, 62) + '<rect x="96" y="58" width="16" height="8" fill="#86efac" stroke="#111"/>' +
             '<ellipse cx="140" cy="30" rx="34" ry="18" fill="#fff" stroke="#111"/><text x="140" y="36" text-anchor="middle" font-size="20">？</text><circle cx="110" cy="52" r="3" fill="#fff" stroke="#111"/>')
    p.append('<rect x="100" y="20" width="90" height="75" fill="#dbeafe" stroke="#111" stroke-width="1.4"/><rect x="112" y="8" width="66" height="16" fill="#1f3c88"/><text x="145" y="20" text-anchor="middle" font-size="11" fill="#fff">邻里警岗</text><rect x="135" y="55" width="22" height="40" fill="#fff" stroke="#111"/>'
             + person(60, 95) + person(120, 95, '#1e3a8a') + wallet(80, 62))
    p.append('<rect x="0" y="95" width="200" height="25" fill="#e5e7eb"/>' + grandma(120, 95) + person(65, 95) + '<path d="M150 40 c-6 -8 -16 0 -8 8 l8 8 8 -8 c8 -8 -2 -16 -8 -8z" fill="#f472b6" stroke="#111"/><path d="M90 50 q10 -10 20 0" stroke="#111" fill="none"/>')
    return '<div class="pics" style="display:grid;grid-template-columns:repeat(2,1fr);gap:4mm;margin:3mm 0">' + ''.join(
        f'<figure style="margin:0;border:1.2px solid #111;border-radius:2mm;padding:2mm;text-align:center">{F.svg(200, 120, b, 70)}<figcaption style="font-size:9pt">图 {i}</figcaption></figure>' for i, b in enumerate(p, 1)) + '</div>'

def mcq(n, q):
    import re
    L = max(len(re.sub('<[^>]+>', '', o)) for o in q['o'])
    cls = 'c1' if L > 12 else ('c2' if L > 6 else '')
    return (f'<div style="break-inside:avoid"><div class="q2"><span class="qn">{n}</span><span class="tx">{q["t"]}</span><span class="mk">(　　)</span></div>'
            f'<div class="opt {cls}">' + ''.join(f'<span><b>({k})</b>{o}</span>' for k, o in enumerate(q['o'], 1)) + '</div></div>')

def passage(title, paras):
    return '<div class="passage">' + (f'<h4>{title}</h4>' if title else '') + ''.join(f'<p><span class="pn">{i}</span>{t}</p>' for i, t in enumerate(paras, 1)) + '</div>'

def paper1(S):
    P = S['P1']
    h = cover('试卷一 作文 Paper 1 Composition', '50 分钟', 40, ['在上面的方格内写上姓名、班级和日期。', '从下面两道题目中<b>选一题</b>作答。', '字数不少于 100 个字。', '作文写在自备的作文纸上。', '这份试卷共 40 分。'])
    h += f'<div class="sech">作文 Composition<span>两题选一题 · 40 分</span></div>'
    h += f'<div class="task"><span class="tn">第一题</span>{P["q1"]}<br><span style="color:#444;font-size:9.6pt">{P["q1_tip"]}</span></div>'
    h += f'<div class="task"><span class="tn">第二题</span>{P["q2"]}{(S.get('PANELS') or panels)()}</div>'
    return h + END()

def paper2(S):
    h = cover('试卷二 语文应用与阅读理解 Paper 2', '1 小时 40 分钟', 90, ['在上面的方格内写上姓名、班级和日期。', '回答<b>所有</b>问题。', '选择题：从四个选项中选出最适当的答案，把号码 (1)、(2)、(3) 或 (4) 写在括号里。', '开放式题目：把答案写在横线上。', '这份试卷共 90 分。'])
    n = 0
    h += '<div class="sech">一、语文应用<span>第 1 至 15 题 · 每题 2 分 · 共 30 分</span></div>'
    for q in S['LU']: n += 1; h += mcq(n, q)
    h += '<div class="sech" style="break-before:page">短文填空<span>第 16 至 20 题 · 每题 2 分 · 共 10 分</span></div>'
    h += f'<div class="sec-i">阅读短文，从选项中选出最适当的答案。</div><div class="passage"><p>{S["CLOZE_TEXT"]}</p></div>'
    for q in S['CLOZE']: n += 1; h += mcq(n, q)
    h += '<div class="sech" style="break-before:page">二、阅读理解一<span>第 21 至 25 题 · 每题 2 分 · 共 10 分</span></div>' + passage('', S['R1_TEXT'])
    for q in S['R1']: n += 1; h += mcq(n, q)
    h += f'<div class="sech" style="break-before:page">三、完成对话<span>第 26 至 29 题 · 每题 2 分 · 共 8 分</span></div><div class="prac" style="line-height:2">{S["DLG_TEXT"]}</div>'
    for q in S['DLG']: n += 1; h += mcq(n, q)
    h += f'<div class="sech" style="break-before:page">四、阅读理解二<span>第 30 至 40 题 · 共 32 分</span></div><div class="sec-i">阅读下面的通告，回答第 30 至 34 题。</div><div class="prac">{S["NOTICE"]}</div>'
    for q in S['R2A']:
        n += 1; h += f'<div style="break-inside:avoid"><div class="q2"><span class="qn">{n}</span><span class="tx">{q["t"]}</span><span class="mk">[{q["m"]}]</span></div>{lines(q["l"])}</div>'
    h += '<div class="sec-i" style="margin-top:4mm;break-before:page">阅读下面的短文，回答第 35 至 40 题。</div>' + passage(S['STORY_TITLE'], S['STORY'])
    for q in S['R2B']:
        n += 1; h += f'<div style="break-inside:avoid"><div class="q2"><span class="qn">{n}</span><span class="tx">{q["t"]}</span><span class="mk">[{q["m"]}]</span></div>{lines(q["l"])}</div>'
    return h + END()

def key(S):
    o = f'''<div class="akcover">{R.LOGO_IMG('14mm')}<div style="text-align:right"><h1>答案与评分指引 Answer Key</h1><p>{LV['key']} · 试卷一及试卷二（Set A）</p></div></div>
<div class="note">开放式题目的答案仅供参考，意思相同的答案也可以给分。答案有错别字可酌情扣分。</div>'''
    o += '<h2>试卷一 作文（40 分）</h2>' + ''.join(f'<div class="note">{g}</div>' for g in S['P1']['guide'])
    o += '<h2 style="break-before:page">试卷二 选择题（第 1 至 29 题，每题 2 分）</h2><table class="akt"><tr><th>题</th><th>答案</th><th>说明</th><th>分</th></tr>'
    n = 0
    for q in S['LU'] + S['CLOZE'] + S['R1'] + S['DLG']:
        n += 1; o += f'<tr><td class="n">{n}</td><td class="a"><b>({q["a"]})</b> {q["o"][q["a"] - 1]}</td><td class="w">{q["w"]}</td><td class="m">2</td></tr>'
    o += '<tr><td></td><td class="a">小计</td><td></td><td class="m"><b>58</b></td></tr></table>'
    o += '<h2 style="break-before:page">试卷二 阅读理解二（第 30 至 40 题）</h2><table class="akt"><tr><th>题</th><th>参考答案与评分</th><th>分</th></tr>'
    for q in S['R2A'] + S['R2B']:
        n += 1; o += f'<tr><td class="n">{n}</td><td class="w">{q["a"]}</td><td class="m">{q["m"]}</td></tr>'
    o += '<tr><td></td><td class="a">小计</td><td class="m"><b>32</b></td></tr></table>'
    o += f'<div class="endbox" style="margin-top:6mm"><b>需要老师帮孩子分析错题？</b> Tutor Trust SG 为{LV['who']}学生配对一对一华文家教或网课老师，家长免中介费。<b>tutortrust.sg/contact</b> · WhatsApp <b>+65 9388 8700</b></div>'
    return o

def page(body):
    return f'<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8"><style>{R.CSS}{CSS_P}{CSS_ZH}</style></head><body>{R.wm()}<div class="content">{body}</div></body></html>'

def main(mod):
    S = importlib.import_module(mod).SET
    LV.update(S.get('LV', {}))
    assert len(S['LU']) == 15 and len(S['CLOZE']) == 5 and len(S['R1']) == 5 and len(S['DLG']) == 4
    assert sum(q['m'] for q in S['R2A'] + S['R2B']) == 32 and len(S['R2A'] + S['R2B']) == 11
    with sync_playwright() as pw:
        br = pw.chromium.launch(); pg = br.new_page()
        for kind, body, label in (('Practice Paper', paper1(S) + '<div class="newpaper"></div>' + paper2(S), f'{LV["label"]} · Practice Paper Set A'), ('Answer Key', key(S), f'{LV["label"]} · Answer Key')):
            pg.set_content(page(body), wait_until='load')
            path = f'{R.OUT}/{S["stem"]} {kind}.pdf'
            pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True, header_template=R.header(label), footer_template=R.footer(), margin=dict(top='21mm', bottom='17mm', left='17mm', right='15mm'))
            w = PdfWriter(clone_from=path); w.add_metadata({'/Title': f'{LV["meta"]} {kind} (Set A) - Tutor Trust SG', '/Author': 'Tutor Trust SG (tutortrust.sg)', '/Creator': 'Tutor Trust SG'}); w.write(path)
            print(path, len(PdfReader(path).pages), 'pages')
        br.close()

if __name__ == '__main__':
    main(sys.argv[1])
