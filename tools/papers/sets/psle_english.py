# PSLE (Primary 6) Standard English Language practice paper, PSLE format from 2025 (Paper 1 Writing 50 marks, Paper 2 Language Use and Comprehension 90 marks).
# All passages, pictures and questions are original, written by Tutor Trust SG.
import figs as F

N6, N5 = 'p6-english:', 'p5-english:'
STRAT, SYN6, COMP6, CW, SW, EDC = (N6 + s for s in ('psle-english-paper-strategy', 'synthesis-advanced', 'comprehension-oe-mastery', 'continuous-writing-psle', 'situational-writing-psle', 'editing-cloze-psle'))
GRAM, SYN5, CLOZE, INF = (N5 + s for s in ('grammar-tricky-rules', 'synthesis-transformation', 'cloze-passages', 'comprehension-inference'))

def M(topic, slug, t, o, a, w=''):
    assert a in (1, 2, 3, 4) and len(o) == 4
    return dict(kind='mcq', topic=topic, slug=slug, t=t, o=o, a=a, w=w, marks=1)

# ---------------------------------------------------------------- Paper 1
SW_POSTER = F.poster(620, 330, '#eefaf1', [
    F.tx(310, 50, 'SWAP &amp; SHARE DAY', 34, '#15803d', weight=800),
    F.tx(310, 80, 'Give your pre-loved things a second home!', 18, '#111', weight=600, style='font-style="italic"'),
    F.tx(310, 116, 'Friday, 7 March · 2 pm to 4 pm · School Hall', 18, '#111', weight=700),
    '<rect x="60" y="136" width="500" height="120" rx="10" fill="#fff" stroke="#15803d" stroke-width="1.5"/>',
    F.tx(80, 164, '1.  Bring up to 3 clean, pre-loved items (books, toys, stationery).', 15, anchor='start'),
    F.tx(80, 192, '2.  Get 1 token for each item at the Token Counter.', 15, anchor='start'),
    F.tx(80, 220, '3.  Use your tokens to pick items from the swap tables.', 15, anchor='start'),
    F.tx(80, 246, '4.  Items not swapped will be donated to Sunrise Children’s Home.', 15, anchor='start'),
    F.tx(310, 290, 'Organised by the Student Council · Questions? Look for Ms Chua (Room 3-12)', 13.5, '#333'),
], 150)

SW_NOTES = '''<h4>Your notes after the event</h4><ul>
<li>About 180 pupils came; 520 items were brought.</li>
<li>Problem: very long queue at the Token Counter in the first half hour.</li>
<li>What we did: opened a second counter and asked two Primary 5 helpers to hand out tokens.</li>
<li>About 150 items were not swapped and were donated.</li></ul>'''

SW_TASK = '''<p>Your school held its first Swap &amp; Share Day. You were one of the Student Council members who organised it. Your cousin, Daniel, studies in another primary school. He wants to organise a similar event in his school and has asked you how yours went.</p>
<p>Write an email to Daniel. Use the poster and your notes above. In your email, you should:</p>
<ul><li>tell him when and where the event was held,</li>
<li>explain how pupils got items at the event,</li>
<li>describe one problem you faced and how you solved it,</li>
<li>tell him what happened to the items that were not swapped, and</li>
<li><b>suggest one way he could make his event even better</b> (this is your own idea and is not in the poster or notes).</li></ul>
<p>You are to write in complete sentences. Your answer will be marked for task fulfilment, and for language and organisation.</p>'''

SW_MODEL = '''<p><b>Subject:</b> How our Swap &amp; Share Day went</p><p>Dear Daniel,</p>
<p>I am glad you want to hold a Swap &amp; Share Day in your school! Ours was held on Friday, 7 March, from 2 pm to 4 pm in our school hall.</p>
<p>Pupils could bring up to three clean, pre-loved items such as books, toys and stationery. For each item, they got one token at the Token Counter. They then used their tokens to choose items from the swap tables.</p>
<p>About 180 pupils came and they brought 520 items. However, in the first half hour, the queue at the Token Counter was very long. We solved this by opening a second counter and asking two Primary 5 helpers to hand out tokens. After that, the queue moved much faster.</p>
<p>About 150 items were not swapped, so we donated them to Sunrise Children’s Home.</p>
<p>For your event, I suggest that you collect the items a few days earlier and give out the tokens then. This way, there will be no queue on the day itself and pupils can start swapping right away.</p>
<p>All the best with your event!</p><p>Your cousin,<br>Mei</p>'''

