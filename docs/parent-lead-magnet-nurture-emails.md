# Parent lead-magnet nurture emails

Ready-to-send sequence for parents who submit the checklist form on Tutor Trust SG. One sequence covers all three guides. Swap the guide name and link from the form's `guide` field.

Send from Tutor Trust SG, reply-to `tutortrustsg@gmail.com`. The form on each guide page is the Netlify Form named `parent-guide` (parent name, email, child's level, and which guide). It uses a honeypot field named `bot-field`. Turn on **Forms > Enable form detection** in the Netlify project, then redeploy, or new submissions will not be stored.

Keep every email to the checklist, the fees, and the shortlist. Do not offer another tutor at no charge. Do not tell a parent that a grade will go up.

Placeholders:

- `{{parent_name}}` — form field `name`
- `{{child_level}}` — form field `level`
- `{{guide_name}}` — form field `guide`
- `{{guide_url}}` — the page they used:
  - PSLE 2027 Parent Study Plan → https://tutortrust.sg/guides/psle-2027-parent-study-plan/
  - Sec 1 Transition Toolkit → https://tutortrust.sg/guides/sec-1-transition-parent-toolkit/
  - SEC and O-Level 2027 Parent Checklist → https://tutortrust.sg/guides/sec-o-level-2027-parent-checklist/

## Email 1 — Day 0: Guide delivery and one quick win

**Subject:** Your {{guide_name}}

**Preview:** One short task for tonight. Then stop.

Hi {{parent_name}},

Here is the guide you asked for: {{guide_name}}.

{{guide_url}}

You can read it on your phone, or open it on a computer and choose Print / Save as PDF. The ticks you make stay in that browser.

Quick win for tonight, about 15 minutes. Pick the subject you do **not** usually start with. If evenings have become a maths session by default, start with English, Science, or Mother Tongue instead.

Do the first unticked step for that subject only. Set a timer. When it ends, stop, even if the question is unfinished. Write down the one thing that got stuck.

That is the whole task. {{child_level}} does not need a second subject tonight.

If you would rather have a person look at one subject with you, vetted, background-checked tutors are usually shortlisted within 24 hours. Parents pay $0 agency fees and no deposit. You pay only the tutor's hourly rate, and only after the 2nd lesson. There is no need to book to use the checklist.

WhatsApp +65 9388 8700, or https://tutortrust.sg/get-a-tutor/

Tutor Trust SG · tutortrust.sg · UEN 53472477M

## Email 2 — Day 4: One WA1 tip for each subject

**Subject:** Before WA1: one task each for English, Science, Mother Tongue and Maths

**Preview:** Four short tasks. Not four past-year papers.

Hi {{parent_name}},

Weighted Assessment 1 has no national date. Your child's school sets the week, often in February, and prints it in the Term 1 calendar. Copy that date from the school letter, not from a group chat.

Until then, one task per subject is enough. Do not turn this into a second homework load.

**English.** One comprehension answer in your child's own words. If they copy a line from the passage, ask them to say it again without looking.

**Science.** One open-ended question. Before anyone writes, circle the command word: state, describe, or explain. Those words ask for different lengths of answer. A long paragraph without the science keyword does not score.

**Mother Tongue.** Ten minutes aloud, in the language they sit (Chinese, Malay or Tamil). They read a short paragraph, or they tell you one thing that happened this week. Silent worksheet time does not replace this.

**Maths.** Five questions on one weak topic, then stop. If two are wrong for the same reason, relearn that step before doing more questions. More papers on a shaky method practise the mistake.

If your child is in secondary school, use the same rule for Humanities: one source, one sentence that uses the source, then stop.

The weekend before WA1, do one timed set on the weakest of these subjects. Name that subject out loud first, so the evening does not drift to whichever book is already on the desk.

The checklist is still here: {{guide_url}}

Tutor Trust SG · tutortrust.sg · UEN 53472477M

## Email 3 — Day 10: A shortlist, if one subject is still stuck

**Subject:** If one subject is still stuck, we can shortlist a tutor

**Preview:** No deposit. You only pay the tutor after the 2nd lesson.

Hi {{parent_name}},

You have had the {{guide_name}} for ten days. If the checklist is enough, keep using it. You do not need to reply.

If one subject is still the one that stalls, we can shortlist vetted, background-checked tutors, usually within 24 hours. Tell us the level (you mentioned {{child_level}}) and the subject.

Parents pay $0 agency fees and no deposit. You pay only the tutor's hourly rate, and only after the 2nd lesson. Asking for a shortlist does not book anyone.

WhatsApp +65 9388 8700

or leave the details at https://tutortrust.sg/get-a-tutor/

The guide stays yours either way: {{guide_url}}

Tutor Trust SG · tutortrust.sg · UEN 53472477M
