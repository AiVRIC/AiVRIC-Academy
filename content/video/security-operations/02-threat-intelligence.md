# Video script: Threat intelligence and threat modeling

**Script, for approval.** Security Operations Fundamentals, lesson 2 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-threat-intelligence.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/security-operations/threat-intelligence.html` |
| Target length | 6½ to 6¾ minutes |
| Spoken words | about 950 |
| Chapters | Intelligence, not information · The intelligence lifecycle · MITRE ATT&CK · Indicators and behaviors · Threat modeling |
| Bridge | None. This course names no product |

**Pronunciation.** SIEM: "sim", SOC: "sock", MITRE ATT&CK: "Miter attack" and STRIDE: "stride" (all set in `_course.json`). "API" and "IP" are left as written; the voice reads them as letters. David Bianco: "bee-AHN-koh", read as written. Big Venture: as written. Numbers are written as words (six indicator feeds, three levels, three audiences, two groups, three main ways, four questions, three requirements); on screen the feeds are "6 indicator feeds". Not said: the ATT&CK identifiers T1078, T1566.002 and T1098, which stay in the written lesson. This script needs no `say` entries of its own.

**Left to the written lesson.** Section 5, "Sharing intelligence", has no beat: there is room for five beats and the lesson has six sections, and sharing is the one the other five do not depend on. Its communities (ISACs and national agencies), STIX and TAXII, and the Traffic Light Protocol labels are all left to the lesson. Also left out: the formal definition of cyber threat intelligence (the beat closes on the lesson's own test instead); the collection sources; ATT&CK's independence from any tool, its matrices and platforms, the full list of tactics, the technique IDs and the group, software and campaign profiles; the place of the data-flow diagram's trust boundaries in logging, and linking modeled threats to ATT&CK techniques, including the ATT&CK technique in the Big Venture example; the time the exercise takes; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "6 indicator feeds" with "All loaded into the SIEM" beneath it, then "Alerts rise sharply" with "No real incidents found", then "Noise, not intelligence" with "And a false sense of coverage". They clear for the title card: "Threat intelligence and threat modeling".

**AiVA.**
Your team subscribes to six indicator feeds, and loads them all into the SIEM.

Alerts rise sharply. No real incidents are found.

The feeds added noise, not intelligence. And a false sense of coverage.

This lesson shows you where to start instead.

## 2. Introduction (0:19)

**On screen.** Label "Lesson 2 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: three levels of intelligence and the lifecycle; MITRE ATT&CK for coverage and priorities; why behavior outlasts indicators; a basic threat model with STRIDE.

**AiVA.**
Welcome back. The last lesson covered what security operations is for, and the telemetry and tools it runs on. This one is about deciding what to detect first.

You'll tell the three levels of intelligence apart and run the lifecycle from requirements. You'll use MITRE ATT&CK to set priorities, see why behavior outlasts indicators, and run a basic threat model with STRIDE.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: intelligence, not information (0:51)

**On screen.** Title: "Three levels, three audiences". Three columns from the lesson's table, each appearing as AiVA names it: Strategic (executives and the board; months to years), Operational (responders, hunters, detection engineers; weeks to months), Tactical (SOC analysts and security tools; hours to days). The lesson's test lands beneath in a box: if it cannot change a decision or an action, it is information.

**AiVA.**
Start with what intelligence is for. A SOC that only waits for alerts is always reacting.

Knowing who's likely to attack, how they operate and what they want lets your team get ahead: tune detections, hunt, and fix weaknesses before an attacker arrives.

Intelligence is produced at three levels, for three audiences. Each has a different shelf life.

Strategic intelligence is for executives and the board: which groups target your sector, why, and how the threat is changing. It's useful for months to years.

Operational intelligence is for responders, hunters and detection engineers: a campaign's techniques, tooling and targeting. Weeks to months.

Tactical intelligence is for analysts and security tools: indicators of compromise, such as file hashes, domains and IP addresses. Hours to days.

Confuse them, and executives end up reading lists of IP addresses, while analysts read geopolitics.

The test is simple. If it can't change a decision or an action, it's information, however interesting.

## 4. Beat two: the intelligence lifecycle (1:56)

**On screen.** Title: "The intelligence lifecycle". Six steps in a row, in the lesson's order, each appearing as AiVA names it: Direction, Collection, Processing, Analysis, Dissemination, Feedback, with a few of the lesson's words under each. One line lands beneath: many feeds with no requirements are not an intelligence program.

**AiVA.**
Next, the intelligence lifecycle. Good intelligence starts with a question, not a feed.

Direction comes first. Agree the questions your organization needs answered, often written as priority intelligence requirements.

For example: which ransomware groups are targeting logistics software firms, and how do they get in?

Collection gathers data that could answer them. Processing normalizes and deduplicates it.

Analysis turns data into judgments, with a stated confidence. Dissemination delivers each product in a form its user can act on: a block list to the firewall, a one-page summary to leadership.

Feedback asks whether it helped. Requirements that no longer matter are dropped; new ones are added.

That's what went wrong with those six feeds. Subscribing to many feeds is not an intelligence program.

## 5. Beat three: MITRE ATT&CK (2:48)

**On screen.** Title: "MITRE ATT&CK: a shared vocabulary". Two panels. Left, "A free, public knowledge base", "Adversary behavior": tactics (the why), techniques (the how), procedures (one group's specific way), one at a time. Right, "How security operations uses it", "Three main ways": coverage mapping, threat-informed prioritization, adversary emulation. One line lands beneath: count coverage of the techniques that matter, verified by test.

**AiVA.**
Now, MITRE ATT&CK: a free, public knowledge base of adversary behavior, built from real-world observation. It gives defenders a shared vocabulary for what attackers do.

Tactics are the attacker's goal at a stage of an intrusion: the why. Credential Access is one. Techniques are the how.

Procedures are the specific way a particular group carries out a technique. Two groups can use the same technique very differently.

Security operations uses it in three main ways. Coverage mapping: tag each detection with the techniques it covers, then lay the tags over the matrix to see the gaps.

Threat-informed prioritization: take the groups most likely to target you, and close the gaps in their techniques first.

And adversary emulation: run the techniques in a controlled test, often as a purple-team exercise, to prove the detections fire.

Here's the trap. A fully shaded heat map isn't the goal. One detection rarely covers every procedure, and an untested rule may not work. Measure coverage of the techniques that matter to you, verified by test.

## 6. Beat four: indicators and behaviors (3:58)

**On screen.** Title: "Not all intelligence is equally durable". The lesson's own figure, the Pyramid of Pain, appears as AiVA names it. Four notes land beside it, one at a time: blocking a hash, detecting a behavior, where indicators still help, and where the effort should go.

**AiVA.**
Which brings us to indicators and behaviors. Not all intelligence is equally durable.

David Bianco's Pyramid of Pain ranks what defenders can detect by how much it costs an attacker to change. Hash values and IP addresses sit at the base; tactics, techniques and procedures at the top.

Blocking a file hash stops one sample. The attacker recompiles in seconds.

Detecting a behavior forces them to change how they operate. That's slow and expensive.

Indicators still have a place. They're cheap to apply, they help scope an incident quickly, and fresh ones from a trusted partner can block an active campaign. But they should carry an expiry date.

Put the bulk of your detection effort into behavior: what the attacker has to do, whatever tool they use.

## 7. Beat five: threat modeling (4:51)

**On screen.** Title: "Threat modeling: what can go wrong?". Six cards from the lesson's STRIDE table, each appearing as AiVA names the threat, with the property it violates and the lesson's example: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege. One line lands beneath: every "what can go wrong" is a candidate detection.

**AiVA.**
Last, threat modeling. Threat intelligence looks outward at attackers. Threat modeling looks inward at a system, and asks how it could be attacked before it's built or changed.

The Threat Modeling Manifesto reduces it to four questions. What are we working on? What can go wrong? What are we going to do about it? Did we do a good enough job?

A data-flow diagram answers the first. For the second, many teams walk each element through STRIDE.

Spoofing violates authentication. Tampering, integrity. Repudiation, non-repudiation: an admin deletes data, and no log shows who did it.

Information disclosure violates confidentiality. Denial of service, availability. And elevation of privilege, authorization.

Threat models help the SOC too. Big Venture modeled a new customer API before launch. STRIDE flagged that partner API keys never expired, and that key creation wasn't logged.

Engineering added expiry and logging. The SOC wrote a detection for key creation outside partner onboarding.

Every "what can go wrong" is a candidate detection.

## 8. Recap (5:59)

**On screen.** "Three things to take with you", then three short lines: "Requirements, not feeds" · "Behavior, verified by test" · "Every threat, a candidate detection".

**AiVA.**
Three things to take with you.

Start with requirements, not feeds. If it can't change a decision or an action, it isn't intelligence.

Build detections on behavior, and count coverage only when a test proves it.

And model your systems. Every "what can go wrong" is a candidate detection.

## 9. Handoff (6:20)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (build a threat profile), the knowledge check. Final card: "Next lesson: Vulnerability management".

**AiVA.**
Now it's your turn. Work through the lesson below, then build a threat profile. Write three requirements, pick the likely adversaries, map their techniques, sort your feeds, and model one system.

Then take the knowledge check. Next up: vulnerability management. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A team subscribes to six indicator feeds and loads them all into the SIEM; alerts rise sharply but no real incidents are found | Knowledge check 1 |
| The feeds add noise, not intelligence, and a false sense of coverage | Section 2, "Watch out" (stale or irrelevant indicators, false positives, a false sense of coverage); knowledge check 1, the explanation ("noise rather than detections") |
| The last lesson covered what security operations is for, and its telemetry and tools | The course outline (`course.json`), lesson 1; it is only the "welcome back" line |
| Deciding what to detect first | The course outcomes (`course.json`): "Use threat intelligence, MITRE ATT&CK and threat modeling to decide what to detect first" |
| The four things the lesson covers | The lesson's objectives (`threat-intelligence.json`) |
| A SOC that only waits for alerts is always reacting; intelligence lets it get ahead: knowing who is likely to attack, how they operate and what they want lets the team tune detections, hunt and fix weaknesses before an attacker arrives | Section 1, first paragraph |
| If it cannot change a decision or an action, it is information, however interesting | Section 1, first paragraph |
| Three levels, for three audiences, each with a different shelf life; confusing them is how executives end up reading lists of IP addresses and analysts end up reading geopolitics | Section 1, the paragraph before the table |
| Strategic: executives and the board; which groups target the sector, why, and how the threat is changing; months to years (on screen: investment and risk appetite) | Section 1, the table |
| Operational: incident responders, threat hunters, detection engineers; a campaign's techniques, tooling and targeting; weeks to months (on screen: hunts and detections) | Section 1, the table |
| Tactical: SOC analysts and security tools; indicators of compromise such as file hashes, domains and IP addresses; hours to days (on screen: blocks and alert enrichment) | Section 1, the table |
| Good intelligence starts with a question, not a feed | Section 2, first paragraph |
| Direction, Collection, Processing, Analysis, Dissemination, Feedback, in that order, and what each does | Section 2, the list |
| Priority intelligence requirements, and the example about ransomware groups targeting logistics software firms | Section 2, "Direction" |
| Collection gathers data that could answer the requirements; processing normalizes and deduplicates; analysis gives judgments with a stated confidence; dissemination in a form the user can act on, such as a block list to the firewall or a one-page summary to leadership | Section 2, the list |
| Requirements that no longer matter are dropped; new ones are added | Section 2, "Feedback" |
| Subscribing to many indicator feeds is not an intelligence program | Section 2, "Watch out" |
| MITRE ATT&CK: a free, public knowledge base of adversary behavior, built from real-world observation; a shared vocabulary for what attackers do | Section 3, first paragraph |
| Tactics are the attacker's goal at a stage of an intrusion, the "why"; Credential Access is a tactic; techniques are the "how" | Section 3, the "Tactics" and "Techniques" tiles |
| Procedures: the specific way a particular group carries out a technique; two groups can use the same technique in very different ways | Section 3, the "Procedures" tile |
| Three main ways: coverage mapping, threat-informed prioritization, adversary emulation, often as a purple-team exercise, and what each does | Section 3, the paragraph after the tiles |
| A fully shaded heat map is not the goal; one detection rarely covers every procedure; an untested rule may not work; measure coverage of the techniques that matter, verified by test | Section 3, "Watch out" |
| Count coverage only when a test proves it (recap) | Section 3, "Watch out"; knowledge check 4, the explanation ("Coverage should be counted only once a detection has passed a test") |
| David Bianco's Pyramid of Pain ranks what defenders can detect by how much it costs an attacker to change | Section 4, first paragraph |
| Hash values and IP addresses at the base; tactics, techniques and procedures at the top | Section 4, the figure |
| Blocking a file hash stops one sample and the attacker recompiles in seconds; detecting a behavior forces them to change how they operate, which is slow and expensive | Section 4, first paragraph |
| Indicators are cheap to apply, help scope an incident quickly, and fresh ones from a trusted partner can block an active campaign; they should carry an expiry date; the bulk of detection effort goes into behavior | Section 4, the paragraph after the figure |
| Threat intelligence looks outward at attackers; threat modeling looks inward at a system and asks how it could be attacked before it is built or changed | Section 6, first paragraph |
| The Threat Modeling Manifesto's four questions, word for word | Section 6, the numbered list |
| The first is answered with a data-flow diagram; for the second, many teams walk each element through STRIDE | Section 6, the paragraph after the list |
| Each STRIDE threat and the property it violates; an admin deletes data and no log shows who did it (on screen: each row's example, shortened; the support user becomes "a user") | Section 6, the table |
| Threat models are useful to the SOC as well as to engineers; each "what can go wrong" is a candidate detection | Section 6, the paragraph after the table |
| Big Venture modeled a new customer API before launch; STRIDE flagged that partner API keys never expired and that key creation was not logged; engineering added expiry and logging; the SOC wrote a detection for key creation outside the partner onboarding process | Section 6, "Example" (Big Venture is introduced as a fictional company in lesson 1, `soc-foundations.html`) |
| "Build a threat profile": write three requirements, pick the adversaries, map their techniques, sort your feeds, model one system | Section 7 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "Vulnerability management" | The course outline (`course.json`) |
