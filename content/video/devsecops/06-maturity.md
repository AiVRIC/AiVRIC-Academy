# Video script: Program maturity and governance

**Script, for approval.** DevSecOps Fundamentals, lesson 6 of 6, the last lesson of the course. Follows `content/video/aiva-trainer-guide.md` and the finished models (`ai-governance/03-organizing.md`, and `ai-governance/07-operating.md` and `security-operations/06-metrics-maturity.md` for how a course closes). What is on screen, and when, is in `06-maturity.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/devsecops/maturity.html` |
| Target length | about 6½ minutes |
| Spoken words | about 945 |
| Chapters | Maturity models · Policy as code · Champions and metrics · Governing AI · Building the roadmap |
| Bridge | None. This course names no product |

**Pronunciation.** DevSecOps: "dev-sec-ops", OWASP: "oh-wasp", SAMM: "sam", BSIMM: "bee-sim" and SBOM: "S-bomb" (all set in `_course.json`). AI and LLM are left as written; the voice reads them as letters. Big Venture: read as written. Numbers are written as words (five business functions, three practices each, levels one, two and three, the Top Ten, twelve to eighteen months, three practices and four metrics in the exercise, six lessons, eighty percent); on screen they are digits. Not said: NIST SP 800-218A, the NIST AI Risk Management Framework and ISO/IEC 42001, which the lesson names as the wider structure for AI governance. This lesson adds no `say` entries.

**Left to the written lesson.** That a higher score is only worth having if it reflects fewer and less severe vulnerabilities reaching customers (beat five says to reassess against outcome metrics, not just the last score); BSIMM's regular studies, and looking at BSIMM data when leadership asks how you compare; SAMM's two streams per practice, its questionnaire, and the table of where this course covers each practice; the fuller wording of the SAMM levels ("covers most of the portfolio" and "optimized" are on screen only) and assessing a sample of real teams rather than the best one; "testing them", from the fuller definition of policy as code (the script uses the key-terms definition); unencrypted databases, open administrative ports and workloads without an owner label (on screen only); the full wording of the five champion features, and two of the three champion measures (threat models led, how quickly their teams fix findings); three of the six metrics (open critical findings past their due date, active exceptions and their age, the yearly SAMM score per practice), the "Answers" column and the other warnings; reporting detail to teams, trends and exceptions to engineering leadership, and risk against tolerance to executives; agents as well as coding assistants (on screen only); that CycloneDX can record models and datasets beside software components; the NIST AI Risk Management Framework, ISO/IEC 42001 and NIST SP 800-218A; customer expectations and obligations such as SSDF attestation as reasons for a target, and quarterly milestones; the two hours, the security lead and two engineering managers of the exercise; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Scanners. Signed builds. A hardened cluster." with "The practices are in place" beneath it, then "Is it working? What do we fund next?" with "Leadership asks", then "A count of findings". They clear for the title card: "Program maturity and governance".

**AiVA.**
Your pipelines run scanners. Your builds are signed. Your cluster is hardened.

Then leadership asks if it's working, and what to fund next. All you can show is a count of findings.

This lesson is about running DevSecOps as a program.

## 2. Introduction (0:18)

**On screen.** Label "Lesson 6 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: assess with a maturity model; write security rules as code; choose metrics that drive decisions; govern AI, and build a roadmap.

**AiVA.**
Welcome back to the last lesson of DevSecOps Fundamentals. This one is about knowing where you stand, and what to improve next.

You'll assess a program, write rules as code, choose metrics that drive decisions, govern AI in delivery, and build a roadmap.

The full lesson is on this page. This video is the map.

## 3. Beat one: maturity models (0:42)

**On screen.** Title: "Where you stand, and where to aim". Six cards, three by two, each arriving as AiVA reaches it: Prescriptive: OWASP SAMM and Descriptive: BSIMM, each with what it is best for; 5 business functions, named; then Level 1, Level 2 and Level 3, in the lesson's words. One line lands beneath: few need level 3 everywhere; choose targets that match your risk.

