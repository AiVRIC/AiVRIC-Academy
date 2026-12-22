# Video script: Impact assessments: screening, running and approving a DPIA

**Script, for approval.** Building a Privacy Program: ISO/IEC 27701 and the PIMS, lesson 6 of 10. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `06-dpia.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/privacy-program/dpia.html` |
| Target length | About 6¾ minutes (6.75 in the silent timing check) |
| Spoken words | about 960 (957 by count) |
| Chapters | Trigger: processing, not score · The screening questionnaire · What a DPIA contains · Approval and prior consultation · AI: a worked case |
| Bridge | None. This course names no product |

**Pronunciation.** GDPR: "G D P R" (set in `_course.json`). DPIA, DPO and AI are left as written; the voice reads them as letters. Corvane and rota are read as written. The scenes file adds no `say` entries. Numbers are written as words: Article thirty-five, Article thirty-six, nine criteria, two or more, three outcomes, four parts, three kinds of input, five stages, severity of four or more, likelihood of three or more, a score of six, ten to twenty questions, three activities; on screen they are digits ("9 criteria: 2 or more", "Article 35: 4 parts", "severity 4 or more and likelihood 3 or more", "Score 6, Moderate", "10 to 20 plain questions"), except in titles and in the lesson's own figure ("Five approval stages"). The record of processing is said in full; "RoPA" appears only inside the lesson's own figure. The Statement of Applicability is said in full, once, in the next lesson's title. Not said: ISO/IEC 27701 and ISO/IEC 29134, "the CISO's team", the edition year, and the residual likelihood and severity of the worked case (2 and 3), of which AiVA gives only the score.

**Left to the written lesson.** The reference to Data Security and Privacy Fundamentals, and that ISO/IEC 27701 calls the activity a privacy impact assessment and has a controller control on it; who usually guesses the score (the project lead who wants to ship); the national authorities' own lists, and the advice to build the questionnaire from current guidance and map each question to its source; the six question themes with their example questions and weights, and the full list of five possible answers; what a limited assessment holds, and that the signed questionnaire is kept as evidence; wiring screening into product intake, vendor onboarding and architecture review; ISO/IEC 29134; what the description holds, the lawful basis in the necessity section, inherent and residual values, and that a planned but unvalidated measure does not lower the residual score; what the template adds (transfers, the consultation record, the DPO's advice, the determination and the review date), and that every DPIA risk also gets a line in the risk register; making a full DPIA outcome block release; recording where the DPO's advice is not followed, the examples of how individuals' views are sought, and writing down the reason when they are not sought; the processor's duty to assist, which AiVA keeps only as the assessment pack going to customers; that the system owner accepts ownership of the measures, the full list of what the privacy reviewer confirms, that security is the CISO's team, and that the executive accepts within the limits the methodology sets; that a DPO objection is escalated to the board, and why the DPO does not accept risk; that the determination is a short reasoned record written with the DPO's advice, that processing does not start while the question is open, and the advice to confirm the threshold with counsel; when a DPIA is reviewed; the GDPR's restriction on solely automated decisions and the reference to AI Governance Fundamentals; in the worked case, what the feature predicts from, which answers were which weight, the reasons shown and changes logged, the residual likelihood and severity, and that the pack recorded Corvane's threshold as not met; the three questions for any AI DPIA, of which AiVA keeps the last; the last three steps of "In practice" (the backlog, the approvers, connecting to change); and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A new feature monitors employees", then "The engineering lead: it needs no DPIA" with "Encryption and access controls bring its risk score down to Low" beneath it, then "It is still a system that monitors employees" with "Encrypting it does not change what it is". They clear for the title card: "Impact assessments: screening, running and approving a DPIA".

**AiVA.**
A new feature monitors employees.

The engineering lead says it needs no DPIA: encryption and access controls bring its risk score down to low.

But encrypting a system that monitors employees does not stop it being a system that monitors employees.

So what should trigger one? That's this lesson.

## 2. Introduction (0:21)

**On screen.** Label "Lesson 6 of 10" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: why the trigger is the processing, not the score; a screening questionnaire with 3 outcomes; what a DPIA contains, and who is consulted; staged approval and prior consultation.

