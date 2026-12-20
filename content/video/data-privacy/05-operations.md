# Video script: Privacy program operations

**Script, for approval.** Data Security and Privacy Fundamentals, lesson 5 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `05-operations.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/data-privacy/operations.html` |
| Target length | About 6½ minutes (6.70 in the silent timing check) |
| Spoken words | about 930 |
| Chapters | Records of processing · Impact assessments · Notices and consent · Rights requests · Breach response |
| Bridge | None. This course names no product |

**Pronunciation.** GDPR: "G D P R", ROPA: "row-pa", HIPAA: "hippa", EU: "E U", UK: "U K" and US: "U S" (all set in `_course.json`, so "UK GDPR" is read "U K G D P R"). DPIA, CCPA, CPRA and AI are left as written; the voice reads them as letters. Big Venture and e-privacy are read as written. Numbers are written as words: six in the evening, Article thirty, Article thirty-five, two hundred and fifty employees, lesson three, three cases, one month, two further months, forty-five days, thirty days, seventy-two hours, sixty days, four business days; on screen they are digits ("18:00", "45 days", "30 days", "60 days", "72 hours", "4 business days"). Not said: the GDPR's identifier "Regulation (EU) 2016/679", and the ninety minutes the "In practice" exercise asks for, which is on screen only ("90 minutes"). The only article numbers said are thirty and thirty-five, which the lesson itself names for the ROPA and the DPIA. This script needs no `say` entries of its own.

**Left to the written lesson.** Section 1 is the lesson's overview: its five processes are the five beats, in its order, so it has no beat of its own; its rules for when a data protection officer is mandatory, the officer's independence and reporting line, and the named privacy lead are left to the lesson. Also left out: the processor's shorter record, and the three conditions under which the small-organization exemption does not apply, for which AiVA uses the knowledge check's words, "rarely applies" (section 2); that each supervisory authority publishes its own list, and the whole paragraph on US data protection assessments and California's 2025 risk-assessment rules (section 3); layered notices, and the regulators' actions against consent banners in Europe and California, of which AiVA keeps only the closing warning (section 4); finding the data "across every system the inventory lists, processors included", the "apply exemptions" step, protecting other people's data, and telling processors to delete (section 5); what the GDPR notice to the authority must contain, the processor's duty to tell its controller, and HIPAA's notice to the Department of Health and Human Services and, for larger breaches, the media (section 6). In the exercise (section 7), AiVA names the five steps but not who should be in the room. The key terms (section 8) are not read out; the video uses them as the lesson defines them.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Friday, 18:00: a breach confirmed" with "EU customers' names and addresses exported" beneath it, then "The investigation: at least a week", then "When must the notice go out?" with "To the supervisory authority". They clear for the title card: "Privacy program operations".

**AiVA.**
Friday, six in the evening. A security engineer confirms an attacker exported a table of your EU customers' names and addresses.

The investigation will take at least a week.

So when must the notice to the supervisory authority go out?

This lesson gives you the answer.

## 2. Introduction (0:21)

**On screen.** Label "Lesson 5 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: a record of processing, linked to the inventory; when a DPIA is needed, and what it holds; notices, consent and rights requests, on deadline; a breach response, within every clock that applies.

**AiVA.**
Welcome back. The last lesson covered technical data security controls. This one is about running a privacy program.

You'll build a record of processing, decide when a DPIA is needed, run notices, consent and rights requests on deadline, and respond to a breach on time.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: records of processing (0:46)

**On screen.** Title: "Records of processing: by activity, not by system". Six cards in a grid, in the lesson's order, each appearing as AiVA names it: Purposes, People and data, Recipients, Transfers, Retention, Security, with a few of the lesson's words under each. One line lands beneath: written once, never updated, a common audit finding.

**AiVA.**
First, records of processing. Article thirty of the GDPR requires a record of processing activities, called a ROPA.

It's organized by processing activity, such as payroll or recruitment, not by system.

