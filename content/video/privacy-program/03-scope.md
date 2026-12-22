# Video script: Context, scope and the controller or processor question

**Script, for approval.** Building a Privacy Program: ISO/IEC 27701 and the PIMS, lesson 3 of 10. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `03-scope.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/privacy-program/scope.html` |
| Target length | About 6¾ minutes (6.79 in the silent timing check) |
| Spoken words | about 950 |
| Chapters | Context and interested parties · Controller or processor · The scope statement · Hosting and transfers · PIMS and ISMS boundaries |
| Bridge | None. This course names no product |

**Pronunciation.** AiVA: "AY-vuh", AiVRIC: "AY-vrick", PIMS: "pims" and ISMS: "I S M S" (all set in `_course.json`). CISO: "see-so", which this lesson's scenes file adds as a `say` entry, because the course file has none and the voice would otherwise spell it. DPO, AI and HR are left as written; the voice reads them as letters. Corvane is read as written. Numbers are written as words: three questions, two traps, three ways; on screen the exercise's "6 steps" is in digits. Not said: the clause numbers (4.1, 4.2 and 4.3), the standard's vocabulary (PII, PII principal, PII controller, PII processor), the GDPR and its Chapter V, and ISO/IEC 27701 by name (AiVA says "the standard").

**Left to the written lesson.** That the scope statement is the document a certification body reads first; the format of the issues table and Corvane's four issues; the standard's vocabulary and how it maps to the GDPR's; the table of interested parties and what each requires (AiVA names none of its rows); that the role decides which Annex A control table applies; the lesson's answers under each of the three questions, of which the screen shows a few words; the role table with its four Corvane activities, the basis for each decision and the instruments required, and that each row later becomes entries in the record of processing; that under the GDPR a processor that determines purposes and means is treated as a controller, the shift-data training example, and the advice to confirm borderline cases with counsel; what the privacy program document says as against the scope statement; what "by function", "by technology" and "by process" each list; the typical exclusions for a software company; independent controllers and shared corporate services as interfaces, and the categories of data, individuals and organizational units the statement lists; that Corvane's AI feature went in scope as a processor activity with an open action to complete its impact assessment; that the GDPR's transfer rules are in Chapter V and other laws have their own; who the location table must cover (support staff, sub-processors with administrative access, engineers on call); that Corvane's ISMS is certified and covered the product and its engineering, and the three systems the PIMS adds; the "Watch out" finding of two descriptions of one boundary, and versioning and reviewing the scope statement; three of the six steps of "In practice"; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Benchmark reports, from every customer's data" with "A sales lead's proposal: build them, and sell them" beneath it, then "The role table says: processor" with "For all customer appointment data", then "Whose purpose would the reports serve?". They clear for the title card: "Context, scope and the controller or processor question".

**AiVA.**
A sales lead has an idea. Combine appointment data from every customer tenant into industry benchmark reports, and sell them.

Your role table lists all of that data as a processor activity.

So whose purpose would those reports serve?

That question is at the heart of this lesson.

## 2. Introduction (0:21)

**On screen.** Label "Lesson 3 of 10" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: the issues and interested parties that shape a PIMS; the role for each processing activity; a scope statement, with justified exclusions; locations, described by jurisdiction.

**AiVA.**
Welcome back. The last lesson covered governance: the charter, the DPO and who decides. This one is about context, scope and the controller or processor question.

You'll record the issues and interested parties that shape a PIMS, decide the role for each processing activity, write a scope statement, and describe locations by jurisdiction.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: context and interested parties (0:49)

**On screen.** Title: "Context comes before the boundary". Two panels. "Context: the issues" on the left, under "First", fills as AiVA describes it: facts inside or outside the organization; that affect whether the PIMS can do its job; keep only issues that change a decision. "Interested parties" on the right, under "Then", fills with where the list begins, how to list them and what each requirement traces to. One line lands beneath: a boundary drawn before the context is understood follows the organization chart, not the personal data.

**AiVA.**
Start with context. The standard sets an order: understand the organization and its context, then the interested parties, and only then determine the scope.

Context is recorded as issues: facts inside or outside the organization that affect whether the PIMS can do its job. Keep only issues that change a decision.

Then the interested parties. In a security program, the list usually begins with customers and regulators. In a privacy program, it begins with the people the data is about.

List them in their own right, by group. Their requirements differ from those of the customer who pays the invoice.

Each requirement should trace to something later in the document set. A requirement with nowhere to land is a gap found early.

So don't draw the boundary first. Drawn before the context is understood, it tends to follow the organization chart instead of the personal data.

## 4. Beat two: the controller or processor question (1:50)

**On screen.** Title: "Decide the role for each processing activity". Three columns, the lesson's three questions, each appearing as AiVA asks it: "Whose purpose is served?", "Who decides what is collected?" (with "and how long it is kept" beneath) and "Could the customer tell you to stop?", with a few of the lesson's words beneath each. A definition box lands beneath them as AiVA gives the lesson's definition of role determination.

