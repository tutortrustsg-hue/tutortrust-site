# Primary 5 English Language end-of-year practice paper, in the PSLE-style format from 2025 (Paper 1 Writing 50 marks, Paper 2 Language Use and Comprehension 90 marks).
# All passages, pictures and questions are original, written by Tutor Trust SG.
import figs as F
N5 = 'p5-english:'
GRAM, SYN5, CLOZE, INF, COMPO, SWN = (N5 + s for s in ('grammar-tricky-rules', 'synthesis-transformation', 'cloze-passages', 'comprehension-inference', 'composition-show-dont-tell', 'situational-writing'))
def M(topic, slug, t, o, a, w=''):
    assert a in (1, 2, 3, 4) and len(o) == 4
    return dict(kind='mcq', topic=topic, slug=slug, t=t, o=o, a=a, w=w, marks=1)

# ---------------------------------------------------------------- Paper 1
SW_POSTER = F.poster(620, 330, '#eef9f3', [
    F.tx(310, 48, 'GREEN WEEK RECYCLING CHALLENGE', 30, '#15803d', weight=800),
    F.tx(310, 80, 'Which class can collect the most?', 18, '#111', weight=600, style='font-style="italic"'),
    F.tx(310, 114, 'Monday 3 to Friday 7 November · Collection point: the canteen', 17, '#111', weight=700),
    '<rect x="50" y="134" width="520" height="124" rx="10" fill="#fff" stroke="#15803d" stroke-width="1.5"/>',
    F.tx(70, 162, '1.  Bring clean paper, plastic bottles and drink cans.', 15, anchor='start'),
    F.tx(70, 190, '2.  Each class’s items are weighed at 2 pm every day.', 15, anchor='start'),
    F.tx(70, 218, '3.  The class that collects the most wins a class party!', 15, anchor='start'),
    F.tx(70, 246, '4.  All items go to Bright Recycling Pte Ltd on Friday.', 15, anchor='start'),
    F.tx(310, 292, 'Organised by the Environment Club · Questions? See Mr Ho (Science Room 2)', 13.5, '#333'),
], 150)
SW_NOTES = '''<h4>Your notes after the challenge</h4><ul>
<li>Our class, 5 Kindness, collected 86 kg and came second. 5 Courage won with 92 kg.</li>
<li>Problem: some pupils brought bottles that still had drinks in them, and the canteen floor became sticky.</li>
<li>What we did: put up a “Rinse first!” sign and placed a basin of water at the collection point.</li>
<li>Altogether, the school collected 640 kg of items.</li></ul>'''
SW_TASK = '''<p>Your school held a Green Week Recycling Challenge. Your form teacher, Mrs Rahman, was away on a course that week and has asked the class how it went. You are the class monitor.</p>
<p>Write an email to Mrs Rahman. Use the poster and your notes above. In your email, you should:</p>
<ul><li>tell her when the challenge was held and what pupils could bring,</li>
<li>tell her how your class did,</li>
<li>describe one problem and how it was solved,</li>
<li>tell her what happened to all the items collected, and</li>
<li><b>suggest one way the school could get more pupils to recycle</b> (this is your own idea and is not in the poster or notes).</li></ul>
<p>You are to write in complete sentences. Your answer will be marked for task fulfilment, and for language and organisation.</p>'''
SW_MODEL = '''<p><b>Subject:</b> How our class did in the Green Week Recycling Challenge</p><p>Dear Mrs Rahman,</p>
<p>I hope your course went well. I am writing to tell you about the Green Week Recycling Challenge, which was held from Monday, 3 November, to Friday, 7 November. Pupils could bring clean paper, plastic bottles and drink cans to the collection point in the canteen.</p>
<p>Our class did very well. We collected 86 kg of items and came in second. 5 Courage won the class party with 92 kg.</p>
<p>There was one problem. Some pupils brought bottles that still had drinks in them, so the canteen floor became sticky. We solved this by putting up a “Rinse first!” sign and placing a basin of water at the collection point.</p>
<p>Altogether, the school collected 640 kg of items. On Friday, everything was sent to Bright Recycling Pte Ltd.</p>
<p>I think the school could get more pupils to recycle by putting recycling bins in every classroom all year round, not just during Green Week.</p>
<p>Thank you, and we look forward to seeing you back in class.</p><p>Yours sincerely,<br>Daniel<br>Class monitor, 5 Kindness</p>'''
SW_GUIDE = '''<b>Task fulfilment:</b> all five points covered: (1) Monday 3 to Friday 7 November; clean paper, plastic bottles and drink cans; (2) 86 kg, second place (5 Courage won with 92 kg); (3) problem: bottles with drinks left in them made the floor sticky; solution: “Rinse first!” sign and a basin of water; (4) 640 kg collected and sent to Bright Recycling Pte Ltd on Friday; (5) a sensible idea of the pupil’s own. <b>Language and organisation:</b> polite, respectful tone for a teacher; clear paragraphs; correct past tense; a suitable subject line, greeting and closing.'''

