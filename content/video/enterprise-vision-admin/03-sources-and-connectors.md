# Video script: Signal sources and connectors

**Script, for approval.** Enterprise Vision Administration, lesson 3 of 4. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `03-sources-and-connectors.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/enterprise-vision-admin/sources-and-connectors.html` |
| Target length | 6½ to 7 minutes (silent timing 6.65) |
| Spoken words | about 950 |
| Chapters | Connecting the signals · The connector registry · Start with one source · Setting a sync schedule · Reading coverage honestly |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva" and AiVRIC: "Ayvrick"; AISignals: "A I Signals" (all set in `_course.json`). Enterprise Vision, RiskOps and CloudSignals are read as written, as are "read-only", "as-of times" and "least-privilege". "Chipped" (marked with a chip) is the lesson's word and is said as written. Numbers are written as words: two steps, one source, five sources, one cloud, forty minutes, five questions; on screen they are digits. The scenes file adds no `say` entry. Not said: any other vendor's product name (see below).

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 2 (the connector registry) is split in two: what is in the registry, then how to plan the connections. **No other vendor's product is named by AiVA or shown**, as the course brief requires. The registry's second connector carries another vendor's name in the lesson; the video describes it only by what the lesson says it brings ("device and vulnerability data, extending coverage beyond cloud posture"). The lesson's own figure prints that name, so the figure is not used; every beat is built from a standard template. The lesson's examples of further sources ("cloud-native security services and dedicated posture tools") are left out. Also not in the video: that the right cadence depends on how fast the connected estate actually changes rather than on a general rule; that cloud configuration does not change by the minute; the "steady heartbeat" sentence; that a strong number should reflect the whole estate and not just the easy half; two of the five "In practice" steps (connect read-only, confirm the sample estate), which the handoff does not list; and the key terms. The lesson names no example company, so the video names none.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A new workspace, and the screens aren't empty", then "A sample estate" with "Fictional devices, clearly chipped" beneath it, then "Until a real source is connected and synced". They clear for the title card: "Signal sources and connectors".

**AiVA.**
You open a new workspace, and the screens aren't empty. There are devices listed.

None of them is real. It's a sample estate: fictional devices, clearly chipped so no one mistakes them for real data.

The moment a real source is connected and synced, the sample estate gives way to your organization's actual posture.

Connecting those sources is an administrator's job. That's this lesson.

## 2. Introduction (0:27)

**On screen.** Label "Lesson 3 of 4" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: connect sources with read-only access; read the connector registry, live or planned; set a sync schedule; state coverage honestly.

**AiVA.**
Welcome back to Enterprise Vision Administration. The last lesson covered people, roles and identity. This one is about signal sources and connectors.

You'll connect sources with read-only access, and read the connector registry to tell live from planned. Then you'll set a sync schedule, and learn to state coverage honestly. Think of this video as the map.

## 3. Beat one: connecting the signals (0:50)

**On screen.** Title: "Connecting the signals". Two panels. "A sample estate" on the left fills as AiVA describes it: fictional devices, clearly chipped; connect the right sources, with the right access. "Read-only access" on the right fills with: Enterprise Vision reads posture; it never changes your estate; a reassurance for the teams who own the clouds. One line lands beneath: a connector is a configured, read-only link from Enterprise Vision to a signal source.

**AiVA.**
Start with why this is your job. Enterprise Vision reports on posture, but the posture has to come from somewhere.

Until a source is connected, a workspace runs on the sample estate. Getting the right sources connected, with the right access, is the step that turns a set-up workspace into a working program.

The guiding rule is the one from the practitioner course. Sources are granted read-only access, because Enterprise Vision reads posture. It never changes your estate.

For an administrator, that rule is also a reassurance to offer the teams who own the clouds being connected. Granting Enterprise Vision access does not give it the power to change anything, only to look.

That usually turns a nervous conversation about access into a short one.

Here's the definition to keep. A connector is a configured, read-only link from Enterprise Vision to a signal source, such as RiskOps.

## 4. Beat two: the connector registry (1:51)

**On screen.** Title: "The connector registry". Five rows, each appearing as AiVA reaches it: RiskOps (live today; the primary connection), Device data (beyond cloud posture), Cloud-security sources (planned), Metric sources (feeds for specific measures), and Planned, not live (a gap to design around, not a feature to assume).

**AiVA.**
Next, the connector registry. The connectors available to a workspace are listed in a registry, each with what it brings, and whether it is ready today.

RiskOps is the primary connection, live today. The Signals apps, CloudSignals and AISignals, publish their findings to RiskOps, which aggregates and normalizes them.

So this one connection brings in findings from every Signals app, the full cloud posture included.

