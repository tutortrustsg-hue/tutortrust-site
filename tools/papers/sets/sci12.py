# Sec 1 and Sec 2 (lower secondary) Science, end-of-year style.
from render_sci import M, S, p
a1, a2 = 'sec-1-physics:', 'sec-2-physics:'
c1, c2 = 'sec-1-chemistry:', 'sec-2-chemistry:'
b1, b2 = 'sec-1-biology:', 'sec-2-biology:'
G10 = ['Take the gravitational field strength, <i>g</i>, to be 10 N/kg.']

MCQ1 = [
 M('Laboratory safety', c1+'lab-safety-scientific-method', 'Which hazard symbol warns that a substance catches fire easily?', ['a flame', 'a skull and crossbones', 'an exclamation mark', 'liquid dripping onto a hand'], 'A', 'The flame symbol means flammable.'),
 M('Scientific method', c1+'lab-safety-scientific-method', 'In an experiment, which variable is changed on purpose by the scientist?', ['the dependent variable', 'the independent variable', 'the controlled variable', 'the result'], 'B', 'The independent variable is the one you choose to change.'),
 M('Measurement', a1+'physical-quantities-measurement', 'Which instrument measures the mass of an object?', ['measuring cylinder', 'electronic balance', 'spring balance', 'metre rule'], 'B', 'A spring balance measures weight (a force), not mass.'),
 M('Measurement', a1+'physical-quantities-measurement', 'How many grams are there in 1.5 kg?', ['15 g', '150 g', '1500 g', '15 000 g'], 'C', '1 kg = 1000 g.'),
 M('Density', a1+'density', 'A block has a mass of 60 g and a volume of 20 cm³. What is its density?', ['0.33 g/cm³', '3.0 g/cm³', '40 g/cm³', '1200 g/cm³'], 'B', 'Density = mass ÷ volume = 60 ÷ 20.'),
 M('Density', a1+'density', 'Why does cooking oil float on water?', ['Oil is heavier than water.', 'Oil is less dense than water.', 'Oil is a liquid.', 'Oil has a larger volume.'], 'B', 'Less dense substances float on denser ones.'),
 M('Mass and weight', a1+'mass-weight', 'Which statement about weight is correct?', ['It is measured in kilograms.', 'It is the amount of matter in an object.', 'It is a force measured in newtons.', 'It is the same on the Moon as on Earth.'], 'C', 'Weight is the pull of gravity on a mass.'),
 M('Forces', a1+'forces', 'A book slides across a table. In which direction does friction act on it?', ['in the direction of motion', 'opposite to the direction of motion', 'upwards', 'downwards'], 'B', 'Friction always opposes motion.'),
 M('Pressure', a1+'pressure', 'Why does a sharp knife cut more easily than a blunt one?', ['It has a larger area, so a smaller pressure.', 'It has a smaller area, so a larger pressure.', 'It is heavier.', 'It has less friction.'], 'B', 'Pressure = force ÷ area.'),
 M('Particle model', c1+'particle-model-states', 'Why does a gas fill any container it is put in?', ['Its particles are very large.', 'Its particles are far apart and move freely in all directions.', 'Its particles are held in fixed positions.', 'Its particles slide over each other.'], 'B', 'Gas particles spread out to fill the space.'),
 M('Changes of state', c1+'particle-model-states', 'What is the change from solid to liquid called?', ['boiling', 'condensation', 'melting', 'freezing'], 'C', 'Melting happens at the melting point.'),
 M('Elements, compounds and mixtures', c1+'elements-compounds-mixtures', 'Which of these is a compound?', ['oxygen', 'air', 'water', 'sea water'], 'C', 'Water is hydrogen and oxygen chemically combined.'),
 M('Separation techniques', c1+'separation-techniques', 'How can iron filings be separated from sulfur powder?', ['filtration', 'with a magnet', 'evaporation', 'distillation'], 'B', 'Iron is magnetic; sulfur is not.'),
 M('Separation techniques', c1+'separation-techniques', 'Which method separates the different dyes in an ink?', ['chromatography', 'filtration', 'magnetic separation', 'decanting'], 'A', 'The dyes travel different distances up the paper.'),
 M('Solutions', c1+'solutions-solubility', 'In salt solution, which substance is the solvent?', ['salt', 'water', 'the solution', 'air'], 'B', 'The solute (salt) dissolves in the solvent (water).'),
 M('Classification', b1+'classification-diversity', 'An animal has feathers and lays eggs. Which group does it belong to?', ['mammals', 'reptiles', 'birds', 'fish'], 'C', 'Only birds have feathers.'),
 M('Cells', b1+'cells-structure', 'Which structure is found in plant cells but not in animal cells?', ['cell membrane', 'cytoplasm', 'nucleus', 'cell wall'], 'D', 'The cellulose cell wall gives plant cells a fixed shape.'),
 M('Cells', b1+'cells-structure', 'Which part of the cell contains the genetic material?', ['nucleus', 'cytoplasm', 'cell membrane', 'vacuole'], 'A', 'The nucleus contains the chromosomes.'),
 M('Diffusion', b1+'diffusion-osmosis', 'The smell of perfume spreads across a room. What is this process called?', ['osmosis', 'diffusion', 'evaporation', 'condensation'], 'B', 'Perfume particles move from high to low concentration.'),
 M('Photosynthesis', b1+'photosynthesis', 'Which gas do plants give out during photosynthesis?', ['carbon dioxide', 'nitrogen', 'oxygen', 'hydrogen'], 'C', 'Oxygen is a product of photosynthesis.'),
]
STATES = '''<table class="dt"><tr><th>substance</th><th>melting point / °C</th><th>boiling point / °C</th></tr>
<tr><td>A</td><td>−20</td><td>60</td></tr><tr><td>B</td><td>80</td><td>300</td></tr><tr><td>C</td><td>−200</td><td>−180</td></tr></table>'''
A1 = [
 S('Density of a liquid', a1+'density', 'A student finds the density of a liquid. An empty beaker has a mass of 50 g. She pours in 100 cm³ of the liquid, measured with a measuring cylinder. The beaker and liquid now have a mass of 130 g.', [
   p('(a)', 'Name the instrument used to measure mass.', 1, 6, 'Electronic balance', ''),
   p('(b)', 'Calculate the mass of the liquid.', 1, 8, '80 g', '130 − 50'),
   p('(c)', 'Calculate the density of the liquid.', 2, 14, '0.80 g/cm³', '80 ÷ 100 [M1] = 0.80 g/cm³ [A1]'),
   p('(d)', 'A plastic bead of density 1.2 g/cm³ is dropped into the liquid. State and explain whether it floats or sinks.', 2, 12, 'It sinks; because its density is greater than that of the liquid.', ''),
   p('(e)', 'Explain why a measuring cylinder, not the beaker, is used to measure the volume.', 1, 8, 'A measuring cylinder is more accurate (it has finer scale markings).', ''),
   p('(f)', 'State the SI unit of density.', 1, 6, 'kg/m³', '')]),
 S('Forces, mass and weight', a1+'forces', 'A box of mass 5.0 kg rests on the floor. A boy pushes it with a horizontal force of 30 N.', [
   p('(a)', 'Name the force that opposes the motion of the box.', 1, 6, 'Friction', ''),
   p('(b)', 'The friction on the box is also 30 N. Describe the motion of the box if it was already moving.', 1, 8, 'It moves at a constant speed (the forces are balanced).', ''),
   p('(c)', 'Calculate the weight of the box on Earth.', 2, 12, '50 N', 'W = mg = 5.0 × 10 [M1] = 50 N [A1]'),
   p('(d)', 'On the Moon, the gravitational field strength is 1.6 N/kg. State the mass and the weight of the box on the Moon.', 2, 12, 'Mass 5.0 kg; weight 8.0 N', ''),
   p('(e)', 'Suggest one way to reduce the friction between the box and the floor.', 1, 8, 'Put wheels or rollers under it / make the floor smoother / use a lubricant.', '')]),
 S('States of matter', c1+'particle-model-states', 'The table shows the melting and boiling points of three substances.' + STATES, [
   p('(a)', 'State the physical state of A, B and C at room temperature (25 °C).', 3, 10, 'A: liquid; B: solid; C: gas', '1 mark each'),
   p('(b)', 'Describe the arrangement and movement of particles in a solid.', 2, 14, 'Closely packed in a regular arrangement; they vibrate about fixed positions.', ''),
   p('(c)', 'Use the particle model to explain why a gas can be compressed.', 1, 8, 'There are large spaces between gas particles.', ''),
   p('(d)', 'A balloon left in the hot sun gets bigger. Explain why, using the particle model.', 2, 14, 'The air particles gain energy and move faster; they hit the inside of the balloon harder and more often, pushing it outwards.', '')]),
 S('Separating mixtures', c1+'separation-techniques', 'A student has a mixture of sand, salt and water.', [
   p('(a)', 'Name the method used to remove the sand.', 1, 6, 'Filtration', ''),
   p('(b)', 'Describe how to obtain salt crystals from the salt solution.', 2, 14, 'Heat the solution to evaporate some of the water until it is saturated; then leave it to cool so crystals form (crystallisation).', ''),
   p('(c)', 'Pure water can be obtained from salt solution by distillation. Name the part of the apparatus that cools the steam, and state what happens there.', 2, 12, 'Condenser; the steam condenses back into liquid water.', ''),
   p('(d)', 'Ink is separated by chromatography and three spots appear. Explain why the dyes separate.', 2, 14, 'The dyes have different solubilities in the solvent; so they travel up the paper at different speeds / distances.', ''),
   p('(e)', 'Explain why the start line is drawn in pencil.', 1, 8, 'Pencil does not dissolve in the solvent.', '')]),
 S('Cells and living things', b1+'cells-structure', '', [
   p('(a)', 'Name three structures found in both plant and animal cells.', 3, 10, 'Nucleus; cytoplasm; cell membrane (also mitochondria).', 'Any three'),
   p('(b)', 'State the function of a chloroplast.', 1, 8, 'It absorbs light to carry out photosynthesis.', ''),
   p('(c)', 'Explain how a root hair cell is adapted to absorb water.', 2, 14, 'It has a long, thin extension; giving a large surface area for water to enter.', ''),
   p('(d)', 'State two characteristics that all mammals share.', 2, 12, 'Fur or hair; feed young on milk; give birth to live young; external ears.', 'Any two'),
   p('(e)', 'Define diffusion.', 1, 10, 'The net movement of particles from a region of higher concentration to a region of lower concentration.', '')]),
]
B1 = [
 S('Photosynthesis', b1+'photosynthesis', '', [
   p('(a)', 'Write the word equation for photosynthesis.', 2, 10, 'carbon dioxide + water → glucose + oxygen (in light, with chlorophyll)', ''),
   p('(b)', 'Describe how to test a leaf for starch.', 4, 30, 'Boil the leaf in water to kill it and soften it; put it in hot ethanol (in a water bath, away from flames) to remove the chlorophyll; rinse in water to soften; add iodine solution: blue-black shows starch.', '1 mark each step'),
   p('(c)', 'Explain why animals depend on plants.', 2, 14, 'Plants make food (glucose) that animals eat, directly or through food chains; and give out the oxygen that animals need for respiration.', ''),
   p('(d)', 'State two ways in which a leaf is adapted for photosynthesis.', 2, 12, 'Broad and flat, giving a large surface area to absorb light; thin, so gases diffuse in quickly; many chloroplasts; veins carry water.', 'Any two')]),
 S('Elements, compounds and mixtures', c1+'elements-compounds-mixtures', '', [
   p('(a)', 'Define an element and a compound.', 2, 14, 'Element: a substance that cannot be broken down into simpler substances by chemical methods; compound: two or more elements chemically combined in a fixed ratio.', ''),
   p('(b)', 'Iron and sulfur are mixed, then heated to form iron sulfide. Give two differences between the mixture and the compound.', 4, 24, 'The mixture can be separated by a magnet, the compound cannot; the mixture has the properties of iron and sulfur, the compound has different properties; the compound has a fixed ratio of elements, the mixture does not; energy is given out when the compound forms.', '2 marks per difference'),
   p('(c)', 'Classify each as an element, a compound or a mixture: air, carbon dioxide, copper, sea water.', 2, 10, 'Air: mixture; carbon dioxide: compound; copper: element; sea water: mixture.', '2 marks all correct; 1 mark two or three correct'),
   p('(d)', 'Explain why air is a mixture.', 2, 14, 'It contains several gases (nitrogen, oxygen, argon, carbon dioxide) that are not chemically combined; and its composition can vary.', '')]),
]

