# Sec 3 G3 Physics end-of-year style content (Sec 3 topics: measurement to thermal physics).
from render_sci import M, S, p
import scifigs as G
MEAS, DENS = 'sec-1-physics:physical-quantities-measurement', 'sec-1-physics:density'
KIN, DYN, TURN, PRES, ENG = 'sec-3-physics:kinematics', 'sec-3-physics:dynamics', 'sec-3-physics:turning-effect-stability', 'sec-3-physics:pressure', 'sec-3-physics:energy-work-power'
THER, HEAT = 'sec-4-physics:thermal-properties', 'sec-2-physics:heat-transfer'

MCQ = [
 M('Physical quantities', MEAS, 'Which of these is an SI base unit?', ['newton', 'joule', 'kilogram', 'watt'], 'C', 'The kilogram is a base unit; the others are derived units.'),
 M('Physical quantities', MEAS, 'What is 2.5 mm in metres?', ['2.5 × 10<sup>−2</sup> m', '2.5 × 10<sup>−3</sup> m', '2.5 × 10<sup>−6</sup> m', '2.5 × 10<sup>3</sup> m'], 'B', '1 mm = 10<sup>−3</sup> m.'),
 M('Measurement', MEAS, 'A pendulum makes 20 complete oscillations in 30.0 s. What is its period?', ['0.67 s', '1.5 s', '15 s', '600 s'], 'B', 'Period = 30.0 ÷ 20 = 1.5 s. Timing many oscillations reduces the error.'),
 M('Measurement', MEAS, 'On a pair of vernier calipers, the main scale reads 2.3 cm and the 6th vernier mark lines up with the main scale. Each vernier division is 0.01 cm. There is no zero error. What is the reading?', ['2.36 cm', '2.306 cm', '2.63 cm', '2.9 cm'], 'A', '2.3 + 6 × 0.01 = 2.36 cm.'),
 M('Scalars and vectors', MEAS, 'Which pair contains two vector quantities?', ['mass and weight', 'speed and velocity', 'displacement and acceleration', 'distance and time'], 'C', 'Both displacement and acceleration have direction.'),
 M('Kinematics', KIN, 'A train travels 1.2 km in 1 minute 20 seconds. What is its average speed?', ['15 m/s', '0.9 m/s', '25 m/s', '1.5 m/s'], 'A', '1200 m ÷ 80 s = 15 m/s.'),
 M('Kinematics', KIN, 'The distance–time graph of an object is a horizontal line. What does this show?', ['The object moves at constant speed.', 'The object is accelerating.', 'The object is at rest.', 'The object is decelerating.'], 'C', 'Distance does not change with time.'),
 M('Kinematics', KIN, 'A car speeds up from 10 m/s to 25 m/s in 5.0 s. What is its acceleration?', ['2.0 m/s²', '3.0 m/s²', '5.0 m/s²', '7.0 m/s²'], 'B', '(25 − 10) ÷ 5.0 = 3.0 m/s².'),
 M('Kinematics', KIN, 'A ball falls through the air from a great height. What happens to its acceleration as it falls?', ['It stays at 10 m/s².', 'It increases.', 'It decreases to zero.', 'It becomes negative.'], 'C', 'Air resistance grows with speed, so the resultant force (and acceleration) falls to zero at terminal velocity.'),
 M('Dynamics', DYN, 'A man pushes on a wall with a force of 50 N. What force does the wall exert on the man?', ['0 N', '25 N, towards the man', '50 N, towards the man', '50 N, towards the wall'], 'C', 'Newton’s third law: equal and opposite forces on different bodies.'),
 M('Dynamics', DYN, 'Passengers on a bus lurch forward when the bus brakes suddenly. Which property explains this?', ['weight', 'inertia', 'friction', 'pressure'], 'B', 'Their bodies tend to keep moving at the same velocity.'),
 M('Dynamics', DYN, 'What resultant force is needed to give a 1200 kg car an acceleration of 2.5 m/s²?', ['480 N', '1200 N', '3000 N', '30 000 N'], 'C', 'F = ma = 1200 × 2.5 = 3000 N.'),
 M('Density', DENS, 'A metal block has a mass of 200 g and a volume of 25 cm³. What is its density?', ['0.125 g/cm³', '8.0 g/cm³', '50 g/cm³', '5000 g/cm³'], 'B', '200 ÷ 25 = 8.0 g/cm³.'),
 M('Density', DENS, 'Which object floats in water (density 1.0 g/cm³)?', ['iron, 7.9 g/cm³', 'glass, 2.5 g/cm³', 'cork, 0.24 g/cm³', 'aluminium, 2.7 g/cm³'], 'C', 'Objects less dense than water float.'),
 M('Mass and weight', DYN, 'Which statement about mass and weight is correct?', ['Mass is a force measured in newtons.', 'Weight is the same everywhere in the universe.', 'Mass is measured in kilograms and does not depend on location.', 'Weight is measured with a beam balance.'], 'C', 'Weight depends on g; mass does not.'),
 M('Moments', TURN, 'A force of 40 N is applied at right angles to the end of a spanner 0.25 m long. What is the moment about the nut?', ['10 N m', '40 N m', '160 N m', '0.0063 N m'], 'A', 'Moment = 40 × 0.25 = 10 N m.'),
 M('Centre of gravity', TURN, 'A piece of card hangs freely from a pin. Where does its centre of gravity come to rest?', ['directly above the pin', 'directly below the pin', 'at the edge of the card', 'anywhere on the card'], 'B', 'The weight then has no moment about the pin.'),
 M('Equilibrium', TURN, 'Which conditions must be met for an object to be in equilibrium?', ['resultant force zero only', 'resultant moment zero only', 'resultant force zero and resultant moment zero', 'all forces equal in size'], 'C', 'Both are needed: no linear acceleration and no turning.'),
 M('Pressure', PRES, 'Why do tractors have wide tyres?', ['to increase the pressure on the ground', 'to reduce the pressure on soft ground', 'to increase the weight', 'to increase friction only'], 'B', 'A larger area means lower pressure, so they sink less.'),
 M('Pressure', PRES, 'In a hydraulic press, a force of 50 N acts on a piston of area 0.010 m². The large piston has an area of 0.50 m². What force does the large piston exert?', ['1.0 N', '250 N', '2500 N', '25 000 N'], 'C', 'p = 50 ÷ 0.010 = 5000 Pa; F = 5000 × 0.50 = 2500 N.'),
 M('Pressure', PRES, 'A water tank is 3.0 m deep. The density of water is 1000 kg/m³. What is the pressure due to the water at the bottom of the tank?', ['300 Pa', '3000 Pa', '30 000 Pa', '300 000 Pa'], 'C', 'p = hρg = 3.0 × 1000 × 10 = 30 000 Pa.'),
 M('Energy', ENG, 'What is the kinetic energy of a 2.0 kg trolley moving at 3.0 m/s?', ['3.0 J', '6.0 J', '9.0 J', '18 J'], 'C', '½ × 2.0 × 3.0² = 9.0 J.'),
 M('Work done', ENG, 'A force of 20 N pushes a box 5.0 m along the floor in the direction of the force. How much work is done?', ['4.0 J', '25 J', '100 J', '200 J'], 'C', 'W = Fs = 20 × 5.0 = 100 J.'),
 M('Efficiency', ENG, 'A lamp is supplied with 60 J of electrical energy and gives out 6.0 J of light energy. What is its efficiency?', ['6%', '10%', '54%', '90%'], 'B', '6.0 ÷ 60 × 100% = 10%.'),
 M('Energy resources', ENG, 'Which energy resource is non-renewable?', ['solar', 'wind', 'natural gas', 'hydroelectric'], 'C', 'Fossil fuels cannot be replaced once used.'),
 M('Kinetic particle model', THER, 'In which state are the particles far apart and moving randomly at high speeds?', ['solid', 'liquid', 'gas', 'all three states'], 'C', 'Gas particles are far apart with negligible forces between them.'),
 M('Thermal processes', HEAT, 'Why are metals better conductors of heat than non-metals?', ['Metals are denser.', 'Metals contain free (delocalised) electrons that carry energy quickly.', 'Metals have larger atoms.', 'Metals are shiny.'], 'B', 'Free electrons transfer energy faster than vibrating particles alone.'),
 M('Thermal processes', HEAT, 'In which state of matter can convection NOT take place?', ['solid', 'liquid', 'gas', 'all of them'], 'A', 'Convection needs particles that can flow.'),
 M('Thermal processes', HEAT, 'Which surface is the best emitter of infrared radiation?', ['shiny white', 'shiny silver', 'dull black', 'dull white'], 'C', 'Dull black surfaces are the best emitters and absorbers.'),
 M('Thermal properties', THER, 'The specific latent heat of fusion of ice is 3.3 × 10<sup>5</sup> J/kg. How much energy is needed to melt 0.50 kg of ice at 0 °C?', ['1.65 × 10<sup>5</sup> J', '3.3 × 10<sup>5</sup> J', '6.6 × 10<sup>5</sup> J', '1.65 × 10<sup>3</sup> J'], 'A', 'Q = mL = 0.50 × 3.3 × 10<sup>5</sup> = 1.65 × 10<sup>5</sup> J.'),
]