**AiVA.**
First, maturity models. Without knowing where you stand, DevSecOps tends to become a collection of tools bought in the year someone was worried, each half adopted.

A maturity model gives a structured view of how well you perform a set of practices.

OWASP SAMM is prescriptive: it describes what good looks like, for setting targets. BSIMM is descriptive: it records what real organizations do, for comparing with peers.

SAMM organizes software security into five business functions, each with three practices, and each practice has three levels.

Level one: it happens, at least informally. Level two: it's defined and repeatable. Level three: it's measured and built in.

Watch out. A self-assessment by the security team alone almost always scores too high. Ask the people who do the work for evidence.

Few organizations need level three everywhere. Choose targets that match your risk.

## 4. Beat two: policy as code (1:41)

**On screen.** Title: "Rules that run on every change". Four rows, built top to bottom as AiVA names each place a rule runs: In the pipeline, Infrastructure as code, At admission, and Exceptions, each with its examples from the lesson. Then three pills beneath, one per thing the policy repository shows: rules in force on any date, who approved each change, every exception granted.

**AiVA.**
Next, policy as code. A standard in a document is read once and forgotten. Written as code, it's applied on every change.

Policy as code means security and configuration rules written in a machine-readable form, version-controlled and enforced by automation.

In the pipeline, rules decide what must pass before merge or release: no new critical findings, an SBOM present, the artifact signed.

On infrastructure as code, rules reject public storage buckets before they're created. At admission, the cluster rejects unsigned images and privileged pods.

An approved exception is a reviewed change in the policy repository, with an owner, a reason, and an expiry date the automation enforces.

The repository then shows which rules were in force on any past date, who approved each change, and every exception.

That's evidence for an auditor, collected as a side effect of doing the work.

## 5. Beat three: champions and metrics (2:40)

**On screen.** Title: "Reach, and numbers someone acts on". Two panels. "Security champions" fills on the left with four of the lesson's features as AiVA names them. "Metrics that drive decisions" fills on the right: coverage of required controls, time to remediate by severity, production versus before release, and the oldest open items. One line lands beneath: tie each measure to the risk register.

**AiVA.**
Now people and numbers. No security team can review every change from hundreds of developers. Security champions extend its reach.

Good programs use volunteers, not conscripts, with protected time each sprint, real training, a community, and recognition in performance reviews.

Measure the program by its effects: do severe findings decline in the champions' teams?

Good metrics answer a question someone will act on. Counting findings shows how busy the scanners are. It says little about risk.

Better measures include coverage of required controls, mean time to remediate by severity, and findings in production versus before release. Give each an owner and a target.

Watch how they mislead. Averages hide a long tail, so report the oldest open items too. Fewer production findings may mean less testing there.

Tie your measures to the risk register, so a missed fix time becomes a risk decision someone owns.

## 6. Beat four: governing AI in delivery (3:40)

**On screen.** Title: "Two ways AI touches delivery". Two panels. "AI that helps build software" fills on the left: the same review, scans and gates; approved tools and repositories; no secrets or customer data outside the terms. "AI inside the product" fills on the right: threat modeling, testing against the OWASP Top 10 for LLM Applications, an inventory of models, providers and datasets. One line lands beneath: invented package names are caught by lockfiles, composition analysis and a controlled registry.

**AiVA.**
Now AI. It touches delivery in two ways, and your program needs a position on both.

First, AI that helps build software, like coding assistants. Its output is code like any other, so it gets the same review, scans and gates.

Approve which tools may be used, with which repositories. Never give them secrets or customer data the tool's terms don't cover.

Second, AI inside the product. It needs threat modeling, testing against the OWASP Top Ten for LLM Applications, and an inventory of models, providers and datasets.

One new supply chain risk links the two. Coding assistants sometimes suggest packages that don't exist, and attackers register those names with malicious code.

Composition analysis, lockfiles and a controlled package registry catch this.

