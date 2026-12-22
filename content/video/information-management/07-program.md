# Video script: Running the program, AI included

**Script, for approval.** Information Management Fundamentals, lesson 7 of 7, the last of the course. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `07-program.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/information-management/program.html` |
| Target length | About 6¾ minutes (6.71 in the silent timing check) |
| Spoken words | about 955 |
| Chapters | Knowing where you start: maturity · Metrics and a roadmap · Managing information for AI · Migration and decommissioning · Being ready for audit |
| Bridge | None. This course names no product |

**Pronunciation.** ARMA: "arma" and ROT: "rot" (both set in `_course.json`). HR and AI are left as written; the voice reads them as letters. Big Venture is read as written. The scenes file adds no `say` entries. Numbers are written as words: five levels, level two, level three, level four, a two-year target, six months, twelve months, two legacy systems, four questions, six areas, two years, three moves, seven lessons, eighty percent; on screen they are digits ("level 2", "First 6 months", "2 legacy systems", "6 areas scored", "3 moves per horizon"), except in titles and in the lesson's own figure. Not said: the Generally Accepted Recordkeeping Principles, DAMA-DMBOK, ISO 8000, the EU AI Act, ISO/IEC 42001, ISO/IEC 27001 and SOC 2.

**Left to the written lesson.** That ARMA's model is built on the Generally Accepted Recordkeeping Principles from lesson 5, and that other models, including those based on DAMA-DMBOK and the ISO 8000 data quality maturity assessment, follow a similar shape; the one-line description of each level, which is in the figure; that level 3 across the board, and level 4 where risk is highest, is a realistic multi-year goal; the six areas by name (governance, inventory, classification, records and retention, quality, disposition), which AiVA only counts; the rest of the roadmap table (the big-bucket schedule approved; the legal hold process tested; the glossary and catalog for critical data) and its other measures (the schedule approved and published; holds acknowledged on time; volume disposed of on schedule; critical elements with definitions and monitored rules); the example of risk reduced (volume of expired personal data destroyed), and the pointer to GRC Management on reporting to leadership; that AI systems create new kinds of information that need managing, and the pointer to AI Governance Fundamentals; what to record for provenance (source, licence or legal basis, date, owner and any transformations), with the lineage practice of lesson 3; the readiness list (classified, of known quality, deduplicated, current, free of expired records and representative of the population it will serve); that prompts and responses may be needed to investigate an incident or answer a regulator; the other examples of AI-generated records (a customer reply, a meeting transcript); the EU AI Act and ISO/IEC 42001, and what both assume; in Big Venture's example, that the assistant was to answer staff questions from the shared drives, and that its prompt logs were set to the same period as other customer service records; what a migration done badly leaves behind (years of ROT in the new system, and the old one left running "just in case", with licence costs and unpatched servers); using the register and the schedule for the inventory; validating counts and samples after the move; the forms read-only access can take (an archive platform, or a read-only export with its context); owner sign-off and sanitized media as decommissioning evidence; that external auditors examine information management in ISO/IEC 27001 and SOC 2 work; the rest of the evidence list (minutes showing decisions; evidence that the register is updated through change and procurement; samples showing labels applied; the schedule's sources and the date of its last review; hold notices, acknowledgements and release records); three of the six steps of "In practice" (add one AI action, name one system to retire, choose four measures in business terms), of which only the four measures are on screen; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)
**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "The records team rates itself Proactive" with "Big Venture: because a retention schedule exists" beneath it, then "Not applied in email, chat or the main platform" with "What auditors find", then "What is a fairer rating?". They clear for the title card: "Running the program, AI included".

**AiVA.**
At Big Venture, the company this course follows, the records team rates itself at the proactive level, because a retention schedule exists.

Then auditors find the schedule is not applied in email, chat or the main platform.

So what is a fairer rating?

That's where this lesson starts.

## 2. Introduction (0:21)
**On screen.** Label "Lesson 7 of 7" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: maturity, area by area, with evidence; a roadmap, and measures leadership can act on; managing information for AI systems; migration, decommissioning and audit evidence.

**AiVA.**
Welcome back to the last lesson of Information Management Fundamentals. Lesson six covered data quality and master data. This one is about running the program, AI included.

You'll assess maturity area by area, build a roadmap and measures that leadership can act on, manage information for AI systems, and plan migrations, decommissioning and audit evidence.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: knowing where you start (0:50)
**On screen.** Title: "Knowing where you start: maturity". The lesson's own figure: a staircase of five levels, from Substandard to Transformational, with Big Venture's position today and its targets in two years. Four short notes appear beside it as AiVA reaches where most organizations sit, assessing each area separately, scoring with evidence, and setting targets by risk and value.

**AiVA.**
Start with where you are. A maturity model gives a shared language for where the organization is today, and where it wants to be.

ARMA's information governance maturity model uses five levels: substandard, in development, essential, proactive and transformational. Most organizations sit at level two.

Assess each area separately, because they rarely sit at the same level. And score with evidence, not opinion.

"We have a retention schedule" is level two. "The schedule is applied automatically in our main systems, and disposition runs on time" is level three or above.

So that records team is in development: policy exists, but it is applied unevenly.

Big Venture's two-year target is level three, and level four for records and retention. Not every area needs the top level. Set targets by risk and value.

## 4. Beat two: metrics and a roadmap (1:45)
**On screen.** Title: "A roadmap, ordered by risk and dependency". The lesson's table, Horizon, Big Venture's priorities and Measure of progress, its three rows appearing as AiVA reaches each: the first six months, six to twelve months, the second year. One line lands beneath: report progress in business terms.

**AiVA.**
Next, the roadmap. It turns the gap between today and the target into a sequence of work, ordered by risk and by dependency.

An inventory comes before retention can be applied, and owners come before anything else.

Big Venture's first six months: the council chartered, owners for every domain, and a register of the top information assets. One measure: assets with a named owner.

Six to twelve months: retention applied in email, chat and the shipment platform, and a first disposition run. One measure: systems with automated retention.

The second year: quality rules on billing and customer data, and two legacy systems decommissioned. One measure: storage and licence cost retired.

Report progress in business terms. Executives respond to cost retired, time saved finding information and risk reduced, more than to counts of policies or meetings.

## 5. Beat three: managing information for AI (2:41)
**On screen.** Title: "Managing information for AI: four questions". Four cards, two by two, each appearing as AiVA names it: Training data provenance; Data readiness; Prompts, outputs and logs; AI-generated records, with a few of the lesson's words under each. One line lands beneath as AiVA finishes Big Venture's example: curated repositories with owners, and the retention schedule applied first.

**AiVA.**
Now, AI. Models are only as good as the information they learn from or retrieve. So ask four information management questions.

Training data provenance: where did each dataset come from, under what terms, and was it collected for a purpose compatible with training?

Data readiness: is the information fit to train or ground a model? ROT poisons retrieval as well as models.

Prompts, outputs and logs can contain confidential and personal data. Decide what is logged, where, for how long, and whether holds reach it.

And AI-generated records. A contract summary drafted by AI and used in business is a record like any other. Apply the schedule by what the content is, not by who or what created it.

At Big Venture, a readiness check on a planned assistant found superseded pricing sheets, expired contracts, and an HR folder open to everyone.

The team limited it to curated repositories with owners, and applied the retention schedule first.

## 6. Beat four: migration and decommissioning (3:46)
**On screen.** Title: "Migration: the cheapest moment to clean up". Five steps in a row, each appearing as AiVA names it: Inventory, Sort, Preserve, Read-only access, Decommission, with a few of the lesson's words under each. One line lands beneath: whatever is migrated must be stored, secured, searched in discovery and migrated again next time.

**AiVA.**
Next, migration. Every system eventually retires, and every retirement is an information management decision. Done well, a migration is the cheapest moment to clean up.

Inventory the content of the old system by record class.

Then sort it. Migrate what is active. Archive what must be kept but is no longer used. Dispose of what is past its period, after checking for holds.

Preserve the record qualities: carry metadata, audit trails and relationships across, so migrated records stay authentic and usable.

Plan for read-only access where records must be kept but the application is going. Then decommission with evidence, including a closing record of where every class of information went.

The most expensive migration mistake is moving everything because sorting feels slow. Whatever is migrated must be stored, secured, searched in discovery, and migrated again next time.

## 7. Beat five: being ready for audit (4:43)
**On screen.** Title: "Being ready for audit: one set of evidence". Two panels, each item appearing as AiVA reaches it. Left, "Who examines it": internal auditors; external auditors; regulators; in litigation, opposing counsel. Right, "One set of evidence": governance and inventory; classification and retention; holds and disposition; quality, each with the evidence AiVA names. One line lands beneath: if producing it takes weeks of scrambling, the program is less mature than its documents suggest.

**AiVA.**
Last, audit. Information management is examined by internal auditors, external auditors, regulators and, in litigation, opposing counsel.

They ask the same questions, so prepare one set of evidence.

For governance and inventory: the council charter, named owners, and a current register.

For classification and retention: the published matrix, the approved schedule, and the system settings that apply it.

For holds and disposition: the hold register, and logs and certificates of destruction tied to schedule entries and approvals.

And for quality: rules, scorecards, and records of defects fixed for critical data.

The best preparation is a program that keeps its own records as it goes. If producing this evidence takes weeks of scrambling, the program is less mature than its documents suggest.

## 8. Recap (5:34)
**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "Score maturity with evidence" · "AI raises the stakes" · "Sort before you migrate".

**AiVA.**
Three things to take with you.

Score maturity with evidence, not opinion, one area at a time.

AI raises the stakes for every discipline. Manage an AI-generated record by what it is, not by what created it.

And sort before you migrate. Then keep the program's own records as you go.

## 9. Handoff (5:56)
**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise ("Write a one-page program plan", with four of its six steps), and the knowledge check, which leads to the certificate. Final card: "Course complete · Choose your next course".

**AiVA.**
Now it's your turn. Work through the lesson below, then write a one-page program plan. Score maturity for six areas, set targets for two years, and list three moves per horizon.

Then take the knowledge check. Complete all seven lessons, score eighty percent across the knowledge checks, and sign in to claim your certificate.

After your certificate, choose your next course from the academy catalog.

This course began with four questions: what information you hold, which copy is the authoritative one, who may use it, and when it may be deleted. Running the program is how you keep answering them.

Thank you for learning with me.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Big Venture's records team rates itself at the proactive level because a retention schedule exists; auditors find the schedule is not applied in email, chat or the main platform; what is a fairer rating? | Knowledge check 1 (`program.json`) |
| Big Venture is the company this course follows | Lesson 1 of the course (`what-im-is.html`, section 1: "The examples in this course follow Big Venture Incorporated"), not this lesson |
| This is the last lesson of the course; lesson 6 covered data quality and master data | The course outline (`course.json`), lessons 6 and 7 of 7 |
| The four things the lesson covers: maturity, area by area; a roadmap and measures that leadership can act on; information for AI systems; migrations, decommissioning and audit evidence | The lesson's objectives (`program.json`) |
| A maturity model gives a shared language for where the organization is today and where it wants to be | Section 1, first paragraph, word for word |
| ARMA's information governance maturity model uses **five** levels: substandard, in development, essential, proactive and transformational | Section 1, second paragraph, and the figure |
| Most organizations sit at level **2** | Section 1, the figure's caption |
| Assess each area separately, because they rarely sit at the same level (the lesson names the six areas); score with evidence, not opinion | Section 1, last paragraph |
| "We have a retention schedule" is level **2**; "the schedule is applied automatically in our main systems and disposition runs on time" is level **3** or above | Section 1, last paragraph, word for word |
| That records team is in development: policy exists, but it is applied unevenly | Knowledge check 1, its answer ("In development, because policy exists but is applied unevenly across systems"); the figure ("2 In development: some policy, applied unevenly", with Big Venture's "today" marker) |
| Big Venture's two-year target is level **3**, and level **4** for records and retention | The figure ("Big Venture: today and in two years", "target" at 3 Essential, "records target" at 4 Proactive) and its description ("its two-year target at essential, with proactive for records and retention") |
| Not every area needs the top level; set targets by risk and value | The figure, its last line, word for word |
| A roadmap turns the gap between today and the target into a sequence of work, ordered by risk and by dependency; an inventory comes before retention can be applied, and owners come before anything else | Section 2, first paragraph |
| Big Venture's first **six** months: the council chartered, owners for every domain, a register of the top information assets (three of the lesson's four priorities); a measure: assets with a named owner (one of two) | Section 2, the table, first row |
| **Six** to **twelve** months: retention applied in email, chat and the shipment platform, and a first disposition run (two of three priorities); a measure: systems with automated retention (one of three) | Section 2, the table, second row |
| The second year: quality rules on billing and customer data, and **two** legacy systems decommissioned (two of three priorities); a measure: storage and licence cost retired (one of two) | Section 2, the table, third row |
| Report progress in business terms; executives respond to cost retired, time saved finding information and risk reduced, more than to counts of policies or meetings | Section 2, last paragraph |
| Models are only as good as the information they learn from or retrieve; there are **four** information management questions (the lesson: "the information management questions are these", then four headed blocks) | Section 3, first paragraph and the four blocks |
| Training data provenance: where did each dataset come from, under what terms, and was it collected for a purpose compatible with training? | Section 3, "Training data provenance", word for word; knowledge check 2 |
| Data readiness: is the information fit to train or ground a model? ROT poisons retrieval as well as models | Section 3, "Data readiness" |
| Prompts, outputs and logs can contain confidential and personal data (the lesson: "Prompts and responses can contain"); decide what is logged, where, for how long, and whether holds reach it | Section 3, "Prompts, outputs and logs" |
| AI-generated records: a contract summary drafted by AI and used in business is a record like any other; apply the schedule by what the content is, not by who or what created it | Section 3, "AI-generated records"; knowledge check 3 |
| At Big Venture, a readiness check on a planned assistant found superseded pricing sheets, expired contracts and an HR folder open to everyone; the team limited the assistant to curated repositories with owners, and applied the retention schedule first | Section 3, "Example" |
| Every system eventually retires, and every retirement is an information management decision; done well, a migration is the cheapest moment to clean up | Section 4, first paragraph |
| Inventory the content of the old system by record class | Section 4, the list, first step |
| Sort it: migrate what is active, archive what must be kept but is no longer used, and dispose of what is past its period, after checking for holds | Section 4, the list, second step |
| Preserve the record qualities: carry metadata, audit trails and relationships across, so migrated records stay authentic and usable | Section 4, the list, third step |
| Plan for read-only access where records must be kept but the application is going | Section 4, the list, fourth step |
| Decommission with evidence, including a closing record of where every class of information went (one of the lesson's three kinds of evidence) | Section 4, the list, fifth step |
| The most expensive migration mistake is moving everything because sorting feels slow; whatever is migrated must be stored, secured, searched in discovery and migrated again next time | Section 4, "Watch out", word for word; knowledge check 4 |
| Information management is examined by internal auditors, external auditors, regulators and, in litigation, opposing counsel; they ask the same questions, so prepare one set of evidence | Section 5, first paragraph |
| Governance: the council charter and named owners. Inventory: a current register | Section 5, the list, first and second items |
| Classification and handling: the published matrix. Retention: the approved schedule, and system settings that apply it | Section 5, the list, third and fourth items |
| Holds: the hold register. Disposition: logs and certificates of destruction tied to schedule entries and approvals | Section 5, the list, fifth and sixth items; knowledge check 5 |
| Quality: rules, scorecards and records of defects fixed for critical data | Section 5, the list, seventh item |
| The best preparation is a program that keeps its own records as it goes; if producing this evidence takes weeks of scrambling, the program is less mature than its documents suggest | Section 5, last paragraph, word for word |
| Recap: score maturity with evidence, not opinion, area by area; AI raises the stakes for every discipline; an AI-generated record is managed by what it is, not by what created it; sort before migrating; keep the program's own records as it goes | Sections 1, 3, 4 and 5; section 7, "AI-generated record" |
| "Write a one-page program plan": score maturity for **six** areas, set targets for **two** years, list **three** moves per horizon (three of the six steps) | Section 6, "In practice", its heading and steps one to three |
| Certificate: all **seven** lessons, **eighty** percent across the knowledge checks, sign in to claim | `course.json` (seven lessons; `assessment.pass` is 80) and the certificate panel on the course page (`foundations/information-management/index.html`: "Complete all 7 lessons and score 80% across their 35 knowledge-check questions, then sign in to claim a certificate"), not the lesson |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| After the certificate, the learner chooses the next course from the academy catalog; no next course is named | `content/catalog.json`: Information Management Fundamentals is the last course in the Foundations list, not the lesson |
| The course began with **four** questions: what information you hold, which copy is the authoritative one, who may use it, and when it may be deleted | Lesson 1 of the course (`what-im-is.html`, section 1: "most organizations cannot say with confidence what information they hold, which copy is the authoritative one, who may use it or when it may be deleted. Those four questions run through this whole course"), not this lesson |
| Running the program is how you keep answering them | A closing line, not a quotation. It rests on section 1 of this lesson ("Running them as a program means deciding which to improve first, showing progress, and keeping up with new sources of information") and on lesson 1's "Those four questions run through this whole course" |

The only body named aloud is ARMA. No standard, law or date is said. The numbers said are the five levels and levels two, three and four, the two-year target, the roadmap's horizons, two legacy systems, the four questions, the six areas, three moves, and the seven lessons and eighty percent of the certificate.
