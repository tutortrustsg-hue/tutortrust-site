# Primary 5 Science end-of-year practice paper (PSLE-style 2026 format, P5 topics). All questions original.
from common import Q, part
from render_psle import MQ, SQ
import figs as F
N5 = 'p5-science:'
PR, HR, WC, CE, PT, RC, EL, EX = (N5 + s for s in ('plant-reproduction', 'human-reproduction', 'water-cycle', 'cells', 'plant-transport-respiration', 'human-respiratory-circulatory', 'electrical-systems', 'experiment-skills'))
def tb(head, rows):
    h = '<table class="dt" style="border-collapse:collapse;margin:2mm 0;font-size:10pt"><tr>' + ''.join(f'<th style="border:1px solid #555;padding:1mm 3mm;background:#f2f6fc">{x}</th>' for x in head) + '</tr>'
    for r in rows: h += '<tr>' + ''.join(f'<td style="border:1px solid #555;padding:1mm 3mm;text-align:center">{x}</td>' for x in r) + '</tr>'
    return h + '</table>'
def bulb(x, y, lab, dx=22, dy=5):
    return f'<circle cx="{x}" cy="{y}" r="13" fill="#fff" stroke="#111" stroke-width="1.6"/>' + F.L(x - 9, y - 9, x + 9, y + 9, 1.3) + F.L(x - 9, y + 9, x + 9, y - 9, 1.3) + F.T(x + dx, y + dy, lab, bold=True)
def vswitch(x, y1, y2, lab):
    return (f'<rect x="{x - 3}" y="{y1}" width="6" height="{y2 - y1}" fill="#fff"/>' + f'<circle cx="{x}" cy="{y1}" r="3" fill="#111"/><circle cx="{x}" cy="{y2}" r="3" fill="#111"/>'
            + F.L(x, y2, x + 13, y1 + 4, 1.6) + F.T(x - 22, (y1 + y2) / 2 + 5, lab, bold=True))
def hswitch(x1, x2, y, lab):
    return (f'<rect x="{x1}" y="{y - 3}" width="{x2 - x1}" height="6" fill="#fff"/>' + f'<circle cx="{x1}" cy="{y}" r="3" fill="#111"/><circle cx="{x2}" cy="{y}" r="3" fill="#111"/>'
            + F.L(x1, y, x2 - 4, y - 13, 1.6) + F.T((x1 + x2) / 2, y - 18, lab, bold=True))
def vbattery(x, y):
    return f'<rect x="{x - 20}" y="{y - 6}" width="40" height="22" fill="#fff"/>' + F.L(x - 15, y - 4, x + 15, y - 4, 1.6) + F.L(x - 7, y + 12, x + 7, y + 12, 4)
def parallel_circuit():
    b = F.P([(40, 40), (320, 40), (320, 200), (40, 200)], w=1.6) + F.L(220, 40, 220, 200, 1.6)
    b += vbattery(40, 115) + hswitch(100, 140, 40, 'S3')
    b += bulb(220, 95, 'A') + bulb(320, 95, 'B') + vswitch(220, 135, 165, 'S1') + vswitch(320, 135, 165, 'S2')
    return F.svg(370, 220, b, 78)
def two_setups():
    b = ''
    for ox, lab in ((0, 'Set-up 1'), (230, 'Set-up 2')):
        b += F.L(ox + 20, 40, ox + 20, 170, 1.6) + vbattery(ox + 20, 100) + F.L(ox + 20, 170, ox + 200, 170, 1.6)
        if lab == 'Set-up 1':
            b += F.L(ox + 20, 40, ox + 200, 40, 1.6) + F.L(ox + 200, 40, ox + 200, 170, 1.6) + bulb(ox + 90, 40, 'P', 0, -20) + bulb(ox + 150, 40, 'Q', 0, -20)
        else:
            b += F.L(ox + 20, 40, ox + 200, 40, 1.6) + F.L(ox + 120, 40, ox + 120, 170, 1.6) + F.L(ox + 200, 40, ox + 200, 170, 1.6) + bulb(ox + 120, 105, 'P') + bulb(ox + 200, 105, 'Q')
        b += F.T(ox + 110, 205, lab, bold=True)
    return F.svg(450, 215, b, 95)
