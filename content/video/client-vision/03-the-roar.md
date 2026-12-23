# Video script: Delivering the ROAR

**Script, for approval.** Client Vision for Providers, lesson 3 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `03-the-roar.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/client-vision/the-roar.html` |
| Target length | 6½ to 7 minutes (silent timing 6.67) |
| Spoken words | about 950 |
| Chapters | The ROAR and its sections · Fetch, normalize, persist, serve · Two sources, one seam · Connecting a source · Reading provenance |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "Ayvrick" and ROAR: "roar" (set in `_course.json`). The scenes file adds no `say` entry. Client Vision, RiskOps, Keystone Security and Meridian are read as written. "Connect & sync" is said "Connect and sync". The chip names Demo, No scan yet, Synced, Live and Projected are said as words; "Live", "a live sync" and "born live" must sound as "lyve" (rhymes with "five"), to be checked in the narrated render. "Five-by-five" is written in words; on screen it is "5×5". Numbers are written as words: nine sections, two kinds of source, the last four characters, five chips, forty-five minutes, five questions; on screen they are digits. Not said: GROC, AIRE, CISO.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 4 (connecting a source, and reading provenance) is split in two. The lesson's "Watch out" on figures that look suspiciously perfect is the cold open. Not in the video: that the ROAR "is what the client is really paying for" and that Client Vision would be judged by it; most of the long paragraph on the opportunity analysis (that it is where the report "earns its keep", the "verdict into a plan" image, and that advice "keeps a provider engagement renewing year after year"; the script keeps what an audit tells a client and what a ROAR adds, the ranking by value against effort, audited against advised, and the instruction to read it as carefully as the risk analysis); two of the five "In practice" steps (trace the pipeline, connect a source), which the handoff does not list; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "The figures look suspiciously perfect" with "A client's report, before a board meeting" beneath it, then "Check the sync history" with "Confirm the last successful live sync", then "A healthy report on a failed sync?" with "It should be impossible here, by design". They clear for the title card: "Delivering the ROAR".

**AiVA.**
You're about to present a client's report at a board meeting. And the figures look suspiciously perfect.

Before you present them, check the sync history. Confirm the last successful live sync.

A healthy-looking report on a failed sync should be impossible here, by design.

This lesson shows you why.

## 2. Introduction (0:20)

**On screen.** Label "Lesson 3 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: walk the report's sections; follow the pipeline behind it; the no-silent-fallback rule; read a provenance chip.

**AiVA.**
Welcome back to Client Vision for Providers. The last lesson covered onboarding a client workspace. This one is about delivering the ROAR.

You'll walk the report's sections, follow the pipeline behind it, learn the no-silent-fallback rule, and read a provenance chip.

## 3. Beat one: the ROAR and its sections (0:42)

**On screen.** Title: "The ROAR: the report your client reads". Six cards in three columns, filling as AiVA lists the nine sections: Executive summary; Scope; Risk landscape and findings; Risk and opportunity analysis; Remediation roadmap; Trends and appendix. One line lands beneath: the lesson's definition of the ROAR.

**AiVA.**
Start with the report itself. The ROAR, the Risk and Opportunities Assessment Report, is the flagship deliverable a provider gives each client.

It's the document a client's leadership reads to understand where they stand and what to do next. And it carries the provider's brand on the cover.

It runs as nine sections, from the headline to the detail. An executive summary. The scope, and how the assessment was done. The risk landscape. The findings.

Then a risk analysis on the familiar five-by-five scale, an opportunity analysis of the quick wins worth taking, and a remediation roadmap.

And last, the trends over time, and an appendix of evidence and accepted risks.

The opportunity analysis is what separates a ROAR from a plain audit report. An audit tells a client everything that is wrong. A ROAR also tells them what is most worth doing about it.

It ranks opportunities by the value they return against the effort they take, so the client's limited budget goes to the quick wins first.

A client who receives only problems feels audited. A client who receives a ranked set of next moves feels advised.

So read the opportunity analysis as carefully as the risk analysis before every delivery.

Here's the definition to keep. The ROAR is the branded, client-facing risk and opportunity report, generated from a client workspace's own data.

## 4. Beat two: fetch, normalize, persist, serve (2:05)

**On screen.** Title: "One clear path". Four steps in a row, each appearing as AiVA names it: Fetch, Normalize, Persist, Serve. One line lands beneath: every sync is stamped with a time.

**AiVA.**
Next, how the ROAR is generated. This lesson follows Keystone Security, the provider this course follows, delivering the ROAR for its client, Meridian.

