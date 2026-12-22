# Video script: The estate: posture, assets, landscape and threats

**Script, for approval.** AiVRIC Enterprise Vision, lesson 2 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `02-the-estate.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/enterprise-vision/the-estate.html` |
| Target length | 6½ to 7 minutes |
| Spoken words | about 925 |
| Chapters | Connecting a signal source · The posture score · Assets and the landscape · Threats, triaged · Exposure |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva" and AiVRIC: "Ayvrick"; AISignals: "A I Signals"; ROAR: "roar" (all set in `_course.json`). CISA: "sis-uh", set in this lesson's own `say` list (the spelling other courses in this academy use). RiskOps, CloudSignals and Enterprise Vision are read as written. Harbor Group is read as written. Numbers are written as words: one connection, one formula, two pages, four views; "a zero" is said as a word. This lesson adds one `say` entry.

**Left to the written lesson.** The lesson has five teaching sections and the video has five beats, one each. Not in the video: the name of the other vendor's source the lesson gives as an example for device and vulnerability data (the video says only that other sources connect on the same page, and does not say or show the name); that the score is read by a business unit lead and by the board; that a relevant item carries through to a decision; "KEV" as an abbreviation; steps three and five of "In practice" (walk assets to landscape, change scope); and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "Posture score: No scan yet" with "Harbor Group, just connected to RiskOps" beneath; "Not a zero" with "And not perfect posture" beneath; "The first sync hasn't run" with "That is the usual reason". They clear for the title card: "The estate: posture, assets, landscape and threats".

**AiVA.**
Harbor Group has just connected Enterprise Vision to RiskOps. The posture score reads: No scan yet.

That isn't a zero. And it doesn't mean posture is perfect.

It usually means the first sync hasn't run.

Once it has, that one sync gives you four ways to read the estate.

## 2. Introduction (0:24)

**On screen.** Label "Lesson 2 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: connect a signal source; the posture score, and what moved it; Assets and Landscape; triage a threat.

**AiVA.**
Welcome back to AiVRIC Enterprise Vision. The last lesson covered what Enterprise Vision is, and where it sits in the platform. This one is about the estate.

You'll connect a signal source, and read the posture score and what moved it.

Then you'll tell Assets from Landscape, and triage a threat against what you run. Think of this video as the map.

## 3. Beat one: connecting a signal source (0:50)

