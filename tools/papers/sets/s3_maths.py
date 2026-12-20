from common import *
import figs as F, math
x2 = X + '<sup>2</sup>'; x3 = X + '<sup>3</sup>'
def sup(a, b): return f'{a}<sup>{b}</sup>'
deg = '°'
# ============================ G3 PAPER 1 (90 marks) ============================
G3P1 = [
Q('Calculate (2.4 × 10<sup>5</sup>) × (3 × 10<sup>−2</sup>), giving your answer in standard form.', [part('', '', 2, 12, B, '7.2 × 10<sup>3</sup>', '7.2 × 10<sup>3</sup> [B2]; 7200 seen [B1]')]),
Q('', [part('(a)', 'Simplify (2' + x3 + ')<sup>2</sup> × 3' + X + '<sup>−4</sup>.', 2, 12, B, '12' + x2, '4' + X + '<sup>6</sup> × 3' + X + '<sup>−4</sup> [M1]'), part('(b)', 'Evaluate 27<sup>2/3</sup>.', 1, 8, B, '9', '(∛27)<sup>2</sup>')]),
Q('Solve', [part('(a)', '2<sup>' + X + ' + 1</sup> = 32,', 2, 12, X + ' = ' + B, X + ' = 4', '2<sup>' + X + ' + 1</sup> = 2<sup>5</sup> [M1]'), part('(b)', '9<sup>' + X + '</sup> = ' + fr(1, 3) + '.', 1, 10, X + ' = ' + B, X + ' = −' + fr(1, 2), '3<sup>2' + X + '</sup> = 3<sup>−1</sup>')]),
Q('', [part('(a)', 'Write 0.000 457 in standard form.', 1, 6, B, '4.57 × 10<sup>−4</sup>', ''),
  part('(b)', 'Light travels at 3 × 10<sup>8</sup> m/s. How long does light take to travel 1.5 × 10<sup>11</sup> m?', 2, 12, B + ' s', '500 s', fr('1.5 × 10<sup>11</sup>', '3 × 10<sup>8</sup>') + ' = 0.5 × 10<sup>3</sup> [M1]')]),
Q('Solve the equation 2' + x2 + ' − 5' + X + ' − 4 = 0, giving your answers correct to 2 decimal places.', [part('', '', 3, 22, X + ' = ' + B + ' or ' + B, '3.14 or −0.64', X + ' = ' + fr('5 ± ' + sq('57'), 4) + ' [M1 formula, M1 discriminant 57]')]),
Q('', [part('(a)', 'Express ' + x2 + ' − 6' + X + ' + 11 in the form (' + X + ' − <i>a</i>)<sup>2</sup> + <i>b</i>.', 2, 12, B, '(' + X + ' − 3)<sup>2</sup> + 2', '(' + X + ' − 3)<sup>2</sup> − 9 + 11 [M1]'), part('(b)', 'Hence write down the minimum value of ' + x2 + ' − 6' + X + ' + 11.', 1, 4, B, '2', '')]),
Q('', [part('(a)', 'Solve the inequalities &nbsp;2' + X + ' − 3 &lt; ' + X + ' + 4 ≤ 3' + X + ' + 10.', 2, 16, B, '−3 ≤ ' + X + ' &lt; 7', X + ' &lt; 7 [B1]; ' + X + ' ≥ −3 [B1]'), part('(b)', 'Write down the largest prime number that satisfies the inequalities.', 1, 4, B, '5', '')]),
Q('The points <i>A</i> and <i>B</i> are (−2, 3) and (4, 11).', [part('(a)', 'Find the length of <i>AB</i>.', 1, 10, B + ' units', '10 units', sq('6<sup>2</sup> + 8<sup>2</sup>')),
  part('(b)', 'Find the gradient of <i>AB</i>.', 1, 8, B, fr(4, 3), fr(8, 6)), part('(c)', 'Find the equation of the line <i>AB</i>.', 2, 14, B, '3' + Y + ' = 4' + X + ' + 17', Y + ' − 3 = ' + fr(4, 3) + '(' + X + ' + 2) [M1]')]),
Q('A line has equation 2' + Y + ' = 3' + X + ' − 8.', [part('(a)', 'Write down its gradient.', 1, 4, B, fr(3, 2), ''),
  part('(b)', 'Write down the equation of the line parallel to it that passes through (0, 5).', 1, 6, B, Y + ' = ' + fr(3, 2) + X + ' + 5', ''),
  part('(c)', 'Determine whether the point (2, −1) lies on the line 2' + Y + ' = 3' + X + ' − 8.', 1, 8, None, 'Yes', '2(−1) = −2 and 3(2) − 8 = −2')]),
Q('In triangle <i>ABC</i>, <i>AB</i> = 8 cm, <i>AC</i> = 11 cm and ∠<i>BAC</i> = 64°.', [
  part('(a)', 'Find <i>BC</i>.', 2, 16, B + ' cm', '10.4 cm', '<i>BC</i><sup>2</sup> = 8<sup>2</sup> + 11<sup>2</sup> − 2(8)(11) cos 64° [M1] = 107.85'),
  part('(b)', 'Find the area of triangle <i>ABC</i>.', 2, 12, B + ' cm<sup>2</sup>', '39.5 cm<sup>2</sup>', '½(8)(11) sin 64° [M1]')],
  F.tri_gen(side_labels=[(0, 2, '11 cm', -18, 0), (0, 1, '8 cm', 0, 18)], ang_labels=[(0, '64°', 30, -8)])),
Q('In triangle <i>PQR</i>, ∠<i>QPR</i> = 48°, ∠<i>PQR</i> = 75° and <i>QR</i> = 9 cm. Find <i>PR</i>.', [part('', '', 3, 18, B + ' cm', '11.7 cm', fr('<i>PR</i>', 'sin 75°') + ' = ' + fr(9, 'sin 48°') + ' [M2]; 11.698')]),
Q('Given that sin ' + X + ' = 0.4 and 90° &lt; ' + X + ' &lt; 180°, find ' + X + '.', [part('', '', 2, 10, X + ' = ' + B + ' °', '156.4°', '180° − 23.58° [M1]')]),
Q('The diagram shows a sector <i>OAB</i> of a circle with centre <i>O</i> and radius 9 cm. ∠<i>AOB</i> = 1.2 radians.', [
  part('(a)', 'Find the length of the arc <i>AB</i>.', 1, 8, B + ' cm', '10.8 cm', '9 × 1.2'),
  part('(b)', 'Find the area of the sector.', 1, 8, B + ' cm<sup>2</sup>', '48.6 cm<sup>2</sup>', '½ × 9<sup>2</sup> × 1.2'),
  part('(c)', 'Find the perimeter of the sector.', 1, 6, B + ' cm', '28.8 cm', '10.8 + 9 + 9'),
  part('(d)', 'Convert 1.2 radians to degrees.', 1, 6, B + ' °', '68.8°', '1.2 × ' + fr(180, 'π'))], F.sector('9 cm', '1.2 rad')),
Q('<i>A</i>, <i>B</i>, <i>C</i> and <i>D</i> lie on a circle with centre <i>O</i>. <i>AB</i> is a diameter and ∠<i>CAB</i> = 34°. Find, giving reasons,', [
  part('(a)', '∠<i>ABC</i>,', 2, 12, B + ' °', '56°', '∠<i>ACB</i> = 90° (angle in a semicircle) [M1]; 180 − 90 − 34'),
  part('(b)', '∠<i>ADB</i>.', 2, 12, B + ' °', '90°', 'Angle in a semicircle [B2]')], F.circle_semi()),
Q('<i>PT</i> is a tangent to the circle with centre <i>O</i> at <i>T</i>. <i>OT</i> = 5 cm and <i>PT</i> = 12 cm.', [
  part('(a)', 'Explain why ∠<i>OTP</i> = 90°.', 1, 6, None, 'A tangent is perpendicular to the radius at the point of contact.', ''),
  part('(b)', 'Find <i>OP</i>.', 1, 8, B + ' cm', '13 cm', sq('5<sup>2</sup> + 12<sup>2</sup>')),
  part('(c)', 'Find ∠<i>TOP</i>.', 2, 10, B + ' °', '67.4°', 'tan ∠<i>TOP</i> = ' + fr(12, 5) + ' [M1]')], F.tangent_fig()),
Q('Two cylinders are geometrically similar. Their heights are 6 cm and 9 cm.', [
  part('(a)', 'Find the ratio of their total surface areas.', 1, 8, B + ' : ' + B, '4 : 9', '(6 : 9)<sup>2</sup>'),
  part('(b)', 'The volume of the smaller cylinder is 120 cm<sup>3</sup>. Find the volume of the larger cylinder.', 2, 12, B + ' cm<sup>3</sup>', '405 cm<sup>3</sup>', '120 × (' + fr(9, 6) + ')<sup>3</sup> [M1]'),
  part('(c)', 'A map is drawn to a scale of 1 : 25 000. A park has an area of 8 cm<sup>2</sup> on the map. Find its actual area in km<sup>2</sup>.', 1, 10, B + ' km<sup>2</sup>', '0.5 km<sup>2</sup>', '1 cm<sup>2</sup> represents 0.0625 km<sup>2</sup>')]),
Q('ξ = {integers <i>x</i> : 1 ≤ <i>x</i> ≤ 12}, <i>A</i> = {multiples of 3} and <i>B</i> = {factors of 12}.', [
  part('(a)', 'List the elements of <i>A</i> ∩ <i>B</i>.', 1, 6, B, '{3, 6, 12}', ''),
  part('(b)', 'Find <i>n</i>(<i>A</i> ∪ <i>B</i>).', 1, 8, B, '7', '{1, 2, 3, 4, 6, 9, 12}'),
  part('(c)', 'List the elements of <i>A</i>′ ∩ <i>B</i>.', 1, 6, B, '{1, 2, 4}', '')]),
Q('The graph of ' + Y + ' = ' + fr('<i>k</i>', X) + ' passes through the point (2, 6).', [
  part('(a)', 'Find the value of <i>k</i>.', 1, 6, '<i>k</i> = ' + B, '<i>k</i> = 12', ''),
  part('(b)', 'Find ' + Y + ' when ' + X + ' = −3.', 1, 6, Y + ' = ' + B, Y + ' = −4', '')]),
Q('Town <i>B</i> is 40 km from town <i>A</i> on a bearing of 065°.', [
  part('(a)', 'Find the bearing of <i>A</i> from <i>B</i>.', 1, 6, B + ' °', '245°', '065° + 180°'),
  part('(b)', 'How far east of <i>A</i> is <i>B</i>?', 2, 12, B + ' km', '36.3 km', '40 sin 65° [M1]')]),
Q('$5000 is invested at 2.5% per year compound interest, compounded yearly.', [
  part('(a)', 'Find the value of the investment after 3 years.', 2, 12, '$ ' + B, '$5384.45', '5000 × 1.025<sup>3</sup> [M1]'),
  part('(b)', 'Find the interest earned.', 1, 4, '$ ' + B, '$384.45', '')]),
Q('The table shows the time taken, <i>t</i> minutes, by 20 students to finish a task.<table class="vt"><tr><td>Time (<i>t</i> min)</td><td>0 &lt; <i>t</i> ≤ 10</td><td>10 &lt; <i>t</i> ≤ 20</td><td>20 &lt; <i>t</i> ≤ 30</td><td>30 &lt; <i>t</i> ≤ 40</td></tr><tr><td>Frequency</td><td>4</td><td>9</td><td>5</td><td>2</td></tr></table>', [
  part('(a)', 'Calculate an estimate of the mean time.', 2, 14, B + ' min', '17.5 min', '(4 × 5 + 9 × 15 + 5 × 25 + 2 × 35) ÷ 20 = 350 ÷ 20 [M1]'),
  part('(b)', 'Write down the modal class.', 1, 4, B, '10 &lt; <i>t</i> ≤ 20', '')]),
Q('', [part('(a)', 'Solve &nbsp;' + fr(3, X + ' − 1') + ' − ' + fr(2, X + ' + 2') + ' = 1, giving your answers correct to 2 decimal places.', 3, 26, X + ' = ' + B + ' or ' + B, X + ' = 3.16 or −3.16', '3(' + X + ' + 2) − 2(' + X + ' − 1) = (' + X + ' − 1)(' + X + ' + 2) [M1]; ' + X + ' + 8 = ' + x2 + ' + ' + X + ' − 2 [M1]; ' + x2 + ' = 10'),
  part('(b)', 'Simplify &nbsp;' + fr(x2 + ' − 4', '2' + x2 + ' + ' + X + ' − 6') + '.', 2, 16, B, fr(X + ' − 2', '2' + X + ' − 3'), fr('(' + X + ' − 2)(' + X + ' + 2)', '(2' + X + ' − 3)(' + X + ' + 2)') + ' [M1]')]),
Q('', [part('(a)', 'The mass of a solid metal sphere is directly proportional to the cube of its radius. If the radius is doubled, by what factor does the mass increase?', 1, 8, B, '8', '2<sup>3</sup>'),
  part('(b)', 'Make <i>L</i> the subject of the formula &nbsp;<i>T</i> = 2π' + sq(fr('<i>L</i>', '<i>g</i>')) + '.', 3, 20, '<i>L</i> = ' + B, '<i>L</i> = ' + fr('<i>gT</i><sup>2</sup>', '4π<sup>2</sup>'), fr('<i>T</i>', '2π') + ' = ' + sq(fr('<i>L</i>', '<i>g</i>')) + ' [M1]; square both sides [M1]')]),
Q('The curve ' + Y + ' = −' + x2 + ' + 4' + X + ' + 5 is given.', [
  part('(a)', 'Find the ' + X + '-coordinates of the points where the curve meets the ' + X + '-axis.', 2, 14, B + ' and ' + B, '−1 and 5', '−(' + X + ' − 5)(' + X + ' + 1) = 0 [M1]'),
  part('(b)', 'Express −' + x2 + ' + 4' + X + ' + 5 in the form −(' + X + ' − <i>h</i>)<sup>2</sup> + <i>k</i>.', 2, 14, B, '−(' + X + ' − 2)<sup>2</sup> + 9', '−[(' + X + ' − 2)<sup>2</sup> − 4] + 5 [M1]'),
  part('(c)', 'Write down the coordinates of the turning point and state whether it is a maximum or a minimum.', 1, 6, '( ' + B + ' , ' + B + ' ), ' + B, '(2, 9), maximum', '')]),
Q('<i>TA</i> and <i>TB</i> are tangents to the circle with centre <i>O</i>. ∠<i>ATB</i> = 50° and <i>C</i> lies on the major arc <i>AB</i>. Find, giving reasons,', [
  part('(a)', '∠<i>AOB</i>,', 2, 12, B + ' °', '130°', '∠<i>OAT</i> = ∠<i>OBT</i> = 90° (tangent ⊥ radius) [M1]; 360 − 90 − 90 − 50'),
  part('(b)', '∠<i>ACB</i>,', 2, 10, B + ' °', '65°', 'Angle at centre = 2 × angle at circumference [M1]'),
  part('(c)', 'Name the type of triangle <i>TAB</i>, giving a reason.', 1, 6, B, 'Isosceles', 'Tangents from an external point are equal: <i>TA</i> = <i>TB</i>')], F.two_tangents()),
Q('A solid metal sphere of radius 6 cm is melted and recast into small solid cones of radius 3 cm and height 4 cm.', [
  part('(a)', 'Find the number of cones that can be made.', 3, 20, B, '24', 'Sphere ' + fr(4, 3) + 'π(6)<sup>3</sup> = 288π [M1]; cone ' + fr(1, 3) + 'π(9)(4) = 12π [M1]'),
  part('(b)', 'Find the surface area of the sphere.', 2, 10, B + ' cm<sup>2</sup>', '452 cm<sup>2</sup>', '4π(6)<sup>2</sup> = 144π [M1]')]),
]
# ============================ G3 PAPER 2 (90 marks) ============================
cub = lambda x: x**3 - 4*x + 1
G3P2 = [
Q('', [part('(a)', 'Solve (' + X + ' + 2)(' + X + ' − 3) = 2' + X + ' + 1, giving your answers correct to 2 decimal places.', 3, 24, X + ' = ' + B + ' or ' + B, '4.54 or −1.54', x2 + ' − 3' + X + ' − 7 = 0 [M1]; ' + fr('3 ± ' + sq('37'), 2) + ' [M1]'),
  part('(b)', 'A rectangle has length (' + X + ' + 4) cm and width (' + X + ' − 1) cm. Its area is 50 cm<sup>2</sup>.<br>(i) Show that ' + x2 + ' + 3' + X + ' − 54 = 0.<br>(ii) Solve the equation and find the perimeter of the rectangle.', 5, 34, '(ii) ' + X + ' = ' + B + ', perimeter ' + B + ' cm', X + ' = 6; perimeter 30 cm', '(i) ' + x2 + ' + 3' + X + ' − 4 = 50 [B1] (ii) (' + X + ' + 9)(' + X + ' − 6) = 0 [M1]; ' + X + ' = 6, reject −9 [A1]; 2(10 + 5) = 30 [M1 A1]')]),
Q('The points <i>A</i>, <i>B</i> and <i>C</i> are (1, 2), (7, 4) and (5, 10).', [
  part('(a)', 'Find the gradient of <i>AB</i>.', 1, 8, B, fr(1, 3), ''),
  part('(b)', 'Find the equation of the line through <i>C</i> parallel to <i>AB</i>.', 2, 14, B, '3' + Y + ' = ' + X + ' + 25', Y + ' − 10 = ' + fr(1, 3) + '(' + X + ' − 5) [M1]'),
  part('(c)', 'Show that triangle <i>ABC</i> is a right-angled triangle.', 3, 22, None, 'Right angle at B', '<i>AB</i><sup>2</sup> = 40, <i>BC</i><sup>2</sup> = 40 [M1], <i>AC</i><sup>2</sup> = 80 [M1]; 40 + 40 = 80, so by the converse of Pythagoras’ theorem ∠<i>ABC</i> = 90° [A1]'),
  part('(d)', 'Find the area of triangle <i>ABC</i>.', 2, 10, B + ' units<sup>2</sup>', '20 units<sup>2</sup>', '½ × ' + sq('40') + ' × ' + sq('40') + ' [M1]'),
  part('(e)', 'Find the coordinates of the point <i>D</i> such that <i>ABCD</i> is a square.', 1, 8, '( ' + B + ' , ' + B + ' )', '(−1, 8)', '<i>D</i> = <i>A</i> + (<i>C</i> − <i>B</i>)')]),
Q('<i>A</i>, <i>B</i> and <i>C</i> are three points on level ground. <i>B</i> is 120 m from <i>A</i> on a bearing of 070°. <i>C</i> is 85 m from <i>B</i> on a bearing of 160°.', [
  part('(a)', 'Show that ∠<i>ABC</i> = 90°.', 2, 12, None, '∠ABC = 250° − 160° = 90°', 'Bearing of <i>A</i> from <i>B</i> is 250° [M1]'),
  part('(b)', 'Find <i>AC</i>.', 2, 12, B + ' m', '147 m', sq('120<sup>2</sup> + 85<sup>2</sup>') + ' [M1]'),
  part('(c)', 'Find the bearing of <i>C</i> from <i>A</i>.', 2, 14, B + ' °', '105.3°', '∠<i>BAC</i> = tan<sup>−1</sup>(' + fr(85, 120) + ') = 35.3° [M1]; 070° + 35.3°'),
  part('(d)', 'A vertical mast of height 30 m stands at <i>C</i>. Find the angle of elevation of the top of the mast from <i>A</i>.', 2, 12, B + ' °', '11.5°', 'tan<sup>−1</sup>(' + fr(30, '147.05') + ') [M1]'),
  part('(e)', 'Find the area of triangle <i>ABC</i>.', 2, 8, B + ' m<sup>2</sup>', '5100 m<sup>2</sup>', '½ × 120 × 85')], F.bearings_fig()),
Q('A circle has centre <i>O</i> and radius 10 cm. <i>AB</i> is a chord of length 16 cm.', [
  part('(a)', 'Find the perpendicular distance from <i>O</i> to <i>AB</i>.', 2, 12, B + ' cm', '6 cm', sq('10<sup>2</sup> − 8<sup>2</sup>') + ' (perpendicular from centre bisects chord) [M1]'),
  part('(b)', 'Show that ∠<i>AOB</i> = 1.855 radians, correct to 3 decimal places.', 2, 12, None, '2 sin<sup>−1</sup>(0.8) = 1.8546', 'sin ½∠<i>AOB</i> = ' + fr(8, 10) + ' [M1]'),
  part('(c)', 'Find the length of the minor arc <i>AB</i>.', 2, 10, B + ' cm', '18.5 cm', '10 × 1.855'),
  part('(d)', 'Find the area of the minor segment cut off by <i>AB</i>.', 3, 18, B + ' cm<sup>2</sup>', '44.7 cm<sup>2</sup>', 'Sector ½(100)(1.855) = 92.73 [M1]; triangle ½(16)(6) = 48 [M1]; 92.73 − 48')]),
Q('Answer the whole of this question on the grid provided.<br>The table shows some values of ' + X + ' and ' + Y + ' for &nbsp;' + Y + ' = ' + x3 + ' − 4' + X + ' + 1.<table class="vt"><tr><td>' + X + '</td><td>−2.5</td><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>2.5</td></tr><tr><td>' + Y + '</td><td><i>p</i></td><td>1</td><td>4</td><td>1</td><td><i>q</i></td><td>1</td><td>6.6</td></tr></table>', [
  part('(a)', 'Find <i>p</i> and <i>q</i>, giving <i>p</i> correct to 1 decimal place.', 1, 8, '<i>p</i> = ' + B + ', <i>q</i> = ' + B, '<i>p</i> = −4.6, <i>q</i> = −2', ''),
  part('(b)', 'Using 2 cm to 1 unit on the ' + X + '-axis and 1 cm to 1 unit on the ' + Y + '-axis, draw the graph of ' + Y + ' = ' + x3 + ' − 4' + X + ' + 1 for −2.5 ≤ ' + X + ' ≤ 2.5.', 3, 0, None, 'Smooth cubic curve through all points', 'P2 all points, C1 smooth curve'),
  part('(c)', 'Use your graph to solve ' + x3 + ' − 4' + X + ' + 1 = 0.', 2, 4, X + ' = ' + B + ', ' + B + ', ' + B, '−2.1, 0.25, 1.9', 'Accept ±0.1'),
  part('(d)', 'By drawing a suitable straight line, solve ' + x3 + ' − 5' + X + ' + 2 = 0.', 3, 6, X + ' = ' + B + ', ' + B + ', ' + B, '−2.4, 0.4, 2', 'Line ' + Y + ' = ' + X + ' − 1 [M1] drawn [B1]; solutions [A1]')],
  F.curve_grid(-3, 3, -5, 7, 20, 10), F.curve_grid(-3, 3, -5, 7, 20, 10, cub, 'y = x³ − 4x + 1'), 1),
Q('', [part('(a)', 'Two bottles are geometrically similar. Their heights are 15 cm and 25 cm. The smaller bottle holds 540 ml. Find the capacity of the larger bottle.', 2, 14, B + ' ml', '2500 ml', '540 × (' + fr(25, 15) + ')<sup>3</sup> [M1]'),
  part('(b)', 'The surface area of the larger bottle is 900 cm<sup>2</sup>. Find the surface area of the smaller bottle.', 2, 12, B + ' cm<sup>2</sup>', '324 cm<sup>2</sup>', '900 × (' + fr(15, 25) + ')<sup>2</sup> [M1]'),
  part('(c)', 'In triangle <i>ABC</i>, <i>D</i> lies on <i>AB</i> and <i>E</i> lies on <i>AC</i> such that <i>DE</i> is parallel to <i>BC</i> and <i>AD</i> : <i>DB</i> = 2 : 3.<br>(i) Find the ratio of the area of triangle <i>ADE</i> to the area of the trapezium <i>DBCE</i>.<br>(ii) The area of triangle <i>ADE</i> is 12 cm<sup>2</sup>. Find the area of triangle <i>ABC</i>.', 4, 22, '(i) ' + B + ' : ' + B + ' &nbsp;(ii) ' + B + ' cm<sup>2</sup>', '(i) 4 : 21 &nbsp;(ii) 75 cm<sup>2</sup>', '(i) <i>AD</i> : <i>AB</i> = 2 : 5, areas 4 : 25 [M1]; 4 : 21 [A1] (ii) 12 × ' + fr(25, 4) + ' [M1 A1]')]),
Q('Meera wants to buy a laptop that costs $1680 (including GST). She has $1500 now. She considers three options.<table class="plans"><tr><th>Option 1</th><td>Save the $1500 in an account paying 2.4% per year, compounded monthly, and buy the laptop in 2 years.</td></tr><tr><th>Option 2</th><td>Buy the laptop now on an instalment plan: 20% down payment, then 12 monthly payments of $120.</td></tr><tr><th>Option 3</th><td>The shop expects the price of this laptop to fall by 8% each year.</td></tr></table>', [
  part('(a)', 'Find the amount in Meera’s account after 2 years under Option 1.', 2, 14, '$ ' + B, '$1573.68', '1500 (1 + ' + fr('2.4', '1200') + ')<sup>24</sup> [M1]'),
  part('(b)', 'Find the total amount paid under Option 2, and express the extra amount as a percentage of the cash price.', 4, 22, '$ ' + B + ', &nbsp;' + B + ' %', '$1776, 5.71%', '0.2 × 1680 = 336 [M1]; 336 + 12 × 120 = 1776 [A1]; ' + fr(96, 1680) + ' × 100% [M1 A1]'),
  part('(c)', 'Using Option 3, find the expected price of the laptop in 2 years.', 2, 10, '$ ' + B, '$1421.95', '1680 × 0.92<sup>2</sup> [M1]'),
  part('(d)', 'Meera does not need the laptop urgently. Which option would you recommend? Justify your answer using your results.', 2, 14, None, 'Wait and save (Option 1)', 'After 2 years she has $1573.68, more than the expected price of $1421.95, and she avoids paying $96 extra [B2 with comparison]')]),
Q('', [part('(a)', 'A city has a population of 5.92 × 10<sup>6</sup> and an area of 7.28 × 10<sup>2</sup> km<sup>2</sup>. Find its population density, in people per km<sup>2</sup>, in standard form.', 2, 12, B, '8.13 × 10<sup>3</sup>', '5.92 × 10<sup>6</sup> ÷ 7.28 × 10<sup>2</sup> [M1]'),
  part('(b)', 'Solve 4<sup>' + X + '</sup> × 8 = 2<sup>3' + X + '</sup>.', 2, 12, X + ' = ' + B, X + ' = 3', '2<sup>2' + X + ' + 3</sup> = 2<sup>3' + X + '</sup> [M1]'),
  part('(c)', Y + ' is inversely proportional to ' + sq(X) + '. When ' + X + ' = 16, ' + Y + ' = 6. Find ' + X + ' when ' + Y + ' = 4.', 3, 16, X + ' = ' + B, X + ' = 36', '<i>k</i> = 6 × 4 = 24 [M1]; ' + sq(X) + ' = 6 [M1]'),
  part('(d)', 'Given that 3<sup><i>a</i></sup> = 5, find the value of 9<sup><i>a</i> + 1</sup>.', 2, 10, B, '225', '9 × (3<sup><i>a</i></sup>)<sup>2</sup> = 9 × 25 [M1]')]),
Q('', [part('(a)', 'A closed box is a cuboid measuring 12 cm by 5 cm by 8 cm.<br>(i) Find the length of a diagonal of its 12 cm by 5 cm base.<br>(ii) Find the length of the longest straight rod that fits inside the box.<br>(iii) Find the angle between this rod and the base.', 5, 26, '(i) ' + B + ' cm (ii) ' + B + ' cm (iii) ' + B + ' °', '(i) 13 cm (ii) 15.3 cm (iii) 31.6°', '(i) ' + sq('144 + 25') + ' [B1] (ii) ' + sq('13<sup>2</sup> + 8<sup>2</sup>') + ' = ' + sq('233') + ' [M1 A1] (iii) tan<sup>−1</sup>(' + fr(8, 13) + ') [M1 A1]'),
  part('(b)', 'In a class of 40 students, 25 take Physics, 18 take Chemistry and 7 take neither.<br>(i) How many take both subjects?<br>(ii) How many take Physics only?<br>(iii) A student is chosen at random. Find the probability that the student takes exactly one of the two subjects.', 4, 20, '(i) ' + B + ' (ii) ' + B + ' (iii) ' + B, '(i) 10 (ii) 15 (iii) ' + fr(23, 40), '(i) 25 + 18 + 7 − 40 [M1 A1] (ii) 25 − 10 (iii) (15 + 8) ÷ 40')]),
Q('The heights of 40 students are shown in the table.<table class="vt"><tr><td>Height (<i>h</i> cm)</td><td>140 ≤ <i>h</i> &lt; 150</td><td>150 ≤ <i>h</i> &lt; 160</td><td>160 ≤ <i>h</i> &lt; 170</td><td>170 ≤ <i>h</i> &lt; 180</td></tr><tr><td>Frequency</td><td>6</td><td>15</td><td>11</td><td>8</td></tr></table>', [
  part('(a)', 'Calculate an estimate of the mean height.', 2, 14, B + ' cm', '160 cm (160.25)', '(6 × 145 + 15 × 155 + 11 × 165 + 8 × 175) ÷ 40 = 6410 ÷ 40 [M1]'),
  part('(b)', 'Write down the modal class.', 1, 4, B, '150 ≤ <i>h</i> &lt; 160', ''),
  part('(c)', 'Which class contains the median height?', 1, 6, B, '150 ≤ <i>h</i> &lt; 160', '20th and 21st heights'),
  part('(d)', 'What percentage of the students are at least 160 cm tall?', 1, 6, B + ' %', '47.5%', fr(19, 40)),
  part('(e)', 'Explain why your answer to (a) is only an estimate.', 1, 8, None, 'The exact heights are not known; midpoints are used for each class.', ''),
  part('(f)', 'Five more students, each 172 cm tall, join the group. Find the new estimate of the mean height.', 3, 14, B + ' cm', '162 cm (161.56)', '6410 + 5 × 172 = 7270 [M1]; ÷ 45 [M1]')]),
]
# ============================ G2 PAPER 1 (70 marks) ============================
G2P1 = [
Q('Simplify', [part('(a)', '<i>a</i><sup>5</sup> × <i>a</i><sup>3</sup> ÷ <i>a</i><sup>4</sup>,', 1, 6, B, '<i>a</i><sup>4</sup>', ''), part('(b)', '(2' + x2 + ')<sup>3</sup>.', 1, 6, B, '8' + X + '<sup>6</sup>', '')]),
Q('Evaluate', [part('(a)', '5<sup>0</sup> + 2<sup>−2</sup>,', 1, 6, B, '1.25', '1 + ¼'), part('(b)', '16<sup>1/2</sup>.', 1, 4, B, '4', '')]),
Q('Write in standard form', [part('(a)', '34 500 000,', 1, 4, B, '3.45 × 10<sup>7</sup>', ''), part('(b)', '0.0062.', 1, 4, B, '6.2 × 10<sup>−3</sup>', '')]),
Q('Expand and simplify &nbsp;(3' + X + ' − 2)(' + X + ' + 5) − 2' + X + '(' + X + ' − 1).', [part('', '', 3, 18, B, x2 + ' + 15' + X + ' − 10', '3' + x2 + ' + 13' + X + ' − 10 [M1]; −2' + x2 + ' + 2' + X + ' [M1]')]),
Q('Factorise completely', [part('(a)', '2' + x2 + ' − 18,', 2, 10, B, '2(' + X + ' − 3)(' + X + ' + 3)', '2(' + x2 + ' − 9) [M1]'), part('(b)', x2 + ' − 9' + X + ' + 20.', 1, 8, B, '(' + X + ' − 4)(' + X + ' − 5)', '')]),
Q('Solve &nbsp;' + x2 + ' − 2' + X + ' − 15 = 0.', [part('', '', 2, 12, X + ' = ' + B + ' or ' + B, '5 or −3', '(' + X + ' − 5)(' + X + ' + 3) = 0 [M1]')]),
Q('Solve &nbsp;' + x2 + ' + 4' + X + ' − 7 = 0, giving your answers correct to 2 decimal places.', [part('', '', 3, 18, X + ' = ' + B + ' or ' + B, '1.32 or −5.32', fr('−4 ± ' + sq('44'), 2) + ' [M1 M1]')]),
Q('Simplify &nbsp;' + fr(x2 + ' − 16', '3' + X + ' + 12') + '.', [part('', '', 2, 14, B, fr(X + ' − 4', 3), fr('(' + X + ' − 4)(' + X + ' + 4)', '3(' + X + ' + 4)') + ' [M1]')]),
Q('Make <i>t</i> the subject of the formula &nbsp;<i>v</i> = <i>u</i> + <i>at</i>.', [part('', '', 2, 10, '<i>t</i> = ' + B, '<i>t</i> = ' + fr('<i>v</i> − <i>u</i>', '<i>a</i>'), '')]),
Q('Solve &nbsp;' + fr(3, X) + ' + 2 = ' + fr(5, X) + '.', [part('', '', 2, 12, X + ' = ' + B, X + ' = 1', '3 + 2' + X + ' = 5 [M1]')]),
Q('<i>P</i> is (2, −1) and <i>Q</i> is (8, 7).', [part('(a)', 'Find the length of <i>PQ</i>.', 2, 12, B + ' units', '10 units', sq('6<sup>2</sup> + 8<sup>2</sup>') + ' [M1]'), part('(b)', 'Find the gradient of <i>PQ</i>.', 1, 6, B, fr(4, 3), '')]),
Q('A line has equation ' + Y + ' = −2' + X + ' + 6.', [part('(a)', 'Write down its gradient and ' + Y + '-intercept.', 1, 4, B + ', ' + B, '−2, 6', ''), part('(b)', 'Find where it crosses the ' + X + '-axis.', 1, 6, X + ' = ' + B, X + ' = 3', ''), part('(c)', 'The point (<i>k</i>, 10) lies on the line. Find <i>k</i>.', 1, 6, '<i>k</i> = ' + B, '<i>k</i> = −2', '')]),
Q('The graph of ' + Y + ' = (' + X + ' − 1)(' + X + ' − 5) is a parabola.', [part('(a)', 'Write down the ' + X + '-intercepts.', 1, 4, B + ' and ' + B, '1 and 5', ''), part('(b)', 'Write down the equation of its line of symmetry.', 1, 4, B, X + ' = 3', ''), part('(c)', 'Find the minimum value of ' + Y + '.', 1, 6, B, '−4', '(3 − 1)(3 − 5)')]),
Q('In triangle <i>ABC</i>, ∠<i>B</i> = 90°, <i>AC</i> = 15 cm and ∠<i>ACB</i> = 40°. Find <i>AB</i>.', [part('', '', 2, 12, B + ' cm', '9.64 cm', '15 sin 40° [M1]')], F.right_tri(sides=('', '', '15 cm'), angles={'C': '40°'})),
Q('A ramp rises 7 m over a horizontal distance of 10 m. Find the angle the ramp makes with the horizontal.', [part('', '', 2, 10, B + ' °', '35.0°', 'tan<sup>−1</sup>(' + fr(7, 10) + ') [M1]')]),
Q('In triangle <i>ABC</i>, <i>AB</i> = 6 cm, <i>AC</i> = 9 cm and ∠<i>BAC</i> = 70°.', [part('(a)', 'Find <i>BC</i>.', 3, 16, B + ' cm', '8.95 cm', '36 + 81 − 108 cos 70° [M2]'), part('(b)', 'Find the area of triangle <i>ABC</i>.', 2, 10, B + ' cm<sup>2</sup>', '25.4 cm<sup>2</sup>', '½ × 6 × 9 × sin 70° [M1]')]),
Q('Given that sin ' + X + ' = 0.6 and ' + X + ' is obtuse, find ' + X + '.', [part('', '', 2, 8, X + ' = ' + B + ' °', '143.1°', '180° − 36.87° [M1]')]),
Q('Triangle <i>PQR</i> is similar to triangle <i>XYZ</i>, with <i>P</i>, <i>Q</i>, <i>R</i> corresponding to <i>X</i>, <i>Y</i>, <i>Z</i>. <i>PQ</i> = 6 cm, <i>XY</i> = 9 cm and <i>QR</i> = 8 cm. Find <i>YZ</i>.', [part('', '', 2, 10, B + ' cm', '12 cm', '8 × ' + fr(9, 6) + ' [M1]')]),
Q(Y + ' is directly proportional to ' + x2 + '. When ' + X + ' = 2, ' + Y + ' = 12. Find ' + Y + ' when ' + X + ' = 5.', [part('', '', 2, 12, Y + ' = ' + B, Y + ' = 75', '<i>k</i> = 3 [M1]')]),
Q('$3000 is invested at 3% per year compound interest. Find the amount after 2 years.', [part('', '', 2, 10, '$ ' + B, '$3182.70', '3000 × 1.03<sup>2</sup> [M1]')]),
Q('A bag contains 3 red and 5 blue balls.', [part('(a)', 'A ball is picked at random. Find the probability that it is red.', 1, 4, B, fr(3, 8), ''), part('(b)', '<i>n</i> red balls are added so that the probability of picking a red ball becomes ' + fr(1, 2) + '. Find <i>n</i>.', 2, 12, '<i>n</i> = ' + B, '<i>n</i> = 2', fr('3 + <i>n</i>', '8 + <i>n</i>') + ' = ' + fr(1, 2) + ' [M1]')]),
Q('The mean of 6 numbers is 15. When one of the numbers is removed, the mean of the remaining numbers is 13. Find the number removed.', [part('', '', 2, 12, B, '25', '6 × 15 − 5 × 13 [M1]')]),
Q('Solve the simultaneous equations &nbsp;2' + X + ' + ' + Y + ' = 7 &nbsp;and&nbsp; 3' + X + ' − 2' + Y + ' = 14.', [part('', '', 3, 18, X + ' = ' + B + ', ' + Y + ' = ' + B, X + ' = 4, ' + Y + ' = −1', '4' + X + ' + 2' + Y + ' = 14 [M1]; 7' + X + ' = 28 [M1]')]),
Q('', [part('(a)', 'Solve the inequality 2(' + X + ' − 3) &lt; 5' + X + ' + 6.', 2, 12, B, X + ' &gt; −4', '−12 &lt; 3' + X + ' [M1]'), part('(b)', 'Write down the smallest integer that satisfies it.', 1, 4, B, '−3', '')]),
Q('A cylinder has a radius of 3.5 cm and a height of 10 cm.', [part('(a)', 'Find its volume.', 2, 10, B + ' cm<sup>3</sup>', '385 cm<sup>3</sup>', 'π(3.5)<sup>2</sup>(10) [M1]'), part('(b)', 'Find its total surface area.', 2, 12, B + ' cm<sup>2</sup>', '297 cm<sup>2</sup>', '2π(3.5)<sup>2</sup> + 2π(3.5)(10) = 94.5π [M1]')]),
Q('A map has a scale of 1 : 40 000.', [part('(a)', 'Find the actual distance represented by 2.5 cm.', 1, 6, B + ' km', '1 km', ''), part('(b)', 'A lake has an area of 6 cm<sup>2</sup> on the map. Find its actual area.', 2, 12, B + ' km<sup>2</sup>', '0.96 km<sup>2</sup>', '1 cm<sup>2</sup> : 0.16 km<sup>2</sup> [M1]')]),
Q('Each interior angle of a regular polygon is 150°.', [part('(a)', 'Find the number of sides.', 2, 10, B, '12', 'Exterior angle 30° [M1]'), part('(b)', 'Find the sum of its interior angles.', 1, 6, B + ' °', '1800°', '12 × 150°')]),
]
# ============================ G2 PAPER 2 (70 marks) ============================
qd = lambda x: x*x - 4*x + 2
G2P2 = [
Q('', [part('(a)', 'Solve (2' + X + ' − 1)(' + X + ' + 3) = 0.', 1, 6, X + ' = ' + B + ' or ' + B, fr(1, 2) + ' or −3', ''),
  part('(b)', 'Solve 3' + x2 + ' − 5' + X + ' − 1 = 0, giving your answers correct to 2 decimal places.', 3, 18, X + ' = ' + B + ' or ' + B, '1.85 or −0.18', fr('5 ± ' + sq('37'), 6) + ' [M1 M1]'),
  part('(c)', 'Factorise 6' + x2 + ' + ' + X + ' − 12.', 2, 10, B, '(3' + X + ' − 4)(2' + X + ' + 3)', '')]),
Q('', [part('(a)', 'Express &nbsp;' + fr(2, X + ' + 3') + ' + ' + fr(5, X + ' − 2') + ' &nbsp;as a single fraction.', 3, 18, B, fr('7' + X + ' + 11', '(' + X + ' + 3)(' + X + ' − 2)'), fr('2(' + X + ' − 2) + 5(' + X + ' + 3)', '(' + X + ' + 3)(' + X + ' − 2)') + ' [M1 M1]'),
  part('(b)', 'The surface area of a closed cylinder is <i>A</i> = 2π<i>r</i><sup>2</sup> + 2π<i>rh</i>.<br>(i) Find <i>A</i> when <i>r</i> = 3 and <i>h</i> = 5.<br>(ii) Make <i>h</i> the subject of the formula.', 3, 20, '(i) ' + B + ' (ii) <i>h</i> = ' + B, '(i) 151 (ii) <i>h</i> = ' + fr('<i>A</i> − 2π<i>r</i><sup>2</sup>', '2π<i>r</i>'), '(i) 18π + 30π = 48π = 150.8 [B1] (ii) [M1 A1]')]),
Q('Answer the whole of this question on the grid provided.<br>The table shows values of ' + X + ' and ' + Y + ' for &nbsp;' + Y + ' = ' + x2 + ' − 4' + X + ' + 2.<table class="vt"><tr><td>' + X + '</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><td>' + Y + '</td><td>2</td><td><i>p</i></td><td>−2</td><td>−1</td><td><i>q</i></td><td>7</td></tr></table>', [
  part('(a)', 'Find <i>p</i> and <i>q</i>.', 1, 6, '<i>p</i> = ' + B + ', <i>q</i> = ' + B, '<i>p</i> = −1, <i>q</i> = 2', ''),
  part('(b)', 'Using 2 cm to 1 unit on the ' + X + '-axis and 1 cm to 1 unit on the ' + Y + '-axis, draw the graph for 0 ≤ ' + X + ' ≤ 5.', 3, 0, None, 'Smooth U-shaped curve', 'P2 points, C1 curve'),
  part('(c)', 'Use your graph to solve ' + x2 + ' − 4' + X + ' + 2 = 0.', 2, 4, X + ' = ' + B + ' or ' + B, '0.6 or 3.4', 'Accept ±0.1'),
  part('(d)', 'Write down the coordinates of the minimum point.', 1, 4, '( ' + B + ' , ' + B + ' )', '(2, −2)', '')],
  F.curve_grid(0, 5, -3, 7, 20, 10), F.curve_grid(0, 5, -3, 7, 20, 10, qd, 'y = x² − 4x + 2'), 1),
Q('<i>A</i> is (−1, 4) and <i>B</i> is (5, −2).', [part('(a)', 'Find the gradient of <i>AB</i>.', 1, 6, B, '−1', ''),
  part('(b)', 'Find the equation of the line <i>AB</i>.', 2, 12, B, Y + ' = −' + X + ' + 3', Y + ' − 4 = −1(' + X + ' + 1) [M1]'),
  part('(c)', 'Find the length of <i>AB</i>.', 2, 10, B + ' units', '8.49 units', sq('72') + ' [M1]'),
  part('(d)', 'The line meets the ' + Y + '-axis at <i>C</i>. Write down the coordinates of <i>C</i>.', 1, 4, '( ' + B + ' , ' + B + ' )', '(0, 3)', ''),
  part('(e)', 'The point <i>D</i>(<i>k</i>, 8) lies on the line. Find <i>k</i>.', 1, 6, '<i>k</i> = ' + B, '<i>k</i> = −5', '')]),
Q('In the diagram, <i>AD</i> is perpendicular to <i>BC</i>. <i>AB</i> = 13 cm, <i>AD</i> = 12 cm and <i>DC</i> = 9 cm.', [
  part('(a)', 'Find <i>BD</i>.', 2, 10, B + ' cm', '5 cm', sq('13<sup>2</sup> − 12<sup>2</sup>') + ' [M1]'),
  part('(b)', 'Find <i>AC</i>.', 1, 8, B + ' cm', '15 cm', sq('12<sup>2</sup> + 9<sup>2</sup>')),
  part('(c)', 'Find ∠<i>ACD</i>.', 2, 10, B + ' °', '53.1°', 'tan<sup>−1</sup>(' + fr(12, 9) + ') [M1]'),
  part('(d)', 'Find the area of triangle <i>ABC</i>.', 2, 8, B + ' cm<sup>2</sup>', '84 cm<sup>2</sup>', '½ × 14 × 12 [M1]')], F.altitude_tri()),
Q('In triangle <i>PQR</i>, <i>PQ</i> = 10 cm, <i>PR</i> = 14 cm and ∠<i>QPR</i> = 52°.', [
  part('(a)', 'Find <i>QR</i>.', 3, 16, B + ' cm', '11.1 cm', '100 + 196 − 280 cos 52° [M2] = 123.6'),
  part('(b)', 'Find ∠<i>PQR</i>.', 2, 14, B + ' °', '82.9°', 'sin ∠<i>PQR</i> = ' + fr('14 sin 52°', '11.12') + ' [M1]'),
  part('(c)', 'Find the area of triangle <i>PQR</i>.', 2, 10, B + ' cm<sup>2</sup>', '55.2 cm<sup>2</sup>', '½ × 10 × 14 × sin 52° [M1]')]),
Q('In the diagram, <i>AB</i> is parallel to <i>DE</i>. <i>ACE</i> and <i>BCD</i> are straight lines. <i>AC</i> = 6 cm, <i>CE</i> = 9 cm and <i>AB</i> = 8 cm.', [
  part('(a)', 'Show that triangles <i>ABC</i> and <i>EDC</i> are similar.', 2, 14, None, 'AA', '∠<i>BAC</i> = ∠<i>DEC</i> (alternate angles); ∠<i>ACB</i> = ∠<i>ECD</i> (vertically opposite) [B1 each]'),
  part('(b)', 'Find <i>DE</i>.', 2, 10, B + ' cm', '12 cm', '8 × ' + fr(9, 6) + ' [M1]'),
  part('(c)', 'Given that <i>BC</i> = 5 cm, find <i>CD</i>.', 1, 6, B + ' cm', '7.5 cm', '5 × 1.5'),
  part('(d)', 'Find the ratio of the area of triangle <i>ABC</i> to the area of triangle <i>EDC</i>.', 2, 8, B + ' : ' + B, '4 : 9', '(6 : 9)<sup>2</sup> [M1]')], F.hourglass()),
Q('A bowl is in the shape of a hemisphere of radius 9 cm.', [
  part('(a)', 'Find the capacity of the bowl.', 2, 12, B + ' cm<sup>3</sup>', '1530 cm<sup>3</sup>', fr(2, 3) + 'π(9)<sup>3</sup> = 486π [M1]'),
  part('(b)', 'The bowl is full of water. The water is poured into a cylinder of radius 6 cm. Find the depth of water in the cylinder.', 2, 12, B + ' cm', '13.5 cm', '486π ÷ 36π [M1]'),
  part('(c)', 'Find the curved surface area of the outside of the bowl.', 2, 10, B + ' cm<sup>2</sup>', '509 cm<sup>2</sup>', '2π(9)<sup>2</sup> [M1]'),
  part('(d)', 'Painting costs $0.05 per cm<sup>2</sup>. Find the cost of painting this surface.', 1, 6, '$ ' + B, '$25.45', '')]),
Q('Mrs Ng wants to tile her kitchen floor, a rectangle measuring 4.2 m by 3.6 m, with square tiles of side 60 cm.<table class="plans"><tr><th>Tiles</th><td>$8.50 each, or $32 for a box of 4</td></tr><tr><th>Labour</th><td>$28 per m<sup>2</sup> of floor</td></tr><tr><th>GST</th><td>9% on the total of tiles and labour</td></tr></table>', [
  part('(a)', 'Find the area of the floor.', 1, 6, B + ' m<sup>2</sup>', '15.12 m<sup>2</sup>', ''),
  part('(b)', 'How many tiles are needed to cover the floor exactly?', 2, 10, B, '42', '420 ÷ 60 = 7, 360 ÷ 60 = 6 [M1]'),
  part('(c)', 'She buys 10% more tiles than needed, rounded up to a whole tile. Find the cheapest cost of buying these tiles.', 3, 16, '$ ' + B, '$377.50', '46.2 → 47 tiles [B1]; 11 boxes + 3 single tiles = 352 + 25.50 [M1 A1]'),
  part('(d)', 'Find the total cost including labour and GST.', 2, 12, '$ ' + B, '$872.94', '(377.50 + 423.36) × 1.09 [M1]')]),
Q('The table shows the number of books read last month by 30 students.<table class="vt"><tr><td>Number of books</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><td>Number of students</td><td>4</td><td>7</td><td>9</td><td>6</td><td>4</td></tr></table>', [
  part('(a)', 'Calculate the mean number of books read.', 2, 12, B, '1.97', '59 ÷ 30 [M1]'),
  part('(b)', 'Find the median.', 1, 6, B, '2', '15th and 16th values'),
  part('(c)', 'Write down the mode.', 1, 4, B, '2', ''),
  part('(d)', 'A student is chosen at random. Find the probability that the student read more than 2 books.', 1, 6, B, fr(1, 3), fr(10, 30)),
  part('(e)', 'Five more students join the class. Each of them read 4 books last month. Find the new mean.', 2, 12, B, '2.26', '(59 + 20) ÷ 35 [M1]'),
  part('(f)', 'Does the median change? Explain.', 1, 8, None, 'No', 'The 18th value of the 35 is still 2.')]),
]
# ============================ G1 PAPER 1 (50 marks) ============================
G1P1 = [
Q('The exchange rate is S$1 = US$0.74.', [part('(a)', 'Change S$350 to US dollars.', 1, 6, 'US$ ' + B, 'US$259', '350 × 0.74'), part('(b)', 'Change US$100 to Singapore dollars.', 1, 8, 'S$ ' + B, 'S$135.14', '100 ÷ 0.74')]),
Q('Find the simple interest earned on $4500 at 2.5% per year for 3 years.', [part('', '', 2, 12, '$ ' + B, '$337.50', fr('4500 × 2.5 × 3', 100) + ' [M1]')]),
Q('A television costs $1200 in cash. On hire purchase, the buyer pays 20% down and then 12 monthly instalments of $88.', [part('(a)', 'Find the total hire purchase price.', 1, 10, '$ ' + B, '$1296', '240 + 12 × 88'), part('(b)', 'How much more is this than the cash price?', 1, 4, '$ ' + B, '$96', '')]),
Q('A household uses 350 kWh of electricity in a month. Electricity costs 32.5 cents per kWh. Find the cost.', [part('', '', 2, 10, '$ ' + B, '$113.75', '350 × 0.325 [M1]')]),
Q('A map has a scale of 1 : 50 000. Two towns are 7 cm apart on the map. Find the actual distance in km.', [part('', '', 2, 10, B + ' km', '3.5 km', '7 × 50 000 = 350 000 cm [M1]')]),
Q('A van travels 45 km in 36 minutes. Find its average speed in km/h.', [part('', '', 2, 10, B + ' km/h', '75 km/h', '45 ÷ 0.6 [M1]')]),
Q('The monthly rent of a flat increased from $2400 to $2580. Find the percentage increase.', [part('', '', 2, 10, B + ' %', '7.5%', fr(180, 2400) + ' × 100% [M1]')]),
Q('Expand and simplify &nbsp;4(2' + X + ' − 3) − 3(' + X + ' − 5).', [part('', '', 2, 10, B, '5' + X + ' + 3', '8' + X + ' − 12 − 3' + X + ' + 15 [M1]')]),
Q('Factorise &nbsp;6<i>xy</i> − 9' + X + '.', [part('', '', 2, 8, B, '3' + X + '(2' + Y + ' − 3)', '')]),
Q('Solve &nbsp;7 − 2' + X + ' = 3' + X + ' − 8.', [part('', '', 2, 10, X + ' = ' + B, X + ' = 3', '15 = 5' + X + ' [M1]')]),
Q('Solve &nbsp;' + fr(X + ' + 4', 3) + ' = ' + fr(X + ' − 2', 2) + '.', [part('', '', 3, 16, X + ' = ' + B, X + ' = 14', '2(' + X + ' + 4) = 3(' + X + ' − 2) [M1]; 2' + X + ' + 8 = 3' + X + ' − 6 [M1]')]),
Q('A plumber charges <i>C</i> = 40 + 15<i>h</i> dollars for <i>h</i> hours of work. Find <i>h</i> when <i>C</i> = 145.', [part('', '', 2, 10, '<i>h</i> = ' + B, '<i>h</i> = 7', '15<i>h</i> = 105 [M1]')]),
Q('A right-angled triangle has shorter sides of 5 cm and 12 cm. Find the length of the longest side.', [part('', '', 2, 10, B + ' cm', '13 cm', sq('25 + 144') + ' [M1]')]),
Q('A right-angled triangle has a hypotenuse of 17 cm and one side of 8 cm. Find the third side.', [part('', '', 2, 10, B + ' cm', '15 cm', sq('289 − 64') + ' [M1]')]),
Q('In triangle <i>ABC</i>, ∠<i>B</i> = 90°, <i>BC</i> = 10 cm and ∠<i>ACB</i> = 30°. Find <i>AB</i>.', [part('', '', 2, 10, B + ' cm', '5.77 cm', '10 tan 30° [M1]')], F.right_tri(sides=('', '10 cm', ''), angles={'C': '30°'})),
Q('In a right-angled triangle, the side opposite angle θ is 5 cm and the hypotenuse is 9 cm. Find θ.', [part('', '', 2, 10, B + ' °', '33.7°', 'sin<sup>−1</sup>(' + fr(5, 9) + ') [M1]')]),
Q('Find the size of each interior angle of a regular octagon.', [part('', '', 2, 10, B + ' °', '135°', '(8 − 2) × 180 ÷ 8 [M1]')]),
Q('A cone has a base radius of 4 cm and a height of 9 cm.', [part('(a)', 'Find its volume.', 2, 10, B + ' cm<sup>3</sup>', '151 cm<sup>3</sup>', fr(1, 3) + 'π(16)(9) [M1]'), part('(b)', 'Find its slant height.', 1, 8, B + ' cm', '9.85 cm', sq('16 + 81'))]),
Q('Find the total surface area of a cuboid measuring 6 cm by 4 cm by 3 cm.', [part('', '', 2, 10, B + ' cm<sup>2</sup>', '108 cm<sup>2</sup>', '2(24 + 18 + 12) [M1]')]),
Q('Find the volume of a sphere of radius 3 cm.', [part('', '', 2, 10, B + ' cm<sup>3</sup>', '113 cm<sup>3</sup>', fr(4, 3) + 'π(27) [M1]')]),
Q('For the data &nbsp; 3, &nbsp;5, &nbsp;5, &nbsp;6, &nbsp;8, &nbsp;9, &nbsp;13, &nbsp;find', [part('(a)', 'the mean,', 1, 6, B, '7', '49 ÷ 7'), part('(b)', 'the median,', 1, 4, B, '6', ''), part('(c)', 'the range.', 1, 4, B, '10', '')]),
Q('Cards numbered 1 to 20 are placed in a box. One card is picked at random. Find the probability that it is a multiple of 4.', [part('', '', 2, 8, B, fr(1, 4), '4, 8, 12, 16, 20 [M1]')]),
Q('A line has equation ' + Y + ' = 3' + X + ' − 4.', [part('(a)', 'Find ' + Y + ' when ' + X + ' = 5.', 1, 4, B, '11', ''), part('(b)', 'Find ' + X + ' when ' + Y + ' = −10.', 1, 6, B, '−2', ''), part('(c)', 'Write down the gradient.', 1, 4, B, '3', '')]),
]
# ============================ G1 PAPER 2 (50 marks) ============================
G1P2 = [
Q('A mobile plan costs $28 a month and includes 10 GB of data. Extra data costs $5 for each 1 GB or part of 1 GB. In one month, Jia Hui used 13.5 GB. Find her bill for that month.', [part('', '', 3, 16, '$ ' + B, '$48', '3.5 GB extra → charged 4 GB [M1]; 4 × 5 = 20 [M1]; 28 + 20')]),
Q('A family travels to Japan. The exchange rate is S$1 = ¥110.', [part('(a)', 'Their hotel costs ¥18 700 per night for 4 nights. Find the total cost in yen and in Singapore dollars.', 2, 12, '¥ ' + B + ' = S$ ' + B, '¥74 800 = S$680', '4 × 18 700; ÷ 110'),
  part('(b)', 'They changed S$2000 into yen and spent ¥176 000. How much did they have left, in Singapore dollars?', 2, 12, 'S$ ' + B, 'S$400', '2000 × 110 = ¥220 000 [M1]; ¥44 000 ÷ 110')]),
Q('$6000 earns $540 simple interest in 3 years.', [part('(a)', 'Find the interest rate per year.', 2, 12, B + ' %', '3%', '540 = ' + fr('6000 × <i>R</i> × 3', 100) + ' [M1]'), part('(b)', 'How many years would it take to earn $900 at this rate?', 2, 10, B + ' years', '5 years', '900 ÷ 180 [M1]')]),
Q('The sides of a triangle are (' + X + ' + 3) cm, (2' + X + ' − 1) cm and 3' + X + ' cm.', [part('(a)', 'Find an expression for the perimeter.', 2, 10, B + ' cm', '(6' + X + ' + 2) cm', ''), part('(b)', 'The perimeter is 32 cm. Find ' + X + '.', 2, 10, X + ' = ' + B, X + ' = 5', '6' + X + ' = 30 [M1]')]),
Q('Mr Lim drove from home to a factory and back. The travel graph shows his journey.', [
  part('(a)', 'How far is the factory from his home?', 1, 4, B + ' km', '90 km', ''),
  part('(b)', 'How long did he stay at the factory?', 1, 4, B + ' min', '30 min', ''),
  part('(c)', 'Find his speed on the way back.', 2, 10, B + ' km/h', '72 km/h', '90 km in 1 h 15 min [M1]'),
  part('(d)', 'At what time did he arrive home?', 1, 4, B, '11 15', '')],
  F.travel_graph([(0, 0), (1.5, 90), (2, 90), (3.25, 0)], [(0, '08 00'), (1, '09 00'), (2, '10 00'), (3, '11 00'), (4, '12 00')], 100, 10)),
Q('A ladder 6 m long leans against a vertical wall. It makes an angle of 70° with the horizontal ground.', [part('(a)', 'How high up the wall does the ladder reach?', 2, 10, B + ' m', '5.64 m', '6 sin 70° [M1]'), part('(b)', 'How far is the foot of the ladder from the wall?', 2, 10, B + ' m', '2.05 m', '6 cos 70° [M1]')]),
Q('From a point 40 m from the foot of a tree, the angle of elevation of the top of the tree is 25°.', [part('(a)', 'Find the height of the tree.', 2, 10, B + ' m', '18.7 m', '40 tan 25° [M1]'), part('(b)', 'Find the angle of elevation from a point 10 m closer to the tree.', 2, 12, B + ' °', '31.9°', 'tan<sup>−1</sup>(' + fr('18.65', 30) + ') [M1]')]),
Q('A swimming pool is a cuboid 25 m long, 12 m wide and 1.5 m deep.', [
  part('(a)', 'Find the volume of the pool in m<sup>3</sup>.', 1, 6, B + ' m<sup>3</sup>', '450 m<sup>3</sup>', ''),
  part('(b)', 'Write your answer in litres. (1 m<sup>3</sup> = 1000 litres)', 1, 4, B + ' litres', '450 000 litres', ''),
  part('(c)', 'Water flows in at 800 litres per minute. How long does it take to fill the pool? Give your answer in hours and minutes.', 2, 12, B + ' h ' + B + ' min', '9 h 23 min', '450 000 ÷ 800 = 562.5 min [M1]'),
  part('(d)', 'The floor and the four walls are tiled. Find the area to be tiled.', 2, 14, B + ' m<sup>2</sup>', '411 m<sup>2</sup>', '300 + 2(37.5) + 2(18) [M1]'),
  part('(e)', 'Tiling costs $35 per m<sup>2</sup>. Find the cost.', 1, 6, '$ ' + B, '$14 385', '')]),
Q('The stem-and-leaf diagram shows the test scores of 15 students.<table class="vt" style="margin-top:6px"><tr><td><b>Stem</b></td><td style="text-align:left"><b>Leaf</b></td></tr><tr><td>4</td><td style="text-align:left">5 &nbsp;8</td></tr><tr><td>5</td><td style="text-align:left">2 &nbsp;4 &nbsp;4 &nbsp;7</td></tr><tr><td>6</td><td style="text-align:left">0 &nbsp;3 &nbsp;3 &nbsp;3 &nbsp;8</td></tr><tr><td>7</td><td style="text-align:left">1 &nbsp;6</td></tr><tr><td>8</td><td style="text-align:left">2 &nbsp;5</td></tr></table><span style="font-size:.9em">Key: 4 | 5 means 45 marks</span>', [
  part('(a)', 'Write down the mode.', 1, 4, B, '63', ''), part('(b)', 'Find the median.', 1, 4, B, '63', '8th score'),
  part('(c)', 'Calculate the mean.', 2, 10, B, '62.7', '941 ÷ 15 [M1]'),
  part('(d)', 'The pass mark is 50. What percentage of the students passed?', 1, 8, B + ' %', '86.7%', fr(13, 15))]),
Q('A bag contains 4 red, 6 green and 10 yellow marbles. One marble is taken at random.', [part('(a)', 'Find the probability that it is green.', 1, 4, B, fr(3, 10), ''), part('(b)', 'Find the probability that it is not yellow.', 1, 4, B, fr(1, 2), ''),
  part('(c)', '5 more red marbles are added. Find the new probability of taking a red marble.', 2, 10, B, fr(9, 25), fr(9, 25) + ' [M1 for 25 in total]')]),
Q('A household uses 380 kWh of electricity a month. It compares two electricity retailers.<table class="plans"><tr><th>Retailer A</th><td>29.5 cents per kWh</td></tr><tr><th>Retailer B</th><td>$12 a month, plus 25 cents per kWh</td></tr></table>', [
  part('(a)', 'Find the monthly cost with Retailer A.', 1, 6, '$ ' + B, '$112.10', '380 × 0.295'),
  part('(b)', 'Find the monthly cost with Retailer B.', 1, 6, '$ ' + B, '$107', '12 + 380 × 0.25'),
  part('(c)', 'How much would the household save in a year by choosing the cheaper retailer?', 2, 10, '$ ' + B, '$61.20', '12 × 5.10 [M1]'),
  part('(d)', 'Show that Retailer A is cheaper for a household that uses only 200 kWh a month.', 2, 12, None, 'A: $59; B: $62', 'A: 200 × 0.295 = $59 [M1]; B: 12 + 50 = $62 [A1]')]),
]
# ============================ A-MATHS (100 marks, 1 paper) ============================
import figs
s3a = lambda d: 3*math.sin(math.radians(2*d)) + 1
AM = [
Q('The curve <i>y</i> = 2' + x2 + ' − 8' + X + ' + 3 is given.', [
  part('(a)', 'Express 2' + x2 + ' − 8' + X + ' + 3 in the form <i>a</i>(' + X + ' − <i>h</i>)<sup>2</sup> + <i>k</i>.', 2, 14, B, '2(' + X + ' − 2)<sup>2</sup> − 5', '2[(' + X + ' − 2)<sup>2</sup> − 4] + 3 [M1]'),
  part('(b)', 'Write down the coordinates of the minimum point and the equation of the line of symmetry.', 2, 8, B + '; ' + B, '(2, −5); ' + X + ' = 2', 'B1 each'),
  part('(c)', 'State the coordinates of the point where the curve crosses the ' + Y + '-axis.', 1, 4, '( ' + B + ' , ' + B + ' )', '(0, 3)', ''),
  part('(d)', 'Find the range of values of <i>k</i> for which 2' + x2 + ' − 8' + X + ' + 3 = <i>k</i> has two distinct real roots.', 2, 14, B, '<i>k</i> &gt; −5', '64 − 8(3 − <i>k</i>) &gt; 0 [M1]')]),
Q('Find the range of values of <i>m</i> for which the line ' + Y + ' = <i>m</i>' + X + ' + 1 does not meet the curve ' + Y + ' = ' + x2 + ' + 2' + X + ' + 5. Hence state the values of <i>m</i> for which the line is a tangent to the curve.', [
  part('', '', 6, 34, B + '; tangent when <i>m</i> = ' + B, '−2 &lt; <i>m</i> &lt; 6; <i>m</i> = −2 or 6', x2 + ' + (2 − <i>m</i>)' + X + ' + 4 = 0 [M1]; (2 − <i>m</i>)<sup>2</sup> − 16 &lt; 0 [M1]; (<i>m</i> − 6)(<i>m</i> + 2) &lt; 0 [M1]; −2 &lt; <i>m</i> &lt; 6 [A1]; tangent: <i>m</i> = −2, 6 [B2]')]),
Q('', [part('(a)', 'Solve the simultaneous equations &nbsp;' + X + ' + ' + Y + ' = 5 &nbsp;and&nbsp; ' + x2 + ' + <i>xy</i> + 2' + Y + '<sup>2</sup> = 22.', 5, 32, B, X + ' = 4, ' + Y + ' = 1 or ' + X + ' = 3.5, ' + Y + ' = 1.5', 'Substitute ' + Y + ' = 5 − ' + X + ' [M1]; 2' + x2 + ' − 15' + X + ' + 28 = 0 [M1 A1]; (2' + X + ' − 7)(' + X + ' − 4) = 0 [M1]; both pairs [A1]'),
  part('(b)', 'Solve ' + x2 + ' − 3' + X + ' − 10 &gt; 0.', 2, 12, B, X + ' &lt; −2 or ' + X + ' &gt; 5', '(' + X + ' − 5)(' + X + ' + 2) &gt; 0 [M1]')]),
Q('Without using a calculator,', [
  part('(a)', 'expand and simplify (3 + ' + sq('5') + ')(2 − ' + sq('5') + '),', 2, 10, B, '1 − ' + sq('5'), '6 − 3' + sq('5') + ' + 2' + sq('5') + ' − 5 [M1]'),
  part('(b)', 'express ' + fr('4 + ' + sq('3'), '2 − ' + sq('3')) + ' in the form <i>a</i> + <i>b</i>' + sq('3') + ',', 2, 14, B, '11 + 6' + sq('3'), 'Multiply by ' + fr('2 + ' + sq('3'), '2 + ' + sq('3')) + ' [M1]'),
  part('(c)', 'simplify ' + sq('72') + ' − ' + sq('8') + ',', 1, 6, B, '4' + sq('2'), '6' + sq('2') + ' − 2' + sq('2')),
  part('(d)', 'solve ' + sq('2' + X + ' + 7') + ' = ' + X + ' + 2.', 3, 18, X + ' = ' + B, X + ' = 1', x2 + ' + 2' + X + ' − 3 = 0 [M1]; ' + X + ' = 1 or −3 [A1]; −3 rejected on checking [A1]')]),
Q('f(' + X + ') = 2' + x3 + ' + <i>a</i>' + x2 + ' − 11' + X + ' + <i>b</i>. Given that ' + X + ' − 2 is a factor of f(' + X + ') and that the remainder when f(' + X + ') is divided by ' + X + ' + 1 is 6,', [
  part('(a)', 'find the values of <i>a</i> and <i>b</i>,', 4, 22, '<i>a</i> = ' + B + ', <i>b</i> = ' + B, '<i>a</i> = 3, <i>b</i> = −6', 'f(2) = 0: 4<i>a</i> + <i>b</i> = 6 [M1]; f(−1) = 6: <i>a</i> + <i>b</i> = −3 [M1]; solve [A2]'),
  part('(b)', 'factorise f(' + X + ') completely,', 2, 14, B, '(' + X + ' − 2)(2' + X + ' + 1)(' + X + ' + 3)', 'Long division or comparing coefficients [M1]'),
  part('(c)', 'solve f(' + X + ') = 0.', 2, 6, X + ' = ' + B, X + ' = 2, −' + fr(1, 2) + ', −3', '')]),
Q('Express in partial fractions', [
  part('(a)', fr('5' + X + ' + 1', '(' + X + ' − 1)(' + X + ' + 2)') + ',', 3, 18, B, fr(2, X + ' − 1') + ' + ' + fr(3, X + ' + 2'), '5' + X + ' + 1 = <i>A</i>(' + X + ' + 2) + <i>B</i>(' + X + ' − 1) [M1]; <i>A</i> = 2, <i>B</i> = 3 [A2]'),
  part('(b)', fr(x2 + ' + 2', X + '(' + X + ' + 1)<sup>2</sup>') + '.', 4, 24, B, fr(2, X) + ' − ' + fr(1, X + ' + 1') + ' − ' + fr(3, '(' + X + ' + 1)<sup>2</sup>'), 'Correct form [B1]; <i>A</i> = 2 [B1]; <i>C</i> = −3 [B1]; <i>B</i> = −1 [B1]')]),
Q('The points <i>A</i>(−2, 1) and <i>B</i>(4, 5) are given.', [
  part('(a)', 'Find the midpoint of <i>AB</i>.', 1, 6, '( ' + B + ' , ' + B + ' )', '(1, 3)', ''),
  part('(b)', 'Find the equation of the perpendicular bisector of <i>AB</i>.', 3, 16, B, '2' + Y + ' = −3' + X + ' + 9', 'Gradient <i>AB</i> = ' + fr(2, 3) + ' [B1]; perpendicular gradient −' + fr(3, 2) + ' [M1]; equation [A1]'),
  part('(c)', 'The perpendicular bisector meets the ' + X + '-axis at <i>P</i>. Find the coordinates of <i>P</i>.', 1, 6, '( ' + B + ' , ' + B + ' )', '(3, 0)', ''),
  part('(d)', 'Find the area of triangle <i>ABP</i>.', 3, 16, B + ' units<sup>2</sup>', '13 units<sup>2</sup>', 'Shoelace: ½|−10 − 4 − 12| [M2]')]),
Q('A circle has equation ' + x2 + ' + ' + Y + '<sup>2</sup> − 6' + X + ' + 4' + Y + ' − 12 = 0.', [
  part('(a)', 'Find the centre and the radius of the circle.', 3, 16, 'centre ( ' + B + ' , ' + B + ' ), radius ' + B, '(3, −2), 5', '(' + X + ' − 3)<sup>2</sup> + (' + Y + ' + 2)<sup>2</sup> = 25 [M1 A1 A1]'),
  part('(b)', 'Show that the point (6, 2) lies on the circle.', 1, 8, None, '36 + 4 − 36 + 8 − 12 = 0', ''),
  part('(c)', 'Find the equation of the tangent to the circle at (6, 2).', 4, 20, B, '3' + X + ' + 4' + Y + ' = 26', 'Gradient of radius ' + fr(4, 3) + ' [M1]; tangent gradient −' + fr(3, 4) + ' [M1]; ' + Y + ' − 2 = −' + fr(3, 4) + '(' + X + ' − 6) [M1 A1]')]),
Q('The function ' + Y + ' = 3 sin 2' + X + ' + 1 is defined for 0° ≤ ' + X + ' ≤ 180°.', [
  part('(a)', 'State the amplitude and the period of 3 sin 2' + X + '.', 2, 6, 'amplitude ' + B + ', period ' + B, '3, 180°', ''),
  part('(b)', 'State the maximum and minimum values of ' + Y + '.', 2, 6, 'max ' + B + ', min ' + B, '4, −2', ''),
  part('(c)', 'Sketch the graph of ' + Y + ' = 3 sin 2' + X + ' + 1 for 0° ≤ ' + X + ' ≤ 180° on the axes below.', 3, 0, None, 'See model answer', 'Shape [B1], max (45°, 4) and min (135°, −2) [B1], starts and ends at 1 [B1]'),
  part('(d)', 'Hence state the number of solutions of 3 sin 2' + X + ' + 1 = 2 for 0° ≤ ' + X + ' ≤ 180°.', 1, 4, B, '2', 'Line ' + Y + ' = 2 meets the curve twice')],
  figs.trig_axes(), figs.trig_axes(s3a, label='y = 3 sin 2x + 1'), 2),
Q('', [part('(a)', 'Prove that &nbsp;' + fr('1 − cos<sup>2</sup> ' + X, 'sin ' + X + ' cos ' + X) + ' = tan ' + X + '.', 2, 16, None, 'Proof', fr('sin<sup>2</sup> ' + X, 'sin ' + X + ' cos ' + X) + ' [M1] = ' + fr('sin ' + X, 'cos ' + X) + ' [A1]'),
  part('(b)', 'Prove that &nbsp;sec<sup>2</sup> ' + X + ' + cosec<sup>2</sup> ' + X + ' = sec<sup>2</sup> ' + X + ' cosec<sup>2</sup> ' + X + '.', 3, 20, None, 'Proof', fr('sin<sup>2</sup> ' + X + ' + cos<sup>2</sup> ' + X, 'cos<sup>2</sup> ' + X + ' sin<sup>2</sup> ' + X) + ' [M1 M1] = ' + fr(1, 'cos<sup>2</sup> ' + X + ' sin<sup>2</sup> ' + X) + ' [A1]'),
  part('(c)', 'Given that tan <i>A</i> = −' + fr(3, 4) + ' and <i>A</i> is obtuse, find the exact values of sin <i>A</i>, cos <i>A</i> and sec <i>A</i>.', 3, 14, 'sin <i>A</i> = ' + B + ', cos <i>A</i> = ' + B + ', sec <i>A</i> = ' + B, fr(3, 5) + ', −' + fr(4, 5) + ', −' + fr(5, 4), 'B1 each')]),
Q('Solve, for 0° ≤ ' + X + ' ≤ 360°,', [
  part('(a)', '2 sin ' + X + ' = −1,', 2, 12, X + ' = ' + B, '210°, 330°', 'Basic angle 30° [M1]'),
  part('(b)', 'tan 2' + X + ' = ' + sq('3') + ',', 3, 16, X + ' = ' + B, '30°, 120°, 210°, 300°', '2' + X + ' = 60°, 240°, 420°, 600° [M1 M1]'),
  part('(c)', '2 cos<sup>2</sup> ' + X + ' − 3 cos ' + X + ' + 1 = 0.', 3, 18, X + ' = ' + B, '0°, 60°, 300°, 360°', '(2 cos ' + X + ' − 1)(cos ' + X + ' − 1) = 0 [M1]; cos ' + X + ' = ½ [A1]; cos ' + X + ' = 1 [A1]')]),
Q('', [part('(a)', 'Show that the equation ' + x2 + ' + <i>k</i>' + X + ' + <i>k</i> − 1 = 0 has real roots for all values of <i>k</i>.', 3, 18, None, 'Discriminant = (<i>k</i> − 2)<sup>2</sup> ≥ 0', '<i>k</i><sup>2</sup> − 4(<i>k</i> − 1) [M1] = (<i>k</i> − 2)<sup>2</sup> [M1], which is never negative [A1]'),
  part('(b)', 'Find the range of values of <i>p</i> for which <i>p</i>' + x2 + ' + 4' + X + ' + <i>p</i> is positive for all real values of ' + X + '.', 3, 18, B, '<i>p</i> &gt; 2', '<i>p</i> &gt; 0 and 16 − 4<i>p</i><sup>2</sup> &lt; 0 [M1 M1]'),
  part('(c)', 'Solve 2' + x2 + ' + ' + X + ' ≤ 6.', 2, 12, B, '−2 ≤ ' + X + ' ≤ ' + fr(3, 2), '(2' + X + ' − 3)(' + X + ' + 2) ≤ 0 [M1]')]),
Q('A ball is thrown upwards. Its height, <i>h</i> metres, after <i>t</i> seconds is given by &nbsp;<i>h</i> = 1.5 + 14<i>t</i> − 5<i>t</i><sup>2</sup>.', [
  part('(a)', 'Express <i>h</i> in the form <i>a</i> − 5(<i>t</i> − <i>b</i>)<sup>2</sup>.', 3, 16, '<i>h</i> = ' + B, '<i>h</i> = 11.3 − 5(<i>t</i> − 1.4)<sup>2</sup>', '−5(<i>t</i><sup>2</sup> − 2.8<i>t</i>) + 1.5 [M1]; −5[(<i>t</i> − 1.4)<sup>2</sup> − 1.96] + 1.5 [M1]'),
  part('(b)', 'State the maximum height and the time at which it occurs.', 2, 6, B + ' m at ' + B + ' s', '11.3 m at 1.4 s', ''),
  part('(c)', 'Find the length of time for which the ball is more than 8 m above the ground.', 3, 18, B + ' s', '1.62 s', '5<i>t</i><sup>2</sup> − 14<i>t</i> + 6.5 &lt; 0 [M1]; roots 0.588 and 2.212 [M1]'),
  part('(d)', 'Find the time at which the ball hits the ground.', 1, 10, B + ' s', '2.90 s', '5<i>t</i><sup>2</sup> − 14<i>t</i> − 1.5 = 0, positive root')]),
]
FMT3 = 'recent Sec 3 school end-of-year exams'
SETS = [mset(3, 'G3', [('Paper 1', '2 hours 15 minutes', G3P1), ('Paper 2', '2 hours 15 minutes', G3P2)], fmt=FMT3 + ' (two papers, 90 marks each)'),
        mset(3, 'G2', [('Paper 1', '2 hours', G2P1), ('Paper 2', '2 hours', G2P2)], fmt=FMT3 + ' (two papers, 70 marks each)'),
        mset(3, 'G1', [('Paper 1', '1 hour 15 minutes', G1P1), ('Paper 2', '1 hour 15 minutes', G1P2)], acc=False, fmt=FMT3 + ' (two papers, 50 marks each)'),
        mset(3, 'G3', [('Paper 1', '2 hours', AM)], subj='A-Maths', fmt=FMT3 + ' (one paper, 100 marks)')]

