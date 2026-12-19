# Video script: AI inventory, intake and risk classification

**Script, for approval.** AI Governance Fundamentals, lesson 4 of 7. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `04-inventory.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/ai-governance/inventory.html` |
| Target length | 6 to 6½ minutes |
| Spoken words | about 930 |
| Chapters | The AI system register · What gets missed · Discovery sources · Intake and triage · Risk and impact assessments |
| Bridge | None. This course names no product |

**Pronunciation.** ISO/IEC 42001: "ISO forty-two thousand and one". EU: "E U". Both are set in the course file, and this lesson adds no `say` entries of its own. "AI" is left as written; the voice reads it as two letters. All numbers are written as words. Not said: ISO/IEC 23894 and ISO/IEC 42005 (the screen does not show them either), GDPR and Colorado's AI Act (AiVA says "several laws"), DNS (on screen only; AiVA says "proxy and single sign-on logs"), API, HR, CRM and IT (AiVA says "software you already license" and "the AI tools teams bought for themselves").

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark. Three large lines arrive one at a time: the auditor's first question ("Show me the list."), what you have to show for it (eleven systems, from a survey), then the second question ("How do you know it is complete?"). They clear for the lesson title. No title first.

**AiVA.**
"Show me the list." That's the first question in any AI audit.

You have one. Your survey came back with eleven systems.

Then the second question. "How do you know it is complete?"

If you can't answer that yet, this lesson is for you.

## 2. Introduction (0:19)

**On screen.** Label "Lesson 4 of 7" and the lesson title. Then the four things the lesson covers, one line each, as AiVA names them.

**AiVA.**
Welcome back. Last time, you set up a policy and a committee. Now they need to know what they're governing.

In this lesson you'll build an AI system register, find the AI you already have, triage each new use by risk, and tell a risk assessment from an impact assessment.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: why the inventory comes first (0:46)

**On screen.** A two-column table, "Field" and "Why it is needed", in the wording of the lesson's own table. Five rows build top to bottom as AiVA names each field: intended purpose, system owner and technical lead, data used, affected people and decisions, risk tier and regulatory classification. One line lands beneath: never drop purpose, owner, data, affected people.

**AiVA.**
Start with the reason. An organization cannot govern AI it does not know it has. Every framework in this course expects an inventory.

That inventory is the AI system register: the authoritative, maintained list of the AI systems an organization develops, buys or uses, with an owner, a purpose, a risk classification and a status for each.

Now the fields. First, the intended purpose, because risk follows purpose. The same model is low risk drafting marketing copy, and high risk screening job applicants.

Then a system owner and a technical lead: someone to answer for it, and someone who knows how it works.

The data used, and whether it includes personal data.

The affected people, and whether the outputs feed decisions about individuals.

And a risk tier. It drives which controls, assessments and approvals apply.

The lesson's table has the rest. Drop nothing that tells you purpose, owner, data or affected people.

## 4. Beat two: the AI that gets missed (1:50)

**On screen.** "Your register" in the middle of the frame, with "Built only from what teams volunteer" beneath it. Four kinds of AI arrive from the corners and point at it, each as it is named: Shadow AI, Embedded AI, Third-party AI in services, Legacy models, each with a few words from the lesson. The closing line lands beneath: "Misses most of the picture".

**AiVA.**
Now, back to that survey. Some kinds of AI are routinely missed.

Shadow AI: tools staff adopt without approval. Public chatbots, browser extensions, transcription bots in meetings.

Embedded AI: features switched on inside software you already license. Often added in an update, with no new contract.

Third-party AI in services: a supplier uses AI to deliver a service to you. It never touches your systems, but affects your customers or staff.

And legacy models: older models in finance, pricing and fraud that predate the AI program, but fall within its scope.

Don't build your register only from what teams volunteer. It will miss most of the picture.

## 5. Beat three: discovery sources (2:35)

**On screen.** Five cards, the lesson's five discovery sources, each appearing as it is named: network and identity data, procurement and expenses, vendor questionnaires, surveys and interviews, code and data platforms. One line lands beneath with Larkspur Mutual's numbers: eleven systems by survey, more than forty added.

**AiVA.**
So how do you find the rest? Discovery combines several sources, because each sees only part of the picture.

Network and identity data. Proxy and single sign-on logs show traffic to known AI services.

Procurement and expenses. Purchase orders and card spend show the AI tools teams bought for themselves.

