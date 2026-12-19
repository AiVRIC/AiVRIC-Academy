# Video script: Cloud security operations

**Script, for approval.** Security Operations Fundamentals, lesson 5 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `05-cloud-operations.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/security-operations/cloud-operations.html` |
| Target length | About 6½ minutes (6.62 in the silent timing check) |
| Spoken words | about 940 |
| Chapters | What changes in the cloud · Cloud telemetry · Posture management · How cloud attacks unfold · Detect and respond |
| Bridge | None. This course names no product |

**Pronunciation.** SOC: "sock", SOAR: "soar", MITRE ATT&CK: "Miter attack" and CNAPP: "see-nap" (all set in `_course.json`). Two entries are set in this lesson's scenes file: CIEM as "C I E M", so it is read as letters like the other posture acronyms, and SecOps as "sec-ops", in the next lesson's title. CSPM, CWPP, DSPM, DNS, API and APIs are left as written; the voice reads them as letters. Kubernetes and Big Venture are read as written. Numbers are written as words: four minutes, two discovery calls, a thousand findings; on screen they are digits ("4 minutes"). Not said: the ATT&CK technique identifiers in section 4 (AiVA describes each step instead).

**Left to the written lesson.** The service-model table in section 1 (AiVA says only that the split depends on the service); policy-as-code in section 3; two of the six detections in section 5 (an identity used from a new network or country, and large or unusual data reads); the fifth response step, break-glass access; and, from section 6, AI agents and integrations as non-human identities, the inventory and the alert on unusual behaviour. Section 6 is one paragraph and follows from the lesson's example, so it closes beat five rather than taking a beat of its own. The key terms (section 8) are not read out; the video uses them as the lesson defines them.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A cloud access key in a public repository" with "Pushed there by a developer" beneath it, then "Found and used within minutes" with "No foothold needed: the key calls the APIs", then "What can your SOC see?" with "And how fast can it act?". They clear for the title card: "Cloud security operations".

**AiVA.**
A developer pushes a cloud access key to a public code repository.

Attackers find and use leaked keys like that within minutes. They don't need a foothold on any machine: the key can call your cloud's APIs.

What happens next depends on what your SOC can see, and how fast it acts.

This lesson is about cloud security operations.

## 2. Introduction (0:26)

**On screen.** Label "Lesson 5 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: shared responsibility, and what changes; the cloud logs a SOC needs; posture tools and attack paths; detecting and responding to cloud intrusions.

**AiVA.**
Welcome back. The last lesson covered incident response and recovery. This one takes security operations into the cloud.

You'll explain shared responsibility, identify the cloud logs a SOC needs, see why attack paths matter more than isolated findings, and detect and respond to common cloud intrusions.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: what changes in the cloud (0:51)

**On screen.** Title: "What changes in the cloud". Three columns from the lesson, each appearing as AiVA names it: API-driven, "Everything is a call"; Ephemeral, "Nothing stays put"; Identity-centric, "Credentials are the perimeter", with a few of the lesson's words under each. A definition box lands beneath for shared responsibility: the provider secures facilities, hardware and virtualization; the customer always owns its identities, data and configuration.

**AiVA.**
First, what changes. The goals stay the same: see what's happening, notice attacks and respond. What changes is the ground underneath.

It's API-driven. Every change to the environment is an authenticated API call, so the control-plane audit log is the single most important record.

It's ephemeral. Containers and autoscaled instances disappear, taking local evidence with them, so collection must be central and automatic.

And it's identity-centric. Human users, service accounts and workloads all act through identities and permissions. Misused identity is the most common route in.

Responsibility is shared, too. The provider secures the facilities, hardware and virtualization. You always own your identities, data and configuration. Between those, the split depends on the service.

Most cloud breaches come from your side of that line: a leaked access key, an over-privileged role, or a storage bucket left public. The provider's security doesn't protect a door you've opened.

## 4. Beat two: cloud telemetry (1:52)

**On screen.** Title: "Cloud logs come in layers". Four cards in two columns, in the lesson's order, each appearing as AiVA names the layer: Control plane, Data plane, Network, Workload and cluster, with what each records. One line lands beneath: send it all to a dedicated logging account, with retention locks.

**AiVA.**
Next, telemetry. Cloud logs come in layers, and several important ones are off by default, or kept only briefly, unless you configure them.

The control plane: audit logs of management API calls. Who created a user, changed a policy or disabled logging. Turn them on for every account and region, centrally.

The data plane: access logs for storage, databases and secrets. They're often off by default and costly at volume, so enable them for sensitive data first.

Network: flow, DNS query and load balancer logs. And workload and cluster: runtime events from hosts and containers, and Kubernetes audit logs.