**AiVA.**
Welcome back. The last lesson covered privacy risk: scoring harm to the individual. This one is about impact assessments: screening, running and approving a DPIA.

You'll learn what triggers a DPIA, how to screen for one, what it contains and who is consulted, and how approval and prior consultation work.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: the trigger is the processing, not the score (0:48)

**On screen.** Title: "The trigger is the processing, not the score". Two panels. "Trigger on the risk score" on the left, under "Tempting", fills with the two reasons it fails as AiVA gives them. "Trigger on the processing" on the right, under "The legal test", fills with what the test looks at, then DPIA screening and what it decides. One line lands beneath as AiVA closes: "Risk scoring happens inside the DPIA, once screening says one is needed."

**AiVA.**
Start with the trigger. Article thirty-five of the GDPR requires a DPIA where processing is likely to result in a high risk to people.

It's tempting to run one when the risk score lands in the high band. But the score is an output of analysis that has not happened yet, so someone has to guess it.

And a score can be argued down with controls, while the legal test looks at what the processing is: who it concerns, what it does to them, and at what scale.

So the trigger is DPIA screening: a short, recorded test of the nature of a processing activity, asked before any risk is scored.

It decides whether a full impact assessment, a limited one or none is required. Risk scoring happens inside the DPIA, once screening says one is needed.

## 4. Beat two: the screening questionnaire (1:46)

**On screen.** The lesson's own figure: new or changed processing, the screening questionnaire, the three outcomes, then approval, prior consultation and the records. It appears as AiVA names the questionnaire. Four short notes appear beside it as AiVA reaches them: "9 criteria: 2 or more usually needs a DPIA", "Plain questions a product manager can answer", "Runs when a record of processing entry is created or materially changed" and "Without the rule, the easy way out is not to find out".

**AiVA.**
Next, the screening questionnaire. The European data protection authorities list nine criteria that point to likely high risk. Processing that meets two or more usually needs a DPIA.

A questionnaire turns those criteria into plain questions a product manager can answer without a lawyer in the room.

It runs whenever a record of processing entry is created or materially changed. At Corvane, the company this course follows, each question is weighted high or moderate.

One rule keeps it honest: partial and unknown count as yes. Without it, the easiest way to avoid a DPIA is not to find out.

Three outcomes follow. Any high trigger, or two or more moderate ones: a full DPIA. Exactly one moderate trigger: a limited assessment. No triggers: no DPIA, recorded.

A full DPIA goes on to approval. Every screening ends in a record, even when no assessment is needed.

## 5. Beat three: what a DPIA contains, and who is consulted (2:46)

**On screen.** Title: "What a DPIA contains, and who is consulted". "A DPIA" in the centre, with "Article 35: 4 parts" beneath it. The four parts take the corners as AiVA names them: Description, Necessity and proportionality, Risks to individuals, Measures. Three chips appear beneath for the three kinds of input: "The DPO's advice", "The individuals' views", "The builders and suppliers". They give way to one line: "Written after launch, the assessment is late".

**AiVA.**
Now, what a DPIA contains. Article thirty-five sets a minimum content of four parts.

A description of the processing, pulled from the record of processing entry. Necessity and proportionality: could the purpose be met with less data, or a less intrusive method?

Risks to individuals, scored as harm to the person, not the company. And measures: the safeguards that address each risk, with an owner, a date and evidence.

A DPIA written by one person mostly records that person's assumptions. So record three kinds of input.

The DPO's advice, which the GDPR requires the controller to seek. The views of the individuals affected, where appropriate. And the builders and suppliers, who know what the system really does.

A DPIA written after launch is a description of a decision already made. If the necessity section cannot change the design, the assessment is late.

## 6. Beat four: approval stages and prior consultation (3:47)

**On screen.** Title: "Five approval stages, then the last gate". Five steps in a row, each appearing as AiVA names it: System owner, Privacy, Security, Legal, Executive, each with what that stage confirms. One line lands beneath when AiVA gives Corvane's rule: "Prior consultation: Corvane's threshold is residual severity 4 or more and likelihood 3 or more."

