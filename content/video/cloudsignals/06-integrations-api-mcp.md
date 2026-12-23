# Video script: Integrations, the API and the MCP server

**Script, for approval.** CloudSignals: Cloud Posture & Compliance, lesson 6 of 6, the last lesson of the course. Follows `content/video/aiva-trainer-guide.md` and the models in `deal-cycle/` (`05-buying-process.md`, `08-renewal.md`) and `selling-aivric/04-discovery-demo.md`, and `pipeline/08-measurement.md` for how a course ends when its school continues. The Platform school continues, so the handoff points to its next course, RiskOps: Risk Operations, after the certificate. What is on screen, and when, is in `06-integrations-api-mcp.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/cloudsignals/integrations-api-mcp.html` |
| Target length | 6½ to 7 minutes (silent timing 6.46) |
| Spoken words | about 925 |
| Chapters | Integrations · The Distribution Center · The API · The MCP server · Writing over MCP |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "AY-vrick", SIEM: "sim", SOC: "sock" (all set in `_course.json`). API, MCP and AI are left as written; the voice reads them as letters. "REST API" is read as the word "rest" and then the letters. CloudSignals, RiskOps, Distribution Center and Harbor Group are read as written, as is "writeback". The course titles are written with "&" and a colon ("CloudSignals: Cloud Posture & Compliance", "RiskOps: Risk Operations"); the voice reads "&" as "and". Numbers are written as words (four kinds, one route, forty minutes, six lessons, eighty percent); on screen they are digits. This lesson adds no `say` entries. Not said: any other vendor's product name (see below), SOC 2, POA&M.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats: section 4 (the MCP server) is split in two, reading and then writing. **No other vendor's product is named by AiVA**, as the course brief requires: the lesson's named ticketing, chat, SIEM and security, and storage products are spoken only as those four kinds, Harbor Group's route is spoken as "a chat channel" and "tickets", and the Distribution Center's named destination (the lesson says "in particular" one office suite, landing documents in its document library or chat product) is spoken as "where people read them". Four of those names appear on screen once, inside the lesson's own figure in beat one. Also left to the lesson: that a ticket-queue team, a chat team and a SOC each want findings in their own place, in full; the examples of what gets built on the API (a data warehouse, a custom executive dashboard, a nightly job that pages someone); the phrase "walled garden"; that reading posture becomes "ambient"; the key term "opt-in flag", which the lesson defines as enabling a write capability "over the API or MCP" (the teaching text gates writes over MCP only; see the report); the five exercise steps in full; and the other key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one per paragraph: "A critical finding, waiting in a tab" with "Until someone notices" beneath it, then "It only helps where people act on it" with "A ticket, a message, a SIEM event". On the third paragraph they clear for the title card, "Integrations, the API and the MCP server".

**AiVA.**
A critical finding sits in the CloudSignals tab, waiting for someone to notice.

A finding only helps if it reaches the people and systems that act on it. As a ticket, a message, or a SIEM event.

This lesson gets findings and reports out of CloudSignals. And it shows how far to let an AI tool reach in.

## 2. Introduction (0:25)

**On screen.** Label "Lesson 6 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: route findings to the tools your team runs; publish reports through the Distribution Center; handle an API key safely; the MCP server, read-only by default.

**AiVA.**
Welcome back to the last lesson of CloudSignals: Cloud Posture & Compliance. The last lesson covered the Vision assistant and the AI briefs. This one is about integrations, the API and the MCP server.

You'll route findings to the tools your team already runs, publish reports through the Distribution Center, and handle an API key safely. Then the MCP server: its read-only default, and when to enable writeback.

## 3. Beat one: integrations (0:53)

**On screen.** Title: "Getting findings where work happens". The lesson's own figure, without its caption: CloudSignals on the left, and on the right ticketing, chat, SIEM, and the API and MCP server, each as the lesson labels it. Four notes arrive beside it as AiVA makes each point: ticketing, chat, SIEM, storage; confirm the state of the one you need; not every integration at once; start with one well-chosen route.

**AiVA.**
Start with integrations. CloudSignals connects out to the tools a team already runs. So a critical finding becomes a ticket, a message or a SIEM event, without anyone copying it by hand.

There are four kinds. Ticketing, so a finding becomes tracked work in the system engineers already use. Chat, for alerts where the team is already talking.

SIEM and security tools, so findings flow in alongside everything else a SOC correlates. And storage, for exporting results.

Harbor Group, the company this course follows, routes critical findings to a chat channel, and raises tickets for its high-severity work. Nothing waits for someone to notice.

Not every integration is identical in maturity. So confirm the state of the one you need, rather than assuming it is finished.

And don't turn on every integration at once. That produces so much noise that people mute all of it.

Start with one well-chosen route for your most urgent findings. Confirm it lands where you expect, and carries enough context to act on. Add others only as a real need appears.

## 4. Beat two: the Distribution Center (2:06)

