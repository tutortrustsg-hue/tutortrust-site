# Sec 3 G3 Biology end-of-year style content.
from render_sci import M, S, p
CELL, MOVE, MOL, NUT, TRANS = 'sec-3-biology:cell-structure-organisation', 'sec-3-biology:movement-of-substances', 'sec-3-biology:biological-molecules-enzymes', 'sec-3-biology:human-nutrition', 'sec-3-biology:transport-plants-humans'
PHOTO, TPL, THU = 'sec-1-biology:photosynthesis', 'sec-2-biology:transport-plants', 'sec-2-biology:transport-humans'

MCQ = [
 M('Cell structure', CELL, 'Which part of a cell controls what enters and leaves it?', ['cell wall', 'cell membrane', 'nucleus', 'cytoplasm'], 'B', 'The partially permeable cell membrane controls movement in and out.'),
 M('Cell structure', CELL, 'What is the function of ribosomes?', ['respiration', 'photosynthesis', 'protein synthesis', 'storing water'], 'C', 'Ribosomes join amino acids to make proteins.'),
 M('Specialised cells', CELL, 'Why does a red blood cell have a biconcave shape?', ['to store more glucose', 'to increase its surface area to volume ratio for faster diffusion of oxygen', 'to make it easier to divide', 'to allow it to engulf bacteria'], 'B', 'A larger surface area to volume ratio speeds up oxygen uptake and release.'),
 M('Levels of organisation', CELL, 'Which of these is an organ?', ['blood', 'xylem', 'stomach', 'a nerve cell'], 'C', 'The stomach is made of several tissues working together.'),
 M('Diffusion', MOVE, 'Which statement defines diffusion?', ['movement of water through a partially permeable membrane', 'net movement of particles from a region of higher concentration to a region of lower concentration', 'movement of particles against a concentration gradient using energy', 'movement of particles from low to high concentration'], 'B', 'Diffusion is passive and goes down a concentration gradient.'),
 M('Osmosis', MOVE, 'A red blood cell is placed in distilled water. What happens?', ['It shrinks.', 'It stays the same.', 'It swells and bursts.', 'It becomes plasmolysed.'], 'C', 'Water enters by osmosis and there is no cell wall to stop it bursting.'),
 M('Osmosis', MOVE, 'A plant cell is placed in concentrated salt solution. What is seen under the microscope?', ['The cell bursts.', 'The cell membrane pulls away from the cell wall.', 'The cell wall breaks.', 'The vacuole gets larger.'], 'B', 'Water leaves the cell by osmosis; the cell becomes plasmolysed.'),
 M('Surface area to volume', MOVE, 'What is the surface area to volume ratio of a cube with sides of 2 cm?', ['1 : 1', '2 : 1', '3 : 1', '6 : 1'], 'C', 'Surface area 24 cm², volume 8 cm³: 24 ÷ 8 = 3.'),
 M('Carbohydrates', MOL, 'Starch is a polymer of which molecule?', ['amino acid', 'glucose', 'fatty acid', 'glycerol'], 'B', 'Starch is made of many glucose units joined together.'),
 M('Food tests', MOL, 'What colour shows that starch is present when iodine solution is added?', ['brick red', 'purple', 'blue-black', 'milky white'], 'C', 'Iodine turns from yellow-brown to blue-black with starch.'),
 M('Food tests', MOL, 'Which result shows that a food contains fat in the ethanol emulsion test?', ['a brick-red precipitate', 'a purple colour', 'a milky white emulsion', 'a blue-black colour'], 'C', 'Fats dissolve in ethanol and form an emulsion when water is added.'),
 M('Proteins', MOL, 'Proteins are made of which units?', ['glucose', 'amino acids', 'fatty acids and glycerol', 'nucleotides'], 'B', 'Amino acids are joined by peptide bonds.'),
 M('Enzymes', MOL, 'Why is each enzyme specific to one substrate?', ['Enzymes are proteins.', 'The active site has a shape complementary to that substrate.', 'Enzymes work at body temperature.', 'Enzymes are not used up.'], 'B', 'This is the lock-and-key hypothesis.'),
 M('Enzymes', MOL, 'Amylase breaks down starch into', ['glucose', 'maltose', 'amino acids', 'glycerol'], 'B', 'Maltase then breaks maltose into glucose.'),
 M('Water', MOL, 'Why is water important in living organisms?', ['It is a source of energy.', 'It is a solvent in which reactions take place.', 'It makes up the cell wall.', 'It stores genetic information.'], 'B', 'Many substances dissolve in water and are transported in it.'),
 M('Human nutrition', NUT, 'How is food moved along the alimentary canal?', ['by gravity', 'by peristalsis: waves of muscle contraction', 'by cilia', 'by diffusion'], 'B', 'Circular and longitudinal muscles contract and relax alternately.'),
 M('Human nutrition', NUT, 'Which enzymes are found in pancreatic juice?', ['pepsin only', 'amylase, protease and lipase', 'maltase only', 'no enzymes'], 'B', 'Pancreatic juice digests carbohydrate, protein and fat.'),
 M('Human nutrition', NUT, 'Where is bile made and where is it stored?', ['made in the gall bladder, stored in the liver', 'made in the liver, stored in the gall bladder', 'made in the pancreas, stored in the liver', 'made in the stomach, stored in the gall bladder'], 'B', 'Bile is made by the liver and stored in the gall bladder.'),
 M('Absorption', NUT, 'Into which vessel are fatty acids and glycerol mainly absorbed in a villus?', ['capillary', 'lacteal', 'artery', 'hepatic portal vein'], 'B', 'They enter the lacteal (lymphatic vessel).'),
 M('Assimilation', NUT, 'What happens to excess glucose in the liver?', ['It is converted to urea.', 'It is converted to glycogen and stored.', 'It is excreted.', 'It is turned into amino acids.'], 'B', 'Insulin stimulates the liver to store glucose as glycogen.'),
 M('Photosynthesis', PHOTO, 'What are the raw materials for photosynthesis?', ['glucose and oxygen', 'carbon dioxide and water', 'oxygen and water', 'carbon dioxide and glucose'], 'B', 'Carbon dioxide + water → glucose + oxygen, using light energy.'),
 M('Leaf structure', PHOTO, 'Which cells control the opening of the stomata?', ['palisade cells', 'guard cells', 'epidermal cells', 'spongy mesophyll cells'], 'B', 'Guard cells change shape to open and close the stoma.'),
 M('Photosynthesis', PHOTO, 'What is the role of chlorophyll?', ['to absorb light energy and convert it to chemical energy', 'to absorb water', 'to store starch', 'to release oxygen'], 'A', 'The energy is used to make glucose.'),
 M('Starch test on a leaf', PHOTO, 'In the starch test on a leaf, why is the leaf placed in hot ethanol?', ['to kill the leaf', 'to remove the chlorophyll', 'to soften the leaf', 'to break down the starch'], 'B', 'Removing the green colour makes the iodine colour change easy to see.'),
 M('Transport in plants', TPL, 'Which describes xylem vessels?', ['living cells with sieve plates', 'dead, hollow, lignified tubes', 'cells with chloroplasts', 'cells with root hairs'], 'B', 'Lignin strengthens the walls; no cross-walls allows continuous water flow.'),
 M('Transport in plants', TPL, 'How are root hair cells adapted for absorbing water?', ['They contain chloroplasts.', 'They have a long extension that gives a large surface area.', 'They have thick walls.', 'They are dead.'], 'B', 'A large surface area increases the rate of water uptake.'),
 M('Transport in plants', TPL, 'Why does a plant wilt on a hot, dry afternoon?', ['It is photosynthesising too fast.', 'It loses water by transpiration faster than it absorbs it.', 'Its roots absorb too much water.', 'Its stomata are all closed.'], 'B', 'Cells lose turgor when water loss exceeds uptake.'),
 M('The heart', THU, 'What is the function of the valves between the atria and the ventricles?', ['to pump blood', 'to prevent backflow of blood into the atria', 'to carry oxygen', 'to make blood clot'], 'B', 'They close when the ventricles contract.'),
 M('Blood', THU, 'Which part of the blood helps it to clot?', ['red blood cells', 'white blood cells', 'platelets', 'plasma proteins only'], 'C', 'Platelets start the clotting process at a wound.'),
 M('Blood vessels', THU, 'Why are capillary walls only one cell thick?', ['to withstand high pressure', 'to give a short distance for diffusion', 'to stop blood flowing backwards', 'to carry blood quickly'], 'B', 'Substances exchange quickly between blood and tissues.'),
]

