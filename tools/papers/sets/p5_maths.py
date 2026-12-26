# Primary 5 Mathematics end-of-year practice paper (PSLE-style 2026 format, P5 syllabus). All questions original.
from common import fr, B, Q, part
from render_psle import MQ, SQ
import figs as F
N5, N4 = 'p5-maths:', 'p4-maths:'
WN, FRC, DEC, PCT, RAT, RATE, TRI, VOL, ANG, AVG = (N5 + s for s in ('whole-numbers-order-of-operations', 'fractions-multiply-divide', 'decimals', 'percentage', 'ratio', 'rate', 'area-of-triangle', 'volume-cube-cuboid', 'angles-triangles-quadrilaterals', 'average'))
M2 = lambda *a, **k: MQ(*a, marks=2, **k)
BA = [
 MQ('Whole numbers: place value', WN, 'In 6 405 312, what is the value of the digit 4?', ['4000', '40 000', '400 000', '4 000 000'], 3, 'The 4 is in the hundred thousands place.'),
 MQ('Whole numbers: rounding', WN, 'Round 2 749 563 to the nearest thousand.', ['2 749 000', '2 750 000', '2 749 600', '2 800 000'], 2, 'The hundreds digit is 5, so round up.'),
 MQ('Order of operations', WN, 'Find the value of 48 − 12 ÷ 4 × 2.', ['12', '18', '42', '46'], 3, '12 ÷ 4 × 2 = 6; 48 − 6 = 42'),
 MQ('Fractions', FRC, 'Find the value of ' + fr(3, 4) + ' × 20.', ['12', '16', '18', '15'], 4, '20 ÷ 4 × 3 = 15'),
 MQ('Fractions and decimals', DEC, 'Express 5 ÷ 8 as a decimal.', ['0.625', '0.58', '1.6', '0.85'], 1, '5 ÷ 8 = 0.625'),
 MQ('Decimals', DEC, 'Find the value of 3.27 × 100.', ['0.327', '32.7', '327', '3270'], 3, 'Move the decimal point 2 places to the right.'),
 MQ('Measurement', DEC, '2.4 km = ______ m', ['24', '240', '24 000', '2400'], 4, '1 km = 1000 m'),
 MQ('Percentage', PCT, 'Express 35% as a fraction in its simplest form.', [fr(7, 20), fr(35, 10), fr(3, 5), fr(1, 35)], 1, fr(35, 100) + ' = ' + fr(7, 20)),
 MQ('Ratio', RAT, 'There are 12 boys and 18 girls in a class. What is the ratio of the number of boys to the number of girls in its simplest form?', ['12 : 18', '2 : 3', '3 : 2', '6 : 9'], 2, 'Divide both by 6.'),
 MQ('Angles in a triangle', ANG, 'Two angles of a triangle are 48° and 67°. What is the third angle?', ['65°', '55°', '75°', '115°'], 1, '180° − 48° − 67° = 65°'),
 M2('Average', AVG, 'The average of 4 numbers is 15. Three of the numbers are 12, 18 and 9. What is the fourth number?', ['15', '21', '24', '39'], 2, '4 × 15 = 60; 60 − 39 = 21'),
 M2('Area of triangle', TRI, 'A triangle has a base of 12 cm and a height of 7 cm. What is its area?', ['19 cm²', '38 cm²', '42 cm²', '84 cm²'], 3, '½ × 12 × 7 = 42 cm²'),
 M2('Volume of cuboid', VOL, 'A cuboid measures 8 cm by 5 cm by 4 cm. What is its volume?', ['17 cm³', '80 cm³', '320 cm³', '160 cm³'], 4, '8 × 5 × 4 = 160 cm³'),
 M2('Rate', RATE, 'A machine prints 240 pages in 5 minutes. At this rate, how many pages can it print in 8 minutes?', ['384', '400', '1200', '48'], 1, '240 ÷ 5 = 48 pages per minute; 48 × 8 = 384'),
 M2('Percentage: discount', PCT, 'A bag costs $80. It is sold at a 15% discount. What is the sale price?', ['$12', '$65', '$68', '$92'], 3, 'Discount $12; $80 − $12 = $68'),
 M2('Fractions', FRC, 'What is ' + fr(2, 3) + ' of ' + fr(3, 4) + ' of 48?', ['12', '24', '32', '36'], 2, fr(3, 4) + ' of 48 = 36; ' + fr(2, 3) + ' of 36 = 24'),
 M2('Angles in quadrilaterals', ANG, '<i>ABCD</i> is a parallelogram. ∠<i>DAB</i> = 72°. Find ∠<i>ABC</i>.', ['72°', '118°', '288°', '108°'], 4, 'Angles between a pair of parallel sides add up to 180°.'),
 M2('Whole numbers: word problem', WN, 'A bus can take 45 pupils. What is the least number of buses needed for 380 pupils?', ['9', '8', '10', '17'], 1, '380 ÷ 45 = 8 r 20, so 9 buses are needed.'),
]
def sa(topic, slug, text, ans, work, line=None, space=26):
    return SQ(topic, slug, Q(text, [part('', '', 2, space, line or B, ans, work)]))
