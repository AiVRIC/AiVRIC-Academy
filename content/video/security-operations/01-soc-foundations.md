# Video script: Security operations foundations

**Script, for approval.** Security Operations Fundamentals, lesson 1 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-soc-foundations.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/security-operations/soc-foundations.html` |
| Target length | 6 to 6½ minutes |
| Spoken words | about 950 |
| Chapters | What security operations is for · SOC operating models · Telemetry · The tooling stack · Detection basics |
| Bridge | None. This course names no product |

**Pronunciation.** AiVA: "AY-vuh" and AiVRIC: "AY-vrick" (set in the course file). SOC: "sock", SIEM: "sim", SOAR: "soar" and SaaS: "sass" (all set in `_course.json`). ITDR: "I T D R", spelled out so the voice does not read "it" as a word (the scenes file's one `say` entry). AI, API, MSSP, MDR, EDR, NDR and XDR are left as written and read as letters. Big Venture Incorporated is read as written. Numbers are written as words: three in the morning, three questions, four outcomes, three properties, a hundred and twenty, about three; on screen they are "3 a.m.", "120" and "3". Not said: NIST SP 800-92 (the lesson's pointer for log management) and Sigma.

**Left to the written lesson.** Section 3, roles and tiers (tier 1 triage, tier 2 investigation, tier 3 hunting and engineering, SOC management, detection engineering as its own role, AI assistants in triage, and the written escalation path), is not a beat: it is the one main section no lesson objective names, and five beats fill the time. Also left to the page: the "Suits" column of the operating-model table; password resets among identity signals; the tooling table row by row; Sigma, the repository and the deployment pipeline; tuning by retiring rules, adding context and automating repeated checks; Big Venture's size and offices, and its four hundred alerts a day, three hundred and eighty of them from five rules; and the five steps of "In practice", which are named only on screen.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines: "3 a.m. An attacker is in.", with "Past your defenses" beneath it; "Would you see it? Would anyone notice?"; "Is the person on call allowed to act?". They clear for the title card: "Security operations foundations".

**AiVA.**
It's three in the morning, and an attacker has just got past your defenses.

Would you see it? Would anyone notice? And is the person on call allowed to act?

If you're not sure of all three, this lesson is for you.

## 2. Introduction (0:19)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for Security Operations Fundamentals.

In this lesson you'll learn how visibility, detection and response depend on each other, how to choose a SOC model, and what data and tools you need.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: what security operations is for (0:45)

**On screen.** Three empty columns. As each question is asked, its column fills: Visibility (Can we see it?), Detection (Would we notice it?), Response (Can we act on it?), each with a few words on what it takes. The lesson's definition of security operations appears beneath as on-screen text.

**AiVA.**
Start with what security operations is for. Every organization will be attacked, and some attacks will get past its preventive controls.

It rests on three questions. Visibility: can we see it? The logs and telemetry that record what users, systems and attackers do.

Detection: would we notice it? The rules, analytics and people that turn that record into alerts worth a human's time.

Response: can we act on it? The authority, playbooks and tools to contain a threat.

Each depends on the one before. A detection rule is worthless if its log is never collected. A perfect alert is worthless if nobody's allowed to isolate the machine.

Put together, security operations is the people, process and technology that continuously monitor your environment, detect threats and vulnerabilities, respond to incidents and feed what they learn back into your defenses. The team is usually called the security operations center, or SOC.

So remember: most failures are gaps between these three, not weaknesses within one.

## 4. Beat two: SOC operating models (1:52)

**On screen.** A table of the four models, built one row at a time as AiVA names each: the model (In-house, MSSP, MDR, Co-managed or hybrid), how it works and what to watch for. One line lands beneath it: outsourcing the work does not outsource accountability.

**AiVA.**
Next, operating models. A SOC is a capability, not a room. Attackers don't keep office hours, so round-the-clock coverage is usually the deciding question.

In-house, you staff, tool and run your own SOC. Watch the cost, the hiring, and burnout on night shifts.

A managed security service, or MSSP, monitors your logs and forwards alerts for you to act on. Watch for alerts passed on with little investigation.

Managed detection and response, or MDR, detects, investigates and takes agreed first response actions, like isolating a host. Watch for unclear limits on what it may do without asking.

Co-managed, or hybrid: your team owns detection content and major incidents, and a provider covers nights, weekends or overflow. Watch the handovers.

Whatever the model, outsourcing the work doesn't outsource accountability. Write down who may isolate a host, disable an account or take a service offline at three in the morning.

## 5. Beat three: telemetry (2:54)

**On screen.** Four rows built top to bottom as AiVA names each source: Identity, Endpoint, Cloud and SaaS, Network and email, each with what it records. Beneath them, three short labels arrive for the properties that make logs usable: coverage, time, retention.

**AiVA.**
Now telemetry: what you can see. Detection starts with data, and an attack usually crosses several sources.

Identity is usually the highest-value source: sign-ins, multi-factor prompts, token grants and privilege changes. Most intrusions use valid accounts at some point.

Take Big Venture Incorporated, the fictional freight-software company this course follows. Its staff sign in to dozens of SaaS applications through one identity provider. For them, identity is the perimeter.

Endpoint data comes from an agent on laptops and servers. Cloud logs record every API call that creates, changes or deletes a resource. Network and email logs cover devices that can't run an agent.

Three properties make logs usable. Coverage: every system, not just most. Time: synchronized clocks, so events line up. And retention: long enough to investigate an intrusion that started months before you found it.

Remember: a rule is only as good as the data it reads.

## 6. Beat four: the tooling stack (3:55)

**On screen.** The lesson's own figure: the detection pipeline, from telemetry to collection, detection, and triage and action, with a dashed feedback arrow back to detection. Four short notes appear beside it as AiVA names the SIEM, the detection and response tools, SOAR, and the loop.

**AiVA.**
Next, the tooling stack. Tools are sold under overlapping labels, but the functions underneath are stable. Learn the functions.

Here's the detection pipeline. Telemetry comes in from identity, endpoints, cloud, network and applications.

A SIEM collects, normalizes and stores it, runs correlation rules and searches, and raises alerts.

Detection and response tools watch one signal each: EDR on hosts, NDR on the network, ITDR on identity. XDR correlates them into one incident view.

Then analysts triage and act. SOAR runs playbooks that enrich alerts, open cases and take response actions across other tools.

Look at the dashed line: detection is a loop. What triage learns goes back into the rules, or alert quality decays.

## 7. Beat five: detection basics (4:44)

**On screen.** Two panels. "Four outcomes" fills on the left, one line per outcome as AiVA defines it. "Detection-as-code" fills on the right as AiVA lists what each rule has. One line lands beneath: Big Venture's noisy rule, from 120 alerts a day to about 3.

**AiVA.**
Last, detection basics. Every alert ends in one of four outcomes, and recording which shows where your detections are weak.

A true positive fired on malicious activity. A false positive fired on harmless activity. A false negative: malicious activity, and nothing fired. A true negative: nothing malicious, and nothing fired.

When false positives dominate, analysts start skimming and closing alerts on instinct. That's alert fatigue, the most common way a well-funded SOC still misses an intrusion.

Detection-as-code treats detections like software. Each rule has an owner, the behavior it looks for, the data it needs, a test that proves it fires, and a version history.

At Big Venture, one rule flagged every sign-in from a new country. The sales team travels, so it fired constantly.

The team rewrote it to alert only when that sign-in was followed by a mailbox rule change or a multi-factor reset. Its daily alerts fell from a hundred and twenty to about three. In its first week, it caught a real account takeover.

So remember: the fix for alert fatigue is engineering, not more analysts.

## 8. Recap (5:59)

**On screen.** "Three things to take with you", then three short lines: "See it, notice it, act on it" · "Accountability stays with you" · "Fix the noise with engineering".

**AiVA.**
Three things to take with you.

Visibility, detection and response depend on each other. Most failures are gaps between them.

Outsourcing the work doesn't outsource accountability. Write down who may act at three in the morning.

And fix alert fatigue with engineering. Tune the noise, and test your rules like software.

## 9. Handoff (6:21)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: Threat intelligence and threat modeling".

**AiVA.**
Now it's your turn. Work through the lesson below, then map your coverage. Set aside an hour, and work from what you can see today.

Then take the knowledge check. The next lesson is Threat intelligence and threat modeling. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Three in the morning (the cold open and the operating-model beat): who may isolate a host, disable an account or take a service offline | Section 2, "Watch out" |
| Every organization will be attacked, and some attacks will get past its preventive controls | Section 1, first paragraph |
| Security operations is a continuous practice; it notices when attacks get through and limits the damage | Section 1, first paragraph |
| Three questions: Visibility, "Can we see it?"; Detection, "Would we notice it?"; Response, "Can we act on it?", with what each takes, in the lesson's words | Section 1, the three-part panel |
| Each depends on the one before; a detection rule is worthless if its log is never collected; a perfect alert is worthless if nobody is allowed to isolate the machine; most failures are gaps between the three, not weaknesses within one | Section 1, the paragraph after the panel |
| The definition of security operations, and "security operations center, or SOC" | Section 1, "Definition" |
| A SOC is a capability, not a room; attackers do not keep office hours; round-the-clock coverage is usually the deciding question | Section 2, first paragraph |
| Four models (in-house; managed security service, MSSP; managed detection and response, MDR; co-managed or hybrid), how each works and what to watch for | Section 2, the table |
| MDR's agreed first response actions, such as isolating a host | Section 2, the table, MDR row |
| Outsourcing the work does not outsource accountability | Section 2, "Watch out" |
| Detection starts with data; an attack usually crosses several sources | Section 4, first paragraph |
| Identity: sign-ins, multi-factor prompts, token grants and privilege changes; usually the highest-value source; most intrusions use valid accounts at some point; identity is the perimeter in a SaaS-heavy organization | Section 4, Identity tile |
| Big Venture Incorporated, a fictional freight-software company the course follows; its staff sign in to dozens of SaaS applications through one identity provider | Section 1, the Big Venture paragraph |
| Endpoint data from an agent on laptops and servers; cloud control-plane logs record every API call that creates, changes or deletes a resource; network and email logs cover devices that cannot run an agent | Section 4, the Endpoint, Cloud and SaaS, and Network and email tiles |
| Three properties: coverage (every system, not just most), time (synchronized clocks, events line up), retention (long enough to investigate an intrusion that started months before it was found) | Section 4, the paragraph after the tiles |
| A rule is only as good as the data it reads | Knowledge check, question 4 explanation (`soc-foundations.json`); Section 1, "A detection rule is worthless if the log it reads is never collected" |
| Tools are sold under overlapping labels; the functions underneath are stable | Section 5, first paragraph |
| The detection pipeline: telemetry from identity, endpoint, cloud, network and applications, then collect, detect, triage and act, with a feedback loop | Section 5, the figure |
| SIEM: collects, normalizes and stores logs, runs correlation rules and searches, raises alerts | Section 5, the table, SIEM row |
| EDR on hosts (and can isolate the host), NDR on network traffic, ITDR on the identity provider; XDR correlates signals into one incident view | Section 5, the table |
| SOAR runs playbooks that enrich alerts, open cases and take response actions across other tools | Section 5, the table, SOAR row |
| Detection is a loop; what is learned in triage goes back into the rules, or alert quality decays | Section 5, the figure caption |
| Every alert ends in one of four outcomes; recording which shows where detections are weak; the four outcomes as defined | Section 6, first paragraph and list |
| When false positives dominate, analysts skim and close alerts on instinct; alert fatigue is the most common way a well-funded SOC still misses an intrusion; the fix is engineering, not more analysts | Section 6, the alert fatigue paragraph |
| Detection-as-code: each rule has an owner, a description of the behavior it looks for, the data it needs, a test that proves it fires, and a version history | Section 6, the detection-as-code paragraph |
| Big Venture's new-country sign-in rule fired constantly for a travelling sales team; rewritten to alert only when followed by a mailbox rule change or a multi-factor reset; daily volume from that rule fell from 120 to about 3; its first week caught a real account takeover | Section 6, "Example" |
| "Map your coverage": set aside an hour and work from what you can see today | Section 7, "In practice" |
| Next lesson: "Threat intelligence and threat modeling" | The course outline (`course.json`) |
