# Primary 4 Mathematics end-of-year practice paper (two-paper format like the PSLE, no calculator at P4). All questions original.
from common import fr, B, Q, part
from render_psle import MQ, SQ
import figs as F
N4 = 'p4-maths:'
WN, FM, FRC, DEC, ANG, PP, RS, AP, SYM, TLG, WP = (N4 + s for s in ('whole-numbers', 'factors-multiples', 'fractions', 'decimals', 'angles', 'perpendicular-parallel-lines', 'rectangles-squares', 'area-perimeter', 'symmetry', 'tables-line-graphs', 'word-problems-models'))
M2 = lambda *a, **k: MQ(*a, marks=2, **k)
BA = [
 MQ('Whole numbers: place value', WN, 'In 58 306, what is the value of the digit 8?', ['8000', '800', '80', '80 000'], 1, 'The 8 is in the thousands place.'),
 MQ('Whole numbers: rounding', WN, 'Round 47 652 to the nearest hundred.', ['47 600', '47 700', '48 000', '47 650'], 2, 'The tens digit is 5, so round up to 47 700.'),
 MQ('Factors', FM, 'Which of these is a factor of 36?', ['8', '5', '9', '7'], 3, '36 ÷ 9 = 4 exactly.'),
 MQ('Multiples', FM, 'Which of these is a common multiple of 4 and 6?', ['24', '8', '18', '30'], 1, '24 = 4 × 6 and 24 = 6 × 4.'),
 MQ('Fractions', FRC, 'Express ' + fr(23, 5) + ' as a mixed number.', ['3' + fr(3, 5), '4' + fr(2, 5), '4' + fr(3, 5), '5' + fr(3, 5)], 3, '23 ÷ 5 = 4 remainder 3.'),
 MQ('Decimals', DEC, 'Find the value of 0.7 + 0.45.', ['0.52', '1.15', '1.12', '0.115'], 2, '0.70 + 0.45 = 1.15'),
 MQ('Decimals: place value', DEC, 'In 3.08, the digit 8 is in the ______ place.', ['thousandths', 'tenths', 'ones', 'hundredths'], 4, 'The second digit after the decimal point is the hundredths.'),
 MQ('Angles', ANG, 'Which of these angles is smaller than a right angle?', ['95°', '120°', '180°', '85°'], 4, 'A right angle is 90°.'),
 MQ('Symmetry', SYM, 'Which capital letter has a line of symmetry?', ['F', 'A', 'G', 'R'], 2, 'A vertical line through A divides it into two matching halves.'),
 MQ('Whole numbers', WN, '3 hundreds, 5 tens and 12 ones = ______', ['3512', '362', '5123', '3062'], 2, '300 + 50 + 12 = 362'),
 M2('Fractions', FRC, 'Find the value of ' + fr(2, 3) + ' + ' + fr(1, 6) + '.', [fr(3, 9), fr(1, 2), fr(5, 6), fr(3, 6)], 3, fr(4, 6) + ' + ' + fr(1, 6) + ' = ' + fr(5, 6)),
 M2('Fraction of a set', FRC, 'What is ' + fr(3, 4) + ' of 28?', ['7', '21', '24', '12'], 2, '28 ÷ 4 × 3 = 21'),
 M2('Area and perimeter', AP, 'A rectangle has a perimeter of 30 cm. Its length is 9 cm. What is its area?', ['54 cm²', '81 cm²', '270 cm²', '21 cm²'], 1, 'Length + breadth = 15 cm, so breadth = 6 cm; 9 × 6 = 54 cm²'),
 M2('Decimals', DEC, 'Find the value of 4.6 × 7.', ['28.42', '322', '32.2', '3.22'], 3, '46 × 7 = 322, so 4.6 × 7 = 32.2'),
 M2('Decimals', DEC, 'Find the value of 9.6 ÷ 4.', ['0.24', '2.04', '24', '2.4'], 4, '96 tenths ÷ 4 = 24 tenths'),
 M2('Angles: turns', ANG, 'The minute hand of a clock moves from 12 to 3. Through what angle has it turned?', ['45°', '90°', '180°', '30°'], 2, 'From 12 to 3 is a quarter turn.'),
 M2('Multiplication', WN, 'Find the value of 2346 × 7.', ['14 422', '16 322', '16 482', '16 422'], 4, '2346 × 7 = 16 422'),
 M2('Division', WN, '1250 marbles are packed equally into 8 bags. How many marbles are left over?', ['2', '6', '4', '156'], 1, '1250 ÷ 8 = 156 remainder 2'),
]
def sa(topic, slug, text, ans, work, line=None, space=26):
    return SQ(topic, slug, Q(text, [part('', '', 2, space, line or B, ans, work)]))
