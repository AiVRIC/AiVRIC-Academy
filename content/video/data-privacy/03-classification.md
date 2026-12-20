# Video script: Data classification and governance

**Script, for approval.** Data Security and Privacy Fundamentals, lesson 3 of 6. Follows `content/video/aiva-trainer-guide.md` and the finished models (`ai-governance/03-organizing.md`, `devsecops/03-testing.md`). What is on screen, and when, is in `03-classification.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/data-privacy/classification.html` |
| Target length | 6 to 7 minutes |
| Spoken words | about 945 |
| Chapters | A scheme people can apply · Who decides · Discovery and inventory · Labeling and DLP · Retention |
| Bridge | None. This course names no product |

**Pronunciation.** AiVA: "Ayva" (set in `_course.json`). "AI" is left as written; the voice reads it as two letters. DLP and HR are left as written; the voice reads them as letters. Big Venture: as written. Numbers are written as words: forty-one copies, six of them, four levels, four roles, lesson two, six months, one year, three things, an hour; on screen they are "41", "6", "6 months" and "1 year". This script needs no `say` entries of its own.

**Left to the written lesson.** The lesson has six main sections and the video five beats, so section 1, "Why classify at all", opens the first beat instead of having its own: its first point (no organization can protect all its data to the highest standard, and it should not try) and its definition are said; how classification feeds the records of processing, access reviews and vendor reviews in later lessons is not. Also left out: the Big Venture example datasets for each level, and the full handling rules (approved vendors only, no copies to personal accounts or unapproved AI tools, strong authentication, no use outside production); aggregation (the full shipment table as a more serious target than any one row); the VP of Operations as owner of shipment data, the data steward's usual job title, and the data user's acceptable use policy (on screen only); that most organizations hold far more personal data, in far more places, than their documentation shows; the top-down interviews as the raw material for records of processing; the scanners' other sources and patterns (collaboration tools, national ID numbers, email addresses); the inventory's systems field, and architecture reviews and new product launches as update triggers; DLP's channels (email, upload, removable media, paste into a web application) and enforcing AI rules at the browser or network edge; the owner and privacy team deciding whether training or grounding an AI model fits the purpose the data was collected for; the "Why" column of the retention table and the delivery and end-of-tax-year clock starts (on screen only); and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "41 copies outside production" with "Of your shipment database" beneath it; then "Only 6 in any document" with "Extracts, test restores, spreadsheets"; then "The same obligations" with "And often less protected". They clear for the title card: "Data classification and governance".

**AiVA.**
You run your first automated scan for customer data. It finds forty-one copies of your shipment database outside production.

Analytics extracts, test restores, spreadsheets on a shared drive. Only six of them appear in any document.

Undocumented copies carry the same obligations. And they're often less protected.

This lesson shows you how to find your data, and decide what it needs.

## 2. Introduction (0:27)

**On screen.** Label "Lesson 3 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: a classification scheme defined by harm; owners accountable for each dataset; a data inventory that stays current; labels, DLP and retention that change behavior.

**AiVA.**
Welcome back. The last lesson covered privacy regulations and principles. This one is about deciding which data gets which protection.

You'll design a classification scheme defined by harm, and give it accountable owners. Then you'll build a data inventory, and use labels, DLP and retention to change behavior.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: a scheme people can apply (0:53)

**On screen.** Title: "Four levels, defined by harm". Four rows from the lesson's table, each appearing as AiVA names the level, with the harm if exposed as its tag and its key handling rules: Public (approval before publishing; integrity controls), Internal (staff and approved contractors only; no public links), Confidential (encrypted at rest and in transit; access by role), Restricted (named individuals only; every access logged and reviewed). Two labels land beneath as AiVA reaches them: "Personal data: its own attribute" and "The most sensitive element decides".

**AiVA.**
Start with the scheme. No organization can protect all its data to the highest standard, and it shouldn't try.

Data classification is assigning data to a defined level of sensitivity, based on the harm its exposure, change or loss would cause, so that matching handling rules apply wherever it goes.

