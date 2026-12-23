# Video script: The Vision assistant and the AI briefs

**Script, for approval.** CloudSignals: Cloud Posture & Compliance, lesson 5 of 6. Follows `content/video/aiva-trainer-guide.md` and the models in `deal-cycle/` (`02-discovery.md`, `05-buying-process.md`) and `selling-aivric/04-discovery-demo.md`. What is on screen, and when, is in `05-vision-assistant.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/cloudsignals/vision-assistant.html` |
| Target length | 6½ to 7 minutes (silent timing 6.48) |
| Spoken words | about 925 |
| Chapters | The Vision assistant · Two guardrails · Chat, Prompt Vault, Model Insights · Choosing the model · The AI briefs |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "AY-vrick", CISO: "see-so" (so "AI CISO" is heard as "A I see-so"), EU as letters (all set in `_course.json`). AI is left as written; the voice reads it as letters. CloudSignals, RiskOps, Prompt Vault, Model Insights and Harbor Group are read as written. "AI Signals Config" is written as the lesson writes it, with a space, and is read "A I Signals Config". "Plan of action and milestones" is said in full; "POA&M" is on screen only. The course title is written with "&", which the voice reads as "and". Numbers are written as words (two guardrails, four parts, a hundred symptoms, thirty-five minutes, five questions); on screen they are digits. This lesson adds no `say` entries. Not said: SOC 2, ROAR, GROC, AISignals as one word.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats: section 1 is split in two (the assistant, then its two guardrails). Left to the lesson: that scrubbed content does not "quietly turn your findings into personal data sitting in a third party's logs"; that a saved prompt spares each person "reinventing a worse version", and that the vault is "worth more than any single answer the assistant gives"; the description of the briefs as the tedious first pass a human would otherwise do; that the assistant and the briefs "give you back hours"; the five exercise steps in full; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one per paragraph: "What are my worst findings in the EU account?" with "Quicker asked than filtered" beneath it, then "Security data, in front of an AI model" with "Two guardrails make that safe". On the third paragraph they clear for the title card, "The Vision assistant and the AI briefs".

**AiVA.**
An analyst at Harbor Group, the company this course follows, needs one answer. What are my worst findings in the EU account? That is quicker asked than filtered.

But this is security data, in front of an AI model. Two guardrails make that safe to rely on.

This lesson covers the assistant, how it's configured, and the briefs it writes.

## 2. Introduction (0:26)

**On screen.** Label "Lesson 5 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: the two guardrails; the parts of the Vision workspace; choosing the model, and what stays constant; the AI briefs, used as drafts.

**AiVA.**
Welcome back to CloudSignals: Cloud Posture & Compliance. The last lesson covered compliance frameworks and TrustSignals. This one is about the Vision assistant and the AI briefs.

You'll learn the two guardrails that make the assistant safe to use, and the parts of the Vision workspace. Then how the model provider is chosen, and how to use the AI briefs as drafts.

## 3. Beat one: the Vision assistant (0:52)

**On screen.** Title: "The Vision assistant". Three columns, each appearing as AiVA reaches it: Ask (in plain language: posture, findings, compliance); Answers (from the data in your workspace); Find it (in the Command group, with Overview, in the sidebar). One line lands beneath, labelled "Remember": the assistant is a way into the data, not a replacement for reading it.

**AiVA.**
Start with the assistant itself. CloudSignals carries an in-app AI assistant, the Vision workspace, sometimes called the AI CISO.

You can ask it about your posture, your findings and your compliance, in plain language. And it answers from the data in your workspace.

You met it in lesson one's tour of the navigation. It sits in the Command group, with Overview.

Harbor Group's analysts use it to get oriented fast. Asking for the worst findings in one account is quicker than building the filter.

But hold on to one thing. It is a way into the data, not a replacement for reading it.

## 4. Beat two: two guardrails (1:35)

**On screen.** Title: "Two guardrails". The lesson's own figure, without its caption: your question, scoped to your permissions, scrubbed of personal data, sent to the configured model, returning a grounded answer. Four notes arrive beside it as AiVA makes each point: permission-scoped answers; not a back door around the role model; personal data scrubbed before the model; not a setting, but how it works.

**AiVA.**
Now the two guardrails. They are what make an AI assistant safe to put in front of security data at all.

First, its answers are permission-scoped. It only draws on what you are allowed to see, so it cannot leak across what your role hides.

So the assistant is not a back door around the role model. A user who cannot see a restricted account's findings in the interface cannot coax them out of the assistant either.

Second, personal data is scrubbed before anything leaves for the model. What reaches the model is about configuration and risk, not about people.

