/* Primary (P3 to P5) end-of-year practice papers, added level by level. PSLE (P6) papers are in psle.js. */
const N = set => (slug, label) => `<a href="../${set}/${slug}/">${label}</a>`;
const MF = "Paper 1 (no calculator, 1 hour 10 minutes, 50 marks: Booklet A with 10 one-mark and 8 two-mark multiple-choice questions, and Booklet B with 12 two-mark short-answer questions) and Paper 2 (calculator allowed, 1 hour 20 minutes, 50 marks: 5 two-mark short-answer questions and 10 structured questions worth 3 to 5 marks)";
module.exports = T => ({
  id: "primary", label: "Primary", subject: "Primary", about: "Primary education", notes: "", notesName: "Free Primary Notes",
  title: "Free Primary School Exam Papers with Answers (P5 End-of-Year) | Tutor Trust SG",
  desc: "Free primary school practice papers with answer keys: P5 Maths end-of-year paper in the PSLE-style format, with more levels and subjects being added. Printable PDFs.",
  h1: "Free Primary School Practice Papers with Answers",
  heroP: "Original end-of-year style papers for Primary 3 to 5, written to the MOE syllabus, with full answer keys. Free, no sign-up.",
  answer: `Free primary school practice papers with answers, written by Tutor Trust SG. The P5 Maths end-of-year paper follows the PSLE-style format now used by many schools: ${MF}. It covers the Primary 5 syllabus: whole numbers, fractions, decimals, percentage, ratio, rate, area of triangle, volume, angles and average. Each answer key shows every answer with working and method marks. All questions are original.`,
  fmtLead: "Many schools now set Primary 5 end-of-year Maths papers in the same format as the 2026 PSLE, so P5 pupils get used to it a year early.",
  fmtCols: ["P5 Mathematics"],
  fmtRows: [["Papers", "Paper 1 (no calculator, 1 h 10 min) + Paper 2 (calculator, 1 h 20 min)"], ["Marks", "50 + 50"], ["Questions", "P1: 18 MCQ + 12 short answer · P2: 5 short answer + 10 structured"], ["Answer key", "Every answer, with working and method marks"]],
  hubBlurb: "P5 · Maths end-of-year (PSLE-style format)",
  examShort: "End-of-year", formatOf: "the end-of-year papers", updated: "2026-12-23",
  step1: "Print at 100% on A4 and time each paper: Paper 1 in 1 hour 10 minutes without a calculator, and Paper 2 in 1 hour 20 minutes with a calculator.",
  step2: "Mark with the answer key, giving method marks for correct working. Redo every wrong question a week later without looking at the answer.",
  levels: [
    { key: "p5-maths", pri: 5, g: "P5", short: "P5 Maths", crumb: "P5 Maths", subj: "Maths", slug: "p5-maths", syllabus: "Mathematics", about: "Mathematics",
      name: "Primary 5 Mathematics", lvName: "Primary 5 Maths", was: "end-of-year format", color: "#1f3c88", tutorWord: "P5 Maths", who2: "P5",
      eduLevel: "Primary 5", target: "MOE Primary Mathematics syllabus (Primary 5)", paperNoun: "Practice Paper",
      notes: "p5-maths", notesName: "P5 Maths Notes",
      title: "Free P5 Maths Exam Paper with Answers (End-of-Year, Paper 1 & 2)",
      who: "For Primary 5 pupils preparing for end-of-year exams, and P6 pupils revising P5 topics before the PSLE.",
      heroP: "A full Primary 5 Maths end-of-year paper in the PSLE-style format: Paper 1 (Booklets A and B, no calculator) and Paper 2 (calculator allowed). Print it, time it, then mark it with the answer key.",
      answer: `The free P5 Maths exam paper by Tutor Trust SG follows the PSLE-style format: ${MF}. It covers whole numbers to 10 million, order of operations, fractions, decimals, percentage (discount and GST), ratio, rate, area of triangles, volume of cubes and cuboids, angles in triangles and quadrilaterals, and average. The answer key shows every answer with working and method marks.`,
      topics: [N("p5-maths")("whole-numbers-order-of-operations", "Whole numbers"), N("p5-maths")("fractions-multiply-divide", "Fractions"), N("p5-maths")("decimals", "Decimals"), N("p5-maths")("percentage", "Percentage"), N("p5-maths")("ratio", "Ratio"), N("p5-maths")("rate", "Rate"), N("p5-maths")("area-of-triangle", "Area of triangle"), N("p5-maths")("volume-cube-cuboid", "Volume"), N("p5-maths")("angles-triangles-quadrilaterals", "Angles"), N("p5-maths")("average", "Average")],
      style: "18 MCQ, 12 short-answer questions, then 15 questions in Paper 2, including a fraction-of-remainder question, before-and-after ratio and a shaded triangle in a rectangle." },
  ],
  faqs: [
    ["Are these real school exam papers?", "No. Every question was written by Tutor Trust SG to follow the MOE syllabus and the format many schools use, without copying any school paper."],
    ["Is the P5 Maths paper in the new PSLE format?", "Yes. It follows the 2026 PSLE format, which many schools now use for Primary 5 end-of-year exams: Paper 1 and Paper 2 are each worth 50 marks."],
    ["Are the answers included?", "Yes. The answer key has every answer, the working, and where method marks are given in structured questions."],
    ["Will there be papers for P3, P4, Science and English?", "Yes. More primary levels and subjects are being added to this page."],
    ["Are the papers free?", "Yes. The PDFs are free to download and print for personal practice, with no sign-up. Please don't resell them or share them as your own."],
  ],
  levelFaq: {
    "p5-maths": [["How should my child use this P5 Maths paper?", "Do Paper 1 in 1 hour 10 minutes without a calculator, then Paper 2 in 1 hour 20 minutes with a calculator. Mark it with the answer key, then redo every wrong question a week later."],
                 ["Which P5 Maths topics are the hardest?", "Fractions of a remainder, before-and-after ratio, rate questions with two machines or taps, and area of shaded triangles inside rectangles. Drawing a model or labelling the figure first helps."]],
  },
});
