from common import *
import figs as F
W = '<span class="bl" style="width:80mm"></span>'
SQ = lambda x: f'{x}<sup>2</sup>'
x2 = X + '<sup>2</sup>'
# ============================ G3 PAPER 1 ============================
G3P1 = [
Q(Y + ' is directly proportional to ' + X + '. When ' + X + ' = 6, ' + Y + ' = 21.', [
  part('(a)', 'Find an equation connecting ' + X + ' and ' + Y + '.', 1, 14, B, Y + ' = 3.5' + X, Y + ' = <i>k</i>' + X + '; 21 = 6<i>k</i> → <i>k</i> = 3.5'),
  part('(b)', 'Find the value of ' + Y + ' when ' + X + ' = 10.', 1, 8, Y + ' = ' + B, Y + ' = 35', '3.5 × 10')]),
Q(Y + ' is inversely proportional to ' + x2 + '. Given that ' + Y + ' = 9 when ' + X + ' = 2, find the value of ' + Y + ' when ' + X + ' = 3.', [
  part('', '', 2, 20, Y + ' = ' + B, Y + ' = 4', Y + ' = ' + fr('<i>k</i>', x2) + '; <i>k</i> = 9 × 4 = 36 [M1]; ' + Y + ' = 36 ÷ 9')]),
Q('Expand and simplify (2' + X + ' − 3)(' + X + ' + 4).', [part('', '', 2, 16, B, '2' + x2 + ' + 5' + X + ' − 12', '2' + x2 + ' + 8' + X + ' − 3' + X + ' − 12 [M1]')]),
Q('Factorise completely', [
  part('(a)', x2 + ' − 7' + X + ' + 12,', 1, 10, B, '(' + X + ' − 3)(' + X + ' − 4)', ''),
  part('(b)', '18 − 2' + Y + '<sup>2</sup>.', 2, 14, B, '2(3 − ' + Y + ')(3 + ' + Y + ')', '2(9 − ' + Y + '<sup>2</sup>) [M1]; difference of two squares')]),
Q('Use the identity (<i>a</i> + <i>b</i>)<sup>2</sup> = <i>a</i><sup>2</sup> + 2<i>ab</i> + <i>b</i><sup>2</sup> to find the value of 103<sup>2</sup>. Show your working clearly.', [
  part('', '', 2, 16, B, '10 609', '(100 + 3)<sup>2</sup> = 10 000 + 2(100)(3) + 9 [M1] = 10 000 + 600 + 9')]),
Q('Simplify &nbsp;' + fr(x2 + ' − 9', x2 + ' + ' + X + ' − 6') + '.', [
  part('', '', 3, 24, B, fr(X + ' − 3', X + ' − 2'), fr('(' + X + ' − 3)(' + X + ' + 3)', '(' + X + ' + 3)(' + X + ' − 2)') + ' [M1 numerator, M1 denominator]')]),
Q('The volume of a cone is given by <i>V</i> = ' + fr(1, 3) + 'π<i>r</i><sup>2</sup><i>h</i>. Make <i>r</i> the subject of the formula.', [
  part('', '', 2, 18, '<i>r</i> = ' + B, '<i>r</i> = ' + sq(fr('3<i>V</i>', 'π<i>h</i>')), '3<i>V</i> = π<i>r</i><sup>2</sup><i>h</i> → <i>r</i><sup>2</sup> = ' + fr('3<i>V</i>', 'π<i>h</i>') + ' [M1]')]),
Q('Solve the simultaneous equations<br>&nbsp;&nbsp;&nbsp;3' + X + ' + 2' + Y + ' = 12,<br>&nbsp;&nbsp;&nbsp;5' + X + ' − 2' + Y + ' = 4.', [
  part('', '', 3, 26, X + ' = ' + B + ', &nbsp;' + Y + ' = ' + B, X + ' = 2, ' + Y + ' = 3', 'Add: 8' + X + ' = 16 [M1]; ' + X + ' = 2 [A1]; 6 + 2' + Y + ' = 12 → ' + Y + ' = 3 [A1]')]),
Q('Solve &nbsp;' + x2 + ' − 5' + X + ' − 14 = 0.', [part('', '', 2, 16, X + ' = ' + B + ' or ' + B, X + ' = 7 or ' + X + ' = −2', '(' + X + ' − 7)(' + X + ' + 2) = 0 [M1]')]),
Q('', [part('(a)', 'Solve the inequality &nbsp;7 − 3' + X + ' ≤ 19.', 2, 16, B, X + ' ≥ −4', '−3' + X + ' ≤ 12 [M1]; dividing by a negative number reverses the sign'),
  part('(b)', 'Hence, write down the smallest integer value of ' + X + '.', 1, 6, B, '−4', '')]),
Q('A ladder 5 m long leans against a vertical wall. The foot of the ladder is 1.4 m from the wall on horizontal ground. Find how high up the wall the ladder reaches.', [
  part('', '', 2, 18, B + ' m', '4.8 m', sq('5<sup>2</sup> − 1.4<sup>2</sup>') + ' = ' + sq('23.04') + ' [M1]')]),
Q('In the diagram, triangle <i>ABC</i> has a right angle at <i>B</i>. <i>AB</i> = 7 cm and ∠<i>ACB</i> = 35°. Find', [
  part('(a)', '<i>BC</i>,', 2, 16, B + ' cm', '10.0 cm', 'tan 35° = ' + fr(7, '<i>BC</i>') + ' [M1]; <i>BC</i> = 9.997…'),
  part('(b)', '<i>AC</i>.', 1, 12, B + ' cm', '12.2 cm', '7 ÷ sin 35° = 12.20…')], F.right_tri(sides=('7 cm', '', ''), angles={'C': '35°'})),
Q('In the diagram, <i>DE</i> is parallel to <i>BC</i>. <i>AD</i> = 4 cm, <i>DB</i> = 6 cm and <i>DE</i> = 5 cm. Find <i>BC</i>.', [
  part('', '', 2, 16, B + ' cm', '12.5 cm', 'Triangles <i>ADE</i> and <i>ABC</i> are similar; ' + fr('<i>BC</i>', 5) + ' = ' + fr(10, 4) + ' [M1]')],
  F.similar_tri(sides=[(125, 52, '4 cm', 'end'), (74, 150, '6 cm', 'end'), (155, 84, '5 cm', 'middle')])),
Q('A map is drawn to a scale of 1 : 50 000.', [
  part('(a)', 'The distance between two schools on the map is 6.4 cm. Find the actual distance in km.', 1, 10, B + ' km', '3.2 km', '6.4 × 50 000 = 320 000 cm'),
  part('(b)', 'A reservoir has an area of 12 cm<sup>2</sup> on the map. Find its actual area in km<sup>2</sup>.', 2, 16, B + ' km<sup>2</sup>', '3 km<sup>2</sup>', '1 cm represents 0.5 km, so 1 cm<sup>2</sup> represents 0.25 km<sup>2</sup> [M1]; 12 × 0.25')]),
Q('A solid cone has a base radius of 6 cm and a height of 8 cm.', [
  part('(a)', 'Calculate the volume of the cone.', 2, 16, B + ' cm<sup>3</sup>', '302 cm<sup>3</sup>', fr(1, 3) + ' × π × 6<sup>2</sup> × 8 = 96π [M1] = 301.59…'),
  part('(b)', 'Calculate the curved surface area of the cone.', 2, 18, B + ' cm<sup>2</sup>', '188 cm<sup>2</sup>', 'Slant height = ' + sq('6<sup>2</sup> + 8<sup>2</sup>') + ' = 10 [M1]; π × 6 × 10 = 60π = 188.49…')], F.cone('6 cm', '8 cm')),
Q('A solid hemisphere has a radius of 3.5 cm. Calculate its total surface area.', [
  part('', '', 2, 16, B + ' cm<sup>2</sup>', '115 cm<sup>2</sup>', '2π<i>r</i><sup>2</sup> + π<i>r</i><sup>2</sup> = 3π(3.5)<sup>2</sup> [M1] = 115.45…')], F.hemisphere('3.5 cm')),
Q('A bag contains 5 red, 7 blue and 8 green balls. A ball is taken at random from the bag. Find the probability that it is', [
  part('(a)', 'blue,', 1, 6, B, fr(7, 20), ''), part('(b)', 'not green,', 1, 8, B, fr(3, 5), fr(12, 20)), part('(c)', 'yellow.', 1, 4, B, '0', 'There are no yellow balls.')]),
Q('The marks of 10 students in a quiz are &nbsp; 12, &nbsp;15, &nbsp;9, &nbsp;18, &nbsp;15, &nbsp;11, &nbsp;20, &nbsp;15, &nbsp;13, &nbsp;16.<br>Find', [
  part('(a)', 'the mean,', 1, 10, B, '14.4', '144 ÷ 10'), part('(b)', 'the median,', 1, 10, B, '15', 'Ordered: 9, 11, 12, 13, 15, 15, 15, 16, 18, 20; (15 + 15) ÷ 2'), part('(c)', 'the mode.', 1, 4, B, '15', '')]),
Q('A straight line passes through the points (0, −2) and (4, 6).', [
  part('(a)', 'Find the gradient of the line.', 1, 10, B, '2', fr('6 − (−2)', '4 − 0')), part('(b)', 'Write down the equation of the line.', 1, 6, B, Y + ' = 2' + X + ' − 2', '')]),
Q('Triangle <i>ABC</i> is congruent to triangle <i>PQR</i>, with <i>A</i>, <i>B</i> and <i>C</i> corresponding to <i>P</i>, <i>Q</i> and <i>R</i>. <i>AB</i> = 8 cm, ∠<i>ABC</i> = 62° and ∠<i>BCA</i> = 50°.', [
  part('(a)', 'Write down the length of <i>PQ</i>.', 1, 4, B + ' cm', '8 cm', ''),
  part('(b)', 'Find ∠<i>QPR</i>.', 1, 8, B + ' °', '68°', '∠<i>QPR</i> = ∠<i>BAC</i> = 180° − 62° − 50°')]),
]
# ============================ G3 PAPER 2 ============================
G3P2 = [
Q('', [part('(a)', 'Factorise 6' + x2 + ' − ' + X + ' − 2.', 2, 16, B, '(3' + X + ' − 2)(2' + X + ' + 1)', 'Multiplication frame or cross method [M1]'),
  part('(b)', 'Hence solve 6' + x2 + ' − ' + X + ' − 2 = 0.', 1, 8, X + ' = ' + B + ' or ' + B, X + ' = ' + fr(2, 3) + ' or ' + X + ' = −' + fr(1, 2), ''),
  part('(c)', 'Expand (3<i>a</i> − 2<i>b</i>)<sup>2</sup>.', 2, 12, B, '9<i>a</i><sup>2</sup> − 12<i>ab</i> + 4<i>b</i><sup>2</sup>', '[M1 for −12<i>ab</i> or both squares]')]),
Q('', [part('(a)', 'Express &nbsp;' + fr(3, X + ' − 2') + ' − ' + fr(2, X + ' + 1') + ' &nbsp;as a single fraction in its simplest form.', 3, 26, B, fr(X + ' + 7', '(' + X + ' − 2)(' + X + ' + 1)'), fr('3(' + X + ' + 1) − 2(' + X + ' − 2)', '(' + X + ' − 2)(' + X + ' + 1)') + ' [M1]; numerator 3' + X + ' + 3 − 2' + X + ' + 4 [M1]'),
  part('(b)', 'Given that &nbsp;' + fr(1, '<i>u</i>') + ' + ' + fr(1, '<i>v</i>') + ' = ' + fr(1, '<i>f</i>') + ', express <i>v</i> in terms of <i>u</i> and <i>f</i>.', 2, 22, '<i>v</i> = ' + B, '<i>v</i> = ' + fr('<i>uf</i>', '<i>u</i> − <i>f</i>'), fr(1, '<i>v</i>') + ' = ' + fr(1, '<i>f</i>') + ' − ' + fr(1, '<i>u</i>') + ' = ' + fr('<i>u</i> − <i>f</i>', '<i>uf</i>') + ' [M1]')]),
Q('At a cinema, 3 adult tickets and 2 child tickets cost $52. 2 adult tickets and 5 child tickets cost $64. Let the cost of an adult ticket be $<i>a</i> and the cost of a child ticket be $<i>c</i>.', [
  part('(a)', 'Write down two equations in <i>a</i> and <i>c</i>.', 2, 12, None, '3<i>a</i> + 2<i>c</i> = 52 and 2<i>a</i> + 5<i>c</i> = 64', 'B1 each'),
  part('(b)', 'Solve your equations to find the cost of each ticket.', 3, 30, 'Adult $ ' + B + ', &nbsp;child $ ' + B, 'Adult $12, child $8', '6<i>a</i> + 4<i>c</i> = 104 and 6<i>a</i> + 15<i>c</i> = 192 [M1]; 11<i>c</i> = 88 → <i>c</i> = 8 [A1]; <i>a</i> = 12 [A1]'),
  part('(c)', 'Find the total cost for 2 adults and 3 children.', 1, 8, '$ ' + B, '$48', '2(12) + 3(8)')]),
Q('Answer the whole of this question on the grid provided.<br>The table shows some values of ' + X + ' and ' + Y + ' for &nbsp;' + Y + ' = ' + x2 + ' − 2' + X + ' − 3.<table class="vt"><tr><td>' + X + '</td><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><td>' + Y + '</td><td><i>p</i></td><td>0</td><td>−3</td><td><i>q</i></td><td>−3</td><td>0</td><td>5</td></tr></table>', [
  part('(a)', 'Find the values of <i>p</i> and <i>q</i>.', 1, 8, '<i>p</i> = ' + B + ', &nbsp;<i>q</i> = ' + B, '<i>p</i> = 5, <i>q</i> = −4', ''),
  part('(b)', 'Using a scale of 2 cm to 1 unit on the ' + X + '-axis and 1 cm to 1 unit on the ' + Y + '-axis, draw the graph of ' + Y + ' = ' + x2 + ' − 2' + X + ' − 3 for −2 ≤ ' + X + ' ≤ 4.', 3, 0, None, 'Smooth U-shaped curve through all 7 points', 'P2 all points (P1 for 5 or 6 correct), C1 smooth curve'),
  part('(c)', 'Write down the ' + X + '-coordinates of the points where the curve meets the ' + X + '-axis.', 1, 4, X + ' = ' + B + ' and ' + B, '−1 and 3', ''),
  part('(d)', 'Write down the equation of the line of symmetry of the curve.', 1, 4, B, X + ' = 1', ''),
  part('(e)', 'Write down the coordinates of the minimum point.', 1, 4, '( ' + B + ' , ' + B + ' )', '(1, −4)', '')],
  F.curve_grid(-2, 4, -5, 5, 20, 10), F.curve_grid(-2, 4, -5, 5, 20, 10, lambda x: x*x - 2*x - 3, 'y = x² − 2x − 3'), 1),
Q('A boat sails 12 km due north from a harbour <i>H</i> to a point <i>P</i>. It then sails 9 km due east to a point <i>Q</i>.', [
  part('(a)', 'Find the distance <i>HQ</i>.', 2, 14, B + ' km', '15 km', sq('12<sup>2</sup> + 9<sup>2</sup>') + ' [M1]'),
  part('(b)', 'Find ∠<i>PHQ</i>.', 2, 14, B + ' °', '36.9°', 'tan ∠<i>PHQ</i> = ' + fr(9, 12) + ' [M1]; 36.869…'),
  part('(c)', 'A lighthouse <i>L</i> lies on <i>HP</i> such that <i>HL</i> = 5 km. Find the distance <i>LQ</i>.', 2, 16, B + ' km', '11.4 km', '<i>LP</i> = 7 km [M1]; ' + sq('7<sup>2</sup> + 9<sup>2</sup>') + ' = ' + sq('130') + ' = 11.40…')], F.path_ne('12 km', '9 km', extra=('L', 5/12))),
Q('', [part('(a)', 'A model of a building is made to a scale of 1 : 200. The model is 45 cm tall. Find the actual height of the building in metres.', 1, 8, B + ' m', '90 m', '45 × 200 = 9000 cm'),
  part('(b)', 'The actual building is 64 m long. Find the length of the model in cm.', 1, 8, B + ' cm', '32 cm', '6400 ÷ 200'),
  part('(c)', 'In triangles <i>ABC</i> and <i>AED</i>, ∠<i>A</i> is common and ∠<i>ABC</i> = ∠<i>AED</i>. Explain why the two triangles are similar.', 1, 8, None, 'Two pairs of equal angles (AA)', 'The third angles are then also equal.'),
  part('(d)', 'Given that <i>AB</i> = 12 cm, <i>AE</i> = 4 cm, <i>AD</i> = 6 cm and <i>BC</i> = 15 cm, find <i>AC</i> and <i>ED</i>.', 3, 22, '<i>AC</i> = ' + B + ' cm, &nbsp;<i>ED</i> = ' + B + ' cm', '<i>AC</i> = 18 cm, <i>ED</i> = 5 cm', fr('<i>AB</i>', '<i>AE</i>') + ' = ' + fr('<i>AC</i>', '<i>AD</i>') + ' = ' + fr('<i>BC</i>', '<i>ED</i>') + ' = 3 [M1]; <i>AC</i> = 3 × 6 [A1]; <i>ED</i> = 15 ÷ 3 [A1]')]),
Q('A solid toy is made up of a cone joined to a hemisphere. The cone and the hemisphere both have a radius of 3 cm. The height of the cone is 4 cm.', [
  part('(a)', 'Calculate the volume of the toy.', 3, 24, B + ' cm<sup>3</sup>', '94.2 cm<sup>3</sup>', 'Cone ' + fr(1, 3) + 'π(9)(4) = 12π [M1]; hemisphere ' + fr(2, 3) + 'π(27) = 18π [M1]; total 30π = 94.24…'),
  part('(b)', 'Calculate the total surface area of the toy.', 3, 24, B + ' cm<sup>2</sup>', '104 cm<sup>2</sup>', 'Slant height 5 cm [M1]; π(3)(5) + 2π(3)<sup>2</sup> = 15π + 18π [M1] = 33π = 103.67…'),
  part('(c)', 'Each cm<sup>3</sup> of the plastic has a mass of 1.2 g. Find the mass of the toy.', 1, 8, B + ' g', '113 g', '30π × 1.2 = 113.09…')], F.cone_hemi('3 cm', '4 cm')),
Q('A café owner records the number of cups of bubble tea sold each day for 20 days.<table class="vt" style="margin-top:6px"><tr><td><b>Stem</b></td><td style="text-align:left"><b>Leaf</b></td></tr><tr><td>3</td><td style="text-align:left">2 &nbsp;5 &nbsp;8</td></tr><tr><td>4</td><td style="text-align:left">0 &nbsp;1 &nbsp;4 &nbsp;4 &nbsp;7 &nbsp;9</td></tr><tr><td>5</td><td style="text-align:left">2 &nbsp;3 &nbsp;3 &nbsp;3 &nbsp;6 &nbsp;8</td></tr><tr><td>6</td><td style="text-align:left">0 &nbsp;4 &nbsp;5 &nbsp;9</td></tr><tr><td>7</td><td style="text-align:left">1</td></tr></table><span style="font-size:.9em">Key: 3 | 2 means 32 cups</span>', [
  part('(a)', 'Find the mean number of cups sold per day.', 2, 14, B, '51.2', 'Total = 1024 [M1]; 1024 ÷ 20'),
  part('(b)', 'Find the median.', 1, 8, B, '52.5', '10th and 11th values are 52 and 53'),
  part('(c)', 'Write down the mode.', 1, 4, B, '53', ''),
  part('(d)', 'On how many days did she sell fewer than 45 cups?', 1, 4, B, '7', '32, 35, 38, 40, 41, 44, 44'),
  part('(e)', 'A day is chosen at random. Find the probability that more than 60 cups were sold on that day.', 1, 8, B, fr(1, 5), '64, 65, 69, 71 → ' + fr(4, 20)),
  part('(f)', 'Each cup gives a profit of $1.80. The owner keeps the stall only if the average daily profit is at least $90. Should she keep the stall? Show working to support your answer.', 2, 16, None, 'Yes', '51.2 × $1.80 = $92.16 [M1], which is at least $90, so she should keep it [A1].')]),
]

