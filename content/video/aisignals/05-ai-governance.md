# Video script: The AI System Register and governance evidence

**Script, for approval.** AISignals: AI Security & Observability, lesson 5 of 5, the last lesson of the course. Follows `content/video/aiva-trainer-guide.md` and the models in `deal-cycle/` (`05-buying-process.md`, `08-renewal.md`) and `selling-aivric/04-discovery-demo.md`, and `pipeline/08-measurement.md` for how a course ends when its school continues. The Platform school continues, so the handoff points to its next course, Enterprise Vision Administration, after the certificate. What is on screen, and when, is in `05-ai-governance.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/aisignals/ai-governance.html` |
| Target length | 6½ to 7 minutes (silent timing 6.89) |
| Spoken words | about 960 |
| Chapters | The AI System Register · The AI governance lifecycle · Two practices that run through it · Evidence and the frameworks · Handing off to RiskOps |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "AY-vrick", AISignals: "A I Signals", EU as letters (all set in `_course.json`). The scenes file adds two `say` entries: OWASP: "oh-wasp" (so the voice does not spell it out), and ISO 42001: "ISO forty-two thousand and one" (the course list has no entry for this standard). NIST is left as written; the voice reads it as a word. AiVA says "the NIST AI Risk Management Framework" in full; "NIST AI RMF" is on screen only. MCP, LLM and AI are left as written; the voice reads them as letters. "OWASP LLM Top Ten" is written with the number as a word; on screen it is "OWASP LLM Top 10". RiskOps and Enterprise Vision Administration are read as written. The course title is written with "&", which the voice reads as "and". Numbers are written as words (six stages, two practices, forty minutes, five lessons, eighty percent); on screen they are digits. Not said: Harbor Group (this lesson does not mention it), SOC 2, ROAR, GROC, POA&M.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats: section 2 is split in two (the lifecycle, then the two practices that run through it). Left to the lesson: that an inventory a tool refreshes is one you can trust a quarter later, when the audit arrives and three systems have changed; the EU AI Act and a customer's AI questionnaire as the two examples of who asks for evidence; that the handoff is "authenticated" and "auditable", and that each app does one job, "the lesson this whole school teaches"; the comparison to "the Finding-versus-Issue rule" (this course does not teach a rule by that name; see the report); the five exercise steps in full; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one per paragraph: "A chatbot. A model in a workflow. An agent with tools." with "Three teams, three AI systems" beneath it, then "Nobody has the full list" with "AI spreads faster than anyone tracks it". On the third paragraph they clear for the title card, "The AI System Register and governance evidence".

**AiVA.**
A team stood up a chatbot. Another wired a model into a workflow. A third gave an agent some tools.

And nobody has the full list. In most organizations, AI has spread faster than anyone has tracked.

You cannot govern what you do not know you are running. This lesson is about that inventory, and the evidence a program has to produce.

## 2. Introduction (0:26)

**On screen.** Label "Lesson 5 of 5" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: the register, discovery and risk tiers; the AI governance lifecycle; evidence mapped to frameworks; what AISignals publishes to RiskOps.

**AiVA.**
Welcome back to the last lesson of AISignals: AI Security & Observability. The last lesson covered AI security checks and MCP governance. This one is about the AI System Register and governance evidence.

You'll see what the register holds, and why discovery and risk tiers matter. Then the AI governance lifecycle, the frameworks the evidence maps to, and what AISignals publishes to RiskOps.

## 3. Beat one: the AI System Register (0:55)

**On screen.** Title: "The AI System Register". Three columns, each appearing as AiVA reaches it: kinds of asset (system, model, agent, prompt, dataset, tool, MCP server); a lifecycle of its own (discovered, triaged, registered, retired); a risk tier (focus governance on the high-risk AI). The lesson's definition lands beneath: the discovered, risk-tiered inventory of every AI system, model, agent, prompt, dataset and tool an organization runs.

