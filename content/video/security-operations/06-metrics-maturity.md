# Video script: SecOps metrics and maturity

**Script, for approval.** Security Operations Fundamentals, lesson 6 of 6, the last lesson of the course. Follows `content/video/aiva-trainer-guide.md` and the finished AI Governance models (`ai-governance/03-organizing.md`, and `07-operating.md` for how a course closes). What is on screen, and when, is in `06-metrics-maturity.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/security-operations/metrics-maturity.html` |
| Target length | about 6½ minutes |
| Spoken words | about 945 |
| Chapters | Measuring to decide · Time-based metrics · Coverage and quality · Maturity models · Reporting to audiences |
| Bridge | None. This course names no product |

**Pronunciation.** SOC: "sock", SOC-CMM: "sock C M M", NIST: "Nist", ATT&CK: "attack" and KEV: "K E V" (all set in `_course.json`). MTTR: "M T T R" and KRI: "K R I", which the course file does not cover, so this lesson's scenes file adds two `say` entries. KPI and CSF are left as written; the voice reads them as letters. NIST CSF 2.0 is said "Nist C S F two point oh". Big Venture: read as written. Numbers are written as words (two point three million, eighteen thousand, the ninetieth percentile, six and thirty-one hours, forty-one of fifty-five, one of fourteen, six lessons, eighty percent); on screen they are digits. The lesson title's "SecOps" is on screen only, never said.

**Left to the written lesson.** The definition of a metric itself; the "Mostly reflects" column of the time-metrics table; the examples under visibility coverage (endpoint agents, cloud accounts with audit logging, critical applications with logs in the SIEM), "not just a mapped rule" under detection coverage, rules that are candidates for tuning or retirement, the days each exposure finding has been open, and why automation lets a small team keep up; the second half of the "Watch out" (rewarding fewer alerts); the Capability Maturity Model by name and the fuller wording of each maturity level (detections with owners, clear roles, tested detections, heavy and governed automation); the SOC-CMM's five domains and its split between maturity and capability, the two middle CSF 2.0 tiers (Risk Informed, Repeatable) and its Detect, Respond and Recover outcomes; the lesson's example of an Optimizing incident response capability beside a Defined approach elsewhere; overdue tasks, staffing and tooling issues, and "what changed because of them" in the reporting rows (some are on screen); the two KEV findings' approved exceptions; the ninety minutes for the exercise; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "2.3 million events. 18,000 alerts." with "The quarterly board pack" beneath it, then "Are you any safer?" with "What should the board decide?", then "The pack can't say". They clear for the title card: "SecOps metrics and maturity".

**AiVA.**
Your quarterly board pack shows two point three million events and eighteen thousand alerts.

Are you any safer? What should the board decide? The pack can't say.

This lesson is about measuring what helps someone decide.

## 2. Introduction (0:16)

**On screen.** Label "Lesson 6 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: metrics that inform a decision; clear clocks for time metrics; speed paired with quality; maturity, and reporting to each audience.

**AiVA.**
Welcome back to the last lesson of Security Operations Fundamentals. This one is about measuring detection and response.

You'll choose metrics that inform a decision, define clear clocks for time metrics, and pair speed with quality. Then you'll assess maturity, and report to each audience.

The full lesson is on this page. This video is the map.

## 3. Beat one: measuring to decide (0:40)

**On screen.** Title: "Measuring to decide". Six cards, three by two, each arriving as AiVA reaches it: Activity (alerts closed, scans run, tickets raised), A decision (the three kinds the lesson names), KPI, KRI, Before adding a metric (the three things to write down), and Vanity metric, in a warning colour. One line lands beneath: no decision depends on it? Drop it.

**AiVA.**
Start with why you measure. Your team produces a lot of activity: alerts closed, scans run, tickets raised. It's easy to count, and says little about whether you're safer.

Good metrics answer a question someone needs answered to make a decision: where to invest, which process is failing, or whether risk is inside the tolerance leadership approved.

A key performance indicator, or KPI, is a metric tied to a target. A key risk indicator, or KRI, signals rising risk, often against a tolerance threshold.

Before you add a metric, write down three things: the decision it informs, who makes that decision, and what value would make them act.

A metric that fails this test is a vanity metric. Threats blocked this month usually is. Nobody changes anything because of it.

If a metric informs no decision, drop it.

## 4. Beat two: time-based metrics (1:39)

**On screen.** Title: "The incident timeline". The lesson's own figure: five points from compromise to recovery, with brackets for dwell time, acknowledge, contain and recover, and the attacker's window beneath. Beside it, four notes arrive as AiVA reaches them: measure each interval separately; start and stop events, in writing; median and 90th percentile, not the mean; the long tail is what leadership needs.

**AiVA.**
Next, time. The longer an attacker goes unnoticed and unchecked, the more damage they do. Time metrics measure the gaps between the moments of an incident.

