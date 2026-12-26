from common import *
import figs as F
# =====================================================================
G3P1 = [
Q('', [part('(a)', 'Express 2520 as a product of its prime factors, giving your answer in index notation.', 1, 22, B, '2<sup>3</sup> × 3<sup>2</sup> × 5 × 7', '2520 = 2 × 1260 = 2<sup>2</sup> × 630 = 2<sup>3</sup> × 315 = 2<sup>3</sup> × 3<sup>2</sup> × 35'),
       part('(b)', 'Hence, find the smallest positive integer <i>k</i> such that 2520<i>k</i> is a perfect square.', 1, 18, '<i>k</i> = ' + B, '<i>k</i> = 70', 'Every index must be even, so multiply by 2 × 5 × 7 = 70.')]),
Q('Find the highest common factor (HCF) and the lowest common multiple (LCM) of 84 and 180.', [
       part('', '', 2, 28, 'HCF = ' + B + '<br>LCM = ' + B, 'HCF = 12, LCM = 1260', '84 = 2<sup>2</sup> × 3 × 7, 180 = 2<sup>2</sup> × 3<sup>2</sup> × 5. HCF = 2<sup>2</sup> × 3 = 12; LCM = 2<sup>2</sup> × 3<sup>2</sup> × 5 × 7 = 1260. [B1 each]')]),
Q('Consider the numbers &nbsp; −1.4, &nbsp; ' + sq('2') + ', &nbsp; −' + fr(3, 2) + ', &nbsp; ' + fr(22, 7) + ', &nbsp; π.', [
       part('(a)', 'Arrange the numbers in ascending order.', 2, 18, '<span class="bl" style="width:80mm"></span>', '−' + fr(3, 2) + ', −1.4, ' + sq('2') + ', π, ' + fr(22, 7), '−1.5 &lt; −1.4 &lt; 1.414… &lt; 3.14159… &lt; 3.14285…  [M1 for converting to decimals, A1]'),
       part('(b)', 'Write down the irrational numbers in the list.', 1, 8, B, sq('2') + ' and π', '')]),
Q('At 6 a.m., the temperature at the top of a mountain was −8 °C. By noon, the temperature had risen by 13 °C. By 9 p.m., it had fallen by 7 °C from the noon temperature.', [
       part('(a)', 'Find the temperature at 9 p.m.', 1, 12, B + ' °C', '−2 °C', '−8 + 13 − 7 = −2'),
       part('(b)', 'Find the difference between the highest and the lowest of these three temperatures.', 1, 12, B + ' °C', '13 °C', 'Highest 5 °C, lowest −8 °C: 5 − (−8) = 13')]),
Q('', [part('(a)', 'Round 0.004 071 8 correct to 3 significant figures.', 1, 8, B, '0.004 07', ''),
       part('(b)', 'By rounding each number correct to 1 significant figure, estimate the value of ' + fr('49.7 × 3.02', '0.198') + '. Show your working clearly.', 2, 22, B, '750', fr('50 × 3', '0.2') + ' = ' + fr('150', '0.2') + ' = 750  [M1 for rounding all three numbers, A1]')]),
Q('Simplify', [part('(a)', '3(2' + X + ' − 5' + Y + ') − 4(' + X + ' − 2' + Y + '),', 2, 20, B, '2' + X + ' − 7' + Y, '6' + X + ' − 15' + Y + ' − 4' + X + ' + 8' + Y + '  [M1 for correct expansion]'),
       part('(b)', fr(X + ' − 3', '4') + ' − ' + fr('2' + X + ' + 1', '6') + '.', 2, 26, B, fr('−' + X + ' − 11', '12') + ' &nbsp;or&nbsp; −' + fr(X + ' + 11', '12'), fr('3(' + X + ' − 3) − 2(2' + X + ' + 1)', '12') + ' = ' + fr('3' + X + ' − 9 − 4' + X + ' − 2', '12') + '  [M1 for common denominator 12]')]),
Q('Factorise completely', [part('(a)', '12' + A_ + B_ + ' − 18' + A_ + '<sup>2</sup>,', 1, 12, B, '6' + A_ + '(2' + B_ + ' − 3' + A_ + ')', ''),
       part('(b)', '4<i>px</i> − 8<i>py</i> + 3<i>qx</i> − 6<i>qy</i>.', 2, 22, B, '(' + X + ' − 2' + Y + ')(4<i>p</i> + 3<i>q</i>)', '4<i>p</i>(' + X + ' − 2' + Y + ') + 3<i>q</i>(' + X + ' − 2' + Y + ')  [M1 for grouping]')]),
Q('Solve', [part('(a)', '5(2' + X + ' − 3) = 3' + X + ' + 13,', 2, 20, X + ' = ' + B, X + ' = 4', '10' + X + ' − 15 = 3' + X + ' + 13 → 7' + X + ' = 28  [M1]'),
       part('(b)', fr('2' + Y + ' + 1', '3') + ' = ' + fr(Y + ' − 4', '2') + '.', 2, 24, Y + ' = ' + B, Y + ' = −14', '2(2' + Y + ' + 1) = 3(' + Y + ' − 4) → 4' + Y + ' + 2 = 3' + Y + ' − 12  [M1 cross-multiply]')]),
Q('The first four terms of a sequence are &nbsp; 5, &nbsp;9, &nbsp;13, &nbsp;17, &nbsp;…', [
       part('(a)', 'Write down the next two terms.', 1, 6, B, '21, 25', ''),
       part('(b)', 'Find an expression, in terms of <i>n</i>, for the <i>n</i>th term of the sequence.', 1, 14, B, '4<i>n</i> + 1', 'Common difference 4; first term 5 = 4(1) + 1'),
       part('(c)', 'Explain whether 2026 is a term of the sequence.', 2, 20, None, 'No.', '4<i>n</i> + 1 = 2026 gives <i>n</i> = 506.25, which is not a whole number, so 2026 is not a term. [M1, A1 with reason]')]),
Q('', [part('(a)', 'A laptop is priced at $1450 before GST. GST of 9% is charged on the price. Calculate the price of the laptop after GST.', 2, 18, '$ ' + B, '$1580.50', '1.09 × 1450 = 1580.50  [M1]'),
       part('(b)', 'Aisha’s monthly pay increased from $2400 to $2580. Calculate the percentage increase in her pay.', 2, 18, B + ' %', '7.5%', fr('2580 − 2400', '2400') + ' × 100% = ' + fr('180', '2400') + ' × 100%  [M1]')]),
Q('A car travels 150 km at an average speed of 60 km/h. It then travels a further 90 km at an average speed of 45 km/h. Calculate the average speed for the whole journey.', [
       part('', '', 3, 30, B + ' km/h', '53.3 km/h (3 s.f.)', 'Time = 150 ÷ 60 + 90 ÷ 45 = 2.5 + 2 = 4.5 h [M1]. Distance = 240 km [M1]. 240 ÷ 4.5 = 53.33… [A1]')]),
Q('In the diagram, <i>AB</i> is parallel to <i>CD</i>. ∠<i>ABE</i> = 48° and ∠<i>CDE</i> = 35°. Find ∠<i>BED</i>, giving reasons for your answer.', [
       part('', '', 3, 34, '∠<i>BED</i> = ' + B + ' °', '83°', 'Draw a line through <i>E</i> parallel to <i>AB</i>. Upper angle = 48° (alt. ∠s, <i>AB</i> // line) [B1]; lower angle = 35° (alt. ∠s, <i>CD</i> // line) [B1]; ∠<i>BED</i> = 48° + 35° = 83° [A1]')], F.g3_parallel_zigzag()),
Q('', [part('(a)', 'Each interior angle of a regular polygon is 156°. Find the number of sides of the polygon.', 2, 20, B, '15', 'Each exterior angle = 180° − 156° = 24° [M1]; 360° ÷ 24° = 15'),
       part('(b)', 'The interior angles of a pentagon are 100°, 2' + X + '°, 3' + X + '°, 110° and 120°. Find the value of ' + X + '.', 2, 22, X + ' = ' + B, X + ' = 42', 'Sum of interior angles = (5 − 2) × 180° = 540° [M1]; 5' + X + ' + 330 = 540 → 5' + X + ' = 210')]),
Q('A line has equation &nbsp;' + Y + ' = 3' + X + ' − 4.', [
       part('(a)', 'Write down the gradient and the <i>y</i>-intercept of the line.', 1, 8, 'gradient = ' + B + ', &nbsp;<i>y</i>-intercept = ' + B, 'gradient 3, <i>y</i>-intercept −4', 'Both needed for B1'),
       part('(b)', 'The point (<i>k</i>, 11) lies on the line. Find the value of <i>k</i>.', 1, 14, '<i>k</i> = ' + B, '<i>k</i> = 5', '3<i>k</i> − 4 = 11 → 3<i>k</i> = 15')]),
Q('The diagram shows a shape made up of a rectangle measuring 14 cm by 8 cm and a semicircle of diameter 8 cm.', [
       part('(a)', 'Calculate the perimeter of the shape.', 2, 22, B + ' cm', '48.6 cm', '14 + 8 + 14 + ½ × π × 8 = 36 + 12.566… = 48.566…  [M1 for semicircle arc]'),
       part('(b)', 'Calculate the area of the shape.', 2, 22, B + ' cm<sup>2</sup>', '137 cm<sup>2</sup>', '14 × 8 + ½ × π × 4<sup>2</sup> = 112 + 25.13… = 137.13…  [M1]')], F.composite_semi(14, 8)),
Q('The pie chart shows how 540 students travel to school.', [
       part('(a)', 'Find the value of ' + X + '.', 1, 8, X + ' = ' + B, X + ' = 60', '360 − 150 − 120 − 30 = 60'),
       part('(b)', 'How many students travel to school by MRT?', 1, 12, B, '180', fr(120, 360) + ' × 540 = 180'),
       part('(c)', 'What fraction of the students travel to school by car? Give your answer in its simplest form.', 1, 10, B, fr(1, 6), fr(60, 360) + ' = ' + fr(1, 6))],
  F.pie([('Bus', 150, '150°'), ('MRT', 120, '120°'), ('Car', 60, 'x°'), ('Walk', 30, '30°')])),
]

