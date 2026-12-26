# Primary 4 English Language end-of-year practice paper, in the two-paper format used by many schools (Paper 1 Writing 50 marks, Paper 2 Language Use and Comprehension 90 marks).
# All passages, pictures and questions are original, written by Tutor Trust SG.
import figs as F
N4 = 'p4-english:'
GRAM, VOC, ED, COMP, COMPO = (N4 + s for s in ('grammar-tenses-agreement', 'vocabulary-word-forms', 'editing-spelling-grammar', 'comprehension-open-ended', 'composition-planning'))
def M(topic, slug, t, o, a, w=''):
    assert a in (1, 2, 3, 4) and len(o) == 4
    return dict(kind='mcq', topic=topic, slug=slug, t=t, o=o, a=a, w=w, marks=1)

SW_POSTER = F.poster(620, 320, '#fff7ed', [
    F.tx(310, 48, '4 HOPE READING CORNER', 32, '#c2410c', weight=800),
    F.tx(310, 80, 'Opens Monday, 6 October · Back of our classroom', 17, '#111', weight=700),
    '<rect x="50" y="100" width="520" height="130" rx="10" fill="#fff" stroke="#c2410c" stroke-width="1.5"/>',
    F.tx(70, 130, '1.  Borrow one book at a time.', 15.5, anchor='start'),
    F.tx(70, 160, '2.  Write your name and the date in the record book.', 15.5, anchor='start'),
    F.tx(70, 190, '3.  Return the book within one week.', 15.5, anchor='start'),
    F.tx(70, 220, '4.  Donate a book and get a free bookmark!', 15.5, anchor='start', weight=700),
    F.tx(310, 280, 'Book monitors: Wei Ming and Aisha', 14, '#333'),
], 150)
SW_NOTES = '''<h4>Your notes</h4><ul>
<li>We now have 40 books. The most popular one is “The Runaway Kite”.</li>
<li>Problem: in the first week, many books were not returned on time.</li>
<li>What we did: made a reminder chart on the notice board, and the book monitors remind pupils every Friday.</li></ul>'''
SW_TASK = '''<p>Your class has started a Reading Corner. Your classmate, Priya, was away on a family holiday when it opened, and she will be back next week.</p>
<p>Write an email to Priya. Use the poster and your notes above. In your email, you should:</p>
<ul><li>tell her when the Reading Corner opened and where it is,</li>
<li>explain how pupils can borrow a book,</li>
<li>describe one problem and how the class solved it,</li>
<li>tell her how she can get a free bookmark, and</li>
<li><b>suggest one kind of book she could bring for the Reading Corner, and say why</b> (this is your own idea).</li></ul>
<p>You are to write in complete sentences. Your answer will be marked for task fulfilment, and for language and organisation.</p>'''
SW_MODEL = '''<p><b>Subject:</b> Our new Reading Corner!</p><p>Dear Priya,</p>
<p>I hope you are enjoying your holiday! I want to tell you about our class Reading Corner. It opened on Monday, 6 October, and it is at the back of our classroom.</p>
<p>To borrow a book, you just choose one book and write your name and the date in the record book. You can borrow only one book at a time, and you must return it within one week.</p>
<p>In the first week, many books were not returned on time. To solve this, we made a reminder chart on the notice board, and Wei Ming and Aisha, our book monitors, now remind everyone every Friday.</p>
<p>If you donate a book, you will get a free bookmark. I think you could bring a comic book about science, because many of our classmates love comics and they could learn something too.</p>
<p>See you next week!</p><p>Your friend,<br>Rachel</p>'''
SW_GUIDE = '''<b>Task fulfilment:</b> all five points: (1) opened Monday 6 October, at the back of the classroom; (2) borrow one book at a time, write name and date in the record book, return within one week; (3) problem: books not returned on time; solution: reminder chart and Friday reminders by the book monitors; (4) donate a book to get a free bookmark; (5) a suggested kind of book with a reason. <b>Language and organisation:</b> friendly tone for a classmate, paragraphs, correct tenses, a subject line, greeting and closing.'''