Time to detect, or dwell time, runs from the first malicious activity to the first alert. Time to acknowledge, from the alert to an analyst starting work.

Time to contain runs from detection until the attacker can no longer act. And time to recover, until the service is restored to normal.

Each interval is owned by a different part of the program, so measure them separately.

Define each metric's start and stop events in writing. MTTR is used for mean time to respond, to recover and to remediate, often in the same organization.

And prefer the median and a high percentile, such as the ninetieth, over the mean. One long incident can drag an average far from what usually happens.

The long tail is often what leadership most needs to see.

## 5. Beat three: coverage and quality metrics (2:45)

**On screen.** Title: "How much can the SOC actually see?" Six cards, three by two, each arriving as AiVA names it: Visibility coverage, Detection coverage, Alert quality, Exposure in one colour; Automation rate and Source of detection in two others, with a few of the lesson's words under each. One line lands beneath: pair each speed metric with a quality metric.

**AiVA.**
Fast response means little if your alerts miss most attacks. Coverage and quality metrics show how much the SOC can actually see.

Visibility coverage is the share of assets sending required telemetry. Detection coverage counts priority ATT&CK techniques with a detection that has passed a test in the last quarter.

Alert quality is the fraction of each rule's alerts that were true positives. Exposure tracks known exploited vulnerabilities open on internet-facing assets.

The automation rate shows how much triage and enrichment runs without a person. Source of detection records who found each incident: your detections, hunting, a third party, or the attacker announcing it.

A rising share found by outsiders is a warning sign, however fast the response.

And watch out. When a metric becomes a target, people optimize the number rather than the outcome. Reward fast acknowledgement alone, and analysts close alerts hastily.

So pair each speed metric with a quality metric.

## 6. Beat four: maturity models (3:49)

**On screen.** Title: "Maturity, level by level". The lesson's own table, built one row at a time as AiVA names each level: Initial, Managed, Defined, Quantitatively managed, Optimizing, with what each looks like in a SOC, shortened from the lesson. One line lands beneath: set a target level for each area, based on risk.

**AiVA.**
Now maturity. Metrics show how a process is performing. Maturity models show how well established and repeatable the capability behind it is.

Most use five or six levels. At the initial level, response depends on individuals. At managed, core processes exist, but vary between people and shifts.

At defined, processes and playbooks are documented and consistent. Quantitatively managed means metrics with targets drive decisions. And optimizing means continuous improvement.

Two public references are widely used: the SOC-CMM, a free self-assessment, and the NIST CSF two point oh, with four Implementation Tiers from Partial to Adaptive.

Record the evidence behind each score, so next year's reassessment can be compared fairly.

But higher is not always better. Set a target level for each area, based on risk.

## 7. Beat five: reporting to different audiences (4:43)

**On screen.** Title: "Three audiences, three cadences". Three rows, built top to bottom as AiVA names each audience: SOC team (daily and weekly), Security leadership (monthly), Executives and board (quarterly), each with what it gets, in the lesson's wording. Then four pills beneath, one per measure as AiVA reads Big Venture's board pack: contain at median 6 h and 90th percentile 31 h, tested detections 41 of 55, KEV past deadline 2, found externally 1 of 14.

**AiVA.**
Last, reporting. The same data serves three audiences, at three cadences, in three forms.

Your SOC team needs it daily and weekly: queue health, alert volumes by rule, open incidents.

Security leadership needs it monthly: trends in time and coverage metrics, rules tuned or retired, and exceptions approaching expiry.

Executives and the board need it quarterly: a few key risk indicators against tolerance, significant incidents, maturity against target, and decisions needed.

Remember the board pack from the start? That was Big Venture's, the fictional company in this course. Now it shows four measures.

Median and ninetieth-percentile time to contain: six and thirty-one hours. Priority techniques with tested detections: forty-one of fifty-five.

Internet-facing KEV findings past deadline: two. Incidents found externally: one of fourteen.

Each comes with a trend, and one sentence on what is being done.

## 8. Recap (5:41)

**On screen.** "Three things to take with you", then three short lines: "Measure to decide" · "Pair speed with quality" · "Set maturity targets by risk", each with a short line beneath.

**AiVA.**
Three things to take with you.

Measure to decide. If a metric informs no decision, it's a vanity metric. Drop it.

Pair speed with quality. Define your clocks, report the median and the tail, and put a quality metric beside every time metric.

And set maturity targets by risk. Then report to each audience at its own cadence.

## 9. Handoff (6:05)

**On screen.** Three steps for the page below the player: the lesson, the "In practice" exercise (build a metric set), the knowledge check. Final card: "Course complete: Claim your certificate".

**AiVA.**
Now it's your turn. Work through the lesson below, then build a metric set. Audit your metrics, define the clocks, pair speed with quality, score maturity, and draft one board page.

Then take the knowledge check. Complete all six lessons, score eighty percent across the knowledge checks, and sign in to claim your certificate.

