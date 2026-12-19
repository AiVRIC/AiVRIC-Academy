# Video script: Managing risk across the AI lifecycle

**Script, for approval.** AI Governance Fundamentals, lesson 5 of 7. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `05-lifecycle.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/ai-governance/lifecycle.html` |
| Target length | 6 to 6½ minutes |
| Spoken words | about 930 |
| Chapters | Governance at every stage · The core risk areas · Generative AI risks · Agentic AI · Documentation, monitoring and drift |
| Bridge | None. This course names no product |

**Pronunciation.** AiVA: "AY-vuh" and AiVRIC: "AY-vrick" (set in the course file; neither name is spoken in this video). "AI" is left as written and read as two letters. Larkspur Mutual is said as written. This lesson adds no `say` entries: every number is written as a word, and the course file's list changes nothing in this script. On screen only, not said: ISO/IEC 22989 and the NIST AI RMF (the figure's caption). Not said at all: NIST AI 600-1, the EU AI Act and "API" (the lesson's "calls APIs" and "behind an API" are left out). AiVA also avoids the word "live", which a voice can read two ways: the exercise's "live system" is said as "an AI system that affects customers or staff".

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark. Three large lines arrive one at a time: "Approved at launch.", then what has changed since ("New data. A new model. New users."), then "The same approval." They clear for the lesson title. No title first.

**AiVA.**
Your AI system was approved at launch. Someone signed off.

Since then, the data has changed. So has the model, and so have the people who use it. The approval hasn't.

If that sounds familiar, this lesson is for you.

## 2. Introduction (0:18)

**On screen.** Label "Lesson 5 of 7" and the lesson title. Then the four things the lesson covers, one line each, as AiVA names them.

**AiVA.**
Welcome back. This lesson follows an AI system through its whole life, from design to retirement.

You'll place a checkpoint at each stage, set expectations for five core risk areas, meet the risks that generative AI and AI agents add, and see what a system needs after launch.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: governance at every stage (0:44)

**On screen.** The lesson's own figure: six stages from "Plan and design" to "Retire", each with its checkpoint beneath, and a dashed line looping from "Operate and monitor" back to the start. Its caption names the two lifecycles it simplifies. Four short notes appear beside it as AiVA makes each point: the snapshot, what a checkpoint is, the loop, and bought systems.

**AiVA.**
An approval at launch is a snapshot. An AI system's risk changes as its data, model, users and context change.

So governance has to follow the system through its whole life. Here's that life in six stages, from plan and design on the left to retire on the right.

Each stage has a governance checkpoint: a decision someone owns, and a record of it. A use-case approval at the start. A retirement record at the end.

Now follow the dashed line. Monitoring feeds back to the start whenever the system or its context changes. Change or drift triggers reassessment.

For a system you bought, you don't see the vendor's data and build stages directly. Your checkpoints there become due diligence and contract terms. Deployment, operation and retirement remain fully yours to govern.

## 4. Beat two: the core risk areas (1:38)

**On screen.** Six cards in a grid. The first five appear as AiVA names each risk area, with what governance asks for in the lesson's words. The sixth, in the same amber as "Human oversight", is Larkspur Mutual's handlers confirming almost every flag. One line lands beneath: track override rates as a signal that oversight is real.

**AiVA.**
Five risk areas appear in every framework. Governance doesn't need to run the tests itself. It makes sure someone qualified does, that the results meet agreed criteria, and that the record is kept.

Data provenance and quality: a record of where data came from, and the rights to use it.

Bias and fairness: fairness criteria set before testing, and results by relevant group.

Transparency and explainability: notices to users and affected people, and explanations proportionate to the decision's effect.

Human oversight: named reviewers with the time, training and authority to override.

Robustness and security: testing against defined accuracy thresholds and misuse cases before release.

Human oversight deserves a closer look. It's the control most often claimed and least often real.

At Larkspur Mutual, a fictional insurer, handlers confirmed almost every flag from a claims-triage model within seconds. That's automation bias: the tendency to accept a machine's output.

So Larkspur changed the screen to show the factors behind each flag, set a minimum review standard and sampled decisions monthly. Overrides rose, and so did the accuracy of investigations.

## 5. Beat three: generative AI risks (2:52)

**On screen.** Four rows, one per risk, each appearing as it is named: Hallucination, Prompt injection, Data leakage, Intellectual property. Each row carries a two- or three-word label and the lesson's governance point for that risk.

**AiVA.**
Generative AI keeps all of those risks, and adds its own. Four dominate in most organizations.

Hallucination: fluent, confident output that is false. Ground answers in approved sources, and require human review before output reaches customers or decisions.

Prompt injection: instructions hidden in content the model reads, such as an email or web page, that make it ignore its rules or leak data. There's no complete fix today. So limit what a system can access and do, and treat everything it reads as untrusted.

Data leakage: confidential or personal data entered in prompts, retained by a provider, or exposed to other users.

Intellectual property: output that reproduces protected material, and unclear ownership of generated content. Legal should set rules on where that content may be used.

## 6. Beat four: agentic AI (3:45)

**On screen.** Two panels. "An AI agent" fills on the left with what it does (reads mail, edits records, runs code, makes purchases) and the risk: a wrong action, already taken. "Five controls" fills on the right as AiVA names each one. One line lands beneath: untrusted content plus real permissions is high risk in triage.

**AiVA.**
An AI agent plans and acts: it reads mail, edits records, runs code or makes purchases. The risk is no longer a wrong answer that a person might catch, but a wrong action already taken.

Governance for agents borrows from identity and access management. Least privilege: the agent gets its own identity, and only the tools and data its task needs.

Autonomy limits: written rules for which actions it may take alone, and which need a person's approval, such as payments.

Bounds on scale: limits on spend, volume and rate, so a fault can't repeat thousands of times.

Logging: a record of each action, what led to it, and who approved it.

And a stop control: a tested way to halt the agent and revoke its access, owned by a named person.

Watch one combination. An agent that reads untrusted content and can send email can be steered into sending data out. Treat that as high risk in triage.

## 7. Beat five: documentation, monitoring and drift (4:51)

**On screen.** Four steps in a row, each appearing as AiVA reaches it: Document, Monitor, Govern change, Retire. One line lands beneath the first two as AiVA says it: each metric needs a threshold and an owner.

**AiVA.**
Now, documentation. It's how your organization remembers what it decided, and why.

For each significant system, keep a model card: its intended use, the data it was trained and tested on, evaluation results, known limitations, and the oversight it relies on.

After launch, monitor four things: performance against the thresholds set at release, drift, fairness metrics over time, and use of the system, including override rates and complaints.

Each metric needs a threshold, and an owner who acts when it's crossed.

Changes need governing too. A new model version, new training data or a new purpose should trigger reassessment proportionate to the change. Ask vendors to notify you of material model changes.

Retirement closes the loop: decommission the system, revoke its access, and update the register.

## 8. Recap (5:43)

**On screen.** "Three things to take with you", then three short lines: "A checkpoint at every stage" · "Make the controls real" · "Keep watching after launch".

**AiVA.**
Three things to take with you.

Put a checkpoint at every stage: a decision someone owns, and a record of it.

Make the controls real. Track override rates, and limit what a system can access and do.

And keep watching after launch. Every metric needs a threshold and an owner, and a change should trigger reassessment.

## 9. Handoff (6:07)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: Third-party and vendor AI risk".

**AiVA.**
Now it's your turn. Work through the lesson below, then walk one system through its lifecycle. Pick an AI system that affects customers or staff. At each stage, find the decision and its record.

Then take the knowledge check. The next lesson is Third-party and vendor AI risk. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| "An approval at launch is a snapshot"; an AI system's risk changes as its data, model, users and context change; governance has to follow the system through its whole life | Section 1 |
| Six stages, from plan and design to retire; each has a governance checkpoint: a decision someone owns and a record of it | Section 1 and its figure |
| Use-case approval at the first stage, retirement record at the last | Section 1, the figure |
| Monitoring feeds back to the start whenever the system or its context changes; change or drift triggers reassessment | Section 1, the figure and its caption |
| The stages simplify the lifecycles in ISO/IEC 22989 and the NIST AI RMF (on screen only) | Section 1 |
| Bought systems: the organization does not see the vendor's data and build stages directly; checkpoints there become due diligence and contract terms; deployment, operation and retirement remain fully the deployer's to govern | Section 1 |
| Five risk areas appear in every framework; governance does not need to run the tests itself, but must make sure someone qualified does, that the results meet agreed criteria, and that the record is kept | Section 2 |
| The five areas and what governance asks for in each: a record of where data came from and the rights to use it; fairness criteria set before testing and results by relevant group; notices to users and affected people and explanations proportionate to the decision's effect; named reviewers with the time, training and authority to override; testing against defined accuracy thresholds and misuse cases before release | Section 2, the table |
| Human oversight "deserves a closer look"; it is the control most often claimed and least often real | Section 2 |
| Automation bias, the tendency to accept a machine's output | Section 2; section 7, "Automation bias" |
| Larkspur Mutual's claims-triage model; handlers confirmed almost every flag within seconds; the screen changed to show the factors behind each flag, a minimum review standard, decisions sampled monthly; overrides rose, and so did the accuracy of investigations | Section 2, "Example" |
| Larkspur Mutual is a fictional insurer | The course's running example, introduced in lesson 1 |
| Track override rates as a signal (on screen) | Section 2; section 7, "Override rate" |
| Generative AI keeps all of the above and adds risks of its own; four dominate in most organizations | Section 3 |
| Hallucination: fluent, confident output that is false; grounding answers in approved sources; human review before output reaches customers or decisions | Section 3, "Hallucination" |
| Prompt injection: instructions hidden in content the model reads, such as an email or web page, that make it ignore its rules or leak data; no complete fix today; limit what a system can access and do; treat everything it reads as untrusted | Section 3, "Prompt injection" |
| Data leakage: confidential or personal data entered in prompts, retained by a provider, used for training (on screen) or exposed to other users | Section 3, "Data leakage" |
| Intellectual property: output that reproduces protected material, unclear ownership of generated content; Legal should set rules on where generated content may be used | Section 3, "Intellectual property" |
| An AI agent plans and acts: reads mail, edits records, runs code or makes purchases; the risk is no longer a wrong answer that a person might catch, but a wrong action already taken | Section 4 |
| Governance for agents borrows from identity and access management | Section 4 |
| Least privilege, autonomy limits (payments as an action that needs approval), bounds on scale (spend, volume and rate; a fault cannot repeat thousands of times), logging, a stop control (tested, revokes access, owned by a named person) | Section 4, the checklist |
| An agent that reads untrusted content and can send email can be steered into sending data out; treat that combination as high risk in triage | Section 4 |
| Documentation is how the organization remembers what it decided and why | Section 5 |
| A model card for each significant system: intended use, the data it was trained and tested on, evaluation results, known limitations, the oversight it relies on | Section 5; section 7, "Model card" |
| Monitoring after launch covers four things: performance against the thresholds set at release, drift, fairness metrics over time, and use, including override rates and complaints | Section 5 |
| Each metric needs a threshold and an owner who acts when it is crossed | Section 5 |
| A new model version, new training data or a new purpose should trigger reassessment proportionate to the change; ask vendors to notify you of material model changes | Section 5 |
| Retirement closes the loop: decommission the system, revoke its access, update the register | Section 5 |
| "Walk one system through its lifecycle": one AI system that affects customers or staff; for each of the six stages, find the decision and record | Section 6 |
| Next lesson: "Third-party and vendor AI risk" | The course outline (`course.json`) |
