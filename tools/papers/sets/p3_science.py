# Primary 3 Science end-of-year practice paper (Booklet A MCQ + Booklet B structured). All questions original.
from common import Q, part
from render_psle import MQ, SQ
N3 = 'p3-science:'
LV, AN, PLN, FB, MAT, MAG, FT = (N3 + s for s in ('living-and-non-living-things', 'classifying-animals', 'classifying-plants', 'fungi-and-bacteria', 'materials', 'magnets', 'fair-tests-and-answering'))
def tb(head, rows):
    h = '<table class="dt" style="border-collapse:collapse;margin:2mm 0;font-size:10pt"><tr>' + ''.join(f'<th style="border:1px solid #555;padding:1mm 3mm;background:#f2f6fc">{x}</th>' for x in head) + '</tr>'
    for r in rows: h += '<tr>' + ''.join(f'<td style="border:1px solid #555;padding:1mm 3mm;text-align:center">{x}</td>' for x in r) + '</tr>'
    return h + '</table>'
BA = [
 MQ('Living things', LV, 'Which of these is true of all living things?', ['They can move from place to place.', 'They make their own food.', 'They need water, food and air.', 'They have legs.'], 3, 'Plants cannot move from place to place, and animals cannot make their own food.'),
 MQ('Living and non-living things', LV, 'Which of these is a non-living thing?', ['a mushroom', 'a rock', 'a tree', 'a bacterium'], 2, 'A rock does not grow, reproduce or need food.'),
 MQ('Living things', LV, 'A hen lays eggs that hatch into chicks. This shows that living things can ______.', ['grow', 'respond to changes', 'move', 'reproduce'], 4, 'Producing young is reproduction.'),
 MQ('Living things', LV, 'The leaves of a mimosa plant fold up when they are touched. This shows that living things can ______.', ['reproduce', 'grow', 'respond to changes', 'breathe'], 3, 'The plant reacts to being touched.'),
 MQ('Classifying animals', AN, 'Which animal is a mammal?', ['shark', 'penguin', 'whale', 'crocodile'], 3, 'Whales have hair, give birth to young alive and feed them with milk.'),
 MQ('Classifying animals', AN, 'Which feature is found only in birds?', ['feathers', 'a beak', 'two legs', 'laying eggs'], 1, 'Only birds have feathers. Other animals can have two legs or lay eggs.'),
 MQ('Classifying animals', AN, 'How many legs and body parts does an adult insect have?', ['8 legs, 2 body parts', '6 legs, 3 body parts', '4 legs, 3 body parts', '6 legs, 2 body parts'], 2, 'Insects have a head, thorax and abdomen, and six legs.'),
 MQ('Classifying animals', AN, 'Which of these is NOT an insect?', ['ant', 'butterfly', 'beetle', 'spider'], 4, 'A spider has 8 legs and 2 body parts.'),
 MQ('Classifying animals', AN, 'How does a fish breathe?', ['through its gills', 'through its lungs', 'through its skin only', 'through its fins'], 1, 'Fish take in oxygen dissolved in water through their gills.'),
 MQ('Classifying animals', AN, 'A lizard has dry, scaly skin and lays eggs with shells on land. Which group does it belong to?', ['amphibians', 'reptiles', 'mammals', 'fish'], 2, 'Dry scaly skin and shelled eggs on land: reptiles.'),
 MQ('Classifying animals', AN, 'Which animal has moist skin and lives both on land and in water?', ['snake', 'tortoise', 'frog', 'crab'], 3, 'Frogs are amphibians.'),
 MQ('Classifying plants', PLN, 'Which of these is a non-flowering plant?', ['hibiscus', 'rose', 'sunflower', 'fern'], 4, 'Ferns reproduce by spores, not seeds from flowers.'),
 MQ('Plants', PLN, 'Which statement about plants is true?', ['All plants have flowers.', 'Plants make their own food.', 'Plants do not need water.', 'Plants can move from place to place.'], 2, 'Green plants make their own food using sunlight.'),
 MQ('Fungi', FB, 'How do mushrooms reproduce?', ['by seeds', 'by laying eggs', 'by flowers', 'by spores'], 4, 'Fungi reproduce by spores.'),
 MQ('Fungi', FB, 'Where would bread mould grow fastest?', ['in a warm, damp place', 'in a dry freezer', 'in a cold, dry tin', 'in an empty, dry box in the sun'], 1, 'Fungi grow best where it is warm and damp.'),
 MQ('Bacteria', FB, 'Which of these is made with the help of useful bacteria?', ['bread', 'yoghurt', 'rice', 'salt'], 2, 'Bacteria turn milk into yoghurt.'),
 MQ('Fungi and bacteria', FB, 'Why do we keep food in a refrigerator?', ['To make the food grow bigger', 'To make the food warmer', 'To slow down the growth of bacteria and fungi', 'To add bacteria to the food'], 3, 'Bacteria and fungi grow slowly at low temperatures.'),
 MQ('Materials', MAT, 'Which material is most suitable for making a raincoat?', ['paper', 'cotton', 'wool', 'plastic'], 4, 'Plastic is waterproof.'),
 MQ('Materials', MAT, 'A rubber band can be stretched and returns to its shape. Which property of rubber does this show?', ['It is flexible and elastic.', 'It is transparent.', 'It is magnetic.', 'It is hard.'], 1, 'It bends and stretches without breaking, then goes back to its shape.'),
 MQ('Materials', MAT, 'Why is glass used for windows?', ['It is flexible.', 'It allows light to pass through.', 'It is magnetic.', 'It absorbs water.'], 2, 'Glass is transparent, so we can see through it and light enters.'),
 MQ('Materials', MAT, 'Which object will float on water?', ['an iron nail', 'a glass marble', 'a cork', 'a stone'], 3, 'Cork floats on water.'),
 MQ('Magnets', MAG, 'Which object will be attracted to a magnet?', ['an aluminium can', 'a copper coin', 'an iron nail', 'a plastic spoon'], 3, 'Magnets attract iron, steel, nickel and cobalt.'),
 MQ('Magnets', MAG, 'The north pole of one magnet is brought near the north pole of another magnet. What happens?', ['They attract each other.', 'They repel each other.', 'Nothing happens.', 'They lose their magnetism.'], 2, 'Like poles repel.'),
 MQ('Magnets', MAG, 'Which part of a bar magnet has the strongest magnetic force?', ['the poles (the two ends)', 'the middle', 'the whole magnet equally', 'only the north pole'], 1, 'Magnetic force is strongest at the poles.'),
 MQ('Fair tests', FT, 'Lily wants to find out which cloth absorbs the most water. What must she keep the same?', ['the type of cloth', 'the amount of water each cloth absorbs', 'the size of each piece of cloth', 'the colour of the water left'], 3, 'Only the type of cloth should change.'),
]
for q in BA: q['marks'] = 2
BB = [
 SQ('Living and non-living things', LV, Q('A toy robot can move and make sounds when its battery is switched on.', [
   part('(a)', 'Is the toy robot a living thing?', 1, 6, None, 'No.', ''),
   part('(b)', 'Give two reasons for your answer.', 2, 16, None, 'Any two: it cannot grow; it cannot reproduce; it does not need food, water and air.', '1 mark each')])),
 SQ('Classifying animals', AN, Q('Look at these animals: cat, eagle, goldfish, frog.', [
   part('(a)', 'Which animal has scales and breathes with gills?', 1, 6, None, 'Goldfish.', ''),
   part('(b)', 'Which animals lay eggs?', 1, 8, None, 'Eagle, goldfish and frog.', 'All three needed'),
   part('(c)', 'State one way in which a cat is different from an eagle.', 1, 10, None, 'A cat has fur, but an eagle has feathers / a cat gives birth to young alive, but an eagle lays eggs.', '')])),
 SQ('Classifying plants', PLN, Q('Look at these plants: hibiscus, fern, moss, balsam.', [
   part('(a)', 'Sort the plants into flowering and non-flowering plants.', 2, 16, None, 'Flowering: hibiscus, balsam. Non-flowering: fern, moss.', '2 marks all correct; 1 mark for one group correct'),
   part('(b)', 'How do ferns reproduce?', 1, 6, None, 'By spores.', '')])),
 SQ('Fungi', FB, Q('Two similar slices of bread were left for 4 days. Slice A was kept in a warm, damp place. Slice B was kept in a warm, dry place. Black fuzzy patches grew only on slice A.', [
   part('(a)', 'What are the black fuzzy patches?', 1, 6, None, 'Mould (a fungus).', ''),
   part('(b)', 'What does the experiment show?', 1, 10, None, 'Mould (fungi) needs water / moisture to grow.', ''),
   part('(c)', 'Suggest one way to stop bread from turning mouldy quickly.', 1, 8, None, 'Keep it in a refrigerator / in a dry, airtight container.', '')])),
 SQ('Bacteria', FB, Q('', [
   part('(a)', 'Give one way in which bacteria are useful to people.', 1, 8, None, 'They are used to make yoghurt / cheese; some break down dead things.', ''),
   part('(b)', 'Give one way in which bacteria can be harmful.', 1, 8, None, 'They can cause diseases / food poisoning / tooth decay.', ''),
   part('(c)', 'Why should we wash our hands with soap before eating?', 1, 10, None, 'To remove harmful bacteria that could make us ill.', '')])),
 SQ('Materials', MAT, Q('The table shows some properties of materials W, X and Y.' + tb(['material', 'flexible?', 'waterproof?', 'lets light through?'], [['W', 'yes', 'yes', 'no'], ['X', 'no', 'yes', 'yes'], ['Y', 'yes', 'no', 'no']]), [
   part('(a)', 'Which material is most suitable for making a window?', 1, 6, None, 'X.', ''),
   part('(b)', 'Which material is most suitable for making a raincoat?', 1, 6, None, 'W.', ''),
   part('(c)', 'Explain why material Y is not suitable for making an umbrella.', 1, 10, None, 'It is not waterproof, so water would pass through it.', '')])),
 SQ('Materials: absorbency', MAT, Q('Ravi dipped three pieces of cloth, A, B and C, into water for 1 minute. He then squeezed each one and measured the water that came out.' + tb(['cloth', 'A', 'B', 'C'], [['water squeezed out (ml)', '15', '40', '25']]), [
   part('(a)', 'Which cloth absorbed the most water?', 1, 6, None, 'B.', ''),
   part('(b)', 'Which cloth would make the best towel? Give a reason.', 1, 10, None, 'B; it absorbs the most water.', 'Both needed'),
   part('(c)', 'State one thing he should keep the same to make it a fair test.', 1, 8, None, 'The size of each cloth / the time each cloth was dipped / the amount of water.', 'Any one')])),
 SQ('Magnets', MAG, Q('', [
   part('(a)', 'The north pole of a magnet is brought near the south pole of another magnet. What happens?', 1, 8, None, 'They attract each other.', ''),
   part('(b)', 'Jun stroked an iron nail many times in one direction with a magnet. What happened to the nail?', 1, 8, None, 'It became a magnet.', ''),
   part('(c)', 'How could Jun check that the nail had become a magnet?', 1, 10, None, 'Bring it near some steel paper clips; if it attracts them, it is a magnet.', '')])),
 SQ('Magnets: strength', MAG, Q('Aisha tested three magnets, P, Q and R, by counting how many identical paper clips each one could hold in a chain.' + tb(['magnet', 'P', 'Q', 'R'], [['number of paper clips', '4', '10', '7']]), [
   part('(a)', 'Which magnet is the strongest?', 1, 6, None, 'Q.', ''),
   part('(b)', 'Explain how you know.', 1, 8, None, 'It held the most paper clips.', ''),
   part('(c)', 'Why did she use paper clips that were all the same?', 1, 10, None, 'To make it a fair test, so that only the magnet affected the result.', '')])),
 SQ('Living things: growth', LV, Q('Mei measured the height of a seedling.' + tb(['day', '1', '4', '7'], [['height (cm)', '2', '5', '9']]), [
   part('(a)', 'Which characteristic of living things do the results show?', 1, 6, None, 'Living things grow.', ''),
   part('(b)', 'How much did the seedling grow from Day 1 to Day 7?', 1, 6, None, '7 cm.', ''),
   part('(c)', 'Name two things the seedling needs to keep growing.', 1, 8, None, 'Any two: water, air, sunlight.', 'Both needed')])),
]
for _q in BB:
    _q['parts'] = [(l, t, m, round(sp * 1.6), ln, a, w) for l, t, m, sp, ln, a, w in _q['parts']]
SET = dict(slug='p3-science', stem='TTSG P3 Science', name='Science', subj='Science', lvl='Primary 3', exam='End-of-Year Practice', notes='p3-science', inside=2, who='P3', tutorword='P3 Science',
  syl='Primary Science (2023)', fmt='Primary 3 end-of-year format', tutor='Science', keynote='For Booklet B, award marks for each key idea in the answer. Accept answers with the same scientific meaning.',
  papers=[dict(name='Booklets A and B', title='Multiple-choice and Structured Questions', dur='1 hour 30 minutes', calc=False, total=80, sections=[
            dict(head='BOOKLET A', note='Questions 1 to 25 carry 2 marks each.', cover='Booklet A: for each question, four options are given. Choose the correct answer and write its number (1, 2, 3 or 4) in the brackets.', qs=BA),
            dict(head='BOOKLET B', note='Questions 26 to 35 carry 3 marks each. Write your answers in the spaces provided.', cover='Booklet B: write your answers in the spaces provided.', newpage=True, qs=BB)])])
