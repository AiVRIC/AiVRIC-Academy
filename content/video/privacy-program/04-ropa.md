# Video script: The record of processing: the hub of the program

**Script, for approval.** Building a Privacy Program: ISO/IEC 27701 and the PIMS, lesson 4 of 10. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `04-ropa.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/privacy-program/ropa.html` |
| Target length | About 6¾ minutes (6.75 in the silent timing check) |
| Spoken words | about 950 |
| Chapters | The hub, and what an entry holds · Interviews, then discovery · Registering AI use cases · Two forms, kept current · What reads from the record |
| Bridge | None. This course names no product |

**Pronunciation.** AiVA: "AY-vuh", AiVRIC: "AY-vrick", RoPA: "row-pa" and ISMS: "I S M S" (all set in `_course.json`). DPO, DPIA, AI and ID are left as written; the voice reads them as letters. Corvane is read as written. The scenes file adds no `say` entries. Numbers are written as words: six fields, six months, three things, five parts; on screen they are digits ("6 months", "5 steps"). March and November are the only dates said. Not said: the GDPR and its Article 30, ISO/IEC 27701 and Annex A, the standard's vocabulary (PII, PII principal, PII controller, PII processor), Corvane's entry numbers (PA-03, PA-11) and the citation form "RoPA v2.1, PA-03".

**Left to the written lesson.** That the record is a legal duty under Article 30 of the GDPR, with a different minimum for controllers and processors, and that the standard addresses it twice in Annex A; why to build it early, and what an auditor does when lists disagree; the test for a separate entry (the purpose, the people or the lawful basis differs); the rows of the field table that AiVA does not reach (who, whose data and what, transfers, protection) and the advice to confirm the legal minimum with counsel; the other program columns (the owner, the systems and whether each is inside the certification boundary, AI involvement, links to the risk register and any impact assessment); Corvane's entries PA-03 and PA-11 and the email delivery vendor they share; the interview script, the rest of the seed sources and of the discovery evidence, and the judgment call on granularity; the examples of processing nobody mentioned; holding AI use cases in the register or in a linked AI register reconciled on a schedule; that free-text fields count as inputs, that a vendor's model makes the vendor a recipient or sub-processor, and what the rota-suggestion feature reads; the pointers to the impact assessment lesson and the AI Governance Fundamentals course; the form of the live register, the version history, how other documents cite the versioned document, and that it is generated on a set cycle and after any major change; the triggers for a sub-processor change and for retirement, and the "last confirmed" date as an indicator; what each of the five readers takes from the record beyond the sentence AiVA gives; two of the five steps of "In practice"; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "March: marketing starts a free trial" with "A new analytics vendor" beneath it, then "The record of processing: reviewed once a year" with "It shows the vendor in November", then "What would have caught it in March?". They clear for the title card: "The record of processing: the hub of the program".

**AiVA.**
In March, marketing starts a free trial with a new analytics vendor.

Your record of processing is reviewed once a year. It doesn't show the vendor until November.

What would have caught it in March?

This lesson is about the record the rest of the program reads from.

## 2. Introduction (0:21)

**On screen.** Label "Lesson 4 of 10" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: entries for controller and processor activities; a record built from interviews and discovery; AI use cases, registered; a record kept current.

**AiVA.**
Welcome back. The last lesson covered context, scope and the controller or processor question. This one is about the record of processing, the hub of the program.

You'll draft entries for controller and processor activities, build the record from interviews and discovery, register AI use cases, and keep it current.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: why the record is the hub, and what an entry holds (0:48)

**On screen.** Title: "The record of processing: what an entry holds". Two panels. "What an entry holds" on the left, under "Every entry", fills as AiVA gives the definition: one purpose, and the role the organization plays; the people and data involved, and where the data goes; how long it is kept, how it is protected, a named owner. "A processor entry" on the right, under "By role", fills with what differs: the contract or instruction that authorizes it, the sub-processors engaged for the service, return or deletion at the end of the service. A last line joins the left panel for the entry ID. One line lands beneath: the unit is the processing activity, not a system.

**AiVA.**
Start with why the record is the hub. It's the one place that says what the organization actually does with personal data.

A record of processing, or RoPA, is a structured list of the organization's processing activities.

Each entry states one purpose, the role the organization plays, the people and data involved, where the data goes, how long it is kept and how it is protected, with a named owner.

The fields differ by role. A controller records the purpose and lawful basis. A processor records the contract or instruction that authorizes the processing.

A processor lists its sub-processors. And in place of a retention period, it records what happens at the end of the service: return or deletion.

Then add an entry ID that other documents cite. Columns like that turn a legal record into a hub.

And remember the unit: the processing activity, one purpose pursued for one set of people. It is not a system.

## 4. Beat two: building it (1:54)

