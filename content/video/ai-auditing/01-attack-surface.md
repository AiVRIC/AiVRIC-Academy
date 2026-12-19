# Video script: How AI systems fail and get attacked

**Script, for approval.** AI Auditing & Security Architecture, lesson 1 of 8. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-attack-surface.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/ai-auditing/attack-surface.html` |
| Target length | 6 to 7 minutes |
| Spoken words | about 950 |
| Chapters | A threat model for AI · The five layers · Predictive and generative · Three references · What carries over |
| Bridge | None. This course names no product |

**Pronunciation.** AiVA: "AY-vuh" and AiVRIC: "AY-vrick"; MITRE ATLAS: "Miter Atlas"; MITRE ATT&CK: "Miter attack"; OWASP: "oh-wasp"; NIST: "Nist" (all set in `_course.json`). "AI", "API" and "LLM" are left as written; the voice reads them as letters. Larkspur: "LARK-spur", as written. ATLAS is only ever said with MITRE in front of it, so the course entry applies. Numbers are written as words (three ways, five layers, three references, the Top Ten, an hour); on screen the list is "OWASP Top 10 for LLM Applications 2025". No date is said. Not said, on screen only: the document number "NIST AI 100-2" (AiVA says "NIST's taxonomy of adversarial machine learning") and the year in the OWASP list's name. The scenes file adds no `say` entries.

**Left to the written lesson.** The definition of adversarial machine learning. The table of what each layer exposes, beyond the phrases quoted here. The claims-triage model and the internal assistant at Larkspur, and the detail of the fraud ring's method. For the references: the ten entries of the OWASP list by name, NIST's four attacker goals and its white-box and gray-box knowledge levels, the edition and date of the NIST document, the 2023 OWASP list and the separate agentic guidance. Two of the seven controls that carry over: secure software supply chain practice, and secure development guidance (NIST SP 800-218A). Steps two to five of the exercise, and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark. Three large lines arrive one at a time: a fraud ring keeps filing claims; nobody touches the model or its code; the ring finds the inputs the model scores low. They clear for the lesson title. No title first.

**AiVA.**
A fraud ring files insurance claims, varying the details each time.

Nobody touches the fraud model or its code.

The ring just probes, through the normal claims process, until it finds the inputs the model scores low.

The only evidence is a slow shift in the mix of claims that pass. This lesson is about attacks like that.

## 2. Introduction (0:25)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for AI Auditing and Security Architecture.

In this lesson you'll learn why AI needs its own threat model, how to map an attack surface in five layers, and which three references name the attacks.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: why AI needs its own threat model (0:52)

**On screen.** Three empty columns. As each way is named, its column fills with the lesson's own heading and question: Learned behaviour (Who wrote the logic?), Instructions as data (Where does the command end?), Probabilistic output (Will it do that again?), each with a few words beneath. One line lands beneath in a box: new attack paths on top of the old ones; some have no complete fix.

**AiVA.**
Start with why AI needs its own threat model. Classic application security assumes code does what it was written to do. Find the flaw, fix it, and you're safe against that attack.

AI systems break that assumption in three ways.

One: learned behaviour. Much of a model's behaviour comes from data, not code. Anyone who can influence the data can influence the behaviour, and no code review will show it.

Two: instructions as data. A language model reads instructions and content in the same stream of text. There's no reliable boundary between what the developer told it and what a document said.

Three: probabilistic output. The same input can produce different outputs. A test that passed once is a sample, not a proof.

None of this makes classic security irrelevant. Most real incidents still involve ordinary weaknesses: exposed storage, leaked keys, over-broad permissions.

But AI adds new attack paths on top of the old ones, and some of the new ones have no complete fix.

## 4. Beat two: the five layers of the attack surface (2:01)

**On screen.** The lesson's own figure: the AI attack surface in five layers. Application, model, data and infrastructure are stacked, each with its attacks, and the supply chain runs down the left side, touching all of them. Four short notes appear beside it: the two questions to ask of each layer, then that the supply chain reaches into every layer, and why.

**AiVA.**
Next, the attack surface. A useful way to map any AI system is to split it into five layers. For each, ask what an attacker could touch, and what they'd gain.

At the top, the application: prompts, retrieval, tools and output handling. Prompt injection and jailbreaks land here.

Then the model: its weights and inference behaviour. An attacker gains a copy of the model, or inputs crafted to make it err.

Then the data: training sets, fine-tuning data and documents indexed for retrieval. An attacker gains control over future behaviour.

Then the infrastructure: compute, storage, keys and endpoints. The gain is the same as in any breach, plus stolen models and runaway inference costs.

Down the side runs the supply chain. It reaches into every layer, because most organizations build on models, data and code they didn't create.

## 5. Beat three: predictive and generative systems fail differently (2:58)

**On screen.** Two panels. "Predictive AI" fills on the left with its three classic attacks: evasion, poisoning of training data, privacy attacks. "Generative AI" fills on the right: it inherits poisoning and privacy risk and adds prompt injection, jailbreaks and misuse of permissions. One line lands beneath: no tools, a narrow blast radius; email and claim records, a wide one.

**AiVA.**
Predictive and generative systems fail differently. Larkspur Mutual, the fictional insurer from AI Governance Fundamentals, runs both.

Predictive AI means classifiers and scoring models, like Larkspur's fraud-scoring model. The classic attacks are evasion, where an input is shaped to get the wrong label, poisoning of training data, and privacy attacks that infer training records from outputs.

Remember the fraud ring? That was evasion.

Generative AI means language and image models, like Larkspur's customer chatbot. They inherit poisoning and privacy risk, and add prompt injection, jailbreaks and, once connected to tools, misuse of their permissions.

For each system, ask which family it belongs to, what an attacker can feed it, what it can see, and what it can do.

A scoring model with no tools has a narrow blast radius. A generative assistant with access to email and claim records has a wide one.

## 6. Beat four: three references that map the field (3:58)

**On screen.** Three rows built top to bottom as each reference is named: MITRE ATLAS, the OWASP Top 10 for LLM Applications 2025, and NIST AI 100-2, each with what it is and what to use it for. Closing: three short labels (most attacks are black-box, revised often, cite the version you used).

**AiVA.**
Three public references do most of the work of naming AI attacks. Each has a different purpose, so use them together.

MITRE ATLAS is a knowledge base of adversary tactics and techniques against AI, laid out like MITRE ATT&CK. Use it to describe how an attack unfolds, and to plan red team scenarios.

The OWASP Top Ten for LLM Applications ranks the most important risks in applications built on large language models. Use it as a checklist for design reviews and tests.

NIST's taxonomy of adversarial machine learning gives you a shared vocabulary. Use it when you need precise terms in a policy, a test plan or a finding.

Most attacks against deployed business systems are black-box: the attacker sees only the API. So "they'd need our model to attack it" is rarely a good argument.

These references are revised often. Cite the version you used, so a reader knows what "covered" meant at the time.

## 7. Beat five: what carries over from classic security (5:03)

**On screen.** A grid of six cards. Five fill in turn, one per familiar control: Asset inventory · Access control · Input validation · Output encoding · Logging and monitoring, each with what it now covers. The sixth card, in a different colour, is what is new: prompt injection cannot be fully closed at the model. One line lands beneath: assume the model can be steered, and limit what follows.

**AiVA.**
Last, what carries over from classic security. Most of the controls that matter are familiar ones, applied to new assets.

Asset inventory now includes models, datasets, vector stores, prompts and agent tools.

Access control applies to training data, model registries and inference endpoints, and to what an AI application can reach on a user's behalf.

Input validation still matters, but for natural language it reduces risk rather than removing it.

Output encoding matters more. Model output is untrusted input to whatever consumes it.

Logging and monitoring must capture prompts, retrieved content, tool calls and outputs.

What's new? Some weaknesses, prompt injection above all, can't today be fully closed at the model. So the architecture has to assume the model can be steered, and limit what follows.

## 8. Recap (5:56)

**On screen.** "Three things to take with you", then three short lines: "New attack paths on top of the old" · "Map every system in five layers" · "Three references, used together".

**AiVA.**
Three things to take with you.

AI adds new attack paths on top of the old ones, and some have no complete fix.

Map every system in five layers: application, model, data, infrastructure and supply chain.

And use the three references together, citing the version you used.

## 9. Handoff (6:16)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: Data and training risks".

**AiVA.**
Now it's your turn. Work through the lesson below, then map one system's attack surface. Give one AI system from your register an hour with its technical owner, and draw the five layers.

Then take the knowledge check. The next lesson is Data and training risks. I'll see you there.

---

## Fact check against the lesson

Numbers said: three ways, five layers, three references, the Top Ten, one system, an hour. No date is said. Standards and names said: MITRE ATLAS, MITRE ATT&CK, the OWASP Top Ten for LLM Applications, NIST's taxonomy of adversarial machine learning, Larkspur Mutual, AI Governance Fundamentals. Each is in the table below.

| Claim in the script | Where it is in the lesson |
|---|---|
| A fraud ring files claims, varying the details; nobody touched the model or its code; it probed through the normal claims process until it found the inputs the model scored low; the only evidence was a slow shift in the mix of claims that passed | Section 3, "Example"; "varying details" is the wording of knowledge check question 1 |
| Classic application security assumes that code does what it was written to do; find the flaw, fix it, and the system is safe against that attack; AI systems break that assumption in three ways | Section 1, second paragraph |
| Learned behaviour: much of a model's behaviour comes from data, not code; anyone who can influence the data can influence the behaviour, and no code review will show it | Section 1, first panel |
| Instructions as data: a language model reads instructions and content in the same stream of text; no reliable boundary between what the developer told it and what a document said | Section 1, second panel |
| Probabilistic output: the same input can produce different outputs; a test that passed once is a sample, not a proof | Section 1, third panel |
| On screen: "Who wrote the logic?", "Where does the command end?", "Will it do that again?" | Section 1, the three panels |
| None of this makes classic security irrelevant; most real incidents still involve ordinary weaknesses: exposed storage, leaked keys, over-broad permissions | Section 1, the paragraph after the panels |
| AI adds new attack paths on top of the old ones, and some of the new ones have no complete fix | Section 1, the paragraph after the panels |
| A useful way to map any AI system is to split it into five layers and ask, for each, what an attacker could touch and what they would gain | Section 2, first paragraph |
| Application: prompts, retrieval, tools and output handling; prompt injection and jailbreaks | Section 2, the figure |
| Model: weights and inference behaviour; an attacker gains a copy of the model, or inputs crafted to make it err | Section 2, the figure and the table ("Model" row) |
| Data: training sets, fine-tuning data and documents indexed for retrieval; an attacker gains control over future behaviour | Section 2, the table ("Data" row) |
| Infrastructure: compute, storage, keys and endpoints; the same as in any breach, plus stolen models and runaway inference costs | Section 2, the figure and the table ("Infrastructure" row) |
| The supply chain runs down the side and reaches into every layer, because most organizations build on models, data and code they did not create | Section 2, the figure and its caption |
| Larkspur Mutual, the fictional insurer from AI Governance Fundamentals, runs both kinds of AI, and they fail differently | Section 3, heading and first paragraph |
| Predictive AI: classifiers and scoring models, such as Larkspur's fraud-scoring model; the classic attacks are evasion, where an input is shaped to get the wrong label, poisoning of training data, and privacy attacks that infer training records from outputs | Section 3, "Predictive AI" |
| The fraud ring was evasion | Section 3, "Example" |
| Generative AI: language and image models, such as Larkspur's customer chatbot; they inherit poisoning and privacy risk and add prompt injection, jailbreaks and, once connected to tools, misuse of their permissions | Section 3, "Generative AI" |
| For each system, ask which family it belongs to, what an attacker can feed it, what it can see, and what it can do | Section 3, last paragraph |
| A scoring model with no tools has a narrow blast radius; a generative assistant with access to email and claim records has a wide one | Section 3, last paragraph |
| Three public references do most of the work of naming AI attacks; each has a different purpose; use them together | Section 4, first paragraph |
| MITRE ATLAS: a knowledge base of adversary tactics and techniques against AI, laid out like MITRE ATT&CK; use it to describe how an attack unfolds and to plan red team scenarios | Section 4, "MITRE ATLAS" |
| The OWASP Top 10 for LLM Applications: a ranked list of the most important risks in applications built on large language models; a checklist for design reviews and tests. On screen: "OWASP Top 10 for LLM Applications 2025" | Section 4, "OWASP Top 10 for LLM Applications 2025" |
| NIST's taxonomy of adversarial machine learning gives a shared vocabulary; use it when you need precise terms in a policy, a test plan or a finding. On screen: "NIST AI 100-2", "Taxonomy and terminology" | Section 4, "NIST AI 100-2"; section 7, "NIST AI 100-2" |
| In a black-box attack the attacker sees only the API; most attacks against deployed business systems are black-box; "they would need our model to attack it" is rarely a good argument | Section 4, the paragraph on NIST's taxonomy |
| These references are revised often; cite the version you used, so a reader knows what "covered" meant at the time | Section 4, "Watch out" |
| Most of the controls that matter are familiar ones, applied to new assets | Section 5, first paragraph |
| Asset inventory now includes models, datasets, vector stores, prompts and agent tools | Section 5, checklist, first item |
| Access control applies to training data, model registries and inference endpoints, and to what an AI application can reach on a user's behalf | Section 5, checklist, second item |
| Input validation still matters, but for natural language it reduces risk rather than removing it | Section 5, checklist, third item |
| Output encoding matters more: model output is untrusted input to whatever consumes it | Section 5, checklist, fourth item |
| Logging and monitoring must capture prompts, retrieved content, tool calls and outputs | Section 5, checklist, sixth item |
| What is new: some weaknesses, prompt injection above all, cannot today be fully closed at the model; the architecture has to assume the model can be steered and limit what follows | Section 5, last paragraph |
| The five layers by name: application, model, data, infrastructure and supply chain | Section 2, the figure and the table |
| "Map one system's attack surface": take one AI system from your register; give it an hour with its technical owner; draw the five layers | Section 6, "In practice", first paragraph and step 1 |
| Next lesson: "Data and training risks" | The course outline (`course.json`) |
