# Video script: What AIRE is: the Act stage, governed first

**Script, for approval.** AIRE Agentic Mesh: Governed Remediation, lesson 1 of 3, the first video of the course. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-what-aire-is.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/aire/what-aire-is.html` |
| Target length | 6½ to 7 minutes (silent timing 6.70) |
| Spoken words | about 958 |
| Chapters | The stage that acts · Governance first · The remediation loop · Why the lanes are kept · Available today |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva", AiVRIC: "Ayvrick", AIRE: the word "air" and AISignals: "A I Signals" (all set in `_course.json`). AIRE Agentic Mesh, RiskOps, CloudSignals and the Vision apps are read as written. Numbers are written as words: twenty-five minutes, four questions, day one; on screen they are digits. The scenes file adds no `say` entry. Not said: any standard, law, price or company name; the lesson has none.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 3 (where it fits, and its handoffs) is split in two: the remediation loop, and why the lanes are kept. Not in the video: that the history of automation is full of cautionary tales where a well-meaning script did enormous damage very quickly; that plenty of tools claim speed or cleverness; that any serious approach has to start from the danger, not add safety as an afterthought; that automation an organization can trust, audit and bound is much rarer and much harder to build; that the governance model "is the durable part" and "the right way to think about the problem"; that the separation is not a lack of trust in any one component; that the course teaches the model and the controls rather than a click-by-click guide; two of the five "In practice" steps (flip the framing, check before you rely), which the handoff does not list; and the key terms, including "close the loop" and "separation of powers" by name.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A fix applied to the wrong resource" with "A change that cascades. A misread signal." beneath it, then "Mistakes at machine speed and scale", then "Let automation act, and still account for every change?". They clear for the title card: "What AIRE is: the Act stage, governed first".

**AiVA.**
A fix is applied to the wrong resource. A change cascades. An action is taken on a misread signal.

Automation doesn't just make mistakes. It makes them at machine speed and scale.

So how do you let automation act on production, and still account for every change it made?

That's what this lesson is about.

## 2. Introduction (0:20)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for AIRE Agentic Mesh: Governed Remediation.

In this lesson you'll learn where AIRE sits in the platform and what it acts on, why remediation is built governance-first, and how its handoffs with RiskOps keep deciding and acting apart.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: the stage that acts (0:45)

**On screen.** Title: "The stage that acts". Four cards, each appearing as AiVA names the stage: Sense (CloudSignals and AISignals), Decide (RiskOps), Report (the Vision apps), Act (AIRE Agentic Mesh). One line lands beneath: the lesson's definition of AIRE Agentic Mesh.

**AiVA.**
Start with where AIRE sits. So far this school has covered sensing, with CloudSignals and AISignals, deciding, with RiskOps, and reporting, with the Vision apps.

The stage that remained is the one that actually does something: AIRE Agentic Mesh, the platform's Act stage.

When a decision has been made that a problem should be fixed, AIRE is the part that can carry out the fix. And, crucially, carry it out in a way the organization can defend afterward.

The word that matters most in its description is governed. It's not hard to write automation that changes a cloud configuration.

What's hard is doing so safely, accountably, and within limits a human set. Then automated remediation is a controlled tool, rather than a loaded gun pointed at production.

Here's the definition to keep. AIRE Agentic Mesh is the platform's Act stage: it carries out remediation on a decision, under a governance model designed to make every action safe and defensible.

## 4. Beat two: governance first (1:50)

**On screen.** Title: "Built governance-first". Two panels. "A naive automation tool" on the left: here is a powerful engine, be careful. "AIRE" on the right fills as AiVA reaches each point: here are the controls; the power is granted within them; governance is the point of the product; automation you can trust, audit and bound. One line lands beneath: account for every change it made.

**AiVA.**
Next, why remediation is built governance-first. Letting software change a production system on its own is one of the most consequential things an organization can allow.

AIRE is built the other way round from a naive automation tool. That tool says: here is a powerful engine, be careful.

AIRE starts from: here are the controls, and the power is granted within them. The governance is not a wrapper around the capability. It is the point of the product.

An organization adopts AIRE not because it wants automation, which it could get anywhere. It wants automation it can trust, audit and bound.

So the value AIRE offers is not speed or cleverness. It's letting automation act on production, and still being able to look a regulator, a board or an incident reviewer in the eye, and account for every change it made.

## 5. Beat three: the remediation loop (2:55)

**On screen.** Title: "The remediation loop". Five steps in a row, each appearing as AiVA reaches it: Decide (a decision in RiskOps calls for a fix), Queue (RiskOps sends a job to AIRE), Fix (AIRE carries it out), Validate (independent validation re-tests), Close (RiskOps closes the findings). One line lands beneath: resolved on proof rather than assertion.

**AiVA.**
Now where AIRE fits, and its handoffs. AIRE sits downstream of RiskOps.

A decision to remediate something is made in the decision system of record, and AIRE acts on it. It does not decide for itself what should be fixed.

The remediation loop runs like this. When a decision in RiskOps calls for a fix, RiskOps sends a job to AIRE Agentic Mesh, where it enters a remediation queue.

When the fix is complete, an independent validation step re-tests the environment that was just changed, and reports the result back to RiskOps.

RiskOps then closes the findings and updates risk posture in real time. So an item is marked resolved on proof rather than assertion.

This keeps AIRE in its lane: acting on decisions and reporting outcomes, rather than becoming a second place where risk is decided.

## 6. Beat four: why the lanes are kept (3:55)

**On screen.** Title: "Why the lanes are kept". Three columns, each appearing as AiVA reaches it: Deciding (stays in RiskOps), Handoff (authenticated), Acting (stays in AIRE). A box beneath lands the point: no one part holds both the judgement and the power to act on it alone.

**AiVA.**
Next, why the lanes are kept. That placement is what makes automated remediation safe to add at all.

Suppose the thing that could change production were also the thing that decided what to change. A single compromised or mistaken component could both choose a harmful action and carry it out.

So deciding is kept in RiskOps and acting in AIRE, with an authenticated handoff between them. No one part holds both the judgement and the power to act on it alone.

It's the same reasoning that keeps the person who approves a payment separate from the person who requests it, scaled to automation.

The separation is a structural guarantee that a single failure, whether a bug, a misread signal or an attacker, cannot both decide on a harmful action and carry it out.

## 7. Beat five: available today, adopted deliberately (4:55)

**On screen.** Title: "Available today, adopted deliberately". Five ticked lines, each appearing as AiVA reaches it: AIRE Agentic Mesh is available today; what differs is the configuration, not the product; a choice the organization makes, and changes deliberately; confirm which actions are enabled, and at which rung; adopt gradually, from the lowest, safest rungs.

**AiVA.**
Last, available today, adopted deliberately. AIRE Agentic Mesh is available today. The governance model in this course, the trust ladder, the approvals, the evidence, is how it works.

What differs from one organization to the next is not the product but the configuration: which kinds of action are enabled for an environment, and at which rung of the trust ladder each one sits.

That's a choice the organization makes, and changes deliberately.

So before you rely on AIRE to act on something, confirm which actions are enabled for your environment, and at which rung, rather than assume.

One warning. Automated remediation is a capability to adopt deliberately and gradually, starting from the lowest, safest rungs of the trust ladder.

Treat any claim that it's safe to hand automation broad power over production from day one with suspicion. The whole design of AIRE argues the opposite.

## 8. Recap (6:05)

**On screen.** "Three things to take with you", then three short lines: "AIRE is the Act stage" · "Governance first" · "Deciding and acting stay apart".

**AiVA.**
Three things to take with you.

AIRE Agentic Mesh is the platform's Act stage. It carries out a fix in a way the organization can defend afterward.

It's built governance-first. The controls come first, and the power is granted within them.

And deciding stays in RiskOps, acting stays in AIRE. Before you rely on it, confirm which actions are enabled for your environment, and at which rung.

## 9. Handoff (6:30)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (frame the problem), the knowledge check (four questions). Final card: "Next lesson: The trust ladder and the hard floors".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about twenty-five minutes on the exercise: place the stage, name the danger, and keep the lanes.

Then take the knowledge check: four questions on this lesson. The next lesson is The trust ladder and the hard floors. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A fix applied to the wrong resource, a change that cascades, an action taken on a misread signal; automation does not just make mistakes, it makes them at machine speed and scale | Section 2, first paragraph |
| Letting automation act on production and still account for every change it made | Section 2, second paragraph |
| The three things the lesson covers | The lesson's objectives (`what-aire-is.json`) |
| So far this school has covered sensing, with CloudSignals and AISignals, deciding, with RiskOps, and reporting, with the Vision apps; the stage that remained is the one that actually does something: AIRE Agentic Mesh, the platform's Act stage | Section 1, first paragraph |
| When a decision has been made that a problem should be fixed, AIRE is the part that can carry out the fix, and carry it out in a way the organization can defend afterward | Section 1, first paragraph |
| The word that matters most is governed; it is not hard to write automation that changes a cloud configuration; what is hard is doing so safely, accountably, and within limits a human set, so that automated remediation is a controlled tool rather than a loaded gun pointed at production | Section 1, second paragraph |
| The definition of AIRE Agentic Mesh, word for word | Section 1, "Definition" |
| Letting software change a production system on its own is one of the most consequential things an organization can allow | Section 2, first paragraph |
| AIRE is built the other way round from a naive automation tool: instead of "here is a powerful engine, be careful", it starts from "here are the controls, and the power is granted within them"; the governance is not a wrapper around the capability, it is the point of the product | Section 2, second paragraph |
| An organization adopts AIRE not because it wants automation, which it could get anywhere, but because it wants automation it can trust, audit and bound | Section 2, second paragraph |
| The value AIRE offers is not speed or cleverness but the ability to let automation act on production and still look a regulator, a board or an incident reviewer in the eye and account for every change it made | Section 2, second paragraph |
| AIRE sits downstream of RiskOps; a decision to remediate something is made in the decision system of record, and AIRE acts on it; it does not decide for itself what should be fixed | Section 3, first paragraph |
| The remediation loop: when a decision in RiskOps calls for a fix, RiskOps sends a job to AIRE Agentic Mesh, where it enters a remediation queue; when the fix is complete, an independent validation step re-tests the environment that was just changed and reports the result back to RiskOps; RiskOps then closes the findings and updates risk posture in real time, so an item is marked resolved on proof rather than assertion | Section 3, first paragraph |
| This keeps AIRE in its lane, acting on decisions and reporting outcomes, rather than becoming a second place where risk is decided | Section 3, first paragraph |
| On screen, step 3, "AIRE carries it out" | Section 1 ("AIRE is the part that can carry out the fix"); key terms, "Remediation queue" ("before the fix is carried out") |
| That placement is what makes automated remediation safe to add at all | Section 3, second paragraph |
| If the thing that could change production were also the thing that decided what to change, a single compromised or mistaken component could both choose a harmful action and carry it out | Section 3, second paragraph |
| Deciding is kept in RiskOps and acting in AIRE, with an authenticated handoff between them; no one part holds both the judgement and the power to act on it alone | Section 3, second paragraph |
| On screen: "The decision goes to AIRE; the outcome comes back" | Key terms, "Handoff" |
| The same reasoning that keeps the person who approves a payment separate from the person who requests it, scaled to automation | Section 3, second paragraph |
| The separation is a structural guarantee that a single failure, whether a bug, a misread signal or an attacker, cannot both decide on a harmful action and carry it out | Section 3, second paragraph |
| AIRE Agentic Mesh is available today; the governance model (the trust ladder, the approvals, the evidence) is how it works | Section 4, first paragraph |
| What differs from one organization to the next is not the product but the configuration: which kinds of action are enabled for an environment, and at which rung of the trust ladder each one sits, is a choice the organization makes and changes deliberately | Section 4, first paragraph |
| Before you rely on AIRE to act on something, confirm which actions are enabled for your environment and at which rung, rather than assume | Section 4, first paragraph |
| Automated remediation is a capability to adopt deliberately and gradually, starting from the lowest, safest rungs of the trust ladder; treat any claim that it is safe to hand automation broad power over production from day one with suspicion; the whole design of AIRE argues the opposite | Section 4, "Watch out" |
| Recap, "the controls come first, and the power is granted within them" | Section 2, second paragraph; key terms, "Governance-first" |
| "In practice": about **twenty-five** minutes; place the stage, name the danger, keep the lanes | Section 5, first line and steps 1, 2 and 4 |
| The knowledge check has **four** questions | `what-aire-is.json`, `checks` |
| Next lesson: "The trust ladder and the hard floors" | The course outline (`course.json`) |

No standard, law, date, price or company is said. The only products named are AIRE Agentic Mesh, RiskOps, CloudSignals, AISignals and the Vision apps, each as the lesson names it.