**AiVA.**
Now the controller or processor question. A company does not have one role, and neither does a product.

The test is factual. Whoever decides why the data is processed, and the essential elements of how, is the controller, whatever the contract says.

Three questions settle most cases. Whose purpose is served? Who decides what is collected and how long it is kept? And could the customer tell you to stop?

Then record it. Role determination is the documented decision, for each processing activity, of whether the organization acts as controller, joint controller or processor, with the reasoning and the instrument that evidences it.

Two traps. First, a role is only evidenced when the instrument exists. Without a signed processing agreement, the processor role is asserted, not shown.

Second, reuse changes the role. Those benchmark reports would mean deciding a purpose of your own. Treat them as a new activity, and decide its role first.

## 5. Beat three: the scope statement (2:54)

**On screen.** Title: "The scope statement: boundaries, exclusions and interfaces". The lesson's own figure appears as AiVA says how the boundary is stated: Corvane's PIMS boundary, with the processing inside it as processor and as controller, the customers, sub-processors and individuals outside it, the ISMS beneath and the exclusions. Four short notes appear beside it as AiVA reaches each: by function, by technology and by process; every exclusion carries its own justification; each interface needs an owner and an agreement; the AI feature's exclusion was removed.

**AiVA.**
Next, the scope statement. It answers one question for the auditor: what exactly is being submitted for certification?

A workable design states the boundary three ways: by function, by technology and by process.

Every exclusion carries its own justification. An exclusion is legitimate when the excluded thing holds no personal data from the scoped processing, or when someone else is accountable for it and that is evidenced.

Difficulty is not a justification.

Then the edges. Interfaces are the places where personal data or responsibility crosses the boundary: customers as controllers, sub-processors, the ISMS itself. Each needs an owner and an agreement.

Corvane, the company this course follows, excluded its AI feature in a draft, pending review. But the feature processes customer workforce data in production, so the privacy manager removed the exclusion.

Leaving it out would mean the certificate did not describe the service customers buy.

## 6. Beat four: hosting and transfers by jurisdiction (3:56)

**On screen.** Title: "Hosting and transfers by jurisdiction". Five rows, each appearing as AiVA reaches it: By jurisdiction (not by region name), Remote access (a transfer), Own staff abroad (not a transfer), Test copies (a transfer too) and, set apart, Build the list (from access records).

**AiVA.**
Now locations. A privacy scope records them by jurisdiction, because transfer rules attach to countries, not to region names.

List each country where in-scope personal data is stored or can be reached, what is done there, by whom, and the legal mechanism that supports any transfer.

Storage is the easy half. The half that gets missed is access.

European regulators' guidance treats remote access from another country by a separate entity, such as a sub-processor or an overseas affiliate, as a transfer, even when the data never leaves its hosting location.

Access by your own staff while abroad is not a transfer in that sense. But it is still processing in that country, and its risks must be assessed.

Copying production data into a test environment in another country is a transfer too. So build the list from access records, not from the architecture diagram.

## 7. Beat five: the PIMS boundary and the ISMS boundary (4:56)

**On screen.** Title: "The PIMS boundary and the ISMS boundary". Four cards in two columns, the lesson's four cases, each appearing as AiVA names it: Same boundary, PIMS narrower, PIMS wider, Closing a gap, with a few of the lesson's words under each. One line lands beneath: state the boundary once, in the scope statement.

**AiVA.**
Last, the PIMS boundary and the ISMS boundary. The two do not have to match, but the scope statement has to say exactly how they relate.

The same boundary is the simplest case to explain and audit. A narrower PIMS is fine, provided the security controls for that subset are all inside the ISMS.

A wider PIMS is common, because HR and marketing systems hold personal data but sat outside a product-focused ISMS. That gap must be closed.

Either extend the ISMS scope, or document and operate equivalent security controls for the uncovered systems within the PIMS.

At Corvane, the CISO agreed to extend the ISMS scope at its next surveillance audit, and to apply the same access and logging standards in the meantime.

And state the boundary once, in the scope statement. Have every other document point to it.

## 8. Recap (6:00)

**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "Context comes before the boundary" · "The role follows the facts" · "Describe the edges as carefully as the middle".

**AiVA.**
Three things to take with you.

Context comes before the boundary, and the interested parties begin with the people the data is about.

The role is decided for each processing activity, and it follows the facts.

And a scope statement describes the edges as carefully as the middle. Justify every exclusion, and list every country of access.

## 9. Handoff (6:25)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: The record of processing: the hub of the program".

**AiVA.**
Now it's your turn. Work through the lesson below, then draft the role table and test the boundary: list your activities, decide each role, and check the instruments.

