# Video script: Prompt management and evaluation

**Script, for approval.** AISignals: AI Security & Observability, lesson 3 of 5. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `03-prompts-and-evaluation.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/aisignals/prompts-and-evaluation.html` |
| Target length | 6½ to 7 minutes (silent timing 6.55) |
| Spoken words | about 925 |
| Chapters | A prompt is production code · Approval, rollback, playground · Measuring quality · The regression run · Comparing models, trusting scores |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "Ayvrick" and AISignals: "A I Signals" (set in `_course.json`). Harbor Group is read as written. AI in capitals is read as letters, as is MCP, which is said once, in the next lesson's title. The "&" in the course title is read as "and". Numbers are written as words: forty-five minutes, five questions; on screen they are digits. The scenes file adds no `say` entry. Not said: RAG, SOC 2, CISO.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 4 (regression and comparison) is split in two: the dataset regression run, and model comparison with the lesson's "Watch out" on the model judge. Not in the video: that in many teams there is no history of who changed a prompt or why beyond the cold open's short form; that teams tend to be weak at measuring; that teams which cannot safely change a prompt tend to stop improving it, and that safe change control keeps a system from freezing in fear of its own prompt; that the confidence to improve is a feature the tooling provides; that each fix is permanently encoded as a test the next change has to pass; two of the five "In practice" steps (set a judge, compare models), which the handoff does not list; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A prompt, in a string somewhere" with "Edited in place, with no history" beneath it, then "One small wording change", with "Fix a bug, or quietly break a hundred things" beneath it, then "Did it change? Did it help?". They clear for the title card: "Prompt management and evaluation".

**AiVA.**
In many teams, the prompt that drives an AI feature lives in a string somewhere. Edited in place, with no history.

Then a small wording change goes in. It can fix a bug, or quietly break a hundred things.

Did someone change the prompt? And did the change help?

This lesson is how you answer both.

## 2. Introduction (0:22)

**On screen.** Label "Lesson 3 of 5" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: version a prompt; approval, rollback and the playground; a model judge and human annotation; catch regressions.

**AiVA.**
Welcome back to AISignals: AI Security & Observability. The last lesson covered observability: tracing models and agents. This one is about prompt management and evaluation.

You'll see why a prompt is versioned, control a change with approval, rollback and the playground, measure quality with a model judge and human annotation, and catch regressions before customers do.

## 3. Beat one: a prompt is production code (0:48)

**On screen.** Title: "A prompt is production code". Four rows, each appearing as AiVA reaches it: Versioning (every change is a new version), History (a question you can answer), Harbor Group (which version is live, and what changed), The habit (controlled on the way in, measured on the way out).

**AiVA.**
Start with the prompt itself. A prompt is one of the most powerful levers over how the system behaves. AISignals treats it as what it is: production code.

So it gives the prompt versioning. Every change is a new version, with a record of what changed, so you can see the history and compare versions.

Here's the definition to keep. Prompt management treats prompts as versioned production code, with history, approval before release, and the ability to roll back.

Once prompts are versioned, the vague worry, "did someone change the prompt", becomes a question you can answer.

When Harbor Group's assistant starts giving odd answers, the first thing the team checks is the prompt history. They can see exactly which version is live, and what changed in it.

It's tempting to change a prompt, see one good answer, and declare victory. But a single example proves almost nothing about a system that handles thousands of varied inputs.

So treat a prompt change like any other change to production: controlled on the way in, and measured on the way out.

## 4. Beat two: approval, rollback and the playground (2:00)

**On screen.** The lesson's own figure: Playground (experiment), Approval gate (review), Release version, and Rollback (if it misbehaves). Four short notes appear beside it as AiVA speaks: real examples, linked to traces; reviewed, not shipped on a whim; back to the last good version; recoverable, so change boldly.

**AiVA.**
Next, change control. Versioning is the record. Change control is what you do with it.

The playground is where you experiment. You try a prompt change against real examples and see the results, with the runs linked back to traces. So you're testing against what actually happens, not a hopeful example.

Then a prompt change goes through an approval gate before it reaches production, so it's reviewed rather than shipped on a whim.

