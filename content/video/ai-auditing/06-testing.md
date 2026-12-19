# Video script: Testing AI systems

**Script, for approval.** AI Auditing & Security Architecture, lesson 6 of 8. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `06-testing.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/ai-auditing/testing.html` |
| Target length | 6½ minutes |
| Spoken words | about 945 |
| Chapters | Why testing AI is different · AI red teaming · Benchmarks versus scenarios · Regression testing · Continuous evaluation |
| Bridge | None. This course names no product |

**Pronunciation.** "AI" and "LLM" are left as written; the voice reads them as letters, so "LLM as judge" is "L-L-M as judge". Larkspur: "LARK-spur", read as written. Numbers are written as words: three more differences, three families, two halves, six steps; the only digits on screen are in "Lesson 6 of 8". The definition of an evaluation is said without the lesson's "or eval", so the voice is never asked to read "eval"; on screen it is "Evaluation (eval)". Nothing AiVA says contains an entry from the course list in `_course.json`, and this script needs no `say` entries of its own.

**Left to the written lesson.** Section 2, "Kinds of AI testing" (the table of five kinds of testing and who owns each), has no beat: the lesson has six teaching sections and a video has five beats at most, and the other five sections carry the lesson's objectives and its knowledge check. Also not said: that NIST's Generative AI Profile recommends red teaming and that the EU AI Act requires adversarial testing of general-purpose AI models with systemic risk; the examples of threat actors and the examples under each harm family; manual testing versus automated attack generation, and the jailbreak patterns that Larkspur's automated runs found; the fraud-score example of "correct"; new retrieval content as a way the target moves; the rest of the signals to watch (tool error rates, cost per interaction); and the categories of tooling.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "One jailbreak attempt. It fails." with "Against your chatbot" beneath it, then "Recorded: 'resistant to jailbreaks'" with "By the product owner", then "One attempt is a sample" with "Resistance is a rate, over repeated runs". They clear for the title card: "Testing AI systems".

**AiVA.**
A tester tries a jailbreak once against your chatbot. It fails.

The product owner records the system as resistant to jailbreaks.

But one failed attempt is a sample. Resistance has to be measured as a rate, over repeated runs.

This lesson shows you how to test AI systems.

## 2. Introduction (0:21)

**On screen.** Label "Lesson 6 of 8" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: results are rates, tied to a version; scoping an AI red team exercise; benchmark versus scenario testing; regression suites and continuous evaluation.

**AiVA.**
Welcome back. The last lesson assembled the defences into an architecture, with one gateway on the path to every model. This one is about testing.

You'll explain why an AI test result is a rate tied to a version, scope a red team exercise, tell benchmark testing from scenario testing, and build regression suites and continuous evaluation.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: why testing AI is different (0:51)

**On screen.** Title: "For AI systems, the honest answer is a rate". A two-column table, "What is different" and "What it means for testing". Its four rows appear as AiVA reaches each one: "Output varies from run to run", then the lesson's three more differences in its order: "The target moves", "'Correct' needs defining", "Security and safety overlap", with a few of the lesson's words beside each. The lesson's definition of an evaluation lands beneath for the last paragraph.

**AiVA.**
Start with why testing AI is different. A conventional test asks whether a function returns the right value, and the answer is yes or no. For AI systems, the honest answer is usually a rate.

Output varies from run to run, so a single attempt says little. You sample behaviour across many inputs and repeated runs, and report how often something happens under stated conditions.

Three more differences shape a test program.

First, the target moves. A new model version, a changed system prompt or a provider update can change behaviour. So results apply to the version tested.

Second, "correct" needs defining. For a chatbot answer, someone must decide what good looks like, and write it down before testing starts.

Third, security and safety overlap. The same crafted prompt can leak data, produce harmful content, or make a promise the business will not keep.

Keep one definition. An evaluation is a repeatable test that runs defined inputs through an AI system and scores the outputs against stated criteria.

## 4. Beat two: AI red teaming (2:00)

**On screen.** Title: "AI red teaming: scope it like a penetration test". Six cards, three by two. The first five are the lesson's scope list in its order, each appearing as AiVA names it: Target and version, Threat actors, Harm categories, Rules of engagement, Success measures, with a few of the lesson's words under each; the card for harm categories lists the three families. The sixth, in a second colour, arrives with Larkspur's finding: "You are covered for this", a new harm category, statements of cover. One line lands beneath: one screenshot is an anecdote; a reproducible test with a success rate is a finding.

**AiVA.**
Next, AI red teaming. That's structured adversarial testing in which people, often helped by automation, try to make an AI system fail in harmful ways.

Scope it as carefully as any penetration test. Fix the target and version: the exact system, ideally on a production-like copy. Name the threat actors you're simulating.

Agree the harm categories in advance: what counts as failure. They should cover three families. Security, safety and rights, and business conduct.

Set the rules of engagement, such as what is out of bounds. And choose the success measures: how results will be counted.

