"""Export question topics + sample questions of a set module for the website: python3 export.py s2_maths sec-2-maths"""
import json, sys, os, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sets'))
m = importlib.import_module(sys.argv[1]); cid = sys.argv[2]
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
out = {}
for st in m.SETS:
    slug = st['slug']; T = m.TOPICS[slug]
    papers = []
    for k, pp in enumerate(st['papers']):
        assert len(pp['qs']) == len(T[k]), (slug, k, len(pp['qs']), len(T[k]))
        papers.append({'name': pp['name'], 'dur': pp['dur'], 'marks': pp['marks'], 'qs': [{'n': i+1, 'marks': sum(p[2] for p in q['parts']), 'topic': T[k][i][0], 'slug': T[k][i][1]} for i, q in enumerate(pp['qs'])]})
    samples = []
    for k, i in m.SAMPLES[slug]:
        q = st['papers'][k]['qs'][i]
        samples.append({'paper': st['papers'][k]['name'], 'n': i+1, 'text': q['text'], 'fig': q['fig'] or '', 'topic': T[k][i][0],
                        'parts': [{'label': p[0], 'text': p[1], 'marks': p[2], 'ans': p[5], 'work': p[6]} for p in q['parts']]})
    out[slug] = {'papers': papers, 'samples': samples}
path = os.path.join(ROOT, 'content', 'papers', cid + '.json')
json.dump(out, open(path, 'w'), ensure_ascii=False, indent=1)
print(path, {k: [len(p['qs']) for p in v['papers']] for k, v in out.items()})