MCQ2 = [
 M('Energy', a2+'work-energy-power', 'Which form of energy is stored in a stretched rubber band?', ['kinetic energy', 'elastic potential energy', 'chemical potential energy', 'thermal energy'], 'B', 'Stretched or squashed objects store elastic potential energy.'),
 M('Energy', a2+'work-energy-power', 'What is the main energy conversion in a torch?', ['light → chemical → electrical', 'chemical → electrical → light', 'electrical → chemical → light', 'kinetic → electrical → light'], 'B', 'The battery’s chemical energy becomes electrical energy, then light (and heat) in the bulb.'),
 M('Work done', a2+'work-energy-power', 'A force of 10 N moves a box 3.0 m in the direction of the force. How much work is done?', ['3.3 J', '7.0 J', '13 J', '30 J'], 'D', 'Work = force × distance = 10 × 3.0.'),
 M('Heat transfer', a2+'heat-transfer', 'Why do saucepans often have wooden or plastic handles?', ['Wood and plastic are good conductors.', 'Wood and plastic are poor conductors (insulators).', 'They are shiny.', 'They are light.'], 'B', 'Insulators conduct heat slowly, so the handle stays cool.'),
 M('Light', a2+'light', 'A ray of light strikes a plane mirror with an angle of incidence of 35°. What is the angle of reflection?', ['35°', '55°', '70°', '145°'], 'A', 'Angle of incidence = angle of reflection.'),
 M('Sound', a2+'sound-waves', 'Why can sound not travel through outer space?', ['It is too cold.', 'There are no particles to vibrate.', 'Light blocks it.', 'Sound travels too fast.'], 'B', 'Sound needs a medium.'),
 M('Electricity', a2+'electricity-basics', 'Two lamps are connected in parallel. One lamp breaks. What happens to the other lamp?', ['It goes out.', 'It stays lit.', 'It becomes dimmer.', 'It flickers on and off.'], 'B', 'Each lamp has its own complete path to the cell.'),
 M('Atoms and molecules', c2+'atoms-molecules', 'Which is a molecule of a compound?', ['O<sub>2</sub>', 'He', 'CO<sub>2</sub>', 'Na'], 'C', 'CO<sub>2</sub> contains two different elements bonded together.'),
 M('Physical and chemical changes', c2+'physical-chemical-changes', 'Which is a chemical change?', ['ice melting', 'sugar dissolving', 'paper burning', 'water boiling'], 'C', 'Burning forms new substances and cannot be easily reversed.'),
 M('Acids and alkalis', c2+'acids-alkalis', 'What colour does blue litmus paper turn in an acid?', ['red', 'blue', 'green', 'purple'], 'A', 'Acids turn blue litmus red.'),
 M('Neutralisation', c2+'acids-alkalis', 'Why do people take antacid tablets for indigestion?', ['The tablet is an acid that kills bacteria.', 'The tablet is a base that neutralises excess stomach acid.', 'The tablet digests food.', 'The tablet makes more acid.'], 'B', 'Bases neutralise acids.'),
 M('Chemical reactions', c2+'chemical-reactions', 'Magnesium reacts with dilute hydrochloric acid. Which gas is produced, and how is it tested?', ['oxygen: relights a glowing splint', 'hydrogen: “pop” with a lighted splint', 'carbon dioxide: turns limewater milky', 'chlorine: bleaches damp litmus'], 'B', 'Metal + acid → salt + hydrogen.'),
 M('Air', c2+'air-environment', 'About what percentage of dry air is nitrogen?', ['21%', '50%', '78%', '99%'], 'C', 'Air is about 78% nitrogen and 21% oxygen.'),
 M('Digestion', b2+'digestion-enzymes', 'Which enzyme breaks down starch into sugar?', ['protease', 'lipase', 'amylase', 'bile'], 'C', 'Amylase is found in saliva and pancreatic juice.'),
 M('Respiration', b2+'respiration', 'What are the products of aerobic respiration?', ['glucose and oxygen', 'carbon dioxide and water', 'lactic acid only', 'oxygen and water'], 'B', 'Glucose + oxygen → carbon dioxide + water (+ energy).'),
 M('Transport in humans', b2+'transport-humans', 'Which chamber of the heart pumps blood to the whole body?', ['right atrium', 'left atrium', 'right ventricle', 'left ventricle'], 'D', 'The left ventricle has the thickest wall.'),
 M('Transport in plants', b2+'transport-plants', 'Which tissue carries water from the roots to the leaves?', ['phloem', 'xylem', 'epidermis', 'palisade'], 'B', 'Xylem carries water and mineral salts upwards.'),
 M('Reproduction', b2+'reproduction', 'What happens at fertilisation?', ['Pollen lands on the stigma.', 'The nuclei of a male and a female gamete fuse.', 'The seed starts to grow.', 'An egg is released.'], 'B', 'Fertilisation forms a zygote.'),
 M('Ecology', b2+'ecology', 'In the food chain grass → rabbit → fox, which organism is the producer?', ['grass', 'rabbit', 'fox', 'the Sun'], 'A', 'Producers make their own food by photosynthesis.'),
 M('Ecology', b2+'ecology', 'What is the role of decomposers in an ecosystem?', ['to make food by photosynthesis', 'to break down dead organisms and return nutrients to the soil', 'to eat herbivores', 'to pollinate flowers'], 'B', 'Bacteria and fungi recycle nutrients.'),
]
A2 = [
 S('Work, power and energy', a2+'work-energy-power', 'A student lifts a box of weight 50 N onto a shelf 2.0 m high. It takes her 4.0 s.', [
   p('(a)', 'Calculate the work done on the box.', 2, 12, '100 J', 'W = F × d = 50 × 2.0 [M1] = 100 J [A1]'),
   p('(b)', 'Calculate the power she develops.', 2, 12, '25 W', '100 ÷ 4.0 [M1] = 25 W [A1]'),
   p('(c)', 'A ball rolls down a slope from rest. State the main energy change.', 2, 10, 'Gravitational potential energy; is converted to kinetic energy.', ''),
   p('(d)', 'The ball rolls up a second slope but does not reach its starting height. Explain why.', 2, 14, 'Some energy is converted to thermal energy (and sound) by friction and air resistance; so less energy is available to become gravitational potential energy.', '')]),
 S('Heat transfer', a2+'heat-transfer', '', [
   p('(a)', 'Explain why a metal pot has a plastic handle.', 2, 12, 'Metal is a good conductor, so it heats food quickly; plastic is an insulator, so the handle stays cool.', ''),
   p('(b)', 'Describe how a convection current heats all the water in a pot on a stove.', 3, 22, 'Water at the bottom is heated, expands and becomes less dense; it rises; cooler, denser water sinks to take its place and is heated in turn.', ''),
   p('(c)', 'Explain why houses in hot countries are often painted white.', 2, 12, 'White surfaces are poor absorbers (good reflectors) of infrared radiation; so the house stays cooler.', ''),
   p('(d)', 'Name the only method by which heat can travel through a vacuum.', 1, 6, 'Radiation', '')]),
 S('Light and sound', a2+'light', '', [
   p('(a)', 'A ray strikes a plane mirror at 40° to the normal. State the angle of reflection.', 1, 6, '40°', ''),
   p('(b)', 'State two characteristics of an image formed in a plane mirror.', 2, 10, 'Same size as the object; upright; laterally inverted; virtual; as far behind the mirror as the object is in front.', 'Any two'),
   p('(c)', 'A swimming pool looks shallower than it really is. Explain why.', 2, 14, 'Light from the bottom bends away from the normal as it passes from water into air (refraction); so the eye traces the rays back to a point above the real bottom.', ''),
   p('(d)', 'Thunder is heard 3.0 s after a flash of lightning. The speed of sound in air is 340 m/s. Calculate how far away the storm is.', 2, 12, '1020 m', 'distance = 340 × 3.0 [M1] = 1020 m [A1]'),
   p('(e)', 'Explain why the lightning is seen before the thunder is heard.', 1, 8, 'Light travels much faster than sound.', '')]),
 S('Electric circuits', a2+'electricity-basics', 'Two identical lamps are connected in series with a battery and a switch.', [
   p('(a)', 'One lamp breaks. State and explain what happens to the other lamp.', 2, 12, 'It goes out; because the circuit is broken, so no current flows.', ''),
   p('(b)', 'State how a voltmeter is connected to measure the voltage across one lamp.', 1, 8, 'In parallel with (across) the lamp.', ''),
   p('(c)', 'Give two advantages of wiring the lamps in a house in parallel.', 2, 12, 'Each lamp can be switched on and off separately; if one lamp breaks the others stay on; each lamp gets the full voltage.', 'Any two'),
   p('(d)', 'Explain why you should not touch a switch with wet hands.', 1, 8, 'Water conducts electricity, so you could get an electric shock.', ''),
   p('(e)', 'An LED lamp gives the same light as a filament lamp but uses less electrical energy. Explain why.', 2, 12, 'A filament lamp wastes most of its energy as heat; the LED converts a larger fraction of the energy into light (it is more efficient).', '')]),
 S('Acids, alkalis and chemical reactions', c2+'acids-alkalis', '', [
   p('(a)', 'Vinegar has a pH of about 3. State the colour of Universal Indicator in vinegar.', 1, 6, 'Orange-red', 'Accept red or orange'),
   p('(b)', 'Write a word equation for the reaction of hydrochloric acid with sodium hydroxide.', 2, 10, 'hydrochloric acid + sodium hydroxide → sodium chloride + water', ''),
   p('(c)', 'Magnesium ribbon is added to dilute hydrochloric acid. Name the gas produced and describe a test for it.', 2, 12, 'Hydrogen; a lighted splint burns with a “pop”.', ''),
   p('(d)', 'Explain why farmers add lime to soil that is too acidic.', 2, 12, 'Lime is a base / alkaline; it neutralises the acid in the soil so crops can grow well.', ''),
   p('(e)', 'State one observation that shows a chemical reaction has taken place.', 1, 6, 'Gas produced (bubbles) / colour change / temperature change / precipitate forms.', '')]),
]
B2 = [
 S('Digestion and transport', b2+'digestion-enzymes', '', [
   p('(a)', 'Describe what happens to food in the mouth, the stomach and the small intestine.', 4, 30, 'Mouth: teeth break food into smaller pieces and saliva (amylase) starts digesting starch; stomach: muscles churn food and protease begins digesting protein in acid; small intestine: digestion is completed by enzymes; digested food is absorbed into the blood through the villi.', '1 mark each point'),
   p('(b)', 'Explain why large food molecules must be digested.', 2, 14, 'Large molecules are insoluble / too big to pass through the wall of the small intestine; digestion breaks them into small soluble molecules that can be absorbed.', ''),
   p('(c)', 'Describe how glucose from digested food reaches a muscle cell in the leg.', 2, 14, 'It is absorbed into the blood in the small intestine; the heart pumps the blood through blood vessels to the capillaries in the leg muscle.', ''),
   p('(d)', 'Write the word equation for aerobic respiration in the muscle cell.', 2, 10, 'glucose + oxygen → carbon dioxide + water (+ energy)', '')]),
 S('Ecology', b2+'ecology', 'In a field, grasshoppers and rabbits eat grass. Frogs eat grasshoppers. Snakes eat frogs and rabbits.', [
   p('(a)', 'Name the producer and one herbivore in this food web.', 2, 8, 'Producer: grass; herbivore: grasshopper or rabbit.', ''),
   p('(b)', 'A disease kills most of the frogs. Predict and explain the effect on the grasshoppers and on the snakes.', 3, 22, 'Grasshoppers increase because fewer are eaten; snakes may decrease because they have less food; or the snakes eat more rabbits, so the rabbit population falls.', '1 mark each point'),
   p('(c)', 'Explain the role of decomposers in the field.', 2, 14, 'They break down dead organisms and waste; releasing nutrients back into the soil for plants to use.', ''),
   p('(d)', 'Describe one human activity that harms ecosystems and one way to reduce the harm.', 2, 14, 'E.g. deforestation destroys habitats — replant trees / protect forests; pollution from plastic — reduce, reuse and recycle.', ''),
   p('(e)', 'Define the term <i>population</i>.', 1, 8, 'A group of organisms of the same species living in the same place at the same time.', '')]),
]

def mcq(qs, extra=()):
    return dict(kind='mcq', name='Paper 1', title='Multiple Choice', dur='30 minutes', qs=qs, n=20, extra=list(extra))
def st(A, B, extra=()):
    return dict(kind='struct', name='Paper 2', title='Structured and Free Response', dur='1 hour 15 minutes', A=A, B=B, total=50, extra=list(extra))
def lv(n, mq, A, B):
    return dict(sec=n, slug=f'sec-{n}-g3-science', stem=f'TTSG Sec {n} G3 Science', name='Science (G3)', subj='Science', exam='End-of-Year Practice',
                notes=f'sec-{n}-physics', syl='Lower Secondary Science', fmt=f'a Sec {n} end-of-year Science exam', tutor='Science', data='',
                papers=[mcq(mq, G10), st(A, B, G10)])
SETS = [lv(1, MCQ1, A1, B1), lv(2, MCQ2, A2, B2)]
