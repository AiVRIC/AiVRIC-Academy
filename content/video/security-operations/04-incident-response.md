# Video script: Incident response and recovery

**Script, for approval.** Security Operations Fundamentals, lesson 4 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `04-incident-response.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/security-operations/incident-response.html` |
| Target length | 6 to 6½ minutes |
| Spoken words | about 950 |
| Chapters | Events, incidents and severity · NIST Rev. 3 and the CSF · Detect and analyze · Contain and eradicate · Recover, report and improve |
| Bridge | None. This course names no product |

**Pronunciation.** SOC: "sock", NIST: "Nist", GDPR: spelled out, and US: "U S" (all set in `_course.json`). CSF is left as written; the voice reads it as letters. Big Venture: as written. Numbers and dates are written as words: forty minutes, twenty twelve, April twenty twenty-five, Revision three, two point oh, seventy-two hours, four business days, two weeks; on screen they are "40 minutes", "2012", "April 2025", "Rev. 3", "CSF 2.0", "72 hours", "4 business days" and "2 weeks". Not said, on screen only: "SP 800-61" (AiVA says "a NIST guide" and "Revision three"), "SEV 1" to "SEV 4" (AiVA says "severity one" and so on), "MFA" (AiVA says "multi-factor") and "SEC" (AiVA says "US public companies"). This script needs no `say` entries of its own.

**Left to the written lesson.** The lesson has six main sections and the video five beats, so section 3, "Prepare before you need it", has no beat of its own: the CSF beat says that preparation is part of the job and that most of the outcome is decided before an incident starts, and the list of what a prepared organization has (plan, named roles, playbooks, out-of-band communications, external support, practice) stays in the lesson, as does the tabletop exercise, which the handoff points to. Also left out: the CSF categories under Detect, Respond and Recover; longer-term containment; RFC 3227; early warnings and notifications under the EU NIS2 Directive; and the key terms, apart from the definitions of event and incident.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one per paragraph: "Fake multi-factor prompt: approved" with "Sessions revoked within 40 minutes" beneath it, then "The access token survived" with "Revoking sessions didn't touch it". They clear for the title card: "Incident response and recovery".

**AiVA.**
An engineer at Big Venture approves a fake multi-factor prompt. Within forty minutes, the SOC revokes the engineer's sessions.

Contained? Not quite. The attacker had already created a personal access token for the source code platform. Revoking sessions didn't touch it.

This lesson is about responding well, and learning from what you miss.

## 2. Introduction (0:23)

**On screen.** Label "Lesson 4 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: events, incidents and a severity scale; response inside the CSF 2.0 functions; evidence, and identity-aware containment; recover, report and improve.

**AiVA.**
Welcome back. The last lesson covered vulnerability management. This one covers what to do when an incident happens.

You'll tell events from incidents and set a severity scale, see where NIST now places response, preserve evidence and contain an identity-based intrusion, then recover, report and improve.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: events, incidents and severity (0:48)

**On screen.** Title: "When an event becomes an incident". Five rows, built top to bottom. First the lesson's definition of an incident, as AiVA gives it. Then the lesson's four severity levels, one row each as AiVA reaches it, each with its typical impact and its response: SEV 1, critical; SEV 2, high; SEV 3, moderate; SEV 4, low.

**AiVA.**
Your SOC sees millions of events and thousands of alerts. Only a few become incidents.

An event is any observable occurrence in a system. An incident is an occurrence that actually or imminently jeopardizes the confidentiality, integrity or availability of information or systems, or violates security policy.

Once it's an incident, the work changes. More people are involved, decisions carry business consequences, and legal clocks may start.

A severity scale tells everyone how hard to respond. Define each level by business impact, and say who must be told.

At severity one, critical, sensitive data or critical systems are compromised. An incident commander is named at once, and executives and legal are engaged.

Severity two is a confirmed compromise, contained to a limited set of systems or accounts. Three is attempted or minor. Four is a routine ticket.

Being clear about when an event becomes an incident is the first job of a response program.

## 4. Beat two: NIST Rev. 3 and the CSF (1:53)

**On screen.** Title: "Incident response across the CSF 2.0 functions". The lesson's own figure: Govern across the top; Identify and Protect grouped as preparation; Detect, Respond and Recover grouped as incident response; a dashed arrow from Recover back to Identify for lessons learned. Under it, a shortened form of the lesson's caption: Rev. 3 treats preparation and improvement as part of incident response. Four short notes appear beside it as AiVA reaches them: Rev. 2 (2012) and its four phases, Rev. 3 (April 2025) as a CSF 2.0 community profile, preparation as part of the job, and the same work in a new place with shared responsibility. The first two notes arrive before the figure, which appears when AiVA turns to the six functions.

**AiVA.**
Next, where response sits. For two decades, the reference was a NIST guide whose second revision, from twenty twelve, described a four-phase lifecycle.

In April twenty twenty-five, NIST replaced it with Revision three. It's written as a community profile of the Cybersecurity Framework two point oh, the CSF.

