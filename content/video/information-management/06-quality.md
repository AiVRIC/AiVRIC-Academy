# Video script: Data quality and master data

**Script, for approval.** Information Management Fundamentals, lesson 6 of 7. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `06-quality.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/information-management/quality.html` |
| Target length | About 6¾ minutes (6.70 in the silent timing check) |
| Spoken words | about 955 |
| Chapters | Quality means fit for purpose · The dimensions of quality · Rules, thresholds and monitoring · Fixing problems at the source · Master and reference data |
| Bridge | None. This course names no product |

**Pronunciation.** ISO 8000: "ISO eight thousand" (set in `_course.json`). Big Venture is read as written. The scenes file adds no `say` entries. Numbers are written as words: hundreds of invoices, six dimensions, three accounts, greater than zero, three rules, one defect; on screen they are digits ("6 dimensions", "3 rules", "1 defect"). ISO 8000 is named without a part number. Not said: DAMA-DMBOK, the ISO/IEC 5259 series, and the status code "DLV".

**Left to the written lesson.** That DAMA-DMBOK discusses several dimensions; the examples of rework (invoices corrected by hand, shipments returned to sender, analysts reconciling two reports before every meeting, AI models that learn from mislabeled history); Big Venture's examples of failure for completeness, consistency, timeliness and validity; how accuracy is checked (an address validation service or a sample audit), and adding accuracy checks where the consequences justify them; what profiling looks at (value distributions, null counts, formats, outliers and duplicates); running rules in pipelines and on schedules, and a scorecard by domain and critical data element; assessing impact with the lineage from lesson 3; two of the four example root causes (unclear instructions to staff, a supplier sending bad data); the general examples of master data (customers, suppliers, products, sites, employees) and the other reference code sets (currency codes, units of measure), often drawn from external standards; that matching finds the records that describe the same thing, and that survivorship rules decide which source wins for each attribute; the implementation styles, from a registry to a central hub; the "DLV" and "Delivered" example; what ISO 8000 covers (concepts and principles, master data, data quality management), that it is less widely implemented than the management system standards, its echo of the glossary and steward roles, and the ISO/IEC 5259 series on data quality for analytics and machine learning; two of the five steps of "In practice" (schedule the rules and route breaches to the steward; estimate the cost of the current defects), which are on screen only; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)
**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Hundreds of invoices corrected, every month" with "Big Venture's billing team" beneath it, then "The reason: a missing weight", then "The symptom is fixed. The cause keeps running." They clear for the title card: "Data quality and master data".

**AiVA.**
At Big Venture, the company this course follows, the billing team was correcting hundreds of invoices a month.

All for the same reason: a missing weight.

Correcting them by hand fixes the symptom, and leaves the cause running.

So where should the fix go? That's this lesson.

## 2. Introduction (0:21)
**On screen.** Label "Lesson 6 of 7" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: quality as fitness for use, in six dimensions; testable rules, with thresholds the owner approves; fixing problems at their root cause; master and reference data, and ISO 8000.

**AiVA.**
Welcome back. The last lesson covered records management and retention. This one is about data quality and master data.

You'll define data quality as fitness for an intended use, write testable rules and monitor them, fix problems at their root cause, and explain master and reference data, and the role of ISO 8000.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: quality means fit for purpose (0:49)
**On screen.** Title: "Quality means fit for purpose". Three columns, each appearing as AiVA reaches it: what it is, fit for use and not perfection; who defines it, against a use, with the delivery address that suits a sales report and not a truck; how it shows, as rework whose cost no single budget owner sees. The lesson's definition of data quality lands in a box beneath as AiVA gives it.

**AiVA.**
Start with what quality means. Data quality is not perfection. It is the degree to which data is fit for the use someone wants to make of it.

A delivery address that is good enough for a monthly regional sales report may be useless for routing a truck. So quality must be defined against a use, by the people who rely on it.

