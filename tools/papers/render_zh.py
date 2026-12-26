"""Secondary Chinese (G3) Paper 1 (写作) and Paper 2 (语文应用与阅读理解) practice papers.
python3 render_zh.py zh_s1 [zh_s2 ...]  -> out/TTSG Sec N G3 Chinese Practice Paper.pdf / Answer Key.pdf"""
import sys, os, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
import render as R
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

NUM = {1: '一', 2: '二', 3: '三', 4: '四'}
CSS_ZH = '''
body{font-family:"Noto Sans CJK SC",Inter,sans-serif}
.zs{font-family:"Noto Serif CJK SC",serif}
.sec-h{font-size:13pt;font-weight:800;margin:5mm 0 1mm;letter-spacing:.05em}
.sec-i{color:#333;margin:0 0 3mm;font-size:10pt}
.task{border:1.3px solid #111;border-radius:2mm;padding:3mm 5mm;margin:2mm 0 4mm;break-inside:avoid;line-height:1.75}
.task .tn{font-weight:800;margin-right:2mm}
.mail{border:1px solid #9aa7bf;background:#f7f9fd;border-radius:2mm;padding:2.5mm 4mm;margin:2mm 0;font-family:"Noto Serif CJK SC",serif;font-size:10.2pt;line-height:1.8}
.mail .hd{font-family:"Noto Sans CJK SC",sans-serif;font-size:9pt;color:#444;border-bottom:1px solid #cfd7e6;padding-bottom:1mm;margin-bottom:1.5mm}
.topics li{margin:3mm 0;line-height:1.7}
.passage{font-family:"Noto Serif CJK SC",serif;font-size:10.6pt;line-height:1.95;margin:2mm 0 4mm}
.passage h4{font-family:"Noto Sans CJK SC",sans-serif;text-align:center;margin:0 0 2mm;font-size:12pt}
.passage p{margin:0 0 1.6mm;text-indent:2em;text-align:justify;position:relative}
.passage p .pn{position:absolute;left:-2em;text-indent:0;font-family:Inter,sans-serif;font-size:8pt;color:#777;font-weight:700;top:.35em}
.opt{display:grid;grid-template-columns:repeat(4,1fr);gap:1mm 4mm;margin:1mm 0 2.5mm 9mm;font-size:10.2pt}
.opt.c2{grid-template-columns:repeat(2,1fr)}.opt.c1{grid-template-columns:1fr}
.opt b{margin-right:1.6mm}
.q2{display:flex;gap:3mm;margin:2.5mm 0 1mm;break-inside:avoid;line-height:1.7}
.q2 .qn{font-weight:800;width:7mm;flex:none}.q2 .tx{flex:1}.q2 .mk{font-weight:600;white-space:nowrap}
.rl{height:8.5mm;border-bottom:1px solid #9a9a9a}.lines{margin:0 0 2mm 10mm;break-inside:avoid}
.blank{display:inline-block;min-width:22mm;border-bottom:1px solid #111;text-align:center}
.prac{border:1.4px solid #111;border-radius:2.5mm;padding:3mm 5mm;margin:2mm 0 3mm;background:#fcfcfc;break-inside:avoid;font-size:10pt;line-height:1.75}
.prac h4{margin:0 0 1.5mm;font-size:12pt;text-align:center}
.grp{font-weight:800;margin:4mm 0 1mm;color:#1f3c88}
u{text-decoration:underline;text-underline-offset:2px}
.akt td.a{font-family:"Noto Sans CJK SC",sans-serif}
.model{font-family:"Noto Serif CJK SC",serif;line-height:1.9;font-size:10.2pt;border:1px solid #ddd;border-radius:2mm;padding:3mm 5mm;margin:2mm 0}
.model p{margin:0 0 1.5mm}
table.dt{border-collapse:collapse;font-size:10pt}table.dt td,table.dt th{border:1px solid #555;padding:1mm 4mm;text-align:center}table.dt th{background:#f2f6fc}
.prac h4{line-height:1.4}
'''

def lines(n): return '<div class="lines">' + '<div class="rl"></div>' * n + '</div>' if n else ''

