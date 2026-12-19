# Video script: Controls: designing what you rely on

**Script, for approval.** GRC Management Fundamentals, lesson 5 of 8. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `05-controls.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/grc-management/controls.html` |
| Target length | about 6½ minutes |
| Spoken words | about 935 |
| Chapters | What a control is for · Classifying a control · A statement someone can test · The control baseline · Compensating controls and drift |
| Bridge | Optional, last 10 seconds |

**Pronunciation.** AiVA: "AY-vuh" and AiVRIC: "AY-vrick" (set in the course file). IT-dependent manual: "I-T dependent manual", the two letters and never the word "it" (set in this lesson's scenes file). Numbers are written as words in the script ("fifteen business days"); the screen shows them as the lesson does ("15 business days").

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Black. Two large lines, one at a time: a control list entry that reads "User access review: every quarter" with "Status: in place" beneath it, then the question "Can we see the last review?" with what really happened beneath it. A third line sets the two against each other. The lines clear for the lesson title. No title first.

**AiVA.**
Your control list says user access is reviewed every quarter. Status: in place.

Then someone asks to see the last review. The owner moved on, and the review quietly stopped.

The list says one thing. What happens is another. That's what this lesson is about.

## 2. Introduction (0:20)

**On screen.** The lesson number and title, then the four things the lesson covers, one line each as AiVA names them. AiVA's portrait stays in its corner; there is no second introduction.

**AiVA.**
Welcome back. So far you've gathered your obligations and your risks. Controls are what you do about both.

In this lesson you'll learn to classify a control, write a control statement someone else can test, give it one accountable owner, and keep a control baseline whose statuses match what's actually in place.

## 3. Beat one: what a control is for (0:40)

**On screen.** "Control objective" in the middle of the frame, with Big Venture's objective written out beneath it, as in the lesson. Then four controls arrive from the corners and point at the objective, each as it is named: approval step, multi-factor sign-in, quarterly access review, removal. The closing line lands beneath: "Start from the objective".

**AiVA.**
Start with what a control is for. Every control serves a control objective. Here's one from Big Venture Incorporated, a fictional freight-software company.

Only authorized people can access the finance system, and only for as long as they need it. That's a plain statement of what must be true.

No single control achieves that. An approval step for new access, multi-factor sign-in, a quarterly access review, and removal on the day someone leaves all serve it together.

So the objective states the outcome. A control is the specific, repeatable activity or mechanism that achieves it.

Start from the objective. Without one, nobody can say whether a control is enough, too much, or aimed at the wrong thing.

## 4. Beat two: classifying a control (1:30)

**On screen.** Four rows, built top to bottom. Function, with its three types. Nature, with its three types. How it runs, with its three types. Then, set slightly apart, Key control with the test from the lesson. The design check appears last, beneath the rows.

**AiVA.**
Next, classify your controls: two axes, then a third question.

The first axis is function, which is about timing. A preventive control stops an unwanted event before it happens. A detective control finds an event that has happened, or is happening, so someone can act. A corrective control limits the damage and restores normal operation afterward.

The second axis is nature: what the control is made of. That's a process, a technology setting, or something physical. The labels are administrative, technical and physical.

The third question is who, or what, performs it. A person performs a manual control. A system performs an automated one. In an IT-dependent manual control, a person acts on system output, so it's only as good as the report behind it.

Then mark your key controls. A key control is one you rely on to meet an objective or reduce a significant risk. If it failed, the objective would not be met.

And one design check. If every control behind an objective is preventive, nobody will notice when prevention fails.

## 5. Beat three: a statement someone can test (2:45)

**On screen.** Two panels. On the left, the lesson's weak statement, "User access is reviewed regularly.", and what is wrong with it, one line at a time. On the right, the strong version from the lesson, broken into the five questions: who, what, when, how, evidence. A last line beneath names the three roles: owner, operator, reviewer.

**AiVA.**
A control statement is a promise you'll later have to prove.

Here's a weak one. "User access is reviewed regularly."

"Regularly" has no deadline. "Reviewed" has no outcome. Nobody is named. It can't fail, and that's the problem.

A good statement answers five questions: who, what, when, how, and what evidence it leaves.

In Big Venture's version, the owner of each in-scope application reviews a system-generated list of active accounts. That happens within fifteen business days after each quarter ends. They confirm each account is still needed, and raise a ticket to remove any that aren't. The evidence is the signed-off list and the removal tickets.

Now a missed quarter shows up as a missing file.

The "who" hides three roles. One owns the control and is accountable. Operators perform it day to day. A reviewer, who isn't the operator, checks it was done properly.

## 6. Beat four: the control baseline, told honestly (3:45)

**On screen.** Six cards, the lesson's status scale in the lesson's order, each appearing as it is named: Not reviewed, Not implemented, Partially implemented, Largely implemented, Fully implemented, Not applicable. One line lands beneath: not reviewed is never shown as zero, or as implemented.

**AiVA.**
The control baseline is the single list of every control you rely on. Audits, questionnaires and board reports all draw from it.

Implementation status is where baselines most often drift from the truth. So score it on a small, defined scale, not a percentage.

Start with not reviewed. Nobody has assessed the control yet, so its status is unknown: not bad, and not good.

Then how much is in place: not implemented, partially implemented, largely implemented, and fully implemented.

And last, not applicable, with a recorded reason and who approved it.

Here's the rule. Not reviewed must never be shown as zero, or as implemented. Report how many controls were assessed alongside how many are implemented.

And implemented is not proof that a control works. Testing that is the next lesson.

## 7. Beat five: compensating controls and control drift (4:40)

**On screen.** Four tiles in a row, the lesson's conditions for a compensating control, each appearing as AiVA reaches it: not feasible, meets the intent, its own owner, approved. Beneath them, the four causes of drift from the lesson, numbered, one at a time. Then everything clears for the lesson's own figure, the control lifecycle: design, implement, operate, monitor, improve, with the return arrow back to design.

**AiVA.**
Sometimes the expected control can't be put in place. Big Venture's legacy warehouse system can't support multi-factor sign-in.

So access goes only through a jump host that requires it, and the security lead reviews its session logs weekly. That's a compensating control: an alternative that meets the original's intent.

It needs its own owner, statement and evidence, like any other control. And the risk owner approves it, with a date to revisit.

Even good controls decay. Control drift is the gap that opens between what the baseline says and what happens.

People leave. Systems change. Exceptions become the rule. And the schedule slips, until quarterly becomes "when there is time".

The defense is to treat a control as a lifecycle, not a document written once: design, implement, operate, monitor, improve. What monitoring finds feeds the next design.

## 8. Recap (5:35)

**On screen.** "Three things to take with you", then three short lines: "Start from the objective" · "Write it so it can be tested" · "Keep the baseline honest".

**AiVA.**
Three things to take with you.

Start from the objective, then check the mix. If every control is preventive, nobody notices when prevention fails.

Write every control so someone can test it: who, what, when, how and evidence, with one accountable owner.

And keep the baseline honest. Not reviewed is never zero and never implemented. And watch every control for drift.

## 9. Handoff (6:00)

**On screen.** Three steps, one at a time: work through the lesson, audit five of your own controls, take the knowledge check. Final card: "Next lesson: Assurance: testing, evidence and audits".

**AiVA.**
Now it's your turn. Work through the lesson below, then audit five of your own controls. Pick five you think of as key, and give it forty minutes.

Then take the knowledge check. The next lesson is Assurance: testing, evidence and audits. I'll see you there.

## 10. Bridge (optional, 6:20)

**On screen.** The still already used in the lesson's bridge panel (the control baseline, crosswalked to several frameworks, demo workspace). Label: "Demo workspace · sample data".

**AiVA.**
If you want to see a control baseline that shows each control's owner and status, there's a short look at AiVRIC Enterprise Vision at the end of this page.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A quarterly access review shown as "in place"; the owner moved on and the review quietly stopped | Section 6, "People leave"; section 5, "Watch out" (a status that defaults to "in place") |
| Controls answer the obligations and risks gathered in the earlier lessons | Section 1, last paragraph (obligations from frameworks and contracts, lesson 3; exposure from the risk register, lesson 4) |
| The four things the lesson covers | The lesson's objectives (`controls.json`) |
| A control objective is a plain statement of what must be true | Section 1 |
| Big Venture Incorporated, a fictional freight-software company; its objective, word for word | Section 1 |
| No single control achieves it; approval step, multi-factor sign-in, quarterly access review, removal on the day someone leaves | Section 1 |
| The objective states the outcome; a control is the specific, repeatable activity or mechanism that achieves it | Section 1, "Definition" |
| Start from the objective; enough, too much or aimed at the wrong thing | Section 1, last paragraph |
| Two axes, then a third question | Section 2 (two axes) and section 3 ("A third question") |
| Function is about timing; preventive, detective and corrective, word for word | Section 2 |
| Nature: a process, a technology setting or something physical; administrative, technical, physical | Section 2 and its table |
| Manual, automated, IT-dependent manual; only as good as the report behind it | Section 3 |
| Key control: relied on to meet an objective or reduce a significant risk; if it failed, the objective would not be met | Section 3 |
| If every control behind an objective is preventive, nobody will notice when prevention fails | Section 2, last paragraph |
| A control statement is a promise to be proved; five questions: who, what, when, how, evidence | Section 4 |
| Weak statement and why it fails: no deadline, no outcome, nobody named, cannot fail | Section 4, "Example" and the paragraph after it |
| Strong statement: owner of each in-scope application, system-generated list of active accounts, 15 business days after each quarter ends, tickets for removals, signed-off list and removal tickets as evidence | Section 4, "Example" |
| A missed quarter shows up as a missing file | Section 4 |
| The "who" hides three roles: owner (one accountable role), operator (day to day), reviewer (not the operator) | Section 4, the three roles |
| The control baseline is the single list of every control relied on; audits, questionnaires and board reports draw from it | Section 5 |
| Implementation status is where baselines drift from the truth; a small, defined scale, not a percentage | Section 5 |
| The six statuses and their meanings | Section 5, the status table |
| Not reviewed is never shown as zero or as implemented; report how many were assessed alongside how many are implemented | Section 5, "Watch out" |
| Implemented is not proof the control works; testing is the next lesson | Section 5, last line |
| Legacy warehouse system cannot support multi-factor sign-in; jump host; security lead reviews session logs weekly | Section 6 |
| A compensating control meets the original's intent; own owner, statement and evidence; approved by the risk owner with a date to revisit | Section 6, the four conditions |
| Control drift: the gap that opens between what the baseline says and what happens | Section 6 |
| People leave, systems change, exceptions become the rule, the schedule slips; quarterly becomes "when there is time" | Section 6, the four tiles |
| A lifecycle, not a document written once: design, implement, operate, monitor, improve; what monitoring finds feeds the next design | Section 6 and its figure |
| "Audit five of your own controls", five you think of as key, forty minutes | Section 7 |
| Bridge: the control baseline shows each control's owner and implementation status | `bridges.json`, "controls" |
