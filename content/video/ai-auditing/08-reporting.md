# Video script: Reporting findings and continuous assurance

**Script, for approval.** AI Auditing & Security Architecture, lesson 8 of 8, the last lesson of the course. Follows `content/video/aiva-trainer-guide.md` and the finished AI Governance models (`ai-governance/03-organizing.md`, and `07-operating.md` for how a course closes). What is on screen, and when, is in `08-reporting.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/ai-auditing/reporting.html` |
| Target length | about 6½ minutes |
| Spoken words | about 945 |
| Chapters | Writing an AI finding · Rating and remediation · Third-party models · Continuous monitoring · Evidence over time |
| Bridge | None. This course names no product |

**Pronunciation.** SOC 2: "sock two", ISO/IEC 42001: "ISO forty-two thousand and one" and EU: "E U" (all three set in `_course.json`). Type II: "type two", which the course file does not cover, so this lesson's scenes file adds one `say` entry for it. "AI" and "API" are left as written; the voice reads them as letters. Larkspur: "LARK-spur", read as written. Numbers are written as words (five parts, one case in a thousand, four things, seven candidates, six qualities, eight lessons, eighty percent). On screen only, never said: the course title with its "&".

**Left to the written lesson.** The rest of the Larkspur finding (its criteria, effect and recommendation, the three guidelines and the 412 documents in the index); the other organizational root causes; management action plans, interim mitigations and formal risk acceptance; two rows of the third-party evidence table (the ISO/IEC 27001 certificate and the EU AI Act documentation for general-purpose models); the Cloud Security Alliance's AI Controls Matrix, by name and date; the "Watch out" on accredited certification bodies and scope statements; four of the seven monitoring candidates (release gates, guardrail regression rates, inventory reconciliation, agent limits); three of the six evidence qualities (coverage, timeliness, integrity); and the key terms. The video says so where it picks from a list: "The lesson lists seven candidates. Here are three."

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines arrive one at a time: the draft finding in quotation marks, "The filter missed several encoded prompts", with "A draft finding, on your desk" beneath it; then "Recommendation: update the filter rules"; then "Why did the gap go unnoticed?" with "The finding doesn't say". They clear for the title card: "Reporting findings and continuous assurance".

**AiVA.**
A draft finding lands on your desk. The output filter missed several encoded prompts. Recommendation: update the filter rules.

Updating the rules closes one symptom. Nothing in the finding says why the gap went unnoticed.

This lesson is about findings that change something.

## 2. Introduction (0:19)

**On screen.** Label "Lesson 8 of 8" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: write an AI finding, down to root cause; rate it, and validate the fix; judge what third-party evidence proves; continuous control monitoring, with strong evidence.

**AiVA.**
Welcome back. Last time, you planned and ran an AI audit. This final lesson reports what it found.

You'll write an AI finding, rate it and validate the fix, judge what third-party evidence proves, and design continuous control monitoring, with strong evidence.

The full lesson is on this page. This video is the map.

## 3. Beat one: writing an AI finding (0:42)

**On screen.** Title: "An AI finding has five parts". A two-column table, Part and What it says, built from the lesson's own five rows, one at a time as AiVA names each part: Condition, Criteria, Cause, Effect, Recommendation, each with a few of the lesson's words. One line lands beneath: fixing the symptom closes one finding, fixing the cause prevents the next five.

**AiVA.**
Start with the finding. AI findings can drift into technical detail, or into vague concern. The standard structure every internal auditor learns fixes both, in five parts.

Condition: what you found, stated as fact, with the evidence and its extent.

Criteria: what should be, citing the agreed source.

Cause: why the gap exists, and why nobody noticed or prevented it.

Effect: the risk in business terms.

And the recommendation: what would fix the cause, not only the symptom, with an owner and a date.

Root cause is where AI findings most often fall short. At Larkspur, this course's fictional insurer, a low-privilege test account retrieved content from internal underwriting guidelines through the customer chatbot. The cause: its index was populated from a shared folder with no owner and no approval step.

Ask "why" until you reach a process, ownership or design decision someone can change. Fixing the symptom closes one finding. Fixing the cause prevents the next five.

## 4. Beat two: rating and remediation (1:48)

**On screen.** Title: "What weighs more for AI findings". Six cards, three by two. The first five arrive as AiVA names each factor: Scale, Who bears the harm, Reversibility, Detectability, Regulatory exposure, with a few of the lesson's words under each. A sixth, in a second colour: "Not novelty". One line lands beneath: close a finding only after retesting the condition, with the same number of attempts.

**AiVA.**
Next, rating. Use your organization's existing scale, so AI findings compete on the same terms as any other. Within it, five factors weigh more heavily for AI.

Scale. One case in a thousand is still many people at volume.

Who bears the harm. Customers, applicants or the public, who cannot see or contest the system, raise severity.

Reversibility. A wrong chatbot answer can be corrected. A declined claim may not.

Detectability. A failure that would surface in monitoring is less severe than one that would stay silent.

And regulatory exposure, such as a high-risk category under the EU AI Act.