BB = [
 sa('Multiplication', WN, 'Find the value of 6 × 3207.', '19 242', '3207 × 6'),
 sa('Subtraction', WN, 'Find the value of 50 000 − 24 368.', '25 632', ''),
 sa('Factors', FM, 'List all the factors of 18.', '1, 2, 3, 6, 9, 18', '1 × 18, 2 × 9, 3 × 6'),
 sa('Fractions', FRC, 'Express 3' + fr(2, 5) + ' as an improper fraction.', fr(17, 5), '3 × 5 + 2 = 17'),
 sa('Fractions', FRC, 'Find the value of ' + fr(7, 8) + ' − ' + fr(1, 4) + '.', fr(5, 8), fr(7, 8) + ' − ' + fr(2, 8)),
 sa('Decimals and fractions', DEC, 'Express 0.35 as a fraction in its simplest form.', fr(7, 20), fr(35, 100) + ' = ' + fr(7, 20)),
 sa('Decimals: rounding', DEC, 'Round 6.47 to 1 decimal place.', '6.5', 'The hundredths digit is 7, so round up.'),
 sa('Fraction of a set', FRC, 'Find ' + fr(2, 3) + ' of 18.', '12', '18 ÷ 3 × 2'),
 sa('Squares', RS, 'A square has a perimeter of 36 cm. Find its area.', '81 cm²', 'Side = 36 ÷ 4 = 9 cm; 9 × 9', B + ' cm²'),
 sa('Decimals: measurement', DEC, 'Express 2.05 m in centimetres.', '205 cm', '2.05 × 100', B + ' cm'),
 sa('Multiples', FM, 'Find the smallest common multiple of 6 and 8.', '24', 'Multiples of 8: 8, 16, 24; 24 is also a multiple of 6.'),
 sa('Angles: 8-point compass', ANG, 'Ali faces north. He turns clockwise through ' + fr(3, 4) + ' of a complete turn. Which direction is he facing now?', 'West', 'N → E → S → W'),
]
P2S = [
 sa('Whole numbers', WN, 'Mrs Lee bought 4 boxes of pencils. Each box had 36 pencils. She gave away 58 pencils. How many pencils did she have left?', '86', '4 × 36 = 144 [M1]; 144 − 58'),
 sa('Decimals', DEC, 'A ribbon 6.3 m long is cut into 7 equal pieces. How long is each piece?', '0.9 m', '6.3 ÷ 7 [M1]', B + ' m'),
 sa('Fraction of a set', FRC, 'There are 45 pupils in a hall. ' + fr(2, 5) + ' of them are girls. How many boys are there?', '27', 'Girls: 45 ÷ 5 × 2 = 18 [M1]; 45 − 18'),
 sa('Money', DEC, 'A book costs $12.85. Sam paid for it with a $20 note. How much change did he get?', '$7.15', '$20 − $12.85 [M1]', '$ ' + B),
 sa('Area', AP, 'A rectangular garden measures 15 m by 9 m. It has a square pond of side 4 m. Find the area of the garden not covered by the pond.', '119 m²', '15 × 9 = 135 [M1]; 135 − 16', B + ' m²'),
]
def tb(head, rows):
    h = '<table class="dt" style="border-collapse:collapse;margin:2mm 0;font-size:10pt"><tr>' + ''.join(f'<th style="border:1px solid #555;padding:1mm 3mm;background:#f2f6fc">{x}</th>' for x in head) + '</tr>'
    for r in rows: h += '<tr>' + ''.join(f'<td style="border:1px solid #555;padding:1mm 3mm;text-align:center">{x}</td>' for x in r) + '</tr>'
    return h + '</table>'
