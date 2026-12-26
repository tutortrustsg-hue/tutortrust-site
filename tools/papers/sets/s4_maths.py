from common import *
import figs as F, math
x2 = X + '<sup>2</sup>'; x3 = X + '<sup>3</sup>'
va, vb, vc = '<b>a</b>', '<b>b</b>', '<b>c</b>'
def col(a, b): return f'<span style="display:inline-flex;flex-direction:column;vertical-align:middle;border-left:1px solid #111;border-right:1px solid #111;border-radius:6px;padding:0 .35em;line-height:1.15;text-align:center">{a}<br>{b}</span>'.replace('<br>', '</span><span style="display:none"></span><span>') if False else f'({a}, {b})<sup>T</sup>'
def cv(a, b): return f'<span class="cv">⎛{a}⎞<br>⎝{b}⎠</span>'
# simple column vector as a 2-row table
def CV(a, b): return f'<span style="display:inline-table;vertical-align:middle;border-left:1.3px solid #111;border-right:1.3px solid #111;border-radius:7px;padding:0 5px;line-height:1.2;text-align:center"><span style="display:table-row"><span style="display:table-cell">{a}</span></span><span style="display:table-row"><span style="display:table-cell">{b}</span></span></span>'
dydx = fr('d' + Y, 'd' + X)
# ============================ G3 PAPER 1 (90 marks) ============================
G3P1 = [
Q('By rounding each number to 1 significant figure, estimate the value of &nbsp;' + fr(sq('48.7') + ' × 3.02', '0.497') + '. Show your working.', [part('', '', 2, 14, B, '42', fr('7 × 3', '0.5') + ' [M1]')]),
Q('', [part('(a)', 'Express 1260 as a product of its prime factors.', 1, 12, B, '2<sup>2</sup> × 3<sup>2</sup> × 5 × 7', ''),
  part('(b)', 'Find the smallest positive integer <i>n</i> such that 1260<i>n</i> is a perfect cube.', 1, 10, '<i>n</i> = ' + B, '<i>n</i> = 7350', '2 × 3 × 5<sup>2</sup> × 7<sup>2</sup>')]),
Q('', [part('(a)', 'Simplify &nbsp;(3<i>a</i><sup>2</sup><i>b</i><sup>−1</sup>)<sup>3</sup> ÷ 9<i>a</i><sup>4</sup><i>b</i><sup>−2</sup>, leaving your answer with positive indices.', 2, 14, B, fr('3<i>a</i><sup>2</sup>', '<i>b</i>'), '27<i>a</i><sup>6</sup><i>b</i><sup>−3</sup> [M1]'),
  part('(b)', 'Solve 5<sup>2' + X + ' − 1</sup> = ' + fr(1, 125) + '.', 1, 8, X + ' = ' + B, X + ' = −1', '2' + X + ' − 1 = −3')]),
Q('After a 15% discount, a bicycle is sold for $204.', [part('(a)', 'Find the original price.', 2, 12, '$ ' + B, '$240', '204 ÷ 0.85 [M1]'),
  part('(b)', 'The shop paid $180 for the bicycle. Find the percentage profit at the sale price.', 1, 8, B + ' %', '13.3%', fr(24, 180) + ' × 100%')]),
Q('', [part('(a)', 'Solve the inequalities &nbsp;4' + X + ' − 7 &lt; 2' + X + ' + 5 ≤ 3' + X + ' + 9.', 2, 14, B, '−4 ≤ ' + X + ' &lt; 6', X + ' &lt; 6 [B1]; ' + X + ' ≥ −4 [B1]'),
  part('(b)', 'How many integers satisfy the inequalities?', 1, 4, B, '10', '−4 to 5')]),
Q('Factorise completely', [part('(a)', '3<i>ax</i> − 6<i>ay</i> − <i>bx</i> + 2<i>by</i>,', 2, 12, B, '(' + X + ' − 2' + Y + ')(3<i>a</i> − <i>b</i>)', '3<i>a</i>(' + X + ' − 2' + Y + ') − <i>b</i>(' + X + ' − 2' + Y + ') [M1]'), part('(b)', '8' + x2 + ' − 18.', 1, 8, B, '2(2' + X + ' − 3)(2' + X + ' + 3)', '')]),
Q('Express &nbsp;' + fr(2, X + ' − 3') + ' − ' + fr(X + ' + 1', x2 + ' − 9') + ' &nbsp;as a single fraction in its simplest form.', [part('', '', 3, 20, B, fr(X + ' + 5', '(' + X + ' − 3)(' + X + ' + 3)'), 'Common denominator (' + X + ' − 3)(' + X + ' + 3) [M1]; 2(' + X + ' + 3) − (' + X + ' + 1) [M1]')]),
Q('The line 3' + X + ' + 4' + Y + ' = 24 meets the ' + X + '-axis at <i>A</i> and the ' + Y + '-axis at <i>B</i>.', [
  part('(a)', 'Write down the coordinates of <i>A</i> and <i>B</i>.', 1, 6, '<i>A</i> ( ' + B + ' ), <i>B</i> ( ' + B + ' )', 'A(8, 0), B(0, 6)', ''),
  part('(b)', 'Find the length of <i>AB</i>.', 1, 6, B + ' units', '10', ''),
  part('(c)', 'Find the equation of the line parallel to <i>AB</i> passing through (4, 1).', 1, 10, B, Y + ' = −' + fr(3, 4) + X + ' + 4', '')]),
Q(va + ' = ' + CV(2, '−1') + ' and ' + vb + ' = ' + CV('−3', 5) + '.', [part('(a)', 'Find 2' + va + ' − ' + vb + '.', 1, 8, B, CV(7, '−7'), ''), part('(b)', 'Find |2' + va + ' − ' + vb + '|.', 2, 10, B, '9.90', sq('7<sup>2</sup> + 7<sup>2</sup>') + ' = 7' + sq(2) + ' [M1]')]),
Q('<i>OABC</i> is a parallelogram. <i>OA</i> = ' + va + ' and <i>OC</i> = ' + vc + ' (as vectors). <i>M</i> is the midpoint of <i>AB</i>. <i>P</i> lies on <i>OB</i> such that <i>OP</i> : <i>PB</i> = 2 : 1.', [
  part('(a)', 'Express, in terms of ' + va + ' and/or ' + vc + ', (i) the vector <i>OM</i>, (ii) the vector <i>CM</i>.', 2, 14, '(i) ' + B + ' (ii) ' + B, '(i) ' + va + ' + ½' + vc + ' (ii) ' + va + ' − ½' + vc, 'B1 each'),
  part('(b)', 'Show that <i>C</i>, <i>P</i> and <i>M</i> lie on a straight line.', 2, 18, None, 'CP = ⅔CM', '<i>OP</i> = ⅔(' + va + ' + ' + vc + '); <i>CP</i> = ⅔' + va + ' − ⅓' + vc + ' = ⅔(' + va + ' − ½' + vc + ') [M1]; parallel with common point <i>C</i> [A1]')], F.parallelogram_vec()),
Q('A bag contains 4 red and 3 blue balls. Two balls are taken at random without replacement. Find the probability that', [
  part('(a)', 'both balls are red,', 1, 8, B, fr(2, 7), fr(4, 7) + ' × ' + fr(3, 6)), part('(b)', 'the balls are of different colours.', 2, 12, B, fr(4, 7), '2 × ' + fr(4, 7) + ' × ' + fr(3, 6) + ' [M1]')]),
Q('In a group of 50 people, 30 like tea (<i>T</i>), 25 like coffee (<i>C</i>) and 8 like neither.', [part('(a)', 'Find <i>n</i>(<i>T</i> ∩ <i>C</i>).', 2, 12, B, '13', '30 + 25 + 8 − 50 [M1]'), part('(b)', 'Find <i>n</i>(<i>T</i>′ ∩ <i>C</i>).', 1, 6, B, '12', '25 − 13')]),
Q('The marks of 60 students in Class A have a lower quartile of 42, a median of 55 and an upper quartile of 63. Class B has a median of 58 and an interquartile range of 12.', [
  part('(a)', 'Find the interquartile range for Class A.', 1, 6, B, '21', ''),
  part('(b)', 'Make two comparisons between the marks of the two classes.', 2, 12, None, 'B did better on average and was more consistent', 'Higher median for B [B1]; smaller IQR for B, so marks less spread out [B1]')]),
Q('Find the standard deviation of &nbsp; 4, &nbsp;7, &nbsp;8, &nbsp;10, &nbsp;11.', [part('', '', 3, 16, B, '2.45', 'Mean 8 [B1]; ' + sq(fr(30, 5)) + ' [M1] = 2.449')]),
Q('', [part('(a)', 'Solve sin ' + X + ' = 0.36 for 0° ≤ ' + X + ' ≤ 180°.', 2, 10, X + ' = ' + B, '21.1°, 158.9°', 'Basic angle 21.1° [M1]'), part('(b)', 'Express cos 140° in terms of cos 40°.', 1, 4, B, '−cos 40°', '')]),
Q('A triangle has sides of 7 cm, 9 cm and 12 cm.', [part('(a)', 'Find the largest angle of the triangle.', 2, 12, B + ' °', '96.4°', 'cos <i>C</i> = ' + fr('49 + 81 − 144', '2(7)(9)') + ' [M1]'), part('(b)', 'Find the area of the triangle.', 2, 10, B + ' cm<sup>2</sup>', '31.3 cm<sup>2</sup>', '½(7)(9) sin 96.4° [M1]')]),
Q('A ship sails 15 km from a port on a bearing of 120°.', [part('(a)', 'How far south of the port is the ship?', 2, 10, B + ' km', '7.5 km', '15 cos 60° [M1]'), part('(b)', 'How far east of the port is the ship?', 1, 6, B + ' km', '13.0 km', '15 sin 60°')]),
Q('<i>A</i>, <i>B</i>, <i>C</i> and <i>D</i> lie on a circle with centre <i>O</i>. ∠<i>ABC</i> = 108° and ∠<i>BAC</i> = 40°. Find, giving reasons,', [
  part('(a)', '∠<i>ADC</i>,', 1, 6, B + ' °', '72°', 'Angles in opposite segments'),
  part('(b)', '∠<i>BDC</i>,', 1, 6, B + ' °', '40°', 'Angles in the same segment'),
  part('(c)', 'the obtuse angle ∠<i>AOC</i>.', 2, 8, B + ' °', '144°', 'Angle at centre = 2 × ∠<i>ADC</i> [M1]')], F.cyclic_quad(notes=[(1, '108°', 16, -2)], chords=[(0, 2), (1, 3)])),
Q('A sector of a circle of radius 8 cm has a perimeter of 26 cm.', [part('(a)', 'Find the angle of the sector in radians.', 2, 10, B + ' rad', '1.25 rad', 'Arc = 10 cm [M1]'), part('(b)', 'Find the area of the sector.', 1, 6, B + ' cm<sup>2</sup>', '40 cm<sup>2</sup>', '½(64)(1.25)')]),
Q('Two geometrically similar cones have base areas of 36 cm<sup>2</sup> and 81 cm<sup>2</sup>.', [part('(a)', 'Find the ratio of their heights.', 1, 6, B + ' : ' + B, '2 : 3', sq('36 : 81')), part('(b)', 'The smaller cone has a volume of 96 cm<sup>3</sup>. Find the volume of the larger cone.', 2, 10, B + ' cm<sup>3</sup>', '324 cm<sup>3</sup>', '96 × ' + fr(27, 8) + ' [M1]')]),
Q('The speed–time graph shows a car’s journey of 30 seconds.', [
  part('(a)', 'Find the acceleration during the first 8 seconds.', 1, 6, B + ' m/s<sup>2</sup>', '2.5 m/s<sup>2</sup>', '20 ÷ 8'),
  part('(b)', 'Find the total distance travelled.', 2, 12, B + ' m', '420 m', 'Area under graph: 80 + 240 + 100 [M1]'),
  part('(c)', 'Find the average speed for the journey.', 1, 6, B + ' m/s', '14 m/s', '420 ÷ 30')],
  F.travel_graph([(0, 0), (8, 20), (20, 20), (30, 0)], [(0, '0'), (5, '5'), (10, '10'), (15, '15'), (20, '20'), (25, '25'), (30, '30')], 25, 5, 'Time (s)', 'Speed (m/s)')),
Q('The curve ' + Y + ' = (' + X + ' − 2)(' + X + ' + 4) is given.', [part('(a)', 'Write down the ' + X + '-intercepts and the ' + Y + '-intercept.', 2, 8, B, X + ' = −4, 2; ' + Y + ' = −8', 'B1 each'), part('(b)', 'Find the coordinates of the turning point.', 2, 10, '( ' + B + ' , ' + B + ' )', '(−1, −9)', 'Line of symmetry ' + X + ' = −1 [M1]')]),
Q('A car is bought for $120 000. Its value falls by 12% each year.', [part('(a)', 'Find its value after 3 years.', 2, 10, '$ ' + B, '$81 776.64', '120 000 × 0.88<sup>3</sup> [M1]'), part('(b)', 'After how many complete years will its value first be less than half of its original value?', 2, 12, B + ' years', '6 years', '0.88<sup>5</sup> = 0.528, 0.88<sup>6</sup> = 0.464 [M1]')]),
Q('A capsule is made of a cylinder of radius 3 cm and length 10 cm with a hemisphere of radius 3 cm at each end.', [part('(a)', 'Find the volume of the capsule.', 2, 12, B + ' cm<sup>3</sup>', '396 cm<sup>3</sup>', '90π + 36π = 126π [M1]'), part('(b)', 'Find the total surface area of the capsule.', 2, 12, B + ' cm<sup>2</sup>', '302 cm<sup>2</sup>', '60π + 36π = 96π [M1]')]),
Q('The force, <i>F</i> newtons, between two magnets is inversely proportional to the square of the distance, <i>d</i> cm, between them. When <i>d</i> = 3, <i>F</i> = 20.', [part('(a)', 'Find <i>F</i> when <i>d</i> = 6.', 2, 10, B, '5', '<i>k</i> = 180 [M1]'), part('(b)', 'Find <i>d</i> when <i>F</i> = 80.', 2, 10, B, '1.5', '<i>d</i><sup>2</sup> = 2.25 [M1]')]),
Q('The first five terms of a sequence are &nbsp; 3, &nbsp;8, &nbsp;15, &nbsp;24, &nbsp;35, &nbsp;…', [part('(a)', 'Find an expression for the <i>n</i>th term.', 2, 10, B, '<i>n</i><sup>2</sup> + 2<i>n</i>', '<i>n</i>(<i>n</i> + 2) [M1 A1]'), part('(b)', 'Which term of the sequence is 168?', 2, 12, B, '12th', '<i>n</i><sup>2</sup> + 2<i>n</i> − 168 = 0 → (<i>n</i> + 14)(<i>n</i> − 12) = 0 [M1]')]),
Q('A rectangle has a perimeter of 34 cm and a diagonal of 13 cm. Its sides are ' + X + ' cm and ' + Y + ' cm. Form two equations and solve them to find the area of the rectangle.', [part('', '', 5, 30, B + ' cm<sup>2</sup>', '60 cm<sup>2</sup>', X + ' + ' + Y + ' = 17 [B1]; ' + x2 + ' + ' + Y + '<sup>2</sup> = 169 [B1]; ' + x2 + ' − 17' + X + ' + 60 = 0 [M1]; sides 12 and 5 [A1]; area 60 [A1]')]),
]
# ============================ G3 PAPER 2 (90 marks) ============================
ex = lambda x: 2**x - 3
G3P2 = [
Q('', [part('(a)', 'Solve &nbsp;' + fr(2, X + ' + 1') + ' + ' + fr(3, X + ' − 2') + ' = 1, giving your answers correct to 2 decimal places.', 4, 28, X + ' = ' + B + ' or ' + B, '6.16 or −0.16', '2(' + X + ' − 2) + 3(' + X + ' + 1) = (' + X + ' + 1)(' + X + ' − 2) [M1]; ' + x2 + ' − 6' + X + ' − 1 = 0 [A1]; formula [M1]'),
  part('(b)', 'Given that ' + X + ' = ' + fr('2' + Y + ' + 3', Y + ' − 1') + ', express ' + Y + ' in terms of ' + X + '.', 3, 18, Y + ' = ' + B, Y + ' = ' + fr(X + ' + 3', X + ' − 2'), '<i>xy</i> − ' + X + ' = 2' + Y + ' + 3 [M1]; ' + Y + '(' + X + ' − 2) = ' + X + ' + 3 [M1]'),
  part('(c)', 'Factorise 2' + x2 + ' − 7' + X + ' − 15.', 2, 10, B, '(2' + X + ' + 3)(' + X + ' − 5)', '')]),
Q('', [part('(a)', 'Mr Tan invests $20 000 at 2.8% per year compound interest, compounded every 3 months. Find the value of the investment after 5 years.', 2, 12, '$ ' + B, '$22 994.26', '20 000(1 + ' + fr('2.8', 400) + ')<sup>20</sup> [M1]'),
  part('(b)', 'Find the interest earned.', 1, 6, '$ ' + B, '$2994.26', ''),
  part('(c)', 'A television is sold for $1526, including 9% GST. Find its price before GST.', 2, 10, '$ ' + B, '$1400', '1526 ÷ 1.09 [M1]'),
  part('(d)', 'The shop makes a 25% profit on its cost when it sells the television at $1400. Find the cost to the shop.', 2, 10, '$ ' + B, '$1120', '1400 ÷ 1.25 [M1]'),
  part('(e)', 'The exchange rate is S$1 = RM3.42. Change RM800 to Singapore dollars.', 2, 10, 'S$ ' + B, 'S$233.92', '800 ÷ 3.42 [M1]')]),
Q('Answer the whole of this question on the grid provided.<br>The table shows values of ' + X + ' and ' + Y + ' for &nbsp;' + Y + ' = 2<sup>' + X + '</sup> − 3.<table class="vt"><tr><td>' + X + '</td><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>2.5</td><td>3</td></tr><tr><td>' + Y + '</td><td><i>p</i></td><td>−2.5</td><td>−2</td><td>−1</td><td>1</td><td><i>q</i></td><td>5</td></tr></table>', [
  part('(a)', 'Find <i>p</i> and <i>q</i>, giving <i>q</i> correct to 2 decimal places.', 1, 8, '<i>p</i> = ' + B + ', <i>q</i> = ' + B, '<i>p</i> = −2.75, <i>q</i> = 2.66', ''),
  part('(b)', 'Using 2 cm to 1 unit on the ' + X + '-axis and 1 cm to 1 unit on the ' + Y + '-axis, draw the graph for −2 ≤ ' + X + ' ≤ 3.', 3, 0, None, 'Smooth increasing curve', 'P2 points, C1 smooth curve'),
  part('(c)', 'Use your graph to solve 2<sup>' + X + '</sup> = 5.', 2, 4, X + ' = ' + B, X + ' = 2.3', 'Read at ' + Y + ' = 2 [M1]; accept 2.2 to 2.4'),
  part('(d)', 'By drawing a tangent, estimate the gradient of the curve at ' + X + ' = 2.', 2, 6, B, '2.8', 'Tangent drawn [M1]; accept 2.4 to 3.2'),
  part('(e)', 'By drawing a suitable straight line, solve 2<sup>' + X + '</sup> = ' + X + ' + 4 for −2 ≤ ' + X + ' ≤ 3.', 2, 6, X + ' = ' + B, X + ' = 2.8', 'Line ' + Y + ' = ' + X + ' + 1 [M1]; accept 2.7 to 2.9')],
  F.curve_grid(-2, 3, -3, 5, 20, 10), F.curve_grid(-2, 3, -3, 5, 20, 10, ex, 'y = 2ˣ − 3'), 1),
Q('<i>A</i>, <i>B</i> and <i>C</i> are points on level ground. <i>AB</i> = 80 m, <i>BC</i> = 110 m and ∠<i>ABC</i> = 118°.', [
  part('(a)', 'Find <i>AC</i>.', 3, 16, B + ' m', '164 m', '80<sup>2</sup> + 110<sup>2</sup> − 2(80)(110) cos 118° [M2] = 26 763'),
  part('(b)', 'Find ∠<i>BAC</i>.', 2, 12, B + ' °', '36.4°', 'Sine rule [M1]'),
  part('(c)', 'Find the area of triangle <i>ABC</i>.', 2, 10, B + ' m<sup>2</sup>', '3880 m<sup>2</sup>', '½(80)(110) sin 118° [M1] = 3885'),
  part('(d)', 'A vertical post of height 25 m stands at <i>B</i>. A man walks along <i>AC</i>. Find the greatest angle of elevation of the top of the post from the path.', 2, 14, B + ' °', '27.8°', 'Shortest distance from <i>B</i> to <i>AC</i> = 2 × 3885 ÷ 163.6 = 47.5 m [M1]')],
  F.tri_gen(V=('A', 'C', 'B'), pts=((40, 160), (300, 160), (120, 70)), side_labels=[(0, 2, '80 m', -14, -6), (2, 1, '110 m', 14, -8)], ang_labels=[(2, '118°', 0, 26)])),
Q('In the diagram, <i>OA</i> = ' + va + ' and <i>OB</i> = ' + vb + ' (as vectors). <i>P</i> lies on <i>AB</i> such that <i>AP</i> : <i>PB</i> = 1 : 2, and <i>Q</i> is the midpoint of <i>OB</i>.', [
  part('(a)', 'Express <i>AB</i> in terms of ' + va + ' and ' + vb + '.', 1, 6, B, vb + ' − ' + va, ''),
  part('(b)', 'Show that <i>OP</i> = ⅔' + va + ' + ⅓' + vb + '.', 2, 12, None, 'Proof', va + ' + ⅓(' + vb + ' − ' + va + ') [M1 A1]'),
  part('(c)', 'Express <i>PQ</i> in terms of ' + va + ' and ' + vb + '.', 2, 10, B, '⅙' + vb + ' − ⅔' + va, '½' + vb + ' − (⅔' + va + ' + ⅓' + vb + ') [M1]'),
  part('(d)', '<i>R</i> lies on <i>OA</i> extended such that <i>OR</i> = <i>k</i>' + va + '. Given that <i>P</i>, <i>Q</i> and <i>R</i> lie on a straight line, find <i>k</i>.', 3, 18, '<i>k</i> = ' + B, '<i>k</i> = 2', '<i>QR</i> = <i>k</i>' + va + ' − ½' + vb + ' = λ(−⅔' + va + ' + ⅙' + vb + ') [M1]; λ = −3 [M1]'),
  part('(e)', 'Find the ratio <i>PQ</i> : <i>QR</i>.', 1, 6, B + ' : ' + B, '1 : 3', '')], F.triangle_vec()),
Q('A circle has centre <i>O</i> and radius 7 cm. The chord <i>AB</i> subtends an angle of 2.2 radians at <i>O</i>. The tangents at <i>A</i> and <i>B</i> meet at <i>T</i>.', [
  part('(a)', 'Find the length of the minor arc <i>AB</i>.', 1, 6, B + ' cm', '15.4 cm', '7 × 2.2'),
  part('(b)', 'Find the area of the minor sector <i>OAB</i>.', 1, 6, B + ' cm<sup>2</sup>', '53.9 cm<sup>2</sup>', '½(49)(2.2)'),
  part('(c)', 'Find the length of the chord <i>AB</i>.', 2, 10, B + ' cm', '12.5 cm', '2 × 7 sin 1.1 [M1]'),
  part('(d)', 'Find the area of the minor segment.', 2, 12, B + ' cm<sup>2</sup>', '34.1 cm<sup>2</sup>', '53.9 − ½(49) sin 2.2 [M1]'),
  part('(e)', 'Find the length of <i>TA</i>.', 3, 14, B + ' cm', '13.8 cm', '∠<i>OAT</i> = 90° [B1]; ∠<i>AOT</i> = 1.1 rad [M1]; 7 tan 1.1 [A1]')]),
Q('The table shows the times taken by 50 runners in Class A to complete a race.<table class="vt"><tr><td>Time (<i>t</i> min)</td><td>20 &lt; <i>t</i> ≤ 25</td><td>25 &lt; <i>t</i> ≤ 30</td><td>30 &lt; <i>t</i> ≤ 35</td><td>35 &lt; <i>t</i> ≤ 40</td><td>40 &lt; <i>t</i> ≤ 45</td></tr><tr><td>Frequency</td><td>6</td><td>14</td><td>18</td><td>8</td><td>4</td></tr></table>', [
  part('(a)', 'Calculate an estimate of the mean time.', 2, 12, B + ' min', '31.5 min', '1575 ÷ 50 [M1]'),
  part('(b)', 'Calculate an estimate of the standard deviation.', 2, 14, B + ' min', '5.48 min', 'Σ<i>fx</i><sup>2</sup> = 51 112.5 [M1]; ' + sq('1022.25 − 31.5<sup>2</sup>')),
  part('(c)', 'Class B has a mean of 33.2 min and a standard deviation of 3.1 min. Make two comparisons between the two classes.', 2, 12, None, 'A faster on average; B more consistent', 'B1 each, with reference to mean and SD'),
  part('(d)', 'Two runners from Class A are chosen at random. Find the probability that both took more than 35 minutes.', 2, 10, B, fr(66, 1225), fr(12, 50) + ' × ' + fr(11, 49) + ' [M1]'),
  part('(e)', 'Find the probability that at least one of the two took 25 minutes or less.', 2, 12, B, fr(279, 1225), '1 − ' + fr(44, 50) + ' × ' + fr(43, 49) + ' [M1]')]),
Q('A cup is in the shape of a frustum. It is made by removing a small cone of radius 2 cm and height 6 cm from the top of a large cone of radius 6 cm and height 18 cm.', [
  part('(a)', 'Find the volume of the cup.', 3, 16, B + ' cm<sup>3</sup>', '653 cm<sup>3</sup>', fr(1, 3) + 'π(36)(18) − ' + fr(1, 3) + 'π(4)(6) [M2] = 208π'),
  part('(b)', 'The full cup of water is poured into a cylinder of radius 5 cm. Find the depth of water.', 2, 10, B + ' cm', '8.32 cm', '208π ÷ 25π [M1]'),
  part('(c)', 'Find the curved surface area of the cup.', 3, 16, B + ' cm<sup>2</sup>', '318 cm<sup>2</sup>', 'Slant heights ' + sq(360) + ' and ' + sq(40) + ' [M1]; π(6)(18.97) − π(2)(6.32) [M1]'),
  part('(d)', 'Write down the ratio of the volume of the small cone to the volume of the large cone.', 1, 4, B + ' : ' + B, '1 : 27', '')]),
Q('The line <i>l</i> passes through <i>A</i>(−3, 2) and <i>B</i>(5, 6).', [
  part('(a)', 'Find the equation of <i>l</i>.', 2, 12, B, '2' + Y + ' = ' + X + ' + 7', 'Gradient ½ [M1]'),
  part('(b)', 'The point <i>C</i>(1, <i>k</i>) lies on <i>l</i>. Find <i>k</i>.', 1, 6, '<i>k</i> = ' + B, '<i>k</i> = 4', ''),
  part('(c)', 'The point <i>D</i> lies on the ' + X + '-axis and <i>AD</i> = <i>BD</i>. Find the coordinates of <i>D</i>.', 3, 16, '( ' + B + ' , ' + B + ' )', '(3, 0)', '(' + X + ' + 3)<sup>2</sup> + 4 = (' + X + ' − 5)<sup>2</sup> + 36 [M1]; 16' + X + ' = 48 [M1]'),
  part('(d)', 'Find the area of triangle <i>ABD</i>.', 2, 10, B + ' units<sup>2</sup>', '20 units<sup>2</sup>', '½|−18 − 10 − 12| [M1]')]),
Q('A family is choosing between two cars and plans to keep the car for 8 years. They drive 18 000 km each year.<table class="plans"><tr><th>Car X (petrol)</th><td>Price $128 000. Uses 7.5 litres of petrol per 100 km. Petrol costs $2.80 per litre.</td></tr><tr><th>Car Y (electric)</th><td>Price $148 000. Uses 16 kWh of electricity per 100 km. Charging costs $0.42 per kWh.</td></tr></table>', [
  part('(a)', 'Find the yearly petrol cost for Car X.', 2, 10, '$ ' + B, '$3780', '180 × 7.5 × 2.80 [M1]'),
  part('(b)', 'Find the yearly charging cost for Car Y.', 2, 10, '$ ' + B, '$1209.60', '180 × 16 × 0.42 [M1]'),
  part('(c)', 'Find the total cost of each car over 8 years, including the price.', 2, 12, 'X: $ ' + B + ', Y: $ ' + B, 'X $158 240; Y $157 676.80', 'B1 each'),
  part('(d)', 'Which car would you recommend? Give a reason using your answers, and one other factor the family might consider.', 2, 12, None, 'Car Y (cheaper by $563.20)', 'Correct comparison [B1]; another valid factor, e.g. charging access, resale value, mileage changes [B1]')]),
]
# ============================ G2 PAPER 1 (70 marks) ============================
G2P1 = [
Q('Calculate &nbsp;' + fr('3.2 × 10<sup>4</sup>', '8 × 10<sup>−2</sup>') + ', giving your answer in standard form.', [part('', '', 2, 10, B, '4 × 10<sup>5</sup>', '0.4 × 10<sup>6</sup> [M1]')]),
Q('', [part('(a)', 'Write 0.004 975 3 correct to 3 significant figures.', 1, 4, B, '0.004 98', ''), part('(b)', 'Write 4.6852 correct to 2 decimal places.', 1, 4, B, '4.69', '')]),
Q('', [part('(a)', 'Find the HCF and the LCM of 72 and 120.', 2, 14, 'HCF ' + B + ', LCM ' + B, '24, 360', 'B1 each'), part('(b)', 'Find the smallest multiple of both 72 and 120 that is a perfect square.', 1, 8, B, '3600', '2<sup>4</sup> × 3<sup>2</sup> × 5<sup>2</sup>')]),
Q('Simplify', [part('(a)', '4<i>a</i><sup>3</sup><i>b</i> × 3<i>ab</i><sup>2</sup>,', 1, 4, B, '12<i>a</i><sup>4</sup><i>b</i><sup>3</sup>', ''), part('(b)', fr('15' + X + '<sup>5</sup>' + Y + '<sup>2</sup>', '5' + x2 + Y) + ',', 1, 6, B, '3' + x3 + Y, ''), part('(c)', '(' + X + '<sup>1/2</sup>)<sup>4</sup>.', 1, 4, B, x2, '')]),
Q('Expand (2' + X + ' + 3)<sup>2</sup>.', [part('', '', 2, 8, B, '4' + x2 + ' + 12' + X + ' + 9', '')]),
Q('', [part('(a)', 'Factorise 3' + x2 + ' − 10' + X + ' − 8.', 2, 10, B, '(3' + X + ' + 2)(' + X + ' − 4)', ''), part('(b)', 'Hence solve 3' + x2 + ' − 10' + X + ' − 8 = 0.', 1, 4, X + ' = ' + B + ' or ' + B, '−' + fr(2, 3) + ' or 4', '')]),
Q('Solve 2' + x2 + ' + 3' + X + ' − 7 = 0, giving your answers correct to 2 decimal places.', [part('', '', 3, 16, X + ' = ' + B + ' or ' + B, '1.27 or −2.77', fr('−3 ± ' + sq(65), 4) + ' [M2]')]),
Q('Solve the simultaneous equations &nbsp;3' + X + ' − 2' + Y + ' = 13 &nbsp;and&nbsp; 2' + X + ' + 5' + Y + ' = −4.', [part('', '', 3, 18, X + ' = ' + B + ', ' + Y + ' = ' + B, X + ' = 3, ' + Y + ' = −2', '15' + X + ' − 10' + Y + ' = 65, 4' + X + ' + 10' + Y + ' = −8 [M1]; 19' + X + ' = 57 [M1]')]),
Q('Solve 1 − 3' + X + ' &gt; 10.', [part('', '', 2, 8, B, X + ' &lt; −3', '−3' + X + ' &gt; 9 [M1]')]),
Q('<i>P</i> = ' + fr('<i>a</i> + <i>b</i>', '<i>c</i>') + '.', [part('(a)', 'Make <i>b</i> the subject of the formula.', 2, 10, '<i>b</i> = ' + B, '<i>b</i> = <i>Pc</i> − <i>a</i>', ''), part('(b)', 'Find <i>b</i> when <i>P</i> = 4, <i>c</i> = 3 and <i>a</i> = 5.', 1, 4, B, '7', '')]),
Q(Y + ' is inversely proportional to ' + X + '. When ' + X + ' = 4, ' + Y + ' = 9. Find ' + Y + ' when ' + X + ' = 6.', [part('', '', 2, 10, Y + ' = ' + B, Y + ' = 6', '<i>k</i> = 36 [M1]')]),
Q('<i>A</i> is (1, −2) and <i>B</i> is (5, 6).', [part('(a)', 'Find the gradient of <i>AB</i>.', 1, 4, B, '2', ''), part('(b)', 'Find the midpoint of <i>AB</i>.', 1, 4, '( ' + B + ' , ' + B + ' )', '(3, 2)', ''), part('(c)', 'Find the equation of <i>AB</i>.', 1, 6, B, Y + ' = 2' + X + ' − 4', '')]),
Q('A car costs $96 000. Its value falls by 10% each year. Find its value after 2 years.', [part('', '', 2, 8, '$ ' + B, '$77 760', '96 000 × 0.9<sup>2</sup> [M1]')]),
Q('$8000 is invested at 2% per year compound interest. Find the amount after 3 years.', [part('', '', 2, 8, '$ ' + B, '$8489.66', '8000 × 1.02<sup>3</sup> [M1]')]),
Q('A cyclist travels at 54 km/h.', [part('(a)', 'Convert this speed to m/s.', 1, 6, B + ' m/s', '15 m/s', ''), part('(b)', 'How long does the cyclist take to travel 450 m?', 1, 4, B + ' s', '30 s', '')]),
Q('In triangle <i>ABC</i>, ∠<i>B</i> = 90°, <i>AC</i> = 20 cm and ∠<i>ACB</i> = 35°.', [part('(a)', 'Find <i>BC</i>.', 2, 10, B + ' cm', '16.4 cm', '20 cos 35° [M1]'), part('(b)', 'Write down ∠<i>BAC</i>.', 1, 4, B + ' °', '55°', '')], F.right_tri(sides=('', '', '20 cm'), angles={'C': '35°'})),
Q('A triangle has sides of 5 cm, 7 cm and 8 cm. Find the angle opposite the 7 cm side.', [part('', '', 3, 14, B + ' °', '60°', 'cos θ = ' + fr('25 + 64 − 49', '2(5)(8)') + ' [M2]')]),
Q('The bearing of <i>B</i> from <i>A</i> is 130°.', [part('(a)', 'Find the bearing of <i>A</i> from <i>B</i>.', 1, 4, B + ' °', '310°', ''), part('(b)', 'A ship sails 20 km from <i>A</i> on a bearing of 130°. How far east of <i>A</i> is it?', 2, 10, B + ' km', '15.3 km', '20 sin 50° [M1]')]),
Q('A sector of a circle has radius 12 cm and angle 75°.', [part('(a)', 'Find the arc length.', 1, 6, B + ' cm', '15.7 cm', fr(75, 360) + ' × 2π × 12'), part('(b)', 'Find the area of the sector.', 2, 8, B + ' cm<sup>2</sup>', '94.2 cm<sup>2</sup>', fr(75, 360) + ' × π × 12<sup>2</sup> [M1]')]),
Q('', [part('(a)', 'A pyramid has a rectangular base 8 cm by 6 cm and a height of 10 cm. Find its volume.', 1, 6, B + ' cm<sup>3</sup>', '160 cm<sup>3</sup>', ''), part('(b)', 'Find the surface area of a sphere of radius 5 cm.', 2, 8, B + ' cm<sup>2</sup>', '314 cm<sup>2</sup>', '4π(25) [M1]')]),
Q('A bag contains 5 red, 3 green and 2 white balls.', [part('(a)', 'A ball is taken at random. Find the probability that it is not red.', 1, 4, B, fr(1, 2), ''), part('(b)', 'A red ball is removed from the bag. Another ball is then taken at random. Find the probability that it is red.', 2, 8, B, fr(4, 9), '')]),
Q('The mean of &nbsp;3, 7, ' + X + ', 10, 12 &nbsp;is 8.', [part('(a)', 'Find ' + X + '.', 2, 8, X + ' = ' + B, X + ' = 8', '40 − 32 [M1]'), part('(b)', 'Find the median.', 1, 4, B, '8', '')]),
Q('Each exterior angle of a regular polygon is 24°.', [part('(a)', 'Find the number of sides.', 1, 4, B, '15', ''), part('(b)', 'Find the sum of the interior angles.', 2, 8, B + ' °', '2340°', '(15 − 2) × 180° [M1]')]),
Q('A solid is made of a cylinder of radius 4 cm and height 9 cm with a cone of radius 4 cm and height 3 cm on top.', [part('(a)', 'Find the volume of the solid.', 2, 10, B + ' cm<sup>3</sup>', '503 cm<sup>3</sup>', '144π + 16π [M1]'), part('(b)', 'Find the total surface area of the solid.', 2, 12, B + ' cm<sup>2</sup>', '339 cm<sup>2</sup>', 'Base 16π + side 72π + cone π(4)(5) = 108π [M1]')]),
Q('The first three terms of a sequence are &nbsp; 5, &nbsp;9, &nbsp;13, &nbsp;…', [part('(a)', 'Write down the <i>n</i>th term.', 1, 4, B, '4<i>n</i> + 1', ''), part('(b)', 'Find the 20th term.', 1, 4, B, '81', ''), part('(c)', 'Which term is 101?', 1, 6, B, '25th', ''),
  part('(d)', 'Another pattern has <i>n</i><sup>2</sup> + <i>n</i> dots in Figure <i>n</i>. Which figure has 156 dots?', 2, 10, 'Figure ' + B, 'Figure 12', '<i>n</i><sup>2</sup> + <i>n</i> − 156 = 0 [M1]')]),
]
# ============================ G2 PAPER 2 (70 marks) ============================
q2 = lambda x: x*x - 2*x - 4
G2P2 = [
Q('', [part('(a)', 'Solve &nbsp;' + fr(5, X + ' − 1') + ' = ' + fr(3, X + ' + 2') + '.', 2, 12, X + ' = ' + B, X + ' = −6.5', '5' + X + ' + 10 = 3' + X + ' − 3 [M1]'),
  part('(b)', 'Simplify &nbsp;' + fr(x2 + ' − ' + X + ' − 6', x2 + ' − 9') + '.', 2, 12, B, fr(X + ' + 2', X + ' + 3'), fr('(' + X + ' − 3)(' + X + ' + 2)', '(' + X + ' − 3)(' + X + ' + 3)') + ' [M1]'),
  part('(c)', 'Solve ' + x2 + ' − 5' + X + ' − 3 = 0, giving your answers correct to 2 decimal places.', 3, 16, X + ' = ' + B + ' or ' + B, '5.54 or −0.54', fr('5 ± ' + sq(37), 2) + ' [M2]')]),
Q('Answer the whole of this question on the grid provided.<br>The table shows values of ' + X + ' and ' + Y + ' for &nbsp;' + Y + ' = ' + x2 + ' − 2' + X + ' − 4.<table class="vt"><tr><td>' + X + '</td><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><td>' + Y + '</td><td>4</td><td><i>p</i></td><td>−4</td><td>−5</td><td>−4</td><td><i>q</i></td><td>4</td></tr></table>', [
  part('(a)', 'Find <i>p</i> and <i>q</i>.', 1, 6, '<i>p</i> = ' + B + ', <i>q</i> = ' + B, '<i>p</i> = −1, <i>q</i> = −1', ''),
  part('(b)', 'Using 2 cm to 1 unit on the ' + X + '-axis and 1 cm to 1 unit on the ' + Y + '-axis, draw the graph for −2 ≤ ' + X + ' ≤ 4.', 3, 0, None, 'Smooth U-shaped curve', 'P2, C1'),
  part('(c)', 'Use your graph to solve ' + x2 + ' − 2' + X + ' − 4 = 0.', 2, 4, X + ' = ' + B + ' or ' + B, '−1.2 or 3.2', 'Accept ±0.1'),
  part('(d)', 'Write down the equation of the line of symmetry.', 1, 4, B, X + ' = 1', '')],
  F.curve_grid(-2, 4, -5, 4, 20, 10), F.curve_grid(-2, 4, -5, 4, 20, 10, q2, 'y = x² − 2x − 4'), 1),
Q('<i>P</i> is (−2, −1), <i>Q</i> is (4, 2) and <i>R</i> is (6, −4).', [
  part('(a)', 'Find the length of <i>PQ</i>.', 2, 10, B + ' units', '6.71 units', sq(45) + ' [M1]'),
  part('(b)', 'Find the gradient of <i>QR</i>.', 1, 6, B, '−3', ''),
  part('(c)', 'Find the equation of <i>QR</i>.', 2, 10, B, Y + ' = −3' + X + ' + 14', Y + ' − 2 = −3(' + X + ' − 4) [M1]'),
  part('(d)', '<i>QR</i> meets the ' + X + '-axis at <i>S</i>. Find the coordinates of <i>S</i>.', 2, 8, '( ' + B + ' , ' + B + ' )', '(4.67, 0)', '0 = −3' + X + ' + 14 [M1]')]),
Q('In triangle <i>ABC</i>, <i>AB</i> = 12 cm, <i>BC</i> = 15 cm and ∠<i>ABC</i> = 48°.', [
  part('(a)', 'Find <i>AC</i>.', 3, 14, B + ' cm', '11.3 cm', '144 + 225 − 360 cos 48° [M2]'),
  part('(b)', 'Find the area of triangle <i>ABC</i>.', 2, 10, B + ' cm<sup>2</sup>', '66.9 cm<sup>2</sup>', '½(12)(15) sin 48° [M1]'),
  part('(c)', 'Find the perpendicular distance from <i>A</i> to <i>BC</i>.', 2, 10, B + ' cm', '8.92 cm', '2 × 66.88 ÷ 15 [M1]')]),
Q('A ship sails 30 km from port <i>P</i> on a bearing of 040° to <i>Q</i>. It then sails 45 km on a bearing of 130° to <i>R</i>.', [
  part('(a)', 'Show that ∠<i>PQR</i> = 90°.', 2, 10, None, '220° − 130° = 90°', 'Bearing of <i>P</i> from <i>Q</i> is 220° [M1]'),
  part('(b)', 'Find <i>PR</i>.', 2, 10, B + ' km', '54.1 km', sq('30<sup>2</sup> + 45<sup>2</sup>') + ' [M1]'),
  part('(c)', 'Find the bearing of <i>R</i> from <i>P</i>.', 3, 14, B + ' °', '096.3°', '∠<i>QPR</i> = tan<sup>−1</sup>(' + fr(45, 30) + ') = 56.3° [M1]; 040° + 56.3° [M1]')], F.bearings_fig(b1=40, b2=130, l1='30 km', l2='45 km', names=('P', 'Q', 'R'), n1=120, n2=150)),
Q('', [part('(a)', 'A water trough is a prism 2 m long. Its cross-section is a trapezium with parallel sides of 60 cm and 40 cm, 30 cm apart.<br>(i) Find the area of the cross-section.<br>(ii) Find the capacity of the trough in litres.<br>(iii) Water flows in at 12 litres per minute. How long does it take to fill the trough?', 4, 24, '(i) ' + B + ' cm<sup>2</sup> (ii) ' + B + ' L (iii) ' + B + ' min', '(i) 1500 (ii) 300 (iii) 25', '(i) ½(60 + 40)(30) [B1] (ii) 1500 × 200 = 300 000 cm<sup>3</sup> [M1 A1] (iii) 300 ÷ 12 [B1]'),
  part('(b)', 'A flower bed is a sector of radius 9 m and angle 140°. Find its arc length and area.', 3, 14, B + ' m, ' + B + ' m<sup>2</sup>', '22.0 m, 99.0 m<sup>2</sup>', fr(140, 360) + ' × 2π(9) [B1]; ' + fr(140, 360) + ' × π(81) [M1 A1]')]),
Q('The marks of 11 students in each of two classes are shown.<table class="plans"><tr><th>Class A</th><td>45, 52, 58, 61, 63, 67, 70, 72, 75, 81, 88</td></tr><tr><th>Class B</th><td>50, 55, 59, 60, 62, 64, 65, 66, 68, 70, 71</td></tr></table>', [
  part('(a)', 'Find the median and range for Class A.', 2, 10, B + ', ' + B, '67, 43', 'B1 each'),
  part('(b)', 'Find the median and range for Class B.', 2, 10, B + ', ' + B, '64, 21', 'B1 each'),
  part('(c)', 'Make two comparisons between the marks of the two classes.', 2, 12, None, 'A higher median; B less spread out', 'B1 each')]),
Q('A jar contains 30 sweets: 12 strawberry, 10 lemon and 8 orange.', [
  part('(a)', 'A sweet is taken at random. Find the probability that it is orange.', 1, 4, B, fr(4, 15), ''),
  part('(b)', 'Ali eats 2 strawberry sweets. A sweet is then taken at random. Find the probability that it is strawberry.', 2, 10, B, fr(5, 14), fr(10, 28)),
  part('(c)', 'How many lemon sweets must then be added so that the probability of taking a lemon sweet is ' + fr(1, 2) + '?', 2, 12, B, '8', fr('10 + <i>n</i>', '28 + <i>n</i>') + ' = ½ [M1]'),
  part('(d)', 'After these lemon sweets are added, what percentage of the sweets are orange?', 2, 8, B + ' %', '22.2%', fr(8, 36) + ' [M1]')]),
Q('The travel graph shows Ali’s cycling trip from home and back.', [
  part('(a)', 'Find his speed in the first 45 minutes.', 1, 6, B + ' km/h', '16 km/h', '12 ÷ 0.75'),
  part('(b)', 'How long did he rest?', 1, 4, B + ' min', '15 min', ''),
  part('(c)', 'Find his speed between 09 00 and 09 30.', 1, 6, B + ' km/h', '12 km/h', ''),
  part('(d)', 'Find his speed on the way home.', 2, 8, B + ' km/h', '18 km/h', '18 km in 1 h [M1]'),
  part('(e)', 'Find his average speed for the whole trip, including the rest.', 2, 8, B + ' km/h', '14.4 km/h', '36 ÷ 2.5 [M1]')],
  F.travel_graph([(0, 0), (0.75, 12), (1, 12), (1.5, 18), (2.5, 0)], [(0, '08 00'), (0.5, '08 30'), (1, '09 00'), (1.5, '09 30'), (2, '10 00'), (2.5, '10 30')], 20, 2)),
Q('Lina needs a new phone and a mobile plan for 24 months. She uses about 60 GB of data a month.<table class="plans"><tr><th>Option A</th><td>Buy the phone for $1299 and use a $15-a-month SIM-only plan with 50 GB. Each extra 10 GB costs $5 a month.</td></tr><tr><th>Option B</th><td>Pay $598 for the phone with a 24-month contract at $45 a month, including 100 GB.</td></tr></table>', [
  part('(a)', 'Find the total cost of Option A over 24 months if she uses no extra data.', 2, 10, '$ ' + B, '$1659', '1299 + 24 × 15 [M1]'),
  part('(b)', 'Find the total cost of Option B over 24 months.', 2, 10, '$ ' + B, '$1678', '598 + 24 × 45 [M1]'),
  part('(c)', 'Find the total cost of Option A if she uses 60 GB every month.', 2, 10, '$ ' + B, '$1779', '24 × 5 = 120 extra [M1]'),
  part('(d)', 'Which option should Lina choose? Explain.', 2, 10, None, 'Option B', 'B is $101 cheaper for her usage and has room for more data [B2]')]),
]
# ============================ G1 PAPER 1 (50 marks) ============================
G1P1 = [
Q('Calculate &nbsp;' + fr('4.5<sup>2</sup> + 3.1', '2.8 − 0.75') + ', giving your answer correct to 2 decimal places.', [part('', '', 2, 10, B, '11.39', '23.35 ÷ 2.05 [M1]')]),
Q('Round', [part('(a)', '35 678 to the nearest hundred,', 1, 4, B, '35 700', ''), part('(b)', '0.0846 to 2 significant figures.', 1, 4, B, '0.085', '')]),
Q('', [part('(a)', 'Find ' + fr(2, 3) + ' of 150 kg.', 1, 4, B + ' kg', '100 kg', ''), part('(b)', 'Write ' + fr(3, 8) + ' as a percentage.', 1, 4, B + ' %', '37.5%', '')]),
Q('Mei’s monthly salary of $2400 increases by 3.5%. Find her new salary.', [part('', '', 2, 8, '$ ' + B, '$2484', '2400 × 1.035 [M1]')]),
Q('An item costs $80. It is sold at a 20% discount, then 9% GST is added. Find the final price.', [part('', '', 2, 10, '$ ' + B, '$69.76', '80 × 0.8 × 1.09 [M1]')]),
Q('Concrete is made by mixing cement, sand and stone in the ratio 1 : 2 : 4. How much sand is in 21 kg of concrete?', [part('', '', 2, 8, B + ' kg', '6 kg', '21 ÷ 7 = 3 [M1]')]),
Q('A phone downloads 1.2 GB in 4 minutes. How long does it take to download 4.5 GB at the same rate?', [part('', '', 2, 8, B + ' min', '15 min', '0.3 GB per minute [M1]')]),
Q('A train travels 210 km at an average speed of 84 km/h. How long does the journey take?', [part('', '', 2, 8, B + ' h ' + B + ' min', '2 h 30 min', '210 ÷ 84 = 2.5 h [M1]')]),
Q('The exchange rate is €1 = S$1.45. Change S$500 to euros.', [part('', '', 2, 8, '€ ' + B, '€344.83', '500 ÷ 1.45 [M1]')]),
Q('Simplify &nbsp;5(2<i>a</i> − <i>b</i>) − 3(<i>a</i> − 2<i>b</i>).', [part('', '', 2, 8, B, '7<i>a</i> + <i>b</i>', '10<i>a</i> − 5<i>b</i> − 3<i>a</i> + 6<i>b</i> [M1]')]),
Q('Solve &nbsp;3(' + X + ' − 4) = ' + X + ' + 6.', [part('', '', 2, 8, X + ' = ' + B, X + ' = 9', '2' + X + ' = 18 [M1]')]),
Q('Using <i>v</i> = <i>u</i> + <i>at</i>, find <i>v</i> when <i>u</i> = 5, <i>a</i> = 2.5 and <i>t</i> = 6.', [part('', '', 2, 6, '<i>v</i> = ' + B, '<i>v</i> = 20', '5 + 15 [M1]')]),
Q('The line ' + Y + ' = 2' + X + ' + 3 is given.', [part('(a)', 'Find ' + Y + ' when ' + X + ' = 2.', 1, 4, B, '7', ''), part('(b)', 'Write down the gradient.', 1, 4, B, '2', ''), part('(c)', 'Write down the ' + Y + '-intercept.', 1, 4, B, '3', '')]),
Q('A rectangular field measures 9 m by 12 m. Find the length of its diagonal.', [part('', '', 2, 8, B + ' m', '15 m', sq('81 + 144') + ' [M1]')]),
Q('From a point 50 m from the foot of a building, the angle of elevation of the top is 32°. Find the height of the building.', [part('', '', 2, 8, B + ' m', '31.2 m', '50 tan 32° [M1]')]),
Q('The angles of a triangle are ' + X + '°, 2' + X + '° and 3' + X + '°. Find ' + X + '.', [part('', '', 2, 8, X + ' = ' + B, X + ' = 30', '6' + X + ' = 180 [M1]')]),
Q('', [part('(a)', 'Find the sum of the interior angles of a pentagon.', 1, 4, B + ' °', '540°', ''), part('(b)', 'Find each exterior angle of a regular pentagon.', 1, 4, B + ' °', '72°', '')]),
Q('Find the circumference of a circle of radius 10.5 cm.', [part('', '', 2, 8, B + ' cm', '66.0 cm', '2π(10.5) [M1]')]),
Q('A shape is made by cutting a semicircle of diameter 8 cm out of a rectangle measuring 10 cm by 8 cm. Find the area of the shape.', [part('', '', 3, 14, B + ' cm<sup>2</sup>', '54.9 cm<sup>2</sup>', '80 [B1] − ½π(4)<sup>2</sup> = 8π [M1]')]),
Q('Find the volume of a cylinder of radius 5 cm and height 12 cm.', [part('', '', 2, 8, B + ' cm<sup>3</sup>', '942 cm<sup>3</sup>', '300π [M1]')]),
Q('Find the total surface area of a cube with edges of 6 cm.', [part('', '', 2, 8, B + ' cm<sup>2</sup>', '216 cm<sup>2</sup>', '6 × 36 [M1]')]),
Q('For the data &nbsp; 12, &nbsp;15, &nbsp;18, &nbsp;20, &nbsp;25, &nbsp;find', [part('(a)', 'the mean,', 1, 4, B, '18', ''), part('(b)', 'the median,', 1, 4, B, '18', ''), part('(c)', 'the range.', 1, 4, B, '13', '')]),
Q('A fair die is rolled. Find the probability of getting', [part('(a)', 'an even number,', 1, 4, B, fr(1, 2), ''), part('(b)', 'a number less than 3,', 1, 4, B, fr(1, 3), ''), part('(c)', 'the number 7.', 1, 4, B, '0', '')]),
]
# ============================ G1 PAPER 2 (50 marks) ============================
G1P2 = [
Q('A household uses 18.5 m<sup>3</sup> of water in a month. Water costs $2.74 per m<sup>3</sup>. A water conservation tax of 50% of the water charge is added, and then 9% GST is charged on the total.', [
  part('(a)', 'Find the water charge and the tax.', 2, 10, '$ ' + B + ' and $ ' + B, '$50.69 and $25.35', '18.5 × 2.74 [B1]; 50% [B1]'),
  part('(b)', 'Find the total bill including GST.', 2, 10, '$ ' + B, '$82.88', '(50.69 + 25.35) × 1.09 [M1]')]),
Q('Mr Lee takes a car loan of $60 000 at a flat rate of 2.78% per year for 5 years.', [part('(a)', 'Find the total interest.', 2, 10, '$ ' + B, '$8340', '60 000 × 0.0278 × 5 [M1]'), part('(b)', 'Find the monthly instalment.', 2, 10, '$ ' + B, '$1139', '(60 000 + 8340) ÷ 60 [M1]')]),
Q('A rectangle has length (2' + X + ' + 1) cm and width (' + X + ' − 2) cm.', [part('(a)', 'Find an expression for its perimeter.', 2, 10, B + ' cm', '(6' + X + ' − 2) cm', ''), part('(b)', 'The perimeter is 40 cm. Find ' + X + '.', 1, 6, X + ' = ' + B, X + ' = 7', ''), part('(c)', 'Find the area of the rectangle.', 1, 6, B + ' cm<sup>2</sup>', '75 cm<sup>2</sup>', '15 × 5')]),
Q('The travel graph shows a bus trip from a depot and back.', [
  part('(a)', 'Find the speed of the bus from 06 00 to 06 45.', 1, 4, B + ' km/h', '40 km/h', ''),
  part('(b)', 'Find the speed from 07 00 to 07 20.', 1, 4, B + ' km/h', '60 km/h', ''),
  part('(c)', 'Find the speed on the way back.', 1, 6, B + ' km/h', '40 km/h', '50 km in 1 h 15 min'),
  part('(d)', 'How long was the bus away from the depot?', 1, 4, B + ' h ' + B + ' min', '2 h 35 min', ''),
  part('(e)', 'Find the average speed for the whole trip, including the stop.', 1, 6, B + ' km/h', '38.7 km/h', '100 ÷ 2.583')],
  F.travel_graph([(0, 0), (0.75, 30), (1, 30), (4/3, 50), (2 + 35/60, 0)], [(0, '06 00'), (0.5, '06 30'), (1, '07 00'), (1.5, '07 30'), (2, '08 00'), (2.5, '08 30'), (3, '09 00')], 60, 10)),
Q('A wheelchair ramp rises 0.8 m over a horizontal distance of 9.6 m.', [part('(a)', 'Find the angle the ramp makes with the ground.', 2, 10, B + ' °', '4.76°', 'tan<sup>−1</sup>(' + fr('0.8', '9.6') + ') [M1]'),
  part('(b)', 'The angle must not be more than 5°. Does the ramp meet this rule?', 1, 4, None, 'Yes', '4.76° &lt; 5°'), part('(c)', 'Find the length of the ramp.', 1, 8, B + ' m', '9.63 m', sq('9.6<sup>2</sup> + 0.8<sup>2</sup>'))]),
Q('A map has a scale of 1 : 20 000.', [part('(a)', 'Two places are 7.5 cm apart on the map. Find the actual distance in km.', 1, 6, B + ' km', '1.5 km', ''), part('(b)', 'How long does it take to walk this distance at 5 km/h?', 1, 6, B + ' min', '18 min', ''),
  part('(c)', 'A park is a rectangle 3 cm by 2 cm on the map. Find its actual area in km<sup>2</sup>.', 2, 10, B + ' km<sup>2</sup>', '0.24 km<sup>2</sup>', '0.6 km × 0.4 km [M1]')]),
Q('A cylindrical rain barrel has a diameter of 60 cm and a height of 90 cm.', [
  part('(a)', 'Find its capacity in litres.', 2, 10, B + ' litres', '254 litres', 'π(30)<sup>2</sup>(90) = 254 469 cm<sup>3</sup> [M1]'),
  part('(b)', 'After rain, the barrel is ' + fr(2, 3) + ' full. How much water is in it?', 1, 6, B + ' litres', '170 litres', ''),
  part('(c)', 'How many 8-litre watering cans can be filled completely from this water?', 1, 6, B, '21', '169.6 ÷ 8 = 21.2'),
  part('(d)', 'The curved surface and the top of the barrel are painted. Find this area in m<sup>2</sup>.', 2, 12, B + ' m<sup>2</sup>', '1.98 m<sup>2</sup>', '5400π + 900π = 6300π cm<sup>2</sup> [M1]'),
  part('(e)', 'One litre of paint covers 8 m<sup>2</sup>. Is one litre enough?', 1, 4, None, 'Yes', '1.98 m<sup>2</sup> &lt; 8 m<sup>2</sup>')]),
Q('The table shows the daily screen time, in hours, of 25 students.<table class="vt"><tr><td>Hours</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><td>Students</td><td>3</td><td>6</td><td>8</td><td>5</td><td>3</td></tr></table>', [
  part('(a)', 'Write down the mode.', 1, 4, B, '3', ''), part('(b)', 'Find the median.', 1, 4, B, '3', '13th value'),
  part('(c)', 'Calculate the mean.', 2, 10, B + ' h', '2.96 h', '74 ÷ 25 [M1]'),
  part('(d)', 'What percentage of the students have more than 3 hours of screen time?', 1, 6, B + ' %', '32%', fr(8, 25))]),
Q('The pie chart shows how 360 students travel to school.', [part('(a)', 'Find ' + X + '.', 1, 4, X + ' = ' + B, X + ' = 50', ''), part('(b)', 'How many students take the MRT?', 1, 4, B, '110', ''),
  part('(c)', 'What fraction of the students walk?', 1, 4, B, fr(5, 36), ''), part('(d)', 'Find the ratio of bus users to car users.', 1, 4, B + ' : ' + B, '7 : 2', '140 : 40')],
  F.pie([('Bus', 140, '140°'), ('MRT', 110, '110°'), ('Walk', 50, 'x°'), ('Car', 40, '40°'), ('Cycle', 20, '20°')])),
Q('A bag has 5 blue, 7 red and 8 white counters. One counter is taken at random. Find the probability that it is', [part('(a)', 'red,', 1, 4, B, fr(7, 20), ''), part('(b)', 'not white,', 1, 4, B, fr(3, 5), ''), part('(c)', 'blue or red.', 1, 4, B, fr(3, 5), '')]),
Q('A class of 30 students plans a party with a budget of $300.<table class="plans"><tr><th>Pizza</th><td>$18.90 each, each pizza feeds 3 students</td></tr><tr><th>Drinks</th><td>$5.40 for a pack of 6 cans</td></tr></table>', [
  part('(a)', 'Find the number of pizzas needed and their cost.', 2, 10, B + ' pizzas, $ ' + B, '10 pizzas, $189', 'B1 each'),
  part('(b)', 'Each student gets 2 cans. Find the cost of the drinks.', 2, 10, '$ ' + B, '$54', '60 cans = 10 packs [M1]'),
  part('(c)', 'How much of the budget is left for decorations?', 1, 6, '$ ' + B, '$57', '300 − 243'),
  part('(d)', 'A 10% delivery charge is added to the pizza cost. How much is left now?', 1, 6, '$ ' + B, '$38.10', '57 − 18.90')]),
]
# ============================ A-MATHS PAPER 1 & 2 (90 + 90) ============================
lgline = ((0, math.log10(3.2)), (5, math.log10(3.2) + 5*math.log10(1.9)))
lgk = ((0.2, math.log10(2) + 1.5*0.2), (1.1, math.log10(2) + 1.5*1.1))
AP1 = [
Q('', [part('(a)', 'Find the first three terms, in ascending powers of ' + X + ', of the expansion of (2 − ' + fr(X, 2) + ')<sup>5</sup>.', 3, 18, B, '32 − 40' + X + ' + 20' + x2, 'B1 each term'),
  part('(b)', 'Hence find the coefficient of ' + x2 + ' in the expansion of (1 + 3' + X + ')(2 − ' + fr(X, 2) + ')<sup>5</sup>.', 3, 14, B, '−100', '20 + 3(−40) [M2]')]),
Q('In the expansion of (' + x2 + ' − ' + fr(2, X) + ')<sup>9</sup>,', [part('(a)', 'find the term independent of ' + X + ',', 4, 22, B, '5376', '<i>T</i><sub><i>r</i>+1</sub> = <sup>9</sup>C<sub><i>r</i></sub>(−2)<sup><i>r</i></sup>' + X + '<sup>18 − 3<i>r</i></sup> [M1]; <i>r</i> = 6 [M1]; 84 × 64 [M1 A1]'),
  part('(b)', 'find the coefficient of ' + x3 + '.', 2, 10, B, '−4032', '<i>r</i> = 5: 126 × (−32) [M1]')]),
Q('', [part('(a)', 'Solve log<sub>2</sub>(' + X + ' + 3) + log<sub>2</sub>(' + X + ' − 3) = 4.', 3, 16, X + ' = ' + B, X + ' = 5', x2 + ' − 9 = 16 [M1 M1]; reject −5 [A1]'),
  part('(b)', 'Solve 3<sup>2' + X + '</sup> − 4(3<sup>' + X + '</sup>) + 3 = 0.', 3, 16, X + ' = ' + B, X + ' = 0 or 1', '(<i>u</i> − 1)(<i>u</i> − 3) = 0 [M1 A1 A1]'),
  part('(c)', 'Evaluate log<sub>3</sub> 81.', 1, 4, B, '4', '')]),
Q('The population of a town is modelled by <i>P</i> = 2000e<sup>0.04<i>t</i></sup>, where <i>t</i> is the time in years.', [
  part('(a)', 'State the initial population.', 1, 4, B, '2000', ''),
  part('(b)', 'Find the population after 10 years.', 2, 8, B, '2984', '2000e<sup>0.4</sup> [M1]'),
  part('(c)', 'Find the time taken for the population to double.', 2, 12, B + ' years', '17.3 years', 'e<sup>0.04<i>t</i></sup> = 2 [M1]'),
  part('(d)', 'Find when the population reaches 5000.', 2, 10, B + ' years', '22.9 years', '0.04<i>t</i> = ln 2.5 [M1]')]),
Q('Answer the whole of this question on the grid provided.<br>The variables ' + X + ' and ' + Y + ' are believed to be related by ' + Y + ' = <i>ab</i><sup>' + X + '</sup>. Experimental values are shown.<table class="vt"><tr><td>' + X + '</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><td>' + Y + '</td><td>6.1</td><td>11.6</td><td>21.9</td><td>41.7</td><td>79.2</td></tr></table>', [
  part('(a)', 'Copy and complete a table of values of lg ' + Y + ', giving values to 2 decimal places.', 2, 10, None, '0.79, 1.06, 1.34, 1.62, 1.90', 'All correct [B2]'),
  part('(b)', 'Plot lg ' + Y + ' against ' + X + ' and draw a straight line of best fit.', 2, 0, None, 'Straight line', 'Points [P1]; line [L1]'),
  part('(c)', 'Use your graph to estimate <i>a</i> and <i>b</i>.', 4, 4, '<i>a</i> = ' + B + ', <i>b</i> = ' + B, '<i>a</i> ≈ 3.2, <i>b</i> ≈ 1.9', 'lg ' + Y + ' = lg <i>a</i> + ' + X + ' lg <i>b</i> [M1]; gradient ≈ 0.28 [M1]; intercept ≈ 0.51 [M1]; both values [A1]')],
  F.lin_grid(0, 5, 1, 0, 2, 0.2, 100, 100, 'x', 'lg y'), F.lin_grid(0, 5, 1, 0, 2, 0.2, 100, 100, 'x', 'lg y', lgline, 'line of best fit'), 1),
Q('Differentiate with respect to ' + X + ':', [part('(a)', '(3' + x2 + ' − 1)<sup>4</sup>,', 2, 10, B, '24' + X + '(3' + x2 + ' − 1)<sup>3</sup>', 'Chain rule [M1]'),
  part('(b)', x2 + ' sin ' + X + ',', 2, 10, B, '2' + X + ' sin ' + X + ' + ' + x2 + ' cos ' + X, 'Product rule [M1]'),
  part('(c)', fr('e<sup>2' + X + '</sup>', X + ' + 1') + '.', 3, 16, B, fr('e<sup>2' + X + '</sup>(2' + X + ' + 1)', '(' + X + ' + 1)<sup>2</sup>'), 'Quotient rule [M1]; 2e<sup>2' + X + '</sup> [B1]; simplified [A1]')]),
Q('The curve ' + Y + ' = ' + x3 + ' − 3' + x2 + ' + 2 passes through the point <i>P</i>(1, 0).', [
  part('(a)', 'Find the equation of the tangent at <i>P</i>.', 3, 16, B, Y + ' = −3' + X + ' + 3', dydx + ' = 3' + x2 + ' − 6' + X + ' = −3 [M1 A1]'),
  part('(b)', 'Find the equation of the normal at <i>P</i>.', 2, 10, B, '3' + Y + ' = ' + X + ' − 1', 'Gradient ⅓ [M1]'),
  part('(c)', 'The normal meets the ' + Y + '-axis at <i>Q</i>. Find the coordinates of <i>Q</i>.', 2, 8, '( ' + B + ' , ' + B + ' )', '(0, −⅓)', '')]),
Q('A curve has equation ' + Y + ' = 2' + x3 + ' − 9' + x2 + ' + 12' + X + ' − 4.', [
  part('(a)', 'Find the coordinates of the stationary points.', 4, 20, B, '(1, 1) and (2, 0)', dydx + ' = 6(' + X + ' − 1)(' + X + ' − 2) [M1 A1]; points [A2]'),
  part('(b)', 'Determine the nature of each stationary point.', 3, 14, B, '(1, 1) maximum; (2, 0) minimum', fr('d<sup>2</sup>' + Y, 'd' + x2) + ' = 12' + X + ' − 18 [M1]; −6 &lt; 0, 6 &gt; 0 [A2]'),
  part('(c)', 'State the set of values of ' + X + ' for which ' + Y + ' is increasing.', 1, 6, B, X + ' &lt; 1 or ' + X + ' &gt; 2', '')]),
Q('', [part('(a)', 'The radius of a circular ripple increases at 3 cm/s. Find the rate of increase of its area when the radius is 10 cm.', 3, 16, B + ' cm<sup>2</sup>/s', '188 cm<sup>2</sup>/s', fr('d<i>A</i>', 'd<i>t</i>') + ' = 2π<i>r</i> × 3 [M2] = 60π'),
  part('(b)', 'The volume of a spherical balloon increases at 50 cm<sup>3</sup>/s. Find the rate of increase of its radius when the radius is 5 cm.', 4, 18, B + ' cm/s', '0.159 cm/s', fr('d<i>V</i>', 'd<i>r</i>') + ' = 4π<i>r</i><sup>2</sup> = 100π [M1]; ' + fr('d<i>r</i>', 'd<i>t</i>') + ' = 50 ÷ 100π [M2]')]),
Q('', [part('(a)', 'Find ∫ (6' + x2 + ' − ' + fr(4, x3) + ') d' + X + '.', 2, 10, B, '2' + x3 + ' + ' + fr(2, x2) + ' + <i>c</i>', ''),
  part('(b)', 'Find ∫ (2' + X + ' + 1)<sup>5</sup> d' + X + '.', 2, 10, B, fr('(2' + X + ' + 1)<sup>6</sup>', 12) + ' + <i>c</i>', ''),
  part('(c)', 'Evaluate ∫<sub>0</sub><sup>π/4</sup> cos 2' + X + ' d' + X + '.', 3, 12, B, fr(1, 2), '[½ sin 2' + X + '] [M1]; ½ sin(π/2) − 0 [M1]')]),
Q('The curve ' + Y + ' = 4' + X + ' − ' + x2 + ' meets the ' + X + '-axis at the origin and at <i>A</i>.', [
  part('(a)', 'Find the area enclosed by the curve and the ' + X + '-axis.', 3, 16, B + ' units<sup>2</sup>', fr(32, 3) + ' units<sup>2</sup>', '∫<sub>0</sub><sup>4</sup>(4' + X + ' − ' + x2 + ') d' + X + ' [M1]; [2' + x2 + ' − ⅓' + x3 + '] [M1]'),
  part('(b)', 'The line ' + Y + ' = ' + X + ' meets the curve at the origin and at <i>B</i>. Find the coordinates of <i>B</i> and the area enclosed by the line and the curve.', 5, 24, '<i>B</i>( ' + B + ' ), area ' + B, '<i>B</i>(3, 3); 4.5 units<sup>2</sup>', '4' + X + ' − ' + x2 + ' = ' + X + ' [M1]; <i>B</i>(3, 3) [A1]; ∫<sub>0</sub><sup>3</sup>(3' + X + ' − ' + x2 + ') d' + X + ' [M1]; 13.5 − 9 [M1 A1]')]),
Q('', [part('(a)', 'In triangle <i>ABC</i>, <i>D</i> and <i>E</i> are the midpoints of <i>AB</i> and <i>AC</i>. Prove that <i>DE</i> is parallel to <i>BC</i> and <i>DE</i> = ½<i>BC</i>.', 3, 22, None, 'Proof by similar triangles', 'Triangles <i>ADE</i> and <i>ABC</i> similar (SAS) [M1]; corresponding angles equal so <i>DE</i> ∥ <i>BC</i> [A1]; ratio 1 : 2 [A1]'),
  part('(b)', '<i>ABCD</i> is a cyclic quadrilateral with <i>AB</i> = <i>AD</i>. Prove that <i>CA</i> bisects ∠<i>BCD</i>.', 3, 22, None, 'Proof', '∠<i>ACB</i> and ∠<i>ACD</i> stand on equal chords <i>AB</i> and <i>AD</i> [M1], so they are equal (angles in the same segment / equal chords) [A2]')]),
Q('', [part('(a)', 'Express 3 sin θ + 4 cos θ in the form <i>R</i> sin(θ + α), where <i>R</i> &gt; 0 and 0° &lt; α &lt; 90°.', 3, 16, B, '5 sin(θ + 53.13°)', '<i>R</i> = 5 [B1]; tan α = ' + fr(4, 3) + ' [M1 A1]'),
  part('(b)', 'State the maximum value of 3 sin θ + 4 cos θ.', 1, 4, B, '5', ''),
  part('(c)', 'Solve 3 sin θ + 4 cos θ = 2.5 for 0° &lt; θ &lt; 360°.', 2, 12, 'θ = ' + B, '96.9°, 336.9°', 'sin(θ + 53.13°) = 0.5 [M1]')]),
]
AP2 = [
Q('', [part('(a)', 'Find the range of values of <i>k</i> for which <i>k</i>' + x2 + ' + 4' + X + ' + (<i>k</i> − 3) = 0 has real roots.', 4, 20, B, '−1 ≤ <i>k</i> ≤ 4, <i>k</i> ≠ 0', '16 − 4<i>k</i>(<i>k</i> − 3) ≥ 0 [M1]; <i>k</i><sup>2</sup> − 3<i>k</i> − 4 ≤ 0 [M1]; (<i>k</i> − 4)(<i>k</i> + 1) ≤ 0 [A1]; <i>k</i> ≠ 0 [B1]'),
  part('(b)', 'Find the value of <i>c</i> for which the line ' + Y + ' = 2' + X + ' + <i>c</i> is a tangent to the curve ' + Y + ' = ' + x2 + ' + 4' + X + ' + 3, and find the point of contact.', 5, 24, '<i>c</i> = ' + B + ', point ( ' + B + ' )', '<i>c</i> = 2; (−1, 0)', x2 + ' + 2' + X + ' + 3 − <i>c</i> = 0 [M1]; discriminant 0 [M1]; <i>c</i> = 2 [A1]; ' + X + ' = −1 [M1]; (−1, 0) [A1]')]),
Q('', [part('(a)', 'Express &nbsp;' + fr('3' + x2 + ' + 2' + X + ' + 5', '(' + X + ' + 1)(' + x2 + ' + 2)') + ' &nbsp;in partial fractions.', 5, 26, B, fr(2, X + ' + 1') + ' + ' + fr(X + ' + 1', x2 + ' + 2'), 'Form <i>A</i>/(' + X + ' + 1) + (<i>B</i>' + X + ' + <i>C</i>)/(' + x2 + ' + 2) [B1]; <i>A</i> = 2 [B1]; <i>B</i> = 1 [B1]; <i>C</i> = 1 [B1]; answer [A1]'),
  part('(b)', 'Solve ' + x3 + ' − 7' + X + ' − 6 = 0.', 4, 18, X + ' = ' + B, X + ' = −1, −2, 3', 'f(−1) = 0 [M1]; (' + X + ' + 1)(' + x2 + ' − ' + X + ' − 6) [M1]; roots [A2]')]),
Q('', [part('(a)', 'Prove that &nbsp;' + fr('sin 2' + X, '1 + cos 2' + X) + ' = tan ' + X + '.', 3, 18, None, 'Proof', fr('2 sin ' + X + ' cos ' + X, '2 cos<sup>2</sup> ' + X) + ' [M2 A1]'),
  part('(b)', 'Solve 2 cos 2' + X + ' = 3 sin ' + X + ' − 1 for 0° ≤ ' + X + ' ≤ 360°.', 4, 22, X + ' = ' + B, '34.7°, 145.3°', '4 sin<sup>2</sup> ' + X + ' + 3 sin ' + X + ' − 3 = 0 [M1 A1]; sin ' + X + ' = 0.5687 [M1]; both angles [A1]'),
  part('(c)', 'Given that cos <i>A</i> = −' + fr(5, 13) + ' and 90° &lt; <i>A</i> &lt; 180°, find the exact value of sin 2<i>A</i>.', 2, 10, B, '−' + fr(120, 169), '2 × ' + fr(12, 13) + ' × (−' + fr(5, 13) + ') [M1]')]),
Q('A circle passes through <i>A</i>(1, 4) and <i>B</i>(7, 2). Its centre lies on the line ' + Y + ' = ' + X + ' − 3.', [
  part('(a)', 'Find the equation of the perpendicular bisector of <i>AB</i>.', 3, 16, B, Y + ' = 3' + X + ' − 9', 'Midpoint (4, 3) [B1]; gradient 3 [M1]'),
  part('(b)', 'Find the coordinates of the centre.', 2, 8, '( ' + B + ' , ' + B + ' )', '(3, 0)', ''),
  part('(c)', 'Find the equation of the circle.', 2, 8, B, '(' + X + ' − 3)<sup>2</sup> + ' + Y + '<sup>2</sup> = 20', ''),
  part('(d)', 'Find the coordinates of the points where the circle meets the ' + Y + '-axis.', 2, 10, B, '(0, ±' + sq(11) + ')', '9 + ' + Y + '<sup>2</sup> = 20 [M1]')]),
Q('Answer the whole of this question on the grid provided.<br>The variables ' + X + ' and ' + Y + ' are related by ' + Y + ' = <i>kx</i><sup><i>n</i></sup>. Values are shown below.<table class="vt"><tr><td>' + X + '</td><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td></tr><tr><td>' + Y + '</td><td>5.66</td><td>16.0</td><td>29.4</td><td>45.3</td><td>63.2</td></tr></table>', [
  part('(a)', 'Copy and complete a table of lg ' + X + ' and lg ' + Y + ', correct to 2 decimal places.', 2, 10, None, 'lg x: 0.30, 0.60, 0.78, 0.90, 1.00; lg y: 0.75, 1.20, 1.47, 1.66, 1.80', 'B2'),
  part('(b)', 'Plot lg ' + Y + ' against lg ' + X + ' and draw a straight line.', 2, 0, None, 'Straight line', 'P1, L1'),
  part('(c)', 'Use your graph to estimate <i>k</i> and <i>n</i>.', 4, 4, '<i>k</i> = ' + B + ', <i>n</i> = ' + B, '<i>k</i> ≈ 2, <i>n</i> ≈ 1.5', 'lg ' + Y + ' = <i>n</i> lg ' + X + ' + lg <i>k</i> [M1]; gradient [M1 A1]; intercept [A1]'),
  part('(d)', 'Estimate ' + Y + ' when ' + X + ' = 7.', 1, 4, B, '37', '2 × 7<sup>1.5</sup>')],
  F.lin_grid(0.2, 1.1, 0.1, 0.6, 2.0, 0.2, 90, 70, 'lg x', 'lg y'), F.lin_grid(0.2, 1.1, 0.1, 0.6, 2.0, 0.2, 90, 70, 'lg x', 'lg y', lgk, 'line'), 1),
Q('An open box is made from a square sheet of card 30 cm by 30 cm by cutting a square of side ' + X + ' cm from each corner and folding up the sides.', [
  part('(a)', 'Show that the volume of the box is <i>V</i> = ' + X + '(30 − 2' + X + ')<sup>2</sup> cm<sup>3</sup>.', 2, 10, None, 'Base (30 − 2x) by (30 − 2x), height x', 'B2'),
  part('(b)', 'Find the value of ' + X + ' for which <i>V</i> is a maximum.', 4, 22, X + ' = ' + B, X + ' = 5', fr('d<i>V</i>', 'd' + X) + ' = (30 − 2' + X + ')(30 − 6' + X + ') [M2]; ' + X + ' = 5 (reject 15) [A2]'),
  part('(c)', 'Find the maximum volume.', 2, 6, B + ' cm<sup>3</sup>', '2000 cm<sup>3</sup>', '5 × 20<sup>2</sup> [M1]'),
  part('(d)', 'Show that this volume is a maximum.', 2, 12, None, fr('d<sup>2</sup><i>V</i>', 'd' + x2) + ' = −120 &lt; 0', '24' + X + ' − 240 at ' + X + ' = 5 [M1 A1]')]),
Q('', [part('(a)', 'Find the area bounded by the curve ' + Y + ' = ' + fr(6, '(' + X + ' + 1)<sup>2</sup>') + ', the ' + X + '-axis and the lines ' + X + ' = 0 and ' + X + ' = 2.', 3, 16, B + ' units<sup>2</sup>', '4 units<sup>2</sup>', '[−' + fr(6, X + ' + 1') + ']<sub>0</sub><sup>2</sup> [M1 M1]'),
  part('(b)', 'Evaluate ∫<sub>1</sub><sup>e</sup> ' + fr(2, X) + ' d' + X + '.', 2, 8, B, '2', '[2 ln ' + X + '] [M1]'),
  part('(c)', 'A curve has gradient function ' + dydx + ' = 3' + x2 + ' − 4' + X + ' and passes through (2, 5). Find its equation.', 4, 18, Y + ' = ' + B, Y + ' = ' + x3 + ' − 2' + x2 + ' + 5', 'Integrate [M1 A1]; substitute (2, 5) [M1]; <i>c</i> = 5 [A1]')]),
Q('The height, <i>h</i> metres, of the tide at a harbour <i>t</i> hours after midnight is modelled by <i>h</i> = 4 + 2.5 sin(30<i>t</i>)°.', [
  part('(a)', 'State the greatest and least heights of the tide.', 2, 6, B + ' m and ' + B + ' m', '6.5 m and 1.5 m', ''),
  part('(b)', 'State the period of the tide.', 1, 4, B + ' hours', '12 hours', ''),
  part('(c)', 'Find the two times in the first 12 hours when the height is 5 m.', 3, 16, B + ' and ' + B, '00 47 and 05 13', 'sin 30<i>t</i> = 0.4 [M1]; 30<i>t</i> = 23.58°, 156.42° [M1]; times [A1]'),
  part('(d)', 'A ship can enter the harbour only when the tide is above 5 m. For how long is this possible in the first 12 hours?', 2, 8, B + ' h', '4.43 h', '5.214 − 0.786 [M1]')]),
Q('', [part('(a)', 'In the diagram, the tangent at <i>A</i> to the circle meets <i>CB</i> extended at <i>T</i>. Prove that triangles <i>TAB</i> and <i>TCA</i> are similar, and hence that <i>TA</i><sup>2</sup> = <i>TB</i> × <i>TC</i>.', 5, 26, None, 'Proof', '∠<i>TAB</i> = ∠<i>TCA</i> (alternate segment theorem) [B1]; ∠<i>T</i> common [B1]; similar (AA) [A1]; ' + fr('<i>TA</i>', '<i>TC</i>') + ' = ' + fr('<i>TB</i>', '<i>TA</i>') + ' [M1]; result [A1]'),
  part('(b)', 'Solve e<sup>2' + X + '</sup> − 5e<sup>' + X + '</sup> + 6 = 0.', 2, 10, X + ' = ' + B, X + ' = ln 2 or ln 3', '(e<sup>' + X + '</sup> − 2)(e<sup>' + X + '</sup> − 3) = 0 [M1]'),
  part('(c)', 'Solve lg(' + X + ' + 2) = 1 + lg(' + X + ' − 7).', 2, 10, X + ' = ' + B, X + ' = 8', X + ' + 2 = 10(' + X + ' − 7) [M1]')], F.tangent_secant()),
Q('A cup of coffee cools in a room. Its temperature, <i>T</i> °C, after <i>t</i> minutes is <i>T</i> = 25 + 65e<sup>−<i>kt</i></sup>. After 5 minutes, the temperature is 60 °C.', [
  part('(a)', 'Find the initial temperature.', 1, 4, B + ' °C', '90 °C', ''),
  part('(b)', 'Find the value of <i>k</i>.', 3, 14, '<i>k</i> = ' + B, '<i>k</i> = 0.124', '35 = 65e<sup>−5<i>k</i></sup> [M1]; <i>k</i> = ⅕ ln(' + fr(65, 35) + ') [M1 A1]'),
  part('(c)', 'Find the time taken for the coffee to cool to 40 °C.', 2, 10, B + ' min', '11.8 min', 'e<sup>−<i>kt</i></sup> = ' + fr(15, 65) + ' [M1]'),
  part('(d)', 'Find the rate at which the temperature is falling when <i>t</i> = 5.', 2, 10, B + ' °C/min', '4.33 °C/min', fr('d<i>T</i>', 'd<i>t</i>') + ' = −65<i>k</i>e<sup>−<i>kt</i></sup> = −<i>k</i>(<i>T</i> − 25) [M1]'),
  part('(e)', 'State the temperature that the coffee approaches in the long run.', 1, 4, B + ' °C', '25 °C', '')]),
]
FMT4 = 'school preliminary exams'
SETS = [mset(4, 'G3', [('Paper 1', '2 hours 15 minutes', G3P1), ('Paper 2', '2 hours 15 minutes', G3P2)], exam='Preliminary Exam Practice', fmt=FMT4 + ' and the national G3 exam (two papers, 90 marks each)'),
        mset(4, 'G2', [('Paper 1', '2 hours', G2P1), ('Paper 2', '2 hours', G2P2)], exam='Preliminary Exam Practice', fmt=FMT4 + ' (two papers, 70 marks each)'),
        mset(4, 'G1', [('Paper 1', '1 hour 15 minutes', G1P1), ('Paper 2', '1 hour 15 minutes', G1P2)], acc=False, exam='Preliminary Exam Practice', fmt=FMT4 + ' (two papers, 50 marks each)'),
        mset(4, 'G3', [('Paper 1', '2 hours 15 minutes', AP1), ('Paper 2', '2 hours 15 minutes', AP2)], subj='A-Maths', exam='Preliminary Exam Practice', fmt=FMT4 + ' and the national G3 exam (two papers, 90 marks each)')]

