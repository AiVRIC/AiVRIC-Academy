# Video script: Privacy risk: scoring harm to the individual

**Script, for approval.** Building a Privacy Program: ISO/IEC 27701 and the PIMS, lesson 5 of 10. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `05-risk.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/privacy-program/risk.html` |
| Target length | About 6¾ minutes (6.73 in the silent timing check) |
| Spoken words | about 960 (959 by count) |
| Chapters | Harm to the individual · Severity and floors · Likelihood on evidence · The residual rule · Treatment and acceptance |
| Bridge | None. This course names no product |

**Pronunciation.** ISO/IEC 27701: "ISO twenty-seven seven oh one" (set in `_course.json`); it is said once. DPO is left as written; the voice reads it as letters. Corvane is read as written. The scenes file adds no `say` entries. Numbers are written as words: five levels, nine harm categories, at least four, always five, level one to level five, a three at best, the honest rating is four, four bands, sixteen, two, eight, three, six, twelve months, six months; on screen they are digits ("At least 4", "Always 5", "1 · Rare" to "5 · Almost certain", "9 harm categories", "12 months", "6 months", and the figure's own "4 × 4 = 16", "2 × 4 = 8" and "2 × 3 = 6"). The record of processing is said in full, once, in the introduction; "RoPA" is not said. Not said: the clause numbers 6.1.2 and 6.1.3, the edition year, "ISMS", "GDPR", "the CISO's team", and the score ranges of the four bands and their treatment deadlines; the ranges are on screen in the figure's own legend.

**Left to the written lesson.** That Corvane's ISMS has scored risk for two years; the clause numbers, the criteria that must give consistent, repeatable results, and the advice to check the wording in a licensed copy and write the design into the risk methodology; that a condition scored once is cross-referenced to the security register and never scored twice or averaged, because an average hides the higher number; that "data could be exposed" is a security event, not a privacy risk; the nine harm categories by name, and the standing sources that feed the register all year, with the rota feature's entry; the severity table (AiVA names only the first and last levels, negligible and critical), and that the people least able to absorb harm are the ones affected; level four's second test, "comparable events have occurred", and why processing with no lawful basis is a five (the harm is already happening, not waiting on an attacker); the score ranges of the four bands and their deadlines (7, 30, 60 and 90 days); the definition of the inherent score, and the written justification every severity reduction needs; in the worked example, that the folder is a troubleshooting folder with no expiry, the harm category, that a similar folder was found last year, and who restricted and who tested (Engineering and the CISO's team); what each of the four treatment options means; the conditions that can never be accepted whatever the score, and that an overruled DPO objection stays on the register; the reason Corvane's DPO never accepts risk (the GDPR's rule on conflicts of interest) and the advice to confirm the arrangement with counsel; the register's fields, group by group, of which AiVA keeps only the validation date; the references to the lessons on impact assessments and the Statement of Applicability; the six steps of "In practice", which the handoff only summarizes; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A clinic patient's appointment history" with "Sent to the wrong person" beneath it, then "One record, no outage" with "The security scale rates it minor", then "For the patient, it cannot be undone" with "A relative or an employer may now know about a health condition". They clear for the title card: "Privacy risk: scoring harm to the individual".

**AiVA.**
A clinic patient's appointment history is sent to the wrong person.

One record, no outage. The security scale rates it minor.

For the patient, it may have told a relative or an employer about a health condition. That cannot be undone.

This lesson is about scoring that harm.

## 2. Introduction (0:21)

**On screen.** Label "Lesson 5 of 10" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: why privacy risk is rated as harm to the individual; severity and likelihood, each on 5 levels; the residual rule: what a treatment can lower; who may accept which risk, and for how long.

**AiVA.**
Welcome back. The last lesson covered the record of processing, the hub of the program. This one is about privacy risk: scoring harm to the individual.

You'll learn why privacy risk is rated as harm to the individual, how to rate severity and likelihood, how the residual rule works, and who may accept what.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: why privacy risk is not security risk (0:50)

