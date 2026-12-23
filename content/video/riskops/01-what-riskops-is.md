# Video script: What RiskOps is: the decision system of record

**Script, for approval.** RiskOps: Risk Operations, lesson 1 of 6, the first video of the course. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-what-riskops-is.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/riskops/what-riskops-is.html` |
| Target length | 6½ to 7 minutes (silent timing 6.74) |
| Spoken words | about 960 |
| Chapters | The stage that decides · Finding versus Issue · Where RiskOps lives · How a fix flows, and access · Who decides, who approves |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva" and AiVRIC: "Ayvrick"; AIRE is sent to the voice as "air"; AISignals as "A I Signals" and OTSignals as "O T Signals" (all set in `_course.json`). RiskOps, CloudSignals, Enterprise Vision, Client Vision and Agentic Mesh are read as written. Finding and Issue are capitalized where the lesson capitalizes them; the voice reads them as ordinary words. The application's address, riskops.aivric.com, is on screen only: AiVA does not say it, because the lower-case "aivric" in an address is not covered by the pronunciation list. The scenes file adds no `say` entry. Numbers are written as words: thirty minutes, five questions; on screen they are digits. Not said: GRC, SOC 2, CISO, any standard.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 3 (where RiskOps lives) is split in two: the hub, and how a fix flows with who can get in. Not in the video: the application's address as speech (it is on screen); that the answer to an auditor's question would otherwise be scattered across email threads, spreadsheets and the memory of whoever made the call, and the closing line about a program that can prove it is governed and one that merely hopes it is; that the Vision apps see the result of a fix because they connect to RiskOps rather than to each Signals app; **the lesson's statement that nothing feeds Client Vision directly except third-party security tools, with its three named examples, which are other vendors' products and are neither said nor shown**; that governance roles are layered over the base permissions; three of the five "In practice" steps (spot the collapse, place it in the platform, and the wording of "name the record"), which the handoff shortens; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Thousands of findings" with "Your scans keep producing them" beneath it, then "Who signed off on carrying that risk?" with "And when?", then "A pile of findings cannot answer" with "A decision record can". They clear for the title card: "What RiskOps is: the decision system of record".

**AiVA.**
Your scans produce findings. Thousands of them, perhaps.

Then an auditor asks a hard question. Who signed off on carrying that risk, and when?

A pile of findings cannot answer that. A decision record can.

That's what this lesson is about.

## 2. Introduction (0:18)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for RiskOps: Risk Operations.

In this lesson you'll learn why the platform gives deciding its own stage, how to tell a Finding from an Issue, and where RiskOps lives and who may accept risk in it.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: the stage where the platform decides (0:47)

**On screen.** Title: "The stage where the platform decides". Four cards in two columns, each appearing as AiVA reaches it: Each stage does one job, If the scanner decided, If nobody owned the call, Deciding has its own stage. One line lands beneath: the lesson's definition of RiskOps.

**AiVA.**
Start with where RiskOps sits. The platform is built so that each stage does one job.

The Signals apps sense and publish. The Vision apps report. In between sits RiskOps, the stage where decisions are made and kept.

When CloudSignals finds a misconfiguration, that's an observation, not yet a decision. RiskOps is where someone decides what the organization is going to do about it, records that decision with an owner, and tracks it to a close.

Separating deciding from sensing is not bureaucracy.

A scanner that also decided which findings mattered would quietly bury the inconvenient ones. A decision log fed straight from raw findings, with no one owning the call, would drown in noise.

Giving deciding its own stage makes the judgement visible. You can always see what was decided, by whom, and why.

Here's the definition to keep. RiskOps is the platform's decision system of record: where findings become owned risks, treatments, exceptions and tracked remediation.

## 4. Beat two: Finding versus Issue (1:53)

**On screen.** The lesson's own figure: Many findings (observations), A person judges (worth tracking?), Owned issues (decisions), Treated and closed (evidenced). Four short notes appear beside it as AiVA speaks: a Finding is a machine's observation; an Issue is a person's decision; thousands may become a handful; confusing them means ignoring or drowning.

**AiVA.**
Next, the single most useful distinction in this course: a Finding versus an Issue. They sound similar, and the platform keeps them apart on purpose.

A Finding is an observation. CloudSignals checked a resource and it failed a control. A finding is true or false, and it's produced by a machine. Nobody has yet decided it matters.

An Issue is a decision. A person has looked at one or more findings and judged that they represent a risk worth tracking, owning and treating. An issue has a human behind it.

Thousands of findings may collapse into a handful of issues. Many findings are symptoms of one underlying problem, or are accepted, or do not apply.

Confuse the two, and you either ignore a real risk because it looked like just another finding, or drown because you treated every finding as an issue to project-manage.

So the journey of this course is from the first to the second: from a machine's observation to a person's accountable decision.

## 5. Beat three: where RiskOps lives (3:01)

**On screen.** Title: "Where RiskOps lives". Four rows, each appearing as AiVA reaches it: RiskOps (the hub: its own application, with its address riskops.aivric.com), Signals apps (publish in), RiskOps again (holds decisions), Vision apps (connect to it). One line lands beneath: a decision is made once, against the whole picture.

**AiVA.**
Now, where RiskOps lives. It's its own application, and it's the hub the rest of the platform connects to.

The registers, treatments, projects and third-party risk all live there. RiskOps scans nothing itself.

The Signals apps publish into it. CloudSignals and AISignals publish their findings into RiskOps today. OTSignals is still in build.

RiskOps aggregates and normalizes findings across all signals, and holds the decisions made about them.

The Vision apps, Enterprise Vision and Client Vision, connect to RiskOps for risk posture, so their reports rest on the same record.

So a decision is made once, against the whole picture, rather than separately in each tool that happened to notice the problem.

## 6. Beat four: how a fix flows, and who gets in (3:50)

**On screen.** Title: "How a fix flows". Four steps in a row, each appearing as AiVA reaches it: Decision (in RiskOps), Job (to AIRE Agentic Mesh), Validation (an independent re-test), Close (findings closed, posture updated). One line lands beneath: access is governed, by entitlement and by permissions.

**AiVA.**
The hub also shapes how a fix flows. When a decision in RiskOps calls for a fix, RiskOps sends a job to AIRE Agentic Mesh, where it enters a remediation queue.

When the fix is complete, an independent validation step re-tests the environment that was just changed, and reports the result back to RiskOps.

RiskOps then closes the findings and updates risk posture in real time. So the decision, the fix and the proof meet in one record.

Access is still governed. On a white-label provider deployment, risk operations is a capability that is often off by default and switched on per client.

So if a client cannot reach it, that is an entitlement, not a missing feature.

The risk work is also gated by permissions. Seeing the registers, and making decisions in them, depends on the access your role carries.

## 7. Beat five: who decides, and who approves (4:49)

**On screen.** Title: "Who decides, and who approves". A table built one row at a time: Analyst, Risk owner, Approver and Auditor, each with what the role does. One line lands beneath: the analyst proposes; accepting risk takes authority.

**AiVA.**
Last, who decides, and who approves. Because RiskOps is about decisions, roles are central.

The platform separates the people who do the risk work from the people who have the authority to accept risk on the organization's behalf.

The analyst identifies and assesses risks, drafts treatments, and keeps the registers current. The analyst does the work and proposes the decision.

The risk owner is the named person accountable for a specific risk, who owns its treatment and its outcome.

The approver holds the authority to approve an acceptance or an exception: the decisions that commit the organization to carrying a risk.

And the auditor reads the record to confirm that decisions were made and evidenced properly, without changing them.

Keeping these apart lets an analyst move quickly on the day-to-day. But accepting a risk above appetite, or granting an exception to a standard, still requires someone with the authority to carry that weight.

## 8. Recap (5:52)

**On screen.** "Three things to take with you", then three short lines: "RiskOps is where the platform decides" · "A Finding is not an Issue" · "The analyst proposes; an approver accepts".

**AiVA.**
Three things to take with you.

RiskOps is the platform's decision system of record. The Signals apps sense, the Vision apps report, and RiskOps is where decisions are made and kept.

A Finding is a machine's observation. An Issue is a person's decision. Many findings become a few owned issues.

And the analyst proposes, but an approver accepts.

## 9. Handoff (6:17)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (trace a decision), the knowledge check (five questions). Final card: "Next lesson: The registers: risk, threat and scenario".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about thirty minutes in a RiskOps workspace: pick one finding and say what would make it an issue, open the risk register, and check your own role.

Then take the knowledge check: five questions on this lesson. The next lesson is The registers: risk, threat and scenario. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| The hard question is "who signed off on carrying that risk, and when"; a pile of findings cannot answer that, a decision record can | Section 1, third paragraph (the lesson says "an auditor or a board"; the script says "an auditor") |
| "Thousands of them, perhaps" | Section 2: "Thousands of findings may collapse into a handful of issues" |
| The platform is built so that each stage does one job; the Signals apps sense and publish; the Vision apps report; in between sits RiskOps, the stage where decisions are made and kept | Section 1, first paragraph |
| When CloudSignals finds a misconfiguration, that is an observation, not yet a decision; RiskOps is where someone decides what the organization is going to do about it, records that decision with an owner, and tracks it to a close | Section 1, first paragraph |
| Separating deciding from sensing is not bureaucracy; a scanner that also decided which findings mattered would quietly bury the inconvenient ones; a decision log fed straight from raw findings, with no one owning the call, would drown in noise | Section 1, second paragraph; knowledge check, question 2 |
| Giving deciding its own stage makes the judgement visible: you can always see what was decided, by whom, and why | Section 1, second paragraph |
| The definition of RiskOps, word for word | Section 1, "Definition" |
| The single most useful distinction is between a Finding and an Issue; they sound similar, and the platform keeps them apart on purpose | Section 2, first paragraph |
| A Finding is an observation: CloudSignals checked a resource and it failed a control; true or false, produced by a machine; nobody has yet decided it matters | Section 2, "Finding" |
| An Issue is a decision: a person has looked at one or more findings and judged that they represent a risk worth tracking, owning and treating; an issue has a human behind it | Section 2, "Issue" |
| Thousands of findings may collapse into a handful of issues, because many findings are symptoms of one underlying problem, or are accepted, or do not apply | Section 2, last paragraph; knowledge check, question 5 |
| Confusing the two: ignoring a real risk because it looked like just another finding, or drowning because every finding was treated as an issue to project-manage | Section 2, last paragraph |
| The journey of the course is from the first to the second: from a machine's observation to a person's accountable decision | Section 2, last paragraph |
| RiskOps is its own application and the hub the rest of the platform connects to (on screen: riskops.aivric.com) | Section 3, first paragraph |
| The registers, treatments, projects and third-party risk all live there; RiskOps scans nothing itself; the Signals apps publish into it | Section 3, first paragraph |
| CloudSignals and AISignals publish their findings into RiskOps today; OTSignals is still in build | Section 3, "Signals apps" |
| RiskOps aggregates and normalizes findings across all signals, and holds the decisions made about them | Section 3, "RiskOps" |
| Enterprise Vision and Client Vision connect to RiskOps for risk posture, so their reports rest on the same record | Section 3, "Vision apps" |
| A decision is made once, against the whole picture, rather than separately in each tool that happened to notice the problem | Section 3, first paragraph |
| When a decision in RiskOps calls for a fix, RiskOps sends a job to AIRE Agentic Mesh, where it enters a remediation queue | Section 3, paragraph after the tiles |
| When the fix is complete, an independent validation step re-tests the environment that was just changed and reports the result back to RiskOps; RiskOps then closes the findings and updates risk posture in real time, so the decision, the fix and the proof meet in one record | Section 3, paragraph after the tiles |
| Access is still governed; on a white-label provider deployment, risk operations is a capability that is often off by default and switched on per client; if a client cannot reach it, that is an entitlement, not a missing feature | Section 3, last paragraph; knowledge check, question 3 |
| The risk work is also gated by permissions: seeing the registers and making decisions in them depends on the access your role carries | Section 3, last paragraph |
| Because RiskOps is about decisions, roles are central; the platform separates the people who do the risk work from the people who have the authority to accept risk on the organization's behalf | Section 4, first paragraph |
| Analyst: identifies and assesses risks, drafts treatments, keeps the registers current; does the work, proposes the decision | Section 4, "Analyst" |
| Risk owner: the named person accountable for a specific risk, who owns its treatment and its outcome | Section 4, "Risk owner" |
| Approver: holds the authority to approve an acceptance or an exception, the decisions that commit the organization to carrying a risk | Section 4, "Approver" |
| Auditor: reads the record to confirm that decisions were made and evidenced properly, without changing them | Section 4, "Auditor" |
| Keeping these apart lets an analyst move quickly on the day-to-day, while accepting a risk above appetite, or granting an exception to a standard, still requires someone with the authority to carry that weight | Section 4, last paragraph |
| "The analyst proposes, but an approver accepts" (a summary in the script's words) | Section 4, "Analyst" and "Approver"; knowledge check, question 4 ("the analyst proposes") |
| "Many findings become a few owned issues" | The figure's caption: "Many machine findings become a few human-owned issues" |
| "In practice": about **thirty** minutes in a RiskOps workspace; pick one finding and say what would have to be true for it to become an issue; open the risk register; check your own role | Section 5, "In practice", steps 1 to 3 |
| The knowledge check has **five** questions | `what-riskops-is.json`, `checks` |
| Next lesson: "The registers: risk, threat and scenario" | The course outline (`course.json`) |

No standard, law, date or price is said. No company is named. The only products named are RiskOps, CloudSignals, AISignals, OTSignals, AIRE Agentic Mesh, Enterprise Vision and Client Vision (and "the Signals apps" and "the Vision apps"), each as the lesson names it. The lesson's sentence naming three third-party security tools is neither said nor shown.