def cover(Z, title, dur, marks, instr):
    return f'''<section class="cover">
<div class="top">{R.LOGO_IMG('17mm')}<div class="tag">Free practice paper by Tutor Trust SG<br><b>tutortrust.sg</b> · WhatsApp +65 9388 8700</div></div>
<h1>中学{NUM[Z['sec']]}年级 · {Z.get('exam_zh', '年终考试模拟卷')}</h1>
<h2>华文（G3）Chinese Language</h2>
<h3>{title} &nbsp;·&nbsp; Set A</h3>
<div class="dur">{dur} &nbsp;·&nbsp; {marks} 分</div>
<div class="idbox"><div>姓名 NAME</div><div>班级 CLASS</div><div>日期 DATE</div></div>
<div class="instr"><b class="h">考生须知</b><ul>{''.join(f'<li>{i}</li>' for i in instr)}</ul></div>
<div class="bottom"><div class="marksbox">评分 For marker’s use<div class="m">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ {marks}</div></div>
<div class="promo">本试卷由 <b>Tutor Trust SG</b> 根据新加坡教育部中学华文（G3）课程标准及{Z.get('fmt', '学校年终考试')}的格式编写，所有篇章与题目均为原创。答案与评分指引另附。<br>
<b>需要华文补习老师？</b> 免费为您配对合格的家教或网课老师：<b>tutortrust.sg</b> · WhatsApp <b>+65 9388 8700</b></div></div>
</section>'''

def end(Z):
    return ('<div class="endwrap"><div class="endp">— 试卷完 END OF PAPER —</div><div class="endbox"><b>考得怎么样？</b> 用 Tutor Trust SG 的答案自己批改。如果得分低于六成，或者总在同一类题目失分，几个星期的一对一辅导会很有帮助。<br>'
            '免费华文笔记：<b>tutortrust.sg/resources/sec-chinese</b> &nbsp;·&nbsp; 找老师：<b>tutortrust.sg/contact</b> &nbsp;·&nbsp; WhatsApp <b>+65 9388 8700</b></div></div>')

def paper1(Z):
    h = cover(Z, '试卷一 · 写作 Paper 1 Writing', '2 小时', 60, [
        '本试卷分为<b>实用文</b>和<b>作文</b>两项。', '细读每一项的说明后才作答。', '答案写在作答纸或原稿纸上。不必抄题，但必须写明题目号数。', '写作时可以使用词典。'])
    h += '<div class="sec-h">一　实用文（任选一题，字数在150以上，占20分）</div>'
    for i, t in enumerate(Z['sw'], 1):
        h += f'<div class="task"><span class="tn">{i}</span>{t}</div>'
    h += '<div class="sec-h">二　作文（任选一题，字数在300以上，占40分）</div><ol class="topics" start="3">'
    h += ''.join(f'<li>{t}</li>' for t in Z['cw']) + '</ol>'
    return h + end(Z)

def mcq_opts(o):
    L = max(len(x) for x in o); c = '' if L <= 6 else ('c2' if L <= 16 else 'c1')
    return f'<div class="opt {c}">' + ''.join(f'<div><b>{k}</b>{x}</div>' for k, x in zip('ABCD', o)) + '</div>'