So a question about findings does not ship personal information to a third party.

And neither guardrail is a setting you have to remember to switch on. They are how the assistant works.

Knowing they are there is what lets you use it freely.

## 5. Beat three: Chat, Prompt Vault and Model Insights (2:35)

**On screen.** Title: "More than a chat box". Four cards, two by two, under the lesson's own headings, each appearing as AiVA names it: Chat (the conversation with your data); Prompt Vault (saved, reusable prompts, one click); Model Insights (how the assistant is used, how the model performs); AI Signals Config (behavior and connections are set up here). One line lands beneath: the vault becomes a shared library of how your team asks.

**AiVA.**
Next, the workspace. It is more than a chat box. It has four parts.

Chat is the conversation with your data. Ask about posture, findings and compliance, and get answers grounded in the workspace.

Prompt Vault holds saved, reusable prompts. The questions your team asks often are one click, rather than retyped each time.

Model Insights gives you visibility into how the assistant is being used, and how the model is performing. And AI Signals Config is where the assistant's behavior and connections are set up.

The Prompt Vault deserves a second look. A good question names the scope, asks for the right grouping, and avoids the vagueness that produces a vague answer.

When one person works out a question that reliably returns something useful, saving it means everyone else asks it just as well.

Over time, the vault becomes a shared library of how your team interrogates its own posture.

## 6. Beat four: choosing the model (3:38)

**On screen.** Title: "Choosing the model". Two panels. "You choose" fills on the left: the provider and the model; from the major hosted options; to match existing agreements and data preferences. "Whichever you pick" fills on the right: personal data is still scrubbed; it is still a model; a model can be confidently wrong. One line lands beneath: an answer is a lead to confirm in the findings.

**AiVA.**
Now, choosing the model. The assistant is not tied to one model provider.

Under its configuration, you choose which provider and model it uses, from the major hosted options. So the workspace can match an organization's existing agreements and data preferences.

One thing stays constant. The scrubbing of personal data happens regardless of the provider you pick.

So the choice is about capability and contracts, not about whether the basic protection applies.

And one caution. The assistant answers from your data, but it is still a model, and a model can be confidently wrong.

So treat an answer as a lead to confirm in the findings, not as a fact to quote in a report without checking.

## 7. Beat five: the AI briefs (4:27)

**On screen.** Title: "The AI briefs". Five rows, built top to bottom as AiVA reaches each: the AI Security Brief (executive insight, driver map, risk landscape, compliance posture, work queue); the AI Privacy Brief (the privacy angle); RiskOps Insights (the risk program); a POA&M draft (from a decision); and root-cause grouping (a hundred symptoms of one problem read as one problem).

**AiVA.**
Last, the AI briefs. The same AI that powers the assistant writes the briefs: longer, structured narratives you read, rather than ask for.

The AI Security Brief lays out posture in views such as an executive insight, a driver map, the risk landscape, compliance posture and a work queue.

There is an AI Privacy Brief for the privacy angle, and RiskOps Insights for the risk program.

The AI also helps draft a plan of action and milestones from a decision. And it groups findings by their root cause, so a hundred symptoms of one problem read as one problem.

As with any AI narrative on the platform, these are drafts to read and stand behind, not output to publish unseen.

A model's confident fluency can smooth over a gap, or overstate a trend.

So let the AI do the draft, and keep the judgement human. Read the brief against the findings it summarizes, correct what it got wrong, and only then put your name on it.

## 8. Recap (5:36)

**On screen.** "Three things to take with you", then three short lines: "Two guardrails, built in" · "You choose the model; scrubbing stays" · "A lead to confirm, a draft to stand behind".

**AiVA.**
Three things to take with you.

Two guardrails are built in. Answers are scoped to your permissions, and personal data is scrubbed before anything leaves for the model.

You choose the provider and the model. The scrubbing happens regardless.

And an answer is a lead to confirm in the findings. A brief is a draft to read and stand behind.

## 9. Handoff (6:02)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (use the assistant well), the knowledge check (5 questions). Final card: "Next lesson: Integrations, the API and the MCP server".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about thirty-five minutes in a demo or test workspace.

Ask and verify, save a prompt, check the model, read a brief and catch a mistake.