Vendor questionnaires. Ask existing vendors whether their products use AI, which models, and whether it can be switched off.

Surveys and interviews. Make it easy to declare existing use without penalty, or nobody will.

And code and data platforms. Repositories and notebooks show models in development and production.

Larkspur Mutual, the fictional insurer in this course, also started with a survey: eleven systems. A month of proxy logs, expense data and vendor questions added more than forty.

One was a meeting transcription bot, recording calls with customers. Another was a fraud-scoring feature its claims platform vendor had turned on by default.

## 6. Beat four: intake and triage (3:38)

**On screen.** The lesson's own figure: a request enters an intake form, triage sorts it down one of four routes (prohibited, high-risk, limited, minimal), and the approved routes end in the register. Four short notes appear beside it as AiVA reaches the screening questions, the two groups of answers, and the design goal.

**AiVA.**
Discovery finds what already exists. Intake keeps the register current, by catching each new use before it goes live.

A request enters a short intake form. Then triage sorts it, using a short set of yes-or-no screening questions that anyone can answer.

Does it fall into a prohibited practice, under law or your policy? Then it stops.

Does it make or materially shape decisions about individuals? Is it a safety component? Can it take actions in other systems without a person approving each one? A yes usually routes to the high-risk path: full assessment and committee approval.

Does it process personal or confidential data, or interact directly with customers or the public? A yes usually means at least a standard review.

The design goal is proportion. A low-risk use should clear intake in days. If every request takes months, teams will route around the process, and the register falls behind again.

## 7. Beat five: risk and impact assessments (4:41)

**On screen.** Two panels. "AI risk assessment" fills on the left as AiVA describes it: risks to the organization, normal risk scales, treatment decisions. "AI impact assessment" fills on the right: looks outward, consequences for people, required by ISO/IEC 42001, and the EU AI Act's fundamental rights impact assessment. One line lands beneath: every assessment has a review date, tied to the register.

**AiVA.**
Higher-risk uses then get assessed. Two kinds of assessment look at a system from different directions, and mature programs do both.

An AI risk assessment looks at risks to the organization and its objectives: legal, financial, operational, reputational and security. It uses your normal risk scales, and ends in treatment decisions.

An AI impact assessment looks outward, at potential consequences for individuals, groups and society: discrimination, loss of access to services, privacy, safety and rights. ISO/IEC 42001 requires one.

Several laws require specific assessments. Under the EU AI Act, certain deployers must carry out a fundamental rights impact assessment before deploying a high-risk system. That includes those using AI for life and health insurance pricing.

So build one assessment template, with sections you switch on as each obligation applies.

And put a review date on every assessment, tied to the register, so a change to the system triggers a fresh look.

## 8. Recap (5:45)

**On screen.** "Three things to take with you", then three short lines: "Keep an AI system register" · "Combine discovery sources" · "Size the review to the risk".

**AiVA.**
Three things to take with you.

You can't govern AI you don't know you have. Keep a register, with an owner, a purpose, a risk classification and a status for each.

Don't rely on a survey alone. Combine several discovery sources.

And size the review to the risk. Triage each new use, and assess the higher-risk ones from both directions.

## 9. Handoff (6:11)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: Managing risk across the AI lifecycle".

**AiVA.**
Now it's your turn. Work through the lesson below, then build a first register. Run three discovery sources, question five vendors, and draft your six screening questions.

