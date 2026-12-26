"""Export a JC set into content/papers/jc.json + PDFs/previews: python3 export_jc.py jc_h2_maths"""
import sys, os, json, shutil, subprocess, importlib
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
S = importlib.import_module(sys.argv[1]).SET; slug = S['slug']; cid = 'jc'
datafile = os.path.join(ROOT, 'content', 'papers', cid + '.json'); out = json.load(open(datafile)) if os.path.exists(datafile) else {}
papers = []
for k, pp in enumerate(S['papers']):
    T = S['topics'][k]
    papers.append({'name': pp['name'], 'title': pp['title'], 'dur': pp['dur'], 'marks': sum(p[2] for q in pp['qs'] for p in q['parts']),
                   'qs': [{'n': i + 1, 'marks': sum(p[2] for p in q['parts']), 'topic': T[i][0], 'slug': T[i][1]} for i, q in enumerate(pp['qs'])]})
samples = []
for k, i in S['samples']:
    q = S['papers'][k]['qs'][i]
    samples.append({'paper': S['papers'][k]['name'], 'n': i + 1, 'text': q['text'], 'fig': q['fig'] or '', 'topic': S['topics'][k][i][0],
                    'parts': [{'label': p[0], 'text': p[1], 'marks': p[2], 'ans': p[5], 'work': p[6]} for p in q['parts']]})
out[slug] = {'papers': papers, 'samples': samples}
dl = os.path.join(ROOT, 'downloads', f'{cid}-practice-papers'); im = os.path.join(ROOT, 'images', 'papers'); os.makedirs(dl, exist_ok=True)
src = os.path.join(HERE, 'out', S['stem'])
for kind, suf in (('Practice Paper', 'practice-paper'), ('Answer Key', 'answer-key')):
    shutil.copy(f'{src} {kind}.pdf', os.path.join(dl, f'{slug}-{suf}.pdf'))
for pg, nm in ((1, 'cover'), (2, 'page')):
    subprocess.run(['pdftoppm', '-r', '60', '-png', '-f', str(pg), '-l', str(pg), '-singlefile', f'{src} Practice Paper.pdf', '/tmp/_pv'], check=True, stderr=subprocess.DEVNULL)
    i = Image.open('/tmp/_pv.png').convert('RGB'); i = i.resize((420, int(420 * i.height / i.width))); i.save(os.path.join(im, f'{slug}-{nm}.webp'), quality=80)
json.dump(out, open(datafile, 'w'), ensure_ascii=False, indent=1)
print('exported', slug, [p['marks'] for p in papers])