CUBES = '''<table class="dt"><tr><th>side of cube / cm</th><td>1</td><td>2</td><td>3</td></tr>
<tr><th>surface area / cm²</th><td>6</td><td>24</td><td>54</td></tr><tr><th>volume / cm³</th><td>1</td><td>8</td><td>27</td></tr>
<tr><th>surface area : volume</th><td></td><td></td><td></td></tr><tr><th>time for colour to change completely / min</th><td>2</td><td>6</td><td>14</td></tr></table>'''
FOOD = '''<table class="dt"><tr><th>sample</th><th>iodine</th><th>Benedict’s (heated)</th><th>biuret</th><th>ethanol emulsion</th></tr>
<tr><td>P</td><td>blue-black</td><td>blue</td><td>blue</td><td>clear</td></tr><tr><td>Q</td><td>yellow-brown</td><td>brick-red precipitate</td><td>purple</td><td>clear</td></tr>
<tr><td>R</td><td>yellow-brown</td><td>blue</td><td>blue</td><td>milky white</td></tr></table>'''
PH = '''<table class="dt"><tr><th>pH</th><td>1</td><td>2</td><td>4</td><td>7</td><td>9</td></tr>
<tr><th>time for egg white to clear / min</th><td>4</td><td>3</td><td>8</td><td>not cleared after 30</td><td>not cleared after 30</td></tr></table>'''
VES = '''<table class="dt"><tr><th>vessel</th><th>aorta</th><th>arteries</th><th>arterioles</th><th>capillaries</th><th>venules</th><th>veins</th></tr>
<tr><td>mean blood pressure / mmHg</td><td>100</td><td>90</td><td>60</td><td>25</td><td>10</td><td>5</td></tr>
<tr><td>speed of blood flow / (cm/s)</td><td>40</td><td>20</td><td>5</td><td>0.05</td><td>1</td><td>10</td></tr></table>'''