Send all of it to a dedicated logging account that production administrators can't change, with retention locks where the provider supports them.

One of the first things an intruder with enough privilege tries is to stop or delete the logs.

## 5. Beat three: posture management (2:50)

**On screen.** Title: "Posture management: find the attack path". A two-column table, Capability and What it does, built from the lesson's table. Its five rows appear as AiVA names each one: CSPM, CIEM, CWPP, DSPM, CNAPP. One line lands beneath: one attack path matters more than a thousand isolated findings.

**AiVA.**
Now posture management. Many cloud weaknesses are visible before anyone attacks them, because configuration can be read through the same APIs that change it.

A family of tools does this continuously. CSPM checks configuration against benchmarks and policies. CIEM finds excessive, unused or risky access.

CWPP protects running hosts, containers and serverless functions. DSPM finds where sensitive data is stored, and who can reach it.

CNAPP combines these and links the findings into attack paths.

The most useful output isn't a list of findings. It's a path. This internet-facing workload has a known exploited vulnerability. It runs with a role that can read the customer database. That database holds personal data.

One path like that matters more than a thousand isolated medium findings.

## 6. Beat four: how cloud attacks unfold (3:42)

**On screen.** Title: "How cloud attacks unfold". The lesson's own figure, five stages left to right: credential obtained, discovery, privilege escalation, persist and evade, impact, with an example under each. Beside it, four short notes as AiVA reaches them: getting in, moving up, staying and hiding, and "Each stage is a chance to detect".

**AiVA.**
Next, how cloud attacks unfold. They follow a recognizable pattern, and each step maps to MITRE ATT&CK techniques for cloud platforms.

Getting in: keys left in code or build logs, cloud accounts taken by phishing or token theft, or an exploited internet-facing application.

Then discovery: listing roles, buckets and secrets. And moving up: abusing over-broad permissions, or taking a compromised workload's credentials from its instance metadata service.

To stay and hide, attackers create additional keys or federated trust, and disable or modify cloud logs.

And the impact: data copied out, data encrypted or deleted for ransom, or compute hijacked to mine cryptocurrency.

And every step after the first is an API call that the control-plane audit log can record. Each stage is a chance to detect, and the earlier you catch it, the less there is to clean up.

## 7. Beat five: detect and respond (4:40)

**On screen.** Title: "Detect and respond in the cloud". Six cards in a grid, each appearing as AiVA reaches it: what to watch for, then four response steps from the lesson's checklist (Disable the credential, Preserve evidence, Isolate, don't terminate, Review the identity), then Non-human identities. Watch the unavoidable appears with the detections; Non-human identities appears with the last paragraph. One line lands beneath for the lesson's example: "Big Venture: leaked key disabled within 4 minutes".

**AiVA.**
Last, detection and response. High-value detections watch for the actions an attacker can't avoid.

Logging stopped or changed. A new access key for a privileged identity. Permissions widened. Resources launched in regions you never use.

Response uses the cloud's own controls. First, disable or rotate the credential, and revoke its active sessions.

Preserve evidence: snapshot disks, export logs, and tag resources so automation doesn't delete them. Isolate workloads with a deny-all network rule instead of terminating them.

Then review everything the identity did in the audit log.

Remember the leaked key? At Big Venture, our fictional company, secret scanning raised an alert, and a SOAR playbook disabled it within four minutes. The audit log showed two discovery calls, and nothing after.

Then the team moved that pipeline to short-lived federated credentials, so no long-lived key existed to leak.

That key was a non-human identity. In most cloud estates, these far outnumber human users, and they're often more privileged and less watched. Treat them as first-class identities: each with an owner, least privilege and short-lived credentials.

## 8. Recap (5:53)

**On screen.** "Three things to take with you", then three short lines, each with a few words beneath: "Credentials are the perimeter" · "Protect the audit log" · "Paths, not lists".

**AiVA.**
Three things to take with you.

Credentials are the perimeter. Most cloud breaches start on your side of the line, so disable a leaked key first.

Protect the control-plane audit log. Turn it on everywhere, and keep it where production administrators can't change it.

And look for attack paths, not lists of findings.

## 9. Handoff (6:16)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise ("Check your cloud basics: five checks; allow an hour"), the knowledge check. Final card: "Next lesson: SecOps metrics and maturity".

**AiVA.**
Now it's your turn. Work through the lesson below, then check your cloud basics. Confirm audit logging, count long-lived keys, find public exposure, trace one attack path, and test a detection.