Then take the knowledge check: five questions on this lesson. The next lesson is Integrations, the API and the MCP server. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Harbor Group is the company this course follows | Lesson 1 (`what-cloudsignals-is.html`), section 1 |
| Harbor Group's analysts: "what are my worst findings in the EU account" is quicker asked than filtered; they use it to get oriented fast | Section 1, second paragraph |
| Two guardrails make that safe to rely on | Section 1, first paragraph |
| This lesson covers the assistant, how it is configured, and the AI-written briefs | Section 1, second paragraph |
| The last lesson is "Compliance frameworks and TrustSignals"; this one is "The Vision assistant and the AI briefs"; the next is "Integrations, the API and the MCP server" | The course outline (`course.json`), lessons 4, 5 and 6 |
| The four things the lesson covers | The lesson's objectives (`vision-assistant.json`) |
| CloudSignals carries an in-app AI assistant, the Vision workspace, sometimes called the AI CISO; you can ask it about your posture, your findings and your compliance in plain language, and it answers from the data in your workspace | Section 1, first paragraph |
| It sits in the Command group, with Overview, in the tour of the navigation | Lesson 1 (`what-cloudsignals-is.html`), section 4, "Command" |
| Asking for the worst findings in one account | Section 5, step 1 ("Ask the assistant for your worst findings in one account") |
| It is a way into the data, not a replacement for reading it | Section 1, second paragraph |
| The two guardrails are what make an AI assistant safe to put in front of security data at all | Section 1, third paragraph |
| Its answers are permission-scoped: it only draws on what you are allowed to see, so it cannot leak across what your role hides | Section 1, first paragraph; knowledge check 1 |
| The assistant is not a back door around the role model: a user who cannot see a restricted account's findings in the interface cannot coax them out of the assistant either | Section 1, third paragraph |
| Personal data is scrubbed before anything leaves for the model; the content that reaches the model is about configuration and risk, not about people | Section 1, first and third paragraphs |
| A question about findings does not ship personal information to a third party | Section 1, first paragraph |
| Neither guardrail is a setting you have to remember to switch on; they are how the assistant works; knowing they are there is what lets you use it freely | Section 1, third paragraph |
| The figure: your question, scope to your permissions, scrub personal data, configured model, grounded answer | Section 1, the figure (the lesson's only `<svg>`, index 0) |
| The Vision workspace is more than a chat box (four parts, counted from the lesson's four tiles) | Section 2, first line and the four tiles |
| Chat: the conversation with your data; ask about posture, findings and compliance, and get answers grounded in the workspace | Section 2, first tile |
| Prompt Vault: saved, reusable prompts, so the questions your team asks often are one click rather than retyped each time | Section 2, second tile; knowledge check 4 |
| Model Insights: visibility into how the assistant is being used and how the model is performing | Section 2, third tile |
| AI Signals Config: where the assistant's behavior and connections are set up | Section 2, fourth tile |
| The Prompt Vault deserves a second look; a good question names the scope, asks for the right grouping, and avoids the vagueness that produces a vague answer | Section 2, the paragraph after the tiles |
| When one person works out a question that reliably returns something useful, saving it means everyone else asks it just as well; over time the vault becomes a shared library of how your team interrogates its own posture | Section 2, the paragraph after the tiles |
| The assistant is not tied to one model provider; under its configuration you choose which provider and model it uses, from the major hosted options, so the workspace can match an organization's existing agreements and data preferences | Section 3, first paragraph |
| The scrubbing of personal data happens regardless of the provider you pick, so the choice is about capability and contracts, not about whether the basic protection applies | Section 3, first paragraph; knowledge check 2 |
| The assistant answers from your data, but it is still a model, and a model can be confidently wrong; treat an answer as a lead to confirm in the findings, not as a fact to quote in a report without checking | Section 3, "Watch out"; knowledge check 3 |
| The same AI that powers the assistant writes the briefs: longer, structured narratives you read rather than ask for | Section 4, first paragraph |
| The AI Security Brief lays out posture in views such as an executive insight, a driver map, the risk landscape, compliance posture and a work queue | Section 4, first paragraph |
| An AI Privacy Brief for the privacy angle, and RiskOps Insights for the risk program | Section 4, first paragraph |
| The AI also helps draft a Plan of Action and Milestones from a decision, and groups findings by their root cause so a hundred symptoms of one problem read as one problem | Section 4, first paragraph; knowledge check 5 |
| As with any AI narrative on the platform, these are drafts to read and stand behind, not output to publish unseen | Section 4, the line after the list |
| A model's confident fluency can smooth over a gap or overstate a trend | Section 4, last paragraph |
| Let the AI do the draft, and keep the judgement human; read the brief against the findings it summarizes, correct what it got wrong, and only then put your name on it | Section 4, last paragraph |
| About thirty-five minutes in a demo or test workspace: ask and verify, save a prompt, check the model, read a brief, catch a mistake | Section 5, first line and the five steps |
| The knowledge check has five questions (on screen: answers count toward the course certificate) | `vision-assistant.json` (five checks); the lesson page, under the knowledge check |
