# Video script: The trust ladder and the hard floors

**Script, for approval.** AIRE Agentic Mesh: Governed Remediation, lesson 2 of 3. Follows `content/video/aiva-trainer-guide.md` and the model of the first lesson. What is on screen, and when, is in `02-the-trust-ladder.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/aire/the-trust-ladder.html` |
| Target length | 6½ to 7 minutes (silent timing 6.67) |
| Spoken words | about 955 |
| Chapters | A dial, not a switch · The five rungs · Even the top is bounded · Climbing at your own pace · The hard floors |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "Ayvrick" and AIRE: the word "air" (set in `_course.json`). The lesson writes the rungs as L0 to L4 and also says "level zero to level four"; AiVA always says "level zero", "level one" and so on, so the voice never has to read "L0", and the short forms L0 to L4 appear on screen only. The rung names Observe, Recommend, Approve to execute, Auto with guardrails and Autonomous within budget are read as written, as is "break-glass". Numbers are written as words: five rungs, three kinds of fix, thirty minutes, four questions; on screen they are digits. The scenes file adds no `say` entry. Not said: any standard, law, price or company name; the lesson has none.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 2 (the five rungs) is split in two: the rungs one by one, and how to read them, ending on the budget at the top. Not in the video: that the graduated approach is what makes automated remediation adoptable by careful organizations rather than only by reckless ones; that the ladder turns a hard, abstract debate into a concrete, revisable decision; that the ladder encodes the delegating instinct into a control an organization can set explicitly, rather than leaving it to the nerve of whoever turned the automation on; that the organizations that got it wrong granted broad authority before they had watched the automation behave at all; that the hard floors are the clearest expression of the governance-first design, and guard against an automation being manipulated; two of the five "In practice" steps (earn the climb, bound the top), which the handoff does not list; and the key terms, including "per-action rung" by name.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Never let software touch production?" with "Don't hand it broad power overnight" beneath it, then "But not everything by hand, forever", then "What sits between? And what is never allowed?". They clear for the title card: "The trust ladder and the hard floors".

**AiVA.**
Your organization has never let software touch its production systems. It's not going to hand it broad power overnight. And it shouldn't.

But it shouldn't be stuck doing everything by hand forever, either.

So what sits between those two extremes? And what is automation never allowed to do on its own?

That's what this lesson is about.

## 2. Introduction (0:22)

**On screen.** Label "Lesson 2 of 3" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: why trust is a dial; the five rungs; a rung per kind of action; the actions automation may never take.

**AiVA.**
Welcome back to AIRE Agentic Mesh: Governed Remediation. The last lesson covered what AIRE is: the Act stage, governed first. This one is about the trust ladder and the hard floors.

You'll see why trust is a dial, walk the five rungs, set a rung for each kind of action, and name the actions automation may never take on its own.

## 3. Beat one: a dial, not a switch (0:47)

**On screen.** Title: "Trust is a dial, not a switch". Two panels. "A switch" on the left: authority is on or off; no automation, or full automation. "A dial" on the right fills as AiVA reaches each point: turned up as trust is earned; exactly as much authority as you are comfortable with; a rung for a given kind of action; a shared language. One line lands beneath: the lesson's definition of the trust ladder.

**AiVA.**
Start with the central idea of AIRE's governance. Automation's authority is not on or off. It's a dial you turn up as trust is earned.

The trust ladder is the set of rungs between the two extremes. You grant automation exactly as much authority as you're comfortable with, and no more, and move up deliberately over time.

So you don't have to choose between no automation and full automation. You choose a rung, for a given kind of action, that matches how much you trust the automation to get that kind of action right.

The ladder also gives everyone a shared language. Instead of arguing about whether to trust automation at all, a team can agree that a particular kind of fix sits at a particular rung today, and revisit that as evidence accumulates.

Here's the definition to keep. The trust ladder is the graduated set of autonomy levels, from observe-only to autonomous-within-limits, that an organization grants automation deliberately.

## 4. Beat two: the five rungs (1:50)

**On screen.** Title: "The five rungs". A table built one row at a time, from the lesson's table: L0 Observe, L1 Recommend, L2 Approve to execute, L3 Auto with guardrails and L4 Autonomous within budget, each with what automation may do.

**AiVA.**
Now the five rungs. The ladder runs from level zero to level four, each a meaningful step up in what automation may do without a human in the moment.

Level zero is Observe. Automation watches only. It sees and reports, but changes nothing.