Poor quality is rarely visible as a single failure. It shows up as rework, spread across many teams, so no single budget owner sees the costs.

Part of the information manager's job is to make them visible.

Here's the definition to keep. Data quality is the degree to which data meets the requirements of its intended use, measured against defined dimensions and rules.

## 4. Beat two: the dimensions of quality (1:41)
**On screen.** Title: "Six dimensions, each asking a question". Six cards, three by two, each appearing as AiVA names it: Accuracy, Completeness, Consistency, Timeliness, Validity and Uniqueness, with the question each one asks. One line lands beneath: start with the dimensions you can measure cheaply, on the data that matters most.

**AiVA.**
Next, the dimensions of quality. Lists vary between frameworks, but six appear almost everywhere. Each one asks a question.

Accuracy: does the data correctly describe the real-world thing? At Big Venture, a failure is a postal code that is valid, but belongs to a different town.

Completeness: is everything required present? Consistency: does the data agree across systems and records? Timeliness: is it available and current when needed?

Validity: does it conform to the defined format, type and range? And uniqueness: is each thing recorded once? One failure: the same customer exists as three accounts, with slightly different names.

Accuracy is the hardest to measure, because it needs a trusted reference or a check against reality. Validity, completeness and uniqueness can be tested automatically on every load.

So start with the dimensions you can measure cheaply, on the data that matters most.

## 5. Beat three: rules, thresholds and monitoring (2:40)
**On screen.** Title: "Rules, thresholds and monitoring". Four steps in a row, each appearing as AiVA names it: Profile first, Write rules, Set thresholds, Monitor, with a few of the lesson's words under each. One line lands beneath: every monitored rule needs a named steward and a route for fixing what it finds.

**AiVA.**
Now, rules. Quality becomes manageable when it is expressed as rules that can be tested.

A data quality rule states a condition that data must meet, the dimension it measures, and a threshold that separates acceptable from not.

Profile first. Profiling shows where the real problems are, which are often not where people assume.

Write rules with the steward. Here's one: every shipment must have a declared weight greater than zero before it is dispatched. It's testable, owned, and tied to a business consequence.

Set thresholds by use. Billing may need near-perfect completeness on weight. A trend report can tolerate gaps. Owners decide the threshold, not the engineers.

Monitor continuously. Publish results on a scorecard, and alert the steward when a threshold is breached.

A dashboard full of quality scores that nobody acts on is a cost, not a control. Every monitored rule needs a named steward, and a route for fixing what it finds.

## 6. Beat four: fixing problems at the source (3:45)
**On screen.** Title: "Fix at the source, not downstream". The lesson's loop as a table of five numbered rows, each appearing as AiVA reaches it: Detect, Assess impact, Find the root cause, Fix at the source, Prevent recurrence, with a few of the lesson's words beside each. One line lands beneath as AiVA finishes Big Venture's example: the manual corrections stopped within a billing cycle.

**AiVA.**
Next, fixing problems. The natural response to bad data is to clean it downstream, in the warehouse or the report. Durable improvement follows a short loop.

Detect the defect, through a rule, a user report or an incident. Assess the impact: which processes, reports, customers or models are affected.

Find the root cause: a missing validation in an entry screen, or an integration that drops a field.

Fix at the source, so new data arrives correct, then correct the existing records that matter. And prevent recurrence, with a rule that will catch the problem if it returns.

Back to those invoices. Profiling showed almost all came from one customer integration that treated weight as optional.

The integration was changed to reject bookings without a weight, and the customer was notified. The manual corrections stopped within a billing cycle.

## 7. Beat five: master data and reference data (4:43)
**On screen.** Title: "Master data and reference data". Four rows, each appearing as AiVA reaches it: Master data, the core business entities; Golden record, what master data management creates; Reference data, controlled code sets; The hard decisions, ownership and definitions. Two short labels land beneath as AiVA reaches them: governance settles these before any tool; ISO 8000, a reference to borrow from.

