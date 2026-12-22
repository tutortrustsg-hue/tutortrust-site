/* JC (A-Level) practice papers: H2 subjects, added one by one. */
const N = set => (slug, label) => `<a href="../${set}/${slug}/">${label}</a>`;
const MF = "Paper 1 (3 hours, 100 marks: 12 Pure Mathematics questions including a real-world application question) and Paper 2 (3 hours, 100 marks: Section A Pure Mathematics with 4 questions for 40 marks, and Section B Probability and Statistics with 7 questions for 60 marks, including a real-world application question)";
module.exports = T => ({
  id: "jc", label: "JC (A-Level)", subject: "JC", about: "Pre-university education", notes: "", notesName: "Free JC Notes",
  title: "Free A-Level Practice Papers with Answers: H2 Maths (JC Prelim Style) | Tutor Trust SG",
  desc: "Free A-Level practice papers with answer keys for JC students: H2 Mathematics (9758) Paper 1 and 2 in the SEAB format. Printable PDFs, no sign-up.",
  h1: "Free A-Level (JC) Practice Papers with Answers",
  heroP: "Original JC prelim-style papers written to the SEAB A-Level syllabuses, with full answer keys and marking notes. Free, no sign-up.",
  answer: `Free A-Level practice papers with answers for JC students, written by Tutor Trust SG. The H2 Mathematics (9758) paper follows the SEAB format: ${MF}. The answer key gives every answer with working and method marks. All questions are original. More H2 subjects are being added.`,
  fmtLead: "H2 Mathematics (9758) has two 3-hour papers, each worth 100 marks and 50% of the grade. Each paper includes at least one real-world application question worth 12 or more marks.",
  fmtCols: ["H2 Mathematics (9758)"],
  fmtRows: [["Papers", "Paper 1 (3 h) + Paper 2 (3 h)"], ["Marks", "100 + 100"], ["Questions", "P1: 12 Pure Maths · P2: Section A 4 Pure, Section B 7 Statistics"], ["Answer key", "Every answer, with working and method marks"]],
  hubBlurb: "JC2 · H2 Mathematics (9758), Paper 1 and 2",
  examShort: "A-Level", formatOf: "the A-Level papers", updated: "2026-12-23",
  step1: "Print at 100% on A4 and time each paper: 3 hours for Paper 1 and 3 hours for Paper 2, with a graphing calculator and the MF27 formula list.",
  step2: "Mark with the answer key. Give method marks for correct working, and redo every question you lost marks on a week later.",
  levels: [
    { key: "h2-maths", g: "JC2", short: "H2 Maths", crumb: "H2 Maths", subj: "H2 Maths", slug: "h2-maths", syllabus: "H2 Mathematics", about: "Mathematics",
      name: "H2 Mathematics (9758)", lvName: "H2 Mathematics (9758)", was: "SEAB 9758 format", color: "#1f3c88", tutorWord: "H2 Maths", who2: "JC",
      eduLevel: "Junior College 2 (A-Level)", target: "SEAB GCE A-Level H2 Mathematics (9758)", paperNoun: "Practice Paper",
      notes: "jc2-maths", notesName: "JC2 Maths Notes",
      title: "Free H2 Maths Practice Paper with Answers (A-Level 9758, Paper 1 & 2)",
      who: "For JC1 and JC2 students taking A-Level H2 Mathematics (9758). Prelim and A-Level revision.",
      heroP: "A full A-Level H2 Mathematics paper in the 9758 format: Paper 1 Pure Mathematics and Paper 2 Pure Mathematics and Statistics. Print it, time it, then mark it with the answer key.",
      answer: `The free H2 Mathematics (9758) practice paper by Tutor Trust SG follows the SEAB A-Level format: ${MF}. It covers inequalities, sequences and series, functions, graph transformations, complex numbers, vectors, differentiation, Maclaurin series, integration, differential equations, permutations, probability, binomial and normal distributions, hypothesis testing and regression. The answer key shows every answer with working and method marks.`,
      topics: [N("jc1-maths")("functions", "Functions"), N("jc1-maths")("graphs-transformations", "Graphs and transformations"), N("jc1-maths")("equations-inequalities", "Equations and inequalities"), N("jc1-maths")("sequences-series", "Sequences and series"), N("jc1-maths")("vectors", "Vectors"), N("jc1-maths")("differentiation", "Differentiation"), N("jc1-maths")("integration", "Integration"), N("jc2-maths")("complex-numbers", "Complex numbers"), N("jc2-maths")("maclaurin-series", "Maclaurin series"), N("jc2-maths")("differential-equations", "Differential equations"), N("jc2-maths")("normal-distribution", "Normal distribution"), N("jc2-maths")("hypothesis-testing", "Hypothesis testing")],
      style: "12 Pure Maths questions in Paper 1, then 4 Pure and 7 Statistics questions in Paper 2, with a related-rates tank problem and a regression question in real-world contexts." },
  ],
  faqs: [
    ["Are these real A-Level papers?", "No. Every question was written by Tutor Trust SG to follow the SEAB A-Level syllabus and format, without copying any school prelim or SEAB paper."],
    ["What is the H2 Maths (9758) exam format?", "Two 3-hour papers of 100 marks each. Paper 1 has 10 to 12 Pure Mathematics questions. Paper 2 has Section A (Pure Mathematics, 40 marks) and Section B (Probability and Statistics, 60 marks). Each paper includes a real-world application question worth at least 12 marks."],
    ["Can I use a graphing calculator?", "Yes. H2 Maths assumes an approved graphing calculator. Some questions ask for exact answers or working, so show your steps."],
    ["Are the answers included?", "Yes. The answer key gives every answer with working and where method marks are awarded."],
    ["Will there be papers for other H2 subjects?", "Yes. H2 Physics, Chemistry, Biology, Economics and General Paper are being written and will be added here."],
    ["Are the papers free?", "Yes. The PDFs are free to download and print for personal practice, with no sign-up. Please don't resell them or share them as your own."],
  ],
  levelFaq: {
    "h2-maths": [["How should I use this H2 Maths paper?", "Sit each paper in 3 hours with your graphing calculator and MF27. Mark it with the answer key, note which topics lost marks, and redo those questions after reviewing the notes."],
                 ["Where do JC students lose marks in H2 Maths?", "In unclear working for 'show that' and exact-value questions, missing solutions in inequalities and complex numbers, wrong hypotheses or conclusions in hypothesis testing, and not interpreting regression results in context."]],
  },
});
