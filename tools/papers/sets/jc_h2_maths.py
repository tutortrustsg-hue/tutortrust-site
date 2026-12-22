# JC2 H2 Mathematics (9758) preliminary-style practice paper. Paper 1 (Pure, 100) and Paper 2 (Section A Pure 40, Section B Statistics 60). All questions original.
from common import Q, part, fr, sq, X, Y, B
x2 = X + '<sup>2</sup>'; z = '<i>z</i>'; w = '<i>w</i>'; e = 'e'
def v3(a, b, c): return f'<span style="display:inline-table;vertical-align:middle;border-left:1.3px solid #111;border-right:1.3px solid #111;border-radius:7px;padding:0 5px;line-height:1.15;text-align:center"><span style="display:table-row"><span style="display:table-cell">{a}</span></span><span style="display:table-row"><span style="display:table-cell">{b}</span></span><span style="display:table-row"><span style="display:table-cell">{c}</span></span></span>'
N = 'jc2-maths:'; N1 = 'jc1-maths:'
def tb(head, rows):
    h = '<div style="overflow-x:auto"><table style="border-collapse:collapse;margin:2mm 0;font-size:10pt"><tr>' + ''.join(f'<th style="border:1px solid #555;padding:1mm 3mm;background:#f2f6fc">{x}</th>' for x in head) + '</tr>'
    for r in rows: h += '<tr>' + ''.join(f'<td style="border:1px solid #555;padding:1mm 3mm;text-align:center">{x}</td>' for x in r) + '</tr>'
    return h + '</table></div>'

