# Primary 3 English Language end-of-year practice paper (Paper 1 Writing, Paper 2 Language Use and Comprehension). All passages, pictures and questions original.
import figs as F
N3 = 'p3-english:'
TEN, SVA, PUN, VCL, OEN, COMPO = (N3 + s for s in ('tenses', 'subject-verb-agreement', 'punctuation-and-direct-speech', 'vocabulary-cloze', 'comprehension-open-ended', 'composition'))
def M(topic, slug, t, o, a, w=''):
    assert a in (1, 2, 3, 4) and len(o) == 4
    return dict(kind='mcq', topic=topic, slug=slug, t=t, o=o, a=a, w=w, marks=1)
SW_POSTER = F.poster(620, 320, '#eff6ff', [
    F.tx(310, 50, 'PLAY DAY FOR PRIMARY 3', 32, '#1d4ed8', weight=800),
    F.tx(310, 82, 'Friday, 14 November · 8 am to 11 am · School field', 17, '#111', weight=700),
    '<rect x="50" y="100" width="520" height="130" rx="10" fill="#fff" stroke="#1d4ed8" stroke-width="1.5"/>',
    F.tx(70, 132, 'Games: sack race, three-legged race, tug of war', 15.5, anchor='start'),
    F.tx(70, 164, 'Teams: Red, Blue, Green and Yellow', 15.5, anchor='start'),
    F.tx(70, 196, 'Bring: a water bottle, a cap and your PE attire', 15.5, anchor='start'),
    F.tx(310, 274, 'Have fun and play fair!', 18, '#1d4ed8', weight=700, style='font-style="italic"'),
], 150)
SW_NOTES = '''<h4>Your notes</h4><ul>
<li>I was in the Blue team. We won the tug of war!</li>
<li>Problem: it started to rain at 9 am.</li>
<li>What the teachers did: moved the rest of the games into the school hall.</li></ul>'''
SW_TASK = '''<p>Your school held a Play Day for Primary 3 pupils. Your grandmother wanted to come and watch, but she was not able to.</p>
<p>Write an email to your grandmother. Use the poster and your notes above. In your email, you should:</p>
<ul><li>tell her when and where Play Day was held,</li>
<li>tell her which games you played,</li>
<li>tell her what your team won,</li>
<li>describe the problem and what the teachers did, and</li>
<li><b>suggest one new game for next year’s Play Day, and say why</b> (this is your own idea).</li></ul>
<p>You are to write in complete sentences.</p>'''
SW_MODEL = '''<p><b>Subject:</b> Our Play Day</p><p>Dear Grandma,</p>
<p>I am sorry you could not come to our Play Day. It was held on Friday, 14 November, from 8 am to 11 am in the school field.</p>
<p>We played the sack race, the three-legged race and tug of war. I was in the Blue team, and we won the tug of war!</p>
<p>At 9 am, it started to rain. The teachers moved the rest of the games into the school hall, so we could still play.</p>
<p>Next year, I hope there will be a water balloon game, because it would be very fun and it would keep us cool.</p>
<p>Love,<br>Jun</p>'''
SW_GUIDE = '''<b>Task fulfilment:</b> all five points: (1) Friday 14 November, 8 am to 11 am, school field; (2) sack race, three-legged race, tug of war; (3) the Blue team won the tug of war; (4) it rained at 9 am, and the teachers moved the games into the hall; (5) a new game with a reason. <b>Language and organisation:</b> warm, polite tone for a grandparent, correct past tense, short paragraphs, greeting and closing.'''
def pic(kind):
    if kind == 'gift':
        b = ('<rect x="70" y="60" width="100" height="80" fill="#f472b6" stroke="#111" stroke-width="2"/><rect x="62" y="44" width="116" height="20" fill="#ec4899" stroke="#111" stroke-width="2"/>'
             '<rect x="112" y="44" width="16" height="96" fill="#fde047" stroke="#111" stroke-width="1.5"/><path d="M120 44 q-30 -30 -30 0 M120 44 q30 -30 30 0" stroke="#111" stroke-width="2" fill="#fde047"/>')
    elif kind == 'cake':
        b = ('<rect x="60" y="80" width="120" height="60" rx="6" fill="#fde68a" stroke="#111" stroke-width="2"/><path d="M60 92 q15 12 30 0 q15 12 30 0 q15 12 30 0 q15 12 30 0" fill="none" stroke="#f472b6" stroke-width="4"/>'
             + ''.join(f'<rect x="{x}" y="54" width="6" height="26" fill="#60a5fa" stroke="#111"/><path d="M{x + 3} 52 q-5 -8 0 -14 q5 6 0 14" fill="#f97316"/>' for x in (85, 117, 149)) + '<rect x="40" y="140" width="160" height="8" fill="#9ca3af"/>')
    else:
        b = ('<rect x="40" y="70" width="160" height="80" fill="#d6a76b" stroke="#111" stroke-width="2"/><line x1="40" y1="70" x2="200" y2="70" stroke="#111" stroke-width="3"/>'
             '<circle cx="120" cy="64" r="22" fill="#fef3c7" stroke="#111" stroke-width="2"/><path d="M100 54 q-12 10 -4 24 M140 54 q12 10 4 24" fill="#a16207" stroke="#111" stroke-width="2"/>'
             '<circle cx="112" cy="62" r="2.5"/><circle cx="128" cy="62" r="2.5"/><ellipse cx="120" cy="72" rx="4" ry="3"/>')
    return F.svg(240, 160, b, 52)