S3 = 'sec-3-e-maths:'; S2 = 'sec-2-e-maths:'; S1 = 'sec-1-e-maths:'
TOPICS = {
'sec-3-g3-maths': [[('Standard form', 'indices-standard-form'), ('Laws of indices', 'indices-standard-form'), ('Exponential equations', 'indices-standard-form'), ('Standard form in context', 'indices-standard-form'), ('Quadratic formula', 'quadratic-equations'), ('Completing the square', 'quadratic-equations'), ('Simultaneous linear inequalities', S2 + 'linear-inequalities'), ('Length, gradient and equation of a line', 'coordinate-geometry'), ('Parallel lines', 'coordinate-geometry'), ('Cosine rule and area of a triangle', 'further-trigonometry'), ('Sine rule', 'further-trigonometry'), ('Trigonometric ratios of obtuse angles', 'further-trigonometry'), ('Arc length, sector area and radians', 'arc-length-sector-radians'), ('Angle in a semicircle', 'circle-properties'), ('Tangent and radius', 'circle-properties'), ('Similar solids: area and volume', 'similarity-area-volume'), ('Sets and Venn notation', 'sets-venn-diagrams'), ('Reciprocal graphs', 'graphs-of-functions'), ('Bearings', 'bearings-3d'), ('Compound interest', None), ('Mean from grouped data', S2 + 'statistics-averages'), ('Fractional equations and algebraic fractions', 'quadratic-equations'), ('Proportion and formulae', S2 + 'direct-inverse-proportion'), ('Quadratic graphs: roots and turning point', 'quadratic-equations'), ('Tangents from an external point', 'circle-properties'), ('Melting a sphere into cones', S2 + 'pyramids-cones-spheres')],
  [('Quadratic equations in context', 'quadratic-equations'), ('Coordinate geometry', 'coordinate-geometry'), ('Bearings and trigonometry', 'bearings-3d'), ('Chords, arcs and segments', 'arc-length-sector-radians'), ('Graph of a cubic function', 'graphs-of-functions'), ('Similar figures: area and volume', 'similarity-area-volume'), ('Real-life problem: saving vs instalments', None), ('Indices, standard form and proportion', 'indices-standard-form'), ('3D problems and Venn diagrams', 'bearings-3d'), ('Grouped data statistics', S2 + 'statistics-averages')]],
'sec-3-g2-maths': [[('Laws of indices', 'indices-standard-form'), ('Zero and negative indices', 'indices-standard-form'), ('Standard form', 'indices-standard-form'), ('Expansion', S2 + 'expansion-factorisation'), ('Factorisation', S2 + 'expansion-factorisation'), ('Quadratic equations by factorisation', 'quadratic-equations'), ('Quadratic formula', 'quadratic-equations'), ('Algebraic fractions', S2 + 'algebraic-fractions-formulae'), ('Changing the subject', S2 + 'algebraic-fractions-formulae'), ('Equations with fractions', S1 + 'linear-equations'), ('Length and gradient', 'coordinate-geometry'), ('Equation of a straight line', 'coordinate-geometry'), ('Graphs of quadratic functions', 'quadratic-equations'), ('Trigonometric ratios', S2 + 'trigonometric-ratios'), ('Finding an angle', S2 + 'trigonometric-ratios'), ('Cosine rule and area of a triangle', 'further-trigonometry'), ('Obtuse angles', 'further-trigonometry'), ('Similar triangles', S2 + 'congruence-similarity'), ('Direct proportion', S2 + 'direct-inverse-proportion'), ('Compound interest', None), ('Probability', S2 + 'probability'), ('Mean', S2 + 'statistics-averages'), ('Simultaneous equations', S2 + 'simultaneous-equations'), ('Linear inequalities', S2 + 'linear-inequalities'), ('Cylinders', S1 + 'mensuration'), ('Map scales and area', S2 + 'congruence-similarity'), ('Angles in regular polygons', S1 + 'angles-triangles-polygons')],
  [('Quadratic equations', 'quadratic-equations'), ('Algebraic fractions and formulae', S2 + 'algebraic-fractions-formulae'), ('Graph of a quadratic function', 'quadratic-equations'), ('Coordinate geometry', 'coordinate-geometry'), ("Pythagoras' theorem and trigonometry", S2 + 'trigonometric-ratios'), ('Cosine rule, sine rule and area', 'further-trigonometry'), ('Similar triangles', S2 + 'congruence-similarity'), ('Hemisphere and cylinder', S2 + 'pyramids-cones-spheres'), ('Real-life problem: tiling a kitchen', None), ('Statistics and probability', S2 + 'statistics-averages')]],
'sec-3-g1-maths': [[('Exchange rates', None), ('Simple interest', S1 + 'percentage'), ('Hire purchase', S1 + 'percentage'), ('Utilities bills', None), ('Map scales', S2 + 'congruence-similarity'), ('Average speed', S1 + 'ratio-rate-speed'), ('Percentage increase', S1 + 'percentage'), ('Expanding and simplifying', S2 + 'expansion-factorisation'), ('Factorisation', S2 + 'expansion-factorisation'), ('Linear equations', S1 + 'linear-equations'), ('Equations with fractions', S1 + 'linear-equations'), ('Formulae', S2 + 'algebraic-fractions-formulae'), ("Pythagoras' theorem", S2 + 'pythagoras-theorem'), ("Pythagoras' theorem", S2 + 'pythagoras-theorem'), ('Trigonometric ratios', S2 + 'trigonometric-ratios'), ('Finding an angle', S2 + 'trigonometric-ratios'), ('Angles in polygons', S1 + 'angles-triangles-polygons'), ('Volume of a cone', S2 + 'pyramids-cones-spheres'), ('Surface area of a cuboid', S1 + 'mensuration'), ('Volume of a sphere', S2 + 'pyramids-cones-spheres'), ('Mean, median and range', S2 + 'statistics-averages'), ('Probability', S2 + 'probability'), ('Straight-line graphs', S1 + 'linear-graphs-gradient')],
  [('Mobile phone bills', None), ('Exchange rates for travel', None), ('Simple interest', S1 + 'percentage'), ('Algebra: perimeter', S1 + 'linear-equations'), ('Travel graphs', None), ('Trigonometry: ladder', S2 + 'trigonometric-ratios'), ('Angles of elevation', S2 + 'trigonometric-ratios'), ('Swimming pool: volume and area', S1 + 'mensuration'), ('Stem-and-leaf and averages', S2 + 'statistics-averages'), ('Probability', S2 + 'probability'), ('Real-life problem: comparing electricity retailers', None)]],
'sec-3-g3-a-maths': [[('Completing the square', 'a-maths:quadratic-functions'), ('Discriminant: line and curve', 'a-maths:quadratic-functions'), ('Simultaneous equations and quadratic inequalities', 'a-maths:equations-inequalities'), ('Surds', 'a-maths:surds'), ('Remainder and factor theorems', 'a-maths:polynomials-partial-fractions'), ('Partial fractions', 'a-maths:polynomials-partial-fractions'), ('Coordinate geometry: perpendicular bisector and area', 'a-maths:coordinate-geometry-circles-linear-law'), ('Equation of a circle and tangent', 'a-maths:coordinate-geometry-circles-linear-law'), ('Graphs of trigonometric functions', 'a-maths:trigonometric-functions'), ('Trigonometric identities', 'a-maths:trigonometric-identities-equations'), ('Trigonometric equations', 'a-maths:trigonometric-identities-equations'), ('Nature of roots and inequalities', 'a-maths:equations-inequalities'), ('Real-life problem: projectile', 'a-maths:quadratic-functions')]],
}
SAMPLES = {'sec-3-g3-maths': [(0, 9), (0, 12), (1, 6)], 'sec-3-g2-maths': [(0, 15), (1, 3), (1, 8)], 'sec-3-g1-maths': [(0, 2), (1, 6), (1, 10)], 'sec-3-g3-a-maths': [(0, 1), (0, 4), (0, 12)]}