Level one is Recommend. It proposes a fix for a human to carry out.

Level two is Approve to execute. It carries out a fix, but only after a human approves it.

Level three is Auto with guardrails. It acts on its own, within defined guardrails and limits.

And level four is Autonomous within budget. It acts freely, up to a bounded budget of change.

## 5. Beat three: even the top is bounded (2:45)

**On screen.** The lesson's own figure: the ladder, L0 Observe to L4 Budget, with the actions automation may never take below it. Four short notes appear beside it as AiVA speaks: eyes, then an adviser; a hand that waits, then acts within a fence; an operator working to a budget; damage capped at the budget.

**AiVA.**
Next, how to read the ladder. The progression is intuitive. At the bottom, automation is a pair of eyes. One step up, an adviser.

Then a hand that waits for a go-ahead. Then a hand that acts within a fence. And at the top, a trusted operator working to a budget.

Each rung keeps a human meaningfully in control. Even level four is bounded, acting only within a budget a human set. So autonomous never means unlimited.

That budget is what keeps even the most trusted automation honest. If something does go wrong, the damage is capped at whatever the budget allowed, rather than running until a human happens to notice.

That's the difference between a bad day and a disaster.

## 6. Beat four: climbing at your own pace (3:40)

**On screen.** Title: "Climbing at your own pace". Four rows, each appearing as AiVA reaches it: a low-risk, well-understood fix (act on its own); anything touching a sensitive system (require approval); a change never automated before (observe-only); and how to earn the climb: watch automation perform at the level below.

**AiVA.**
Now, climbing at your own pace. The ladder is not something you climb once, for everything. The right way to use it is per kind of action.

You might trust automation to act on its own for a low-risk, well-understood fix. Still require approval for anything touching a sensitive system. And stay observe-only for a kind of change you've never automated before.

An organization earns its way up each action's rung by watching automation perform at the level below, and gaining confidence before granting more.

It's how a sensible manager delegates to a new team member. Small, reversible tasks first, with review. Then more autonomy as trust is earned, always keeping the high-stakes decisions close.

The organizations that get automation badly wrong are almost always the ones that skipped the lower rungs. They discovered its failure modes in production rather than in observation.

Starting low and climbing deliberately is not timidity. It's the only responsible way to adopt something this powerful.

## 7. Beat five: the hard floors (4:50)

**On screen.** Title: "The hard floors". Three cards, each appearing as AiVA names it: deleting data or cryptographic keys; break-glass identity changes; disabling logging. One line lands beneath: short and absolute on purpose.

**AiVA.**
Last, the hard floors. Some actions are so consequential that no rung of the ladder permits automation to take them alone. They sit below level zero entirely.

There are three. The first is deleting data or cryptographic keys, where a mistake can be irreversible and catastrophic.

The second is break-glass identity changes, the emergency access that must always stay under human control.

The third is disabling logging. An automation that could turn off the very record of what it did is a contradiction no governance can allow.

That one is especially telling. It closes the loophole where automation could act and then hide the evidence.

The hard floors are short and absolute on purpose. A long, negotiable list of exceptions would invite the slow erosion by which never quietly becomes usually not.

So the line is drawn clearly and held. Anything on the wrong side of it stays a human responsibility, no matter how trusted the automation becomes.

## 8. Recap (6:00)

**On screen.** "Three things to take with you", then three short lines: "Trust is a dial, not a switch" · "A rung per kind of action" · "The hard floors sit below the ladder".

**AiVA.**
Three things to take with you.

Trust is a dial, not a switch. Five rungs, from Observe at level zero to Autonomous within budget at level four.

Set the rung per kind of action, and earn the climb by watching automation perform at the level below.

And the hard floors sit below the ladder: deleting data or keys, break-glass identity changes, and disabling logging. A human must always stand behind those.

## 9. Handoff (6:28)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (set the dial), the knowledge check (four questions). Final card: "Next lesson: Approval, rollout and evidence".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about thirty minutes on the exercise: walk the rungs, pick three kinds of fix and choose a different rung for each, and name the hard floors.

