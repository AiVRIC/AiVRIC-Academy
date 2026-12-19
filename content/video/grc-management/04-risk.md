# Video script: Risk management: from register to decision

**Script, for approval.** GRC Management Fundamentals, lesson 4 of 8. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `04-risk.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/grc-management/risk.html` |
| Target length | 6 to 6½ minutes |
| Spoken words | about 930 |
| Chapters | What a risk is · Assessing risk · Inherent and residual risk · Treating risk · The risk register |
| Bridge | Optional, last 10 seconds |

**Pronunciation.** AiVA: "AY-vuh" and AiVRIC: "AY-vrick" (set in the course file). ISO 31000: "eye-so thirty-one thousand". R-07: "R seven". R-12: "R twelve". 31 March 2027: "the thirty-first of March, twenty twenty-seven". These four are in the `say` list of `04-risk.scenes.json`. All other numbers are written as words. Not said: NIST SP 800-30, POA&M (AiVA says "a remediation plan"), MFA (AiVA says "multi-factor authentication") and control ids such as C-19.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark. Three large lines arrive one at a time: a register entry that is one word long, the word itself ("Ransomware.", rated high), then the sentence from the meeting ("We'll live with it."). They clear for the lesson title. No title first.

**AiVA.**
Somewhere in your risk register, there's an entry that is one word long. "Ransomware." Rated high.

In a meeting, someone says, "We'll live with it." Nobody writes it down.

If you've been in that meeting, this lesson is for you.

## 2. Introduction (0:18)

**On screen.** Label "Lesson 4 of 8" and the lesson title. Then the four things the lesson covers, one line each, as AiVA names them.

**AiVA.**
Welcome back. This lesson takes one risk all the way from the register to a decision.

You'll write a risk statement, score a risk without over-trusting the score, measure what's left against your tolerance, and record a decision that someone owns.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: what a risk is (0:41)

**On screen.** Three empty columns. As each part is named, its column fills: the word (Cause, Event, Consequence), the question beneath it exactly as in the lesson, and Big Venture's answer. The definition of a risk statement appears beneath as on-screen text.

**AiVA.**
Start with that one-word entry. Big Venture Incorporated, a fictional freight-software company, had one too: "Ransomware." That's a threat, not a risk.

Written well, a risk has three parts. The cause: why could it happen? At Big Venture, the remote access gateway is unpatched.

The event: what would happen? Ransomware reaches the warehouse management system, and shipping stops at all four distribution centers.

The consequence: what would it cost us? Missed delivery commitments and contract penalties.

Notice the link to an objective. If you can't say which objective a risk threatens, you can't say how much it matters.

So write it in a fixed shape, called a risk statement. If an event occurs, because of a cause, then something happens, resulting in a consequence for an objective.

Now there's a cause to fix, and a consequence someone can weigh.

## 4. Beat two: assessing risk (1:39)

**On screen.** Two panels. "Qualitative" fills on the left as AiVA describes the matrix: two five-point scales, a score from 1 to 25, fast at sorting, ordered labels. "Quantitative" fills on the right: money and frequency, set against the cost of a treatment, needs data. One line lands beneath: use the matrix to prioritize, not to measure.

**AiVA.**
Next comes assessment. It's part of a loop that ISO 31000 describes: establish the context, assess the risk, treat it, then monitor and review.

Most programs start qualitative. Each risk gets a likelihood and an impact on a five-point scale, and the two are multiplied into a score from one to twenty-five.

That five-by-five matrix is fast, and good at sorting a long list. But the numbers are ordered labels, not measurements. A four is not twice a two, so multiplying them gives a ranking, not a quantity.

Quantitative assessment expresses risk in money and frequency instead. That can be compared directly with the cost of a treatment, but it needs data and people who can defend the estimates.

So score the whole register qualitatively, and keep quantitative analysis for the few decisions large enough to justify it. Use the matrix to prioritize, not to measure.

## 5. Beat three: inherent risk, residual risk and tolerance (2:40)

**On screen.** The lesson's own figure: two of Big Venture's risks on a score axis from 0 to 25, each with an inherent bar and a residual bar, and the tolerance line at 9. Four short notes appear beside it as AiVA defines inherent, residual and tolerance, and says what happens above the line.

**AiVA.**
Now rate the risk twice. Here are two of Big Venture's risks.

Inherent risk is the rating before controls: how likely and how bad the event would be if nothing were in place to stop it. For R-07, the ransomware risk, that's twenty.

Residual risk is the rating with the controls that exist and work today. Multi-factor authentication, patching and tested backups bring R-07 down to eight. Give credit only for controls that are implemented and operating.

A residual rating means nothing until it's compared with something. That's tolerance: the measurable threshold for a category of risk. Big Venture's tolerance for operational risk is a residual score of nine or below.

So R-07 is within tolerance, and its owner can accept and monitor. R-12, a legacy file server, comes down from fifteen to ten. That's above the line, and someone with more authority must decide.

## 6. Beat four: treating risk (3:42)

**On screen.** Four cards in a grid, each appearing as it is named: Mitigate (reduce), Accept, Transfer (share), Avoid, with the lesson's one-line meaning. One line lands beneath, echoing the cold open: "We'll live with it" is not a decision.

**AiVA.**
Every risk that has been assessed ends in one of four responses.

Mitigate: add or strengthen controls to lower likelihood or impact. Big Venture adds multi-factor authentication to its remote access gateway.

Accept: keep the risk, knowingly. Big Venture accepts that a regional office's internet link may fail for a few hours.