Another connector brings device and vulnerability data, extending coverage beyond cloud posture.

Further cloud-security sources are planned, as the platform's data layer grows. And metric sources are feeds that supply specific measures, such as training completion or vulnerability counts, for the program's indicators.

Read the registry honestly. A connector that is planned rather than live is a gap to design around, not a feature to assume.

## 5. Beat three: start with one source (2:47)

**On screen.** Title: "Start with the source that covers the most". Three cards, each appearing as AiVA reaches it: Least privilege (whatever a source needs, it needs only in read-only form), Start with one (the source that covers the most, usually the connection to RiskOps), Then add the others (in order of how much coverage each brings). One line lands beneath: one source working well is further ahead than five all nearly connected.

**AiVA.**
Now, how to plan the connections. A complete picture of posture rarely comes from one place. Cloud posture is the backbone, but device security, training and other signals round it out.

Each connector reflects the same least-privilege principle in its own credentials. Whatever a source needs, it needs only in read-only form.

So grant each connector the minimum it requires and nothing more. That keeps the workspace's reach over the organization's systems as small as the job allows.

A sensible way to plan is to start from the one source that covers the most, usually the connection to RiskOps. Get it connected and syncing cleanly.

Then add the others in order of how much coverage each brings, rather than wiring everything at once and leaving several half-configured.

A program with one source working well is further ahead than one with five sources all nearly connected.

## 6. Beat four: setting a sync schedule (3:47)

**On screen.** Title: "Setting a sync schedule". A table built one row at a time: Manual (only when someone asks); Scheduled (every few hours, daily or weekly); Opt-in (nothing syncs until the workspace opts in); Daily (a sound default for most workspaces); Time stamp (every figure shows how fresh it is).

**AiVA.**
Next, the sync schedule. A connected source is read on a schedule the administrator sets.

The choices run from manual, where a sync happens only when someone asks, through every few hours, to daily or weekly.

Crucially, nothing is synced until a workspace opts in. Connecting a source and choosing to sync it are two steps. So you control both whether, and how often, data flows.

Choosing a cadence is the same trade-off as in CloudSignals. Too infrequent, and posture drifts between syncs. Too frequent on a large estate, and you spend effort for little new information.

Daily is a sound default for most workspaces, with a manual sync available whenever a change needs confirming.

Each sync is stamped with a time. So every figure the program shows carries an honest answer to the question of how fresh it is.

## 7. Beat five: reading coverage honestly (4:45)

**On screen.** Title: "Reading coverage honestly". Five ticked lines, each appearing as AiVA reaches it: one cloud connected means real posture for that cloud and nothing for the others; what is connected must match what the program claims to cover; a healthy score over half an estate misleads; state coverage alongside the score; before calling it complete, confirm what is connected and synced.

**AiVA.**
Last, reading coverage honestly, both to yourself and to the people reading the program.

A workspace with one cloud connected, and the rest still to come, has real posture for that cloud and nothing for the others. A report should make that plain.

The provenance chips and as-of times exist for exactly this. Your job is to make sure what is connected matches what the program claims to cover.

A posture score that looks healthy because half the estate is not yet connected is worse than no score, because it misleads.

The honest move is to state coverage alongside the score. And treat closing the coverage gap as a visible item of work, rather than a quiet omission.

So before anyone presents the program as complete, confirm which sources are actually connected and synced. A gap in coverage is a real risk to communicate, not a blank to leave unexplained.

## 8. Recap (5:48)

**On screen.** "Three things to take with you", then three short lines: "Sources get read-only access" · "Connecting and syncing are two steps" · "State coverage alongside the score".

**AiVA.**
Three things to take with you.

Sources are granted read-only access. Enterprise Vision reads posture, and never changes your estate.

Connecting and syncing are two steps. Nothing syncs until the workspace opts in, and daily is a sound default.

And state coverage alongside the score. A planned connector is a gap to design around, not a feature to assume.

## 9. Handoff (6:13)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (connect the signals), the knowledge check (five questions). Final card: "Next lesson: Launch, plans and the audit trail".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty minutes in a workspace you can administer, or a demo: read the registry, set a cadence, and state coverage.