SW_GUIDE = '''<b>Task fulfilment:</b> all five points covered: (1) Friday 7 March, 2–4 pm, school hall; (2) bring up to 3 items → 1 token per item at the Token Counter → use tokens at the swap tables; (3) problem: long queue at the Token Counter; solution: second counter and two P5 helpers; (4) unswapped items donated to Sunrise Children’s Home; (5) a sensible <b>own</b> suggestion (e.g. collect items and give tokens beforehand, sort items by type, put up price-free “1 token” labels, publicise earlier). Purpose (answer Daniel’s question and help him), audience (a cousin: friendly but clear) and context (email format: subject, greeting, closing) must be suitable.<br><b>Language and organisation:</b> one main idea per paragraph, linking words, accurate grammar, spelling and punctuation, varied sentences.'''

def pic(kind):
    """Simple line drawings for the continuous writing pictures."""
    if kind == 'wallet':
        b = ('<rect x="0" y="120" width="240" height="40" fill="#e5e7eb"/>'
             '<rect x="70" y="92" width="100" height="58" rx="8" fill="#92400e" stroke="#111" stroke-width="2" transform="rotate(-8 120 121)"/>'
             '<rect x="80" y="84" width="70" height="20" rx="2" fill="#bbf7d0" stroke="#111" stroke-width="1.5" transform="rotate(-14 115 94)"/>'
             '<text x="114" y="99" font-size="12" text-anchor="middle" font-weight="700" transform="rotate(-14 115 94)">$50</text>'
             '<path d="M20 60 q10 -30 20 0 M200 50 q10 -30 20 0" stroke="#16a34a" stroke-width="3" fill="none"/>')
    elif kind == 'vase':
        b = ('<rect x="40" y="120" width="160" height="12" fill="#a16207"/>'
             '<path d="M100 120 q-24 -30 -6 -62 l4 -16 h24 l4 16 q18 32 -6 62 z" fill="#93c5fd" stroke="#111" stroke-width="2"/>'
             '<path d="M118 60 l-8 18 l10 10 l-8 20" stroke="#111" stroke-width="2" fill="none"/>'
             '<path d="M150 140 l10 6 l-14 4 z M170 136 l12 4 l-8 8 z" fill="#93c5fd" stroke="#111" stroke-width="1.5"/>'
             '<circle cx="112" cy="30" r="10" fill="#f472b6" stroke="#111" stroke-width="1.5"/><line x1="112" y1="40" x2="112" y2="44" stroke="#16a34a" stroke-width="3"/>')
    else:
        b = ('<rect x="20" y="20" width="200" height="120" rx="6" fill="#f8fafc" stroke="#111" stroke-width="2"/>'
             '<path d="M50 100 h50 l14 -16 v-30 h-22 v18 q-10 10 -42 12 z" fill="#1f2937" stroke="#111" stroke-width="1.5"/>'
             '<path d="M110 112 h50 l14 -16 v-30 h-22 v18 q-10 10 -42 12 z" fill="#1f2937" stroke="#111" stroke-width="1.5"/>'
             '<rect x="160" y="34" width="48" height="24" rx="4" fill="#fde68a" stroke="#111" stroke-width="1.5"/><text x="184" y="51" font-size="13" text-anchor="middle" font-weight="700">$89</text>'
             '<line x1="20" y1="120" x2="220" y2="120" stroke="#111" stroke-width="1"/>')
    return F.svg(240, 160, b, 52)