S4 = 'sec-4-e-maths:'; S3 = 'sec-3-e-maths:'; S2 = 'sec-2-e-maths:'; S1 = 'sec-1-e-maths:'; AM = 'a-maths:'
TOPICS = {
'sec-4-g3-maths': [[('Estimation', S1 + 'approximation-estimation'), ('Prime factorisation and perfect cubes', S1 + 'primes-hcf-lcm'), ('Indices and exponential equations', S3 + 'indices-standard-form'), ('Percentage: discount and profit', S1 + 'percentage'), ('Linear inequalities', S2 + 'linear-inequalities'), ('Factorisation', S2 + 'expansion-factorisation'), ('Algebraic fractions', S2 + 'algebraic-fractions-formulae'), ('Coordinate geometry', S3 + 'coordinate-geometry'), ('Column vectors and magnitude', 'vectors'), ('Vectors in geometry', 'vectors'), ('Probability of combined events', 'probability-combined-events'), ('Sets and Venn diagrams', S3 + 'sets-venn-diagrams'), ('Quartiles and interquartile range', 'cumulative-frequency-box-plots'), ('Standard deviation', 'mean-standard-deviation'), ('Trigonometric ratios of obtuse angles', S3 + 'further-trigonometry'), ('Cosine rule and area of a triangle', S3 + 'further-trigonometry'), ('Bearings', S3 + 'bearings-3d'), ('Circle properties', S3 + 'circle-properties'), ('Sectors in radians', S3 + 'arc-length-sector-radians'), ('Similar solids', S3 + 'similarity-area-volume'), ('Speed–time graphs', 'kinematics-graphs'), ('Quadratic graphs', S3 + 'quadratic-equations'), ('Depreciation', 'practical-maths-money'), ('Capsule: volume and surface area', S2 + 'pyramids-cones-spheres'), ('Inverse proportion', S2 + 'direct-inverse-proportion'), ('Number patterns', S1 + 'number-patterns'), ('Simultaneous equations with a quadratic', S3 + 'quadratic-equations')],
  [('Algebra: fractional equations and formulae', S3 + 'quadratic-equations'), ('Financial maths: interest, GST and exchange rates', 'practical-maths-money'), ('Exponential graph and tangents', S3 + 'graphs-of-functions'), ('Sine rule, cosine rule and elevation', S3 + 'further-trigonometry'), ('Vectors: collinear points', 'vectors'), ('Arcs, segments and tangents', S3 + 'arc-length-sector-radians'), ('Grouped data: mean, standard deviation and probability', 'mean-standard-deviation'), ('Frustum: volume and surface area', S3 + 'similarity-area-volume'), ('Coordinate geometry', S3 + 'coordinate-geometry'), ('Real-life problem: choosing a car', 'practical-maths-money')]],
'sec-4-g2-maths': [[('Standard form', S3 + 'indices-standard-form'), ('Significant figures and decimal places', S1 + 'approximation-estimation'), ('HCF and LCM', S1 + 'primes-hcf-lcm'), ('Laws of indices', S3 + 'indices-standard-form'), ('Expansion', S2 + 'expansion-factorisation'), ('Factorisation and quadratic equations', S3 + 'quadratic-equations'), ('Quadratic formula', S3 + 'quadratic-equations'), ('Simultaneous equations', S2 + 'simultaneous-equations'), ('Linear inequalities', S2 + 'linear-inequalities'), ('Changing the subject', S2 + 'algebraic-fractions-formulae'), ('Inverse proportion', S2 + 'direct-inverse-proportion'), ('Coordinate geometry', S3 + 'coordinate-geometry'), ('Depreciation', 'practical-maths-money'), ('Compound interest', 'practical-maths-money'), ('Speed conversion', S1 + 'ratio-rate-speed'), ('Trigonometric ratios', S2 + 'trigonometric-ratios'), ('Cosine rule', S3 + 'further-trigonometry'), ('Bearings', S3 + 'bearings-3d'), ('Arc length and sector area', S3 + 'arc-length-sector-radians'), ('Pyramids and spheres', S2 + 'pyramids-cones-spheres'), ('Probability', S2 + 'probability'), ('Mean and median', S2 + 'statistics-averages'), ('Angles of regular polygons', S1 + 'angles-triangles-polygons'), ('Composite solid', S2 + 'pyramids-cones-spheres'), ('Number patterns', S1 + 'number-patterns')],
  [('Algebraic fractions and quadratic equations', S3 + 'quadratic-equations'), ('Graph of a quadratic function', S3 + 'quadratic-equations'), ('Coordinate geometry', S3 + 'coordinate-geometry'), ('Cosine rule and area', S3 + 'further-trigonometry'), ('Bearings', S3 + 'bearings-3d'), ('Prism and sector', S3 + 'arc-length-sector-radians'), ('Comparing data sets', 'cumulative-frequency-box-plots'), ('Probability', S2 + 'probability'), ('Travel graphs', 'kinematics-graphs'), ('Real-life problem: phone plans', 'practical-maths-money')]],
'sec-4-g1-maths': [[('Calculator work', S1 + 'approximation-estimation'), ('Rounding', S1 + 'approximation-estimation'), ('Fractions and percentages', S1 + 'percentage'), ('Percentage increase', S1 + 'percentage'), ('Discount and GST', S1 + 'percentage'), ('Ratio', S1 + 'ratio-rate-speed'), ('Rate', S1 + 'ratio-rate-speed'), ('Speed and time', S1 + 'ratio-rate-speed'), ('Exchange rates', 'practical-maths-money'), ('Simplifying expressions', S2 + 'expansion-factorisation'), ('Linear equations', S1 + 'linear-equations'), ('Substituting into formulae', S2 + 'algebraic-fractions-formulae'), ('Straight-line graphs', S1 + 'linear-graphs-gradient'), ("Pythagoras' theorem", S2 + 'pythagoras-theorem'), ('Angle of elevation', S2 + 'trigonometric-ratios'), ('Angles in a triangle', S1 + 'angles-triangles-polygons'), ('Angles in polygons', S1 + 'angles-triangles-polygons'), ('Circumference', S1 + 'mensuration'), ('Composite area', S1 + 'mensuration'), ('Volume of a cylinder', S1 + 'mensuration'), ('Surface area of a cube', S1 + 'mensuration'), ('Mean, median and range', S2 + 'statistics-averages'), ('Probability', S2 + 'probability')],
  [('Utilities bill with GST', 'practical-maths-money'), ('Loans and instalments', S1 + 'percentage'), ('Algebra: perimeter and area', S1 + 'linear-equations'), ('Travel graphs', 'kinematics-graphs'), ('Trigonometry: ramps', S2 + 'trigonometric-ratios'), ('Map scales', S2 + 'congruence-similarity'), ('Cylinder: capacity and area', S1 + 'mensuration'), ('Statistics from a table', S2 + 'statistics-averages'), ('Pie charts', S1 + 'data-handling'), ('Probability', S2 + 'probability'), ('Real-life problem: planning a party', 'practical-maths-money')]],
'sec-4-g3-a-maths': [[('Binomial expansion', AM + 'binomial-theorem'), ('Binomial general term', AM + 'binomial-theorem'), ('Logarithmic and exponential equations', AM + 'exponentials-logarithms'), ('Exponential growth', AM + 'exponentials-logarithms'), ('Linear law', AM + 'coordinate-geometry-circles-linear-law'), ('Differentiation rules', AM + 'differentiation'), ('Tangents and normals', AM + 'differentiation'), ('Stationary points', AM + 'differentiation'), ('Rates of change', AM + 'differentiation'), ('Integration', AM + 'integration'), ('Area under a curve', AM + 'integration'), ('Proofs in plane geometry', AM + 'proofs-plane-geometry'), ('R-formula', AM + 'trigonometric-identities-equations')],
  [('Discriminant and tangents', AM + 'equations-inequalities'), ('Partial fractions and cubic equations', AM + 'polynomials-partial-fractions'), ('Trigonometric identities and equations', AM + 'trigonometric-identities-equations'), ('Equation of a circle', AM + 'coordinate-geometry-circles-linear-law'), ('Linear law', AM + 'coordinate-geometry-circles-linear-law'), ('Maximum volume (differentiation)', AM + 'differentiation'), ('Integration and areas', AM + 'integration'), ('Trigonometric model: tides', AM + 'trigonometric-functions'), ('Geometry proof, exponentials and logs', AM + 'proofs-plane-geometry'), ('Real-life problem: cooling coffee', AM + 'exponentials-logarithms')]],
}
SAMPLES = {'sec-4-g3-maths': [(0, 9), (0, 13), (1, 9)], 'sec-4-g2-maths': [(0, 16), (1, 4), (1, 9)], 'sec-4-g1-maths': [(0, 14), (1, 4), (1, 10)], 'sec-4-g3-a-maths': [(0, 1), (0, 7), (1, 9)]}