Most organizations do best with four levels. Fewer leaves no room between internal and secret. More, and people stop telling them apart.

Public data is already published, or approved for release. Internal data would cause minor embarrassment. It's for staff and approved contractors only.

Confidential data would cause real harm. It's encrypted at rest and in transit, with access by role.

Restricted data would cause severe harm. Only named individuals get access, and every access is logged and reviewed.

Personal data isn't a level. It can sit anywhere from internal to restricted, so track it as its own attribute.

And classify by the most sensitive element. A spreadsheet that's mostly internal, but includes employees' bank details, is restricted.

## 4. Beat two: who decides, and who does the work (2:03)

**On screen.** Title: "Who decides, and who does the work". Four rows from the lesson, one per role as AiVA names it, each with a short tag and what the role does: Data owner (decides), Data steward (day to day), Data custodian (runs the systems: engineering or IT), Data user (handles the data). Two labels land beneath as AiVA reaches them: "Security and privacy: write, train, check" and "Custodians, not owners".

**AiVA.**
Next, who decides, and who does the work. Classification fails when nobody owns it. The usual model splits four roles.

The data owner is a business leader accountable for a dataset. The owner sets its classification, approves access, and accepts risks to it.

The data steward looks after quality, definitions and correct use day to day, on the owner's behalf.

The data custodian is the team that runs the systems, and implements the controls the classification requires. And data users handle the data, bound by the handling rules.

Security and privacy write the scheme, train people, and check it's applied. They don't own the data.

So when security asks engineering to classify every database, it stalls. Engineers are custodians, not owners.

Classification is a business decision about harm. It needs a named business owner.

## 5. Beat three: discovery and inventory (2:59)

**On screen.** Title: "Finding the data: discovery and inventory". Two panels. Left, "Top-down: ask the owners": interview each business process owner; what is collected, where it goes, who gets it; purpose and context, which no scanner can infer. Right, "Bottom-up: scan the estate": databases, storage, file shares, email; patterns such as card numbers; the copies and exports nobody mentioned; then, as AiVA returns to the cold open, "Big Venture: 41 copies, only 6 documented". One line lands beneath: both feed a data inventory, kept current by events that already happen.

**AiVA.**
Now, finding the data. You can't classify data you don't know you have. Two approaches work together.

Top-down, you interview the owners of each business process: what data they collect, where it goes, and who receives it. That captures purpose and context, which no scanner can infer.

Bottom-up, automated tools scan databases, storage, file shares and email for patterns, like card numbers. That finds the copies and exports nobody mentioned.

Those forty-one copies were Big Venture's, the fictional freight-software company in this course. Deleting the undocumented ones cut its breach exposure, and the work of answering erasure requests.

The results go into a data inventory: each dataset with its owner, classification, personal data, locations, recipients and retention. Keep it current: tie updates to events that already happen, like vendor onboarding.

Interviews tell you why. Scans tell you where. You need both.

## 6. Beat four: labeling and data loss prevention (3:58)

**On screen.** Title: "Labels that travel with the data". Four rows, each as AiVA names it, with what each does: Visible labels (for people: document headers, email subjects, dashboards), Metadata labels (for systems: block external sharing of restricted files), Default labels (whole repositories: everything in the HR system is confidential), Data loss prevention (DLP: data leaving approved places; warn, block or log). Two labels land beneath as AiVA reaches them: "AI tools: which levels, which services" and "Monitor, tune, then block".

**AiVA.**
Next, labels. A classification that lives only in a spreadsheet changes nothing. It has to travel with the data, as a label.

Visible labels, in document headers and email subjects, remind people what they're handling.

Metadata labels on files, tables and storage let systems enforce rules, like blocking external sharing of restricted files.

And default labels on whole repositories cover most data without anyone labeling by hand. Everything in the HR system is confidential.

Data loss prevention, or DLP, watches for labeled or pattern-matched data leaving approved places, and warns, blocks or logs.

