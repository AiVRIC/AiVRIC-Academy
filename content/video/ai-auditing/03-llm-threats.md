# Video script: LLM application threats

**Script, for approval.** AI Auditing & Security Architecture, lesson 3 of 8. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `03-llm-threats.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/ai-auditing/llm-threats.html` |
| Target length | 6 to 7 minutes |
| Spoken words | about 945 |
| Chapters | Prompt injection · Jailbreaks and prompt leakage · Output handling and disclosure · Retrieval and embeddings · Unbounded consumption |
| Bridge | None. This course names no product |

**Pronunciation.** OWASP: "oh-wasp" and RAG: "rag" (both set in `_course.json`). SQL: "sequel", as one word, to match the lesson's "a SQL query"; this one is in the `say` list of `03-llm-threats.scenes.json`. "AI", "API" and "LLM" are left as written; the voice reads them as letters. Larkspur: "LARK-spur", as written. Numbers are written as words (the Top Ten, five parts, two forms, four messages, five weaknesses); on screen "four messages" is "4 messages". Not said: the OWASP identifiers LLM01, LLM02, LLM05, LLM07, LLM08, LLM09 and LLM10 (AiVA names each risk instead), the edition year of the OWASP list (2025), and "internal URLs", which is on screen only.

**Left to the written lesson.** Section 1, "Anatomy of an LLM application", has no beat of its own: its five parts and the context window open beat one, because they explain prompt injection and the lesson's figure shows both. Also left to the lesson: the definition box for a context window; the worked example of a direct injection and why its damage is bounded; delimiters and spotlighting, and the need to re-test every defence when the model changes; the jailbreak techniques; what Larkspur's system prompt held, how the finding was rated and where the topic rules moved; exfiltration through rendered markdown images; request forgery, parameterized queries and allow-listed commands; memorized training data as a cause of disclosure, and telling users and staff what not to enter; the controls for four of the five retrieval weaknesses, which are on screen but not said; anomaly detection on usage (on screen only); misinformation and invented package names; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "An email arrives in a claims inbox" with "An instruction is hidden in it" beneath; then "“Summarize my inbox”" with "The model reads the email, and follows the instruction"; then "The attacker never touched the application". They clear for the title card: "LLM application threats".

**AiVA.**
An email arrives in a claims inbox. Hidden in it is an instruction.

A claims handler asks the assistant to summarize the inbox. The model reads that email, and follows the hidden instruction.

The attacker never touched the application.

This lesson shows you how that works, and what limits it.

## 2. Introduction (0:22)

**On screen.** Label "Lesson 3 of 8" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: direct and indirect prompt injection; output handling, disclosure and prompt leakage; weaknesses in retrieval; limits that prevent unbounded consumption.

**AiVA.**
Welcome back. The last lesson covered data and training risks: how someone can change what a model learns, or learn what it learned. This one is about the application itself, using the OWASP Top Ten for LLM Applications.

You'll distinguish direct from indirect prompt injection, and identify improper output handling, sensitive disclosure and system prompt leakage. You'll spot weaknesses in retrieval, and set limits that prevent unbounded consumption.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: prompt injection, direct and indirect (0:56)

**On screen.** Title: "Prompt injection: one stream of text". The lesson's own figure, shown when AiVA goes back to the email: the attacker's email and the claims handler's request both enter one context window, beside the trusted system prompt; the model's output follows the hidden instruction and goes on to a downstream action. Four short notes appear beside it as AiVA reaches them: "Direct: the user types the instruction", "Indirect: hidden in content the model reads", then the five controls in two notes ("Limit privilege; separate reading from acting" and "Treat output as untrusted; require approval; log and monitor").

**AiVA.**
Start with prompt injection, the attack behind that email. It works because of how an LLM application is built.

A typical one has five parts: a system prompt written by the developer, user input, retrieved content, the model itself, and downstream code that acts on the output.

Every part is assembled into one context window, and the model treats all of it as text. It's trained to favour the developer's instructions, but that preference is a tendency, not a security boundary.

