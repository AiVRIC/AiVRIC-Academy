# Video script: Decisions, risk appetite and the POA&M

**Script, for approval.** AiVRIC Enterprise Vision, lesson 4 of 6. Follows `content/video/aiva-trainer-guide.md` and the models in `deal-cycle/` (`02-discovery.md`, `05-buying-process.md`) and `selling-aivric/04-discovery-demo.md`. What is on screen, and when, is in `04-decisions-and-poam.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/enterprise-vision/decisions-and-poam.html` |
| Target length | 6½ to 7 minutes (silent timing 6.44) |
| Spoken words | about 920 |
| Chapters | Risk appetite · The decisions queue · Treatments and exceptions · The POA&M · Where the decision is made |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "AY-vrick" (set in `_course.json`). "Plan of action and milestones" is said in full; "POA&M" is on screen only. GRC is left as written; the voice reads it as letters. RiskOps and Enterprise Vision are read as written, as is Harbor Group. The appetite level names (Averse, Minimal, Cautious, Open, Hungry) and the lifecycle state names (Draft Finding, Assigned, In-Remediation, Partially Remediated, Largely Remediated, Assessor Validation, Remediated, Descoped, Finding in Error, Information for Audit) are ordinary words. Numbers are written as words (one to five, three kinds of call, four options, four closed states, five questions); on screen they are digits. Not said: the reference format POAM.YYYY.### (on screen only; AiVA says "a reference"), and the word "Closed" in front of each closed state (on screen). This lesson adds no `say` entries.

**Left to the written lesson.** The lesson has five teaching sections and the video has five beats, one each, in the lesson's order. Not said: what each appetite level "roughly means" (the table's third column); two of the measured areas (availability and attack surface) and one declared-only area (AI and emerging technology); attack surface in the figure, which also exceeds the line (it is in the figure on screen); two of the four classes (Security Vulnerability and Policy Violation); the reference format as spoken words; the five exercise steps in full and the forty-five minutes they take; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Ransomware exposure: above the appetite line" with "Harbor Group, in the demo workspace" beneath it, then "Leadership decides to carry it" with "For now", then "What does the workspace require?". They clear for the title card, "Decisions, risk appetite and the POA&M".

**AiVA.**
At Harbor Group, the fictional company in the demo workspace, ransomware exposure sits above the appetite line that leadership declared.

Leadership decides to carry that risk for now.

So what does the workspace require?

This lesson shows you, from the appetite to the decision, and on to the tracked work.

## 2. Introduction (0:21)

**On screen.** Label "Lesson 4 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: read a risk appetite; work the decisions queue; choose a treatment; track a gap to closure.

**AiVA.**
Welcome back to AiVRIC Enterprise Vision. The last lesson covered the control baseline and the crosswalk. This one is about decisions, risk appetite, and the plan of action and milestones.

You'll read a risk appetite, work the decisions queue, choose a treatment, and track a gap to closure. And you'll check where the decision is actually made.

## 3. Beat one: risk appetite (0:45)

**On screen.** Title: "Risk appetite". The lesson's own figure: four risk areas as bars against a dashed declared line, with data protection within it, compliance approaching it, and ransomware and attack surface beyond it. Four notes arrive beside it as AiVA makes each point: a level from 1 to 5 for each risk area; measured: compared with live posture; declared only: no live signal yet; above the line: the area exceeds it.

**AiVA.**
Start with risk appetite. Every decision in the workspace is measured against how much risk leadership has said it will carry.

In Enterprise Vision, that's declared as a level from one to five, set for each risk area. The levels run from Averse, at one, through Minimal, Cautious and Open, to Hungry, at five.

Several areas are measured, such as compliance, ransomware, data protection and third party. Each states what it's measured from, and live posture from your scans and registers is compared with the declared level.

A few areas are declared only, such as insider and reputational risk. A level is declared, but there's no live signal to measure it against yet.

The figure shows the comparison. Data protection sits within the declared line. Compliance is approaching it. Ransomware is beyond it.

Where measured exposure sits above the declared line, the area shows as exceeding it.

## 4. Beat two: the decisions queue (1:47)

**On screen.** Title: "The decisions queue". Three columns, one for each kind of call in the queue, as AiVA names them: Treatments (to approve), Exception requests (to rule on), Acceptances (to sign off). A box beneath fills with the order of the queue: overdue first, then soonest due, then undated. One sentence in the box lands last: accepting a risk above appetite needs a written justification.

**AiVA.**
Next, the decisions queue. The Decisions page is a single queue of the calls waiting to be made, alongside the appetite view.

