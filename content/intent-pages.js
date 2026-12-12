"use strict";
/* High-intent subject and neighbourhood guides. Rates are filled from the live
   tuition-rates table at build time. Do not put prices in this file. */
const data = {
  subjects: [
    {
      slug: "psle-english-tuition",
      title: "PSLE English Tuition Singapore | Tutor Trust SG",
      desc: "PSLE English tuition for Primary 5 and 6: the four papers, AL scores, and Upper Primary rates from the 2026/2027 table. $0 agency fee, no deposit.",
      h1: "PSLE English Tuition in Singapore",
      eyebrow: "Primary 5–6 · Standard English",
      crumbs: [["Subjects", "subjects/"], ["Primary", "subjects/primary/"], ["PSLE English Tuition"]],
      nav: "subjects",
      answer: "PSLE English tuition is 1-to-1 help for the Primary 6 English Language exam (subject code 0001), and for Primary 5 students getting ready for it. The exam has four papers: Writing, Language Use and Comprehension, Listening Comprehension and Oral. English is one of the four subjects added into the PSLE Score. Tutor Trust SG shortlists vetted home or online tutors, usually within 24 hours. Parents pay $0 agency fees and no deposit.",
      rateKeys: [/Upper Primary/],
      hours: 1.5,
      rateLabel: "PSLE English",
      tableCaption: "Standard PSLE English, as used for 2026 Primary 6 papers that follow the PSLE format. 200 marks in total.",
      table: [
        ["Paper 1: Writing", "Situational writing (14 marks) and continuous writing (36 marks). 50 marks, 1 hour 10 minutes."],
        ["Paper 2: Language Use and Comprehension", "Booklet A is multiple choice. Booklet B covers grammar, vocabulary, cloze, synthesis and transformation, and open-ended comprehension. 90 marks, 1 hour 50 minutes."],
        ["Paper 3: Listening Comprehension", "20 marks, about 35 minutes."],
        ["Paper 4: Oral", "Reading aloud (15 marks) and stimulus-based conversation (25 marks). 40 marks."],
      ],
      sections: [
        {
          h: "How the PSLE Score uses English",
          p: [
            "Each Standard PSLE subject is given an Achievement Level from AL1 to AL8. AL1 is 90 marks and above. AL2 is 85 to 89, AL3 is 80 to 84, AL4 is 75 to 79, AL5 is 65 to 74, AL6 is 45 to 64, AL7 is 20 to 44, and AL8 is below 20. The PSLE Score adds English, Mathematics, Science and Mother Tongue. The best total is 4. A lower score is the stronger score.",
            "Foundation English uses a shorter grade scale that maps onto AL6, AL7 or AL8. Tell us whether your child sits Standard or Foundation English so the tutor prepares the right paper. Higher Mother Tongue, if your child takes it, is not one of the four subjects inside the PSLE Score.",
          ],
        },
        {
          h: "What tutors usually work on",
          p: ["A first lesson normally starts from a recent school paper, not from a generic booklet. The tutor marks which paper is losing marks and spends the term there. Common patterns in Primary 5 and 6:"],
          ul: [
            "Continuous writing: a plan before the story, a clear problem, and an ending that follows from the events, plus situational writing that hits purpose, audience and the required points.",
            "Paper 2: synthesis and transformation rules, editing, and open-ended comprehension answers that use the passage instead of copying a whole sentence.",
            "Oral: reading aloud with pauses at punctuation, then a stimulus-based conversation that gives a reason and an example, not a one-line answer.",
            "Listening: answering from the recording, including questions where two options sound similar.",
          ],
        },
        {
          h: "Primary 5 versus Primary 6",
          p: [
            "Primary 5 is when many children meet longer comprehension passages and stricter writing marks. A weekly 1.5-hour lesson is the usual pattern on our rates page. Some Primary 6 families add a second lesson in the months before the prelims and the PSLE, especially if writing and comprehension are both weak.",
            "There is no single week when tuition 'must' start. If composition is already hard in Primary 4, earlier help is about the skill, not about the exam date. If school results are steady, many families wait until a Weighted Assessment shows a paper that needs attention.",
          ],
        },
      ],
      links: [
        ["Primary English learning plan (P1–P6)", "subjects/primary/english/"],
        ["Primary English syllabus section", "subjects/primary/english/#syllabus"],
        ["PSLE Science tuition", "psle-science-tuition/"],
        ["Primary Chinese tuition", "primary-chinese-tuition/"],
        ["Free P6 English notes", "resources/p6-english/"],
        ["Free P5 English notes", "resources/p5-english/"],
        ["2027 Term 1 checklist", "guides/psle-sec-2027-term-1-checklist/"],
        ["Home tuition rates", "tuition-rates/"],
      ],
      faqs: [
        ["What does the PSLE English exam include?", "Standard PSLE English (subject code 0001) has four papers and 200 marks: Writing (situational and continuous), Language Use and Comprehension, Listening Comprehension, and Oral (reading aloud and stimulus-based conversation). Foundation English is a different paper. The format figures on this page match the Standard paper described for 2026 PSLE-format papers."],
        ["How is PSLE English scored in the AL system?", "The mark is converted to an Achievement Level from AL1 (90 and above) to AL8 (below 20). That AL is added to Mathematics, Science and Mother Tongue to make the PSLE Score. The best PSLE Score is 4."],
        ["How much does PSLE English tuition cost?", "Use the Upper Primary (P5–P6 / PSLE) row on this page. Those figures are copied from Tutor Trust SG's 2026/2027 rates table. Parents pay $0 agency fees and no deposit, and they pay only the tutor's hourly rate after the 2nd lesson."],
        ["How often do Primary 6 students have English tuition?", "Most families start with one 1.5-hour lesson a week. Some add a second lesson before the school prelims if writing and comprehension both need work. The tutor should say what the extra hour is for."],
        ["How do I ask for a PSLE English tutor?", "WhatsApp +65 9388 8700 or use the get-a-tutor form. Send the level (P5 or P6), Standard or Foundation, the school, the weakest paper, and whether you want home or online lessons. We shortlist vetted, background-checked tutors, usually within 24 hours."],
      ],
    },
    {
      slug: "psle-science-tuition",
      title: "PSLE Science Tuition Singapore | Tutor Trust SG",
      desc: "PSLE Science tuition for Primary 5 and 6: Booklet A and Booklet B, the five themes, and AL scoring. Upper Primary 2026/2027 rates. $0 agency fee, no deposit.",
      h1: "PSLE Science Tuition in Singapore",
      eyebrow: "Primary 5–6 · Standard Science",
      crumbs: [["Subjects", "subjects/"], ["Primary", "subjects/primary/"], ["PSLE Science Tuition"]],
      nav: "subjects",
      answer: "PSLE Science tuition prepares Primary 5 and 6 students for one written paper (subject code 0009). Booklet A is 30 multiple-choice questions worth 60 marks. Booklet B is 10 to 11 structured questions worth 40 marks. The paper is 1 hour 45 minutes and 100 marks. Science is one of the four subjects in the PSLE Score. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson.",
      rateKeys: [/Upper Primary/],
      hours: 1.5,
      rateLabel: "PSLE Science",
      tableCaption: "Standard PSLE Science format for the 2026 PSLE. 100 marks, 1 hour 45 minutes.",
      table: [
        ["Booklet A", "30 multiple-choice questions, 2 marks each. 60 marks."],
        ["Booklet B", "10 to 11 structured questions, usually 2 to 5 marks each. 40 marks."],
        ["Duration and total", "1 hour 45 minutes. 100 marks."],
        ["Subject code", "0009 for Standard Science. Foundation Science is a separate paper."],
      ],
      sections: [
        {
          h: "The five themes the paper draws on",
          p: [
            "Primary Science, from Primary 3, is organised into Diversity, Cycles, Systems, Energy and Interactions. Primary 3 and 4 build classification, materials, magnets, life cycles, plants and the human digestive system. Primary 5 and 6 add cycles of matter and water, plant and human reproduction, cells, electrical systems, and the larger environment topics.",
            "A PSLE question often mixes two themes. A Booklet B item might ask for a test, a variable, and an explanation that names the science idea. Tutors use your child's school worksheets so the wording matches what the school has taught. Schools do not all teach the themes in the same order.",
          ],
        },
        {
          h: "Where Booklet B marks usually go",
          p: ["Multiple-choice practice helps, and it is not the whole paper. The 40 Booklet B marks are where a child who 'understands it' can still lose marks. Tutors usually train three habits:"],
          ul: [
            "Read the command word. 'State', 'explain' and 'give a reason' do not ask for the same length of answer.",
            "Use the keyword the topic needs (for example the part of a cell, the form of energy, or the condition for a fair test) and tie it to the diagram in the question.",
            "For experiment items, name what is changed, what is measured, and what is kept the same, then say what the result shows.",
          ],
        },
        {
          h: "AL bands, and when families start",
          p: [
            "Standard Science uses the same Achievement Levels as the other Standard subjects: AL1 is 90 and above, then 85–89, 80–84, 75–79, 65–74, 45–64, 20–44, and below 20 for AL8. That AL is added to English, Mathematics and Mother Tongue. Foundation Science maps onto AL6, AL7 or AL8.",
            "Primary 3 and 4 science is on our Primary Science page. This page is for the PSLE paper. Many families ask for a tutor in Primary 5, when the new systems topics arrive, or after a Primary 6 weighted assessment shows Booklet B as the weak section. One 1.5-hour lesson a week is the usual starting point.",
          ],
        },
      ],
      links: [
        ["Primary Science learning plan (P3–P6)", "subjects/primary/science/"],
        ["Primary Science syllabus section", "subjects/primary/science/#syllabus"],
        ["PSLE English tuition", "psle-english-tuition/"],
        ["Lower Secondary Science tuition", "sec-1-2-science-tuition/"],
        ["Free P6 Science notes", "resources/p6-science/"],
        ["Free P5 Science notes", "resources/p5-science/"],
        ["2027 Term 1 checklist", "guides/psle-sec-2027-term-1-checklist/"],
        ["Home tuition rates", "tuition-rates/"],
      ],
      faqs: [
        ["What is the format of PSLE Science?", "Standard PSLE Science (code 0009) is one 1 hour 45 minute paper out of 100 marks. Booklet A is 30 multiple-choice questions worth 60 marks. Booklet B is 10 to 11 structured questions worth 40 marks. Foundation Science is a different paper."],
        ["Which topics does PSLE Science test?", "Questions are drawn from five themes taught from Primary 3 to 6: Diversity, Cycles, Systems, Energy and Interactions. Primary 5 and 6 add reproduction, cells, electrical systems, and environment topics on top of the Primary 3 and 4 content. Schools may teach them in a different order."],
        ["How much does PSLE Science tuition cost in Singapore?", "PSLE Science uses the Upper Primary (P5–P6 / PSLE) rate row on this page, taken from the 2026/2027 tuition rates table. The hourly rate depends on whether the tutor is part-time, full-time, or a current or ex-MOE teacher. Parents pay $0 agency fees and no deposit."],
        ["Is Booklet B more important than Booklet A?", "Booklet A is worth 60 marks and Booklet B is worth 40. Both matter. Booklet B is where explanations, fair tests and keywords are marked, so a tutor will usually spend part of every lesson writing those answers out, not only circling MCQs."],
        ["How quickly can we get a Science tutor?", "Usually within 24 hours. Send the child's level, Standard or Foundation, school, and whether lessons are at home or online, by WhatsApp at +65 9388 8700 or at the get-a-tutor page. Tutors are vetted and background-checked. You pay only the tutor's hourly rate after the 2nd lesson."],
      ],
    },
    {
      slug: "primary-chinese-tuition",
      title: "Primary Chinese Tuition Singapore | Tutor Trust SG",
      desc: "Primary Chinese tuition from P1 to PSLE, including Higher Chinese, the four papers, and 2026/2027 rates. $0 agency fee, no deposit.",
      h1: "Primary Chinese Tuition in Singapore",
      eyebrow: "P1–P6 · Chinese and Higher Chinese",
      crumbs: [["Subjects", "subjects/"], ["Primary", "subjects/primary/"], ["Primary Chinese Tuition"]],
      nav: "subjects",
      answer: "Primary Chinese tuition covers Mother Tongue Chinese from Primary 1 to the PSLE, including Higher Chinese where the school offers it. Standard PSLE Chinese has composition, language use and comprehension, listening, and an oral that uses a video stimulus. Standard Chinese is the Mother Tongue subject inside the PSLE Score. Higher Chinese is examined separately and is not one of those four subjects. Malay and Tamil are on our Primary Mother Tongue page. Parents pay $0 agency fees and no deposit.",
      rateKeys: [/Lower Primary/, /Upper Primary/],
      hours: 1.5,
      rateLabel: "Primary Chinese",
      tableCaption: "Standard Mother Tongue paper, used for 2026 Primary 6 papers that follow the PSLE format. 200 marks. Higher Chinese is a separate exam.",
      table: [
        ["Paper 1: Composition", "Topic or picture composition. 40 marks, 50 minutes."],
        ["Paper 2: Language Use and Comprehension", "Multiple choice, cloze and comprehension. 90 marks, 1 hour 40 minutes."],
        ["Paper 3: Listening Comprehension", "20 marks, about 35 minutes."],
        ["Paper 4: Oral", "Reading aloud (20 marks) and a video stimulus-based conversation (30 marks). 50 marks."],
        ["Higher Chinese", "A separate exam: a composition paper and a language and comprehension paper, 100 marks in total. It is not added into the PSLE Score."],
      ],
      sections: [
        {
          h: "Standard Chinese and Higher Chinese",
          p: [
            "Most students sit Standard Chinese. The AL from that paper is the Mother Tongue component of the PSLE Score, together with English, Mathematics and Science. Higher Chinese is an additional subject for students the school offers it to. It has its own result. It does not replace Standard Chinese inside the four-subject PSLE Score.",
            "Say which paper your child sits when you write to us. A tutor planning Higher Chinese composition is not doing the same work as a tutor repairing Primary 3 character recognition. If your child takes Chinese Language B, say that too. It is a different course from Standard Chinese.",
          ],
        },
        {
          h: "What lessons look like from P1 to P6",
          p: ["The MOE Chinese syllabus builds listening, speaking, reading, writing and interaction, plus cultural knowledge. The weekly lesson shifts with the year:"],
          ul: [
            "Primary 1 to 2: Hanyu Pinyin, stroke order, listening and speaking. There is no weighted assessment in Primary 1 and 2.",
            "Primary 3 to 4: reading comprehension, short composition, and oral. Picture composition starts to carry more marks in school tests.",
            "Primary 5 to 6: full composition under time, cloze and comprehension, and the video oral. The oral is a conversation about a clip, so a tutor practises a point, a reason and an example rather than a memorised script.",
          ],
        },
        {
          h: "Malay, Tamil, and home language",
          p: [
            "This page is for Chinese only. Primary Malay and Primary Tamil use the same four-paper Standard Mother Tongue shape, with their own syllabus content. Those subjects are on the Primary Mother Tongue page, and we match tutors for them the same way.",
            "Lessons can be at home or online. For oral, some families prefer home so the child can speak aloud. For composition, online works if the child can write on paper and hold it up, or share a photo of the draft afterwards. Tell us which you want.",
          ],
        },
      ],
      links: [
        ["Primary Mother Tongue page (Chinese, Malay and Tamil)", "subjects/primary/mother-tongue/"],
        ["Mother Tongue syllabus section", "subjects/primary/mother-tongue/#syllabus"],
        ["PSLE English tuition", "psle-english-tuition/"],
        ["Free P6 Chinese notes", "resources/p6-chinese/"],
        ["Free P5 Chinese notes", "resources/p5-chinese/"],
        ["Free P4 Chinese notes", "resources/p4-chinese/"],
        ["Home tuition rates", "tuition-rates/"],
      ],
      faqs: [
        ["Is Higher Chinese part of the PSLE Score?", "No. The PSLE Score adds Standard English, Mathematics, Science and Mother Tongue. Higher Chinese is a separate exam. Tell us if your child sits Standard Chinese, Higher Chinese, or both."],
        ["What are the PSLE Chinese papers?", "Standard Mother Tongue, including Standard Chinese, has four papers and 200 marks: composition (40), language use and comprehension (90), listening (20), and oral (50). The oral is reading aloud plus a video stimulus-based conversation. Higher Chinese is a composition paper plus a language paper, 100 marks."],
        ["How much does Primary Chinese tuition cost?", "Primary 1 to 4 uses the Lower Primary row on this page. Primary 5 and 6, including PSLE Chinese, uses the Upper Primary row. Both rows come from the 2026/2027 rates table. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson."],
        ["Do you have Malay and Tamil tutors as well?", "Yes. This page is the Chinese guide. Malay and Tamil are covered on the Primary Mother Tongue page. Send the language your child takes and we will shortlist from that list."],
        ["How do I request a Chinese tutor?", "WhatsApp +65 9388 8700 or open the get-a-tutor page. Include the primary level, Standard or Higher Chinese, the school, and home or online. We usually send a shortlist of vetted, background-checked tutors within 24 hours. Tutor Trust SG is registered in Singapore, UEN 53472477M."],
      ],
    },
    {
      slug: "sec-1-2-science-tuition",
      title: "Lower Sec Science Tuition Singapore | Tutor Trust SG",
      desc: "Sec 1 and 2 Science tuition under Full SBB (G1, G2, G3), before pure or combined sciences. 2026/2027 rates. $0 agency fee, no deposit.",
      h1: "Lower Secondary Science Tuition (Sec 1–2)",
      eyebrow: "Sec 1–2 · G1, G2 and G3",
      crumbs: [["Subjects", "subjects/"], ["Secondary", "subjects/secondary/"], ["Lower Secondary Science"]],
      nav: "subjects",
      answer: "Lower Secondary Science tuition is for Secondary 1 and 2, before students choose pure sciences or a combined science subject. There is no national exam in Sec 1 or 2. Marks come from school weighted assessments. Under Full Subject-Based Banding, Science is taken at G1, G2 or G3, and the level can differ from the student's other subjects. The Singapore-Cambridge Secondary Education Certificate (SEC) replaces the O-Level and N-Level for Sec 4 students from 2027. Sec 1 and 2 students are not sitting the SEC yet. Parents pay $0 agency fees and no deposit.",
      rateKeys: [/Lower Secondary/],
      hours: 1.5,
      rateLabel: "Lower Secondary Science",
      tableCaption: "Lower secondary science is school-assessed. These are the bands and the later national exam, not a Sec 1 paper format.",
      table: [
        ["G1, G2, G3", "Subject levels under Full SBB. G3 is the most demanding. They replace the old N(T), N(A) and Express subject levels. A student can take Science at a different level from Mathematics or English."],
        ["Sec 1–2 assessment", "Weighted assessments set by the school. There is no national Science exam in Secondary 1 or 2."],
        ["From Sec 3", "Students usually move into pure Physics, Chemistry or Biology, or a combined Science subject. Those syllabuses are on our Secondary Sciences page."],
        ["SEC from 2027", "The first Full SBB cohort sits the SEC in Secondary 4 in 2027. At G3, pure Physics is K323, Chemistry K324 and Biology K325. Combined Science subjects are K326, K327 and K328."],
      ],
      sections: [
        {
          h: "What Sec 1 and 2 Science actually teaches",
          p: [
            "Lower secondary science is one subject that introduces physics, chemistry and biology ideas, not three separate exam subjects. Tutors plan from the school's scheme of work. Themes that commonly appear across Sec 1 and 2 are:",
          ],
          ul: [
            "The scientific endeavour: fair tests, variables, and how to write a conclusion from results.",
            "Diversity of matter and of living things, and models such as the particulate nature of matter, cells, and the ray model of light.",
            "Interactions: forces, heat, chemical changes, and ecosystems.",
            "Systems: the human digestive, respiratory and circulatory systems, plant transport, and electrical systems.",
            "Energy: forms of energy and energy conversion.",
          ],
        },
        {
          h: "Full SBB, in plain language",
          p: [
            "Students who entered Secondary 1 from 2024 are posted to a secondary school through Posting Groups 1, 2 and 3, based on the PSLE Score. After posting, each subject is taken at G1, G2 or G3. The posting group is not a stream that locks every subject. Science can be G3 while another subject is G2, if the school offers that combination.",
            "When you ask for a tutor, send the Science level printed on the school timetable (G1, G2 or G3), not only the posting group. A G3 class moves through explanations and calculations faster. A G1 or G2 class still needs correct science, with language and question length matched to that syllabus.",
          ],
        },
        {
          h: "How this differs from upper secondary science",
          p: [
            "Sec 3 is the year pure Physics, Chemistry and Biology, or combined Science, usually begin. Those subjects lead to the SEC. Our Secondary Sciences page covers that upper-secondary work, including the G3 syllabus codes. If your child is already in Sec 3 or 4, start there rather than on this page.",
            "For Sec 1 and 2, one 1.5-hour lesson a week is the usual pattern in our rates guide. The useful work is the current topic plus the answering habit (variables, units, and a reason), using the school's worksheets. Free topic notes for Sec 1 and 2 Physics, Chemistry and Biology are linked below for revision between lessons.",
          ],
        },
      ],
      links: [
        ["Secondary Sciences learning plan (pure and combined)", "subjects/secondary/sciences/"],
        ["Secondary Sciences syllabus section", "subjects/secondary/sciences/#syllabus"],
        ["Secondary Humanities tuition", "secondary-humanities-tuition/"],
        ["PSLE Science tuition", "psle-science-tuition/"],
        ["Free Sec 1 Physics notes", "resources/sec-1-physics/"],
        ["Free Sec 1 Chemistry notes", "resources/sec-1-chemistry/"],
        ["Free Sec 2 Biology notes", "resources/sec-2-biology/"],
        ["2027 Term 1 checklist", "guides/psle-sec-2027-term-1-checklist/"],
        ["Home tuition rates", "tuition-rates/"],
      ],
      faqs: [
        ["Is there a national exam for Sec 1 or Sec 2 Science?", "No. Secondary 1 and 2 Science is assessed by the school through weighted assessments. The national exam is the SEC, taken in Secondary 4. From 2027 the SEC replaces the O-Level and N-Level."],
        ["What do G1, G2 and G3 mean for Science?", "They are subject levels under Full Subject-Based Banding. G3 is the most demanding and sits where the Express subject level used to sit. G2 and G1 sit where N(A) and N(T) subject levels used to sit. Science can be at a different level from the student's other subjects. Send us the level on the timetable."],
        ["When do students take pure Physics, Chemistry and Biology?", "Usually from Secondary 3, as pure subjects or as a combined Science pairing. Sec 1 and 2 Science is the common course before that choice. Upper-secondary syllabuses and SEC codes are on the Secondary Sciences page."],
        ["How much does Sec 1 and 2 Science tuition cost?", "It uses the Lower Secondary (Sec 1–2 / G1–G3) row of the 2026/2027 rates table, shown on this page. With one 1.5-hour lesson a week, the monthly figure on this page is that hourly range times 1.5 hours times four weeks, rounded. Parents pay $0 agency fees and no deposit."],
        ["What should I send when I ask for a tutor?", "The year (Sec 1 or 2), the Science level (G1, G2 or G3), the school, the topic the class is on, and home or online. WhatsApp +65 9388 8700 or use get-a-tutor. We shortlist vetted, background-checked tutors, usually within 24 hours. You pay only the tutor's hourly rate after the 2nd lesson."],
      ],
    },
    {
      slug: "secondary-humanities-tuition",
      title: "Secondary Humanities Tuition Singapore | Tutor Trust SG",
      desc: "Secondary Humanities tuition for Social Studies, Geography and History, with Full SBB, the SEC, and 2026/2027 rates. $0 agency fee, no deposit.",
      h1: "Secondary Humanities Tuition: Social Studies, Geography and History",
      eyebrow: "Sec 1–4 · G1, G2, G3 · SEC",
      crumbs: [["Subjects", "subjects/"], ["Secondary", "subjects/secondary/"], ["Humanities Tuition"]],
      nav: "subjects",
      answer: "Secondary Humanities tuition covers Social Studies, Geography and History (and Literature in English, if that is the elective). In upper secondary, combined Humanities is Social Studies plus one elective: Geography, History or Literature. From 2027, Secondary 4 students sit the Singapore-Cambridge Secondary Education Certificate (SEC) instead of the O-Level and N-Level. Subjects are offered at G1, G2 and G3 under Full Subject-Based Banding. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson.",
      rateKeys: [/Lower Secondary/, /Upper Secondary/],
      hours: 1.5,
      rateLabel: "Secondary Humanities",
      tableCaption: "G3 SEC syllabus codes used on our Secondary Humanities syllabus section. The last O-Level sitting for the previous syllabuses was 2026.",
      table: [
        ["Social Studies + Geography", "Humanities (Social Studies, Geography), G3 syllabus K335."],
        ["Social Studies + History", "Humanities (Social Studies, History), G3 syllabus K336."],
        ["Social Studies + Literature", "Humanities (Social Studies, Literature in English), G3 syllabus K337."],
        ["Pure subjects", "Geography K329, History K330, Literature in English K331, at G3. These are full subjects, not the combined paper."],
        ["Lower secondary", "History and Geography are taught as school subjects in Sec 1 and 2. There is no national Humanities exam in those years."],
      ],
      sections: [
        {
          h: "Combined Humanities is two papers, not one subject",
          p: [
            "Families often say 'Humanities' and mean three different things. In Sec 1 and 2, History and Geography are separate school subjects with their own weighted assessments. In Sec 3 and 4, most students take combined Humanities: a Social Studies paper plus one elective. Some students also take a pure Humanities subject on top.",
            "Social Studies is about issue investigation. The skills are source reading (what a source says, who made it, and why that matters) and a structured response that makes a point and supports it. Geography adds physical and human topics and geographical data. History adds the content the syllabus sets, read through sources. Literature, if that is the elective, is set texts plus unseen texts. The learning-plan page goes into how tutors teach each of those.",
          ],
        },
        {
          h: "SEC, O-Level, and G1/G2/G3",
          p: [
            "2026 was the last O-Level sitting for the previous Humanities syllabuses (2260 to 2262, 2279, 2174 and 2065). From 2027, Sec 4 students sit the SEC. G3 combined Humanities is K335, K336 or K337 depending on the elective. G1 and G2 have their own SEC syllabuses at those levels. The code your child sits is the one on the school's subject list, not a code from an older O-Level book.",
            "Full SBB means the Humanities level can be G1, G2 or G3, and it can differ from Science or Mathematics. Posting groups placed the student in a school. They do not fix the level of every subject. When you request a tutor, name the elective and the level: for example 'Sec 3 G3 Social Studies and History', or 'Sec 2 Geography'.",
          ],
        },
        {
          h: "What a useful Humanities lesson does",
          p: ["Content matters, and so does the way marks are given. A tutor working from your child's scripts will usually do four things, in whatever order the next weighted assessment requires:"],
          ul: [
            "Sort lost marks into 'did not know the content' and 'knew it but the answer did not match the question'.",
            "Practise a source question with a time limit, then rewrite one paragraph that names the source and answers the question that was asked.",
            "For structured responses, use a point, a piece of evidence, and an explanation that stays on the issue.",
            "For Geography data, read the figure first (the map, graph or photo) and only then write.",
          ],
        },
      ],
      links: [
        ["Humanities learning plan", "subjects/secondary/humanities/"],
        ["Humanities syllabus section", "subjects/secondary/humanities/#syllabus"],
        ["Lower Secondary Science tuition", "sec-1-2-science-tuition/"],
        ["Free Sec 1 History notes", "resources/sec-1-history/"],
        ["Free Sec 3 History notes", "resources/sec-3-history/"],
        ["Free Sec 4 History notes", "resources/sec-4-history/"],
        ["2027 Term 1 checklist", "guides/psle-sec-2027-term-1-checklist/"],
        ["Home tuition rates", "tuition-rates/"],
      ],
      faqs: [
        ["What is combined Humanities in secondary school?", "In upper secondary, combined Humanities is Social Studies plus one elective: Geography, History, or Literature in English. It is not a single topic. Lower secondary History and Geography are separate school subjects and do not have a national exam."],
        ["Does the O-Level still exist for Humanities in 2027?", "No. From 2027, Secondary 4 students sit the SEC, which replaces the O-Level and N-Level. At G3, Social Studies with Geography is K335, with History is K336, and with Literature in English is K337. The last O-Level sitting of the previous syllabuses was 2026."],
        ["How much does Secondary Humanities tuition cost?", "Sec 1 and 2 uses the Lower Secondary row. Sec 3 and 4 uses the Upper Secondary row. Both are printed on this page from the 2026/2027 rates table. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson."],
        ["Can one tutor teach Social Studies and History?", "Often yes, and you should say if you want both in the same weekly lesson or two separate requests. Geography fieldwork skills and Literature texts are different from History sources. Name the elective so the shortlist matches it."],
        ["How do I request a Humanities tutor?", "WhatsApp +65 9388 8700 or use get-a-tutor. Send the year, G1/G2/G3, the papers (Social Studies, Geography, History or Literature), the school, and home or online. We usually reply with vetted, background-checked tutor profiles within 24 hours. Tutor Trust SG, UEN 53472477M."],
      ],
    },
    {
      slug: "jc-gp-tuition",
      title: "JC General Paper Tuition Singapore | Tutor Trust SG",
      desc: "JC General Paper (H1, syllabus 8881) tuition: Paper 1 essay, Paper 2 comprehension, summary and AQ, and 2026/2027 JC rates. $0 agency fee, no deposit.",
      h1: "JC General Paper (GP) Tuition",
      eyebrow: "JC1–JC2 · A-Level H1 · syllabus 8881",
      crumbs: [["Subjects", "subjects/"], ["Junior College", "subjects/jc/"], ["General Paper Tuition"]],
      nav: "subjects",
      answer: "JC General Paper tuition is for the A-Level H1 General Paper, syllabus 8881. Paper 1 is one essay in 1 hour 30 minutes, worth 50 marks. Paper 2 is a comprehension paper in 2 hours, also 50 marks, and it includes a summary and an application question. Most JC students take GP. A small number take Knowledge and Inquiry instead. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson.",
      rateKeys: [/Junior College/],
      hours: 2,
      rateLabel: "JC General Paper",
      tableCaption: "H1 General Paper syllabus 8881, as summarised on our JC General Paper syllabus section.",
      table: [
        ["Paper 1: Essay", "One essay from a choice of questions. 1 hour 30 minutes, 50 marks."],
        ["Paper 2: Comprehension", "Questions on one or two passages, a summary, and an application question (AQ). 2 hours, 50 marks."],
        ["Level", "H1. It is not an H2 subject. Students who take Knowledge and Inquiry do not also take GP."],
        ["Who sits it", "JC1 and JC2 students, and Millennia Institute students on the A-Level track. Private candidates sit the same syllabus if they register for 8881."],
      ],
      sections: [
        {
          h: "What the two papers ask for",
          p: [
            "Paper 1 asks for an argument. The question states a view, and the essay has to take a position, define the terms, and use examples that actually support the paragraph they sit in. A list of current-affairs facts without a point does not answer the question. Tutors usually keep a small set of examples the student understands well, across society, science and technology, media, politics, the economy, the environment, and arts and culture, rather than a new article every week.",
            "Paper 2 asks the student to read. Early questions check what the passage says. Later questions ask for inference. The summary has a word limit. The application question asks the student to use the passage's ideas on a situation, often a local one, and to weigh them. A GP tutor will split lesson time between the essay and Paper 2 if both are weak, or stay on one paper if the scripts show a clear gap.",
          ],
        },
        {
          h: "GP, H2 subjects, and Project Work",
          p: [
            "GP is the H1 subject most JC students take beside three H2 subjects. It is a content-light skill subject compared with H2 Chemistry or H2 Mathematics, and it still takes a weekly slot because the essay and the AQ do not improve from rereading notes alone.",
            "MOE removed Project Work as an A-Level subject for students who entered JC from 2024. Those students still take General Paper unless they take Knowledge and Inquiry. This page does not set out university rank points. The JC that your child attends publishes how many H1 and H2 subjects the combination needs.",
          ],
        },
        {
          h: "A normal week of GP tuition",
          p: [
            "On our rates guide, JC lessons are often two hours, once a week. A practical hour split is: one essay paragraph or one full outline, then one Paper 2 passage with the summary or the AQ written out. The tutor marks the student's own sentences, not a model essay copied from a book.",
            "Our JC General Paper learning plan describes how tutors teach argumentation, summary and the AQ in more detail. Free GP notes and a set of model essays are on the site for reading between lessons. They are examples of structure, not scripts to memorise.",
          ],
        },
      ],
      links: [
        ["JC General Paper learning plan", "subjects/jc/general-paper/"],
        ["GP syllabus section", "subjects/jc/general-paper/#syllabus"],
        ["Secondary Humanities tuition", "secondary-humanities-tuition/"],
        ["Free General Paper notes", "resources/general-paper/"],
        ["GP model essays", "resources/gp-model-essays/"],
        ["JC subject list", "subjects/jc/"],
        ["Home tuition rates", "tuition-rates/"],
      ],
      faqs: [
        ["What is the A-Level General Paper format?", "H1 General Paper (syllabus 8881) has two papers. Paper 1 is one essay, chosen from a list, in 1 hour 30 minutes, for 50 marks. Paper 2 is comprehension on passages, including a summary and an application question, in 2 hours, for 50 marks."],
        ["Does every JC student take GP?", "Most do. Knowledge and Inquiry is the subject some students take instead of GP. If your child takes KI, say so, because a GP tutor is not a KI tutor."],
        ["Is Project Work still part of the A-Levels?", "Students who entered JC from 2024 do not take Project Work. They still take an H1, which for most students is General Paper, plus their H2 subjects. Check the combination with the JC."],
        ["How much does JC GP tuition cost?", "GP uses the Junior College (JC1–JC2 / A-Level) row on this page, from the 2026/2027 rates table. The monthly guide assumes one 2-hour lesson a week. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson."],
        ["How do I get a GP tutor?", "WhatsApp +65 9388 8700 or use get-a-tutor. Send JC1 or JC2, the school, whether Paper 1 or Paper 2 needs more time, and home or online. We shortlist vetted, background-checked tutors, usually within 24 hours. Tutor Trust SG is registered in Singapore, UEN 53472477M."],
      ],
    },
  ],
  estates: [
    {
      slug: "home-tuition-tampines",
      areas: ["Tampines"],
      title: "Tampines Home Tuition Guide | Tutor Trust SG",
      desc: "Home tuition in Tampines, Simei, Tampines East and Tampines West: schools and 2026/2027 rates. $0 agency fee. Tutors usually within 24 hours.",
      h1: "Home tuition in Tampines",
      eyebrow: "East · Tampines, Simei and Xilin",
      crumbs: [["Tutors", "tutors/"], ["Tutors by location", "tutors/locations/"], ["Tampines guide"]],
      nav: "locations",
      answer: "Home tuition in Tampines covers the whole planning area: Simei, Tampines East, Tampines North, Tampines West and Xilin. About {{tutors}} tutors in our database live in or near Tampines, and tutors from Bedok and Pasir Ris travel in as well. Lessons are at your home or online. Hourly rates are the same as everywhere else in Singapore. Parents pay $0 agency fees and no deposit.",
      nearby: ["Bedok", "Pasir Ris"],
      guideLinks: [["Bishan", "home-tuition-bishan/"], ["Woodlands", "home-tuition-woodlands/"]],
      sections: [
        {
          h: "Which Tampines address you mean",
          p: [
            "Parents write 'Tampines' for several different trips. Simei is on the East-West Line at Simei MRT, beside the schools along Simei Street. Tampines East and Tampines West have their own Downtown Line stations, Tampines East and Tampines West. The town centre sits at Tampines MRT, where the East-West and Downtown lines meet. Xilin is toward Expo. Upper Changi MRT is also inside this planning area on the station list we use.",
            "Send the nearest MRT or the street, not only the word Tampines. A tutor in Simei is a short trip for Simei and a longer one for Tampines North. Most tutors will travel 20 to 40 minutes for a regular weekly student. If the match is online, the estate still matters because we ask about the school.",
          ],
        },
        {
          h: "Schools Tampines families name",
          p: [
            "The MOE list we publish on the Tampines tutors page includes primary schools such as Tampines Primary, Tampines North Primary, Angsana, Changkat, Chongzheng, East Spring, Gongshang, Junyuan, Poi Ching, St. Hilda's and Yumin. Secondary schools on that list include Tampines Secondary, Dunman Secondary, East Spring Secondary, Junyuan Secondary, Ngee Ann Secondary, Springfield Secondary, St. Hilda's Secondary and Changkat Changi Secondary. Temasek Junior College, an IP college, is listed in Tampines.",
            "Tampines Meridian Junior College sits in the neighbouring Pasir Ris planning area on the same school list. Families near the Pasir Ris side often still ask for a tutor under 'Tampines'. Say the JC by name and we will match on the subject, not on the planning-area border. The full school list, the map and the MRT chips are on the Tampines tutors page.",
          ],
        },
        {
          h: "What to send so the shortlist fits",
          ul: [
            "Estate or nearest MRT: Simei, Tampines East, Tampines West, Tampines North, or the town centre.",
            "Level and subject, including G1, G2 or G3 for secondary, or Standard or Foundation for PSLE.",
            "The school, so the tutor can use that school's worksheets.",
            "Home or online, and the afternoons that are actually free.",
          ],
        },
      ],
      faqs: [
        ["Do you cover Simei and Tampines West, or only Tampines Central?", "All of them. Simei, Tampines East, Tampines North, Tampines West and Xilin are subzones of the Tampines planning area. Name the nearest MRT so we suggest a tutor whose travel works."],
        ["Is home tuition more expensive in Tampines?", "No. The hourly rates on this page are the Singapore-wide 2026/2027 rates. A part-time, full-time, or current or ex-MOE tutor costs the same in Tampines as in any other town. Parents pay $0 agency fees and no deposit."],
        ["Can you match a student at Temasek Junior College or Tampines Meridian JC?", "Yes. Tell us the JC and the subject (for example H2 Chemistry or General Paper). Temasek Junior College is listed in Tampines. Tampines Meridian Junior College is listed in the Pasir Ris planning area, and tutors still travel there."],
        ["How many tutors do you have near Tampines?", "We estimate about {{tutors}} tutors in our database live in or near Tampines. The figure is explained on the Tampines tutors page. Tutors from Bedok and Pasir Ris also take students in Tampines. A shortlist is usually sent within 24 hours."],
      ],
    },
    {
      slug: "home-tuition-bishan",
      areas: ["Bishan"],
      title: "Bishan Home Tuition Guide | Tutor Trust SG",
      desc: "Home tuition in Bishan, Marymount and Upper Thomson: schools such as Raffles Institution, Catholic High and Eunoia JC, plus island-wide rates. $0 agency fee.",
      h1: "Home tuition in Bishan",
      eyebrow: "Central · Bishan, Marymount, Upper Thomson",
      crumbs: [["Tutors", "tutors/"], ["Tutors by location", "tutors/locations/"], ["Bishan guide"]],
      nav: "locations",
      answer: "Home tuition in Bishan covers Bishan East, Marymount and Upper Thomson. About {{tutors}} tutors in our database live in or near Bishan. Tutors from Ang Mo Kio and Toa Payoh regularly travel in, because those towns share MRT lines with Bishan. Rates are not higher because the address is Bishan. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson.",
      nearby: ["Ang Mo Kio", "Toa Payoh", "Serangoon"],
      guideLinks: [["Bukit Timah", "home-tuition-bukit-timah/"], ["Tampines", "home-tuition-tampines/"]],
      sections: [
        {
          h: "Three neighbourhoods, three different trips",
          p: [
            "Bishan East is the housing around Bishan MRT, where the North-South and Circle lines meet. Marymount is the next Circle Line stop, Marymount MRT. Upper Thomson runs north toward Upper Thomson MRT and Bright Hill MRT on the Thomson-East Coast Line. A tutor who is fine with Bishan East may still need 20 minutes more to reach a house in Upper Thomson.",
            "Bishan is smaller than Tampines or Woodlands. About {{kids}} residents are aged 5 to 19, out of about {{pop}} residents, on the General Household Survey 2025 figures we use for every town page. Being smaller does not mean a thinner shortlist: tutors in the central towns overlap.",
          ],
        },
        {
          h: "Schools parents in Bishan name first",
          p: [
            "On the MOE list for this planning area, primary schools are Ai Tong School, Catholic High School (Primary) and Kuo Chuan Presbyterian Primary. Secondary schools include Catholic High, Guangyang Secondary, Kuo Chuan Presbyterian Secondary, Peirce Secondary, Whitley Secondary and Raffles Institution. Raffles Institution and Eunoia Junior College are the junior colleges listed here, and both are also IP schools, as is Catholic High.",
            "If your child is at RI, Eunoia or Catholic High, say so in the first message. Those schools write their own notes and do not follow the SEC timetable in the same way a neighbourhood secondary does. A tutor can still be a university student or an ex-MOE teacher. The fit is the subject and the school's materials, which you can tell us. The full list is on the Bishan tutors page.",
          ],
        },
        {
          h: "Rates are the island-wide table",
          p: [
            "Bishan postcodes do not add a surcharge. The hourly bands below are the same 2026/2027 table we publish for every town: part-time tutor, full-time tutor, and current or ex-MOE teacher, by level. You pay the tutor after the 2nd lesson. There is no agency fee and no deposit to Tutor Trust SG.",
          ],
        },
      ],
      faqs: [
        ["Does Bishan include Marymount and Upper Thomson?", "Yes. Those are the three subzones in the Bishan planning area we map: Bishan East, Marymount and Upper Thomson. Bishan, Marymount, Bright Hill and Upper Thomson are the MRT stations on our Bishan page."],
        ["Do you have tutors for Raffles Institution, Catholic High and Eunoia?", "Yes. Name the school and the subject. IP schools use their own notes and timelines. We match a tutor who can teach that subject to the school's materials. The school list itself is on the Bishan tutors page."],
        ["Is tuition more expensive in Bishan?", "No. Home tuition rates are the same across Singapore. The table on this page is the 2026/2027 table. Parents pay $0 agency fees and no deposit."],
        ["How do I request a tutor in Bishan?", "WhatsApp +65 9388 8700 or use get-a-tutor. Send Bishan East, Marymount or Upper Thomson, the school, the level and subject, and home or online. We usually send vetted, background-checked profiles within 24 hours. You pay only the tutor's hourly rate after the 2nd lesson."],
      ],
    },
    {
      slug: "home-tuition-bukit-timah",
      areas: ["Bukit Timah"],
      title: "Bukit Timah Home Tuition Guide | Tutor Trust SG",
      desc: "Home tuition in Bukit Timah, from Holland and Sixth Avenue to Beauty World, with 2026/2027 rates. $0 agency fee. Tutors usually within 24 hours.",
      h1: "Home tuition in Bukit Timah",
      eyebrow: "Central · Holland to Beauty World",
      crumbs: [["Tutors", "tutors/"], ["Tutors by location", "tutors/locations/"], ["Bukit Timah guide"]],
      nav: "locations",
      answer: "Home tuition in Bukit Timah covers a spread-out planning area, from Holland Road and Farrer Court to Sixth Avenue, Coronation Road, Hillcrest and Beauty World, plus Anak Bukit, Leedon Park, the Swiss Club area and Ulu Pandan. About {{tutors}} tutors in our database live in or near Bukit Timah. Many more travel from Clementi, Bukit Batok and Queenstown. The hourly rate is the same as in every other town. Parents pay $0 agency fees and no deposit.",
      nearby: ["Clementi", "Bukit Batok", "Queenstown", "Novena"],
      guideLinks: [["Bishan", "home-tuition-bishan/"], ["Jurong", "home-tuition-jurong/"]],
      sections: [
        {
          h: "Bukit Timah is several neighbourhoods",
          p: [
            "The Downtown Line crosses this estate: Botanic is outside the area, then Tan Kah Kee, Sixth Avenue, King Albert Park and Beauty World. Holland Village and Farrer Road are on the Circle Line and also fall in the Bukit Timah station list we use. A lesson at Sixth Avenue and a lesson at Beauty World are not the same journey.",
            "A large share of homes here are landed houses and condominiums rather than one town centre. Tell us the road or the condo. Tutors plan travel from that point. Someone living in Clementi can be a better weekly journey to Ulu Pandan than someone living at the other end of Bukit Timah.",
          ],
        },
        {
          h: "Schools on the Bukit Timah list",
          p: [
            "Primary schools in this planning area include Bukit Timah Primary, Henry Park Primary, Methodist Girls' School (Primary), Nanyang Primary, Pei Hwa Presbyterian Primary and Raffles Girls' Primary School. Secondary and IP schools on the list include Hwa Chong Institution, Methodist Girls' School (Secondary), Nanyang Girls' High, National Junior College and St. Margaret's Secondary. Hwa Chong Institution and National Junior College are the junior colleges listed.",
            "Many of these schools are Integrated Programme schools with their own curriculum. Say the school and the year (for example IP Year 3, or Primary 5 at Henry Park). The tutor prepares from that school's notes. Neighbourhood schools still in the area, such as Bukit Timah Primary and Pei Hwa, follow the MOE primary syllabus and the PSLE. The complete list is on the Bukit Timah tutors page.",
          ],
        },
        {
          h: "Travel, online lessons, and price",
          p: [
            "Do not assume a Bukit Timah address costs more per hour. Our table is island-wide. What does change is travel time in the late afternoon, especially along Bukit Timah Road. If the slot is tight, say so. Online lessons with the same tutor avoid the journey and use the same hourly rate.",
            "About {{kids}} residents in Bukit Timah are aged 5 to 19. Tuition demand is steady through primary and IP years. Asking earlier in the term gives a wider choice of days. Asking the week before a test still gets a shortlist, usually within 24 hours, with fewer tutors free at the popular 5pm to 7pm slots.",
          ],
        },
      ],
      faqs: [
        ["Which parts of Bukit Timah do tutors cover?", "The subzones we map are Anak Bukit, Coronation Road, Farrer Court, Hillcrest, Holland Road, Leedon Park, Swiss Club and Ulu Pandan. MRT stations on our Bukit Timah page include Holland Village, Farrer Road, Tan Kah Kee, Sixth Avenue, King Albert Park and Beauty World."],
        ["Do tutors travel to landed homes, or only condos near an MRT?", "Both. Send the road or the condo name. Tutors who live in Clementi, Bukit Batok, Queenstown or Novena often take Bukit Timah students because the drive or the bus is shorter than it looks on a town map."],
        ["Are rates higher in Bukit Timah?", "No. A part-time tutor, a full-time tutor and a current or ex-MOE teacher are priced from the same 2026/2027 table in every town. Parents pay $0 agency fees and no deposit."],
        ["Can you match IP schools such as Hwa Chong, Nanyang Girls' High or Raffles Girls' Primary?", "Yes. Those schools are on the Bukit Timah school list, along with Henry Park, MGS, NJC and others. Name the school and the subject. IP lessons follow that school's materials."],
      ],
    },
    {
      slug: "home-tuition-jurong",
      areas: ["Jurong East", "Jurong West"],
      title: "Jurong Home Tuition Guide | Tutor Trust SG",
      desc: "Home tuition in Jurong East and Jurong West, including Boon Lay, Lakeside and Taman Jurong. Schools, MRT stations and 2026/2027 rates. $0 agency fee.",
      h1: "Home tuition in Jurong",
      eyebrow: "West · Jurong East and Jurong West",
      crumbs: [["Tutors", "tutors/"], ["Tutors by location", "tutors/locations/"], ["Jurong guide"]],
      nav: "locations",
      answer: "Jurong is two planning areas, not one town. Jurong East (Teban Gardens, Toh Guan, Yuhua East and Yuhua West) is the regional centre around Jurong East MRT. Jurong West (Boon Lay Place, Hong Kah, Jurong West Central, Taman Jurong, Wenya and Yunnan) is much larger. Together we estimate about {{tutors}} tutors in our database live in or near these two areas. Rates are the same island-wide table. Parents pay $0 agency fees and no deposit.",
      nearby: ["Clementi", "Bukit Batok", "Choa Chu Kang"],
      guideLinks: [["Woodlands", "home-tuition-woodlands/"], ["Bukit Timah", "home-tuition-bukit-timah/"]],
      areaPages: [
        ["Jurong East tutors, schools and map", "tutors/locations/jurong-east/"],
        ["Jurong West tutors, schools and map", "tutors/locations/jurong-west/"],
      ],
      sections: [
        {
          h: "Jurong East and Jurong West are different journeys",
          p: [
            "Jurong East MRT is the interchange. Chinese Garden MRT is the other station on our Jurong East list. Jurong West's stations on that list are Lakeside, Boon Lay and Pioneer, further west on the East-West Line. A tutor living beside Jurong East MRT is not automatically close to Yunnan or Pioneer.",
            "Jurong West has the larger school-age population of the two. Use the two town pages for the separate maps, tutor estimates and full school lists. This page is the overview parents need when they search 'Jurong' and are not sure which planning area the address falls in. If you know the MRT, name it in the first message.",
          ],
        },
        {
          h: "Schools, split by side of Jurong",
          p: [
            "Jurong East's primary schools on our list are Fuhua Primary, Jurong Primary and Yuhua Primary. Secondary schools listed there include Commonwealth Secondary, Crest Secondary and Jurongville Secondary. Jurong West's list is longer: primaries include Boon Lay Garden, Corporation, Frontier, Jurong West, Lakeside, Rulang, Shuqun, West Grove, Westwood and Xingnan. Secondaries include Boon Lay, Fuhua, Hua Yi, Jurong, Jurong West, Juying, Westwood, Yuan Ching, Yuhua, and River Valley High School, which is an IP school.",
            "There is no junior college inside the Jurong East list. River Valley High is the JC-level IP school on the Jurong West list. Families further toward Pioneer sometimes also name schools across the Choa Chu Kang border. Tell us the school rather than the estate alone, and we will match the subject. Both full lists sit on the Jurong East and Jurong West tutor pages.",
          ],
        },
        {
          h: "How matching works for a weekly lesson in the west",
          p: [
            "Most tutors travel 20 to 40 minutes. From Jurong East to Pioneer can be longer than that at 6pm, so we would rather offer a tutor in Jurong West or Boon Lay than one crossing from the east of the island. Online is the alternative when the subject tutor you prefer does not live in the west. The hourly rate does not change with the estate.",
            "Send the MRT (Jurong East, Chinese Garden, Lakeside, Boon Lay or Pioneer), the school, the level and subject, and whether the lesson is at home. We shortlist vetted, background-checked tutors, usually within 24 hours.",
          ],
        },
      ],
      faqs: [
        ["Is Jurong East the same area as Jurong West?", "No. They are separate URA planning areas. Jurong East includes Teban Gardens, Toh Guan and Yuhua. Jurong West includes Boon Lay, Hong Kah, Jurong West Central, Taman Jurong, Wenya and Yunnan. Each has its own tutors page with a map and school list."],
        ["Do you cover Boon Lay, Lakeside and Pioneer?", "Yes. Lakeside, Boon Lay and Pioneer are the MRT stations on our Jurong West list. Include the station in your message so the tutor's travel is realistic."],
        ["How much does home tuition in Jurong cost?", "The same as the rest of Singapore. The table on this page is the 2026/2027 hourly table by level and tutor type. Parents pay $0 agency fees and no deposit, and only the tutor's hourly rate after the 2nd lesson."],
        ["Where is the full school list?", "Primary, secondary and JC lists for each side are on the Jurong East tutors page and the Jurong West tutors page. Those pages also have the tutor estimates and the neighbourhood chips. This guide explains how the two areas fit together."],
      ],
    },
    {
      slug: "home-tuition-woodlands",
      areas: ["Woodlands"],
      title: "Woodlands Home Tuition Guide | Tutor Trust SG",
      desc: "Home tuition in Woodlands, Admiralty and Marsiling: schools and 2026/2027 rates. $0 agency fee. Tutor profiles usually within 24 hours.",
      h1: "Home tuition in Woodlands",
      eyebrow: "North · Woodlands, Admiralty, Marsiling",
      crumbs: [["Tutors", "tutors/"], ["Tutors by location", "tutors/locations/"], ["Woodlands guide"]],
      nav: "locations",
      answer: "Home tuition in Woodlands covers Woodlands East, Woodlands South, Woodlands West, Woodgrove, Midview and North Coast, which takes in Admiralty and Marsiling. About {{tutors}} tutors in our database live in or near Woodlands. The North-South Line and the Thomson-East Coast Line both stop in the town. Rates match the island-wide 2026/2027 table. Parents pay $0 agency fees and no deposit.",
      nearby: ["Sembawang", "Yishun"],
      guideLinks: [["Tampines", "home-tuition-tampines/"], ["Jurong", "home-tuition-jurong/"]],
      sections: [
        {
          h: "Admiralty and Marsiling are part of this request",
          p: [
            "People sometimes search Admiralty or Marsiling separately. On the planning-area map we use, both sit inside Woodlands. Marsiling MRT and Admiralty MRT are on the North-South Line. Woodlands MRT is the interchange with the Thomson-East Coast Line. Woodlands North and Woodlands South are the other TEL stations on our list.",
            "The subzones are Midview, North Coast, Woodgrove, Woodlands East, Woodlands South and Woodlands West. About {{kids}} residents are aged 5 to 19, which is why weekday evenings fill quickly. Name the MRT. A tutor in Woodlands South is not standing outside Admiralty.",
          ],
        },
        {
          h: "A town of neighbourhood schools",
          p: [
            "Woodlands has a long primary list: Admiralty, Evergreen, Fuchun, Greenwood, Innova, Marsiling, Qihua, Riverside, Si Ling, Woodgrove, Woodlands and Woodlands Ring. The secondary list includes Admiralty, Christ Church, Evergreen, Marsiling, Riverside, Spectra, Woodgrove, Woodlands Ring, Woodlands Secondary and Singapore Sports School. Singapore Sports School is the only school on our Woodlands list with a JC section.",
            "That means a JC student living in Woodlands is often travelling to a college outside the town, or studying online. Say the college and the H1 or H2 subject. For primary and secondary, the school name is enough for the tutor to follow that school's weighted assessments. The full list and the map are on the Woodlands tutors page.",
          ],
        },
        {
          h: "Evenings in the north",
          p: [
            "Tutors who live in Sembawang and Yishun also take Woodlands students, and the reverse. The practical limit is the same 20 to 40 minute travel most tutors accept for a weekly lesson. If you need a 4.30pm slot in Woodlands West, say that at the start. Online lessons keep the same tutor and the same hourly rate when travel does not work.",
            "The price does not go up because the town is in the north. You pay the tutor's hourly rate after the 2nd lesson. Tutor Trust SG does not charge an agency fee or a deposit.",
          ],
        },
      ],
      faqs: [
        ["Do you have tutors in Admiralty and Marsiling?", "Yes. Both are inside the Woodlands planning area on our map. Admiralty MRT and Marsiling MRT are on the Woodlands station list, with Woodlands, Woodlands North and Woodlands South."],
        ["Are there JC tutors for students who live in Woodlands?", "Yes. Singapore Sports School is the JC listed inside Woodlands itself. Students at other junior colleges who live in Woodlands can have lessons at home or online. Send the college and the subject."],
        ["How much does Woodlands home tuition cost?", "The same 2026/2027 hourly rates as the rest of Singapore, by level and by tutor type (part-time, full-time, or current or ex-MOE teacher). The table is on this page. Parents pay $0 agency fees and no deposit."],
        ["How do I ask for a Woodlands tutor?", "WhatsApp +65 9388 8700 or use get-a-tutor. Send the neighbourhood or MRT, the school, the level and subject, and home or online. We usually send a shortlist of vetted, background-checked tutors within 24 hours. You pay only the tutor's hourly rate after the 2nd lesson. UEN 53472477M."],
      ],
    },
  ],
};

const batch = require("./intent-batch.js");
for (const s of data.subjects) {
  if (s.slug === "psle-english-tuition" || s.slug === "psle-science-tuition") s.highlight = true;
}
for (const e of data.estates) {
  if (e.slug === "home-tuition-jurong") {
    e.highlight = true;
    e.place = "Jurong";
    e.chip = "Jurong East and Jurong West";
  }
}
data.subjects.push(...batch.subjects);
data.estates.push(...batch.estates);
module.exports = data;
