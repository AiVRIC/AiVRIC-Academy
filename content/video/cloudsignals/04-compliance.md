# Video script: Compliance frameworks and TrustSignals

**Script, for approval.** CloudSignals: Cloud Posture & Compliance, lesson 4 of 6. Follows `content/video/aiva-trainer-guide.md` and the models in `deal-cycle/` (`02-discovery.md`, `05-buying-process.md`) and `selling-aivric/04-discovery-demo.md`. What is on screen, and when, is in `04-compliance.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/cloudsignals/compliance.html` |
| Target length | 6½ to 7 minutes (silent timing 6.61) |
| Spoken words | about 930 |
| Chapters | From findings to framework status · What the status claims · The frameworks it covers · Audit schedules and evidence · TrustSignals: sharing safely |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "AY-vrick", SOC 2: "sock two", HIPAA: "hippa", PCI DSS and GDPR as letters, ISO 27001: "ISO twenty-seven thousand and one", EU as letters (all set in `_course.json`). The scenes file adds three `say` entries: CIS Benchmarks: "C I S Benchmarks" (so "CIS" is not read as a word), MITRE ATT&CK: "MITER attack" (so the ampersand is not read out), and FedRAMP: "Fed ramp". NIST is left as written; the voice reads it as a word. CloudSignals, TrustSignals, Framework Status, Audit Schedules and Enterprise Vision are read as written, as is Harbor Group. The course title is written with "&", which the voice reads as "and". Numbers are written as words (three standards, four families, forty minutes, five questions); on screen they are digits. Not said: NIS2, NIST SP 800-53 and NIST CSF 2.0 (in the course outline only), ROAR, GROC, POA&M.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats: section 1 is split in two (what framework status is, then what it does and does not claim). Left to the lesson: that Harbor Group's SOC 2 request comes from its customers in general and the figure's own example of PCI DSS (on screen in the figure, not said); in the frameworks section, nothing but the detail of which frameworks exist for which cloud, which the lesson itself leaves to the product; in the audit section, the contrast between a program that is "always roughly ready" and one that "lurches from audit to audit", and the scramble to reconstruct a quarter of history from memory and screenshots; in the TrustSignals section, the picture of a customer security review without a portal (a questionnaire filled in by hand, documents emailed, the nervous wait), the point that the safe choice and the easy choice pull in opposite directions, and the phrase that the curated view is "always current" (left out because the lesson's own caution says the portal is not a live window; see the report); the five exercise steps in full; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one per paragraph: "SOC 2. GDPR. HIPAA." with "Three asks from Harbor Group's customers" beneath it, then "Are you meeting this standard?" with "The same question behind each one". On the third paragraph they clear for the title card, "Compliance frameworks and TrustSignals".

**AiVA.**
Harbor Group, the company this course follows, has customers who ask for SOC 2. Its EU customers ask about GDPR. A healthcare prospect asks about HIPAA.

Three standards. And behind each one is the same question: are you meeting this standard?

The same scan answers all three. This lesson is about reading that answer, and sharing it safely.

## 2. Introduction (0:26)

**On screen.** Label "Lesson 4 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: findings into framework status; the framework families, and coverage; audit schedules and evidence; a trust portal, not raw findings.

**AiVA.**
Welcome back to CloudSignals: Cloud Posture & Compliance. The last lesson covered findings, assets and the attack surface. This one is about compliance frameworks and TrustSignals.

You'll see how framework status turns live findings into a compliance answer, and which framework families CloudSignals covers. Then audit schedules and evidence, and sharing posture through a trust portal rather than raw findings.

## 3. Beat one: from findings to framework status (0:51)

**On screen.** Title: "From findings to framework status". The lesson's own figure, without its caption: one scan and its live findings on the left, feeding a SOC 2 status, a HIPAA status and a PCI DSS status on the right. Four notes arrive beside it as AiVA makes each point: checks mapped onto requirements; each requirement met or not; current, not a snapshot; one scan, many frameworks.

**AiVA.**
Start with framework status. A scan produces findings. Compliance turns those findings into an answer to the question an auditor or a customer actually asks.

The Framework Status page maps the checks CloudSignals runs onto the requirements of a framework. So each requirement shows as met or not, based on the live scan results.

Because it's driven by the same scan, the status is current. It is not a snapshot someone assembled by hand last quarter.

And one scan answers many frameworks. For Harbor Group, SOC 2, GDPR and HIPAA each have their own framework view, reading the same findings through their own requirements.

So here is the definition. Framework status is the live mapping of CloudSignals' checks onto a standard's requirements, showing where the estate meets it and where it does not.

## 4. Beat two: what framework status claims (1:48)

**On screen.** Title: "What framework status claims". Two panels. "It tells you" fills on the left: where your cloud configuration meets the technical requirements; where it does not; honestly and continuously. "It does not" fills on the right: make you certified on its own; see policy, process and evidence; grant anything, because an auditor does. One line lands beneath: the live, technical half of a compliance picture.

**AiVA.**
Now be precise about what framework status does, and does not, claim.

It tells you, honestly and continuously, where your cloud configuration meets a standard's technical requirements, and where it does not.

It does not, on its own, make you certified. Certification also covers policy, process and evidence that a tool cannot see. And it is granted by an auditor, not a dashboard.

So read framework status as the live, technical half of a compliance picture. That's the half that used to take a consultant weeks to assemble, and goes stale the moment they leave.

The other half is the written program. That is what the Enterprise Vision control baseline and governance documents carry.

Together they are a compliance posture. The scan alone is a strong, current start on it.

## 5. Beat three: the frameworks it covers (2:42)

**On screen.** Title: "The frameworks it covers". Four cards, two by two, under the lesson's own headings, each appearing as AiVA names it: Security baselines (the CIS Benchmarks, providers' best-practice sets); Audit and attestation (SOC 2, ISO 27001, PCI DSS, HIPAA); Government and sector (the NIST families, FedRAMP, sector regimes); Threat-informed (mappings such as MITRE ATT&CK). One line lands beneath: coverage differs by provider, and a standard not shown is a real gap.