**On screen.** Four cards in two columns, one at a time: "RiskOps, the main source" (one connection, every Signals app's findings); "The Connectors page" (each connector has a level: the full estate, or one domain); "Sample estate" (fictional devices, clearly chipped, until a source is connected); "No scan yet" (connected, never synced). One line lands beneath: No scan yet is not a zero.

**AiVA.**
Start with the source. Enterprise Vision shows posture, but it doesn't gather it. Before the estate means anything, you connect a signal source.

The main source is RiskOps. The Signals apps, CloudSignals and AISignals today, publish their findings to RiskOps, which aggregates and normalizes them.

So when Enterprise Vision connects to RiskOps, that one connection brings in findings from every Signals app. Other sources connect on the same page.

That's the Connectors page. Each connector has a level that tells you how much it brings. A posture source like RiskOps brings in the full estate. A narrower feed adds one domain.

Until a source is connected, the workspace runs on a sample estate: fictional devices, stood up so the screens aren't empty, and clearly chipped so no one mistakes them for real posture.

And a connected source that has never synced shows a No scan yet state, not a zero.

## 4. Beat two: posture, and what moved the score (1:54)

**On screen.** Two panels. "The number" fills on the left: one formula, everywhere; one score for the scope; with its as-of time; rolls up from every scanned account. "The movement" fills on the right: the trend over time; new and resolved findings; newly connected accounts. One line lands beneath: a trend more than a grade.

**AiVA.**
Next, the posture score. It's the organization's headline number: a severity-weighted pass ratio across every check, read for the scope you're standing in.

One formula computes it everywhere. So the number on the home page, on Posture and in the ROAR always agree.

The number is a single score for the scope, with its as-of time. It rolls up from every scanned account beneath the scope you're reading.

The movement is the trend over time, and the specific new findings, resolved findings or newly connected accounts that explain the change since the last read.

The score is useful less as a grade than as a trend. A drop is traced to the findings or accounts behind it, not left as a mystery.

And because the score is scope-aware, a drop in one region doesn't hide inside a healthy company-wide average when you stand in that region.

## 5. Beat three: assets and the landscape (2:58)

**On screen.** The lesson's own figure: RiskOps and all Signals apps feed a synced store with an as-of time, which feeds four views: Posture, Assets, Landscape, Threats. Four short notes appear beside it as AiVA speaks: Assets, the resource-level inventory; Landscape, the map with pass rate and open findings; exact at the account level; no link the map cannot see.

**AiVA.**
Now, what you actually run. One synced store feeds four views: the posture score, the inventory, the landscape map and the threat view. Two of those pages answer the question.

Assets is the inventory of scanned resources: every cloud resource the source found, with its findings. Find a specific bucket, cluster or database, and the findings attached to it.

Landscape is the estate drawn as a map of accounts, services and regions, each with its pass rate and open findings. You see where the weight of the estate, and of the risk, sits.

The landscape is honest about its own limits. Cloud and account rollups are exact. Service and region footprints are drawn from what has synced, never invented.

And a topology link between workloads appears only when a feed actually carries it. The map never draws a connection it can't see.

## 6. Beat four: threats, triaged against what you run (3:56)

**On screen.** Three steps in a row, one at a time: "The feed" (known-exploited data and security news); "Triage" (relevant or dismissed, and why); "Link" (to a risk in the register). One line lands beneath: intelligence that is never triaged is just a feed.

**AiVA.**
Next, threats. The Threats page brings in external intelligence, so the team works what deserves attention first.

It pulls known-exploited-vulnerability data and security news feeds. Sources include the CISA Known Exploited Vulnerabilities catalog.

But the point isn't the feed. It's the triage. Each item is marked relevant, and why, or dismissed, and why.

A relevant threat can be linked to a risk in the register. Then it stops being news, and becomes tracked work.

Make that call against the inventory you just read on Assets and Landscape. A threat that names a service you don't run is noise for you, however loud it is elsewhere.

The same item can be urgent for one organization and irrelevant to the next. The only way to know which you are is to read it against your own estate, not against the headline.

Triage is where that call gets made and written down. Intelligence that is never triaged is just a feed.

## 7. Beat five: exposure, where it is switched on (4:52)

**On screen.** Three columns, one at a time: "Exposure view" (an attack graph that joins assets into paths); "Critical Exposure" (a known-exploited issue lines up with a reachable asset); "The firm rule" (a match is confirmed by a person, never by the model alone). Then a definition box with the lesson's definition of the estate.

**AiVA.**
Last, exposure. Some workspaces also run an Exposure view: an attack graph that joins assets into paths.

It raises a Critical Exposure alert when a known-exploited issue lines up with a reachable asset.

It's a newer capability, switched on by a feature flag. And it keeps a firm rule: an asset identity match that feeds the graph is confirmed by a person, never by the model alone.

Treat exposure as a sharper lens on the same estate, not a separate source of truth.

And here's the definition to keep. The estate is everything the connected signals observe: the resources, their findings, the posture that rolls up from them, and the external threats that bear on them.

## 8. Recap (5:48)

**On screen.** "Three things to take with you", then three short lines: "One connection, every Signals app" · "Read the score as a trend" · "Triage against what you run".

**AiVA.**
Three things to take with you.

One connection to RiskOps brings in findings from every Signals app. And No scan yet is not a zero.

Read the score as a trend, for your scope, and trace what moved it.

Triage threats against what you run, and link the relevant ones to a risk in the register.

## 9. Handoff (6:12)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise, the knowledge check. Final card: "Next lesson: The control baseline and the crosswalk".

**AiVA.**
Now it's your turn. Work through the lesson below, then read the estate in the demo workspace: check the source, read the score and its cause, and triage one threat.

Then take the knowledge check. The next lesson is The control baseline and the crosswalk. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Harbor Group connects Enterprise Vision to RiskOps, but the posture score reads "No scan yet"; the first sync has not run | Knowledge check 1; Section 1, last paragraph and "Watch out" |
| A connected source that has never synced shows a No scan yet state, not a zero; an empty score usually means the first sync has not run, not that posture is perfect | Section 1, "Watch out" |
| One sync, four ways to read it | Section 3, the figure's title |
| The course is AiVRIC Enterprise Vision; the lesson is The estate: posture, assets, landscape and threats; the previous lesson is What Enterprise Vision is, and how it fits the platform | `course.json` |
| Connect a signal source; read the posture score and trace what moved it; tell the Assets inventory from the Landscape map; triage a threat | The lesson's objectives (`the-estate.json`) |
| Enterprise Vision shows posture, but it does not gather it; before the estate means anything, you connect a signal source | Section 1, first paragraph |
| The main source is RiskOps; the Signals apps, CloudSignals and AISignals today, publish their findings to RiskOps, which aggregates and normalizes them; one connection brings in findings from every Signals app | Section 1, first paragraph |
| Other sources connect on the same page | Section 1, first paragraph (the lesson's named example is not said) |
| You connect a source on the Connectors page; each connector has a level that tells you how much it brings; a posture source like RiskOps brings in the full estate, a narrower feed adds one domain | Section 1, second paragraph |
| Until a source is connected, the workspace runs on a sample estate: fictional devices stood up so the screens are not empty, clearly chipped so no one mistakes them for real posture | Section 1, second paragraph |
| The posture score is the organization's headline number, a severity-weighted pass ratio across every check, read for the scope you are standing in | Section 2, first paragraph |
| One formula computes it everywhere, so the number on the home page, on Posture and in the ROAR always agree | Section 2, first paragraph |
| The number: a single score for the scope, with its as-of time; it rolls up from every scanned account beneath the scope you are reading | Section 2, "The number" |
| The movement: the trend over time, and the specific new findings, resolved findings or newly connected accounts that explain the change since the last read | Section 2, "The movement" |
| Useful less as a grade than as a trend; a drop is traced to the findings or accounts behind it rather than left as a mystery | Section 2, first paragraph |
| The score is scope-aware; a drop in one region does not hide inside a healthy company-wide average when you stand in that region | Section 2, last paragraph |
| One synced store feeds the posture score, the inventory, the landscape map and the threat view | Section 3, the figure caption |
| On screen, the lesson's figure: RiskOps and all Signals apps, the synced store with its as-of time, and the four views | Section 3, the figure |
| Two pages answer the question "what do we actually run" | Section 3, first paragraph |
| Assets is the inventory of scanned resources: every cloud resource the source found, with its findings; find a specific bucket, cluster or database and the findings attached to it | Section 3, first paragraph and "Assets" |
| Landscape is the estate drawn as a map of accounts, services and regions, each with its pass rate and open findings, so you can see where the weight of the estate and the weight of the risk sit | Section 3, first paragraph |
| The landscape is honest about its own limits; cloud and account rollups are exact; service and region footprints are drawn from what has synced, never invented | Section 3, "Landscape" and the last paragraph |
| A topology link between workloads appears only when a feed actually carries it; the map never draws a connection it cannot see | Section 3, last paragraph |
| The Threats page brings in external intelligence so the team works what deserves attention first; it pulls known-exploited-vulnerability data and security news feeds | Section 4, first paragraph |
| Sources include the CISA Known Exploited Vulnerabilities catalog | Section 4, first list item |
| The point is not the feed itself but the triage; each item is marked relevant, and why, or dismissed, and why | Section 4, first paragraph and second list item |
| A relevant threat can be linked to a risk in the register so it stops being news and becomes tracked work | Section 4, first paragraph |
| The judgement is made against the inventory you just read on Assets and Landscape; a threat that names a service you do not run is noise for you, however loud it is elsewhere; triage is where that call gets made and written down | Section 4, last paragraph |
| The same item can be urgent for one organization and irrelevant to the next; the only way to know which you are is to read it against your own estate rather than against the headline | Section 4, last paragraph |
| Intelligence that is never triaged is just a feed | Section 4, last paragraph |
| Some workspaces also run an Exposure view, an attack graph that joins assets into paths and raises a Critical Exposure alert when a known-exploited issue lines up with a reachable asset | Section 5 |
| A newer capability, switched on by a feature flag; an asset identity match that feeds the graph is confirmed by a person, never by the model alone | Section 5 |
| Treat exposure as a sharper lens on the same estate, not a separate source of truth | Section 5 |
| The definition of the estate, word for word | Section 5, "Definition" |
| "In practice": check the source; read the score, then its cause; triage one threat; in the demo workspace | Section 6, the opening line and steps 1, 2 and 4 |
| The knowledge check has five questions (on screen only) | The lesson's knowledge check (`the-estate.json`) |
| Next lesson: "The control baseline and the crosswalk" | The course outline (`course.json`) |
