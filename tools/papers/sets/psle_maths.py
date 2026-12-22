# PSLE (Primary 6) Standard Mathematics practice paper, 2026 PSLE format. All questions original.
from common import fr, B
from render_psle import MQ, SQ
from common import Q, part
import figs as F
N = 'p6-maths:'; N5 = 'p5-maths:'
WN, FRC, DEC, PCT, RAT, SPD, ALG = N5 + 'whole-numbers-order-of-operations', N + 'fractions-division', N5 + 'decimals', N + 'percentage', N + 'ratio', N + 'speed', N + 'algebra'
CIR, VOL, ANG, PIE, NET = N + 'circles', N + 'volume', N + 'geometry-unknown-angles', N + 'pie-charts', N + 'solid-figures-nets'
AVG = N5 + 'average'

def sq_tri():
    s = 140; x0, y0 = 60, 160
    A, Bp, C, D = (x0, y0 + s), (x0 + s, y0 + s), (x0 + s, y0), (x0, y0)
    E = (x0 + s / 2, y0 - s * 0.866)
    b = F.P([A, Bp, C, D]) + F.P([D, C, E]) + F.L(*A, *E, 1.4)
    b += F.T(A[0] - 12, A[1] + 14, 'A') + F.T(Bp[0] + 12, Bp[1] + 14, 'B') + F.T(C[0] + 14, C[1] + 4, 'C') + F.T(D[0] - 14, D[1] + 4, 'D') + F.T(E[0], E[1] - 8, 'E')
    return F.svg(260, 320, b, 62)
def tiles():
    t = 16; b = ''; x = 10
    for n in (1, 2, 3):
        for r in range(3):
            for c in range(n + 2):
                grey = r == 1 and 0 < c < n + 1
                b += f'<rect x="{x + c * t}" y="{20 + r * t}" width="{t}" height="{t}" fill="{"#9aa4b5" if grey else "#fff"}" stroke="#111" stroke-width="1.2"/>'
        b += F.T(x + (n + 2) * t / 2, 92, f'Figure {n}', size=12); x += (n + 2) * t + 34
    return F.svg(x, 104, b, 110)
def sq_quarter():
    r = 140; O = (40, 180)
    b = f'<path d="M{O[0]},{O[1] - r} L{O[0] + r},{O[1] - r} L{O[0] + r},{O[1]} A{r},{r} 0 0 0 {O[0]},{O[1] - r} Z" fill="#c9d1de" stroke="none"/>'
    b += F.P([O, (O[0] + r, O[1]), (O[0] + r, O[1] - r), (O[0], O[1] - r)]) + f'<path d="M{O[0] + r},{O[1]} A{r},{r} 0 0 0 {O[0]},{O[1] - r}" fill="none" stroke="#111" stroke-width="1.6"/>'
    b += F.T(O[0] + r / 2, O[1] + 18, '14 cm', size=12) + F.T(O[0] - 6, O[1] - r / 2, '14 cm', 'end', 12)
    return F.svg(220, 210, b, 52)

