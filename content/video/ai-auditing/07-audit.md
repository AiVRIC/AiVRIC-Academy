# Video script: Planning and running an AI audit

**Script, for approval.** AI Auditing & Security Architecture, lesson 7 of 8. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `07-audit.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/ai-auditing/audit.html` |
| Target length | 6½ to 6¾ minutes |
| Spoken words | about 945 |
| Chapters | Scope and criteria · Professional guidance · The audit, step by step · The evidence to ask for · Testing operating effectiveness |
| Bridge | None. This course names no product |

**Pronunciation.** Set in `_course.json`: ISO/IEC 42001: "ISO forty-two thousand and one"; NIST: "nist", one syllable; RMF: "R M F"; IIA: "I I A"; EU: "E U". "AI" is left as written; the voice reads it as two letters. `07-audit.scenes.json` adds two `say` entries: ISACA: "eye-sah-kuh", and "eperform" to "e-perform", so that "Reperform" and "reperformance" are sent to the voice as "Re-perform" and "re-performance". Larkspur: "LARK-spur", read as written. Numbers and dates are written as words: eight releases, two releases, four sources, January twenty twenty-five, seven kinds, four techniques; on screen they are digits. Not said: "Annex A" (AiVA says "its reference controls"; the screen shows "Annex A controls"), the framework's version number "1.0", "clauses 4 to 10", and the year the standards were issued, 2024, which is on screen only.

**Left to the written lesson.** The lesson has six teaching sections and the video has five beats. Section 1, "What an AI audit is", gives its definition to the opening of beat one; who runs an audit and the four shapes of audit (governance audit, system audit, thematic audit, readiness review) stay in the lesson. Also left there: what each source of criteria gives the auditor (the middle column of the table) and what a scope should name; the chatbot walkthrough; three of the seven kinds of evidence (human oversight records, incident and complaint logs, configuration and access); the detail of each test technique, including the permission test against retrieval and the populations to analyse; "In practice" steps 5 and 6 (the evidence request, naming specialists); and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Eight releases sampled" with "Every one has an evaluation record" beneath it, then "Rerun the evaluation" with "For two releases, the test set overlaps the training data", then "The control existed and ran" with "Its results could not be relied on". They clear for the title card: "Planning and running an AI audit".

**AiVA.**
You're auditing a fraud-scoring model. You sample eight of the year's releases, and every one has an evaluation record.

Then you rerun the evaluation. For two releases, the test set overlaps with the training data. The reported accuracy was inflated.

The control existed, and it ran. It just couldn't give reliable results.

This lesson shows you how to plan an audit that finds it.

## 2. Introduction (0:28)

**On screen.** Label "Lesson 7 of 8" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: scope and criteria; professional guidance; walkthroughs and the design of controls; evidence, and testing that controls operate.

**AiVA.**
Welcome back. The last lesson covered testing AI systems, from red teaming to continuous evaluation. This one is written from the auditor's side of the table.

You'll scope an audit and choose its criteria, apply professional guidance, use walkthroughs to assess design, and request the right evidence to test whether controls operate.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: scope and criteria (0:56)

**On screen.** Title: "An AI audit: evidence against agreed criteria". A two-column table, Source of criteria and Caution, built from the lesson's table. Its four rows appear as AiVA reaches each one: ISO/IEC 42001, NIST AI RMF, Internal policy, EU AI Act, each with the lesson's caution in a few words. One line lands beneath: scope in the organization's controls over the vendor.

**AiVA.**
Start with what an AI audit is: an independent, evidence-based evaluation of whether AI systems, and the controls around them, meet agreed criteria.

Those criteria have four sources. First, ISO/IEC 42001. Its reference controls apply only as selected in the statement of applicability, so check the exclusions.

Second, the NIST AI RMF. It's voluntary and outcome-based, so turn the outcomes you choose into testable control statements.

Third, internal policy: the most directly enforceable criteria. And fourth, the EU AI Act. Confirm the consolidated text before you treat a requirement as in force.

Choosing criteria is your most consequential planning decision. Agree them with management before fieldwork, so findings can't be dismissed later as your opinion.

Then scope. An audit that scopes out the vendor's model may leave the riskiest part of the system unexamined. Scope in the organization's controls over the vendor instead.

## 4. Beat two: professional guidance (1:57)

**On screen.** Title: "Professional guidance: what it shares". Six cards in two rows. The top row names the sources as AiVA does: Global Internal Audit Standards, AI Auditing Framework, ISACA guidance. The bottom row is what they share: Risk-based approach, Competence, Independence, with a few of the lesson's words under each. One line lands beneath: an auditor who designed a control should not be the one who audits it.

**AiVA.**
Next, professional guidance. Internal auditors work under the IIA's Global Internal Audit Standards, effective from January twenty twenty-five. They apply to AI engagements as to any other.

The IIA also publishes an Artificial Intelligence Auditing Framework, and ISACA publishes AI audit guidance and audit programs. Their materials change frequently, so use the current editions.

What they share is a risk-based approach: start from the AI register, and audit where the risk is highest.

They also stress competence. A team that can't read an evaluation report will fall back on checking that documents exist. So bring in specialists, and plan their involvement from the start.