Prompt injection is input that changes the model's behaviour in ways the developer didn't intend. It comes in two forms.

Direct injection: the user types the hostile instruction. The attacker is the person at the keyboard.

Indirect injection: the instruction is hidden in content the model reads on someone else's behalf. The victim is the legitimate user. This is the more dangerous form.

Input classifiers and models trained to resist injection reduce the risk, but don't remove it. So limit privilege, and separate reading from acting.

Treat output as untrusted. Require approval by a person for high-impact actions. And log and monitor.

Remember this: the strongest controls sit outside the model.

## 4. Beat two: jailbreaks and system prompt leakage (2:16)

**On screen.** Title: "Jailbreaks and system prompt leakage". Two panels, each line appearing as AiVA says it. Left, "Jailbreak", aimed at the model's safety training: content its developer tried to forbid; for a deployer, reputational and legal; a public chatbot, coaxed, then screenshotted. Right, "System prompt leakage", the model reveals its system prompt: assume it will leak, extraction is easy; Larkspur's chatbot, extracted in 4 messages; the real risk is what developers put in it; credentials, internal URLs, filtering rules, statements of permission. One line lands beneath: a system prompt is configuration, not a secret store and not an access control.

**AiVA.**
Next, jailbreaks and system prompt leakage.

A jailbreak is a form of prompt injection aimed at the model's safety training, rather than the application's rules. It gets the model to produce content its developer tried to forbid.

For a deployer, the concern is usually reputational and legal: a public chatbot coaxed into abusive output, then screenshotted.

System prompt leakage is a user getting the model to reveal its system prompt. Assume it will leak, because extraction is easy.

At Larkspur Mutual, the course's fictional insurer, a tester extracted the chatbot's system prompt in four messages.

The real risk is what developers put in it: credentials, filtering rules, or statements of permission.

A system prompt is configuration, not a secret store and not an access control.

## 5. Beat three: improper output handling and sensitive disclosure (3:09)

**On screen.** Title: "Output handling and sensitive disclosure". Six cards in two rows, each appearing as AiVA reaches it. Top row: "Improper output handling" (the classic injection family, by a new route); "What it can trigger" (cross-site scripting, SQL injection, command execution); "The fix is the old one" (treat output like input from an anonymous user). Bottom row: "Sensitive information disclosure" (the model reveals data it should not); "Often, the cause is access" (data the current user is not entitled to see); "Filter outputs" (for patterns such as account numbers). One line lands beneath: keep sensitive data out of what the model can reach, unless the user is entitled to it.

**AiVA.**
Now follow the output. Improper output handling is the classic injection family arriving by a new route.

Say model output goes into a web page, a SQL query or a shell command without validation. An attacker who can influence it can trigger cross-site scripting, SQL injection or command execution.

The fix is the old one. Treat model output exactly as you would treat input from an anonymous user. Encode it, and never pass it to an interpreter unchecked.

Sensitive information disclosure is the model revealing data it shouldn't, such as personal data or details of other users.

Often the cause is access. The application gives the model data the current user isn't entitled to see, and a well-phrased question brings it out.

So filter outputs for patterns such as account numbers. And keep sensitive data out of what the model can reach, unless the user is entitled to it.

## 6. Beat four: weaknesses in retrieval and embeddings (4:11)

**On screen.** Title: "Retrieval and embeddings: five weaknesses". The lesson's table, shortened to one line a row and built row by row as AiVA names each weakness, with what goes wrong and the control: Missing access control, Cross-tenant leakage, Poisoned content, Embedding inversion, Stale content. One line lands beneath: retrieval makes existing over-sharing searchable; fix permissions at the source.

**AiVA.**
Now retrieval. Retrieval-augmented generation, or RAG, finds documents relevant to a question and adds them to the context. Documents are split into chunks and turned into embeddings: numeric vectors that capture meaning.