CW = dict(
    topic='Write a composition of at least 120 words about <b>a happy surprise</b>.',
    pics=[('gift', 'A present'), ('cake', 'A birthday cake'), ('puppy', 'A puppy in a box')],
    note='The pictures are provided to help you think about your composition. Your composition should be based on the topic. You may use one or more of the pictures, or you may use ideas of your own. Consider the following points when you plan your composition:<ul><li>What was the surprise, and who planned it?</li><li>How did you feel, and what happened in the end?</li></ul>',
    guide=['<b>Content (18 marks):</b> a clear beginning, middle and end; what the surprise was and how it happened; feelings shown through actions and words (“I jumped up and hugged Mum”).',
           '<b>Ideas from the pictures:</b> (1) a present from a relative who lives overseas; (2) a surprise birthday party planned by classmates; (3) a new puppy that the family brings home.',
           '<b>Language (18 marks):</b> past tense, full stops and capital letters, speech marks around spoken words, and some describing words.'])
GRAMMAR = [
 M('Grammar: past tense', TEN, 'The dogs _______ barking loudly last night.', ['is', 'was', 'were', 'are'], 3, '“Dogs” is plural and “last night” is past: were.'),
 M('Grammar: articles', SVA, 'She ate _______ apple for lunch.', ['a', 'the', 'an', 'two'], 3, '“Apple” begins with a vowel sound: an.'),
 M('Grammar: simple present tense', TEN, 'Tom _______ to school every day.', ['walk', 'walks', 'walking', 'walked'], 2, '“Every day” shows a habit, and Tom is one person: walks.'),
 M('Grammar: present continuous tense', TEN, 'Look! The baby _______.', ['sleep', 'sleeps', 'is sleeping', 'slept'], 3, '“Look!” shows it is happening now: is sleeping.'),
 M('Grammar: superlatives', SVA, 'This is the _______ book in the library.', ['thickest', 'thick', 'thicker', 'more thick'], 1, 'Comparing with all the books: thickest.'),
 M('Grammar: subject–verb agreement', SVA, 'My brother and I _______ good friends.', ['is', 'am', 'was', 'are'], 4, 'Two people together take “are”.'),
 M('Grammar: prepositions', SVA, 'The pencil is _______ the box.', ['at', 'in', 'between', 'through'], 2, 'Inside the box: in.'),
 M('Grammar: connectors', SVA, 'Sally was hungry, _______ she ate a sandwich.', ['because', 'or', 'but', 'so'], 4, 'Eating is the result of being hungry: so.'),
 M('Grammar: pronouns', SVA, 'These shoes are _______.', ['hers', 'her', 'she', 'herself'], 1, '“Hers” stands alone to show the shoes belong to her.'),
 M('Grammar: quantifiers', SVA, 'How _______ sweets do you have?', ['much', 'more', 'many', 'lots'], 3, 'Sweets can be counted: how many.'),
]
VOCAB = [
 M('Vocabulary', VCL, 'The kitten was so _______ that it fitted in my hand.', ['tiny', 'huge', 'tall', 'heavy'], 1, 'It fitted in a hand: tiny.'),
 M('Vocabulary', VCL, 'Ali _______ the ball high into the air.', ['cooked', 'kicked', 'cried', 'counted'], 2, 'You kick a ball.'),
 M('Vocabulary', VCL, 'The water in the pool was so _______ that we could see the bottom.', ['muddy', 'dark', 'clear', 'deep'], 3, 'We could see through it: clear.'),
 M('Vocabulary', VCL, 'Please speak _______ in the library.', ['loudly', 'angrily', 'quickly', 'softly'], 4, 'Libraries are quiet places: softly.'),
 M('Vocabulary', VCL, 'The children _______ when the clown fell over.', ['cried', 'giggled', 'shivered', 'yawned'], 2, 'A clown falling over is funny: giggled.'),
]
VCLOZE_TEXT = ('Every evening, my grandmother <b>(16)</b> _______ the plants in her garden. She has many <b>(17)</b> _______ flowers, such as roses and orchids. Last week, a little bird built a <b>(18)</b> _______ in one of her trees. Grandma told us not to <b>(19)</b> _______ it. Now, we watch the baby birds from the window and <b>(20)</b> _______ to them chirp.')
VCLOZE = [
 M('Vocabulary cloze', VCL, '(16)', ['washes', 'waters', 'wakes', 'waves'], 2, 'She gives the plants water: waters.'),
 M('Vocabulary cloze', VCL, '(17)', ['colourful', 'careless', 'cloudy', 'crowded'], 1, 'Roses and orchids are bright: colourful.'),
 M('Vocabulary cloze', VCL, '(18)', ['net', 'nail', 'nest', 'note'], 3, 'Birds build nests.'),
 M('Vocabulary cloze', VCL, '(19)', ['discover', 'decorate', 'deliver', 'disturb'], 4, 'Not to bother the bird: disturb.'),
 M('Vocabulary cloze', VCL, '(20)', ['listen', 'look', 'laugh', 'leave'], 1, '“Listen to them chirp.”'),
]
VT1 = F.poster(640, 420, '#fefce8', [
    F.tx(320, 46, 'GREENHILL ANIMAL PARK', 32, '#a16207', weight=800),
    F.tx(320, 74, 'Holiday Shows · Open daily, 9 am to 6 pm', 16, '#111', weight=700),
    '<rect x="30" y="92" width="580" height="200" rx="10" fill="#fff" stroke="#a16207" stroke-width="1.5"/>',
    F.tx(50, 120, 'Show', 15, anchor='start', weight=800), F.tx(260, 120, 'Time', 15, anchor='start', weight=800), F.tx(420, 120, 'Note', 15, anchor='start', weight=800),
    '<line x1="40" y1="130" x2="600" y2="130" stroke="#a16207"/>',
    F.tx(50, 160, 'Elephant Bath', 15, anchor='start'), F.tx(260, 160, '10 am', 15, anchor='start'), F.tx(420, 160, 'free', 15, anchor='start'),
    F.tx(50, 196, 'Parrot Show', 15, anchor='start'), F.tx(260, 196, '11.30 am and 3 pm', 15, anchor='start'), F.tx(420, 196, 'free', 15, anchor='start'),
    F.tx(50, 232, 'Feed the Giraffes', 15, anchor='start'), F.tx(260, 232, '2 pm', 15, anchor='start'), F.tx(420, 232, '$4 per child', 15, anchor='start'),
    F.tx(50, 268, 'Night Walk', 15, anchor='start'), F.tx(260, 268, '7.30 pm', 15, anchor='start'), F.tx(420, 268, 'ages 6 and up', 15, anchor='start'),
    F.tx(320, 326, 'Entry: Adults $20 · Children (3 to 12) $12 · Under 3 free', 16, '#b45309', weight=800),
    F.tx(320, 360, 'Picnic area next to the lake.', 15),
    F.tx(320, 396, 'Come and meet the animals these holidays!', 17, '#a16207', weight=700, style='font-style="italic"'),
], 150)
VT2 = '''<div class="stim" style="font-size:10.4pt"><h4>Text 2</h4>
<p style="margin:0 0 2mm">Dear Leon,</p>
<p style="margin:0 0 2mm">My mum is taking my sister Amy (4) and me to Greenhill Animal Park on Saturday! We will reach the park at 10.30 am, and we must leave by 4 pm. Mum says we will feed the giraffes after lunch. I can’t wait!</p>
<p style="margin:0">From Ken (8)</p></div>'''
VT = [
 M('Visual text: purpose', OEN, 'What is Text 1 mainly about?', ['how to look after elephants', 'a trip that Ken took last year', 'the shows at an animal park', 'how to get to the park'], 3, 'It lists the holiday shows, times and prices.'),
 M('Visual text: using both texts', OEN, 'Which show will Ken miss because he arrives too late?', ['Elephant Bath', 'Parrot Show', 'Feed the Giraffes', 'none of them'], 1, 'The Elephant Bath is at 10 am, and Ken arrives at 10.30 am.'),
 M('Visual text: using both texts', OEN, 'Why will Ken NOT go on the Night Walk?', ['He is too young.', 'It starts after they have left the park.', 'It is too expensive.', 'It is only for adults.'], 2, 'Ken is 8, old enough, but the Night Walk is at 7.30 pm and they leave by 4 pm.'),
 M('Visual text: using both texts', OEN, 'At what time will Ken and Amy feed the giraffes?', ['10 am', '11.30 am', '3 pm', '2 pm'], 4, 'Feed the Giraffes is at 2 pm, after lunch.'),
 M('Visual text: using both texts', OEN, 'How much will Ken’s mum pay for entry for herself, Ken and Amy?', ['$32', '$52', '$44', '$24'], 3, 'Adult $20 + Ken $12 + Amy (4) $12 = $44.'),
]
GC_BOX = ['When', 'and', 'around', 'at', 'because', 'but', 'has', 'have', 'in', 'on', 'some', 'to', 'was', 'were', 'with']
GC_TEXT = ('Yesterday was my birthday. My parents woke me up early <b>(26)</b> ______ gave me a present. It was a box wrapped <b>(27)</b> ______ shiny blue paper. I opened it slowly <b>(28)</b> ______ I did not want to tear the paper. Inside, there <b>(29)</b> ______ a red bicycle! I jumped up and down <b>(30)</b> ______ joy. In the afternoon, my friends came <b>(31)</b> ______ my house for a party. We ate <b>(32)</b> ______ cake and played games. <b>(33)</b> ______ everyone had gone home, I rode my new bicycle <b>(34)</b> ______ the garden. It was the best birthday I <b>(35)</b> ______ ever had.')
GC_ANS = ['and', 'in', 'because', 'was', 'with', 'to', 'some', 'When', 'around', 'have']
ED_TEXT = [
 ('Last Saturday, my family went to the park for a picnic. My mother', '', ''),
 ('', 'make', 'sandwiches and my father'),
 ('', 'bringed', 'a big basket of fruit. When we reached the park, we'),
 ('', 'finded', 'a shady spot under a tree. My little brother'),
 ('', 'chase', 'the pigeons around the field. He was so'),
 ('', 'hapy', 'when they flew up into the sky. After lunch, we'),
 ('', 'plaied', 'badminton. I hit the'),
 ('', 'shuttlecok', 'so high that it got stuck in a tree! My father used a long'),
 ('', 'stik', 'to get it down. We all'),
 ('', 'laughs', 'at what had happened. It was a'),
 ('', 'wonderfull', 'day.'),
]
ED_ANS = [('make', 'made', 'grammar'), ('bringed', 'brought', 'grammar'), ('finded', 'found', 'grammar'), ('chase', 'chased', 'grammar'), ('hapy', 'happy', 'spelling'),
          ('plaied', 'played', 'spelling'), ('shuttlecok', 'shuttlecock', 'spelling'), ('stik', 'stick', 'spelling'), ('laughs', 'laughed', 'grammar'), ('wonderfull', 'wonderful', 'spelling')]