And AISignals supports rollback. If a new version misbehaves, you can return to the last good one in moments, rather than scrambling to reconstruct it.

It's the same discipline that made software deployments safe: experiment in a safe place, review before release, and keep the ability to undo.

A prompt that can be rolled back is a prompt you can change boldly, because a mistake is recoverable.

## 5. Beat three: measuring quality (3:00)

**On screen.** Title: "Measuring quality". Three columns, each appearing as AiVA reaches it: Model as judge, Human annotation, Used together. A box beneath lands the point: a trustworthy, scalable measure of quality rather than a gut feeling.

**AiVA.**
Now, measuring quality. The hard part of AI is not changing a prompt. It's knowing whether the change helped.

Human judgement of whether an answer is good does not scale to the thousands of interactions a real system handles. So AISignals offers evaluation, to measure quality systematically.

Model as judge. A separate model scores outputs against criteria you set, such as whether an answer is grounded, relevant, or free of a particular failure. It scales to volumes a human cannot, and it's consistent.

Human annotation. People review a queue of outputs and label them. That's the ground truth a model judge is checked against, and the source of the hardest, most valuable judgements.

Used together, the two cover each other's weaknesses. The model judge scores everything quickly. Humans calibrate it, and handle the cases that need real judgement.

Over time, you build a trustworthy, scalable measure of quality rather than a gut feeling.

## 6. Beat four: the regression run (4:10)

**On screen.** Title: "The dataset regression run". Four cards in two columns, each appearing as AiVA reaches it: A fixed set of examples, Catches the quiet break, Before every release, The set grows. One line lands beneath: the same mistake can never ship twice.

**AiVA.**
Next, the dataset regression run. It takes a fixed set of representative examples, and scores a change against all of them.

So you catch the case where fixing one thing quietly broke another: the regression that is otherwise found only by a complaining customer.

For Harbor Group, every change to the assistant now runs against a regression set before release. Improvements are confirmed, and regressions are caught before customers meet them.

The regression set grows over time, too. Every real failure the team finds becomes a new example in it.

So the same mistake can never ship twice.

## 7. Beat five: comparing models, trusting scores (4:58)

**On screen.** Title: "Evidence, not a verdict". Two panels. "Model comparison" on the left fills as AiVA names each: the same examples, through different models; your examples, your criteria; not a benchmark. "A model judge" on the right fills with: is itself a model, and can be wrong; calibrate it against human annotation; strong evidence to confirm. One line lands beneath: the same discipline the whole platform asks of AI output.

**AiVA.**
Last, comparing models, and how far to trust a score. Model comparison runs the same examples through different models.

So a decision to switch models is made on evidence, your examples and your criteria, rather than on a benchmark that may have nothing to do with your use case.

This is what turns AI development from guesswork into engineering. "The new prompt feels better" becomes "the new prompt scores higher on our regression set, and costs less".

That's a claim a team can act on and defend.

One caution. A model judge is itself a model, and can be wrong. Calibrate it against human annotation.

Treat an evaluation score as strong evidence to confirm, not an infallible verdict. It's the same discipline the whole platform asks of AI output.

## 8. Recap (6:00)

**On screen.** "Three things to take with you", then three short lines: "A prompt is production code" · "A judge and people, together" · "Regression before release".

**AiVA.**
Three things to take with you.

A prompt is production code. Version it, review it before release, and keep the ability to roll back.

Measure quality with a model judge and human annotation together. Each covers the other's weaknesses.

And run every change against a regression set, treating the score as strong evidence to confirm.

## 9. Handoff (6:28)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (change and measure), the knowledge check (five questions). Final card: "Next lesson: AI security checks and MCP governance".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty-five minutes with AISignals, in a demo or your own workspace: read a prompt's history, try a change in the playground, and run a regression.