**AiVA.**
Next, the frameworks it covers. CloudSignals ships checks mapped to a broad set of frameworks. Rather than memorize a count, learn the four families you'll meet.

Security baselines: the CIS Benchmarks, and cloud providers' own foundational best-practice sets.

Audit and attestation: SOC 2, ISO 27001, PCI DSS and HIPAA, the ones customers ask for most.

Government and sector: the NIST families, FedRAMP, and sector regimes, depending on where you operate.

And threat-informed: mappings such as MITRE ATT&CK, which read posture through the lens of attacker techniques.

Coverage differs by provider, and more frameworks exist for some clouds than others. So confirm what is available for your clouds, rather than assuming every framework applies everywhere.

If a standard you need is not shown for a provider, that is a real gap to plan around, not something to assume is covered.

## 6. Beat four: audit schedules and evidence (3:44)

**On screen.** Title: "Audit schedules and evidence". Five ticked lines, each appearing as AiVA reaches it: plan reviews ahead on Audit Schedules; findings, their history and the framework mappings are the evidence; dated and attributable, straight from the scan; history shows a control passed across the audit period; gather evidence as controls run, not before fieldwork.

**AiVA.**
Now, audit schedules and evidence. Compliance is not only a live score. It is also the work of being ready for an audit on a cadence.

Audit Schedules lets you plan the reviews ahead. So evidence is gathered before an auditor asks, rather than scrambled together the week they arrive.

The findings, their history and the framework mappings are the evidence. Because they come straight from the scan, they are dated and attributable, which is exactly what an assessor wants.

The history is what makes this possible. You can show not only that a control passes today, but that it has passed across the period an auditor cares about.

That is the question a point-in-time screenshot can never answer.

So gather evidence as controls run, not in a rush before fieldwork. Then an audit becomes a matter of pointing at what is already there.

## 7. Beat five: TrustSignals, sharing posture safely (4:44)

**On screen.** Title: "TrustSignals: sharing posture safely". Four rows, built top to bottom as AiVA reaches each: the trust portal (a branded, curated view of posture and compliance); the managed entity (the scope the portal is built for); artifact requests (a SOC 2 report, a bridge letter, a completed questionnaire); and a caution (a curated, approved view, not a live window into your findings).

**AiVA.**
Last, TrustSignals. When a customer asks for assurance, you rarely want to hand over the raw findings.

TrustSignals builds a branded trust portal. It shares a curated view of your posture and compliance, scoped to a managed entity, with the right badges and context.

Customers can make structured requests for specific artifacts, such as a SOC 2 report, a bridge letter or a completed questionnaire. And you decide what each one sees.

So the common asks are answered once, and a requester who needs a specific document asks through a channel you control. Disclosure becomes a series of small, recorded decisions, each one made deliberately.

One caution. A trust portal is a curated, approved view, not a live window into your findings.

Share what builds confidence. Keep the raw finding detail inside the workspace, where it belongs.

## 8. Recap (5:41)

**On screen.** "Three things to take with you", then three short lines: "Framework status is live" · "The technical half, not a certificate" · "Share a curated view, not raw findings".

**AiVA.**
Three things to take with you.

Framework status is live. It's driven by the same scan as your findings, and one scan answers many frameworks.

It is the technical half of the picture. It does not, on its own, make you certified, and coverage differs by provider.

And share a curated view, not the raw findings. Plan your audits ahead, and gather evidence as controls run.

## 9. Handoff (6:09)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (read and share compliance), the knowledge check (5 questions). Final card: "Next lesson: The Vision assistant and the AI briefs".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty minutes in a demo or test workspace.

Read one framework, check coverage, plan an audit, build a trust view and handle a request.