It holds three kinds of call: treatments to approve, exception requests to rule on, and acceptances to sign off.

The queue is ordered the way a working team needs it. Overdue first, then soonest due, then undated. So nothing important ages quietly out of sight.

Now, back to Harbor Group. Choosing to live with exposure above the line is not a silent act. Accepting a risk above appetite needs a written justification, recorded where an auditor will find it.

The decision, its owner and its reasoning stay on the record.

And remember what an acceptance is. It's a risk decision, not a fix. It doesn't lower the exposure. It records that leadership chose to carry it, with a reason and, usually, an expiry.

## 5. Beat three: treatments and exceptions (2:47)

**On screen.** Title: "Treatments and exceptions". Four cards, two by two, from the lesson's four tiles, each appearing as AiVA names it: Mitigate, Accept, Transfer, Avoid. One line lands beneath: a security exception is time-limited, approved, with an expiry.

**AiVA.**
Now the treatments. The four options are the ones from the GRC course, now as recorded decisions in the workspace.

Mitigate: reduce the risk with a control or a fix. In the platform, a mitigate decision leads to tracked remediation work.

Accept: decide to carry the risk as it is, with a written justification and usually an expiry, because treating it costs more than it's worth.

Transfer: shift the loss to someone else, through insurance or a contract. The risk is still yours to watch. And avoid: stop doing the thing that creates the risk.

There's also a controlled way to say "not yet". A security exception is a time-limited, approved deviation from a standard, with compensating controls and an expiry.

So the gap is visible and bounded, rather than quietly permanent.

## 6. Beat four: the plan of action and milestones (3:43)