Generative AI tools are now one of those flows. Your rules should say which levels may go into which approved AI services.

Broad rules on day one produce alert floods that teams learn to ignore. So start in monitor mode, tune, then block the few flows that matter most.

## 7. Beat five: retention that ends in deletion (4:57)

**On screen.** Title: "Retention that ends in deletion". A three-column table from the lesson's retention schedule, Record, Clock starts and Period, with four rows appearing as AiVA reaches each: shipment recipient details (delivery; as the customer contract sets, then delete), payroll records (end of tax year; as tax law requires), unsuccessful job applications (decision; 6 months), security logs (creation; 1 year). One line lands beneath: a legal hold suspends deletion, until the matter ends.

**AiVA.**
Last, retention that ends in deletion. Storage limitation, from lesson two, means personal data must not be kept longer than its purpose needs.

A retention schedule sets each record's period, the event that starts the clock, and the action at the end.

Shipment recipient details are kept as the customer contract sets. Payroll records, as tax law requires. Unsuccessful job applications, six months. Security logs, one year.

Periods are set by law, contract and genuine business need, and the owner signs them off.

The hard part is the action at the end: automated deletion in each system, backups included as they age out, and a record that it happened.

A legal hold suspends deletion for records relevant to litigation or an investigation. Lift it when the matter ends.

A retention schedule only works if deletion actually runs.

## 8. Recap (5:55)

**On screen.** "Three things to take with you", then three short lines: "Levels defined by harm" · "A named owner for every dataset" · "Rules that act", each with a few words beneath.

**AiVA.**
Three things to take with you.

Define each level by the harm, and classify by the most sensitive element.

Give every dataset a named owner, and find your data with interviews and scans together.

And make the rules act: labels that travel, DLP that starts narrow, and deletion that actually runs.

## 9. Handoff (6:17)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (classify one system: an hour with its owner, in five steps), the knowledge check. Final card: "Next lesson: Technical data security controls".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend an hour with one system's owner. Confirm the roles, list the datasets, hunt for copies, check the handling, and set retention.