**On screen.** Title: "The Distribution Center". Two panels. "Integrations" fills on the left: push individual findings; a ticket, a message or a SIEM event; to the tools a team already runs. "Distribution Center" fills on the right: publishes reports and evidence; to where people read them; retries on failure; no exporting and uploading each time. One line lands beneath: a transient outage does not silently drop the report leadership expects.

**AiVA.**
Next, the Distribution Center. Where integrations push individual findings, the Distribution Center publishes reports and evidence to where people read them.

It retries on failure. So a transient outage does not silently drop the report leadership was expecting.

This is how a scheduled posture report reaches a leadership channel, without a person exporting and uploading it each time.

## 5. Beat three: the API (2:30)

**On screen.** Title: "The API". Five ticked lines, each appearing as AiVA reaches it: a REST API, authenticated with API keys you create under Settings; the same findings and scores the interface shows; a key carries the access of whoever created it; one key per integration, out of source control and shared documents; rotate on a schedule, so a leaked key has a short life.

**AiVA.**
Now the API. Everything in the product is also reachable programmatically. CloudSignals exposes a REST API, authenticated with API keys you create under Settings.

So you can pull findings into your own pipeline, build a custom report, or wire posture into a workflow the built-in integrations do not cover.

The built-in integrations cover the common destinations. But every organization has one workflow that is its own. The API is how those get built.

The API reads the same findings and scores the interface shows. So the numbers never diverge from what the product reports.

Treat an API key like any credential: scope it, store it safely, and rotate it. A key carries the access of whoever created it.

So give each integration its own key, and you can revoke one without breaking the rest. Keep keys out of source control and shared documents.

And rotate them on a schedule, so a leaked key has a short life.

## 6. Beat four: the MCP server (3:36)

**On screen.** Title: "The MCP server". Three columns, each appearing as AiVA reaches it: by default, read-only tools (list findings, read compliance status, look up documentation); an engineer, in a coding assistant (would this change create a finding?); a leader, in a desktop assistant (the state of a framework, without logging in). The lesson's key term lands beneath: the read-only default, the safe default for MCP, where an assistant can read but not change.

**AiVA.**
Next, the MCP server. CloudSignals also runs a Model Context Protocol server. It lets AI tools, such as desktop assistants and coding agents, read your posture directly, in a controlled way.

By default, its tools are read-only. An assistant can list findings, read compliance status and look up documentation. But it cannot change anything.

That changes who can ask questions of your posture. An engineer can ask their coding assistant whether a change they're about to make would create a finding, without leaving their editor.

A leader can ask their desktop assistant for the state of a framework, without logging in.

So posture stops being something you go to a dashboard to consult. It becomes something the tools people already use can answer.

## 7. Beat five: writing over MCP (4:27)

**On screen.** Title: "Writing over MCP: gated on purpose". Four rows, built top to bottom as AiVA reaches each: writing (gated behind explicit opt-in); governance mode (a small set of decision tools, for exception and treatment requests); write flags (scan or credential writes each need their own flag turned on); and a caution (governance writeback is a real grant of authority, not a convenience toggle).

**AiVA.**
Last, writing over MCP. That reach is exactly why the write side is gated so deliberately.

Writing is gated behind explicit opt-in. A separate governance mode adds a small set of decision tools, for listing and deciding exception and treatment requests.

And scan or credential writes each need their own flag turned on.

Here is why. If writing were open by default, the same convenience would let an assistant quietly change decisions. That is a very different thing to hand out.

So the read-only default is the safe default. Turn on a write capability only when you have decided an assistant should be able to make that change.

And treat enabling governance writeback as a real grant of authority, not a convenience toggle.

## 8. Recap (5:18)

**On screen.** "Three things to take with you", then three short lines: "Send findings where people already work" · "An API key is a credential" · "Over MCP, read-only is the safe default".

**AiVA.**
Three things to take with you.

Send findings to where people already work. Start with one well-chosen route, not every integration at once.

Treat an API key like any credential. Scope it, store it safely, and rotate it.

And over MCP, read-only is the safe default. Enabling governance writeback is a real grant of authority.

## 9. Handoff (5:42)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (wire it up), the knowledge check (5 questions). Final card: "Course complete · Next course: RiskOps: Risk Operations".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty minutes in a demo or test workspace. Route one alert, publish a report, make a key, read over MCP, and reason about writeback.

Then take the knowledge check. When you've completed all six lessons and scored eighty percent across the knowledge checks, sign in to claim your certificate.

After your certificate, the next course in the Platform school is RiskOps: Risk Operations.

CloudSignals senses and publishes, and leaves the decisions to the stages downstream. Now you can get what it publishes to the people who decide.