G3P2 = [
Q('', [part('(a)', 'Use your calculator to evaluate &nbsp;' + fr(sq('17.3') + ' + 2.6<sup>3</sup>', '4.1 − 0.75<sup>2</sup>') + ', giving your answer correct to 3 significant figures.', 2, 18, B, '6.14', 'Numerator 21.735…, denominator 3.5375 → 6.1442…  [M1 for either correct]'),
       part('(b)', 'Find the largest integer that divides 168, 252 and 420 exactly.', 2, 26, B, '84', '168 = 2<sup>3</sup> × 3 × 7, 252 = 2<sup>2</sup> × 3<sup>2</sup> × 7, 420 = 2<sup>2</sup> × 3 × 5 × 7. HCF = 2<sup>2</sup> × 3 × 7 = 84  [M1 for prime factors]'),
       part('(c)', 'At a bus interchange, Service A leaves every 12 minutes and Service B leaves every 18 minutes. Both services leave together at 07 15. At what time will they next leave together?', 2, 24, B, '07 51', 'LCM of 12 and 18 = 36 minutes [M1]; 07 15 + 36 min = 07 51')]),
Q('', [part('(a)', 'Given that <i>a</i> = −3, <i>b</i> = 2 and <i>c</i> = 5, find the value of &nbsp;' + fr('<i>a</i><sup>2</sup> − 2<i>bc</i>', '<i>a</i> + <i>c</i>') + '.', 2, 20, B, '−5.5', fr('9 − 20', '2') + ' = ' + fr('−11', '2') + '  [M1 for substitution]'),
       part('(b)', 'Expand and simplify &nbsp;−2(3' + X + ' − 4) + 5(' + X + ' + 1) − (' + X + ' − 7).', 2, 22, B, '−2' + X + ' + 20', '−6' + X + ' + 8 + 5' + X + ' + 5 − ' + X + ' + 7  [M1]'),
       part('(c)', 'Mei Ling is ' + X + ' years old. Her brother is 4 years younger than her. Their father is three times as old as Mei Ling.<br>(i) Write down an expression, in terms of ' + X + ', for the sum of their three ages.<br>(ii) The sum of their ages is 81. Find Mei Ling’s age.', 2, 30, '(i) ' + B + '<br>(ii) ' + B + ' years', '(i) 5' + X + ' − 4 &nbsp; (ii) 17 years', '(i) ' + X + ' + (' + X + ' − 4) + 3' + X + ' [B1] &nbsp; (ii) 5' + X + ' − 4 = 81 → ' + X + ' = 17 [B1]')]),
Q('', [part('(a)', 'Solve the equation &nbsp;' + fr(3, X + ' − 2') + ' = ' + fr(5, '2' + X + ' + 1') + '.', 3, 30, X + ' = ' + B, X + ' = −13', '3(2' + X + ' + 1) = 5(' + X + ' − 2) [M1]; 6' + X + ' + 3 = 5' + X + ' − 10 [M1]'),
       part('(b)', 'A shop sells pens at $<i>p</i> each. Each file costs $1.20 more than a pen. Jun buys 5 pens and 3 files for $15.60.<br>(i) Form an equation in <i>p</i> and solve it.<br>(ii) Find the cost of one file.', 3, 32, '(i) <i>p</i> = ' + B + '<br>(ii) $ ' + B, '(i) <i>p</i> = 1.5 &nbsp; (ii) $2.70', '(i) 5<i>p</i> + 3(<i>p</i> + 1.2) = 15.6 [B1]; 8<i>p</i> + 3.6 = 15.6 → <i>p</i> = 1.5 [B1] &nbsp; (ii) 1.50 + 1.20 = 2.70 [B1]')]),
Q('', [part('(a)', 'Tom, Ben and Cal share $840 in the ratio 2 : 5 : 7. How much does Ben receive?', 2, 18, '$ ' + B, '$300', '840 ÷ 14 = 60 per part [M1]; 5 × 60 = 300'),
       part('(b)', 'Cal then gives ' + fr(1, 6) + ' of his share to Tom. Find the new ratio of Tom’s amount to Ben’s amount to Cal’s amount, in its simplest form.', 2, 24, B + ' : ' + B + ' : ' + B, '19 : 30 : 35', 'Tom $120, Ben $300, Cal $420. Cal gives $70 → 190 : 300 : 350 [M1] = 19 : 30 : 35'),
       part('(c)', 'The price of a bag is increased by 20%. The new price is then decreased by 20%. Is the final price the same as the original price? Show working to support your answer.', 2, 22, None, 'No — it is 4% lower.', '1.2 × 0.8 = 0.96, so the final price is 96% of the original [M1], i.e. 4% less [A1].')]),
Q('Answer the whole of this question on the grid provided.<br>The table shows some values of ' + X + ' and ' + Y + ' for the equation &nbsp;' + Y + ' = 2' + X + ' − 3.<table class="vt"><tr><td>' + X + '</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><td>' + Y + '</td><td><i>p</i></td><td>−3</td><td>−1</td><td>1</td><td><i>q</i></td><td>5</td></tr></table>', [
       part('(a)', 'Find the values of <i>p</i> and <i>q</i>.', 1, 8, '<i>p</i> = ' + B + ', &nbsp;<i>q</i> = ' + B, '<i>p</i> = −5, <i>q</i> = 3', 'Both needed'),
       part('(b)', 'Using a scale of 2 cm to represent 1 unit on the ' + X + '-axis and 1 cm to represent 1 unit on the ' + Y + '-axis, draw the graph of ' + Y + ' = 2' + X + ' − 3 for −1 ≤ ' + X + ' ≤ 4 on the grid below.', 2, 0, None, 'Straight line through (−1, −5) and (4, 5)', 'All points plotted correctly [P1], straight line ruled through them [L1]'),
       part('(c)', 'Use your graph to find the value of ' + X + ' when ' + Y + ' = 2.', 1, 4, X + ' = ' + B, X + ' = 2.5', 'Accept 2.4 to 2.6'),
       part('(d)', 'Write down the equation of the line that is parallel to ' + Y + ' = 2' + X + ' − 3 and passes through the point (0, 4).', 2, 10, B, Y + ' = 2' + X + ' + 4', 'Same gradient 2 [B1]; <i>y</i>-intercept 4 [B1]')],
  F.graph_grid(-1, 4, -5, 5, 20, 10), F.graph_grid(-1, 4, -5, 5, 20, 10, ((-1, -5), (4, 5))), 1),
Q('Use a ruler and compasses only. Show all construction lines. <i>(Print this page at 100% / actual size.)</i>', [
       part('(a)', 'Complete the construction of triangle <i>ABC</i> in which <i>AB</i> = 8 cm, <i>BC</i> = 6.5 cm and <i>AC</i> = 7 cm. The side <i>AB</i> has been drawn for you.', 2, 0, None, 'Triangle drawn with <i>C</i> above <i>AB</i>', 'Arcs of radius 7 cm from <i>A</i> and 6.5 cm from <i>B</i> [B1]; triangle completed [B1]'),
       part('(b)', 'Measure ∠<i>ACB</i>.', 1, 0, '∠<i>ACB</i> = ' + B + ' °', '73° (accept 72° to 74°)', ''),
       part('(c)', 'Construct the perpendicular bisector of <i>AB</i>.', 1, 0, None, 'Vertical line through the midpoint of <i>AB</i>', 'Two pairs of arcs [B1]'),
       part('(d)', 'Construct the bisector of angle <i>BAC</i>.', 1, 0, None, 'Bisector at about 25° to <i>AB</i>', 'Arcs shown [B1]'),
       part('(e)', 'The two bisectors meet at <i>P</i>. Measure the length of <i>AP</i>.', 1, 0, '<i>AP</i> = ' + B + ' cm', '4.4 cm (accept 4.3 to 4.5)', '')],
  F.construction(), F.construction(True)),
Q('The diagram shows a prism. Its cross-section is a trapezium with parallel sides 6 cm and 12 cm, slant sides 5 cm and height 4 cm. The prism is 20 cm long.', [
       part('(a)', 'Calculate the volume of the prism.', 2, 22, B + ' cm<sup>3</sup>', '720 cm<sup>3</sup>', 'Area of trapezium = ½(6 + 12)(4) = 36 cm<sup>2</sup> [M1]; 36 × 20 = 720'),
       part('(b)', 'Calculate the total surface area of the prism.', 2, 26, B + ' cm<sup>2</sup>', '632 cm<sup>2</sup>', '2 × 36 + (6 + 12 + 5 + 5) × 20 = 72 + 560  [M1]'),
       part('(c)', 'A closed cylindrical water tank has a radius of 35 cm and a height of 80 cm. Calculate its capacity in litres.', 2, 22, B + ' litres', '308 litres', 'π × 35<sup>2</sup> × 80 = 307 876 cm<sup>3</sup> [M1]; ÷ 1000 = 307.9 ≈ 308')], F.trap_prism()),
Q('Mr Lim is choosing a mobile plan for his daughter. The bar chart shows her mobile data usage over six months.', [
       part('(a)', 'Find her average monthly data usage.', 2, 16, B + ' GB', '33 GB', '28 + 35 + 31 + 40 + 26 + 38 = 198 [M1]; 198 ÷ 6 = 33'),
       part('(b)', 'In what percentage of these months did she use more than 30 GB?', 1, 10, B + ' %', '66.7%', '4 out of 6 months'),
       part('(c)', 'The two plans are:<table class="plans"><tr><th>Plan A</th><td>$18 per month for 30 GB. Each extra 1 GB above 30 GB costs $2.</td></tr><tr><th>Plan B</th><td>$25 per month for unlimited data, with a 12% discount on the monthly fee.</td></tr></table>Calculate the total cost for these six months under each plan.', 3, 28, 'Plan A: $ ' + B + '<br>Plan B: $ ' + B, 'Plan A $156, Plan B $132', 'Plan A: 6 × 18 = 108; extra GB = 5 + 1 + 10 + 8 = 24 → 24 × 2 = 48 [M1]; 108 + 48 = 156 [A1]. Plan B: 6 × 25 × 0.88 = 132 [B1]'),
       part('(d)', 'Which plan should Mr Lim choose? Give a reason for your answer.', 2, 16, None, 'Plan B', 'Plan B is $24 cheaper over the six months, and she often uses more than 30 GB. [B1 choice with reason based on (c), B1 for second supporting reason or the $24 saving]')],
  F.bar_chart(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], [28, 35, 31, 40, 26, 38], 45, 5, 'Data used (GB)', 'Month', minor=1)),
]

