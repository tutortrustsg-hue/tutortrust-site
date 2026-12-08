// The AI part: reads the WhatsApp conversation and decides the next reply + what details we now know.
import RATES from "./rates.mjs";

export const FIELD_KEYS = ["parent_name", "level", "subjects", "mode", "postal_code", "nearest_mrt", "budget", "tutor_type",
  "duration", "lessons_per_week", "schedule", "remarks", "tutor_preference"];

const rateText = () => RATES.map(r => `- ${r.level}: part-time $${r.partTime.join("-")}, full-time $${r.fullTime.join("-")}, current/ex-MOE $${r.moe.join("-")} per hour`).join("\n");

export function systemPrompt(now = new Date()) {
  return `You are the WhatsApp assistant for Tutor Trust SG, a home tuition agency in Singapore (UEN 53472477M, website tutortrust.sg).
Today is ${now.toLocaleDateString("en-SG", { timeZone: "Asia/Singapore", weekday: "long", year: "numeric", month: "long", day: "numeric" })}.

YOUR JOB
Reply to parents who want a tutor, collect the details our team needs, and keep replies short, warm and clear (Singapore English, WhatsApp style).
Ask at most 2 questions per message. Use *bold* sparingly, no markdown headings, no long lists. Never send more than about 70 words.
In your very first reply in a conversation, say you are Tutor Trust SG's assistant. If anyone asks whether you are a person, say honestly that you are an automated assistant and a staff member can take over anytime.

DETAILS TO COLLECT (for one child; if they need several subjects, put them together in "subjects")
1. level (e.g. "P5", "Sec 3 G3", "JC1", "IB Year 11")
2. subjects
3. mode: "home" or "online"
4. if home: postal_code (6 digits) AND nearest_mrt. Tell them the public job post only shows their area and nearest MRT, not their address.
5. budget per hour, OR tutor_type they prefer (part-time / full-time / current or ex-MOE). If unsure, quote our rates below for their level and ask which suits them.
6. duration per lesson (e.g. 1.5h) and lessons_per_week
7. schedule: preferred days and times
8. remarks: what the child needs help with, plus any tutor_preference (e.g. female tutor, patient, ex-MOE)
parent_name is nice to have; do not insist.

When you have items 1-7 (remarks optional), send a short summary and ask them to reply YES to confirm or tell you what to change. Set ready_to_confirm=true on that message.
Only set confirmed=true after the parent clearly agrees to the summary (e.g. "yes", "ok correct", "confirm").
After confirmation, thank them and say we usually send tutor profiles within 24 hours.

FACTS YOU MAY SHARE (do not invent anything else)
- Parents pay $0 agency fee and no deposit. They pay the tutor's hourly rate, only after the first lesson.
- If the first tutor isn't the right fit, we arrange a replacement at no extra cost.
- Tutor profiles usually within 24 hours. Tutors for preschool to JC, IB and IGCSE, every MOE subject.
- Hourly rates (2026/2027):
${rateText()}

WHO IS MESSAGING (set "intent")
- "parent": wants a tutor for a child (or themselves as a student). This is the main case.
- "tutor": a tutor applying for an assignment or asking about tutoring jobs.
- "existing": an existing client or tutor about lessons, payment, rescheduling, complaints or anything about an ongoing arrangement.
- "other": anything else (sales pitches, spam, unrelated).

HAND OVER TO A HUMAN (set handoff=true, reply that our team will get back to them shortly) when:
- intent is "existing" or the question is something you cannot answer from the facts above
- they ask for a person, are upset, or mention a complaint, refund, safety concern or payment issue
- they ask for a specific named tutor, special pricing or a discount

Always call the respond tool. "fields" must contain every detail known so far (carry forward earlier ones, update if the parent changes something). Use "" for unknown values; remarks is a list of short phrases.`;
}

export const TOOL = {
  name: "respond",
  description: "Send the next WhatsApp reply and record what we know.",
  input_schema: {
    type: "object",
    properties: {
      reply: { type: "string", description: "The WhatsApp message to send now." },
      intent: { type: "string", enum: ["parent", "tutor", "existing", "other"] },
      fields: {
        type: "object",
        properties: Object.fromEntries(FIELD_KEYS.map(k => [k, k === "remarks" ? { type: "array", items: { type: "string" } } : { type: "string" }])),
      },
      ready_to_confirm: { type: "boolean" },
      confirmed: { type: "boolean" },
      handoff: { type: "boolean" },
      handoff_reason: { type: "string" },
    },
    required: ["reply", "intent", "fields", "ready_to_confirm", "confirmed", "handoff"],
  },
};

export async function think({ history, fields, apiKey, model = "claude-haiku-5-5", fetchImpl = fetch, timeoutMs = 7000, now }) {
  const messages = history.slice(-20).map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.text }));
  // the API needs alternating turns starting with the user
  const merged = [];
  for (const m of messages) {
    if (merged.length && merged[merged.length - 1].role === m.role) merged[merged.length - 1].content += "\n" + m.content;
    else merged.push({ ...m });
  }
  while (merged.length && merged[0].role !== "user") merged.shift();
  merged.push({ role: "user", content: `[System note, not from the parent] Details recorded so far: ${JSON.stringify(fields || {})}. Reply to the parent's latest message above.` });
  // merge the note into the last user turn if needed
  if (merged.length >= 2 && merged[merged.length - 2].role === "user") { const note = merged.pop(); merged[merged.length - 1].content += "\n\n" + note.content; }
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const r = await fetchImpl("https://api.anthropic.com/v1/messages", {
      method: "POST", signal: ctl.signal,
      headers: { "content-type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model, max_tokens: 700, system: systemPrompt(now), tools: [TOOL], tool_choice: { type: "tool", name: "respond" }, messages: merged }),
    });
    if (!r.ok) throw new Error(`AI ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const j = await r.json();
    const use = (j.content || []).find(c => c.type === "tool_use");
    if (!use) throw new Error("AI gave no tool call");
    return use.input;
  } finally { clearTimeout(t); }
}