Transfer: move part of the consequence to someone else, through insurance or contracts. But transfer moves money, not accountability.

Avoid: stop the activity that creates the risk. Big Venture drops a plan to store driver license scans, since nothing needs them.

Most risks get a combination: mitigate, then accept what remains. And acceptance is where programs most often go wrong. "We'll live with it" in a meeting is not a decision.

## 7. Beat five: the risk register (4:33)

**On screen.** Five rows from Big Venture's register entry for R-12, the legacy file server, built top to bottom as AiVA names the five things a properly accepted risk has: Decider, Rationale, Controls, Decision, Review date. The wording matches the lesson's table. One line lands beneath: the register points to controls and to remediation.

**AiVA.**
A properly accepted risk has five things, and the register records them. Take R-12: Big Venture's standard bans unsupported operating systems, but this legacy file server must run until a migration finishes.

First, a decider with authority. Above tolerance, that isn't the risk owner. Here, it's the executive risk committee.

A rationale. Isolating the server now would break three customers' shipments.

Compensating controls, where the normal control is missing. Here, a daily log review.

An expiry or review date. No acceptance is permanent. This one is a policy exception, a time-bound accepted risk, and it ends on 31 March 2027.

And re-evaluation triggers: events that reopen the decision early. Here, a new exploit, or the migration slipping.

And the register doesn't stand alone. Each risk names the controls it relies on, and mitigation work becomes items on a remediation plan. One entry per risk, from statement to decision.

## 8. Recap (5:37)

**On screen.** "Three things to take with you", then three short lines: "Cause, event, consequence" · "Residual risk against tolerance" · "Every risk ends in a decision".

**AiVA.**
Three things to take with you.

Write every risk as a statement: a cause, an event, and a consequence for an objective.

Rate it twice, and compare the residual rating with your tolerance. The matrix ranks risks. It doesn't measure them.

And end every risk in a recorded decision: who decided, why, and until when.

## 9. Handoff (6:00)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: Controls: designing what you rely on".

**AiVA.**
Now it's your turn. Work through the lesson below, then take one risk to a decision. Pick one from your register, or one that has never been written down, and give it forty minutes.

Then take the knowledge check. The next lesson is Controls: designing what you rely on. I'll see you there.

## 10. Bridge (optional, 6:22)

**On screen.** The still already used in the lesson's bridge panel (the decisions queue, demo workspace). Label: "Demo workspace · sample data".

**AiVA.**
If you want to see decisions measured against a declared tolerance, there's a short look at AiVRIC Enterprise Vision at the end of this page.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A register entry that read "Ransomware" is a threat, not a risk | Section 1, "Example" |
| Cause, event, consequence and their three questions, word for word | Section 1, the three-column panel |
| Big Venture Incorporated, a fictional freight-software company; unpatched remote access gateway; shipping stops at all four distribution centers; missed delivery commitments and contract penalties | Section 1, "Example" |
| The link to objectives; if you cannot say which objective a risk threatens, you cannot say how much it matters | Section 1 |
| The risk statement: if, because, then, resulting in | Section 1, "Definition" |
| ISO 31000's process is a loop: establish context, assess (identify, analyze and evaluate together make up risk assessment), treat, monitor and review | Section 2 |
| Most programs start qualitative; five-point scales multiplied into a score from 1 to 25 | Section 3 |
| The matrix is fast and good at sorting a long list; ordered labels, not measurements; a 4 is not twice a 2; a ranking, not a quantity; prioritize, not measure | Section 3 and its "Watch out" |
| Quantitative: money and frequency; compared directly with the cost of a treatment; needs data and people who can defend the estimates; qualitative for the whole register, quantitative for the few large decisions | Section 3 |
| Inherent risk and residual risk, word for word; credit only for controls that are implemented and operating | Section 4 |
| "A residual rating means nothing until it is compared with something"; tolerance is the measurable threshold for a category of risk; Big Venture's tolerance for operational risk is a residual score of 9 or below | Section 4 |
| R-07 ransomware: inherent 20, residual 8 with MFA, patching and backups, within tolerance; R-12 legacy server: inherent 15, residual 10, above tolerance | Section 4, the figure; section 6, the register |
| Below the line the owner can accept and monitor; above it, someone with more authority must decide | Section 4, the figure caption |
| Four responses: mitigate (reduce), accept, transfer (share), avoid; multi-factor authentication on the remote access gateway, the regional office's internet link, the driver license scans | Section 5, the four tiles |
| Transfer moves money, not accountability | Section 5, "Watch out" |
| Mitigate, then accept what remains; acceptance is where programs most often go wrong; "we'll live with it" in a meeting is not a decision | Section 5 |
| A properly accepted risk has five things: a decider with authority (above tolerance, not the risk owner), a rationale, compensating controls, an expiry or review date (no acceptance is permanent), re-evaluation triggers | Section 5, the checklist |
| A policy exception is a time-bound accepted risk; the standard bans unsupported operating systems; the legacy file server must run until a migration finishes | Section 5 |
| R-12 in the register: executive risk committee; isolating the server now would break three customers' shipments; compensating daily log review; accepted above tolerance until 31 March 2027; early review if a new exploit appears or the migration slips | Section 6, the register table |
| The register is where it is written down, one entry per risk, from statement to decision; each risk names the controls it relies on; mitigation work becomes items on a remediation plan | Section 6 |
| "Take one risk to a decision", forty minutes, a risk from your register or one that has never been written down | Section 7 |
| Next lesson: "Controls: designing what you rely on" | The course outline (`course.json`) |