P1 = [
 Q('', [part('(a)', 'Without using a calculator, solve the inequality &nbsp;' + fr(X + ' + 3', X + ' − 1') + ' ≥ 2.', 3, 26, B, '1 &lt; ' + X + ' ≤ 5', fr('5 − ' + X, X + ' − 1') + ' ≥ 0 [M1]; critical values 1, 5 [M1]; 1 &lt; ' + X + ' ≤ 5 [A1]'),
        part('(b)', 'Hence solve &nbsp;' + fr('|' + X + '| + 3', '|' + X + '| − 1') + ' ≥ 2.', 2, 14, B, '−5 ≤ ' + X + ' &lt; −1 or 1 &lt; ' + X + ' ≤ 5', 'Replace ' + X + ' by |' + X + '|: 1 &lt; |' + X + '| ≤ 5 [M1]')]),
 Q('The 1st, 3rd and 6th terms of an arithmetic progression with first term <i>a</i> and non-zero common difference <i>d</i> are the 1st, 2nd and 3rd terms of a geometric progression with common ratio <i>r</i>.', [
   part('(a)', 'Show that <i>r</i> = ' + fr(3, 2) + '.', 3, 30, None, '<i>r</i> = 3/2', '<i>a</i> + 2<i>d</i> = <i>ar</i>, <i>a</i> + 5<i>d</i> = <i>ar</i><sup>2</sup> [M1]; eliminate <i>d</i>: 2<i>r</i><sup>2</sup> − 5<i>r</i> + 3 = 0 [M1]; <i>r</i> ≠ 1 since <i>d</i> ≠ 0, so <i>r</i> = 3/2 [A1]'),
   part('(b)', 'Given that <i>a</i> = 4, find the least number of terms of the geometric progression for which the sum exceeds 1000.', 3, 26, '<i>n</i> = ' + B, '12', '<i>S<sub>n</sub></i> = 8(1.5<sup><i>n</i></sup> − 1) &gt; 1000 [M1]; 1.5<sup><i>n</i></sup> &gt; 126, <i>n</i> &gt; 11.93 [M1]; least <i>n</i> = 12 [A1]')]),
 Q('The function f is defined by f(' + X + ') = ' + fr('2' + X + ' + 1', X + ' − 3') + ', ' + X + ' ∈ ℝ, ' + X + ' ≠ 3.', [
   part('(a)', 'Find f<sup>−1</sup>(' + X + ') and state the domain of f<sup>−1</sup>.', 3, 26, B, 'f<sup>−1</sup>(' + X + ') = ' + fr('3' + X + ' + 1', X + ' − 2') + ', ' + X + ' ∈ ℝ, ' + X + ' ≠ 2', 'Make ' + X + ' the subject [M1]; expression [A1]; domain = range of f [B1]'),
   part('(b)', 'Find ff(' + X + '), simplifying your answer.', 1, 14, B, fr('5' + X + ' − 1', '10 − ' + X), ''),
   part('(c)', 'The function g is defined by g(' + X + ') = ' + x2 + ' + 2, ' + X + ' ≥ 0. Explain why the composite function fg does not exist.', 1, 12, None, 'R<sub>g</sub> = [2, ∞) is not a subset of D<sub>f</sub> because it contains 3.', ''),
   part('(d)', 'The domain of g is changed to ' + X + ' &gt; <i>k</i>. Find the least value of <i>k</i> for which fg exists.', 2, 16, '<i>k</i> = ' + B, '1', 'Need ' + x2 + ' + 2 ≠ 3, so ' + X + ' &gt; 1 [M1]')]),
 Q('', [part('(a)', 'Describe a sequence of transformations that maps the graph of ' + Y + ' = ln ' + X + ' onto the graph of ' + Y + ' = 3 + ln(2' + X + ' − 6).', 3, 30, None, 'Scale parallel to the ' + X + '-axis by factor ½; translate 3 units in the positive ' + X + '-direction; translate 3 units in the positive ' + Y + '-direction.', 'B1 for each, in a correct order'),
   part('(b)', 'Sketch the graph of ' + Y + ' = 3 + ln(2' + X + ' − 6), stating the equation of the asymptote and the coordinates of the point where the graph crosses the ' + X + '-axis.', 3, 50, None, 'Asymptote ' + X + ' = 3; crosses ' + X + '-axis at (3 + ½e<sup>−3</sup>, 0) ≈ (3.02, 0); increasing, concave down', 'Shape [B1], asymptote [B1], intercept [B1]'),
   part('(c)', 'Find the exact value of ' + X + ' for which 3 + ln(2' + X + ' − 6) = 3.', 2, 14, X + ' = ' + B, '3.5', 'ln(2' + X + ' − 6) = 0 so 2' + X + ' − 6 = 1')]),
 Q('', [part('(a)', 'Given that ' + w + ' = 1 + i√3, find |' + w + '| and arg ' + w + '. Hence find ' + w + '<sup>6</sup>.', 3, 24, B, '|' + w + '| = 2, arg ' + w + ' = π/3, ' + w + '<sup>6</sup> = 64', w + '<sup>6</sup> = 2<sup>6</sup>e<sup>i2π</sup> [M1]'),
   part('(b)', 'The equation ' + z + '<sup>3</sup> + <i>a</i>' + z + '<sup>2</sup> + <i>b</i>' + z + ' + 10 = 0, where <i>a</i> and <i>b</i> are real, has a root 1 − 2i. Find the other roots and the values of <i>a</i> and <i>b</i>.', 4, 34, B, 'Roots 1 + 2i and −2; <i>a</i> = 0, <i>b</i> = 1', 'Conjugate root [B1]; (' + z + '<sup>2</sup> − 2' + z + ' + 5)(' + z + ' + c), 5c = 10 so c = 2 [M1]; real root −2 [A1]; expand [A1]'),
   part('(c)', 'Find the complex number ' + z + ' such that ' + z + z + '* + 2' + z + ' = 3 + 4i.', 2, 18, z + ' = ' + B, '−1 + 2i', 'Let ' + z + ' = ' + X + ' + i' + Y + '; ' + Y + ' = 2, ' + x2 + ' + 2' + X + ' + 1 = 0 [M1]')]),
 Q('The line <i>l</i> has equation <b>r</b> = ' + v3(1, 2, '−1') + ' + λ' + v3(2, '−1', 3) + ' and the plane <i>p</i> has equation <b>r</b> · ' + v3(1, 1, '−1') + ' = 4.', [
   part('(a)', 'Find the coordinates of the point where <i>l</i> meets <i>p</i>.', 3, 22, B, '(1, 2, −1)', 'Substitute: 4 − 2λ = 4 [M1], λ = 0 [A1]'),
   part('(b)', 'Find the acute angle between <i>l</i> and <i>p</i>.', 3, 22, B + '°', '18.0°', 'sin θ = |2 − 1 − 3| / (√14 √3) [M1] = 2/√42 [A1]'),
   part('(c)', 'The point <i>A</i> has coordinates (3, 4, 0). Find the coordinates of the foot of the perpendicular from <i>A</i> to <i>p</i>, and the exact distance from <i>A</i> to <i>p</i>.', 4, 32, B, 'Foot (2, 3, 1); distance √3', '<b>r</b> = (3, 4, 0) + μ(1, 1, −1) [M1]; 7 + 3μ = 4, μ = −1 [M1]; foot [A1]; distance |μ|√3 [A1]')]),
 Q('A curve has parametric equations ' + X + ' = <i>t</i><sup>2</sup> + 1, ' + Y + ' = 2<i>t</i> − <i>t</i><sup>3</sup>.', [
   part('(a)', 'Find ' + fr('d' + Y, 'd' + X) + ' in terms of <i>t</i>.', 2, 16, B, fr('2 − 3<i>t</i><sup>2</sup>', '2<i>t</i>'), ''),
   part('(b)', 'Find the equation of the tangent to the curve at the point where <i>t</i> = 1.', 3, 22, B, Y + ' = −½' + X + ' + 2', 'Point (2, 1) [B1]; gradient −½ [M1]'),
   part('(c)', 'Find the coordinates of the point where the tangent is parallel to the ' + Y + '-axis, and the exact coordinates of the stationary points.', 3, 26, B, '(1, 0); (5/3, ±(4/3)√(2/3)) ≈ (1.67, ±1.09)', 'd' + X + '/d<i>t</i> = 0 at <i>t</i> = 0 [B1]; d' + Y + '/d<i>t</i> = 0 at <i>t</i> = ±√(2/3) [M1][A1]')]),
 Q('', [part('(a)', 'Find the Maclaurin series for e<sup>' + X + '</sup> cos 2' + X + ', up to and including the term in ' + X + '<sup>3</sup>.', 4, 30, B, '1 + ' + X + ' − ' + fr(3, 2) + x2 + ' − ' + fr(11, 6) + X + '<sup>3</sup>', 'Standard series [M1]; multiply [M1]; ' + x2 + ' term [A1]; ' + X + '<sup>3</sup> term [A1]'),
   part('(b)', 'Hence find an approximation for ∫<sub>0</sub><sup>0.2</sup> e<sup>' + X + '</sup> cos 2' + X + ' d' + X + ', giving your answer to 4 decimal places.', 2, 16, B, '0.2153', 'Integrate the series [M1]'),
   part('(c)', 'Use your graphing calculator to find the value of the integral to 4 decimal places, and explain why the approximation is good.', 2, 12, B, '0.2153 (0.21525…)', 'The interval is close to 0, where the series converges quickly.')]),
 Q('', [part('(a)', 'Find ∫ ' + X + 'e<sup>2' + X + '</sup> d' + X + '.', 3, 22, B, '(' + fr(X, 2) + ' − ' + fr(1, 4) + ')e<sup>2' + X + '</sup> + <i>c</i>', 'By parts [M1][A1][A1]'),
   part('(b)', 'Find the exact value of ∫<sub>0</sub><sup>π/4</sup> sin<sup>2</sup>' + X + ' d' + X + '.', 3, 22, B, fr('π', 8) + ' − ' + fr(1, 4), 'sin<sup>2</sup>' + X + ' = ½(1 − cos 2' + X + ') [M1]'),
   part('(c)', 'The region bounded by ' + Y + ' = ' + fr(2, X + ' + 1') + ', the axes and the line ' + X + ' = 3 is rotated through 360° about the ' + X + '-axis. Find the exact volume generated.', 3, 22, B + ' units<sup>3</sup>', '3π', 'π∫<sub>0</sub><sup>3</sup> 4/(' + X + ' + 1)<sup>2</sup> d' + X + ' [M1] = 4π[−1/(' + X + ' + 1)] [M1]')]),
 Q('', [part('(a)', 'Find the general solution of the differential equation ' + fr('d' + Y, 'd' + X) + ' = ' + X + '(1 + ' + Y + '<sup>2</sup>), giving ' + Y + ' in terms of ' + X + '.', 3, 24, B, Y + ' = tan(' + fr(x2, 2) + ' + <i>C</i>)', 'Separate [M1]; tan<sup>−1</sup>' + Y + ' = ' + x2 + '/2 + <i>C</i> [A1]'),
   part('(b)', 'Find the particular solution for which ' + Y + ' = 1 when ' + X + ' = 0.', 2, 12, B, Y + ' = tan(' + fr(x2, 2) + ' + ' + fr('π', 4) + ')', ''),
   part('(c)', 'Solve ' + fr('d<sup>2</sup>' + Y, 'd' + X + '<sup>2</sup>') + ' = 6' + X + ' − 4, given that ' + Y + ' = 2 and ' + fr('d' + Y, 'd' + X) + ' = 1 when ' + X + ' = 0.', 4, 26, B, Y + ' = ' + X + '<sup>3</sup> − 2' + x2 + ' + ' + X + ' + 2', 'Integrate twice [M1][M1]; constants [A1][A1]')]),
 Q('', [part('(a)', 'Show that ' + fr(1, '<i>r</i>(<i>r</i> + 2)') + ' = ' + fr(1, 2) + '(' + fr(1, '<i>r</i>') + ' − ' + fr(1, '<i>r</i> + 2') + ').', 1, 10, None, 'Combine the fractions on the right', ''),
   part('(b)', 'Hence find ∑<sub><i>r</i>=1</sub><sup><i>n</i></sup> ' + fr(1, '<i>r</i>(<i>r</i> + 2)') + '.', 4, 32, B, fr(3, 4) + ' − ' + fr(1, 2) + '(' + fr(1, '<i>n</i> + 1') + ' + ' + fr(1, '<i>n</i> + 2') + ')', 'Method of differences [M1]; cancelling shown [M1]; remaining terms [A1][A1]'),
   part('(c)', 'Write down the sum to infinity, and hence find ∑<sub><i>r</i>=3</sub><sup>∞</sup> ' + fr(1, '<i>r</i>(<i>r</i> + 2)') + '.', 2, 14, B, fr(3, 4) + '; ' + fr(7, 24), '3/4 − (1/3 + 1/8)')]),
 Q('<b>[Real-world application]</b> Water is poured at a constant rate of 20 cm<sup>3</sup> s<sup>−1</sup> into a container in the shape of an inverted right circular cone with height 40 cm and base radius 10 cm. At time <i>t</i> seconds the depth of water is <i>h</i> cm and the volume is <i>V</i> cm<sup>3</sup>.', [
   part('(a)', 'Show that <i>V</i> = ' + fr('π<i>h</i><sup>3</sup>', 48) + '.', 2, 16, None, 'Radius of surface = <i>h</i>/4', 'Similar triangles [M1]'),
   part('(b)', 'Find the rate at which the depth is increasing when <i>h</i> = 12.', 3, 22, B + ' cm s<sup>−1</sup>', '0.707', 'd<i>V</i>/d<i>h</i> = π<i>h</i><sup>2</sup>/16 = 9π [M1]; chain rule [M1]; 20/(9π) [A1]'),
   part('(c)', 'Find the time taken to fill the container to a depth of 20 cm.', 2, 12, B + ' s', '26.2', '<i>V</i>(20)/20'),
   part('(d)', 'The container develops a small hole, and water leaks out at a rate of 4√<i>h</i> cm<sup>3</sup> s<sup>−1</sup>. Show that ' + fr('π<i>h</i><sup>2</sup>', 16) + fr('d<i>h</i>', 'd<i>t</i>') + ' = 20 − 4√<i>h</i>, and explain why the depth can never exceed 25 cm.', 3, 24, None, 'd<i>V</i>/d<i>t</i> = 20 − 4√<i>h</i>; at <i>h</i> = 25 the inflow equals the outflow, so d<i>h</i>/d<i>t</i> = 0.', '[B1][B1][B1]'),
   part('(e)', 'Use your graphing calculator to find the time taken, with the leak, to fill the container from empty to a depth of 20 cm.', 4, 22, B + ' s', '135', '<i>t</i> = ∫<sub>0</sub><sup>20</sup> (π<i>h</i><sup>2</sup>/16)/(20 − 4√<i>h</i>) d<i>h</i> [M1][M1]; GC [A1]; answer [A1]')]),
]
P2A = [
 Q('Relative to the origin <i>O</i>, the points <i>A</i> and <i>B</i> have position vectors <b>a</b> and <b>b</b>, where |<b>a</b>| = 2, |<b>b</b>| = 3 and the angle <i>AOB</i> is 60°.', [
   part('(a)', 'Find <b>a</b> · <b>b</b> and |<b>a</b> + <b>b</b>|.', 3, 22, B, '<b>a</b>·<b>b</b> = 3; |<b>a</b> + <b>b</b>| = √19', '|<b>a</b> + <b>b</b>|<sup>2</sup> = 4 + 9 + 2(3) [M1]'),
   part('(b)', 'The point <i>C</i> lies on <i>AB</i> such that <i>AC</i> : <i>CB</i> = 1 : 2. Find the position vector of <i>C</i>.', 2, 14, B, fr('2<b>a</b> + <b>b</b>', 3), 'Ratio theorem [M1]'),
   part('(c)', 'Find the length of the projection of <i>OC</i> onto <i>OA</i>.', 2, 16, B, fr(11, 6), '(2(4) + 3)/3 ÷ 2'),
   part('(d)', 'Find the exact area of triangle <i>OAB</i>.', 3, 18, B + ' units<sup>2</sup>', fr('3√3', 2), '½|<b>a</b> × <b>b</b>| = ½(2)(3) sin 60°')]),
 Q('', [part('(a)', 'Solve the equation ' + z + '<sup>2</sup> − (4 + 2i)' + z + ' + (3 + 6i) = 0.', 3, 24, B, z + ' = 3 or ' + z + ' = 1 + 2i', 'Sum and product, or formula [M1][A1][A1]'),
   part('(b)', 'The points <i>P</i> and <i>Q</i> on an Argand diagram represent the two roots. Find a cartesian equation of the locus of points equidistant from <i>P</i> and <i>Q</i>.', 3, 24, B, Y + ' = ' + X + ' − 1', '(' + X + ' − 3)<sup>2</sup> + ' + Y + '<sup>2</sup> = (' + X + ' − 1)<sup>2</sup> + (' + Y + ' − 2)<sup>2</sup> [M1]'),
   part('(c)', 'Find the least value of |' + z + '| for points on this locus.', 2, 14, B, fr(1, '√2') + ' ≈ 0.707', 'Distance from origin to the line'),
   part('(d)', 'Find (1 + 2i)<sup>4</sup> in the form <i>a</i> + <i>b</i>i.', 2, 14, B, '−7 − 24i', '(−3 + 4i)<sup>2</sup>')]),
 Q('The curve <i>C</i> has equation ' + Y + ' = ' + X + ' ln ' + X + ', ' + X + ' &gt; 0.', [
   part('(a)', 'Find the exact coordinates of the stationary point of <i>C</i> and determine its nature.', 4, 30, B, '(e<sup>−1</sup>, −e<sup>−1</sup>), minimum', 'd' + Y + '/d' + X + ' = ln ' + X + ' + 1 [M1]; point [A1]; d<sup>2</sup>' + Y + '/d' + X + '<sup>2</sup> = 1/' + X + ' &gt; 0 [M1][A1]'),
   part('(b)', 'Find the exact value of ∫<sub>1</sub><sup>e</sup> ' + X + ' ln ' + X + ' d' + X + '.', 3, 24, B, fr('e<sup>2</sup> + 1', 4), 'By parts [M1][A1][A1]'),
   part('(c)', 'Find the equation of the normal to <i>C</i> at the point where ' + X + ' = e.', 3, 20, B, Y + ' = −½' + X + ' + ' + fr('3e', 2), 'Gradient of tangent 2 [M1]')]),
 Q('', [part('(a)', 'On the same axes, sketch the graphs of ' + Y + ' = |' + x2 + ' − 4| and ' + Y + ' = ' + X + ' + 2.', 3, 46, None, 'W-shaped curve touching the ' + X + '-axis at ±2 with ' + Y + '-intercept 4; straight line through (−2, 0) and (0, 2); intersections at ' + X + ' = −2, 1 and 3.', '[B1][B1][B1]'),
   part('(b)', 'Solve |' + x2 + ' − 4| &gt; ' + X + ' + 2.', 4, 30, B, X + ' &lt; −2, −2 &lt; ' + X + ' &lt; 1 or ' + X + ' &gt; 3', 'Solve ' + x2 + ' − 4 = ' + X + ' + 2 and 4 − ' + x2 + ' = ' + X + ' + 2 [M1][M1]; regions [A1][A1]'),
   part('(c)', 'Hence solve |' + x2 + ' − 4| &gt; |' + X + '| + 2.', 3, 20, B, X + ' &lt; −3, −1 &lt; ' + X + ' &lt; 1 or ' + X + ' &gt; 3', 'Replace ' + X + ' by |' + X + '| [M1]')]),
]
P2B = [
 Q('The 9 letters of the word SINGAPORE are all different.', [
   part('(a)', 'Find the number of different arrangements of the 9 letters.', 1, 8, B, '362 880', '9!'),
   part('(b)', 'Find the number of arrangements in which the four vowels are all together.', 2, 14, B, '17 280', '6! × 4!'),
   part('(c)', 'Find the number of arrangements in which no two vowels are next to each other.', 3, 20, B, '43 200', '5! × <sup>6</sup>C<sub>4</sub> × 4! [M1][M1][A1]')]),
 Q('', [part('(a)', 'Events <i>A</i> and <i>B</i> are such that P(<i>A</i>) = 0.4, P(<i>B</i>) = 0.5 and P(<i>A</i> ∪ <i>B</i>) = 0.7. Find P(<i>A</i> ∩ <i>B</i>), state whether <i>A</i> and <i>B</i> are independent, and find P(<i>A</i> | <i>B</i>′).', 5, 34, B, '0.2; independent (0.4 × 0.5 = 0.2); 0.4', 'Union formula [B1]; check [M1][A1]; P(<i>A</i> ∩ <i>B</i>′)/P(<i>B</i>′) = 0.2/0.5 [M1][A1]'),
   part('(b)', 'A student takes the bus on 30% of school days. She is late with probability 0.2 when she takes the bus and 0.1 otherwise. Given that she is late, find the probability that she took the bus.', 2, 18, B, '0.462', '0.06 / (0.06 + 0.07)')]),
 Q('A bag has 3 red and 2 blue balls. Two balls are taken at random without replacement. <i>X</i> is the number of red balls taken.', [
   part('(a)', 'Find the probability distribution of <i>X</i>.', 3, 22, B, 'P(0) = 0.1, P(1) = 0.6, P(2) = 0.3', 'B1 each'),
   part('(b)', 'Find E(<i>X</i>) and Var(<i>X</i>).', 3, 20, B, '1.2; 0.36', 'E(<i>X</i><sup>2</sup>) = 1.8 [M1]'),
   part('(c)', 'A player wins $5 for each red ball taken. Find the charge to play that makes the game fair.', 2, 12, '$ ' + B, '6', '5 × E(<i>X</i>)')]),
 Q('On average, 4% of the light bulbs made by a factory are faulty. Bulbs are packed in boxes of 20.', [
   part('(a)', 'Find the probability that a box contains at most 1 faulty bulb.', 2, 14, B, '0.810', 'B(20, 0.04) [M1]'),
   part('(b)', 'A shop buys 50 boxes. Find the probability that at least 45 of the boxes contain at most 1 faulty bulb.', 3, 20, B, '0.0681', 'B(50, 0.81034) [M1]; P(≥ 45) = 1 − P(≤ 44) [M1][A1]'),
   part('(c)', 'Find the greatest number of bulbs <i>n</i> such that the probability of at least one faulty bulb among them is less than 0.5.', 3, 20, '<i>n</i> = ' + B, '16', '1 − 0.96<sup><i>n</i></sup> &lt; 0.5 [M1]; <i>n</i> &lt; 16.98 [M1][A1]')]),
 Q('The masses of apples are normally distributed with mean 150 g and standard deviation 12 g. The masses of oranges are normally distributed with mean 180 g and standard deviation 15 g. All masses are independent.', [
   part('(a)', 'Find the probability that a randomly chosen apple has mass more than 165 g.', 1, 8, B, '0.106', ''),
   part('(b)', 'Find the mass <i>m</i> such that 90% of apples have mass less than <i>m</i> g.', 2, 12, '<i>m</i> = ' + B, '165.4', '150 + 1.2816 × 12'),
   part('(c)', 'Find the probability that the total mass of 3 apples is more than the total mass of 2 oranges by more than 100 g.', 3, 22, B, '0.368', '<i>A</i><sub>1</sub> + <i>A</i><sub>2</sub> + <i>A</i><sub>3</sub> − <i>R</i><sub>1</sub> − <i>R</i><sub>2</sub> ~ N(90, 882) [M1][M1]; P(&gt; 100) [A1]'),
   part('(d)', 'Find the probability that the mass of an apple differs from 80% of the mass of an orange by less than 10 g.', 3, 22, B, '0.420', '<i>A</i> − 0.8<i>R</i> ~ N(6, 288) [M1][M1]; P(−10 &lt; D &lt; 10) [A1]')]),
 Q('A company claims that the mean volume of juice in its bottles is 500 ml. A random sample of 50 bottles gives Σ' + X + ' = 24 850 and Σ' + x2 + ' = 12 352 214, where ' + X + ' ml is the volume.', [
   part('(a)', 'Find unbiased estimates of the population mean and variance.', 2, 16, B, '497; 36', ''),
   part('(b)', 'Test, at the 5% level of significance, whether the mean volume is less than 500 ml.', 4, 32, None, '<i>z</i> = −3.54, <i>p</i> = 0.000203 &lt; 0.05: reject H<sub>0</sub>; sufficient evidence that the mean is less than 500 ml.', 'Hypotheses [B1]; test statistic [M1]; <i>p</i>-value [A1]; conclusion in context [A1]'),
   part('(c)', 'Explain whether you needed to assume anything about the distribution of the volumes.', 2, 12, None, 'No. The sample is large, so by the Central Limit Theorem the sample mean is approximately normal.', ''),
   part('(d)', 'For the same sample, find the set of values of μ<sub>0</sub> for which a test of H<sub>0</sub>: μ = μ<sub>0</sub> against H<sub>1</sub>: μ &lt; μ<sub>0</sub> at the 5% level would not reject H<sub>0</sub>.', 2, 14, B, 'μ<sub>0</sub> ≤ 498.39', '(497 − μ<sub>0</sub>)/(6/√50) &gt; −1.645')]),
 Q('<b>[Real-world application]</b> A café records the daytime temperature, ' + X + ' °C, and the number of iced drinks sold, ' + Y + ', on 8 days.' + tb([X, 24, 26, 27, 28, 29, 30, 32, 33], [[Y, 112, 128, 135, 140, 150, 158, 170, 182]]), [
   part('(a)', 'Draw a scatter diagram for the data.', 2, 46, None, 'Points plotted with labelled axes; strong positive linear trend.', '[B1][B1]'),
   part('(b)', 'Find the product moment correlation coefficient, and the equation of the regression line of ' + Y + ' on ' + X + '.', 3, 20, B, '<i>r</i> = 0.998; ' + Y + ' = 7.56' + X + ' − 69.4', '[B1][B1][B1]'),
   part('(c)', 'Use your line to estimate the number of drinks sold when the temperature is 31 °C, and comment on the reliability of your estimate.', 2, 14, B, '165; reliable, since 31 is within the data range and |<i>r</i>| is close to 1', ''),
   part('(d)', 'The manager suggests the model ' + Y + ' = <i>a</i> + <i>b</i>' + x2 + '. Find the correlation coefficient between ' + Y + ' and ' + x2 + ', and state, with a reason, which model is better.', 3, 18, B, '0.997; the linear model ' + Y + ' = <i>a</i> + <i>b</i>' + X + ', since its |<i>r</i>| is closer to 1', ''),
   part('(e)', 'Interpret the gradient of the regression line of ' + Y + ' on ' + X + ' in context.', 2, 12, None, 'For each 1 °C rise in temperature, about 7.6 more iced drinks are sold on average.', '')]),
]
TOPICS_P1 = [('Inequalities (rational, modulus)', N1 + 'equations-inequalities'), ('Arithmetic and geometric progressions', N1 + 'sequences-series'), ('Functions: inverse and composite', N1 + 'functions'),
             ('Graph transformations (ln)', N1 + 'graphs-transformations'), ('Complex numbers: polar form and roots', N + 'complex-numbers'), ('Vectors: lines and planes', N1 + 'vectors'),
             ('Parametric differentiation', N1 + 'differentiation'), ('Maclaurin series', N + 'maclaurin-series'), ('Integration by parts, volume of revolution', N1 + 'integration'),
             ('Differential equations', N + 'differential-equations'), ('Method of differences', N1 + 'sequences-series'), ('Real-world: rates of change and a differential equation', N + 'differential-equations')]