**AiVA.**
Next, approval and prior consultation. Approval is staged, so each reviewer signs for what they are competent to judge. Corvane uses five stages.

The system owner confirms the description is accurate. Privacy, a reviewer who did not prepare the DPIA, confirms it follows the methodology. Security confirms the security measures exist and have been validated.

Legal confirms the legal analysis, contracts and transfer position. And the executive sponsor accepts the residual risk.

The DPO sits beside this chain, not inside it. The DPO advises and records a sign-off or an objection, but does not accept risk.

Prior consultation is the last gate. Under Article thirty-six of the GDPR, a controller must consult the supervisory authority before starting, where the DPIA shows a high risk that its measures do not reduce.

The law gives no number, so choose one. Corvane writes a prior-consultation determination whenever a residual risk has severity of four or more and likelihood of three or more.

## 7. Beat five: AI and automated decisions, a worked case (4:54)

**On screen.** Title: "A worked case: Corvane's rota-suggestion feature". Five rows, each appearing as AiVA reaches it: Screening (outcome: full DPIA), Necessity (data reduced), Consultation (a missed risk), Residual risk (score 6, Moderate), and, set apart, Model update (back to screening).

**AiVA.**
Last, AI and automated decisions. AI features tend to trip several screening questions at once: they evaluate people, they are new, and their output often shapes a decision.

Corvane screened its rota-suggestion feature, which proposes weekly staff schedules. Three answers were yes. A fourth was unknown: nobody could say whether absence reasons included health information. It counted as yes: a full DPIA.

The necessity analysis found that absence reasons added nothing the model needed. Removing them lowered severity, because the data itself was reduced.

A staff forum at one clinic customer raised a risk the team had missed: part-time staff kept getting the unpopular shifts. Corvane added a fairness check and a real manager review.

Residual risk came out at a score of six, moderate. Corvane is the processor here, so its assessment pack went to customers. As controllers, the DPIA duty is theirs.

And a model update changes the processing. So it goes back through screening.

## 8. Recap (5:59)

**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "The trigger is the processing, not the score" · "A DPIA must be able to change the design" · "The DPO advises, and does not accept risk".

**AiVA.**
Three things to take with you.

The trigger is the processing, not the score. Screen first, and count partial and unknown as yes.

A DPIA must be able to change the design. Written after launch, it's late.

And the DPO advises, but does not accept risk. Prior consultation is the last gate before processing starts.

## 9. Handoff (6:22)

**On screen.** Three steps for the page beneath the player: work through the lesson; build and test a screening questionnaire; take the knowledge check. Final card: "Next lesson: Controls and the Statement of Applicability".

**AiVA.**
Now it's your turn. Work through the lesson below, then build and test a screening questionnaire. Draft ten to twenty plain questions, weight them, and test them on three activities.

