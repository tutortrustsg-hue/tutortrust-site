# PSLE (Primary 6) Standard Science practice paper, 2026 PSLE format (30 MCQ + structured). All questions original.
from common import Q, part, B
from render_psle import MQ, SQ
import figs as F
N6, N5 = 'p6-science:', 'p5-science:'
EN, PH, FO, FC, AD, ENV, ANS = N6 + 'energy-forms-conversion', N6 + 'photosynthesis', N6 + 'forces', N6 + 'food-chains-webs', N6 + 'adaptations', N6 + 'environment-mans-impact', N6 + 'psle-science-answering'

def tb(head, rows):
    h = '<table class="dt" style="border-collapse:collapse;margin:2mm 0;font-size:10pt"><tr>' + ''.join(f'<th style="border:1px solid #555;padding:1mm 3mm;background:#f2f6fc">{x}</th>' for x in head) + '</tr>'
    for r in rows: h += '<tr>' + ''.join(f'<td style="border:1px solid #555;padding:1mm 3mm;text-align:center">{x}</td>' for x in r) + '</tr>'
    return h + '</table>'
def food_web():
    pos = {'grass': (200, 240), 'grasshopper': (90, 160), 'rabbit': (310, 160), 'frog': (60, 70), 'bird': (190, 85), 'snake': (310, 30)}
    arrows = [('grass', 'grasshopper'), ('grass', 'rabbit'), ('grasshopper', 'frog'), ('grasshopper', 'bird'), ('frog', 'snake'), ('rabbit', 'snake'), ('bird', 'snake')]
    b = '<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#111"/></marker></defs>'
    import math
    for a, c in arrows:
        (x1, y1), (x2, y2) = pos[a], pos[c]; d = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / d, (y2 - y1) / d
        b += f'<line x1="{x1 + ux * 22:.0f}" y1="{y1 + uy * 16:.0f}" x2="{x2 - ux * 30:.0f}" y2="{y2 - uy * 16:.0f}" stroke="#111" stroke-width="1.4" marker-end="url(#ah)"/>'
    for k, (x, y) in pos.items(): b += F.T(x, y + 5, k, size=13, bold=True)
    return F.svg(380, 260, b, 82)