# =====================================================================
G2P1 = [
Q('Write down', [part('(a)', 'a prime number between 30 and 40,', 1, 6, B, '31 or 37', ''), part('(b)', 'the cube root of 343.', 1, 6, B, '7', '')]),
Q('Express 360 as a product of its prime factors, giving your answer in index notation.', [part('', '', 2, 24, B, '2<sup>3</sup> × 3<sup>2</sup> × 5', 'Repeated division: 360 → 180 → 90 → 45 → 15 → 5  [M1]')]),
Q('Find', [part('(a)', 'the highest common factor (HCF) of 36 and 60,', 1, 16, B, '12', '36 = 2<sup>2</sup> × 3<sup>2</sup>, 60 = 2<sup>2</sup> × 3 × 5'), part('(b)', 'the lowest common multiple (LCM) of 36 and 60.', 1, 8, B, '180', '2<sup>2</sup> × 3<sup>2</sup> × 5')]),
Q('Evaluate', [part('(a)', '−7 + 3 × (−4) − (−10),', 1, 12, B, '−9', '−7 − 12 + 10'), part('(b)', '(−2)<sup>3</sup> ÷ 4.', 1, 10, B, '−2', '−8 ÷ 4')]),
Q('Arrange these numbers in ascending order: &nbsp; 0.3, &nbsp; ' + fr(1, 3) + ', &nbsp; −0.35, &nbsp; −' + fr(2, 5), [part('', '', 2, 16, '<span class="bl" style="width:80mm"></span>', '−' + fr(2, 5) + ', −0.35, 0.3, ' + fr(1, 3), '−0.4 &lt; −0.35 &lt; 0.3 &lt; 0.333…  [M1 for decimals]')]),
Q('The temperature inside a freezer is −18 °C. The temperature of the kitchen is 27 °C.', [part('(a)', 'Find the difference between the two temperatures.', 1, 8, B + ' °C', '45 °C', '27 − (−18)'),
       part('(b)', 'During a power failure, the temperature inside the freezer rises by 5 °C every hour. Find the temperature inside the freezer after 3 hours.', 1, 12, B + ' °C', '−3 °C', '−18 + 3 × 5')]),
Q('Write 25.0849 correct to', [part('(a)', '2 decimal places,', 1, 6, B, '25.08', ''), part('(b)', '3 significant figures.', 1, 6, B, '25.1', '')]),
Q('By rounding each number correct to 1 significant figure, estimate the value of &nbsp;' + fr('398 × 5.03', '19.6') + '. Show your working.', [part('', '', 2, 20, B, '100', fr('400 × 5', '20') + ' = 100  [M1 for rounding]')]),
Q('Simplify', [part('(a)', '5' + A_ + ' + 3' + B_ + ' − 2' + A_ + ' + ' + B_ + ',', 1, 10, B, '3' + A_ + ' + 4' + B_, ''), part('(b)', '4(2' + X + ' − 3) − 3' + X + '.', 2, 16, B, '5' + X + ' − 12', '8' + X + ' − 12 − 3' + X + '  [M1 for expansion]')]),
Q('Given that <i>p</i> = 4 and <i>q</i> = −3, find the value of 2<i>p</i><sup>2</sup> − 3<i>q</i>.', [part('', '', 2, 16, B, '41', '2(16) − 3(−3) = 32 + 9  [M1]')]),
Q('Factorise', [part('(a)', '6' + X + ' + 15,', 1, 8, B, '3(2' + X + ' + 5)', ''), part('(b)', '8' + A_ + B_ + ' − 12' + A_ + '.', 1, 8, B, '4' + A_ + '(2' + B_ + ' − 3)', '')]),
Q('Solve', [part('(a)', '4' + X + ' − 7 = 21,', 1, 12, X + ' = ' + B, X + ' = 7', ''), part('(b)', '3(' + X + ' + 2) = ' + X + ' − 10.', 2, 18, X + ' = ' + B, X + ' = −8', '3' + X + ' + 6 = ' + X + ' − 10 → 2' + X + ' = −16  [M1]')]),
Q('Solve the equation &nbsp;' + fr('2' + X + ' − 1', '5') + ' = 3.', [part('', '', 2, 16, X + ' = ' + B, X + ' = 8', '2' + X + ' − 1 = 15  [M1]')]),
Q('The first four terms of a sequence are &nbsp; 3, &nbsp;8, &nbsp;13, &nbsp;18, &nbsp;…', [part('(a)', 'Write down the next term.', 1, 4, B, '23', ''), part('(b)', 'Find the 10th term.', 1, 10, B, '48', '3 + 9 × 5'), part('(c)', 'Write down an expression, in terms of <i>n</i>, for the <i>n</i>th term.', 1, 10, B, '5<i>n</i> − 2', '')]),
Q('', [part('(a)', 'Express 45 as a percentage of 180.', 1, 10, B + ' %', '25%', fr(45, 180) + ' × 100%'),
       part('(b)', 'A bag costs $80. It is sold at a discount of 15%. Find the selling price of the bag.', 2, 16, '$ ' + B, '$68', '0.85 × 80  [M1]')]),
Q('Amy and Ben share $350 in the ratio 3 : 4.', [part('(a)', 'How much does Amy receive?', 2, 16, '$ ' + B, '$150', '350 ÷ 7 = 50 [M1]; 3 × 50'),
       part('(b)', 'Ben then gives Amy $25. Find the new ratio of Amy’s amount to Ben’s amount.', 1, 12, B + ' : ' + B, '1 : 1', 'Amy $175, Ben $175')]),
Q('A cyclist travels 36 km in 1 hour 30 minutes.', [part('(a)', 'Find his average speed in km/h.', 1, 10, B + ' km/h', '24 km/h', '36 ÷ 1.5'),
       part('(b)', 'Convert your answer in (a) to m/s.', 1, 10, B + ' m/s', '6.67 m/s', '24 000 ÷ 3600')]),
Q('In the diagram, <i>AOB</i> is a straight line. ∠<i>AOC</i> = 3' + X + '°, ∠<i>COD</i> = 48° and ∠<i>DOB</i> = ' + X + '°. Find the value of ' + X + '.', [part('', '', 2, 16, X + ' = ' + B, X + ' = 33', '3' + X + ' + 48 + ' + X + ' = 180 (adj. ∠s on a str. line) [M1]; 4' + X + ' = 132')], F.straight_line_angles()),
Q('In triangle <i>PQR</i>, <i>PQ</i> = <i>PR</i> and ∠<i>QPR</i> = 40°. Find ∠<i>PQR</i>.', [part('', '', 2, 14, '∠<i>PQR</i> = ' + B + ' °', '70°', '(180° − 40°) ÷ 2 (base ∠s of isos. △) [M1]')], F.isosceles()),
Q('', [part('(a)', 'A trapezium has parallel sides of 9 cm and 15 cm. The distance between the parallel sides is 6 cm. Find the area of the trapezium.', 2, 16, B + ' cm<sup>2</sup>', '72 cm<sup>2</sup>', '½ × (9 + 15) × 6  [M1]'),
       part('(b)', 'A circle has a diameter of 14 cm. Find its circumference.', 1, 12, B + ' cm', '44.0 cm', 'π × 14 = 43.98…')]),
Q('The bar graph shows the number of books read by 30 students in a class last month.', [
       part('(a)', 'How many students read at least 3 books?', 1, 6, B, '11', '6 + 5'),
       part('(b)', 'What percentage of the students read no books?', 1, 8, B + ' %', '10%', fr(3, 30) + ' × 100%'),
       part('(c)', 'Find the total number of books read by the class.', 1, 12, B, '63', '0(3) + 1(7) + 2(9) + 3(6) + 4(5) = 0 + 7 + 18 + 18 + 20'),
       part('(d)', 'Ravi says, “More than half of the class read 2 or more books.” Is he correct? Explain.', 1, 10, None, 'Yes', '9 + 6 + 5 = 20 students, which is more than 15 (half of 30).')],
  F.bar_chart(['0', '1', '2', '3', '4'], [3, 7, 9, 6, 5], 10, 2, 'Number of students', 'Number of books read', minor=1)),
]

