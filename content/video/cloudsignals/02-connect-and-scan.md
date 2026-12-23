# Video script: Connecting clouds and running scans

**Script, for approval.** CloudSignals: Cloud Posture & Compliance, lesson 2 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-connect-and-scan.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/cloudsignals/connect-and-scan.html` |
| Target length | 6½ to 7 minutes (silent timing 6.57) |
| Spoken words | about 935 |
| Chapters | Connecting a cloud account · The providers · Three ways a scan starts · Choosing a cadence · Overview and ThreatScore |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "Ayvrick" (set in `_course.json`). The scenes file adds two `say` entries: IAM: "I A M", so the voice does not read it as "I am", and kubeconfig: "kube config". AWS is left as written; the voice reads it as letters. CloudSignals and ThreatScore are read as written, as are Harbor Group, Cloud Providers, Overview, Azure and Kubernetes. "External ID" is left as written; the voice should say "I D" (to be checked in the narrated render). "Read-only" is said many times; it must sound as "reed only". Numbers are written as words: three ways, five questions; on screen they are digits. Not said: GCP (the script says "Google Cloud", as the lesson's table does), GitHub, Microsoft 365, Oracle Cloud.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 3 (running scans) is split in two: the three ways a scan starts, and choosing a cadence. The lesson's "Watch out" on write or admin access is in the cold open. Not in the video: three rows of the providers table (GitHub, Microsoft 365, and Oracle Cloud and others); that the detail lives in the connector guide; that reusing a broad role blurs the line between what CloudSignals can see and what everything else can; that the scan history is where the hand-versus-schedule marker is read ("scan activity" is said, as the lesson's first mention has it); the caution to work in a demo or test workspace and not point a learning exercise at production without approval (the handoff says "a demo or test workspace"); the first "In practice" step (plan the credential) and the as-of time in the last; and the key terms, including "Connector" and the external ID as "the shared secret that protects an assumed AWS role from misuse".

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A first cloud account to connect" with "Harbor Group: one AWS account" beneath it, then "Asked for write or admin access?", then "Stop. A posture scanner needs read-only". They clear for the title card: "Connecting clouds and running scans".

**AiVA.**
Harbor Group is about to connect its first cloud: one AWS account, for its freight platform.

Suppose a step asks you to grant write or admin access to connect it.

Stop. A posture scanner needs read-only. Over-granting access widens your blast radius, for no benefit.

Connecting the right way is where this lesson starts.

## 2. Introduction (0:22)

**On screen.** Label "Lesson 2 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: connect with read-only access; match each provider to its credential; choose how scans start; read the ThreatScore as a trend.

**AiVA.**
Welcome back to CloudSignals: Cloud Posture & Compliance. The last lesson covered what CloudSignals is, and how it's organized. This one is about connecting clouds and running scans.

You'll connect an account with read-only access, match each provider to its credential, choose how scans start, and read the ThreatScore as a trend.

## 3. Beat one: connecting a cloud account (0:50)

**On screen.** The lesson's own figure: four steps in a row, Choose provider, Add credentials, Test connection, Scan and findings. Four short notes appear beside it as AiVA speaks: the Cloud Providers page; read-only, to look and never to act; what the test confirms; and a clean test as the real start.

**AiVA.**
Start with connecting a cloud account. Nothing happens in CloudSignals until one is connected.

Connecting is a short wizard on the Cloud Providers page. You choose the provider, add credentials, and test the connection before the first scan runs.

The guiding principle throughout is read-only access. CloudSignals assesses a cloud; it does not change it. So the access you grant is the least it needs to look, never to act.

The pattern is the same for every provider. Grant a read-only identity, hand CloudSignals the way to assume or use it, and confirm the connection before trusting the first scan.

Slow down on the test step, because a connection that half works is worse than one that fails outright.

A test confirms that the credential is valid, and that it can actually read the services CloudSignals needs to assess.

If the identity is missing a permission, the test is where you find out. Not three scans later, when a whole category of findings is quietly empty.

So treat a clean test as the real start of the work. And if a test passes with warnings, widen the read-only role before you rely on the results.

## 4. Beat two: the providers, and what each needs (2:00)

**On screen.** Title: "The providers, and what each needs". A table built one row at a time, from the lesson's table: Amazon Web Services, Microsoft Azure, Google Cloud and Kubernetes, each with how CloudSignals connects. One line lands beneath: create the read-only identity specifically for CloudSignals.

**AiVA.**
Next, the providers, and what each needs. The credential differs by provider, but the shape is always a scoped, read-only identity.

For Amazon Web Services, CloudSignals assumes a read-only IAM role, protected by an external ID. That's where Harbor Group, the company this course follows, starts.

For Microsoft Azure, it's a service principal with a reader or security-auditor role on the subscription. For Google Cloud, a service account key with security-reviewer and viewer roles.

For Kubernetes, it's a kubeconfig and cluster context with read-only access. And there are more providers, including a digital attack-surface connector that needs only a domain, with no credentials at all.

One habit pays off across all of them. Create the read-only identity specifically for CloudSignals, rather than reusing a role that already exists for something else.

A dedicated identity is easy to reason about, easy to audit, and easy to revoke. A role named for this one purpose tells the next engineer exactly what it is, and why it exists.

## 5. Beat three: three ways a scan starts (3:05)

**On screen.** Title: "Three ways a scan starts". Three columns, each appearing as AiVA names it: Single-run at connection, On-demand, Scheduled. A box beneath lands the point: each scan runs as an isolated job, sized for its account.

**AiVA.**
Now, running scans. A scan is a run of the checks against a connected account. There are three ways one starts, and each has its place.

Single-run at connection. The first scan fires when you connect an account, so you see posture the same day, without waiting.

On-demand. Run a scan whenever you need fresh results, for example after a fix or before a review.

Scheduled. A recurring scan, commonly daily, so posture stays current without anyone remembering to press the button.

However it starts, each scan runs as an isolated job, sized for the account it's assessing. So one large account's scan does not starve another's.

## 6. Beat four: choosing a cadence (4:00)

**On screen.** Title: "Choosing a cadence". Four cards in two columns, each appearing as AiVA reaches it: Too infrequent, Too frequent, A sensible default, By hand or on a schedule. One line lands beneath: posture that maintains itself.

**AiVA.**
Next, choosing a cadence. It's a small but real decision.

Too infrequent, and posture drifts between scans, so a risky change can sit undetected for days.

Too frequent on a large estate, and you spend effort and cost for little new information. Most cloud configuration does not change hour to hour.

A daily scan is a sensible default for most accounts, with an on-demand scan whenever you've made a change you want to confirm.

Scan activity shows whether a run was triggered by hand or on a schedule. When a result jumps, check first whether a person or the clock triggered the run that surfaced it.

The point of the schedule is to make posture something that maintains itself, so the team's attention goes to the findings rather than to remembering to look.

## 7. Beat five: Overview and the ThreatScore (5:05)

**On screen.** Title: "Overview and the ThreatScore". Three rows, each appearing as AiVA reaches it: ThreatScore (the posture score, read on Overview), Severity-weighted (critical issues are not hidden), A trend (a drop is a prompt to open the findings).

**AiVA.**
Last, Overview and the ThreatScore. Once a scan has run, the Overview page is where you read the result at a glance.

Its headline is the ThreatScore. Here's the definition to keep. The ThreatScore is CloudSignals' severity-weighted posture score for a connected estate, read on Overview.

It's a single number that weighs the findings by severity, so a handful of critical issues are not hidden behind thousands of passing checks.

Like any posture score, it's most useful as a trend.

A ThreatScore that drops after a deployment is a prompt to open the findings and see what changed. It's not a grade to feel bad about.

## 8. Recap (6:00)

**On screen.** "Three things to take with you", then three short lines: "Read-only in" · "Scans start three ways" · "The ThreatScore is a trend".

**AiVA.**
Three things to take with you.

Read-only in. Grant the least access CloudSignals needs to look, never to act, and test the connection before you trust a scan.

Scans start three ways: at connection, on demand and on a schedule. A daily scan is a sensible default.

And the ThreatScore is a trend. A drop is a prompt to open the findings, not a grade.

## 9. Handoff (6:28)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (connect and scan), the knowledge check (five questions). Final card: "Next lesson: Findings, assets and the attack surface".

**AiVA.**
Now it's your turn. Work through the lesson below, then connect and scan in a demo or test workspace: walk the wizard, run a scan on demand, set a daily schedule and read the ThreatScore.

Then take the knowledge check: five questions on this lesson. The next lesson is Findings, assets and the attack surface. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Harbor Group starts with one AWS account for its freight platform | Section 1, second paragraph |
| If you are ever asked to grant write or admin access to connect a cloud, stop; a posture scanner needs read-only; over-granting access widens your blast radius for no benefit | Section 1, "Watch out"; knowledge check, question 1 |
| Previous lesson: "What CloudSignals is, and how it is organized" | The course outline (`course.json`) |
| Nothing happens in CloudSignals until a cloud account is connected; connecting is a short wizard on the Cloud Providers page: choose the provider, add credentials, test the connection before the first scan runs | Section 1, first paragraph; the figure |
| The guiding principle throughout is read-only access; CloudSignals assesses a cloud, it does not change it, so the access you grant is the least it needs to look, never to act | Section 1, first paragraph |
| The pattern is the same for every provider: grant a read-only identity, hand CloudSignals the way to assume or use it, and confirm the connection before trusting the first scan | Section 1, second paragraph |
| The test step is worth slowing down on; a connection that half works is worse than one that fails outright; a test confirms that the credential is valid and that it can actually read the services CloudSignals needs to assess | Section 1, third paragraph |
| If the identity is missing a permission, the test is where you find out, not three scans later when a whole category of findings is quietly empty | Section 1, third paragraph |
| Treat a clean test as the real start of the work; treat a test that passes with warnings as a prompt to widen the read-only role before you rely on the results | Section 1, third paragraph |
| The credential differs by provider, but the shape is always a scoped, read-only identity | Section 2, first paragraph |
| Amazon Web Services: assume a read-only IAM role, protected by an external ID. Microsoft Azure: a service principal with a reader or security-auditor role on the subscription. Google Cloud: a service account key with security-reviewer and viewer roles. Kubernetes: a kubeconfig and cluster context with read-only access | Section 2, the table |
| There are more providers, including a digital attack-surface connector that needs only a domain, with no credentials at all | Section 2, paragraph after the table |
| One habit pays off across all of them: create the read-only identity specifically for CloudSignals, rather than reusing a role that already exists for something else; a dedicated identity is easy to reason about, easy to audit, and easy to revoke; a role named for this one purpose, with read-only permissions, tells the next engineer exactly what it is and why it exists | Section 2, last paragraph |
| A scan is a run of the checks against a connected account; **three** ways one starts, and each has its place | Section 3, first paragraph |
| Single-run at connection: the first scan fires when you connect an account, so you see posture the same day without waiting. On-demand: whenever you need fresh results, for example after a fix or before a review. Scheduled: a recurring scan, commonly daily, so posture stays current without anyone remembering to press the button | Section 3, the three tiles |
| Each scan runs as an isolated job, sized for the account it is assessing, so one large account's scan does not starve another's | Section 3, paragraph after the tiles |
| Choosing a cadence is a small but real decision; too infrequent, and posture drifts between scans, so a risky change can sit undetected for days; too frequent on a large estate, and you spend effort and cost for little new information, since most cloud configuration does not change hour to hour | Section 3, last paragraph |
| A daily scan is a sensible default for most accounts, with an on-demand scan whenever you have made a change you want to confirm | Section 3, last paragraph |
| Scan activity shows whether a run was triggered by hand or on a schedule; when a result jumps, it is the first place to check whether a person or the clock triggered the run that surfaced it | Section 3, fourth and last paragraphs |
| The point of the schedule is to make posture something that maintains itself, so the team's attention goes to the findings rather than to remembering to look | Section 3, last paragraph |
| Once a scan has run, the Overview page is where you read the result at a glance; its headline is the ThreatScore | Section 4, first paragraph |
| The definition of the ThreatScore, word for word | Section 4, "Definition" |
| A single number that weighs the findings by severity so a handful of critical issues are not hidden behind thousands of passing checks; like any posture score, most useful as a trend; a ThreatScore that drops after a deployment is a prompt to open the findings and see what changed, not a grade to feel bad about | Section 4, first paragraph; knowledge check, question 5 |
| "In practice": a demo or test workspace; walk the wizard, run on demand, set a daily schedule, read the ThreatScore | Section 5, "In practice" |
| The knowledge check has **five** questions | `connect-and-scan.json`, `checks` |
| Next lesson: "Findings, assets and the attack surface" | The course outline (`course.json`) |

No standard, law, date or price is said. The cloud providers are named as the lesson's table names them. The only company named is Harbor Group.
