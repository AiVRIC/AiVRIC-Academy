# Video script: What Enterprise Vision is, and how it fits the platform

**Script, for approval.** AiVRIC Enterprise Vision, lesson 1 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-what-enterprise-vision-is.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/enterprise-vision/what-enterprise-vision-is.html` |
| Target length | 6½ to 7 minutes |
| Spoken words | about 955 |
| Chapters | What Enterprise Vision is · Signal, Decide, Act, Show · Two modes · Scopes · Honest about missing data |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva" and AiVRIC: "Ayvrick"; AIRE: "air"; AISignals: "A I Signals"; CISO: "see-so"; EU: "E U" (all set in `_course.json`). RiskOps, CloudSignals, Enterprise Vision and Client Vision are read as written. AI and GRC in capitals are read as letters. "Plan of action and milestones" is said in full; POA&M is on screen only. Harbor Group is read as written. Numbers are written as words: four stages, two ways, thirty minutes; "a zero" is said as a word and shown as the digit 0. This lesson adds no `say` entry.

**Left to the written lesson.** The lesson has five teaching sections and the video has five beats, one each. Not in the video: that every signal the platform gathers lands in one estate view with a board-grade narrative on top; that the examples are shown on sample data; the stage names as headings beyond what AiVA says (they are also on screen, in the lesson's figure); the decided-in-RiskOps message that a refused write returns; the Corporate business unit; "0.0%" as a second example of a number standing in for a missing input; the words "No signal" from the knowledge check; that a report is produced for a scope; steps four and five of "In practice" (read a provenance chip, spot a missing input); and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "The accept button isn't there" with "An analyst, about to accept a risk" beneath; "Open in RiskOps" with "A link in its place. The page isn't broken" beneath; "Governed by RiskOps" with "The decision is made there" beneath. They clear for the title card: "What Enterprise Vision is, and how it fits the platform".

**AiVA.**
An analyst opens the registers to accept a risk. The accept button isn't there.

In its place is a link: Open in RiskOps. The page isn't broken.

The workspace is governed by RiskOps, so the decision is made there.

To see why, you need to know what Enterprise Vision is, and what it doesn't own.

## 2. Introduction (0:25)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for AiVRIC Enterprise Vision.

In this lesson you'll learn where Enterprise Vision sits in the platform, the two modes it runs in, and how to read scopes and the honesty rules on screen.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: what Enterprise Vision is (0:52)

**On screen.** Three columns, one at a time: "The workspace" (a company's own security, risk and compliance program), "Who it's for" (the CISO, the head of risk or the GRC lead, and their analysts), "What it doesn't do" (scan clouds, or run the risk register of record). Then a definition box with the lesson's definition.

**AiVA.**
Start with what Enterprise Vision is. It's the workspace a company runs its own security, risk and compliance program in.

It's built for the person who owns posture directly: the CISO, the head of risk or the GRC lead, and the analysts who work the program with them.

It's the reporting and workspace layer of a larger platform. It doesn't scan clouds itself, and it doesn't run the risk register of record.

It reads what the rest of the platform produces, gives people a place to work, and turns the result into something leadership can act on.

Here's the definition to keep. Enterprise Vision is the self-run edition of the AiVRIC workspace: one enterprise, its own program, its own data, reporting on the signals it connects.

## 4. Beat two: Signal, Decide, Act, Show (1:52)

**On screen.** The lesson's own figure: the four stages with the app in each (CloudSignals and AISignals, RiskOps, AIRE Agentic Mesh, Enterprise Vision), and signed events between them. Four short notes appear beside it as AiVA reaches each stage: detect and publish; the system of record for risk; remediation, on the record; presents the whole program.

**AiVA.**
Next, where it sits. The platform is built as four stages, and each AiVRIC app has one job in the chain.

Signal. CloudSignals senses cloud posture, and AISignals senses the AI you run. They detect findings and publish them to RiskOps. They decide nothing downstream of detection.

Decide. RiskOps is the system of record for risk, and the hub that aggregates and normalizes findings across every Signals app. Findings become issues, treatments and acceptances there, owned by named people.

Act. AIRE Agentic Mesh carries out remediation under a governed trust ladder, and keeps a hash-chained record of what it changed.

Show. Enterprise Vision and Client Vision connect to RiskOps and present the whole program: posture, decisions, the roadmap and the reports the business reads.

Keeping the stages separate lets the apps stay small and exchange signed events, instead of reading each other's databases. Enterprise Vision is the Show stage.

## 5. Beat three: Vision reports, in two modes (2:58)

**On screen.** Two panels. "Self-managed" fills on the left: its own local registers; you decide here; how a company starts. "Governed by RiskOps" fills on the right: registers are a read-through view; an Open in RiskOps link; writes are refused here. One line lands beneath: check the mode before you teach someone to accept a risk.

**AiVA.**
Now the most important rule to learn first: what Enterprise Vision does not own.

Risks, controls, plan of action and milestones items, exceptions, evidence and approvals belong to RiskOps, the decide stage. Enterprise Vision presents them, but the authoritative copy lives in the system of record.

That keeps one answer to every question, no matter which app you opened. It also produces two ways to run the workspace.

Self-managed. The workspace keeps its own local registers. You make treatment and acceptance decisions here, and Enterprise Vision holds them. This is how a company starts, before it adopts RiskOps as its system of record.

Governed by RiskOps. Once the workspace is linked, the registers become a read-through view. The decision buttons give way to an Open in RiskOps link, and writes are refused here.

So before you teach someone to accept a risk, check the mode. Which one you're in changes what the buttons do.

## 6. Beat four: scopes (4:02)

**On screen.** The lesson's table, built row by row as AiVA names each scope kind and what it usually represents at Harbor Group: Organization, Business unit, Subsidiary, Region, Environment. One line lands beneath: an unattached cloud account counts at the root.

**AiVA.**
Next, scopes. A single enterprise is rarely one flat thing, so Enterprise Vision models the organization as a tree of scopes.

At Harbor Group, the fictional company that ships with the demo workspace, the organization is the root everyone rolls up to.

Below it are business units, like Freight Platform and Logistics Services. A subsidiary is an acquired company kept as its own entity.

Regions, like North America and the EU, are often where data residency and law differ. Environments, like production and staging, are where a cloud account is actually bound.

Every read-model filters by the scope you're standing in, and the header carries a scope switcher. A regional lead sees their region, and the board sees the whole.

A cloud account is attached to the scope it belongs to. One left unattached counts at the root. So the same control or risk reads for one business unit or the whole company, without rekeying anything.

## 7. Beat five: honest about what it does not know (5:07)

**On screen.** A checklist of five lines, ticked one at a time: the lesson's four honesty rules (a word for a missing input, never a 0; a severity carries its word; every figure carries an as-of time; a provenance chip says where the data came from), then the four chip values: Demo, Sample estate, Synced, Live.

**AiVA.**
Last, honesty. A reporting tool is only trusted if it never dresses up missing data as good news.

So an input the workspace doesn't have shows a word. Never a zero, or a dash pretending to be a measurement.

A severity never appears as a bare number. It carries its word, so High reads as High. And every figure carries an as-of time, so you know how fresh it is.

A provenance chip says where the data came from. Demo is fully fictional data. Sample estate is fictional devices, stood up for a real organization before it connects a source.

Synced is served from the workspace's store after a sync. Live is from this organization's connected scanner. So a demo is never mistaken for live posture.

Learn to recognize these rules on screen. They tell you how much weight a number carries.

## 8. Recap (6:05)

**On screen.** "Three things to take with you", then three short lines: "Enterprise Vision is the Show stage" · "It owns no domain object" · "Read the scope, the as-of time and the chip".

**AiVA.**
Three things to take with you.

Enterprise Vision is the Show stage. It reports on what Signal, Decide and Act produce.

It owns no domain object. Self-managed, you decide here. Governed by RiskOps, the decision is made there.

Read every figure by its scope, its as-of time and its provenance chip. A word in place of a number means a missing input.

## 9. Handoff (6:30)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: The estate: posture, assets, landscape and threats".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend thirty minutes in the demo workspace placing your program: the four stages, your mode, and your scope tree.

Then take the knowledge check. The next lesson is The estate: posture, assets, landscape and threats. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| An operator cannot find the button to accept a risk; by design there is no accept button in governed mode; the decision is made in RiskOps via an Open in RiskOps link; the page is behaving as designed | Knowledge check 2; Section 3, "Governed by RiskOps" and "Watch out" |
| The course is AiVRIC Enterprise Vision; the lesson is What Enterprise Vision is, and how it fits the platform | `course.json` |
| Where it sits, the two modes, scopes and the honesty rules on screen | The lesson's objectives (`what-enterprise-vision-is.json`) |
| The workspace a company runs its own security, risk and compliance program in | Section 1, first paragraph |
| Built for the person who owns posture directly: the CISO, the head of risk, or the GRC lead, and the analysts who work the program with them | Section 1, first paragraph |
| The reporting and workspace layer of a larger platform; it does not scan clouds itself and does not run the risk register of record; it reads what the rest of the platform produces, gives people a place to work, and turns the result into something leadership can act on | Section 1, second paragraph |
| The definition of Enterprise Vision, word for word | Section 1, "Definition" |
| The platform is built as four stages, and each AiVRIC app has one job in the chain | Section 2, first paragraph |
| Signal: CloudSignals senses cloud posture, AISignals senses the AI you run; they detect findings and publish them to RiskOps; they decide nothing downstream of detection | Section 2, "Signal" |
| Decide: RiskOps is the system of record for risk and the hub that aggregates and normalizes findings across every Signals app; findings become issues, treatments and acceptances there, owned by named people | Section 2, "Decide" |
| Act: AIRE Agentic Mesh carries out remediation under a governed trust ladder, and keeps a hash-chained record of what it changed | Section 2, "Act" |
| Show: Enterprise Vision and Client Vision connect to RiskOps and present the whole program: posture, decisions, the roadmap and the reports the business reads | Section 2, "Show" |
| Keeping the stages separate lets the apps stay small and exchange signed events instead of reading each other's databases | Section 2, first paragraph |
| Enterprise Vision is the Show stage; it reports on what Signal, Decide and Act produce | Section 2, the figure caption |
| On screen, the lesson's figure: one job each, signed events between them | Section 2, the figure |
| The most important rule to learn first is what Enterprise Vision does not own | Section 3, first paragraph |
| Risks, controls, POA&M items, exceptions, evidence and approvals belong to RiskOps, the decide stage; Enterprise Vision presents them; the authoritative copy lives in the system of record; one answer to every question, no matter which app you opened | Section 3, first paragraph |
| Two ways to run the workspace; which one you are in changes what the buttons do | Section 3, second paragraph |
| Self-managed: the workspace keeps its own local registers; you make treatment and acceptance decisions here, and Enterprise Vision holds them; how a company starts before it adopts RiskOps as its system of record | Section 3, "Self-managed" |
| Governed by RiskOps: once linked, the registers become a read-through view; the decision buttons give way to an Open in RiskOps link, and writes are refused here because the decision is made there | Section 3, "Governed by RiskOps" |
| Before you teach someone to accept a risk in Enterprise Vision, check which mode the workspace is in | Section 3, "Watch out" |
| "It owns no domain object" | Section 3, the heading; knowledge check 1, the explanation |
| A single enterprise is rarely one flat thing; the organization is modelled as a tree of scopes | Section 4, first paragraph |
| Harbor Group, the fictional company that ships with the demo workspace | Section 1, second paragraph |
| Organization: Harbor Group as a whole; the root everyone rolls up to | Section 4, the table |
| Business unit: Freight Platform, Logistics Services; Subsidiary: an acquired company kept as its own entity | Section 4, the table |
| Region: North America, EU; often where data residency and law differ; Environment: production, staging; where a cloud account is actually bound | Section 4, the table |
| Every read-model filters by the scope you are standing in; the header carries a scope switcher; a regional lead sees their region and the board sees the whole | Section 4, first paragraph |
| A cloud account is attached to the scope it belongs to; an account left unattached counts at the root; the same control or risk can be read for one business unit or the whole company without rekeying anything | Section 4, the paragraph after the table |
| A reporting tool is only trusted if it never dresses up missing data as good news | Section 5, first paragraph |
| An input the workspace does not have shows a word, never a 0 or a dash pretending to be a measurement | Section 5, first rule |
| A severity never appears as a bare number; it carries its word, so High reads as High | Section 5, second rule |
| Every figure carries an as of time, so you know how fresh it is | Section 5, third rule |
| A provenance chip says where the data came from, so a demo is never mistaken for live posture | Section 5, fourth rule |
| Demo: fully fictional data. Sample estate: fictional devices stood up for a real organization before it connects a source. Synced: served from the workspace's store after a sync. Live: from this organization's connected scanner | Section 5, the four chips |
| Honesty rules you should recognize on screen, because they tell you how much weight a number carries | Section 5, first paragraph |
| A word instead of a number means there is no input for that metric | Knowledge check 4; "In practice", step 5 |
| "In practice": spend thirty minutes in the demo workspace; name the four stages, find your mode, draw your scope tree | Section 6, the opening line and steps 1 to 3 |
| The knowledge check has five questions (on screen only) | The lesson's knowledge check (`what-enterprise-vision-is.json`) |
| Next lesson: "The estate: posture, assets, landscape and threats" | The course outline (`course.json`) |
