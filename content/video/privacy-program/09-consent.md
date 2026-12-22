# Video script: Consent, withdrawal and objection: assessing what really works

**Script, for approval.** Building a Privacy Program: ISO/IEC 27701 and the PIMS, lesson 9 of 10. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `09-consent.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/privacy-program/consent.html` |
| Target length | About 6¾ minutes (6.68 in the silent timing check) |
| Spoken words | about 955 |
| Chapters | Two assessments, one unit · Three sets of questions · Evidence and the inventory · Testing a withdrawal · Rating and tracking |
| Bridge | None. This course names no product |

**Pronunciation.** PIMS: "pims" (set in `_course.json`; it is said once, in the next lesson's title). Corvane is read as written. The scenes file adds no `say` entries. Numbers are written as words: eleven days, two assessments, three sets of questions, four kinds of evidence, three things; on screen they are digits ("11 days later"). The plan of action and milestones is said in full; "POA&M" is not used, on screen or aloud. The status labels are said as the lesson writes them: Implemented, Improvement Needed, Partial, Gap. Not said: ISO/IEC 27701, any control identifier, and the labels "In Progress", "Not Started" and "N/A".

**Left to the written lesson.** The reference to Data Security and Privacy Fundamentals, where the rule comes from; that the two assessments support the ISO/IEC 27701 controller controls on obtaining and recording consent, on withdrawal and on objection; taking the list of services from the record of processing (every activity whose basis is consent, and every activity a person can object to); that each service "is built and owned differently"; Corvane as controller for its own website, newsletter and product analytics, and the clinic as controller for reminder messages, with Corvane's row under the processor controls; the "Watch out" on templates written against the 2019 edition; the lead who runs the channel, who is also in the session; the other business, technical and operational questions (the purpose and data categories, how a person changes their mind, where the record is stored and whether it can be reported on, who updates the record, and whether anyone reconciles the consent store); each language and the configuration export among the screenshots, and the dates and the tester's role on a test; the table of the inventory's column groups; the six column groups the withdrawal and objection inventory adds (ease, objection, identity, record, propagation, completion); the four monitoring numbers by name; Corvane's target that 99% of withdrawals take effect everywhere within two business days; the statuses "In Progress or Not Started" and "N/A", and that Improvement Needed is used for withdrawal and objection only; that the third audit-ready condition follows Corvane's risk rule, and that an auditor will ask to see the trace; that vendor questions are logged in the plan too; the three other documents that must agree with the inventory (the Statement of Applicability, the risk register and the record of processing); the sixth step of "In practice" (open the action), which is on screen only; and the key terms, including the definition of an objection.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)
**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Newsletter consent, withdrawn" with "The email platform stops within a minute" beneath it, then "11 days later: a product update arrives" with "Sent from the billing system", then "The preference center worked. Did the withdrawal?". They clear for the title card: "Consent, withdrawal and objection: assessing what really works".

**AiVA.**
At Corvane, the company this course follows, a tester withdraws newsletter consent in the preference center. The email platform suppresses the address within a minute.

Eleven days later, the same address receives a product update, sent from the billing system.

The preference center worked. Did the withdrawal?

Finding that out is what this lesson is about.

## 2. Introduction (0:24)
**On screen.** Label "Lesson 9 of 10" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: two assessments, with the service as the unit; three sets of questions, and the evidence behind each answer; whether a withdrawal takes effect downstream; every gap rated, and turned into a tracked action.

**AiVA.**
Welcome back. The last lesson covered rights requests. This one is about consent, withdrawal and objection.

You'll plan two assessments with the service as the unit, ask three sets of questions, test whether a withdrawal takes effect downstream, and turn every gap into a tracked action.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: two assessments, one unit (0:50)
**On screen.** Title: "Two assessments, one unit: the service". Two panels, each item appearing as AiVA reaches it. Left, "Consent capture assessment", under "Does a record exist?": for each place consent is collected; who agreed, when, to what wording; under which notice, and how. Right, "Withdrawal and objection assessment", under "Does it work end to end?": when a person withdraws or objects; does the processing actually stop; in every system, at every processor, within a set time. One line lands beneath, the lesson's definition of a service: one inventory row per service, per legal entity.

**AiVA.**
Start with the rule. Where consent is the lawful basis, you must be able to prove it, and withdrawing must be as easy as giving it. Two assessments find out whether it holds.

The consent capture assessment asks whether a record exists. For each place consent is collected, can you show who agreed, when, to what wording, under which notice, and how?

The withdrawal and objection assessment asks whether it works end to end. When a person withdraws or objects, does the processing actually stop, in every system and at every processor, within a set time?

The unit for both is the service: one product, site, app or channel through which people's choices are collected or acted on. One inventory row per service, per legal entity.

So assess by service, not by department. Marketing will say, truthfully, that it honors unsubscribes. The question is whether the newsletter form, the webinar sign-up page and the in-app analytics toggle each do.

## 4. Beat two: three sets of questions (1:55)
**On screen.** Title: "Three sets of questions, for every service". Three columns, each appearing as AiVA names it: Business ("Is consent really the basis?"), Technical ("What does the record hold?") and Operational ("What happens afterwards?"), with a few of the lesson's questions beneath each. A box lands beneath them as AiVA explains the first business question: consent asked for processing the service needs to deliver a contract is not consent, and the finding is a mislabeled basis to correct in the record of processing.

**AiVA.**
Next, the questions. A workable session walks the same three question sets for every service.

Business: is consent really the basis? Can a person decline and still use the service?

Technical: what does the record hold? A timestamp, the notice version, the exact wording shown and the source? Is history kept when a choice changes?

Operational: what happens afterwards? How fast does a withdrawal take effect, and how are downstream systems and vendors told?

No single person can answer for a service. So put the service owner, an engineer who knows the data store, counsel, security and the privacy manager in one room.

The first business question regularly empties rows. A service that asks for consent to processing it needs in order to deliver a contract is not relying on consent.

The finding is a mislabeled basis to correct in the record of processing, not a consent record to build.

## 5. Beat three: evidence and the inventory row (2:58)
**On screen.** Title: "Every answer needs an artifact behind it". Five ticked lines, each appearing as AiVA reaches it: the four kinds of evidence (what the person saw, what was stored, what happened over time, what was tested), then the consent inventory with its fixed columns and a Yes or No for each record field.

**AiVA.**
Now the evidence. Answers in a workshop are assertions. Each needs an artifact behind it, filed with a reference in the row. The useful evidence falls into four kinds.

What the person saw: dated screenshots of the form, banner or dialog, and the notice version linked from it.

What was stored: the schema of the consent store, and sample records with identifiers masked, showing the fields are really populated.

What happened over time: logs showing a choice being captured, changed and withdrawn, with the earlier state preserved.

And what was tested: the script and result of a test capture and a test withdrawal.

The results go into a consent inventory with a fixed column dictionary, so that rows can be compared. Each record field is marked yes or no, which turns "we log consent" into testable facts.

## 6. Beat four: withdrawal and objection, testing effect (3:55)
**On screen.** Title: "Withdrawal and objection: testing effect". A first note on the right: it tests effectiveness, not existence. Then the lesson's own figure fills the left: a person withdraws, the consent record updates, and four destinations show what each one did (stopped, flag updated, still sending, never told). Three more notes arrive as AiVA returns to the billing system, names the effectiveness review and gives the closing line.

**AiVA.**
Next, withdrawal and objection. The second assessment tests effectiveness, not existence. Nearly every service has an unsubscribe link.

What fails is the part the person never sees: the address copied to a second system, or the audience list already uploaded to a vendor.

So withdraw once, then check every destination, and record what each one did. The list of destinations comes from the record of processing.

Back to that product update. The email platform stopped. But the billing system kept its own copy of the marketing flag, and was never synced. The row was rated Partial.

An effectiveness review then checks user experience, workflow integration, governance and monitoring.

Monitoring means a few numbers per service. Without them, a service can only show that it worked on the day of the test.

The withdrawal control is only as good as its slowest downstream system.

## 7. Beat five: rating the result, and tracking the gap (4:54)
**On screen.** Title: "Rate the row, then track the gap". Six cards, three by two, each appearing as AiVA reaches it: the four ratings (Implemented, Improvement Needed, Partial, Gap) with the lesson's meaning for each, then Audit-ready with its three conditions, and Every gap tracked, with what the plan of action entry holds. One line lands beneath: close a row by re-testing, not by a ticket status.

**AiVA.**
Last, rating the result. Each row gets one status from a short, defined scale. Two assessors must reach the same rating from the same evidence, so define each label.

Implemented: every required element is in place, with evidence on file for each. Improvement Needed: the mechanism works, but the effectiveness review found a weakness.

Partial: at least one required element is missing, or fails in a downstream system. Gap: the control is needed for this service, and is absent.

A row is audit-ready when three things are true: it's rated Implemented, the effectiveness review has passed, and at least one real or test request has been traced end to end.

Every Partial, Gap and Improvement Needed row becomes an entry in the plan of action and milestones, with an owner, a due date and the evidence that will close it.

And close a row by re-testing, not by a ticket status.

## 8. Recap (5:57)
**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "Assess by service, not by department" · "Put an artifact behind every answer" · "Test the effect, not the existence".

**AiVA.**
Three things to take with you.

Assess by service, not by department: one inventory row per service, per legal entity.

A workshop answer is an assertion. Put an artifact behind every one.

And test the effect, not the existence. Withdraw once, check every destination, and close by re-testing.

## 9. Handoff (6:18)
**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise ("Trace one withdrawal", with its six steps), the knowledge check. Final card: "Next lesson: Measuring, auditing and certifying the PIMS".

**AiVA.**
Now it's your turn. Work through the lesson below, then trace one withdrawal. List the destinations, capture as a test user, withdraw and time it, check every destination, and rate the row.

Then take the knowledge check. The next lesson is Measuring, auditing and certifying the PIMS. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Corvane's tester withdrew newsletter consent in the preference center; the email platform suppressed the address within a minute; **eleven** days later the same address received a product update, sent from the billing system | Section 4, "Example"; knowledge check 4 (`consent.json`) |
| Corvane is the company this course follows | Lesson 1 of the course (`pims.html`, section 1: "Throughout this course we follow Corvane"), not this lesson |
| The last lesson covered rights requests; the next is "Measuring, auditing and certifying the PIMS" | The course outline (`course.json`), lessons 8 and 10 |
| The four things the lesson covers: two assessments with the service as the unit; the question sets; testing whether a withdrawal takes effect downstream; turning every gap into a tracked action | The lesson's objectives (`consent.json`) |
| Where consent is the lawful basis, the organization must be able to prove it, and withdrawing must be as easy as giving it; the lesson teaches the **two** assessments that find out whether the rule holds | Section 1, first paragraph |
| The consent capture assessment asks whether a record exists: for each place consent is collected, can the organization show who agreed, when, to what wording, under which notice, and how | Section 1, "Consent capture assessment" |
| The withdrawal and objection assessment asks whether it works end to end: when a person withdraws consent or objects to processing, does the processing actually stop, in every system and at every processor, within a set time | Section 1, "Withdrawal and objection assessment" |
| A service is one product, site, app or channel through which people's choices are collected or acted on; it is the unit of assessment: one inventory row per service, per legal entity | Section 1, "Definition", word for word |
| Assess by service and not by department; marketing will say, truthfully, that it honors unsubscribes; the question is whether the newsletter form, the webinar sign-up page and the in-app analytics toggle each do | Section 1, the paragraph after the definition; knowledge check 1 |
| No single person can answer for a service; a workable session puts the service owner, an engineer who knows the data store, counsel, security and the privacy manager in one room (five of the lesson's six), and walks the same **three** question sets for every service | Section 2, first paragraph |
| Business: is consent really the basis; can a person decline and still use the service | Section 2, "Business" |
| Technical: what does the record hold; a timestamp, the notice version, the exact wording shown and the source of the consent; is history kept when a choice changes | Section 2, "Technical" |
| Operational: what happens afterwards; how fast does a withdrawal take effect; how are downstream systems and vendors told | Section 2, "Operational" |
| The first business question regularly empties rows; a service that asks for "consent" to processing it needs in order to deliver a contract is not relying on consent; the finding is a mislabeled basis to correct in the record of processing, not a consent record to build | Section 2, last paragraph; knowledge check 2 |
| Answers in a workshop are assertions; each needs an artifact behind it, filed with a reference in the row; the useful evidence falls into **four** kinds | Section 3, first paragraph; knowledge check 3 |
| What the person saw: dated screenshots of the form, banner or dialog, and the notice version linked from it | Section 3, the list, first item |
| What was stored: the schema of the consent store, and sample records with identifiers masked, showing the fields are really populated | Section 3, the list, second item |
| What happened over time: logs showing a choice being captured, changed and withdrawn, with the earlier state preserved | Section 3, the list, third item |
| What was tested: the script and result of a test capture and a test withdrawal | Section 3, the list, fourth item |
| The results go into a consent inventory with a fixed column dictionary, so that rows can be compared; record fields are Yes or No for each, which turns "we log consent" into testable facts | Section 3, the paragraph before the table, and the table's "Record fields" row |
| The second assessment tests effectiveness, not existence; nearly every service has an unsubscribe link; what fails is the part the person never sees: the address copied to a second system, or the audience list already uploaded to a vendor | Section 4, first paragraph |
| Withdraw once, then check every destination and record what each one did; the list of destinations comes from the record of processing | Section 4, the figure and its caption |
| The billing system kept its own copy of the marketing flag and was never synced; the row was rated Partial, with the billing sync as the gap | Section 4, "Example"; knowledge check 4 |
| An effectiveness review looks across **four** areas, said in the key term's words: user experience, workflow integration, governance and monitoring | Section 4, the paragraph after the column groups; section 8, "Effectiveness review" |
| Monitoring means a few numbers per service; without them a service can only show that it worked on the day of the test | Section 4, the paragraph after the column groups |
| The withdrawal control is only as good as its slowest downstream system | Section 4, the figure's caption |
| Each row gets one status from a short, defined scale; two assessors must reach the same rating from the same evidence, so define each label | Section 5, first paragraph |
| Implemented: every required element is in place and evidence is on file for each. Improvement Needed: the mechanism works, but the effectiveness review found a weakness. Partial: at least one required element is missing or fails in a downstream system. Gap: the control is needed for this service and is absent | Section 5, the table (first four rows) |
| A row is audit-ready when **three** things are true: it is rated Implemented, the effectiveness review has passed, and at least one real or test request has been traced end to end (the lesson adds "with the evidence filed", which is on screen) | Section 5, last paragraph; section 8, "Audit-ready" |
| Every Partial, Gap and Improvement Needed row becomes an entry in the plan of action and milestones, with an owner, a due date and the evidence that will close it | Section 6, first paragraph |
| Close a row by re-testing, not by a ticket status | Section 6, last paragraph; knowledge check 5 |
| Recap: assess by service, one inventory row per service, per legal entity; a workshop answer is an assertion that needs an artifact; test effect, not existence; withdraw once and check every destination; close by re-testing | Sections 1, 3, 4 and 6 |
| "Trace one withdrawal": list the destinations, capture as a test user, withdraw and time it, check every destination, rate the row (five of the six steps; all six are on screen) | Section 7, "In practice" |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |

No standard, law or date is named aloud. The only numbers said are the eleven days and the counts above.
