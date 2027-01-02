// Free notes and papers pages get most of the site's search clicks. This maps each
// /resources/ page to the 1-to-1 tuition page for the same level and subject, so those
// pages pass readers (and link weight) to the pages that answer "X tuition" searches.
const LV = {
  primary: { hub: "subjects/primary/", hubLabel: "All primary school tuition (P1 to P6, PSLE)" },
  secondary: { hub: "subjects/secondary/", hubLabel: "All secondary school tuition (Sec 1 to 4, G1 to G3)" },
  jc: { hub: "subjects/jc/", hubLabel: "All JC tuition (A-Level H1 and H2)" },
};

function levelOf(p) {
  if (/^(p[1-6]-|psle-|primary-|p1-registration|primary-4-to-psle)/.test(p)) return "primary";
  if (/^(jc|general-paper|gp-model-essays)/.test(p)) return "jc";
  if (/^(sec-|lower-sec-|secondary-|a-math|e-math|when-to-start-sec-1|full-subject-based-banding|how-to-appeal-secondary|preparing-for-secondary-1|o-level-results|dsa-sec)/.test(p)) return "secondary";
  const m = p.match(/^(?:english|chinese)-practice-papers\/sec-/); if (m) return "secondary";
  return null;
}

function subjectOf(p) {
  if (/a-math/.test(p)) return "a-maths";
  if (/math/.test(p)) return "maths";
  if (/english/.test(p)) return "english";
  if (/physics/.test(p)) return "physics";
  if (/chemistry/.test(p) && !/biology/.test(p)) return "chemistry";
  if (/biology/.test(p) && !/chemistry/.test(p)) return "biology";
  if (/science/.test(p)) return "science";
  if (/chinese/.test(p)) return "chinese";
  if (/malay/.test(p)) return "malay";
  if (/tamil/.test(p)) return "tamil";
  if (/economics/.test(p)) return "economics";
  if (/general-paper|(^|\/)gp(-|\/|$)/.test(p)) return "gp";
  if (/history|geography|literature|social-studies|humanities/.test(p)) return "humanities";
  if (/poa/.test(p)) return "poa";
  return null;
}

// Returns { href, label, hub, hubLabel } (hrefs relative to the site root) or null
function tuitionFor(url) {
  const m = url.match(/^\/resources\/(.+?)\/?$/); if (!m) return null;
  const p = m[1];
  const lv = levelOf(p); if (!lv) return null;
  const s = subjectOf(p);
  const upper = /^(p[56]-|psle-|primary-practice-papers\/p5-)/.test(p) || /^psle-practice-papers/.test(p);
  const lowerSec = /^(sec-[12]-|lower-sec-)/.test(p) || /(english|chinese)-practice-papers\/sec-[12]/.test(p);
  const T = {
    primary: {
      maths: ["subjects/primary/maths/", "PSLE and primary Maths tuition"],
      english: upper ? ["psle-english-tuition/", "PSLE English tuition"] : ["subjects/primary/english/", "Primary English tuition"],
      science: upper ? ["psle-science-tuition/", "PSLE Science tuition"] : ["subjects/primary/science/", "Primary Science tuition"],
      chinese: ["primary-chinese-tuition/", "Primary Chinese tuition"],
      malay: ["malay-tuition/", "Malay tuition"],
      tamil: ["tamil-tuition/", "Tamil tuition"],
    },
    secondary: {
      maths: ["subjects/secondary/e-maths/", "E-Maths tuition"],
      "a-maths": ["subjects/secondary/a-maths/", "A-Maths tuition"],
      english: ["subjects/secondary/english/", "Secondary English tuition"],
      physics: lowerSec ? ["sec-1-2-science-tuition/", "Lower Secondary Science tuition"] : ["secondary-physics-tuition/", "Secondary Physics tuition"],
      chemistry: lowerSec ? ["sec-1-2-science-tuition/", "Lower Secondary Science tuition"] : ["secondary-chemistry-tuition/", "Secondary Chemistry tuition"],
      biology: lowerSec ? ["sec-1-2-science-tuition/", "Lower Secondary Science tuition"] : ["secondary-biology-tuition/", "Secondary Biology tuition"],
      science: lowerSec ? ["sec-1-2-science-tuition/", "Lower Secondary Science tuition"] : ["subjects/secondary/sciences/", "Secondary Science tuition"],
      chinese: ["chinese-tuition/", "Secondary Chinese tuition"],
      malay: ["malay-tuition/", "Malay tuition"],
      tamil: ["tamil-tuition/", "Tamil tuition"],
      humanities: ["secondary-humanities-tuition/", "Secondary Humanities tuition"],
      poa: ["subjects/secondary/poa/", "POA tuition"],
    },
    jc: {
      maths: ["subjects/jc/h2-maths/", "JC H2 Maths tuition"],
      physics: ["subjects/jc/h2-physics/", "JC H2 Physics tuition"],
      chemistry: ["subjects/jc/h2-chemistry/", "JC H2 Chemistry tuition"],
      biology: ["subjects/jc/h2-biology/", "JC H2 Biology tuition"],
      economics: ["subjects/jc/h2-economics/", "JC H2 Economics tuition"],
      gp: ["jc-gp-tuition/", "JC General Paper tuition"],
      humanities: ["subjects/jc/h2-humanities/", "JC H2 Humanities tuition"],
    },
  }[lv];
  const hit = s && T[s];
  const L = LV[lv];
  if (!hit) return { href: L.hub, label: L.hubLabel.replace(/^All /, "1-to-1 ").replace(/ \(.*\)$/, ""), hub: null, hubLabel: null, level: lv };
  return { href: hit[0], label: hit[1], hub: L.hub, hubLabel: L.hubLabel, level: lv };
}

module.exports = { tuitionFor };