M2 = lambda *a, **k: MQ(*a, marks=2, **k)
BA = [
 M2('Living things', ANS, 'Which of the following is true of all living things?', ['They can move from place to place.', 'They need food, air and water to survive.', 'They make their own food.', 'They have bones.'], 2, 'Plants cannot move from place to place and animals cannot make their own food; all living things need food, air and water.'),
 M2('Fungi', ANS, 'Which statement about mushrooms is correct?', ['They reproduce by spores.', 'They make their own food.', 'They are flowering plants.', 'They need sunlight to grow.'], 1, 'Mushrooms are fungi: they reproduce by spores and cannot make their own food.'),
 M2('Materials', ANS, 'Which property makes rubber a suitable material for car tyres?', ['It is transparent.', 'It is magnetic.', 'It is flexible and strong.', 'It conducts heat well.'], 3, 'Tyres must bend without breaking and last a long time.'),
 M2('Materials', ANS, 'Four materials, P, Q, R and S, were tested.' + tb(['material', 'floats on water?', 'conducts electricity?', 'attracted to a magnet?'], [['P', 'no', 'yes', 'yes'], ['Q', 'no', 'yes', 'no'], ['R', 'yes', 'no', 'no'], ['S', 'no', 'no', 'no']]) + 'Which material is most likely to be iron?', ['P', 'Q', 'R', 'S'], 1, 'Iron sinks, conducts electricity and is magnetic.'),
 M2('Life cycles', ANS, 'Which animal has a three-stage life cycle?', ['butterfly', 'mosquito', 'beetle', 'cockroach'], 4, 'Egg → nymph → adult. The others have four stages.'),
 M2('Life cycles', ANS, 'Why does removing stagnant water around homes help to reduce the number of mosquitoes?', ['Adult mosquitoes drown in stagnant water.', 'Mosquito eggs and larvae develop in water.', 'Mosquitoes drink stagnant water.', 'Stagnant water attracts birds that eat mosquitoes.'], 2, 'Without water, the eggs cannot hatch and larvae cannot develop.'),
 M2('Plant reproduction', ANS, 'Which part of a flower develops into a fruit after fertilisation?', ['petal', 'anther', 'ovary', 'stigma'], 3, 'The ovary becomes the fruit; the ovules become seeds.'),
 M2('Seed dispersal', ANS, 'A fruit has small hooks on its surface. How is it most likely to be dispersed?', ['by wind', 'by water', 'by animals', 'by splitting'], 3, 'The hooks catch on the fur of animals.'),
 M2('Human reproduction', ANS, 'Which organ in the female reproductive system produces eggs?', ['womb', 'ovary', 'testis', 'stomach'], 2, 'Eggs are produced in the ovaries.'),
 M2('Water cycle', ANS, 'Water droplets form on the outside of a can of cold drink. Why?', ['Water seeps out through the can.', 'Water vapour in the surrounding air loses heat to the cold can and condenses.', 'The cold drink evaporates.', 'The can gains heat from the drink.'], 2, 'Warm water vapour touches the cooler surface, loses heat and condenses.'),
 M2('Matter', ANS, 'Which of these has a definite volume but no definite shape?', ['air', 'steam', 'stone', 'water'], 4, 'A liquid takes the shape of its container but keeps its volume.'),
 M2('Adaptations', AD, 'A cactus has spines instead of broad leaves. How does this help it survive in the desert?', ['It reduces water loss.', 'It helps it make more food.', 'It helps it absorb water.', 'It attracts insects for pollination.'], 1, 'Spines have a very small surface area, so less water is lost.'),
 M2('Plant transport', ANS, 'Which part of a plant carries water from the roots to the leaves?', ['food-carrying tubes', 'water-carrying tubes', 'root hairs', 'stomata'], 2, 'Water-carrying tubes run from the roots, up the stem to the leaves.'),
 M2('Digestive system', ANS, 'In which part of the digestive system is digestion completed?', ['mouth', 'stomach', 'large intestine', 'small intestine'], 4, 'Digested food is also absorbed into the blood in the small intestine.'),
 M2('Respiratory system', ANS, 'In which organ does oxygen pass from the air into the blood?', ['heart', 'lungs', 'windpipe', 'nose'], 2, 'Gases are exchanged in the lungs.'),
 M2('Circulatory system', ANS, 'Which system carries digested food and oxygen to all parts of the body?', ['circulatory system', 'digestive system', 'respiratory system', 'skeletal system'], 1, 'The heart pumps blood through the blood vessels.'),
 M2('Cells', ANS, 'Which part of a cell controls all its activities?', ['cell membrane', 'cytoplasm', 'nucleus', 'cell wall'], 3, 'The nucleus contains the genetic material.'),
 M2('Electrical systems', ANS, 'A circuit has a battery, a bulb and a switch. In which case will the bulb light up?', ['The switch is open.', 'The switch is closed, but one wire is joined to the bulb with a plastic clip.', 'The switch is closed and all parts are joined with copper wires.', 'The switch is closed, but the battery has been removed.'], 3, 'Only a closed circuit made of electrical conductors lets current flow.'),
 M2('Electrical systems', ANS, 'Three bulbs are connected in series to a battery. One bulb fuses. What happens to the other two bulbs?', ['They stay lit.', 'They become brighter.', 'They go out.', 'One stays lit and one goes out.'], 3, 'In a series circuit there is only one path, so the circuit is now open.'),
 M2('Magnets', ANS, 'Which pair of magnet poles will attract each other?', ['north and north', 'south and south', 'north and south', 'any two poles'], 3, 'Unlike poles attract; like poles repel.'),
 M2('Forces: friction', FO, 'Why do sports shoes have rubber soles with deep grooves?', ['to make the shoes lighter', 'to increase friction so the wearer does not slip', 'to reduce friction so the wearer can run faster', 'to keep the feet dry'], 2, 'More friction gives a better grip on the ground.'),
 M2('Forces: elastic spring force', FO, 'A spring stretches by 2 cm when a 50 g mass hangs from it. How much will it stretch with a 150 g mass, if it is not overstretched?', ['3 cm', '4 cm', '6 cm', '8 cm'], 3, 'The extension increases in the same ratio as the mass: 3 times as much.'),
 M2('Forces: gravity', FO, 'What makes a ball fall to the ground when it is dropped?', ['friction', 'magnetic force', 'gravitational force', 'elastic spring force'], 3, 'The Earth pulls all objects towards it.'),
 M2('Light', ANS, 'Why is a shadow formed when an opaque object is placed in front of a torch?', ['Light bends around the object.', 'Light travels in a straight line and cannot pass through the object.', 'The object gives out darkness.', 'The object reflects all the light back to the torch.'], 2, 'The area behind the object receives no light.'),
 M2('Light', ANS, 'A box is moved closer to a torch. What happens to the size of its shadow on the wall?', ['It becomes smaller.', 'It becomes bigger.', 'It stays the same.', 'It disappears.'], 2, 'The object blocks more of the light when it is nearer the source.'),
 M2('Heat', ANS, 'A metal spoon left in a bowl of hot soup becomes hot. Why?', ['The spoon is a poor conductor of heat.', 'The spoon gains heat from the soup because metal is a good conductor of heat.', 'The spoon loses heat to the soup.', 'Cold flows from the spoon to the soup.'], 2, 'Heat flows from the hotter soup to the cooler spoon.'),
 M2('Heat', ANS, 'Why are small gaps left between sections of a railway track?', ['to save materials', 'to let rainwater drain away', 'to allow the rails to expand when they gain heat', 'to make the train move faster'], 3, 'Without gaps, the rails could bend when they expand on a hot day.'),
 M2('Photosynthesis', PH, 'Which of these is NOT needed by a plant to make food?', ['light', 'water', 'carbon dioxide', 'oxygen'], 4, 'Oxygen is given out during photosynthesis.'),
 M2('Energy conversion', EN, 'What is the main energy conversion in a solar-powered calculator?', ['light energy → electrical energy', 'electrical energy → light energy', 'heat energy → electrical energy', 'kinetic energy → electrical energy'], 1, 'The solar cell converts light energy into electrical energy.'),
 M2('Food chains', FC, 'In the food chain grass → grasshopper → bird → snake, all the birds are removed. What will most likely happen to the number of grasshoppers at first?', ['It will decrease.', 'It will increase.', 'It will stay the same.', 'It will drop to zero.'], 2, 'Fewer predators eat the grasshoppers.'),
]
def _mv(q, pos):
    o = q['o']; c = o.pop(q['a'] - 1); o.insert(pos - 1, c); q['a'] = pos