And it focuses on the thing that makes the report trustworthy: knowing exactly where its numbers come from.

A report is only as good as the pipeline behind it, and Client Vision uses one clear path: fetch, normalize, persist, serve.

Data is fetched from the source, normalized into a consistent shape, persisted into the workspace's store, and then served to the report.

The report never reads the source directly. It reads the persisted store, which is what makes it fast, stable and consistent across every section.

And every sync is stamped with a time, so a figure always knows how fresh it is.

## 5. Beat three: two sources, one seam, no silent fallback (2:45)

**On screen.** The lesson's own figure: Live RiskOps and a Simulated feed on the left, both entering One sync seam, then the Persisted store, then the ROAR served; beneath, "A failed live sync is shown, never silently replaced with simulated numbers". Four short notes appear beside it as AiVA speaks: the live RiskOps connection; the simulated feed; both look the same; and no silent fallback.

**AiVA.**
Now the design choice that defines the product's honesty. The same sync seam accepts two kinds of source.

One is the live RiskOps connection. It brings in the client's real posture, from every Signals app that publishes to RiskOps.

The other is a simulated feed: a deterministic demo dataset, for showing the product before a client is connected.

Both produce a ROAR that looks the same. That's exactly why the next rule matters so much.

A live workspace never silently falls back to simulated numbers.

If a live sync fails, the failure is recorded in the sync history and shown on screen. The report does not quietly substitute fake data so the dashboard looks healthy.

This is the difference between a tool you can put in front of a client's board and one you cannot.

A provider's entire credibility rests on the client being able to trust that the numbers in their report are their numbers.

The no-silent-fallback rule is what protects that trust, even when something upstream breaks.

## 6. Beat four: connecting a source (4:00)

**On screen.** Title: "Connecting a source". Five ticked lines, each appearing as AiVA reaches it: on Settings, paste the connection key from the welcome pack; press Connect & sync; the status flips to Live; the key is sealed, and shown as its last 4 characters; deeper settings sit under an Advanced area.

**AiVA.**
Next, connecting a source. When a client is not born live, connecting them is deliberately simple.

On Settings, the client or the provider pastes the connection key from the welcome pack, and presses Connect & sync.

The app checks the server, pulls the first snapshot, and the status flips to Live.

The key is sealed before it is stored, and only ever shown as its last four characters. It can be removed in a couple of clearly labelled steps.

The deeper settings sit under an Advanced area, for operators: the server address, operational key references and raw connection diagnostics.

So for a client who was not born live, it's one key and one button.

## 7. Beat five: reading provenance (4:55)

**On screen.** Title: "The provenance chip". A table built one row at a time, from the lesson's list: Demo, No scan yet, Synced, Live and Projected, each with what it means. One line lands beneath: where did that number come from?

**AiVA.**
Last, reading provenance. Throughout the app, a provenance chip tells everyone what they're looking at, so a demo is never mistaken for live posture.

There are five. Demo is simulated data, for showing the product. No scan yet means connected, but never synced.

Synced means served from the store after a sync. Live means from this client's connected scanner.

And Projected marks figures that are projected rather than measured.

Reading the chip should become reflexive. It's the first thing to glance at on any report.

It's the one-word answer to the question that matters most before you trust a number: where did that number come from?

## 8. Recap (5:50)

**On screen.** "Three things to take with you", then three short lines: "Risks and opportunities, in one report" · "No silent fallback" · "Read the chip first".

**AiVA.**
Three things to take with you.

The ROAR pairs risks with opportunities in one report. Read the opportunity analysis as carefully as the risk analysis.

Two sources plug into one seam, and a live workspace never silently falls back to simulated numbers. A failed sync is shown.

And read the provenance chip first. It tells you where a number came from.

## 9. Handoff (6:15)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (deliver a ROAR), the knowledge check (five questions). Final card: "Next lesson: Delivery and the trust center".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about forty-five minutes in a provider demo or test workspace: walk the sections of a ROAR, read the chip, and find the sync history.

