# Video script: What CloudSignals is, and how it is organized

**Script, for approval.** CloudSignals: Cloud Posture & Compliance, lesson 1 of 6, the first video of the course. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-what-cloudsignals-is.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/cloudsignals/what-cloudsignals-is.html` |
| Target length | 6½ to 7 minutes (silent timing 6.54) |
| Spoken words | about 930 |
| Chapters | What CloudSignals is · What it is not · The editions · Roles and tenancy · The five sidebar groups |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva" and AiVRIC: "Ayvrick" (set in `_course.json`). CloudSignals, RiskOps and TrustSignals are read as written, as are Harbor Group, Growth Trial, Provider Console, Owner, Member, ISO Manager, Risk Owner, Auditor and Viewer. GRC, API and AI in capitals are read as letters. The "&" in the course title is read as "and". Numbers are written as words: four stages, two levels, five groups, thirty minutes, five questions; on screen they are digits. The scenes file adds no `say` entry. Not said: AIRE, SOC 2, CISO, AISignals.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 1 (what CloudSignals is) is split in two: what it is, and what it is not. Not in the video: that CloudSignals began as, and still builds on, an open-source cloud scanner, and that its checks are mature and broad; that on a single-company Premium or Enterprise deployment everyone works in one tenant and the whole feature set is present; that a client's workspace on a provider deployment may have a different brand on the login page and a layer of provider staff above the client's own users; that the Client Vision course covers the provider side in depth; the platform permissions "see everything" and "assign an owner"; that RiskOps is the platform's own risk application; the sentence on how the rest of the course follows the sidebar's shape (it places "connect and scan" in Surface, while the lesson's own list puts cloud providers under Platform and scans under Assurance, so the video does not repeat it); two of the five "In practice" steps (place it in the platform, spot the isolation), which the handoff does not list; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Your first time in CloudSignals" with "A sidebar of five groups, and a posture score" beneath it, then "What does it do? What will it never do?", then "And where does everything live?". They clear for the title card: "What CloudSignals is, and how it is organized".

**AiVA.**
It's your first time in a CloudSignals workspace. There's a sidebar with five groups, and a posture score on Overview.

Before you click anything, two questions. What does this app do? And what will it never do?

Then a third. Where does everything live?

That's what this lesson is about.

## 2. Introduction (0:20)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for CloudSignals: Cloud Posture & Compliance.

In this lesson you'll learn what CloudSignals does and where it sits in the platform, how editions and roles shape what you see, and how to find your way around the sidebar.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: what CloudSignals is (0:45)

**On screen.** The lesson's own figure, "Sense, then publish": AWS, Azure, and GCP and Kubernetes on the left, CloudSignals in the middle, RiskOps and the Vision apps on the right. Four short notes appear beside it as AiVA speaks: what it checks and produces; a Signal app; RiskOps is the hub; and Harbor Group, the company the course follows.

**AiVA.**
Start with what CloudSignals is. It's the platform's cloud security posture engine.

It connects to the clouds an organization runs, checks every resource against hundreds of controls, and turns the result into findings, a posture score and compliance status.

In the platform's four stages, it's a Signal app. It senses, normalizes and publishes, and it leaves the decisions to the stages downstream of it.

What it publishes goes to RiskOps, the platform's hub. There it becomes the raw material for risk decisions and, through RiskOps, for the reports in the Vision apps.

Here's the definition to keep. CloudSignals is the cloud security posture and compliance engine that senses an organization's clouds and publishes findings the rest of the platform acts on.

This course follows Harbor Group, a freight-software company, as it connects its first cloud and grows into continuous compliance.

## 4. Beat two: what CloudSignals is not (1:50)

**On screen.** Title: "What it is not, and what it does". Two panels. "Not" on the left fills as AiVA names each: not an agent on every server, not a tool that changes your cloud. "What it does" on the right fills with: reads configuration from the outside, through credentials you grant; tells you where it falls short of a control; hands findings onward. One line lands beneath: the fixing happens in your cloud.

**AiVA.**
Next, what CloudSignals is not. It helps to be clear about this early.

It is not an agent you install on every server. And it is not a tool that changes your cloud for you.

It reads your configuration from the outside, through credentials you grant it. Then it tells you where that configuration falls short of a control.

The fixing happens in your cloud, by your team or, further along the platform, through governed remediation.

Keep that boundary in mind, because it explains many design choices: the read-only access CloudSignals asks for, and the way it hands findings onward rather than acting on them itself.

So remember the boundary. CloudSignals reads, and tells you what it found. It does not change anything.

## 5. Beat three: the editions (2:40)

**On screen.** Title: "The editions". A table built one row at a time, from the lesson's table: Free, Growth Trial, Premium, Enterprise and White-label Provider, each with who it is for. One line lands beneath: on a provider deployment, expect a Provider Console.

**AiVA.**
Now the editions. CloudSignals is sold in tiers, and knowing which one a workspace is on tells you what to expect on screen.

Free is one cloud account, limited scans and a framework preview, to get started. Growth Trial is a time-limited trial that opens up the full risk and compliance features.

Premium is for a team running a real program, with a set number of GRC users and a support commitment. Enterprise is for larger programs that need single sign-on, long retention and a dedicated contact.

The white-label provider edition is a different shape. A provider runs many client tenants from one console, under its own branding.

There, some capabilities, such as risk operations, are off by default and switched on per client. And you'll see a Provider Console that a single-company deployment does not have.

Knowing which world you're in saves you from hunting for a feature that was never enabled, or from assuming a branding choice is a bug.

## 6. Beat four: roles and tenancy (3:45)

**On screen.** Title: "Roles and tenancy". Three columns, each appearing as AiVA reaches it: Tenancy (row-level security), Platform access (Owner or Member, and permissions), GRC roles (ISO Manager, Risk Owner, Auditor, Viewer). A box beneath lands the point: the person who runs scans is not automatically the person who accepts risk.

**AiVA.**
Next, roles and tenancy. CloudSignals is multi-tenant. Each tenant's data is isolated at the database level by row-level security, so one tenant can never read another's findings.

Within a tenant, access is controlled on two levels.

The first is platform access. Membership is Owner or Member, and a set of permissions controls what each person can do: manage users, manage integrations, run scans, and risk permissions such as approve an acceptance.

The second is GRC roles. Governance roles such as ISO Manager, Risk Owner, Auditor and Viewer gate the risk and compliance work.

Separating the two matters. An engineer may need to run scans and read findings, without the authority to accept a risk or approve an exception.

So the person who runs scans is not automatically the person who accepts risk.

## 7. Beat five: the five sidebar groups (4:50)

**On screen.** Title: "A tour of the navigation". Five rows, each appearing as AiVA names the group: Command, Surface, RiskOps, Assurance and Platform, each with what it holds.

**AiVA.**
Last, a tour of the navigation. The sidebar groups the work into five areas, and learning them is the fastest way to find your way around.

Command holds Overview, where the posture score and the shape of the estate live, and the Vision assistant.

Surface holds Assets, Findings and Attack Surface: what you run, and what is wrong with it.

RiskOps is the way into risk governance: the registers, treatments, projects and third-party risk, gated by the risk permissions.

Assurance holds compliance, scans and reports: framework status, TrustSignals, scan scheduling and the AI briefs.

And Platform holds Settings: cloud providers, users and roles, integrations, API keys and the audit log.

If you ever lose your bearings, the groups are a reliable map.

What you run, and what is wrong with it, is in Surface. Proving or governing it is in Assurance and RiskOps. Running the workspace itself is in Platform.

## 8. Recap (6:05)

**On screen.** "Three things to take with you", then three short lines: "CloudSignals senses and publishes" · "It reads from the outside" · "Two levels of access, five groups".

**AiVA.**
Three things to take with you.

CloudSignals is a Signal app. It senses the clouds and publishes findings, and leaves the decisions downstream.

It reads your configuration from the outside. The fixing happens in your cloud.

And access has two levels, platform permissions and GRC roles, with the work in five sidebar groups.

## 9. Handoff (6:30)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (orient yourself), the knowledge check (five questions). Final card: "Next lesson: Connecting clouds and running scans".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about thirty minutes in a CloudSignals workspace: find the edition, read your own access, and walk the five groups.

Then take the knowledge check: five questions on this lesson. The next lesson is Connecting clouds and running scans. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A sidebar with five groups; the posture score is on Overview | Section 4, the five groups; key terms, "Overview"; objectives ("the five sidebar groups") |
| CloudSignals is the platform's cloud security posture engine; it connects to the clouds an organization runs, checks every resource against hundreds of controls, and turns the result into findings, a posture score and compliance status | Section 1, first paragraph |
| In the platform's **four** stages it is a Signal app: it senses, normalizes and publishes, and leaves the decisions to the stages downstream of it | Section 1, first paragraph |
| What it publishes goes to RiskOps, the platform's hub, where it becomes the raw material for risk decisions and, through RiskOps, for the reports in the Vision apps | Section 1, first paragraph; the figure |
| The definition of CloudSignals, word for word | Section 1, "Definition" |
| The course follows Harbor Group, a freight-software company, as it connects its first cloud and grows into continuous compliance | Section 1, second paragraph |
| Not an agent you install on every server; not a tool that changes your cloud for you; it reads your configuration from the outside, through credentials you grant it, and tells you where that configuration falls short of a control | Section 1, third paragraph |
| The fixing happens in your cloud, by your team or, further along the platform, through governed remediation | Section 1, third paragraph |
| "CloudSignals reads, and tells you what it found. It does not change anything" (a summary in the script's words) | Section 1, third paragraph: it reads your configuration and tells you where it falls short; it is not a tool that changes your cloud |
| The boundary explains many design choices, from the read-only access it asks for to the way it hands findings onward rather than acting on them itself | Section 1, third paragraph |
| Sold in tiers; knowing which one a workspace is on tells you what to expect on screen | Section 2, first paragraph |
| Free: one cloud account, limited scans and a framework preview, to get started. Growth Trial: a time-limited trial that opens up the full risk and compliance features. Premium: a team running a real program, with a set number of GRC users and a support commitment. Enterprise: larger programs that need single sign-on, long retention and a dedicated contact | Section 2, the table |
| The white-label provider edition is a different shape: a provider runs many client tenants from one console under its own branding; some capabilities, such as risk operations, are off by default and switched on per client; a Provider Console that a single-company deployment does not have | Section 2, paragraph after the table; knowledge check, question 2 |
| Knowing which world you are in saves you from hunting for a feature that was never enabled, or from assuming a branding choice is a bug | Section 2, last paragraph |
| Multi-tenant; each tenant's data is isolated at the database level by row-level security, so one tenant can never read another's findings; within a tenant, access is controlled on **two** levels | Section 3, first paragraph |
| Platform access: membership is Owner or Member, and a set of permissions controls what each person can do: manage users, manage integrations, run scans, and the risk permissions such as approve an acceptance | Section 3, "Platform access" |
| GRC roles: governance roles such as ISO Manager, Risk Owner, Auditor and Viewer gate the risk and compliance work; the person who runs scans is not automatically the person who accepts risk | Section 3, "GRC roles" |
| An engineer may need to run scans and read findings without the authority to accept a risk or approve an exception | Section 3, last paragraph |
| The sidebar groups the work into areas (**five**: Command, Surface, RiskOps, Assurance, Platform), and learning them is the fastest way to find your way around | Section 4, first paragraph and the list; "In practice", step 3 |
| Command: Overview, where the posture score and the shape of the estate live, and the Vision assistant | Section 4, "Command" |
| Surface: Assets, Findings and Attack Surface: what you run and what is wrong with it | Section 4, "Surface" |
| RiskOps: the way into risk governance: the registers, treatments, projects and third-party risk, gated by the risk permissions | Section 4, "RiskOps" |
| Assurance: compliance, scans and reports: framework status, TrustSignals, scan scheduling and the AI briefs | Section 4, "Assurance" |
| Platform: Settings: cloud providers, users and roles, integrations, API keys and the audit log | Section 4, "Platform" |
| If you lose your bearings, the groups are a reliable map: what you run (and what is wrong with it) is in Surface, proving or governing it is in Assurance and RiskOps, running the workspace itself is in Platform | Section 4, last paragraph |
| "In practice": about **thirty** minutes in a CloudSignals workspace; find the edition, read your access, walk the five groups | Section 5, "In practice" |
| The knowledge check has **five** questions | `what-cloudsignals-is.json`, `checks` |
| Next lesson: "Connecting clouds and running scans" | The course outline (`course.json`) |

No standard, law, date or price is said. The only company named is Harbor Group; the only products named are CloudSignals, RiskOps, TrustSignals, the Vision apps and the Vision assistant, each as the lesson names it.