BB = [
 sa('Fractions', FRC, 'Find the value of 1' + fr(2, 5) + ' × 15.', '21', fr(7, 5) + ' × 15 = 21'),
 sa('Fractions and decimals', DEC, 'Express 3' + fr(3, 4) + ' as a decimal.', '3.75', fr(3, 4) + ' = 0.75'),
 sa('Decimals', DEC, 'Find the value of 6.3 ÷ 9.', '0.7', '63 tenths ÷ 9 = 7 tenths'),
 sa('Fractions', FRC, 'Find the value of ' + fr(3, 8) + ' + ' + fr(5, 6) + '. Give your answer as a mixed number in its simplest form.', '1' + fr(5, 24), fr(9, 24) + ' + ' + fr(20, 24) + ' = ' + fr(29, 24)),
 sa('Order of operations', WN, 'Find the value of (24 + 36) ÷ 4 − 3 × 2.', '9', '60 ÷ 4 = 15; 15 − 6 = 9'),
 sa('Measurement', DEC, 'Express 3 ℓ 45 ml in litres.', '3.045 ℓ', '45 ml = 0.045 ℓ', B + ' ℓ'),
 sa('Ratio', RAT, 'The ratio of red beads to blue beads is 3 : 5. There are 24 red beads. How many beads are there altogether?', '64', '3 units = 24, 1 unit = 8; 8 units = 64'),
 sa('Percentage', PCT, 'Express 18 out of 24 as a percentage.', '75%', fr(18, 24) + ' × 100%', B + ' %'),
 sa('Area of triangle', TRI, 'A triangle has a base of 9 cm and a height of 8 cm. Find its area.', '36 cm²', '½ × 9 × 8', B + ' cm²'),
 sa('Volume of cube', VOL, 'A cube has edges of 6 cm. Find its volume.', '216 cm³', '6 × 6 × 6', B + ' cm³'),
 sa('Average', AVG, 'The average mass of Mrs Lim’s 3 children is 32 kg. Mrs Lim has a mass of 56 kg. What is the average mass of all four of them?', '38 kg', '(96 + 56) ÷ 4 = 152 ÷ 4', B + ' kg'),
 sa('Rate', RATE, 'Water flows from a tap at 12 ℓ per minute. How long does it take to fill a tank that holds 300 ℓ?', '25 min', '300 ÷ 12 = 25', B + ' min'),
]
P2S = [
 sa('Decimals: money', DEC, 'A pen costs $1.35. How much do 24 pens cost?', '$32.40', '1.35 × 24 [M1]', '$ ' + B),
 sa('Fractions', FRC, 'Mdm Rani bought 3 kg of flour and used ' + fr(3, 8) + ' of it. How many grams of flour were left?', '1875 g', fr(5, 8) + ' × 3000 g [M1]', B + ' g'),
 sa('Whole numbers: models', WN, 'The sum of two numbers is 96. One number is 3 times the other. What is the larger number?', '72', '4 units = 96, 1 unit = 24 [M1]; 3 units = 72'),
 sa('Percentage: GST', PCT, 'A phone costs $350 before GST. GST of 9% is added. What is the price after GST?', '$381.50', '350 × 1.09 [M1]', '$ ' + B),
 sa('Area of rectangle', TRI, 'Find the area of a rectangle that measures 12.5 m by 8 m.', '100 m²', '12.5 × 8', B + ' m²'),
]
def rect_fig():
    A, Bp, C, D = (40, 30), (360, 30), (360, 230), (40, 230)
    E = (360, 130); Fp = (240, 230)
    b = f'<polygon points="{A[0]},{A[1]} {E[0]},{E[1]} {Fp[0]},{Fp[1]}" fill="#c7d7f5" stroke="#111" stroke-width="1.6"/>'
    b += F.P([A, Bp, C, D], w=1.8)
    for (x, y), t, dx, dy in ((A, 'A', -14, -4), (Bp, 'B', 8, -4), (C, 'C', 8, 14), (D, 'D', -14, 14), (E, 'E', 10, 5), (Fp, 'F', 0, 20)):
        b += F.T(x + dx, y + dy, t, bold=True)
    b += F.T(200, 18, '16 cm') + F.T(395, 135, '10 cm') + F.T(300, 250, '6 cm')
    return F.svg(420, 260, b, 85)