And independence is easy to lose. Auditors are often asked to help design the AI governance framework. Advising is permitted with safeguards. But an auditor who designed a control should not later be the one who audits it.

## 5. Beat three: the audit, step by step (2:58)

**On screen.** Title: "The audit, step by step". The lesson's own figure, "The flow of an AI system audit": six stages from Plan to Follow up, with a dashed arrow back to the plan. Four short notes appear beside it as AiVA reaches them: documentation describes the intended design, not what was built; a walkthrough follows one real transaction, end to end; assess design by mapping each risk to its controls; no point testing a control that could not work.

**AiVA.**
Now the audit, step by step. It follows the familiar sequence, from plan through to follow up. What changes is the evidence at each step.

Take the second step: understand. The walkthrough matters more for AI than for most systems, because documentation often describes the intended design rather than what was built.

So follow one real transaction end to end: one claim, from intake, through the score and the handler's review, to the outcome and the log entry.

Walkthroughs routinely find that a control described in the model card happens only for some cases.

Then assess design. In a risk and control matrix, map each significant risk to the controls meant to address it. If they worked as described, would they reduce the risk to the accepted level?

A gap here is a design finding. And there's no point testing the operation of a control that could not work.

## 6. Beat four: the evidence to ask for (4:00)

**On screen.** Title: "The evidence to ask for". A two-column table, Evidence and What to check, with four of the seven rows of the lesson's table, each appearing as AiVA names it: Model card and datasheets, Evaluation and red team results, Change and release logs, Monitoring records. One line lands beneath: prefer evidence generated by systems during normal work.

**AiVA.**
Next, the evidence to ask for. The lesson lists seven kinds. Here are four.

A model card: does it match the deployed version? Evaluation and red team results: were the criteria set in advance, and tied to version identifiers?

Change and release logs: do they cover model, prompt, retrieval and guardrail changes, including provider-side model updates?

And monitoring records. Look for thresholds breached and what happened next, not just the dashboard.

One rule above all. Prefer evidence generated by systems during normal work, such as logs, tickets and pipeline records, over documents written for the audit.

A model card updated the week before fieldwork is a weaker source than a release pipeline that refuses to deploy without an evaluation record.

## 7. Beat five: testing operating effectiveness (4:50)

**On screen.** Title: "Would it work? Did it work?". Two panels. Left, "Design effectiveness": would the control address the risk, if it worked as described? Right, "Operating effectiveness": consistently, over the audit period, then the lesson's four techniques, one at a time: sampling, reperformance, independent testing, analytics on logs. One line lands beneath for the model-based guardrail: test it with a set of cases. For the last paragraph, Larkspur's result fills the left panel: the control existed and ran; test set independence was never checked.

**AiVA.**
Last, testing. Design effectiveness asks whether a control would address the risk if it worked as described. Operating effectiveness asks whether it did work, consistently, over the audit period.

There are four techniques. Sample manual controls: check each sampled release for an evaluation record, a sign-off and a link to the deployed version.

Reperform: rerun the team's evaluation against the production version, and compare the results with what was reported.

Test independently, with a few targeted prompts of your own. And run analytics on logs, to test whole populations.

Automated controls are often tested once. A deterministic filter fits that pattern. A model-based guardrail doesn't, because its behaviour depends on a model that may have been updated. Test it with a set of cases, and check how its version is controlled.

Remember those eight releases? That was Larkspur's internal audit. Sampling found a record every time. Only reperformance showed the design flaw: nobody checked the test set's independence.

## 8. Recap (5:55)

**On screen.** "Three things to take with you", then three short lines: "Agree the criteria before fieldwork" · "Understand before you test" · "Prefer evidence from normal work".

**AiVA.**
Three things to take with you.

Agree your criteria with management before fieldwork, and don't scope out the vendor's model.

Understand before you test: walk through one real transaction, and assess design before operation.

And prefer evidence that systems generate during normal work. Then reperform, because records can hide a design weakness.

## 9. Handoff (6:18)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (write an AI audit plan), the knowledge check. Final card: "Next lesson: Reporting findings and continuous assurance".

**AiVA.**
Now it's your turn. Work through the lesson below, then write an AI audit plan. Choose a system, set the criteria, plan the walkthroughs, and build a risk and control matrix.