**On screen.** Title: "The POA&M: every gap, owned and tracked". Two panels. "Open states" fills on the left as AiVA names them: Draft Finding, then Assigned; In-Remediation; Partially, then Largely Remediated; Assessor Validation, the fix being checked. "Closed states" fills on the right: Closed - Remediated, Closed - Descoped, Closed - Finding in Error, Closed - Information for Audit. One line lands beneath: each item has a reference (POAM.YYYY.###), a risk rating, a class and an owner.

**AiVA.**
Next, the plan of action and milestones. A decision to mitigate has to turn into tracked work, and this is what it's for.

Each item has a reference and moves through a lifecycle, so you always know where it stands.

The open states run from Draft Finding and Assigned, through In-Remediation, Partially Remediated and Largely Remediated, to Assessor Validation, when the fix is being checked.

There are four closed states: Remediated, Descoped, Finding in Error, and Information for Audit. Keeping them apart means a later reader can tell why something is no longer open, rather than assuming it was fixed.

Each item carries an inherent risk rating and a class, such as Control Weakness or Compliance Gap. And it can link back to the register risk it came from, so the chain from risk to remediation stays intact.

And repeated detections of the same issue roll up under one master finding. So the list reflects real problems rather than duplicate noise. And the whole register imports and exports as a spreadsheet.

A gap that's real but unfunded doesn't vanish. It sits in an open state with an owner and a date, visible at every review. That's uncomfortable by design.

## 7. Beat five: where the decision is actually made (5:06)

**On screen.** Title: "Where the decision is actually made". A table of two rows, one for each mode, built as AiVA reaches it: Self-managed (recorded here, in Enterprise Vision) and Governed by RiskOps (made in RiskOps; Enterprise Vision shows it and links out). One line lands beneath: confirm the mode before you record an acceptance.

**AiVA.**
Last, where the decision is actually made. As always, the mode the workspace is in decides where the write lands.

In a self-managed workspace, treatments and exceptions are recorded here, in Enterprise Vision.

In a workspace governed by RiskOps, the decision is made in RiskOps. Enterprise Vision shows it and links out.

So before you record an acceptance for someone, confirm the mode. Then the decision is written where the system of record expects it.

## 8. Recap (5:38)

**On screen.** "Three things to take with you", then three short lines: "Appetite: a level for each risk area" · "Above appetite: a written justification" · "Every gap, owned and tracked".

**AiVA.**
Three things to take with you.

Appetite is a declared level for each risk area, and measured areas are compared with live posture.

Accepting a risk above appetite needs a written justification. It's a risk decision, not a fix.

And a decision to mitigate becomes a plan of action and milestones item, owned and tracked to a closed state.

## 9. Handoff (6:02)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (work the queue), the knowledge check (five questions). Final card: "Next lesson: Incident response and governance documents".

**AiVA.**
Now it's your turn. Work through the lesson below, then work the queue in the demo workspace: read the appetite, make one treatment decision, and raise one plan item with an owner and a date.

Then take the knowledge check. It has five questions. The next lesson is Incident response and governance documents. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Harbor Group's ransomware exposure sits above its declared appetite line; leadership decides to carry it for now; what does the workspace require | Knowledge check 1 (`decisions-and-poam.json`); section 1, the figure |
| Harbor Group is the fictional company in the demo workspace | Lesson 1 (`what-enterprise-vision-is.html`), section 1: "the fictional company that ships with the demo workspace"; this lesson, section 1: "This lesson follows Harbor Group" |
| The last lesson is "The control baseline and the crosswalk"; the next is "Incident response and governance documents" | The course outline (`course.json`), lessons 3 and 5 |
| The four things the lesson covers | The lesson's objectives (`decisions-and-poam.json`) |
| Every decision in the workspace is measured against how much risk leadership has said it will carry | Section 1, first paragraph |
| Appetite is declared as a level from 1 to 5, set for each risk area | Section 1, first paragraph |
| The levels: Averse (1), Minimal, Cautious, Open, Hungry (5) | Section 1, the table |
| Several areas are measured, such as compliance, ransomware, data protection and third party; each states what it is measured from, and live posture from your scans and registers is compared with the declared level | Section 1, the paragraph after the table |
| A few areas are declared only, such as insider and reputational risk; a level is declared but there is no live signal to measure it against yet | Section 1, the paragraph after the table; knowledge check 3 |
| The figure: data protection within the declared line, compliance approaching it, ransomware beyond it | Section 1, the figure (the lesson's only `<svg>`, index 0) and its description |
| Where measured exposure sits above the declared line, the area shows as exceeding it | Section 1, the figure's caption; section 2, second paragraph |
| The Decisions page is a single queue of the calls waiting to be made, alongside the appetite view: treatments to approve, exception requests to rule on, acceptances to sign off | Section 2, first paragraph |
| Ordered the way a working team needs it: overdue first, then soonest due, then undated, so nothing important ages quietly out of sight | Section 2, first paragraph |
| Choosing to live with that exposure is not a silent act; accepting a risk above appetite needs a written justification, recorded where an auditor will find it; the decision, its owner and its reasoning stay on the record | Section 2, second paragraph |
| An acceptance is a risk decision, not a fix; it does not lower the exposure; it records that leadership chose to carry it, with a reason and, usually, an expiry | Section 2, "Watch out" |
| The four treatment options are the ones from the GRC course, now as recorded decisions in the workspace | Section 3, first paragraph |
| Mitigate, Accept, Transfer and Avoid, each as described | Section 3, the four tiles, word for word |
| A security exception is the controlled way to say "not yet": a time-limited, approved deviation from a standard, with compensating controls and an expiry, so the gap is visible and bounded rather than quietly permanent | Section 3, last paragraph |
| A decision to mitigate has to turn into tracked work, and that is what the Plan of Action and Milestones is for; each item has a reference and moves through a lifecycle, so you always know where it stands | Section 4, first paragraph (the reference format POAM.YYYY.### is on screen) |
| Open states: Draft Finding, Assigned, In-Remediation, Partially Remediated, Largely Remediated, and Assessor Validation when the fix is being checked | Section 4, "Open states" |
| Four closed states: Remediated, Descoped, Finding in Error, Information for Audit (on screen with "Closed -" in front of each) | Section 4, "Closed states" |
| Keeping them apart means a later reader can tell why something is no longer open rather than assuming it was fixed | Section 4, the paragraph before the definition |
| Each item carries an inherent risk rating and a class, such as Control Weakness or Compliance Gap | Section 4, the paragraph after the states |
| Repeated detections of the same issue roll up under one master finding, so the list reflects real problems rather than duplicate noise; the whole register imports and exports as a spreadsheet; an item can link back to the register risk it came from, so the chain from risk to remediation stays intact | Section 4, the paragraph after the states |
| A gap that is real but unfunded does not vanish; it sits in an open state with an owner and a date, visible at every review, which is uncomfortable by design | Section 4, the paragraph before the definition |
| The mode the workspace is in decides where the write lands; self-managed: treatments and exceptions are recorded here; governed by RiskOps: the decision is made in RiskOps, and Enterprise Vision shows it and links out; confirm the mode before you record an acceptance for someone, so the decision is written where the system of record expects it | Section 5 |
| "Work the queue" in the demo workspace: read the appetite, make one treatment decision, raise a POA&M item with an owner and a date | Section 6, title and steps 1, 3 and 4 |
| The knowledge check has five questions (on screen: it counts toward the course certificate) | `decisions-and-poam.json` (five checks); the lesson page, under the knowledge check |
