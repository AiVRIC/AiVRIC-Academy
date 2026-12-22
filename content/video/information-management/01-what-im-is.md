# Video script: What information management is

**Script, for approval.** Information Management Fundamentals, lesson 1 of 7, the first video of the course. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-what-im-is.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/information-management/what-im-is.html` |
| Target length | About 6¾ minutes (6.71 in the silent timing check) |
| Spoken words | about 955 (957 by count) |
| Chapters | Information as an asset · Data, information and records · The information lifecycle · Why it fails · Who owns what |
| Bridge | None. This course names no product |

**Pronunciation.** AiVA: "AY-vuh", AiVRIC: "AY-vrick", ROT: "rot" and SaaS: "sass" (all set in `_course.json`). CIO and CDO are left as written; the voice reads them as letters. Big Venture Incorporated is read as written. The scenes file adds no `say` entries. Numbers are written as words: four questions, three words, six stages, the first three stages, the last two, all four, twenty twenty-one, eleven copies, two weeks; on screen they are digits ("11 copies", "one signed 2021 agreement", "2 weeks", "The first 3 stages", "The last 2"). Not said: "ISO 15489" (the standard's definition of a record is left to the written lesson, and to lesson 5), "IT", "CFO", "VP" and "CISO".

**Left to the written lesson.** The rest of what information is made of (designs, invoices, logs), and that an asset is looked after for as long as it is worth keeping and no longer; the full examples under value, cost and risk (meeting obligations, training and grounding AI systems, licences, migration effort, reconciling conflicting copies, failing to produce a record a regulator or court asks for); Big Venture's size (about 600 people), its web platform, its four distribution centers and warehouse management system, and the two other courses it appears in; that data is usually structured, and carries little meaning until it is put in context; a customer's account history as information; the board minutes and the delivery confirmation as records; "content", the umbrella term for unstructured information; the ISO 15489-1:2016 definition of a record, and that lesson 5 builds on it; the warning that a data engineer's "table retention setting" and a records manager's "retention period" should be the same decision; the security and privacy lens on the lifecycle from Data Security and Privacy Fundamentals; where information is born (an application, a document, a message or a scan), where it is shared (inside the organization and out to customers, suppliers and regulators) and where it is stored (a database, a document library, an email archive, a backup); that shadow repositories lack the owners and controls that approved ones have; the labels inside the figure and its two side notes (a legal hold pauses disposal; records are fixed once declared), which are on screen only; the rest of the lists under sprawl, ROT and shadow repositories (email attachments, collaboration sites, analytics extracts, duplicates, superseded versions, spreadsheets, team databases, unsanctioned cloud storage), and that applications often come with their own retention settings, or none; in the example, where the eleven copies were found (email, two file shares and the sales system), that three differed in their liability clause and that none was clearly the executed version; that tools help; the "At Big Venture" column of the roles table; that the executive sponsor chairs or sponsors governance, and that the custodian applies the technical rules; the chief data officer and the separate records function in legal, and that the governance forum is the subject of lesson 2; how information management overlaps with security and privacy; the two steps of "In practice" that the handoff leaves out (estimate the ROT; check the end of life); and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A finance team would never accept this" with the quoted sentence about the trucks beneath it, then "What information do we hold?" with "Which copy is the authoritative one?", then "Who may use it? When may it be deleted?". They clear for the title card: "What information management is".

**AiVA.**
A finance team would never accept this: "We're not sure how many trucks we own, or where they are."

Yet most organizations cannot say with confidence what information they hold, or which copy is the authoritative one.

Or who may use it, or when it may be deleted.

Those four questions run through this whole course.

## 2. Introduction (0:24)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for Information Management Fundamentals.

This course teaches information management as one working discipline, from the first inventory to the records that are defensibly destroyed.

In this lesson you'll learn why information is an asset, how data, information and records differ, how the lifecycle works, why it fails, and who owns what.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: information as an asset (0:59)

**On screen.** Title: "Information as an asset". Three columns, each appearing as AiVA names it, with the lesson's question and examples: Value, "What does it let us do?"; Cost, "What does it take to keep?"; Risk, "What could it cost us?". The lesson's definition of information management lands in a box beneath as AiVA gives it.

**AiVA.**
Start with information as an asset. Every organization runs on information: contracts, customer records, emails, chat threads, and the databases behind its products.

Most treat it as a by-product of work. Information management treats it as an asset: something with value, cost and risk, which someone owns.

Value: what does it let us do? Serve customers, make decisions, prove what happened.

Cost: what does it take to keep? Storage, backups, and staff time spent searching.

Risk: what could it cost us? Exposure in a breach, discovery in litigation, and wrong decisions made on bad data.

Here's the definition to keep. Information management is the discipline of governing information across its whole life.

So the organization knows what it holds, can find and trust it, uses it appropriately, keeps what it must, and disposes of the rest on purpose.

## 4. Beat two: data, information and records (1:56)

**On screen.** Title: "Data, information and records". Four rows, each appearing as AiVA reaches it: Data (facts in raw form), Information (context and meaning), Records (kept as evidence), each with the lesson's example, and, set apart in a different colour, "The test for a record" (purpose, not format).

**AiVA.**
Next, three words that most organizations use loosely: data, information and records. Each is managed in a different way.

Data is facts in raw form: a row in the shipments table, with a weight, a postal code and a timestamp.

Information is data given context and meaning, so people can act on it: the weekly report showing late deliveries by depot.

Records are information created or received in the course of business, and kept as evidence of what was done or decided: the signed customer contract, the approved invoice.

The test for a record is not its format but its purpose. A chat message in which a sales director agrees a price change with a customer is a record, even though it lives in a collaboration tool.

A draft contract circulated for comments is usually not. But the signed version is. Purpose, not format.

## 5. Beat three: the information lifecycle (2:56)

**On screen.** The lesson's own figure: six stages in a row, from "Create or capture" to "Dispose", each with the question it raises beneath it. It appears as AiVA says "six stages". Four short notes appear beside it as AiVA walks the stages and gives the warning: what good capture gives, approved repositories, the documented disposal decision, and "The first 3 stages: managed. The last 2: neglected".

**AiVA.**
Now the information lifecycle: one piece of information, six stages, and a question to ask at each.

Create or capture: give it a name, basic metadata and an owner at the start, when it is cheap. Use: are people acting on the authoritative version, or a stale copy?

Share: ideally under rules set in advance. Store: in a repository. Approved repositories have known owners and controls.

Retain: it is kept for a defined period, because the law, a contract or the business needs it.

Dispose: at the end of the period it is destroyed, transferred or kept permanently as archives, and the decision is documented.

Most organizations manage the first three stages reasonably well, and neglect the last two. Information that is never disposed of keeps its cost and risk forever.

## 6. Beat four: why it fails (3:51)

**On screen.** Title: "Why it fails: keep everything everywhere". Six cards in three columns, each appearing as AiVA names it: Sprawl, ROT, Shadow repositories, SaaS and collaboration sprawl, No owner, and, in a different colour, Big Venture's "11 copies" of one signed agreement. One line lands beneath as AiVA closes: "Not a technology problem at root: sprawl comes from the absence of decisions."

**AiVA.**
Next, why it fails. Storage is cheap and deleting feels risky, so the default is to keep everything everywhere.

That produces sprawl: the same information copied across file shares, email and personal drives, with no one sure which copy is current.

And ROT: redundant, obsolete and trivial information. It costs money to keep, and it's still searchable in a lawsuit or a breach.

Shadow repositories hold business information outside any governed system. And with SaaS and collaboration sprawl, every application and chat workspace becomes a new place where information is created.

Underneath all four, there is no owner: nobody accountable for deciding what the information is, who may use it and when it should go.

The examples in this course follow Big Venture Incorporated, a fictional freight-software company. When a customer's auditor asked for a signed twenty twenty-one agreement, legal found eleven copies.

It took two weeks to establish which one the customer had signed.

None of this is a technology problem at root. Sprawl comes from the absence of decisions.

## 7. Beat five: who owns what (5:02)

**On screen.** Title: "Who owns what: a shared discipline". A table with two columns, "Role" and "What it does". Its five rows appear one at a time as AiVA names them: Executive sponsor, Records manager, Data owner, Data steward, Custodian. One line lands beneath: "The roles can sit in different departments, but they need one governance forum."

**AiVA.**
Last, who owns what. Information management is a shared discipline. It fails when everyone assumes someone else is handling it.

The executive sponsor, a CIO or CDO, sets direction and funds the program. The records manager owns the records policy, the retention schedule, the legal hold process and disposition.

The information or data owner is a business leader accountable for an information domain: its definitions, access, quality and retention.

The data steward looks after definitions, quality and correct use day to day, on the owner's behalf. And the custodian runs the systems that hold the information.

Legal, privacy, security and internal audit each bring obligations and oversight.

These roles can sit in different departments, but they need one governance forum. Otherwise, two programs answer the same questions differently.

## 8. Recap (5:56)

**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "Information is an asset" · "A record is defined by purpose, not format" · "Sprawl comes from the absence of decisions".

**AiVA.**
Three things to take with you.

Information is an asset: something with value, cost and risk, which someone owns.

A record is defined by its purpose, not its format. It is evidence of what was done or decided.

And sprawl comes from the absence of decisions: no agreed repositories, no retention rules, no owner.

## 9. Handoff (6:19)

**On screen.** Three steps for the page beneath the player: work through the lesson; take stock of one team's information; take the knowledge check. Final card: "Next lesson: Data governance: decisions, owners and stewards".

**AiVA.**
Now it's your turn. Work through the lesson below, then take stock of one team's information. Pick one team you know well, list where its information lives, find its records, and name the owners.

Then take the knowledge check. The next lesson is Data governance: decisions, owners and stewards. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A finance team would never accept "we're not sure how many trucks we own or where they are"; yet most organizations cannot say with confidence what information they hold, which copy is the authoritative one, who may use it or when it may be deleted; those **four** questions run through this whole course | Section 1, second paragraph |
| The course teaches information management as one working discipline, from the first inventory to the records that are defensibly destroyed | The course outline (`course.json`), the lede, word for word |
| What the lesson covers: information as an asset; data, information and records; the lifecycle; why it fails; who owns what | Sections 1 to 5, by their headings; the lesson's summary in `course.json` |
| The full lesson has an exercise and a knowledge check | Section 6, "In practice"; the lesson's knowledge check (`what-im-is.json`) |
| Every organization runs on information: contracts, customer records, emails, chat threads and the databases behind its products; most treat it as a by-product of work; information management treats it as an asset: something with value, cost and risk, which someone owns | Section 1, first paragraph |
| Value, "What does it let us do?": serve customers, make decisions, prove what happened. Cost, "What does it take to keep?": storage, backups, staff time spent searching. Risk, "What could it cost us?": exposure in a breach, discovery in litigation, wrong decisions made on bad data | Section 1, the three tiles |
| The definition of information management, word for word, said in two sentences | Section 1, "Definition" |
| **Three** words are used loosely in most organizations, and each is managed in a different way | Section 2, first paragraph |
| Data is facts in raw form: a row in the shipments table with a weight, a postal code and a timestamp | Section 2, "Data" |
| Information is data given context and meaning so people can act on it: the weekly report showing late deliveries by depot | Section 2, "Information" |
| Records are information created or received in the course of business and kept as evidence of what was done or decided: the signed customer contract, the approved invoice | Section 2, "Records" |
| The test for a record is not its format but its purpose; a chat message in which a sales director agrees a price change with a customer is a record, even though it lives in a collaboration tool; a draft contract circulated for comments is usually not, but the signed version is | Section 2, the paragraph after the tiles; knowledge check, question 1 |
| One piece of information, **six** stages | Section 3, the figure's title |
| Create or capture: a name, basic metadata and an owner at the start, when it is cheap. Use: the authoritative version or a stale copy. Share: ideally under rules set in advance. Store: in a repository; approved repositories have known owners and controls. Retain: kept for a defined period because the law, a contract or the business needs it. Dispose: at the end of the period it is destroyed, transferred or kept permanently as archives, and the decision is documented | Section 3, the list |
| Most organizations manage the first **three** stages reasonably well and neglect the last **two**; information that is never disposed of keeps its cost and risk forever | Section 3, the paragraph under the figure; knowledge check, question 4 |
| Storage is cheap and deleting feels risky, so the default is to keep everything everywhere | Section 4, first paragraph |
| Sprawl: the same information copied across file shares, email and personal drives, with no one sure which copy is current | Section 4, "Sprawl" (the lesson says "email attachments") |
| ROT: redundant, obsolete and trivial information; it costs money to keep and is still searchable in a lawsuit or breach | Section 4, "ROT"; knowledge check, question 2 |
| Shadow repositories hold business information outside any governed system | Section 4, "Shadow repositories" (the lesson says "real business information") |
| SaaS and collaboration sprawl: every application and chat workspace becomes a new place where information is created | Section 4, "SaaS and collaboration sprawl" (the lesson says "every business application, chat workspace and meeting tool") |
| Underneath all **four**, there is no owner: nobody accountable for deciding what the information is, who may use it and when it should go | Section 4, "No owner" |
| The examples in this course follow Big Venture Incorporated, a fictional freight-software company | Section 1, the Big Venture paragraph |
| A customer's auditor asked for the signed version of a **2021** service agreement; legal found **eleven** copies; it took **two** weeks to establish which one the customer had signed | Section 4, "Example"; knowledge check, question 3 |
| None of this is a technology problem at root; sprawl comes from the absence of decisions: no agreed repositories, no retention rules, no owner | Section 4, last paragraph; knowledge check, question 3 |
| Information management is a shared discipline; it fails when everyone assumes someone else is handling it | Section 5, first paragraph |
| Executive sponsor (CIO or CDO): sets direction and funds the program. Records manager: owns the records policy, retention schedule, legal hold process and disposition. Information or data owner: a business leader accountable for an information domain: its definitions, access, quality and retention. Data steward: looks after definitions, quality and correct use day to day on the owner's behalf. Custodian: runs the systems that hold the information. Legal, privacy, security and internal audit each bring obligations and oversight | Section 5, the table, columns "Role" and "What it does" |
| The roles can sit in different departments, but they need one governance forum; otherwise two programs answer the same questions differently | Section 5, the paragraph after the table; knowledge check, question 5 |
| Recap: a record is evidence of what was done or decided, defined by its purpose and not its format | Section 2; knowledge check, question 1 |
| "Take stock of one team's information": pick one team you know well; list where its information lives; find its records; name the owners | Section 6, "In practice", steps 1, 2 and 4 |
| Next lesson: "Data governance: decisions, owners and stewards" | The course outline (`course.json`) |

No standard or law is named aloud. The only date said is 2021, the year of the service agreement in Big Venture's example; the only period said is the two weeks it took to establish which copy was signed.