A = [
 S('Specialised cells', CELL, 'This question is about palisade mesophyll cells, red blood cells and muscle cells.', [
   p('(a)', 'Name two structures found in a palisade mesophyll cell but not in a mature red blood cell.', 2, 10, 'Any two of: chloroplasts, cell wall, nucleus, large vacuole.', ''),
   p('(b)', 'Explain two ways in which a red blood cell is adapted to carry oxygen.', 2, 14, 'Contains haemoglobin, which combines with oxygen; no nucleus, leaving more room for haemoglobin; biconcave shape gives a large surface area to volume ratio.', 'Any two'),
   p('(c)', 'Explain why muscle cells contain many mitochondria.', 2, 14, 'Mitochondria are the site of aerobic respiration; muscles need a lot of energy for contraction.', ''),
   p('(d)', 'Define the term <i>tissue</i>.', 1, 8, 'A group of similar cells working together to perform a particular function.', '')]),
 S('Surface area to volume ratio', MOVE, 'Agar cubes containing a pink indicator were placed in dilute acid. The indicator turns colourless as acid diffuses in.' + CUBES, [
   p('(a)', 'Complete the surface area : volume row of the table.', 2, 6, '6 : 1, 3 : 1, 2 : 1', '2 marks all correct; 1 mark two correct'),
   p('(b)', 'Describe the relationship between surface area : volume ratio and the time taken for the colour to change.', 1, 8, 'The larger the ratio, the shorter the time.', ''),
   p('(c)', 'Explain this relationship.', 2, 14, 'A larger ratio gives more surface for acid to diffuse in per unit volume; and a shorter distance to the centre of the cube.', ''),
   p('(d)', 'Use these results to explain why large animals need a transport system.', 2, 14, 'Large animals have a small surface area to volume ratio; diffusion alone would be too slow to supply cells deep inside, so blood carries substances to them.', ''),
   p('(e)', 'State one variable that should be kept constant.', 1, 6, 'Acid concentration / temperature / volume of acid.', '')]),
 S('Food tests', MOL, 'Three food samples were tested. The results are shown below.' + FOOD, [
   p('(a)', 'State the nutrients present in each sample.', 3, 12, 'P: starch; Q: reducing sugar and protein; R: fat.', '1 mark each'),
   p('(b)', 'Describe how the Benedict’s test is carried out.', 2, 14, 'Add an equal volume of Benedict’s solution to the food solution; heat in a boiling water bath for a few minutes and observe the colour.', ''),
   p('(c)', 'State one safety precaution for the ethanol emulsion test.', 1, 8, 'Keep ethanol away from naked flames (it is flammable).', ''),
   p('(d)', 'Suggest why each test is also done with distilled water.', 1, 8, 'As a control, to show the colour change is due to the food.', ''),
   p('(e)', 'Which test can show how much of a nutrient is present? Explain.', 1, 8, 'Benedict’s test: the colour changes from green to yellow to orange to brick red as the amount of reducing sugar increases.', '')]),
 S('Enzymes and pH', MOL, 'A protease was added to cloudy egg-white suspension at different pH values. The time for the suspension to clear was recorded.' + PH, [
   p('(a)', 'Suggest the name of this protease and where it is secreted.', 2, 10, 'Pepsin; gastric glands in the stomach wall.', ''),
   p('(b)', 'State the optimum pH of the enzyme.', 1, 6, 'About pH 2', ''),
   p('(c)', 'Explain why the egg white did not clear at pH 7.', 2, 14, 'The enzyme is denatured: its active site changes shape; so the protein (substrate) no longer fits and is not digested.', ''),
   p('(d)', 'Use the lock-and-key hypothesis to explain how an enzyme speeds up the digestion of protein.', 2, 16, 'The protein binds to the complementary active site to form an enzyme–substrate complex; the protein is broken into smaller molecules which leave, and the enzyme is free to be reused.', ''),
   p('(e)', 'Explain why this protease cannot digest starch.', 1, 8, 'Starch does not fit its active site; enzymes are specific.', '')]),
 S('Digestion and absorption', NUT, '', [
   p('(a)', 'Describe how fats are digested in the small intestine.', 3, 22, 'Bile emulsifies fats into small droplets; increasing the surface area for lipase; lipase digests fats into fatty acids and glycerol.', ''),
   p('(b)', 'Explain three ways in which villi are adapted for absorbing digested food.', 3, 22, 'Many villi and microvilli give a large surface area; epithelium one cell thick gives a short diffusion distance; a dense network of capillaries maintains a steep concentration gradient; lacteals absorb fats.', 'Any three'),
   p('(c)', 'State the main function of the large intestine.', 1, 8, 'Absorbing water (and mineral salts).', '')]),
 S('Photosynthesis', PHOTO, '', [
   p('(a)', 'Write the word equation for photosynthesis, including the conditions needed.', 2, 10, 'carbon dioxide + water → glucose + oxygen; with light energy and chlorophyll.', ''),
   p('(b)', 'Explain two ways in which palisade mesophyll cells are adapted for photosynthesis.', 2, 14, 'Many chloroplasts to absorb light; near the upper surface where light is strongest; long and closely packed.', 'Any two'),
   p('(c)', 'Explain why a plant is kept in the dark for 48 hours before an experiment on starch production.', 2, 14, 'To destarch the leaves; so that any starch found later must have been made during the experiment.', '')]),
 S('Transpiration', TPL, 'A potometer is used to measure the rate of water uptake by a leafy shoot. An air bubble moved 45 mm along the capillary tube in 5.0 minutes. The cross-sectional area of the tube is 0.80 mm².', [
   p('(a)', 'Calculate the rate of water uptake in mm³ per minute.', 2, 14, '7.2 mm³/min', 'volume = 45 × 0.80 = 36 mm³ [M1]; 36 ÷ 5.0 = 7.2 mm³/min [A1]'),
   p('(b)', 'A fan is turned on near the shoot. Predict and explain the effect on the bubble.', 2, 14, 'The bubble moves faster; moving air removes water vapour near the leaf, increasing the concentration gradient, so transpiration increases.', ''),
   p('(c)', 'Explain why a potometer measures water uptake rather than water loss.', 1, 10, 'Some water absorbed is used in photosynthesis or kept in cells, so not all of it is lost.', ''),
   p('(d)', 'State the name of the tissue that carries water up the stem.', 1, 6, 'Xylem', '')]),
 S('Data-based question: blood vessels', THU, 'The table shows the mean blood pressure and speed of blood flow in different vessels of the body.' + VES, [
   p('(a)', 'Describe how blood pressure changes as blood flows from the aorta to the veins.', 2, 14, 'Pressure falls all the way; from 100 mmHg in the aorta to 5 mmHg in the veins, with the largest drop in the arterioles and capillaries.', 'Data quote needed for 2 marks'),
   p('(b)', 'Explain why the blood pressure is highest in the aorta.', 1, 8, 'It receives blood directly from the left ventricle, which contracts forcefully.', ''),
   p('(c)', 'Blood pressure in the veins is very low. Explain how blood in the legs returns to the heart.', 3, 22, 'Veins have valves that prevent backflow; contracting skeletal muscles squeeze the veins; pushing blood towards the heart.', ''),
   p('(d)', 'Suggest the advantage of blood flowing slowly through the capillaries.', 2, 14, 'More time for exchange; of oxygen, glucose and wastes between blood and tissue cells.', ''),
   p('(e)', 'Explain why the walls of arteries are thick and elastic.', 2, 14, 'To withstand the high pressure without bursting; elastic walls stretch and recoil to smooth the flow.', '')]),
]
B = [
 S('Blood and the heart', THU, '', [
   p('(a)', 'Name three components of blood and state one function of each.', 4, 30, 'Red blood cells: carry oxygen; white blood cells: defend against pathogens (phagocytosis / antibodies); platelets: clotting; plasma: carries dissolved substances such as glucose, urea, hormones and CO₂.', '1 mark per component with function (max 3), +1 for any detail'),
   p('(b)', 'Describe how the heart pumps blood out to the lungs and the body.', 4, 30, 'Blood enters the atria, which contract and push blood into the ventricles; the atrioventricular valves close as the ventricles contract; ventricular contraction raises pressure and forces blood into the pulmonary artery and aorta; semilunar valves prevent backflow into the ventricles.', '1 mark each point'),
   p('(c)', 'State and explain two risk factors for coronary heart disease.', 2, 14, 'E.g. a diet high in saturated fat raises cholesterol, which builds up in coronary arteries; smoking damages artery walls and raises blood pressure; lack of exercise; stress.', 'Any two with explanation')]),
 S('Photosynthesis experiments', PHOTO, '', [
   p('(a)', 'Explain what is meant by a limiting factor, using light intensity as an example.', 3, 22, 'A limiting factor is the factor in shortest supply that limits the rate of a process; at low light intensity, increasing light increases the rate of photosynthesis; at high light intensity, the rate levels off because another factor (e.g. CO₂) is now limiting.', ''),
   p('(b)', 'Describe an experiment to show that light is needed for a leaf to make starch.', 4, 30, 'Destarch the plant in the dark for 48 hours; cover part of a leaf with black paper/foil and leave in light for several hours; test the leaf for starch (boil in water, then hot ethanol, rinse, add iodine); only the uncovered part turns blue-black.', '1 mark each point'),
   p('(c)', 'Explain why farmers raise the carbon dioxide concentration and temperature in greenhouses.', 3, 22, 'CO₂ is a raw material for photosynthesis, so more CO₂ increases the rate when it is limiting; warmth increases the rate of enzyme-controlled reactions in photosynthesis; so crops grow faster and yields increase.', '')]),
]