Thank you for learning with me.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Nothing waits in the CloudSignals tab for someone to notice | Section 1, the Harbor Group paragraph |
| A finding only helps if it reaches the people and systems that act on it; a critical finding becomes a ticket, a message or a SIEM event without anyone copying it by hand | Section 1, first paragraph |
| Findings and reports leave CloudSignals | Section 2, the figure's caption |
| The last lesson is "The Vision assistant and the AI briefs"; this one is "Integrations, the API and the MCP server", the sixth of six | The course outline (`course.json`), lessons 5 and 6 |
| The four things the lesson covers | The lesson's objectives (`integrations-api-mcp.json`) |
| CloudSignals connects out to the tools a team already runs | Section 1, first paragraph |
| Four kinds (counted from the lesson's four tiles): ticketing, so a finding becomes tracked work in the system engineers already use; chat, for alerts where the team is already talking; SIEM and security tools; storage, for exporting results | Section 1, the four tiles (the product names in each tile are not said) |
| Findings flow into a SIEM alongside everything else a SOC correlates | Section 1, last paragraph |
| Harbor Group routes critical findings to a chat channel and raises tickets for its high-severity work, so nothing waits for someone to notice | Section 1, the Harbor Group paragraph (the lesson names the chat and ticketing products; the script does not) |
| Harbor Group is the company this course follows | Lesson 1 (`what-cloudsignals-is.html`), section 1 |
| Not every integration is identical in maturity, so confirm the state of the one you need rather than assuming it is finished | Section 1, the Harbor Group paragraph |
| Turning on every integration at once produces so much noise that people mute all of it; start with one well-chosen route for your most urgent findings, confirm it lands where you expect and carries enough context to act on, and add others only as a real need appears | Section 1, last paragraph |
| The figure: CloudSignals, ticketing, chat, SIEM, API and MCP server | Section 2, the figure (the lesson's only `<svg>`, index 0) |
| Where integrations push individual findings, the Distribution Center publishes reports and evidence to where people read them | Section 2, first sentence |
| It retries on failure, so a transient outage does not silently drop the report leadership was expecting | Section 2; knowledge check 2 |
| This is how a scheduled posture report reaches a leadership channel without a person exporting and uploading it each time | Section 2, last sentence |
| Everything in the product is also reachable programmatically; a REST API, authenticated with API keys you create under Settings | Section 3, first paragraph |
| Pull findings into your own pipeline, build a custom report, or wire posture into a workflow the built-in integrations do not cover | Section 3, first paragraph; knowledge check 3 |
| The built-in integrations cover the common destinations, but every organization has one workflow that is its own; the API is how those get built | Section 3, second paragraph |
| The API reads the same findings and scores the interface shows, so the numbers never diverge from what the product reports | Section 3, second paragraph |
| Treat an API key like any credential: scope it, store it safely, and rotate it | Section 3, first paragraph; key terms |
| An API key carries the access of whoever created it; give each integration its own key so you can revoke one without breaking the rest; keep keys out of source control and shared documents; rotate them on a schedule so a leaked key has a short life | Section 3, second paragraph |
| CloudSignals also runs a Model Context Protocol server, which lets AI tools such as desktop assistants and coding agents read your posture directly, in a controlled way | Section 4, first paragraph |
| By default its tools are read-only: an assistant can list findings, read compliance status and look up documentation, but it cannot change anything | Section 4, first paragraph; knowledge check 4 |
| It changes who can ask questions of your posture; an engineer can ask their coding assistant whether a change they are about to make would create a finding, without leaving their editor; a leader can ask their desktop assistant for the state of a framework without logging in | Section 4, second paragraph |
| Posture stops being something you have to go to a dashboard to consult and becomes something the tools people already use can answer | Section 4, second paragraph |
| On screen: the read-only default, where an assistant can read but not change | Section 6, key terms |
| That reach is exactly why the write side is gated so deliberately | Section 4, second paragraph |
| Writing is gated behind explicit opt-in; a separate governance mode adds a small set of decision tools, for listing and deciding exception and treatment requests; scan or credential writes each need their own flag turned on | Section 4, first paragraph |
| If writing were open by default, the same convenience would let an assistant quietly change decisions, which is a very different thing to hand out | Section 4, second paragraph |
| The read-only default is the safe default; turn on a write capability only when you have decided an assistant should be able to make that change; treat enabling governance writeback as a real grant of authority, not a convenience toggle | Section 4, "Watch out"; knowledge check 5 |
| About forty minutes in a demo or test workspace: route one alert, publish a report, make a key, read over MCP, reason about writeback | Section 5, first line and the five steps |
| The knowledge check has five questions (on screen) | `integrations-api-mcp.json` (five checks) |
| Certificate: all six lessons completed, eighty percent across the knowledge checks, sign in to claim | `course.json` (six lessons; `assessment.pass` is 80) and the certificate wording the site builds (`tools/build.mjs`), not the lesson |
| The next course in the Platform school is RiskOps: Risk Operations | `content/catalog.json` (the course after `cloudsignals` in the Platform school; live), not the lesson |
| CloudSignals senses and publishes, and leaves the decisions to the stages downstream | Lesson 1 (`what-cloudsignals-is.html`), section 1: "it senses, normalizes and publishes, and leaves the decisions to the stages downstream of it" |
