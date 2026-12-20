# Video script: Application security testing

**Script, for approval.** DevSecOps Fundamentals, lesson 3 of 6. Follows `content/video/aiva-trainer-guide.md` and the finished models (`ai-governance/03-organizing.md`, `security-operations/03-vulnerability-management.md`). What is on screen, and when, is in `03-testing.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/devsecops/testing.html` |
| Target length | 6 to 7 minutes |
| Spoken words | about 945 |
| Chapters | The testing toolbox · Finds and misses · Prioritizing dependencies · Mapping to the OWASP Top 10 · Keeping findings actionable |
| Bridge | None. This course names no product |

**Pronunciation.** SAST: "sast", DAST: "dast", IAST: "eye-ast", OWASP: "oh-wasp", SBOM: "S-bomb", CISA: "sis-uh", KEV: "K E V", IaC: "I A C" and CI/CD: "C I C D" (all set in `_course.json`). SCA, SDLC, EPSS, CVSS, API and ID are left as written; the voice reads them as letters. Big Venture: as written. Numbers and dates are written as words: six months, three tools, three signals, two users, three most important services, twenty twenty-five, Top Ten; on screen they are "6 months", "2025", "Top 10" and "3". The category codes A01 to A10 are on screen only, never said. This script needs no `say` entries of its own.