G2P2 = [
Q('Use your calculator to evaluate &nbsp;' + fr('5.6<sup>2</sup> − ' + sq('20'), '3.2 × 1.75') + ', giving your answer correct to 3 significant figures.', [part('', '', 2, 16, B, '4.80', '26.887… ÷ 5.6 = 4.8014…  [M1]')]),
Q('Two lights flash at regular intervals. The first flashes every 15 seconds and the second flashes every 25 seconds. They flash together at 9.00 p.m.', [part('(a)', 'At what time will they next flash together?', 2, 18, B, '9.01:15 p.m. (75 seconds later)', 'LCM of 15 and 25 = 75 s [M1]'),
       part('(b)', 'How many times will they flash together in the 10 minutes after 9.00 p.m.?', 1, 10, B, '8', '600 s ÷ 75 s = 8')]),
Q('A teacher has 48 apples and 72 oranges. She packs them into identical gift bags so that every bag has the same number of apples and the same number of oranges, with none left over.', [
       part('(a)', 'Find the largest number of gift bags she can pack.', 2, 18, B, '24', 'HCF of 48 and 72 = 24  [M1 for prime factors or listing]'),
       part('(b)', 'How many apples and how many oranges are there in each bag?', 1, 8, B + ' apples, ' + B + ' oranges', '2 apples, 3 oranges', '48 ÷ 24, 72 ÷ 24')]),
Q('In a building, the ground floor is level 0 and the basement levels are written as negative numbers. A lift starts at level 3, goes up 7 levels and then goes down 12 levels. At which level does it stop? Show your working.', [part('', '', 2, 12, 'Level ' + B, 'Level −2 (Basement 2)', '3 + 7 − 12  [M1]')]),
Q('Simplify', [part('(a)', '2(3' + X + ' + 4) − 5(' + X + ' − 1),', 2, 16, B, X + ' + 13', '6' + X + ' + 8 − 5' + X + ' + 5  [M1]'),
       part('(b)', fr('2' + X, 3) + ' + ' + fr(X, 4) + '.', 2, 16, B, fr('11' + X, 12), fr('8' + X + ' + 3' + X, 12) + '  [M1]')]),
Q('A pen costs $' + X + '. A book costs $3 more than a pen.', [part('(a)', 'Write down an expression for the cost of a book.', 1, 4, '$ ' + B, '$(' + X + ' + 3)', ''),
       part('(b)', 'Find an expression, in terms of ' + X + ', for the total cost of 4 pens and 2 books. Simplify your answer.', 1, 10, '$ ' + B, '$(6' + X + ' + 6)', '4' + X + ' + 2(' + X + ' + 3)'),
       part('(c)', 'The total cost of 4 pens and 2 books is $33. Find the cost of a pen.', 2, 16, '$ ' + B, '$4.50', '6' + X + ' + 6 = 33 → 6' + X + ' = 27  [M1]')]),
Q('Solve the equation &nbsp;5 − 2(' + X + ' − 3) = 3' + X + ' + 1.', [part('', '', 3, 24, X + ' = ' + B, X + ' = 2', '5 − 2' + X + ' + 6 = 3' + X + ' + 1 [M1]; 10 = 5' + X + ' [M1]')]),
Q('', [part('(a)', 'A restaurant bill comes to $120 before charges. A 10% service charge is added, and then 9% GST is charged on the total. Find the amount to pay.', 2, 18, '$ ' + B, '$143.88', '120 × 1.1 = 132 [M1]; 132 × 1.09 = 143.88'),
       part('(b)', 'The price of a phone increased from $800 to $920. Find the percentage increase.', 2, 16, B + ' %', '15%', fr(120, 800) + ' × 100%  [M1]')]),
Q('A train leaves at 08 45 and arrives at 11 15. It travels a distance of 300 km.', [part('(a)', 'How long does the journey take?', 1, 8, B + ' h ' + B + ' min', '2 h 30 min', ''),
       part('(b)', 'Find the average speed of the train.', 1, 10, B + ' km/h', '120 km/h', '300 ÷ 2.5')]),
Q('A recipe uses flour, sugar and butter in the ratio 5 : 2 : 3 by mass.', [part('(a)', 'Mrs Goh uses 400 g of flour. How much butter does she need?', 2, 16, B + ' g', '240 g', '400 ÷ 5 = 80 g per part [M1]; 3 × 80'),
       part('(b)', 'Another time, she uses 150 g of sugar. Find the total mass of flour, sugar and butter.', 1, 12, B + ' g', '750 g', '150 ÷ 2 = 75; 10 × 75')]),
Q('In the diagram, <i>AB</i> is parallel to <i>CD</i>. The line <i>EF</i> cuts <i>AB</i> at <i>P</i> and <i>CD</i> at <i>Q</i>. ∠<i>EPB</i> = 118°. Find, giving reasons,', [
       part('(a)', 'the value of ' + X + ',', 1, 10, X + ' = ' + B, X + ' = 62', '180 − 118 (adj. ∠s on a str. line)'),
       part('(b)', 'the value of ' + Y + '.', 2, 12, Y + ' = ' + B, Y + ' = 118', X + '° + ' + Y + '° = 180° (int. ∠s, <i>AB</i> // <i>CD</i>) [M1]')], F.parallel_transversal()),
Q('In the diagram, <i>BCD</i> is a straight line. ∠<i>BAC</i> = 54° and ∠<i>ACD</i> = 121°. Find the value of ' + X + '.', [part('', '', 2, 12, X + ' = ' + B, X + ' = 67', '121 − 54 (ext. ∠ of △ = sum of int. opp. ∠s) [M1]')], F.ext_angle()),
Q('A garden is made up of a rectangle measuring 20 m by 12 m and a semicircle of diameter 12 m, as shown.', [
       part('(a)', 'Calculate the perimeter of the garden.', 2, 18, B + ' m', '70.8 m', '20 + 12 + 20 + ½ × π × 12 = 52 + 18.85  [M1]'),
       part('(b)', 'Calculate the area of the garden.', 2, 18, B + ' m<sup>2</sup>', '297 m<sup>2</sup>', '240 + ½ × π × 6<sup>2</sup> = 240 + 56.55  [M1]')], F.composite_semi(20, 12, 'm')),
Q('A closed cylindrical can has a radius of 4 cm and a height of 11 cm.', [
       part('(a)', 'Calculate the volume of the can.', 2, 16, B + ' cm<sup>3</sup>', '553 cm<sup>3</sup>', 'π × 4<sup>2</sup> × 11 = 552.9…  [M1]'),
       part('(b)', 'Calculate the total surface area of the can.', 2, 20, B + ' cm<sup>2</sup>', '377 cm<sup>2</sup>', '2 × π × 4<sup>2</sup> + 2 × π × 4 × 11 = 32π + 88π = 120π  [M1]'),
       part('(c)', 'The cans are packed upright in a box measuring 32 cm by 24 cm by 11 cm. Find the greatest number of cans that can fit in the box.', 1, 12, B, '12', 'Diameter 8 cm: 32 ÷ 8 = 4, 24 ÷ 8 = 3, 4 × 3 = 12'),
       part('(d)', 'Find the volume of the space in the box that is not taken up by the cans.', 2, 18, B + ' cm<sup>3</sup>', '1810 cm<sup>3</sup>', '32 × 24 × 11 = 8448 [M1]; 8448 − 12 × 552.92 = 1813.0 ≈ 1810')], F.cylinder('4 cm', '11 cm')),
Q('The pie chart shows the CCA groups of 120 students.', [
       part('(a)', 'Find the value of ' + X + '.', 1, 6, X + ' = ' + B, X + ' = 48', '360 − 150 − 90 − 72'),
       part('(b)', 'How many students are in Uniformed Groups?', 1, 8, B, '30', fr(90, 360) + ' × 120'),
       part('(c)', 'What percentage of the students are in Performing Arts?', 1, 8, B + ' %', '20%', fr(72, 360) + ' × 100%'),
       part('(d)', 'Find the ratio of the number of students in Sports to the number in Clubs. Give your answer in its simplest form.', 1, 8, B + ' : ' + B, '25 : 8', '150 : 48')],
  F.pie([('Sports', 150, '150°'), ('Uniformed', 90, '90°'), ('Perf. Arts', 72, '72°'), ('Clubs', 48, 'x°')])),
]