def pic(kind):
    if kind == 'umbrella':
        b = ''.join(f'<line x1="{x}" y1="{y}" x2="{x - 6}" y2="{y + 14}" stroke="#60a5fa" stroke-width="2"/>' for x, y in ((20, 10), (60, 30), (200, 14), (220, 50), (30, 70), (210, 90)))
        b += ('<path d="M60 70 q60 -60 120 0 z" fill="#f43f5e" stroke="#111" stroke-width="2"/><line x1="120" y1="70" x2="120" y2="132" stroke="#111" stroke-width="3"/>'
              '<path d="M120 132 q0 10 -10 8" stroke="#111" stroke-width="3" fill="none"/><rect x="0" y="140" width="240" height="20" fill="#e5e7eb"/>')
    elif kind == 'oranges':
        b = ('<rect x="0" y="130" width="240" height="30" fill="#e5e7eb"/><path d="M40 130 l20 -60 h50 l20 60 z" fill="#fde68a" stroke="#111" stroke-width="2" transform="rotate(-20 85 100)"/>'
             + ''.join(f'<circle cx="{x}" cy="{y}" r="11" fill="#fb923c" stroke="#111" stroke-width="1.5"/>' for x, y in ((130, 128), (160, 132), (190, 126), (212, 134), (150, 112))))
    else:
        b = ('<rect x="0" y="40" width="240" height="40" fill="#e5e7eb"/><rect x="30" y="80" width="180" height="70" fill="#9ca3af" stroke="#111" stroke-width="2"/>'
             '<line x1="30" y1="80" x2="210" y2="80" stroke="#111" stroke-width="3"/>'
             '<ellipse cx="120" cy="128" rx="22" ry="16" fill="#f59e0b" stroke="#111" stroke-width="1.5"/><circle cx="120" cy="106" r="13" fill="#f59e0b" stroke="#111" stroke-width="1.5"/>'
             '<path d="M110 96 l3 -10 l5 8 M126 94 l3 -8 l3 10" fill="#f59e0b" stroke="#111" stroke-width="1.5"/><circle cx="115" cy="105" r="2"/><circle cx="125" cy="105" r="2"/>')
    return F.svg(240, 160, b, 52)
CW = dict(
    topic='Write a composition of at least 150 words about <b>a kind act</b>.',
    pics=[('umbrella', 'An umbrella in the rain'), ('oranges', 'A bag of oranges that has split'), ('kitten', 'A kitten in a drain')],
    note='The pictures are provided to help you think about your composition. Your composition should be based on the topic. You may use one or more of the pictures, or you may use ideas of your own. Consider the following points when you plan your composition:<ul><li>Who did the kind act, and for whom?</li><li>What happened as a result, and how did the people involved feel?</li></ul>',
    guide=['<b>Content (18 marks):</b> a clear situation where someone needs help; the kind act itself, told step by step; how it affected both people, and a short reflection. Stronger scripts show feelings through actions, speech and thoughts instead of only naming them (“my heart sank” rather than “I was sad”).',
           '<b>Ideas from the pictures:</b> (1) sharing an umbrella with an elderly neighbour caught in a storm; (2) helping a stranger pick up oranges that rolled across a busy path; (3) rescuing a kitten stuck in a drain and finding it a home.',
           '<b>Language (18 marks):</b> past tense used correctly throughout, varied sentence openings, a few well-chosen describing words, dialogue punctuated correctly, and a new paragraph for each stage of the story.'])

