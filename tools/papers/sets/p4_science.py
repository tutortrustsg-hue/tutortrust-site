# Primary 4 Science end-of-year practice paper (PSLE-style format: 30 MCQ + structured). P3 and P4 topics. All questions original.
from common import Q, part
from render_psle import MQ, SQ
N4 = 'p4-science:'
MA, HT, LS, PL, DG, LC, EX = (N4 + s for s in ('matter', 'heat-temperature', 'light-shadows', 'plant-parts-functions', 'digestive-system', 'life-cycles', 'experiments-answering'))
def tb(head, rows):
    h = '<table class="dt" style="border-collapse:collapse;margin:2mm 0;font-size:10pt"><tr>' + ''.join(f'<th style="border:1px solid #555;padding:1mm 3mm;background:#f2f6fc">{x}</th>' for x in head) + '</tr>'
    for r in rows: h += '<tr>' + ''.join(f'<td style="border:1px solid #555;padding:1mm 3mm;text-align:center">{x}</td>' for x in r) + '</tr>'
    return h + '</table>'
BA = [
 MQ('Matter', MA, 'Which of these is NOT matter?', ['air', 'water', 'light', 'a stone'], 3, 'Light does not have mass and does not occupy space.'),
 MQ('States of matter', MA, 'Which state of matter has a definite volume but no definite shape?', ['solid', 'liquid', 'gas', 'all three'], 2, 'A liquid takes the shape of its container but keeps its volume.'),
 MQ('Matter', MA, 'Sam blew air into a balloon and it became bigger. This shows that air ______.', ['has no mass', 'has a definite shape', 'occupies space', 'is a liquid'], 3, 'The air took up space inside the balloon.'),
 MQ('States of matter', MA, 'The end of a syringe full of air can be pushed in, but the end of a syringe full of water cannot. What does this show?', ['A gas can be compressed but a liquid cannot.', 'Water has no mass.', 'Air has a definite volume.', 'A liquid has a definite shape.'], 1, 'Gases can be squashed into a smaller space; liquids cannot.'),
 MQ('Matter', MA, 'Which of these has mass and occupies space?', ['heat', 'a shadow', 'sound', 'steam'], 4, 'Steam is water in the gas state, so it is matter.'),
 MQ('Heat and temperature', HT, 'What does a thermometer measure?', ['the amount of heat', 'temperature', 'mass', 'volume'], 2, 'A thermometer measures how hot or cold something is: its temperature.'),
 MQ('Heat flow', HT, 'A hot metal spoon is placed in a cup of cold water. Which statement is correct?', ['Heat flows from the spoon to the water.', 'Heat flows from the water to the spoon.', 'Cold flows from the water to the spoon.', 'No heat flows.'], 1, 'Heat flows from a hotter object to a colder one.'),
 MQ('Conductors of heat', HT, 'Which material is the best conductor of heat?', ['plastic', 'wood', 'metal', 'cloth'], 3, 'Metals conduct heat well.'),
 MQ('Conductors of heat', HT, 'Why are the handles of cooking pots usually made of plastic?', ['Plastic is shiny.', 'Plastic is a good conductor of heat.', 'Plastic is heavy.', 'Plastic is a poor conductor of heat.'], 4, 'A poor conductor of heat stops the handle from getting too hot to hold.'),
 MQ('Expansion', HT, 'A dented ping-pong ball regains its shape when placed in hot water. Why?', ['The water enters the ball.', 'The air inside the ball gains heat and expands.', 'The ball loses heat and contracts.', 'The air inside the ball loses heat.'], 2, 'Air gains heat from the hot water, expands and pushes the dent out.'),
 MQ('Expansion', HT, 'Small gaps are left between sections of some railway tracks. Why?', ['To let the metal expand on hot days', 'To save metal', 'To let rain drain away', 'To make the train go faster'], 1, 'Metal expands when it gains heat; the gaps stop the tracks from bending.'),
 MQ('Light', LS, 'How are we able to see a book on a table?', ['Light from our eyes falls on the book.', 'The book gives out its own light.', 'Light is reflected from the book into our eyes.', 'The book absorbs all the light.'], 3, 'Most objects do not give out light; we see them when light bounces off them into our eyes.'),
 MQ('Shadows', LS, 'How is a shadow formed?', ['Light passes through a transparent object.', 'Light is reflected by a mirror.', 'An object gives out light.', 'An opaque object blocks light.'], 4, 'A shadow forms where light is blocked.'),
 MQ('Light', LS, 'Which material allows the most light to pass through?', ['clear glass', 'tracing paper', 'cardboard', 'frosted glass'], 1, 'Clear glass is transparent.'),
 MQ('Shadows', LS, 'A torch is shone on a toy in front of a screen. The torch is moved closer to the toy. What happens to the shadow on the screen?', ['It becomes smaller.', 'It becomes bigger.', 'It disappears.', 'It stays the same size.'], 2, 'The closer the light source is to the object, the more light it blocks, so the shadow is bigger.'),
 MQ('Plant parts', PL, 'What are the functions of the roots of a plant?', ['To make food and take in air', 'To carry food to the leaves', 'To hold the plant firmly and take in water and mineral salts', 'To produce flowers and fruits'], 3, 'Roots anchor the plant and take in water and mineral salts.'),
 MQ('Plant parts', PL, 'Which part of a plant carries water from the roots to the leaves?', ['the flower', 'the stem', 'the fruit', 'the seed'], 2, 'The stem carries water and mineral salts up, and food down.'),
 MQ('Plant parts', PL, 'Which part of a plant makes food?', ['the leaf', 'the root', 'the flower', 'the seed'], 1, 'Leaves make food using sunlight.'),
 MQ('Plant parts', PL, 'The stem of a plant was cut. The leaves above the cut soon wilted. Why?', ['The leaves could not make food.', 'The roots stopped growing.', 'The leaves received too much light.', 'Water could no longer reach the leaves.'], 4, 'The stem carries water to the leaves.'),
 MQ('Digestive system', DG, 'Which shows the correct order in which food passes through the digestive system?', ['mouth → stomach → gullet → small intestine → large intestine', 'mouth → gullet → stomach → small intestine → large intestine', 'mouth → gullet → small intestine → stomach → large intestine', 'mouth → gullet → stomach → large intestine → small intestine'], 2, 'Mouth, gullet, stomach, small intestine, large intestine.'),
 MQ('Digestive system', DG, 'In which organ is digested food absorbed into the blood?', ['stomach', 'gullet', 'small intestine', 'mouth'], 3, 'Digested food is absorbed in the small intestine.'),
 MQ('Digestive system', DG, 'Where does digestion begin?', ['in the mouth', 'in the gullet', 'in the stomach', 'in the small intestine'], 1, 'Teeth break food up and saliva starts digesting it in the mouth.'),
 MQ('Digestive system', DG, 'Which part of the digestive system does NOT digest food?', ['mouth', 'stomach', 'small intestine', 'gullet'], 4, 'The gullet only moves food to the stomach.'),
 MQ('Digestive system', DG, 'What is the main function of the large intestine?', ['To produce saliva', 'To absorb water from undigested food', 'To absorb digested food', 'To break food into smaller pieces'], 2, 'The large intestine absorbs water.'),
 MQ('Life cycles', LC, 'Which animal has a three-stage life cycle?', ['butterfly', 'mosquito', 'grasshopper', 'beetle'], 3, 'Egg → nymph → adult. The others have four stages.'),
 MQ('Life cycles', LC, 'In which stage of its life cycle does a mosquito live in water and feed?', ['egg', 'larva', 'pupa', 'adult'], 2, 'The larva lives in water and feeds; the pupa does not feed.'),
 MQ('Life cycles', LC, 'Which stage of a frog’s life cycle has a tail and lives only in water?', ['tadpole', 'egg', 'froglet', 'adult frog'], 1, 'Tadpoles have tails and breathe with gills.'),
 MQ('Germination', LC, 'What does a seed need in order to germinate?', ['water, air and a suitable temperature', 'light, water and soil', 'soil, light and air', 'fertiliser and light'], 1, 'Seeds need water, air and warmth. Light and soil are not needed for germination.'),
 MQ('Fair tests', EX, 'Ming wants to find out which material is the best conductor of heat using rods of different materials. What must he keep the same?', ['the material of the rods', 'the length and thickness of the rods', 'the time each rod takes to become hot', 'the temperature of each rod at the end'], 2, 'Only the material should change; size must be the same for a fair test.'),
 MQ('Shadows: data', EX, 'Jia Hui changed the distance between a torch and a toy and measured the height of the shadow.' + tb(['distance of torch from toy (cm)', '10', '20', '30', '40'], [['height of shadow (cm)', '24', '16', '12', '10']]) + 'What do the results show?', ['The shadow gets taller as the torch moves away.', 'The distance does not affect the shadow.', 'The shadow gets shorter as the torch moves away.', 'The shadow is always 10 cm tall.'], 3, 'As the distance increases from 10 cm to 40 cm, the shadow decreases from 24 cm to 10 cm.'),
]
for q in BA: q['marks'] = 2
BB = [
 SQ('States of matter', MA, Q('The table shows some properties of three substances, A, B and C.' + tb(['substance', 'definite shape?', 'definite volume?', 'can be compressed?'], [['A', 'yes', 'yes', 'no'], ['B', 'no', 'yes', 'no'], ['C', 'no', 'no', 'yes']]), [
   part('(a)', 'Which substance is a gas?', 1, 8, None, 'C', ''),
   part('(b)', 'Give one example of a substance that has the same properties as B.', 1, 8, None, 'Water / milk / cooking oil (any liquid).', ''),
   part('(c)', 'A sealed bag filled with C was squeezed into a smaller box. What happened to the volume and the mass of C?', 2, 16, None, 'Its volume decreased; its mass stayed the same.', '1 mark each')])),
 SQ('Heat: conductors', HT, Q('Two cups, one made of metal and one made of foam, were each filled with 200 ml of water at 80 °C. After 10 minutes, the water in the metal cup was 50 °C and the water in the foam cup was 70 °C.', [
   part('(a)', 'Which cup is better for keeping a drink hot?', 1, 8, None, 'The foam cup.', ''),
   part('(b)', 'Explain your answer to (a).', 2, 18, None, 'Foam is a poor conductor of heat; so less heat was lost from the hot water to the surroundings.', ''),
   part('(c)', 'State one thing that was kept the same to make this a fair test.', 1, 8, None, 'The amount of water / the starting temperature / the time.', 'Any one')])),
 SQ('Heat: expansion', HT, Q('A balloon was stretched over the mouth of an empty glass bottle. The bottle was placed in a basin of hot water and the balloon became bigger.', [
   part('(a)', 'Explain why the balloon became bigger.', 2, 18, None, 'The air in the bottle gained heat from the hot water; it expanded and moved into the balloon.', ''),
   part('(b)', 'The bottle was then moved into a basin of ice water. What would happen to the balloon? Explain why.', 2, 18, None, 'The balloon would become smaller; the air lost heat and contracted.', '')])),
 SQ('Light and shadows', LS, Q('A cardboard star was placed between a torch and a screen. A shadow formed on the screen.', [
   part('(a)', 'Explain why the shadow was formed.', 1, 10, None, 'The cardboard is opaque, so it blocked the light from the torch.', ''),
   part('(b)', 'The cardboard star was replaced by a clear plastic star of the same size. Would a dark shadow form? Explain why.', 1, 12, None, 'No; the clear plastic lets most light pass through.', 'Both needed'),
   part('(c)', 'Suggest one way to make the shadow of the cardboard star bigger.', 1, 8, None, 'Move the torch closer to the star.', ''),
   part('(d)', 'What can you say about the shape of the shadow?', 1, 8, None, 'It has the same shape as the star (the object).', '')])),
 SQ('Plant parts', PL, Q('All the leaves of plant P were removed. Plant Q was left with its leaves. Both plants were watered daily and kept in sunlight. After some weeks, plant P died.', [
   part('(a)', 'Which part of a plant makes food?', 1, 6, None, 'The leaves.', ''),
   part('(b)', 'Explain why plant P died.', 2, 18, None, 'Plant P had no leaves to make food; without food it could not get energy to live and grow.', ''),
   part('(c)', 'State one function of the stem.', 1, 8, None, 'It holds the plant upright / carries water and food to other parts of the plant.', '')])),
 SQ('Digestive system', DG, Q('', [
   part('(a)', 'In which organ is most of the digested food absorbed into the blood?', 1, 8, None, 'The small intestine.', ''),
   part('(b)', 'Why should we chew our food well before swallowing?', 1, 10, None, 'To break the food into smaller pieces so that it is easier to swallow and digest.', ''),
   part('(c)', 'Name the digestive juice that is produced in the mouth.', 1, 6, None, 'Saliva.', ''),
   part('(d)', 'Describe what happens to undigested food in the large intestine.', 1, 10, None, 'Water is absorbed from it, and the remaining waste is removed from the body.', '')])),
 SQ('Life cycles', LC, Q('A mosquito has a four-stage life cycle.', [
   part('(a)', 'Name the four stages of the mosquito’s life cycle in the correct order, starting from the egg.', 2, 12, None, 'Egg → larva → pupa → adult.', '2 marks all correct; 1 mark if one stage is wrong or missing'),
   part('(b)', 'Explain how removing stagnant water around our homes helps to reduce the number of mosquitoes.', 2, 18, None, 'Mosquitoes lay their eggs in water, and the larvae and pupae develop in water; without water they cannot complete their life cycle.', '')])),
 SQ('Germination', LC, Q('Siti set up three dishes of green bean seeds and observed them for 5 days.' + tb(['dish', 'conditions', 'did the seeds germinate?'], [['A', 'moist cotton wool, in a dark cupboard', 'yes'], ['B', 'moist cotton wool, on a sunny window ledge', 'yes'], ['C', 'dry cotton wool, on a sunny window ledge', 'no']]), [
   part('(a)', 'Which two dishes should she compare to find out whether seeds need light to germinate?', 1, 8, None, 'A and B.', ''),
   part('(b)', 'What do the results of these two dishes show?', 1, 10, None, 'Light is not needed for seeds to germinate.', ''),
   part('(c)', 'Why did the seeds in dish C not germinate?', 1, 8, None, 'They had no water.', ''),
   part('(d)', 'Which part of the seedling grows out of the seed first?', 1, 6, None, 'The root.', '')])),
 SQ('Heat: conductors', HT, Q('Rods of copper, steel and glass of the same length and thickness were placed in hot water. A pin was stuck to the top of each rod with wax. The time taken for each pin to drop was recorded.' + tb(['rod', 'time for pin to drop (min)'], [['copper', '2'], ['steel', '5'], ['glass', 'did not drop after 15 min']]), [
   part('(a)', 'Which material is the best conductor of heat?', 1, 6, None, 'Copper.', ''),
   part('(b)', 'Explain how the results show this.', 1, 10, None, 'The pin on the copper rod dropped first, because the wax melted fastest.', ''),
   part('(c)', 'Which material would be best for the base of a cooking pot? Give a reason.', 1, 10, None, 'Copper; it conducts heat quickly to the food.', 'Both needed'),
   part('(d)', 'Why did the pin on the glass rod not drop?', 1, 10, None, 'Glass is a poor conductor of heat, so not enough heat reached the wax to melt it.', '')])),
 SQ('Shadows and the sun', LS, Q('Aisha measured the length of her shadow in the school field at different times of the day.' + tb(['time', '9 am', '12 noon', '3 pm'], [['length of shadow (m)', '3.0', '0.5', '2.8']]), [
   part('(a)', 'Explain why her shadow was shortest at 12 noon.', 2, 18, None, 'At noon the sun is high in the sky (almost directly overhead); so her body blocked less of the sunlight and the shadow was short.', ''),
   part('(b)', 'Predict the length of her shadow at 5 pm.', 1, 8, None, 'Longer than 2.8 m.', ''),
   part('(c)', 'At 9 am, her shadow pointed towards the west. In which direction was the sun?', 1, 8, None, 'East.', '')])),
]
for _q in BB:
    _q['parts'] = [(l, t, m, round(sp * 1.6), ln, a, w) for l, t, m, sp, ln, a, w in _q['parts']]
SET = dict(slug='p4-science', stem='TTSG P4 Science', name='Science', subj='Science', lvl='Primary 4', exam='End-of-Year Practice', notes='p4-science', inside=2, who='P4', tutorword='P4 Science',
  syl='Primary Science (2023)', fmt='Primary 4 end-of-year (PSLE-style) papers', tutor='Science', keynote='For Booklet B, award marks for each key idea in the answer. Accept answers with the same scientific meaning.',
  papers=[dict(name='Booklets A and B', title='Multiple-choice and Structured Questions', dur='1 hour 45 minutes', calc=False, total=100, sections=[
            dict(head='BOOKLET A', note='Questions 1 to 30 carry 2 marks each.', cover='Booklet A: for each question, four options are given. Choose the correct answer and write its number (1, 2, 3 or 4) in the brackets.', qs=BA),
            dict(head='BOOKLET B', note='Questions 31 to 40 carry 4 marks each. Write your answers in the spaces provided.', cover='Booklet B: write your answers in the spaces provided.', newpage=True, qs=BB)])])