Then take the knowledge check: five questions on this lesson. The next lesson is Delivery and the trust center. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| If a client's figures look suspiciously perfect, check the sync history before you present them; a healthy-looking report on a failed sync should be impossible here by design; confirming the last successful live sync is a habit worth keeping before any board meeting | Section 3, "Watch out"; knowledge check, question 5 |
| Previous lesson: "Onboarding a client workspace" | The course outline (`course.json`) |
| The ROAR and its sections; the pipeline; the no-silent-fallback rule; reading provenance chips | The lesson's objectives (`the-roar.json`) |
| The ROAR, the Risk and Opportunities Assessment Report, is the flagship deliverable a provider gives each client; the document a client's leadership reads to understand where they stand and what to do next; it carries the provider's brand on the cover | Section 1, first paragraph |
| A sequence of sections from the headline to the detail: an executive summary, the scope and how the assessment was done, the risk landscape, the findings, a risk analysis on the familiar five-by-five scale, an opportunity analysis of the quick wins worth taking, a remediation roadmap, the trends over time, and an appendix of evidence and accepted risks | Section 1, second paragraph |
| **Nine** sections | The list in section 1, second paragraph, counted; "the nine-section ROAR" in the course outline (`course.json`). The lesson's own text does not give the number |
| The opportunity analysis is what separates a ROAR from a plain audit report: an audit tells a client everything that is wrong; a ROAR also tells them what is most worth doing about it, ranking opportunities by the value they return against the effort they take, so the client's limited budget goes to the quick wins first | Section 1, third paragraph |
| A client who receives only problems feels audited; a client who receives a ranked set of next moves feels advised; a provider should read the opportunity analysis as carefully as the risk analysis before every delivery | Section 1, third paragraph |
| The definition of the ROAR, word for word | Section 1, "Definition" |
| The lesson follows Keystone Security delivering Meridian's ROAR, and focuses on the thing that makes it trustworthy: knowing exactly where its numbers come from | Section 1, second paragraph |
| A report is only as good as the pipeline behind it; one clear path: fetch, normalize, persist, serve; data is fetched from the source, normalized into a consistent shape, persisted into the workspace's store, and then served to the report | Section 2 |
| The report never reads the source directly; it reads the persisted store, which is what makes it fast, stable and consistent across every section; every sync is stamped with a time, so a figure always knows how fresh it is | Section 2 |
| The design choice that defines the product's honesty; the same sync seam accepts **two** kinds of source: the live RiskOps connection, which brings in the client's real posture from every Signals app that publishes to RiskOps, and a simulated feed, a deterministic demo dataset for showing the product before a client is connected | Section 3, first paragraph; the figure |
| Both produce a ROAR that looks the same, which is exactly why the next rule matters so much | Section 3, first paragraph |
| A live workspace never silently falls back to simulated numbers; if a live sync fails, the failure is recorded in the sync history and shown on screen; the report does not quietly substitute fake data so the dashboard looks healthy; this is the difference between a tool you can put in front of a client's board and one you cannot | Section 3, second paragraph; the figure |
| A provider's entire credibility rests on the client being able to trust that the numbers in their report are their numbers; the no-silent-fallback rule is what protects that trust even when something upstream breaks | Section 3, second paragraph |
| When a client is not born live, connecting them is deliberately simple: on Settings, the client or the provider pastes the connection key from the welcome pack and presses Connect & sync; the app checks the server, pulls the first snapshot, and the status flips to Live | Section 4, first paragraph |
| The key is sealed before it is stored and only ever shown as its last **four** characters; it can be removed in a couple of clearly labelled steps | Section 4, first paragraph |
| The deeper settings, the server address, operational key references and raw connection diagnostics, sit under an Advanced area for operators | Section 4, first paragraph |
| "One key and one button" (a summary in the script's words) | Section 4, first paragraph: paste the connection key, press Connect & sync |
| A provenance chip tells everyone what they are looking at, so a demo is never mistaken for live posture | Section 4, second paragraph |
| **Five** chips. Demo: simulated data, for showing the product. No scan yet: connected, but never synced. Synced: served from the store after a sync. Live: from this client's connected scanner. Projected: figures that are projected rather than measured | Section 4, the five tiles; key terms, "Provenance chip" |
| Reading the chip should become reflexive: the first thing to glance at on any report, the one-word answer to the question that matters most before you trust a number, namely where that number came from | Section 4, second paragraph |
| "The ROAR pairs risks with opportunities in one report" | Section 1, third paragraph: "Pairing the risks with the opportunities, in one document drawn from the same data" |
| Two sources plug into one seam; a failed live sync is shown | The figure's caption |
| "In practice": about **forty-five** minutes in a provider demo or test workspace; walk the sections, read the chip, check the sync history | Section 5, "In practice" |
| The knowledge check has **five** questions | `the-roar.json`, `checks` |
| Next lesson: "Delivery and the trust center" | The course outline (`course.json`) |

No standard, law, date or price is said. The only companies named are Keystone Security and Meridian, the lesson's fictional provider and client. The only products named are Client Vision, RiskOps and the Signals apps, each as the lesson names it. No other vendor's product is said or shown.