def paper2(Z):
    h = '<div class="newpaper"></div>' + cover(Z, '试卷二 · 语文应用与阅读理解 Paper 2', '1 小时 30 分钟', 70, [
        '本试卷有三项试题：语文应用、阅读理解一和阅读理解二。', '细读每一项的说明后才作答。', '选择题请把答案（A、B、C 或 D）写在括号内；其他题目把答案写在横线上。', '本试卷共 30 题，满分 70 分。'])
    F = Z['fill']
    h += '<div class="sec-h">一　语文应用</div><div class="grp">A 组　综合填空（每题 1 分，共 5 分）</div><div class="sec-i">根据短文的内容和上下文的意思，选出括号中最适当的词语。</div>'
    h += f'<div class="passage"><p>{F["text"]}</p></div>'
    for i, o in enumerate(F['opts'], 1):
        h += f'<div class="q2"><span class="qn">{i}</span><span class="tx">（　　）</span></div>' + mcq_opts(o)
    h += '<div class="grp">B 组　词语替换（每题 2 分，共 10 分）</div><div class="sec-i">根据句子的意思，写出一个可以替换画线部分的词语，意思不变。</div>'
    for i, r in enumerate(Z['rep'], 6):
        h += f'<div class="q2"><span class="qn">{i}</span><span class="tx">{r["s"]}</span><span class="mk">[2]</span></div><div class="lines" style="margin-left:10mm">答：<span class="blank" style="min-width:45mm">&nbsp;</span></div>'
    h += '<div class="sec-h" style="break-before:page">二　阅读理解一（每题 2 分，共 20 分）</div><div class="sec-i">阅读下列语料，然后选出最适当的答案。</div>'
    n = 11
    for g in Z['r1']:
        k = n + len(g['qs']) - 1
        h += f'<div class="grp">{g["grp"]} 组（第 {n} 至 {k} 题）</div><div class="prac">{g["text"]}</div>'
        for q in g['qs']:
            h += f'<div class="q2"><span class="qn">{n}</span><span class="tx">{q["t"]}</span><span class="mk">（　　）</span></div>' + mcq_opts(q['o']); n += 1
    h += '<div class="sec-h" style="break-before:page">三　阅读理解二（10 题，共 35 分）</div><div class="sec-i">根据短文的内容，完成下列各题，并把答案写在横线上。</div>'
    for g in Z['r2']:
        k = n + len(g['qs']) - 1
        h += f'<div class="grp">{g["grp"]} 组（第 {n} 至 {k} 题）</div><div class="passage">' + (f'<h4>{g["title"]}</h4>' if g.get('title') else '') + ''.join(f'<p><span class="pn">{i}</span>{t}</p>' for i, t in enumerate(g['paras'], 1)) + '</div>'
        for q in g['qs']:
            h += f'<div class="q2"><span class="qn">{n}</span><span class="tx">{q["t"]}</span><span class="mk">[{q["m"]}]</span></div>' + lines(q['l']); n += 1
    return h + end(Z)

def key(Z):
    h = f'''<div class="akcover">{R.LOGO_IMG('14mm')}<div style="text-align:right"><h1>答案 Answer Key</h1><p>中学{NUM[Z['sec']]}年级 华文（G3）· 试卷一与试卷二（Set A）</p></div></div>
<div class="note">意思相同的答案也可接受。阅读理解二的答案以“；”分开得分点。作文与实用文请参考评分指引，最好请老师批改。</div>'''
    h += '<h2>试卷一　写作</h2><h3 style="margin:2mm 0 1mm">实用文评分指引（20 分：内容 10 分 + 语文与结构 10 分）</h3>' + f'<div>{Z["sw_guide"]}</div>'
    h += f'<h3 style="margin:3mm 0 1mm">第 1 题参考范文</h3><div class="model">{Z["sw_model"]}</div>'
    h += '<h3 style="margin:3mm 0 1mm">作文提示（40 分：内容 20 分 + 语文与结构 20 分）</h3><ul>' + ''.join(f'<li style="margin:1.5mm 0">{t}</li>' for t in Z['cw_guide']) + '</ul>'
    h += '<h2 style="break-before:page">试卷二　语文应用与阅读理解</h2><table class="akt"><tr><th>题号</th><th>答案</th><th>说明</th><th>分数</th></tr>'
    F = Z['fill']
    for i, (o, a) in enumerate(zip(F['opts'], F['ans']), 1):
        h += f'<tr><td class="n">{i}</td><td class="a"><b>{a}</b>　{o["ABCD".index(a)]}</td><td class="w">综合填空</td><td class="m">1</td></tr>'
    for i, r in enumerate(Z['rep'], 6):
        h += f'<tr><td class="n">{i}</td><td class="a">{r["a"]}</td><td class="w">{r.get("w", "词语替换")}</td><td class="m">2</td></tr>'
    n = 11
    for g in Z['r1']:
        for q in g['qs']:
            h += f'<tr><td class="n">{n}</td><td class="a"><b>{q["a"]}</b></td><td class="w">{q.get("w", "")}</td><td class="m">2</td></tr>'; n += 1
    for g in Z['r2']:
        for q in g['qs']:
            h += f'<tr><td class="n">{n}</td><td class="a">{q["a"]}</td><td class="w">{q.get("w", "")}</td><td class="m">{q["m"]}</td></tr>'; n += 1
    h += '<tr><td></td><td class="a"><b>总分</b></td><td></td><td class="m"><b>70</b></td></tr></table>'
    h += '<div class="endbox" style="margin-top:6mm"><b>需要老师帮忙批改作文？</b> Tutor Trust SG 为中学生配对经验丰富的一对一华文老师（家教或网课），家长免费配对。<b>tutortrust.sg/contact</b> · WhatsApp <b>+65 9388 8700</b></div>'
    return h

