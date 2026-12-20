# Video script: DevSecOps fundamentals

**Script, for approval.** DevSecOps Fundamentals, lesson 1 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-fundamentals.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/devsecops/fundamentals.html` |
| Target length | 6 to 6½ minutes |
| Spoken words | about 950 |
| Chapters | What DevSecOps is · Shifting left and right · Shared ownership · Security at every stage · Guardrails, not gates |
| Bridge | None. This course names no product |

**Pronunciation.** AiVA: "AY-vuh" and AiVRIC: "AY-vrick" (set in the course file). DevSecOps: "dev-sec-ops", DevOps: "dev-ops" and SBOM: "S-bomb" (all set in `_course.json`, which lists DevSecOps before DevOps). AI, API and SDLC are left as written and read as letters. Big Venture Incorporated is read as written. Numbers are written as words: forty product teams, forty pipelines, thirty days, forty minutes; on screen they are "30" and "40". The scenes file adds no `say` entries. Not said: SAST, SCA, DAST and IaC, which appear only inside the lesson's figure (AiVA says "static analysis", "dependency and secrets scanning", "dynamic and API tests" and "infrastructure-as-code checks"), and CISA.

**Left to the written lesson.** The DevOps history at the start of section 1 is compressed into the cold open. Also left to the page: "not the security team taking over the pipeline" and the program that "automated friction"; security champions as the link in the "People" column; the detail behind the three shift-left practices (who may do what to which data, pre-commit hooks, a failing security check treated like a failing unit test); the examples of problems that only appear in a running system; CISA's Secure by Design guidance (first published in 2023) and what it asks of software makers, which is the last paragraph of section 2 and one key term; Big Venture's size of about six hundred people and its web platform; the stage table row by row, with its typical tool categories, abuse cases, fuzzing, image scanning and the privacy and AI-use review triggers; the pointer that lessons two to five take the stages in turn; and the five steps of "In practice", which the handoff card only summarizes.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines: "Small changes. Many releases a week.", with "Built and tested automatically" beneath it; "Then one security review, at the end", with "A separate team, seeing the code for the first time"; "It slows every release, or gets skipped". They clear for the title card: "DevSecOps fundamentals".

**AiVA.**
Your team ships small changes many times a week, built and tested automatically.

Then security reviews them at the end: a separate team, seeing the code for the first time.

So that review either slows every release, or gets skipped.

If that sounds familiar, this lesson is for you.

## 2. Introduction (0:22)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for DevSecOps Fundamentals.

In this lesson you'll learn what DevSecOps changes, where security lands at each stage of delivery, and when a check should block a build.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: what DevSecOps is, and what it is not (0:46)

**On screen.** Three empty columns. As each question is asked, its column fills: People (Who owns security in the work?), Process (Where does security happen?), Technology (What checks it automatically?), each with a few words from the lesson. The lesson's definition of DevSecOps appears beneath as on-screen text.

**AiVA.**
Start with what DevSecOps is. It makes security part of the same flow of work, owned by the same people, and checked by the same automation that already checks quality.

It rests on three things. People: who owns security in the work? Developers own the security of their code, and security engineers coach and build guardrails.

Process: where does security happen? In the backlog, in design review, and in the definition of done.

Technology: what checks it automatically? Scanning, signed builds, and policy at deployment and at runtime.

Here's the definition to keep. DevSecOps is the practice of building security into every stage of software delivery, from planning to operation, so that the teams who build and run a system also own its security, supported by automated checks and specialist help.

It's not a job title or a tool. Most stalled programs have plenty of tools, and no agreement about who acts on what they find.

## 4. Beat two: what shifting left really means (1:51)

**On screen.** Two panels. "Shift left" appears on the left as AiVA defines it; a line beneath lands the cost of finding a flaw late: a sentence in design, an incident in production. The left panel then fills with the three things shifting left means in practice. "Shift right" fills on the right: some problems only appear in a running system, so test and monitor in production, and feed the lessons back into design.

**AiVA.**
Next, shifting left. Picture delivery as a line, from requirements on the left to production on the right. Shifting left means doing security work earlier on that line.

A missing authorization check caught in design is a sentence in a design document. In code review, it's a small change. In production, it's an incident and a hotfix.

You'll see precise multipliers quoted for that difference. Most trace back to thin or untraceable sources. Trust the direction, not the numbers.

In practice, shifting left means three things. Security thinking at design time. Feedback where developers already work. And automated validation at every stage.

But don't abandon the right. Some problems only appear in a running system. Mature programs also shift right: testing and monitoring in production, and feeding the lessons back into design.

The goal is to catch each problem at the earliest point it can reliably be seen.

## 5. Beat three: shared ownership, clearly divided (2:53)

**On screen.** Five rows built top to bottom as AiVA names each role at Big Venture: Product teams, Security champions, Platform team, Security team, Engineering leadership, each with its part from the lesson.

**AiVA.**
Now, ownership. "Security is everyone's job" is true, and unhelpful. It only works when each role knows which part is theirs.

Take Big Venture Incorporated, the fictional freight-software company this course follows. It runs about forty product teams and one platform team.

Product teams own the security of the code they ship. Security champions, one developer per team, answer first-line questions and bring hard cases to security.

The platform team owns the shared pipeline, base images and the paved road: templates that make the secure way the easy way.

The security team sets standards, tunes tools and measures the program. Leadership makes room for security work, and accepts or rejects risk when a fix can't ship on time.

Don't underrate the platform team. With one hardened template, an improvement reaches every service at once. Without it, security has forty pipelines to review, and no leverage.

## 6. Beat four: security across the delivery stages (3:53)

**On screen.** The lesson's own figure: security activities around the delivery loop, with the build side on top, the run side below, and a dashed "lessons learned" arrow from Monitor back to Plan. Four short notes appear beside it as AiVA moves around the loop.

**AiVA.**
Next, the delivery stages. DevOps is usually pictured as a loop. DevSecOps adds security work at each point on it.

On the build side, planning gets security requirements and a threat model. Code gets editor checks and peer review.

The build runs static analysis, dependency and secrets scanning, and infrastructure-as-code checks. Testing runs dynamic and API tests against a running build.

On the run side, a release is signed, with an SBOM and provenance. Deploy verifies signatures and policy before anything runs. Then come hardened configuration, runtime detection and incident response.

Each stage gets the checks that can see its kind of problem. And the dashed line, from monitoring back to planning, is what turns incidents into better designs.

## 7. Beat five: guardrails, not gates (4:42)

**On screen.** A grid of six cards. Five fill in turn, one per condition a check must meet before it blocks a build: Fast · Accurate · Explained · Scoped to new problems · Agreed. The sixth card, in a different colour, is what to do with checks that do not meet the bar yet: report, don't block. One line lands beneath: Big Venture's reset, with the skip flag expiring after 30 days.

**AiVA.**
Last, guardrails, not gates. A gate stops work until someone outside the team approves it. A guardrail lets work move, and stops it only when it's about to go somewhere it shouldn't.

A gate that delays every release gets routed around, and then it protects nothing.

A check earns the right to block when it's fast: minutes, not an hour. Accurate, so developers trust a red build. And explained: what's wrong, and how to fix it.

It blocks only new problems, while existing debt is tracked separately. And its threshold is agreed with engineering.

Until then, it still runs, but reports rather than blocks.

At Big Venture, dependency scanning went on for every repository on the same day, failing any build with a known vulnerability. Within a week, teams added a flag to skip it.

The security team reset it: new critical findings block merges, existing ones go to backlogs with due dates, and the skip flag needs a ticket and expires after thirty days.

Blocking stayed, and the workarounds disappeared.

## 8. Recap (5:54)

**On screen.** "Three things to take with you", then three short lines: "Ownership more than tooling" · "Shift left, and keep the right" · "Guardrails, not gates".

**AiVA.**
Three things to take with you.

DevSecOps changes ownership more than tooling. The teams who build and run a system own its security.

Shift left, but don't abandon the right. Catch each problem at the earliest point it can reliably be seen.

And build guardrails, not gates. A check earns the right to block. Until then, it reports.

## 9. Handoff (6:18)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: Secure SDLC and threat modeling".

**AiVA.**
Now it's your turn. Work through the lesson below, then map your delivery loop. Set aside forty minutes with one product team's lead and one of its pipelines.

Then take the knowledge check. The next lesson is Secure SDLC and threat modeling. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Small changes, built and tested automatically, released many times a week; a review at the end, run by a separate team that saw the code for the first time, either slowed every release or got skipped | Section 1, first paragraph |
| DevSecOps makes security part of the same flow of work, owned by the same people, and checked by the same automation that already checks quality | Section 1, first paragraph |
| People, process and technology, with their three questions word for word; developers own the security of their code, security engineers coach and build guardrails; the backlog, design review and the definition of done; scanning, signed builds and policy at deployment and at runtime | Section 1, the three-part panel |
| The definition of DevSecOps, word for word | Section 1, "Definition" |
| Not a job title, not a tool | Section 1, the paragraph after the definition |
| Most stalled programs have plenty of tools and no agreement about who acts on what they find | Section 1, last paragraph |
| Delivery drawn as a line from requirements on the left to production on the right; shifting left means doing security work earlier on that line | Section 2, first paragraph |
| A missing authorization check: a sentence in a design document in design, a small change in code review, an incident and a hotfix in production | Section 2, first paragraph |
| Precise multipliers are quoted; the original sources for most are thin or untraceable; the direction is supported, the exact numbers are not | Section 2, "Watch out"; knowledge check, question 5 (`fundamentals.json`) |
| Three things in practice: security thinking at design time, feedback where developers already work, automated validation at every stage | Section 2, the list |
| Shifting left does not mean abandoning the right; some problems only appear in a running system; mature programs also shift right, testing and monitoring in production and feeding what they learn back into design | Section 2, the paragraph after the list |
| Each problem caught at the earliest point it can reliably be seen | Section 2, the paragraph after the list |
| "Security is everyone's job" is true and unhelpful; it only works when each role knows which part is theirs | Section 3, first paragraph |
| Big Venture Incorporated, a fictional freight-software company the course follows; about forty product teams and one platform team | Section 3, first paragraph |
| Product teams own the security of the code they ship; security champions are one developer per team, answer first-line questions and bring hard cases to the security team; the platform team owns the shared pipeline, base images and the paved road, templates that make the secure way the easy way; the security team sets standards, tunes tools and measures the program; engineering leadership makes room for security work and accepts or rejects risk when a fix cannot ship on time | Section 3, the five rows |
| The platform team's role is easy to underrate; with the same hardened template a single improvement reaches every service at once; otherwise forty pipelines to review and no leverage | Section 3, last paragraph |
| DevOps pictured as a loop; DevSecOps adds security work at each point on it | Section 4, first paragraph |
| Plan: security requirements and a threat model; code: editor checks and peer review; build: static analysis, dependency analysis, secrets scanning, infrastructure-as-code checks; test: dynamic and API testing against a running build; release: signing, SBOM and provenance; deploy: verify signatures and policy before anything runs; operate and monitor: hardened configuration, runtime detection, incident response | Section 4, the figure and the table |
| Each stage gets the checks that can see its kind of problem; the return path from monitoring to planning turns incidents into better designs | Section 4, the figure caption |
| A gate stops work until someone outside the team approves it; a guardrail lets work move and stops it only when it is about to go somewhere it should not; a gate that delays every release will be routed around, and a routed-around gate protects nothing | Section 5, first paragraph |
| A check earns the right to block when it is fast (seconds or a few minutes, not an hour), accurate (developers trust a red build), explained (what is wrong and how to fix it), scoped to new problems (existing debt tracked separately) and agreed with engineering | Section 5, the checklist |
| Checks that do not yet meet the bar still run, but report rather than block | Section 5, the paragraph after the checklist |
| Big Venture switched on dependency scanning for every repository on the same day, set to fail builds on any known vulnerability; within a week teams added a flag to skip the scan; the reset: new critical findings block merges, existing findings go into each team's backlog with due dates, the skip flag needs a ticket and expires after 30 days; blocking stayed in place and the workarounds disappeared | Section 5, "Example" |
| DevSecOps changes ownership more than tooling | Lesson objective 1 (`fundamentals.json`) |
| "Map your delivery loop": forty minutes with one product team's lead and one of its pipelines | Section 6, "In practice" |
| Next lesson: "Secure SDLC and threat modeling" | The course outline (`course.json`) |
