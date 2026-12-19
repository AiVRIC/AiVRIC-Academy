# Video script: Governance: direction, accountability and policy

**Script, for review.** GRC Management Fundamentals, lesson 2 of 8. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-governance.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/grc-management/governance.html` |
| Target length | 6 to 6½ minutes |
| Spoken words | about 935 |
| Chapters | Direction and accountability · Committee and decision rights · The document hierarchy · The policy lifecycle · Risk appetite and tolerance |
| Bridge | Optional, last 10 seconds |

**Pronunciation.** AiVA: "AY-vuh" and AiVRIC: "AY-vrick" (set in `_course.json`). RACI: "racy" (set in `_course.json`). Multi-factor authentication is said in full; "MFA" is on screen only. CISO: not said; AiVA says "security leadership", and "CISO" is on screen only. "Exactly one A" is on screen only; AiVA says "exactly one accountable person". Numbers are written as words: forty pages, two pages, seven days, four hours. This script needs no `say` entries of its own.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one per paragraph: the auditor's question ("Who approved it, and when?"), then "One wiki page, several editors" with "Which version was approved?" beneath it. They clear for the title card: "Governance: direction, accountability and policy".

**AiVA.**
An auditor asks a simple question. Who approved your security policy, and when?

You open the wiki. Several people have edited the page. Nobody can tell which version was approved.

That is a governance gap. This lesson shows you how to close it.

## 2. Introduction (0:20)

**On screen.** "Lesson 2 of 8" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: governance and management; the steering committee and decision rights; policy, standard, procedure and guideline; risk appetite and measurable tolerances.

**AiVA.**
Welcome back. In the last lesson, governance was the first of three questions. Now we go deeper.

In the next six minutes, you'll see how governance differs from management, how a steering committee and decision rights work, how to sort your documents into four kinds, and how to turn risk appetite into measurable tolerances.

The full lesson is on this page. This video is the map.

## 3. Beat one: direction and accountability (0:47)

**On screen.** Title: "Governance is not management". Three empty columns. As each question is asked, its column fills: the word (Direction, Accountability, Oversight) and the question beneath it, exactly as in the lesson. The columns stay while AiVA places the four roles at Big Venture. The lesson's definition of security governance appears as on-screen text for the last paragraph.

**AiVA.**
Start with a distinction. Governance is not the same as running security.

Management runs the program: it builds controls, fixes findings and staffs the team. Governance sets the direction that work follows, and holds management to account for it.

Governance has three parts. Direction asks: what are we trying to achieve?

Accountability asks: who answers for it?

Oversight asks: how do we know it is working?

You can see the split at Big Venture, the fictional freight-software company this lesson follows.

Its board approves the risk appetite and receives security reporting. Executive management is accountable to the board for the program. Security leadership turns direction into standards and a plan. And owners do the day-to-day work.

So here is the definition to keep. Security governance is the system by which an organization's leadership sets direction for security, assigns accountability for it, and oversees whether that direction is being followed.

## 4. Beat two: the steering committee and decision rights (1:50)

**On screen.** The title alone while AiVA introduces the committee. Then two panels. Left, "Charter: what the committee may decide": its four parts appear as AiVA names them (Purpose and membership, Decision rights, Cadence and quorum, Escalation and reporting). Right, "Decision-rights matrix · RACI: who does what for each decision": Responsible, Accountable, Consulted, Informed, one at a time. Closing line under both: "Each decision needs exactly one A."

**AiVA.**
Boards meet a few times a year, and can't weigh every security decision. So most organizations add a steering committee: senior managers who make the decisions too big for one team and too frequent for the board.

What makes it work is a written charter. It sets the committee's purpose and membership, its decision rights, its cadence and quorum, and what it escalates and reports.

A decision-rights matrix then says who does what for each recurring decision. The common form is RACI.

Who is Responsible for doing the work. Who is Accountable for the outcome. Who is Consulted before, and who is Informed after.

Each decision needs exactly one accountable person. Two accountable people means neither is. And a decision with none gets made by whoever happens to be in the room.

## 5. Beat three: the document hierarchy (2:45)

**On screen.** The lesson's own figure, with its caption: the four-tier pyramid (Policy, Standard, Procedure, Guideline) linked to one access control chain. Beside it, a short note for the policy, the standard and the procedure as AiVA reaches each one, showing who approves it. The last note is Big Venture's result: forty pages cut to two.

**AiVA.**
Governance is written down in four kinds of document. Each answers a different question, and is approved at a different level.

Take access control. The policy says what you commit to, and why: access follows least privilege and is reviewed.

The standard sets the specific, measurable rule: multi-factor authentication on all remote access, and reviews each quarter.

The procedure gives the steps to meet the rule. The guideline is advice, and it's the only one that is optional.

Mix them, and policy sets become long, stale and ignored. Big Venture's first policy set ran to forty pages and named a specific password length. Every tool change meant re-approving the whole policy, so nobody did.

Moving that rule into the identity standard cut the policy to two pages. Keep policies short and stable. The detail lives lower down, where it can change without going back to the executive team.

## 6. Beat four: the policy lifecycle (3:45)

**On screen.** The lesson's seven stages as steps in a row, each appearing as AiVA names it: Draft, Review, Approve, Publish, Attest, Review on a cadence, Retire, with two or three words under each. Closing line beneath: "Keep every issued version, with its approval record and the dates it was in force."

**AiVA.**
A policy is not finished when it is written. It moves through a lifecycle, and each stage leaves a record an auditor may later ask to see.

The owner drafts it. Legal, the affected teams and the steering committee review it before approval, not after. Then the named approver signs off, with a date and a version number.

It's published where everyone it applies to can find it, and staff attest that they've read it.

It's reviewed on a cadence, at least yearly. And when it no longer applies, it's retired formally, so it stops being cited.

Version control ties the stages together. Keep every issued version, with its approval record and the dates it was in force. A shared wiki page that anyone can edit is a draft, not an issued policy.

## 7. Beat five: risk appetite and risk tolerance (4:40)

**On screen.** A three-column table from the lesson: Area, Appetite (set by leadership), Tolerance (measured). Big Venture's three rows appear one at a time, each with one tolerance from the lesson's table: Customer data, Service availability, New technology. Closing line beneath: "A manager can tell from a dashboard whether the organization is inside appetite."

**AiVA.**
The policy set says what your organization will do. The risk appetite says how much risk it's prepared to carry while doing it. Leadership sets it, and every later risk decision is held against it.

Appetite is broad, and written in words. Risk tolerance turns it into measurable thresholds for each area.

At Big Venture, the appetite for customer data is low. So one tolerance says critical flaws on internet-facing systems are fixed within seven days.

For service availability, it's moderate. The tracking platform must be restored within four hours.

For new technology, it's moderate to high. But no customer data goes into any tool before a security review.

Now a manager can tell from a dashboard whether you're inside appetite, without asking the board.

## 8. Recap (5:35)

**On screen.** "Three things to take with you", then three short lines: "Direction, accountability, oversight" · "Decide it, write it, keep it" · "Appetite in words, tolerance in thresholds".

**AiVA.**
Three things to take with you.

Governance sets direction, assigns accountability and oversees. Management runs the program.

Write the decisions down: one accountable person for each decision, the right tier for each document, and every issued version kept.

And appetite is written in words. Tolerance is the measurable threshold that tells you whether you're inside it.

## 9. Handoff (5:55)

**On screen.** Three steps for the page below the player, one per paragraph: work through the lesson, test your governance, take the knowledge check. Final card: "Next lesson: Frameworks, standards and regulations".

**AiVA.**
Now it's your turn. Work through the lesson below. It also covers what two widely used frameworks expect of leadership.

Then try the "test your governance" exercise with the documents you have today. It takes about forty minutes.

Then take the knowledge check. In the next lesson, we look at frameworks, standards and regulations. I'll see you there.

## 10. Bridge (optional, 6:20)

**On screen.** The still already used in the lesson's bridge panel (`groc`, demo workspace), with the panel's title: "Your risk appetite, on the record". Label: "Demo workspace · sample data".

**AiVA.**
If you want to see risk appetite kept on the record, there's a short look at AiVRIC Enterprise Vision at the end of this page.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A wiki page several people have edited; no evidence of which version was approved, by whom or when | Section 4, "Watch out"; Section 7, step 1 |
| Governance as the first of three questions | Lesson 1 (the previous video), not this lesson; it is only the "welcome back" line |
| Governance is not the same as running security; management runs the program | Section 1, first paragraph |
| Direction, accountability and oversight, with the three questions word for word | Section 1, the three-column panel |
| Big Venture, a fictional freight-software company; what the board, executive management, security leadership and owners do | Section 1, the roles panel |
| The definition of security governance | Section 1, "Definition" |
| Boards meet a few times a year; the steering committee; the charter and its four parts | Section 2 |
| Decision-rights matrix, RACI: Responsible, Accountable, Consulted, Informed | Section 2 |
| Each decision needs exactly one accountable person | Section 2, "Watch out" |
| Four kinds of document; what each answers and who approves it | Section 3, the table |
| The access control chain: least privilege, multi-factor authentication on all remote access, reviews each quarter | Section 3, the figure |
| Only the guideline is optional | Section 3, the figure caption |
| Mixing them makes policy sets long, stale and ignored | Section 3, first paragraph |
| Big Venture's forty-page policy, the password length, cut to two pages | Section 3, "Example" |
| Policies stay short and stable; the detail lives lower down, where it can change without going back to the executive team | Section 3, the paragraph after the table |
| The lifecycle: draft, review, approve, publish, attest, review on a cadence, retire | Section 4, the list |
| Each stage leaves a record an auditor may later ask to see | Section 4, first paragraph |
| Keep every issued version, with its approval record and the dates it was in force | Section 4, the paragraph on version control |
| A shared wiki page that anyone can edit is a draft, not an issued policy | Section 4, "Watch out" |
| Risk appetite and risk tolerance; leadership sets the appetite; a manager can tell from a dashboard | Section 5, first two paragraphs |
| Customer data low, seven days; service availability moderate, four hours; new technology moderate to high, security review first | Section 5, the table |
| Two widely used frameworks and what they expect of leadership | Section 6 |
| "Test your governance", forty minutes, with the documents you have today | Section 7 |
