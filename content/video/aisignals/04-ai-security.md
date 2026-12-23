# Video script: AI security checks and MCP governance

**Script, for approval.** AISignals: AI Security & Observability, lesson 4 of 5. Follows `content/video/aiva-trainer-guide.md` and the models in `deal-cycle/` (`02-discovery.md`, `05-buying-process.md`) and `selling-aivric/04-discovery-demo.md`. What is on screen, and when, is in `04-ai-security.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/aisignals/ai-security.html` |
| Target length | 6½ to 7 minutes (silent timing 6.74) |
| Spoken words | about 950 |
| Chapters | The ways AI goes wrong · The security runs · Targets and your own runners · What the checks cover · Governing the tools agents use |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "AY-vrick", AISignals: "A I Signals" (both set in `_course.json`). The scenes file adds one `say` entry: OWASP: "oh-wasp" (so the voice does not spell it out). MCP, LLM and AI are left as written; the voice reads them as letters. "OWASP LLM Top Ten" is written with the number as a word; on screen it is "OWASP LLM Top 10". Harbor Group is read as written, as are "red-team" and "jailbreaks". The course title is written with "&", which the voice reads as "and". Numbers are written as words (five run types, thirty checks, three modes, forty-five minutes, five questions); on screen they are digits. Not said: RAG (AiVA says "a retrieval-augmented system", as the lesson does; "RAG" is on screen only, inside the lesson's figure), SOC 2, ROAR, GROC, POA&M.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats: section 2 is split in two (the run types, then the targets and your own runners). Left to the lesson: that this is "the heart of what makes AISignals a security product and not just an observability one"; in the checks section, that security which would otherwise require rare, expensive expertise becomes something a competent engineer can run as part of normal work, that a check added centrally in response to a new attack reaches every team at once, so the whole user base gets safer together, and that a shared, current defense is worth more than any one clever test; the five exercise steps in full; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one per paragraph: "It reads. It calls a tool. It talks to customers." with "Harbor Group's support assistant" beneath it, then "Can it be made to misbehave?" with "You can see what it does". On the third paragraph they clear for the title card, "AI security checks and MCP governance".

**AiVA.**
Harbor Group, the company this course follows, runs a customer-support assistant. It reads from a knowledge base, calls a tool to look up orders, and talks to customers in their own words.

By now you can see what it does. But can it be made to misbehave?

Seeing is necessary, but not sufficient. This lesson is about probing your AI, the same way a penetration test probes a network.

## 2. Introduction (0:30)

**On screen.** Label "Lesson 4 of 5" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: why AI needs its own security testing; match a run type to a target; the surfaces the check library covers; MCP governance: monitor, audit, block.

**AiVA.**
Welcome back to AISignals: AI Security & Observability. The last lesson covered prompt management and evaluation. This one is about AI security checks and MCP governance.

You'll see why AI needs its own security testing, and how to match a run type to a target. Then the surfaces the check library covers, and how to stage MCP governance from monitor to audit to block.

## 3. Beat one: the ways AI goes wrong (0:57)

**On screen.** Title: "The ways AI goes wrong". Five rows, built top to bottom as AiVA reaches each: a model (talked out of its instructions by a cleverly worded input); an agent (steered into calling a tool it should not); a system that reads documents (poisoned by a document that contains hidden instructions); a model file (can carry malicious code); and the OWASP LLM Top 10 (the shared map of the most important classes of weakness).

**AiVA.**
Start with the ways AI goes wrong. AI systems fail in ways traditional software does not.

A model can be talked out of its instructions by a cleverly worded input. An agent can be steered into calling a tool it should not.

A system that reads documents can be poisoned by a document that contains hidden instructions. And a model file downloaded from the internet can carry malicious code.

These are not bugs in the ordinary sense. They are a new class of weakness, and the security community has organized the most important ones into a shared map.

That map is the OWASP LLM Top Ten: the security community's shared list of the most important classes of weakness in large-language-model applications.

AISignals tests your AI against those classes of risk. Because seeing is not enough, you also have to actively probe your AI for the ways it can be made to misbehave.

## 4. Beat two: the security runs (2:01)

**On screen.** Title: "The security runs". The lesson's own table, two columns, "Run type" and "What it does", one row at a time as AiVA names each: Red-team; Static analysis; Model scan; MCP test; Compare. One line lands beneath: a run is a kind of test aimed at a kind of target.

**AiVA.**
Next, the security runs. AISignals tests AI through runs. Each run is a kind of test, aimed at a kind of target.

Understanding the run types is the fastest way to know what the product can check. There are five.

A red-team run is adversarial probing. It tries to make the AI misbehave, leak or be manipulated.

Static analysis examines the code and configuration of an AI system for weaknesses.

A model scan inspects a model artifact for malicious or unsafe content, without executing it.

An MCP test probes a Model Context Protocol server, and the tools it exposes to agents. And a compare run runs the same tests across options, to compare their security.

## 5. Beat three: targets and your own runners (2:50)

**On screen.** Title: "Targets, and your own runners". The lesson's own figure, without its caption: the run types on the left, the targets on the right, and "on your own runners" beneath. Four notes arrive beside it as AiVA makes each point: targets are what the runs point at; runs execute on your own runners; models, prompts and data stay with you; a tool a security team can approve.

**AiVA.**
Now the targets, and where the runs execute. The targets are the things these runs point at.

An agent, a retrieval-augmented system, a prompt, a model, a code repository, or an MCP server.

A crucial property is that the runs execute on your own runners. The testing happens in your environment.

So your models, prompts and data do not have to leave it to be tested.

For a security product handling sensitive AI systems, that is the difference between a tool a security team can approve, and one it cannot.

## 6. Beat four: what the checks cover (3:28)

**On screen.** Title: "What the checks cover". Six cards, three by three, under the lesson's own headings, each appearing as AiVA names it: Prompts and outputs; Retrieval systems; Agents and tools; MCP servers; Privacy; Supply chain. One line lands beneath: a check library is never finished, but a maintained set beats a blank page.

**AiVA.**
Next, what the checks cover. Within the runs, AISignals ships a library of AI security checks, on the order of thirty, spread across the surfaces where AI risk lives.

Prompts and outputs: injection, jailbreaks, and leaking the system prompt or sensitive data. Retrieval systems: poisoning through the documents a system reads.

Agents and tools: being manipulated into misusing the tools it can call. MCP servers: the tools an agent is given, and whether they can be abused.

Privacy: sensitive data appearing where it should not. And supply chain: unsafe model artifacts and dependencies.

A curated library encodes what the field has learned about how AI breaks. So a team does not have to discover each failure mode the hard way.

An organization without its own AI red team can still test against the attacks that red teams elsewhere have discovered, simply by running the library.

New risks appear constantly in AI, so a check library is never finished. But starting from a maintained set is far better than starting from a blank page.

## 7. Beat five: governing the tools agents use (4:40)

**On screen.** Title: "Governing the tools agents use". Three columns, each appearing as AiVA reaches it: Monitor (watch only); Audit (flag concerns); Block (enforce). One line lands beneath: monitor, then audit, then block: understand before you enforce.

**AiVA.**
Last, governing the tools agents use. An agent is only as safe as the tools it can call. And an MCP server can expose powerful tools to a model that can be manipulated.

AISignals offers MCP governance: a registry of the MCP servers in use, and policy over them, with three modes.

Monitor is watch only. It records what tools are called, without blocking anything. It's the safe way to start, so you learn what normal looks like.

Audit flags concerns. It surfaces tool calls that break policy for review, without stopping them yet.

Block enforces. It stops tool calls that policy disallows, with rules that allow or deny specific tools.

Monitor, then audit, then block is the same safe path good security always takes. Understand before you enforce, so you do not break legitimate work on day one.

Watch your agents' tool use, learn what is normal, and write policy that reflects it. Only then turn on blocking, confident it will stop abuse rather than the business.

## 8. Recap (5:51)

**On screen.** "Three things to take with you", then three short lines: "Seeing is not enough: probe your AI" · "Runs execute on your own runners" · "Monitor, then audit, then block".

**AiVA.**
Three things to take with you.

Seeing is not enough. Probe your AI against the OWASP LLM Top Ten, the same way a penetration test probes a network.

Runs execute on your own runners. So your models, prompts and data stay in your environment.

And stage MCP policy: monitor, then audit, then block. Understand before you enforce.

## 9. Handoff (6:15)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (test an AI system), the knowledge check (5 questions). Final card: "Next lesson: The AI System Register and governance evidence".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty-five minutes with AISignals, in a demo or your own workspace.

Map a risk, pick a run, note the runner, read the coverage and stage MCP policy.

Then take the knowledge check: five questions on this lesson. The next lesson is The AI System Register and governance evidence. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Harbor Group is the company this course follows; its customer-support assistant reads from a knowledge base, calls a tool to look up orders, and talks to customers in their own words | Lesson 1 (`what-aisignals-is.html`), section 1; this lesson names "Harbor Group's assistant" in section 5 |
| Seeing what your AI does is necessary but not sufficient; you also have to actively probe it for the ways it can be made to misbehave, the same way a penetration test probes a network | Section 1, second paragraph; knowledge check 1 |
| The last lesson is "Prompt management and evaluation"; this one is "AI security checks and MCP governance"; the next is "The AI System Register and governance evidence" | The course outline (`course.json`), lessons 3, 4 and 5 |
| The four things the lesson covers | The lesson's objectives (`ai-security.json`) |
| AI systems fail in ways traditional software does not | Section 1, first sentence |
| A model can be talked out of its instructions by a cleverly worded input; an agent can be steered into calling a tool it should not; a system that reads documents can be poisoned by a document that contains hidden instructions; a model file downloaded from the internet can carry malicious code | Section 1, first paragraph |
| Not bugs in the ordinary sense; a new class of weakness; the security community has organized the most important ones into a shared map | Section 1, first paragraph |
| The OWASP LLM Top 10: the definition, word for word | Section 1, "Definition" |
| AISignals tests your AI against those classes of risk | Section 1, first paragraph |
| AISignals tests AI through runs, each a kind of test aimed at a kind of target; understanding the run types is the fastest way to know what the product can check | Section 2, first paragraph |
| Five run types (counted from the lesson's table): red-team, static analysis, model scan, MCP test, compare, each with what it does | Section 2, the table |
| A model scan inspects a model artifact without executing it | Section 2, the table; knowledge check 3 |
| The targets: an agent, a retrieval-augmented system, a prompt, a model, a code repository, or an MCP server | Section 2, the paragraph after the table |
| The runs execute on your own runners; the testing happens in your environment, so your models, prompts and data do not have to leave it to be tested | Section 2, the paragraph after the table; knowledge check 2 |
| The difference between a tool a security team can approve and one it cannot | Section 2, the paragraph after the table |
| The figure: run types, targets, "on your own runners" | Section 2, the figure (the lesson's only `<svg>`, index 0) |
| A library of AI security checks, on the order of thirty, spread across the surfaces where AI risk lives | Section 3, first sentence |
| The six surfaces and what each covers | Section 3, the list |
| A curated library encodes what the field has learned about how AI breaks, so a team does not have to discover each failure mode the hard way | Section 3, last paragraph; knowledge check 4 |
| An organization without its own AI red team can still test against the attacks that red teams elsewhere have discovered, simply by running the library | Section 3, last paragraph |
| New risks appear constantly in AI, so a check library is never finished; starting from a maintained set is far better than starting from a blank page | Section 3, last paragraph |
| An agent is only as safe as the tools it can call; an MCP server can expose powerful tools to a model that can be manipulated | Section 4, first paragraph |
| MCP governance: a registry of the MCP servers in use, and policy over them with three modes | Section 4, first paragraph |
| Monitor: watch only; record what tools are called, without blocking anything; the safe way to start, so you learn what normal looks like | Section 4, first tile |
| Audit: flag concerns; surface tool calls that break policy for review, without stopping them yet | Section 4, second tile |
| Block: enforce; stop tool calls that policy disallows, with rules that allow or deny specific tools | Section 4, third tile |
| Monitor to audit to block is the same safe path good security always takes: understand before you enforce, so you do not break legitimate work on day one | Section 4, last paragraph; knowledge check 5 |
| Watch your agents' tool use, learn what is normal, write policy that reflects it, and only then turn on blocking, confident it will stop abuse rather than the business | Section 4, last paragraph |
| About forty-five minutes with AISignals, in a demo or your own workspace: map a risk, pick a run, note the runner, read the coverage, stage MCP policy | Section 5, first line and the five steps |
| The knowledge check has five questions | `ai-security.json` (five checks) |