**AiVA.**
Start with the AI System Register. It is an inventory of every AI system the organization runs, built partly by discovery. So it reflects reality, rather than what someone remembered to write down.

The register holds more than model names. It distinguishes the kinds of AI asset: an AI system, a model, an agent, a prompt, a dataset, a tool, an MCP server. They carry different risks, and need different handling.

Each asset moves through a lifecycle of its own: from discovered to triaged, registered, and eventually retired.

And each carries a risk tier. So you focus governance on the high-risk AI, rather than spreading equal attention across a chatbot that suggests help articles and an agent that can move money.

The inventory is the foundation. You cannot set a policy for AI you do not know exists, cannot review it, and cannot prove to a regulator that it is controlled.

Many AI governance efforts stall right here, at a register that was built once by hand, and was out of date within a month. Discovery is what keeps the foundation honest.

## 4. Beat two: the AI governance lifecycle (2:10)

**On screen.** Title: "The AI governance lifecycle". The lesson's own figure, without its caption: intake, evaluation (red-team), deployment (guardrails), monitoring, review, retirement. Three notes arrive beside it as AiVA makes each point: not a one-time review; 6 stages, from first idea to retirement; what good AI governance asks for.

**AiVA.**
Next, the AI governance lifecycle. Governing AI is not a one-time review. It is a lifecycle that a system travels, from the first idea to retirement.

There are six stages. Intake. Evaluation, with red-teaming. Deployment, with guardrails. Monitoring. Periodic review. And retirement.

AISignals supports that lifecycle. And knowing its stages tells you what good AI governance actually asks for.

## 5. Beat three: two practices that run through it (2:35)

**On screen.** Title: "Two practices that run through it". Two panels. "Two-person rule" fills on the left: for production AI; no one puts a model in front of customers alone; the control for consequential actions. "Guardrail library" fills on the right: runtime protections; safety, privacy, integrity, compliance; starts in monitor mode; switched to enforce once trusted. One line lands beneath: understand before you enforce, as with the MCP policy.

**AiVA.**
Two practices run through that lifecycle. The first is a two-person rule for production AI.

No single individual puts a model in front of customers alone. It's the same control serious systems have always used for consequential actions.

The second is a guardrail library. It provides the runtime protections a deployed system runs behind: around safety, privacy, integrity and compliance.

A new guardrail starts in a monitor mode. So you see what it would catch, before it blocks anything.

It is only switched to enforce once you trust it. That's the same understand-before-you-enforce discipline as the MCP policy in the last lesson.

## 6. Beat four: evidence and the frameworks (3:18)

**On screen.** Title: "Evidence and the frameworks". Four cards, two by two, each appearing as AiVA names it: OWASP LLM Top 10 (the security of the AI applications); NIST AI RMF (a structured approach to AI risk); EU AI Act (the regulatory obligations on higher-risk AI); ISO 42001 (controls that support an AI management system). One line lands beneath: the evidence falls out of the operation.

**AiVA.**
Now, evidence. A governance program has to be able to prove itself: to a regulator, a customer or an auditor.

AISignals turns the observability and testing it already does into evidence, mapped to the frameworks that matter for AI.

The OWASP LLM Top Ten, for the security of the AI applications. The NIST AI Risk Management Framework, for a structured approach to AI risk.

The EU AI Act, for the regulatory obligations on higher-risk AI. And controls that support an ISO 42001 AI management system.

The work you do to run AI well, the tracing, the evaluation, the red-teaming and the register, is the same work that answers one question. Can you show us your AI is governed?

So this is not a separate compliance exercise. The evidence falls out of the operation, exported as reports a reviewer can read.

That is the difference between scrambling and pointing.

## 7. Beat five: handing off to RiskOps (4:22)

**On screen.** Title: "Handing off to RiskOps". Four steps in a row, each appearing as AiVA reaches it: connection key (issued by a RiskOps workspace); configure (AISignals is set up with the key); publish (assets and findings flow to RiskOps); decide (in RiskOps, with every other risk). One line lands beneath: discovering an AI system is not the same as approving it.