Then take the knowledge check. The next lesson is reporting findings and continuous assurance. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| An audit of a fraud-scoring model samples eight of the year's releases and finds an evaluation record for every one; on rerunning the evaluation, two releases had a test set that overlapped with the training data, so the reported accuracy was inflated | Section 6, "Example" (eight of the year's twelve monthly releases; two releases) |
| The control existed and ran; it could not give reliable results | Section 6, "Example"; knowledge check 3, the explanation |
| The last lesson covered testing AI systems, from red teaming to continuous evaluation | The course outline (`course.json`), lesson 6, title and summary; it is only the "welcome back" line |
| This lesson is written from the auditor's side of the table | Section 1, second paragraph |
| The four things the lesson covers | The lesson's objectives (`audit.json`) |
| An AI audit is an independent, evidence-based evaluation of whether AI systems, and the controls around them, meet agreed criteria | Section 1, first sentence, word for word |
| Four sources of criteria: ISO/IEC 42001, the NIST AI RMF, internal policy, the EU AI Act | Section 2, the table (four rows) |
| ISO/IEC 42001: its reference controls (Annex A) apply only as selected in the statement of applicability; check the exclusions | Section 2, the table, row 1; section 8, "Statement of applicability" |
| NIST AI RMF: voluntary and outcome-based; turn the chosen outcomes into testable control statements | Section 2, the table, row 2; knowledge check 1 |
| Internal policy: the most directly enforceable criteria (on screen: also test the policy itself) | Section 2, the table, row 3 |
| EU AI Act: confirm the consolidated text before treating a requirement as in force | Section 2, the table, row 4 |
| Choosing criteria is the most consequential planning decision; agree them with management before fieldwork, so findings cannot later be dismissed as the auditor's opinion | Section 2, first paragraph |
| An audit that scopes out the vendor's model may leave the riskiest part of the system unexamined; scope in the organization's controls over the vendor | Section 2, last paragraph |
| Internal auditors work under the IIA's Global Internal Audit Standards, effective from January 2025 (on screen: issued 2024); they apply to AI engagements as to any other | Section 3, first paragraph |
| The IIA also publishes an Artificial Intelligence Auditing Framework (on screen: updated to address generative AI); ISACA publishes AI audit guidance and audit programs; their materials change frequently, so use the current editions | Section 3, first paragraph |
| What they share is a risk-based approach: start from the AI register, audit where the risk is highest | Section 3, second paragraph |
| They stress competence; a team that cannot read an evaluation report will fall back on checking that documents exist; bring in specialists and plan their involvement from the start | Section 3, second paragraph |
| Independence is easy to lose; auditors are often asked to help design the AI governance framework; advising is permitted with safeguards; an auditor who designed a control should not later be the one who audits it | Section 3, "Watch out" |
| The audit follows the familiar sequence, from plan to follow up (six stages on screen); what changes is the evidence at each step | Section 4, the figure and its caption |
| The second step is "Understand", with walkthroughs | Section 4, the figure |
| The walkthrough matters more for AI than for most systems, because documentation often describes the intended design rather than what was built | Section 4, first paragraph |
| Follow one real transaction end to end: one claim from intake, through the score and the handler's review, to the outcome and the log entry | Section 4, first paragraph (Larkspur's claims-triage model) |
| Walkthroughs routinely find that a control described in the model card happens only for some cases | Section 4, first paragraph; knowledge check 2 |
| Assess design: map each significant risk to the controls meant to address it; would they, if they worked as described, reduce the risk to the accepted level | Section 4, second paragraph |
| A risk and control matrix links each risk to its controls | Section 7, step 4; section 8, "Risk and control matrix"; objective 3 |
| Gaps are design findings; there is no point testing the operation of a control that could not work | Section 4, second paragraph |
| The lesson lists seven kinds of evidence | Section 5, the table (seven rows) |
| Model card: matches the deployed version. Evaluation and red team results: criteria set in advance, tied to version identifiers. Change and release logs: model, prompt, retrieval and guardrail changes all covered, including provider-side model updates. Monitoring records: thresholds breached and what happened next, not just the dashboard | Section 5, the table, rows 1 to 4 |
| Prefer evidence generated by systems during normal work, such as logs, tickets and pipeline records, over documents written for the audit | Section 5, last paragraph; knowledge check 5 |
| A model card updated the week before fieldwork is a weaker source than a release pipeline that refuses to deploy without an evaluation record | Section 5, last paragraph, word for word |
| Design effectiveness asks whether a control would address the risk if it worked as described; operating effectiveness asks whether it did work, consistently, over the audit period | Section 6, first paragraph, word for word |
| Four techniques: sampling manual controls, reperformance, independent testing, analytics on logs | Section 6, the list (four items) |
| Sampling: each release should have an evaluation record, a sign-off (the lesson adds "by the right person") and a link to the deployed version | Section 6, "Sampling manual controls" |
| Reperformance: rerun the team's evaluation against the production version and compare results with what was reported | Section 6, "Reperformance" |
| Independent testing: a few targeted tests, your own small set of test prompts | Section 6, "Independent testing" |
| Analytics on logs: test whole populations (the lesson adds "where data allows") | Section 6, "Analytics on logs" |
| Automated controls are often tested once; a deterministic filter fits the pattern; a model-based guardrail does not, because its behaviour depends on a model that may have been updated; test it with a set of cases and check how its version is controlled | Section 6, the paragraph after the list; knowledge check 4 |
| Larkspur's internal audit: sampling found evaluation records for all the releases sampled; reperformance showed the design flaw, that nobody checked the test set's independence | Section 6, "Example" |
| Recap: the existence of records can hide a design weakness | Knowledge check 3, the explanation |
| "Write an AI audit plan": choose a system, set the criteria, plan the walkthroughs, build a risk and control matrix (on screen: six steps, from choosing a system to naming specialists) | Section 7 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "Reporting findings and continuous assurance" | The course outline (`course.json`), lesson 8 |