These controls sit inside your wider AI governance. Your job is to make delivery enforce what governance decides.

## 7. Beat five: building the roadmap (4:39)

**On screen.** Title: "From assessment to roadmap". Five steps in a row, each arriving as AiVA reaches it: Assess, Set targets, Prioritize, Plan by quarter, Reassess, with a few of the lesson's words under each. One line lands beneath: Big Venture put threat modeling first, and the new scanner the year after.

**AiVA.**
Last, the roadmap. It turns an assessment into a sequence of work that leadership can fund and track.

Assess each SAMM practice with evidence, across a sample of teams. Set a target for the next twelve to eighteen months, based on risk.

Prioritize changes to the paved road, which reach every team at once, and practices behind your most frequent severe findings.

Plan by quarter, with owners, and fund it as engineering work. Reassess each year against outcome metrics, not just the last score.

Big Venture, the fictional company in this course, found strong Security Testing but almost no Threat Assessment. Its severe findings were mostly access-control flaws.

So its roadmap put threat modeling for new internet-facing features first, backed by champions training. It deferred a new dynamic scanner to the following year.

Target the gap behind your most frequent severe findings.

## 8. Recap (5:38)

**On screen.** "Three things to take with you", then three short lines: "Assess with evidence, target by risk" · "Put the rules in code" · "Measure what someone acts on", each with a short line beneath.

**AiVA.**
Three things to take with you.

Assess with evidence, and set targets by risk. Few organizations need level three everywhere.

Put the rules in code, exceptions included, so each one has an owner and an expiry date.

And measure what someone will act on. Then build the roadmap around the findings that matter most.

## 9. Handoff (6:01)

**On screen.** Three steps for the page below the player: the lesson, the "In practice" exercise (assess and plan), the knowledge check. Final card: "Course complete: Claim your certificate".

**AiVA.**
Now it's your turn. Work through the lesson below, then assess and plan. Score three practices, write one policy as code, pick four metrics, check AI use, and draft the roadmap.

Then take the knowledge check. Complete all six lessons, score eighty percent across the knowledge checks, and sign in to claim your certificate.

This course began with three questions: who owns security in the work, where does it happen, and what checks it automatically? Keep asking them.

