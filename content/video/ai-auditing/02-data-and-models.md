# Video script: Data and training risks

**Script, for approval.** AI Auditing & Security Architecture, lesson 2 of 8. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-data-and-models.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/ai-auditing/data-and-models.html` |
| Target length | about 6½ minutes |
| Spoken words | about 945 |
| Chapters | Data is part of the program · Poisoning and backdoors · Provenance · Privacy and extraction · Everyday leakage |
| Bridge | None. This course names no product |

**Pronunciation.** NIST: "nist", one syllable (set in `_course.json`). "AI" and "LLM" are left as written; the voice reads them as letters. Larkspur: "LARK-spur", read as written. Numbers are written as words: five layers, two broad risks, a third risk, four questions, six controls, ten years. No date is said. This script needs no `say` entries of its own. On screen only, not said: "NIST AI 100-2" (AiVA says "NIST"). AiVA says "extracts of training data" where the lesson has "training extracts", so that the voice reads "extracts" as a noun.

**Left to the written lesson.** Section 2: model poisoning (the fourth form), the research on backdoors that survive safety fine-tuning, the 2025 work on how few poisoned documents a backdoor may need, and expired domains in public datasets. Section 3: models bought through an API, the EU AI Act's public summary of training content, and Larkspur's flood exclusion. Section 4: why each attack matters, attribute inference, the detail under each control (deduplication, regularization, differential privacy, rate limits), the memorization probe Larkspur added to its release tests, and machine unlearning by name. Section 5: applying the same access control, retention and deletion rules. Three of the exercise's six steps, and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Retrain the fraud model every month" with "On claims that adjusters marked 'not fraud'" beneath it, then "A fraud ring gets a handful of claims through" with "And teaches the model its pattern is legitimate", then "Anyone who can use it can shape it". They clear for the title card: "Data and training risks".

**AiVA.**
Your fraud team wants to retrain its fraud model every month, on claims that adjusters marked "not fraud".

But a fraud ring that gets a handful of claims through is also teaching the model that their pattern is legitimate.

Anyone who can use the system can shape it.

This lesson looks at your data as an attacker would.

## 2. Introduction (0:26)

**On screen.** Label "Lesson 2 of 8" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: poisoning, its forms and its routes; provenance for training and retrieval data; privacy and extraction attacks; everyday data leakage.

**AiVA.**
Welcome back. The last lesson mapped the AI attack surface in five layers. This one is about the data that trains your models.

You'll tell apart the forms of poisoning and their routes, apply provenance controls to training and retrieval data, explain the privacy and extraction attacks, and recognize everyday data leakage.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: data is part of the program (0:53)

**On screen.** Title: "Data is part of the program". Four rows, each appearing as AiVA reaches it. First "Training data", with the lesson's line that examples become weights and the weights decide the behaviour. Then the lesson's three risks, each with its question: Integrity, "Can they change what it learns?"; Confidentiality, "Can they learn what it learned?"; Exposure, "Did it go somewhere it shouldn't?". Five labels land beneath for the last paragraph: "Like source code", then "Known origin", "Controlled changes", "Restricted access", "A record of each release".

**AiVA.**
Start with the data itself. In ordinary software, data is what the program processes. In machine learning, data is also what writes the program.

Training turns examples into weights, and the weights decide the behaviour. That makes every dataset that reaches training, fine-tuning or a feedback loop a kind of source code.

Now look at it as an attacker would. There are two broad risks.

First, integrity: can they change what the model learns? That's poisoning and backdoors.

Second, confidentiality: can they learn what the model learned? That's privacy and extraction attacks.

A third risk is exposure: did the data go somewhere it shouldn't? Ordinary leakage is often the most likely of all.

So protect that data like source code: known origin, controlled changes, restricted access, and a record of what went into each release.

## 4. Beat two: poisoning and backdoors (1:50)

**On screen.** Title: "Poisoning and backdoors". Two panels. Left, "Forms of poisoning", tagged "NIST AI 100-2: by the attacker's goal": availability, targeted and backdoor, one at a time, then why backdoors are the hardest to catch. Right, "Where it comes from", tagged "Routes treated as normal": the lesson's four routes as AiVA lists them. One line lands beneath: Larkspur's hold period, cap per source and review of feature shifts.

**AiVA.**
Now poisoning. Data poisoning is the deliberate manipulation of training data to change a model's behaviour. NIST distinguishes several forms, by the attacker's goal.

Availability poisoning degrades the model across the board. It's noisy, and often noticed in testing.

Targeted poisoning changes the output for specific inputs only. Overall accuracy barely moves.

Backdoor poisoning plants a hidden trigger. The model behaves normally until an input contains that trigger. Backdoors are the hardest to catch, because standard evaluation uses clean test data.

Where does poisoned data come from? Rarely from a break-in. More often, through routes you treat as normal: open datasets, pre-trained models from public hubs, feedback loops, and labelling suppliers and insiders.

Remember that fraud model? Larkspur, the fictional insurer in this course, kept monthly retraining, but added a hold period, a cap on what any one source could contribute, and a review of feature shifts between versions.

A small amount of hostile data in a large corpus should not be assumed harmless.

## 5. Beat three: provenance as a security control (2:58)

**On screen.** Title: "Provenance as a security control". Six cards in the lesson's order, each appearing as AiVA names the control: Dataset documentation, Lineage, Integrity, Access control, Source vetting, Data checks, with a few of the lesson's words under each. One line lands beneath: retrieval content gets the same provenance and change control.

**AiVA.**
Next, provenance. You cannot defend data whose origin you do not know.

For any model in production, answer four questions: what data trained it, where that data came from, who could change it, and whether it's the same data that was approved.

Six controls get you there. Dataset documentation: a datasheet or data card for each significant dataset. Lineage: a record linking a model version to the exact data, code and parameters used to produce it.

Integrity: versioned snapshots with cryptographic hashes, so a later change is detectable. Access control: write access limited and logged, like production code.

Source vetting: a rule for which external datasets and base models may be used. And data checks before training.

One warning. Retrieval data is training data's quieter sibling.

It never changes the weights, but it changes the answers just as surely. Give it the same provenance and change control.

## 6. Beat four: privacy and extraction attacks (3:59)

**On screen.** Title: "Privacy and extraction attacks". A two-column table, Attack and What the attacker learns, from the lesson's table. Its four rows appear as AiVA reaches each one: membership inference, model inversion, training data extraction, model extraction. The lesson's five controls land beneath in one line.

**AiVA.**
Now privacy and extraction attacks. A model trained on personal data can leak it, even though no table of records is ever exposed.

Membership inference shows whether a specific person's record was in the training set. Model inversion reconstructs sensitive features of people in the training data.

Training data extraction pulls out verbatim text or records the model memorized. And model extraction builds a working copy of the model's behaviour from many queries.

These attacks work best against models that overfit, and against endpoints that return rich output. That points to the controls.

Minimize what goes in, train for privacy, return less, watch the queries, and test for memorization before release.

Larkspur fine-tuned a model on ten years of past claim letters. A pre-release test found it sometimes completed real letters with the original claimant's name and medical details.

So Larkspur replaced those details with placeholders and retrained.

Removing data from a trained model is hard. Plan for that when you decide what data to train on.

## 7. Beat five: everyday data leakage (5:09)

**On screen.** Title: "Everyday data leakage". Four cards, two by two, from the lesson's list, each appearing as AiVA names it: training extracts, prompts and responses, data sent to a model provider, fine-tuned models. One line lands beneath: every copy, and every model, carries the classification of its most sensitive input.

**AiVA.**
Last, everyday data leakage. The exotic attacks get attention, but the most common AI data incidents are ordinary leaks.

Extracts of training data get copied to notebooks, laptops or shared storage with weaker controls. Prompts and responses sit in application logs that a wide group of engineers can read.

Data goes to a model provider whose retention or training terms were not reviewed. And fine-tuned models, which embed their training data, get shared as if they were harmless code.

So treat each copy of data, and each model trained on sensitive data, as carrying the classification of its most sensitive input.

## 8. Recap (5:51)

**On screen.** "Three things to take with you", then three short lines: "Protect training data like source code" · "Know your provenance" · "A model can leak what it learned".

**AiVA.**
Three things to take with you.

Training data is a kind of source code. Protect it that way, because clean tests won't catch a backdoor.

Know your provenance: what trained the model, where it came from, who could change it, and whether it was approved.

And a model can leak what it learned. Minimize what goes in, and treat every copy like its most sensitive input.

## 9. Handoff (6:19)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (trace one model's data), the knowledge check. Final card: "Next lesson: LLM application threats".

**AiVA.**
Now it's your turn. Work through the lesson below, then trace one model's data. List every source, find who can write to each, and follow the copies.

Then take the knowledge check. The next lesson is LLM application threats. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A fraud team wants to retrain its fraud model every month on claims that adjusters marked "not fraud"; a fraud ring that gets a handful of claims through is also teaching the model that their pattern is legitimate | Section 2, "Example" (Larkspur's fraud team and its fraud-scoring model; an architecture review pointed it out) |
| Anyone who can use the system can shape it | Section 2, the list of routes, "Feedback loops" |
| The lesson looks at the data as an attacker would | Section 1, second paragraph |
| The last lesson mapped the AI attack surface in five layers | Lesson 1 (`attack-surface.html`), section 2, "The five layers of the attack surface"; it is only the "welcome back" line |
| The four things the lesson covers | The lesson's objectives (`data-and-models.json`) |
| In ordinary software, data is what the program processes; in machine learning, data is also what writes the program; training turns examples into weights, and the weights decide the behaviour | Section 1, first paragraph |
| Every dataset that reaches training, fine-tuning or a feedback loop is a kind of source code; protect it like source code: known origin, controlled changes, restricted access and a record of what went into each release | Section 1, first paragraph |
| Two broad risks, and a third: integrity (can they change what it learns; poisoning and backdoors), confidentiality (can they learn what it learned; privacy and extraction attacks), exposure (did it go somewhere it shouldn't); ordinary leakage is often the most likely of all | Section 1, second paragraph and the three tiles |
| Data poisoning is the deliberate manipulation of training data to change a model's behaviour; NIST distinguishes several forms by the attacker's goal (on screen: NIST AI 100-2) | Section 2, first paragraph |
| Availability poisoning degrades the model across the board, and is noisy and often noticed in testing; targeted poisoning changes the output for specific inputs only, and overall accuracy barely moves; backdoor poisoning plants a hidden trigger, and the model behaves normally until an input contains it | Section 2, the tiles |
| Backdoors are the hardest to catch, because standard evaluation uses clean test data | Section 2, the paragraph after the tiles |
| Poisoned data rarely comes from a break-in (the lesson: "an attacker breaking into the training cluster"); more often through routes treated as normal: open datasets, pre-trained models from public hubs, feedback loops, labelling suppliers and insiders | Section 2, "Where does poisoned data come from?" and the list |
| Larkspur kept monthly retraining but added a hold period, a cap on what any one source could contribute (the lesson: "any one repair shop or broker"), and a review of feature shifts between versions | Section 2, "Example"; knowledge check 2 says "any one source" |
| Larkspur is the fictional insurer in this course | Lesson 1 (`attack-surface.html`), section 3: "Larkspur Mutual, the fictional insurer". This lesson uses the name without introducing it |
| A small amount of hostile data in a large corpus should not be assumed harmless | Section 2, the paragraph after the tiles |
| You cannot defend data whose origin you do not know; four questions about any model in production: what data trained it, where that data came from, who could change it, and whether it is the same data that was approved | Section 3, first paragraph |
| Six controls: dataset documentation, lineage, integrity, access control, source vetting, data checks, and the words under each (on screen, the lesson's fuller wording) | Section 3, the checklist of six |
| Lineage: a record linking a model version to the exact data, code and parameters used to produce it | Section 7, "Data lineage", word for word |
| Retrieval data is training data's quieter sibling; it never changes the weights, but it changes the answers just as surely; apply the same provenance and change control to retrieval content | Section 3, "Watch out" |
| A model trained on personal data can leak it, even though no table of records is ever exposed | Section 4, first paragraph |
| Membership inference, model inversion, training data extraction and model extraction, and what the attacker learns from each | Section 4, the table, first two columns |
| These attacks work best against models that overfit, and against endpoints that return rich output; that points to the controls | Section 4, the paragraph after the table |
| Five controls: minimize what goes in, train for privacy, return less, watch the queries, test for memorization before release | Section 4, the checklist of five |
| Larkspur fine-tuned a model on ten years of past claim letters; a pre-release test found it sometimes completed real letters with the original claimant's name and medical details; it replaced those details with placeholders and retrained | Section 4, "Example" |
| Removing data from a trained model is hard; plan for that when deciding what data to train on | Section 4, last paragraph |
| The exotic attacks get attention, but the most common AI data incidents are ordinary leaks | Section 5, first paragraph |
| Training extracts copied to notebooks, laptops or shared storage with weaker controls; prompts and responses kept in application logs readable by a wide group of engineers; data sent to a model provider whose retention or training terms were not reviewed; fine-tuned models, which embed their training data, shared as if they were harmless code | Section 5, the list |
| Treat each copy of data and each model trained on sensitive data as carrying the classification of its most sensitive input | Section 5, last paragraph |
| Clean tests won't catch a backdoor (recap) | Section 2, the paragraph after the tiles; knowledge check 1, "clean test sets miss it" |
| "Trace one model's data": list every source, find who can write, follow the copies; six steps, for a model you train or fine-tune (on screen) | Section 6, steps 1, 2, 4 and 6 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "LLM application threats" | The course outline (`course.json`) |
