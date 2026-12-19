# Video script: AI security architecture

**Script, for approval.** AI Auditing & Security Architecture, lesson 5 of 8. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `05-architecture.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/ai-auditing/architecture.html` |
| Target length | 6 to 6½ minutes |
| Spoken words | about 945 |
| Chapters | Design principles · A reference architecture · Gateway and guardrails · Permissions, secrets and isolation · The model supply chain |
| Bridge | None. This course names no product |

**Pronunciation.** HR: "H R", two letters; this one is in the `say` list of `05-architecture.scenes.json`. "AI", "API" and "LLM" are left as written; the voice reads them as letters. "API" is only ever said in the singular ("a model API", "API keys", "a provider's API"), never "APIs". Larkspur: "LARK-spur", read as written. Pickle is the ordinary word. Numbers are written as words (three principles, one path, two kinds); the lesson's dates and document numbers are not said. Not said, on screen only: safetensors (AiVA says "formats that store only weights"). Not said at all: ML-BOM and AI-BOM (AiVA says "an AI bill of materials"), OpenSSF, CycloneDX, SPDX, GPU and the EU AI Act.

**Left to the written lesson.** Section 5, logging and telemetry: what to log for each interaction, the detections to feed to security monitoring, and retention, including the EU AI Act's six-month rule. The video only shows that everything is logged, on the lesson's figure. Section 7, self-hosted versus API models: the video closes its last beat on the table's "model integrity" row and the section's conclusion; the rows on data leaving the organization, infrastructure security, safety and filtering, and version control stay in the lesson. Also left there: what input and output filters each check, re-syncing access rights when they change at the source, the named signing and bill-of-materials specifications, dependency hygiene for ML libraries, and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "An assistant that answers from any document", then "A test: it summarizes an HR investigation file" with "For an employee in another department" beneath it, then "The folder was shared with everyone" with "By mistake. The assistant made it searchable". They clear for the title card: "AI security architecture".

**AiVA.**
Your company's internal assistant can answer from any document on the shared intranet.

Then a test shows it summarizing an HR investigation file, for an employee in another department.

The folder had been shared with everyone by mistake. The assistant made that mistake searchable.

This lesson shows you the architecture that contains it.

## 2. Introduction (0:24)

**On screen.** Label "Lesson 5 of 8" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: three design principles; a reference architecture, from gateway to telemetry; a trusted model supply chain; API versus self-hosted models.

**AiVA.**
Welcome back. The last lesson looked at how AI agents are attacked, and how their controls are built. This one assembles the defences into an architecture.

You'll apply three design principles, describe a reference architecture, secure the model supply chain, and compare API and self-hosted models.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: design principles (0:49)

**On screen.** Title: "Three principles shape every decision". Three columns, each appearing as AiVA names the principle: Assume steering, Enforce outside the model, Layer and observe, each with the lesson's question beneath it. A box lands beneath for the last paragraph: prompts guide; they do not enforce.

**AiVA.**
Start with the design principles. Three of them shape every decision in this architecture.

One: assume steering. Design as if any model that reads untrusted text can be made to follow it. Then ask what the worst result would be, and limit that.

Two: enforce outside the model. Permissions, limits and approvals belong in code and infrastructure the model cannot talk its way past.

Three: layer and observe. No single filter is reliable. So combine several imperfect ones, and log enough to see what got through.

Keep one line from this lesson. Prompts guide. They do not enforce.

## 4. Beat two: a reference architecture (1:30)

**On screen.** Title: "A reference architecture for an LLM application". The lesson's own figure, the reference architecture for a secured LLM application, fills the left of the frame. Four short notes land beside it as AiVA walks the figure, the first three from the figure's caption: every model request passes through one gateway; retrieval and tools enforce the user's rights in code; models only from a controlled registry, and everything is logged; then the key property, one path to a model.

**AiVA.**
Here's a reference architecture for an LLM application with retrieval and tools. Names vary, but the components recur.

A user reaches the application through normal authentication. The application sends every model request through an AI gateway, which forwards it to an API model or a self-hosted one.

Retrieval is filtered by the user's permissions. Tool calls run through a tool gateway, with scoped credentials, in a sandbox.

Models come only from a controlled registry. And everything is logged.

The key property is that there is one path to a model. If teams can call a model API directly from their own code, with their own keys, the gateway's controls are optional.

And an auditor will find that the most sensitive application is the one that bypasses them.

## 5. Beat three: the AI gateway and guardrails (2:23)