Then take the knowledge check: five questions on this lesson. The next lesson is The Vision assistant and the AI briefs. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Harbor Group is the company this course follows | Lesson 1 (`what-cloudsignals-is.html`), section 1: "This course follows Harbor Group, a freight-software company" |
| Harbor Group's customers ask for SOC 2; its EU customers ask about GDPR; a healthcare prospect asks about HIPAA; the same scan answers all three, each through its own framework view | Section 1, second paragraph; knowledge check 2 |
| The question an auditor or a customer actually asks: "are you meeting this standard?" | Section 1, first paragraph |
| This lesson is about reading and using that, and sharing it safely | Section 1, second paragraph |
| The last lesson is "Findings, assets and the attack surface"; this one is "Compliance frameworks and TrustSignals"; the next is "The Vision assistant and the AI briefs" | The course outline (`course.json`), lessons 3, 4 and 5 |
| The four things the lesson covers | The lesson's objectives (`compliance.json`) |
| A scan produces findings; compliance turns those findings into an answer | Section 1, first paragraph |
| The Framework Status page maps the checks CloudSignals runs onto the requirements of a framework, so each requirement shows as met or not based on the live scan results | Section 1, first paragraph |
| Driven by the same scan, the status is current, not a snapshot someone assembled by hand last quarter | Section 1, first paragraph; knowledge check 1 |
| One scan answers many frameworks, each reading the same findings through its own requirements | Section 2, the figure's caption (the lesson's only `<svg>`, index 0) |
| Framework status: the definition, word for word | Section 1, "Definition" |
| It tells you, honestly and continuously, where your cloud configuration meets a standard's technical requirements and where it does not | Section 1, third paragraph |
| It does not, on its own, make you certified; certification also covers policy, process and evidence that a tool cannot see; it is granted by an auditor, not a dashboard | Section 1, third paragraph |
| The live, technical half of a compliance picture; the half that used to take a consultant weeks to assemble and goes stale the moment they leave | Section 1, third paragraph |
| The other half, the written program, is what the Enterprise Vision control baseline and governance documents carry; together they are a compliance posture; the scan alone is a strong, current start on it | Section 1, third paragraph |
| CloudSignals ships checks mapped to a broad set of frameworks; rather than memorize a count, learn the families (four, counted from the lesson's four tiles) | Section 2, first paragraph and the four tiles |
| Security baselines: the CIS Benchmarks and cloud providers' own foundational best-practice sets | Section 2, first tile |
| Audit and attestation: SOC 2, ISO 27001, PCI DSS and HIPAA, the ones customers ask for most | Section 2, second tile |
| Government and sector: the NIST families, FedRAMP, and sector regimes depending on where you operate | Section 2, third tile |
| Threat-informed: mappings such as MITRE ATT&CK, which read posture through the lens of attacker techniques | Section 2, fourth tile |
| Coverage differs by provider; more exist for some clouds than others; confirm what is available for your clouds rather than assuming every framework applies everywhere | Section 2, first paragraph and the paragraph after the tiles |
| A standard you need that is not shown for a provider is a real gap to plan around, not something to assume is covered | Section 2, the paragraph after the tiles; knowledge check 3 |
| Compliance is not only a live score; it is also the work of being ready for an audit on a cadence | Section 3, first paragraph |
| Audit Schedules lets you plan the reviews ahead, so evidence is gathered before an auditor asks rather than scrambled together the week they arrive | Section 3, first paragraph |
| The findings, their history and the framework mappings are the evidence; straight from the scan, dated and attributable, exactly what an assessor wants | Section 3, first paragraph; knowledge check 4 |
| The history makes the planned approach possible: not only that a control passes today but that it has passed across the period an auditor cares about, the question a point-in-time screenshot can never answer | Section 3, second paragraph |
| Gather evidence as controls run, not in a rush before fieldwork | Section 3, the list, third item |
| An audit becomes a matter of pointing at what is already there | Section 3, second paragraph |
| When a customer asks for assurance, you rarely want to hand over the raw findings | Section 4, first paragraph |
| TrustSignals builds a branded trust portal that shares a curated view of your posture and compliance, scoped to a managed entity, with the right badges and context | Section 4, first paragraph |
| Customers can make structured requests for specific artifacts, such as a SOC 2 report, a bridge letter or a completed questionnaire, and you decide what each one sees | Section 4, first paragraph |
| The common asks are answered once; a requester who needs a specific document asks for it through a channel you control; disclosure becomes a series of small, recorded decisions, each one made deliberately | Section 4, second paragraph |
| A trust portal is a curated, approved view, not a live window into your findings; share what builds confidence; keep the raw finding detail inside the workspace where it belongs | Section 4, "Watch out" |
| About forty minutes in a demo or test workspace: read one framework, check coverage, plan an audit, build a trust view, handle a request | Section 5, first line and the five steps |
| The knowledge check has five questions (on screen: answers count toward the course certificate) | `compliance.json` (five checks); the lesson page, under the knowledge check |