That brings five weaknesses. First, missing access control: retrieval ignores who is asking, so a junior user gets answers drawn from board papers. The control: filter retrieval by the user's entitlements at query time.

Cross-tenant leakage: in a shared vector store, one customer sees another's content. Poisoned content: an attacker adds a document carrying false facts or injected instructions.

Embedding inversion: text can sometimes be partly reconstructed from stored vectors. And stale content: deleted documents stay in the index and keep being cited.

But the most common RAG failure isn't an attack at all. Teams index a shared drive for convenience, and the assistant answers from files never meant to be found.

Retrieval makes existing over-sharing searchable. Fix permissions at the source before indexing.

## 7. Beat five: unbounded consumption (5:16)

**On screen.** Title: "Unbounded consumption: unlimited inference". Three columns, one for each thing an attacker can do, each appearing as AiVA names it: service degraded for everyone; denial of wallet, with costs run up on a metered API; model extraction, with the large volume of queries it needs. The familiar controls appear beneath as on-screen text: authentication, rate limits and quotas per user, length caps, timeouts, budget alerts and anomaly detection.

**AiVA.**
Last, unbounded consumption. It's what happens when an application lets users drive unlimited inference.

Each request costs compute, and long inputs or long outputs cost more. So attackers can degrade service for everyone.

They can run up costs on a metered API, sometimes called denial of wallet. Or they can send the large volume of queries that model extraction needs.

The controls are familiar: authentication, rate limits and quotas per user, caps on input and output length, timeouts, and budget alerts.

So set the limits, and check who receives the alerts.

## 8. Recap (5:54)

**On screen.** "Three things to take with you", then three short lines: "The strongest controls sit outside the model" · "The prompt will leak; the output is untrusted" · "Retrieval by entitlement, consumption with limits".

**AiVA.**
Three things to take with you.

Put your strongest controls outside the model, because the model reads its whole context window as text.

Assume the system prompt will leak, and treat model output like input from an anonymous user.

And filter retrieval by the user's entitlements, then set limits on consumption.

## 9. Handoff (6:16)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (review one LLM application), the knowledge check. Final card: "Next lesson: Agentic AI security".

**AiVA.**
Now it's your turn. Work through the lesson below, then review one LLM application. List every input to the context, read the system prompt, follow the output, test retrieval permissions, and check the limits.