# ---------------------------------------------------------------- Paper 2, Booklet A
GRAMMAR = [
 M('Grammar: subject–verb agreement', GRAM, 'My sister, together with her friends, _______ going to the zoo tomorrow.', ['is', 'are', 'were', 'have'], 1, 'The subject is “my sister” (singular). “Together with her friends” does not change it: is.'),
 M('Grammar: question tags', GRAM, 'You have finished your homework, _______?', ['didn’t you', 'haven’t you', 'have you', 'don’t you'], 2, 'A positive statement with “have” takes a negative tag with “have”: haven’t you.'),
 M('Grammar: past continuous tense', GRAM, 'While I _______ my homework, the lights suddenly went out.', ['do', 'did', 'was doing', 'have done'], 3, 'A longer action in progress (was doing) is interrupted by a short one (went out).'),
 M('Grammar: relative pronouns', GRAM, 'The boy _______ won the spelling bee is my cousin.', ['which', 'whom', 'whose', 'who'], 4, '“Who” is used for a person who does the action (won).'),
 M('Grammar: quantifiers', GRAM, 'There are only _______ biscuits left in the tin, so we must share them.', ['a little', 'a few', 'much', 'little'], 2, '“Biscuits” can be counted, and there are some left: a few.'),
 M('Grammar: subject–verb agreement', GRAM, 'Neither of the boys _______ his water bottle today.', ['has brought', 'have brought', 'are bringing', 'bring'], 1, '“Neither of” takes a singular verb, and “his” confirms it: has brought.'),
 M('Grammar: prepositions', GRAM, 'Siti is very good _______ drawing cartoons.', ['in', 'on', 'at', 'with'], 3, 'The fixed phrase is “good at”.'),
 M('Grammar: connectors', GRAM, '_______ it was raining heavily, the football match continued.', ['Because', 'Although', 'Unless', 'Since'], 2, 'The match continuing is unexpected after heavy rain, so use a contrast word: Although.'),
 M('Grammar: passive voice', GRAM, 'The birthday cake was baked _______ my grandmother.', ['from', 'with', 'by', 'for'], 3, 'In the passive voice, the person who does the action comes after “by”.'),
 M('Grammar: reported speech', GRAM, 'Mother told us that she _______ very tired after work.', ['is', 'was', 'are', 'be'], 2, '“Told” is in the past, so the reported verb moves back: was.'),
]
VOCAB = [
 M('Vocabulary', INF, 'The puppy was so _______ that it chewed my slippers and knocked over a plant.', ['mischievous', 'generous', 'obedient', 'timid'], 1, '“Mischievous” means naughty in a playful way, which matches chewing slippers.'),
 M('Vocabulary', INF, 'The children _______ the steps carefully because they were wet and slippery.', ['raced down', 'descended', 'leapt over', 'tumbled down'], 2, '“Descended” means went down. The other options do not fit “carefully”.'),
 M('Vocabulary', INF, 'After losing the final, the team returned home feeling _______.', ['triumphant', 'delighted', 'curious', 'dejected'], 4, '“Dejected” means sad and disappointed.'),
 M('Vocabulary', INF, 'Please _______ the noise. The baby is sleeping.', ['reduce', 'increase', 'repeat', 'produce'], 1, 'To make the noise smaller: reduce.'),
 M('Vocabulary', INF, 'The library is a _______ place where you can read without being disturbed.', ['crowded', 'tranquil', 'chaotic', 'noisy'], 2, '“Tranquil” means calm and quiet.'),
]
VCLOZE_TEXT = ('My grandfather has kept his old bicycle for more than forty years. Although the paint has <b>(16)</b> _______ and the seat is torn, he refuses to <b>(17)</b> _______ it. Every Sunday, he <b>(18)</b> _______ the chain with oil and pumps up the tyres. He says the bicycle brings back <b>(19)</b> _______ of his younger days, when he rode it to work every morning. Last week, he <b>(20)</b> _______ to teach me how to ride it.')
VCLOZE = [
 M('Vocabulary cloze', CLOZE, '(16)', ['flowed', 'faded', 'folded', 'fainted'], 2, 'Old paint loses its colour: faded.'),
 M('Vocabulary cloze', CLOZE, '(17)', ['discard', 'display', 'discover', 'deliver'], 1, '“Refuses to discard it” means he will not throw it away.'),
 M('Vocabulary cloze', CLOZE, '(18)', ['decorates', 'separates', 'lubricates', 'celebrates'], 3, 'Putting oil on a chain so it moves smoothly: lubricates.'),
 M('Vocabulary cloze', CLOZE, '(19)', ['rewards', 'reasons', 'records', 'memories'], 4, '“Brings back memories” is a fixed phrase.'),
 M('Vocabulary cloze', CLOZE, '(20)', ['offered', 'refused', 'ordered', 'forgot'], 1, 'He kindly said he would teach me: offered.'),
]
VT1 = F.poster(640, 450, '#eef6ff', [
    F.tx(320, 46, 'LAKESIDE KAYAK FUN DAY', 32, '#1d4ed8', weight=800),
    F.tx(320, 74, 'Saturday, 14 June · 8 am to 12 noon · Lakeside Water Sports Centre', 16, '#111', weight=700),
    '<rect x="30" y="92" width="580" height="210" rx="10" fill="#fff" stroke="#1d4ed8" stroke-width="1.5"/>',
    F.tx(50, 120, 'Activity', 15, anchor='start', weight=800), F.tx(255, 120, 'Ages', 15, anchor='start', weight=800), F.tx(345, 120, 'Time', 15, anchor='start', weight=800), F.tx(510, 120, 'Price', 15, anchor='start', weight=800),
    '<line x1="40" y1="130" x2="600" y2="130" stroke="#1d4ed8"/>',
    F.tx(50, 160, 'Kayak Taster (30 min)', 15, anchor='start'), F.tx(255, 160, '8 and up', 15, anchor='start'), F.tx(345, 160, '8 am, 9 am or 10 am', 15, anchor='start'), F.tx(510, 160, '$10', 15, anchor='start'),
    F.tx(50, 200, 'Paddle Race', 15, anchor='start'), F.tx(255, 200, '10 to 14', 15, anchor='start'), F.tx(345, 200, '11 am', 15, anchor='start'), F.tx(510, 200, '$5', 15, anchor='start'),
    F.tx(50, 240, 'Raft Building', 15, anchor='start'), F.tx(255, 240, '6 and up', 15, anchor='start'), F.tx(345, 240, 'all morning', 15, anchor='start'), F.tx(510, 240, 'FREE', 15, anchor='start', weight=700),
    F.tx(50, 280, 'Water Safety Talk', 15, anchor='start'), F.tx(255, 280, 'all', 15, anchor='start'), F.tx(345, 280, '8.30 am', 15, anchor='start'), F.tx(510, 280, 'FREE', 15, anchor='start', weight=700),
    F.tx(320, 336, 'Kayak Taster: $2 off with a student card!', 16, '#b45309', weight=800),
    F.tx(320, 366, 'Children under 12 must have an adult with them on the water.', 14.5, weight=700),
    F.tx(320, 392, 'If there is lightning, all water activities will stop.', 14.5),
    F.tx(320, 428, 'Make a splash with the whole family this June!', 17, '#1d4ed8', weight=700, style='font-style="italic"'),
], 150)
VT2 = '''<div class="stim" style="font-size:10.4pt"><h4>Text 2</h4>
<p style="margin:0 0 2mm"><b>From:</b> Farid &nbsp;&nbsp;<b>To:</b> Hana</p>
<p style="margin:0 0 2mm">Hi Hana! My mum says she can take us to the Kayak Fun Day. She will join us on the water too, so you don’t have to worry about the age rule. 😊</p>
<p style="margin:0 0 2mm">The bad news is that we must leave by 10.15 am because of Grandma’s birthday lunch. I’ll bring my student card, but you left yours in school, right? Mum says she will pay for both of us.</p>
<p style="margin:0">Farid (12, the better paddler 😜)</p></div>'''
STRAT = INF
VT = [
 M('Visual text: purpose', STRAT, 'What is the main purpose of Text 1?', ['to explain how to build a raft', 'to report on a race that has ended', 'to encourage families to take part in the event', 'to warn people about lightning'], 3, 'It gives the date, activities and prices, and ends with “Make a splash with the whole family”.'),
 M('Visual text: using both texts', STRAT, 'Which activity will Farid and Hana NOT be able to join?', ['Paddle Race', 'Raft Building', 'Kayak Taster', 'Water Safety Talk'], 1, 'They must leave by 10.15 am, and the Paddle Race starts at 11 am.'),
 M('Visual text: using both texts', STRAT, 'What is the latest Kayak Taster session they can join?', ['8 am', '10 am', '8.30 am', '9 am'], 4, 'The 10 am session ends at 10.30 am, after they must leave. The 9 am session ends at 9.30 am.'),
 M('Visual text: using both texts', STRAT, 'How much will Farid’s mother pay for both children’s Kayak Taster places?', ['$20', '$18', '$16', '$10'], 2, 'Farid has his student card ($8); Hana does not ($10): $8 + $10 = $18.'),
 M('Visual text: using both texts', STRAT, 'Why is it important that Farid’s mother goes on the water with them?', ['Farid cannot swim.', 'Hana is under 12.', 'The kayaks are for adults only.', 'It might rain.'], 2, 'Farid tells Hana she does not have to worry about the age rule because his mum will be on the water, so Hana must be under 12. Text 1 says children under 12 must have an adult with them on the water.'),
]