Then take the knowledge check. The next lesson is technical data security controls. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A first scan found 41 copies of the shipment database outside production: analytics extracts, test restores and spreadsheets on a shared drive; only 6 appeared in any document (said in "you" form in the cold open, then as Big Venture's in beat three) | Section 4, "Example" |
| The scan is an automated scan that finds customer data | Section 4, "Bottom-up" tile; knowledge check 3 |
| Undocumented copies carry the same obligations and are often less protected | Knowledge check 3, its explanation |
| The last lesson covered privacy regulations and principles | The course outline (`course.json`), lesson 2; it is only the "welcome back" line |
| The four things the lesson covers | The lesson's objectives (`classification.json`) |
| No organization can protect all of its data to the highest standard, and it should not try; classification is how it decides which data gets which protection (said in the introduction) | Section 1, first paragraph |
| The definition of data classification, word for word | Section 1, "Definition" |
| Most organizations do best with four levels; fewer leaves no room between "internal" and "secret"; more, and people stop telling them apart; each level is defined by the harm and tied to handling rules (on screen: "defined by harm") | Section 2, first paragraph |
| Public: no harm; already published or approved for release; approval before publishing and integrity controls (on screen) | Section 2, the table, Public row |
| Internal: minor embarrassment or inconvenience; staff and approved contractors only; no public links (on screen) | Section 2, the table, Internal row |
| Confidential: real harm to customers, staff or the business; encrypted at rest and in transit; access by role | Section 2, the table, Confidential row |
| Restricted: severe harm; named individuals only; logging and review of every access | Section 2, the table, Restricted row |
| Personal data is not a classification level; it can sit at any level from internal to restricted; track it as its own attribute | Section 2, "Watch out" |
| Classify by the most sensitive element; a spreadsheet that is mostly internal but includes employees' bank details is restricted | Section 2, the paragraph after the table; knowledge check 1 |
| Classification fails when nobody owns it; the usual model splits four roles | Section 3, first paragraph |
| Data owner: a business leader accountable for a dataset; sets its classification, approves who gets access, and accepts risks to it | Section 3, Data owner row |
| Data steward: looks after quality, definitions and correct use day to day, on the owner's behalf | Section 3, Data steward row |
| Data custodian: the team that runs the systems holding the data and implements the controls the classification requires (on screen: engineering or IT) | Section 3, Data custodian row; key terms |
| Data user: anyone who handles the data, bound by the handling rules (on screen: and the acceptable use policy) | Section 3, Data user row |
| The security and privacy functions write the scheme, train people on it and check that it is applied; they do not own the data | Section 3, Governance row |
| A security team asks engineering to classify every database and the work stalls; engineers running the systems are custodians, not owners; classification is a business decision about harm and needs named, accountable business owners | Knowledge check 2 and its explanation |
| You cannot classify data you do not know you have; two approaches work together | Section 4, first paragraph |
| Top-down: interview owners of each business process about what data they collect, where it goes and who receives it; this captures purpose and context, which no scanner can infer | Section 4, "Top-down" tile |
| Bottom-up: automated discovery tools scan databases, storage, file shares and email for patterns such as card numbers; this finds the copies and exports nobody mentioned | Section 4, "Bottom-up" tile |
| Big Venture is the fictional freight-software company the course follows | `foundations.html` (lesson 1), section 1; this lesson names Big Venture without introducing it |
| Deleting the undocumented copies reduced both breach exposure and the work of answering erasure requests | Section 4, "Example" |
| The data inventory: each dataset with its owner, classification, personal data, locations, recipients and retention; it is only useful if maintained, so tie updates to events that already happen, such as vendor onboarding | Section 4, the paragraph after the tiles |
| Both approaches are needed: interviews give purpose and context, scans find copies nobody mentioned (said as "interviews tell you why, scans tell you where") | Knowledge check 3, the answer and its explanation |
| A classification that lives only in a spreadsheet changes nothing; it has to travel with the data, as a label | Section 5, first paragraph |
| Visible labels in document headers and email subjects (on screen: and dashboards) remind people what they are handling | Section 5, the list, first item |
| Metadata labels on files, database tables and storage locations let systems enforce rules, such as blocking external sharing of restricted files | Section 5, the list, second item |
| Default labels on whole repositories (everything in the HR system is confidential) cover most data without asking anyone to label it by hand | Section 5, the list, third item |
| DLP watches for labeled or pattern-matched data leaving approved places and warns, blocks or logs | Section 5, second paragraph |
| Generative AI tools are now one of those flows; the handling rules should say which classification levels may be entered into which approved AI services | Section 5, third paragraph |
| Broad rules on day one produce alert floods that teams learn to ignore; start in monitor mode, tune, then block the few flows that matter most | Section 5, second paragraph; knowledge check 4 |
| Storage limitation, from lesson 2, means personal data must not be kept longer than its purpose needs | Section 6, first paragraph |
| A retention schedule sets the period for each type of record, the event that starts the clock and the action at the end | Section 6, first paragraph |
| Shipment recipient details: as the customer contract sets, then delete; payroll records: as tax law requires; unsuccessful job applications: six months; security logs: one year (on screen: "6 months", "1 year", and the clock starts: delivery, end of tax year, decision, creation) | Section 6, the table |
| Periods are set by law, contract and genuine business need, and the owner signs them off | Section 6, the paragraph after the table |
| The hard part is the action at the end: automated deletion in each system, including backups as they age out, and a record that it happened | Section 6, the paragraph after the table |
| A legal hold suspends deletion for records relevant to litigation or an investigation, and must be lifted when the matter ends | Section 6, the paragraph after the table |
| A retention schedule only works if deletion actually runs | Knowledge check 5, its explanation |
| "Classify one system": an hour with the owner of one system that holds personal data; confirm the roles, list the datasets, hunt for copies, check the handling, set retention | Section 7 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "Technical data security controls" | The course outline (`course.json`) |