BA1 = [
 MQ('Whole numbers: place value', WN, 'In 3 806 524, what is the value of the digit 8?', ['8 hundreds', '8 thousands', '8 ten thousands', '8 hundred thousands'], 4, '3 806 524 = 3 millions, 8 hundred thousands, …'),
 MQ('Decimals', DEC, 'Which of these is equal to 4.07?', ['4 + ' + fr(7, 10), '4 + ' + fr(7, 100), '4 + ' + fr(7, 1000), fr(47, 100)], 2, 'The 7 is in the hundredths place.'),
 MQ('Fractions and decimals', DEC, 'Which fraction is equal to 0.65?', [fr(65, 10), fr(13, 2), fr(6, 5), fr(13, 20)], 4, '0.65 = ' + fr(65, 100) + ' = ' + fr(13, 20)),
 MQ('Rounding', WN, 'Round 6849 to the nearest hundred.', ['6700', '6800', '6850', '6900'], 2, 'The tens digit is 4, so round down.'),
 MQ('Factors', WN, 'What is the highest common factor of 24 and 36?', ['4', '6', '8', '12'], 4, 'Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. 12 is the largest that also divides 36.'),
 MQ('Fractions of a quantity', FRC, 'How many minutes are there in ' + fr(3, 4) + ' of 2 hours?', ['45', '75', '80', '90'], 4, fr(3, 4) + ' × 120 = 90 minutes'),
 MQ('Order of operations', WN, 'Find the value of 5 × (8 − 3) + 12 ÷ 4.', ['13', '23', '28', '35'], 3, '5 × 5 + 3 = 28'),
 MQ('Ratio', RAT, 'A class has 15 boys and 20 girls. What is the ratio of the number of boys to the number of pupils in the class?', ['3 : 7', '3 : 4', '4 : 3', '4 : 7'], 1, '15 : 35 = 3 : 7'),
 MQ('Angles on a straight line', ANG, 'Two angles lie on a straight line. One of them is 125°. What is the other angle?', ['35°', '55°', '65°', '125°'], 2, '180° − 125° = 55°'),
 MQ('Average', AVG, 'Find the average of 12, 15, 18 and 23.', ['15', '16', '17', '18'], 3, '68 ÷ 4 = 17'),
]
BA2 = [
 MQ('Percentage: discount', PCT, 'After a 20% discount, a shirt cost $40. What was its price before the discount?', ['$32', '$48', '$50', '$60'], 3, '80% → $40, so 100% → $50', 2),
 MQ('Fractions', FRC, fr(2, 5) + ' of a number is 36. What is ' + fr(3, 4) + ' of the number?', ['54', '67.5', '81', '90'], 2, 'Number = 36 ÷ 2 × 5 = 90; ' + fr(3, 4) + ' × 90 = 67.5', 2),
 MQ('Speed', SPD, 'A car travelled 162 km in 1 h 48 min. What was its average speed?', ['81 km/h', '87 km/h', '90 km/h', '108 km/h'], 3, '1 h 48 min = 1.8 h; 162 ÷ 1.8 = 90 km/h', 2),
 MQ('Algebra', ALG, 'Find the value of 3<i>y</i> + 4 − <i>y</i> + 2 when <i>y</i> = 5.', ['10', '12', '14', '16'], 4, '2<i>y</i> + 6 = 10 + 6 = 16', 2),
 MQ('Circles', CIR, 'A circle has a diameter of 14 cm. What is its area? (Take π = ' + fr(22, 7) + '.)', ['77 cm²', '154 cm²', '308 cm²', '616 cm²'], 2, 'Radius 7 cm; ' + fr(22, 7) + ' × 7 × 7 = 154 cm²', 2),
 MQ('Volume', VOL, 'A rectangular tank measures 40 cm by 25 cm by 30 cm. It is ' + fr(3, 5) + ' filled with water. How much water is in the tank?', ['1.8 ℓ', '12 ℓ', '18 ℓ', '30 ℓ'], 3, '40 × 25 × 30 = 30 000 cm³; ' + fr(3, 5) + ' of it = 18 000 cm³ = 18 ℓ', 2),
 MQ('Patterns', ALG, 'A row of squares is made with sticks. Figure 1 (1 square) uses 4 sticks, Figure 2 (2 squares) uses 7 sticks and Figure 3 (3 squares) uses 10 sticks. How many sticks are used in Figure 20?', ['61', '63', '64', '80'], 1, 'Sticks = 3 × figure number + 1 = 61', 2),
 MQ('Percentage', PCT, 'There are 40 pupils in a class. 35% of them wear glasses. How many pupils do not wear glasses?', ['14', '26', '35', '65'], 2, '65% of 40 = 26', 2),
]
def sa(topic, slug, text, ans, work, line=None, space=26):
    return SQ(topic, slug, Q(text, [part('', '', 2, space, line or (B), ans, work)]))
