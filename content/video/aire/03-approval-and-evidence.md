# Video script: Approval, rollout and evidence

**Script, for approval.** AIRE Agentic Mesh: Governed Remediation, lesson 3 of 3, the last lesson of the course. Follows `content/video/aiva-trainer-guide.md` and the models of the first two lessons, and `pipeline/08-measurement.md` for how a course ends when its school continues. The Platform school continues, so the handoff points to its next course, The Signals Layer, after the certificate. What is on screen, and when, is in `03-approval-and-evidence.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/aire/approval-and-evidence.html` |
| Target length | 6½ to 7 minutes (silent timing 6.63) |
| Spoken words | about 947 |
| Chapters | Two-person approval · Canary and rollback · Independent validation · Hash-chained evidence · A set, not a menu |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "Ayvrick" and AIRE: the word "air" (set in `_course.json`). RiskOps and the Vision apps are read as written, as are "canary", "rollout", "rollback" and "hash-chained". The course title The Signals Layer is read as written. Numbers are written as words: two people, all four, thirty minutes, three lessons, eighty percent; on screen they are digits. The scenes file adds no `say` entry. Not said: any standard, law, price or company name; the lesson has none.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats: section 4 (hash-chained evidence) is split in two, the evidence trail and then its "Watch out" panel (the controls work as a set), with the lesson's closing contrast between careful and governed. Not in the video: the lesson's three examples of the two-person rule (launching weapons, accessing vaults, signing large payments), and its phrase "a human conspiracy of at least two"; that two-person approval is often the control that makes the whole thing acceptable to a nervous organization; that the safety features change the psychology of adoption; that separating fixing from checking is the same separation-of-powers instinct that runs through the platform; that a tool which can change production without these controls is "a different and far more dangerous thing wearing the same name"; the fifth "In practice" step (see the set), which the handoff does not list; the sequence and choose activities; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one per paragraph: "Automation reports success" with "The change was applied" beneath it, then "Is the problem gone? Who approved it?" with "Could you show any of it afterward?". On the third paragraph they clear for the title card, "Approval, rollout and evidence".

**AiVA.**
Automation reports success. The change was applied.

But is the problem gone? Who approved the change? And could you show any of it afterward, to an auditor or a regulator?

This lesson is about what turns a fix into something you can defend.

## 2. Introduction (0:20)

**On screen.** Label "Lesson 3 of 3" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: two-person signed approval; canary rollout and rollback; independent validation; a hash-chained evidence trail.

**AiVA.**
Welcome back to the last lesson of AIRE Agentic Mesh: Governed Remediation. The last lesson covered the trust ladder and the hard floors. This one is about approval, rollout and evidence.

You'll see what two-person signed approval defends against, how canary rollout and rollback bound the downside, why a fix closes on independent validation, and why a hash-chained evidence trail makes the model defensible.

## 3. Beat one: two-person approval (0:48)

**On screen.** Title: "Two-person approval: what it defends against". Four cards, each appearing as AiVA names what a single person can be: wrong, rushed, tricked, acting in bad faith. One line lands beneath: the lesson's definition of two-person approval.

**AiVA.**
Start with two-person approval. The trust ladder decides how much automation may do on its own. For the actions that still need a human, AIRE adds a second safeguard.

For consequential changes, approval is two-person, and signed. No single individual can authorize a high-impact automated action alone.

Two people have to agree, and their agreement is recorded cryptographically. So the approval is both a real check and a permanent record of who approved what.

This is one of the oldest controls in serious operations, the two-person rule, applied to automated remediation.

Its logic is simple and strong. A single person can be wrong, be rushed, be tricked, or act in bad faith. Requiring a second agreement defends against all four at once.

Here's the definition to keep. Two-person approval requires two people to agree, with a signed record, before a consequential automated action proceeds.

## 4. Beat two: canary rollout and rollback (1:55)

**On screen.** The lesson's own figure: two-person approval, then a canary (small part first), then watch; good, roll out wider; bad, automatic rollback. Four short notes appear beside it as AiVA speaks: not everywhere at once; a small part of the estate first; held or reversed before it reaches everything; bounded and recoverable.

**AiVA.**
Next, canary rollout and rollback. Even an approved, correct-looking change can have unexpected effects. So AIRE does not apply a change everywhere at once.

It uses a canary rollout. The change goes to a small part of the estate first, and its effect is watched before it spreads further.

If the canary shows a problem, the change is held or reversed before it reaches everything.

Paired with that is automatic rollback. If a change misbehaves, it can be undone without a human having to scramble to reconstruct the previous state.

Together these turn a change from a leap into a step you can retrace. The worst outcome of a bad automated change is not that it happened, but that it could not be undone.