**AiVA.**
Last, the data that almost every process shares. When each system keeps its own version, quality problems multiply.

Master data is the core business entities that transactions refer to. At Big Venture: customer accounts, carriers, distribution centers and service lanes.

Master data management creates a trusted, shared version of each entity, often called the golden record. It matches records, merges them under survivorship rules, and distributes the result.

Reference data is controlled code sets used to categorize other data, such as country codes and status codes. Keep one managed list per code set, with an owner and a change process, and map local variations to it.

Master data programs fail when treated as technology projects. The hard decisions are about ownership and definitions: who may create a new customer, what makes two records the same customer, and whose address wins.

Governance has to settle these before any tool can apply them.

And ISO 8000 is the international series on data quality. For most organizations, it's a reference to borrow from, rather than a target to implement in full.

## 8. Recap (5:57)
**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "Quality means fit for use" · "Fix problems at the source" · "Master data: governance first".

**AiVA.**
Three things to take with you.

Quality means fit for use. The owner sets the threshold, and every monitored rule has a named steward.

Fix problems at the source. Cleaning downstream leaves the cause running.

And master data is a governance question first. Settle ownership and definitions before any tool.

## 9. Handoff (6:18)
**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise ("Put one critical data element under quality control", with its five steps), the knowledge check. Final card: "Next lesson: Running the program, AI included".

**AiVA.**
Now it's your turn. Work through the lesson below, then put one critical data element under quality control. Profile it, write three rules with the steward, and trace one defect to its root cause.

