# Video script: Setting up a workspace and its scopes

**Script, for approval.** Enterprise Vision Administration, lesson 1 of 4, the first video of the course. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `01-setup-and-scopes.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/enterprise-vision-admin/setup-and-scopes.html` |
| Target length | 6½ to 7 minutes (silent timing 6.69) |
| Spoken words | about 960 |
| Chapters | Starting a workspace · Plans · The scope tree · Binding accounts · Getting it right early |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva" and AiVRIC: "Ayvrick" (set in `_course.json`). Enterprise Vision, Free and Standard are read as written. AI in capitals is read as letters. "Read-model", "self-registration" and "rollups" are read as written. Numbers are written as words: two ways, one connected account, five cloud accounts, one framework, one root, forty minutes, five questions; on screen they are digits. The scenes file adds no `say` entry. Not said: any acronym in the course list other than AiVA, AiVRIC and AI.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 3 (building the scope tree) is split in two: the tree and its kinds, then binding accounts. The "Watch out" from section 4 (model the tree on the organization, not on your cloud accounts) is said in the binding beat, where accounts are on screen. Not in the video: that planning for the Free plan's token budget avoids narratives that stop generating partway through a busy month; that a program built on a hasty setup generates friction no later configuration fully removes; the sentence that these decisions repay a little thought before the first user signs in; two of the five "In practice" steps (bind an account, test a rollup), which the handoff does not list; and the key terms. The lesson names no example company, so the video names none.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Free plan: 1 connected account" with "The program: 5 cloud accounts" beneath it, then "No setting will fix that" with "The fix is a plan change", then "Decisions made once" with "And lived with for a long time". They clear for the title card: "Setting up a workspace and its scopes".

**AiVA.**
Your workspace is on the Free plan, with one connected account. Your program runs across five cloud accounts.

No setting will fix that. The fix is a plan change, not a configuration tweak.

Setup decisions like this one are made once, and lived with for a long time.

This lesson is about getting them right.

## 2. Introduction (0:23)

**On screen.** AiVA's portrait and name, with the label "AI presenter". Then three things the lesson covers, one line each, as AiVA names them, and a line saying the full lesson is on this page.

**AiVA.**
I'm AiVA, AiVRIC's AI guide, and I'll be your trainer for Enterprise Vision Administration.

In this lesson you'll learn how a workspace comes into being and what a domain claim does, how to read a plan's limits, and how to build a scope tree that mirrors your organization.

The full lesson is on this page, with an exercise and a knowledge check. Think of this video as the map.

## 3. Beat one: starting a workspace (0:52)

**On screen.** Title: "Two ways a workspace begins". Two panels. "Created by AiVRIC" on the left fills as AiVA describes it: a standard workspace; the usual path for a customer. "Self-registration" on the right fills with: a verified company email; creates the organization and its first administrator; claims the email domain; behind a switch. One line lands beneath: the domain claim establishes that people with that company email belong to this organization.

**AiVA.**
Start with how a workspace comes into being. Every Enterprise Vision program begins with a workspace, and there are two ways one is created.

The first: AiVRIC creates the organization as a standard workspace. That's the usual path for a customer.

The second is self-registration, where it's enabled. A person signs up with a verified company email. That creates the organization, makes them its first administrator, and claims their email domain.

Self-registration sits behind a switch, so not every deployment offers it. Knowing which path your workspace came through tells you where its first account and its domain claim came from.

The domain claim matters more than it first appears. It establishes that people with that company email belong to this organization. That's what later allows people to be brought in automatically, rather than invited one by one.

Here's the definition to keep. A workspace is one organization's Enterprise Vision environment, created by AiVRIC or through self-registration, and identified by its claimed email domain.

## 4. Beat two: plans (2:00)

**On screen.** Title: "The plan sets the limits". Five rows, each appearing as AiVA reaches it: Free (the self-serve start, with its limits), Members (never limited), Standard (for an organization AiVRIC creates), Upgrading (a conversation rather than a button), and AI allowance (modest on Free).

**AiVA.**
Next, plans. A workspace runs on a plan, and the plan sets the limits an administrator works within.

Free is the self-serve starting point. A single connected account, a shorter history, one framework in full, on-demand or weekly sync, and a modest monthly AI token allowance.

Members are never limited, so a whole team can use it.

Standard is the plan for an organization AiVRIC creates, with a larger AI allowance and the room a real program needs. The upgrade path from Free is a conversation rather than a button.

