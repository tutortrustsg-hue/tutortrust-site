"""Export a Chinese set into content/papers/<collection>.json + PDFs/previews:
python3 export_psle_zh.py psle_chinese   ·   python3 export_psle_zh.py p5_chinese primary p5-chinese"""
import sys, os, json, shutil, subprocess, importlib
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
S = importlib.import_module(sys.argv[1]).SET; slug = S['slug']
COL = sys.argv[2] if len(sys.argv) > 2 else 'psle'
N = sys.argv[3] if len(sys.argv) > 3 else 'p6-chinese'
notes = sorted(f[3:-3] for f in os.listdir(os.path.join(ROOT, 'content', 'notes', N)) if f.endswith('.md'))
def nt(*keys):
    for k in keys:
        for n in notes:
            if k in n: return f'{N}:{n}'
    return ''
datafile = os.path.join(ROOT, 'content', 'papers', COL + '.json'); out = json.load(open(datafile))
p1 = [{'n': '1', 'marks': 40, 'topic': '作文 Composition: choose 命题作文 (topic) or 看图作文 (6 pictures, the last one a question mark), at least 100 characters', 'slug': nt('composition', 'writing', 'zuowen')}]
p2 = []; n = 0
for q in S['LU']: n += 1; p2.append({'n': n, 'marks': 2, 'topic': '语文应用 Language use (pinyin, characters, words, sentences)', 'slug': nt('vocab', 'language', 'word', 'idiom', 'sentence')})
for q in S['CLOZE']: n += 1; p2.append({'n': n, 'marks': 2, 'topic': '短文填空 Cloze passage (MCQ)', 'slug': nt('cloze', 'language', 'idiom')})
for q in S['R1']: n += 1; p2.append({'n': n, 'marks': 2, 'topic': '阅读理解一 Comprehension 1 (MCQ)', 'slug': nt('comprehension', 'reading')})
for q in S['DLG']: n += 1; p2.append({'n': n, 'marks': 2, 'topic': '完成对话 Completing a dialogue (MCQ)', 'slug': nt('dialogue', 'oral', 'comprehension')})
for q in S['R2A']: n += 1; p2.append({'n': n, 'marks': q['m'], 'topic': '阅读理解二 Comprehension 2: notice' + (' + 书面互动 written reply' if q['m'] == 4 else ''), 'slug': nt('practical', 'interaction', 'comprehension')})
for q in S['R2B']: n += 1; p2.append({'n': n, 'marks': q['m'], 'topic': '阅读理解二 Comprehension 2: story (open-ended)', 'slug': nt('comprehension', 'reading')})
assert sum(q['marks'] for q in p2) == 90
opts = lambda q: '　'.join(f'({k}) {o}' for k, o in enumerate(q['o'], 1))
samples = [
 {'paper': 'Paper 2', 'n': '1–5', 'topic': '语文应用 Language use', 'fig': '', 'block': True, 'text': '选出最适当的答案。',
  'parts': [{'label': f'({k})', 'text': q['t'] + '<br>' + opts(q), 'marks': 2, 'ans': f'({q["a"]}) {q["o"][q["a"] - 1]}', 'work': q['w']} for k, q in enumerate(S['LU'][:5], 1)]},
 {'paper': 'Paper 2', 'n': '30–34', 'topic': '阅读理解二 Notice + 书面互动', 'fig': '', 'block': True, 'text': f'<div style="border:1px solid #ccc;border-radius:8px;padding:8px 12px">{S["NOTICE"]}</div>',
  'parts': [{'label': f'({k})', 'text': q['t'], 'marks': q['m'], 'ans': q['a'], 'work': ''} for k, q in enumerate(S['R2A'], 30)]},
 {'paper': 'Paper 2', 'n': '26–29', 'topic': '完成对话 Completing a dialogue', 'fig': '', 'block': True, 'text': S['DLG_TEXT'],
  'parts': [{'label': f'({k})', 'text': opts(q), 'marks': 2, 'ans': f'({q["a"]}) {q["o"][q["a"] - 1]}', 'work': ''} for k, q in enumerate(S['DLG'], 26)]}]
out[slug] = {'papers': [{'name': 'Paper 1', 'title': '作文 Composition', 'dur': '50 minutes', 'marks': 40, 'qs': p1},
                        {'name': 'Paper 2', 'title': '语文应用与阅读理解 Language Use and Comprehension', 'dur': '1 hour 40 minutes', 'marks': 90, 'qs': p2}], 'samples': samples}
dl = os.path.join(ROOT, 'downloads', COL + '-practice-papers'); im = os.path.join(ROOT, 'images', 'papers')
src = os.path.join(HERE, 'out', S['stem'])
for kind, suf in (('Practice Paper', 'practice-paper'), ('Answer Key', 'answer-key')):
    shutil.copy(f'{src} {kind}.pdf', os.path.join(dl, f'{slug}-{suf}.pdf'))
for pg, nm in ((1, 'cover'), (2, 'page')):
    subprocess.run(['pdftoppm', '-r', '60', '-png', '-f', str(pg), '-l', str(pg), '-singlefile', f'{src} Practice Paper.pdf', '/tmp/_pv'], check=True, stderr=subprocess.DEVNULL)
    i = Image.open('/tmp/_pv.png').convert('RGB'); i = i.resize((420, int(420 * i.height / i.width))); i.save(os.path.join(im, f'{slug}-{nm}.webp'), quality=80)
json.dump(out, open(datafile, 'w'), ensure_ascii=False, indent=1)
print('exported', slug, set(q['slug'] for q in p1 + p2))