def _shuf(o, a, seed):
    import random, re
    if all(re.match(r'[\d上下]', x) for x in o): return o, a   # keep ordered numbers / times in order
    idx = list(range(4)); random.Random(seed).shuffle(idx)
    return [o[i] for i in idx], 'ABCD'[idx.index('ABCD'.index(a))]

def prep(Z):
    """Shuffle MCQ options (deterministic per level) so the answer letters are spread out."""
    if Z.get('_prepped'): return Z
    F = Z['fill']
    for i in range(5):
        F['opts'][i], F['ans'][i] = _shuf(F['opts'][i], F['ans'][i], Z['sec'] * 7919 + i * 31)
    k = 0
    for g in Z['r1']:
        for q in g['qs']:
            q['o'], q['a'] = _shuf(q['o'], q['a'], Z['sec'] * 1000 + 50 + k); k += 1
    Z['_prepped'] = True
    return Z

def check(Z):
    F = Z['fill']; assert len(F['opts']) == 5 and len(F['ans']) == 5 and F['text'].count('（ ') + F['text'].count('(') >= 0
    assert len(Z['rep']) == 5 and len(Z['sw']) == 2 and len(Z['cw']) == 3
    r1 = [q for g in Z['r1'] for q in g['qs']]; assert len(r1) == 10, len(r1)
    for q in r1: assert q['a'] in 'ABCD' and len(q['o']) == 4
    r2 = [q for g in Z['r2'] for q in g['qs']]; assert len(r2) == 10, len(r2)
    assert sum(q['m'] for q in r2) == 35, sum(q['m'] for q in r2)

def page(body):
    return f'<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8"><style>{R.CSS}{CSS_ZH}</style></head><body>{R.wm()}<div class="content">{body}</div></body></html>'

def main(mods):
    with sync_playwright() as pw:
        br = pw.chromium.launch(); pg = br.new_page()
        for mod in mods:
            Z = prep(importlib.import_module(mod).ZH); check(Z)
            stem = f'TTSG Sec {Z["sec"]} G3 Chinese'
            for kind, body, label in (('Practice Paper', paper1(Z) + paper2(Z), f'Secondary {Z["sec"]} Chinese (G3) · Practice Paper Set A'),
                                      ('Answer Key', key(Z), f'Secondary {Z["sec"]} Chinese (G3) · Answer Key')):
                pg.set_content(page(body), wait_until='load')
                path = f'{R.OUT}/{stem} {kind}.pdf'
                pg.pdf(path=path, format='A4', print_background=True, display_header_footer=True, header_template=R.header(label), footer_template=R.footer(),
                       margin=dict(top='21mm', bottom='17mm', left='18mm', right='15mm'))
                w = PdfWriter(clone_from=path)
                w.add_metadata({'/Title': f'Secondary {Z["sec"]} Chinese (G3) {kind} (Set A) - Tutor Trust SG', '/Author': 'Tutor Trust SG (tutortrust.sg)', '/Subject': f'Sec {Z["sec"]} Chinese practice', '/Creator': 'Tutor Trust SG'})
                w.write(path); print(path, len(PdfReader(path).pages), 'pages')
        br.close()

if __name__ == '__main__':
    main(sys.argv[1:])
