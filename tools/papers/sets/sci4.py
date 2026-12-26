# Sec 4 G3 Sciences: Pure Physics, Chemistry, Biology and Combined Science (prelim style).
import copy
from render_sci import S, p
import sci4_phy as PH, sci4_chem as CH, sci4_bio as BI

G10 = ['Take the gravitational field strength, <i>g</i>, to be 10 N/kg.']
EX = 'Preliminary Exam Practice'
def mcq(qs, split=None, extra=()):
    d = dict(kind='mcq', name='Paper 1', title='Multiple Choice', dur='1 hour', qs=qs, extra=list(extra))
    if split: d['split'] = split
    return d
def st(name, title, dur, A, B, total, extra=(), data=True):
    return dict(kind='struct', name=name, title=title, dur=dur, A=A, B=B, total=total, extra=list(extra), data=data)
def pure(subj, code, notes, mod, extra=(), data=''):
    return dict(sec=4, slug=f'sec-4-g3-{subj.lower()}', stem=f'TTSG Sec 4 G3 {subj}', name=f'{subj} (G3)', subj=subj, code=code, exam=EX, notes=notes,
                syl=f'G3 {subj} ({code})', fmt=f'the G3 {subj} exam (Papers 1 and 2)', tutor=subj, data=data,
                papers=[mcq(mod.MCQ, extra=extra), st('Paper 2', 'Structured and Free Response', '1 hour 45 minutes', mod.A, mod.B, 80, extra)])

C = copy.deepcopy
# ---- combined science: new questions ----
P3 = 'sec-3-physics:'
pres = S('Pressure in liquids', P3 + 'pressure', 'A diver is 12 m below the surface of the sea. The density of sea water is 1030 kg/m³ and atmospheric pressure is 1.0 × 10<sup>5</sup> Pa.', [
  p('(a)', 'Calculate the pressure due to the sea water at this depth.', 2, 14, '1.24 × 10⁵ Pa', 'p = hρg = 12 × 1030 × 10 [M1] = 123 600 Pa [A1]'),
  p('(b)', 'Calculate the total pressure on the diver.', 1, 8, '2.24 × 10⁵ Pa', '123 600 + 100 000'),
  p('(c)', 'The glass of the diver’s mask has an area of 0.020 m². Calculate the force on it due to the sea water alone.', 2, 14, '2500 N', 'F = pA = 123 600 × 0.020 [M1] = 2470 N [A1]'),
  p('(d)', 'Explain why the pressure increases as the diver goes deeper.', 1, 8, 'There is a greater height (weight) of water above the diver.', '')])
wav = S('Wave properties', 'sec-4-physics:waves-em-spectrum', 'Water waves are made in a ripple tank. 10 waves pass a point in 2.0 s. The distance between neighbouring crests is 1.5 cm.', [
  p('(a)', 'Calculate the frequency of the waves.', 1, 8, '5.0 Hz', '10 ÷ 2.0'),
  p('(b)', 'Calculate the speed of the waves.', 2, 12, '7.5 cm/s', 'v = fλ = 5.0 × 1.5 [M1] = 7.5 cm/s [A1]'),
  p('(c)', 'The waves move into shallower water and slow down. State what happens to their wavelength.', 1, 8, 'It decreases (the frequency stays the same).', '')])
coaster = S('Energy conversion: roller coaster', P3 + 'energy-work-power', 'A roller coaster car of mass 500 kg starts from rest at the top of a slope 20 m high and runs down to the bottom.', [
  p('(a)', 'Calculate the gravitational potential energy lost by the car.', 2, 12, '100 000 J', 'mgh = 500 × 10 × 20 [M1] = 1.0 × 10⁵ J [A1]'),
  p('(b)', 'Calculate the speed at the bottom if there were no friction or air resistance.', 2, 14, '20 m/s', '½mv² = mgh, v² = 2gh = 400 [M1]; v = 20 m/s [A1]'),
  p('(c)', 'The actual speed at the bottom is 18 m/s. Calculate the work done against friction and air resistance.', 3, 20, '19 000 J', 'KE = ½ × 500 × 18² = 81 000 J [M1]; 100 000 − 81 000 [M1] = 19 000 J [A1]'),
  p('(d)', 'Calculate the efficiency of the conversion from gravitational potential energy to kinetic energy.', 1, 8, '81%', '81 000 ÷ 100 000 × 100'),
  p('(e)', 'State the principle of conservation of energy.', 2, 14, 'Energy cannot be created or destroyed; it can only be converted from one form to another (the total energy stays constant).', '')])