**On screen.** Title: "The AI gateway and guardrails". Five rows, each appearing as AiVA reaches it: the AI gateway, with the controls it centralizes; deterministic checks, predictable and testable, with the lesson's three examples; model-based classifiers, with what they catch and what they cost; "Prefer deterministic", where a rule can be written, with classifiers for the rest and a regression suite for both; and, set apart under the lesson's "Watch out", "A guardrail is a control" with what any control needs. The closing line is spoken and captioned only.

**AiVA.**
Now the AI gateway. It's a proxy between applications and models, and it centralizes controls that every application needs.

It handles authentication and quotas, routing to approved models only, redaction of sensitive data before it leaves the organization, logging, and the filters often called guardrails.

Guardrails come in two kinds. Deterministic checks, such as a regular expression for account numbers, a schema validation or an allow-list of domains, are predictable and testable.

Model-based classifiers catch more varied attacks. But they can themselves be fooled, they add latency, and they produce false positives that frustrate users.

So prefer deterministic checks where a rule can be written, and use classifiers for the rest. Then test both against a regression suite. That's the next lesson.

One warning. A guardrail is a control, so it needs what any control needs: an owner, a defined purpose, thresholds, change control, and evidence that it works.

"We use the provider's safety filter" is not a design.

## 6. Beat four: permissions, secrets and isolation (3:30)

**On screen.** Title: "Permissions, secrets and isolation". Five cards in the lesson's order, each appearing as AiVA names it: Permission-aware retrieval, Scoped tool credentials, Secrets outside the context, Sandboxing, Tenant separation, with a few of the lesson's words under each. A sixth card, "At Larkspur", appears with the example: index rebuilt with document permissions, the shared folder found and fixed. One line lands beneath for the last paragraph: the model should never see a document the user could not open directly.

**AiVA.**
Next, permissions, secrets and isolation. The controls that limit damage when a model is steered all sit in this layer.

First, permission-aware retrieval. Carry the user's identity from the application to retrieval, store access rights with each indexed chunk, and filter at query time.

Second, scoped tool credentials. Tools act with short-lived, narrowly scoped credentials, issued per task.

Third, secrets outside the context. API keys, database passwords and tokens live in a secrets service. Never in prompts, retrieved text or model-visible configuration.

Fourth, sandboxing. Code the model writes, or a tool runs, executes in an isolated environment, with no standing credentials, and network egress limited to an allow-list.

And fifth, tenant separation, where data must not mix.

Remember that HR file? That test was at Larkspur. Larkspur rebuilt the index to carry document permissions, filtered retrieval by the signed-in user, and found and fixed the folder.

Keep this rule. The model should never see a document the user could not open directly.

## 7. Beat five: the model supply chain (4:38)

**On screen.** Title: "A model file is an executable dependency". A two-column table, Control and In practice. Four rows appear as AiVA names each control: A model registry, Safe formats and scanning (this row names safetensors and pickle), Signing and verification, An AI bill of materials. A fifth row, Model integrity, appears with the comparison: yours if self-hosted, the provider's responsibility through a provider's API. One line lands beneath for the last paragraph: neither option is inherently safer.

**AiVA.**
Last, the model supply chain. A model file is an executable dependency. So treat models, adapters and datasets the way mature teams treat software packages.

Make a model registry the only source for production models, with approval before a model enters.

Use safe formats, and scan. Some common formats, notably Python's pickle, can execute arbitrary code when a file is loaded. So prefer formats that store only weights, scan files from outside sources, and load untrusted models only in a sandbox.

Sign models when they're produced, and verify signatures before loading.

And keep an AI bill of materials: a model's base model, datasets, libraries and licences. When a weakness is published, it lets you answer one question. Which systems use that model?

If you self-host, model integrity is yours. Through a provider's API, it's the provider's responsibility, and the model can change behind the API.

Neither option is inherently safer. Self-hosting removes a third party, and adds a large set of controls you must now run.

## 8. Recap (5:47)

**On screen.** "Three things to take with you", then three short lines: "Enforce outside the model" · "One path to a model" · "A model file is an executable dependency".

**AiVA.**
Three things to take with you.

Assume steering, and enforce outside the model. Prompts guide. They do not enforce.

Keep one path to a model: one gateway, with guardrails you own and test.

And treat a model file as an executable dependency. Registry, safe formats, scanning, signing, and a bill of materials.

## 9. Handoff (6:09)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (run an architecture review), the knowledge check. Final card: "Next lesson: Testing AI systems".

**AiVA.**
Now it's your turn. Work through the lesson below. It adds logging and telemetry, and a full comparison of API and self-hosted models.

Then run an architecture review. Find every path to a model, trace the user's identity, list the guardrails, check one model's origin, and read one interaction's logs.