**On screen.** Title: "Privacy risk is not security risk with a new label". Four cards in two columns, each appearing as AiVA reaches it: "Corvane's security scale" (consequence to Corvane: lost revenue, downtime, contract penalties), "A privacy risk" (the first half of the lesson's definition), "Scored once" (on the privacy scale) and "9 harm categories" (a privacy risk statement says who is harmed and how). One line lands beneath as AiVA closes: "Name the harm before you score it."

**AiVA.**
Start with why privacy risk is not security risk with a new label. At Corvane, the company this course follows, the security impact scale measures consequence to Corvane: lost revenue, downtime, contract penalties.

Here's the definition to keep. A privacy risk is the chance that processing personal data harms the individual it describes.

It's rated by how likely the harm is and how severe it would be for that person, whatever the cost to the organization.

ISO/IEC 27701 requires a privacy risk assessment, but does not prescribe a scale. So what follows is Corvane's design, not the standard's requirement.

Corvane kept its security method and changed one thing: the impact axis became severity of harm to the individual. A condition with both a security and a privacy side is scored once, on the privacy scale.

A privacy risk statement says who is harmed and how. Corvane's assessors pick from nine harm categories. So name the harm before you score it.

## 4. Beat two: severity, floors and modifiers (1:57)

**On screen.** Title: "Severity: five levels, floors and modifiers". Three columns, one for each of Corvane's floors, each appearing as AiVA names it: Children, "At least 4"; Sensitive data, "At least 4"; Physical safety, "Always 5". A box lands beneath when AiVA reaches the modifiers: the five of them, ending "prompts for judgment, not arithmetic".

**AiVA.**
Next, severity. Corvane uses five levels, from negligible to critical. Each is defined by what the person experiences, so two assessors reach the same number.

A severity floor is a minimum that judgment cannot argue below. Floors exist because assessors under delivery pressure talk numbers down.

Corvane sets three. Any risk to the data of minors is rated at least four. So is disclosure of special category, health or biometric data, which covers clinic appointment data.

And a credible threat to someone's safety is always five.

Above the floor, five modifiers guide the choice between adjacent levels: volume of people, how identifiable they are, whether the harm can be reversed, how vulnerable the population is, and how easily the data links to other data.

They're prompts for judgment, recorded in a sentence. Not arithmetic that adds points.

## 5. Beat three: likelihood, anchored on evidence (2:54)

**On screen.** Title: "Likelihood: anchored on evidence". A table with two columns, "Level" and "Evidence that supports it". Its five rows appear one at a time as AiVA reads them: 1 · Rare, 2 · Unlikely, 3 · Possible, 4 · Likely, 5 · Almost certain, each with the lesson's evidence. One line lands beneath as AiVA gives the rule: "A control that has not been validated is scored as absent."

**AiVA.**
Now likelihood. Likelihood scales fail when they ask how confident the team feels. Corvane's scale asks what evidence exists.

Level one, rare: no realistic pathway to the harm, and controls tested this cycle. Level two, unlikely: a pathway exists in principle, and the control has been validated.

Level three, possible: the control is designed but not evidenced, or is partial or manual. Level four, likely: the control is absent, failing or unvalidated.

Level five, almost certain: the harm is already occurring. Processing with no lawful basis, or outside a customer's documented instructions, is a five.

And a control that has not been validated is scored as absent. "We have a policy for that" earns a three at best. If nobody has tested the control this cycle, the honest rating is four.

## 6. Beat four: score, bands and the residual rule (3:48)

**On screen.** The lesson's own figure: the five by five matrix with its four bands, and the worked example moving left from 16 to 8 and then down to 6. It appears as AiVA says how the score is made. Four short notes appear beside it: "4 bands, each with a deadline to start treatment", the five ways to reduce the data, Corvane's folder of clinic exports, and the closing line, "Left: security controls. Down: only a change to the data".

**AiVA.**
Then the score, and the residual rule. The score is likelihood multiplied by severity. Four bands turn it into action, each with a deadline to start treatment.

The residual score is what remains after treatment. Under the residual rule, security controls make an event less likely, so they lower likelihood only.

If the event still happens, the person is hurt just as badly. Severity moves only when the data itself is reduced: collect less, delete it, shorten retention, de-identify it or remove a recipient.

At Corvane, support engineers copy clinic appointment exports into a shared folder every employee can open. Severity is four by the floor and likelihood is four, so the inherent score is sixteen: high.

Restricting the folder and adding automatic deletion, both tested, brings likelihood to two. Eight: moderate. Severity is still four.

Later, exports replace patient names with tokens and drop the appointment type. The data is reduced, so severity moves to three, and the score is six.

Security controls move a risk left. Only a change to the data itself moves it down.

## 7. Beat five: treatment, and who may accept what (5:02)

**On screen.** Two panels. "4 options" on the left, under "Treatment", fills as AiVA names them: Mitigate, Avoid, Transfer or share, Accept. "Who may accept, by residual band" on the right, under "Acceptance: written and time-limited", fills band by band: Low, Moderate, High, Critical, with who may accept and for how long. One line lands beneath: "Corvane's DPO never accepts risk: the sign-off records an independent view."

**AiVA.**
Last, treatment, and who may accept what. There are four options: mitigate, avoid, transfer or share, or accept.

Acceptance is a written, time-limited decision by the authorized role to carry a residual risk. Corvane ties authority and expiry to the residual band.

Low: the process owner, for twelve months. Moderate: the process owner, after the DPO's sign-off, for twelve months.

High: the executive sponsor, in writing, after the DPO's sign-off, for six months. Critical: nobody. It must be treated, or the processing stopped.

An acceptance that passes its expiry date reverts to untreated. And Corvane's DPO never accepts risk: the sign-off records an independent view.

The results go in the privacy risk register. Auditors use its validation date most: it shows whether a likelihood of two was earned.

## 8. Recap (5:56)

**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "Privacy risk is harm to the individual" · "Score on evidence" · "The residual rule".

**AiVA.**
Three things to take with you.

Privacy risk is harm to the individual. Name the harm, then score it once, on the privacy scale.

Score on evidence. A control that has not been validated is scored as absent.

And the residual rule: security controls lower likelihood only. Severity falls only when the data itself is reduced.

## 9. Handoff (6:20)

**On screen.** Three steps for the page beneath the player: work through the lesson; rescore 3 risks as harm to the individual; take the knowledge check. Final card: "Next lesson: Impact assessments: screening, running and approving a DPIA".

**AiVA.**
Now it's your turn. Work through the lesson below, then rescore three risks as harm to the individual. Pick three entries from your risk register, and take the differences to your DPO.

Then take the knowledge check. The next lesson is Impact assessments: screening, running and approving a DPIA. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| One clinic patient's appointment history sent to the wrong person is a single record with no outage, so the security scale rates it minor; for the patient, it may have told a relative or an employer about a health condition, and that cannot be undone | Section 1, first paragraph; knowledge check, question 1 |
| Previous lesson: "The record of processing: the hub of the program". This lesson: "Privacy risk: scoring harm to the individual" | The course outline (`course.json`) |
| What the lesson covers: why privacy risk is rated as harm to the individual; rating severity and likelihood; the residual rule; who may accept what | The lesson's objectives (`risk.json`) |
| Corvane's security impact scale measures consequence to Corvane: lost revenue, downtime, contract penalties | Section 1, first paragraph |
| The definition of a privacy risk, word for word, said in two sentences | Section 1, "Definition" |
| ISO/IEC 27701 requires a privacy risk assessment and does not prescribe a scale; what follows is Corvane's design, not the standard's requirement | Section 1, third and fourth paragraphs |
| Corvane kept its security method and changed one thing: the impact axis became severity of harm to the individual; a condition with both a security and a privacy side is scored once, on the privacy scale | Section 1, third paragraph; knowledge check, question 1 |
| A privacy risk statement says who is harmed and how; Corvane's assessors pick from **nine** harm categories; name the harm before you score it | Section 2, heading and first paragraph |
| **Five** severity levels, from negligible to critical, each defined by what the person experiences, so two assessors reach the same number | Section 3, first sentence and the table |
| A severity floor is a minimum that judgment cannot argue below; floors exist because assessors under delivery pressure talk numbers down | Section 3, the paragraph after the table |
| **Three** floors: any risk to the data of minors is rated at least **4**; disclosure of special category, health or biometric data is rated at least **4**, and clinic appointment data falls here; a credible threat to someone's safety is always **5** | Section 3, the three tiles |
| Above the floor, **five** modifiers guide the choice between adjacent levels (the five named); they are prompts for judgment, recorded in a sentence, not arithmetic that adds points | Section 3, last paragraph |
| Likelihood scales fail when they ask how confident the team feels; Corvane's scale asks what evidence exists | Section 4, first paragraph |
| Levels **1** to **5**: rare, unlikely, possible, likely, almost certain, each with the evidence that supports it (level 4 without "comparable events have occurred") | Section 4, the table |
| Processing with no lawful basis, or outside a customer's documented instructions, is a **5**; a control that has not been validated is scored as absent | Section 4, "Two rules follow" |
| "We have a policy for that" earns a **3** at best; if nobody has tested the control this cycle, the honest rating is **4** | Section 4, "Watch out"; knowledge check, question 2 |
| The score is likelihood multiplied by severity; **four** bands turn it into action, each with a deadline to start treatment | Section 5, first paragraph and the table |
| The residual score is what remains after treatment; security controls make an event less likely, so they lower likelihood only; if the event still happens, the person is hurt just as badly; severity moves only when the data itself is reduced: collect less, delete it, shorten retention, de-identify it or remove a recipient | Section 5, the paragraph after the table; knowledge check, question 3 |
| Corvane's support engineers copy clinic appointment exports into a shared folder that every employee can open; severity **4** by the floor, likelihood **4**, inherent score **16**, High | Section 5, "Example" |
| The folder is restricted and automatic deletion added, both tested: likelihood **2**, residual score **8**, Moderate; severity is still **4** | Section 5, "Example" |
| Later, exports replace patient names with tokens and drop the appointment type: the data is reduced, severity moves to **3** and the score is **6** | Section 5, "Example" |
| Security controls move a risk left; only a change to the data itself moves it down | Section 5, the figure's caption |
| **Four** treatment options: mitigate, avoid, transfer or share, accept | Section 6, the four tiles |
| Acceptance is a written, time-limited decision by the authorized role to carry a residual risk | Section 9, key term "Risk acceptance"; section 6, the "Accept" tile |
| Corvane ties authority and expiry to the residual band. Low: the process owner, **12** months. Moderate: the process owner, after the DPO's sign-off, **12** months. High: the executive sponsor, in writing, after the DPO's sign-off, **6** months. Critical: nobody; it must be treated or the processing stopped | Section 6, the table; knowledge check, question 4 |
| An acceptance that passes its expiry date reverts to untreated | Section 6, "Three further rules"; knowledge check, question 5 |
| Corvane's DPO never accepts risk; the DPO's sign-off records an independent view | Section 6, "Watch out" |
| The privacy risk register holds the results; the validation date is the column auditors use most: it shows whether a likelihood of **2** was earned | Section 7, first and last paragraphs |
| "Rescore three risks as harm to the individual": pick **three** entries from your risk register; take the differences to your DPO | Section 8, "In practice", steps 1 and 6 |
| Next lesson: "Impact assessments: screening, running and approving a DPIA" | The course outline (`course.json`) |

The only standard named aloud is ISO/IEC 27701; no law is named. No dates are said. The only periods said are the acceptance expiries, twelve months and six months.