# ============================ G2 PAPER 1 ============================
G2P1 = [
Q(Y + ' is directly proportional to ' + X + '. When ' + X + ' = 4, ' + Y + ' = 10.', [
  part('(a)', 'Find an equation connecting ' + X + ' and ' + Y + '.', 1, 12, B, Y + ' = 2.5' + X, '10 = 4<i>k</i>'),
  part('(b)', 'Find ' + X + ' when ' + Y + ' = 30.', 1, 8, X + ' = ' + B, X + ' = 12', '30 ÷ 2.5')]),
Q('6 workers take 10 days to paint a building. How many days would 4 workers take, working at the same rate?', [part('', '', 2, 14, B + ' days', '15 days', '6 × 10 = 60 worker-days [M1]; 60 ÷ 4')]),
Q('Expand and simplify', [part('(a)', '(' + X + ' + 5)(' + X + ' − 2),', 2, 14, B, x2 + ' + 3' + X + ' − 10', x2 + ' − 2' + X + ' + 5' + X + ' − 10 [M1]'), part('(b)', '(2' + X + ' − 1)<sup>2</sup>.', 1, 10, B, '4' + x2 + ' − 4' + X + ' + 1', '')]),
Q('Factorise', [part('(a)', x2 + ' + 8' + X + ' + 15,', 1, 8, B, '(' + X + ' + 3)(' + X + ' + 5)', ''), part('(b)', x2 + ' − 25,', 1, 6, B, '(' + X + ' − 5)(' + X + ' + 5)', ''), part('(c)', '3' + x2 + ' − 12' + X + '.', 1, 6, B, '3' + X + '(' + X + ' − 4)', '')]),
Q('Make ' + X + ' the subject of the formula &nbsp;' + Y + ' = 4' + X + ' − 7.', [part('', '', 2, 14, X + ' = ' + B, X + ' = ' + fr(Y + ' + 7', 4), Y + ' + 7 = 4' + X + ' [M1]')]),
Q('The area of a trapezium is given by <i>A</i> = ' + fr(1, 2) + '(<i>a</i> + <i>b</i>)<i>h</i>. Find <i>h</i> when <i>A</i> = 56, <i>a</i> = 6 and <i>b</i> = 10.', [part('', '', 2, 14, '<i>h</i> = ' + B, '<i>h</i> = 7', '56 = ½(16)<i>h</i> = 8<i>h</i> [M1]')]),
Q('Solve the simultaneous equations &nbsp;' + X + ' + ' + Y + ' = 10 &nbsp;and&nbsp; ' + X + ' − ' + Y + ' = 4.', [part('', '', 2, 16, X + ' = ' + B + ', &nbsp;' + Y + ' = ' + B, X + ' = 7, ' + Y + ' = 3', 'Add: 2' + X + ' = 14 [M1]')]),
Q('Solve the simultaneous equations &nbsp;2' + X + ' + 3' + Y + ' = 13 &nbsp;and&nbsp; ' + X + ' − ' + Y + ' = −1.', [part('', '', 3, 22, X + ' = ' + B + ', &nbsp;' + Y + ' = ' + B, X + ' = 2, ' + Y + ' = 3', X + ' = ' + Y + ' − 1 [M1]; 2(' + Y + ' − 1) + 3' + Y + ' = 13 → 5' + Y + ' = 15 [M1]')]),
Q('', [part('(a)', 'Solve 4' + X + ' − 3 &lt; 17.', 1, 10, B, X + ' &lt; 5', ''), part('(b)', 'Write down the largest integer that satisfies the inequality.', 1, 4, B, '4', '')]),
Q('Solve the inequality &nbsp;3(' + X + ' − 2) ≥ ' + X + ' + 4.', [part('', '', 2, 14, B, X + ' ≥ 5', '3' + X + ' − 6 ≥ ' + X + ' + 4 → 2' + X + ' ≥ 10 [M1]')]),
Q('In the diagram, angle <i>B</i> is a right angle, <i>AB</i> = 9 cm and <i>BC</i> = 12 cm. Find <i>AC</i>.', [part('', '', 2, 14, B + ' cm', '15 cm', sq('9<sup>2</sup> + 12<sup>2</sup>') + ' [M1]')], F.right_tri(sides=('9 cm', '12 cm', ''))),
Q('A television screen is a rectangle. Its diagonal is 100 cm and its width is 80 cm. Find its height.', [part('', '', 2, 14, B + ' cm', '60 cm', sq('100<sup>2</sup> − 80<sup>2</sup>') + ' [M1]')]),
Q('A triangle has sides of 7 cm, 24 cm and 25 cm. Is it a right-angled triangle? Show working to explain.', [part('', '', 2, 14, None, 'Yes', '7<sup>2</sup> + 24<sup>2</sup> = 49 + 576 = 625 = 25<sup>2</sup> [M1], so by the converse of Pythagoras’ theorem it is right-angled [A1].')]),
Q('A map has a scale of 1 : 25 000.', [part('(a)', 'Two places are 8 cm apart on the map. Find the actual distance in km.', 1, 8, B + ' km', '2 km', '8 × 25 000 = 200 000 cm'),
  part('(b)', 'A road is 3.5 km long. Find its length on the map in cm.', 1, 8, B + ' cm', '14 cm', '350 000 ÷ 25 000')]),
Q('A pyramid has a square base of side 6 cm and a height of 10 cm. Find its volume.', [part('', '', 2, 12, B + ' cm<sup>3</sup>', '120 cm<sup>3</sup>', fr(1, 3) + ' × 36 × 10 [M1]')]),
Q('A sphere has a radius of 6 cm. Find its volume.', [part('', '', 2, 12, B + ' cm<sup>3</sup>', '905 cm<sup>3</sup>', fr(4, 3) + 'π(6)<sup>3</sup> = 288π [M1] = 904.77…')]),
Q('A cone has a base radius of 5 cm and a height of 12 cm. Find its volume.', [part('', '', 2, 12, B + ' cm<sup>3</sup>', '314 cm<sup>3</sup>', fr(1, 3) + 'π(25)(12) = 100π [M1]')]),
Q('A fair six-sided die is rolled once. Find the probability of getting', [part('(a)', 'a prime number,', 1, 6, B, fr(1, 2), '2, 3, 5'), part('(b)', 'a number greater than 4.', 1, 6, B, fr(1, 3), '5, 6')]),
Q('Each letter of the word <b>PROBABILITY</b> is written on a card. One card is picked at random. Find the probability that the letter is', [part('(a)', 'B,', 1, 6, B, fr(2, 11), ''), part('(b)', 'a vowel.', 1, 6, B, fr(4, 11), 'O, A, I, I')]),
Q('For the numbers &nbsp; 4, &nbsp;7, &nbsp;7, &nbsp;9, &nbsp;10, &nbsp;11, &nbsp;15, &nbsp;find', [part('(a)', 'the mean,', 1, 10, B, '9', '63 ÷ 7'), part('(b)', 'the median,', 1, 4, B, '9', ''), part('(c)', 'the mode.', 1, 4, B, '7', '')]),
Q('The dot diagram shows the number of goals scored by a team in 12 matches.', [
  part('(a)', 'In how many matches did the team score more than 2 goals?', 1, 4, B, '3', '2 + 1'),
  part('(b)', 'Write down the mode.', 1, 4, B, '1', ''),
  part('(c)', 'Calculate the mean number of goals per match.', 2, 14, B, '1.67', '(0 + 4 + 6 + 6 + 4) ÷ 12 = 20 ÷ 12 [M1]')], F.dot_diagram([0, 1, 2, 3, 4], [2, 4, 3, 2, 1], 'Number of goals')),
Q('A line has equation ' + Y + ' = 2' + X + ' + 1.', [part('(a)', 'Write down its gradient.', 1, 4, B, '2', ''), part('(b)', 'The point (3, <i>k</i>) lies on the line. Find <i>k</i>.', 1, 8, '<i>k</i> = ' + B, '<i>k</i> = 7', '2(3) + 1')]),
]
# ============================ G2 PAPER 2 ============================
G2P2 = [
Q('Expand and simplify &nbsp;(' + X + ' + 3)(' + X + ' − 5) − ' + X + '(' + X + ' − 4).', [part('', '', 3, 22, B, '2' + X + ' − 15', x2 + ' − 2' + X + ' − 15 [M1]; −' + x2 + ' + 4' + X + ' [M1]')]),
Q('Factorise', [part('(a)', x2 + ' − ' + X + ' − 12,', 2, 12, B, '(' + X + ' − 4)(' + X + ' + 3)', ''), part('(b)', '2' + x2 + ' + 7' + X + ' + 3.', 2, 14, B, '(2' + X + ' + 1)(' + X + ' + 3)', '')]),
Q('The time, <i>t</i> hours, for a journey is inversely proportional to the average speed, <i>v</i> km/h. At 60 km/h the journey takes 3 hours.', [
  part('(a)', 'Find an equation connecting <i>t</i> and <i>v</i>.', 2, 14, B, '<i>t</i> = ' + fr(180, '<i>v</i>'), '<i>t</i> = ' + fr('<i>k</i>', '<i>v</i>') + '; <i>k</i> = 3 × 60 [M1]'),
  part('(b)', 'Find the time taken at 90 km/h.', 1, 6, B + ' h', '2 h', ''),
  part('(c)', 'Find the speed needed to finish the journey in 2.5 hours.', 1, 8, B + ' km/h', '72 km/h', '180 ÷ 2.5')]),
Q('4 pens and 3 notebooks cost $13.50. 2 pens and 5 notebooks cost $15.50. A pen costs $<i>p</i> and a notebook costs $<i>n</i>.', [
  part('(a)', 'Write down two equations in <i>p</i> and <i>n</i>.', 2, 10, None, '4<i>p</i> + 3<i>n</i> = 13.5; 2<i>p</i> + 5<i>n</i> = 15.5', 'B1 each'),
  part('(b)', 'Solve the equations to find the cost of a pen and of a notebook.', 3, 26, 'Pen $ ' + B + ', &nbsp;notebook $ ' + B, 'Pen $1.50, notebook $2.50', '4<i>p</i> + 10<i>n</i> = 31 [M1]; 7<i>n</i> = 17.5 → <i>n</i> = 2.5 [A1]; <i>p</i> = 1.5 [A1]')]),
Q('Ali has $50. He buys a book for $14 and ' + X + ' pens at $2.40 each.', [
  part('(a)', 'Write down an inequality in ' + X + ' to show that he spends at most $50.', 1, 8, B, '14 + 2.4' + X + ' ≤ 50', ''),
  part('(b)', 'Find the greatest number of pens he can buy.', 2, 14, B, '15', '2.4' + X + ' ≤ 36 → ' + X + ' ≤ 15 [M1]')]),
Q('The formula &nbsp;<i>F</i> = ' + fr('9<i>C</i>', 5) + ' + 32 &nbsp;converts degrees Celsius (<i>C</i>) to degrees Fahrenheit (<i>F</i>).', [
  part('(a)', 'Find <i>F</i> when <i>C</i> = 35.', 1, 8, B, '95', '63 + 32'),
  part('(b)', 'Make <i>C</i> the subject of the formula.', 2, 14, '<i>C</i> = ' + B, '<i>C</i> = ' + fr('5(<i>F</i> − 32)', 9), '<i>F</i> − 32 = ' + fr('9<i>C</i>', 5) + ' [M1]'),
  part('(c)', 'Find <i>C</i> when <i>F</i> = 50.', 1, 6, B, '10', '5(18) ÷ 9')]),
Q('', [part('(a)', 'A rectangular field <i>ABCD</i> measures 40 m by 30 m. Find the length of the diagonal <i>AC</i>.', 2, 12, B + ' m', '50 m', sq('40<sup>2</sup> + 30<sup>2</sup>') + ' [M1]'),
  part('(b)', 'Sarah walks from <i>A</i> to <i>C</i> along two sides of the field instead of the diagonal. How much further does she walk?', 1, 8, B + ' m', '20 m', '70 − 50'),
  part('(c)', 'A 13 m ladder reaches 12 m up a vertical wall. How far is the foot of the ladder from the wall?', 2, 12, B + ' m', '5 m', sq('13<sup>2</sup> − 12<sup>2</sup>') + ' [M1]')]),
Q('A map has a scale of 1 : 20 000. A park has an area of 15 cm<sup>2</sup> on the map. Find the actual area of the park in km<sup>2</sup>.', [part('', '', 3, 22, B + ' km<sup>2</sup>', '0.6 km<sup>2</sup>', '1 cm : 0.2 km [M1]; 1 cm<sup>2</sup> : 0.04 km<sup>2</sup> [M1]; 15 × 0.04')]),
Q('A solid metal cone has a base radius of 6 cm and a height of 8 cm.', [
  part('(a)', 'Calculate the volume of the cone.', 2, 14, B + ' cm<sup>3</sup>', '302 cm<sup>3</sup>', fr(1, 3) + 'π(36)(8) = 96π [M1]'),
  part('(b)', 'Find the slant height of the cone.', 1, 10, B + ' cm', '10 cm', sq('6<sup>2</sup> + 8<sup>2</sup>')),
  part('(c)', 'Calculate the curved surface area of the cone.', 2, 12, B + ' cm<sup>2</sup>', '188 cm<sup>2</sup>', 'π(6)(10) = 60π [M1]'),
  part('(d)', 'The cone is melted down and made into small spheres of radius 1.5 cm. Find the greatest number of spheres that can be made.', 2, 16, B, '21', 'Each sphere ' + fr(4, 3) + 'π(1.5)<sup>3</sup> = 4.5π [M1]; 96π ÷ 4.5π = 21.3')], F.cone('6 cm', '8 cm')),
Q('A spinner has 8 equal sections numbered 1 to 8. It is spun once. Find the probability that it lands on', [
  part('(a)', 'an even number,', 1, 4, B, fr(1, 2), ''), part('(b)', 'a multiple of 3,', 1, 6, B, fr(1, 4), '3 and 6'), part('(c)', 'the number 9,', 1, 4, B, '0', ''), part('(d)', 'a number less than 9.', 1, 4, B, '1', '')]),
Q('The stem-and-leaf diagram shows the heights, in cm, of 15 plants.<table class="vt" style="margin-top:6px"><tr><td><b>Stem</b></td><td style="text-align:left"><b>Leaf</b></td></tr><tr><td>1</td><td style="text-align:left">2 &nbsp;5 &nbsp;8</td></tr><tr><td>2</td><td style="text-align:left">0 &nbsp;3 &nbsp;3 &nbsp;3 &nbsp;7 &nbsp;9</td></tr><tr><td>3</td><td style="text-align:left">1 &nbsp;4 &nbsp;6</td></tr><tr><td>4</td><td style="text-align:left">0 &nbsp;2 &nbsp;5</td></tr></table><span style="font-size:.9em">Key: 1 | 2 means 12 cm</span>', [
  part('(a)', 'How many plants are taller than 30 cm?', 1, 4, B, '6', ''),
  part('(b)', 'Write down the mode.', 1, 4, B + ' cm', '23 cm', ''),
  part('(c)', 'Find the median height.', 1, 6, B + ' cm', '27 cm', '8th value'),
  part('(d)', 'Calculate the mean height.', 2, 14, B + ' cm', '27.9 cm', 'Total 418 [M1]; 418 ÷ 15 = 27.86…'),
  part('(e)', 'What percentage of the plants are shorter than 20 cm?', 1, 8, B + ' %', '20%', fr(3, 15) + ' × 100%'),
  part('(f)', 'A plant is chosen at random. Find the probability that its height is at least 20 cm but less than 30 cm.', 2, 10, B, fr(2, 5), '6 plants [M1]; ' + fr(6, 15))]),
]
# ============================ G1 PAPER 1 ============================
G1P1 = [
Q('Write the ratio 450 g : 1.2 kg in its simplest form.', [part('', '', 2, 12, B + ' : ' + B, '3 : 8', '450 : 1200 [M1]')]),
Q('A recipe for 4 people uses 300 g of flour. How much flour is needed for 10 people?', [part('', '', 2, 12, B + ' g', '750 g', '300 ÷ 4 = 75 g per person [M1]')]),
Q('A car travels 180 km in 2 hours 15 minutes.', [part('(a)', 'Find its average speed.', 2, 12, B + ' km/h', '80 km/h', '180 ÷ 2.25 [M1]'), part('(b)', 'At this speed, how long does it take to travel 100 km? Give your answer in hours and minutes.', 1, 8, B + ' h ' + B + ' min', '1 h 15 min', '100 ÷ 80 = 1.25 h')]),
Q('Convert 72 km/h to m/s.', [part('', '', 2, 12, B + ' m/s', '20 m/s', '72 000 m ÷ 3600 s [M1]')]),
Q('A shop buys a pair of shoes for $60 and sells it for $75. Find the percentage profit.', [part('', '', 2, 12, B + ' %', '25%', fr(15, 60) + ' × 100% [M1]')]),
Q('A jacket costs $120. It is sold at a 30% discount. Find the sale price.', [part('', '', 2, 12, '$ ' + B, '$84', '0.7 × 120 [M1]')]),
Q('Mrs Lee puts $2000 in a bank that pays 3% simple interest per year.', [part('(a)', 'Find the interest she earns in 4 years.', 2, 12, '$ ' + B, '$240', fr('2000 × 3 × 4', 100) + ' [M1]')]),
Q('A meal costs $45 before GST. GST of 9% is added. Find the total cost.', [part('', '', 2, 12, '$ ' + B, '$49.05', '45 × 1.09 [M1]')]),
Q('Expand and simplify &nbsp;3(' + X + ' + 4) + 2(' + X + ' − 1).', [part('', '', 2, 12, B, '5' + X + ' + 10', '3' + X + ' + 12 + 2' + X + ' − 2 [M1]')]),
Q('Solve &nbsp;5' + X + ' − 8 = 2' + X + ' + 7.', [part('', '', 2, 12, X + ' = ' + B, X + ' = 5', '3' + X + ' = 15 [M1]')]),
Q('Solve &nbsp;' + fr(X, 4) + ' + 3 = 7.', [part('', '', 2, 12, X + ' = ' + B, X + ' = 16', fr(X, 4) + ' = 4 [M1]')]),
Q('The perimeter of a rectangle is given by <i>P</i> = 2<i>l</i> + 2<i>b</i>.', [part('(a)', 'Find <i>P</i> when <i>l</i> = 8 and <i>b</i> = 5.', 1, 6, B, '26', ''), part('(b)', 'Find <i>b</i> when <i>P</i> = 30 and <i>l</i> = 9.', 2, 12, '<i>b</i> = ' + B, '<i>b</i> = 6', '30 = 18 + 2<i>b</i> [M1]')]),
Q('The point (3, <i>k</i>) lies on the line ' + Y + ' = 2' + X + ' − 1. Find the value of <i>k</i>.', [part('', '', 2, 10, '<i>k</i> = ' + B, '<i>k</i> = 5', '2(3) − 1 [M1]')]),
Q('', [part('(a)', 'Find the sum of the interior angles of a hexagon.', 1, 8, B + ' °', '720°', '(6 − 2) × 180°'), part('(b)', 'Find the size of each interior angle of a regular hexagon.', 1, 6, B + ' °', '120°', '720 ÷ 6')]),
Q('In the diagram, <i>AB</i> is parallel to <i>CD</i> and ∠<i>EPB</i> = 105°. Find the values of ' + X + ' and ' + Y + '.', [
  part('(a)', '', 1, 8, X + ' = ' + B, X + ' = 75', '180 − 105 (angles on a straight line)'),
  part('(b)', '', 2, 10, Y + ' = ' + B, Y + ' = 105', X + ' + ' + Y + ' = 180 (interior angles) [M1]')], F.parallel_transversal().replace('118°', '105°')),
Q('A circle has a diameter of 20 cm. Find', [part('(a)', 'its circumference,', 1, 8, B + ' cm', '62.8 cm', 'π × 20'), part('(b)', 'its area.', 1, 8, B + ' cm<sup>2</sup>', '314 cm<sup>2</sup>', 'π × 10<sup>2</sup>')]),
Q('The diagram shows a quarter circle of radius 8 cm. Find', [part('(a)', 'its area,', 2, 12, B + ' cm<sup>2</sup>', '50.3 cm<sup>2</sup>', '¼ × π × 64 = 16π [M1]'), part('(b)', 'its perimeter.', 2, 12, B + ' cm', '28.6 cm', '¼ × 2π × 8 + 8 + 8 = 4π + 16 [M1]')], F.quarter_circle('8 cm')),
Q('A cylinder has a radius of 4 cm and a height of 10 cm. Find its volume.', [part('', '', 2, 12, B + ' cm<sup>3</sup>', '503 cm<sup>3</sup>', 'π × 4<sup>2</sup> × 10 = 160π [M1]')]),
Q('A prism has a triangular cross-section with base 6 cm and height 4 cm. The prism is 15 cm long. Find its volume.', [part('', '', 2, 12, B + ' cm<sup>3</sup>', '180 cm<sup>3</sup>', '½ × 6 × 4 = 12 cm<sup>2</sup> [M1]; 12 × 15')]),
Q('The mean of five numbers is 12. Four of the numbers are 10, 14, 9 and 15. Find the fifth number.', [part('', '', 2, 12, B, '12', '5 × 12 = 60 [M1]; 60 − 48')]),
Q('The bar chart shows the favourite sports of a class.', [part('(a)', 'How many students are in the class?', 1, 4, B, '36', '12 + 8 + 6 + 10'),
  part('(b)', 'What fraction of the class chose badminton? Give your answer in its simplest form.', 1, 6, B, fr(2, 9), fr(8, 36)),
  part('(c)', 'What percentage of the class chose swimming?', 1, 6, B + ' %', '16.7%', fr(6, 36) + ' × 100%')],
  F.bar_chart(['Football', 'Badminton', 'Swimming', 'Basketball'], [12, 8, 6, 10], 14, 2, 'Number of students', 'Sport', minor=1)),
Q('A tap fills 12 litres of water in 3 minutes. How long does it take to fill 50 litres?', [part('', '', 2, 10, B + ' minutes', '12.5 minutes', '12 ÷ 3 = 4 litres per minute [M1]; 50 ÷ 4')]),
]
# ============================ G1 PAPER 2 ============================
G1P2 = [
Q('Ahmad, Ben and Chen share $360 in the ratio 2 : 3 : 4.', [part('(a)', 'How much does Chen get?', 2, 12, '$ ' + B, '$160', '360 ÷ 9 = 40 [M1]; 4 × 40'), part('(b)', 'What fraction of the money does Ahmad get?', 1, 6, B, fr(2, 9), '')]),
Q('A bus leaves at 07 50 and arrives at 09 05. It travels 60 km.', [part('(a)', 'How long is the journey?', 1, 6, B + ' h ' + B + ' min', '1 h 15 min', ''),
  part('(b)', 'Find the average speed of the bus.', 2, 12, B + ' km/h', '48 km/h', '60 ÷ 1.25 [M1]'),
  part('(c)', 'If the bus travelled at 60 km/h instead, how many minutes earlier would it arrive?', 1, 8, B + ' min', '15 min', 'It would take 1 hour')]),
Q('A phone costs $900.', [part('(a)', 'If Mei pays in cash, she gets a 5% discount. How much does she pay?', 1, 8, '$ ' + B, '$855', '0.95 × 900'),
  part('(b)', 'If she pays by instalments, she pays $100 first and then $72 a month for 12 months. Find the total amount she pays.', 2, 12, '$ ' + B, '$964', '12 × 72 = 864 [M1]; 100 + 864')]),
Q('Mr Tan bought a used car for $45 000 and sold it for $38 700. Find his percentage loss.', [part('', '', 2, 12, B + ' %', '14%', fr(6300, '45 000') + ' × 100% [M1]')]),
Q('', [part('(a)', 'Simplify &nbsp;4(2<i>a</i> − 3) − 5<i>a</i>.', 2, 12, B, '3<i>a</i> − 12', '8<i>a</i> − 12 − 5<i>a</i> [M1]'), part('(b)', 'Hence solve &nbsp;4(2<i>a</i> − 3) − 5<i>a</i> = 9.', 2, 12, '<i>a</i> = ' + B, '<i>a</i> = 7', '3<i>a</i> − 12 = 9 → 3<i>a</i> = 21 [M1]')]),
Q('Answer the whole of this question on the grid provided.<br>The table shows some values of ' + X + ' and ' + Y + ' for &nbsp;' + Y + ' = 3' + X + ' − 2.<table class="vt"><tr><td>' + X + '</td><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><td>' + Y + '</td><td>−2</td><td><i>p</i></td><td>4</td><td>7</td></tr></table>', [
  part('(a)', 'Find the value of <i>p</i>.', 1, 6, '<i>p</i> = ' + B, '<i>p</i> = 1', ''),
  part('(b)', 'Using 2 cm for 1 unit on the ' + X + '-axis and 1 cm for 1 unit on the ' + Y + '-axis, draw the graph of ' + Y + ' = 3' + X + ' − 2 for 0 ≤ ' + X + ' ≤ 3.', 2, 0, None, 'Straight line through (0, −2) and (3, 7)', 'Points plotted [P1]; ruled line [L1]'),
  part('(c)', 'Use your graph to find ' + X + ' when ' + Y + ' = 5.5.', 1, 4, X + ' = ' + B, X + ' = 2.5', 'Accept 2.4 to 2.6')],
  F.line_on_grid(0, 3, -3, 8, 20, 10, None, None, ''), F.line_on_grid(0, 3, -3, 8, 20, 10, (0, -2), (3, 7), 'y = 3x − 2'), 1),
Q('Each exterior angle of a regular polygon is 40°.', [part('(a)', 'How many sides does the polygon have?', 2, 10, B, '9', '360 ÷ 40 [M1]'), part('(b)', 'Find the sum of its interior angles.', 1, 8, B + ' °', '1260°', '(9 − 2) × 180')]),
Q('A rectangular garden measures 12 m by 8 m. It has a circular pond of radius 2 m. The rest of the garden is grass.', [
  part('(a)', 'Find the area of the pond.', 1, 8, B + ' m<sup>2</sup>', '12.6 m<sup>2</sup>', 'π × 2<sup>2</sup> = 12.566…'),
  part('(b)', 'Find the area of grass.', 2, 10, B + ' m<sup>2</sup>', '83.4 m<sup>2</sup>', '96 − 12.566 [M1]'),
  part('(c)', 'One packet of grass seed covers 10 m<sup>2</sup> and costs $4.50. Find the cost of buying enough packets to cover the grass.', 2, 14, '$ ' + B, '$40.50', '83.4 ÷ 10 = 8.34 → 9 packets [M1]; 9 × 4.50')]),
Q('A cylindrical water tank has a radius of 50 cm and a height of 120 cm.', [
  part('(a)', 'Find the volume of the tank in cm<sup>3</sup>.', 2, 12, B + ' cm<sup>3</sup>', '942 000 cm<sup>3</sup>', 'π × 50<sup>2</sup> × 120 = 300 000π [M1] = 942 477.8'),
  part('(b)', 'Write your answer to (a) in litres.', 1, 6, B + ' litres', '942 litres', '÷ 1000'),
  part('(c)', 'The tank is ' + fr(3, 4) + ' full. A family uses 15 litres of this water each day. For how many full days will the water last?', 2, 14, B + ' days', '47 days', '0.75 × 942.48 = 706.9 litres [M1]; 706.9 ÷ 15 = 47.1'),
  part('(d)', 'The curved surface of the tank is to be painted. Find its area in m<sup>2</sup>.', 2, 14, B + ' m<sup>2</sup>', '3.77 m<sup>2</sup>', '2 × π × 50 × 120 = 37 699 cm<sup>2</sup> [M1]; ÷ 10 000')], F.cylinder('50 cm', '120 cm')),
Q('The line graph shows the temperature at a school, recorded every 2 hours.', [
  part('(a)', 'What was the highest temperature, and at what time was it recorded?', 1, 6, B + ' °C at ' + B, '33 °C at 14 00', ''),
  part('(b)', 'Find the rise in temperature from 08 00 to 14 00.', 1, 6, B + ' °C', '7 °C', '33 − 26'),
  part('(c)', 'Find the mean of the six temperatures.', 2, 12, B + ' °C', '29.8 °C', '(26 + 28 + 31 + 33 + 32 + 29) ÷ 6 = 179 ÷ 6 [M1]'),
  part('(d)', 'Between which two times did the temperature rise the most?', 1, 6, B + ' and ' + B, '10 00 and 12 00', 'Rise of 3 °C')],
  F.line_graph(['08 00', '10 00', '12 00', '14 00', '16 00', '18 00'], [26, 28, 31, 33, 32, 29], 24, 34, 2, 'Temperature (°C)', 'Time')),
Q('The pie chart shows how a family spends its monthly budget of $1800.', [
  part('(a)', 'Find the value of ' + X + '.', 1, 6, X + ' = ' + B, X + ' = 50', '360 − 150 − 90 − 40 − 30'),
  part('(b)', 'How much is spent on food?', 1, 8, '$ ' + B, '$450', fr(90, 360) + ' × 1800'),
  part('(c)', 'How much is saved each month?', 1, 8, '$ ' + B, '$250', fr(50, 360) + ' × 1800'),
  part('(d)', 'What percentage of the budget is spent on rent?', 1, 8, B + ' %', '41.7%', fr(150, 360) + ' × 100%')],
  F.pie([('Rent', 150, '150°'), ('Food', 90, '90°'), ('Transport', 40, '40°'), ('Savings', 50, 'x°'), ('Others', 30, '30°')])),
Q('A family wants to rent a car for 2 days and expects to drive 250 km.<table class="plans"><tr><th>Company P</th><td>$80 per day, plus $0.20 per km</td></tr><tr><th>Company Q</th><td>$60 per day, plus $0.35 per km</td></tr></table>', [
  part('(a)', 'Find the cost with Company P.', 2, 12, '$ ' + B, '$210', '2 × 80 + 250 × 0.20 = 160 + 50 [M1]'),
  part('(b)', 'Find the cost with Company Q.', 2, 12, '$ ' + B, '$207.50', '2 × 60 + 250 × 0.35 = 120 + 87.50 [M1]'),
  part('(c)', 'Which company is cheaper, and by how much?', 1, 6, B + ' by $ ' + B, 'Company Q by $2.50', ''),
  part('(d)', 'If the family drives 400 km instead, which company is cheaper? Show your working.', 1, 12, None, 'Company P', 'P: 160 + 80 = $240; Q: 120 + 140 = $260')]),
]
FMT = 'recent school end-of-year exams (two papers, 50 marks each, 1 h 15 min)'
D = '1 hour 15 minutes'
SETS = [mset(2, 'G3', [('Paper 1', D, G3P1), ('Paper 2', D, G3P2)], fmt=FMT),
        mset(2, 'G2', [('Paper 1', D, G2P1), ('Paper 2', D, G2P2)], fmt=FMT),
        mset(2, 'G1', [('Paper 1', D, G1P1), ('Paper 2', D, G1P2)], acc=False, fmt=FMT)]

