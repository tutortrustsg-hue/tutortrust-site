"""Export the PSLE English set to content/papers/psle.json and copy PDFs/previews: python3 export_psle_en.py psle_english"""
import sys, os, json, shutil, subprocess, importlib
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
S = importlib.import_module(sys.argv[1]).SET; slug = S['slug']; P = S['slug'].split('-')[0]
N6 = S.get('nslug', 'p6-english:'); CID = sys.argv[2] if len(sys.argv) > 2 else 'psle'
datafile = os.path.join(ROOT, 'content', 'papers', CID + '.json'); out = json.load(open(datafile))
SL = S.get('slugs', {})
p1 = [{'n': 'SW', 'marks': 14, 'topic': S.get('sw_topic', 'Situational writing: email to a cousin about a Swap & Share Day (one point needs your own idea)'), 'slug': SL.get('sw', N6 + 'situational-writing-psle')},
      {'n': 'CW', 'marks': 36, 'topic': S.get('cw_topic', 'Continuous writing: “a difficult choice”, with three pictures (at least 150 words)'), 'slug': SL.get('cw', N6 + 'continuous-writing-psle')}]
p2 = []; n = 0
for q in S['grammar'] + S['vocab'] + S['vcloze'] + S['vt']:
    n += 1; p2.append({'n': n, 'marks': 1, 'topic': q['topic'], 'slug': q['slug']})
for i in range(26, 36): p2.append({'n': i, 'marks': 1, 'topic': 'Grammar cloze (word box)', 'slug': SL.get('ed', N6 + 'editing-cloze-psle')})
for i, (w, c, kind) in enumerate(S['ed_ans'], 36): p2.append({'n': i, 'marks': 1, 'topic': f'Editing: {kind}', 'slug': SL.get('ed', N6 + 'editing-cloze-psle')})
for i in range(46, 61): p2.append({'n': i, 'marks': 1, 'topic': 'Comprehension cloze', 'slug': SL.get('cc', 'p5-english:cloze-passages')})
for i in range(61, 66): p2.append({'n': i, 'marks': 2, 'topic': 'Synthesis and transformation', 'slug': SL.get('syn', N6 + 'synthesis-advanced')})
for i, q in enumerate(S['oe'], 66): p2.append({'n': i, 'marks': q['m'], 'topic': q['topic'], 'slug': q['slug']})
assert sum(q['marks'] for q in p2) == 90, sum(q['marks'] for q in p2)
syn = S['syn']
samples = [
 {'paper': 'Paper 2', 'n': '21–25', 'topic': 'Visual text comprehension (two texts)', 'block': True, 'fig': S['vt1'], 'text': 'Study Text 1 (the poster) and Text 2 (the email), then answer the questions.' + S['vt2'],
  'parts': [{'label': f'({k})', 'text': q['t'] + '<br>' + ' &nbsp; '.join(f'({j}) {o}' for j, o in enumerate(q['o'], 1)), 'marks': 1, 'ans': f'({q["a"]}) {q["o"][q["a"] - 1]}', 'work': q['w']} for k, q in enumerate(S['vt'], 21)]},
 {'paper': 'Paper 2', 'n': '61–65', 'topic': 'Synthesis and transformation', 'block': True, 'fig': '', 'text': 'Rewrite the given sentence(s) using the word(s) provided. Your answer must be one sentence and the meaning must stay the same.',
  'parts': [{'label': f'({k})', 'text': f'{s[0]}<br><i>{s[1]} … {s[2]}</i>', 'marks': 2, 'ans': s[3], 'work': ''} for k, s in enumerate(syn, 61)]},
 {'paper': 'Paper 1', 'n': 'SW', 'topic': 'Situational writing', 'block': True, 'fig': S['sw']['poster'], 'text': S['sw']['task'],
  'parts': [{'label': '', 'text': 'Write the email.', 'marks': 14, 'ans': 'See the marking guide and model answer.', 'work': S['sw']['guide'] + '<br><br><b>Model answer:</b><br>' + S['sw']['model'].replace('<p>', '').replace('</p>', '<br><br>')}]}]
out[slug] = {'papers': [{'name': 'Paper 1', 'title': 'Writing', 'dur': '1 hour 10 minutes', 'marks': 50, 'qs': p1},
                        {'name': 'Paper 2', 'title': 'Language Use and Comprehension', 'dur': '1 hour 50 minutes', 'marks': 90, 'qs': p2}], 'samples': samples}
dl = os.path.join(ROOT, 'downloads', CID + '-practice-papers'); os.makedirs(dl, exist_ok=True); im = os.path.join(ROOT, 'images', 'papers')
src = os.path.join(HERE, 'out', S['stem'])
for kind, suf in (('Practice Paper', 'practice-paper'), ('Answer Key', 'answer-key')):
    shutil.copy(f'{src} {kind}.pdf', os.path.join(dl, f'{slug}-{suf}.pdf'))
for pg, nm in ((1, 'cover'), (S.get('inside', 2), 'page')):
    subprocess.run(['pdftoppm', '-r', '60', '-png', '-f', str(pg), '-l', str(pg), '-singlefile', f'{src} Practice Paper.pdf', '/tmp/_pv'], check=True, stderr=subprocess.DEVNULL)
    i = Image.open('/tmp/_pv.png').convert('RGB'); i = i.resize((420, int(420 * i.height / i.width))); i.save(os.path.join(im, f'{slug}-{nm}.webp'), quality=80)
json.dump(out, open(datafile, 'w'), ensure_ascii=False, indent=1)
print('exported', slug, [len(p1), len(p2)])
