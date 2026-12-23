# Video script: The control baseline and the crosswalk

**Script, for approval.** AiVRIC Enterprise Vision, lesson 3 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `03-control-baseline.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/enterprise-vision/control-baseline.html` |
| Target length | 6½ to 7 minutes |
| Spoken words | about 930 |
| Chapters | One control set · Getting a baseline in · The crosswalk · Status, owner and evidence · Publishing to RiskOps |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva" and AiVRIC: "Ayvrick"; SOC 2: "sock two"; ISO 27001: "ISO twenty-seven thousand and one"; HIPAA: "hippa" (all set in `_course.json`). RiskOps and Enterprise Vision are read as written. "Plan of action and milestones" is said in full, in beat four and in the next lesson's title; POA&M is on screen only. Numbers are written as words: one control, two ways, three frameworks, five frameworks; on screen they are digits. The starter baseline's question codes (SB-01 to SB-23), PCI DSS and NIST 800-53 are on screen only and are not said. This lesson adds no `say` entry.

**Left to the written lesson.** The lesson has five teaching sections and the video has five beats, one each. Not in the video: that the GRC Management course made the case for one control set; Harbor Group, which the lesson follows standing up its baseline (the video does not need the example); the question codes of the starter baseline (on screen only); the six functions a control is drawn from (Govern, Identify, Protect, Detect, Respond, Recover) and the "NIST-shaped reader"; the three frameworks in the figure that AiVA does not name (HIPAA access management, PCI DSS Requirement 7, NIST 800-53 AC-2; on screen in the lesson's figure); the example of a company running SOC 2 that is asked for ISO 27001, beyond the cold open; step four of "In practice" (assign and evidence one); and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "You run SOC 2. Now: ISO 27001" with "Asked for by a large customer" beneath; "You don't start over" with "Most of the work is already mapped" beneath; "The crosswalk shows what's left" with "Only the requirements that still need a control". They clear for the title card: "The control baseline and the crosswalk".

**AiVA.**
Your company runs SOC 2. Then a large customer asks for ISO 27001.

You don't start over. Most of the work is already mapped.

And the crosswalk shows exactly which requirements still need a control.

That's what a control baseline gives you. Here's how to build one.

## 2. Introduction (0:25)

**On screen.** Label "Lesson 3 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: getting a baseline in; the crosswalk; status, owner and evidence; publishing to RiskOps.

**AiVA.**
Welcome back to AiVRIC Enterprise Vision. The last lesson covered the estate: posture, assets, landscape and threats. This one is about the control baseline.

You'll choose how to get a baseline in, and follow the crosswalk from one control to many frameworks.

Then you'll record an honest status, with an owner and evidence, and see what publishing to RiskOps changes. Think of this video as the map.

## 3. Beat one: one control set, not one per framework (0:54)

**On screen.** Three columns, one at a time: "One catalog" (the controls the organization relies on); "Once" (each control owned, assessed and evidenced once); "Many frameworks" (the same control and the same evidence). Then a definition box with the lesson's definition of the control baseline.

**AiVA.**
Start with the idea. An organization should run one set of controls, and answer many frameworks from it. The Control Baseline is where Enterprise Vision makes that real.

It's a single catalog of the controls the organization relies on. Each one is owned, assessed and evidenced once, and crosswalked to every framework it helps satisfy.

A requirement in SOC 2, ISO 27001 or HIPAA points at the same control and the same evidence. So one piece of work answers all three.

The catalog is based on a Secure Controls Framework structure: a superset that other frameworks map onto, with overlays for the baseline, insurance and regulatory views.

Here's the definition to keep. The control baseline is the organization's single, owned set of controls, assessed once and crosswalked to the frameworks it answers.

## 4. Beat two: getting a baseline in (1:52)

**On screen.** Two panels. "Import a catalog" fills on the left: as a workbook; the catalog, its mappings, the overlays; exports back out the same route. "The starter baseline" fills on the right: guided questions, SB-01 to SB-23; a sensible first control set; then you refine. One line lands beneath: prune, marking a control out of scope with a reason.

**AiVA.**
Next, getting a baseline in. There are two ways to start, and which you choose depends on how much you already have.

If you already run a control set, import it as a workbook. The catalog, its mappings and the overlays come in as a spreadsheet. The same route exports the baseline back out for an auditor.

If you're starting from nothing, use the guided starter baseline. It asks a short sequence of questions, and produces a sensible first control set you then refine.

Either way, you end with a catalog of controls, each with a code, an objective and a function. Controls carry a lifecycle of Active, Draft or Retired.

Then prune. A control that doesn't apply to how the organization actually runs is marked out of scope, with a reason.

That keeps the catalog a true picture of what the organization relies on, not a generic checklist.

## 5. Beat three: the crosswalk (2:53)

**On screen.** The lesson's own figure: one control, access reviews, mapped to a requirement in five frameworks. Four short notes appear beside it as AiVA speaks: one control, five frameworks; points at the control and its evidence; the second framework reuses what is mapped; mapping gaps, not rebuilding.

**AiVA.**
Now the crosswalk. A crosswalk is the mapping from one control to the framework requirements it satisfies.

Take access reviews. Through the crosswalk, that one well-run control answers a requirement in five frameworks at once, from SOC 2 logical access to ISO 27001 access rights.

It's the mechanism that lets one baseline answer many frameworks. Map a control once, and every framework that requirement belongs to lights up against it.

When an auditor asks how you meet a specific SOC 2 criterion, the crosswalk points straight at the control and its evidence.

The payoff grows with every framework you add. The first costs a full assessment. The second mostly reuses the controls already mapped, and you assess only what's genuinely new.

So adding a framework is a matter of mapping gaps, not rebuilding a program. One honest baseline is cheaper to keep than several parallel lists that drift apart over time.

## 6. Beat four: status, ownership and evidence (4:00)

**On screen.** Six cards, one per status as AiVA names it, each with the lesson's meaning: Fully Implemented, Largely Implemented, Partially Implemented, In-Review, Not Reviewed, Not Implemented. One line lands beneath with the seventh status: Not Applicable is out of scope, with a reason.

**AiVA.**
Next, status, ownership and evidence. A baseline is only worth as much as it's honest about where the organization actually stands.

So the range of statuses is deliberately finer than a pass or fail. Partial work isn't rounded up or down.

Fully Implemented means in place and operating as described. Largely Implemented is mostly in place, with a known gap. Partially Implemented is started, with substantial work left. In-Review means being assessed now.

Watch two that look alike. Not Reviewed means nobody has looked. Not Implemented means someone looked, and it isn't there. Collapsing the two hides how much of the baseline is still unknown.

The last status is Not Applicable: out of scope, with a reason.

Each control is assigned to a business entity and an owner, and carries evidence links to the storage where the proof lives.

It also carries comments, and links to any plan of action and milestones items raised against it.

A control with a status but no owner and no evidence is a claim, not an assessment.

## 7. Beat five: publishing controls to RiskOps (5:07)

**On screen.** Three steps in a row, one at a time: "Build and assess" (in Enterprise Vision); "Publish" (controls, evidence links, the control set); "RiskOps holds" (the authoritative status; Enterprise Vision shows it). One line lands beneath: self-managed, the baseline lives locally until that link is made.

**AiVA.**
Last, publishing. Remember that Enterprise Vision reports, and does not own the system of record.

You build and assess the baseline in Enterprise Vision. When the workspace is linked to RiskOps, the baseline is published to it.

The controls, their evidence links and the active control set are sent across, so the decide stage governs them.

From that point, RiskOps carries the authoritative control status, and Enterprise Vision presents it.

In a self-managed workspace, the baseline lives locally until that link is made.

So check the mode. It tells you whether the workspace would publish the baseline to RiskOps, or keep it local.

## 8. Recap (5:47)

**On screen.** "Three things to take with you", then three short lines: "One control set, many frameworks" · "An honest status, an owner, evidence" · "Linked to RiskOps: published to it".

**AiVA.**
Three things to take with you.

One control set, assessed once, answers many frameworks through the crosswalk.

Record an honest status. Not Reviewed and Not Implemented are different answers, and a status with no owner and no evidence is a claim.

Once the workspace is linked to RiskOps, the baseline is published to it, and RiskOps holds the authoritative status.

## 9. Handoff (6:15)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: Decisions, risk appetite and the POA&M".

**AiVA.**
Now it's your turn. Work through the lesson below, then stand up a baseline in the demo workspace: choose a start, follow one crosswalk, and set three statuses.

Then take the knowledge check. The next lesson is Decisions, risk appetite and the plan of action and milestones. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A company that runs SOC 2 and is then asked for ISO 27001 by a large customer does not start over: most of the work is already mapped, and the crosswalk shows exactly which requirements still need a control | Section 3, second paragraph |
| The course is AiVRIC Enterprise Vision; the lesson is The control baseline and the crosswalk; the previous lesson is The estate: posture, assets, landscape and threats | `course.json` |
| Choose how to get a baseline in; record an honest status, owner and evidence; what publishing to RiskOps changes | The lesson's objectives (`control-baseline.json`) |
| An organization should run one set of controls and answer many frameworks from it; the Control Baseline is where Enterprise Vision makes that real | Section 1, first paragraph |
| A single catalog of the controls the organization relies on, each one owned, assessed and evidenced once, and crosswalked to every framework it helps satisfy | Section 1, first paragraph |
| A requirement in SOC 2, ISO 27001 or HIPAA points at the same control and the same evidence, so one piece of work answers all three | Section 1, first paragraph |
| The catalog is based on a Secure Controls Framework structure, a superset that other frameworks map onto, with overlays for the baseline, insurance and regulatory views | Section 1, second paragraph |
| The definition of the control baseline, word for word | Section 1, "Definition" |
| Two ways to start; which you choose depends on how much you already have | Section 2, first paragraph |
| If you already run a control set, import it as a workbook; the catalog, its mappings and the overlays come in as a spreadsheet; the same route exports the baseline back out for an auditor | Section 2, "Import a catalog" |
| If you are starting from nothing, the guided starter baseline asks a short sequence of questions and produces a sensible first control set you then refine | Section 2, "The starter baseline" |
| The questions are coded SB-01 through SB-23 (on screen only) | Section 2, "The starter baseline"; key terms |
| Either way you end with a catalog of controls, each with a code, an objective and a function; controls carry a lifecycle of Active, Draft or Retired | Section 2, last paragraph |
| Prune: a control that does not apply to how the organization actually runs is marked out of scope with a reason, so the catalog stays a true picture of what the organization relies on rather than a generic checklist | Section 2, last paragraph |
| A crosswalk is the mapping from one control to the framework requirements it satisfies | Section 3, first paragraph; key terms |
| Access reviews: one well-run control answers a requirement in five frameworks at once through the crosswalk; SOC 2 · CC6 logical access; ISO 27001 · A.5.18 access rights | Section 3, the figure and its caption |
| The mechanism that lets one baseline answer many frameworks: map a control once, and every framework that requirement belongs to lights up against it | Section 3, first paragraph |
| When an auditor asks how you meet a specific SOC 2 criterion, the crosswalk points straight at the control and its evidence | Section 3, first paragraph |
| The payoff grows with every framework you add; the first framework costs a full assessment; the second mostly reuses the controls already mapped, and you assess only what is genuinely new | Section 3, second paragraph |
| Adding a framework is a matter of mapping gaps rather than rebuilding a programme; one honest baseline is cheaper to keep than several parallel lists that drift apart over time | Section 3, second paragraph |
| A baseline is only worth as much as it is honest about where the organization actually stands; the range is deliberately finer than a pass or fail, so partial work is not rounded up or down | Section 4, first paragraph |
| Fully Implemented: in place and operating as described. Largely Implemented: mostly in place, with a known gap. Partially Implemented: started, with substantial work left. In-Review: being assessed now. Not Applicable: out of scope, with a reason | Section 4, the table |
| Not Reviewed means nobody has looked; Not Implemented means someone looked and it is not there; collapsing the two hides how much of the baseline is still unknown | Section 4, "Watch out" |
| Not Reviewed: no assessment has been made yet; Not Implemented: not in place (on screen) | Section 4, the table |
| Each control is assigned to a business entity and an owner, and carries evidence links to the storage where the proof lives | Section 4, the paragraph after the table |
| A control also carries comments and links to any POA&M items raised against it | Section 4, the paragraph after the table |
| A control with a status but no owner and no evidence is a claim, not an assessment | Section 4, the paragraph after the table |
| Enterprise Vision reports and does not own the system of record | Section 5, first paragraph |
| Build and assess the baseline in Enterprise Vision | Section 5, the list |
| When the workspace is linked to RiskOps, the baseline is published to it: the controls, their evidence links and the active control set are sent across so the decide stage governs them | Section 5, first paragraph |
| From that point RiskOps carries the authoritative control status, and Enterprise Vision presents it | Section 5, first paragraph |
| In a self-managed workspace the baseline lives locally until that link is made | Section 5, first paragraph |
| Check the mode: decide whether this workspace would publish the baseline to RiskOps or keep it local | Section 6, step 5 |
| "In practice": stand up a baseline in the demo workspace; choose a start, follow one crosswalk, set three statuses | Section 6, the heading, the opening line and steps 1 to 3 |
| The knowledge check has five questions (on screen only) | The lesson's knowledge check (`control-baseline.json`) |
| Next lesson: "Decisions, risk appetite and the POA&M" (said as "the plan of action and milestones") | The course outline (`course.json`) |