def pic(kind):
    if kind == 'bag':
        b = ('<rect x="20" y="110" width="200" height="16" fill="#6b7280"/><rect x="30" y="40" width="180" height="70" rx="8" fill="#3b82f6" stroke="#111" stroke-width="2"/>'
             '<rect x="78" y="56" width="84" height="50" rx="8" fill="#60a5fa" stroke="#111" stroke-width="2"/><path d="M95 40 q25 -26 50 0" stroke="#111" stroke-width="3" fill="none"/><text x="120" y="150" font-size="12" text-anchor="middle">bus seat</text>')
    elif kind == 'dog':
        b = ('<rect x="0" y="130" width="240" height="30" fill="#bbf7d0"/><ellipse cx="120" cy="100" rx="50" ry="24" fill="#d6a76b" stroke="#111" stroke-width="2"/>'
             '<circle cx="170" cy="74" r="18" fill="#d6a76b" stroke="#111" stroke-width="2"/><path d="M160 60 l-6 -16 l14 8 z" fill="#a16207" stroke="#111"/><circle cx="176" cy="70" r="2.5"/>'
             '<rect x="150" y="86" width="20" height="6" fill="#dc2626"/>'
             + ''.join(f'<line x1="{x}" y1="118" x2="{x}" y2="140" stroke="#111" stroke-width="5"/>' for x in (90, 105, 140, 155)) + '<path d="M70 96 q-20 -10 -16 -30" stroke="#111" stroke-width="4" fill="none"/>')
    else:
        b = ('<rect x="0" y="0" width="240" height="160" fill="#f8fafc"/><circle cx="90" cy="70" r="22" fill="none" stroke="#111" stroke-width="3"/>'
             '<rect x="108" y="64" width="80" height="10" fill="#facc15" stroke="#111" stroke-width="1.5"/><rect x="170" y="74" width="8" height="12" fill="#facc15" stroke="#111"/><rect x="150" y="74" width="8" height="8" fill="#facc15" stroke="#111"/>'
             '<rect x="60" y="100" width="30" height="40" rx="4" fill="#9ca3af" stroke="#111"/><text x="140" y="130" font-size="12" text-anchor="middle">under a sofa?</text>')
    return F.svg(240, 160, b, 52)
CW = dict(
    topic='Write a composition of at least 150 words about <b>something that was lost</b>.',
    pics=[('bag', 'A bag left on a bus seat'), ('dog', 'A dog with a red collar'), ('keys', 'A set of keys')],
    note='The pictures are provided to help you think about your composition. Your composition should be based on the topic. You may use one or more of the pictures, or you may use ideas of your own. Consider the following points when you plan your composition:<ul><li>What was lost, and how was it lost?</li><li>What happened in the end, and what was learnt?</li></ul>',
    guide=['<b>Content (18 marks):</b> a clear beginning (what was lost and how), a search or problem with some suspense, a satisfying ending, and a short lesson learnt. Stronger scripts describe feelings through actions (“my hands shook as I searched my bag”).',
           '<b>Ideas from the pictures:</b> (1) leaving a school bag on the bus and getting it back from the bus interchange; (2) a pet dog that ran away and was found by a neighbour; (3) losing the house keys and being locked out until a parent came home.',
           '<b>Language (18 marks):</b> correct past tense, correct punctuation of speech, some describing words and varied sentence openings, and paragraphs.'])