So the downside of letting automation act is bounded and recoverable, rather than open-ended.

## 5. Beat three: independent validation (2:55)

**On screen.** Title: "Independent validation". Two panels. "A report of success" on the left: "I applied the fix"; automation can be confidently wrong. "Proof" on the right fills as AiVA reaches each point: checked by something other than the thing that made it; re-tests the environment just changed; reports the result back to RiskOps; RiskOps closes the findings. One line lands beneath: the loop closes on proof rather than assertion.

**AiVA.**
Now independent validation. A change that was applied is not the same as a problem that was fixed.

So after a remediation, the fix is checked, by something other than the thing that made it, to confirm it actually worked. Only then does the remediation count as done.

The validation step re-tests the environment that was just changed, and reports the result back to RiskOps. RiskOps closes the findings and updates risk posture in real time.

So the loop closes on proof rather than assertion. An item does not become resolved because automation reported success. It becomes resolved because the fix was independently confirmed.

This matters because "I applied the fix" and "the problem is gone" are different claims. And automation, like anyone, can be confidently wrong about the second.

Requiring the check before closing is what lets an organization trust a closed remediation item, without re-verifying it by hand.

## 6. Beat four: hash-chained evidence (4:00)

**On screen.** Title: "Hash-chained evidence". Four rows, each labelled "every one" and appearing as AiVA names what is recorded: action; approval; rollout, rollback; validation. Two short lines land beneath: each entry is linked to the last; nothing can be quietly removed.

**AiVA.**
Next, the evidence. Everything AIRE does is recorded on a hash-chained evidence trail, the same tamper-evident structure the Vision apps use for their audit.

Every action, every approval, every rollout and rollback, every validation, is written to a record where each entry is linked to the last.

So the whole history of what automation did can be verified, and nothing can be quietly removed.

For automation acting on production, this is not optional bookkeeping. It's the thing that makes the whole arrangement defensible.

Trust without a record is just hope. Approval, canary rollouts and validation produce their value only if you can later show they happened: to an auditor, to a regulator, or to yourself after an incident.

A hash-chained record turns every control in this course from a promise into a fact on an unalterable ledger.

## 7. Beat five: a set, not a menu (5:00)

**On screen.** The label "Watch out" and one sentence, large: "The controls in this course work as a set, not a menu." A line lands beneath it: careful is a person on a particular day; governed is a property of a system.

**AiVA.**
Last, a warning. The controls in this course work as a set, not a menu.

Two-person approval without a record, or automation without rollback, each leaves a gap the others were meant to close.

Governed remediation is the whole model together, which is why it's worth learning as one thing.

If you're evaluating automated remediation, ask not whether a tool can act, which many can, but whether it brings all of these controls.

And remember the difference between careful and governed. Careful is a quality of a person on a particular day. Governed is a property of a system that holds whoever is on shift, and however tired they are.

## 8. Recap (5:50)

**On screen.** "Three things to take with you", then three short lines: "Two people, then a canary" · "Close on proof" · "A set, on the record".

**AiVA.**
Three things to take with you.

Consequential actions need two people, with a signed record. Then the change goes to a canary first, with automatic rollback.

A remediation closes on proof: independent validation, not a report of success.

And everything is recorded on a hash-chained evidence trail. The controls work as a set, not a menu.

## 9. Handoff (6:15)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (trace a governed fix), the knowledge check (4 questions). Final card: "Course complete · Next course: The Signals Layer".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about thirty minutes tracing a governed fix: justify two people, bound the downside, demand proof, and keep the record.

Then take the knowledge check. When you've completed all three lessons and scored eighty percent across the knowledge checks, sign in to claim your certificate.

After your certificate, the next course in the Platform school is The Signals Layer.

This course began with a question: how do you let automation act on production, and still account for every change it made? Now you know the controls that answer it.