TOPICS_P2 = [('Vectors: scalar product, ratio, area', N1 + 'vectors'), ('Complex numbers: roots and loci', N + 'complex-numbers'), ('Stationary points, integration, normals', N1 + 'differentiation'),
             ('Modulus graphs and inequalities', N1 + 'equations-inequalities'), ('Permutations and combinations', N + 'probability'), ('Probability and conditional probability', N + 'probability'),
             ('Discrete random variables', N + 'probability'), ('Binomial distribution', N + 'binomial-distribution'), ('Normal distribution', N + 'normal-distribution'),
             ('Hypothesis testing (large sample)', N + 'hypothesis-testing'), ('Real-world: correlation and linear regression', N + 'correlation-regression')]
SET = dict(slug='h2-maths', stem='TTSG JC2 H2 Mathematics', name='H2 Mathematics (9758)', subject='Mathematics', notes='jc2-maths',
           papers=[dict(name='Paper 1', title='Pure Mathematics', dur='3 hours', qs=P1, sections=None),
                   dict(name='Paper 2', title='Pure Mathematics and Probability & Statistics', dur='3 hours', qs=P2A + P2B, split=len(P2A))],
           topics=[TOPICS_P1, TOPICS_P2], samples=[(0, 5), (1, 9), (1, 10)])
