# Video script: Onboarding a client workspace

**Script, for approval.** Client Vision for Providers, lesson 2 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-onboarding-clients.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/client-vision/onboarding-clients.html` |
| Target length | 6½ to 7 minutes (silent timing 6.67) |
| Spoken words | about 950 |
| Chapters | Creating a client workspace · Born live · Access by authority · Client roles · Inviting, and how much to open |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "Ayvrick" (set in `_course.json`). The scenes file adds no `say` entry. Client Vision, RiskOps, Provider Console, Keystone Security and Meridian are read as written, as are the role names Client Admin, Client Executive, Client Ops Team and Client Auditor. "Born live" and "a live program" must sound as "lyve" (rhymes with "five"), and "read-only" as "reed only": both to be checked in the narrated render. "Join" is said as the name of the retired action. "Logins" is said as one word. Numbers are written as words: four roles, forty-five minutes, five questions; on screen they are digits. Not said: ROAR (the script says "the next lesson"), CISO, AIRE.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 4 (client users and their roles) is split in two: the four roles, and inviting a user and deciding how much to open up. The lesson's "Watch out" on provisioning and access is inside beat three. Not in the video: that the first step "matters more than it looks"; that the arrangement is "what makes it trustworthy to a client" and that the provider's power "is real, and it is accountable" (the script keeps "never invisibly"); the day a client asks, in a security review of its own, who at the provider can see its data; that the role model "exists so a provider can meet each client where they are"; that the roles "were there from the start"; two of the five "In practice" steps (make it born live, separate the two powers), which the handoff does not list; and the key terms, including "nav scope" and the "atomic accept".

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A client's first sign-in" with "Meridian, a new client of Keystone Security" beneath it, then "Their posture is already there" with "Not an empty shell, and not a demo", then "Nobody at Meridian touched a settings page". They clear for the title card: "Onboarding a client workspace".

**AiVA.**
Meridian is a new client of Keystone Security, the provider this course follows. Someone at Meridian signs in for the first time.

Their posture is already there. It's their real estate, not an empty shell, and not a demo.

And nobody at Meridian had to touch a settings page.

That's a workspace born live. Here's how you get there.

## 2. Introduction (0:20)

**On screen.** Label "Lesson 2 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: create a sealed client workspace; make it born live; access by authority, not Join; assign client roles.

**AiVA.**
Welcome back to Client Vision for Providers. The last lesson covered what Client Vision is, and its three levels. This one is about onboarding a client workspace.

You'll create a sealed client workspace, make it born live, see how access by authority replaced Join, and assign client roles.

## 3. Beat one: creating a client workspace (0:45)

**On screen.** Title: "Creating a client workspace". Three columns, each appearing as AiVA reaches it: Where (the Provider Console), What you set (a name, a slug, the brand and settings), What it is (a sealed environment, the boundary between clients). A box beneath holds the lesson's definition of a client workspace.

**AiVA.**
Start with creating a client workspace. Onboarding a client begins in the Provider Console.

There you create the client's workspace: its name, its slug, and the brand and settings it will run under.

From that moment, the client exists as a sealed environment on your console, ready for its program.

A workspace is the boundary that keeps one client's data from touching another's. Getting its identity right at creation saves confusion later.

Here's the definition to keep. A client workspace is the sealed environment a provider creates for one client, carrying that client's data, brand and program.

In this lesson, Keystone takes Meridian from an empty workspace to a live program.

Keep one goal in mind. The less the client has to do to get value, the better the onboarding. Client Vision is built so a provider can do nearly all of it on the client's behalf.

## 4. Beat two: born live (1:55)

**On screen.** The lesson's own figure: four steps in a row, Collect the key, Create workspace, Sync on creation, Client signs in. Four short notes appear beside it as AiVA speaks: a connection key on the create form; syncing from RiskOps from the instant it exists; the white-glove path; and the alternative, a key the client pastes in.

**AiVA.**
Next, born live. The best onboarding is one where the client's first sign-in already shows real data.

Client Vision supports this with a born-live workspace. When you create the workspace, the create form can take a connection key.

So the workspace is connected, and syncing the client's posture from RiskOps, from the instant it exists.

This is the white-glove path. Keystone collects Meridian's read-only connection key as part of its own onboarding paperwork, and enters the key when creating the workspace.

The alternative still works: hand the client a key to paste in themselves. That's covered in the next lesson.

But born live is the difference between, here is a tool, go set it up, and, here is your program, already running.

## 5. Beat three: access by authority, not by joining (3:00)

**On screen.** Title: "Access by authority, not by joining". Two panels. "Retired" on the left: Join, a membership in the client's workspace; older material that says Join is out of date. "Now" on the right fills as AiVA names each: a super administrator reaches every workspace; a provider administrator reaches the workspaces assigned to them; no membership needed; every entry audited, on the client's own trail. One line lands beneath: provisioning a client is not access to its data.

**AiVA.**
Now a piece of history, because it changed how provider access works.

An earlier version of Client Vision let an operator Join a client workspace, taking on a membership in it. That has been retired.

Access is now based on authority, not membership. A super administrator can reach every workspace. A provider administrator can reach the workspaces assigned to them, without being made a member of each one.

So if you read older material that tells you to Join a workspace, it is out of date.

And every entry is audited, on the client's own audit trail.

When a provider administrator opens a client's workspace to do work, that access is recorded where the client can see it.

One distinction to keep. Provisioning a client is not the same as having access to its data. Creating a workspace sets it up. Reaching into it to work is a separate, audited act.

The two are kept apart on purpose, so that setting up many clients does not silently grant data access to all of them.

So the provider can act on a client's behalf, but never invisibly.

## 6. Beat four: client users and their roles (4:15)

**On screen.** Title: "Client users and their roles". Four rows, each appearing as AiVA names the role: Client Admin, Client Executive, Client Ops Team and Client Auditor, each with what it does.

**AiVA.**
Next, client users and their roles. A client's own people get accounts too, with roles scoped to what a client should see.

Those roles are narrower than a provider's, and each shows the client only the sections its role covers. There are four.

Client Admin manages the client's own users and settings, including connecting or re-syncing the data source.

Client Executive reads the reports and the posture. It's the view a client's leadership wants.

Client Ops Team works the day-to-day findings and remediation on the client side.

And Client Auditor reads the record and the evidence, without changing it.

Keeping client roles distinct from provider roles is what lets a client safely have its own logins, without ever seeing the provider's console or another client.

## 7. Beat five: inviting a user, and how much to open up (5:10)

**On screen.** Title: "Inviting a user, and how much to open up". Four cards in two columns, each appearing as AiVA reaches it: The invitation, Report only, Working alongside you, Change it later. One line lands beneath: grant exactly the access that client wants, and no more.

**AiVA.**
Last, inviting a client user, and how much to open up. Inviting follows a clean path: an invitation, a token link, and an accept step.

That accept step adds the person's membership, their role and an audit entry, in one go.

How much you open up to a client is a relationship decision as much as a technical one.

Some clients want only to receive a report, and never log in. For them, a single Executive account, or none at all, is right.

Others want their own ops team working findings alongside you. There, Ops Team accounts make the engagement genuinely collaborative.

And a client that starts read-only can be given working access later, without any of the structure having to change.

So grant exactly the access that client wants and no more, and change it as the relationship deepens.

## 8. Recap (6:05)

**On screen.** "Three things to take with you", then three short lines: "Born live" · "Access by authority, not by joining" · "Four client roles, narrower than yours".

**AiVA.**
Three things to take with you.

Born live. Enter the client's connection key on the create form, and their first sign-in already shows real posture.

Access is by authority, not by joining. Join is retired, and every entry is audited on the client's own trail.

And client roles are narrower than a provider's: Admin, Executive, Ops Team and Auditor. Grant what the client wants, and no more.

## 9. Handoff (6:30)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (onboard a client), the knowledge check (five questions). Final card: "Next lesson: Delivering the ROAR".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty-five minutes in a provider demo or test workspace: create a workspace, open it as a provider administrator, and invite a client user.

Then take the knowledge check: five questions on this lesson. The next lesson is Delivering the ROAR. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Keystone Security onboards a new client, Meridian; the client's first sign-in already shows real data; Meridian's first view is its real estate, not an empty shell or a demo; the client never has to touch a settings page | Section 1, second paragraph; section 2, both paragraphs |
| Previous lesson: "What Client Vision is: one console, every client", which covers the three-level hierarchy | The course outline (`course.json`) |
| Create a sealed client workspace; born live; access by authority replaced Join; assign client roles | The lesson's objectives (`onboarding-clients.json`) |
| Onboarding begins in the Provider Console, where you create the client's workspace: its name, its slug, and the brand and settings it will run under; from that moment the client exists as a sealed environment on your console, ready for its program | Section 1, first paragraph |
| A workspace is the boundary that keeps one client's data from touching another's, and getting its identity right at creation saves confusion later | Section 1, first paragraph |
| The definition of a client workspace, word for word | Section 1, "Definition" |
| The lesson follows Keystone Security onboarding a new client, Meridian, from an empty workspace to a live program | Section 1, second paragraph |
| The less the client has to do to get value, the better the onboarding; Client Vision is built so that a provider can do nearly all of it on the client's behalf | Section 1, second paragraph |
| The best onboarding is one where the client's first sign-in already shows real data; a born-live workspace: the create form can take a connection key, so the workspace is connected, and syncing the client's posture from RiskOps, from the instant it exists | Section 2, first paragraph |
| The white-glove path: Keystone collects Meridian's read-only connection key as part of its own onboarding paperwork and enters the key when creating the workspace | Section 2, second paragraph |
| The alternative, handing the client a key to paste in themselves, still works and is covered in the ROAR lesson (the next lesson) | Section 2, second paragraph; `course.json` |
| Born live is the difference between "here is a tool, go set it up" and "here is your program, already running" | Section 2, second paragraph |
| An earlier version let an operator Join a client workspace, taking on a membership in it; that has been retired | Section 3, first paragraph |
| Access is now based on authority, not membership: a super administrator can reach every workspace, and a provider administrator can reach the workspaces assigned to them, without being made a member of each one; older material that says to Join is out of date | Section 3, first paragraph |
| Every entry is audited, on the client's own audit trail; when a provider administrator opens a client's workspace to do work, that access is recorded where the client can see it | Section 3, second paragraph |
| Provisioning a client is not the same as having access to its data; creating a workspace sets it up; reaching into it to work is a separate, audited act; kept apart on purpose, so that setting up many clients does not silently grant data access to all of them | Section 3, "Watch out" |
| The provider can act on the client's behalf, but never invisibly | Section 3, second paragraph |
| A client's own people get accounts too, with roles scoped to what a client should see; narrower than a provider's; each shows the client only the sections its role covers; **four** roles | Section 4, first paragraph and the four tiles |
| Client Admin: manages the client's own users and settings, including connecting or re-syncing the data source. Client Executive: reads the reports and the posture, the view a client's leadership wants. Client Ops Team: works the day-to-day findings and remediation on the client side. Client Auditor: reads the record and the evidence, without changing it | Section 4, the four tiles |
| Keeping client roles distinct from provider roles is what lets a client safely have its own logins without ever seeing the provider's console or another client | Section 4, paragraph after the tiles |
| Inviting follows a clean path: an invitation, a token link, and an accept step that adds the person's membership, role and an audit entry in one go | Section 4, paragraph after the tiles; knowledge check, question 5 |
| How much a provider opens up to a client is a relationship decision as much as a technical one; some clients want only to receive a report and never log in: a single Executive account, or none at all; others want their own ops team working findings alongside the provider: Ops Team accounts make the engagement genuinely collaborative | Section 4, last paragraph |
| Grant exactly the access that client wants and no more, and change it as the relationship deepens; a client that starts read-only can be given working access later without any of the structure having to change | Section 4, last paragraph |
| "In practice": about **forty-five** minutes in a provider demo or test workspace; create a workspace, open it as a provider administrator, invite a client user | Section 5, "In practice" |
| The knowledge check has **five** questions | `onboarding-clients.json`, `checks` |
| Next lesson: "Delivering the ROAR" | The course outline (`course.json`) |

No standard, law, date or price is said. The only companies named are Keystone Security and Meridian, the lesson's fictional provider and client; the only products named are Client Vision, RiskOps and the Provider Console, each as the lesson names it. No other vendor's product is said or shown.