GRAMMAR = [
 M('Grammar: subject–verb agreement', GRAM, 'The children _______ playing in the field when it started to rain.', ['was', 'were', 'is', 'are'], 2, '“Children” is plural and the action was in the past: were.'),
 M('Grammar: articles', GRAM, 'Mother bought _______ umbrella for me.', ['a', 'the', 'an', 'some'], 3, '“Umbrella” begins with a vowel sound: an.'),
 M('Grammar: simple present tense', GRAM, 'He _______ his teeth every morning.', ['brush', 'brushes', 'brushing', 'have brushed'], 2, '“Every morning” is a habit; “he” takes -es: brushes.'),
 M('Grammar: quantifiers', GRAM, 'There are _______ apples in the basket.', ['much', 'a little', 'many', 'little'], 3, 'Apples can be counted: many.'),
 M('Grammar: comparatives', GRAM, 'Ali is _______ than his brother.', ['tallest', 'more tall', 'tall', 'taller'], 4, 'Comparing two people with “than”: taller.'),
 M('Grammar: subject–verb agreement', GRAM, 'Neither Tom nor Sam _______ the answer.', ['knows', 'know', 'are knowing', 'have known'], 1, 'With “neither … nor”, the verb agrees with the nearer subject, Sam (singular): knows.'),
 M('Grammar: prepositions', GRAM, 'The cat hid _______ the sofa and the wall.', ['under', 'among', 'between', 'on'], 3, '“Between” is used for two things.'),
 M('Grammar: connectors', GRAM, 'I will call you _______ I reach home.', ['although', 'as soon as', 'because', 'unless'], 2, '“As soon as” means immediately when.'),
 M('Grammar: simple past tense', GRAM, 'Yesterday, we _______ to the zoo.', ['went', 'go', 'goes', 'gone'], 1, '“Yesterday” shows the past: went.'),
 M('Grammar: pronouns', GRAM, 'This bag is _______.', ['my', 'me', 'I', 'mine'], 4, '“Mine” stands alone to show the bag belongs to me.'),
]
VOCAB = [
 M('Vocabulary', VOC, 'The old man walked _______ with the help of a walking stick.', ['slowly', 'rudely', 'loudly', 'quickly'], 1, 'Someone using a walking stick would walk slowly.'),
 M('Vocabulary', VOC, 'The baby was _______ by the loud thunder.', ['amused', 'frightened', 'praised', 'bored'], 2, 'Loud thunder would scare a baby: frightened.'),
 M('Vocabulary', VOC, 'Please _______ your toys after playing with them.', ['put on', 'put off', 'put away', 'put up'], 3, '“Put away” means to keep things in their proper place.'),
 M('Vocabulary', VOC, 'The hungry boy _______ his lunch in five minutes.', ['nibbled', 'sniffed', 'ignored', 'devoured'], 4, '“Devoured” means ate quickly and hungrily.'),
 M('Vocabulary', VOC, 'The garden looked _______ after the gardener trimmed the plants.', ['untidy', 'neat', 'dirty', 'empty'], 2, 'Trimmed plants make the garden tidy: neat.'),
]
VCLOZE_TEXT = ('Our class has a pet hamster named Coco. Every morning, the class monitor <b>(16)</b> _______ it with seeds and fresh vegetables. Coco is very <b>(17)</b> _______ at night and runs on its wheel for hours. Last week, Coco <b>(18)</b> _______ from its cage. We <b>(19)</b> _______ the whole classroom and finally found it hiding in our teacher’s drawer. Now, we always <b>(20)</b> _______ that the cage door is locked.')
VCLOZE = [
 M('Vocabulary cloze', VOC, '(16)', ['fetches', 'feeds', 'fights', 'fills'], 2, 'The monitor gives Coco food: feeds.'),
 M('Vocabulary cloze', VOC, '(17)', ['active', 'angry', 'absent', 'awful'], 1, 'Running on its wheel for hours means it is active.'),
 M('Vocabulary cloze', VOC, '(18)', ['invited', 'excused', 'escaped', 'expected'], 3, 'Coco got out of its cage: escaped.'),
 M('Vocabulary cloze', VOC, '(19)', ['scolded', 'screamed', 'scattered', 'searched'], 4, 'They looked everywhere: searched.'),
 M('Vocabulary cloze', VOC, '(20)', ['check', 'choose', 'chase', 'cheer'], 1, 'They make sure the door is locked: check.'),
]
VT1 = F.poster(640, 440, '#f0fdf4', [
    F.tx(320, 46, 'SUNNY MEADOW FARM', 34, '#15803d', weight=800),
    F.tx(320, 74, 'School Holiday Fun! · Open Tuesday to Sunday, 9 am to 5 pm (closed on Mondays)', 14.5, '#111', weight=700),
    '<rect x="30" y="92" width="580" height="200" rx="10" fill="#fff" stroke="#15803d" stroke-width="1.5"/>',
    F.tx(50, 120, 'Activity', 15, anchor='start', weight=800), F.tx(250, 120, 'Who', 15, anchor='start', weight=800), F.tx(360, 120, 'When', 15, anchor='start', weight=800), F.tx(520, 120, 'Price', 15, anchor='start', weight=800),
    '<line x1="40" y1="130" x2="600" y2="130" stroke="#15803d"/>',
    F.tx(50, 160, 'Pony Ride', 15, anchor='start'), F.tx(250, 160, 'ages 4 to 10', 15, anchor='start'), F.tx(360, 160, 'all day', 15, anchor='start'), F.tx(520, 160, '$6', 15, anchor='start'),
    F.tx(50, 196, 'Feed the Goats', 15, anchor='start'), F.tx(250, 196, 'all ages', 15, anchor='start'), F.tx(360, 196, 'all day', 15, anchor='start'), F.tx(520, 196, '$3 a cup', 15, anchor='start'),
    F.tx(50, 232, 'Strawberry Picking', 15, anchor='start'), F.tx(250, 232, 'all ages', 15, anchor='start'), F.tx(360, 232, '10 am to 12 noon', 15, anchor='start'), F.tx(520, 232, '$10', 15, anchor='start'),
    F.tx(50, 268, 'Tractor Ride', 15, anchor='start'), F.tx(250, 268, 'all ages', 15, anchor='start'), F.tx(360, 268, 'every hour from 10 am', 15, anchor='start'), F.tx(520, 268, 'FREE', 15, anchor='start', weight=700),
    F.tx(320, 326, 'Entry: Adults $8 · Children $5 · Children aged 3 and below FREE', 16, '#b45309', weight=800),
    F.tx(320, 360, 'Remember to bring a hat and a water bottle!', 15),
    F.tx(320, 410, 'Come and meet our friendly animals!', 18, '#15803d', weight=700, style='font-style="italic"'),
], 150)
VT2 = '''<div class="stim" style="font-size:10.4pt"><h4>Text 2</h4>
<p style="margin:0 0 2mm"><b>From:</b> Wen Jie &nbsp;&nbsp;<b>To:</b> Kai</p>
<p style="margin:0 0 2mm">Hi Kai! My family is going to Sunny Meadow Farm this Saturday: my parents, my brother Ben (7), my sister Mei (3) and me. I’m 11, so I’m too old for one of the activities, but Ben is really excited about it.</p>
<p style="margin:0">We can only reach the farm at 12.30 pm, after my swimming lesson. Mum says the first thing we will do is take a tractor ride. Want to come along? 🚜</p></div>'''
VT = [
 M('Visual text: purpose', COMP, 'What is the main purpose of Text 1?', ['to explain how to look after goats', 'to describe a holiday that has ended', 'to sell strawberries', 'to attract visitors to the farm'], 4, 'It lists activities, prices and opening hours and ends with an invitation to come.'),
 M('Visual text: using both texts', COMP, 'Why will Wen Jie’s family miss the Strawberry Picking?', ['It is too expensive.', 'They will arrive after it has ended.', 'Mei is too young.', 'The farm is closed on Saturdays.'], 2, 'Strawberry Picking ends at 12 noon, and they arrive at 12.30 pm.'),
 M('Visual text: using both texts', COMP, 'Who in Wen Jie’s family can go on the Pony Ride?', ['Wen Jie', 'Ben', 'Mei', 'Wen Jie’s father'], 2, 'The Pony Ride is for ages 4 to 10. Ben is 7; Mei is 3 and Wen Jie is 11.'),
 M('Visual text: using both texts', COMP, 'How much will the family pay for entry?', ['$31', '$36', '$26', '$21'], 3, 'Two adults: $16. Wen Jie and Ben: $10. Mei (3) is free. $16 + $10 = $26.'),
 M('Visual text: using both texts', COMP, 'At what time will the family most likely take their first tractor ride?', ['10 am', '12 noon', '1 pm', '12.30 pm'], 3, 'Rides run every hour from 10 am. They arrive at 12.30 pm, so the next ride is at 1 pm.'),
]
GC_BOX = ['After', 'and', 'at', 'because', 'but', 'can', 'from', 'had', 'has', 'in', 'of', 'that', 'those', 'to', 'while']
GC_TEXT = ('Last Sunday, my family went <b>(26)</b> ______ the beach. My brother and I built a big sandcastle <b>(27)</b> ______ our parents set up the picnic. Suddenly, a big wave came <b>(28)</b> ______ and washed part of our castle away. My brother was upset, <b>(29)</b> ______ I told him that we could build it again. This time, we built it further away <b>(30)</b> ______ the water. <b>(31)</b> ______ we finished, we decorated it with shells. Many people stopped to look at it, and an old man said that it was the best sandcastle he <b>(32)</b> ______ ever seen. We were so happy <b>(33)</b> ______ we almost forgot to eat our lunch! When the sun began to set, we packed up our things <b>(34)</b> ______ went home. I hope we <b>(35)</b> ______ go back again soon.')
GC_ANS = ['to', 'while', 'in', 'but', 'from', 'After', 'had', 'that', 'and', 'can']
ED_TEXT = [
 ('Last December, my father bought me a new bicycle for my birthday. I was very', '', ''),
 ('', 'exited', 'when I saw it. The next morning, we'),
 ('', 'goes', 'to the park so that I could learn to ride it. At first, I'),
 ('', 'fall', 'down many times. My knees were'),
 ('', 'scrached', 'and I wanted to give up. My father told me not to'),
 ('', 'worried', 'and held the back of my seat. Slowly, I'),
 ('', 'learn', 'to balance on my own. After an hour, I could ride'),
 ('', 'withowt', 'any help. I felt so'),
 ('', 'proudly', 'of myself. Now, I ride my bicycle'),
 ('', 'evry', 'weekend with my father. It is my'),
 ('', 'favourit', 'way to spend time with him.'),
]
ED_ANS = [('exited', 'excited', 'spelling'), ('goes', 'went', 'grammar'), ('fall', 'fell', 'grammar'), ('scrached', 'scratched', 'spelling'), ('worried', 'worry', 'grammar'),
          ('learn', 'learnt / learned', 'grammar'), ('withowt', 'without', 'spelling'), ('proudly', 'proud', 'grammar'), ('evry', 'every', 'spelling'), ('favourit', 'favourite', 'spelling')]