CW = dict(
    topic='Write a composition of at least 150 words about <b>a difficult choice</b>.',
    pics=[('wallet', 'A wallet on the ground'), ('vase', 'A broken vase'), ('boots', 'Football boots in a shop window')],
    note='The pictures are provided to help you think about your composition. Your composition should be based on the topic. You may use one or more of the pictures, or you may use ideas of your own. Consider the following points when you plan your composition:<ul><li>What was the choice you had to make?</li><li>Why was it difficult, and what did you finally decide?</li></ul>',
    guide=['<b>Content (18 marks):</b> a clear choice between two options, with real tension (why each option was tempting); a turning point where the character decides; a believable outcome and a short reflection. Stronger scripts show feelings through actions and thoughts rather than naming them.',
           '<b>Ideas from the pictures:</b> (1) finding a wallet with $50 when you are short of money for a class trip, and returning it; (2) breaking a parent’s vase and deciding whether to own up; (3) using savings meant for a sibling’s birthday present on boots you want.',
           '<b>Language (18 marks):</b> varied sentence openings and lengths, precise verbs, correct tenses (past tense throughout), some dialogue punctuated correctly, paragraphs for each stage of the story.'])

# ---------------------------------------------------------------- Paper 2, Booklet A
GRAMMAR = [
 M('Grammar: subject–verb agreement', GRAM, 'Neither the twins nor their mother _______ seen the new movie.', ['have', 'has', 'are', 'were'], 2, 'With “neither … nor”, the verb agrees with the nearer subject, “their mother” (singular): has.'),
 M('Grammar: question tags', GRAM, 'The children were told to keep quiet, _______?', ['weren’t they', 'were they', 'didn’t they', 'did they'], 1, 'A positive statement takes a negative tag with the same helping verb: were → weren’t they.'),
 M('Grammar: past perfect tense', GRAM, 'By the time we reached the stadium, the match _______.', ['starts', 'has started', 'had started', 'was starting'], 3, 'The match started before we reached the stadium (both in the past), so use the past perfect: had started.'),
 M('Grammar: relative pronouns', GRAM, 'Mrs Lim, _______ son is in my class, is a nurse.', ['who', 'whom', 'which', 'whose'], 4, '“Whose” shows possession: the son belongs to Mrs Lim.'),
 M('Grammar: conditionals', GRAM, 'If it _______ tomorrow, the sports carnival will be postponed.', ['rains', 'rained', 'will rain', 'is raining'], 1, 'First conditional: if + present simple, … will + verb.'),
 M('Grammar: quantifiers', GRAM, 'There is _______ milk left in the jug, so we need to buy some more.', ['a little', 'few', 'a few', 'little'], 4, 'Milk is uncountable, and “so we need to buy more” shows almost none: little.'),
 M('Grammar: subject–verb agreement', GRAM, 'Each of the pupils _______ given a certificate after the ceremony.', ['was', 'were', 'have been', 'are'], 1, '“Each” is singular, and the sentence is in the past: was.'),
 M('Grammar: prepositions', GRAM, 'My little brother is afraid _______ dogs.', ['at', 'of', 'with', 'from'], 2, 'The fixed phrase is “afraid of”.'),
 M('Grammar: connectors', GRAM, 'Ali was so tired _______ he fell asleep on the bus.', ['and', 'because', 'that', 'until'], 3, '“so + adjective + that” shows a result.'),
 M('Grammar: subject–verb agreement', GRAM, 'Not only the teachers but also the principal _______ at the concert last night.', ['were', 'was', 'are', 'have'], 2, 'With “not only … but also”, the verb agrees with the nearer subject (the principal, singular), in the past: was.'),
]
VOCAB = [
 M('Vocabulary', INF, 'The firefighters _______ the burning building to search for the trapped boy.', ['invaded', 'intruded', 'entered', 'attended'], 3, '“Entered” means went into. “Invaded” and “intruded” suggest going in where you are not wanted; “attended” is for events.'),
 M('Vocabulary', INF, 'Although the test was difficult, Meiling remained _______ and answered every question carefully.', ['composed', 'furious', 'reluctant', 'careless'], 1, '“Composed” means calm and in control, which matches answering carefully.'),
 M('Vocabulary', INF, 'The old bridge was declared _______ after engineers found large cracks in it.', ['unique', 'unsafe', 'unaware', 'uneven'], 2, 'Large cracks make a bridge dangerous: unsafe.'),
 M('Vocabulary', INF, 'The magician’s trick _______ the audience, who could not work out how it was done.', ['bored', 'obeyed', 'ignored', 'baffled'], 4, '“Baffled” means completely puzzled, which matches “could not work out how it was done”.'),
 M('Vocabulary', INF, 'The hikers were _______ after walking for six hours under the hot sun.', ['energetic', 'exposed', 'exhausted', 'excited'], 3, 'Six hours in the hot sun would leave them very tired: exhausted.'),
]
VCLOZE_TEXT = ('Every Saturday morning, my neighbour Mr Goh can be found in the community garden. He <b>(16)</b> _______ the vegetable beds with great care, pulling out weeds and checking each plant for pests. Last month, a troop of monkeys <b>(17)</b> _______ the garden and ate almost all his bananas. Instead of giving up, Mr Goh built a sturdy fence to <b>(18)</b> _______ his plants. His <b>(19)</b> _______ paid off. This week, he <b>(20)</b> _______ bags of fresh vegetables among the families in our block.')
VCLOZE = [
 M('Vocabulary cloze', CLOZE, '(16)', ['tames', 'tends', 'tenses', 'tackles'], 2, 'To “tend” a garden bed is to look after it.'),
 M('Vocabulary cloze', CLOZE, '(17)', ['raided', 'rescued', 'repaired', 'rewarded'], 1, 'The monkeys attacked the garden and took food: raided.'),
 M('Vocabulary cloze', CLOZE, '(18)', ['produce', 'provoke', 'prevent', 'protect'], 4, 'A fence keeps the plants safe: protect. (“Prevent” needs an object such as “prevent damage”.)'),
 M('Vocabulary cloze', CLOZE, '(19)', ['laziness', 'carelessness', 'persistence', 'excuse'], 3, 'He kept going instead of giving up: persistence.'),
 M('Vocabulary cloze', CLOZE, '(20)', ['distributed', 'collected', 'displayed', 'contributed'], 1, '“Distributed … among” means shared out among the families.'),
]
VT1 = F.poster(640, 470, '#eef4ff', [
    F.tx(320, 46, 'LITTLE EXPLORERS SCIENCE WEEK', 30, '#1f3c88', weight=800),
    F.tx(320, 74, 'Bayside Science Centre · 2 to 6 June · 10 am to 5 pm daily', 16.5, '#111', weight=700),
    '<rect x="30" y="92" width="580" height="250" rx="10" fill="#fff" stroke="#1f3c88" stroke-width="1.5"/>',
    F.tx(50, 120, 'Activity', 15, anchor='start', weight=800), F.tx(250, 120, 'Ages', 15, anchor='start', weight=800), F.tx(340, 120, 'Time', 15, anchor='start', weight=800), F.tx(500, 120, 'Price', 15, anchor='start', weight=800),
    '<line x1="40" y1="130" x2="600" y2="130" stroke="#1f3c88"/>',
    F.tx(50, 160, '🧪 Slime Lab (45 min)', 15, anchor='start'), F.tx(250, 160, '7 to 12', 15, anchor='start'), F.tx(340, 160, '11 am or 3 pm', 15, anchor='start'), F.tx(500, 160, '$8', 15, anchor='start'),
    F.tx(50, 200, '🚀 Rocket Launch Show', 15, anchor='start'), F.tx(250, 200, 'All', 15, anchor='start'), F.tx(340, 200, '2 pm, Outdoor Plaza', 15, anchor='start'), F.tx(500, 200, 'FREE', 15, anchor='start', weight=700),
    F.tx(50, 240, '🦕 Dino Dig', 15, anchor='start'), F.tx(250, 240, '5 to 9', 15, anchor='start'), F.tx(340, 240, '10 am to 1 pm', 15, anchor='start'), F.tx(500, 240, '$5', 15, anchor='start'),
    F.tx(50, 280, '✨ Star Dome Show', 15, anchor='start'), F.tx(250, 280, '6 and up', 15, anchor='start'), F.tx(340, 280, '4 pm', 15, anchor='start'), F.tx(500, 280, '$6', 15, anchor='start'),
    F.tx(320, 324, 'Members get 20% off all paid activities!', 16, '#b45309', weight=800),
    F.tx(320, 374, 'Book online at baysidesci.example. Walk-ins only if places are left.', 14.5),
    F.tx(320, 402, 'Wet weather: the Rocket Launch Show moves indoors to Hall B.', 14.5, weight=700),
    F.tx(320, 440, 'Spark a lifelong love of science these school holidays!', 17, '#1f3c88', weight=700, style='font-style="italic"'),
], 150)
VT2 = '''<div class="stim" style="font-size:10.4pt"><h4>Text 2</h4>
<p style="margin:0 0 2mm"><b>From:</b> Priya &nbsp;&nbsp;<b>To:</b> Jun Hao &nbsp;&nbsp;<b>Subject:</b> Science Week!</p>
<p style="margin:0 0 2mm">Hi Jun Hao,</p>
<p style="margin:0 0 2mm">Guess what? My mum has agreed to take us to Science Week on 4 June! She is a member of the Science Centre, so we get a discount. My brother Arun, who is six, is coming too. He is crazy about dinosaurs, so he will go straight to the activity that I am too old for.</p>
<p style="margin:0 0 2mm">I really want to do Slime Lab, but I have swimming lessons every morning that week, so I can only go after lunch. The weather forecast says there will be thunderstorms all afternoon on 4 June, which is a pity because I wanted to watch the rockets outdoors.</p>
<p style="margin:0">Let me know if you can come, and I will ask my mum to book for you too!<br>Priya (11 years old, in case you forgot 😄)</p></div>'''
VT = [
 M('Visual text: purpose', STRAT, 'What is the main purpose of Text 1?', ['to report on an event that has ended', 'to persuade families to visit Science Week', 'to explain how rockets are launched', 'to give instructions for making slime'], 2, 'It gives the dates, prices and a call to “spark a lifelong love of science”: it is persuading families to come.'),
 M('Visual text: using both texts', STRAT, 'Which activity will Arun most likely go to?', ['Slime Lab', 'Rocket Launch Show', 'Dino Dig', 'Star Dome Show'], 3, 'Text 2: Arun loves dinosaurs and will go to the activity Priya is too old for. Text 1: Dino Dig is for ages 5 to 9, and Priya is 11.'),
 M('Visual text: using both texts', STRAT, 'Which Slime Lab session can Priya attend?', ['the 11 am session', 'any morning session', 'neither session', 'the 3 pm session'], 4, 'She has swimming every morning and can only go after lunch, so the 3 pm session.'),
 M('Visual text: using both texts', STRAT, 'How much will Priya’s mother pay for Priya’s Slime Lab place?', ['$6.40', '$8.00', '$1.60', '$6.00'], 1, 'She is a member: 20% off $8 is $8 − $1.60 = $6.40.'),
 M('Visual text: using both texts', STRAT, 'If the forecast in Text 2 is correct, where will the children watch the Rocket Launch Show on 4 June?', ['the Outdoor Plaza', 'the Star Dome', 'Hall B', 'it will be cancelled'], 3, 'Thunderstorms are forecast, and Text 1 says the show moves indoors to Hall B in wet weather.'),
]

