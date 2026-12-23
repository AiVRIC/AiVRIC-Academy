# Video script: People, roles and identity

**Script, for approval.** Enterprise Vision Administration, lesson 2 of 4. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-people-and-identity.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/enterprise-vision-admin/people-and-identity.html` |
| Target length | 6½ to 7 minutes (silent timing 6.61) |
| Spoken words | about 945 |
| Chapters | Users and roles · The permission model · Scoped and time-boxed access · Identity and sign-in · Guardrails |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva" and AiVRIC: "Ayvrick" (set in `_course.json`). Enterprise Vision, Administrator, Security Analyst, Compliance Officer and Read-Only are read as written, as are "time-boxed", "just-in-time" and "break-glass". Numbers are written as words: two refinements, two guardrails, forty-five minutes, five questions; on screen they are digits. The scenes file adds no `say` entry. Not said: any other vendor's product name (see below), and any acronym in the course list other than AiVA and AiVRIC.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 4 (identity and sign-in) is split in two: sign-in and provisioning, then the guardrails. **No other vendor's product is named by AiVA or shown**, as the course brief requires: the lesson says a workspace can offer sign-in with two named vendors' accounts; the video says only that an organization's existing identity provider can sit behind the shared one, so people use the login they already have. The lesson's point that access is where an administrator's care is most visible to an auditor (section 1) is said at the end of the last beat, where it closes the video's teaching. Not in the video: the full list of working-authority permissions (manage entities, respond to incidents); the contrast between an analyst with broad visibility and the same person with authority to accept risks; the examples of access left behind (said in the cold open only); two of the five "In practice" steps (reason in permissions, check sign-in), which the handoff does not list; and the key terms. The lesson names no example company, so the video names none.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A contractor has left" with "Their access hasn't" beneath it, then "An elevated role, for one incident" with "Never removed", then "Access that outlived its reason". They clear for the title card: "People, roles and identity".

**AiVA.**
A contractor has left. Their access hasn't.

An elevated role was granted for one incident, and never removed.

The access that causes trouble is usually access that outlived its reason.

This lesson is about giving each person the right access. No more, and no less.

## 2. Introduction (0:19)

**On screen.** Label "Lesson 2 of 4" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: use the built-in roles; reason about access in permissions; scope and time-box assignments; how people sign in, and how they're brought in.

**AiVA.**
Welcome back to Enterprise Vision Administration. The last lesson covered setting up a workspace: its plan and its scope tree. This one is about people, roles and identity.

You'll use the built-in roles and reason about access in permissions. You'll scope and time-box assignments. And you'll see how people sign in, and how they're brought in. Think of this video as the map.

## 3. Beat one: users and roles (0:45)

**On screen.** Title: "The built-in roles". Four cards, each appearing as AiVA names the role: Administrator, Security Analyst, Compliance Officer, Read-Only, each with what it does. One line lands beneath: a role is a named bundle of permissions.

**AiVA.**
Start with users and roles. A program is run by people, and an administrator's job is to give each the right access, no more and no less.

Enterprise Vision ships a set of built-in roles that cover the common shapes. An Administrator runs the workspace. A Security Analyst works the findings and risk.

A Compliance Officer owns the control and framework work. And a Read-Only role is for people who need to see but not touch.

Each role also has a sensible home: the page a person of that role lands on. So an executive opens to a briefing, and an analyst to their queue.

Roles are a starting point, not a straitjacket. They're built from individual permissions, so you can grant exactly the combination a person needs.

Here's the definition to keep. A role is a named bundle of permissions. A person's access is the sum of the permissions in the roles they hold.

## 4. Beat two: the permission model (1:49)

**On screen.** Title: "Permissions, and working authority". Two panels. "Permission flags" on the left fills as AiVA names each: manage users, manage integrations, run scans, see everything. "The authority permissions" on the right fills with: assign an owner; set a treatment; approve an acceptance; declare an incident, manage controls. One line lands beneath: working authority commits the organization, so grant it most carefully.

**AiVA.**
Next, the permission model. Underneath the roles is a set of permission flags, each a specific capability: manage users, manage integrations, run scans, see everything.

Then there are the authority permissions, such as assign an owner, set a treatment, approve an acceptance, declare an incident or manage controls.

A person's effective access is the union of the permissions across all their roles. So giving someone a second role only ever adds capability.

A useful idea to hold is working authority: the cluster of permissions that let someone actually change the program. These are the permissions that commit the organization, and they are the ones to grant most carefully.

An analyst can do a great deal of useful work without any of them. Reserve them for the people who are meant to carry that weight.

A good test when granting a role: ask what the worst thing is that this person could now do, and whether that matches their responsibility.

## 5. Beat three: scoped and time-boxed access (2:55)

**On screen.** Title: "Scoped and time-boxed access". The lesson's own figure: an Analyst role and a Compliance role joining in a union of permissions, and a scoped assignment reaching its scope and everything below it. Four short notes appear beside it as AiVA speaks: a region, and everything beneath it; delegate without the keys to the whole estate; time-boxed, active only for a period; expires on its own.

**AiVA.**
Now two refinements that make access precise. The first is scope. An assignment can be bound to a scope.

So a regional lead has analyst authority over their region and everything beneath it, but not over the rest of the organization.

This is how a large program delegates, without handing everyone the keys to the whole estate.

The second is time. An assignment can be time-boxed, active only for a period. That's exactly what you want for a contractor, an auditor who needs access for a review, or anyone whose need is temporary.

Time-boxing is quietly important for hygiene. An assignment that expires on its own closes the gap, without anyone having to remember.

That's the kind of control that holds up, precisely because it does not depend on vigilance.

## 6. Beat four: identity and sign-in (3:50)

**On screen.** Title: "Identity and sign-in". Three columns, each appearing as AiVA reaches it: Sign-in (the shared identity provider, which brokers your organization's own sign-in behind it), Just-in-time provisioning (on first sign-in: a matching person, mapped to a role, on a claimed domain), Invitations (one by one: simple and fine for a small team). A box lands beneath: people not appearing on sign-in? Check the domain claim first.

**AiVA.**
Next, identity and sign-in. People reach the workspace through the platform's shared identity provider, which brokers an organization's own sign-in behind it.

In practice, an organization's existing identity provider can sit behind the shared one. So people use the login they already have.

When a verified email domain is claimed, just-in-time provisioning can bring a matching person in on first sign-in, mapped to a role, rather than waiting for an invitation.

Inviting people individually still works too. For a small team, invitations are simple and fine.

For a large organization, just-in-time provisioning on a claimed domain is what makes onboarding scale. So the right choice depends on how many people will come through, and how often.

One warning. Just-in-time provisioning only brings in people whose email domain is verified and claimed. If people are not appearing on sign-in as expected, check the domain claim first. It is the usual cause.

## 7. Beat five: guardrails (4:52)

**On screen.** Title: "Two guardrails, and one thing to plan around". Five rows, each appearing as AiVA reaches it: Local passwords (not the path), Break-glass (emergencies only), Directory sync (not built), Growth in people (just-in-time provisioning and invitations), and The audit question (who can do what, and why).

**AiVA.**
Last, two guardrails, and one thing to plan around.

First, local password sign-in is not the path. Access runs through real organizational identity, which keeps it tied to joiners and leavers.

Second, a tightly limited break-glass credential exists for emergencies. It's available only to the highest level, and behind a switch, for the rare case where normal sign-in is unavailable.

And the thing to plan around. Automated user provisioning through the common directory-sync standard is not built.

So growth in people is managed through just-in-time provisioning and invitations, rather than a directory sync.

Access is one of the places where your care is most visible to a security auditor. It answers the question every audit asks: who can do what, and why.

A workspace where every answer is deliberate passes that scrutiny without a scramble.

## 8. Recap (5:48)

**On screen.** "Three things to take with you", then three short lines: "Access is the union of a person's roles" · "Grant working authority most carefully" · "Sign-in runs through real organizational identity".

**AiVA.**
Three things to take with you.

Access is the union of a person's roles. A second role only ever adds capability.

Grant working authority most carefully. And scope and time-box assignments, so access doesn't outlive its reason.

And sign-in runs through real organizational identity. If people aren't appearing, check the domain claim first.

## 9. Handoff (6:11)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (run access), the knowledge check (five questions). Final card: "Next lesson: Signal sources and connectors".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty-five minutes in a workspace you can administer, or a demo: map the roles, scope an assignment, and time-box access.

Then take the knowledge check: five questions on this lesson. The next lesson is Signal sources and connectors. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| The contractor who left; the elevated role granted for one incident and never removed; the access that causes trouble is usually access that outlived its reason | Section 3, second paragraph |
| Giving each person the right access, no more and no less | Section 1, first sentence |
| The last lesson is "Setting up a workspace and its scopes" (its plan and its scope tree); this one is "People, roles and identity", the second of four | The course outline (`course.json`); lesson 1, section 1 ("the plan and the scope tree") |
| The four things the lesson covers | The lesson's objectives (`people-and-identity.json`) |
| Enterprise Vision ships a set of built-in roles that cover the common shapes: an Administrator who runs the workspace, a Security Analyst who works the findings and risk, a Compliance Officer who owns the control and framework work, and a Read-Only role for people who need to see but not touch | Section 1, first paragraph |
| Each role has a sensible home, the page a person of that role lands on, so an executive opens to a briefing and an analyst to their queue | Section 1, first paragraph |
| Roles are a starting point, not a straitjacket; they are built from individual permissions, so an administrator can grant exactly the combination a person needs | Section 1, second paragraph |
| The definition of a role, word for word | Section 1, "Definition" |
| Underneath the roles is a set of permission flags, each a specific capability: manage users, manage integrations, run scans, see everything; and the authority permissions such as assign an owner, set a treatment, approve an acceptance, declare an incident or manage controls | Section 2, first paragraph |
| A person's effective access is the union of the permissions across all their roles, so giving someone a second role only ever adds capability | Section 2, first paragraph; knowledge check 1 |
| Working authority: the cluster of permissions that let someone actually change the program; these are the permissions that commit the organization, and the ones to grant most carefully | Section 2, second paragraph; knowledge check 2 |
| An analyst can do a great deal of useful work without any of them; reserve them for the people who are meant to carry that weight | Section 2, second paragraph |
| A good test when granting a role: ask what the worst thing is that this person could now do, and whether that matches their responsibility | Section 2, second paragraph |
| **Two** refinements make access precise | Section 3, first sentence |
| An assignment can be bound to a scope, so a regional lead has analyst authority over their region and everything beneath it, but not over the rest of the organization; this is how a large program delegates without handing everyone the keys to the whole estate | Section 3, first paragraph; knowledge check 3 |
| An assignment can be time-boxed, active only for a period: what you want for a contractor, an auditor who needs access for a review, or anyone whose need is temporary | Section 3, first paragraph |
| Time-boxing is quietly important for hygiene; an assignment that expires on its own closes that gap without anyone having to remember; the kind of control that holds up precisely because it does not depend on vigilance | Section 3, second paragraph; knowledge check 4 |
| The figure: an Analyst role, a Compliance role, the union of permissions, a scoped assignment reaching its scope and everything below it | Section 2, the figure (the lesson's only `<svg>`, index 0) |
| People reach the workspace through the platform's shared identity provider, which brokers an organization's own sign-in behind it | Section 4, first paragraph |
| An organization's existing identity provider can sit behind the shared one, so people use the login they already have | Section 4, first paragraph (the two vendors the lesson names for sign-in are not said) |
| When a verified email domain is claimed, just-in-time provisioning can bring a matching person in on first sign-in, mapped to a role, rather than waiting for an invitation; inviting people individually still works too | Section 4, first paragraph |
| For a small team, invitations are simple and fine; for a large organization, just-in-time provisioning on a claimed domain is what makes onboarding scale; the right choice depends on how many people will come through and how often | Section 4, first paragraph |
| Just-in-time provisioning only brings in people whose email domain is verified and claimed; if people are not appearing on sign-in as expected, check the domain claim first; it is the usual cause | Section 4, "Watch out"; knowledge check 5 |
| **Two** guardrails | Section 4, second paragraph |
| Local password sign-in is not the path; access runs through real organizational identity, which keeps it tied to joiners and leavers | Section 4, second paragraph |
| A tightly limited break-glass credential exists for emergencies, available only to the highest level and behind a switch, for the rare case where normal sign-in is unavailable | Section 4, second paragraph |
| One thing to plan around: automated user provisioning through the common directory-sync standard is not built, so growth in people is managed through just-in-time provisioning and invitations rather than a directory sync | Section 4, second paragraph |
| Access is one of the places where an administrator's care is most visible to a security auditor, because it answers the question every audit asks: who can do what, and why; a workspace where every answer is deliberate passes that scrutiny without a scramble | Section 1, second paragraph |
| "So access doesn't outlive its reason" (recap; a summary in the script's words) | Section 3, second paragraph: the access that causes trouble is usually access that outlived its reason |
| "In practice": about **forty-five** minutes in a workspace you can administer, or a demo; map the roles, scope an assignment, time-box access | Section 5, first line and steps 1, 3 and 4 |
| The knowledge check has **five** questions | `people-and-identity.json`, `checks` |
| Next lesson: "Signal sources and connectors" | The course outline (`course.json`) |

No standard, law, date or price is said. No company is named other than AiVRIC; the only product named is Enterprise Vision, as the lesson names it.