def l_shape():
    k = 20; ox, oy = 40, 30
    pts = [(ox, oy), (ox + 8 * k, oy), (ox + 8 * k, oy + 4 * k), (ox + 14 * k, oy + 4 * k), (ox + 14 * k, oy + 10 * k), (ox, oy + 10 * k)]
    b = F.P(pts, w=1.8, fill='#e8effc')
    b += F.T(ox + 4 * k, oy - 8, '8 cm') + F.T(ox + 7 * k, oy + 10 * k + 20, '14 cm') + F.T(ox - 26, oy + 5 * k + 5, '10 cm') + F.T(ox + 14 * k + 26, oy + 7 * k + 5, '6 cm')
    return F.svg(380, 260, b, 72)
P2L = [
 SQ('Word problems: models', WP, Q('Ahmad and Ben have 340 stamps altogether. Ahmad has 56 more stamps than Ben.', [part('(a)', 'How many stamps does Ben have?', 3, 40, B, '142', '340 − 56 = 284 [M1]; 284 ÷ 2 [M1]'), part('(b)', 'Ben then gives Ahmad 20 stamps. How many more stamps does Ahmad have than Ben now?', 1, 20, B, '96', '56 + 20 + 20')])),
 SQ('Fractions: word problem', FRC, Q('Siti had $64. She spent ' + fr(3, 8) + ' of her money on a bag and $15 on a book. How much money did she have left?', [part('', '', 3, 40, '$ ' + B, '$25', 'Bag: $64 ÷ 8 × 3 = $24 [M1]; $64 − $24 − $15 [M1]')])),
 SQ('Tables', TLG, Q('The table shows the number of books borrowed from a library in one week.' + tb(['Day', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'], [['Books borrowed', '125', '98', '143', '110', '164']]), [
   part('(a)', 'On which day were the most books borrowed?', 1, 12, B, 'Friday', ''),
   part('(b)', 'How many more books were borrowed on Friday than on Tuesday?', 1, 16, B, '66', '164 − 98'),
   part('(c)', 'The library hoped to lend 700 books that week. Did it reach this target? Show your working.', 2, 30, B, 'No (640 books, 60 short)', '125 + 98 + 143 + 110 + 164 = 640 [M1]')])),
 SQ('Decimals', DEC, Q('A bottle holds 1.25 ℓ of juice. Mdm Tan bought 6 bottles.', [part('(a)', 'How much juice did she buy altogether?', 2, 24, B + ' ℓ', '7.5 ℓ', '1.25 × 6 [M1]'), part('(b)', 'She poured all the juice equally into 10 jugs. How much juice was in each jug?', 2, 24, B + ' ℓ', '0.75 ℓ', '7.5 ÷ 10 [M1]')])),
 SQ('Area and perimeter', AP, Q('The figure is made up of two rectangles. All the corners are right angles. (The figure is not drawn to scale.)', [part('(a)', 'Find the perimeter of the figure.', 2, 26, B + ' cm', '48 cm', 'Missing sides: 14 − 8 = 6 cm and 10 − 6 = 4 cm [M1]; 8 + 4 + 6 + 6 + 14 + 10'), part('(b)', 'Find the area of the figure.', 2, 26, B + ' cm²', '116 cm²', '14 × 10 = 140 [M1]; 140 − 6 × 4')], fig=l_shape())),
 SQ('Multiples', FM, Q('A bus leaves the interchange every 12 minutes. A shuttle leaves the same interchange every 8 minutes. Both leave together at 9.00 a.m.', [part('(a)', 'At what time will they next leave together?', 2, 26, B, '9.24 a.m.', 'Smallest common multiple of 12 and 8 = 24 [M1]'), part('(b)', 'How many times will they leave together from 9.00 a.m. to 11.00 a.m., including both times?', 2, 26, B, '6', '9.00, 9.24, 9.48, 10.12, 10.36, 11.00 [M1]')])),
 SQ('Word problems: models', WP, Q('A pen costs 3 times as much as a pencil. 2 pens and 5 pencils cost $8.80 altogether.', [part('(a)', 'How much does a pencil cost?', 2, 30, '$ ' + B, '$0.80', '2 pens = 6 units; 6 + 5 = 11 units = $8.80 [M1]'), part('(b)', 'How much do 3 pens cost?', 2, 20, '$ ' + B, '$7.20', 'One pen = $2.40 [M1]')])),
 SQ('Angles: 8-point compass', ANG, Q('Jun is facing north-east.', [part('(a)', 'He turns 135° clockwise. Which direction is he facing now?', 1, 14, B, 'South', 'NE → E → SE → S'), part('(b)', 'He then turns anticlockwise until he faces west. Through what angle does he turn?', 2, 20, B + ' °', '270°', 'S → E → N → W: three right angles [M1]'), part('(c)', 'Finally, he turns 45° clockwise. Which direction is he facing now?', 1, 12, B, 'North-west', '')])),
 SQ('Fractions: word problem', FRC, Q('A tank was ' + fr(3, 4) + ' full of water. After 18 ℓ of water was used, the tank was ' + fr(1, 2) + ' full.', [part('(a)', 'What fraction of the tank was used?', 1, 14, B, fr(1, 4), fr(3, 4) + ' − ' + fr(1, 2)), part('(b)', 'How much water can the tank hold when it is full?', 2, 24, B + ' ℓ', '72 ℓ', fr(1, 4) + ' of the tank = 18 ℓ [M1]; 18 × 4'), part('(c)', 'How much more water is needed to fill the tank now?', 2, 24, B + ' ℓ', '36 ℓ', fr(1, 2) + ' of 72 ℓ [M1]')])),
 SQ('Division with remainder', WN, Q('230 pupils are going on a learning journey. Each bus can carry 45 pupils.', [part('(a)', 'What is the least number of buses needed?', 2, 24, B, '6', '230 ÷ 45 = 5 remainder 5 [M1]; one more bus for the last 5 pupils'), part('(b)', 'Each bus costs $185. What is the total cost of the buses?', 2, 24, '$ ' + B, '$1110', '6 × $185 [M1]')])),
]
SET = dict(slug='p4-maths', stem='TTSG P4 Maths', name='Mathematics', subj='Maths', lvl='Primary 4', exam='End-of-Year Practice', notes='p4-maths', who='P4', tutorword='P4 Maths',
  syl='Primary Mathematics', fmt='Primary 4 end-of-year two-paper format (no calculator)', tutor='Maths', keynote='For short-answer questions in Paper 2 and all structured questions, award method marks [M1] for correct working even if the final answer is wrong.',
  papers=[dict(name='Paper 1', title='Booklets A and B', dur='1 hour', calc=False, total=50, sections=[
            dict(head='BOOKLET A', note='Questions 1 to 10 carry 1 mark each. Questions 11 to 18 carry 2 marks each.', cover='Booklet A: for each question, four options are given. Choose the correct answer and write its number (1, 2, 3 or 4) in the brackets.', qs=BA),
            dict(head='BOOKLET B', note='Questions 19 to 30 carry 2 marks each. Show your working clearly.', cover='Booklet B: write your answers in the spaces provided. Show your working clearly.', newpage=True, qs=BB)]),
          dict(name='Paper 2', title='Short-answer and Structured Questions', dur='1 hour 15 minutes', calc=False, total=50, sections=[
            dict(head='QUESTIONS 1 TO 5', note='2 marks each. Show your working clearly.', cover='Show your working clearly in the space provided. Marks are given for correct working.', qs=P2S),
            dict(head='QUESTIONS 6 TO 15', note='The number of marks for each question is shown in brackets.', qs=P2L)])])