**AiVA.**
Last, the handoff to RiskOps. AISignals senses and publishes. It does not decide.

The AI it discovers, and the risks it detects, are published to RiskOps, the platform's decision system of record, as assets and findings.

A RiskOps workspace issues a connection key, and AISignals is configured with it. From then on, the AI systems AISignals discovers flow into RiskOps, to be governed alongside every other kind of risk.

The decision about whether an AI system is acceptable, and the record of that decision, lives where all the organization's risk decisions live.

A governance capability that AISignals carries today, such as its AI-management control library, is planned to move to RiskOps over time. So AISignals stays focused on sensing AI, and RiskOps remains the single place decisions are made.

One caution. Discovering an AI system is not the same as approving it. Finding and inventorying a model does not mean anyone has decided it is acceptable to run.

That decision is made in RiskOps. Keep the observation and the decision distinct.

## 8. Recap (5:37)

**On screen.** "Three things to take with you", then three short lines: "You cannot govern what you do not know you run" · "Evidence falls out of the operation" · "Discovery is not approval".

**AiVA.**
Three things to take with you.

You cannot govern what you do not know you are running. The register is a discovered, risk-tiered inventory.

Evidence falls out of the operation. The work you do to run AI well is the work that shows it is governed.

And discovery is not approval. AISignals senses and publishes. The decision is made in RiskOps.

## 9. Handoff (6:04)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (govern your AI), the knowledge check (5 questions). Final card: "Course complete · Next course: Enterprise Vision Administration".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty minutes with AISignals, in a demo or your own workspace.

Read the register, place a system, stage a guardrail, map to a framework and trace the handoff.

Then take the knowledge check. When you've completed all five lessons and scored eighty percent across the knowledge checks, sign in to claim your certificate.

After your certificate, the next course in the Platform school is Enterprise Vision Administration.

AISignals watches the AI you run, and tests it against the ways AI goes wrong. Now you can turn what it finds into a governed program.

