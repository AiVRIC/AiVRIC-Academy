# Video script: The registers: risk, threat and scenario

**Script, for approval.** RiskOps: Risk Operations, lesson 2 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-registers.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/riskops/registers.html` |
| Target length | 6½ to 7 minutes (silent timing 6.69) |
| Spoken words | about 955 |
| Chapters | The risk register · Assessing a risk · The threat register · The scenario library · Business processes |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "Ayvrick" (set in `_course.json`). RiskOps and CloudSignals are read as written, as is Harbor Group. AI in "AI use cases" is read as letters. "Check 4.1.3 failed" is written out for the voice as "Check four point one point three failed"; on screen it is in digits. RoPA and DPIAs are on screen only: AiVA says "records of processing activities" and "data protection impact assessments" in full. "Under-rate" should sound as two words, "under rate" (to be checked in the narrated render). The scenes file adds no `say` entry. Numbers are written as words: two refinements, forty-five minutes, five questions; on screen they are digits. Not said: GRC, ISO/IEC 27701, PIMS.

**Left to the written lesson.** The lesson has five teaching sections and the video has five beats, one each. Not in the video: that the register is the list of the risks the organization knows about, each assigned an owner and carried toward a decision (the definition carries it); that an honest register lets the organization answer "what are our top risks and what are we doing about them" without assembling the answer from scratch; that the likelihood-by-impact approach is the one the GRC course taught, and that a common scale lets a leader look at twenty risks and know which three to worry about first; the example of a risk with terrifying inherent severity but strong controls; that scenarios are a prompt to ask "what if this happened to us"; that mapping processes is what lets RiskOps assess impact in business terms rather than technical ones (the introduction says it once); the first sentence of the "Watch out" about an impressive-looking register mis-ranking its own risks (its closing question is said); that you cannot assess the privacy risk of processing nobody has recorded, and the pointer to the Foundations course "Building a Privacy Program: ISO/IEC 27701 and the PIMS"; one of the five "In practice" steps (start from a scenario), which the handoff does not list; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "An internet-facing database holding customer records is unencrypted", then "Check 4.1.3 failed", then "One is a register entry" with "The other is a finding that might feed one". They clear for the title card: "The registers: risk, threat and scenario".

**AiVA.**
Here's one line. An internet-facing database holding customer records is unencrypted.

Here's another. Check four point one point three failed.

One of them is a risk register entry. The other is a finding that might feed one.

Telling them apart is where this lesson starts.

## 2. Introduction (0:20)

**On screen.** Label "Lesson 2 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: write a register entry at the right level; assess inherent and residual risk; link active threats; use scenarios and business processes.

**AiVA.**
Welcome back to RiskOps: Risk Operations. The last lesson covered what RiskOps is: the decision system of record. This one is about the registers: risk, threat and scenario.

You'll write a register entry at the right level, assess it by inherent and residual risk, link active threats to the risks they affect, and use scenarios and business processes to assess impact in business terms.

## 3. Beat one: the risk register (0:47)

**On screen.** Title: "The risk register: the spine of the operation". Two panels. "Not an entry" on the left: the register is not a dumping ground for findings; "Check 4.1.3 failed" (said in the cold open) might feed an entry. "A register entry" on the right fills as AiVA reaches each point: a risk a leader would recognize; what it is and who owns it; how likely, and how much it would hurt; what is being done; the evidence. One line lands beneath: the lesson's definition of the risk register.

**AiVA.**
Start with the risk register. It's the central record of RiskOps, and everything else in this course hangs off it.

A register is not a dumping ground for findings. It's a considered list of the things that could actually hurt the organization, written at the level a leader would recognize.

Each entry captures the same core: what the risk is, who owns it, how likely it is and how much it would hurt, what is being done about it, and the evidence behind all of that.

Keeping the register honest, current and owned is the daily work of a risk analyst.

This lesson follows Harbor Group, building out its register from the findings its scans produce.

Here's the definition to keep. The risk register is the authoritative list of an organization's known risks, each identified, assessed, owned and tracked to a decision.

## 4. Beat two: assessing a risk (1:46)

**On screen.** The lesson's own figure: Identify (a real risk), Assess (inherent, then residual), Decide (treat or accept), with Threats and scenarios, and Business processes, feeding in. Four short notes appear beside it as AiVA speaks: likelihood by impact, on a common scale; inherent risk, before any controls; residual risk, after the controls you have; decide against the residual.

**AiVA.**
Next, assessing a risk. Identifying a risk is only the start. The register earns its keep by assessing each one, so they can be compared and ranked.

A register entry is identified, assessed by inherent then residual risk, and carried to a decision, informed by threats, scenarios and the processes at stake.

RiskOps uses a likelihood-by-impact approach. How likely is this to happen, and how bad would it be if it did? The two combine into a single rating that places the risk on a common scale.

Two refinements matter in practice. Inherent risk is how bad the risk is before any controls. Residual risk is what remains after the controls you actually have.

The gap between them is the value your controls provide. And the residual is what a decision is really made against.

So record both, rather than a single number. That keeps the register from flattering or frightening the reader.

## 5. Beat three: the threat register (2:49)

**On screen.** Title: "The threat register". Three columns, each appearing as AiVA reaches it: Threat register (the threats the organization is watching), CloudSignals threats view (a relevant item becomes a tracked threat, linked to the risks it bears on), Different speeds (risks are relatively stable; the threat landscape changes weekly). A box beneath lands the point: a fast-moving threat updates the urgency of a standing risk, without rewriting the risk.

**AiVA.**
Now the threat register. A risk is about what could go wrong for you. A threat is about what is active in the world.

The threat register tracks the threats the organization is watching, especially those being actively exploited, drawn from intelligence feeds and triaged against what you run.

It connects directly to the threats view in CloudSignals. An item judged relevant there can become a tracked threat here, linked to the risks it bears on.

That link turns "there's a new exploited vulnerability in the news" into "this threat raises the likelihood of our database-exposure risk, so we're watching it and may need to act".

Threats and risks stay separate but linked, because they move at different speeds. Your risks are relatively stable. The threat landscape changes weekly.

So linking them lets a fast-moving threat update the urgency of a standing risk, without rewriting the risk itself.

## 6. Beat four: the scenario library (3:51)

**On screen.** Title: "The scenario library". Four cards in two columns, each appearing as AiVA reaches it: Reusable scenarios, A tested structure, Consistent across analysts, Risks not suffered yet. One line lands beneath: a guard against blind spots.

**AiVA.**
Next, the scenario library. Not every risk assessment starts from a blank page.

The library holds reusable risk scenarios, the recognizable shapes of how things go wrong, such as a ransomware outbreak, a third-party breach or an insider exfiltration.

Starting an assessment from a scenario gives you a tested structure: the likely paths, the usual impacts, the controls that matter.

It makes assessments more consistent across analysts. Two people assessing the same kind of risk begin from the same shared picture, rather than each inventing their own.

Scenarios also help a team think about risks it has not suffered yet. It's easy to assess the fire you've already had, and miss the one you haven't.

So the library is a guard against the blind spots that come from assessing only what is already in front of you.

## 7. Beat five: business processes (4:48)

**On screen.** Title: "Business processes: where impact becomes real". Four rows, each appearing as AiVA reaches it: Business processes (the map), Same failure (different impact), An unmapped process (inflates risk), Privacy registers (AI use cases and processing activities, for RoPA and DPIAs). One line lands beneath: not only "how broken is this", but "what does it break".

**AiVA.**
Last, business processes. A technical risk only matters because of the business it threatens.

The business processes record maps the processes the organization runs, so a risk can be tied to what it would actually disrupt.

The same technical failure is a minor annoyance against a rarely used internal tool, and a crisis against the process that bills customers or ships orders.

A gap in that map inflates risk. An unmapped process is one whose importance nobody has written down, so a risk against it is easy to under-rate until it bites.

The same habit makes RiskOps strong for privacy work. It also holds a register of AI use cases and a register of processing activities.

Together they give a privacy team what it needs to maintain its records of processing activities, and to carry out data protection impact assessments.

So the question is never only "how broken is this", but "what does it break".

## 8. Recap (5:52)

**On screen.** "Three things to take with you", then three short lines: "An entry is a real risk" · "Record inherent and residual" · "Ask what it breaks".

**AiVA.**
Three things to take with you.

A register entry is a real risk, written at the level a leader would recognize.

Record both inherent and residual risk. A decision is made against the residual.

And tie each risk to a business process. The question is never only how broken is this, but what does it break.

## 9. Handoff (6:16)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (build a register entry), the knowledge check (five questions). Final card: "Next lesson: Treatments, acceptances and exceptions".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty-five minutes in a RiskOps workspace: write one register entry, assess it twice, link a threat, and tie it to a business process.

Then take the knowledge check: five questions on this lesson. The next lesson is Treatments, acceptances and exceptions. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| "An internet-facing database holding customer records is unencrypted" is a register entry; "Check 4.1.3 failed" is not, it is a finding that might feed one | Section 1, first paragraph; knowledge check, question 1 |
| Previous lesson: "What RiskOps is: the decision system of record" | The course outline (`course.json`) |
| The risk register is the central record of RiskOps, and everything else in this course hangs off it | Section 1, first paragraph |
| A register is not a dumping ground for findings; it is a considered list of the things that could actually hurt the organization, written at the level a leader would recognize | Section 1, first paragraph |
| Each entry captures the same core: what the risk is, who owns it, how likely it is and how much it would hurt, what is being done about it, and the evidence behind all of that | Section 1, second paragraph |
| Keeping the register honest, current and owned is the daily work of a risk analyst | Section 1, second paragraph |
| This lesson follows Harbor Group building out its register from the findings its scans produce | Section 1, second paragraph |
| The definition of the risk register, word for word | Section 1, "Definition" |
| Identifying a risk is only the start; the register earns its keep by assessing each one so they can be compared and ranked | Section 2, first paragraph |
| A register entry is identified, assessed by inherent then residual risk, and carried to a decision, informed by threats, scenarios and the processes at stake | The figure's caption, word for word |
| RiskOps uses the likelihood-by-impact approach: how likely is this to happen, and how bad would it be if it did, combined into a single rating that places the risk on a common scale | Section 2, first paragraph |
| **Two** refinements matter in practice: inherent risk is how bad the risk is before any controls; residual risk is what remains after the controls you actually have | Section 2, second paragraph |
| The gap between them is the value your controls provide, and the residual is what a decision is really made against | Section 2, second paragraph; knowledge check, question 2 |
| Recording both, rather than a single number, keeps the register from flattering or frightening the reader | Section 2, second paragraph |
| A risk is about what could go wrong for you; a threat is about what is active in the world | Section 3, first paragraph |
| The threat register tracks the threats the organization is watching, especially those being actively exploited, drawn from intelligence feeds and triaged against what you run | Section 3, first paragraph |
| It connects directly to the threats view in CloudSignals: an item judged relevant there can become a tracked threat here, linked to the risks it bears on | Section 3, first paragraph |
| The link turns "there is a new exploited vulnerability in the news" into "this threat raises the likelihood of our database-exposure risk, so we are watching it and may need to act" | Section 3, first paragraph |
| Threats and risks are separate but linked records because they move at different speeds: your risks are relatively stable; the threat landscape changes weekly | Section 3, second paragraph |
| Linking them lets a fast-moving threat update the urgency of a standing risk without rewriting the risk itself | Section 3, second paragraph; knowledge check, question 3 |
| Not every risk assessment starts from a blank page; the scenario library holds reusable risk scenarios, the recognizable shapes of how things go wrong, such as a ransomware outbreak, a third-party breach or an insider exfiltration | Section 4, first paragraph |
| Starting an assessment from a scenario gives you a tested structure: the likely paths, the usual impacts, the controls that matter | Section 4, first paragraph |
| It makes assessments more consistent across analysts, because two people assessing the same kind of risk begin from the same shared picture rather than each inventing their own | Section 4, first paragraph; knowledge check, question 4 |
| Scenarios also help a team think about risks it has not suffered yet; it is easy to assess the fire you have already had and miss the one you have not | Section 4, second paragraph |
| The library is a guard against the blind spots that come from assessing only what is already in front of you | Section 4, second paragraph |
| A technical risk only matters because of the business it threatens; the business processes record maps the processes the organization runs, so a risk can be tied to what it would actually disrupt | Section 5, first paragraph |
| The same technical failure is a minor annoyance against a rarely used internal tool and a crisis against the process that bills customers or ships orders | Section 5, first paragraph |
| A gap in that map inflates risk: an unmapped process is one whose importance nobody has written down, so a risk against it is easy to under-rate until it bites | Section 5, first paragraph; knowledge check, question 5 |
| The same habit makes RiskOps strong for privacy work; it holds a register of AI use cases and a register of processing activities; together they give a privacy team what it needs to maintain its records of processing activities and to carry out data protection impact assessments | Section 5, last paragraph |
| The question is never only "how broken is this" but "what does it break" | Section 5, "Watch out" |
| "Tie each risk to a business process" (the recap's wording) | Section 5, first paragraph ("so a risk can be tied to what it would actually disrupt"); "In practice", step 5 ("Tie it to a process") |
| "In practice": about **forty-five** minutes in a RiskOps workspace; write one entry, assess it twice, link a threat, tie it to a process | Section 6, "In practice", steps 1, 2, 3 and 5 |
| The knowledge check has **five** questions | `registers.json`, `checks` |
| Next lesson: "Treatments, acceptances and exceptions" | The course outline (`course.json`) |

No standard, law, date or price is said. The only company named is Harbor Group; the only products named are RiskOps and CloudSignals, each as the lesson names it.
