/* Sec 1 and Sec 2 (lower secondary) Science practice papers, end-of-year style. */
const N = set => (slug, label) => `<a href="../${set}/${slug}/">${label}</a>`;
const PF = "Paper 1 (20 multiple-choice questions, 20 marks, 30 minutes) and Paper 2 (structured and free response, 50 marks, 1 hour 15 minutes: Section A 40 marks, and Section B 10 marks with a choice of one from two questions)";
const lv = (n, extra) => ({ key: `sec-${n}`, g: "G3", short: `Sec ${n}`, crumb: `Sec ${n}`, sec: n, subj: "Science", slug: `sec-${n}-g3-science`, syllabus: "Lower Secondary Science", about: "Science",
  name: `Sec ${n} G3 Science`, lvName: `Sec ${n} G3 Science`, was: "Express level", tutorWord: `Sec ${n} Science`, ...extra });
module.exports = T => ({
  id: "lower-sec-science", label: "Sec 1 & 2 Science", subject: "Science", about: "Science", notes: "", notesName: "Lower Secondary Science Notes",
  title: "Free Sec 1 and Sec 2 Science Exam Papers with Answers | Tutor Trust SG",
  desc: "Free Sec 1 and Sec 2 Science end-of-year practice papers with answer keys. MCQ and structured questions on physics, chemistry and biology topics. Printable PDFs.",
  h1: "Free Sec 1 and Sec 2 Science Practice Papers with Answers",
  heroP: "End-of-year style Lower Secondary Science papers for Sec 1 and Sec 2 at G3 (Express) level, mixing physics, chemistry and biology topics, with full answer keys. Free, no sign-up.",
  answer: `Free Sec 1 and Sec 2 Science practice papers with answers, following the MOE Lower Secondary Science syllabus at G3 (Express) level. Each paper has ${PF}. Questions mix physics, chemistry and biology topics, as in a school end-of-year exam. Each answer key explains every MCQ answer and gives the marking points for each structured question.`,
  fmtLead: "Lower secondary Science is one subject, so each paper mixes physics, chemistry and biology topics. School formats vary: many schools set MCQ, structured and free-response sections, as these papers do.",
  fmtCols: ["Sec 1 Science", "Sec 2 Science"],
  fmtRows: [["Paper 1", "20 MCQ · 20 marks · 30 min", "20 MCQ · 20 marks · 30 min"], ["Paper 2", "50 marks · 1 h 15 min", "50 marks · 1 h 15 min"], ["Sections", "A: 40 marks · B: 10 marks, 1 of 2", "A: 40 marks · B: 10 marks, 1 of 2"], ["Topics", "Measurement, density, forces, matter, mixtures, cells, photosynthesis", "Energy, heat, light, sound, electricity, acids, reactions, digestion, transport, ecology"]],
  hubBlurb: "Sec 1 and Sec 2 Science · MCQ + structured · end-of-year style",
  examShort: "EOY", formatOf: "a lower secondary end-of-year Science paper", updated: "2026-12-21",
  step1: "Print at 100% on A4. Sit Paper 1 and Paper 2 in one go, timed as stated on their covers, with no notes.",
  step2: "Check the MCQ with the answer key and read the reason for each wrong answer. Mark the structured questions point by point and learn the key words examiners look for.",
  levels: [
    lv(1, { color: "#1f3c88", notes: "sec-1-biology", notesName: "Sec 1 Science Notes",
      who: "For Sec 1 students taking Science at G3. A good check before the end-of-year exam.",
      heroP: "An end-of-year style Lower Secondary Science paper for Sec 1 at G3: Paper 1 multiple choice and Paper 2 structured and free response. Print it, time it, then mark it with the answer key.",
      answer: `The free Sec 1 G3 Science practice paper by Tutor Trust SG has ${PF}. It covers lab safety, measurement, density, forces, mass and weight, the particle model, elements, compounds and mixtures, separation techniques, classification, cells, diffusion and photosynthesis. The answer key explains every MCQ answer and gives the marking points for each structured question.`,
      topics: [N("sec-1-physics")("physical-quantities-measurement", "Measurement"), N("sec-1-physics")("density", "Density"), N("sec-1-physics")("forces", "Forces"), N("sec-1-physics")("mass-weight", "Mass and weight"), N("sec-1-chemistry")("particle-model-states", "The particle model"), N("sec-1-chemistry")("elements-compounds-mixtures", "Elements, compounds and mixtures"), N("sec-1-chemistry")("separation-techniques", "Separation techniques"), N("sec-1-biology")("classification-diversity", "Classification"), N("sec-1-biology")("cells-structure", "Cells"), N("sec-1-biology")("photosynthesis", "Photosynthesis")],
      style: "20 MCQ, then density of a liquid, forces, states of matter, separating mixtures and cells." }),
    lv(2, { color: "#0f766e", notes: "sec-2-biology", notesName: "Sec 2 Science Notes",
      who: "For Sec 2 students taking Science at G3. Covers the Sec 2 topics before subject choices for Sec 3.",
      heroP: "An end-of-year style Lower Secondary Science paper for Sec 2 at G3: Paper 1 multiple choice and Paper 2 structured and free response. Print it, time it, then mark it with the answer key.",
      answer: `The free Sec 2 G3 Science practice paper by Tutor Trust SG has ${PF}. It covers energy and work, heat transfer, light, sound, electric circuits, atoms and molecules, chemical changes, acids and alkalis, air, digestion, respiration, transport in plants and humans, reproduction and ecology. The answer key explains every MCQ answer and gives the marking points for each structured question.`,
      topics: [N("sec-2-physics")("work-energy-power", "Energy, work and power"), N("sec-2-physics")("heat-transfer", "Heat transfer"), N("sec-2-physics")("light", "Light"), N("sec-2-physics")("sound-waves", "Sound"), N("sec-2-physics")("electricity-basics", "Electric circuits"), N("sec-2-chemistry")("acids-alkalis", "Acids and alkalis"), N("sec-2-chemistry")("chemical-reactions", "Chemical reactions"), N("sec-2-biology")("digestion-enzymes", "Digestion"), N("sec-2-biology")("transport-humans", "Transport in humans"), N("sec-2-biology")("ecology", "Ecology")],
      style: "20 MCQ, then work and power, heat transfer, light and sound, circuits, acids, digestion and ecology." }),
  ],
  faqs: [
    ["Are these real school Science papers?", "No. Every question was written by Tutor Trust SG to follow the MOE Lower Secondary Science syllabus and the style of school end-of-year exams, without copying any school's paper."],
    ["What level are the papers set at?", "G3 (Express) level. G2 students can use them as stretch practice; most of the MCQ and the shorter structured questions suit G2 too."],
    ["My child's school teaches topics in a different order. Can we still use the papers?", "Yes. Schools order the lower secondary topics differently, so skip any question on a topic your child has not learnt yet. Each question's topic is listed on the paper's page."],
    ["Are the answers included?", "Yes. Each paper has a separate answer key with the MCQ answers and a short reason for each, plus marking points for every structured question."],
    ["What comes after Sec 2 Science?", "In Sec 3, students take pure or combined sciences. We also have free Sec 3 and Sec 4 Physics, Chemistry, Biology and Combined Science papers."],
    ["Are the papers free?", "Yes. All the PDFs are free to download and print for personal practice, with no sign-up. Please don't resell them or share them as your own."],
  ],
  levelFaq: {
    "sec-1": [["What is in the Sec 1 Science end-of-year exam?", "Most schools set MCQ, structured and free-response questions on the Sec 1 topics, such as measurement, matter, mixtures and cells. Check your school's format, as marks and timings differ."],
              ["How can my child do better in Sec 1 Science?", "Learn the key words for each topic, practise short explanations (one point per mark), and always show working and units in calculations such as density."]],
    "sec-2": [["What is in the Sec 2 Science end-of-year exam?", "Most schools set MCQ, structured and free-response questions on the Sec 2 topics, such as energy, light, electricity, acids, the human body and ecology. Check your school's format."],
              ["Does Sec 2 Science affect subject choices in Sec 3?", "Yes. Many schools use Sec 2 results to decide whether students take pure sciences or combined science in Sec 3, so the end-of-year exam matters."]],
  },
});