BA = [
 MQ('Cells', CE, 'Which part of a cell controls all the activities of the cell?', ['cell wall', 'nucleus', 'chloroplast', 'cell membrane'], 2, 'The nucleus controls the activities of the cell.'),
 MQ('Cells', CE, 'Which two parts are found in a leaf cell but NOT in a human cheek cell?', ['nucleus and cytoplasm', 'cell membrane and cell wall', 'cell wall and chloroplasts', 'chloroplasts and cell membrane'], 3, 'Both cells have a nucleus, cytoplasm and cell membrane.'),
 MQ('Cells', CE, 'What is the function of the cell membrane?', ['It gives the cell a fixed shape.', 'It traps light to make food.', 'It contains the instructions for the cell.', 'It controls substances moving into and out of the cell.'], 4, 'The cell membrane controls what enters and leaves the cell.'),
 MQ('Cells', CE, 'Cells from the root of a plant do not have chloroplasts. Which is the best reason?', ['Roots are underground and receive no light, so they do not make food.', 'Roots do not need energy.', 'Roots do not have a nucleus.', 'Roots take in food from the soil.'], 1, 'Chloroplasts are needed to make food using light, which does not reach the roots.'),
 MQ('Plant reproduction', PR, 'What is pollination?', ['The joining of a male and a female reproductive cell', 'The transfer of pollen grains from the anther to the stigma', 'The scattering of seeds away from the parent plant', 'The growth of a seed into a young plant'], 2, 'Pollination is the transfer of pollen from the anther to the stigma.'),
 MQ('Plant reproduction', PR, 'Which part of a flower produces pollen grains?', ['stigma', 'ovary', 'anther', 'petal'], 3, 'Pollen grains are produced in the anther.'),
 MQ('Plant reproduction', PR, 'In which part of a flower does fertilisation take place?', ['anther', 'stigma', 'style', 'ovary'], 4, 'The male reproductive cell fuses with the female reproductive cell in the ovule, inside the ovary.'),
 MQ('Seed dispersal', PR, 'A fruit is light and has wing-like parts. How is it most likely dispersed?', ['by wind', 'by water', 'by animals', 'by splitting'], 1, 'Light fruits with wing-like parts are carried by the wind.'),
 MQ('Spores', PR, 'Which of these plants reproduces by spores?', ['hibiscus', 'fern', 'balsam', 'rice'], 2, 'Ferns reproduce by spores; the others reproduce by seeds.'),
 MQ('Human reproduction', HR, 'What happens during fertilisation in humans?', ['The egg is released from the ovary.', 'The baby is born.', 'A sperm fuses with an egg.', 'The sperm is produced in the testis.'], 3, 'Fertilisation is the fusing of a sperm and an egg.'),
 MQ('Human reproduction', HR, 'Which organ in the male reproductive system produces sperm?', ['penis', 'womb', 'ovary', 'testis'], 4, 'Sperm are produced in the testes.'),
 MQ('Human reproduction', HR, 'Where does a fertilised egg develop into a baby?', ['in the womb', 'in the ovary', 'in the stomach', 'in the testis'], 1, 'The fertilised egg develops in the womb.'),
 MQ('Water cycle', WC, 'Which process takes place when water vapour in the air loses heat and forms tiny water droplets?', ['evaporation', 'condensation', 'melting', 'boiling'], 2, 'Water vapour loses heat and condenses into water droplets.'),
 MQ('Water cycle', WC, 'Water droplets form on the outside of a glass of iced water. Where does the water come from?', ['The water seeps through the glass.', 'The ice melts through the glass.', 'Water vapour in the surrounding air condenses on the cold glass.', 'The water in the glass evaporates.'], 3, 'Warm water vapour in the air loses heat to the cold glass surface and condenses.'),
 MQ('Water cycle', WC, 'How are clouds formed?', ['Warm water vapour rises, loses heat and condenses into tiny water droplets.', 'Water evaporates from clouds.', 'Raindrops gain heat and float upwards.', 'Smoke from factories forms clouds.'], 1, 'Rising water vapour cools and condenses into tiny droplets, which form clouds.'),
 MQ('Evaporation', WC, 'Which of these will make water evaporate faster?', ['a lower temperature', 'a smaller exposed surface area', 'more humid air', 'a larger exposed surface area'], 4, 'A larger exposed surface area lets more water evaporate at the same time.'),
 MQ('Water conservation', WC, 'Which action helps to conserve water at home?', ['Leaving the tap running while brushing teeth', 'Washing clothes only when there is a full load', 'Watering plants at noon', 'Using a hose to wash the car daily'], 2, 'A full load uses water more efficiently.'),
 MQ('Plant transport', PT, 'Which tubes carry water from the roots to the leaves?', ['food-carrying tubes', 'air sacs', 'water-carrying tubes', 'blood vessels'], 3, 'Water-carrying tubes transport water and mineral salts.'),
 MQ('Plant transport', PT, 'A ring of bark, including the food-carrying tubes, was removed from a tree trunk. After a few weeks, the part just above the ring became swollen. Why?', ['Water collected above the ring.', 'Food made in the leaves could not move down past the ring.', 'Air could not enter the trunk.', 'The roots grew upwards.'], 2, 'Food made in the leaves is carried down by the food-carrying tubes, which were removed.'),
 MQ('Plant transport', PT, 'A stalk of celery was placed in water with red dye. After a few hours, the leaves had red streaks. Which statement explains this?', ['The leaves made red food.', 'The leaves took in the dye from the air.', 'The food-carrying tubes carried the dye downwards.', 'The water-carrying tubes carried the coloured water up to the leaves.'], 4, 'Water-carrying tubes carry water from the base of the stalk to the leaves.'),
 MQ('Respiration', PT, 'Which statement about respiration is correct?', ['It takes place in all living cells, day and night.', 'It takes place only in animals.', 'It takes place in plants only during the day.', 'It takes place only in the lungs.'], 1, 'All living cells respire all the time to release energy.'),
 MQ('Respiratory system', RC, 'In which order does air pass through these parts when we breathe in?', ['lungs → windpipe → nose', 'nose → lungs → windpipe', 'nose → windpipe → lungs', 'windpipe → nose → lungs'], 3, 'Air enters through the nose, goes down the windpipe and into the lungs.'),
 MQ('Respiratory system', RC, 'Where does the exchange of gases take place in the human body?', ['in the windpipe', 'in the air sacs of the lungs', 'in the heart', 'in the nose'], 2, 'Oxygen enters the blood and carbon dioxide leaves it in the air sacs.'),
 MQ('Respiratory system', RC, 'Compared with the air we breathe in, the air we breathe out has ______.', ['more oxygen and less carbon dioxide', 'the same amounts of oxygen and carbon dioxide', 'less nitrogen and more oxygen', 'less oxygen and more carbon dioxide'], 4, 'Body cells use oxygen and produce carbon dioxide during respiration.'),
 MQ('Circulatory system', RC, 'Which substances does the blood carry from the lungs and the small intestine to the body cells?', ['oxygen and digested food', 'carbon dioxide and water', 'undigested food and oxygen', 'carbon dioxide only'], 1, 'Blood picks up oxygen in the lungs and digested food in the small intestine.'),
 MQ('Respiratory system', RC, 'How does a fish take in oxygen?', ['Its lungs take in air at the surface.', 'Its gills take in oxygen dissolved in the water.', 'Its skin takes in oxygen from the air.', 'It does not need oxygen.'], 2, 'Gills take in oxygen dissolved in water.'),
 MQ('Electrical circuits', EL, 'The diagram shows a circuit with two bulbs, A and B, and three switches. Which switches must be closed so that only bulb B lights up?', ['S1 only', 'S2 only', 'S2 and S3 only', 'S1, S2 and S3'], 3, 'S3 completes the main circuit and S2 completes the path through bulb B; S1 stays open so A stays off.', fig=parallel_circuit()),
 MQ('Conductors', EL, 'Which object is an electrical conductor?', ['a rubber band', 'a plastic straw', 'a glass marble', 'a copper wire'], 4, 'Metals such as copper conduct electricity.'),
 MQ('Electrical circuits', EL, 'Two bulbs are connected in series to a battery. One bulb fuses. What happens to the other bulb?', ['It goes out, because the circuit is broken.', 'It becomes brighter.', 'It stays lit with the same brightness.', 'It becomes dimmer but stays lit.'], 1, 'In a series circuit there is only one path, so current stops flowing.'),
 MQ('Experiment skills', EX, 'Ken wants to find out whether the amount of light affects the growth of a plant. Which variable should he change?', ['the amount of water', 'the amount of light', 'the type of plant', 'the size of the pot'], 2, 'The variable being tested is the one he changes; everything else is kept the same.'),
]
for q in BA: q['marks'] = 2
BB = [
 SQ('Cells', CE, Q('Cell X has a cell wall, chloroplasts and a nucleus. Cell Y has a nucleus but no cell wall and no chloroplasts.', [
   part('(a)', 'Which cell is a plant cell? Give a reason.', 2, 16, None, 'Cell X; it has a cell wall and chloroplasts, which animal cells do not have.', '1 mark: X; 1 mark: reason'),
   part('(b)', 'What is the function of chloroplasts?', 1, 10, None, 'They contain chlorophyll, which traps light energy so the plant can make food.', ''),
   part('(c)', 'State one function of the cell wall.', 1, 10, None, 'It gives the plant cell a regular shape / supports and protects the cell.', '')])),
 SQ('Plant reproduction', PR, Q('A gardener removed all the anthers from flower P before it opened. He then covered the flower with a clear plastic bag.', [
   part('(a)', 'Will flower P develop into a fruit? Explain your answer.', 2, 22, None, 'No; no pollen could reach the stigma (the anthers were removed and the bag stopped insects and wind bringing pollen), so pollination and fertilisation could not take place.', '1 mark: No; 1 mark: no pollination / fertilisation'),
   part('(b)', 'Which part of a flower develops into a seed after fertilisation?', 1, 8, None, 'The ovule.', ''),
   part('(c)', 'Give one feature of a flower that is pollinated by insects.', 1, 8, None, 'Large, brightly coloured petals / a scent / nectar.', 'Any one')])),
 SQ('Seed dispersal', PR, Q('Mei placed three fruits, one at a time, in front of a fan and measured how far each one travelled.' + tb(['fruit', 'mass (g)', 'wing-like parts?', 'distance travelled (cm)'], [['A', '2', 'yes', '120'], ['B', '2', 'no', '40'], ['C', '6', 'yes', '70']]), [
   part('(a)', 'Which two fruits should she compare to find out whether wing-like parts help a fruit travel further?', 1, 8, None, 'A and B.', ''),
   part('(b)', 'What do the results for fruits A and C show?', 1, 12, None, 'The lighter fruit (with wing-like parts) travelled further.', ''),
   part('(c)', 'Explain why it is an advantage for a plant to disperse its seeds far from the parent plant.', 2, 20, None, 'The young plants will have less competition with the parent plant and with one another; for space, light, water and mineral salts.', '')])),
 SQ('Water cycle', WC, Q('A metal plate with ice cubes on it was held above a pot of boiling water. Water droplets formed on the underside of the plate and dripped back into the pot.', [
   part('(a)', 'Explain how the water droplets formed on the underside of the plate.', 2, 20, None, 'Hot water vapour from the boiling water touched the cooler underside of the plate; it lost heat to the plate and condensed into water droplets.', ''),
   part('(b)', 'Which part of the water cycle does the dripping of the water droplets represent?', 1, 8, None, 'Rain (precipitation).', ''),
   part('(c)', 'Why were ice cubes placed on the plate?', 1, 10, None, 'To keep the plate cold so that more water vapour would condense on it.', '')])),
 SQ('Plant transport', PT, Q('A potted plant was not watered for a week and its leaves drooped. After it was watered, the leaves became firm again a few hours later.', [
   part('(a)', 'Which part of the plant took in the water?', 1, 8, None, 'The roots (root hairs).', ''),
   part('(b)', 'Describe how the water reached the leaves.', 1, 12, None, 'The water was carried up the stem by the water-carrying tubes.', ''),
   part('(c)', 'Give two reasons why the leaves need water.', 2, 16, None, 'To make food; to keep the leaf cells firm so the leaves stay upright.', '1 mark each')])),
 SQ('Respiratory system', RC, Q('The table shows the amount of some gases in the air a boy breathed in and the air he breathed out.' + tb(['gas', 'air breathed in (%)', 'air breathed out (%)'], [['oxygen', '21', '16'], ['carbon dioxide', '0.04', '4']]), [
   part('(a)', 'Explain why there was less oxygen in the air he breathed out.', 2, 18, None, 'Oxygen was taken into the blood in the lungs; it was used by body cells to release energy from food (respiration).', ''),
   part('(b)', 'In which part of the lungs does oxygen enter the blood?', 1, 8, None, 'The air sacs.', ''),
   part('(c)', 'He breathed on a cold mirror and it became misty. Explain why.', 1, 12, None, 'The air he breathed out contained water vapour, which condensed on the cold mirror.', '')])),
 SQ('Circulatory system', RC, Q('The heart pumps blood to all parts of the body.', [
   part('(a)', 'Name two substances that the blood carries to the body cells.', 1, 8, None, 'Oxygen and digested food.', 'Both needed'),
   part('(b)', 'Name one waste substance that the blood carries away from the body cells.', 1, 8, None, 'Carbon dioxide.', ''),
   part('(c)', 'State one way in which the plant transport system and the human circulatory system are similar.', 2, 16, None, 'Both transport substances (such as water, food or oxygen); through tubes to all parts of the plant or body.', '')])),
 SQ('Electrical circuits', EL, Q('Lina connected two identical bulbs, P and Q, to identical batteries in two different ways.', [
   part('(a)', 'In which set-up do the bulbs light up more brightly?', 1, 8, None, 'Set-up 2.', ''),
   part('(b)', 'In Set-up 1, bulb P fused. What happened to bulb Q? Explain why.', 2, 18, None, 'Bulb Q went out; the circuit was broken (open), so no electric current could flow through it.', ''),
   part('(c)', 'Explain why the lights in a house are connected like the bulbs in Set-up 2.', 1, 12, None, 'Each light can be switched on and off on its own / if one light fuses, the others still work.', ''),
   part('(d)', 'Suggest one way to save electricity at home.', 1, 8, None, 'Switch off lights and fans when leaving the room / use energy-saving bulbs.', 'Any sensible answer')], fig=two_setups())),
 SQ('Experiment skills', EX, Q('Amir poured 100 ml of water into each of three open containers of different widths. He left them side by side in the same place for 2 days, then measured the water left.' + tb(['container', 'width (cm)', 'water left after 2 days (ml)'], [['A', '10', '80'], ['B', '20', '60'], ['C', '30', '40']]), [
   part('(a)', 'What variable did Amir change?', 1, 8, None, 'The width of the container (exposed surface area of the water).', ''),
   part('(b)', 'State one variable he kept the same.', 1, 8, None, 'The amount of water at the start / the place / the time left.', 'Any one'),
   part('(c)', 'What conclusion can he draw from his results?', 2, 16, None, 'The larger the exposed surface area of the water; the faster the water evaporates (the more water evaporates).', ''),
   part('(d)', 'Predict the amount of water left after 2 days in a container 40 cm wide.', 1, 8, None, 'Less than 40 ml (accept about 20 ml).', '')])),
 SQ('Human reproduction', HR, Q('', [
   part('(a)', 'Name the male reproductive cell.', 1, 8, None, 'Sperm.', ''),
   part('(b)', 'A baby has some characteristics of its mother and some of its father. Explain why.', 1, 14, None, 'The fertilised egg is formed from the mother’s egg and the father’s sperm, which each carry characteristics of the parent.', '')])),
]
for _q in BB:
    _q['parts'] = [(l, t, m, round(sp * 1.6), ln, a, w) for l, t, m, sp, ln, a, w in _q['parts']]
SET = dict(slug='p5-science', stem='TTSG P5 Science', name='Science', subj='Science', lvl='Primary 5', exam='End-of-Year Practice', notes='p5-science', inside=2, who='P5', tutorword='P5 Science',
  syl='Primary Science (2023)', fmt='Primary 5 end-of-year (PSLE-style 2026) papers', tutor='Science', keynote='For Booklet B, award marks for each key idea in the answer. Accept answers with the same scientific meaning.',
  papers=[dict(name='Booklets A and B', title='Multiple-choice and Structured Questions', dur='1 hour 45 minutes', calc=False, total=100, sections=[
            dict(head='BOOKLET A', note='Questions 1 to 30 carry 2 marks each.', cover='Booklet A: for each question, four options are given. Choose the correct answer and write its number (1, 2, 3 or 4) in the brackets.', qs=BA),
            dict(head='BOOKLET B', note='Questions 31 to 40 carry 2 to 5 marks each. Write your answers in the spaces provided.', cover='Booklet B: write your answers in the spaces provided.', newpage=True, qs=BB)])])