Then take the knowledge check. The next lesson is Testing AI systems. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| An internal assistant could answer from any document on the shared intranet; a test showed it summarizing an HR investigation file for an employee in another department; the folder had been shared with everyone by mistake | Section 4, "Example" (Larkspur); knowledge check 4 |
| The assistant made that mistake searchable | Knowledge check 4, the explanation: retrieval "makes existing over-sharing searchable" |
| "The architecture that contains it" | The course's own description (`course.json`, "the architecture that contains them") |
| The last lesson looked at how AI agents are attacked and how their controls are built | Lesson 4, `agentic.html`, section 1: "how agents are attacked and how those controls are built"; it is only the "welcome back" line |
| This lesson assembles the defences into an architecture | Section 1, first paragraph |
| The four things the lesson covers | The lesson's objectives (`architecture.json`) |
| Three principles shape every decision: assume steering, enforce outside the model, layer and observe, with the wording under each (on screen: the lesson's three questions) | Section 1, the three tiles |
| Prompts guide; they do not enforce | Section 1, "Enforce outside the model" |
| A reference architecture for an LLM application with retrieval and tools; names vary but the components recur | Section 2, first paragraph |
| A user reaches the application through normal authentication; every model request goes through an AI gateway, which forwards to an API model or a self-hosted model; retrieval is filtered by the user's permissions; a tool gateway runs tool calls with scoped credentials in a sandbox | Section 2, the figure and its description |
| Every model request passes through one gateway; retrieval and tools enforce the user's rights in code; models come only from a controlled registry; everything is logged (on screen and spoken) | Section 2, the figure's caption |
| The key property is one path to a model; if teams call a model API directly from their own code with their own keys, the gateway's controls are optional, and an auditor will find that the most sensitive application is the one that bypasses them | Section 2, last paragraph; knowledge check 1 |
| An AI gateway is a proxy between applications and models that centralizes controls every application needs: authentication and quotas, routing to approved models only, redaction of sensitive data before it leaves the organization, logging, and the filters often called guardrails | Section 3, first paragraph; section 9, "AI gateway" |
| Guardrails come in two kinds; deterministic checks (a regular expression for account numbers, a schema validation, an allow-list of domains) are predictable and testable; model-based classifiers catch more varied attacks but can themselves be fooled, add latency and produce false positives that frustrate users | Section 3, third paragraph |
| Prefer deterministic checks where a rule can be written, use classifiers for the rest, test both against a regression suite; that is the next lesson | Section 3, third paragraph ("lesson 6"); the course outline (`course.json`), lesson 6, "regression suites for guardrails" |
| A guardrail is a control, so it needs an owner, a defined purpose, thresholds, change control and evidence that it works; "We use the provider's safety filter" is not a design | Section 3, "Watch out" |
| The controls that limit damage when a model is steered all sit in this layer | Section 4, first paragraph |
| Permission-aware retrieval, scoped tool credentials, secrets outside the context, sandboxing and tenant separation, with the wording under each (on screen for tenant separation: separate indexes, memory stores and caches) | Section 4, the five list items |
| Larkspur rebuilt the index to carry document permissions, filtered retrieval by the signed-in user, and found and fixed the folder | Section 4, "Example" |
| The model should never see a document the user could not open directly | Section 4, "Permission-aware retrieval" |
| A model file is an executable dependency; treat models, adapters and datasets the way mature teams treat software packages | Section 6, first paragraph |
| A model registry as the only source for production models, with approval before a model enters | Section 6, first list item |
| Some common formats, notably Python's pickle, can execute arbitrary code when a file is loaded; prefer formats that store only weights (on screen: safetensors), scan files from outside sources, load untrusted models only in a sandbox | Section 6, "Safe formats and scanning"; knowledge check 3 |
| Sign models when they are produced and verify signatures before loading | Section 6, "Signing and verification" |
| An AI bill of materials records a model's base model, datasets, libraries and licences, and lets you answer "which systems use that model?" when a weakness is published | Section 6, "An AI bill of materials" |
| Self-hosted, model integrity is yours; through a provider's API it is the provider's responsibility, and the model can change behind the API | Section 7, the table, "Model integrity" row |
| Neither option is inherently safer; self-hosting removes a third party and adds a large set of controls you must now run | Section 7, last paragraph; knowledge check 5 |
| The written lesson adds logging and telemetry, and a full comparison of API and self-hosted models | Sections 5 and 7 |
| "Run an architecture review": find every path to a model, trace the user's identity, list the guardrails, check one model's origin, read one interaction's logs (on screen: five steps) | Section 8 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "Testing AI systems" | The course outline (`course.json`) |

No dates, document numbers or standard names are spoken in this video. The only numbers spoken are counts (three principles, two kinds, one path, first to fifth, three things).