for _i, _p in ((0, 4), (5, 1), (9, 4), (14, 1), (25, 4), (6, 1), (17, 4), (26, 1)): _mv(BA[_i], _p)
BB = [
 SQ('Photosynthesis experiment', PH, Q('Two identical potted plants, X and Y, were kept in a dark cupboard for 2 days. Then X was placed in sunlight and Y was kept in the dark for another day. A leaf from each plant was tested for starch with iodine.', [
   part('(a)', 'Which leaf turned dark blue?', 1, 8, None, 'The leaf from plant X.', ''),
   part('(b)', 'Explain your answer to (a).', 2, 22, None, 'Plant X received light, so it could photosynthesise and make food (starch); plant Y had no light, so it could not make food.', '1 mark: light needed for photosynthesis; 1 mark: starch made / not made')])),
 SQ('Evaporation', ANS, Q('Siti hung identical wet towels in four different places. She recorded the time each towel took to dry.' + tb(['place', 'conditions', 'time to dry (min)'], [['A', 'sunny and windy', '30'], ['B', 'sunny, no wind', '50'], ['C', 'shady and windy', '60'], ['D', 'shady, no wind', '90']]), [
   part('(a)', 'What was the aim of Siti’s experiment?', 1, 12, None, 'To find out how sunlight and wind affect the rate of evaporation (how fast the towel dries).', ''),
   part('(b)', 'Explain why the towel at A dried fastest.', 2, 22, None, 'More heat from the sun made the water evaporate faster; wind moved the water vapour away from the towel, so more water could evaporate.', ''),
   part('(c)', 'State one variable she must keep the same to make it a fair test.', 1, 8, None, 'Size / type of towel; amount of water in each towel; the time she started.', 'Any one')])),
 SQ('Body systems', ANS, Q('Ravi’s heart rate was 75 beats per minute before he ran. It was 130 beats per minute just after he ran.', [
   part('(a)', 'Explain why his heart rate increased.', 2, 22, None, 'His muscles needed more oxygen and digested food to release more energy; the heart beat faster to pump blood carrying them to the muscles more quickly.', ''),
   part('(b)', 'His breathing rate also increased. Explain why.', 2, 22, None, 'He breathed faster to take in more oxygen; and to remove more carbon dioxide from his body.', '')])),
 SQ('Electrical systems', ANS, Q('Ali used a circuit tester to test four objects: a steel paper clip, a plastic ruler, a piece of aluminium foil and a wooden spoon.', [
   part('(a)', 'Which objects made the bulb light up?', 2, 12, None, 'The steel paper clip and the aluminium foil.', '1 mark each'),
   part('(b)', 'Explain why these objects made the bulb light up.', 1, 14, None, 'They are electrical conductors, so they completed the circuit and allowed electric current to flow.', ''),
   part('(c)', 'Ali wants a set of bulbs to stay lit even if one of them fuses. How should he connect them?', 1, 8, None, 'In parallel.', ''),
   part('(d)', 'Why are the covers of switches made of plastic?', 1, 10, None, 'Plastic is an electrical insulator, so it protects people from electric shocks.', '')])),
 SQ('Germination', ANS, Q('Mei Ling set up three containers of green bean seeds and observed them for 5 days.' + tb(['set-up', 'conditions', 'did the seeds germinate?'], [['A', 'moist cotton wool, room temperature', 'yes'], ['B', 'dry cotton wool, room temperature', 'no'], ['C', 'moist cotton wool, in a refrigerator', 'no']]), [
   part('(a)', 'Based on the results, state two conditions needed for the seeds to germinate.', 2, 14, None, 'Water; warmth (a suitable temperature).', '1 mark each'),
   part('(b)', 'The seedlings in A grew. After some days, their seed leaves became smaller and shrivelled. Explain why.', 2, 22, None, 'The seed leaves contain stored food; the food was used up by the young plant for growth before its leaves could make enough food by photosynthesis.', '')])),
 SQ('Electromagnets', ANS, Q('Jun made an electromagnet by winding a wire around an iron nail and connecting it to a battery.', [
   part('(a)', 'State two ways to make the electromagnet stronger.', 2, 14, None, 'Increase the number of coils around the nail; use more batteries (a bigger current).', 'Any two'),
   part('(b)', 'Give one use of an electromagnet.', 1, 8, None, 'A crane that lifts scrap iron / an electric bell / a magnetic door lock.', '')])),
 SQ('Friction', FO, Q('A wooden block was pulled across three different surfaces at a steady speed. The force needed was measured.' + tb(['surface', 'force needed (N)'], [['P', '2'], ['Q', '5'], ['R', '8']]), [
   part('(a)', 'Which surface had the most friction?', 1, 8, None, 'R', ''),
   part('(b)', 'Which surface would be most suitable for the floor of a playground? Explain why.', 2, 18, None, 'R; it has the most friction, so children are less likely to slip.', ''),
   part('(c)', 'Suggest one way to reduce friction between the moving parts of a bicycle chain.', 1, 8, None, 'Apply oil / grease (a lubricant).', '')])),
 SQ('Heat and colour', ANS, Q('Two identical metal cans, one painted black and one painted white, were filled with the same amount of water at 28 °C and placed in the sun. After 30 minutes, the water in the black can was 42 °C and the water in the white can was 34 °C.', [
   part('(a)', 'Explain why the water in the black can became hotter.', 2, 18, None, 'The black surface absorbs more heat from the sun; the white surface reflects more of it.', ''),
   part('(b)', 'Suggest why people often wear light-coloured clothes on a hot day.', 1, 10, None, 'Light colours absorb less heat from the sun, so they keep the body cooler.', ''),
   part('(c)', 'Both cans were then moved into the shade. The water cooled down. Explain why, in terms of heat flow.', 1, 12, None, 'Heat flowed from the hotter water to the cooler surrounding air.', '')])),
 SQ('Food webs and the environment', FC, Q('The diagram shows a food web in a field.', [
   part('(a)', 'Name the producer in the food web.', 1, 6, None, 'Grass', ''),
   part('(b)', 'Name one prey and one predator of the frog.', 1, 8, None, 'Prey: grasshopper; predator: snake.', 'Both needed'),
   part('(c)', 'A farmer sprays a pesticide that kills most of the grasshoppers. Explain how this will affect the frogs.', 2, 18, None, 'The number of frogs will decrease; because they have less food (grasshoppers) to eat.', ''),
   part('(d)', 'Explain how cutting down large areas of forest affects the amount of carbon dioxide in the air.', 1, 12, None, 'It increases, because there are fewer trees to take in carbon dioxide for photosynthesis.', '')], food_web())),
 SQ('Adaptations and energy', AD, Q('', [
   part('(a)', 'Polar bears have thick fur and a thick layer of fat under their skin. Explain how these features help them survive in the Arctic.', 2, 22, None, 'They reduce heat loss from the body; so the bear can keep warm in the very cold surroundings.', ''),
   part('(b)', 'A wind-up toy car moves after its spring is wound up. Describe the energy conversion that takes place when the car moves.', 2, 18, None, 'Elastic potential energy in the wound-up spring is converted to kinetic energy; and some sound and heat energy.', '')])),
]
SET = dict(slug='psle-science', stem='TTSG P6 PSLE Science', name='Standard Science', subj='Science', exam='PSLE Preliminary Practice', notes='p6-science', inside=2,
  syl='Primary Science (2023)', fmt='PSLE Standard Science (0009, 2026)', tutor='Science', keynote='For Booklet B, award marks for each key idea in the answer. Accept answers with the same scientific meaning; examiners look for clear explanations, not just keywords.',
  papers=[dict(name='Booklets A and B', title='Multiple-choice and Structured Questions', dur='1 hour 45 minutes', calc=False, total=100, sections=[
            dict(head='BOOKLET A', note='Questions 1 to 30 carry 2 marks each.', cover='Booklet A: for each question, four options are given. Choose the correct answer and write its number (1, 2, 3 or 4) in the brackets.', qs=BA),
            dict(head='BOOKLET B', note='Questions 31 to 40 carry 2 to 5 marks each. Write your answers in the spaces provided.', cover='Booklet B: write your answers in the spaces provided.', newpage=True, qs=BB)])])
for _q in BB:
    _q['parts'] = [(l, t, m, round(sp * 1.6), ln, a, w) for l, t, m, sp, ln, a, w in _q['parts']]
