# Sec 3 G3 Sciences: Pure Physics, Chemistry, Biology and Combined Science (end-of-year style, Sec 3 topics).
import copy
import sci3_phy as PH, sci3_chem as CH, sci3_bio as BI

G10 = ['Take the gravitational field strength, <i>g</i>, to be 10 N/kg.']
EX = 'End-of-Year Practice'
C = copy.deepcopy
def mcq(qs, split=None, extra=()):
    d = dict(kind='mcq', name='Paper 1', title='Multiple Choice', dur='45 minutes', qs=qs, n=30, extra=list(extra))
    if split: d['split'] = split
    return d
def st(name, title, dur, A, B, total, extra=(), data=True):
    return dict(kind='struct', name=name, title=title, dur=dur, A=A, B=B, total=total, extra=list(extra), data=data)
def pure(subj, mod, extra=(), data=''):
    return dict(sec=3, slug=f'sec-3-g3-{subj.lower()}', stem=f'TTSG Sec 3 G3 {subj}', name=f'{subj} (G3)', subj=subj, exam=EX, notes=f'sec-3-{subj.lower()}',
                syl=f'G3 {subj}', fmt=f'a Sec 3 end-of-year {subj} exam, modelled on the SEC papers', tutor=subj, data=data,
                papers=[mcq(mod.MCQ, extra=extra), st('Paper 2', 'Structured and Free Response', '1 hour 30 minutes', mod.A, mod.B, 70, extra)])

PHY_MCQ = [PH.MCQ[i] for i in (0, 2, 5, 7, 9, 11, 12, 15, 17, 19, 21, 23, 26, 28, 29)]
CHE_MCQ = [CH.MCQ[i] for i in (2, 4, 6, 8, 10, 12, 13, 15, 16, 18, 21, 23, 25, 26, 29)]
BIO_MCQ = [BI.MCQ[i] for i in (0, 2, 4, 5, 8, 9, 12, 13, 16, 18, 20, 23, 24, 27, 29)]
PHY2 = st('Paper 2', 'Physics', '1 hour', [C(PH.A[i]) for i in (1, 2, 4, 5, 7)], [C(q) for q in PH.B], 50, G10, data=False)
CHE3 = st('Paper 3', 'Chemistry', '1 hour', [C(CH.A[i]) for i in (0, 1, 2, 3, 7)], [C(q) for q in CH.B], 50)
BIO4 = st('Paper 4', 'Biology', '1 hour', [C(BI.A[i]) for i in (0, 1, 3, 4, 7)], [C(q) for q in BI.B], 50, data=False)

def comb(key, title, short, papers):
    return dict(sec=3, slug=f'sec-3-g3-science-{key}', stem=f'TTSG Sec 3 G3 Science {short}', name=f'Science ({title}) (G3)', subj=f'Science ({title})',
                exam=EX, notes='sec-3-chemistry', syl=f'G3 Science ({title})', fmt=f'a Sec 3 end-of-year Combined Science exam, modelled on the SEC papers',
                tutor='Science', data=CH.DATA, papers=papers)

SETS = [
    pure('Physics', PH, extra=G10),
    pure('Chemistry', CH, data=CH.DATA),
    pure('Biology', BI),
    comb('physics-chemistry', 'Physics, Chemistry', 'Physics Chemistry', [mcq(PHY_MCQ + CHE_MCQ, 'Questions 1 to 15 are Physics. Questions 16 to 30 are Chemistry.', G10), PHY2, CHE3]),
    comb('chemistry-biology', 'Chemistry, Biology', 'Chemistry Biology', [mcq(CHE_MCQ + BIO_MCQ, 'Questions 1 to 15 are Chemistry. Questions 16 to 30 are Biology.'), CHE3, BIO4]),
]