Instead of a separate lifecycle, it places incident response inside the six CSF functions. Govern spans all the work. Identify and Protect are preparation. Detect, Respond and Recover are the response. Lessons learned feed improvement.

Response is part of managing cyber risk as a whole, not a standalone activity that starts when an alarm rings.

That makes preparation part of the job. Most of the outcome of a serious incident is decided before it starts.

The work you do in an incident hasn't changed much. Revision three changes where it sits, and who shares responsibility for it.

## 5. Beat three: detect and analyze (2:53)

**On screen.** Title: "Analysis, and evidence you can trust". Two panels. Left, "Analysis: four questions", filling one question at a time as AiVA asks it. One line lands beneath: the output is a timeline and a scope. Right, "Evidence: trusted later", filling with the lesson's four rules as AiVA names them: order of volatility, chain of custody, cloud evidence, preserve before you fix.

**AiVA.**
Now, detect and analyze. Analysis answers four questions, and keeps answering them as new evidence arrives.

What happened? How did they get in? How far did they get? And are they still here?

The output is a timeline and a scope: the accounts, hosts, cloud resources and data involved.

Collect evidence so it can be trusted later, by your own team, insurers, regulators or a court.

Follow the order of volatility. Capture memory and live network connections before disk images, and disk images before archived logs.

Keep a chain of custody: who collected each item, when and how, with hashes to show it hasn't changed.

In the cloud, snapshot disks and preserve audit logs before automated cleanup deletes short-lived resources.

And preserve before you fix. Rebuilding a host first destroys the evidence that shows how the attacker got in.

## 6. Beat four: contain and eradicate (3:51)

**On screen.** Title: "Containment is now an identity task". Two panels. Left, "Containment", filling as AiVA names the actions: fast and reversible actions, then the identity actions: revoke sessions and refresh tokens, remove the attacker's multi-factor devices and rotate keys, review new accounts, mailbox rules and consents. One line lands beneath: a password reset does little against a valid session or token. Right, "Eradication": malware and persistence, backdoor accounts, the original weakness, and the full scope at once.

**AiVA.**
Next, contain and eradicate. Containment stops the damage spreading while the investigation continues. Short-term actions are fast and reversible: isolate a host, block an address, disable an account.

It always costs something, from a user locked out to a service offline. The incident commander weighs that cost against the risk of waiting, and records the decision.

Most intrusions now run on stolen identities, so containment is increasingly an identity task. Resetting a password does little if the attacker holds a valid session or token.

Revoke active sessions and refresh tokens. Remove multi-factor devices the attacker registered, and rotate exposed keys. Review new accounts, mailbox rules and application consents.

Eradication removes the attacker's foothold: malware, persistence, backdoor accounts and the original weakness. Remove one backdoor while others remain, and the attacker knows they've been found.

So act on the full scope at once.

## 7. Beat five: recover, report and improve (4:50)

**On screen.** Title: "Recover, report and improve". Three rows, built top to bottom: Recover, a known-good state; Report, clocks that start early, with GDPR 72 hours and SEC 4 business days; Improve, a blameless review within 2 weeks. A fourth row, set apart, returns to Big Venture: list and revoke all tokens, and detect token creation.

**AiVA.**
Last, recover, report and improve. Recovery returns systems to normal operation in a known-good state.

Restore from backups taken before the compromise and checked to be clean. Rebuild rather than repair where trust is in doubt. Immutable or offline backups make recovery from ransomware possible without paying.

Reporting runs alongside recovery, and its clocks often start at discovery, not at the end. Under the GDPR, that's seventy-two hours for a personal data breach. US public companies disclose a material incident within four business days of determining materiality.

List the obligations in your plan, so nobody discovers them late.

Then the post-incident review closes the loop. Hold it within two weeks, keep it blameless, and turn each finding into an owned action.

Remember the engineer? The review found that token. The fix was a playbook step to list and revoke all tokens, and a detection for token creation from unfamiliar locations.

## 8. Recap (5:54)

**On screen.** "Three things to take with you", then three short lines: "Know when it's an incident" · "Preserve first, contain the identity" · "Recover clean, report on time, improve".

**AiVA.**
Three things to take with you.

Be clear about the moment an event becomes an incident, and tie severity to business impact.

Preserve evidence before you fix, and contain the identity: a new password doesn't end a session.

And recover from clean backups, know your reporting clocks, and turn every finding into an owned action.

## 9. Handoff (6:18)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (run a tabletop), the knowledge check. Final card: "Next lesson: Cloud security operations".

**AiVA.**
Now it's your turn. Work through the lesson below, then run a tabletop exercise. Pick a scenario, release it in stages, test the hard calls, check the plan against reality, and assign the fixes.

