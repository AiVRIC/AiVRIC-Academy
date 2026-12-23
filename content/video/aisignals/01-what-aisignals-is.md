# Video script: What AISignals is, and why AI needs its own signal

**Script, for approval.** AISignals: AI Security & Observability, lesson 1 of 5, the first video of the course. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-what-aisignals-is.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/aisignals/what-aisignals-is.html` |
| Target length | 6½ to 7 minutes (silent timing 6.86) |
| Spoken words | about 950 |
| Chapters | Why AI needs its own signal · A Signal app · What AISignals does · Who uses it · Getting in: one sign-on |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva", AiVRIC: "Ayvrick" and AISignals: "A I Signals" (set in `_course.json`). CloudSignals and RiskOps are read as written, as are Harbor Group and the Vision apps. AI in capitals is read as letters. The "&" in the course title is read as "and". Numbers are written as words: four stages, thirty minutes, five questions; on screen they are digits. The scenes file adds no `say` entry. Not said: RAG and MCP (they are in the lesson's figure, on screen only), AI System Register, AIRE, SOC 2, CISO.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 1 (why AI needs its own signal) is split in two: the gap, and AISignals as a Signal app. The lesson's figure belongs to its section 2; the video shows it one beat earlier, with the Signal-stage paragraph it illustrates. The lesson's "Watch out" on sensitive traces is in the last beat. Not in the video: that in most of security the people who create risk and the people who manage it use entirely different tools and rarely meet, and that a product both groups open daily closes that gap by default rather than by meetings; that when the builder and the defender share a screen, security becomes a property of how the project is built; that a tool engineers already want to use is far more likely to be used honestly than one imposed from outside; the alternative the lesson describes, a security review that happens once, late, in a document nobody updates; three of the five "In practice" steps (find the two audiences, check the sign-in, respect the data), which the handoff does not list; and the key terms, including "AI System Register" and "Redaction" by name as terms (the register is mentioned once, as "the register", and redaction once, as the lesson's "Watch out" has it).

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A new customer-support assistant" with "Harbor Group, the company this course follows" beneath it, then "A scanner can tell you the server is patched", then "It cannot see how the AI goes wrong". They clear for the title card: "What AISignals is, and why AI needs its own signal".

**AiVA.**
Harbor Group, the company this course follows, has a new customer-support assistant. It talks to customers in their own words.

A cloud posture scanner can tell you the server is patched.

It cannot tell you the ways the AI on that server can go wrong.

That gap is what this lesson is about.

## 2. Introduction (0:20)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for AISignals: AI Security & Observability.

In this lesson you'll learn why AI needs its own signal, what AISignals does and who uses it, and how access to it is controlled.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: why AI needs its own signal (0:45)

**On screen.** Title: "Why AI needs its own signal". Two panels. "A cloud posture scanner" on the left fills as AiVA names each: can tell you the server is patched; cannot tell you the model leaks its system prompt; or that an agent can be talked into calling a tool it should not. "Harbor Group's assistant" on the right fills with the three things it does: reads from a knowledge base, calls a tool to look up orders, talks to customers in their own words. One line lands beneath: each is exactly what AISignals is built to watch.

**AiVA.**
Start with why AI needs its own signal. When an organization runs a model in production, it has created a new kind of system that its existing tools cannot see.

A cloud posture scanner can tell you the server is patched.

It cannot tell you that the model on it leaks its system prompt when asked nicely. Or that an agent can be talked into calling a tool it should not.

AISignals is the platform's answer to that gap. It's the signal that watches the AI an organization runs, and tests it against the specific ways AI goes wrong.

This course follows a team at Harbor Group, putting its new customer-support assistant under AISignals. The assistant is a good example of why the gap is real.

It reads from a knowledge base, calls a tool to look up orders, and talks to customers in their own words.

Each of those is a place something can go wrong, in a way no server scanner would ever notice. And each is exactly what AISignals is built to watch.

## 4. Beat two: a Signal app (1:55)

**On screen.** The lesson's own figure: "Models, agents, RAG, MCP" on the left, AISignals in the middle ("observe, test, inventory"), RiskOps and the Vision apps on the right. Four short notes appear beside it as AiVA speaks: a Signal app, sibling to CloudSignals; it stops at detection; built on an open-source observability engine; and the definition in short.

**AiVA.**
Next, where AISignals sits. In the platform's four stages, it's a Signal app, a sibling to CloudSignals. Where CloudSignals senses clouds, AISignals senses AI.

It observes models and agents in production, evaluates them, detects AI-specific risk, and publishes what it finds.

Like every Signal app, it stops at detection. The deciding happens in RiskOps, and the reporting in the Vision apps.

It's built on a well-known open-source engine for language-model observability, extended with security testing and governance. So the tracing foundation is mature, and familiar to engineers who have used it before.

Here's the definition to keep. AISignals is the platform's AI-security Signal app: it observes, evaluates and tests the AI systems an organization runs, and publishes the findings.

## 5. Beat three: what AISignals does (2:50)

**On screen.** Title: "What it does, in one place". Five rows, each appearing as AiVA names it: Observe, Manage prompts, Evaluate, Test for security and Govern, each with what it covers.

**AiVA.**
Now, what AISignals does. It brings together things that are often scattered across separate tools.

Observe. Trace every model and agent call, with cost, latency, and the ability to replay a session step by step.

Manage prompts. Version prompts, gate changes behind approval, and roll back, so a prompt is treated like the production code it is.

Evaluate. Score outputs with a model as judge, with human annotation and regression runs, so quality is measured, not guessed.

Test for security. Red-team the AI, scan model artifacts, and probe the tools and servers an agent uses, against the known classes of AI risk.

And govern. Keep an inventory of every AI system, and produce the evidence an AI governance program needs.

Bringing these together means the team building an AI system and the team securing it are looking at the same place.

## 6. Beat four: who uses it (3:55)

**On screen.** Title: "Who uses it, and why that is unusual". Three columns, each appearing as AiVA reaches it: An engineer (tracing and evaluation), A security engineer (red-teaming and the register), A compliance owner (the evidence). A box beneath lands the point: the same traces that help an engineer debug a slow agent are the raw material for the governance record.

**AiVA.**
Next, who uses it, and why that's unusual. AISignals is useful to the engineers who build the AI, and to the security and governance people who have to answer for it.

An engineer uses the tracing and evaluation to build a better, cheaper, more reliable system.

A security engineer uses the red-teaming and the register to know what AI is running, and whether it's safe.

A compliance owner uses the evidence to show a regulator or a customer that the organization's AI is governed.

The same traces that help an engineer debug a slow agent are the raw material for the governance record.

That shared value is deliberate. AI risk cannot be bolted on by a separate team after the fact, because the risks live in the prompts, the model choices and the agent designs that engineers make daily.

So AISignals is designed so that looking is the default, because looking is what engineers do with it anyway.

## 7. Beat five: getting in, one sign-on (5:10)

**On screen.** Title: "Getting in: one sign-on". Four cards in two columns, each appearing as AiVA reaches it: The shared identity provider, Local passwords: off, Self-registration: off, Traces are sensitive. One line lands beneath: the redaction and access controls exist because this data matters.

**AiVA.**
Last, getting in. Because AISignals can hold sensitive traces of what your AI systems do, access is controlled through the platform's single identity.

Sign-in is through the shared identity provider, the same one the other apps federate to. So there's one place that governs who can reach your AI observability data.

Local password sign-in and open self-registration are turned off. You get in through your organization's identity, not a standalone account.

That keeps access to a product full of sensitive AI data tied to your real joiners-and-leavers process.

And treat AISignals traces as sensitive. They can contain the prompts, inputs and outputs of your AI systems, which may include customer data or your own intellectual property.

The redaction and access controls in this course exist because this data matters.

## 8. Recap (6:05)

**On screen.** "Three things to take with you", then three short lines: "AISignals is a Signal app" · "Builders and defenders share it" · "One sign-on, sensitive traces".

**AiVA.**
Three things to take with you.

AISignals is a Signal app. It senses AI as CloudSignals senses clouds, and it stops at detection.

The people who build the AI and the people who answer for it use the same product. The same traces serve both.

And you get in through the shared identity provider, because the traces are sensitive.

## 9. Handoff (6:30)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (place AISignals), the knowledge check (five questions). Final card: "Next lesson: Observability: tracing models and agents".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about thirty minutes exploring AISignals, in a demo or your own workspace: name the gap, and place the stage.

Then take the knowledge check: five questions on this lesson. The next lesson is Observability: tracing models and agents. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Harbor Group has a new customer-support assistant; it talks to customers in their own words; the course follows a team at Harbor Group putting it under AISignals | Section 1, second paragraph |
| A cloud posture scanner can tell you the server is patched; it cannot tell you that the model on it leaks its system prompt when asked nicely, or that an agent can be talked into calling a tool it should not | Section 1, first paragraph; knowledge check, question 1 |
| "It cannot tell you the ways the AI on that server can go wrong" (the cold open's short form, in the script's words) | Section 1, first paragraph: existing tools cannot see the new system; AISignals tests it "against the specific ways AI goes wrong" |
| When an organization runs a model in production, it has created a new kind of system that its existing tools cannot see | Section 1, first paragraph |
| AISignals is the platform's answer to that gap: the signal that watches the AI an organization runs, and tests it against the specific ways AI goes wrong | Section 1, first paragraph |
| The assistant is a good example of why the gap is real: it reads from a knowledge base, calls a tool to look up orders, and talks to customers in their own words; each is a place something can go wrong in a way no server scanner would ever notice, and each is exactly what AISignals is built to watch | Section 1, second paragraph |
| In the platform's **four** stages, AISignals is a Signal app, a sibling to CloudSignals; where CloudSignals senses clouds, AISignals senses AI | Section 1, second paragraph; knowledge check, question 2 |
| It observes models and agents in production, evaluates them, detects AI-specific risk, and publishes what it finds; like every Signal app it stops at detection; the deciding happens in RiskOps and the reporting in the Vision apps | Section 1, second paragraph; the figure |
| Built on a well-known open-source engine for language-model observability, extended with security testing and governance, so the tracing foundation is mature and familiar to engineers who have used it before | Section 1, second paragraph |
| The definition of AISignals, word for word | Section 1, "Definition" |
| It brings together things that are often scattered across separate tools, so that the team building an AI system and the team securing it are looking at the same place | Section 2, first paragraph |
| Observe; Manage prompts; Evaluate; Test for security; Govern, each with its description | Section 2, the five tiles |
| Useful to the engineers who build the AI and to the security and governance people who have to answer for it | Section 3, first paragraph |
| An engineer uses the tracing and evaluation to build a better, cheaper, more reliable system; a security engineer uses the red-teaming and the register to know what AI is running and whether it is safe; a compliance owner uses the evidence to show a regulator or a customer that the organization's AI is governed | Section 3, first paragraph |
| The same traces that help an engineer debug a slow agent are the raw material for the governance record | Section 3, first paragraph |
| That shared value is deliberate; AI risk cannot be bolted on by a separate team after the fact, because the risks live in the prompts, the model choices and the agent designs that engineers make daily | Section 3, second paragraph; knowledge check, question 3 |
| AISignals is designed so that looking is the default, because looking is what engineers do with it anyway | Section 3, second paragraph |
| Because AISignals can hold sensitive traces of what your AI systems do, access is controlled through the platform's single identity | Section 4, first paragraph |
| Sign-in is through the shared identity provider, the same one the other apps federate to, so there is one place that governs who can reach your AI observability data | Section 4, first paragraph |
| Local password sign-in and open self-registration are turned off; you get in through your organization's identity, not a standalone account; that keeps access to a product full of sensitive AI data tied to your real joiners-and-leavers process | Section 4, first paragraph; knowledge check, question 4 |
| Treat AISignals traces as sensitive: they can contain the prompts, inputs and outputs of your AI systems, which may include customer data or your own intellectual property; the redaction and access controls in this course exist because this data matters | Section 4, "Watch out"; knowledge check, question 5 |
| "In practice": about **thirty** minutes exploring AISignals, in a demo or your own workspace; name the gap, place the stage | Section 5, "In practice" |
| The knowledge check has **five** questions | `what-aisignals-is.json`, `checks` |
| Next lesson: "Observability: tracing models and agents" | The course outline (`course.json`) |

No standard, law, date or price is said. The only company named is Harbor Group; the only products named are AISignals, CloudSignals, RiskOps and the Vision apps, each as the lesson names it. The open-source engine AISignals is built on is not named, in the lesson or here.