Then take the knowledge check: four questions on this lesson. The next lesson is Approval, rollout and evidence. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| An organization that has never let software touch its production systems is not going to, and should not, hand it broad power overnight; neither should it be stuck doing everything by hand forever | Section 1, first paragraph |
| The last lesson is "What AIRE is: the Act stage, governed first"; this one is "The trust ladder and the hard floors", the second of three | The course outline (`course.json`) |
| The four things the lesson covers | The lesson's objectives (`the-trust-ladder.json`) |
| The central idea of AIRE's governance: automation's authority is not on or off; it is a dial you turn up as trust is earned | Section 1, first paragraph |
| The trust ladder is the set of rungs between those two extremes, so an organization can grant automation exactly as much authority as it is comfortable with, and no more, and move up deliberately over time | Section 1, first paragraph |
| You do not have to choose between no automation and full automation; you choose a rung, for a given kind of action, that matches how much you trust the automation to get that kind of action right | Section 1, second paragraph |
| The ladder gives everyone a shared language: instead of arguing about whether to trust automation at all, a team can agree that a particular kind of fix sits at a particular rung today, and revisit that as evidence accumulates | Section 1, first paragraph |
| The definition of the trust ladder, word for word | Section 1, "Definition" |
| The ladder runs from level **zero** to level **four** (**five** rungs), each a meaningful step up in what automation may do without a human in the moment | Section 2, first sentence and heading |
| L0 Observe: watch only; it sees and reports, but changes nothing. L1 Recommend: propose a fix for a human to carry out. L2 Approve to execute: carry out a fix, but only after a human approves it. L3 Auto with guardrails: act on its own, within defined guardrails and limits. L4 Autonomous within budget: act freely, up to a bounded budget of change | Section 2, the table |
| The progression is intuitive: a pair of eyes; one step up, an adviser; a hand that waits for a go-ahead; a hand that acts within a fence; at the top, a trusted operator working to a budget | Section 2, paragraph after the table |
| Each rung keeps a human meaningfully in control: even L4 is bounded, acting only within a budget a human set, so "autonomous" never means "unlimited" | Section 2, paragraph after the table |
| The budget is what keeps even the most trusted automation honest: if something goes wrong, the damage is capped at whatever the budget allowed, rather than running until a human happens to notice; the difference between a bad day and a disaster | Section 2, paragraph after the table |
| The figure: L0 Observe, L1 Recommend, L2 Approve, L3 Guardrails, L4 Budget, and "below the ladder: actions automation may never take" | Section 2, the figure (the lesson's only `<svg>`, index 0) |
| The ladder is not something you climb once, for everything; the right way to use it is per kind of action | Section 3, first paragraph |
| You might trust automation to act on its own for a low-risk, well-understood fix, while still requiring approval for anything touching a sensitive system, and observe-only for a kind of change you have never automated before | Section 3, first paragraph |
| An organization earns its way up each action's rung by watching automation perform at the level below and gaining confidence before granting more | Section 3, first paragraph |
| How a sensible manager delegates to a new team member: small, reversible tasks first, with review, then more autonomy as trust is earned, always keeping the high-stakes decisions close | Section 3, second paragraph |
| The organizations that get automation badly wrong are almost always the ones that skipped the lower rungs, and discovered its failure modes in production rather than in observation | Section 3, second paragraph |
| Starting low and climbing deliberately is not timidity; it is the only responsible way to adopt something this powerful | Section 3, second paragraph |
| Some actions are so consequential that no rung of the ladder permits automation to take them alone; the hard floors sit below L0 entirely | Section 4, first paragraph |
| **Three** hard floors (counted from the lesson's list): deleting data or cryptographic keys, where a mistake can be irreversible and catastrophic; break-glass identity changes, the emergency access that must always stay under human control; disabling logging, because an automation that could turn off the very record of what it did is a contradiction no governance can allow | Section 4, the list |
| That disabling logging is on the list is especially telling: it closes the loophole where automation could act and then hide the evidence | Section 4, last paragraph |
| The hard floors are short and absolute on purpose: a long, negotiable list of exceptions would invite the slow erosion by which "never" quietly becomes "usually not", so the line is drawn clearly and held, and anything on the wrong side of it stays a human responsibility no matter how trusted the automation becomes | Section 4, last paragraph |
| Recap: a category of action that a human must always stand behind | Section 4, last paragraph |
| "In practice": about **thirty** minutes; walk the rungs, pick **three** kinds of fix and choose a different rung for each, name the hard floors | Section 5, first line and steps 1, 2 and 4 |
| The knowledge check has **four** questions | `the-trust-ladder.json`, `checks` |
| Next lesson: "Approval, rollout and evidence" | The course outline (`course.json`) |

No standard, law, date, price or company is said. The only product named is AIRE (AIRE Agentic Mesh, in the course title), as the lesson names it.
