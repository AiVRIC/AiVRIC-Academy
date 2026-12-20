# Video script: CI/CD pipeline security

**Script, for approval.** DevSecOps Fundamentals, lesson 4 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `04-pipeline.scenes.json`.

| | |
|---|---|
| Lesson | `content/foundations/devsecops/pipeline.html` |
| Target length | 6 to 7 minutes |
| Spoken words | about 940 |
| Chapters | A prime target · Identities and secrets · Source and dependencies · Build integrity and SLSA · SBOMs, signing and verification |
| Bridge | None. This course names no product |

**Pronunciation.** CI/CD: "C I C D", SLSA: "salsa", OpenSSF: "Open S S F", SBOM and SBOMs: "S-bomb" and "S-bombs", CycloneDX: "Cyclone D X" and CISA: "sis-uh" (all set in `_course.json`). The xz compression library: "X Z", spelled out; this one is in the `say` list of `04-pipeline.scenes.json`, so the voice does not try to say it as a word. NSA and SPDX are left as written; the voice reads them as letters. OpenID Connect and Big Venture: as written. Numbers and dates are written as words: twenty twenty, twenty twenty-four, twenty twenty-three, five controls, within the hour, version one point oh, four levels, level zero to level three, four days, a year, twenty minutes; on screen they are "2020", "2024", "2023", "v1.0", "L0" to "L3", "4 days" and "20 minutes". Not said: ISO/IEC 5962:2021, ECMA-424 and Executive Order 14028, which stay in the written lesson.

