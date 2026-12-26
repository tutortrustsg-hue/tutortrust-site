# Builds content/learn/practice-bank.json from the practice-paper sets (Science/English/Maths MCQs, editing, synthesis).
import sys, os, json, importlib, re
sys.path[:0] = [os.path.dirname(__file__), os.path.join(os.path.dirname(__file__), 'sets')]
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
L = {'p3': ('p3_maths', 'p3_science', 'p3_english'), 'p4': ('p4_maths', 'p4_science', 'p4_english'), 'p5': ('p5_maths', 'p5_science', 'p5_english'), 'p6': ('psle_maths', 'psle_science', 'psle_english')}
def mcq(q):
    d = {'k': 'mcq', 'topic': q['topic'].split(':')[0].strip(), 't': q['t'], 'o': q['o'], 'a': q['a'] - 1, 'w': q['w']}
    if q.get('fig'): d['fig'] = q['fig']
    return d
out = {}
for lv, (m, s, e) in L.items():
    M, S, E = (importlib.import_module(x) for x in (m, s, e))
    mq = []
    for name in ('BA', 'BA1', 'BA2'):
        mq += [mcq(q) for q in getattr(M, name, []) if q.get('kind') == 'mcq']
    sq = [mcq(q) for q in S.BA if q.get('kind') == 'mcq']
    eq = [mcq(q) for q in E.GRAMMAR + E.VOCAB]
    # editing: one item per error, with its line as context
    prev, k = '', 0
    for (a, wrong, b) in E.ED_TEXT:
        if not wrong: prev = (prev + ' ' + a).strip(); continue
        w2, right, kind = E.ED_ANS[k]; k += 1
        assert wrong == w2, (lv, wrong, w2)
        lead = ' '.join((prev + ' ' + a).split()[-12:])
        eq.append({'k': 'fix', 'topic': 'Editing: ' + kind, 't': 'Find the correct word to replace the underlined word.', 'ctx': '… ' + lead + ' <u>' + wrong + '</u> ' + b, 'ans': [x.strip() for x in right.split('/')], 'w': f'“{wrong}” should be “{right}” ({kind}).'})
        prev = b
    for (q, start, end, ans) in E.SYN:
        eq.append({'k': 'syn', 'topic': 'Synthesis', 't': q, 'start': start, 'end': end, 'model': ans})
    zq = []
    if lv == 'p6':
        Z = importlib.import_module('psle_chinese')
        zq = [{'k': 'mcq', 'topic': '语文应用', 't': q['t'], 'o': q['o'], 'a': q['a'] - 1, 'w': q.get('w', '')} for q in Z.LU]
    out[lv] = {'maths': mq, 'science': sq, 'english': eq, 'chinese': zq}
    print(lv, len(mq), len(sq), len(eq))
json.dump(out, open(os.path.join(ROOT, 'content', 'learn', 'practice-bank.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print(os.path.getsize(os.path.join(ROOT, 'content', 'learn', 'practice-bank.json')))