Thank you for learning with me.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A team stood up a chatbot, another wired a model into a workflow, a third gave an agent some tools, and nobody has the full list; in most organizations AI has spread faster than anyone has tracked | Section 1, first paragraph; knowledge check 1 |
| You cannot govern what you do not know you are running | Section 1, first sentence |
| This lesson is about turning that inventory into a governed program and the evidence a program has to produce | Section 1, second paragraph |
| The last lesson is "AI security checks and MCP governance"; this one is "The AI System Register and governance evidence", the fifth of five | The course outline (`course.json`), lessons 4 and 5 |
| The four things the lesson covers | The lesson's objectives (`ai-governance.json`) |
| The AI System Register: an inventory of every AI system the organization runs, built partly by discovery so it reflects reality rather than what someone remembered to write down | Section 1, first paragraph |
| The register holds more than model names; it distinguishes the kinds of AI asset (an AI system, a model, an agent, a prompt, a dataset, a tool, an MCP server) because they carry different risks and need different handling | Section 1, second paragraph |
| Each asset moves through a lifecycle of its own, from discovered to triaged, registered, and eventually retired | Section 1, second paragraph |
| Each carries a risk tier, so governance focuses on the high-risk AI rather than spreading equal attention across a chatbot that suggests help articles and an agent that can move money | Section 1, second paragraph; knowledge check 2 |
| The inventory is the foundation: you cannot set a policy for AI you do not know exists, cannot review it, and cannot prove to a regulator that it is controlled | Section 1, second paragraph |
| Many AI governance efforts stall here, at a register that was built once by hand and was out of date within a month; discovery is what keeps the foundation honest | Section 1, second paragraph (the lesson says "precisely here"; AiVA says "right here") |
| On screen: the definition of the AI System Register, word for word | Section 1, "Definition" |
| Governing AI is not a one-time review; it is a lifecycle that a system travels from the first idea to retirement | Section 2, first paragraph |
| Six stages (counted from the lesson's figure and its caption): intake, evaluation, deployment with guardrails, monitoring, periodic review, retirement; "red-team" sits under evaluation in the figure | Section 2, the figure (the lesson's only `<svg>`, index 0) and its caption |
| AISignals supports that lifecycle, and knowing its stages tells you what good AI governance actually asks for | Section 2, first paragraph |
| Two practices run through it: a two-person rule for production AI, meaning no single individual puts a model in front of customers alone, the same control serious systems have always used for consequential actions | Section 2, the paragraph after the figure |
| A guardrail library provides the runtime protections, around safety, privacy, integrity and compliance, that a deployed system runs behind | Section 2, the paragraph after the figure |
| A new guardrail starts in a monitor mode, so you see what it would catch before it blocks anything, and is only switched to enforce once you trust it; the same understand-before-you-enforce discipline as the MCP policy | Section 2, the paragraph after the figure; knowledge check 3 |
| The MCP policy was covered in the last lesson | Lesson 4 (`ai-security.html`), section 4 |
| A governance program has to be able to prove itself, to a regulator, a customer or an auditor | Section 3, first paragraph |
| AISignals turns the observability and testing it already does into evidence mapped to the frameworks that matter for AI | Section 3, first paragraph |
| The OWASP LLM Top 10, for the security of the AI applications; the NIST AI Risk Management Framework, for a structured approach to AI risk; the EU AI Act, for the regulatory obligations on higher-risk AI; controls that support an ISO 42001 AI management system | Section 3, the list (the fourth item's limit, "controls that support", is kept word for word) |
| The work you do to run AI well, the tracing, the evaluation, the red-teaming, the register, is the same work that answers the question "can you show us your AI is governed" | Section 3, last paragraph; knowledge check 4 |
| Rather than a separate compliance exercise, the evidence falls out of the operation, exported as reports a reviewer can read; the difference between scrambling and pointing | Section 3, last paragraph |
| AISignals senses and publishes; it does not decide | Section 4, first sentence |
| The AI it discovers and the risks it detects are published to RiskOps, the platform's decision system of record, as assets and findings | Section 4, first paragraph |
| A RiskOps workspace issues a connection key, AISignals is configured with it, and from then on the AI systems AISignals discovers flow into RiskOps to be governed alongside every other kind of risk | Section 4, first paragraph |
| The decision about whether an AI system is acceptable, and the record of that decision, lives where all the organization's risk decisions live | Section 4, first paragraph |
| A governance capability that AISignals carries today, such as its AI-management control library, is planned to move to RiskOps over time, so that AISignals stays focused on sensing AI and RiskOps remains the single place decisions are made | Section 4, second paragraph (status "planned" kept) |
| Discovering an AI system is not the same as approving it; finding and inventorying a model does not mean anyone has decided it is acceptable to run; that decision is made in RiskOps; keep the observation and the decision distinct | Section 4, "Watch out"; knowledge check 5 |
| About forty minutes with AISignals, in a demo or your own workspace: read the register, place a system, stage a guardrail, map to a framework, trace the handoff | Section 5, first line and the five steps |
| The knowledge check has five questions (on screen) | `ai-governance.json` (five checks) |
| Certificate: all five lessons completed, eighty percent across the knowledge checks, sign in to claim | `course.json` (five lessons; `assessment.pass` is 80) and the certificate wording the site builds, not the lesson |
| The next course in the Platform school is Enterprise Vision Administration | `content/catalog.json` (the course after `aisignals` in the Platform school; live), not the lesson |
| AISignals watches the AI you run, and tests it against the ways AI goes wrong | Lesson 1 (`what-aisignals-is.html`), section 1: "the signal that watches the AI an organization runs, and tests it against the specific ways AI goes wrong" |