Then take the knowledge check. The next lesson is Agentic AI security. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| An email with hidden instructions arrives in a claims inbox; a claims handler asks the assistant to summarize the inbox; the model reads the email and follows the hidden instruction; the attacker never touches the application | Section 2, the figure (its labels, description and caption) |
| The last lesson covered data and training risks: someone can change what the model learns, or learn what the model learned | The course outline (`course.json`), lesson 2, and `data-and-models.html`, section 1; it is only the "welcome back" line |
| This lesson works through OWASP Top 10 for LLM Applications entries that concern the application itself (said as "the OWASP Top Ten for LLM Applications"; the lesson adds the edition, 2025) | Section 1, second paragraph |
| The four things the lesson covers | The lesson's objectives (`llm-threats.json`) |
| A typical LLM application has five parts: a system prompt written by the developer, user input, retrieved content, the model itself, and downstream code that displays the output or acts on it | Section 1, first paragraph |
| Every part is assembled into one context window, and the model treats all of it as text to reason over; it is trained to favour the developer's instructions, but that preference is a tendency, not a security boundary | Section 1, first and second paragraphs |
| Prompt injection is input that changes the model's behaviour in ways the developer did not intend; it comes in two forms | Section 2, first paragraph |
| Direct injection: the user types the hostile instruction; the attacker is the person at the keyboard | Section 2, "Direct injection" |
| Indirect injection: the instruction is hidden in content the model reads on someone else's behalf; the victim is the legitimate user; this is the more dangerous form | Section 2, "Indirect injection" |
| Input classifiers and models trained to resist injection help; defences reduce the risk but do not remove it | Section 2, the paragraph after the figure |
| The strongest controls sit outside the model: limit privilege, separate reading from acting, treat output as untrusted, require approval by a person for high-impact actions, log and monitor | Section 2, the paragraph after the figure and the checklist |
| A jailbreak is a form of prompt injection aimed at the model's safety training rather than the application's rules: getting it to produce content its developer tried to forbid | Section 3, first paragraph |
| For a deployer the concern is usually reputational and legal: a public chatbot coaxed into abusive output, then screenshotted | Section 3, first paragraph |
| System prompt leakage is a user getting the model to reveal its system prompt; assume it will leak, because extraction is easy | Section 3, second paragraph |
| At Larkspur, a tester extracted the customer chatbot's system prompt in four messages (on screen: "4 messages") | Section 3, "Example" |
| Larkspur Mutual is the fictional insurer the course follows | `attack-surface.html` (lesson 1), section 3; this lesson only says "Larkspur's customer chatbot" |
| The real risk is what developers put in the system prompt: credentials, details of filtering rules, or statements of permission (on screen also: internal URLs) | Section 3, second paragraph |
| A system prompt is configuration, not a secret store and not an access control | Section 3, second paragraph, word for word |
| Improper output handling is the classic injection family arriving by a new route | Section 4, first paragraph |
| Model output inserted into a web page, a SQL query or a shell command without validation; an attacker who can influence the output can trigger cross-site scripting, SQL injection or command execution | Section 4, first paragraph |
| The fix is the old one: treat model output exactly as you would treat input from an anonymous user; encode it, and never pass it to an interpreter unchecked | Section 4, first paragraph |
| Sensitive information disclosure is the model revealing data it should not, such as personal data or details of other users | Section 4, third paragraph |
| The application gives the model access to data the current user is not entitled to see, and a well-phrased question brings it out (the lesson says "more often", against memorized training data; the script says "often") | Section 4, third paragraph |
| Filter outputs for patterns such as account numbers; keep sensitive data out of what the model can reach unless the user is entitled to it | Section 4, third paragraph |
| Retrieval-augmented generation, or RAG, finds documents relevant to a question and adds them to the context; documents are split into chunks and turned into embeddings, numeric vectors that capture meaning | Section 5, first paragraph |
| Five weaknesses: missing access control, cross-tenant leakage, poisoned content, embedding inversion, stale content | Section 5, the table (five rows; the count is the script's) |
| Retrieval ignores who is asking, so a junior user gets answers drawn from board papers; filter retrieval by the user's entitlements at query time | Section 5, the table, "Missing access control" |
| A shared vector store, where one customer sees another's content | Section 5, the table, "Cross-tenant leakage" |
| An attacker adds a document carrying false facts or injected instructions | Section 5, the table, "Poisoned content" |
| Text can sometimes be partly reconstructed from stored vectors | Section 5, the table, "Embedding inversion" |
| Deleted documents remain in the index and keep being cited | Section 5, the table, "Stale content" |
| The controls shown in the table's third column on screen | Section 5, the table, "Control", shortened |
| The most common RAG failure is not an attack at all: teams index a shared drive for convenience, and the assistant answers from files never meant to be found; retrieval makes existing over-sharing searchable; fix permissions at the source before indexing | Section 5, "Watch out" |
| Unbounded consumption is what happens when an application lets users drive unlimited inference; each request costs compute, and long inputs or long outputs cost more | Section 6, first paragraph |
| Attackers can degrade service for everyone, run up costs on a metered API, sometimes called denial of wallet, or send the large volume of queries that model extraction needs | Section 6, first paragraph |
| Controls are familiar: authentication, rate limits and quotas per user, caps on input and output length, timeouts, budget alerts (on screen also: anomaly detection) | Section 6, first paragraph |
| Set the limits, and check who receives the alerts | The fourth objective (`llm-threats.json`); section 7, step 5 |
| "Review one LLM application": list every input to the context, read the system prompt, follow the output, test retrieval permissions, check the limits | Section 7 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "Agentic AI security" | The course outline (`course.json`) |