Then take the knowledge check: five questions on this lesson. The next lesson is AI security checks and MCP governance. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| In many teams the prompt that drives an AI feature lives in a string somewhere, edited in place, with no history; a small wording change can fix a bug or quietly break a hundred things | Section 1, first paragraph; knowledge check, question 1 |
| Previous lesson: "Observability: tracing models and agents" | The course outline (`course.json`) |
| A prompt is one of the most powerful levers over how the system behaves; AISignals treats a prompt as what it is, production code, and gives it versioning: every change is a new version, with a record of what changed, so you can see the history and compare versions | Section 1, first paragraph |
| The definition of prompt management, word for word | Section 1, "Definition" |
| Once prompts are versioned, the vague worry "did someone change the prompt" becomes a question you can answer | Section 1, second paragraph |
| When Harbor Group's assistant starts giving odd answers, the first thing the team checks is the prompt history, and they can see exactly which version is live and what changed in it | Section 1, second paragraph |
| It is tempting to change a prompt, see one good answer, and declare victory, but a single example proves almost nothing about a system that handles thousands of varied inputs | Section 1, second paragraph |
| Treat a prompt change like any other change to production: controlled on the way in, and measured on the way out | Section 1, second paragraph |
| Versioning is the record; change control is what you do with it | Section 2, first paragraph |
| The playground is where you experiment: try a prompt change against real examples and see the results, with the runs linked back to traces, so you are testing against what actually happens rather than a hopeful example | Section 2, second paragraph |
| A prompt change goes through an approval gate before it reaches production, so a change is reviewed rather than shipped on a whim | Section 2, first paragraph; the figure |
| AISignals supports rollback: if a new version misbehaves you can return to the last good one in moments rather than scrambling to reconstruct it | Section 2, first paragraph; knowledge check, question 2 |
| The same discipline that made software deployments safe: experiment in a safe place, review before release, and keep the ability to undo | Section 2, second paragraph |
| A prompt that can be rolled back is a prompt you can change boldly, because a mistake is recoverable | Section 2, second paragraph |
| The hard part of AI is not changing a prompt; it is knowing whether the change helped; human judgement of "is this answer good" does not scale to the thousands of interactions a real system handles, so AISignals offers evaluation to measure quality systematically | Section 3, first paragraph |
| Model as judge: a separate model scores outputs against criteria you set, such as whether an answer is grounded, relevant or free of a particular failure; it scales to volumes a human cannot, and it is consistent | Section 3, "Model as judge" |
| Human annotation: people review a queue of outputs and label them; the ground truth a model judge is checked against and the source of the hardest, most valuable judgements | Section 3, "Human annotation" |
| Used together, the two cover each other's weaknesses: the model judge scores everything quickly, humans calibrate it and handle the cases that need real judgement; over time you build a trustworthy, scalable measure of quality rather than a gut feeling | Section 3, last paragraph; knowledge check, question 3 |
| A dataset regression run takes a fixed set of representative examples and scores a change against all of them, so you catch the case where fixing one thing quietly broke another, the regression that is otherwise found only by a complaining customer | Section 4, first paragraph; knowledge check, question 4 |
| For Harbor Group, every change to the assistant now runs against a regression set before release, so improvements are confirmed and regressions are caught before customers meet them | Section 4, second paragraph |
| The regression set grows over time: every real failure the team finds becomes a new example in it, so the same mistake can never ship twice | Section 4, second paragraph |
| Model comparison runs the same examples through different models, so a decision to switch models is made on evidence, your examples, your criteria, rather than on a benchmark that may have nothing to do with your use case | Section 4, first paragraph |
| This is what turns AI development from guesswork into engineering: "the new prompt feels better" becomes "the new prompt scores higher on our regression set and costs less", a claim a team can act on and defend | Section 4, second paragraph |
| A model judge is itself a model and can be wrong; calibrate it against human annotation, and treat an evaluation score as strong evidence to confirm, not an infallible verdict: the same discipline the whole platform asks of AI output | Section 4, "Watch out"; knowledge check, question 5 |
| "In practice": about **forty-five** minutes with AISignals, in a demo or your own workspace; read the history, experiment in the playground, run a regression | Section 5, "In practice" |
| The knowledge check has **five** questions | `prompts-and-evaluation.json`, `checks` |
| Next lesson: "AI security checks and MCP governance" | The course outline (`course.json`) |

No standard, law, date or price is said. No model or model vendor is named. The only company named is Harbor Group; the only product named is AISignals.
