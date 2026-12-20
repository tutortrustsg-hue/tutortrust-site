"""Export English papers for the website and copy PDFs/previews: python3 export_en.py en_s1 en_s2 en_s3 en_s4"""
import sys, os, json, re, shutil, subprocess, importlib
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, 'sets'))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
NOTES = {
 1: dict(ed='sec-3-english:editing-accuracy', sw='sec-1-english:situational-writing-email', cw='sec-1-english:narrative-writing', vt='sec-2-english:visual-text', comp='sec-1-english:reading-comprehension-basics', voc='sec-1-english:vocabulary-building', sum='sec-2-english:summary-introduction'),
 2: dict(ed='sec-3-english:editing-accuracy', sw='sec-3-english:situational-writing-formats', cw='sec-2-english:descriptive-writing', vt='sec-2-english:visual-text', comp='sec-2-english:inference-language-questions', voc='sec-3-english:vocabulary-in-context', sum='sec-2-english:summary-introduction'),
 3: dict(ed='sec-3-english:editing-accuracy', sw='sec-3-english:situational-writing-formats', cw='sec-3-english:argumentative-writing', vt='sec-3-english:visual-text-exam', comp='sec-3-english:narrative-nonnarrative-comprehension', voc='sec-3-english:vocabulary-in-context', sum='sec-4-english:summary-writing-exam'),
 4: dict(ed='sec-3-english:editing-accuracy', sw='sec-3-english:situational-writing-formats', cw='sec-4-english:paper-1-writing-strategy', vt='sec-3-english:visual-text-exam', comp='sec-4-english:comprehension-techniques', voc='sec-3-english:vocabulary-in-context', sum='sec-4-english:summary-writing-exam'),
}
SWT = {1: 'email suggesting a Reading Week activity', 2: 'email proposing an Eco-Week class project', 3: 'newsletter article about VIA week', 4: 'formal proposal for a youth and seniors event'}
def classify(q, sect):
    t = re.sub('<[^>]+>', '', q['t']).lower()
    if q.get('kind') == 'vocab': return 'Vocabulary in context', 'voc'
    if q.get('kind') == 'flow': return 'Flowchart: how feelings change', 'comp'
    if sect == 'vt':
        if 'purpose' in t or 'want readers' in t: return 'Visual text: purpose', 'vt'
        if 'audience' in t: return 'Visual text: target audience', 'vt'
        return 'Visual text: persuasive techniques', 'vt'
    if re.search(r'quote|which (one )?word|which phrase|find', t): return 'Identifying words and phrases', 'comp'
    if 'own words' in t: return 'Explaining in your own words', 'comp'
    if re.search(r'metaphor|comparison|suggest|effect|image|ironically', t): return 'Language use and its effect', 'comp'
    if re.search(r'tone|attitude', t): return "Writer's tone and attitude", 'comp'
    if 'title' in t: return 'Evaluating the title', 'comp'
    if re.search(r'why does the writer|why do you think the writer|persuasive|purpose|include paragraph', t): return "Writer's purpose and techniques", 'comp'
    return ('Inference: narrative passage' if sect == 'na' else 'Understanding the passage'), 'comp'

def strip_p(h):
    return re.sub(r'</p>\s*<p>', '<br><br>', h).replace('<p>', '').replace('</p>', '')

out = {}
dl = os.path.join(ROOT, 'downloads', 'english-practice-papers'); im = os.path.join(ROOT, 'images', 'papers')
os.makedirs(dl, exist_ok=True)
for mod in sys.argv[1:]:
    E = importlib.import_module(mod).EN; n = E['sec']; N = NOTES[n]; slug = f'sec-{n}-g3-english'
    ln = lambda k: N[k]
    p1 = [{'n': 'A', 'marks': 10, 'topic': 'Editing: correcting grammar errors in a passage', 'slug': ln('ed')},
          {'n': 'B', 'marks': 30, 'topic': 'Situational writing: ' + SWT[n], 'slug': ln('sw')},
          {'n': 'C', 'marks': 30, 'topic': 'Continuous writing: choose one of four topics (350–500 words)', 'slug': ln('cw')}]
    p2 = []; k = 1
    for sect, qs in (('vt', E['visual']['qs']), ('na', E['narr']['qs']), ('nn', E['nonn']['qs'])):
        for q in qs:
            lab, key = classify(q, sect); p2.append({'n': k, 'marks': q['m'], 'topic': lab, 'slug': ln(key)}); k += 1
    p2.append({'n': k, 'marks': 15, 'topic': 'Summary writing (80 words)', 'slug': ln('sum')})
    ed = E['editing']
    samples = [
     {'paper': 'Paper 1', 'n': 'A', 'topic': 'Editing', 'block': True, 'fig': '', 'text': 'The passage below contains some errors. The first and last lines are correct. In ten of the other lines there is one grammatical error. Find each error and correct it.<br><br>' + '<br>'.join(f'<b>{i}</b> {t}' for i, t in enumerate(ed['lines'], 1)),
      'parts': [{'label': '', 'text': 'Underline and correct the ten errors.', 'marks': 10, 'ans': '; '.join(f'line {l}: {w} → {c}' for l, (w, c) in sorted(ed['errors'].items())), 'work': ''}]},
     {'paper': 'Paper 2', 'n': '1–4', 'topic': 'Visual text', 'block': True, 'fig': E['visual']['svg'], 'text': E['visual']['intro'],
      'parts': [{'label': f'({chr(97+i)})', 'text': q['t'], 'marks': q['m'], 'ans': q['a'], 'work': ''} for i, q in enumerate(E['visual']['qs'])]},
     {'paper': 'Paper 1', 'n': 'B', 'topic': 'Situational writing', 'block': True, 'fig': '', 'text': E['sw']['task'] + '<div style="border:1px solid #ccc;border-radius:8px;padding:8px 12px;margin-top:8px">' + E['sw']['stimulus'] + '</div>',
      'parts': [{'label': '', 'text': 'Write your answer in 250 to 350 words.', 'marks': 30, 'ans': 'See the marking guide and model answer.', 'work': E['sw']['guide'] + '<br><br><b>Model answer:</b><br>' + strip_p(E['sw']['model'])}]}]
    out[slug] = {'papers': [{'name': 'Paper 1', 'dur': '1 hour 50 minutes', 'marks': 70, 'qs': p1}, {'name': 'Paper 2', 'dur': '1 hour 50 minutes', 'marks': 50, 'qs': p2}], 'samples': samples}
    src = os.path.join(HERE, 'out', f'TTSG Sec {n} G3 English')
    for kind, suf in (('Practice Paper', 'practice-paper'), ('Answer Key', 'answer-key')):
        shutil.copy(f'{src} {kind}.pdf', os.path.join(dl, f'{slug}-{suf}.pdf'))
    for pg, nm in ((1, 'cover'), (6, 'page')):
        subprocess.run(['pdftoppm', '-r', '60', '-png', '-f', str(pg), '-l', str(pg), '-singlefile', f'{src} Practice Paper.pdf', '/tmp/_pv'], check=True, stderr=subprocess.DEVNULL)
        i = Image.open('/tmp/_pv.png').convert('RGB'); i = i.resize((420, int(420 * i.height / i.width))); i.save(os.path.join(im, f'{slug}-{nm}.webp'), quality=80)
    print('exported', slug, [len(p['qs']) for p in out[slug]['papers']])
json.dump(out, open(os.path.join(ROOT, 'content', 'papers', 'english.json'), 'w'), ensure_ascii=False, indent=1)