This course began with three questions: can we see it, would we notice it, and can we act on it? Keep asking them.

Thank you for learning with me.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| The board pack showed 2.3 million events and 18,000 alerts; it was Big Venture's (cold open, beat five) | Section 5, "Example" ("used to show 2.3 million events and 18,000 alerts") |
| The lesson is about measuring detection and response (introduction) | `course.json`, the course outcome "Measure detection and response with metrics and a maturity model leadership can act on" |
| Alerts closed, scans run, tickets raised; activity is easy to count and says little about whether the organization is safer | Section 1, first paragraph |
| Good metrics answer a question someone needs answered to make a decision: where to invest, which process is failing, whether risk is inside the tolerance leadership approved | Section 1, first paragraph |
| KPI: a metric tied to a target; KRI: a metric that signals rising risk, often against a tolerance threshold | Section 1, "Definition"; section 7, "KPI" and "KRI" |
| Before adding a metric, write down three things: the decision it informs, who makes that decision, what value would make them act; a metric that fails is a vanity metric; "threats blocked this month" usually is; nobody changes anything because of it | Section 1, last paragraph |
| If a metric informs no decision, drop it | Section 6, step 1 ("Drop the ones with none"); section 7, "Vanity metric" |
| The longer an attacker goes unnoticed and unchecked, the more damage they do; time metrics measure the gaps between the moments of an incident | Section 2, first paragraph |
| Time to detect (and dwell time) from the first malicious activity to the first alert; time to acknowledge from the alert to an analyst starting work; time to contain from detection until the attacker can no longer act; time to recover from containment until the service is restored to normal | Section 2, the table; dwell time also in section 7 |
| Each interval is owned by a different part of the program, so measure them separately | Section 2, the figure's caption |
| Define each metric's start and stop events in writing; "MTTR" is used for mean time to respond, to recover and to remediate, often in the same organization | Section 2, last paragraph |
| Prefer the median and a high percentile, such as the 90th, over the mean; one long incident can drag an average far from what usually happens; the long tail is often what leadership most needs to see | Section 2, last paragraph |
| Fast response means little if the alerts miss most attacks; coverage and quality metrics show how much the SOC can actually see | Section 3, first paragraph |
| Visibility coverage: the share of assets sending required telemetry. Detection coverage: priority ATT&CK techniques with a detection that has passed a test in the last quarter. Alert quality: for each rule, the fraction of alerts that were true positives. Exposure: known exploited vulnerabilities open on internet-facing assets | Section 3, the four tiles |
| The automation rate: how much triage and enrichment runs without a person. Source of detection: your own detections, hunting, a third party or the attacker announcing it. A rising share found by outsiders is a warning sign however fast the response | Section 3, second paragraph |
| When a metric becomes a target, people optimize the number rather than the outcome; reward fast acknowledgement alone and analysts close alerts hastily; pair each speed metric with a quality metric | Section 3, "Watch out" |
| Metrics show how a process is performing; maturity models show how well established and repeatable the capability behind it is; most use five or six levels | Section 4, first paragraph |
| Initial, Managed, Defined, Quantitatively managed, Optimizing, and what each looks like in a SOC | Section 4, the table |
| Two public references are widely used: the SOC-CMM, a free self-assessment, and the NIST CSF 2.0, with four Implementation Tiers from Partial to Adaptive | Section 4, second paragraph; the tiers also in section 7 |
| Record the evidence behind each score so the next (yearly) assessment can be compared fairly | Section 4, last paragraph ("Reassess once a year") |
| Higher is not always better; set a target level for each area based on risk | Section 4, last paragraph |
| The same data serves three audiences, at three cadences, in three forms: the SOC team daily and weekly, security leadership monthly, executives and the board quarterly, with what each gets | Section 5, first paragraph and the three rows |
| Big Venture's pack now shows four measures: median and 90th-percentile time to contain (6 and 31 hours), priority techniques with tested detections (41 of 55), internet-facing KEV findings past deadline (2), incidents found externally (1 of 14); each with a trend and one sentence on what is being done | Section 5, "Example" |
| Big Venture is the fictional company the course follows | Lesson 1 of the course (`soc-foundations.html`, section 1: "a fictional freight-software company"), not this lesson |
| Build a metric set: audit your metrics, define the clocks, pair speed with quality, score maturity, draft one board page | Section 6, the five steps |
| Certificate: all six lessons, eighty percent across the knowledge checks, sign in to claim | `course.json` (six lessons; `assessment.pass` is 80) and the certificate panel on the course page (`foundations/security-operations/index.html`: "Complete all 6 lessons and score 80% across their 30 knowledge-check questions, then sign in to claim a certificate"), not the lesson |
| The course began with three questions: can we see it, would we notice it, can we act on it | Lesson 1 of the course (`soc-foundations.html`, section 1, the three-part panel: Visibility, Detection, Response), not this lesson |