**On screen.** Title: "Building it: interviews, then discovery". Five steps in a row, each appearing as AiVA reaches it: Seed, Interview, Corroborate, Reconcile, Attest, with a few of the lesson's words under each. One line lands beneath: an unrecorded activity cannot be risk-scored, searched or defended.

**AiVA.**
Next, building it. Interviews alone describe what people believe happens. Scans alone list systems with no purpose attached. Use both, in that order.

Seed the list from what exists: the scope statement, the ISMS asset inventory and the vendor list.

Interview each process owner with the same script. Then corroborate with discovery: evidence that does not depend on memory, such as the application catalog or payments to software vendors.

Reconcile. Every difference is a missing entry, a wrong entry, or processing that should stop. Log it as a finding with an owner.

Then the owner attests to the finished entry, and the DPO approves the record as a whole.

Discovery often finds processing nobody mentioned. Don't leave it out because it's embarrassing or due for cleanup.

An unrecorded activity cannot be risk-scored, searched for a rights request or defended.

## 5. Beat three: registering AI use cases (2:53)

**On screen.** Title: "Registering AI use cases". Six cards in a grid, the fields the lesson adds to an entry, each appearing as AiVA names it: What it does, Model source, Inputs, Training, Outputs, Human involvement, with a few of the lesson's words under each. One line lands beneath: the training field must name the authority.

**AiVA.**
Now, AI features and internal AI tools are processing activities, and they belong in the same record. A separate AI inventory with no link to it is a common gap.

A workable design adds six fields. What it does and for whom. The model source: built in-house, or supplied by a vendor. And the personal data in the inputs.

Then training: whether personal data is used to train or tune a model, whose data, and on what authority.

Then outputs: whether they describe, rank or affect individuals. And human involvement: who reviews an output before it takes effect.

Corvane, the company this course follows, has a rota-suggestion feature. Serving a suggestion is processing on the customer's instruction.

Training one shared model on every customer's shift history would be a new purpose that Corvane chose for itself.

So the training field must name the authority. And "none" is an answer the DPO needs to see before release, not after.

## 6. Beat four: two forms, and keeping it current (3:59)

**On screen.** Title: "Two forms, and keeping it current". Five rows, each appearing as AiVA reaches it: Live register (the working source), Versioned document (a dated export), Product change (trigger), Procurement (trigger) and Owner attestation (on a cycle).

**AiVA.**
Next, two forms. The record must be current, because rights searches and screening use it daily. And citable, because other documents need to point at something that does not move.

Keep a live register: the working source, edited when processing changes, with a change log.

And a versioned document: a dated export of the register, with a version number and the DPO's approval. Only the live register is edited.

An annual review alone will not keep it current. Tie updates to events the organization already controls.

At product change, the design review asks whether the change adds a purpose, a data category, a recipient or an AI component.

At procurement, no new vendor that touches personal data is approved without an entry ID.

And each owner confirms their entries on a cycle. Corvane chose every six months. That catches what slipped through, such as free trials.

Processing changes when work changes, so a calendar review always lags.

## 7. Beat five: what reads from the record (5:05)

**On screen.** Title: "What reads from the record". The lesson's own figure appears as AiVA names what feeds the record: owner interviews, discovery evidence and change events on the left, the record of processing in the centre, and on the right the five parts of the program that read from it. Four short notes appear beside it as AiVA reaches each: a system missing from the record is a system nobody searches; each privacy risk names its entry ID; the test of a hub is a trace; where the trail breaks, the documents have drifted.

**AiVA.**
Last, what reads from the record. Three things keep it true: owner interviews, discovery evidence and change events. And five parts of the program depend on it.

The scope statement's table of activities and roles should be the record's entries, summarized.

For a rights request, the role field says whether to answer or refer, and the systems field becomes the search schedule. A system missing from the record is a system nobody searches.

Every new or changed entry goes to DPIA screening. Each privacy risk names the entry ID it belongs to. And the transfer list and the retention schedule are views of the record's fields.

The test of a hub is a trace. Follow one entry's ID outward: the scope statement, at least one risk, a screening record and the search schedule.

Where the trail breaks, the documents have drifted.

## 8. Recap (6:03)

**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "The unit is the processing activity" · "Interviews, then discovery" · "Tie updates to events".

**AiVA.**
Three things to take with you.

The unit of the record is the processing activity, not the system.

Build it from interviews, then discovery, and record what you find.

And tie updates to events, not to an annual review alone. Then test the hub with a trace.

## 9. Handoff (6:24)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: Privacy risk: scoring harm to the individual".

**AiVA.**
Now it's your turn. Work through the lesson below, then build and trace one entry: interview the owner, check the entry against evidence, and trace its ID.

