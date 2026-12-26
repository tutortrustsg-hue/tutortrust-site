"""Export science sets for the website and copy PDFs/previews.
python3 export_sci.py <module> <collection_id> slug=sample_spec ...
sample spec per slug: comma list like m:12,s:Paper 2:1,s:Paper 2:8  (m = MCQ index (1-based) in Paper 1; s = paper name : question number)"""
import sys, os, json, shutil, subprocess, importlib, re
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
from render_sci import qmarks, pmarks

mod, cid = sys.argv[1], sys.argv[2]
SPEC = dict(a.split('=', 1) for a in sys.argv[3:])
SETS = importlib.import_module(mod).SETS
dl = os.path.join(ROOT, 'downloads', f'{cid}-practice-papers'); im = os.path.join(ROOT, 'images', 'papers')
os.makedirs(dl, exist_ok=True)
datafile = os.path.join(ROOT, 'content', 'papers', cid + '.json')
out = json.load(open(datafile)) if os.path.exists(datafile) else {}

def plain(h): return re.sub('<[^>]+>', '', h)
def struct_list(pp):
    rows = []; n = 0
    for q in pp['A']:
        n += 1; rows.append({'n': n, 'marks': qmarks(q), 'topic': q['topic'], 'slug': q.get('slug') or ''})
    b = pp['B']
    rows.append({'n': f'{n+1} or {n+2}', 'marks': qmarks(b[0]), 'topic': f'Section B, choose one: {b[0]["topic"]} or {b[1]["topic"]}', 'slug': b[0].get('slug') or ''})
    return rows

for cfg in SETS:
    slug = cfg['slug']
    papers = []
    for pp in cfg['papers']:
        title = f"{pp['name']} ({pp['title']})"
        if pp['kind'] == 'mcq':
            qs = [{'n': i + 1, 'marks': 1, 'topic': q['topic'], 'slug': q['slug'] or ''} for i, q in enumerate(pp['qs'])]
        else:
            qs = struct_list(pp)
        papers.append({'name': pp['name'], 'title': pp['title'], 'dur': pp['dur'], 'marks': pmarks(pp), 'qs': qs})
    samples = []
    for spec in SPEC.get(slug, '').split(','):
        if not spec: continue
        kind, *rest = spec.split(':')
        if kind == 'm':
            i = int(rest[0]); q = cfg['papers'][0]['qs'][i - 1]
            opts = '<br>'.join(f'<b>{L}</b>&nbsp; {o}' for L, o in zip('ABCD', q['o']))
            samples.append({'paper': 'Paper 1', 'n': i, 'topic': q['topic'], 'fig': q['fig'] or '', 'block': True,
                            'text': f'<p>{q["t"]}</p><p>{opts}</p>',
                            'parts': [{'label': '', 'text': 'Choose A, B, C or D.', 'marks': 1, 'ans': q['a'], 'work': q['w']}]})
        else:
            pname, n = rest[0], int(rest[1])
            pp = next(x for x in cfg['papers'] if x['name'] == pname)
            q = (pp['A'] + pp['B'])[n - 1]
            samples.append({'paper': pname, 'n': n, 'topic': q['topic'], 'fig': q['fig'] or '', 'block': True, 'text': q['text'],
                            'parts': [{'label': lab, 'text': tx, 'marks': mk, 'ans': ans, 'work': work} for lab, tx, mk, sp, line, ans, work in q['parts']]})
    out[slug] = {'papers': papers, 'samples': samples}
    src = os.path.join(HERE, 'out', cfg['stem'])
    for kind, suf in (('Practice Paper', 'practice-paper'), ('Answer Key', 'answer-key')):
        shutil.copy(f'{src} {kind}.pdf', os.path.join(dl, f'{slug}-{suf}.pdf'))
    txt = subprocess.run(['pdftotext', '-layout', f'{src} Practice Paper.pdf', '-'], capture_output=True, text=True).stdout.split('\f')
    inside = next((k + 1 for k, t in enumerate(txt) if 'SECTION A' in t), 2)
    for pg, nm in ((1, 'cover'), (inside, 'page')):
        subprocess.run(['pdftoppm', '-r', '60', '-png', '-f', str(pg), '-l', str(pg), '-singlefile', f'{src} Practice Paper.pdf', '/tmp/_pv'], check=True, stderr=subprocess.DEVNULL)
        i = Image.open('/tmp/_pv.png').convert('RGB'); i = i.resize((420, int(420 * i.height / i.width))); i.save(os.path.join(im, f'{slug}-{nm}.webp'), quality=80)
    print('exported', slug, [len(p['qs']) for p in papers], [p['marks'] for p in papers], len(samples), 'samples, inside page', inside)
json.dump(out, open(datafile, 'w'), ensure_ascii=False, indent=1)