# topics per question (label, notes slug; "set:slug" for another notes set) and website sample questions
S1 = 'sec-1-e-maths:'
TOPICS = {
'sec-2-g3-maths': [[('Direct proportion', 'direct-inverse-proportion'), ('Inverse proportion', 'direct-inverse-proportion'), ('Expanding quadratic expressions', 'expansion-factorisation'), ('Factorisation', 'expansion-factorisation'), ('Algebraic identities', 'expansion-factorisation'), ('Simplifying algebraic fractions', 'algebraic-fractions-formulae'), ('Changing the subject of a formula', 'algebraic-fractions-formulae'), ('Simultaneous linear equations', 'simultaneous-equations'), ('Quadratic equations by factorisation', 'quadratic-equations-graphs'), ('Linear inequalities', 'linear-inequalities'), ("Pythagoras' theorem", 'pythagoras-theorem'), ('Trigonometric ratios', 'trigonometric-ratios'), ('Similar triangles', 'congruence-similarity'), ('Map scales and area', 'congruence-similarity'), ('Volume and surface area of a cone', 'pyramids-cones-spheres'), ('Surface area of a hemisphere', 'pyramids-cones-spheres'), ('Probability of single events', 'probability'), ('Mean, median and mode', 'statistics-averages'), ('Gradient and equation of a line', S1 + 'linear-graphs-gradient'), ('Congruent triangles', 'congruence-similarity')],
  [('Factorisation and quadratic equations', 'expansion-factorisation'), ('Algebraic fractions and formulae', 'algebraic-fractions-formulae'), ('Simultaneous equations word problem', 'simultaneous-equations'), ('Graph of a quadratic function', 'quadratic-equations-graphs'), ("Pythagoras' theorem and trigonometry", 'trigonometric-ratios'), ('Scale drawings and similar triangles', 'congruence-similarity'), ('Composite solid: cone and hemisphere', 'pyramids-cones-spheres'), ('Real-life problem: stem-and-leaf, averages and probability', 'statistics-averages')]],
'sec-2-g2-maths': [[('Direct proportion', 'direct-inverse-proportion'), ('Inverse proportion', 'direct-inverse-proportion'), ('Expanding brackets', 'expansion-factorisation'), ('Factorisation', 'expansion-factorisation'), ('Changing the subject of a formula', 'algebraic-fractions-formulae'), ('Substituting into a formula', 'algebraic-fractions-formulae'), ('Simultaneous equations by elimination', 'simultaneous-equations'), ('Simultaneous equations by substitution', 'simultaneous-equations'), ('Linear inequalities', 'linear-inequalities'), ('Linear inequalities with brackets', 'linear-inequalities'), ("Pythagoras' theorem", 'pythagoras-theorem'), ("Pythagoras' theorem in context", 'pythagoras-theorem'), ("Converse of Pythagoras' theorem", 'pythagoras-theorem'), ('Map scales', 'congruence-similarity'), ('Volume of a pyramid', 'pyramids-cones-spheres'), ('Volume of a sphere', 'pyramids-cones-spheres'), ('Volume of a cone', 'pyramids-cones-spheres'), ('Probability with a die', 'probability'), ('Probability with letter cards', 'probability'), ('Mean, median and mode', 'statistics-averages'), ('Dot diagrams', 'statistics-averages'), ('Gradient and points on a line', S1 + 'linear-graphs-gradient')],
  [('Expansion and simplification', 'expansion-factorisation'), ('Factorising quadratic expressions', 'expansion-factorisation'), ('Inverse proportion in context', 'direct-inverse-proportion'), ('Simultaneous equations word problem', 'simultaneous-equations'), ('Linear inequalities in context', 'linear-inequalities'), ('Formulae and changing the subject', 'algebraic-fractions-formulae'), ("Pythagoras' theorem", 'pythagoras-theorem'), ('Map scale and area', 'congruence-similarity'), ('Cone and spheres: volume and surface area', 'pyramids-cones-spheres'), ('Probability with a spinner', 'probability'), ('Stem-and-leaf diagram, averages and probability', 'statistics-averages')]],
'sec-2-g1-maths': [[('Ratio', S1 + 'ratio-rate-speed'), ('Proportion: scaling a recipe', S1 + 'ratio-rate-speed'), ('Average speed', S1 + 'ratio-rate-speed'), ('Converting units of speed', S1 + 'ratio-rate-speed'), ('Percentage profit', S1 + 'percentage'), ('Discount', S1 + 'percentage'), ('Simple interest', S1 + 'percentage'), ('GST', S1 + 'percentage'), ('Expanding and simplifying', 'expansion-factorisation'), ('Linear equations', S1 + 'linear-equations'), ('Equations with fractions', S1 + 'linear-equations'), ('Formulae', 'algebraic-fractions-formulae'), ('Points on a straight line', S1 + 'linear-graphs-gradient'), ('Angles in polygons', S1 + 'angles-triangles-polygons'), ('Angles with parallel lines', S1 + 'angles-triangles-polygons'), ('Circumference and area of a circle', S1 + 'mensuration'), ('Quarter circle: area and perimeter', S1 + 'mensuration'), ('Volume of a cylinder', S1 + 'mensuration'), ('Volume of a prism', S1 + 'mensuration'), ('Mean', 'statistics-averages'), ('Bar charts', S1 + 'data-handling'), ('Rate', S1 + 'ratio-rate-speed')],
  [('Sharing in a ratio', S1 + 'ratio-rate-speed'), ('Time and average speed', S1 + 'ratio-rate-speed'), ('Discount and instalments', S1 + 'percentage'), ('Percentage loss', S1 + 'percentage'), ('Simplifying and solving equations', S1 + 'linear-equations'), ('Drawing a straight-line graph', S1 + 'linear-graphs-gradient'), ('Angles of regular polygons', S1 + 'angles-triangles-polygons'), ('Area of a garden with a pond', S1 + 'mensuration'), ('Cylindrical tank: volume and surface area', S1 + 'mensuration'), ('Line graph and mean', 'statistics-averages'), ('Pie charts', S1 + 'data-handling'), ('Real-life problem: comparing car rental costs', None)]],
}
SAMPLES = {'sec-2-g3-maths': [(0, 11), (0, 14), (1, 4)], 'sec-2-g2-maths': [(0, 7), (0, 20), (1, 8)], 'sec-2-g1-maths': [(0, 16), (1, 7), (1, 11)]}