Resist rating by novelty. A clever jailbreak against an internal summarizer, with no tools and no sensitive data, is usually low. A missing owner for a customer-facing index may be high.

Then remediation. Validate the fix: close a finding only after retesting the condition, with the same number of attempts used to find the issue. Not a single try.

## 5. Beat three: assurance over third-party models (2:55)

**On screen.** Title: "Assurance over third-party models". Two panels. Left, "What does it prove?", fills with three kinds of evidence as AiVA reaches each: SOC 2 Type II, ISO/IEC 42001, model cards, each with what it covers and what it does not. Right, "Check four things", fills with the lesson's four checks on a SOC 2 report: system description, carve-outs, complementary user entity controls, period and bridge letter. One line lands beneath: assurance about model behaviour comes from your own testing, monitoring and vendor controls.

**AiVA.**
Now the models you didn't build. Providers rarely allow customer audits, so you rely on what they publish or share. Ask what each piece proves.

A SOC 2 Type II report covers whether controls were designed and operated over a period. It doesn't usually cover model accuracy, bias, robustness or behaviour.

An ISO/IEC 42001 certificate covers the provider's AI management system, within the certificate's scope. Not the performance or safety of a particular model, nor any legal requirement.

Model cards and red team summaries are the provider's own account, not independent verification.

In a SOC 2 report, check four things. The system description: does it include the model service you use? Carve-outs: subservice organizations that may be excluded.

Complementary user entity controls: the controls the provider assumes you run. And the period: if it ended months ago, ask for a bridge letter.

Assurance about model behaviour in your own context comes from your own testing, monitoring and controls over the vendor.

## 6. Beat four: continuous control monitoring (4:03)

**On screen.** Title: "Continuous control monitoring". Six cards, three by two. Three monitors from the lesson's list arrive as AiVA names each: Gateway coverage, Retrieval permission tests, Oversight signals. Then three cards in other colours: "First and second lines", "Internal audit" with its question, and "Three questions". One line lands beneath: assess the monitoring, then rely on it.

**AiVA.**
Now, monitoring. An annual audit samples a year of activity once. AI systems change weekly.

Continuous control monitoring uses automated tests that run on a schedule, or on every change, and report control failures as they occur. The lesson lists seven candidates. Here are three.

Gateway coverage: model API calls or keys found outside the approved gateway.

Retrieval permission tests: scheduled queries from low-privilege test accounts that should return nothing sensitive.

And oversight signals: override rates and review times that suggest rubber-stamping.

These monitors belong to the first and second lines. Internal audit assesses whether the monitoring itself is reliable.

Are the tests complete and accurate? Are alerts acted on? Could anyone switch a test off without notice?

Once that's established, audit can rely on the monitoring.

## 7. Beat five: what good evidence looks like over time (4:57)

**On screen.** Title: "Weak evidence, strong evidence". The lesson's own table, Quality, Weak and Strong, built one row at a time as AiVA names each quality: Origin, Traceability, Outcome. One line lands beneath: strong evidence shows a control doing its job, not just existing.

**AiVA.**
Last, evidence. The test of an assurance program is not whether it passes one audit. It's whether each year's evidence is easier to produce, and more convincing, than the last.

The lesson compares weak and strong evidence on six qualities. Take three.

Origin. Weak: documents written for the audit. Strong: records generated during normal work.

Traceability. Weak: "the model was tested". Strong: test results linked to the versions that were deployed.

And outcome, which matters most. Weak evidence shows a control exists. Strong evidence shows the control caught something, and what happened next.

A guardrail log that shows blocked attacks. An override record that shows a reviewer disagreeing. These show a control doing its job, not just existing.

## 8. Recap (5:46)

**On screen.** "Three things to take with you", then three short lines: "Find the root cause" · "Know what third-party evidence proves" · "Make assurance continuous".

**AiVA.**
Three things to take with you.

Write every finding down to its root cause. Fixing the cause prevents the next five.

Know what third-party evidence proves. Assurance about model behaviour comes from your own testing.

And make assurance continuous, with evidence that shows a control doing its job.

## 9. Handoff (6:07)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (rewrite one finding and plan its monitor), the knowledge check. Final card: "Course complete: Claim your certificate".

**AiVA.**
Now it's your turn. Work through the lesson below, then rewrite one past finding and plan its monitor.

Then take the knowledge check. Complete all eight lessons, score eighty percent across the knowledge checks, and sign in to claim your certificate.

This course began with a hard question. How can an AI system be made to misbehave, what stops that, and how would an auditor know the stopping works? Keep asking it.

Thank you for learning with me.

---

## Fact check against the lesson

"The lesson" is `content/foundations/ai-auditing/reporting.html`; the knowledge checks are in `reporting.json`.