**Left to the written lesson.** Section 1: that pipelines often run with broad default permissions and little monitoring; that the 2020 vendor made network-management software; how the xz backdoor was caught (by chance, investigating a small slowdown, before it reached the stable releases of major Linux distributions). Section 2: the token to read the repository; that default tokens are read-only and that secrets stay out of Dockerfiles (both on screen only); that a staging deploy job cannot touch production; federated credentials being scoped to the repository and branch; injecting secrets at runtime, masking them in logs and rotating them; privileged runners for fork pull requests. Section 3: required checks before merge, administrators following the same rules, short-lived access tokens, and what dependency confusion is (AiVA names it but does not define it). Section 4: what SLSA stands for; that a build should be isolated and repeatable (on screen only); runners shared between public and private repositories; the original four-level SLSA draft and the later 1.x revisions with their guidance for protecting source; and what L1 protects against. Section 5: who publishes SPDX and CycloneDX, and their standards numbers; where demand for SBOMs comes from (the US executive order of 2021, the EU Cyber Resilience Act and customers' security reviews); VEX statements; the registry storing the signatures; and that lesson 5 covers how a Kubernetes cluster enforces the check. Also the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A routine software update" with "Installed by thousands as a trusted release" beneath it; then "A backdoor inside" with "Inserted from the vendor's build system"; then "The reviewed source" with "Wasn't the whole story". They clear for the title card: "CI/CD pipeline security".

**AiVA.**
A vendor ships a routine software update. Thousands of customers install it as a trusted release.

It carries a backdoor, inserted from inside the vendor's build system.

The source code that reviewers looked at wasn't the whole story.

This lesson is about protecting the pipeline that builds your software.

## 2. Introduction (0:22)

**On screen.** Label "Lesson 4 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: why pipelines are a prime target; pipeline identities and secrets; source and dependencies; proving what you deployed.

**AiVA.**
Welcome back. The last lesson covered application security testing. This one secures the pipeline that ships your code.

You'll see why pipelines are a prime target, lock down their identities and secrets, and protect your source and dependencies. Then you'll prove what you deployed.

The full lesson is on this page. Think of this video as the map.

## 3. Beat one: why pipelines are a prime target (0:46)

**On screen.** Title: "Why pipelines are a prime target". The lesson's own figure, shown as AiVA turns to the pipeline: five stages from source to deploy, the main attack under each and its control above. Four short notes appear beside it as AiVA reaches them: "Can read all your code; holds credentials", "2020: a backdoor in a vendor's build", "2024: a backdoor in xz release packages", "2023: CISA and NSA guidance". The figure's caption: every stage is a place to insert code, and needs its own control.

**AiVA.**
Start with why pipelines are a prime target. Your CI/CD pipeline can read all of your code, holds credentials for your cloud accounts and registries, and is trusted to put software into production.

To an attacker, that's better than a production server. Compromise the pipeline once, and every release carries the attacker's code, signed and delivered by the victim.

That update from the start was real, in twenty twenty. And in twenty twenty-four, a long social-engineering campaign gave an attacker maintainer rights on the xz compression library. A backdoor went into its release packages.

In twenty twenty-three, CISA and NSA published joint guidance on defending CI/CD environments. Its themes: control who and what can change the pipeline, manage its secrets and identities tightly, and prove that what you deployed is what you built.

Every stage, from source to deployment, is a place to insert code. Each needs its own control, because a check at one stage can't see tampering at the next.

## 4. Beat two: pipeline identities and secrets (1:56)

**On screen.** Title: "Pipeline identities and secrets". Six cards in a grid, each appearing as AiVA names it: the lesson's five controls in its order, with a few of its words under each (Least privilege per job, Short-lived federated credentials, A secrets manager, No secrets for untrusted code, Protected pipeline definitions), then a red card for the lesson's warning: Poisoned pipeline execution. Nothing but the title shows while AiVA explains why a job's credentials matter.

**AiVA.**
Next, identities and secrets. A pipeline job often holds credentials to push images and deploy. Anyone who can make that job run their code inherits them.

So treat a pipeline compromise as an infrastructure incident, not only a code integrity event.

Five controls help. First, least privilege per job: the test job needs no deploy rights.

Second, short-lived, federated credentials. The job proves its identity with a signed OpenID Connect token, and gets credentials that expire within the hour.

Third, keep secrets in a secrets manager, never in pipeline files or the repository. Fourth, pull requests from forks get no secrets until a maintainer approves them.

And fifth, changes to pipeline files need review by a code owner, just like production code.

Build pull requests in a job that holds deployment credentials, and anyone who can open a pull request can run code with them. That's poisoned pipeline execution, one of the most common pipeline weaknesses.

## 5. Beat three: protecting source and dependencies (3:01)

**On screen.** Title: "Protecting source and dependencies". Two panels. Left, "Your own code" (the code your developers wrote): no direct pushes to main or release, reviewed by someone who isn't the author, phishing-resistant multi-factor sign-in, signed commits on protected branches. Right, "Code from others" (the code you pulled in): actions and plugins pinned by full commit hash, lockfiles with integrity hashes, internal names reserved and a controlled registry, automated update pull requests. One line lands beneath: a tag can be moved; a commit hash can't.

**AiVA.**
Now source and dependencies: the code your developers wrote, and the code you pulled in from others. Both need to be trustworthy before a build starts.

Protect your own code with branch protection. No direct pushes to the main or release branches, and every change reviewed by someone who isn't the author.

Back it with phishing-resistant multi-factor sign-in, and signed commits on protected branches.

For code from others, pin pipeline actions and plugins by full commit hash, not a version tag. A tag can be moved to point at new code. A commit hash can't.

Enforce lockfiles with integrity hashes. Reserve your internal package names and use a controlled registry, to prevent dependency confusion with look-alike public packages.

Pinned components don't update themselves. So pair pinning with automated update pull requests, and review each change, rather than trusting whatever the tag points to today.

## 6. Beat four: build integrity and SLSA (4:00)

**On screen.** Title: "Build integrity and SLSA". Two panels. Left, "Build runners", tagged "Isolated and repeatable": ephemeral, starting clean for every job; destroyed afterwards; persistent self-hosted runners, a weak point. Right, "Build track levels", tagged "SLSA v1.0, 2023": the lesson's four Build levels, one as AiVA reaches each, L0 the starting point, L1 the build produces provenance, L2 a hosted platform signs it, L3 isolated builds with signing out of reach. One line lands beneath: a realistic goal, L2 on every production artifact and a plan for L3 on the most critical.

**AiVA.**
Next, the build itself. Ephemeral runners start clean for every job and are destroyed afterwards. Self-hosted runners that persist between jobs are a frequent weak point.

SLSA, maintained under the OpenSSF, says how far you can trust a build. Version one point oh, from twenty twenty-three, has a Build track with four levels.

Level zero is the starting point. At level one, the build produces provenance: a record of what was built, from which source, by which process.

At level two, a hosted platform generates and signs that provenance. That protects against tampering after the build.

Level three isolates builds and keeps signing material out of reach of build steps. That protects against tampering during the build.

For most organizations, a realistic goal is level two on every production artifact, and a plan for level three on the most critical.

## 7. Beat five: SBOMs, signing and verification (5:00)

**On screen.** Title: "SBOMs, signing and verification". Five steps in a row, each appearing as AiVA reaches it: Generate (an SBOM at build time, SPDX or CycloneDX), Store (with the artifact), Monitor (against new vulnerability advisories), Sign (the artifact and its provenance), Verify (before anything runs). One line lands beneath as AiVA tells the Big Venture example: "4 days by hand, then 20 minutes with SBOMs".

**AiVA.**
Last, SBOMs, signing and verification. A software bill of materials, or SBOM, is a machine-readable inventory of the components in a piece of software, with versions and identifiers.

Two formats dominate, SPDX and CycloneDX. Pick one, and generate it automatically at build time.

An SBOM is only useful if something reads it. Store it with the artifact, and monitor it against new vulnerability advisories.

When a critical flaw in a common logging library was announced, Big Venture's teams spent four days searching repositories by hand. A year later, with SBOMs for every release, the same question took twenty minutes.

Then close the loop. The build signs the artifact and its provenance. The deployment platform verifies both before anything runs, and rejects images that are unsigned, signed by the wrong identity, or built from an unexpected source.

That's how you prove that what you deployed is what you built.

## 8. Recap (6:02)

**On screen.** "Three things to take with you", then three short lines: "Short-lived, least-privilege credentials" · "Pin, lock and review" · "Prove what you deployed", each with a few words beneath.

**AiVA.**
Three things to take with you.

Give each job short-lived, least-privilege credentials, and give untrusted code no secrets.

Pin and lock what you pull in, and review each update.

And prove what you deployed, with provenance, SBOMs and verified signatures.

## 9. Handoff (6:20)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (harden one pipeline), the knowledge check. Final card: "Next lesson: Container and Kubernetes security".

**AiVA.**
Now it's your turn. Work through the lesson below, then harden one pipeline. List the credentials, replace long-lived keys, pin and lock, check untrusted triggers, and produce evidence.

Then take the knowledge check. The next lesson is Container and Kubernetes security. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A vendor's routine software update, installed by thousands of customers as a trusted release, carried a backdoor inserted from inside the vendor's build system; it happened in 2020 | Section 1, second paragraph ("a network-management vendor's build system") |
| The source code that reviewers looked at was not the whole story | Section 1, second paragraph |
| The last lesson covered application security testing | The course outline (`course.json`), lesson 3; it is only the "welcome back" line |
| The four things the lesson covers | The lesson's objectives (`pipeline.json`) |
| A CI/CD pipeline can read all of the organization's code, holds credentials for its cloud accounts and registries, and is trusted to put software into production | Section 1, first paragraph ("has read access to all of an organization's code") |
| To an attacker that is better than a production server; compromise the pipeline once and every release carries the attacker's code, signed and delivered by the victim | Section 1, first paragraph |
| In 2024, a long social-engineering campaign gave an attacker maintainer rights on the xz compression library, and a backdoor was placed in its release packages | Section 1, second paragraph |
| In 2023, CISA and NSA published joint guidance on defending CI/CD environments; its themes: control who and what can change the pipeline, manage pipeline secrets and identities tightly, be able to prove that what you deployed is what you built | Section 1, third paragraph |
| The five stages, from source to deploy, with the main attack under each and its control above (on screen, in the lesson's figure); every stage is a place to insert code; each needs its own control, because a check at one stage cannot see tampering at the next | Section 1, the figure and its caption |
| A pipeline job often holds credentials to push images and deploy; anyone who can make the job run their code inherits them | Section 2, first paragraph |
| Treat a pipeline compromise as an infrastructure incident, not only a code integrity event | Section 2, first paragraph |
| Least privilege per job: the test job needs no deploy rights (on screen also: default tokens read-only) | Section 2, the checklist, first item |
| Short-lived, federated credentials: the job proves its identity with a signed OpenID Connect token and receives credentials that expire within the hour, instead of stored long-lived cloud keys | Section 2, the checklist, second item |
| Secrets in a secrets manager, never in pipeline files or the repository (on screen also: Dockerfiles) | Section 2, the checklist, third item |
| No secrets for untrusted code: pull requests from forks run without access to secrets until a maintainer approves them | Section 2, the checklist, fourth item |
| Protected pipeline definitions: changes to pipeline files need review by a code owner, just like production code | Section 2, the checklist, fifth item |
| Building pull requests in a job that holds deployment credentials lets anyone who can open a pull request run code with them; this is poisoned pipeline execution, one of the most common pipeline weaknesses | Section 2, "Watch out" |
| Two inputs need to be trustworthy before a build starts: the code your developers wrote, and the code pulled in from others | Section 3, first paragraph |
| Branch protection: no direct pushes to the main or release branches; every change reviewed by someone who is not the author | Section 3, "Branch protection" ("at least one reviewer who is not the author") |
| Phishing-resistant multi-factor sign-in and signed commits on protected branches | Section 3, "Strong developer identity" |
| Pin third-party pipeline actions and plugins by full commit hash, not a version tag; a tag can be moved to point at new code, a commit hash cannot | Section 3, "Pinned pipeline components" |
| Lockfiles with integrity hashes, enforced in the build; internal package names reserved and a controlled registry, to prevent dependency confusion with look-alike public packages | Section 3, "Locked dependencies" |
| Pinned components do not update themselves; pair pinning with automated update pull requests, and review each change rather than trusting whatever the tag points to today | Section 3, last paragraph |
| Ephemeral runners start clean for every job and are destroyed afterwards (on screen also: a build should be isolated and repeatable) | Section 4, first paragraph |
| Self-hosted runners that persist between jobs are a frequent weak point | Section 4, first paragraph |
| SLSA, maintained under the OpenSSF, says how far an organization can trust its builds; version 1.0 was released in 2023; its Build track has four levels, L0 to L3 | Section 4, second paragraph and the table |
| L0 is the starting point; at L1 the build produces provenance, a record of what was built, from which source, by which process; at L2 a hosted platform generates and signs the provenance, protecting against tampering after the build; at L3 the platform isolates builds and keeps signing material out of reach of build steps, protecting against tampering during the build | Section 4, the table |
| For most organizations, L2 on every production artifact, with a plan for L3 on the most critical, is a realistic goal | Section 4, last paragraph |
| An SBOM is a machine-readable inventory of the components in a piece of software, with versions and identifiers | Section 5, first paragraph, word for word |
| Two formats dominate, SPDX and CycloneDX; pick one and generate it automatically at build time | Section 5, first paragraph |
| An SBOM is only useful if something reads it; store it with the artifact and monitor it against new vulnerability advisories | Section 5, third paragraph |
| When a critical flaw in a common logging library was announced, Big Venture's teams spent four days searching repositories by hand; a year later, with SBOMs for every release, the same question took twenty minutes (the lesson: "one query and twenty minutes") | Section 5, "Example"; Big Venture is the course's fictional company (`fundamentals.html`, section 3) |
| The build signs the artifact and its provenance; the deployment platform verifies both before anything runs, rejecting images that are unsigned, signed by the wrong identity, or built from an unexpected source | Section 5, last paragraph |
| That is how you prove that what you deployed is what you built | Section 1, third paragraph |
| "Harden one pipeline", about an hour, for one production service: list the credentials, replace long-lived keys, pin and lock, check untrusted triggers, produce evidence | Section 6 |
| The knowledge check counts toward the course certificate (on screen) | The lesson page, under the knowledge check |
| Next lesson: "Container and Kubernetes security" | The course outline (`course.json`) |
