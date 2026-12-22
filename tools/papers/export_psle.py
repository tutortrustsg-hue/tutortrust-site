"""Export a PSLE set: python3 export_psle.py <module> m:<n>,s:<paper>:<n>,..."""
import sys, os, json, shutil, subprocess, importlib, re
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
from render_psle import qm, pmarks
S = importlib.import_module(sys.argv[1]).SET; spec = sys.argv[2]
cid = sys.argv[3] if len(sys.argv) > 3 else 'psle'; slug = S['slug']
dl = os.path.join(ROOT, 'downloads', f'{cid}-practice-papers'); im = os.path.join(ROOT, 'images', 'papers'); os.makedirs(dl, exist_ok=True)
datafile = os.path.join(ROOT, 'content', 'papers', cid + '.json')
out = json.load(open(datafile)) if os.path.exists(datafile) else {}
papers = []; allq = {}
for pp in S['papers']:
    qs = []; n = 0; flat = []
    for s in pp['sections']:
        for q in s['qs']:
            n += 1; flat.append(q)
            qs.append({'n': n, 'marks': qm(q), 'topic': q['topic'], 'slug': q.get('slug') or ''})
    allq[pp['name']] = flat
    papers.append({'name': pp['name'], 'title': pp['title'], 'dur': pp['dur'], 'marks': pmarks(pp), 'qs': qs})
samples = []
for sp in spec.split(','):
    kind, pname, n = sp.split(':'); n = int(n); q = allq[pname][n - 1]
    if q['kind'] == 'mcq':
        opts = '<br>'.join(f'<b>({k})</b>&nbsp; {o}' for k, o in zip((1, 2, 3, 4), q['o']))
        samples.append({'paper': pname, 'n': n, 'topic': q['topic'], 'fig': q.get('fig') or '', 'block': True, 'text': f'<p>{q["t"]}</p><p>{opts}</p>',
                        'parts': [{'label': '', 'text': 'Choose (1), (2), (3) or (4).', 'marks': q['marks'], 'ans': f'({q["a"]}) {q["o"][q["a"] - 1]}', 'work': q['w']}]})
    else:
        samples.append({'paper': pname, 'n': n, 'topic': q['topic'], 'fig': q.get('fig') or '', 'block': True, 'text': q['text'],
                        'parts': [{'label': lab, 'text': tx, 'marks': mk, 'ans': ans, 'work': work} for lab, tx, mk, sp_, line, ans, work in q['parts']]})
out[slug] = {'papers': papers, 'samples': samples}
src = os.path.join(HERE, 'out', S['stem'])
for kind, suf in (('Practice Paper', 'practice-paper'), ('Answer Key', 'answer-key')):
    shutil.copy(f'{src} {kind}.pdf', os.path.join(dl, f'{slug}-{suf}.pdf'))
for pg, nm in ((1, 'cover'), (S.get('inside', 2), 'page')):
    subprocess.run(['pdftoppm', '-r', '60', '-png', '-f', str(pg), '-l', str(pg), '-singlefile', f'{src} Practice Paper.pdf', '/tmp/_pv'], check=True, stderr=subprocess.DEVNULL)
    i = Image.open('/tmp/_pv.png').convert('RGB'); i = i.resize((420, int(420 * i.height / i.width))); i.save(os.path.join(im, f'{slug}-{nm}.webp'), quality=80)
json.dump(out, open(datafile, 'w'), ensure_ascii=False, indent=1)
print('exported', slug, [p['marks'] for p in papers], len(samples))
