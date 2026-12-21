"""Export Chinese papers for the website and copy PDFs/previews: python3 export_zh.py zh_s1 zh_s2 zh_s3 zh_s4"""
import sys, os, json, shutil, subprocess, importlib
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
import render_zh as RZ
EM, CW, CO = 'sec-chinese:email-practical-writing', 'sec-chinese:composition-narrative-argumentative', 'sec-chinese:comprehension-techniques'
out = {}; dl = os.path.join(ROOT, 'downloads', 'chinese-practice-papers'); im = os.path.join(ROOT, 'images', 'papers'); os.makedirs(dl, exist_ok=True)
for mod in sys.argv[1:]:
    Z = RZ.prep(importlib.import_module(mod).ZH); n = Z['sec']; slug = f'sec-{n}-g3-chinese'
    p1 = [{'n': '一', 'marks': 20, 'topic': '实用文 Email writing (choose 1 of 2, 150+ characters)', 'slug': EM},
          {'n': '二', 'marks': 40, 'topic': '作文 Composition (choose 1 of 3, 300+ characters)', 'slug': CW}]
    p2 = [{'n': i, 'marks': 1, 'topic': '综合填空 Cloze: choosing the right word', 'slug': CO} for i in range(1, 6)]
    p2 += [{'n': i, 'marks': 2, 'topic': '词语替换 Word replacement (synonyms)', 'slug': CO} for i in range(6, 11)]
    k = 11
    for g in Z['r1']:
        for q in g['qs']:
            p2.append({'n': k, 'marks': 2, 'topic': f'阅读理解一 Comprehension 1 (MCQ, practical text {g["grp"]})', 'slug': CO}); k += 1
    for g in Z['r2']:
        for q in g['qs']:
            p2.append({'n': k, 'marks': q['m'], 'topic': f'阅读理解二 Comprehension 2: {g["title"]}', 'slug': CO}); k += 1
    F = Z['fill']
    opts = '<br>'.join(f'<b>{i}</b>　' + '　'.join(f'{L}. {o}' for L, o in zip('ABCD', os_)) for i, os_ in enumerate(F['opts'], 1))
    g = Z['r1'][0]
    samples = [
     {'paper': 'Paper 2', 'n': '1–5', 'topic': '综合填空 Cloze', 'fig': '', 'block': True, 'text': f'<p>{F["text"]}</p><p>{opts}</p>',
      'parts': [{'label': '', 'text': '选出括号中最适当的词语。', 'marks': 5, 'ans': '　'.join(f'{i}. {a} {F["opts"][i-1]["ABCD".index(a)]}' for i, a in enumerate(F['ans'], 1)), 'work': ''}]},
     {'paper': 'Paper 2', 'n': f'11–{10 + len(g["qs"])}', 'topic': '阅读理解一 Comprehension 1', 'fig': '', 'block': True, 'text': f'<div class="prac" style="border:1px solid #ccc;border-radius:8px;padding:8px 12px">{g["text"]}</div>',
      'parts': [{'label': f'({chr(97 + i)})', 'text': q['t'] + '<br>' + '　'.join(f'{L}. {o}' for L, o in zip('ABCD', q['o'])), 'marks': 2, 'ans': q['a'], 'work': q.get('w', '')} for i, q in enumerate(g['qs'])]},
     {'paper': 'Paper 1', 'n': '1', 'topic': '实用文 Email writing', 'fig': '', 'block': True, 'text': Z['sw'][0],
      'parts': [{'label': '', 'text': '字数在 150 以上。', 'marks': 20, 'ans': '见评分指引与参考范文。', 'work': Z['sw_model'].replace('<p>', '').replace('</p>', '<br>')}]}]
    out[slug] = {'papers': [{'name': 'Paper 1', 'title': '写作 Writing', 'dur': '2 hours', 'marks': 60, 'qs': p1},
                            {'name': 'Paper 2', 'title': '语文应用与阅读理解 Language Use and Comprehension', 'dur': '1 hour 30 minutes', 'marks': 70, 'qs': p2}], 'samples': samples}
    assert sum(q['marks'] for q in p2) == 70
    src = os.path.join(HERE, 'out', f'TTSG Sec {n} G3 Chinese')
    for kind, suf in (('Practice Paper', 'practice-paper'), ('Answer Key', 'answer-key')):
        shutil.copy(f'{src} {kind}.pdf', os.path.join(dl, f'{slug}-{suf}.pdf'))
    for pg, nm in ((1, 'cover'), (6, 'page')):
        subprocess.run(['pdftoppm', '-r', '60', '-png', '-f', str(pg), '-l', str(pg), '-singlefile', f'{src} Practice Paper.pdf', '/tmp/_pv'], check=True, stderr=subprocess.DEVNULL)
        i = Image.open('/tmp/_pv.png').convert('RGB'); i = i.resize((420, int(420 * i.height / i.width))); i.save(os.path.join(im, f'{slug}-{nm}.webp'), quality=80)
    print('exported', slug)
json.dump(out, open(os.path.join(ROOT, 'content', 'papers', 'chinese.json'), 'w'), ensure_ascii=False, indent=1)