For each activity, a controller records the purposes, and in practice the lawful basis. The categories of people and of personal data. And the recipients, including processors.

Then transfers outside the EU and the safeguards used, retention periods where possible, and a general description of the security measures.

A narrow exemption for organizations with fewer than two hundred and fifty employees rarely applies, so almost every business needs at least a partial record.

Build your ROPA from the data inventory in lesson three, and keep them linked. A ROPA written once and never updated is a common audit finding.

## 4. Beat two: impact assessments (1:42)

**On screen.** Title: "Data protection impact assessments". Three columns, the three cases the GDPR names, each appearing as AiVA names it: Profiling ("Systematic and extensive"), Special category data ("Large-scale processing"), Public areas ("Large-scale monitoring"), with the lesson's words beneath each. A definition box lands beneath them as AiVA says what a DPIA does: it describes the processing and its purpose, assesses whether it is necessary and proportionate, identifies risks to people, and records the measures that reduce them.

**AiVA.**
Next, the data protection impact assessment, or DPIA. Article thirty-five requires one before processing likely to result in a high risk to people's rights and freedoms.

The GDPR names three cases. Systematic and extensive profiling with significant effects. Large-scale processing of special category or criminal offense data. And large-scale systematic monitoring of public areas.

New technologies, including AI systems that make or support decisions about people, usually qualify too.

A DPIA describes the processing and its purpose, assesses whether it's necessary and proportionate, identifies risks to people, and records the measures that reduce them.

If high risk remains after those measures, the controller must consult the supervisory authority before starting.

Big Venture, our fictional company, planned to use drivers' phone location to predict delivery times. Its DPIA found that location only during active deliveries met the purpose.

The design changed before a line of code was written. That's when a DPIA is cheapest.

## 5. Beat three: notices and consent (2:47)

**On screen.** Title: "Notices and consent". Two panels, each item appearing as AiVA reaches it. Left, "At the point of collection: the privacy notice": who, why, and on what lawful basis; recipients, retention and rights; concise, in plain language. Right, "Where consent is the basis: consent you can prove": who, when, what wording, how; withdrawal as easy as giving it; withdrawal in every system; cookies, with reject as easy as accept. One line lands beneath: steering people toward agreement can invalidate the consent.

**AiVA.**
Now notices and consent. A privacy notice tells people, at the point of collection, who's processing their data, why, and on what lawful basis.

It also says who receives the data, how long it's kept, and what rights people have. It must be concise and in plain language.

Where consent is the basis, you must be able to prove it: who consented, when, to what wording, and how.

Withdrawal must be as easy as giving consent, and take effect across every system that relies on it.

In the EU and UK, e-privacy rules require consent before non-essential cookies and similar trackers. So give a real choice, with reject as easy as accept.

Design patterns that steer people toward agreement can invalidate the consent they collect.

## 6. Beat four: rights requests (3:40)

**On screen.** Title: "Rights requests: the deadlines". A three-column table from the lesson, Law, Deadline and Extension, its four rows appearing as AiVA reaches each: GDPR and UK GDPR; CCPA as amended by CPRA; most other US state laws; HIPAA right of access. One line lands beneath: any channel counts, so recognize a request and route it.

**AiVA.**
Next, rights requests. People can ask to access, correct, delete or port their data, or object to its use.

Under the GDPR and UK GDPR, you have one month, with two further months for complex or numerous requests.

The CCPA as amended by CPRA, and most other US state laws, allow forty-five days, plus one further forty-five, with notice.

The HIPAA right of access allows thirty days, plus one further thirty, with notice.

Log each request with the date received: the clock usually starts then. Verify identity proportionately, find the data, respond, and keep a record as evidence.

A request can arrive through any channel, even a support chat. So staff must recognize one and route it.

## 7. Beat five: breach response (4:32)

