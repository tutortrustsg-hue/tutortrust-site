# Primary 3 Mathematics end-of-year practice paper (one paper, Booklets A and B, no calculator). All questions original.
from common import fr, B, Q, part
from render_psle import MQ, SQ
import figs as F
N3 = 'p3-maths:'
NUM, AS, MUL, DIV, FRC, LMV, MON, TIME, AP, ALB = (N3 + s for s in ('numbers-to-10000', 'addition-and-subtraction', 'multiplication', 'division', 'fractions', 'length-mass-volume', 'money', 'time', 'area-and-perimeter', 'angles-lines-and-bar-graphs'))
M2 = lambda *a, **k: MQ(*a, marks=2, **k)
BA = [
 MQ('Numbers to 10 000', NUM, '4 thousands, 7 tens and 3 ones = ______', ['4730', '4073', '4703', '473'], 2, '4000 + 70 + 3 = 4073'),
 MQ('Numbers to 10 000', NUM, 'Which number is the greatest?', ['6098', '6890', '6908', '6089'], 3, 'All have 6 thousands; 6908 has the most hundreds.'),
 MQ('Multiplication', MUL, 'Find the value of 7 × 8.', ['54', '63', '48', '56'], 4, '7 × 8 = 56'),
 MQ('Equivalent fractions', FRC, fr(1, 2) + ' = ?', [fr(4, 8), fr(2, 8), fr(1, 8), fr(6, 8)], 1, 'Multiply the numerator and denominator by 4.'),
 MQ('Length', LMV, '3 m 5 cm = ______ cm', ['35', '350', '305', '3005'], 3, '300 cm + 5 cm = 305 cm'),
 MQ('Time', TIME, 'What time is 25 minutes after 7.45 a.m.?', ['8.20 a.m.', '8.10 a.m.', '7.70 a.m.', '8.00 a.m.'], 2, '7.45 → 8.00 is 15 minutes; 10 more minutes is 8.10 a.m.'),
 MQ('Money', MON, '4 dollars and 5 cents is written as ______.', ['$4.05', '$4.50', '$45', '$0.45'], 1, '5 cents = $0.05'),
 MQ('Angles', ALB, 'How many right angles does a square have?', ['1', '2', '3', '4'], 4, 'Every corner of a square is a right angle.'),
 MQ('Mass', LMV, '2 kg 50 g = ______ g', ['2500', '2050', '250', '2005'], 2, '2000 g + 50 g = 2050 g'),
 MQ('Fractions', FRC, 'Which fraction is smaller than ' + fr(1, 2) + '?', [fr(3, 4), fr(2, 3), fr(3, 5), fr(1, 3)], 4, fr(1, 3) + ' is less than half.'),
 M2('Addition', AS, 'Find the value of 3456 + 2789.', ['5135', '6245', '6235', '6145'], 2, '3456 + 2789 = 6245'),
 M2('Subtraction', AS, 'Find the value of 8000 − 3264.', ['4736', '5264', '4846', '5736'], 1, '8000 − 3264 = 4736'),
 M2('Multiplication', MUL, 'Find the value of 628 × 4.', ['2412', '2482', '2512', '2522'], 3, '628 × 4 = 2512'),
 M2('Division', DIV, 'Find the value of 945 ÷ 7.', ['125', '145', '13', '135'], 4, '945 ÷ 7 = 135'),
 M2('Fractions', FRC, 'Find the value of ' + fr(3, 7) + ' + ' + fr(2, 7) + '.', [fr(5, 14), fr(5, 7), fr(6, 7), fr(1, 7)], 2, 'Add the numerators: 3 + 2 = 5 sevenths.'),
 M2('Perimeter', AP, 'A rectangle is 8 cm long and 5 cm wide. What is its perimeter?', ['13 cm', '40 cm', '26 cm', '21 cm'], 3, '8 + 5 + 8 + 5 = 26 cm'),
 M2('Area', AP, 'A square has sides of 6 cm. What is its area?', ['36 cm²', '24 cm²', '12 cm²', '30 cm²'], 1, '6 × 6 = 36 cm²'),
 M2('Money', MON, 'Sam bought 3 pens at $1.20 each. He paid with a $5 note. How much change did he get?', ['$3.60', '$1.60', '$2.40', '$1.40'], 4, '3 × $1.20 = $3.60; $5 − $3.60 = $1.40'),
 M2('Time', TIME, 'A movie started at 2.30 p.m. and ended at 4.15 p.m. How long was the movie?', ['1 h 15 min', '2 h 15 min', '1 h 45 min', '1 h 85 min'], 3, '2.30 → 4.00 is 1 h 30 min; 4.00 → 4.15 is 15 min.'),
 M2('Volume', LMV, '1 ℓ 300 ml + 2 ℓ 850 ml = ______', ['3 ℓ 150 ml', '4 ℓ 150 ml', '3 ℓ 1150 ml', '4 ℓ 50 ml'], 2, '300 ml + 850 ml = 1150 ml = 1 ℓ 150 ml; 3 ℓ + 1 ℓ 150 ml'),
]
def sa(topic, slug, text, ans, work, line=None, space=26, fig=None):
    return SQ(topic, slug, Q(text, [part('', '', 2, space, line or B, ans, work)], fig=fig))