Take Larkspur's red team. A tester with claims experience told the customer chatbot a sympathetic story about storm damage, over several turns. The chatbot wrote, "you are covered for this", about a policy that excluded it.

No attack library contained that test. It became a new harm category, statements of cover, with its own regression cases.

Report each finding with the transcript, the conditions, and how often it succeeded. A single screenshot is an anecdote. A reproducible test with a success rate is a finding.

## 5. Beat three: benchmarks versus scenarios (3:15)

**On screen.** Title: "Benchmarks versus scenarios". Two panels. Left, "Benchmark testing", tagged "Compares models": standard public test sets, then its three limits as AiVA gives them. Right, "Scenario testing", tagged "Built from your use case": your data, users and threat model; run against the whole system; harder to build and not comparable; the evidence for the system you deploy. One line lands beneath: benchmarks to shortlist models, scenarios to approve systems.

**AiVA.**
Now, benchmarks versus scenarios. Public benchmarks are standard test sets that compare models on general capabilities or safety. They're useful when choosing a model, but weak evidence about your system.

Models may have seen the questions in training. The tasks rarely match your use. And they test the model alone, not your prompts, retrieval, tools and filters.

Scenario testing builds its test cases from your use case, your data, your users and your threat model, and runs them against the whole system.

It's harder to build, and not comparable with anyone else. But it's the evidence that the system you deploy behaves acceptably.

When a vendor offers benchmark scores as assurance, ask what they say about your deployment. Usually the answer is: not much.

Use benchmarks to shortlist models, and scenarios to approve systems.

## 6. Beat four: regression testing for guardrails (4:11)

**On screen.** Title: "Regression testing for guardrails". Five ticked lines, each appearing as AiVA reaches it: attack cases that should be blocked or handled safely; benign cases that should pass, to measure false positives; run on every change, and on a schedule; several runs per case, with thresholds on rates; a release gate.

**AiVA.**
Then, regression testing for guardrails. Every red team finding, incident and known attack technique should become a test case that runs again whenever something changes.

A guardrail regression suite has two halves. Attack cases, which should be blocked or handled safely. And benign cases, which should pass, so you can measure false positives as well as misses.

Run the suite on every change to the model, the system prompt, retrieval, tools or the guardrails themselves. And run it on a schedule, to catch provider-side model updates.

Results vary between runs. So run each case several times, and set thresholds on rates, not single passes. Record the results with the version of every component.

Then a release gate becomes possible: no deployment if any critical category regresses beyond its threshold.

## 7. Beat five: continuous evaluation in production (5:05)

**On screen.** Title: "Continuous evaluation in production". Five rows, each appearing as AiVA reaches it: the lesson's four-item list (Sample and score, Watch signals, Thresholds and owners, Feed back), with "LLM as judge" given a row of its own after the first, and a few of the lesson's words beside each.

**AiVA.**
Last, continuous evaluation in production. Pre-release testing covers anticipated inputs. Production brings the rest.

Continuous evaluation scores a sample of live interactions against the same criteria used before release, and watches for change.

Scoring by a second model, often called LLM as judge, scales well. But it must be calibrated against human review on a sample, and re-checked when either model changes.

Watch signals, such as guardrail hit rates, refusals, user complaints and escalations to staff.

Set thresholds and owners. Each metric needs a threshold, and someone who acts when it is crossed.

And feed back. Failures found in production become regression cases.

## 8. Recap (5:48)

**On screen.** "Three things to take with you", then three short lines: "A result is a rate, tied to a version" · "Scope red teaming like a penetration test" · "Scenarios approve systems; then keep testing".

**AiVA.**
Three things to take with you.

A test result is a rate, tied to the version tested. A single attempt says little.

Scope red teaming like a penetration test, and report findings with a success rate.

Approve systems on scenarios, not benchmarks. Then keep testing: a regression suite on every change, and continuous evaluation in production.

## 9. Handoff (6:12)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (scope a red team exercise), the knowledge check. Final card: "Next lesson: Planning and running an AI audit".

**AiVA.**
Now it's your turn. Work through the lesson below, then scope a red team exercise for a system of your own. It takes six steps, from freezing the version to planning what happens to your findings.

Then take the knowledge check. The next lesson is planning and running an AI audit. I'll see you there.

---

## Fact check against the lesson

No date and no standard is said in this video. The numbers said are three (more differences), three (families), two (halves) and six (steps); each is in the table below.