CHROMT = '''<table class="dt"><tr><th>sample</th><th>distance moved by spot(s) / cm</th></tr><tr><td>food colouring X</td><td>2.4 and 5.6</td></tr>
<tr><td>dye A</td><td>2.4</td></tr><tr><td>dye B</td><td>4.0</td></tr><tr><td>dye C</td><td>5.6</td></tr></table><p style="text-align:center;margin:0;font-size:9pt">The solvent front moved 8.0 cm from the baseline.</p>'''
chrom = S('Chromatography and purity', 'sec-1-chemistry:separation-techniques', 'A student uses paper chromatography to find out which dyes are in a food colouring X.' + CHROMT, [
  p('(a)', 'Explain why the baseline is drawn in pencil, not ink.', 1, 8, 'Pencil (graphite) does not dissolve in the solvent and run, whereas ink would.', ''),
  p('(b)', 'Explain why the baseline must be above the level of the solvent.', 1, 8, 'Otherwise the dyes would dissolve into the solvent in the beaker instead of moving up the paper.', ''),
  p('(c)', 'Which dyes are present in X?', 1, 6, 'A and C', ''),
  p('(d)', 'Calculate the R<sub>f</sub> value of dye B.', 1, 8, '0.50', '4.0 ÷ 8.0'),
  p('(e)', 'Amino acids are colourless. State how their spots can be seen on a chromatogram.', 1, 8, 'Spray with a locating agent (e.g. ninhydrin) and dry.', ''),
  p('(f)', 'Describe how melting point can be used to show whether a solid is pure.', 2, 14, 'A pure substance melts at a fixed, sharp temperature; an impure substance melts over a range of temperatures, lower than the pure value.', ''),
  p('(g)', 'State one use of chromatography.', 1, 6, 'Testing food colourings for banned dyes / forensic tests on inks / testing drugs for purity.', '')])
air = C(CH.A[8]); air['parts'].append(p('(e)', 'Describe two effects of acid rain on the environment.', 2, 14, 'Lowers the pH of lakes and rivers, killing fish; damages trees / leaches nutrients from soil; corrodes limestone buildings and metal structures.', 'Any two'))
cellq = S('Cell structure', 'sec-3-biology:cell-structure-organisation', 'This question is about plant and animal cells.', [
  p('(a)', 'Name the part of the cell that controls its activities.', 1, 6, 'Nucleus', ''),
  p('(b)', 'State one function of the cell membrane.', 1, 8, 'Controls what substances enter and leave the cell (partially permeable).', ''),
  p('(c)', 'Explain why root hair cells do not contain chloroplasts.', 1, 8, 'They are underground and receive no light, so they cannot photosynthesise.', '')])
exer = C(BI.A[7]); del exer['parts'][4]
exer['parts'][4] = exer['parts'][4][:0] + ('(e)',) + exer['parts'][4][1:]
inf = C(BI.A[8]); inf['parts'].append(p('(d)', 'Explain how vaccinating most people in a population also protects people who cannot be vaccinated.', 2, 14, 'Most people are immune, so the pathogen cannot spread easily from person to person; so unvaccinated people are less likely to meet an infected person (herd immunity).', ''))

PHY_MCQ = [PH.MCQ[i] for i in (0, 2, 3, 5, 6, 7, 8, 10, 12, 13, 14, 18, 20, 21, 23, 25, 27, 29, 31, 33)]
CHE_MCQ = [CH.MCQ[i] for i in (1, 2, 4, 5, 7, 8, 10, 12, 13, 14, 17, 18, 20, 22, 23, 29, 32, 33, 34, 38)]
BIO_MCQ = [BI.MCQ[i] for i in (0, 1, 3, 4, 6, 8, 10, 11, 13, 14, 17, 19, 22, 24, 26, 28, 30, 32, 33, 34)]

PHY2 = st('Paper 2', 'Physics', '1 hour 15 minutes', [C(PH.A[0]), C(PH.A[1]), C(PH.A[2]), C(PH.A[3]), C(PH.A[5]), pres, wav, coaster], [C(PH.B[0]), C(PH.B[1])], 65, G10, data=False)
CHE3 = st('Paper 3', 'Chemistry', '1 hour 15 minutes', [chrom, C(CH.A[1]), C(CH.A[2]), C(CH.A[4]), C(CH.A[5]), C(CH.A[6]), air], [C(CH.B[0]), C(CH.B[1])], 65)
BIO4 = st('Paper 4', 'Biology', '1 hour 15 minutes', [cellq, C(BI.A[0]), C(BI.A[1]), C(BI.A[2]), C(BI.A[3]), C(BI.A[5]), C(BI.A[6]), exer], [C(BI.B[0]), inf], 65, data=False)

def comb(key, title, short, papers):
    return dict(sec=4, slug=f'sec-4-g3-science-{key}', stem=f'TTSG Sec 4 G3 Science {short}', name=f'Science ({title}) (G3)', subj=f'Science ({title})',
                code='K326' if key == 'physics-chemistry' else 'K328', exam=EX, notes='sec-4-chemistry',
                syl=f'G3 Science ({title}) ({"K326" if key == "physics-chemistry" else "K328"})', fmt=f'the G3 Science ({title}) exam (Papers 1 to {len(papers)})',
                tutor='Science', data=CH.DATA, papers=papers)

SETS = [
    pure('Physics', 'K323', 'sec-4-physics', PH, extra=G10),
    pure('Chemistry', 'K324', 'sec-4-chemistry', CH, data=CH.DATA),
    pure('Biology', 'K325', 'sec-4-biology', BI),
    comb('physics-chemistry', 'Physics, Chemistry', 'Physics Chemistry', [mcq(PHY_MCQ + CHE_MCQ, 'Questions 1 to 20 are Physics. Questions 21 to 40 are Chemistry.', G10), PHY2, CHE3]),
    comb('chemistry-biology', 'Chemistry, Biology', 'Chemistry Biology', [mcq(CHE_MCQ + BIO_MCQ, 'Questions 1 to 20 are Chemistry. Questions 21 to 40 are Biology.'), CHE3, BIO4]),
]
