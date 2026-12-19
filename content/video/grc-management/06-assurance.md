# Video script: Assurance: testing, evidence and audits

GRC Management Fundamentals, lesson 6 of 8. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `06-assurance.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/grc-management/assurance.html` |
| Target length | 6½ minutes |
| Spoken words | about 945 |
| Chapters | What assurance is · Design versus operating · Evidence that stands up · How audits work · Findings and corrective action |
| Bridge | Optional, last 10 seconds |

**Pronunciation.** AiVA: "AY-vuh" and AiVRIC: "AY-vrick". GRC: "G-R-C". SOC 2: "sock two". ISO 27001: "eye-so twenty-seven thousand and one". Type I and Type II: "type one", "type two". Stage 1 and Stage 2: "stage one", "stage two". CPA: spelled out, "C-P-A". HR: spelled out, "H-R". IT (in "IT forgot"): spelled out, "I-T", never the word "it". POA&M is not said; AiVA says "corrective action plan".

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one at a time: what the policy says (accounts disabled within one business day), then what the test found (three accounts active for a week). They clear for the lesson title.

**AiVA.**
Your policy says a leaver's accounts are disabled within one business day. Everyone says that's what happens.

Then a tester compares termination dates with deactivation times, and finds three accounts that stayed active for a week.

How do you know a control really works? That's this lesson.

## 2. Introduction (0:20)

**On screen.** "Lesson 6 of 8" and the lesson title. Then the four things the lesson covers, one line each, as AiVA names them.

**AiVA.**
Welcome back to GRC Management Fundamentals. This is lesson six: assurance.

In this video you'll learn how to tell a test of design from a test of operating effectiveness, what makes evidence audit-ready, how SOC 2 and ISO 27001 audits work, and how to turn a finding into a validated fix.

The full lesson is on this page. This video is the map.

## 3. Beat one: what assurance is, and who gives it (0:50)

**On screen.** The lesson's own figure, "The evidence chain", appears when AiVA says the checking follows a chain: Control, Test, Evidence, Finding, Corrective action, Retest, with the dashed loop back to the control. Beside it, the four levels of assurance appear one at a time as they are named, in the lesson's wording.

**AiVA.**
A control written in a policy is a promise. Assurance is the work of checking whether the promise is kept.

The checking follows a chain. A control is tested, and the test produces evidence. Evidence may reveal a finding, which gets a corrective action and a retest.

So who does the checking? Assurance comes in levels.

First, management self-assessment: control owners check their own controls.

Then second-line monitoring: security, risk or compliance functions test the first line's controls.

Then internal audit, the third line, independent of management.

And last, external audit or assessment: an independent firm or body issues a report or certificate outsiders can rely on.

Each level is more independent than the one before. And independence is what makes a conclusion worth relying on.

## 4. Beat two: design versus operating effectiveness (1:40)

**On screen.** Two panels side by side. Left: "Test of design" with its question. Right: "Test of operating effectiveness" with its question. Under each, short lines appear as AiVA reaches them, including what Big Venture's offboarding test found on each side. A closing line lands the point about inquiry.

**AiVA.**
Start with the test. Every control test answers one of two questions.

A test of design asks: would the control, as designed, meet its objective? The tester walks one instance through from start to finish.

A test of operating effectiveness asks: did the control actually operate, consistently and as designed, across a defined period? The tester checks instances from across that period.

Design comes first. There's no point sampling a control that could not work.

Take Big Venture, the fictional company this lesson follows. Its offboarding control passes on design. On operation, the tester finds those three accounts.

Most controls run too often to check every instance. So the tester, not the owner, picks a sample, spread across the whole period.

Testers combine four methods: inquiry, observation, inspection and re-performance. But inquiry alone is not evidence that a control operated.

## 5. Beat three: evidence that stands up (2:40)

**On screen.** The lesson's table of weak and strong evidence, three rows, each appearing as its control is named: quarterly access review, offboarding, backups. The rows stay up while AiVA names what the strong column has in common. A closing line: "Continuous collection beats the scramble".

**AiVA.**
Next in the chain: evidence. It turns "we do this" into "here is proof we did".

Take the quarterly access review. An email saying the reviews are done is weak. An identity-system export of every account, with each reviewer decision and sign-off date, is strong.

For offboarding, a hand-edited spreadsheet of leavers marked "done" is weak. The HR termination report matched to deactivation logs is strong.

For backups, a policy saying they run nightly is weak. Job logs and a dated restore test are strong.

The pattern: strong evidence covers every instance and the whole period, shows when and by whom, and comes straight from the system of record.

And collect it as each control runs. Big Venture prepared its Type I report by chasing screenshots, and found gaps too late to fix. Now gaps surface in the month they open.

## 6. Beat four: how audits work (3:40)

**On screen.** Six cards in two rows. Top row, SOC 2: Type I, Type II, bridge letter. Bottom row, ISO 27001: Stage 1, Stage 2, surveillance audits. Each card appears as it is named. A closing line: neither says an organization is secure.

**AiVA.**
Now external assurance. A SOC 2 report is issued by an independent CPA firm. There are two types.

Type I covers design at a point in time: were the controls suitably designed as of a specific date?

Type II covers design and operation over a period. Where a control did not operate as described, the report records an exception.

Months later, customers ask what has happened since. A bridge letter answers that. It comes from management, not the auditor, and carries only management's word.

For ISO 27001, an accredited certification body audits in two stages. Stage 1 reviews design and documentation, and judges readiness. Stage 2 tests whether the system is implemented and working.

