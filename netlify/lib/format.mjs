// Builds the Telegram channel post in Tutor Trust SG's house format, e.g.
//   #C846 P5 Maths $40-50/h
//   ONLINE   (or)   Location: Tampines / Pasir Ris area (near Tampines MRT)
//   Duration: 1.5h ...
import { areaFromPostal } from "./areas.mjs";

export const FEE_LINE = "*50% of first month fees goes to agency";
export const APPLY_LINE = (tg = "@sgtutortrust", wa = "93888700") => `Text assignment code to ${tg} or Whatsapp ${wa} to apply!`;

const clean = s => String(s ?? "").replace(/\s+/g, " ").trim();
const rate = b => {
  const s = clean(b).replace(/\s*(?:per|\/)\s*(?:h|hr|hour)\b.*$/i, "").replace(/\s/g, "");
  if (!s) return "";
  const n = s.match(/\d+(?:\.\d+)?/g);
  if (!n) return "";
  return n.length > 1 ? `$${n[0]}-${n[n.length - 1]}/h` : `$${n[0]}/h`;
};
const hours = d => { const s = clean(d); if (!s) return ""; const n = s.match(/\d+(?:\.\d+)?/); return n ? `${n[0]}h` : s; };
const perWeek = w => { const s = clean(w); if (!s) return ""; const n = s.match(/\d+/); return n ? `${n[0]}x` : s; };

export function publicLocation(f) {
  if (/online/i.test(f.mode || "")) return null;
  const area = areaFromPostal(f.postal_code) || clean(f.area);
  const mrt = clean(f.nearest_mrt).replace(/\s*mrt\s*(station)?$/i, "");
  if (area && mrt) return `${area} area (near ${mrt} MRT)`;
  if (mrt) return `Near ${mrt} MRT`;
  return area ? `${area} area` : "TBC";
}

export function formatPost(code, f, opts = {}) {
  const online = /online/i.test(f.mode || "");
  const title = [`#${code}`, clean(f.level), clean(f.subjects), rate(f.budget)].filter(Boolean).join(" ");
  const lines = [title];
  if (online) lines.push("ONLINE");
  else lines.push(`Location: ${publicLocation(f)}`);
  lines.push(`Duration: ${hours(f.duration) || "TBC"}`);
  lines.push(`Lessons per week: ${perWeek(f.lessons_per_week) || "TBC"}`);
  lines.push(`Tutoring days: ${clean(f.schedule) || "TBC"}`);
  const remarks = [].concat(f.remarks || []).map(clean).filter(Boolean);
  if (clean(f.tutor_preference)) remarks.push(clean(f.tutor_preference));
  if (remarks.length) lines.push("", "Remarks:", ...remarks.map(r => `- ${r.replace(/^[-•]\s*/, "")}`));
  lines.push("", FEE_LINE, "", APPLY_LINE(opts.tg, opts.wa));
  return lines.join("\n");
}

// Blank tutor profile form (the one staff currently send by hand)
export const TUTOR_FORM = `Kindly fill this up and we will forward your profile to the client! We will get back to you if you're selected! :)

Tutor's profile
*Name:*
*Contact no.:*
*Age:*
*Race:*
*Gender:*
*Nationality:*
*Region of stay*:
*Highest Qualification:*
*Current Occupation:*
*Tutor Type (FT/PT/Ex-/current MOE):*
*All teaching subjects and levels:*
*Years of teaching:*

Academic Results:

Schools attended:

Teaching method and how you would help the student improve:
(client looks at this write-up to select tutors)

How many students have you taught to date? Please list down their improvement in grades:

Have you taught in tuition centre? List down, if possible.

Availability (days and time):

*Preferred $rate/h:* `;

// A filled-in profile: has the form heading and several answered fields
export function looksLikeFilledProfile(text) {
  const t = String(text || "");
  if (!/tutor[’']?s profile/i.test(t)) return false;
  const answered = ["Name", "Contact no", "Highest Qualification", "Tutor Type", "teaching subjects", "Preferred \\$rate"]
    .filter(k => new RegExp(`${k}[^\\n]*?:\\*?[ \\t]*[^\\s*]`, "i").test(t)).length;
  return answered >= 3;
}

export const CODE_RE = /(?:^|[^A-Za-z0-9])#?(C-?\d{3,5}(?:-[A-Z])?)(?![A-Za-z0-9])/i;
export function findCode(text) { const m = String(text || "").match(CODE_RE); return m ? m[1].toUpperCase().replace(/^C-/, "C") : null; }
