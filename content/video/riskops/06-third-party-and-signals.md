# Video script: Third-party risk, and how the signals arrive

**Script, for approval.** RiskOps: Risk Operations, lesson 6 of 6, the last lesson of the course. Follows `content/video/aiva-trainer-guide.md` and the models in `deal-cycle/` (`05-buying-process.md`, `08-renewal.md`), `selling-aivric/04-discovery-demo.md` and `cloudsignals/06-integrations-api-mcp.md`, and `pipeline/08-measurement.md` for how a course ends when its school continues. The Platform school continues, so the handoff points to its next course, Client Vision for Providers, after the certificate. What is on screen, and when, is in `06-third-party-and-signals.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/riskops/third-party-and-signals.html` |
| Target length | 6½ to 7 minutes (silent timing 6.70) |
| Spoken words | about 950 |
| Chapters | Third-party risk · Rating and watching vendors · How the signals arrive · The platform's decide stage · Observation to decision |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "AY-vrick", AIRE: "air", AISignals: "A I Signals", OTSignals: "O T Signals" (all set in `_course.json`). AI is left as written; the voice reads it as letters. "Plan of action and milestones" is said in full, in the previous lesson's title. RiskOps, CloudSignals, AIRE Agentic Mesh, Client Vision and the Sources page are read as written. The course titles are written with a colon ("RiskOps: Risk Operations"). Numbers are written as words (a thousand, forty minutes, six lessons, eighty percent); on screen they are digits. This lesson adds no `say` entries. Not said: the abbreviation TPRM (AiVA says "third-party risk management").

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats: section 4 (RiskOps as the platform's decide stage) is split in two, the hub and its remediation loop, and then the handoff from observation to decision. Harbor Group is not in this lesson and is not mentioned. Left to the lesson: that the third-party register is "the vendor equivalent of the risk register"; the examples of vendors (the payment processor, the cloud provider, the software vendors); that a vendor "that was solid two years ago may have let things slip since", and the examples of a change (a new data flow, an acquisition, a public incident); that elevated vendors are surfaced "so attention goes to them first", and that vendor audits put a vendor's history "in one place"; in the remediation loop, that the job "enters a remediation queue" and that RiskOps "updates risk posture in real time" (both are said in lesson 5's video); that the short list of decisions is one "the rest of the platform can act on and report"; that the register, "with its ratings and audit history in one place", is what makes the ongoing part "practical rather than aspirational"; that learning RiskOps is "learning how the whole platform turns observation into accountable action" (kept in the recap as the lesson's `tldr` has it); the five exercise steps in full; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one per paragraph: "A vendor is in the news for a breach", then "Do we use them? For what? How exposed are we?" with "Three urgent questions" beneath it. On the third paragraph they clear for the title card, "Third-party risk, and how the signals arrive".

**AiVA.**
A vendor is in the news for a breach.

Three questions become urgent at once. Do we use them? For what? And how exposed are we?

This lesson is about answering that without a scramble. And about where the findings come from.

## 2. Introduction (0:18)

**On screen.** Label "Lesson 6 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: what the third-party register holds; a vendor's rating, weighed against its role; how the Signals apps publish into RiskOps; RiskOps as the decide stage and hub.

**AiVA.**
Welcome back to the last lesson of RiskOps: Risk Operations. The last lesson covered projects, the plan of action and milestones, and the Request Hub. This one is about third-party risk, and how the signals arrive.

You'll see what the third-party register holds, and how to weigh a vendor's rating against its role.

Then how the Signals apps publish findings into RiskOps, and where RiskOps sits as the platform's decide stage and hub.

## 3. Beat one: third-party risk (0:49)

**On screen.** Title: "Third-party risk". Four rows, built top to bottom as AiVA reaches each: the third-party register (the organization's vendors, each assessed, rated and monitored); before onboarding (assessed, when you have the most leverage); in use (watched: a lifecycle, not just a moment); on a cadence (reassessed, especially when something changes).

**AiVA.**
Start with third-party risk. Most organizations now run more of their critical work through other companies than through their own systems.

A weakness in any of them can hurt you as surely as one of your own. And you have far less visibility into it.

The third-party register is the list of the organization's vendors, each assessed, rated and monitored for the risk it carries on the organization's behalf.

And third-party risk has a lifecycle, not just a moment. A vendor is assessed before it is onboarded, when you have the most leverage.

It is then watched while it is in use. And it is reassessed on a cadence, and especially when something changes.

Treat vendor risk as a one-time onboarding checkbox, and you end up depending on a company whose security quietly decayed years ago.

## 4. Beat two: rating and watching vendors (1:45)

**On screen.** Title: "Rating and watching vendors". Four cards, two by two, under the lesson's own headings, each appearing as AiVA names it: a grade and score (an overall rating and a cyber score); specific exposures (susceptibility to ransomware, probable loss from a breach); elevated vendors (rating or role puts them above the line); vendor audits (assessments and questionnaires you have run). One line lands beneath: a rating is an input to a decision, not the decision.

**AiVA.**
Next, rating and watching vendors. You cannot scan a vendor's cloud the way you scan your own. So third-party risk leans on external ratings.

RiskOps brings in vendor security ratings, through a ratings provider. So each vendor carries a graded view of its security posture.

A grade and score: an overall rating and a cyber score, so vendors can be compared and the weakest surfaced.

Specific exposures: signals such as susceptibility to ransomware, and an estimate of the probable loss a breach could cause.

Elevated vendors: the ones whose rating or role puts them above the line.

And vendor audits: the record of assessments and questionnaires you have run.

But a rating is an input to a decision, not the decision. A low-rated vendor you barely use may matter less than a well-rated one your whole business runs through.

That is why the register tracks not just the rating, but what the vendor does for you.

## 5. Beat three: how the signals arrive (2:51)

**On screen.** Title: "How the signals arrive". The lesson's own figure, without its caption: CloudSignals and AISignals on the left, signed events in the middle, and the RiskOps inbox on the right, with the line beneath that the flow is authorized by a connection key. The figure arrives when AiVA reaches the signed events. Four notes arrive beside it as AiVA makes each point: RiskOps scans nothing itself; signed events, no shared database; a connection key, from the Sources page; you can stop a source.

**AiVA.**
Now, how the signals arrive. RiskOps does not scan anything itself. The Signals apps publish into it.

CloudSignals publishes cloud findings. AISignals publishes the AI systems it discovers, and the risks it detects. OTSignals is still in build.

RiskOps aggregates and normalizes findings across all of them. That is what makes it the hub.

The apps do not reach into the RiskOps database, and RiskOps does not reach into theirs. Instead, each app sends signed events to RiskOps, which it receives and turns into things to decide.

Connecting a source is a deliberate act, with a key. A RiskOps workspace issues a connection key on its Sources page, and the Signals app is configured with it.

So the flow is authenticated and intentional. You know which sources feed your decisions, and you can stop one.

It's the same pattern throughout the platform: signed contracts and a gateway, never a shared database. So each app can be replaced or scaled without breaking the others.

## 6. Beat four: the platform's decide stage (4:00)

**On screen.** Title: "RiskOps as the platform's decide stage". Three columns, each appearing as AiVA reaches it: the Signals apps (feed findings and discovered assets); RiskOps, the hub (owned risks, treatments, exceptions and tracked remediation); the Vision apps (connect to RiskOps for the posture they report). The remediation loop lands beneath: a job to AIRE Agentic Mesh, re-tested by independent validation, so an item closes on proof rather than assertion.

**AiVA.**
Next, put it together. RiskOps sits at the center of the platform as its hub: the place decisions are made and kept.

The Signals apps feed it findings and discovered assets. RiskOps turns those into owned risks, treatments, exceptions and tracked remediation.

And the Vision apps connect to it, for the posture they report.

When a decision calls for a fix, RiskOps sends a job to AIRE Agentic Mesh.

An independent validation step re-tests the environment that was just changed, and reports the result back.

RiskOps then closes the findings. So a remediation item closes on proof rather than assertion.

## 7. Beat five: from observation to decision (4:42)

**On screen.** Title: "From observation to decision". Two panels. "The machine's job" fills on the left: ends at the observation; a thousand true things about your estate; none is a decision yet. "The human's job" fills on the right: begins at the judgement; registers, treatments, quantification, projects, vendor tracking; a short list of owned, defensible decisions. One line lands beneath: the tool is only as good as the judgement poured into it.

**AiVA.**
Last, the distinction from the first lesson. A Signals app can tell you a thousand true things about your estate. But none of them is a decision until a person in RiskOps makes it one.

The platform is deliberately built so that the machine's job ends at the observation, and the human's job begins at the judgement, with a clean, authenticated handoff between them.

Everything in this course is the human side of that handoff: the registers, the treatments, the quantification, the projects and the vendor tracking.

It is the discipline of turning a flood of observations into a short list of owned, defensible decisions.

That discipline is what a program is. And the tool is only as good as the judgement poured into it.

## 8. Recap (5:34)

**On screen.** "Three things to take with you", then three short lines: "A rating is an input, not the decision" · "Findings arrive as signed events" · "RiskOps is the hub, where decisions are made".

**AiVA.**
Three things to take with you.

A vendor's rating is an input to a decision, not the decision. Weigh it against what the vendor does for you.

Findings arrive from the Signals apps as signed events, authorized by a connection key.

And RiskOps is the hub. It is where the platform turns observation into accountable action.

## 9. Handoff (5:58)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (vendors and sources), the knowledge check (5 questions). Final card: "Course complete · Next course: Client Vision for Providers".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty minutes in a RiskOps workspace. Read the register, weigh rating against role, check elevated vendors, trace a source, and close the loop.

Then take the knowledge check. When you've completed all six lessons and scored eighty percent across the knowledge checks, sign in to claim your certificate.

After your certificate, the next course in the Platform school is Client Vision for Providers.

In RiskOps you can always see what was decided, by whom, and why. Now you can keep that record.

Thank you for learning with me.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A vendor in the news for a breach; "do we use them, for what, and how exposed are we", answered without a scramble | Section 1, second paragraph; knowledge check 1 |
| The lesson then closes the course by showing how the findings arrive from the Signals apps | Section 1, second paragraph |
| The last lesson is "Risk operations: projects, POA&M and the Request Hub" (POA&M said in full); this one is "Third-party risk, and how the signals arrive", the sixth of six | The course outline (`course.json`), lessons 5 and 6 |
| The four things the lesson covers | The lesson's objectives (`third-party-and-signals.json`) |
| Most organizations now run more of their critical work through other companies than through their own systems | Section 1, first paragraph |
| A weakness in any of them can hurt you as surely as one of your own, and you have far less visibility into it | Section 1, first paragraph |
| The third-party register: the definition, word for word | Section 1, "Definition" |
| Third-party risk has a lifecycle, not just a moment: assessed before it is onboarded, when you have the most leverage; watched while in use; reassessed on a cadence, and especially when something changes | Section 1, third paragraph |
| Treating vendor risk as a one-time onboarding checkbox is how organizations end up depending on a company whose security quietly decayed years ago | Section 1, third paragraph |
| You cannot scan a vendor's cloud the way you scan your own, so third-party risk leans on external ratings | Section 2, first paragraph; knowledge check 2 |
| RiskOps brings in vendor security ratings, through a ratings provider, so each vendor carries a graded view of its security posture | Section 2, first paragraph |
| A grade and score: an overall rating and a cyber score, so vendors can be compared and the weakest surfaced | Section 2, first tile |
| Specific exposures: signals such as susceptibility to ransomware and an estimate of the probable loss a breach could cause | Section 2, second tile |
| Elevated vendors: the ones whose rating or role puts them above the line | Section 2, third tile |
| Vendor audits: the record of assessments and questionnaires you have run | Section 2, fourth tile |
| A rating is an input to a decision, not the decision; a low-rated vendor you barely use may matter less than a well-rated one your whole business runs through, which is why the register tracks not just the rating but what the vendor does for you | Section 2, last paragraph; knowledge check 3 |
| RiskOps does not scan anything itself; the Signals apps publish into it | Section 3, first paragraph |
| CloudSignals publishes cloud findings; AISignals publishes the AI systems it discovers and the risks it detects; OTSignals is still in build | Section 3, first paragraph |
| RiskOps aggregates and normalizes findings across all of them, which is what makes it the hub | Section 3, first paragraph |
| The apps do not reach into the RiskOps database, and RiskOps does not reach into theirs; each app sends signed events to RiskOps, which it receives and turns into things to decide | Section 3, first paragraph; knowledge check 4; the figure (the lesson's only `<svg>`, index 0) |
| Connecting a source is a deliberate act with a key: a RiskOps workspace issues a connection key on its Sources page, and the Signals app is configured with it, so the flow is authenticated and intentional; you know which sources feed your decisions, and you can stop one | Section 3, second paragraph |
| The same pattern throughout the platform: apps integrate through signed contracts and a gateway, never by sharing a database, which is what lets each app be replaced or scaled without breaking the others | Section 3, second paragraph; knowledge check 5 |
| RiskOps sits at the center of the platform as its hub, the place decisions are made and kept | Section 4, first paragraph |
| The Signals apps feed it findings and discovered assets; it turns those into owned risks, treatments, exceptions and tracked remediation; the Vision apps connect to it for the posture they report | Section 4, first paragraph |
| When a decision calls for a fix, RiskOps sends a job to AIRE Agentic Mesh; an independent validation step re-tests the environment that was just changed and reports the result back to RiskOps, which closes the findings, so a remediation item closes on proof rather than assertion | Section 4, first paragraph |
| A Signals app can tell you a thousand true things about your estate, but none of them is a decision until a person in RiskOps makes it one | Section 4, second paragraph |
| The platform is deliberately built so that the machine's job ends at the observation and the human's job begins at the judgement, with a clean, authenticated handoff between them | Section 4, second paragraph |
| Everything in this course, the registers, the treatments, the quantification, the projects and the vendor tracking, is the human side of that handoff: the discipline of turning a flood of observations into a short list of owned, defensible decisions | Section 4, second paragraph |
| That discipline is what a program is, and the tool is only as good as the judgement poured into it | Section 4, second paragraph |
| RiskOps is where the whole platform turns observation into accountable action (recap) | Section 4, first paragraph; the lesson's `tldr` for the knowledge check (`third-party-and-signals.extras.json`) |
| About forty minutes in a RiskOps workspace: read the register, weigh rating against role, check elevated vendors, trace a source, close the loop | Section 5, first line and the five steps |
| The knowledge check has five questions (on screen) | `third-party-and-signals.json` (five checks) |
| Certificate: all six lessons completed, eighty percent across the knowledge checks, sign in to claim | `course.json` (six lessons; `assessment.pass` is 80) and the certificate wording the site builds (`tools/build.mjs`), not the lesson |
| The next course in the Platform school is Client Vision for Providers | `content/catalog.json` (the course after `riskops` in the Platform school; live), not the lesson |
| In RiskOps you can always see what was decided, by whom, and why | Lesson 1 (`what-riskops-is.html`), section 1: "the platform makes the judgement visible: you can always see what was decided, by whom, and why" |