Certification runs on a three-year cycle, with surveillance audits at least annually.

And remember: neither a SOC 2 report nor an ISO 27001 certificate says an organization is secure.

## 7. Beat five: findings and corrective action (4:40)

**On screen.** Five steps in a row, built left to right as AiVA follows Big Venture's finding: Severity, Root cause, Correction, Corrective action, Retest. A closing line: loosening the control is a risk decision, not a fix.

**AiVA.**
Last link: the finding. Follow Big Venture's three accounts.

First, severity. Rate each finding by the risk it leaves open. This one is high.

Then root cause. Ask why until the answer is something you can change. "IT forgot" is a symptom. "Deactivation waits on a ticket HR raises by hand" is a cause.

A correction fixes the instance: disable the accounts today. A corrective action removes the cause: feed HR terminations straight into the identity system. Both are needed.

Track the finding in a corrective action plan, with an owner and dated milestones. It closes when someone other than the owner validates the fix.

Big Venture's fix went live in February. In May, the second line tested every leaver since, and found each disabled within the day.

One warning. Rewriting the control to match what happened is not a fix. It's a decision for the risk owner.

## 8. Recap (5:45)

**On screen.** "Three things to take with you", then three short lines: "Design first, then operation" · "Evidence, collected as the control runs" · "A finding closes when the retest passes".

**AiVA.**
Three things to take with you.

Design comes first, then operation over a period. That also separates a Type I report from a Type II.

Strong evidence comes from the system of record, covers the whole period, and is collected as each control runs.

And a finding closes only when the retest passes, not when the owner says it's fixed.

## 9. Handoff (6:10)

**On screen.** Three steps for the page: work through the lesson, test one control yourself, take the knowledge check. Final card: "Next lesson: Running the program: cadence, metrics and reporting".

**AiVA.**
Now it's your turn. Work through the lesson below, then try the "test one control yourself" exercise. Pick a control that runs often, such as change approval or offboarding.

Then take the knowledge check. The next lesson is "Running the program: cadence, metrics and reporting". I'll see you there.

## 10. Bridge (optional, 6:30)

**On screen.** The still already used in the lesson's bridge panel (the POA&M, demo workspace), with the panel's title, "From finding to fix to proof". Label: "Demo workspace · sample data".

**AiVA.**
If you want to see a finding go from fix to proof, there's a short look at AiVRIC Enterprise Vision at the end of this page.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Accounts disabled within one business day; three accounts active for a week | Section 2, "Example" |
| "A control written in a policy is a promise"; assurance is the work of checking whether the promise is kept | Section 1, first paragraph |
| The chain: control tested, test produces evidence, evidence may reveal a finding, corrective action, retest | Section 1, the figure "The evidence chain" and its description |
| Four levels of assurance, each more independent; independence makes a conclusion worth relying on | Section 1, second paragraph and the four-row panel |
| Test of design and test of operating effectiveness, the two questions word for word | Section 2, the two tiles |
| Design comes first; no point sampling a control that could not work | Section 2 |
| Big Venture, a fictional company; offboarding passes on design, three accounts found on operation | Section 1 (Big Venture) and Section 2, "Example" |
| Most controls run too often to check every instance; the tester, not the owner, picks the sample, spread across the whole period | Section 3, "Sampling" |
| Four methods: inquiry, observation, inspection, re-performance; inquiry alone is not evidence that a control operated | Section 3 and its "Watch out" |
| Evidence turns "we do this" into "here is proof we did" | Section 4, first paragraph |
| Weak and strong evidence for the quarterly access review, offboarding and backups | Section 4, the table |
| Strong evidence: every instance, the whole period, when and by whom, from the system of record | Section 4, the list of properties (complete, dated, attributable, from the system of record, covering the whole period) |
| Big Venture's Type I prepared by chasing screenshots, gaps found too late to fix; gaps now surface in the month they open | Section 4, "Continuous collection beats the scramble" |
| A SOC 2 report is issued by an independent CPA firm; two types | Section 5 |
| Type I: design at a point in time, as of a specific date. Type II: design and operation over a period | Section 5, the two tiles |
| An exception is recorded where a control did not operate as described | Section 5 |
| Bridge letter: from management, not the auditor; carries only management's word | Section 5 |
| ISO 27001: accredited certification body, Stage 1 and Stage 2, three-year cycle, surveillance audits at least annually | Section 5 |
| Neither an attestation nor a certification says an organization is secure | Section 5, "Definition" |
| Severity: the risk a finding leaves open; the offboarding finding is rated High | Section 6, the list and the table (F-01) |
| Root cause: "IT forgot" is a symptom, "deactivation waits on a ticket HR raises by hand" is a cause | Section 6 |
| A correction fixes the instance, a corrective action removes the cause; both are needed | Section 6 |
| Findings tracked in a corrective action plan, with an owner and dated milestones | Section 6 and Section 8, "POA&M" |
| An item closes when someone other than the owner validates the fix | Section 6, "Closing the loop" |
| The fix went live in February; in May the second line tested every leaver since and found each disabled within the day | Section 6, "Closing the loop" |
| Rewriting a control to match what happened is not a fix; it is a decision for the risk owner | Section 6, "Watch out" |
| A finding closes only when the retest passes | Section 1, the figure |
| "Test one control yourself"; a control that runs often, such as change approval or offboarding | Section 7 |
| Bridge: "From finding to fix to proof" | The lesson's bridge panel (`bridges.json`, "assurance"), its title |