# ---------------------------------------------------------------- Paper 2, Booklet B
GC_BOX = ['until', 'at', 'but', 'could', 'for', 'from', 'how', 'leaving', 'left', 'ourselves', 'since', 'told', 'when', 'whom', 'which']
GC_TEXT = ('Last December, my family went camping at Pulau Ubin. We had been planning the trip <b>(26)</b> ______ months, so everyone was excited. <b>(27)</b> ______ we arrived at the campsite, my father showed us <b>(28)</b> ______ to put up a tent. My sister and I struggled with the poles, <b>(29)</b> ______ we finally managed to set it up. That night, we sat around the campfire and <b>(30)</b> ______ stories. Suddenly, we heard a rustling sound coming <b>(31)</b> ______ the bushes. My sister grabbed my arm. “What <b>(32)</b> ______ that be?” she whispered. We shone our torches <b>(33)</b> ______ the bushes, and a wild boar trotted out. It sniffed the air and wandered off, <b>(34)</b> ______ us laughing at <b>(35)</b> ______.')
GC_ANS = ['for', 'when', 'how', 'but', 'told', 'from', 'could', 'at', 'leaving', 'ourselves']

ED_TEXT = [
 ('Last Tuesday, our class went on a learning journey to the Botanic Gardens. Our guide, Ms Fiona,', '', ''),
 ('', 'explaned', 'how the tall trees in the rainforest compete for sunlight. She pointed to a strangler fig that'),
 ('', 'have', 'slowly wrapped itself around another tree. We were'),
 ('', 'suprised', 'to learn that this can take many years. Next, we visited the orchid garden, which'),
 ('', 'contain', 'more than a thousand kinds of orchids. My best friend took many'),
 ('', 'photoes', 'with her mother’s camera. At noon, we had our lunch'),
 ('', 'besides', 'a peaceful lake. Several swans'),
 ('', 'was', 'gliding across the water. Before we left, Ms Fiona reminded us to be'),
 ('', 'responsable', 'visitors and not to pick any flowers. On the bus ride back, everyone was'),
 ('', 'exhausting', 'but happy. It was one of the most'),
 ('', 'memorible', 'trips I have ever been on.'),
]
ED_ANS = [('explaned', 'explained', 'spelling'), ('have', 'had', 'grammar'), ('suprised', 'surprised', 'spelling'), ('contain', 'contains', 'grammar'), ('photoes', 'photos', 'spelling'),
          ('besides', 'beside', 'grammar'), ('was', 'were', 'grammar'), ('responsable', 'responsible', 'spelling'), ('exhausting', 'exhausted', 'grammar'), ('memorible', 'memorable', 'spelling')]