The AI allowance is part of this too. A program that leans heavily on AI-written narratives will feel the Free plan's modest token budget quickly.

So treat the plan as a real constraint to design around, not a detail. Knowing its limits up front saves building a structure the plan cannot carry.

## 5. Beat three: the scope tree (2:59)

**On screen.** Title: "The scope tree: five kinds of scope". Five cards, each appearing as AiVA names the kind: Organization, Business unit, Subsidiary, Region, Environment. One line lands beneath: a business unit should be a real business unit; a region, a real region.

**AiVA.**
Now the most consequential setup decision: the scope tree. It's the model of the organization's internal structure that every report and read-model filters through.

Enterprise Vision gives each workspace one root, and lets an administrator build a tree of scopes beneath it, of defined kinds.

The kinds are organization, business unit, subsidiary, region and environment. They exist so the tree can mirror how the business is actually shaped and governed.

So match the kinds to reality rather than inventing them. A business unit should be a real business unit. A region should be a real region.

Then, when a unit lead or a regional lead reads their view, it corresponds to the part of the business they actually answer for.

A tree of abstract or arbitrary scopes gives technically correct rollups that no human recognizes. That defeats the purpose of having a tree at all.

## 6. Beat four: binding accounts (3:59)

**On screen.** Title: "Accounts bind to the tree". The lesson's own figure: Organization at the top, Business unit A and Business unit B beneath it, an EU region, Production environments, and "cloud accounts bind here" at the leaves. Four short notes appear beside it as AiVA speaks: an unbound account counts at the root; reports carry their scope; model it on the organization; accounts come and go.

**AiVA.**
Next, binding accounts. A cloud account is bound to the scope it belongs to, usually an environment.

An account left unbound counts at the root.

Snapshots and reports carry the scope they were produced for. So once the tree is right, the same control or risk reads for one business unit, or for the whole organization, without any rework.

One warning. Do not model the scope tree on your cloud accounts. Model it on the organization. Accounts bind to the tree, not the other way round.

Accounts are migrated, renamed and retired all the time. A business unit changes far less often.

So anchoring the tree to the organization gives it a stability the cloud estate never has. A tree shaped like your business keeps making sense as accounts come and go.

## 7. Beat five: getting it right early (4:54)

**On screen.** Title: "Sketch it the way leadership reads it". Three columns, each appearing as AiVA names it: by business unit, for the unit leads; by region, where law and residency differ; at the root, rolled up for the board. A box lands beneath: sketch the tree on paper, with a leader; cheap to redraw there, expensive to restructure once a program is running on it.

**AiVA.**
Last, why getting it right early pays off. The scope tree is the one setup decision that is painful to change later, because so much hangs off it.

Who sees what. How reports roll up. Where accounts attach.

So sketch the tree to match how leadership actually wants to see the program. By business unit for the unit leads. By region where law and residency differ. Rolled up at the root for the board.

A tree that mirrors the real organization is invisible. One that does not shows up as a constant friction, of reports that don't match how people think about the business.

So sketch the tree on paper with a leader before you build it. It's cheap to redraw on paper, and expensive to restructure once a program is running on it.

## 8. Recap (5:50)

**On screen.** "Three things to take with you", then three short lines: "A workspace's identity starts at creation" · "The plan is a real constraint" · "Model the tree on the organization".

**AiVA.**
Three things to take with you.

A workspace's identity starts at creation. The domain claim is what later lets people be brought in automatically.

The plan is a real constraint. Know its limits before you build on it.

And model the scope tree on the organization, not on your cloud accounts. It's the one setup decision that is painful to change later.

## 9. Handoff (6:16)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (set up the foundation), the knowledge check (five questions). Final card: "Next lesson: People, roles and identity".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty minutes in a workspace you can administer, or a demo: find the origin, read the plan, and sketch the tree.