Then take the knowledge check. The next lesson is Cloud security operations. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A Big Venture engineer approved a fake multi-factor prompt; the SOC revoked the engineer's sessions within 40 minutes; the attacker had already created a personal access token for the source code platform, which session revocation did not cover | Section 6, "Example" |
| The fix was a playbook step to list and revoke all tokens, and a detection for token creation from unfamiliar locations | Section 6, "Example" |
| The last lesson covered vulnerability management; the next lesson is "Cloud security operations" | The course outline (`course.json`), lessons 3 and 5 |
| The four things the lesson covers | The lesson's objectives (`incident-response.json`) |
| A SOC sees millions of events and thousands of alerts; only a few become incidents; the moment one does, the work changes: more people are involved, decisions carry business consequences, the clock may start on legal deadlines | Section 1, first paragraph |
| The definitions of event and incident, word for word | Section 1, "Definition" |
| Being clear about that moment is the first job of an incident response program | Section 1, first paragraph |
| A severity scale tells everyone how hard to respond; keep it short, define each level by business impact, say who must be told at each level | Section 1, second paragraph |
| SEV 1, critical: confirmed compromise of sensitive data or critical systems; incident commander named at once, executives and legal engaged. SEV 2, high: confirmed compromise contained to a limited set of systems or accounts. SEV 3, moderate: attempted or minor. SEV 4, low: routine ticket (on screen: the response column too) | Section 1, the table |
| For two decades the reference for incident handling was NIST SP 800-61; Revision 2 (2012) described a four-phase lifecycle; many plans still use it | Section 2, first paragraph |
| In April 2025 NIST replaced it with SP 800-61 Rev. 3, written as a community profile of the NIST Cybersecurity Framework (CSF) 2.0 | Section 2, second paragraph |
| Rev. 3 places incident response inside the six CSF functions; response is part of managing cyber risk as a whole, not a standalone activity that starts when an alarm rings | Section 2, second paragraph |
| Govern spans all work; Identify and Protect are preparation; Detect, Respond and Recover are incident response; lessons learned feed improvement, under Identify | Section 2, the figure and its description; the last paragraph ("Lessons learned go to the Improvement category under Identify") |
| Most of the outcome of a serious incident is decided before it starts | Section 3, first paragraph |
| The work you do in an incident has not changed much; Rev. 3 changes where it sits and who shares responsibility for it | Section 2, last paragraph |
| Analysis answers four questions, and keeps answering them as new evidence arrives: what happened, how did they get in, how far did they get, are they still here; the output is a timeline and a scope: accounts, hosts, cloud resources and data | Section 4, first paragraph |
| Evidence must be collected so it can be trusted later, by your own team, insurers, regulators or a court | Section 4, second paragraph |
| Order of volatility: memory and live network connections before disk images, disk images before archived logs | Section 4, the list; knowledge check 3 |
| Chain of custody: who collected each item, when, how, every hand it passed through, with hashes to show it has not changed | Section 4, the list |
| Cloud evidence: snapshot disks and preserve audit logs before automated cleanup deletes short-lived resources (the lesson adds scaling events) | Section 4, the list |
| Preserve before you fix: rebuilding a host first destroys the evidence that shows how the attacker got in | Section 4, the list |
| Containment stops the damage spreading while the investigation continues; short-term actions are fast and reversible: isolate a host, block an address, disable an account | Section 5, first paragraph |
| Containment always costs something, from a user locked out to a service offline; the incident commander weighs that cost against the risk of waiting and records the decision (the lesson adds "and its reasons") | Section 5, "Watch out" |
| Most intrusions now run on stolen identities; containment is increasingly an identity task; resetting a password does little if the attacker holds a valid session or token | Section 5, second paragraph; knowledge check 2 |
| Revoke active sessions and refresh tokens; remove attacker-registered multi-factor devices; rotate exposed API keys and cloud access keys; review new accounts, mailbox rules and application consents | Section 5, second paragraph |
| Eradication removes the attacker's foothold: malware, persistence mechanisms, backdoor accounts and the original weakness; act on the full scope at once; removing one backdoor while others remain tells the attacker they have been found | Section 5, third paragraph; knowledge check 4 |
| Recovery returns systems to normal operation in a known-good state; restore from backups taken before the compromise and checked to be clean; rebuild rather than repair where trust is in doubt | Section 6, first paragraph; knowledge check 5 |
| Immutable or offline backups are what make recovery from ransomware possible without paying | Section 6, first paragraph |
| Reporting runs alongside recovery; clocks often start at discovery (or at a determination of seriousness), not at the end | Section 6, second paragraph |
| GDPR personal data breach notification within 72 hours; US SEC disclosure of material incidents by public companies within four business days of determining materiality | Section 6, second paragraph |
| Legal counsel decides what applies; the plan should list the obligations so nobody discovers them late | Section 6, second paragraph |
| The post-incident review closes the loop; within two weeks, blameless; each finding becomes an owned action | Section 6, third paragraph |
| Big Venture is the course's fictional company | `soc-foundations.html`, section 1 ("Big Venture Incorporated, a fictional freight-software company") |
| The tabletop exercise: pick a scenario, release it in stages, test the hard calls, check the plan against reality, assign the fixes (on screen: two hours, five steps) | Section 7, the first paragraph ("Allow two hours") and the five steps |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