CC_TEXT = ('Honeybees are among the most hardworking creatures on Earth. A single hive can <b>(46)</b> ______ as many as 60 000 bees, and every bee has a job to <b>(47)</b> ______. Worker bees, which are all female, spend their <b>(48)</b> ______ collecting nectar and pollen from flowers. When a worker finds a good patch of flowers, she returns to the hive and performs a “waggle dance”. The direction and length of the dance <b>(49)</b> ______ the other bees <b>(50)</b> ______ the flowers are and how far away they <b>(51)</b> ______.<br><br>'
           'Bees are important <b>(52)</b> ______ they pollinate many of the crops we eat. Without them, farmers would <b>(53)</b> ______ to pollinate plants by hand, which is slow and costly. Sadly, the number of bees has been falling in many <b>(54)</b> ______ of the world. Scientists believe that this is <b>(55)</b> ______ to the loss of wild flowers, the <b>(56)</b> ______ of pesticides and changes in the weather.<br><br>'
           'There are simple ways we can help. Planting flowers in gardens and on balconies gives bees a source of <b>(57)</b> ______. We should also <b>(58)</b> ______ spraying chemicals on plants. <b>(59)</b> ______ each of us does a small part, we can make <b>(60)</b> ______ that these tiny helpers survive for many years to come.')