Thank you for learning with me.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| An item does not become resolved because automation reported success; "I applied the fix" and "the problem is gone" are different claims | Section 3 |
| Showing afterward that the controls happened, to an auditor or a regulator | Section 4, second paragraph |
| What turns a fix into something you can defend | The lesson's closing line (`approval-and-evidence.extras.json`, "check"); the course summary (`course.json`) |
| The last lesson is "The trust ladder and the hard floors"; this one is "Approval, rollout and evidence", the third of three | The course outline (`course.json`) |
| The four things the lesson covers | The lesson's objectives (`approval-and-evidence.json`) |
| The trust ladder decides how much automation may do on its own; for the actions that still need a human, AIRE adds a second safeguard: for consequential changes, approval is two-person, and signed; no single individual can authorize a high-impact automated action alone | Section 1, first paragraph |
| Two people have to agree, and their agreement is recorded cryptographically, so the approval is both a real check and a permanent record of who approved what | Section 1, first paragraph |
| One of the oldest controls in serious operations, the two-person rule, applied to automated remediation | Section 1, second paragraph |
| Its logic is simple and strong: a single person can be wrong, be rushed, be tricked, or act in bad faith, and requiring a second agreement defends against all **four** at once | Section 1, second paragraph; knowledge check 1 |
| The definition of two-person approval, word for word | Section 1, "Definition" |
| Even an approved, correct-looking change can have unexpected effects, so AIRE does not apply a change everywhere at once | Section 2, first paragraph |
| Canary rollout: the change goes to a small part of the estate first, and its effect is watched before it spreads further; if the canary shows a problem, the change is held or reversed before it reaches everything | Section 2, first paragraph |
| Paired with that is automatic rollback: if a change misbehaves, it can be undone without a human having to scramble to reconstruct the previous state | Section 2, first paragraph |
| The figure: two-person approval; canary, small part first; watch; good: roll out wider; bad: automatic rollback | Section 2, the figure (the lesson's only `<svg>`, index 0) |
| Together these turn a change from a leap into a step you can retrace; the worst outcome of a bad automated change is not that it happened but that it could not be undone; the downside of letting automation act is bounded and recoverable rather than open-ended | Section 2, paragraph after the figure |
| A change that was applied is not the same as a problem that was fixed | Section 3, first sentence |
| After a remediation, the fix is checked, by something other than the thing that made it, to confirm it actually worked; only then does the remediation count as done | Section 3, first paragraph |
| The validation step re-tests the environment that was just changed and reports the result back to RiskOps, which closes the findings and updates risk posture in real time, so the loop closes on proof rather than assertion | Section 3, first paragraph |
| An item does not become resolved because automation reported success; it becomes resolved because the fix was independently confirmed | Section 3, first paragraph |
| "I applied the fix" and "the problem is gone" are different claims, and automation, like anyone, can be confidently wrong about the second | Section 3, second paragraph |
| Requiring the check before closing is what lets an organization trust a closed remediation item without re-verifying it by hand | Section 3, second paragraph |
| Everything AIRE does is recorded on a hash-chained evidence trail, the same tamper-evident structure the Vision apps use for their audit | Section 4, first paragraph |
| Every action, every approval, every rollout and rollback, every validation, is written to a record where each entry is linked to the last, so the whole history of what automation did can be verified and nothing can be quietly removed | Section 4, first paragraph |
| For automation acting on production, this is not optional bookkeeping; it is the thing that makes the whole arrangement defensible | Section 4, first paragraph |
| Trust without a record is just hope; two-person approval, canary rollouts and validation all produce their value only if you can later show they happened, to an auditor, to a regulator, or to yourself after an incident | Section 4, second paragraph |
| A hash-chained record turns every control in this course from a promise into a fact on an unalterable ledger | Section 4, second paragraph |
| On screen, the rows' second column ("who approved what"; "the canary, the wider rollout, anything undone"; "that the fix was independently confirmed") | Section 1 ("a permanent record of who approved what"); section 2 and its figure; section 3 |
| The controls in this course work as a set, not a menu; two-person approval without a record, or automation without rollback, each leaves a gap the others were meant to close; governed remediation is the whole model together, which is why it is worth learning as one thing | Section 4, "Watch out" |
| An organization evaluating automated remediation should ask not whether a tool can act, which many can, but whether it brings all of these controls | Section 4, "Watch out" |
| Careful is a quality of a person on a particular day; governed is a property of a system that holds whoever is on shift and however tired they are | Section 4, second paragraph |
| "In practice": about **thirty** minutes; trace a governed fix; justify two people, bound the downside, demand proof, keep the record | Section 5, heading, first line and steps 1 to 4 |
| The knowledge check has **four** questions (on screen) | `approval-and-evidence.json` (four checks) |
| Certificate: all **three** lessons completed, **eighty** percent across the knowledge checks, sign in to claim | `course.json` (three lessons; `assessment.pass` is 80) and the certificate wording used by the finished courses, not the lesson |
| The next course in the Platform school is The Signals Layer | `content/catalog.json` (the course after `aire` in the Platform school), not the lesson |
| This course began with a question: how do you let automation act on production, and still account for every change it made | Lesson 1 (`what-aire-is.html`), section 2: "let automation act on production and still … account for every change it made"; the cold open of this course's first video |

No standard, law, date, price or company is said. The only products named are AIRE (AIRE Agentic Mesh, in the course title), RiskOps and the Vision apps, each as the lesson names it, and the next course's title, The Signals Layer.