VT = G.xy([[(0, 20), (0.6, 20), (4.6, 0)]], 0, 5, 1, 0, 25, 5, 'time / s', 'speed / (m/s)', mm=88)
COOL = [(0, 90), (1, 80), (2, 72), (3, 69), (7, 69), (8, 64), (9, 57), (10, 51)]
def coolf(t):
    for (a, b), (c, d) in zip(COOL, COOL[1:]):
        if a <= t <= c: return b + (d - b) * (t - a) / (c - a)
    return COOL[-1][1]
CT = '''<table class="dt"><tr><th>time / min</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
<tr><th>temperature / °C</th><td>90</td><td>80</td><td>72</td><td>69</td><td>69</td><td>69</td><td>69</td><td>69</td><td>64</td><td>57</td><td>51</td></tr></table>'''
CGRID = lambda **k: G.grid(0, 10, 1, 40, 100, 10, 130, 90, 'time / min', 'temperature / °C', **k)

A = [
 S('Measurement and density', DENS, 'A student finds the density of a small stone. She lowers it into a measuring cylinder containing 40.0 cm³ of water, and the reading rises to 52.5 cm³. The mass of the stone is 30.0 g.', [
   p('(a)', 'Calculate the volume of the stone.', 1, 8, '12.5 cm³', '52.5 − 40.0'),
   p('(b)', 'Calculate the density of the stone in g/cm³.', 2, 14, '2.4 g/cm³', 'ρ = m/V = 30.0 ÷ 12.5 [M1] = 2.4 g/cm³ [A1]'),
   p('(c)', 'Express this density in kg/m³.', 1, 8, '2400 kg/m³', ''),
   p('(d)', 'State how the student should read the measuring cylinder to avoid parallax error.', 1, 8, 'With her eye level with the bottom of the meniscus.', ''),
   p('(e)', 'The stone is placed in oil of density 0.90 g/cm³. State and explain whether it sinks or floats.', 2, 12, 'It sinks; because its density (2.4 g/cm³) is greater than that of the oil.', '')]),
 S('Kinematics: stopping distance', KIN, 'A car is travelling at 20 m/s when the driver sees a hazard. After a reaction time of 0.60 s, she brakes and the car slows down uniformly, stopping 4.0 s after the brakes are applied. The graph shows the motion.', [
   p('(a)', 'Calculate the distance travelled during the reaction time.', 1, 8, '12 m', '20 × 0.60'),
   p('(b)', 'Calculate the deceleration of the car while braking.', 2, 14, '5.0 m/s²', '20 ÷ 4.0 [M1] = 5.0 m/s² [A1]'),
   p('(c)', 'Calculate the braking distance.', 2, 14, '40 m', '½ × 4.0 × 20 [M1] = 40 m [A1]'),
   p('(d)', 'Calculate the total stopping distance.', 1, 8, '52 m', '12 + 40'),
   p('(e)', 'State two factors that would increase the braking distance.', 2, 12, 'Higher speed; wet or icy road; worn tyres or brakes; heavier load.', 'Any two')], fig=VT),
 S('Dynamics: Newton’s laws', DYN, 'A trolley of mass 0.80 kg is pulled along a bench by a constant force of 2.0 N. The frictional force on it is 0.40 N.', [
   p('(a)', 'Calculate the resultant force on the trolley.', 1, 8, '1.6 N', '2.0 − 0.40'),
   p('(b)', 'Calculate the acceleration of the trolley.', 2, 14, '2.0 m/s²', 'a = 1.6 ÷ 0.80 [M1] = 2.0 m/s² [A1]'),
   p('(c)', 'The trolley starts from rest. Calculate its speed after 3.0 s.', 2, 12, '6.0 m/s', 'v = u + at = 0 + 2.0 × 3.0 [M1] = 6.0 m/s [A1]'),
   p('(d)', 'A swimmer pushes water backwards with her hands. Use Newton’s third law to explain why she moves forwards.', 2, 14, 'Her hands exert a force on the water backwards; the water exerts an equal and opposite force on her, forwards.', '')]),
 S('Turning effect: a wheelbarrow', TURN, 'A wheelbarrow carries a load of weight 400 N. The weight acts 0.40 m from the axle of the wheel. The gardener lifts the handles with a vertical force F, 1.2 m from the axle.', [
   p('(a)', 'Define the moment of a force.', 1, 10, 'The product of the force and the perpendicular distance from the pivot to the line of action of the force.', ''),
   p('(b)', 'Calculate the force F needed to just lift the handles. Ignore the weight of the wheelbarrow.', 2, 14, '130 N (133 N)', '400 × 0.40 = F × 1.2 [M1]; F = 133 N [A1]'),
   p('(c)', 'Explain why longer handles make the wheelbarrow easier to lift.', 2, 14, 'The perpendicular distance from the axle is larger; so a smaller force gives the same moment.', ''),
   p('(d)', 'State one other condition, apart from the principle of moments, for the wheelbarrow to be in equilibrium.', 1, 8, 'The resultant force on it is zero.', ''),
   p('(e)', 'Calculate the upward force of the ground on the wheel.', 2, 12, '270 N (267 N)', '400 − 133 [M1] = 267 N [A1]')]),
 S('Pressure: hydraulic jack', PRES, 'In a hydraulic car jack, a force of 120 N is applied to a small piston of area 4.0 cm². The large piston has an area of 200 cm².', [
   p('(a)', 'Calculate the pressure on the small piston in pascals.', 2, 14, '3.0 × 10⁵ Pa', '4.0 cm² = 4.0 × 10⁻⁴ m² [M1]; 120 ÷ 4.0 × 10⁻⁴ = 3.0 × 10⁵ Pa [A1]'),
   p('(b)', 'Calculate the force on the large piston.', 2, 14, '6000 N', '3.0 × 10⁵ × 0.020 [M1] = 6000 N [A1]'),
   p('(c)', 'Explain why a liquid, not a gas, is used in the jack.', 1, 10, 'Liquids are almost incompressible, so pressure is transmitted fully.', ''),
   p('(d)', 'Suggest what would happen if an air bubble got into the liquid. Explain your answer.', 2, 12, 'The jack would lift less / feel “spongy”; because air is compressed, so some of the applied force compresses the air instead of lifting the car.', '')]),
 S('Energy, work and power', ENG, 'A student of mass 60 kg runs up a flight of stairs of vertical height 4.5 m in 6.0 s.', [
   p('(a)', 'Calculate the gravitational potential energy gained by the student.', 2, 12, '2700 J', 'mgh = 60 × 10 × 4.5 [M1] = 2700 J [A1]'),
   p('(b)', 'Calculate the useful power developed.', 2, 12, '450 W', '2700 ÷ 6.0 [M1] = 450 W [A1]'),
   p('(c)', 'Her body uses 12 000 J of chemical energy from food during the climb. Calculate the efficiency of her body.', 2, 12, '22.5%', '2700 ÷ 12 000 × 100% [M1] = 22.5% [A1]'),
   p('(d)', 'State what happens to the rest of the energy.', 1, 8, 'It is converted to thermal energy in her body and the surroundings.', ''),
   p('(e)', 'State the principle of conservation of energy.', 1, 10, 'Energy cannot be created or destroyed, only converted from one form to another.', '')]),
 S('Kinetic particle model', THER, '', [
   p('(a)', 'Describe the differences in the arrangement and motion of particles in a liquid and in a gas.', 2, 16, 'Liquid: particles close together, randomly arranged, sliding past each other; gas: particles far apart, moving randomly at high speed in all directions.', ''),
   p('(b)', 'Explain why a gas can be compressed easily but a liquid cannot.', 1, 10, 'Gas particles have large spaces between them; liquid particles are already close together.', ''),
   p('(c)', 'The piston of a sealed syringe of air is pushed in slowly, so the temperature stays the same. Explain why the pressure of the air increases.', 2, 14, 'The same number of particles is in a smaller volume; so they hit the walls more frequently, giving a larger force per unit area.', '')]),
 S('Data-based question: cooling curve', THER, 'A boiling tube of hot liquid stearic acid is left to cool. Its temperature is recorded every minute.' + CT, [
   p('(a)', 'On the grid, plot the temperature against time and draw the cooling curve.', 3, 0, 'See model graph in the answer key.', 'Points [2] (−1 per error); smooth curve with a flat section [1]'),
   p('(b)', 'State the freezing point of stearic acid.', 1, 6, '69 °C', ''),
   p('(c)', 'State the physical state of the stearic acid at 5 minutes.', 1, 6, 'A mixture of solid and liquid (it is solidifying).', ''),
   p('(d)', 'Explain why the temperature stays constant between 3 and 7 minutes, even though the tube is losing thermal energy.', 2, 14, 'Latent heat is released as the particles form attractive bonds when the liquid solidifies; this balances the energy lost, so the average kinetic energy (temperature) does not change.', ''),
   p('(e)', 'Explain why the temperature falls fastest at the start.', 2, 12, 'The temperature difference between the stearic acid and the surroundings is largest; so the rate of heat loss is greatest.', ''),
   p('(f)', 'Suggest one way to make the readings more accurate.', 1, 8, 'Stir the stearic acid gently while it is liquid / read the thermometer at eye level / use a data logger.', '')],
   fig=CGRID(), figat=0, ansfig=CGRID(pts=COOL[:3] + [(4, 69), (5, 69), (6, 69)] + COOL[3:], curve=coolf, mark=[((0, 69), (3, 69))])),
]
B = [
 S('Thermal energy transfer', HEAT, '', [
   p('(a)', 'Explain why metals conduct thermal energy faster than non-metals.', 3, 22, 'In all solids, heated particles vibrate more and pass energy to neighbours; metals also have free electrons; which move quickly through the metal and carry energy to cooler parts.', ''),
   p('(b)', 'A vacuum flask keeps hot drinks hot. Explain how each feature reduces thermal energy transfer: the vacuum, the silvered walls, and the stopper.', 4, 30, 'Vacuum: no particles, so no conduction or convection across the gap; silvered walls: reflect infrared radiation back and are poor emitters; stopper: made of insulating plastic, stops convection currents and evaporation from the top.', '4 marks for 4 correct points'),
   p('(c)', 'A 2.0 kg aluminium block cools from 80 °C to 30 °C. The specific heat capacity of aluminium is 900 J/(kg °C). Calculate the thermal energy it loses.', 2, 14, '90 000 J', 'Q = mcΔθ = 2.0 × 900 × 50 [M1] = 9.0 × 10⁴ J [A1]'),
   p('(d)', 'Calculate the thermal capacity of the block.', 1, 8, '1800 J/°C', 'mc = 2.0 × 900')]),
 S('Forces on a skydiver', DYN, '', [
   p('(a)', 'A skydiver jumps from a plane. Describe and explain how her velocity changes until she reaches terminal velocity.', 4, 30, 'At first, air resistance is small so she accelerates at about 10 m/s²; as her speed increases, air resistance increases; so the resultant force and acceleration decrease; when air resistance equals her weight, the resultant force is zero and she falls at constant (terminal) velocity.', ''),
   p('(b)', 'Her mass is 70 kg. State the air resistance on her at terminal velocity.', 1, 8, '700 N', 'Equal to her weight'),
   p('(c)', 'She opens her parachute. Explain why she slows down and then reaches a new, lower terminal velocity.', 3, 22, 'The larger area greatly increases air resistance, so it is greater than her weight and the resultant force is upwards; she decelerates, and air resistance falls as she slows; until it equals her weight again at a lower speed.', ''),
   p('(d)', 'Just after the parachute opens, the air resistance is 1400 N. Calculate her deceleration.', 2, 14, '10 m/s²', 'resultant = 1400 − 700 = 700 N [M1]; a = 700 ÷ 70 = 10 m/s² [A1]')]),
]