CC_TEXT = ('Penguins are birds, but they cannot <b>(46)</b> ______. Instead, they are very good <b>(47)</b> ______ swimming. They use <b>(48)</b> ______ wings like flippers to move through the water. Most penguins live in very cold places, <b>(49)</b> ______ as Antarctica. Their thick feathers and a layer of fat keep <b>(50)</b> ______ warm.<br><br>'
           'Penguins eat fish and other small sea animals. They catch their food <b>(51)</b> ______ diving deep into the sea. A penguin <b>(52)</b> ______ hold its breath for many minutes.<br><br>'
           'Mother penguins lay <b>(53)</b> ______ eggs on land. In some kinds of penguins, the father <b>(54)</b> ______ the egg warm on his feet <b>(55)</b> ______ the mother goes to the sea to find food. When the chick hatches, both parents take <b>(56)</b> ______ to feed it. Baby penguins <b>(57)</b> ______ covered in soft, fluffy feathers. When they <b>(58)</b> ______ up, their feathers become waterproof <b>(59)</b> ______ they can swim in the sea <b>(60)</b> ______ their parents.')
CC_ANS = ['fly', 'at', 'their', 'such', 'them', 'by', 'can', 'their / the', 'keeps', 'while / when', 'turns', 'are', 'grow', 'and / so', 'like / with']
SYN = [
 ('Tom is tall. Ali is tall.', 'Both', '', 'Both Tom and Ali are tall.'),
 ('I like apples. I do not like pears.', 'I like apples but', '', 'I like apples but I do not like pears. <i>(Accept: … but not pears.)</i>'),
 ('Sam was tired. He went to bed early.', 'Sam was tired, so', '', 'Sam was tired, so he went to bed early.'),
 ('The girl is singing. She is my sister.', 'The girl who', 'is my sister.', 'The girl who is singing is my sister.'),
 ('Ben did not finish his homework. He went out to play.', 'Although', '', 'Although Ben did not finish his homework, he went out to play.'),
]
COMP_TITLE = 'The New Neighbour'
COMP = [
 'When Hui Min heard that a new family had moved into the flat next door, she was very curious. She peeped through the window and saw a girl about her age carrying a box of books. The girl had short hair and wore a bright yellow T-shirt.',
 'The next morning, Hui Min saw the girl again at the lift. “Hello,” Hui Min said shyly. “I’m Hui Min. I live next door.” The girl smiled. “I’m Sara. We just moved here from Penang.”',
 'Sara told Hui Min that she would be joining Hui Min’s school the following week. She looked worried. “I don’t know anyone there,” she said softly. “What if nobody wants to be my friend?”',
 'Hui Min thought for a moment. “You can sit with me at recess,” she said. “I’ll introduce you to my friends.”',
 'On Sara’s first day, Hui Min waited for her at the school gate. She showed Sara the canteen, the library and the hall. At recess, they shared a plate of fried noodles with Hui Min’s friends, Dev and Lily. Sara told them funny stories about her old school, and soon everyone was laughing.',
 'After school, Sara gave Hui Min a small bookmark she had made. It had a drawing of two girls holding hands. “Thank you for being my first friend here,” Sara said.',
 'Hui Min smiled and put the bookmark inside her favourite book. She felt warm inside. She was glad she had said hello at the lift.',
]
TABLE73 = '''<table class="vocab" style="margin-left:11mm"><tr><th>What happened</th><th>How Hui Min felt</th><th>Evidence from the passage</th></tr>
<tr><td>She heard that a new family had moved in.</td><td>(a) ……………………</td><td>She peeped through the window.</td></tr>
<tr><td>Sara gave her a bookmark.</td><td>(b) ……………………</td><td>(c) …………………………………………<br>…………………………………………</td></tr></table>'''
TABLE74 = '''<table class="vocab" style="margin-left:11mm"><tr><th style="width:42%">Statement</th><th style="width:12%">True / False</th><th>Reason</th></tr>
<tr><td>(a) Sara and Hui Min go to the same school.</td><td></td><td style="height:14mm"></td></tr>
<tr><td>(b) Sara bought the bookmark from a shop.</td><td></td><td style="height:14mm"></td></tr></table>'''
OE = [
 dict(t='What did the new girl look like? Give <b>two</b> details. (paragraph 1)', m=2, l=3, topic='Comprehension: literal', slug=OEN, a='Any two: she was about Hui Min’s age; she had short hair; she wore a bright yellow T-shirt. (1 mark each)'),
 dict(t='What was the girl carrying when Hui Min first saw her?', m=1, l=1, topic='Comprehension: literal', slug=OEN, a='A box of books.'),
 dict(t='Which word in paragraph 2 shows that Hui Min felt a little nervous when she spoke to Sara?', m=1, l=1, topic='Comprehension: vocabulary in context', slug=OEN, a='shyly'),
 dict(t='Where did Sara’s family live before, and when would Sara join Hui Min’s school?', m=2, l=2, topic='Comprehension: literal', slug=OEN, a='In Penang (1); the following week (1).'),
 dict(t='Why was Sara worried? Give <b>two</b> reasons. (paragraph 3)', m=2, l=3, topic='Comprehension: literal', slug=OEN, a='She did not know anyone at the new school (1). She was afraid that nobody would want to be her friend (1).'),
 dict(t='Name <b>two</b> places that Hui Min showed Sara on her first day.', m=2, l=2, topic='Comprehension: literal', slug=OEN, a='Any two: the canteen, the library, the hall. (1 mark each)'),
 dict(t='Give <b>two</b> pieces of evidence that Sara got along well with Dev and Lily at recess.', m=2, l=3, topic='Comprehension: inference', slug=OEN, a='She told them funny stories (1); soon everyone was laughing (1). (Accept: they shared a plate of noodles.)'),
 dict(t='Complete the table below to show how Hui Min felt.' + TABLE73, m=3, l=0, topic='Comprehension: feelings and evidence', slug=OEN, a='(a) curious (1) (b) happy / glad (1) (c) She smiled / she felt warm inside. (1)'),
 dict(t='Decide whether each statement is true or false, and give a reason. (1 mark each: both the answer and the reason must be correct.)' + TABLE74, m=2, l=0, topic='Comprehension: true or false with reasons', slug=OEN, a='(a) True: Sara joined Hui Min’s school / Hui Min waited for her at the school gate. (b) False: she made it herself.'),
 dict(t='(a) What does “She felt warm inside” mean? [1]<br>(b) Why was Hui Min glad that she had said hello at the lift? [2]', m=3, l=4, topic='Comprehension: inference', slug=OEN, a='(a) She felt happy / pleased (1). (b) Saying hello led to her making a new friend (1) and helping Sara feel welcome at her new school (1).'),
]
SET = dict(slug='p3-english', stem='TTSG P3 English', name='English Language', exam='End-of-Year Practice', notes='p3-english', lvl='Primary 3', who='P3', tutorword='P3 English',
           fmtline='the two-paper English Language format (Writing; Language Use and Comprehension) used by many schools, at a Primary 3 level', full='Primary 3 English Language', short='Primary 3 English Language',
           nslug=N3, slugs=dict(sw=COMPO, cw=COMPO, ed=TEN, syn=SVA, cc=VCL),
           sw_topic='Situational writing: email to your grandmother about Play Day (one point needs your own idea)', cw_topic='Continuous writing: “a happy surprise”, with three pictures (at least 120 words)',
           sw=dict(poster=SW_POSTER, notes=SW_NOTES, task=SW_TASK, model=SW_MODEL, guide=SW_GUIDE), cw=CW, pic=pic,
           grammar=GRAMMAR, vocab=VOCAB, vcloze_text=VCLOZE_TEXT, vcloze=VCLOZE, vt1=VT1, vt2=VT2, vt=VT,
           gc_box=GC_BOX, gc_text=GC_TEXT, gc_ans=GC_ANS, ed=ED_TEXT, ed_ans=ED_ANS, cc_text=CC_TEXT, cc_ans=CC_ANS, syn=SYN,
           comp_title=COMP_TITLE, comp=COMP, oe=OE, minwords=120)