Then take the knowledge check. The next lesson is Controls and the Statement of Applicability. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| An engineering lead argues that a new employee-monitoring feature needs no DPIA because encryption and access controls bring its risk score down to Low | Knowledge check, question 2 |
| Encrypting a system that monitors employees does not stop it being a system that monitors employees | Section 1, second paragraph |
| Previous lesson: "Privacy risk: scoring harm to the individual". This lesson: "Impact assessments: screening, running and approving a DPIA" | The course outline (`course.json`) |
| What the lesson covers: what triggers a DPIA; screening; what a DPIA contains and who is consulted; approval and prior consultation | The lesson's objectives (`dpia.json`); section headings 3, 4 and 5 |
| GDPR Article **35** requires a DPIA where processing is likely to result in a high risk to people | Section 1, first paragraph |
| It is tempting to run a DPIA when the score lands in the High band; the score is an output of analysis that has not happened yet, so someone has to guess it; a score can be argued down with controls, while the legal test looks at what the processing is: who it concerns, what it does to them and at what scale | Section 1, second paragraph |
| The definition of DPIA screening, word for word, said in two sentences | Section 1, "Definition" |
| Risk scoring happens inside the DPIA, once screening has said one is needed (said as "says") | Section 1, last paragraph |
| The European data protection authorities list **nine** criteria that point to likely high risk; processing that meets **two** or more usually needs a DPIA | Section 2, first paragraph |
| A screening questionnaire turns them into plain questions a product manager can answer without a lawyer in the room | Section 2, first paragraph |
| Screening runs whenever a record of processing entry is created or materially changed | Section 2, last paragraph |
| In Corvane's design each question is weighted High or Moderate | Section 2, second paragraph |
| Partial and Unknown count as Yes; without that rule, the easiest way to avoid a DPIA is not to find out | Section 2, the paragraph after the table; knowledge check, question 1 |
| **Three** outcomes: any High trigger, or two or more Moderate triggers, a full DPIA; exactly one Moderate trigger, a limited assessment; no triggers, no DPIA, recorded | Section 2, the list |
| A full DPIA goes on to the approval stages; every screening ends in a record, including the ones that conclude no assessment is needed | Section 2, the figure and its caption |
| Article **35** sets a minimum content of **four** parts: description, pulled from the record of processing entry; necessity and proportionality (less data, or a less intrusive method); risks to individuals, as harm to the person and not to the company; measures, with an owner, a date and evidence | Section 3, first paragraph and the four tiles |
| A DPIA written by one person mostly records that person's assumptions; **three** kinds of input, each recorded | Section 4, first paragraph |
| The GDPR requires the controller to seek the DPO's advice; the views of the people affected, where appropriate; the builders and suppliers know what the system really does | Section 4, the three tiles |
| A DPIA written after launch is a description of a decision already made; if the necessity section cannot change the design, the assessment is late | Section 3, "Watch out" |
| Approval is staged so that each reviewer signs for what they are competent to judge; Corvane uses **five** stages | Section 5, first paragraph |
| System owner: the description is accurate. Privacy, a reviewer who did not prepare the DPIA: it follows the methodology. Security: the security measures exist and have been validated. Legal: the legal analysis, contracts and transfer position. The executive sponsor accepts the residual risk | Section 5, the list |
| The DPO sits beside this chain, not inside it; the DPO advises, records a sign-off or an objection, and does not accept risk | Section 5, the paragraph after the list; knowledge check, question 3 |
| Prior consultation is the last gate; under GDPR Article **36**, a controller must consult the supervisory authority before starting where the DPIA shows a high risk that the controller's measures do not reduce | Section 5, third paragraph |
| The law does not give a number, so the program has to choose one; Corvane writes a prior-consultation determination whenever a residual risk has severity of **4** or more and likelihood of **3** or more | Section 5, third paragraph; knowledge check, question 4 |
| AI features tend to trip several screening questions at once: they evaluate people, they are new, and their output often shapes a decision | Section 6, first paragraph |
| Corvane screened its rota-suggestion feature, which proposes weekly staff schedules; **three** answers were Yes; a fourth was Unknown (nobody could say whether absence reasons included health information), so it counted as Yes; outcome: full DPIA | Section 6, "Example" |
| The necessity analysis found that absence reasons added nothing the model needed; removing them lowered severity because the data itself was reduced | Section 6, "Example" |
| A staff forum at one clinic customer raised a risk the team had missed: part-time staff kept getting the unpopular shifts; Corvane added a fairness check and made manager review a real step | Section 6, "Example" |
| Residual risk came out at a score of **6**, Moderate; the pack went to customers | Section 6, "Example" |
| Corvane is the processor; its customers are the controllers, and the duty to carry out a DPIA on their use of the product is theirs | Section 4, last paragraph; knowledge check, question 5 |
| A model update changes the processing, so it goes back through screening | Section 6, last paragraph |
| "Build and test a screening questionnaire": draft **ten** to **twenty** plain questions, weight them, test on **three** activities | Section 7, "In practice", steps 1 to 3 |
| Next lesson: "Controls and the Statement of Applicability" | The course outline (`course.json`) |

No standard is named aloud. The only law is the GDPR, with Articles 35 and 36, which the lesson itself names. No dates or deadlines are said.
