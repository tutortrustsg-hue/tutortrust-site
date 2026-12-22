"""Export the GP set into content/papers/jc.json + PDFs/previews: python3 export_gp.py jc_gp"""
import sys, os, json, shutil, subprocess, importlib
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
S = importlib.import_module(sys.argv[1]).SET; slug = S['slug']; G = 'general-paper:'
ES = [G + x for x in ('media-and-social-media', 'singapore-society', 'crime-and-justice', 'science-and-technology', 'arts-and-culture', 'sports', 'media-and-social-media', 'globalisation')]
datafile = os.path.join(ROOT, 'content', 'papers', 'jc.json'); out = json.load(open(datafile))
p1 = [{'n': i, 'marks': 50, 'topic': 'Essay: ' + q.replace('“', '').replace('”', '')[:90], 'slug': ES[i - 1]} for i, (q, _) in enumerate(S['ESSAYS'], 1)]
lab = {'1': 'Passage 1', '2': 'Passage 2', '1+3': 'Passages 1 and 3', '2+3': 'Passages 2 and 3', 'app': 'Application question'}
kind = lambda q: 'summary (120 words)' if q['a'] == 'summary' else ('application to your society' if q['a'] == 'app' else ('comparing passages' if '+' in q['p'] else 'short answer'))
p2 = [{'n': i, 'marks': q['m'], 'topic': f'{lab[q["p"]]}: {kind(q)}', 'slug': G + 'paper-2-comprehension-skills'} for i, q in enumerate(S['QS'], 1)]
p2.append({'n': 'L', 'marks': 15, 'topic': 'Language (summary and application question)', 'slug': G + 'paper-2-comprehension-skills'})
assert sum(q['marks'] for q in p2) == 50
P = S['passages']
samples = [
 {'paper': 'Paper 1', 'n': '1–8', 'topic': 'Essay questions', 'fig': '', 'block': True, 'text': 'Choose one question and write an essay of 500 to 800 words.',
  'parts': [{'label': f'({i})', 'text': q, 'marks': 50, 'ans': 'See the planning notes.', 'work': g} for i, (q, g) in enumerate(S['ESSAYS'][:4], 1)]},
 {'paper': 'Paper 2', 'n': '1–5', 'topic': 'Passage 1 questions', 'fig': '', 'block': True, 'text': f'<b>Passage 1: {P[0][0]}</b><br>' + '<br><br>'.join(P[0][1]),
  'parts': [{'label': f'({i})', 'text': q['t'], 'marks': q['m'], 'ans': q['a'], 'work': ''} for i, q in enumerate(S['QS'][:5], 1)]},
 {'paper': 'Paper 2', 'n': '6', 'topic': 'Summary', 'fig': '', 'block': True, 'text': f'<b>Passage 2: {P[1][0]}</b><br>' + '<br><br>'.join(P[1][1]),
  'parts': [{'label': '', 'text': S['QS'][5]['t'], 'marks': 8, 'ans': 'Up to 8 content points.', 'work': '<ol>' + ''.join(f'<li>{x}</li>' for x in S['SUMMARY_POINTS']) + '</ol><b>Model summary:</b> ' + S['SUMMARY_MODEL']}]}]
out[slug] = {'papers': [{'name': 'Paper 1', 'title': 'Essay', 'dur': '1 hour 30 minutes', 'marks': 50, 'qs': p1},
                        {'name': 'Paper 2', 'title': 'Comprehension', 'dur': '1 hour 30 minutes', 'marks': 50, 'qs': p2}], 'samples': samples}
dl = os.path.join(ROOT, 'downloads', 'jc-practice-papers'); im = os.path.join(ROOT, 'images', 'papers')
src = os.path.join(HERE, 'out', S['stem'])
for k, suf in (('Practice Paper', 'practice-paper'), ('Answer Key', 'answer-key')):
    shutil.copy(f'{src} {k}.pdf', os.path.join(dl, f'{slug}-{suf}.pdf'))
for pg, nm in ((1, 'cover'), (5, 'page')):
    subprocess.run(['pdftoppm', '-r', '60', '-png', '-f', str(pg), '-l', str(pg), '-singlefile', f'{src} Practice Paper.pdf', '/tmp/_pv'], check=True, stderr=subprocess.DEVNULL)
    i = Image.open('/tmp/_pv.png').convert('RGB'); i = i.resize((420, int(420 * i.height / i.width))); i.save(os.path.join(im, f'{slug}-{nm}.webp'), quality=80)
json.dump(out, open(datafile, 'w'), ensure_ascii=False, indent=1)
print('exported', slug)