Then take the knowledge check. The next lesson is SecOps metrics and maturity. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A developer pushes a cloud access key to a public code repository (cold open, beat five) | Section 5, "Example"; knowledge check 4 |
| Leaked keys are found and used by attackers within minutes | Knowledge check 4, its explanation (`cloud-operations.json`) |
| An attacker needs not a foothold on a machine but a credential that can call the cloud's APIs | Section 1, first paragraph |
| The last lesson covered incident response and recovery; the next is SecOps metrics and maturity | The course outline (`course.json`), lessons 4 and 6 |
| The four things the lesson covers | The lesson's objectives (`cloud-operations.json`) |
| The goals are the same: see what is happening, notice attacks and respond; what changes is the ground underneath | Section 1, first paragraph |
| API-driven, ephemeral, identity-centric, the words on each card, and what AiVA says of each | Section 1, the three tiles |
| The provider secures the underlying facilities, hardware and virtualization; the customer always owns its identities, data and configuration; between those, the split depends on the service | Section 1, the paragraph before the table |
| Most cloud breaches come from the customer side: a leaked access key, an over-privileged role or a storage bucket left public; the provider's security does not protect a door the customer has opened | Section 1, "Watch out" |
| Cloud logs come in layers; several important ones are off by default or kept only briefly unless configured | Section 2, first paragraph |
| Control plane, data plane, network, workload and cluster, and what each records; control-plane logs on for every account and region, centrally; data-plane logs often off by default and costly at volume, enable for sensitive data first | Section 2, the four tiles |
| A dedicated logging account that production administrators cannot change, with retention locks where the provider supports them; one of the first things an intruder with enough privilege tries is to stop or delete the logs | Section 2, last paragraph |
| Weaknesses visible before attack, because configuration can be read through the same APIs that change it; a family of tools does this continuously | Section 3, first paragraph |
| CSPM, CIEM, CWPP, DSPM and CNAPP, and what each does (five tools: the table's five rows) | Section 3, the table |
| The most useful output is not a list of findings but an attack path; the example (internet-facing workload, known exploited vulnerability, role that can read the customer database, personal data); one path like that matters more than a thousand isolated medium findings | Section 3, second paragraph |
| Cloud intrusions follow a recognizable pattern; each step maps to ATT&CK techniques that cover cloud platforms | Section 4, first paragraph |
| The five stages of the figure and the examples under them | Section 4, the figure |
| Getting in (keys in code or build logs, cloud accounts taken by phishing or token theft, an exploited internet-facing application), moving up (over-broad permissions, an instance metadata service reached from a compromised workload to collect its credentials), staying and hiding (additional keys or federated trust, cloud logs disabled or modified), impact (data copied out, encrypted or deleted for ransom, compute hijacked to mine cryptocurrency) | Section 4, the list, and the figure's examples ("data copied out or compute hijacked") |
| Every step after the first is an API call that the control-plane audit log can record; each stage is a chance to detect; the earlier you catch it, the less there is to clean up | Section 4, the figure's footnote and caption |
| Detections watch for the actions an attacker cannot avoid; logging stopped or changed, a new access key for a privileged identity, permissions widened, resources launched in regions never used | Section 5, first paragraph (four of its six) |
| Response uses the cloud's own controls; first, disable or rotate the credential and revoke its active sessions (the lesson: "before anything else"); preserve evidence by snapshotting disks, exporting logs and tagging resources so automation does not delete them; isolate workloads with a deny-all network rule instead of terminating them; review everything the identity did in the audit log | Section 5, the paragraph before the checklist, and the checklist's first four steps |
| Big Venture is the fictional company in this course | The course's first lesson (`soc-foundations.html`), "Big Venture Incorporated, a fictional freight-software company" |
| Secret scanning raised an alert; a SOAR playbook disabled the key within four minutes; the audit log showed two discovery calls (the lesson: from an unfamiliar address, before the key was disabled) and nothing after; the team moved the pipeline to short-lived federated credentials so no long-lived key existed to leak | Section 5, "Example" |
| A pipeline key is a non-human identity | Section 8, "Non-human identity": "a service account, workload role, key or token used by software rather than a person" |
| Non-human identities far outnumber human users in most cloud estates, and are often more privileged and less watched; treat them as first-class identities, each with an owner, the least privilege the job needs, and short-lived credentials | Section 6 |
| Recap: credentials are the perimeter; most cloud breaches start on the customer's side; disable a leaked key first; protect the control-plane audit log, on everywhere and out of production administrators' reach; look for attack paths, not lists of findings | Section 1, the "Identity-centric" tile and "Watch out"; section 5, the checklist; section 2; section 3, second paragraph |
| Check your cloud basics: confirm audit logging, count long-lived keys, find public exposure, trace one attack path, test a detection; five checks and "allow an hour" (on screen) | Section 7, its five steps and first line |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