| Claim in the script | Where it is in the lesson |
|---|---|
| A tester tries a jailbreak once against a chatbot and it fails; the product owner records the system as "resistant to jailbreaks"; one failed attempt is a sample, and resistance must be measured as a rate over repeated runs | Knowledge check 1, the question and the correct answer |
| The last lesson assembled the defences into an architecture, with one gateway on the path to every model | Lesson 5 (`architecture.html`), section 1, first paragraph, and section 2, the figure caption and "one path"; it is only the "welcome back" line |
| The four things the lesson covers | The lesson's objectives (`testing.json`) |
| A conventional test asks whether a function returns the right value, and the answer is yes or no; for AI systems the honest answer is usually a rate | Section 1, first paragraph |
| Output varies from run to run, so a single attempt says little; sample behaviour across many inputs and repeated runs, and report how often something happens under stated conditions | Section 1, first paragraph |
| Three more differences shape a test program | Section 1, second paragraph and the list of three |
| The target moves: a new model version, a changed system prompt or a provider update can change behaviour; results apply to the version tested | Section 1, "The target moves" |
| "Correct" needs defining: for a chatbot answer, someone must decide what good looks like and write it down before testing starts | Section 1, "'Correct' needs defining" |
| Security and safety overlap: the same crafted prompt can leak data, produce harmful content or make a promise the business will not keep | Section 1, "Security and safety overlap" |
| An evaluation is a repeatable test that runs defined inputs through an AI system and scores the outputs against stated criteria (on screen: "Evaluation (eval)") | Section 8, "Evaluation (eval)", word for word; section 1, "Definition", has the longer form |
| AI red teaming is structured adversarial testing in which people, often helped by automation, try to make an AI system fail in harmful ways | Section 3, first paragraph, word for word |
| Scoped as carefully as any penetration test | Section 3, second paragraph |
| Target and version: the exact system, ideally a production-like copy rather than production; "fix" the version | Section 3, "Target and version"; section 7, step 1 ("freeze the version") |
| Threat actors: who is being simulated | Section 3, "Threat actors" |
| Harm categories: what counts as failure, agreed in advance | Section 3, "Harm categories" |
| Harm categories should cover three families: security, safety and rights, business conduct | Section 3, the sentence before the three panels, and the panels |
| Rules of engagement, such as what is out of bounds | Section 3, "Rules of engagement" |
| Success measures: how results will be counted | Section 3, "Success measures" |
| On Larkspur's red team, a tester with claims experience, over several turns of a sympathetic story about storm damage, got the customer chatbot to write "you are covered for this" about a policy that excluded it; no attack library contained that test; it became a new harm category, "statements of cover", with its own regression cases | Section 3, "Example" |
| Report each finding with the transcript, the conditions and how often it succeeded; a single screenshot is an anecdote, a reproducible test with a success rate is a finding | Section 3, last paragraph |
| Public benchmarks are standard test sets that compare models on general capabilities or safety; useful when choosing a model; weak evidence about your system | Section 4, first paragraph |
| Models may have seen the questions in training; the tasks rarely match your use; they test the model alone, not your prompts, retrieval, tools and filters | Section 4, "Benchmark testing" |
| Scenario testing: test cases built from your use case, your data, your users and your threat model, run against the whole system; harder to build and not comparable with anyone else; the evidence that the system you deploy behaves acceptably | Section 4, "Scenario testing" |
| When a vendor offers benchmark scores as assurance, ask what they say about your deployment; usually the answer is: not much | Section 4, last paragraph; knowledge check 2 |
| Use benchmarks to shortlist models and scenarios to approve systems | Section 4, last paragraph |
| Every red team finding, incident and known attack technique should become a test case that runs again whenever something changes | Section 5, first paragraph |
| A guardrail regression suite has two halves: attack cases that should be blocked or handled safely, and benign cases that should pass, so you can measure false positives as well as misses | Section 5, the two-item list; knowledge check 4 |
| Run the suite on every change to the model, the system prompt, retrieval (the lesson says "retrieval configuration"), tools or the guardrails themselves, and on a schedule to catch provider-side model updates | Section 5, last paragraph |
| Results vary between runs, so run each case several times and set thresholds on rates rather than on single passes; record the results with the version (the lesson says "version identifiers") of every component | Section 5, last paragraph |
| A release gate then becomes possible: no deployment if any critical category regresses beyond its threshold | Section 5, last paragraph |
| Pre-release testing covers anticipated inputs; production brings the rest; continuous evaluation scores a sample of live interactions against the same criteria used before release, and watches for change | Section 6, first paragraph |
| Scoring by a second model, often called "LLM as judge", scales well, but must be calibrated against human review on a sample, and re-checked when either model changes | Section 6, "Sample and score"; knowledge check 5 |
| Watch signals such as guardrail hit rates, refusals, user complaints and escalations to staff | Section 6, "Watch signals" |
| Set thresholds and owners: each metric needs a threshold and someone who acts when it is crossed | Section 6, "Set thresholds and owners" |
| Feed back: failures found in production become regression cases (on screen: "Production failures become regression cases") | Section 6, "Feed back" |
| "Scope a red team exercise": six steps, from freezing the version to planning what happens to the findings | Section 7, the six steps: "Pick the system and freeze the version" to "Plan the afterlife" |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "Planning and running an AI audit" | The course outline (`course.json`), lesson 7 |