Then take the knowledge check. The next lesson is Privacy risk: scoring harm to the individual. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| The record is reviewed once a year; in **March** marketing starts using a new analytics vendor through a free trial, and the record does not show it until the review in **November** | Knowledge check, question 5 (`ropa.json`) |
| The last lesson was "Context, scope and the controller or processor question"; the next is "Privacy risk: scoring harm to the individual" | The course outline (`course.json`), lessons 3 and 5 |
| The four things the lesson covers | The lesson's objectives (`ropa.json`) |
| The record is the one place that says what the organization actually does with personal data | Section 1, first paragraph |
| The definition of a record of processing (RoPA), word for word, said in two paragraphs | Section 1, "Definition" |
| A controller entry records the purpose and, by good practice, the lawful basis; a processor entry records the contract or instruction that authorizes the processing | Section 2, the table, "Why" |
| A processor lists the sub-processors engaged for the service; where a controller records a retention period, a processor records what the contract says happens at the end of the service: return or deletion | Section 2, the table, "Where it goes" and "How long" |
| An entry ID that other documents cite is one of the program columns that turn a legal record into a hub | Section 2, the paragraph after the table |
| The unit is the processing activity: one purpose pursued for one set of people; it is not a system | Section 2, first paragraph; knowledge check, question 1 |
| Interviews alone describe what people believe happens; scans alone list systems with no purpose attached; use both, in that order | Section 3, first paragraph |
| Seed the list from what exists: the scope statement, the ISMS asset inventory and the vendor list | Section 3, step 1 |
| Interview each process owner with the same script; corroborate with discovery, evidence that does not depend on memory, such as the application catalog and payments to software vendors | Section 3, steps 2 and 3 |
| Reconcile: every difference is a missing entry, a wrong entry or processing that should stop; log it as a finding with an owner | Section 3, step 4 |
| The owner attests to the finished entry, and the DPO approves the record as a whole | Section 3, step 5 |
| Discovery often finds processing nobody mentioned; do not leave it out because it is embarrassing or due for cleanup; an unrecorded activity cannot be risk-scored, searched for a rights request or defended | Section 3, "Watch out"; knowledge check, question 2 |
| AI features and internal AI tools are processing activities and belong in the same record; a separate AI inventory with no link to the record is a common gap | Section 4, first paragraph |
| A workable design adds **six** fields: what it does and for whom; model source, built in-house or supplied by a vendor; personal data in the inputs; training, whether personal data is used to train or tune a model, whose data and on what authority; outputs, whether they describe, rank or affect individuals; human involvement, who reviews an output before it takes effect | Section 4, the list (six items) |
| Corvane's rota-suggestion feature: serving the suggestion is processing on the customer's instruction; using every customer's shift history to improve one shared model would be a new purpose that Corvane chose for itself; the training field must name the authority, and "none" is an answer the DPO needs to see before release, not after | Section 4, the paragraph after the list; knowledge check, question 3 |
| The record must be current, because rights searches and screening use it daily, and citable, because other documents need to point at it | Section 5, first paragraph |
| Live register: the working source, edited when processing changes, with a change log; versioned document: a dated export of the register with a version number and the DPO's approval; only the live register is edited | Section 5, the two tiles and the line after them; knowledge check, question 4 |
| An annual review alone will not keep it current; tie updates to events the organization already controls | Section 5, the paragraph before the list |
| Product change: a question in the design review asks whether the change adds a purpose, a data category, a recipient or an AI component; procurement: no new vendor that touches personal data is approved without an entry ID; each owner confirms their entries on a cycle, and Corvane chose every **six** months | Section 5, the list |
| Owner attestation catches what slipped through, such as free trials; processing changes when work changes, so a calendar review always lags | Knowledge check, question 5, its explanation |
| **Three** things keep the record true (owner interviews, discovery evidence, change events); **five** parts of the program depend on it | Section 6, the figure and its caption |
| The scope statement's table of activities and roles should be the record's entries, summarized | Section 6, "Scope and roles" |
| For a rights request the role field says whether to answer or refer, and the systems field becomes the search schedule; a system missing from the record is a system nobody searches | Section 6, "Rights searches" |
| Every new or changed entry is screened; each privacy risk names the entry ID it belongs to; the transfer list and the retention schedule are views of the record's fields | Section 6, "DPIA screening", "Risk register", "Transfers and retention" |
| The test of a hub is a trace: follow one entry's ID outward to the scope statement, at least one risk, a screening record and the search schedule; where the trail breaks, the documents have drifted | Section 6, last paragraph |
| "Build and trace one entry": interview the owner, check it against evidence, trace the ID; **five** steps (on screen) | Section 7, "In practice", steps 1, 2 and 4 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |

No standard or law is named aloud. The only dates said are March and November, both from knowledge check question 5.