# ---------------------------------------------------------------- Paper 2, Booklet B
GC_BOX = ['as', 'at', 'because', 'before', 'into', 'its', 'than', 'that', 'those', 'what', 'which', 'while', 'who', 'whom', 'with']
GC_TEXT = ('Last week, our class went on a three-day camp. On the first morning, we were put <b>(26)</b> ______ groups of six. My group had to build a shelter <b>(27)</b> ______ only branches, rope and a plastic sheet. We had never done anything like this <b>(28)</b> ______, so it took us a long time. Just <b>(29)</b> ______ we finished, it started to pour. We crawled into our shelter and stayed dry <b>(30)</b> ______ the other groups ran for cover. Our teacher, Mr Lee, <b>(31)</b> ______ had been watching us, said that we had built the best shelter in the camp. That night, we were so tired <b>(32)</b> ______ we fell asleep at once. By the last day, I had made friends with classmates to <b>(33)</b> ______ I had hardly spoken before. I did not want to go home <b>(34)</b> ______ it had been the best week of the year. I hope our next camp will be even longer <b>(35)</b> ______ this one!')
GC_ANS = ['into', 'with', 'before', 'as', 'while', 'who', 'that', 'whom', 'because', 'than']
ED_TEXT = [
 ('Last Saturday, my mother and I decided to bake cookies for my grandmother’s birthday. First, we', '', ''),
 ('', 'mesured', 'the flour, sugar and butter carefully. My mother'),
 ('', 'teached', 'me how to mix the butter and sugar until they were light and fluffy. Then, I'),
 ('', 'crack', 'two eggs into the bowl. Some of the shell fell in, so I had to pick the'),
 ('', 'peices', 'out with a spoon. While the cookies were'),
 ('', 'bake', 'in the oven, the whole kitchen smelled'),
 ('', 'wonderfull', 'and sweet. When they were ready, we waited for them to cool and then'),
 ('', 'decorate', 'them with icing. Grandma was so'),
 ('', 'greatful', 'that she hugged us both. She said they were the'),
 ('', 'bestest', 'cookies she had ever eaten. I'),
 ('', 'definately', 'want to bake with my mother again.'),
]
ED_ANS = [('mesured', 'measured', 'spelling'), ('teached', 'taught', 'grammar'), ('crack', 'cracked', 'grammar'), ('peices', 'pieces', 'spelling'), ('bake', 'baking', 'grammar'),
          ('wonderfull', 'wonderful', 'spelling'), ('decorate', 'decorated', 'grammar'), ('greatful', 'grateful', 'spelling'), ('bestest', 'best', 'grammar'), ('definately', 'definitely', 'spelling')]
