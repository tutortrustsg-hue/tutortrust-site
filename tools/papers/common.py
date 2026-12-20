# Shared helpers for question content
# Question content. Each part: (label, text, marks, working-space mm, answer line or None, answer, working)
def fr(a, b): return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'
def sq(x): return f'√<span class="ov">{x}</span>'
X, Y, A_, B_ = '<i>x</i>', '<i>y</i>', '<i>a</i>', '<i>b</i>'
B = '______'
def Q(text='', parts=(), fig=None, ansfig=None, figat=None):
    return dict(text=text, parts=list(parts), fig=fig, ansfig=ansfig, figat=figat)
def part(label, text, marks, space, line=B, ans='', work=''):
    return (label, text, marks, space, line, ans, work)


WORD = {1: 'One', 2: 'Two', 3: 'Three', 4: 'Four'}
NOTES = {1: 'sec-1-e-maths', 2: 'sec-2-e-maths', 3: 'sec-3-e-maths', 4: 'sec-4-e-maths'}
def mset(sec, g, papers, subj='Maths', acc=True, exam='End-of-Year Practice', fmt=None, notes=None):
    """papers: list of (name, duration text, questions)"""
    am = subj == 'A-Maths'
    slug = f"sec-{sec}-{g.lower()}-{'a-maths' if am else 'maths'}"
    return dict(sec=sec, g=g, subj=subj, slug=slug, short=f'Sec {sec}', word=WORD[sec], exam=exam,
                name=f"{'Additional Mathematics' if am else 'Mathematics'} ({g})", acc=acc,
                stem=f"TTSG Sec {sec} {g} {subj}", fmt=fmt,
                notes=notes or ('a-maths' if am else NOTES[sec]),
                papers=[dict(name=n, dur=d, qs=q, marks=sum(p[2] for x in q for p in x['parts'])) for n, d, q in papers])