Then take the knowledge check. The next lesson is The record of processing: the hub of the program. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A sales lead proposes combining appointment data from every customer tenant into industry benchmark reports to sell; the role table lists all customer appointment data as a processor activity | Knowledge check, question 1 (`scope.json`) |
| The last lesson was "Governance: the charter, the DPO and who decides"; the next is "The record of processing: the hub of the program" | The course outline (`course.json`), lessons 2 and 4 |
| The four things the lesson covers | The lesson's objectives (`scope.json`) |
| The standard sets an order: understand the organization and its context, understand interested parties, then determine the scope | Section 1, first paragraph |
| Context is recorded as issues: facts inside or outside the organization that affect whether the PIMS can do its job; keep only issues that change a decision | Section 1, second paragraph |
| In a security program the list usually begins with customers and regulators; in a privacy program it begins with the people the data is about; list them in their own right, by group, because their requirements differ from those of the customer who pays the invoice | Section 2, first paragraph |
| Each requirement should trace to something later in the document set; a requirement with nowhere to land is a gap found early | Section 2, last paragraph |
| A boundary drawn before the context is understood tends to follow the organization chart instead of the personal data | Section 1, first paragraph |
| A company does not have one role, and neither does a product | Section 3, first paragraph |
| The test is factual: whoever decides why the data is processed and the essential elements of how is the controller, whatever the contract says | Section 3, after the definition |
| **Three** questions settle most cases: whose purpose is served; who decides what is collected and how long it is kept; could the customer tell you to stop (with the lesson's words under each, on screen) | Section 3, the list |
| The definition of role determination, word for word | Section 3, "Definition" |
| **Two** traps: a role is only evidenced when the instrument exists, and with no signed processing agreement the processor role is asserted, not shown; reuse changes the role, and building benchmarks to sell would be deciding a purpose of its own | Section 3, "Watch out"; knowledge check, question 5 |
| Treat the reports as a new activity and decide its role first (the lesson: "before the work proceeds") | Knowledge check, question 1, its answer and explanation |
| The scope statement answers one question for the auditor: what exactly is being submitted for certification? A workable design states the boundary **three** ways: by function, by technology, by process | Section 4, first paragraph and the three tiles |
| Every exclusion carries its own justification; an exclusion is legitimate when the excluded thing holds no personal data from the scoped processing, or when someone else is accountable for it and that is evidenced; difficulty is not a justification | Section 4, the paragraph after the tiles; knowledge check, question 2 |
| Interfaces are the places where personal data or responsibility crosses the boundary: customers as controllers, sub-processors, the ISMS itself; each is an interface that needs an owner and an agreement | Section 4, the paragraph after the figure; the figure's caption |
| Corvane's draft excluded "the AI feature, pending review"; the privacy manager removed the exclusion; the feature processes customer workforce data in production, so leaving it out would mean the certificate did not describe the service customers buy | Section 4, "Example" |
| Transfer rules attach to countries, not to region names; record locations by jurisdiction: for each country where in-scope personal data is stored or can be reached, what is done there, by whom, and the legal mechanism that supports any transfer | Section 5, first paragraph |
| Storage is the easy half; the half that gets missed is access; European regulators' guidance treats remote access from another country by a separate entity, such as a sub-processor or an overseas affiliate, as a transfer, even when the data never leaves its hosting location | Section 5, second paragraph; knowledge check, question 3 |
| Access by the organization's own staff while abroad is not a transfer in that sense, but it is still processing in that country and its risks must be assessed; build the list from access records, not from the architecture diagram | Section 5, second paragraph |
| Copying production data into a test environment in another country is a transfer too | Section 5, last paragraph |
| The two boundaries do not have to match, but the scope statement has to say exactly how they relate | Section 6, first paragraph |
| Same boundary: the simplest case to explain and audit; PIMS narrower: fine, provided the security controls for that subset are all inside the ISMS; PIMS wider: common, because HR and marketing systems hold personal data but sat outside a product-focused ISMS, and the gap must be closed; closing a gap: either extend the ISMS scope, or document and operate equivalent security controls for the uncovered systems within the PIMS | Section 6, the four tiles |
| At Corvane the CISO agreed to extend the ISMS scope at its next surveillance audit and to apply the same access and logging standards in the meantime | Section 6, the paragraph after the tiles |
| State the boundary once, in the scope statement, and have every other document point to it | Section 6, "Watch out" |
| Recap: the role follows the facts (the lesson: "The role follows the facts, not the contract label"); a scope statement describes the edges as carefully as the middle; justify every exclusion, and list every country of access | Knowledge check, question 1, its explanation; section 4, the figure's caption; section 7, "In practice", steps 4 and 5 |
| "Draft the role table and test the boundary": list the activities, decide each role, check the instruments; **six** steps (on screen) | Section 7, "In practice", steps 1 to 3 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |

No standard or law is named aloud: AiVA says "the standard" for ISO/IEC 27701, and "European regulators' guidance" as the lesson does. No dates are said.