**Left to the written lesson.** Where each technique runs; the full names of KEV (Known Exploited Vulnerabilities) and EPSS (Exploit Prediction Scoring System), which AiVA says only as acronyms; what each tile in the toolbox finds (SAST's unsafe APIs and hardcoded secrets, DAST's runtime flaws, IAST's code-level detail); the API problems that page-crawling scanners miss (returning more fields than the client needs, letting a client set fields it should not); the blind spots of secrets scanning, and SAST's runtime configuration and noise until tuned; the "Runs at" column of the table, and its secrets scanning row; that a software bill of materials provides the inventory of each deployed service (lesson 4); the "Watch out" on automated dependency update pull requests; the 2021 list the 2025 edition followed after four years, server-side request forgery folding into access control, and mapping between the 2021 and 2025 categories; five of the ten Top 10 rows (A02, A04, A07, A08 and A09), and the ASVS as a measurable target; adding rules for your own frameworks' dangerous patterns; the example fix times (days for critical internet-facing findings, weeks for lower ones); the forty-five minutes for the exercise; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "6 months of clean scans" with "Every pull request, no critical findings" beneath it; then "One changed shipment ID" with "Another customer's shipment details"; then "Static analysis did its job" with "It can't know that rule". They clear for the title card: "Application security testing".

**AiVA.**
Your tracking API has passed static analysis on every pull request for six months. No critical findings.

Then a tester logs in as one customer, changes a shipment ID, and gets another customer's shipment details.

Static analysis did its job. It just can't know that rule.

This lesson shows you what each test can and can't see.

## 2. Introduction (0:20)

**On screen.** Label "Lesson 3 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: what each test finds, and misses; dependency findings, in a better order; coverage mapped to the OWASP Top 10; findings that get fixed.

**AiVA.**
Welcome back. The last lesson covered the secure SDLC and threat modeling. This one is about testing what you build.

You'll see what each test finds and misses, and how to rank dependency findings. Then you'll map coverage to the OWASP Top Ten, and keep findings actionable.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: the testing toolbox (0:46)

**On screen.** Title: "The testing toolbox". Six cards in the lesson's order, each appearing as AiVA names it: SAST, SCA, DAST, IAST, Secrets scanning, IaC scanning, with a few of the lesson's words under each. One line lands beneath: for APIs, drive the tests from the API's own schema.

**AiVA.**
Start with the toolbox. Testing isn't one activity, but several, each looking at your software from a different angle.

SAST, static analysis, reads the code without running it, tracing how data flows from inputs to dangerous functions.

SCA, software composition analysis, lists the open-source and third-party components you use. Most of a modern application's code arrives this way.

DAST sends crafted requests to the running application, as an attacker would. IAST puts an agent inside it while your functional tests run.

Secrets scanning looks for keys, passwords and tokens in code and commit history. IaC scanning checks infrastructure-as-code templates before anything is deployed.

Scanners built to crawl web pages miss API problems, so API security testing drives requests from the API's own schema.

No single technique sees everything. Rely on one, and you'll have predictable blind spots.

## 4. Beat two: what each technique finds, and misses (1:44)

**On screen.** Title: "What each technique finds, and misses". Three columns from the lesson's table, Technique, Finds best and Main blind spot, with five rows appearing as AiVA reaches each: SAST, SCA, DAST, IAST, Manual review. One line lands beneath: broken object-level authorization, a requirement, a test and a review.

**AiVA.**
Next, what each technique finds best, and what it misses.

SAST finds injection paths and unsafe functions, but not business logic or authorization intent. SCA finds components with published vulnerabilities, but not flaws nobody has disclosed yet.

DAST finds misconfiguration and authentication flaws, but only on the paths it reaches. IAST confirms flaws with the exact line, but only in code your tests exercise.

Manual review and penetration testing find access-control and business logic flaws. They're expensive, so coverage is narrow.

That tracking API was Big Venture's, the fictional freight-software company in this course. Its code fetched exactly the record requested, but never checked whether the caller was allowed to see it.

That's broken object-level authorization, the most common serious flaw in web applications.

The defense: a requirement that every object lookup checks ownership, a test with two users, and code review that looks for it.

## 5. Beat three: prioritizing dependencies (2:46)

**On screen.** Title: "Three signals for dependency findings". Three rows, one as AiVA names each signal, with what it tells you: Severity (CVSS), Exploitation (KEV and EPSS), Reachability and exposure (evidence, not proof). Two labels land beneath as AiVA reaches them: "Keep SCA running after release" and "Recheck against new advisories daily".

**AiVA.**
Now dependencies. SCA usually produces your largest pile of findings, because one popular package can pull in hundreds of others.

Sort it by severity alone, and teams patch flaws that can't be exploited in their code, while real exposures wait. Three signals give a better order.

Severity. The CVSS score says how bad a flaw could be in general, not how likely exploitation is, or whether it applies to you.

Exploitation. CISA's KEV catalog lists flaws seen exploited in the wild. EPSS estimates the probability of exploitation in the coming month. A KEV entry should jump the queue.

Reachability and exposure. Does your code call the vulnerable function, and can the internet reach the service? Treat reachability as evidence, not proof.

Keep SCA running after release. A component clean when it shipped can have a critical vulnerability disclosed next month. So recheck against new advisories daily.

Known exploitation and reachability say far more about real risk than a severity score alone.

## 6. Beat four: mapping coverage to the OWASP Top 10 (3:53)

**On screen.** Title: "Mapping coverage to the OWASP Top 10". Five rows of the lesson's table, OWASP Top 10 (2025) and Detected mainly by, each appearing as AiVA reaches it: A01 Broken Access Control, A03 Software Supply Chain Failures, A05 Injection, A06 Insecure Design, A10 Mishandling of Exceptional Conditions. One line lands beneath: access control and design, found mainly by people, not scanners.

**AiVA.**
Next, coverage. The OWASP Top Ten is the most widely used awareness list of web application risks, and OWASP published a new edition in twenty twenty-five.

For each category, ask which part of your toolbox can detect it.

Broken access control stays at the top. Multi-user API tests, manual review and penetration testing find it.

Software supply chain failures now have a category of their own. SCA, SBOM monitoring and pipeline controls cover it.

Scanners help with injection. But insecure design is found by threat modeling and design review.

And a new entry covers mishandling of exceptional conditions. SAST, fuzzing and negative testing help there.

So access control and insecure design, two of the most serious categories, are found mainly by people, not scanners. If you report "Top Ten covered" because you run SAST and DAST, you've missed the point.

## 7. Beat five: keeping findings actionable (4:57)

**On screen.** Title: "Keeping findings actionable". Five ticked lines, one as AiVA reaches each: deliver findings where developers work; deduplicate, and tune before you scale; accountable suppression, with a reason and a name; fix times by severity and exposure, with exceptions that expire; measure time to fix and the age of open findings.

**AiVA.**
Last, keeping findings actionable. Testing only reduces risk when findings get fixed. The work between reported and fixed is where most programs fail.

Deliver findings where developers work, on the pull request or in their backlog. Not in a portal nobody opens.

Deduplicate, so one flaw from three tools is one ticket. And tune before you scale: turn off rules that don't apply to your stack.

Make suppression accountable: a reason and a name for every false positive. Suppressing to pass a gate is a risk acceptance, so record it as one.

Set fix times by severity and exposure, with exceptions that expire. Then measure time to fix and the age of open findings, not just the count.

If developers suppress most of a tool's findings as false positives, it needs tuning or replacing. They're telling you something true.

## 8. Recap (5:59)

**On screen.** "Three things to take with you", then three short lines: "No single test sees everything" · "Exploitation and reachability first" · "Findings count once they're fixed".

**AiVA.**
Three things to take with you.

No single test sees everything. Access control and design flaws need people, and tests with two users.

Rank dependency findings by exploitation and reachability, not by severity alone.

And findings only reduce risk once they're fixed. Deliver them where developers work, and make suppression accountable.

## 9. Handoff (6:21)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (check your testing coverage), the knowledge check. Final card: "Next lesson: CI/CD pipeline security".

**AiVA.**
Now it's your turn. Work through the lesson below, then check testing coverage for your three most important services. List what runs, scan history for secrets, map to the Top Ten, test two users, and read the suppressions.

Then take the knowledge check. The next lesson is CI/CD pipeline security. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A tracking API passed static analysis on every pull request for six months with no critical findings; a penetration tester logged in as one customer, changed a shipment ID in a request and received another customer's shipment details (on screen: "6 months") | Section 2, "Example"; knowledge check 1 |
| Static analysis cannot know that rule; the code works as written, and the rule set was not at fault | Section 2, "Example"; knowledge check 1 and its explanation |
| The last lesson covered the secure SDLC and threat modeling | The course outline (`course.json`), lesson 2; it is only the "welcome back" line |
| The four things the lesson covers | The lesson's objectives (`testing.json`) |
| Application security testing is not one activity but several, each looking at the software from a different angle; no single technique sees everything, and a program that relies on one has predictable blind spots | Section 1, first paragraph |
| SAST reads code without running it, tracing how data flows from inputs to dangerous functions | Section 1, the SAST tile |
| SCA lists the open-source and third-party components an application uses, directly and transitively; most of a modern application's code arrives this way | Section 1, the SCA tile |
| DAST sends crafted requests to a running application, as an attacker would | Section 1, the DAST tile |
| IAST: an agent inside the running application watches what the code does while functional tests exercise it | Section 1, the IAST tile |
| Secrets scanning looks for API keys, passwords, tokens and private keys in code, configuration and commit history | Section 1, the secrets scanning tile |
| IaC scanning checks infrastructure-as-code templates (on screen: and Kubernetes manifests) before anything is deployed | Section 1, the IaC scanning tile |
| APIs deserve a word of their own; many dynamic scanners were designed to crawl web pages; API security testing uses the API's own schema to drive requests | Section 1, last paragraph |
| SAST finds injection paths and unsafe functions; its blind spot is business logic and authorization intent | Section 2, the table, SAST row |
| SCA finds components with published vulnerabilities; it misses flaws not yet disclosed (on screen: and reachability) | Section 2, the table, SCA row |
| DAST finds misconfiguration and authentication flaws; it misses code paths the scan never reaches | Section 2, the table, DAST row |
| IAST finds confirmed flaws in exercised code, with the exact line and request; it misses anything the test suite does not exercise | Section 2, the table, IAST row |
| Manual review and penetration testing find access-control and business logic flaws; expensive, so coverage is narrow (on screen: and periodic) | Section 2, the table, last row |
| Big Venture is the fictional freight-software company the course follows | `fundamentals.html` (lesson 1), the paragraph on roles; this lesson only says "Big Venture's tracking API" |
| The code fetched exactly the record requested and never checked whether the caller was allowed to see it; only a test that uses two different user identities could find it | Section 2, "Example" |
| Broken object-level authorization is the most common serious flaw in web applications; the defense is a requirement (every object lookup checks ownership), a test (automated requests with two users) and code review that looks for it | Section 2, last paragraph |
| Composition analysis usually produces the largest pile of findings, because one popular package can pull in hundreds of others | Section 3, first paragraph |
| A list sorted only by severity score sends teams to patch vulnerabilities that cannot be exploited in their code while real exposures wait; three signals give a better order | Section 3, first paragraph |
| Severity: the CVSS score describes how bad a flaw could be in general, not how likely exploitation is or whether it applies to you | Section 3, the list, "Severity" |
| Exploitation: CISA's KEV catalog lists flaws seen exploited in the wild; EPSS estimates the probability of exploitation in the coming month; a KEV entry should jump the queue | Section 3, the list, "Exploitation" |
| Reachability and exposure: whether your code calls the vulnerable function and whether the service is reachable from the internet; many SCA tools now report reachability; treat it as evidence, not proof | Section 3, the list, "Reachability and exposure" |
| SCA has to run after release; a component clean on the day it shipped can have a critical vulnerability disclosed next month; recheck the inventory of each deployed service against new advisories every day | Section 3, the paragraph after the list |
| Known exploitation and reachability on an exposed service say far more about real risk than a severity score alone | Knowledge check 2, its explanation |
| The OWASP Top 10 is the most widely used awareness list of web application risks; OWASP published the 2025 edition (said as "a new edition in twenty twenty-five") | Section 4, first paragraph |
| The list is useful for checking coverage; for each category, ask which part of the toolbox can actually detect it | Section 4, second paragraph |
| Broken access control stays at the top; detected mainly by multi-user API tests, manual review and penetration testing (on screen: A01) | Section 4, first paragraph and the table |
| Software supply chain failures arrive as a category of their own; detected by SCA, SBOM monitoring and pipeline controls (on screen: A03) | Section 4, first paragraph and the table |
| Injection: SAST, DAST, IAST; insecure design: threat modeling and design review (on screen: A05, A06) | Section 4, the table |
| A new entry covers mishandling of exceptional conditions; SAST, fuzzing and negative testing (on screen: A10) | Section 4, first paragraph and the table |
| Access control and insecure design, two of the most serious categories, are found mainly by people and design work, not scanners; a program that reports "Top 10 covered" because it runs SAST and DAST has missed the point | Section 4, last paragraph; knowledge check 4 |
| Testing only reduces risk when findings get fixed; the work between "scanner reported it" and "developer fixed it" is where most programs fail | Section 5, first paragraph |
| Deliver findings where developers work: comments on the pull request or tickets in the team's backlog, not a separate portal nobody opens | Section 5, the checklist, first item |
| The same flaw reported by three tools should be one ticket | Section 5, the checklist, second item |
| Tune before you scale: turn off rules that do not apply to your stack | Section 5, the checklist, third item |
| A false positive is marked with a reason and a name, and reviewed; suppressing to make a gate pass is a risk acceptance and should be recorded as one | Section 5, the checklist, fourth item |
| Set fix times by severity and exposure, with an exception route that has an expiry date | Section 5, the checklist, fifth item |
| Measure the flow: time to fix and the age of open findings, not just how many were found | Section 5, the checklist, sixth item |
| If developers suppress most of a tool's findings as false positives, the tool needs tuning or replacing; the developers are telling you something true about the signal | Section 5, last paragraph |
| "Check your testing coverage" for your three most important services: list what runs, scan history for secrets, map to the Top 10, test two users, read the suppressions (on screen: 45 minutes) | Section 6 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "CI/CD pipeline security" | The course outline (`course.json`) |