Then take the knowledge check. The next lesson is Managing risk across the AI lifecycle. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| The first question in any AI audit is "show me the list"; the second is "how do you know it is complete?" | Section 1, first paragraph |
| A first register built from a survey, listing eleven systems | Section 2, "Example" (Larkspur Mutual's first register) |
| The last lesson set up a policy and a committee | The course outline (`course.json`), lesson 3 |
| The four things the lesson covers | The lesson's objectives (`inventory.json`) |
| An organization cannot govern AI it does not know it has; every framework in this course expects an inventory | Section 1, first paragraph |
| The AI system register, word for word: the authoritative, maintained list of the AI systems an organization develops, buys or uses, with an owner, a purpose, a risk classification and a status for each | Section 1, "Definition" |
| Intended purpose: risk follows purpose; the same model is low risk drafting marketing copy and high risk screening job applicants | Section 1, the table, row 1 |
| System owner and technical lead: someone to answer for it and someone who knows how it works | Section 1, the table, row 2 |
| Data used, and whether it includes personal data | Section 1, the table, row 5 |
| Affected people, and whether the outputs feed decisions about individuals | Section 1, the table, row 6 |
| Risk tier: drives which controls, assessments and approvals apply | Section 1, the table, row 7 |
| The lesson's table has more fields; drop nothing that tells you purpose, owner, data or affected people | Section 1, the table (nine rows); section 5, step 1 |
| Kinds of AI that are routinely missed: shadow AI, embedded AI, third-party AI in services, legacy models. The script gives no count, because the lesson's sentence says "three categories" and then shows four tiles | Section 2, first paragraph and the four tiles |
| Shadow AI: tools staff adopt without approval; public chatbots, browser extensions, transcription bots in meetings | Section 2, tile 1 |
| Embedded AI: features switched on inside software the organization already licenses; often added in an update, with no new contract | Section 2, tile 2 |
| Third-party AI in services: a supplier uses AI to deliver a service to you; it never touches your systems but affects your customers or staff | Section 2, tile 3 |
| Legacy models: older models in finance, pricing and fraud that predate the AI program but fall within its scope | Section 2, tile 4 |
| A register built only from what teams volunteer will miss most of the picture | Section 2, first paragraph |
| Discovery combines several sources, because each sees only part of the picture | Section 2 |
| Network and identity data: proxy and single sign-on logs show traffic to known AI services | Section 2, the list, item 1 |
| Procurement and expenses: purchase orders and card spend show AI tools bought outside central IT (said as "the AI tools teams bought for themselves") | Section 2, the list, item 2 |
| Vendor questionnaires: whether their products use AI, which models, and whether it can be switched off | Section 2, the list, item 3 |
| Surveys and interviews: make it easy to declare existing use without penalty, or nobody will | Section 2, the list, item 4 |
| Code and data platforms: repositories and notebooks show models in development and production | Section 2, the list, item 5 |
| Larkspur Mutual, the fictional insurer in this course | Lesson 3 (`organizing.html`, "Example") calls it "the fictional insurer used in this course"; this lesson uses it in section 2 |
| Larkspur's first register, built from a survey, listed eleven systems; a month of proxy logs, expense data and vendor questions added more than forty | Section 2, "Example" |
| A meeting transcription bot recording calls with customers; a fraud-scoring feature its claims platform vendor had turned on by default | Section 2, "Example" |
| Discovery finds what already exists; intake keeps the register current by catching each new use before it goes live | Section 3, first paragraph |
| A request enters a short intake form; triage sorts it into four routes, and the approved routes end in the register | Section 3, the figure and its description |
| Triage is a short set of yes-or-no screening questions that anyone can answer | Section 3 |
| The screening questions: a prohibited practice under law or policy; decisions about individuals; a safety component; actions in other systems without a person approving each one; personal or confidential data; direct interaction with customers or the public | Section 3, the checklist |
| A prohibited use is stopped | Section 3, the figure ("Prohibited: stop") |
| A yes to the decision, safety or action questions usually routes to the high-risk path; a yes on data or public interaction usually means at least a standard review | Section 3, last paragraph |
| The high-risk path: full assessment and committee approval | Section 3, the figure |
| The design goal is proportion; a low-risk use should clear intake in days; if every request takes months, teams will route around the process and the register will fall behind again | Section 3, first paragraph |
| Two kinds of assessment look at a system from different directions, and mature programs do both for higher-risk uses | Section 4, first paragraph |
| AI risk assessment: risks to the organization and its objectives (legal, financial, operational, reputational and security); the organization's normal risk scales; ends in treatment decisions | Section 4, tile 1 |
| AI impact assessment: looks outward, at potential consequences for individuals, groups and society (discrimination, loss of access to services, privacy, safety and rights); ISO/IEC 42001 requires one | Section 4, tile 2 |
| Several laws require specific assessments; under the EU AI Act, certain deployers, including those using AI for life and health insurance pricing, must carry out a fundamental rights impact assessment before deploying a high-risk system | Section 4 |
| One assessment template with sections that can be switched on as each obligation applies | Section 4 |
| A review date on every assessment, tied to the register, so a change to the system triggers a fresh look | Section 4, "Watch out" |
| "Build a first register": run three discovery sources, question five vendors, write your six screening questions | Section 5 (`id="practice"`), steps 2, 3 and 4 |
| Next lesson: "Managing risk across the AI lifecycle" | The course outline (`course.json`) |