# =====================================================================
G1P1 = [
Q('', [part('(a)', 'Write 3 045 207 in words.', 1, 6, '<span class="bl" style="width:130mm"></span>', 'Three million, forty-five thousand, two hundred and seven', ''),
       part('(b)', 'What is the value of the digit 4 in 3 045 207?', 1, 4, B, '40 000', '')]),
Q('Round', [part('(a)', '47 862 to the nearest thousand,', 1, 4, B, '48 000', ''), part('(b)', '6.387 to 1 decimal place.', 1, 4, B, '6.4', '')]),
Q('Calculate', [part('(a)', fr(3, 4) + ' + ' + fr(2, 5) + ', giving your answer as a mixed number,', 1, 10, B, '1' + fr(3, 20), fr(15, 20) + ' + ' + fr(8, 20) + ' = ' + fr(23, 20)), part('(b)', '2.4 × 0.35.', 1, 8, B, '0.84', '')]),
Q('', [part('(a)', 'Arrange these numbers in increasing order: &nbsp; −5, &nbsp;3, &nbsp;−1, &nbsp;0, &nbsp;−8', 1, 6, '<span class="bl" style="width:80mm"></span>', '−8, −5, −1, 0, 3', ''),
       part('(b)', 'The temperature in Seoul is −3 °C. The temperature in Singapore is 31 °C. Find the difference between the two temperatures.', 1, 10, B + ' °C', '34 °C', '31 − (−3)')]),
Q('Calculate &nbsp;48 + 12 ÷ 4 × 3 − 5. Show your working.', [part('', '', 2, 16, B, '52', '12 ÷ 4 × 3 = 9 [M1]; 48 + 9 − 5')]),
Q('Siti has $60. She spends ' + fr(2, 5) + ' of it on food and ' + fr(1, 4) + ' of it on transport. How much money does she have left?', [part('', '', 2, 20, '$ ' + B, '$21', 'Food $24, transport $15 [M1]; 60 − 24 − 15')]),
Q('Write 0.65 as', [part('(a)', 'a fraction in its simplest form,', 1, 8, B, fr(13, 20), fr(65, 100)), part('(b)', 'a percentage.', 1, 4, B + ' %', '65%', '')]),
Q('', [part('(a)', 'Find 15% of $240.', 1, 10, '$ ' + B, '$36', '0.15 × 240'),
       part('(b)', 'A shirt costs $40. During a sale, there is a 25% discount. Find the sale price of the shirt.', 2, 16, '$ ' + B, '$30', 'Discount = 0.25 × 40 = $10 [M1]; 40 − 10')]),
Q('', [part('(a)', 'In a club, there are 12 boys and 18 girls. Find the ratio of the number of boys to the number of girls in its simplest form.', 1, 10, B + ' : ' + B, '2 : 3', '12 : 18'),
       part('(b)', 'Ali and Bala share $90 in the ratio 4 : 5. How much does Bala get?', 2, 16, '$ ' + B, '$50', '90 ÷ 9 = 10 per part [M1]; 5 × 10')]),
Q('Simplify', [part('(a)', '4<i>a</i> + 7<i>a</i> − 3<i>a</i>,', 1, 6, B, '8<i>a</i>', ''), part('(b)', '5' + X + ' + 2' + Y + ' − 3' + X + ' + 4' + Y + '.', 1, 10, B, '2' + X + ' + 6' + Y, '')]),
Q('Find the value of 3<i>m</i> + 2<i>n</i> when <i>m</i> = 5 and <i>n</i> = −2.', [part('', '', 2, 14, B, '11', '3(5) + 2(−2) = 15 − 4  [M1]')]),
Q('A pizza costs $<i>p</i>. A drink costs $5.', [part('(a)', 'Write down an expression for the total cost of 3 pizzas and 1 drink.', 1, 6, '$ ' + B, '$(3<i>p</i> + 5)', ''),
       part('(b)', 'Find the total cost when <i>p</i> = 12.', 1, 8, '$ ' + B, '$41', '3(12) + 5')]),
Q('', [part('(a)', 'What type of angle is 125°?', 1, 4, B, 'Obtuse angle', ''),
       part('(b)', 'Two angles on a straight line are 58° and ' + X + '°. Find the value of ' + X + '.', 1, 8, X + ' = ' + B, X + ' = 122', '180 − 58')]),
Q('The diagram shows three angles at a point. Find the value of ' + X + '.', [part('', '', 2, 12, X + ' = ' + B, X + ' = 130', '360 − 90 − 140 (∠s at a point) [M1]')], F.angles_at_point()),
Q('', [part('(a)', 'How many lines of symmetry does a rectangle have?', 1, 4, B, '2', ''),
       part('(b)', 'What is the order of rotational symmetry of a regular hexagon?', 1, 4, B, '6', ''),
       part('(c)', 'On the grid below, shade more squares so that the dashed line is a line of symmetry of the whole figure.', 2, 0, None, 'See diagram: mirror image of the shaded squares', 'All squares correct [B2]; at most 2 errors [B1]')], F.sym_grid(), F.sym_grid(True), 2),
Q('A rectangle measures 12 cm by 7 cm.', [part('(a)', 'Find its perimeter.', 1, 8, B + ' cm', '38 cm', '2 × (12 + 7)'), part('(b)', 'Find its area.', 1, 6, B + ' cm<sup>2</sup>', '84 cm<sup>2</sup>', '12 × 7'),
       part('(c)', 'A square has the same perimeter as the rectangle. Find the length of one side of the square.', 1, 8, B + ' cm', '9.5 cm', '38 ÷ 4')]),
Q('Find the area of', [part('(a)', 'the triangle,', 1, 8, B + ' cm<sup>2</sup>', '30 cm<sup>2</sup>', '½ × 10 × 6'), part('(b)', 'the parallelogram.', 1, 8, B + ' cm<sup>2</sup>', '45 cm<sup>2</sup>', '9 × 5')], F.tri_para()),
Q('A circle has a radius of 7 cm. Use the π button on your calculator to find its area, correct to 3 significant figures.', [part('', '', 2, 14, B + ' cm<sup>2</sup>', '154 cm<sup>2</sup>', 'π × 7<sup>2</sup> = 153.9…  [M1]')]),
Q('Find the volume of', [part('(a)', 'a cuboid measuring 8 cm by 5 cm by 4 cm,', 1, 8, B + ' cm<sup>3</sup>', '160 cm<sup>3</sup>', '8 × 5 × 4'), part('(b)', 'a cube with edges of 3 cm.', 1, 6, B + ' cm<sup>3</sup>', '27 cm<sup>3</sup>', '3 × 3 × 3')]),
Q('The pictogram shows the number of books borrowed from a class library on five days.', [
       part('(a)', 'How many books were borrowed on Wednesday?', 1, 4, B, '10', '2½ × 4'),
       part('(b)', 'On which day were the most books borrowed?', 1, 4, B, 'Friday', ''),
       part('(c)', 'Find the total number of books borrowed over the five days.', 1, 8, B, '82', '12 + 20 + 10 + 16 + 24')], F.pictogram()),
Q('Wei Jie buys 3 notebooks at $2.35 each. He pays with a $10 note. How much change does he receive?', [part('', '', 2, 11, '$ ' + B, '$2.95', '3 × 2.35 = 7.05 [M1]; 10 − 7.05')]),
Q('A printer prints 24 pages per minute. How long does it take to print 180 pages?', [part('', '', 2, 10, B + ' minutes', '7.5 minutes (7 min 30 s)', '180 ÷ 24  [M1]')]),
]