**On screen.** Title: "Responding to a personal data breach". The lesson's own figure, the GDPR breach notification clock, appears as AiVA describes the GDPR clock: Aware, 72 hours, Later, with the high-risk band and the line that every breach is recorded internally. Beside it, four short notes as AiVA reaches them: "More than theft: ransomware, a misdirected email" (before the figure), "HIPAA: individuals within 60 days of discovery", "Every US state: its own breach law" and "US public companies: 4 business days".

**AiVA.**
Last, breach response. A personal data breach is a security incident leading to the accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to, personal data.

It covers more than theft: ransomware that makes records unavailable, or an email sent to the wrong person, can qualify.

Under the GDPR, the controller notifies its lead supervisory authority without undue delay and, where feasible, within seventy-two hours of becoming aware, unless the breach is unlikely to result in a risk to people.

Back to Friday evening: the clock started then, not when the investigation ends. Notify with what you know, and add details in phases.

Where the risk to people is high, they must be told directly, without undue delay, unless, for example, the data was encrypted and the key wasn't compromised. And every breach is recorded internally.

Other regimes run their own clocks. HIPAA requires notice to individuals no later than sixty days after discovery. Every US state has a breach notification law with its own triggers and timelines.

US public companies must disclose material cybersecurity incidents within four business days of determining materiality. Keep them all in one playbook, with legal counsel from the first hour.

## 8. Recap (5:56)

**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "A linked ROPA, an early DPIA" · "Provable consent, logged requests" · "72 hours from awareness".

**AiVA.**
Three things to take with you.

Keep your ROPA linked to the data inventory, and run a DPIA before high-risk processing starts.

Make consent provable and withdrawal easy. And log every rights request with the date received.

And the GDPR's seventy-two hours run from awareness. Notify with what you know, and follow up.

## 9. Handoff (6:20)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise ("Rehearse the hard cases: five steps; set aside 90 minutes"), the knowledge check. Final card: "Next lesson: Privacy by design and third-party risk".

**AiVA.**
Now it's your turn. Work through the lesson below, then rehearse the hard cases. Sample the ROPA, test a request, check withdrawal, run a tabletop, and fix the slowest step.