Then take the knowledge check: five questions on this lesson. The next lesson is Launch, plans and the audit trail. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Until a source is connected, a workspace runs on a sample estate: fictional devices that keep the screens from being empty and are clearly chipped so no one mistakes them for real data | Section 1, first paragraph; knowledge check 1 |
| The moment a real source is connected and synced, the sample estate gives way to the organization's actual posture | Section 1, first paragraph |
| Connecting the sources is an administrator's job | Section 1, first sentence |
| The last lesson is "People, roles and identity"; this one is "Signal sources and connectors", the third of four | The course outline (`course.json`) |
| The four things the lesson covers | The lesson's objectives (`sources-and-connectors.json`) |
| Enterprise Vision reports on posture, but the posture has to come from somewhere | Section 1, first sentence |
| Getting the right sources connected, with the right access, is the step that turns a set-up workspace into a working program | Section 1, first paragraph |
| The guiding rule is the one from the practitioner course: sources are granted read-only access, because Enterprise Vision reads posture, it never changes your estate | Section 1, second paragraph |
| For an administrator, that rule is also a reassurance to offer the teams who own the clouds being connected: granting Enterprise Vision access does not give it the power to change anything, only to look, which usually turns a nervous conversation about access into a short one | Section 1, second paragraph |
| The definition of a connector, word for word | Section 1, "Definition" |
| The connectors available to a workspace are listed in a registry, each with what it brings and whether it is ready today | Section 2, first paragraph |
| RiskOps is the primary connection, live today; the Signals apps, CloudSignals and AISignals, publish their findings to RiskOps, which aggregates and normalizes them, so this one connection brings in findings from every Signals app, the full cloud posture included | Section 2, "RiskOps" |
| Another connector brings device and vulnerability data, extending coverage beyond cloud posture | Section 2, the second tile (its name, another vendor's, is not said or shown) |
| Further cloud-security sources are planned as the platform's data layer grows | Section 2, "Other cloud-security sources" |
| Metric sources: feeds that supply specific measures, such as training completion or vulnerability counts, for the program's indicators | Section 2, "Metric sources" |
| Reading the registry honestly: a connector that is planned rather than live is a gap to design around, not a feature to assume | Section 2, first paragraph; knowledge check 2 |
| A complete picture of an organization's posture rarely comes from one place; cloud posture is the backbone, but device security, training and other signals round it out | Section 2, paragraph after the tiles |
| Each connector reflects the same least-privilege principle in its own credentials: whatever a source needs, it needs only in read-only form; granting each connector the minimum it requires and nothing more keeps the workspace's reach over the organization's systems as small as the job allows | Section 2, paragraph after the tiles |
| A sensible way to plan: start from the one source that covers the most, usually the connection to RiskOps, get it connected and syncing cleanly, and add the others in order of how much coverage each brings, rather than wiring everything at once and leaving several half-configured | Section 2, paragraph after the tiles |
| A program with **one** source working well is further ahead than one with **five** sources all nearly connected | Section 2, last sentence |
| A connected source is read on a schedule the administrator sets; the choices run from manual, where a sync happens only when someone asks, through every few hours, to daily or weekly | Section 3, first paragraph |
| Nothing is synced until a workspace opts in; connecting a source and choosing to sync it are **two** steps, so an administrator controls both whether and how often data flows | Section 3, first paragraph; knowledge check 3 |
| Choosing a cadence is the same trade-off as in CloudSignals: too infrequent and posture drifts between syncs; too frequent on a large estate and you spend effort for little new information | Section 3, second paragraph |
| Daily is a sound default for most workspaces, with a manual sync available whenever a change needs confirming | Section 3, second paragraph; knowledge check 4 |
| Each sync is stamped with a time, so every figure the program shows carries an honest answer to the question of how fresh it is | Section 3, second paragraph |
| Be honest about coverage, both to yourself and to the people reading the program | Section 4, first sentence |
| A workspace with **one** cloud connected and the rest still to come has real posture for that cloud and nothing for the others, and a report should make that plain | Section 4 |
| The provenance chips and as-of times exist for exactly this; an administrator's job is to make sure what is connected matches what the program claims to cover | Section 4 |
| A posture score that looks healthy because half the estate is not yet connected is worse than no score, because it misleads | Section 4; knowledge check 5 |
| The honest move is to state coverage alongside the score, and to treat closing the coverage gap as a visible item of work rather than a quiet omission | Section 4 |
| Before anyone presents the program as complete, confirm which sources are actually connected and synced; a gap in coverage is a real risk to communicate, not a blank to leave unexplained | Section 4, "Watch out" |
| "In practice": about **forty** minutes in a workspace you can administer, or a demo; read the registry, set a cadence, state coverage | Section 5, first line and steps 1, 3 and 5 |
| The knowledge check has **five** questions | `sources-and-connectors.json`, `checks` |
| Next lesson: "Launch, plans and the audit trail" | The course outline (`course.json`) |

No standard, law, date or price is said. No company is named other than AiVRIC; the only products named are Enterprise Vision, RiskOps, CloudSignals, AISignals and the Signals apps, each as the lesson names it.