CC_TEXT = ('Smooth-coated otters have become a familiar sight in Singapore. Forty years ago, however, they were rarely <b>(46)</b> ______ here. Many of our rivers were so polluted <b>(47)</b> ______ there were hardly any fish for them to eat. After the rivers were cleaned up, the otters slowly <b>(48)</b> ______ back. Today, families of otters can be seen in places <b>(49)</b> ______ as Gardens by the Bay and Marina Bay.<br><br>'
           'Otters live in groups called romps. Each romp is <b>(50)</b> ______ by a pair of parents, and the young otters stay with the family <b>(51)</b> ______ they are old enough to look after <b>(52)</b> ______. Otters are excellent swimmers. They can close their ears and noses <b>(53)</b> ______ they dive underwater to catch fish.<br><br>'
           'Although otters look cute, people should not go too <b>(54)</b> ______ to them. Otters may <b>(55)</b> ______ if they feel that their babies are in danger. It is also important not to feed <b>(56)</b> ______, as human food can make them sick. If we keep a safe distance and <b>(57)</b> ______ them in peace, these playful animals will <b>(58)</b> ______ to share our city with us <b>(59)</b> ______ many years to <b>(60)</b> ______.')
CC_ANS = ['seen / found', 'that', 'came / moved / swam', 'such', 'led / headed', 'until / till', 'themselves', 'when / as / before', 'close / near', 'attack / bite', 'them', 'leave', 'continue / be able', 'for', 'come']
SYN = [
 ('Mary was ill. She still went to school.', 'Although', '', 'Although Mary was ill, she still went to school.'),
 ('The box was very heavy. Tom could not lift it.', 'The box was too', '', 'The box was too heavy for Tom to lift.'),
 ('“I will help you with your project,” Ali said to me.', 'Ali told me that', '', 'Ali told me that he would help me with my project.'),
 ('The cat is sleeping on the sofa. It is black.', 'The cat which', 'is black.', 'The cat which is sleeping on the sofa is black.'),
 ('Jane did not study hard. She failed the test.', 'If Jane had', '', 'If Jane had studied hard, she would not have failed the test. <i>(Accept: … she would have passed the test.)</i>'),
]
COMP_TITLE = 'Grandma’s Kuih Stall'
COMP = [
 'Every Saturday morning, Aisyah’s grandmother, Nenek, sold kuih at a small stall outside the market. Her ondeh-ondeh and kuih lapis were so popular that by ten o’clock, the trays were usually empty. Aisyah loved helping her. She would arrange the colourful cakes neatly on the trays and greet the regular customers by name.',
 'One Friday evening, Nenek slipped in the kitchen and hurt her wrist. The doctor told her to rest it for two weeks. “Who will make the kuih?” Nenek asked, her forehead creased with worry. “My customers will be waiting.”',
 'Aisyah thought for a moment. “I’ll do it,” she said. “You can tell me what to do, and Hakim can help me.” Her older brother, Hakim, groaned. He had planned to play football with his friends the next morning. However, when he saw Nenek’s anxious face, he agreed.',
 'That night, the two of them worked in the kitchen until almost midnight while Nenek sat on a stool and gave instructions. The first batch of ondeh-ondeh burst open in the pot, and the gula melaka leaked out. Hakim wanted to give up, but Aisyah insisted that they try again. By the third batch, the little green balls came out round and perfect.',
 'The next morning, they set up the stall at seven o’clock. At first, things went well. Then, at about nine, a long queue formed. Aisyah, who was in charge of the money, became flustered. She gave one customer too much change and another too little. The second customer, a tall man in a hurry, frowned at her impatiently.',
 'Just then, Mrs Chong, who ran the fruit stall next door, came over. “Write the prices on a piece of cardboard,” she suggested, “and keep the coins in separate containers.” Aisyah did as she was told. Soon, the queue was moving smoothly again.',
 'By half past ten, every piece of kuih had been sold. Aisyah counted the money twice. There was eighty-five dollars, only five dollars less than what Nenek usually made.',
 'When they got home, Aisyah handed the money to Nenek and told her about the mistakes she had made. She expected her grandmother to be disappointed. Instead, Nenek laughed and pulled her close with her good arm.',
 '“On my first day, I sold only half my kuih and dropped a whole tray on the floor,” Nenek said. “You did far better than I did.”',
 'Hakim, who had complained the night before, asked if they could run the stall again the following Saturday. Aisyah looked at him in surprise. Then she smiled. She had a feeling that he had enjoyed it more than he would ever admit.',
]
TABLE72 = '''<table class="vocab" style="margin-left:11mm"><tr><th>What happened</th><th>How Aisyah felt</th><th>Evidence from the passage</th></tr>
<tr><td>She told Nenek about her mistakes.</td><td>(a) ……………………</td><td>She expected her grandmother to be disappointed.</td></tr>
<tr><td>Hakim asked to run the stall again.</td><td>(b) ……………………</td><td>(c) …………………………………………<br>…………………………………………</td></tr></table>'''
TABLE73 = '''<table class="vocab" style="margin-left:11mm"><tr><th style="width:42%">Statement</th><th style="width:12%">True / False</th><th>Reason</th></tr>
<tr><td>(a) Mrs Chong was one of Nenek’s customers.</td><td></td><td style="height:14mm"></td></tr>
<tr><td>(b) The children made less money than Nenek usually did.</td><td></td><td style="height:14mm"></td></tr></table>'''
OE = [
 dict(t='Give <b>two</b> things Aisyah did when she helped at the stall. (paragraph 1)', m=2, l=3, topic='Comprehension: literal', slug=INF, a='She arranged the cakes neatly on the trays (1). She greeted the regular customers by name (1).'),
 dict(t='Why was Nenek worried after she hurt her wrist? Give <b>two</b> reasons.', m=2, l=3, topic='Comprehension: literal', slug=INF, a='She could not make the kuih (because she had to rest her wrist for two weeks) (1). Her customers would be waiting for her / she did not want to disappoint them (1).'),
 dict(t='Why did Hakim groan when Aisyah said he could help? (paragraph 3)', m=1, l=2, topic='Comprehension: inference', slug=INF, a='He had planned to play football with his friends the next morning.'),
 dict(t='What made Hakim agree to help, and what does this tell you about him?', m=2, l=3, topic='Comprehension: inference', slug=INF, a='He saw Nenek’s anxious / worried face (1). It shows that he cares about his grandmother / is kind, even though he did not want to help at first (1).'),
 dict(t='Give <b>two</b> pieces of evidence from paragraph 4 which show that making the kuih was not easy.', m=2, l=3, topic='Comprehension: inference', slug=INF, a='Any two: they worked until almost midnight; the first batch burst open in the pot / the gula melaka leaked out; Hakim wanted to give up; it was only by the third batch that the kuih came out right. (1 mark each)'),
 dict(t='Which word in paragraph 5 shows that Aisyah was nervous and confused?', m=1, l=1, topic='Comprehension: vocabulary in context', slug=INF, a='flustered'),
 dict(t='Complete the table below to show how Aisyah felt.' + TABLE72, m=3, l=0, topic='Comprehension: feelings and evidence', slug=INF, a='(a) worried / nervous / anxious (1) (b) surprised (1) (c) She looked at him in surprise. (1)'),
 dict(t='Based on paragraphs 6 and 7, decide whether each statement is true or false, and give a reason. (1 mark each: both the answer and the reason must be correct.)' + TABLE73, m=2, l=0, topic='Comprehension: true or false with reasons', slug=INF, a='(a) False: she ran the fruit stall next door. (b) True: they made eighty-five dollars, five dollars less than what Nenek usually made.'),
 dict(t='Why do you think Nenek told Aisyah about her own first day at the stall?', m=2, l=3, topic='Comprehension: inference', slug=INF, a='To comfort Aisyah / to show she was not disappointed (1); to show that everyone makes mistakes at the start, so Aisyah had done well (1).'),
 dict(t='(a) Which word in paragraph 10 tells you that Hakim had not been happy about helping the night before? [1]<br>(b) What does “more than he would ever admit” suggest about Hakim? [2]', m=3, l=5, topic='Comprehension: inference', slug=INF, a='(a) complained (1). (b) He enjoyed running the stall (1) but would not say so, because he had complained about it before / he was too proud to admit it (1).'),
]
SET = dict(slug='p5-english', stem='TTSG P5 English', name='English Language', exam='End-of-Year Practice', notes='p5-english', lvl='Primary 5', who='P5', tutorword='P5 English',
           fmtline='the PSLE-style English Language format (from 2025) used by many schools for Primary 5 end-of-year exams', full='Primary 5 English Language', short='Primary 5 English Language',
           nslug=N5, slugs=dict(sw=SWN, cw=COMPO, ed=GRAM, syn=SYN5),
           sw_topic='Situational writing: email to your form teacher about a Recycling Challenge (one point needs your own idea)', cw_topic='Continuous writing: “a kind act”, with three pictures (at least 150 words)',
           sw=dict(poster=SW_POSTER, notes=SW_NOTES, task=SW_TASK, model=SW_MODEL, guide=SW_GUIDE), cw=CW, pic=pic,
           grammar=GRAMMAR, vocab=VOCAB, vcloze_text=VCLOZE_TEXT, vcloze=VCLOZE, vt1=VT1, vt2=VT2, vt=VT,
           gc_box=GC_BOX, gc_text=GC_TEXT, gc_ans=GC_ANS, ed=ED_TEXT, ed_ans=ED_ANS, cc_text=CC_TEXT, cc_ans=CC_ANS, syn=SYN,
           comp_title=COMP_TITLE, comp=COMP, oe=OE)
