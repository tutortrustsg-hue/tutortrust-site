"""Export H2 Economics into content/papers/jc.json + PDFs/previews: python3 export_econ.py jc_h2_econs"""
import sys, os, json, shutil, subprocess, importlib, re
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'sets')]
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
S = importlib.import_module(sys.argv[1]).SET; slug = S['slug']; E1, E2 = 'jc1-economics:', 'jc2-economics:'
T1 = [('Data response: comparing price data', E1 + 'demand-supply'), ('Data response: cost structure', E1 + 'demand-supply'), ('Demand and supply diagram', E1 + 'demand-supply'),
      ('Price elasticity of demand', E1 + 'elasticities'), ('Monopolistic competition', E1 + 'firms-market-structures'), ('Cross elasticity: substitutes and complements', E1 + 'elasticities'), ('Discuss: price ceilings vs targeted help', E1 + 'market-failure')]
T2 = [('Data response: inflation trend', E2 + 'macroeconomic-goals'), ('Cost-push inflation', E2 + 'macroeconomic-goals'), ('Exchange-rate-centred monetary policy', E2 + 'fiscal-monetary-exchange-rate'),
      ('AD/AS: fall in external demand', E2 + 'national-income-ad-as'), ('Trade tensions and the balance of trade', E2 + 'international-trade'), ('Discuss: should the currency weaken?', E2 + 'fiscal-monetary-exchange-rate')]
datafile = os.path.join(ROOT, 'content', 'papers', 'jc.json'); out = json.load(open(datafile))
lab = lambda t: re.match(r'(\([a-z]\)(\([ivx]+\))?)', t).group(1)
p1 = [{'n': f'CS1 {lab(q["t"])}', 'marks': q['m'], 'topic': T1[i][0], 'slug': T1[i][1]} for i, q in enumerate(S['CS'][0]['qs'])] + [{'n': f'CS2 {lab(q["t"])}', 'marks': q['m'], 'topic': T2[i][0], 'slug': T2[i][1]} for i, q in enumerate(S['CS'][1]['qs'])]
ET = [E1 + 'elasticities', E1 + 'firms-market-structures', E1 + 'market-failure', E2 + 'supply-side-policies', E2 + 'international-trade', E2 + 'macroeconomic-goals']
p2 = [{'n': i, 'marks': 25, 'topic': ('Micro: ' if s == 'A' else 'Macro: ') + re.sub('<[^>]+>', ' ', q).split('[10]')[0].replace('(a) ', '').strip(), 'slug': ET[i - 1]} for i, (s, q, _) in enumerate(S['ESSAYS'], 1)]
assert sum(q['marks'] for q in p1) == 60
cs = S['CS'][0]
samples = [{'paper': 'Paper 1', 'n': 'CS1', 'topic': 'Case study: the rising cost of coffee', 'fig': '', 'block': True,
            'text': S['NOTE'] + ''.join(d if isinstance(d, str) else f'<p><b>{d[0]}</b><br>{d[1]}</p>' for d in cs['data'][:3]),
            'parts': [{'label': lab(q['t']), 'text': q['t'][len(lab(q['t'])):].strip(), 'marks': q['m'], 'ans': q['a'], 'work': ''} for q in cs['qs'][:4]]},
           {'paper': 'Paper 2', 'n': '1–6', 'topic': 'Essay questions', 'fig': '', 'block': True, 'text': 'Answer three questions, at least one from each section. Each carries 25 marks.',
            'parts': [{'label': f'({i})', 'text': q, 'marks': 25, 'ans': 'See the outline.', 'work': g} for i, (s, q, g) in enumerate(S['ESSAYS'][:3], 1)]}]
out[slug] = {'papers': [{'name': 'Paper 1', 'title': 'Case Studies', 'dur': '2 hours 30 minutes', 'marks': 60, 'qs': p1},
                        {'name': 'Paper 2', 'title': 'Essays (answer 3 of 6)', 'dur': '2 hours 30 minutes', 'marks': 75, 'qs': p2}], 'samples': samples}
dl = os.path.join(ROOT, 'downloads', 'jc-practice-papers'); im = os.path.join(ROOT, 'images', 'papers')
src = os.path.join(HERE, 'out', S['stem'])
for k, suf in (('Practice Paper', 'practice-paper'), ('Answer Key', 'answer-key')):
    shutil.copy(f'{src} {k}.pdf', os.path.join(dl, f'{slug}-{suf}.pdf'))
for pg, nm in ((1, 'cover'), (2, 'page')):
    subprocess.run(['pdftoppm', '-r', '60', '-png', '-f', str(pg), '-l', str(pg), '-singlefile', f'{src} Practice Paper.pdf', '/tmp/_pv'], check=True, stderr=subprocess.DEVNULL)
    i = Image.open('/tmp/_pv.png').convert('RGB'); i = i.resize((420, int(420 * i.height / i.width))); i.save(os.path.join(im, f'{slug}-{nm}.webp'), quality=80)
json.dump(out, open(datafile, 'w'), ensure_ascii=False, indent=1)
print('exported', slug, [x['topic'][:50] for x in p2])