Then take the knowledge check. The next lesson is Running the program, AI included. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Big Venture's billing team was correcting **hundreds** of invoices a month for missing weights | Section 4, "Example" |
| Big Venture is the company this course follows | Lesson 1 of the course (`what-im-is.html`, section 1: "The examples in this course follow Big Venture Incorporated"), not this lesson |
| Correcting them by hand fixes the symptom and leaves the cause running (the lesson says this of cleaning bad data downstream, and calls Big Venture's fixes "manual corrections") | Section 4, first paragraph and "Example"; knowledge check 2 (`quality.json`), its explanation |
| The last lesson covered records management and retention; the next is "Running the program, AI included" | The course outline (`course.json`), lessons 5 and 7 |
| The four things the lesson covers: data quality as fitness for an intended use; testable rules, monitored; fixing problems at their root cause; master and reference data, and the role of ISO 8000 | The lesson's objectives (`quality.json`) |
| Data quality is not perfection; it is the degree to which data is fit for the use someone wants to make of it | Section 1, first paragraph, word for word |
| A delivery address that is good enough for a monthly regional sales report may be useless for routing a truck; quality must be defined against a use, by the people who rely on it | Section 1, first paragraph |
| Poor quality is rarely visible as a single failure; it shows up as rework; the costs are spread across many teams, so no single budget owner sees them; part of the information manager's job is to make them visible | Section 1, second paragraph |
| The definition of data quality, word for word | Section 1, "Definition" |
| Lists vary between frameworks, but **six** dimensions appear almost everywhere | Section 2, first paragraph |
| The six dimensions and the question each asks, word for word: accuracy (does the data correctly describe the real-world thing?); completeness (is everything required present?); consistency (does the data agree across systems and records?); timeliness (is it available and current when needed?); validity (does it conform to the defined format, type and range?); uniqueness (is each thing recorded once?) | Section 2, the table, "Dimension" and "Question it asks" |
| At Big Venture, a failure of accuracy: a postal code that is valid but belongs to a different town (the lesson: "a consignee's postal code") | Section 2, the table, "Big Venture example of failure" |
| A failure of uniqueness: the same customer exists as **three** accounts with slightly different names | Section 2, the table, "Big Venture example of failure"; knowledge check 1 |
| Accuracy is the hardest to measure, because it needs a trusted reference or a check against reality; validity, completeness and uniqueness can be tested automatically on every load | Section 2, the paragraph after the table |
| Start with the dimensions you can measure cheaply, on the data that matters most | Section 2, the paragraph after the table |
| Quality becomes manageable when it is expressed as rules that can be tested; a data quality rule states a condition that data must meet, the dimension it measures, and a threshold that separates acceptable from not | Section 3, first paragraph, word for word; section 8, "Data quality rule" |
| Profile first: profiling shows where the real problems are, which are often not where people assume | Section 3, the list, first item |
| Write rules with the steward; "Every shipment must have a declared weight greater than **zero** before it is dispatched" is testable, owned and tied to a business consequence | Section 3, the list, second item |
| Set thresholds by use: billing may need near-perfect completeness on weight; a trend report can tolerate gaps; owners decide the threshold, not the engineers | Section 3, the list, third item; knowledge check 3 |
| Monitor continuously: publish results on a scorecard, and alert the steward when a threshold is breached | Section 3, the list, fourth item |
| A dashboard full of quality scores that nobody acts on is a cost, not a control; every monitored rule needs a named steward and a route for fixing what it finds (the lesson adds that the steward receives the alert) | Section 3, "Watch out" |
| The natural response to bad data is to clean it downstream, in the warehouse or the report; durable improvement follows a short loop | Section 4, first paragraph |
| The loop of **five** steps: detect the defect through a rule, a user report or an incident; assess impact: which processes, reports, customers or models are affected; find the root cause: a missing validation in an entry screen, an integration that drops a field (two of the lesson's four examples); fix at the source so new data arrives correct, then correct the existing records that matter; prevent recurrence with a rule that will catch the problem if it returns | Section 4, the list |
| Profiling showed almost all the missing weights came from one customer integration that treated weight as optional; the integration was changed to reject bookings without a weight, the customer was notified, and the manual corrections stopped within a billing cycle | Section 4, "Example" |
| Some data is shared by almost every process; when each system keeps its own version, quality problems multiply | Section 5, first paragraph |
| Master data is the core business entities that transactions refer to; at Big Venture: customer accounts, carriers, distribution centers and service lanes | Section 5, "Master data"; section 8, "Master data" |
| Master data management creates a trusted, shared version of each master entity, often called the golden record; it matches records, merges them under survivorship rules, and distributes the result | Section 5, the paragraph after the two definitions; section 8, "Golden record" |
| Reference data is controlled code sets used to categorize other data, such as country codes and status codes | Section 5, "Reference data"; section 8, "Reference data", word for word |
| Keep one managed list per code set, with an owner and a change process, and map local variations to it | Section 5, the paragraph on reference data; knowledge check 4 |
| Master data programs fail when treated as technology projects; the hard decisions are about ownership and definitions: who may create a new customer, what makes two records the same customer, and whose address wins | Section 5, "Watch out"; knowledge check 5 |
| Governance has to settle these before any tool can apply them (the lesson: "Governance, from lesson 2") | Section 5, "Watch out" |
| ISO 8000 is the international series on data quality (the lesson: "multi-part series"); for most organizations it is a reference to borrow from rather than a target to implement in full | Section 6, first and last paragraphs |
| Recap: quality means fit for use; the owner sets the threshold; every monitored rule has a named steward; fix problems at the source, because cleaning downstream leaves the cause running; master data programs need ownership and definitions settled by governance before any tool | Sections 1, 3, 4 and 5; knowledge checks 2, 3 and 5 |
| "Put one critical data element under quality control": profile it, write **three** rules with the steward, trace **one** defect to its root cause (three of the five steps; all five are on screen) | Section 7, "In practice", its heading and steps one, two and four |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |

The only standard named aloud is ISO 8000. No law and no date is said. The numbers said are hundreds of invoices, the six dimensions, three accounts, a weight greater than zero, three rules and one defect.