BB = [
 sa('Fractions and decimals', DEC, 'Express 2' + fr(3, 8) + ' as a decimal.', '2.375', fr(3, 8) + ' = 3 ÷ 8 = 0.375'),
 sa('Fractions', FRC, 'Find the value of ' + fr(7, 9) + ' − ' + fr(1, 6) + '. Give your answer in its simplest form.', fr(11, 18), fr(14, 18) + ' − ' + fr(3, 18)),
 sa('Decimals', DEC, 'Find the value of 4.8 ÷ 0.06.', '80', '480 ÷ 6'),
 sa('Fractions: remainder', FRC, 'Ken had $120. He spent ' + fr(1, 3) + ' of it on a book and ' + fr(1, 4) + ' of the remainder on a pen. How much money did he have left?', '$60', 'Book $40, remainder $80; pen $20; $80 − $20 = $60', '$ ' + B),
 sa('Ratio', RAT, 'Ali and Ben shared some stickers in the ratio 4 : 7. Ben received 36 more stickers than Ali. How many stickers did they share?', '132', '3 units = 36, 1 unit = 12; 11 units = 132'),
 sa('Percentage', PCT, 'What percentage of 2.5 kg is 400 g?', '16%', '400 ÷ 2500 × 100%', B + ' %'),
 sa('Angles in a triangle', ANG, 'Triangle <i>PQR</i> is isosceles with <i>PQ</i> = <i>PR</i>. ∠<i>QPR</i> = 40°. Find ∠<i>PQR</i>.', '70°', '(180° − 40°) ÷ 2', B + ' °'),
 sa('Average', AVG, 'The average of 5 numbers is 24. When one number is removed, the average of the remaining 4 numbers is 21. What number was removed?', '36', '5 × 24 − 4 × 21 = 120 − 84'),
 sa('Speed', SPD, 'Mei cycled 3 km at an average speed of 12 km/h. How many minutes did she take?', '15', '3 ÷ 12 = ' + fr(1, 4) + ' h = 15 min', B + ' min'),
 sa('Algebra', ALG, 'A pen costs $<i>m</i>. A file costs $2 more than a pen. Find the total cost of 3 pens and 2 files in terms of <i>m</i>. Give your answer in its simplest form.', '$(5<i>m</i> + 4)', '3<i>m</i> + 2(<i>m</i> + 2) = 5<i>m</i> + 4', '$ ' + B),
 sa('Area and perimeter', ALG, 'A rectangle has a perimeter of 36 cm. Its length is twice its breadth. Find its area.', '72 cm²', 'Breadth + length = 18 = 3 units, so breadth 6 cm, length 12 cm; 6 × 12 = 72', B + ' cm²'),
 sa('Volume and rate', VOL, 'An empty container measuring 20 cm by 15 cm by 12 cm is filled with water from a tap at 1.5 ℓ per minute. How long does it take to fill the container? Give your answer in minutes and seconds.', '2 min 24 s', '20 × 15 × 12 = 3600 cm³ = 3.6 ℓ; 3.6 ÷ 1.5 = 2.4 min', B + ' min ' + B + ' s'),
]
P2S = [
 sa('Percentage', PCT, '15% of a number is 27. What is 40% of the number?', '72', 'Number = 27 ÷ 15 × 100 = 180; 40% × 180 = 72  [M1 for 180]'),
 sa('Fractions and ratio', RAT, fr(3, 5) + ' of the boys in a school is equal to ' + fr(2, 3) + ' of the girls. There are 190 pupils altogether. How many boys are there?', '100', 'Boys : girls = 10 : 9 [M1]; 190 ÷ 19 × 10 = 100'),
 sa('Percentage: GST', PCT, 'A watch costs $240 before GST. GST of 9% is added to the price. What is the price of the watch after GST?', '$261.60', '240 × 1.09  [M1]', '$ ' + B),
 sa('Fractions and percentage', PCT, 'In a survey of 240 pupils, ' + fr(3, 8) + ' chose swimming, 25% chose football and the rest chose badminton. How many pupils chose badminton?', '90', 'Swimming 90, football 60 [M1]; 240 − 150 = 90'),
 sa('Circles', CIR, 'Find the perimeter of a semicircle of radius 7 cm. (Take π = ' + fr(22, 7) + '.)', '36 cm', 'Curved edge = ½ × ' + fr(22, 7) + ' × 14 = 22 cm [M1]; 22 + 14 = 36', B + ' cm'),
]
W = lambda m: 10 + 10 * m
P2L = [
 SQ('Fractions: profit', FRC, Q('Mr Tan bought some apples at 3 for $2. He sold all of them at 4 for $3 and made a profit of $10. How many apples did he buy?', [part('', '', 3, 50, B, '120', 'Cost per apple $' + fr(2, 3) + ', selling price $' + fr(3, 4) + ' [M1]; profit per apple $' + fr(1, 12) + ' [M1]; 10 ÷ ' + fr(1, 12) + ' = 120')])),
 SQ('Volume', VOL, Q('Tank A measures 50 cm by 40 cm by 30 cm and is full of water. All the water is poured into an empty Tank B with a base of 60 cm by 50 cm. What is the height of the water in Tank B?', [part('', '', 3, 50, B + ' cm', '20 cm', 'Volume = 60 000 cm³ [M1]; base area of B = 3000 cm² [M1]; 60 000 ÷ 3000 = 20')])),
 SQ('Fractions', FRC, Q(fr(3, 7) + ' of the audience at a concert were adults. ' + fr(2, 5) + ' of the children were boys. There were 96 girls.', [
   part('(a)', 'What fraction of the audience were girls?', 1, 20, B, fr(12, 35), 'Children = ' + fr(4, 7) + '; girls = ' + fr(3, 5) + ' × ' + fr(4, 7)),
   part('(b)', 'How many people were at the concert?', 3, 40, B, '280', fr(12, 35) + ' → 96 [M1]; ' + fr(1, 35) + ' → 8 [M1]; 35 × 8 = 280')])),
 SQ('Speed: meeting', SPD, Q('Town P and Town Q are 240 km apart. Ali left Town P at 8.00 a.m. and drove towards Town Q at 60 km/h. Bala left Town Q at 8.30 a.m. and drove towards Town P at 80 km/h.', [
   part('(a)', 'How far apart were they at 8.30 a.m.?', 1, 18, B + ' km', '210 km', 'Ali travelled 30 km'),
   part('(b)', 'At what time did they meet?', 3, 40, B, '10.00 a.m.', 'Together they cover 140 km/h [M1]; 210 ÷ 140 = 1.5 h [M1]; 8.30 a.m. + 1 h 30 min = 10.00 a.m.')])),
 SQ('Percentage: increase and discount', PCT, Q('The price of a TV was increased by 15% to $1035. During a sale, the new price was then reduced by 10%.', [
   part('(a)', 'What was the price of the TV before the increase?', 2, 26, '$ ' + B, '$900', '115% → $1035 [M1]; 100% → $900'),
   part('(b)', 'What was the sale price?', 2, 24, '$ ' + B, '$931.50', '90% × 1035 [M1] = 931.50')])),
 SQ('Pie charts', PIE, Q('The pie chart shows the favourite fruits of a group of pupils. 60 pupils chose grapes.', [
   part('(a)', 'What percentage of the pupils chose grapes?', 1, 16, B + ' %', '20%', 'Banana 90° = 25%; orange ' + fr(1, 5) + ' = 20%; 100 − 35 − 20 − 25 = 20'),
   part('(b)', 'How many pupils chose apple?', 3, 36, B, '105', '20% → 60 pupils [M1]; 100% → 300 pupils [M1]; 35% × 300 = 105')],
   F.pie([('Apple', 126, '35%'), ('Orange', 72, '⅕'), ('Banana', 90, '90°'), ('Grapes', 72, '')], size=74))),
 SQ('Geometry: angles', ANG, Q('In the figure, <i>ABCD</i> is a square and <i>CDE</i> is an equilateral triangle. <i>A</i> and <i>E</i> are joined by a straight line. The figure is not drawn to scale.', [
   part('(a)', 'Find ∠<i>AED</i>.', 2, 30, B + ' °', '15°', '∠ADE = 90° + 60° = 150° [M1]; AD = DE, so ∠AED = (180° − 150°) ÷ 2 = 15°'),
   part('(b)', 'Find ∠<i>BAE</i>.', 2, 26, B + ' °', '75°', '∠DAE = 15° (isosceles triangle) [M1]; 90° − 15° = 75°')], sq_tri())),
 SQ('Patterns', ALG, Q('Grey tiles are placed in a row and surrounded by a border of white tiles, as shown.', [
   part('(a)', 'How many white tiles are there in Figure 4?', 1, 14, B, '14', 'White tiles = 2 × figure number + 6'),
   part('(b)', 'How many white tiles are there in Figure 50?', 1, 14, B, '106', '2 × 50 + 6'),
   part('(c)', 'Which figure has 80 white tiles?', 2, 26, 'Figure ' + B, 'Figure 37', '80 − 6 = 74 [M1]; 74 ÷ 2 = 37')], tiles())),
 SQ('Circles: shaded area', CIR, Q('The figure shows a square of side 14 cm. A quarter circle with centre at the bottom left corner of the square is drawn inside it. (Take π = ' + fr(22, 7) + '.)', [
   part('(a)', 'Find the area of the shaded part.', 3, 40, B + ' cm²', '42 cm²', 'Square 196 cm² [M1]; quarter circle ¼ × ' + fr(22, 7) + ' × 14 × 14 = 154 cm² [M1]; 196 − 154 = 42'),
   part('(b)', 'Find the perimeter of the shaded part.', 2, 30, B + ' cm', '50 cm', 'Arc = ¼ × 2 × ' + fr(22, 7) + ' × 14 = 22 cm [M1]; 14 + 14 + 22 = 50')], sq_quarter())),
 SQ('Ratio: before and after', RAT, Q('Amy and Bala had stickers in the ratio 5 : 3. Amy gave 24 stickers to Bala. Then they had the same number of stickers.', [
   part('(a)', 'How many stickers did Amy have at first?', 3, 44, B, '120', '5 units − 24 = 3 units + 24 [M1]; 2 units = 48, 1 unit = 24 [M1]; 5 × 24 = 120'),
   part('(b)', 'Bala then gave away ' + fr(1, 4) + ' of his stickers. How many stickers did Bala have left?', 2, 28, B, '72', 'Bala had 72 + 24 = 96 [M1]; ' + fr(3, 4) + ' × 96 = 72')])),
]
SET = dict(slug='psle-maths', stem='TTSG P6 PSLE Maths', name='Standard Mathematics', subj='Maths', exam='PSLE Preliminary Practice', notes='p6-maths',
  syl='Primary Mathematics', fmt='PSLE Standard Mathematics (0008, 2026)', tutor='Maths', keynote='For short-answer questions in Paper 2 and all structured questions, award method marks [M1] for correct working even if the final answer is wrong. Paper 1 Booklet B 2-mark questions: 1 mark may be given for correct working.',
  papers=[dict(name='Paper 1', title='Booklets A and B', dur='1 hour 10 minutes', calc=False, total=50, sections=[
            dict(head='BOOKLET A', note='Questions 1 to 10 carry 1 mark each. Questions 11 to 18 carry 2 marks each.', cover='Booklet A: for each question, four options are given. Choose the correct answer and write its number (1, 2, 3 or 4) in the brackets.', qs=BA1 + BA2),
            dict(head='BOOKLET B', note='Questions 19 to 30 carry 2 marks each. Show your working clearly.', cover='Booklet B: write your answers in the spaces provided. Show your working clearly.', newpage=True, qs=BB)]),
          dict(name='Paper 2', title='Short-answer and Structured Questions', dur='1 hour 20 minutes', calc=True, total=50, sections=[
            dict(head='QUESTIONS 1 TO 5', note='2 marks each. Show your working clearly.', cover='Show your working clearly in the space provided. Marks are given for correct working.', qs=P2S),
            dict(head='QUESTIONS 6 TO 15', note='The number of marks for each question is shown in brackets.', qs=P2L)])])