Then take the knowledge check. The next lesson is privacy by design and third-party risk. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| On Friday at 18:00 a security engineer confirms that an attacker exported a table of EU customers' names and addresses; the investigation will take at least a week; when must the GDPR notice to the supervisory authority go out | Knowledge check 1 (`operations.json`) |
| The last lesson covered technical data security controls; the next is Privacy by design and third-party risk | The course outline (`course.json`), lessons 4 and 6 |
| This lesson is about running a privacy program (the lesson: "the operating core of a privacy program") | Section 1, its heading and first paragraph |
| The four things the lesson covers | The lesson's objectives (`operations.json`) |
| Article 30 of the GDPR requires a record of processing activities, called a ROPA, organized by processing activity, such as payroll or recruitment, rather than by system | Section 2, first paragraph; section 8, "ROPA" |
| For each activity a controller records the purposes and, in practice, the lawful basis; the categories of people and of personal data; the recipients, including processors (on screen: "Categories of recipients"); transfers outside the EU and the safeguards used; retention periods, where possible; a general description of the security measures | Section 2, the checklist (six items) |
| A narrow exemption for organizations with fewer than 250 employees rarely applies, so almost every business needs at least a partial record | Section 2, second paragraph ("narrow exemption", "fewer than 250 employees", "almost every business needs at least a partial record"); knowledge check 5, its explanation ("the 250-employee exemption is narrow and rarely applies") |
| Build the ROPA from the data inventory in lesson 3 and keep the two linked; a ROPA written once (the lesson: "once for a project") and never updated is a common audit finding | Section 2, last paragraph |
| Article 35 requires a DPIA before processing likely to result in a high risk to people's rights and freedoms | Section 3, first paragraph; section 8, "DPIA" |
| The GDPR names three cases: systematic and extensive profiling with significant effects; large-scale processing of special category or criminal offense data; large-scale systematic monitoring of public areas | Section 3, first paragraph |
| New technologies, including AI systems that make or support decisions about people, usually qualify | Section 3, first paragraph; knowledge check 3 |
| A DPIA describes the processing and its purpose, assesses whether it is necessary and proportionate, identifies risks to people, and records the measures that reduce them; if high risk remains after those measures, the controller must consult the supervisory authority before starting | Section 3, second paragraph |
| Big Venture is the course's fictional company | The course's first lesson (`foundations.html`), "Big Venture Incorporated, a fictional freight-software company" |
| Big Venture planned a feature using drivers' phone location to predict delivery times; the DPIA found that location only during active deliveries met the purpose; the design changed before a line of code was written, which is when a DPIA is cheapest | Section 3, "Example" |
| A privacy notice tells people, at the point of collection, who is processing their data, why, on what lawful basis, who receives it, how long it is kept and what rights they have; it must be concise and in plain language | Section 4, first paragraph |
| Where consent is the basis, the organization must be able to prove it: who consented, when, to what wording, and how; withdrawal must be as easy as giving consent and take effect across every system that relies on it | Section 4, second paragraph |
| In the EU and UK, separate e-privacy rules require consent before setting non-essential cookies and similar trackers, so advertising and analytics cookies need a real choice, with "reject" as easy as "accept" | Section 4, second paragraph |
| Design patterns that steer people toward agreement can invalidate the consent they collect | Section 4, "Watch out" |
| People can ask to access, correct, delete or port their data, or object to its use | Section 5, first paragraph |
| GDPR and UK GDPR: one month, two further months for complex or numerous requests; CCPA as amended by CPRA: 45 days, one further 45 days with notice; most other US state laws: 45 days, one further 45 days with notice; HIPAA right of access: 30 days, one further 30 days with notice | Section 5, the table |
| Log each request with the date received; the clock usually starts then; verify identity proportionately; find the data; respond; keep a record as evidence | Section 5, the six steps (steps 1, 2, 3, 5 and 6, shortened) |
| A request can arrive through any channel, even a support chat (the lesson: "including a chat message to a support agent"), so staff must recognize one and route it | Section 5, first paragraph; knowledge check 4 |
| The definition of a personal data breach, word for word; it covers more than theft: ransomware that makes records unavailable, or an email sent to the wrong person, can qualify | Section 6, first paragraph; section 8, "Personal data breach" |
| Under the GDPR, the controller notifies its lead supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware, unless the breach is unlikely to result in a risk to people | Section 6, the paragraph after the figure |
| The clock starts at awareness, not when the investigation ends; notify with what you know and add details in phases | Section 6, the figure and its caption; section 8, "Awareness"; knowledge check 1, its answer and explanation |
| Where the risk to people is high, they must be told directly without undue delay, unless, for example, the data was encrypted and the key was not compromised | Section 6, the paragraph after the figure; knowledge check 2 |
| Every breach is recorded internally (the figure: "whether or not it is notified") | Section 6, the figure; knowledge check 2, its answer |
| Other regimes run their own clocks; HIPAA requires notice to individuals no later than 60 days after discovery; every US state has a breach notification law with its own triggers and timelines | Section 6, last paragraph |
| US public companies must disclose material cybersecurity incidents within four business days of determining materiality; keep these in one playbook, with legal counsel (the lesson: "engaged") from the first hour | Section 6, last paragraph |
| Recap: the ROPA linked to the inventory; a DPIA before high-risk processing starts; consent provable and withdrawal easy; every request logged with the date received; the GDPR's 72 hours run from awareness; notify with what you know, and follow up | Sections 2, 3, 4 and 5; section 6, the figure's caption ("Notify with what you know and follow up") |
| Rehearse the hard cases: sample the ROPA, test a request, check withdrawal, run a tabletop, fix the slowest step; five steps, and "set aside 90 minutes" (on screen) | Section 7, its first line ("Set aside ninety minutes") and its five steps |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
