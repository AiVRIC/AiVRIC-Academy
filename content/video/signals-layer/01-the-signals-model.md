# Video script: The Signals model and how it grows

**Script, for approval.** The Signals Layer, lesson 1 of 2, the first video of the course. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-the-signals-model.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/signals-layer/the-signals-model.html` |
| Target length | 6½ to 7 minutes (silent timing 6.54) |
| Spoken words | about 925 |
| Chapters | What makes an app a Signal · A common language · The two live today · How a new signal plugs in · Why the layer can grow |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva", AiVRIC: "Ayvrick", AISignals: "A I Signals" and OTSignals: "O T Signals" (all set in `_course.json`). CloudSignals, RiskOps and the Vision apps are read as written; "one Vision" is said as the lesson writes it. AI in capitals is read as letters. Numbers are written as words: two Signal apps, twenty minutes, four questions; on screen they are digits. The scenes file adds no `say` entry. Not said: any standard, law, price or company name; the lesson has none.

**Left to the written lesson.** The lesson has three teaching sections and the video has five beats, so section 1 (what makes an app a Signal) is split in two, the job and then the word "normalize", and section 3 (how a new signal plugs in) is split in two, the contract and then why the layer can grow. **OTSignals is described only as the lesson describes it: the signal in build.** Not in the video: the lesson's sentence that the course is about "two new signals" the extensibility is bringing (the course introduces one, OTSignals; see the report); that the Signals design is "unusual and valuable"; that a leader's view across domains is "impossible when the two live in separate tools that never compare notes", and that the value is "not just tidiness"; that OTSignals is "an extension of what you already understand rather than something new to learn"; the fourth "In practice" step (explain the growth), which the handoff does not list; and the key terms, including "extensibility" by name.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A tool for cloud. Another for endpoints. Another for applications." then "Each with its own idea of what a finding is" with "Stitched together by hand" beneath it, then "The Signals model rejects that sprawl". They clear for the title card: "The Signals model and how it grows".

**AiVA.**
A tool for cloud. A different tool for endpoints. Another for applications.

Each with its own console, its own data format, and its own idea of what a finding is. And a security team stitching them together by hand.

The Signals model is a deliberate rejection of that sprawl.

That's what this lesson is about.

## 2. Introduction (0:22)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for The Signals Layer.

In this lesson you'll learn what makes an app a Signal app and where it stops, which two are live today, and how a new signal plugs into the same contract.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: what makes an app a Signal (0:47)

**On screen.** Title: "What makes an app a Signal". Three columns, each appearing as AiVA reaches it: Sense (watch one domain of risk), Normalize (a consistent shape), Publish (for the rest of the platform to act on). A box beneath lands the point: the lesson's definition of a Signal app.

**AiVA.**
Start with what makes an app a Signal. Across this school you've met two Signal apps, CloudSignals and AISignals, and seen them described the same way: they sense, normalize and publish.

That shared description is not a coincidence. It's a pattern the platform is built around.

A Signal app is any app whose job is to watch one domain of risk, turn what it sees into a consistent shape, and publish it for the rest of the platform to act on.

It senses, and it stops at sensing. It does not decide what the findings mean, or what to do about them.

Here's the definition to keep. A Signal app watches one domain of risk, normalizes what it sees into a consistent shape, and publishes it for the platform to act on, without deciding.

## 4. Beat two: a common language (1:45)

**On screen.** Title: "Normalize: a common language". Two panels. "Raw form" on the left fills as AiVA names each: a cloud misconfiguration, a setting on a server; a risky AI behavior, a pattern in a model's output; special handling for every kind of signal. "Normalized" on the right fills with: each Signal app translates its findings before publishing; the same kind of object, a finding; RiskOps reasons about them together. One line lands beneath: one program that happens to have many eyes.

**AiVA.**
Next, the word normalize. It carries more weight than it first appears.

A cloud misconfiguration and a risky AI behavior are wildly different things in their raw form. One is a setting on a server. The other is a pattern in a model's output.

If each arrived in its own shape, the stages downstream would need special handling for every kind of signal.

Normalization means each Signal app translates its findings into a common language before publishing. So RiskOps can treat a cloud finding and an AI finding as the same kind of object, a finding, and reason about them together.

Every source of risk speaks the same language, and feeds the same decision and reporting stages. That replaces a pile of disconnected tools with one program that happens to have many eyes.

So remember this. That shared shape is the quiet piece of engineering that makes the whole layered model possible.

## 5. Beat three: the two live today (2:50)

**On screen.** Title: "The two live today". Two cards, each appearing as AiVA names the app: CloudSignals (watches the clouds an organization runs) and AISignals (watches the AI an organization runs). One line lands beneath: decided in one RiskOps, reported in one Vision.

**AiVA.**
Now the two that are live today. Two Signal apps are live and in use, and they cover the two domains most organizations most need watched.

CloudSignals watches the clouds an organization runs. It checks configuration against hundreds of controls, and publishes cloud posture and compliance findings. It's the backbone of most programs.

AISignals watches the AI an organization runs. It observes models and agents, tests them against the ways AI goes wrong, and publishes AI findings and an inventory of AI systems.

These domains would once have needed entirely separate, unrelated tools. In the Signals model they're two instances of the same pattern.

So a program can read cloud posture and AI risk side by side, in one place, decided in one RiskOps and reported in one Vision.

And a leader can prioritize across them, deciding that a critical cloud exposure outranks a medium AI concern this week.

The sameness of the model is what makes the variety of the domains manageable.

## 6. Beat four: how a new signal plugs in (4:00)

**On screen.** The lesson's own figure: the Signals layer (CloudSignals, live; AISignals, live; OTSignals, in build), the same contract into RiskOps (one decision record), and the Vision apps (one program, reported). Four short notes appear beside it as AiVA speaks: the same contract; signed events, authorized by a connection key; no reaching into anyone's database; OTSignals is in build.

**AiVA.**
Next, how a new signal plugs in. A new Signal app joins the platform the same way the existing ones do, through the same contract.

It publishes its findings, and the assets it discovers, as signed events to RiskOps, authorized by a connection key. Exactly as CloudSignals and AISignals do.

It does not reach into anyone else's database, and nothing reaches into its. It simply becomes another source feeding the decision stage.

Look at the third box in the figure. OTSignals is the signal in build, and the next lesson introduces it.

It's designed to be another set of eyes for the same program, speaking the same language into the same decision and reporting stages.

## 7. Beat five: why the layer can grow (4:55)

**On screen.** The label "Why it grows" and one sentence, large: "Adding coverage is adding a new sensor that speaks the same language, not re-architecting the program." A line lands beneath it: a small addition to something you already know.

**AiVA.**
Last, why the layer can grow. Every Signal app does the same job in the same way. So a new one can be added to cover a new domain without changing anything downstream.

RiskOps already knows how to receive published findings. The Vision apps already know how to report on them.

The hard, stable work, deciding and reporting, is done once. Adding coverage is a matter of adding a new sensor that speaks the same language, not of re-architecting the program around it.

That's the single most important thing to carry out of this lesson. Every future expansion of the platform is, for you, a small addition to something you already know, rather than a new product to master.

## 8. Recap (5:45)

**On screen.** "Three things to take with you", then three short lines: "Sense, normalize, publish" · "Two are live today" · "A new signal, the same contract".

**AiVA.**
Three things to take with you.

A Signal app senses, normalizes and publishes. It stops at sensing, and it does not decide.

Two are live today: CloudSignals for the clouds, and AISignals for AI. Two instances of the same pattern.

And a new signal plugs into the same contract: signed events to RiskOps, authorized by a connection key. So the layer grows without the rest of the platform being rebuilt.

## 9. Handoff (6:15)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (see the pattern), the knowledge check (four questions). Final card: "Next lesson: OTSignals: in build".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about twenty minutes on the exercise: state the job, name the two, trace the contract, and imagine a third.

Then take the knowledge check: four questions on this lesson. The next lesson is OTSignals: in build. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| The normal history of security tooling is a sprawl: a tool for cloud, a different tool for endpoints, another for applications, each with its own console, its own data format and its own idea of what a finding is, and a security team stitching those together by hand; the Signals model is a deliberate rejection of that sprawl | Section 1, second paragraph |
| The three things the lesson covers | The lesson's objectives (`the-signals-model.json`) |
| Across this school you have met **two** Signal apps, CloudSignals and AISignals, described the same way: they sense, normalize and publish; that is not a coincidence, it is a pattern the platform is built around | Section 1, first paragraph |
| A Signal app is any app whose job is to watch one domain of risk, turn what it sees into a consistent shape, and publish it for the rest of the platform to act on; it senses, and it stops at sensing: it does not decide what the findings mean or what to do about them | Section 1, first paragraph |
| The definition of a Signal app, word for word | Section 1, "Definition" |
| The word normalize carries more weight than it first appears; a cloud misconfiguration and a risky AI behavior are wildly different things in their raw form, one a setting on a server, the other a pattern in a model's output; if each arrived in its own shape, the stages downstream would need special handling for every kind of signal | Section 1, first paragraph |
| Normalization means each Signal app translates its findings into a common language before publishing, so that RiskOps can treat a cloud finding and an AI finding as the same kind of object, a finding, and reason about them together | Section 1, first paragraph |
| Every source of risk speaks the same language and feeds the same decision and reporting stages; that replaces a pile of disconnected tools with one program that happens to have many eyes | Section 1, second paragraph |
| That shared shape is the quiet piece of engineering that makes the whole layered model possible | Section 1, first paragraph |
| **Two** Signal apps are live and in use, and they cover the two domains most organizations most need watched | Section 2, first sentence |
| CloudSignals watches the clouds an organization runs, checking configuration against hundreds of controls and publishing cloud posture and compliance findings; the backbone of most programs | Section 2, the CloudSignals tile |
| AISignals watches the AI an organization runs, observing models and agents and testing them against the ways AI goes wrong, publishing AI findings and an inventory of AI systems | Section 2, the AISignals tile |
| These domains would once have needed entirely separate, unrelated tools; in the Signals model they are two instances of the same pattern, which is why a program can read cloud posture and AI risk side by side, in one place, decided in one RiskOps and reported in one Vision | Section 2, paragraph after the tiles; knowledge check 4 |
| A leader can prioritize across them, deciding that a critical cloud exposure outranks a medium AI concern this week | Section 2, paragraph after the tiles |
| The sameness of the model is the thing that makes the variety of the domains manageable | Section 2, paragraph after the tiles |
| A new Signal app joins the platform the same way the existing ones do, through the same contract; it publishes its findings and the assets it discovers as signed events to RiskOps, authorized by a connection key, exactly as CloudSignals and AISignals do | Section 3, first paragraph; knowledge check 2 |
| It does not reach into anyone else's database, and nothing reaches into its; it simply becomes another source feeding the decision stage | Section 3, first paragraph |
| The figure: Signals layer; CloudSignals, live; AISignals, live; OTSignals, in build (the third box); same contract; RiskOps, one decision record; Vision apps, one program, reported | Section 3, the figure (the lesson's only `<svg>`, index 0) |
| OTSignals is the signal in build that the next lesson introduces; it is designed to be another set of eyes for the same program, speaking the same language into the same decision and reporting stages | Section 3, paragraph after the figure |
| Because every Signal app does the same job in the same way, a new one can be added to cover a new domain without changing anything downstream: RiskOps already knows how to receive published findings, and the Vision apps already know how to report on them | Section 1, second paragraph |
| The hard, stable work, deciding and reporting, is done once; adding coverage is a matter of adding a new sensor that speaks the same language, not of re-architecting the program around it | Section 3, paragraph after the figure; knowledge check 3 |
| The single most important thing to carry out of this lesson: every future expansion of the platform is, for you, a small addition to something you already know rather than a new product to master | Section 3, paragraph after the figure |
| Recap: the Signals layer can grow without the rest of the platform being rebuilt | Section 3, paragraph after the figure |
| "In practice": about **twenty** minutes; state the job, name the two, trace the contract, imagine a third | Section 4, first line and steps 1, 2, 3 and 5 |
| The knowledge check has **four** questions | `the-signals-model.json`, `checks` |
| Next lesson: "OTSignals: in build" | The course outline (`course.json`) |

No standard, law, date, price or company is said. The only products named are CloudSignals, AISignals, OTSignals (as "the signal in build"), RiskOps and the Vision apps, each as the lesson names it.
