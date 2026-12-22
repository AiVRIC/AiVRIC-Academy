# Video script: Data governance: decisions, owners and stewards

**Script, for approval.** Information Management Fundamentals, lesson 2 of 7. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-governance.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/information-management/governance.html` |
| Target length | About 6¾ minutes (6.69 in the silent timing check) |
| Spoken words | about 950 (950 by count) |
| Chapters | Governance, not management · The operating model · Council, policies, decision rights · Owners, stewards and custodians · DAMA-DMBOK and the evidence |
| Bridge | None. This course names no product |

**Pronunciation.** DAMA-DMBOK: "dama D M bock" and RACI: "ray-see" (both set in `_course.json`); each is said once. CIO is left as written; the voice reads it as letters. Big Venture is read as written. The scenes file adds no `say` entries. Numbers are written as words: three domains, three broad shapes, at least one billed shipment, twelve months; on screen they are digits ("the last 12 months"). In the retention-period example the letters of the RACI table are said as words: accountable, responsible, consulted. Not said: "DAMA International" and the edition of the DAMA-DMBOK, "data mesh", "CFO", "VP" and "IT"; the owners' titles appear only inside the lesson's own figure.

**Left to the written lesson.** The parallel with security governance in the GRC Management course (direction, accountability and oversight); the other questions data governance answers (who may approve a new use of shipment data, what quality is good enough for invoicing, how long each type of information is kept and who signs off on disposal); the example of two departments with different revenue figures; that most organizations settle on a mix of the three shapes; the central data office, and what a hybrid's central office sets (policy, tooling and shared definitions); data mesh, and the shared layer of governance it still needs for definitions, interoperability, security and retention; in the figure, the owners' titles, the stewards' areas and the custodians in platform engineering and IT, which are on screen only; that Big Venture's council meets monthly, chaired by the CIO, with internal audit attending without a vote; the examples under each of the four documents, that the retention schedule is covered in lesson 5 and is often approved by legal and the council together, and that most organizations need far fewer documents than they think; the other four rows of the decision rights table, and the steward's and custodian's part in setting a retention period (both informed); the protection angle on these roles in the Data Security and Privacy course; that owners set quality expectations and rarely do the hands-on work; that a business steward answers "what does this field mean?"; that a technical steward is an engineer or analyst who maintains the technical metadata and lineage; the custodian's tasks (backups, access provisioning, retention settings and deletion jobs); writing stewardship into role descriptions and objectives; DAMA International, the second edition and its revised reissue; the table of eleven knowledge areas, with where this course covers each; that most programs start with the two or three areas causing the most pain; the fourth kind of measure, lifecycle (record series with an applied retention rule, and volume disposed of on schedule), and "time saved finding information" under outcome; the three steps of "In practice" that the handoff leaves out (collect the versions; consult and decide; publish and switch) and its other example terms (on-time delivery, headcount); and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Sales and finance report different counts" with "Of active customers, to the board" beneath it, then "What does “active customer” mean?" with "Which system holds the authoritative list?", then "Who decides, and by what rules?". They clear for the title card: "Data governance: decisions, owners and stewards".

**AiVA.**
Sales tells the board one count of active customers. Finance tells it another.

So what does "active customer" mean? And which system holds the authoritative list?

Someone has to decide. The question is who, and by what rules.

That's data governance, and it's this lesson.

## 2. Introduction (0:20)

**On screen.** Label "Lesson 2 of 7" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: how governance differs from management; choosing an operating model; a council, with decision rights; showing that governance is working.

**AiVA.**
Welcome back. The last lesson covered what information management is. This one is about data governance: decisions, owners and stewards.

You'll learn how governance differs from management, how to choose an operating model, how to set up a council with decision rights, and how to show that governance is working.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: what data governance is, and is not (0:47)

**On screen.** Two panels. "Data governance" on the left, under "Decides", fills as AiVA describes it: who makes which decisions, by what rules, how anyone knows the rules are being followed. "Data management" on the right, under "Does the work", fills with building pipelines, fixing records and running repositories. A fourth line joins the left panel: governance decides what the work should achieve, and holds people to account. One line lands beneath: the test of governance.

**AiVA.**
Start with what data governance is, and is not. It is the exercise of authority and control over how data and information are managed.

Who makes which decisions, by what rules, and how anyone knows the rules are being followed.

It is not the same as data management. Management does the work of building pipelines, fixing records and running repositories.

Governance decides what that work should achieve, and holds people to account for it.

Here's the definition to keep. Data governance is the system of decision rights, policies, roles and oversight that determines how an organization's data and information are defined, used, protected, kept and disposed of.

One warning. A governance program that produces policies but changes no decisions is theatre.

The test of governance is whether a contested question gets settled by a named person, through a known process.

## 4. Beat two: choosing an operating model (1:45)

**On screen.** The lesson's own figure: Big Venture's operating model, with the executive sponsor at the top, the data governance council and the governance office beneath, and three domains at the bottom, each with an owner and stewards. It appears as AiVA introduces it. Four short notes appear beside it as AiVA names the three shapes and gives the warning: hybrid, centralized, federated, and "Decentralize the work, and the need for common rules rises".

**AiVA.**
Next, the operating model. It describes where decisions are made, and where the work is done. Here is the one at Big Venture, the company this course follows.

The CIO is the executive sponsor. A data governance council sets policy, approves standards and settles disputes, and a governance office runs the program.

Below sit three domains: operations, finance and customer. Each has an owner and stewards. Policy and standards go down. Escalation comes up.

That's a hybrid: central rules, local ownership. It's the most common result, and one of three broad shapes.

Centralized means one team decides and does: consistent and quick to start, but distant from the business and easily overloaded.

Federated means domains decide within shared rules: close to the work, but it needs strong coordination to avoid drift.

And decentralizing the work does not remove the need for common rules. It raises it.

## 5. Beat three: the council, policies and decision rights (2:46)

**On screen.** Title: "The council, and what it approves". Five steps in a row, each appearing as AiVA names it: The council, Policy, Standards, Retention schedule, Procedures. One line lands beneath when AiVA reaches decision rights: "Decision rights: a short RACI settles who gets to decide."

**AiVA.**
Now the council, policies and decision rights. Most programs anchor on a data governance council, with a sponsor in the chair.

Its members are the data owners for each major domain, the records manager, and representatives from legal, privacy, security and enterprise architecture.

Like any steering committee, it needs a charter that sets its purpose, membership, quorum, decision rights and escalation route.

The council approves a small set of documents. An information management policy: principles and accountability. Standards: specific, testable rules.

The retention schedule: the approved periods for each record class. And procedures, owned by the teams that do the work. Keep the hierarchy short.

Decision rights turn the policy into action. Take setting a retention period: the council is accountable, the records manager is responsible, and the data owner is consulted.

A short RACI for recurring decisions prevents the most common argument, which is about who gets to decide.

## 6. Beat four: owners, stewards and custodians (3:49)

**On screen.** Title: "Owners, stewards and custodians". Four cards in two columns, each appearing as AiVA names it: Data owner, Business steward, Technical steward, Custodian. One line lands beneath as AiVA tells Big Venture's example: the definition of an active customer.

**AiVA.**
Next, owners, stewards and custodians. These roles are where governance meets daily work.

The data owner is a senior business leader accountable for a domain. Owners approve definitions, access and new uses, and sign off retention and disposition.

A business steward is a subject-matter expert who maintains definitions in the glossary, writes quality rules and triages issues.

A technical steward knows how the data is stored, moved and transformed. And the custodian operates the system, as the owner directs.

Now back to those two counts of active customers. At Big Venture, the council asked the customer domain owner to decide.

The steward drafted a definition: an account with at least one billed shipment in the last twelve months. Finance and sales were consulted, the owner approved it, and both reports switched to it the following quarter.

Stewardship is usually part of an existing job. Give stewards time for it, because unrecognized stewardship quietly stops.

## 7. Beat five: the DAMA-DMBOK wheel, and showing governance works (4:53)

**On screen.** Title: "A map of the field, and the evidence". Four rows, each appearing as AiVA reaches it: DAMA-DMBOK (the map of the field), set apart, then Coverage, Activity and Outcome, each with the lesson's measures. Two labels land beneath as AiVA gives the reporting rhythm: "To the council: every month" and "To the executive sponsor: every quarter".

**AiVA.**
Last, a map of the field, and the evidence. The DAMA-DMBOK, the Data Management Body of Knowledge, is the most widely used map. It places data governance at the center of a wheel of knowledge areas.

Use the wheel as a checklist of what governance must eventually cover, not as a sequence to implement.

Governance competes for executive attention, so it needs evidence. Good measures show coverage, activity and outcome.

Coverage: the share of critical data elements with an owner, a steward and an approved definition.

Activity: issues raised and resolved, decisions made by the council, and the average time to settle a definition dispute.

Outcome: quality scores on critical data, and reports reconciled without manual adjustment.

Report a handful of these to the council every month, and to the executive sponsor every quarter, with the decisions you need from them.

## 8. Recap (5:53)

**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "Governance decides; management does the work" · "The test: a named person, a known process" · "The owner holds the authority".

**AiVA.**
Three things to take with you.

Management does the work. Governance decides what that work should achieve, and holds people to account for it.

The test of governance is whether a contested question gets settled by a named person, through a known process.

And the owner holds the authority. A steward does the drafting, and the decision is recorded and published.

## 9. Handoff (6:19)

**On screen.** Three steps for the page beneath the player: work through the lesson; settle one contested definition; take the knowledge check. Final card: "Next lesson: Knowing what you hold".

**AiVA.**
Now it's your turn. Work through the lesson below, then settle one contested definition. Choose a term that two teams report differently, find the owner, and draft one definition with a steward.

Then take the knowledge check. The next lesson is Knowing what you hold. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Sales and finance report different counts of active customers to the board | Section 4, "Example"; knowledge check, question 1 (the cold open tells it without naming Big Venture; beat four names it) |
| What does "active customer" mean, and which system holds the authoritative list? | Section 1, the list of questions, first item |
| Who decides, and by what rules | Section 1, first paragraph ("who makes which decisions, by what rules") |
| The last lesson covered what information management is; this lesson's title | The course outline (`course.json`) |
| What the lesson covers: how governance differs from management; choosing an operating model; a council with decision rights; showing that governance is working | The lesson's objectives (`governance.json`); sections 1, 2, 3 and 6, by their headings |
| Data governance is the exercise of authority and control over how data and information are managed: who makes which decisions, by what rules, and how anyone knows the rules are being followed | Section 1, first paragraph |
| It is not the same as data management; management does the work of building pipelines, fixing records and running repositories; governance decides what that work should achieve and holds people to account for it | Section 1, first paragraph |
| The definition of data governance, word for word | Section 1, "Definition" |
| A governance program that produces policies but changes no decisions is theatre; the test of governance is whether a contested question gets settled by a named person through a known process | Section 1, "Watch out"; knowledge check, question 3 |
| The operating model describes where decisions are made and where the work is done; there are **three** broad shapes | Section 2, first paragraph |
| At Big Venture: the CIO is the executive sponsor; a data governance council sets policy, approves standards and settles disputes; a governance office runs the program; **three** domains (operations, finance, customer), each with an owner and stewards; policy and standards down, escalation up | Section 2, the figure |
| Big Venture's model is a hybrid | Section 2: the lesson does not put the word "hybrid" on the figure. The figure's caption ("a small central office and council set shared rules; domain owners and stewards make most decisions close to the work") matches the Hybrid tile ("a small central office sets policy, tooling and shared definitions, while domain owners and stewards make day-to-day decisions") |
| Hybrid: central rules, local ownership; the most common result | Section 2, "Hybrid" |
| Centralized: one team decides and does; consistent and quick to start, but distant from the business and easily overloaded | Section 2, "Centralized" |
| Federated: domains decide within shared rules; close to the work, but needs strong coordination to avoid drift | Section 2, "Federated" |
| Decentralizing the work does not remove the need for common rules; it raises it | Section 2, the paragraph after the tiles; knowledge check, question 2 |
| Most programs anchor on a data governance council, with a sponsor in the chair; its members are the data owners for each major domain, the records manager, and representatives from legal, privacy, security and enterprise architecture | Section 3, first paragraph |
| Like any steering committee, it needs a charter that sets its purpose, membership, quorum, decision rights and escalation route | Section 3, first paragraph |
| The council approves a small set of documents; keep the hierarchy short | Section 3, second paragraph |
| Information management policy: principles and accountability. Standards: specific, testable rules. Retention schedule: the approved periods for each record class. Procedures: owned by the teams that do the work | Section 3, the four tiles |
| Decision rights turn the policy into action; a short RACI for recurring decisions prevents the most common argument, which is about who gets to decide | Section 3, the paragraph before the table (the lesson says "recurring information decisions") |
| Setting a retention period: the council is accountable, the records manager is responsible, the data owner is consulted | Section 3, the table, row "Set a retention period" (A, R and C) |
| These roles are where governance meets daily work | Section 4, first paragraph |
| Data owner: a senior business leader accountable for a domain; approves definitions, access and new uses, and signs off retention and disposition | Section 4, "Data owner" |
| Business steward: a subject-matter expert who maintains definitions in the glossary, writes quality rules and triages issues | Section 4, "Business steward" |
| Technical steward: knows how the data is stored, moved and transformed | Section 4, "Technical steward" |
| Custodian: operates the system, as the owner directs | Section 4, "Custodian" |
| At Big Venture, the council asked the customer domain owner to decide; the steward drafted a definition (an account with at least one billed shipment in the last **twelve** months); finance and sales were consulted, the owner approved it, and both reports switched to it the following quarter | Section 4, "Example" |
| Stewardship is usually part of an existing job; give stewards time for it; unrecognized stewardship quietly stops | Section 4, last paragraph |
| The DAMA-DMBOK, the Data Management Body of Knowledge, is the most widely used map of the field; it places data governance at the center of a wheel of knowledge areas | Section 5, first paragraph; knowledge check, question 4 |
| Use the wheel as a checklist of what governance must eventually cover, not as a sequence to implement | Section 5, last paragraph |
| Governance competes for executive attention, so it needs evidence; good measures show coverage, activity and outcome | Section 6, first paragraph |
| Coverage: the share of critical data elements with an owner, a steward and an approved definition. Activity: issues raised and resolved, decisions made by the council, average time to settle a definition dispute. Outcome: quality scores on critical data, reports reconciled without manual adjustment | Section 6, the list, first three items; knowledge check, question 5 |
| Report a handful of these to the council every month and to the executive sponsor every quarter, with the decisions you need from them | Section 6, last paragraph |
| Recap: the owner holds the authority, a steward does the drafting, and the decision is recorded and published | Knowledge check, question 1, the explanation |
| "Settle one contested definition": choose a term that two teams report differently; find the owner; draft one definition with a steward | Section 7, "In practice", the opening line and steps 2 and 3 |
| Next lesson: "Knowing what you hold" | The course outline (`course.json`) |

The only framework named aloud is the DAMA-DMBOK; no standard or law is named. No dates are said. The only periods said are the twelve months in Big Venture's definition of an active customer, and the reporting rhythm: every month to the council, every quarter to the executive sponsor.
