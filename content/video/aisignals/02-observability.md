# Video script: Observability: tracing models and agents

**Script, for approval.** AISignals: AI Security & Observability, lesson 2 of 5. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-observability.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/aisignals/observability.html` |
| Target length | 6½ to 7 minutes (silent timing 6.71) |
| Spoken words | about 945 |
| Chapters | The trace · Tokens, cost and latency · Stitching an agent together · Session replay · Protecting what replay shows |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "Ayvrick" and AISignals: "A I Signals" (set in `_course.json`). Harbor Group is read as written. AI and SDK in capitals are read as letters. "Open telemetry protocol" is three plain words, as the lesson writes it. The "&" in the course title is read as "and". Numbers are written as words: forty-five minutes, five questions; on screen they are digits. The scenes file adds no `say` entry. Not said: RAG, MCP, SOC 2, CISO.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 4 (session replay) is split in two: what replay does, and the lesson's "Watch out" on protecting what replay shows. Not in the video: that from the first trace the team can see what the assistant is doing; that a system that looks flawless in a demo can be failing a fraction of real interactions; that without a stitched trace the team is left arguing about whether the alarming thing really happened; the inputs and output attached to the alarming step; the last "In practice" step (protect it), which the handoff does not list; and the key terms, including "Instrument", "Latency tail" and "Trace stitching" as named terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A customer complains about a wrong answer" with "Harbor Group's support assistant" beneath it, then "It behaved in testing. And in production?", then "You cannot secure what you cannot see". They clear for the title card: "Observability: tracing models and agents".

**AiVA.**
A customer complains. Harbor Group's support assistant gave a wrong answer.

The assistant behaved in testing. What is it actually doing in production?

You cannot secure or improve what you cannot see.

Seeing is where this lesson starts.

## 2. Introduction (0:20)

**On screen.** Label "Lesson 2 of 5" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: what a trace is; tokens, cost and latency; a stitched agent trace; session replay.

**AiVA.**
Welcome back to AISignals: AI Security & Observability. The last lesson covered what AISignals is, and why AI needs its own signal. This one is about observability: tracing models and agents.

You'll learn what a trace is, read tokens, cost and latency, follow a stitched agent trace, and use session replay to find the real cause of a bad answer.

## 3. Beat one: the trace (0:45)

**On screen.** Title: "The trace: seeing one call". Three columns, each appearing as AiVA reads the definition: Inputs (what went in), Steps (what the model or agent did), Outputs (what came out). A box beneath lands the point: evaluation scores a trace, a security test produces a trace, and the governance record is a story told in traces.

**AiVA.**
Start with the trace. The first thing AISignals gives you is sight, and the unit of visibility is the trace.

Here's the definition to keep. A trace is the recorded detail of one interaction with an AI system: the inputs, the steps the model or agent took, and the outputs.

To produce traces, you instrument your application with the AISignals SDK. It's available for common languages, and framed around the libraries teams already use. So adding observability is a small change rather than a rewrite.

Traces arrive over the standard open telemetry protocol. So if you already emit traces, AISignals can receive them.

A trace is the atom everything else is built on. Evaluation scores a trace. A security test produces a trace. And the governance record is, in the end, a story told in traces.

Harbor Group's support assistant, once instrumented, produces a trace for every customer question it answers.

The gap between a tidy test and real, messy, adversarial user input is where most AI incidents live. Traces are the only way to see across it.

## 4. Beat two: tokens, cost and latency (2:00)

**On screen.** Title: "The numbers on every trace". Four rows, each appearing as AiVA reaches it: Tokens, Cost, Latency, and Visible (per trace, per feature and over time).

**AiVA.**
Next, the numbers. Every trace carries the numbers that decide whether an AI feature is viable in production. AISignals surfaces them, so they're not a surprise on the monthly bill.

Tokens. How much text went in and came out of each call: the fundamental unit models are measured and billed in.

Cost. What each call and each feature actually costs, tracked across models, so an expensive prompt is visible before it scales.

Latency. How long calls take, at the typical case and at the slow tail. A model that is usually fast but sometimes very slow is a real user problem.

These are not only engineering concerns. A feature whose cost per interaction is higher than the value it returns is a business risk. One that is reliably slow is a reputational one.

With cost and latency visible per trace, per feature and over time, a team can catch an unaffordable or unusable AI feature while it's still a prototype.

## 5. Beat three: stitching an agent together (3:05)

**On screen.** The lesson's own figure: a user request, a plan step, two tool calls (search docs, look up order) and the model's final answer, joined as one trace, each step timed and costed. Four short notes appear beside it as AiVA speaks: one agent run, one trace; decisions, tools, results, answer; security as much as debugging; a specific step in a specific trace.

**AiVA.**
Now, stitching an agent together. A single model call is easy to understand. A modern AI agent is not.

It may plan, call a tool, read the result, call another model, and loop, all to answer one request. Seen as a scatter of separate calls, that's impossible to follow.

AISignals stitches the steps of one agent run into a single trace. You see what the agent decided, which tools it used, what each returned, and how it arrived at its answer.

This matters for security as much as for debugging. Many of the worst AI failures happen inside an agent's reasoning: a tool called with the wrong arguments, a result that should have been refused.

A stitched trace is what makes an agent's behavior auditable. Without it, an agent is a black box that occasionally does something alarming.

With it, the alarming moment is a specific step in a specific trace. That's the difference between a rumor and a bug report you can act on.

## 6. Beat four: session replay (4:10)

**On screen.** Title: "Session replay". Four steps in a row, each appearing as AiVA reaches it: Report ("it gave a bad answer"), Replay (inputs, responses, tools, in order), Find (a tool returned stale data), Fix (the real cause). One line lands beneath: a vague report becomes a concrete case.

**AiVA.**
Next, session replay. When something goes wrong, "it gave a bad answer" is not enough to fix it.

Session replay lets you step back through exactly what happened: the real inputs, the actual model responses, the tools called, in order.

It turns a vague report into a concrete case you can examine, reproduce and build a test from.

For Harbor Group, a customer complaint about a wrong answer stops being a mystery.

The team replays the session, sees that a tool returned stale data, and fixes the real cause rather than guessing at the prompt.

## 7. Beat five: protecting what replay shows (4:55)

**On screen.** Title: "A complete record, under strict control". Two panels. "Replay shows" on the left fills as AiVA names each: real inputs and outputs, possibly real customer data. "So it is protected" on the right fills with: access is controlled, sensitive content is redacted, control over who can open it and what they see. One line lands beneath: the mental model is a flight recorder.

**AiVA.**
Last, protecting what replay shows. Because replay shows real inputs and outputs, it can show real customer data.

This is exactly why access is controlled and sensitive content is redacted. Observability and privacy are not opposites here. The product is built to give you both.

The right mental model is a flight recorder. You want a complete record of what happened, for when something goes wrong. And you want strict control over who can open it, and what they see.

Getting that balance right is what lets a team keep rich traces in good conscience, rather than being forced to choose between seeing nothing and seeing too much.

A team that is afraid of its own logs keeps too few of them. Then it cannot answer the question that matters when an incident finally comes.

## 8. Recap (6:00)

**On screen.** "Three things to take with you", then three short lines: "The trace is the atom" · "Stitching makes an agent auditable" · "Replay finds the real cause".

**AiVA.**
Three things to take with you.

The trace is the atom. Evaluation, security tests and the governance record are all built on it.

Stitching makes an agent's behavior auditable. The alarming moment becomes a specific step in a specific trace.

And session replay finds the real cause, with access control and redaction protecting what it shows.

## 9. Handoff (6:28)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (read your AI), the knowledge check (five questions). Final card: "Next lesson: Prompt management and evaluation".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty-five minutes with AISignals, in a demo or your own workspace: find a trace, read the numbers, follow an agent and replay a session.

Then take the knowledge check: five questions on this lesson. The next lesson is Prompt management and evaluation. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A customer complaint about a wrong answer from Harbor Group's support assistant | Section 4, first paragraph |
| What the assistant is actually doing in production, rather than how it behaved in testing | Section 1, second paragraph |
| You cannot secure or improve what you cannot see | Section 1, first paragraph |
| Previous lesson: "What AISignals is, and why AI needs its own signal" | The course outline (`course.json`) |
| The first thing AISignals gives you is sight; the unit of visibility is the trace | Section 1, first paragraph; knowledge check, question 1 |
| The definition of a trace, word for word | Section 1, "Definition" |
| To produce traces, you instrument your application with the AISignals SDK, available for common languages and framed around the libraries teams already use, so adding observability is a small change rather than a rewrite | Section 1, first paragraph |
| Traces arrive over the standard open telemetry protocol, so if you already emit traces, AISignals can receive them | Section 1, first paragraph |
| A trace is the atom everything else is built on: evaluation scores a trace; a security test produces a trace; the governance record is, in the end, a story told in traces | Section 1, second paragraph |
| Harbor Group's support assistant, once instrumented, produces a trace for every customer question it answers | Section 1, second paragraph |
| The gap between how a model behaves in a tidy test and how it behaves against real, messy, adversarial user input is where most AI incidents live, and traces are the only way to see across it | Section 1, second paragraph |
| Every trace carries the numbers that decide whether an AI feature is viable in production; AISignals surfaces them so they are not a surprise on the monthly bill | Section 2, first paragraph |
| Tokens; Cost; Latency, each with its description | Section 2, the three tiles |
| Not only engineering concerns: a feature whose cost per interaction is higher than the value it returns is a business risk, and one that is reliably slow is a reputational one | Section 2, last paragraph |
| With cost and latency visible per trace, per feature and over time, a team can catch an unaffordable or unusable AI feature while it is still a prototype | Section 2, last paragraph; knowledge check, question 2 |
| A single model call is easy to understand; a modern AI agent is not: it may plan, call a tool, read the result, call another model, and loop, all to answer one request; seen as a scatter of separate calls, that is impossible to follow | Section 3, first paragraph |
| AISignals stitches the steps of one agent run into a single trace: what the agent decided, which tools it used, what each returned, and how it arrived at its answer | Section 3, first paragraph; the figure |
| This matters for security as much as for debugging; many of the worst AI failures happen inside an agent's reasoning: a tool called with the wrong arguments, a result that should have been refused | Section 3, second paragraph |
| A stitched trace is what makes an agent's behavior auditable; without it, an agent is a black box that occasionally does something alarming; with it, the alarming moment is a specific step in a specific trace: the difference between a rumor and a bug report you can act on | Section 3, second paragraph |
| When something goes wrong, "it gave a bad answer" is not enough to fix it; session replay lets you step back through exactly what happened: the real inputs, the actual model responses, the tools called, in order | Section 4, first paragraph |
| It turns a vague report into a concrete case you can examine, reproduce and build a test from | Section 4, first paragraph |
| For Harbor Group, a customer complaint about a wrong answer stops being a mystery; the team replays the session, sees that a tool returned stale data, and fixes the real cause rather than guessing at the prompt | Section 4, first paragraph; knowledge check, question 4 |
| Because replay shows real inputs and outputs, it can show real customer data; this is exactly why access is controlled and sensitive content is redacted; observability and privacy are not opposites here; the product is built to give you both | Section 4, "Watch out"; knowledge check, question 5 |
| The right mental model is a flight recorder: a complete record of what happened for when something goes wrong, and strict control over who can open it and what they see | Section 4, "Watch out" |
| Getting that balance right is what lets a team keep rich traces in good conscience, rather than being forced to choose between seeing nothing and seeing too much; a team that is afraid of its own logs keeps too few of them, and then cannot answer the question that matters when an incident finally comes | Section 4, "Watch out" |
| "In practice": about **forty-five** minutes with AISignals, in a demo or your own workspace; find a trace, read the numbers, follow an agent, replay a session | Section 5, "In practice" |
| The knowledge check has **five** questions | `observability.json`, `checks` |
| Next lesson: "Prompt management and evaluation" | The course outline (`course.json`) |

No standard, law, date or price is said. The "standard open telemetry protocol" is named only in those words, as the lesson has it. The only company named is Harbor Group; the only product named is AISignals.