CC_ANS = ['hold / contain / house', 'do', 'days / lives / time', 'tell / show', 'where', 'are', 'because / as / since', 'have', 'parts', 'due / partly / mainly / linked', 'use', 'food', 'avoid', 'If', 'sure']

SYN = [
 ('The rain was very heavy. The match was not cancelled.', 'Despite', '', 'Despite the heavy rain, the match was not cancelled. <i>(Accept: Despite the rain being very heavy, …)</i>'),
 ('“Did you finish your homework?” Mother asked Ken.', 'Mother asked Ken', '', 'Mother asked Ken if / whether he had finished his homework.'),
 ('Sally swims better than all the other girls in her team.', 'Sally is the', '', 'Sally is the best swimmer in her team.'),
 ('The police caught the thief. The thief had stolen the old lady’s handbag.', 'The thief who', 'was caught by the police.', 'The thief who had stolen the old lady’s handbag was caught by the police.'),
 ('You must wear a helmet when you cycle on the park connector.', 'You are not allowed', 'unless you wear a helmet.', 'You are not allowed to cycle on the park connector unless you wear a helmet.'),
]

COMP_TITLE = 'The Rabbit Lantern'
COMP = [
 'The community centre’s Mid-Autumn lantern competition was only two days away, and Wei Ling had spent every evening for three weeks on her entry. It was a rabbit, as tall as her knee, made of thin bamboo strips and covered in white paper that she had painted with tiny silver stars. Even her mother, who rarely praised anything that was not finished, had stopped at the door of her room and said, “Not bad at all.”',
 '“Don’t touch it,” Wei Ling warned her six-year-old brother, Jun, for the fifth time that week. Jun nodded seriously, but his eyes never left the rabbit. To him, it was the most wonderful thing in the whole flat.',
 'On the night before the competition, Wei Ling came home from her tuition class to find the flat strangely quiet. Jun was not in the living room watching cartoons, as he usually was at that hour. She pushed open her bedroom door and froze. The rabbit lay on its side on the floor. One ear had snapped off, and a long tear ran down its back, right through the silver stars.',
 '“JUN!” Her voice was so loud that the neighbour’s dog started barking.',
 'Jun crept out from behind the cupboard. In his hands were a roll of sticky tape and the broken ear, and his cheeks were wet. “I only wanted to hold it once,” he whispered. “It fell. I was trying to fix it before you came back.”',
 'Wei Ling wanted to shout that he had ruined everything, that three weeks of work were gone. But as she looked at the crooked strips of tape on the rabbit’s back, she realised that he had been sitting alone in her room for nearly an hour, trying to undo his mistake. The words stuck in her throat.',
 'She took a deep breath. “Get the glue,” she said. “And the white paper from the drawer.”',
 'They worked until almost midnight. The new ear was shorter than the other, and the patch on its back did not quite match the rest of the paper. Jun painted the stars on the patch himself. They were large, lopsided and bright yellow, because he could not find the silver paint.',
 'The next evening, the rabbit stood among dragons, carp and lotus flowers so perfect that they looked as if they had come from a shop. It did not win a prize. However, when the judge, Madam Rosnah, reached it, she bent down and studied the yellow stars for a long time. “Who painted these?” she asked. Jun, who was holding his sister’s hand, raised his other hand shyly.',
 '“They’re my favourite part,” said Madam Rosnah.',
 'On the way home, Jun carried the rabbit, holding it as carefully as if it were made of glass. Wei Ling walked beside him and found that she did not mind at all that her lantern had lost.',
]
TABLE73 = '''<table class="vocab" style="margin-left:11mm"><tr><th>What happened</th><th>How Wei Ling felt</th><th>Evidence from the passage</th></tr>
<tr><td>She saw the broken lantern.</td><td>(a) ……………………</td><td>She shouted Jun’s name so loudly that the neighbour’s dog started barking.</td></tr>
<tr><td>She saw the tape on the rabbit’s back.</td><td>(b) ……………………</td><td>(c) …………………………………………<br>…………………………………………</td></tr></table>'''
TABLE74 = '''<table class="vocab" style="margin-left:11mm"><tr><th style="width:42%">Statement</th><th style="width:12%">True / False</th><th>Reason</th></tr>
<tr><td>(a) The repaired rabbit looked exactly like the original one.</td><td></td><td style="height:14mm"></td></tr>
<tr><td>(b) The other lanterns in the competition were very well made.</td><td></td><td style="height:14mm"></td></tr></table>'''
OE = [
 dict(t='Describe <b>two</b> features of Wei Ling’s lantern. (paragraph 1)', m=2, l=3, topic='Comprehension: literal', slug=COMP6, a='Any two: it was a rabbit / as tall as her knee / made of thin bamboo strips / covered in white paper / painted with tiny silver stars. (1 mark each)'),
 dict(t='Why was her mother’s comment, “Not bad at all,” a sign that the lantern was very good?', m=2, l=3, topic='Comprehension: inference', slug=INF, a='Her mother rarely praised anything that was not finished (1), yet she praised the lantern even though it was not finished, so it must have been impressive (1).'),
 dict(t='Which <b>two</b> things told Wei Ling that something was wrong even before she opened her bedroom door? (paragraph 3)', m=2, l=3, topic='Comprehension: inference', slug=INF, a='The flat was strangely quiet (1). Jun was not in the living room watching cartoons, as he usually was at that hour (1).'),
 dict(t='Which word in paragraph 3 shows that Wei Ling was so shocked that she could not move?', m=1, l=1, topic='Comprehension: vocabulary in context', slug=COMP6, a='froze'),
 dict(t='Give <b>two</b> pieces of evidence from paragraph 5 that show Jun was sorry for what he had done.', m=2, l=3, topic='Comprehension: inference', slug=INF, a='Any two: his cheeks were wet / he had been crying; he whispered; he was trying to fix the lantern before she came back; he was hiding behind the cupboard. (1 mark each)'),
 dict(t='“The words stuck in her throat.” (paragraph 6) What does this mean, and why did it happen?', m=2, l=3, topic='Comprehension: figurative language', slug=COMP6, a='She could not bring herself to say the angry words / she stopped herself from shouting (1), because she realised Jun had spent nearly an hour alone trying to undo his mistake, and she felt sorry for him (1).'),
 dict(t='Why were the stars on the patch yellow instead of silver?', m=1, l=2, topic='Comprehension: literal', slug=COMP6, a='Jun could not find the silver paint.'),
 dict(t='Complete the table below to show how Wei Ling’s feelings changed.' + TABLE73, m=3, l=0, topic='Comprehension: feelings and evidence', slug=COMP6, a='(a) angry / furious / upset (1) (b) sympathetic / sorry for Jun / her anger softened (1) (c) The words stuck in her throat / she took a deep breath and asked him to get the glue / she did not shout at him (1).'),
 dict(t='Based on paragraphs 8 and 9, decide whether each statement is true or false, and give a reason. (1 mark each: both the answer and the reason must be correct.)' + TABLE74, m=2, l=0, topic='Comprehension: true or false with reasons', slug=COMP6, a='(a) False: the new ear was shorter than the other / the patch did not quite match the rest of the paper / the stars on the patch were yellow. (b) True: they were so perfect that they looked as if they had come from a shop.'),
 dict(t='(a) Why do you think Madam Rosnah said the yellow stars were her favourite part? [2]<br>(b) Which phrase in paragraph 11 shows that Jun now treated the lantern with great care? [1]', m=3, l=5, topic='Comprehension: inference and theme', slug=COMP6, a='(a) The stars were painted by a young child (1) and showed the love / effort he had put into fixing his sister’s lantern, which made it special even though it was not perfect (1). (b) “as carefully as if it were made of glass” (1).'),
]

SET = dict(slug='psle-english', stem='TTSG P6 PSLE English', name='Standard English Language', exam='PSLE Preliminary Practice', notes='p6-english',
           sw=dict(poster=SW_POSTER, notes=SW_NOTES, task=SW_TASK, model=SW_MODEL, guide=SW_GUIDE), cw=CW, pic=pic,
           grammar=GRAMMAR, vocab=VOCAB, vcloze_text=VCLOZE_TEXT, vcloze=VCLOZE, vt1=VT1, vt2=VT2, vt=VT,
           gc_box=GC_BOX, gc_text=GC_TEXT, gc_ans=GC_ANS, ed=ED_TEXT, ed_ans=ED_ANS, cc_text=CC_TEXT, cc_ans=CC_ANS, syn=SYN,
           comp_title=COMP_TITLE, comp=COMP, oe=OE)