| Claim in the script | Where it is in the lesson |
|---|---|
| A draft finding says the output filter missed several encoded prompts, and recommends updating the filter rules; fixing the rule closes one symptom; the finding should say why the gap went unnoticed (cold open) | Knowledge check 1 and its explanation |
| Findings that change something (cold open) | Section 1, first paragraph: a finding that management cannot understand, cannot act on or can easily dispute changes nothing |
| The last lesson planned and ran an AI audit | The course outline (`course.json`), lesson 7, "Planning and running an AI audit", and `audit.html`; it is only the "welcome back" line |
| The four things the lesson covers | The lesson's objectives (`reporting.json`) |
| AI findings can drift into technical detail or into vague concern; the discipline that fixes both is the standard structure every internal auditor learns | Section 1, first paragraph |
| Five parts: condition, criteria, cause, effect, recommendation, and what each says | Section 1, the five rows; "condition, criteria, cause, effect and recommendation form" is in section 6, step 2 |
| The recommendation fixes the cause, not only the symptom, with an owner and a date | Section 1, "Recommendation" (the lesson adds "agreed with management as an action") |
| Root cause is where AI findings most often fall short | Section 1, the paragraph after the rows |
| Larkspur: a low-privilege test account retrieved content from internal underwriting guidelines through the customer chatbot; the index was populated from a shared folder with no owner and no approval step | Section 1, "Example" (the lesson gives three guidelines, and a scheduled job that populated the index) |
| Larkspur is the fictional insurer used in this course | Lesson 1 of the course (`attack-surface.html`, section 3): "Larkspur Mutual, the fictional insurer from AI Governance Fundamentals", not this lesson |
| Ask "why" until you reach a process, ownership or design decision someone can change; fixing the symptom closes one finding; fixing the cause prevents the next five | Section 1, the paragraph after the rows |
| Use the organization's existing rating scale, so AI findings compete for attention on the same terms as any other | Section 2, first paragraph |
| Five factors weigh more heavily for AI: scale, who bears the harm, reversibility, detectability, regulatory exposure, and the words said for each | Section 2, the checklist (five items; the lesson calls them "a few factors") |
| One case in a thousand still affects many people at volume | Section 2, "Scale" |
| A wrong chatbot answer can be corrected; a declined claim may not | Section 2, "Reversibility" |
| A high-risk category under the EU AI Act | Section 2, "Regulatory exposure" |
| Resist rating by novelty; a clever jailbreak against an internal summarizer with no tools and no sensitive data is usually low; a missing owner for a customer-facing index may be high | Section 2, the paragraph after the checklist; knowledge check 2 |
| Close a finding only after retesting the condition; validate with the same number of attempts used to find the issue, not a single try | Section 2, last paragraph |
| Providers rarely allow customer audits; assurance rests on what providers publish or share; what does each piece of evidence actually prove | Section 3, first paragraph |
| A SOC 2 Type II report covers whether controls were designed and operated over a period; it does not usually cover model accuracy, bias, robustness or behaviour | Section 3, the table, first row; knowledge check 3 |
| An ISO/IEC 42001 certificate covers the provider's AI management system within the certificate's scope; not the performance or safety of a particular model, nor any legal requirement | Section 3, the table, second row |
| Model cards and red team summaries are the provider's own account, not independent verification | Section 3, the table, fourth row |
| In a SOC 2 report, check four things: the system description (does it include the model service you use), carve-outs (subservice organizations may be excluded), complementary user entity controls (the controls the provider assumes you run), the period (if it ended months ago, ask for a bridge letter) | Section 3, the paragraph after the table; knowledge check 4 |
| Assurance about model behaviour in your own context comes from your own testing, monitoring and controls over the vendor | Section 3, the paragraph on industry efforts |
| An annual audit samples a year of activity once; AI systems change weekly | Section 4, first paragraph |
| Continuous control monitoring uses automated tests that run on a schedule, or on every change, and report control failures as they occur | Section 4, first paragraph; section 7, "Continuous control monitoring" |
| Seven candidates; gateway coverage, retrieval permission tests and oversight signals, and the words said for each | Section 4, the list (seven items; the first, fourth and sixth) |
| The monitors belong to the first and second lines; internal audit assesses whether the monitoring itself is reliable: tests complete and accurate, alerts acted on, whether anyone could switch a test off without notice; then audit can rely on the monitoring | Section 4, last paragraph; knowledge check 5 |
| The test of an assurance program is not whether it passes one audit but whether each year's evidence is easier to produce and more convincing than the last | Section 5, first paragraph |
| Six qualities; origin, traceability and outcome, weak and strong, in the lesson's words | Section 5, the table (six rows; the first, second and sixth) |
| The outcome row matters most; a guardrail log that shows blocked attacks; an override record that shows a reviewer disagreeing; a control doing its job, not just existing | Section 5, last paragraph |
| "Rewrite one finding and plan its monitor", on one finding from a past audit (on screen: six steps) | Section 6 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Certificate: all eight lessons completed, eighty percent across the knowledge checks, sign in to claim | `course.json` (eight lessons; `assessment.pass` is 80) and the certificate panel on the course page, not the lesson |
| The course began with a hard question: how can an AI system be made to misbehave, what stops that, and how would an auditor know the stopping works | Lesson 1 of the course (`attack-surface.html`, section 1, first paragraph: "This course asks a harder question"), not this lesson |
