# Sec 4 G3 Physics (K323) prelim-style content. Notes: sec-3-physics / sec-4-physics topic slugs.
from render_sci import M, S, p
import scifigs as G
P3, P4 = 'sec-3-physics:', 'sec-4-physics:'
KIN, DYN, TURN, PRES, ENG = P3+'kinematics', P3+'dynamics', P3+'turning-effect-stability', P3+'pressure', P3+'energy-work-power'
THER, WAVE, LIGHT, ELEC, EM = P4+'thermal-properties', P4+'waves-em-spectrum', P4+'light-refraction-lenses', P4+'current-electricity', P4+'electromagnetism'
MEAS = 'sec-1-physics:physical-quantities-measurement'

MCQ = [
 M('Physical quantities', MEAS, 'Which quantity is a scalar?', ['force', 'velocity', 'weight', 'speed'], 'D', 'Speed has magnitude only. Force, velocity and weight all have a direction.'),
 M('Measurement', MEAS, 'A micrometer screw gauge has a zero error of +0.02 mm. When it is used to measure a wire, the main scale shows 5.5 mm and the thimble scale shows 28 divisions. Each thimble division is 0.01 mm. What is the diameter of the wire?', ['5.76 mm', '5.78 mm', '5.80 mm', '5.98 mm'], 'A', 'Reading = 5.5 + 0.28 = 5.78 mm. Corrected = 5.78 − 0.02 = 5.76 mm.'),
 M('Kinematics', KIN, 'A car starts from rest and accelerates uniformly to 20 m/s in 8.0 s. How far does it travel in this time?', ['40 m', '80 m', '160 m', '2.5 m'], 'B', 'Distance = area under the speed–time graph = ½ × 8.0 × 20 = 80 m.'),
 M('Kinematics', KIN, 'A stone is dropped from rest. Air resistance is negligible. What is its speed after 3.0 s?', ['3.3 m/s', '10 m/s', '30 m/s', '45 m/s'], 'C', 'v = u + at = 0 + 10 × 3.0 = 30 m/s.'),
 M('Kinematics', KIN, 'What does the gradient of a velocity–time graph represent?', ['displacement', 'acceleration', 'speed', 'resultant force'], 'B', 'Gradient = change in velocity ÷ time = acceleration.'),
 M('Dynamics', DYN, 'A 2.0 kg trolley has a force of 10 N acting to the right and a force of 4.0 N acting to the left. What is its acceleration?', ['2.0 m/s²', '3.0 m/s²', '5.0 m/s²', '7.0 m/s²'], 'B', 'Resultant force = 10 − 4.0 = 6.0 N. a = F/m = 6.0 ÷ 2.0 = 3.0 m/s².'),
 M('Dynamics', DYN, 'A skydiver falls at a constant (terminal) velocity. Which statement is correct?', ['Air resistance is zero.', 'Air resistance is greater than her weight.', 'Air resistance is equal to her weight.', 'Her weight is zero.'], 'C', 'Constant velocity means zero resultant force, so air resistance balances weight.'),
 M('Mass and weight', DYN, 'An astronaut has a mass of 60 kg on Earth. The gravitational field strength on the Moon is 1.6 N/kg. What are her mass and weight on the Moon?', ['mass 60 kg, weight 96 N', 'mass 60 kg, weight 600 N', 'mass 9.6 kg, weight 96 N', 'mass 9.6 kg, weight 600 N'], 'A', 'Mass does not change. Weight = mg = 60 × 1.6 = 96 N.'),
 M('Turning effect of forces', TURN, 'A uniform metre rule is balanced on a pivot at the 40 cm mark when a 3.0 N weight hangs at the 10 cm mark. What is the weight of the metre rule?', ['0.90 N', '3.0 N', '9.0 N', '12 N'], 'C', 'The rule’s weight acts at 50 cm. 3.0 × 30 = W × 10, so W = 9.0 N.'),
 M('Stability', TURN, 'Which change makes a double-decker bus more stable?', ['carrying passengers on the upper deck only', 'fitting the heavy engine and fuel tank as low as possible', 'making the wheelbase narrower', 'adding a luggage rack on the roof'], 'B', 'A lower centre of gravity (and a wider base) increases stability.'),
 M('Pressure', PRES, 'A block of weight 20 N rests on a face measuring 0.10 m by 0.050 m. What pressure does it exert on the floor?', ['100 Pa', '400 Pa', '4000 Pa', '40 000 Pa'], 'C', 'p = F/A = 20 ÷ (0.10 × 0.050) = 20 ÷ 0.0050 = 4000 Pa.'),
 M('Pressure', PRES, 'The density of water is 1000 kg/m³. What is the pressure due to the water alone at a depth of 5.0 m?', ['500 Pa', '5000 Pa', '50 000 Pa', '150 000 Pa'], 'C', 'p = hρg = 5.0 × 1000 × 10 = 50 000 Pa.'),
 M('Energy', ENG, 'A ball of mass 0.50 kg is dropped from a height of 4.0 m. Air resistance is negligible. What is its speed just before it hits the ground?', ['4.5 m/s', '8.9 m/s', '20 m/s', '80 m/s'], 'B', 'mgh = ½mv², so v² = 2gh = 80 and v = 8.9 m/s.'),
 M('Power', ENG, 'A motor lifts a 50 kg load through a height of 6.0 m in 10 s. What is the useful power output of the motor?', ['30 W', '50 W', '300 W', '3000 W'], 'C', 'Work done = mgh = 50 × 10 × 6.0 = 3000 J. Power = 3000 ÷ 10 = 300 W.'),
 M('Kinetic particle model', THER, 'A gas is heated in a sealed container of fixed volume. Why does its pressure increase?', ['The particles become larger.', 'The particles move faster and hit the walls more often and with greater force.', 'The number of particles increases.', 'The particles move closer together.'], 'B', 'Higher temperature means higher average kinetic energy, so collisions with the walls are more frequent and more forceful.'),
 M('Kinetic particle model', THER, 'Smoke particles in air are seen to move about randomly under a microscope. What causes this motion?', ['convection currents in the air', 'the smoke particles repelling each other', 'uneven bombardment by fast-moving air molecules', 'light from the microscope pushing the particles'], 'C', 'This is Brownian motion: unseen air molecules collide with the smoke particles unevenly.'),
 M('Thermal processes', THER, 'Why are the inner walls of a vacuum flask silvered?', ['to reduce conduction', 'to reduce convection', 'to reduce radiation', 'to make the flask stronger'], 'C', 'Shiny surfaces are poor emitters and good reflectors of infrared radiation.'),
 M('Thermal processes', THER, 'The freezer compartment of an old refrigerator is at the top. Why?', ['Cold air rises and fills the fridge.', 'Cold air is denser and sinks, setting up convection currents.', 'Thermal energy is conducted down through the shelves.', 'Cold air radiates thermal energy downwards.'], 'B', 'Air cooled at the top becomes denser and sinks; warmer air rises to be cooled, forming convection currents.'),
 M('Thermal properties', THER, 'How much energy is needed to raise the temperature of 2.0 kg of water by 15 °C? (specific heat capacity of water = 4200 J/(kg °C))', ['8.4 kJ', '63 kJ', '126 kJ', '252 kJ'], 'C', 'Q = mcΔθ = 2.0 × 4200 × 15 = 126 000 J = 126 kJ.'),
 M('Thermal properties', THER, 'Why does the temperature of ice stay at 0 °C while it is melting, even though it is being heated?', ['The energy is lost to the surroundings.', 'The energy is used to overcome the forces of attraction between the particles.', 'The particles stop moving while melting.', 'The energy increases the kinetic energy of the particles only.'], 'B', 'Latent heat weakens the attractive forces between particles; the average kinetic energy (temperature) stays the same.'),
 M('General wave properties', WAVE, 'A wave has a frequency of 50 Hz and a wavelength of 0.40 m. What is its speed?', ['0.008 m/s', '20 m/s', '125 m/s', '50 m/s'], 'B', 'v = fλ = 50 × 0.40 = 20 m/s.'),
 M('Sound', WAVE, 'A boy stands 170 m from a cliff. He claps and hears the echo 1.0 s later. What is the speed of sound in air?', ['85 m/s', '170 m/s', '340 m/s', '680 m/s'], 'C', 'The sound travels to the cliff and back: 2 × 170 = 340 m in 1.0 s.'),
 M('General wave properties', WAVE, 'Which of these is a longitudinal wave?', ['light', 'a ripple on water', 'sound in air', 'a radio wave'], 'C', 'In sound, air particles vibrate parallel to the direction the wave travels.'),
 M('Electromagnetic spectrum', WAVE, 'Which of these has the longest wavelength?', ['X-rays', 'ultraviolet', 'infrared', 'microwaves'], 'D', 'Order of increasing wavelength: X-rays, ultraviolet, infrared, microwaves.'),
 M('Electromagnetic spectrum', WAVE, 'Which electromagnetic wave is used to sterilise medical equipment?', ['gamma rays', 'infrared', 'microwaves', 'radio waves'], 'A', 'Gamma rays kill bacteria on sealed equipment.'),
 M('Light', LIGHT, 'Light travels from air into glass of refractive index 1.50. The angle of incidence is 40°. What is the angle of refraction?', ['15°', '25°', '40°', '60°'], 'B', 'sin r = sin 40° ÷ 1.50 = 0.429, so r = 25°.'),
 M('Light', LIGHT, 'What is the critical angle of glass of refractive index 1.50?', ['34°', '42°', '48°', '56°'], 'B', 'sin c = 1 ÷ 1.50 = 0.667, so c = 42°.'),
 M('Lenses', LIGHT, 'An object is placed 30 cm from a thin converging lens of focal length 10 cm. What is the nature of the image?', ['real, inverted, diminished', 'real, inverted, magnified', 'virtual, upright, magnified', 'virtual, upright, diminished'], 'A', 'The object is beyond 2F (20 cm), so the image is real, inverted and smaller, between F and 2F.'),
 M('Static electricity', ELEC, 'A polythene rod becomes negatively charged when rubbed with a cloth. Why?', ['Protons move from the rod to the cloth.', 'Electrons move from the cloth to the rod.', 'Electrons move from the rod to the cloth.', 'Negative charge is created by friction.'], 'B', 'Only electrons move. The rod gains electrons, so the cloth is left positive.'),
 M('Current electricity', ELEC, 'A charge of 120 C flows past a point in a wire in 1.0 minute. What is the current?', ['0.50 A', '2.0 A', '120 A', '7200 A'], 'B', 'I = Q/t = 120 ÷ 60 = 2.0 A.'),
 M('Resistance', ELEC, 'A wire is replaced by one of the same material that is twice as long and has half the cross-sectional area. How does the resistance change?', ['It halves.', 'It stays the same.', 'It doubles.', 'It becomes four times as large.'], 'D', 'R is proportional to length and inversely proportional to area: 2 × 2 = 4 times.'),
 M('D.C. circuits', ELEC, 'Two 6.0 Ω resistors are connected in parallel. This combination is connected in series with a 3.0 Ω resistor. What is the total resistance?', ['1.5 Ω', '6.0 Ω', '9.0 Ω', '15 Ω'], 'B', 'Parallel: 6.0 × 6.0 ÷ 12 = 3.0 Ω. Total = 3.0 + 3.0 = 6.0 Ω.'),
 M('D.C. circuits', ELEC, 'A 12 V supply is connected across a 4.0 kΩ resistor in series with an 8.0 kΩ resistor. What is the potential difference across the 8.0 kΩ resistor?', ['4.0 V', '6.0 V', '8.0 V', '12 V'], 'C', 'Potential divider: 12 × 8.0 ÷ 12 = 8.0 V.'),
 M('Practical electricity', ELEC, 'A 2.0 kW heater is used for 3.0 hours. Electricity costs 30 cents per kWh. What is the cost?', ['$0.60', '$1.80', '$6.00', '$18.00'], 'B', 'Energy = 2.0 × 3.0 = 6.0 kWh. Cost = 6.0 × 30 = 180 cents = $1.80.'),
 M('Practical electricity', ELEC, 'A kettle is rated 2300 W, 230 V. Fuses of 3 A, 5 A, 10 A and 13 A are available. Which fuse is the most suitable?', ['3 A', '5 A', '10 A', '13 A'], 'D', 'Normal current = 2300 ÷ 230 = 10 A. The fuse must be slightly higher than this, so 13 A.'),
 M('Magnetism', EM, 'Why is soft iron used for the core of an electromagnet?', ['It is a permanent magnet.', 'It is easily magnetised and easily demagnetised.', 'It is a good conductor of electricity.', 'It is hard to magnetise.'], 'B', 'The magnet can then be switched on and off quickly.'),
 M('Electromagnetism', EM, 'What is the purpose of the split-ring commutator in a d.c. motor?', ['to increase the current in the coil', 'to reverse the current in the coil every half turn', 'to keep the coil from touching the magnets', 'to change a.c. into d.c.'], 'B', 'Reversing the current every half turn keeps the coil turning in the same direction.'),
 M('Electromagnetic induction', EM, 'An ideal transformer has 920 turns on its primary coil, which is connected to a 230 V a.c. supply. The output voltage is 12 V. How many turns are on the secondary coil?', ['48', '92', '480', '17 600'], 'A', 'Ns = Np × Vs ÷ Vp = 920 × 12 ÷ 230 = 48.'),
 M('Radioactivity', 'sec-4-physics:electromagnetism', 'The count rate from a radioactive sample falls from 800 counts/min to 100 counts/min in 24 hours. What is the half-life? (Background radiation is negligible.)', ['3.0 hours', '8.0 hours', '12 hours', '24 hours'], 'B', '800 → 400 → 200 → 100 is three half-lives in 24 hours, so one half-life = 8.0 hours.'),
 M('Radioactivity', 'sec-4-physics:electromagnetism', 'A nucleus emits an alpha particle. What happens to its proton number and nucleon number?', ['proton number −2, nucleon number −4', 'proton number −4, nucleon number −2', 'proton number +1, nucleon number unchanged', 'both unchanged'], 'A', 'An alpha particle is a helium nucleus: 2 protons and 2 neutrons.'),
]
for q in MCQ:
    if q['topic'] == 'Radioactivity': q['slug'] = ''

