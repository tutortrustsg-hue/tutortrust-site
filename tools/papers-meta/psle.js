/* PSLE (Primary 6) practice papers: Standard Maths (2026 format), with Science and English added as they are written. */
const N = set => (slug, label) => `<a href="../${set}/${slug}/">${label}</a>`;
const MF = "Paper 1 (no calculator, 1 hour 10 minutes, 50 marks: Booklet A with 10 one-mark and 8 two-mark multiple-choice questions, and Booklet B with 12 two-mark short-answer questions) and Paper 2 (calculator allowed, 1 hour 20 minutes, 50 marks: 5 two-mark short-answer questions and 10 structured questions worth 3 to 5 marks)";
module.exports = T => ({
  id: "psle", label: "PSLE", subject: "PSLE", about: "Primary education", notes: "", notesName: "Free Primary Notes",
  title: "Free PSLE Practice Papers with Answers (2026 Format) | Tutor Trust SG",
  desc: "Free PSLE-style practice papers with answer keys for Primary 6, starting with Standard Maths in the new 2026 format (Paper 1 and Paper 2). Printable PDFs.",
  h1: "Free PSLE Practice Papers with Answers",
  heroP: "Original PSLE-style papers for Primary 6, written to the latest SEAB formats, with full answer keys and marking notes. Free, no sign-up.",
  answer: `Free PSLE practice papers with answers for Primary 6, written by Tutor Trust SG. The PSLE Standard Maths paper follows the 2026 PSLE format: ${MF}. The answer key gives every answer with working and method marks. All questions are original.`,
  fmtLead: "From 2026, PSLE Standard Maths gives equal weight to Paper 1 and Paper 2: each is worth 50 marks. Paper 1 is 1 hour 10 minutes without a calculator; Paper 2 is 1 hour 20 minutes with a calculator.",
  fmtCols: ["Paper 1 (no calculator)", "Paper 2 (calculator)"],
  fmtRows: [["Time", "1 h 10 min", "1 h 20 min"], ["Marks", "50", "50"], ["Questions", "Booklet A: 10 × 1-mark + 8 × 2-mark MCQ · Booklet B: 12 × 2-mark short answer", "5 × 2-mark short answer · 10 structured (3 to 5 marks)"], ["Answer key", "Every answer, with working", "Working and method marks [M1]"]],
  hubBlurb: "P6 · PSLE Standard Maths (2026 format)",
  examShort: "PSLE", formatOf: "the PSLE papers", updated: "2026-12-21",
  step1: "Print at 100% on A4. Do Paper 1 without a calculator in 1 hour 10 minutes, take a short break, then do Paper 2 with a calculator in 1 hour 20 minutes.",
  step2: "Mark with the answer key. For structured questions, give method marks for correct working even if the final answer is wrong, as PSLE markers do.",
  levels: [
    { key: "maths", g: "P6", short: "Maths", crumb: "Maths", subj: "Maths", slug: "psle-maths", syllabus: "Mathematics", about: "Mathematics",
      name: "PSLE Standard Maths", lvName: "PSLE Standard Maths", was: "2026 format", color: "#1f3c88", tutorWord: "PSLE Maths", who2: "P6",
      eduLevel: "Primary 6 (PSLE)", target: "MOE Primary Mathematics (PSLE Standard Mathematics 0008)", paperNoun: "Practice Paper",
      notes: "p6-maths", notesName: "P6 Maths Notes",
      title: "Free PSLE Maths Practice Paper with Answers (2026 Format, Paper 1 & 2)",
      who: "For Primary 6 pupils taking PSLE Standard Mathematics. Written to the new 2026 format.",
      heroP: "A full PSLE-style Standard Maths paper in the 2026 format: Paper 1 (Booklets A and B, no calculator) and Paper 2 (calculator allowed). Print it, time it, then mark it with the answer key.",
      answer: `The free PSLE Standard Maths practice paper by Tutor Trust SG follows the 2026 PSLE format: ${MF}. It covers whole numbers, fractions, decimals, percentage, ratio, speed, algebra, angles, circles, volume, pie charts, average and patterns, including before-and-after ratio, a meeting-point speed question and a circle area question. The answer key shows every answer with working and method marks.`,
      topics: [N("p6-maths")("fractions-division", "Fractions"), N("p6-maths")("percentage", "Percentage"), N("p6-maths")("ratio", "Ratio"), N("p6-maths")("speed", "Speed"), N("p6-maths")("algebra", "Algebra"), N("p6-maths")("circles", "Circles"), N("p6-maths")("volume", "Volume"), N("p6-maths")("geometry-unknown-angles", "Geometry and angles"), N("p6-maths")("pie-charts", "Pie charts"), N("p5-maths")("average", "Average")],
      style: "18 MCQ, 12 short-answer questions, then 15 questions in Paper 2 with a pie chart, a square-and-triangle angle question and a quarter-circle area." },
  ],
  faqs: [
    ["Are these real PSLE papers?", "No. Every question was written by Tutor Trust SG to follow the MOE Primary Mathematics syllabus and the PSLE format, without copying any school or SEAB paper."],
    ["What changed in the 2026 PSLE Maths format?", "From 2026, Paper 1 and Paper 2 are each worth 50 marks. Paper 1 is 10 minutes longer (1 hour 10 minutes) and Booklet B has 12 two-mark questions; Paper 2 is 10 minutes shorter (1 hour 20 minutes) with 5 short-answer and 10 structured questions."],
    ["Is this for Standard or Foundation Maths?", "Standard Mathematics. Foundation Maths has a different format and easier questions."],
    ["Are the answers included?", "Yes. The answer key has every answer, the working, and where method marks are given in structured questions."],
    ["Will there be PSLE Science and English papers?", "Yes. We are adding PSLE Science and English practice papers to this page."],
    ["Are the papers free?", "Yes. The PDFs are free to download and print for personal practice, with no sign-up. Please don't resell them or share them as your own."],
  ],
  levelFaq: {
    maths: [["How should my child use this PSLE Maths paper?", "Do it under exam conditions: Paper 1 without a calculator in 1 hour 10 minutes, then Paper 2 with a calculator in 1 hour 20 minutes. Mark it, then redo every wrong question without looking at the answer."],
            ["Where do pupils usually lose marks in PSLE Maths?", "In Paper 2 structured questions: missing working, wrong units, and before-and-after or fraction-of-remainder questions. Always show working, as method marks are given even when the final answer is wrong."]],
  },
});