CC_TEXT = ('Sea turtles have lived in the oceans for millions of years. They spend most of <b>(46)</b> ______ lives in the sea, but the females return to the beach <b>(47)</b> ______ lay their eggs. A mother turtle digs a hole in the sand and lays about a hundred eggs <b>(48)</b> ______ it. She then covers the eggs with sand <b>(49)</b> ______ goes back to the sea.<br><br>'
           'About two months later, the baby turtles hatch. They <b>(50)</b> ______ their way out of the sand and crawl towards the sea. Many of them do not survive, <b>(51)</b> ______ birds and crabs eat them. Only a few will grow up to <b>(52)</b> ______ adults.<br><br>'
           'Today, sea turtles are in danger. Many of them die <b>(53)</b> ______ eating plastic bags, which look <b>(54)</b> ______ jellyfish in the water. We can help <b>(55)</b> ______ using less plastic and <b>(56)</b> ______ throwing rubbish into the sea. If we all <b>(57)</b> ______ our part, these gentle creatures <b>(58)</b> ______ be able to swim in our oceans for <b>(59)</b> ______ more years to <b>(60)</b> ______.')
CC_ANS = ['their', 'to', 'in', 'and', 'dig / make / push', 'because / as / since', 'become / be', 'after', 'like', 'by', 'never / not / stop', 'do', 'will', 'many', 'come']
SYN = [
 ('Sam is taller than Ben.', 'Ben is not as', '', 'Ben is not as tall as Sam.'),
 ('The girl is my cousin. She is wearing a red dress.', 'The girl who', 'is my cousin.', 'The girl who is wearing a red dress is my cousin.'),
 ('It was raining. We stayed at home.', 'Because', '', 'Because it was raining, we stayed at home.'),
 ('Mother said to me, “Wash your hands before dinner.”', 'Mother told me', '', 'Mother told me to wash my hands before dinner.'),
 ('Jane can sing. She can also dance.', 'Jane can both', '', 'Jane can both sing and dance.'),
]
COMP_TITLE = 'The Eagle Kite'
COMP = [
 'Arif had been looking forward to the kite-flying festival for weeks. He and his grandfather had spent three Saturdays building a kite shaped like an eagle. It had brown paper wings, a long tail made of ribbons and two big yellow eyes that Arif had painted himself.',
 'On the morning of the festival, the sky was clear and a strong breeze was blowing. “Perfect kite-flying weather,” Grandpa said with a smile.',
 'When they reached the field, it was already crowded with families. Colourful kites of all shapes and sizes filled the sky. Arif quickly unrolled the string and ran across the grass. The eagle rose higher and higher until it was soaring above the other kites. Arif laughed with delight.',
 'Suddenly, a gust of wind pulled the kite sideways. Its string got tangled with the string of a red dragon kite flown by a girl nearby. Both kites spun wildly and crashed onto the grass. When Arif reached his eagle, he saw that one of its wings was torn.',
 'The girl, whose name was Lina, picked up her dragon. It was not damaged at all. “I’m so sorry,” she said. “I should have stood further away from you.”',
 'Arif’s eyes filled with tears. He wanted to blame her, but he knew that it was just an accident. He kept quiet and stared at the torn wing.',
 'Grandpa knelt beside him and examined the kite. Then he took a roll of tape and a pair of scissors out of his bag. “Every good kite-flyer is prepared,” he said with a wink. Lina offered to help. She held the wing steady while Grandpa taped it carefully.',
 'Twenty minutes later, the eagle was flying again. It wobbled a little, but it stayed up in the air. This time, Arif and Lina flew their kites side by side, keeping a safe distance apart.',
 'When it was time to go home, Lina waved goodbye. “See you at next year’s festival!” she called. Arif waved back. He realised that he had not only fixed his kite that day, but had also made a new friend.',
]
TABLE73 = '''<table class="vocab" style="margin-left:11mm"><tr><th>What happened</th><th>How Arif felt</th><th>Evidence from the passage</th></tr>
<tr><td>He saw the torn wing.</td><td>(a) ……………………</td><td>His eyes filled with tears.</td></tr>
<tr><td>Lina waved goodbye at the end of the day.</td><td>(b) ……………………</td><td>(c) …………………………………………<br>…………………………………………</td></tr></table>'''
TABLE74 = '''<table class="vocab" style="margin-left:11mm"><tr><th style="width:42%">Statement</th><th style="width:12%">True / False</th><th>Reason</th></tr>
<tr><td>(a) Lina’s kite was damaged in the crash.</td><td></td><td style="height:14mm"></td></tr>
<tr><td>(b) After it was repaired, the eagle kite flew perfectly steadily.</td><td></td><td style="height:14mm"></td></tr></table>'''
OE = [
 dict(t='Give <b>two</b> features of Arif’s kite. (paragraph 1)', m=2, l=3, topic='Comprehension: literal', slug=COMP, a='Any two: it was shaped like an eagle; it had brown paper wings; it had a long tail made of ribbons; it had two big yellow eyes. (1 mark each)'),
 dict(t='Why did Grandpa say it was “perfect kite-flying weather”?', m=1, l=2, topic='Comprehension: literal', slug=COMP, a='The sky was clear and a strong breeze was blowing.'),
 dict(t='Which phrase in paragraph 3 shows that Arif’s kite flew very high?', m=1, l=1, topic='Comprehension: vocabulary in context', slug=COMP, a='“soaring above the other kites” (accept “rose higher and higher”)'),
 dict(t='What caused the two kites to crash? (paragraph 4)', m=2, l=3, topic='Comprehension: cause and effect', slug=COMP, a='A gust of wind pulled Arif’s kite sideways (1); its string got tangled with the string of Lina’s kite (1).'),
 dict(t='Give <b>two</b> pieces of evidence which show that Lina felt sorry about the accident.', m=2, l=3, topic='Comprehension: inference', slug=COMP, a='Any two: she said “I’m so sorry”; she said she should have stood further away; she offered to help fix the kite / held the wing steady. (1 mark each)'),
 dict(t='Why did Arif keep quiet instead of blaming Lina? (paragraph 6)', m=2, l=3, topic='Comprehension: inference', slug=COMP, a='He was upset / sad about his kite (1), but he knew it was just an accident, so it was not fair to blame her (1).'),
 dict(t='What did Grandpa mean when he said, “Every good kite-flyer is prepared”?', m=2, l=3, topic='Comprehension: inference', slug=COMP, a='A good kite-flyer brings things like tape and scissors (1) so that the kite can be repaired if something goes wrong (1).'),
 dict(t='Complete the table below to show how Arif felt.' + TABLE73, m=3, l=0, topic='Comprehension: feelings and evidence', slug=COMP, a='(a) sad / upset (1) (b) happy / glad (1) (c) He waved back / he realised that he had made a new friend. (1)'),
 dict(t='Based on paragraphs 5 and 8, decide whether each statement is true or false, and give a reason. (1 mark each: both the answer and the reason must be correct.)' + TABLE74, m=2, l=0, topic='Comprehension: true or false with reasons', slug=COMP, a='(a) False: it was not damaged at all. (b) False: it wobbled a little.'),
 dict(t='(a) Which word in paragraph 7 shows that Grandpa was being playful? [1]<br>(b) Why do you think Arif felt it had been a good day, even though his kite had been damaged? [2]', m=3, l=5, topic='Comprehension: inference', slug=COMP, a='(a) wink (1). (b) His kite was fixed and flew again (1); he made a new friend, Lina (1).'),
]
SET = dict(slug='p4-english', stem='TTSG P4 English', name='English Language', exam='End-of-Year Practice', notes='p4-english', lvl='Primary 4', who='P4', tutorword='P4 English',
           fmtline='the two-paper English Language format (Writing; Language Use and Comprehension) used by many schools for Primary 4 end-of-year exams', full='Primary 4 English Language', short='Primary 4 English Language',
           nslug=N4, slugs=dict(sw=COMPO, cw=COMPO, ed=ED, syn=GRAM, cc=VOC),
           sw_topic='Situational writing: email to a classmate about the class Reading Corner (one point needs your own idea)', cw_topic='Continuous writing: “something that was lost”, with three pictures (at least 150 words)',
           sw=dict(poster=SW_POSTER, notes=SW_NOTES, task=SW_TASK, model=SW_MODEL, guide=SW_GUIDE), cw=CW, pic=pic,
           grammar=GRAMMAR, vocab=VOCAB, vcloze_text=VCLOZE_TEXT, vcloze=VCLOZE, vt1=VT1, vt2=VT2, vt=VT,
           gc_box=GC_BOX, gc_text=GC_TEXT, gc_ans=GC_ANS, ed=ED_TEXT, ed_ans=ED_ANS, cc_text=CC_TEXT, cc_ans=CC_ANS, syn=SYN,
           comp_title=COMP_TITLE, comp=COMP, oe=OE)