VT = G.xy([[(0, 0), (4, 6), (14, 6), (20, 0)]], 0, 20, 2, 0, 8, 1, 'time / s', 'speed / (m/s)', mm=92)
CIRC = G.circuit_series_parallel()
HALF = lambda t: 960 * 0.5 ** (t / 4)
GRID = lambda **k: G.grid(0, 14, 2, 0, 1000, 100, 140, 100, 'time / min', 'corrected count rate / (counts/min)', **k)
DATA8 = '''<table class="dt"><tr><th>time / min</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td><td>12</td></tr>
<tr><th>measured count rate / (counts/min)</th><td>980</td><td>699</td><td>500</td><td>359</td><td>260</td><td>190</td><td>140</td></tr>
<tr><th>corrected count rate / (counts/min)</th><td>960</td><td>679</td><td>480</td><td></td><td></td><td>170</td><td>120</td></tr></table>'''

A = [
 S('Kinematics: speed–time graph', KIN, 'The graph shows how the speed of a cyclist changes during a 20 s journey along a straight road.', [
   p('(a)', 'Calculate the acceleration of the cyclist in the first 4.0 s.', 2, 14, '1.5 m/s²', 'a = (6.0 − 0) ÷ 4.0 [M1] = 1.5 m/s² [A1]'),
   p('(b)', 'Calculate the total distance travelled.', 3, 22, '90 m', 'Area under graph [M1]: ½(4)(6) + (10)(6) + ½(6)(6) = 12 + 60 + 18 [M1] = 90 m [A1]'),
   p('(c)', 'Calculate the average speed for the whole journey.', 2, 14, '4.5 m/s', 'average speed = total distance ÷ total time = 90 ÷ 20 [M1] = 4.5 m/s [A1]')], fig=VT),
 S('Dynamics: friction and Newton’s laws', DYN, 'A box of mass 5.0 kg is pulled along a rough floor by a horizontal force of 30 N. The frictional force on the box is 10 N.', [
   p('(a)', 'State the resultant force on the box.', 1, 8, '20 N (in the direction of the pull)', ''),
   p('(b)', 'Calculate the acceleration of the box.', 2, 14, '4.0 m/s²', 'a = F/m = 20 ÷ 5.0 [M1] = 4.0 m/s² [A1]'),
   p('(c)', 'The box is moving at 8.0 m/s when the 30 N force is removed. The frictional force stays at 10 N. Calculate the time taken for the box to stop.', 3, 22, '4.0 s', 'deceleration = 10 ÷ 5.0 = 2.0 m/s² [M1]; t = 8.0 ÷ 2.0 [M1] = 4.0 s [A1]')]),
 S('Turning effect of forces', TURN, 'A uniform plank of weight 200 N is balanced at its centre on a pivot. A child of weight 300 N sits 1.2 m to the left of the pivot. An adult of weight 400 N sits on the right so that the plank is balanced.', [
   p('(a)', 'State the principle of moments.', 2, 16, 'For a body in equilibrium, the sum of clockwise moments about a pivot equals the sum of anticlockwise moments about the same pivot.', '1 mark for clockwise = anticlockwise; 1 mark for “in equilibrium” and “about the same point”'),
   p('(b)', 'Calculate the distance of the adult from the pivot.', 2, 14, '0.90 m', '400 × d = 300 × 1.2 [M1]; d = 0.90 m [A1]'),
   p('(c)', 'Calculate the upward force that the pivot exerts on the plank.', 2, 12, '900 N', 'Upward force = total downward force [M1] = 200 + 300 + 400 = 900 N [A1]')]),
 S('Thermal properties: specific heat capacity', THER, 'A 50 W electric heater is placed in a 0.40 kg metal block. The heater is switched on for 160 s and the temperature of the block rises from 25 °C to 45 °C.', [
   p('(a)', 'State what is meant by specific heat capacity.', 1, 12, 'The energy needed to raise the temperature of 1 kg of a substance by 1 °C (or 1 K).', ''),
   p('(b)', 'Calculate the energy supplied by the heater.', 1, 10, '8000 J', 'E = Pt = 50 × 160'),
   p('(c)', 'Calculate the specific heat capacity of the metal.', 2, 14, '1000 J/(kg °C)', 'c = E ÷ (mΔθ) = 8000 ÷ (0.40 × 20) [M1] = 1000 J/(kg °C) [A1]'),
   p('(d)', 'The true value for this metal is smaller than your answer to (c). Explain why.', 2, 14, 'Some energy from the heater is lost to the surroundings; so more energy is supplied than is used to heat the block, giving a value that is too high.', '1 mark each point'),
   p('(e)', 'Suggest one improvement to the experiment.', 1, 8, 'Wrap the block in insulation / put oil in the heater hole for better thermal contact.', '')]),
 S('Light: refraction and total internal reflection', LIGHT, 'An optical fibre is made of glass with refractive index 1.52. The speed of light in air is 3.0 × 10<sup>8</sup> m/s.', [
   p('(a)', 'State what is meant by the critical angle.', 1, 12, 'The angle of incidence in the denser medium for which the angle of refraction is 90°.', ''),
   p('(b)', 'Calculate the critical angle of the glass.', 2, 14, '41°', 'sin c = 1 ÷ 1.52 [M1]; c = 41.1° [A1]'),
   p('(c)', 'Calculate the speed of light in the glass.', 2, 14, '2.0 × 10⁸ m/s', 'v = c ÷ n = 3.0 × 10⁸ ÷ 1.52 [M1] = 1.97 × 10⁸ m/s [A1]'),
   p('(d)', 'Light inside the fibre strikes the glass–air boundary at an angle of incidence of 60°. Explain why the light does not leave the fibre.', 2, 14, '60° is greater than the critical angle (41°); and light is travelling from a denser to a less dense medium, so total internal reflection occurs.', ''),
   p('(e)', 'State one use of optical fibres.', 1, 8, 'Telecommunications / internet data cables / endoscopes in medicine.', '')]),
 S('D.C. circuits', ELEC, 'The diagram shows a circuit. The battery has an e.m.f. of 12 V and negligible internal resistance.', [
   p('(a)', 'Calculate the effective resistance of the 6.0 Ω and 12 Ω resistors in parallel.', 2, 14, '4.0 Ω', '1/R = 1/6 + 1/12 [M1]; R = 4.0 Ω [A1]'),
   p('(b)', 'Calculate the reading on the ammeter.', 2, 14, '1.5 A', 'total R = 4.0 + 4.0 = 8.0 Ω [M1]; I = 12 ÷ 8.0 = 1.5 A [A1]'),
   p('(c)', 'Calculate the current in the 6.0 Ω resistor.', 2, 14, '1.0 A', 'p.d. across parallel part = 1.5 × 4.0 = 6.0 V [M1]; I = 6.0 ÷ 6.0 = 1.0 A [A1]'),
   p('(d)', 'Calculate the power dissipated in the 12 Ω resistor.', 2, 12, '3.0 W', 'P = V²/R = 6.0² ÷ 12 [M1] = 3.0 W [A1]'),
   p('(e)', 'The 6.0 Ω resistor is removed. State and explain what happens to the ammeter reading.', 1, 12, 'It decreases (to 0.75 A) because the total resistance increases to 16 Ω.', 'Direction with reason')], fig=CIRC),
 S('Electromagnetic induction', EM, 'A bar magnet is pushed quickly into a coil of wire. The coil is connected to a sensitive centre-zero galvanometer, and the pointer deflects.', [
   p('(a)', 'Explain why the pointer deflects.', 2, 16, 'The magnetic flux linking the coil changes (the coil cuts the field lines); so an e.m.f. is induced, which drives a current through the galvanometer.', ''),
   p('(b)', 'State two ways of increasing the size of the deflection.', 2, 14, 'Push the magnet in faster; use a stronger magnet; use a coil with more turns.', 'Any two'),
   p('(c)', 'The magnet is then held still inside the coil. State the galvanometer reading and explain why.', 1, 10, 'Zero, because there is no change in magnetic flux, so no e.m.f. is induced.', ''),
   p('(d)', 'The north pole of the magnet enters the coil first. State the polarity of the end of the coil nearest the magnet, and explain your answer using Lenz’s law.', 2, 16, 'North pole; the induced current flows in a direction that opposes the change producing it, so the coil repels the approaching north pole.', '')]),
 S('Data-based question: half-life', '', 'A student measures the count rate near a radioactive source every 2.0 minutes. The background count rate is 20 counts/min. Her results are shown below.' + DATA8, [
   p('(a)', 'State what is meant by background radiation and name one source of it.', 2, 14, 'Radiation that is always present in the environment, not from the source being studied; e.g. cosmic rays / radon gas / rocks and soil / building materials.', ''),
   p('(b)', 'Complete the table for 6 min and 8 min.', 1, 6, '339 and 240', 'Both needed'),
   p('(c)', 'On the grid, plot the corrected count rate against time and draw a smooth curve of best fit.', 3, 0, 'See model graph in the answer key.', 'Points plotted correctly [2] (−1 per error); smooth curve [1]'),
   p('(d)', 'Use your graph to find the half-life of the source. Show on your graph how you obtained your answer.', 2, 12, '4.0 min', 'Construction lines shown, e.g. 960 → 480 [M1]; 4.0 min [A1]'),
   p('(e)', 'Predict the corrected count rate after 16 minutes.', 1, 8, '60 counts/min', '4 half-lives: 960 ÷ 16'),
   p('(f)', 'The readings do not follow a perfectly smooth curve. Suggest why.', 1, 8, 'Radioactive decay is random.', ''),
   p('(g)', 'The source emits beta particles only. Suggest two safety precautions the student should take.', 2, 14, 'Handle the source with tongs; keep it pointed away from the body; keep it in a lead-lined box when not in use; limit exposure time.', 'Any two')],
   fig=GRID(), figat=1, ansfig=GRID(pts=[(t, HALF(t)) for t in range(0, 13, 2)], curve=HALF, mark=[((0, 480), (4, 480)), ((4, 480), (4, 0))])),
 S('Practical electricity: power transmission', ELEC, 'A power station produces 100 MW of electrical power at 25 kV. A transformer steps this up to 400 kV for transmission along cables with a total resistance of 4.0 Ω.', [
   p('(a)', 'Explain why transformers only work with alternating current.', 1, 12, 'Only a.c. produces a changing magnetic field in the core, which is needed to induce an e.m.f. in the secondary coil.', ''),
   p('(b)', 'Calculate the current in the transmission cables. Assume the transformer is ideal.', 2, 14, '250 A', 'I = P ÷ V = 100 × 10⁶ ÷ 400 × 10³ [M1] = 250 A [A1]'),
   p('(c)', 'Calculate the power lost as heat in the cables.', 2, 14, '0.25 MW (250 000 W)', 'P = I²R = 250² × 4.0 [M1] = 2.5 × 10⁵ W [A1]'),
   p('(d)', 'Explain why electrical power is transmitted at a very high voltage.', 2, 14, 'For the same power, a higher voltage means a smaller current; power loss is I²R, so less energy is wasted as heat in the cables.', ''),
   p('(e)', 'State the turns ratio N<sub>s</sub> : N<sub>p</sub> of the step-up transformer.', 1, 8, '16 : 1', '400 ÷ 25')]),
]
B = [
 S('Kinetic particle model and evaporation', THER, '', [
   p('(a)', 'Use the kinetic particle model to explain how a gas exerts a pressure on the walls of its container.', 3, 22, 'Gas particles move randomly at high speed; they collide with the walls and change momentum, exerting a force on the walls; pressure is this force per unit area.', '1 mark each'),
   p('(b)', 'Explain why the pressure of the gas increases when it is heated at constant volume.', 2, 16, 'The particles gain kinetic energy and move faster; they hit the walls more frequently and with greater force.', ''),
   p('(c)', 'Explain, in terms of particles, why evaporation causes cooling.', 3, 22, 'The most energetic particles at the surface escape; the particles left behind have a lower average kinetic energy; so the temperature of the liquid falls.', ''),
   p('(d)', 'State two factors that increase the rate of evaporation of a liquid.', 2, 14, 'Higher temperature; larger exposed surface area; wind / moving air over the surface; lower humidity.', 'Any two')]),
 S('Waves: sound and the electromagnetic spectrum', WAVE, '', [
   p('(a)', 'A ship sends a pulse of ultrasound straight down to the sea bed. The echo is received 0.040 s later. The speed of sound in sea water is 1500 m/s. Calculate the depth of the sea.', 2, 14, '30 m', 'distance travelled = 1500 × 0.040 = 60 m [M1]; depth = 60 ÷ 2 = 30 m [A1]'),
   p('(b)', 'Explain why ultrasound cannot travel through outer space.', 1, 8, 'Sound needs a medium (particles) to travel through, and space is a vacuum.', ''),
   p('(c)', 'State two properties that are common to all electromagnetic waves.', 2, 14, 'Travel at 3.0 × 10⁸ m/s in a vacuum; are transverse; can travel through a vacuum; obey v = fλ; carry energy.', 'Any two'),
   p('(d)', 'A Wi-Fi router emits microwaves of frequency 2.4 GHz. Calculate the wavelength.', 2, 14, '0.125 m', 'λ = v ÷ f = 3.0 × 10⁸ ÷ 2.4 × 10⁹ [M1] = 0.125 m [A1]'),
   p('(e)', 'State one harmful effect of ultraviolet radiation and one way to protect against it.', 2, 14, 'Sunburn / skin cancer / eye damage; use sunscreen / wear sunglasses / avoid midday sun.', ''),
   p('(f)', 'Name the type of electromagnetic wave used by a TV remote control.', 1, 8, 'Infrared', '')]),
]