Then take the knowledge check: five questions on this lesson. The next lesson is People, roles and identity. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| A workspace on Free with **one** connected account and a program across **five** cloud accounts: the fix is a plan change, not a configuration tweak | Section 2, last paragraph; knowledge check 2 |
| These are decisions an administrator makes once and lives with for a long time | Section 1, second paragraph |
| The three things the lesson covers | The lesson's objectives (`setup-and-scopes.json`) |
| Every Enterprise Vision program begins with a workspace, and there are **two** ways one comes into being | Section 1, first paragraph |
| AiVRIC creates the organization as a standard workspace, the usual path for a customer | Section 1, first paragraph |
| Self-registration, where it is enabled: signing up with a verified company email creates the organization, makes the person its first administrator, and claims their email domain | Section 1, first paragraph |
| Self-registration sits behind a switch, so not every deployment offers it; knowing which path your workspace came through tells you where its first account and its domain claim came from | Section 1, first paragraph |
| The domain claim matters more than it first appears: it establishes that people with that company email belong to this organization, which later allows people to be brought in automatically rather than invited one by one | Section 1, second paragraph; knowledge check 1 |
| The definition of a workspace, word for word | Section 1, "Definition" |
| A workspace runs on a plan, and the plan sets the limits an administrator works within | Section 2, first sentence |
| Free: the self-serve starting point; a single connected account, a shorter history, **one** framework in full, on-demand or weekly sync, a modest monthly AI token allowance; members are never limited, so a team can all use it | Section 2, "Free" |
| Standard: the plan for an organization AiVRIC creates, with a larger AI allowance and the room a real program needs; the upgrade path from Free is a conversation rather than a button | Section 2, "Standard" |
| A program that leans heavily on AI-written narratives will feel the Free plan's modest token budget quickly | Section 2, last paragraph |
| The plan is a real constraint to design around, not a detail; knowing its limits up front saves building a structure the plan cannot carry | Section 2, last paragraph |
| The scope tree is the most consequential setup decision: the model of the organization's internal structure that every report and read-model filters through | Section 3, first paragraph |
| Each workspace has **one** root, and an administrator builds a tree of scopes beneath it, of defined kinds | Section 3, first paragraph |
| The kinds (five, counted from the list): organization, business unit, subsidiary, region and environment; they exist so the tree can mirror how the business is actually shaped and governed | Section 3, paragraph after the figure; key terms, "Scope kind" |
| Match the kinds to reality rather than inventing: a business unit should be a real business unit, a region a real region, so a unit lead's or regional lead's view corresponds to the part of the business they actually answer for | Section 3, paragraph after the figure |
| A tree of abstract or arbitrary scopes gives technically correct rollups that no human recognizes, which defeats the purpose of having a tree at all | Section 3, paragraph after the figure |
| A cloud account is bound to the scope it belongs to, usually an environment; an account left unbound counts at the root | Section 3, paragraph after the figure; knowledge check 4 |
| Snapshots and reports carry the scope they were produced for, so once the tree is right the same control or risk reads for one business unit or the whole organization without any rework | Section 3, paragraph after the figure |
| Do not model the scope tree on your cloud accounts; model it on the organization; accounts bind to the tree, not the other way round | Section 4, "Watch out" |
| Accounts are migrated, renamed and retired all the time; a business unit changes far less often; anchoring the tree to the organization gives it a stability the cloud estate never has; a tree shaped like your business keeps making sense as accounts come and go | Section 4, "Watch out" |
| The figure: organization, business units, an EU region, Production, cloud accounts bound at the leaves | Section 3, the figure (the lesson's only `<svg>`, index 0) |
| The scope tree is the one setup decision that is painful to change later, because so much hangs off it: who sees what, how reports roll up, where accounts attach | Section 4, first paragraph; knowledge check 5 |
| Sketch the tree to match how leadership actually wants to see the program: by business unit for the unit leads, by region where law and residency differ, rolled up at the root for the board | Section 4, first paragraph |
| A tree that mirrors the real organization is invisible; one that does not shows up as a constant friction of reports that do not match how people think about the business | Section 4, first paragraph |
| Sketch the tree on paper with a leader before building it: cheap to redraw on paper, expensive to restructure once a program is running on it | Section 4, first paragraph |
| A workspace's identity starts at creation (recap) | Section 1, second paragraph |
| "Know its limits before you build on it" (a summary in the script's words) | Section 2, last paragraph: knowing the plan's limits up front saves building a structure the plan cannot carry |
| "In practice": about **forty** minutes in a workspace you can administer, or a demo; find the origin, read the plan, sketch the tree | Section 5, first line and steps 1 to 3 |
| The knowledge check has **five** questions | `setup-and-scopes.json`, `checks` |
| Next lesson: "People, roles and identity" | The course outline (`course.json`) |

No standard, law, date or price is said. No company is named other than AiVRIC; the only product named is Enterprise Vision, as the lesson names it.