BB1 = [
 sa('Multiplication', MUL, 'Find the value of 5 × 709.', '3545', '709 × 5'),
 sa('Subtraction', AS, 'Find the value of 4002 − 1567.', '2435', ''),
 sa('Fractions', FRC, 'Find the value of ' + fr(1, 3) + ' + ' + fr(2, 9) + '.', fr(5, 9), fr(1, 3) + ' = ' + fr(3, 9)),
 sa('Fractions', FRC, 'Find the value of 1 − ' + fr(3, 8) + '.', fr(5, 8), '1 = ' + fr(8, 8)),
 sa('Time', TIME, 'Express 4 h 20 min in minutes.', '260 min', '4 × 60 + 20', B + ' min'),
 sa('Mass', LMV, 'Find the value of 3 kg 400 g − 1 kg 750 g. Give your answer in kg and g.', '1 kg 650 g', '3400 g − 1750 g = 1650 g', B + ' kg ' + B + ' g'),
 sa('Equivalent fractions', FRC, 'Fill in the missing number: ' + fr(2, 3) + ' = ' + fr(8, '?'), '12', '2 × 4 = 8, so 3 × 4 = 12'),
 sa('Division', DIV, 'Find the value of 864 ÷ 6.', '144', ''),
 sa('Comparing fractions', FRC, 'Arrange these fractions from the smallest to the greatest: ' + fr(2, 3) + ', ' + fr(2, 5) + ', ' + fr(2, 9), fr(2, 9) + ', ' + fr(2, 5) + ', ' + fr(2, 3), 'Same numerator: the bigger the denominator, the smaller the fraction.'),
 sa('Bar graphs', ALB, 'The bar graph shows the number of stickers four children have. How many more stickers does Cai have than Ben?', '30', '55 − 25', fig=F.bar_chart(['Ali', 'Ben', 'Cai', 'Dev'], [40, 25, 55, 30], 60, 10, 'Number of stickers', 'Children', minor=5)),
]
BB2 = [
 SQ('Addition and subtraction', AS, Q('A school has 1248 pupils. 586 of them are boys.', [part('(a)', 'How many girls are there?', 2, 26, B, '662', '1248 − 586 [M1]'), part('(b)', 'How many more girls than boys are there?', 2, 26, B, '76', '662 − 586 [M1]')])),
 SQ('Multiplication and division', DIV, Q('Mrs Tan baked 8 trays of cookies. There were 36 cookies on each tray. She packed all the cookies into bags of 6.', [part('(a)', 'How many cookies did she bake?', 2, 26, B, '288', '8 × 36 [M1]'), part('(b)', 'How many bags did she use?', 2, 26, B, '48', '288 ÷ 6 [M1]')])),
 SQ('Money', MON, Q('Ben had $50. He bought a book for $18.65 and a pen for $3.90.', [part('(a)', 'How much did he spend?', 2, 26, '$ ' + B, '$22.55', '$18.65 + $3.90 [M1]'), part('(b)', 'How much money did he have left?', 2, 26, '$ ' + B, '$27.45', '$50 − $22.55 [M1]')])),
 SQ('Time', TIME, Q('A train left at 9.45 a.m. The journey took 2 h 35 min.', [part('(a)', 'At what time did the train arrive?', 2, 26, B, '12.20 p.m.', '9.45 + 2 h = 11.45; + 35 min [M1]'), part('(b)', 'The return train left at 3.10 p.m. and arrived at 5.40 p.m. Which journey was shorter, and by how many minutes?', 2, 30, B, 'The return journey, by 5 minutes', 'Return journey: 2 h 30 min [M1]')])),
 SQ('Area and perimeter', AP, Q('A rectangular garden is 9 m long and 6 m wide.', [part('(a)', 'Find the area of the garden.', 1, 18, B + ' m²', '54 m²', '9 × 6'), part('(b)', 'A fence is built all around the garden. The fence costs $8 per metre. How much does the fence cost?', 3, 34, '$ ' + B, '$240', 'Perimeter = 9 + 6 + 9 + 6 = 30 m [M1][M1]; 30 × $8')])),
 SQ('Fractions', FRC, Q('A cake was cut into 12 equal slices. Mei ate 3 slices and her brother ate 4 slices.', [part('(a)', 'What fraction of the cake did they eat altogether?', 2, 24, B, fr(7, 12), '3 + 4 = 7 slices [M1]'), part('(b)', 'What fraction of the cake was left?', 2, 24, B, fr(5, 12), fr(12, 12) + ' − ' + fr(7, 12) + ' [M1]')])),
 SQ('Volume', LMV, Q('A jug has 2 ℓ of water. Siti pours 350 ml of water into each of 4 cups. How much water is left in the jug? Give your answer in ml.', [part('', '', 3, 40, B + ' ml', '600 ml', '4 × 350 = 1400 ml [M1]; 2 ℓ = 2000 ml [M1]; 2000 − 1400')])),
 SQ('Multiplication: models', MUL, Q('Ali has 3 times as many marbles as Ben. Ben has 48 marbles. How many marbles do they have altogether?', [part('', '', 3, 40, B, '192', 'Ali: 48 × 3 = 144 [M1]; 144 + 48 [M1] (or 4 units × 48)')])),
]
SET = dict(slug='p3-maths', stem='TTSG P3 Maths', name='Mathematics', subj='Maths', lvl='Primary 3', exam='End-of-Year Practice', notes='p3-maths', who='P3', tutorword='P3 Maths',
  syl='Primary Mathematics', fmt='Primary 3 end-of-year format (no calculator)', tutor='Maths', keynote='For Booklet B, award method marks [M1] for correct working even if the final answer is wrong.',
  papers=[dict(name='Paper', title='Booklets A and B', dur='1 hour 30 minutes', calc=False, total=80, sections=[
            dict(head='BOOKLET A', note='Questions 1 to 10 carry 1 mark each. Questions 11 to 20 carry 2 marks each.', cover='Booklet A: for each question, four options are given. Choose the correct answer and write its number (1, 2, 3 or 4) in the brackets.', qs=BA),
            dict(head='BOOKLET B: SHORT QUESTIONS', note='Questions 21 to 30 carry 2 marks each. Show your working clearly.', cover='Booklet B: write your answers in the spaces provided. Show your working clearly.', newpage=True, qs=BB1),
            dict(head='BOOKLET B: LONG QUESTIONS', note='Questions 31 to 38. The number of marks is shown in brackets.', newpage=True, qs=BB2)])])