G1P2 = [
Q('Use your calculator to find the value of', [part('(a)', '(12.6 + 3.85) × 2.4,', 1, 8, B, '39.48', ''), part('(b)', sq('196') + ' + 2<sup>3</sup>.', 1, 8, B, '22', '14 + 8'),
       part('(c)', 'Round your answer to (a) to the nearest whole number.', 1, 4, B, '39', '')]),
Q('', [part('(a)', 'List all the factors of 24.', 1, 6, '<span class="bl" style="width:80mm"></span>', '1, 2, 3, 4, 6, 8, 12, 24', ''), part('(b)', 'Write down the first three multiples of 7.', 1, 4, B, '7, 14, 21', ''),
       part('(c)', 'Write down a prime number between 20 and 30.', 1, 4, B, '23 or 29', '')]),
Q('Mrs Tan buys 3 kg of rice at $2.80 per kg and 4 packets of noodles at $1.65 per packet.', [part('(a)', 'Find the total cost.', 2, 16, '$ ' + B, '$15.00', '3 × 2.80 = 8.40, 4 × 1.65 = 6.60 [M1]'),
       part('(b)', 'She pays with a $20 note. How much change does she get?', 1, 6, '$ ' + B, '$5.00', '')]),
Q('In a class of 40 students, 15 students wear spectacles.', [part('(a)', 'What percentage of the class wear spectacles?', 1, 10, B + ' %', '37.5%', fr(15, 40) + ' × 100%'),
       part('(b)', 'What percentage of the class do not wear spectacles?', 1, 6, B + ' %', '62.5%', '100 − 37.5')]),
Q('The bus fare increased from $1.20 to $1.32. Find the percentage increase.', [part('', '', 2, 14, B + ' %', '10%', fr('0.12', '1.20') + ' × 100%  [M1]')]),
Q('A television costs $650 before GST. GST of 9% is added. Find the price of the television after GST.', [part('', '', 2, 14, '$ ' + B, '$708.50', '0.09 × 650 = 58.50 [M1]; 650 + 58.50')]),
Q('A drink is made by mixing syrup and water in the ratio 1 : 4.', [part('(a)', 'How much water is needed for 300 ml of syrup?', 1, 8, B + ' ml', '1200 ml', '4 × 300'),
       part('(b)', 'How much syrup is needed to make 2 litres of the drink?', 2, 14, B + ' ml', '400 ml', '2000 ml ÷ 5 parts = 400 ml per part [M1]')]),
Q('A car uses 8 litres of petrol for every 100 km travelled.', [part('(a)', 'How much petrol does it use to travel 350 km?', 1, 8, B + ' litres', '28 litres', '3.5 × 8'),
       part('(b)', 'Petrol costs $2.85 per litre. Find the cost of the petrol for the 350 km trip.', 1, 8, '$ ' + B, '$79.80', '28 × 2.85'),
       part('(c)', 'The car takes 5 hours to travel the 350 km. Find its average speed.', 1, 8, B + ' km/h', '70 km/h', '350 ÷ 5')]),
Q('The length of a rectangle is (' + X + ' + 5) cm and its breadth is ' + X + ' cm.', [part('(a)', 'Write down an expression, in terms of ' + X + ', for the perimeter of the rectangle. Simplify your answer.', 2, 14, B + ' cm', '(4' + X + ' + 10) cm', '2(' + X + ' + 5) + 2' + X + '  [M1]'),
       part('(b)', 'Find the perimeter when ' + X + ' = 6.', 1, 8, B + ' cm', '34 cm', '4(6) + 10')]),
Q('Find the values of ' + X + ' and ' + Y + ' in the triangles below.', [part('(a)', '', 1, 8, X + ' = ' + B, X + ' = 65', '180 − 47 − 68 (∠ sum of △)'),
       part('(b)', 'The triangle is isosceles.', 2, 12, Y + ' = ' + B, Y + ' = 65', '(180 − 50) ÷ 2  [M1]')], F.triangles_g1()),
Q('In the diagram, <i>AOB</i> and <i>DOE</i> are straight lines and ∠<i>AOC</i> = 90°.', [part('(a)', 'Find the value of <i>a</i>.', 1, 8, '<i>a</i> = ' + B, '<i>a</i> = 55', '180 − 90 − 35 (∠s on a str. line)'),
       part('(b)', 'Find the value of <i>b</i>.', 1, 6, '<i>b</i> = ' + B, '<i>b</i> = 35', 'vert. opp. ∠s')], F.line_angles_g1()),
Q('Look at these letters: &nbsp; <b>A &nbsp; H &nbsp; N &nbsp; T &nbsp; Z</b>', [part('(a)', 'Which letters have at least one line of symmetry?', 1, 4, B, 'A, H, T', ''),
       part('(b)', 'Which letters have rotational symmetry of order 2?', 1, 4, B, 'H, N, Z', '')]),
Q('The diagram shows the floor plan of a room. All corners are right angles.', [
       part('(a)', 'Find the perimeter of the room.', 2, 16, B + ' m', '28 m', '8 + 6 + 3 + 2 + 5 + 4 = 28 [M1 for finding missing sides 5 m and 4 m]'),
       part('(b)', 'Find the area of the floor.', 2, 16, B + ' m<sup>2</sup>', '42 m<sup>2</sup>', '8 × 6 − 3 × 2 = 48 − 6  [M1]'),
       part('(c)', 'The floor is covered with square tiles of side 0.5 m. How many tiles are needed?', 1, 10, B, '168', 'Each tile 0.25 m<sup>2</sup>; 42 ÷ 0.25'),
       part('(d)', 'Tiles are sold in boxes of 10. Each box costs $36. Find the cost of buying enough boxes of tiles.', 2, 14, '$ ' + B, '$612', '168 ÷ 10 = 16.8 → 17 boxes [M1]; 17 × 36')], F.l_shape()),
Q('A fish tank is a cuboid measuring 60 cm by 30 cm by 40 cm. It has no lid.', [
       part('(a)', 'Find the volume of the tank in cm<sup>3</sup>.', 1, 8, B + ' cm<sup>3</sup>', '72 000 cm<sup>3</sup>', '60 × 30 × 40'),
       part('(b)', 'Write your answer to (a) in litres.', 1, 6, B + ' litres', '72 litres', '1000 cm<sup>3</sup> = 1 litre'),
       part('(c)', 'The tank is filled with water to ' + fr(3, 4) + ' of its height. Find the volume of water in litres.', 2, 14, B + ' litres', '54 litres', 'Height of water 30 cm [M1]; 60 × 30 × 30 = 54 000 cm<sup>3</sup>'),
       part('(d)', 'Find the total area of glass used to make the tank.', 2, 18, B + ' cm<sup>2</sup>', '9000 cm<sup>2</sup>', 'Base 60 × 30 = 1800; front and back 2 × 60 × 40 = 4800; sides 2 × 30 × 40 = 2400 [M1]'),
       part('(e)', 'Each fish needs at least 4 litres of water. What is the greatest number of fish that can be kept in the tank in (c)?', 1, 10, B, '13', '54 ÷ 4 = 13.5, so 13 fish')], F.cuboid('60 cm', '30 cm', '40 cm', True)),
Q('The bar graph shows the number of students absent from school on five days.', [
       part('(a)', 'Find the total number of absences over the five days.', 1, 6, B, '30', '5 + 8 + 3 + 6 + 8'),
       part('(b)', 'On which days were the most students absent?', 1, 4, B, 'Tuesday and Friday', ''),
       part('(c)', 'Find the average number of students absent per day.', 1, 8, B, '6', '30 ÷ 5'),
       part('(d)', 'Express the number absent on Wednesday as a fraction of the total number of absences. Give your answer in its simplest form.', 1, 8, B, fr(1, 10), fr(3, 30)),
       part('(e)', 'There are 40 students in the level. What percentage of them were absent on Monday?', 1, 8, B + ' %', '12.5%', fr(5, 40) + ' × 100%')],
  F.bar_chart(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], [5, 8, 3, 6, 8], 10, 2, 'Number of students absent', 'Day', minor=1)),
]