Thank you for learning with me.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Running the practices as a program: knowing where you stand, deciding what to improve next, showing leadership that the investment is working (cold open, introduction) | Section 1, first paragraph ("This one is about running them as a program") |
| Scanners, signed builds and a hardened cluster as practices already in place (cold open) | The earlier lessons of the course (`testing.html`, `pipeline.html`, `containers.html`); section 1 of this lesson: "The first five lessons describe practices" |
| A count of findings (cold open); counting findings tells you how busy the scanners are and says little about risk (beat three) | Section 5, first paragraph |
| Without that, DevSecOps tends to become a collection of tools bought in the year someone was worried, each half adopted | Section 1, first paragraph |
| A maturity model gives a structured view of how well an organization performs a set of practices | Section 1, second paragraph; section 9, "Maturity model" |
| OWASP SAMM is prescriptive: it describes what good looks like, best for setting targets. BSIMM is descriptive: it records which activities real organizations actually perform, best for comparing with peers | Section 1, the two tiles; knowledge check 1 (`maturity.json`) |
| SAMM organizes software security into five business functions, each with three security practices; each practice has three maturity levels | Section 2, first paragraph; section 9, "OWASP SAMM" (five business functions, fifteen practices, three levels) |
| The five business functions: Governance, Design, Implementation, Verification, Operations (on screen) | Section 2, the table |
| Level 1: the practice happens, at least informally; level 2: defined and repeatable; level 3: measured and built into how the organization works | Section 2, second paragraph |
| Few organizations need level 3 everywhere; choose targets that match risk | Section 2, second paragraph |
| A self-assessment by the security team alone almost always scores too high; interview the people who do the work and ask for evidence | Section 2, "Watch out" |
| A standard in a document is read once and forgotten; written as code, the rule is applied on every change | Section 3, first paragraph |
| Policy as code: security and configuration rules written in a machine-readable form, version-controlled and enforced by automation | Section 9, "Policy as code"; section 3, first paragraph |
| In the pipeline: what must pass before merge or release (no new critical findings, an SBOM present, the artifact signed) | Section 3, first list item |
| On infrastructure as code: public storage buckets rejected before they are created; at admission: unsigned images and privileged pods rejected | Section 3, second and third list items |
| An approved exception is a reviewed change in the policy repository, with an owner, a reason and an expiry date the automation enforces | Section 3, fourth list item; knowledge check 2 |
| The policy repository shows which rules were in force on any past date, who approved each change, and every exception granted; evidence for an auditor, collected as a side effect of doing the work | Section 3, last paragraph |
| No security team can review every change made by hundreds of developers; security champions extend its reach | Section 4, first paragraph |
| Volunteers, not conscripts; protected time each sprint; real training; a community; recognition in performance reviews | Section 4, the checklist |
| Measure the program by its effects, such as whether champions' teams' severe findings decline | Section 4, last paragraph |
| Good metrics answer a question someone will act on | Section 5, first paragraph |
| Coverage of required controls; mean time to remediate, by severity; vulnerabilities found in production versus before release; each with an owner and a target | Section 5, the table (first, second and fourth rows) and first paragraph |
| Averages hide a long tail, so report the oldest open items too; fewer production findings may mean less testing happens there | Section 5, the table ("Watch out for"); knowledge check 3 |
| Tie the measures to the risk register, so a missed fix time becomes a risk decision someone owns | Section 5, last paragraph |
| AI touches software delivery in two ways, and a program needs a position on both | Section 6, first paragraph |
| AI that helps build software (coding assistants and agents): its output is code like any other and goes through the same review, scans and gates; approve which tools may be used and with which repositories; never let them receive secrets or customer data the tool's terms do not cover | Section 6, first tile |
| AI inside the product needs threat modeling (lesson 2, on screen), testing against the OWASP Top 10 for LLM Applications, and an inventory of models, providers and datasets | Section 6, second tile |
| Coding assistants sometimes suggest packages that do not exist, and attackers register those names with malicious code; composition analysis, lockfiles and a controlled package registry catch this | Section 6, second paragraph; knowledge check 4 |
| These controls sit inside the wider AI governance; the delivery process enforces what AI governance decides | Section 6, last paragraph |
| A roadmap turns an assessment into a sequence of work leadership can fund and track | Section 7, first paragraph |
| Assess each SAMM practice with evidence across a sample of teams; set a target for the next twelve to eighteen months based on risk; prioritize the paved road, which reaches every team at once, and practices behind the most frequent severe findings; plan by quarter with owners, funded as engineering work; reassess each year against outcome metrics, not just the previous score | Section 7, the five steps |
| Big Venture: strong Security Testing, almost no Threat Assessment, severe findings mostly access-control flaws; threat modeling for new internet-facing features first, backed by champions training; a new dynamic scanner deferred to the following year | Section 7, "Example" |
| Big Venture is the fictional company the course follows | Lesson 1 of the course (`fundamentals.html`, section 3: "a fictional freight-software company"), not this lesson |
| Target the gap behind the most frequent severe findings | Knowledge check 5, its explanation (`maturity.json`) |
| Assess and plan: score three practices, write one policy as code, pick four metrics, check AI use, draft the roadmap | Section 8, the five steps |
| Certificate: all six lessons, eighty percent across the knowledge checks, sign in to claim | `course.json` (six lessons; `assessment.pass` is 80) and the certificate panel on the course page (`foundations/devsecops/index.html`: "Complete all 6 lessons and score 80% across their 30 knowledge-check questions, then sign in to claim a certificate"), not the lesson |
| The course began with three questions: who owns security in the work, where does it happen, what checks it automatically | Lesson 1 of the course (`fundamentals.html`, section 1, the three-part panel: People, Process, Technology), not this lesson |