P2L = [
 SQ('Fractions: remainder', FRC, Q('Siti had some stickers. She gave ' + fr(1, 4) + ' of them to Ann and ' + fr(2, 3) + ' of the remainder to Bala. She had 30 stickers left. How many stickers did she have at first?', [part('', '', 3, 46, B, '120', 'Remainder after Ann = ' + fr(3, 4) + ' [M1]; Bala got ' + fr(2, 3) + ' × ' + fr(3, 4) + ' = ' + fr(1, 2) + ', left ' + fr(1, 4) + ' [M1]; 30 × 4 = 120')])),
 SQ('Rate', RATE, Q('Printer A prints 18 pages a minute and Printer B prints 12 pages a minute. Both printers start printing at the same time. How long will they take to print 450 pages altogether?', [part('', '', 3, 40, B + ' min', '15 min', '18 + 12 = 30 pages per minute [M1]; 450 ÷ 30 [M1]')])),
 SQ('Volume', VOL, Q('A rectangular tank measures 60 cm by 40 cm by 50 cm. It is half filled with water. How many more litres of water are needed to fill it completely?', [part('', '', 3, 40, B + ' ℓ', '60 ℓ', 'Volume = 120 000 cm³ [M1]; half = 60 000 cm³ [M1]; = 60 ℓ')])),
 SQ('Percentage', PCT, Q('A shop sold 240 shirts on Saturday. On Sunday, it sold 15% more shirts than on Saturday.', [part('(a)', 'How many shirts did it sell on Sunday?', 2, 26, B, '276', '15% of 240 = 36 [M1]'), part('(b)', 'Each shirt cost $12. How much money did the shop collect from shirts on both days?', 2, 26, '$ ' + B, '$6192', '(240 + 276) × 12 [M1]')])),
 SQ('Angles in a trapezium', ANG, Q('<i>PQRS</i> is a trapezium in which <i>PQ</i> is parallel to <i>SR</i>. ∠<i>QPS</i> = 64° and ∠<i>PQR</i> = 110°.', [part('(a)', 'Find ∠<i>PSR</i>.', 2, 22, B + ' °', '116°', '180° − 64° [M1]'), part('(b)', 'Find ∠<i>QRS</i>.', 2, 22, B + ' °', '70°', '180° − 110° [M1]')])),
 SQ('Ratio: before and after', RAT, Q('The ratio of Ali’s money to Ben’s money was 5 : 3. After Ali spent $36, they had the same amount of money.', [part('(a)', 'How much money did Ali have at first?', 2, 30, '$ ' + B, '$90', '2 units = $36, 1 unit = $18 [M1]'), part('(b)', 'How much money did they have altogether after Ali spent $36?', 2, 20, '$ ' + B, '$108', 'Ben $54; 2 × $54 [M1]')])),
 SQ('Average', AVG, Q('The average score of 5 pupils in a quiz was 72. When Ken’s score was added, the average became 75.', [part('(a)', 'What was Ken’s score?', 2, 26, B, '90', '6 × 75 − 5 × 72 = 450 − 360 [M1]'), part('(b)', 'When Lin’s score was also added, the average became 74. What was Lin’s score?', 2, 26, B, '68', '7 × 74 − 450 = 518 − 450 [M1]')])),
 SQ('Area of triangle', TRI, Q('<i>ABCD</i> is a rectangle. <i>E</i> is the midpoint of <i>BC</i>, and <i>F</i> is a point on <i>CD</i> such that <i>CF</i> = 6 cm. (The figure is not drawn to scale.)', [part('(a)', 'Find the area of triangle <i>ABE</i>.', 1, 18, B + ' cm²', '40 cm²', '½ × 16 × 5'), part('(b)', 'Find the area of the shaded triangle <i>AEF</i>.', 4, 46, B + ' cm²', '55 cm²', 'Rectangle 160 cm² [M1]; triangle ECF = ½ × 5 × 6 = 15 cm² [M1]; triangle ADF = ½ × 10 × 10 = 50 cm² [M1]; 160 − 40 − 15 − 50 [M1]')], fig=rect_fig())),
 SQ('Fractions: word problem', FRC, Q('A baker made some cupcakes. ' + fr(3, 5) + ' of them were chocolate and the rest were vanilla. She sold ' + fr(2, 3) + ' of the chocolate cupcakes and ' + fr(1, 4) + ' of the vanilla cupcakes. She had 140 cupcakes left.', [part('(a)', 'What fraction of all the cupcakes was left?', 2, 30, B, fr(1, 2), 'Chocolate left ' + fr(1, 5) + ', vanilla left ' + fr(3, 10) + ' [M1]'), part('(b)', 'How many cupcakes did she make?', 3, 30, B, '280', fr(1, 2) + ' of the total = 140 [M1][M1]')])),
 SQ('Rate and percentage', RATE, Q('Mr Tan’s car uses 8 ℓ of petrol for every 100 km. Petrol costs $2.85 per litre.', [part('(a)', 'How much petrol does the car use for a journey of 450 km?', 2, 26, B + ' ℓ', '36 ℓ', '450 ÷ 100 × 8 [M1]'), part('(b)', 'Mr Tan gets a 10% discount on petrol. How much does he pay for the petrol for this journey?', 3, 30, '$ ' + B, '$92.34', '36 × 2.85 = $102.60 [M1]; 10% of it = $10.26 [M1]; $102.60 − $10.26')])),
]
SET = dict(slug='p5-maths', stem='TTSG P5 Maths', name='Mathematics', subj='Maths', lvl='Primary 5', exam='End-of-Year Practice', notes='p5-maths', who='P5', tutorword='P5 Maths',
  syl='Primary Mathematics', fmt='Primary 5 end-of-year (PSLE-style 2026) papers', tutor='Maths', keynote='For short-answer questions in Paper 2 and all structured questions, award method marks [M1] for correct working even if the final answer is wrong.',
  papers=[dict(name='Paper 1', title='Booklets A and B', dur='1 hour 10 minutes', calc=False, total=50, sections=[
            dict(head='BOOKLET A', note='Questions 1 to 10 carry 1 mark each. Questions 11 to 18 carry 2 marks each.', cover='Booklet A: for each question, four options are given. Choose the correct answer and write its number (1, 2, 3 or 4) in the brackets.', qs=BA),
            dict(head='BOOKLET B', note='Questions 19 to 30 carry 2 marks each. Show your working clearly.', cover='Booklet B: write your answers in the spaces provided. Show your working clearly.', newpage=True, qs=BB)]),
          dict(name='Paper 2', title='Short-answer and Structured Questions', dur='1 hour 20 minutes', calc=True, total=50, sections=[
            dict(head='QUESTIONS 1 TO 5', note='2 marks each. Show your working clearly.', cover='Show your working clearly in the space provided. Marks are given for correct working.', qs=P2S),
            dict(head='QUESTIONS 6 TO 15', note='The number of marks for each question is shown in brackets.', qs=P2L)])])