D = '1 hour 15 minutes'
SETS = [mset(1, 'G3', [('Paper 1', D, G3P1), ('Paper 2', D, G3P2)]),
        mset(1, 'G2', [('Paper 1', D, G2P1), ('Paper 2', D, G2P2)]),
        mset(1, 'G1', [('Paper 1', D, G1P1), ('Paper 2', D, G1P2)], acc=False)]

# topics per question (label, notes slug) and sample questions (paper index, question index) for the website
TOPICS = {
'sec-1-g3-maths': [[('Prime factorisation and perfect squares','primes-hcf-lcm'),('HCF and LCM','primes-hcf-lcm'),('Real numbers: ordering and irrational numbers','integers-rational-real-numbers'),('Negative numbers in context','integers-rational-real-numbers'),('Significant figures and estimation','approximation-estimation'),('Simplifying expressions and algebraic fractions','basic-algebra'),('Factorisation by grouping','basic-algebra'),('Linear equations with brackets and fractions','linear-equations'),('Number patterns and the nth term','number-patterns'),('Percentage: GST and percentage increase','percentage'),('Average speed','ratio-rate-speed'),('Angles with parallel lines','angles-triangles-polygons'),('Interior and exterior angles of polygons','angles-triangles-polygons'),('Gradient and y-intercept','linear-graphs-gradient'),('Perimeter and area with a semicircle','mensuration'),('Pie charts','data-handling')],
        [('Calculator work, HCF and LCM in context','primes-hcf-lcm'),('Substitution, expansion and forming expressions','basic-algebra'),('Fractional equations and a word problem','linear-equations'),('Ratio and repeated percentage change','ratio-rate-speed'),('Drawing the graph of y = 2x − 3','linear-graphs-gradient'),('Geometrical construction: triangle and bisectors',None),('Volume and surface area of a prism; cylinder capacity','mensuration'),('Real-life problem: choosing a mobile plan','data-handling')]],
'sec-1-g2-maths': [[('Prime numbers and cube roots','primes-hcf-lcm'),('Prime factorisation','primes-hcf-lcm'),('HCF and LCM','primes-hcf-lcm'),('Operations with negative numbers','integers-rational-real-numbers'),('Ordering fractions and decimals','integers-rational-real-numbers'),('Negative numbers in context','integers-rational-real-numbers'),('Decimal places and significant figures','approximation-estimation'),('Estimation','approximation-estimation'),('Simplifying and expanding','basic-algebra'),('Substitution','basic-algebra'),('Factorisation','basic-algebra'),('Linear equations','linear-equations'),('Equations with fractions','linear-equations'),('Number patterns','number-patterns'),('Percentage and discount','percentage'),('Ratio','ratio-rate-speed'),('Speed and unit conversion','ratio-rate-speed'),('Angles on a straight line','angles-triangles-polygons'),('Isosceles triangles','angles-triangles-polygons'),('Area of a trapezium; circumference','mensuration'),('Bar graphs','data-handling')],
        [('Calculator evaluation','approximation-estimation'),('LCM word problem','primes-hcf-lcm'),('HCF word problem','primes-hcf-lcm'),('Negative numbers in context','integers-rational-real-numbers'),('Simplifying expressions and algebraic fractions','basic-algebra'),('Forming and solving equations','linear-equations'),('Linear equations with brackets','linear-equations'),('Service charge, GST and percentage increase','percentage'),('Time and average speed','ratio-rate-speed'),('Ratio in a recipe','ratio-rate-speed'),('Angles with parallel lines','angles-triangles-polygons'),('Exterior angle of a triangle','angles-triangles-polygons'),('Composite figure: perimeter and area','mensuration'),('Cylinder: volume, surface area and packing','mensuration'),('Pie charts','data-handling')]],
'sec-1-g1-maths': [[('Place value','integers-rational-real-numbers'),('Rounding','approximation-estimation'),('Fractions and decimals',None),('Negative numbers','integers-rational-real-numbers'),('Order of operations',None),('Fraction of a quantity',None),('Fractions, decimals and percentages','percentage'),('Percentage and discount','percentage'),('Ratio','ratio-rate-speed'),('Simplifying algebra','basic-algebra'),('Substitution','basic-algebra'),('Writing algebraic expressions','basic-algebra'),('Types of angles; angles on a straight line','angles-triangles-polygons'),('Angles at a point','angles-triangles-polygons'),('Line and rotational symmetry',None),('Perimeter and area of a rectangle','mensuration'),('Area of a triangle and parallelogram','mensuration'),('Area of a circle','mensuration'),('Volume of a cuboid and cube','mensuration'),('Pictograms','data-handling'),('Money',None),('Rate','ratio-rate-speed')],
        [('Calculator work and rounding','approximation-estimation'),('Factors, multiples and primes','primes-hcf-lcm'),('Money',None),('Percentage','percentage'),('Percentage increase','percentage'),('GST','percentage'),('Ratio: mixing a drink','ratio-rate-speed'),('Rate and speed','ratio-rate-speed'),('Algebra: perimeter of a rectangle','basic-algebra'),('Angles in triangles','angles-triangles-polygons'),('Angles on a straight line; vertically opposite angles','angles-triangles-polygons'),('Symmetry of letters',None),('Floor plan: perimeter, area and tiling cost','mensuration'),('Fish tank: volume and surface area','mensuration'),('Bar graphs','data-handling')]],
}
SAMPLES = {'sec-1-g3-maths': [(0, 0), (0, 11), (1, 7)], 'sec-1-g2-maths': [(0, 11), (1, 10), (1, 13)], 'sec-1-g1-maths': [(0, 5), (0, 13), (1, 12)]}
