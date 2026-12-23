# Video script: Incident response and governance documents

**Script, for approval.** AiVRIC Enterprise Vision, lesson 5 of 6. Follows `content/video/aiva-trainer-guide.md` and the models in `deal-cycle/` (`02-discovery.md`, `05-buying-process.md`) and `selling-aivric/04-discovery-demo.md`. What is on screen, and when, is in `05-respond-and-govern.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/enterprise-vision/respond-and-govern.html` |
| Target length | 6½ to 7 minutes (silent timing 6.48) |
| Spoken words | about 925 |
| Chapters | Declaring an incident · The response timeline · Evidence, contacts, plans · Governance documents · The frozen version |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "AY-vrick" (set in `_course.json`). PDF and GRC are left as written; the voice reads them as letters. Enterprise Vision, Governance Docs and Harbor Group are read as written. The phase names (declared, triage, containment, eradication, recovery, post-incident, closed), the custody steps (registered, accessed, verified, exported, transferred) and the document states (draft, in review, approved, published, retired) are ordinary words; "triage" is the one the voice could stress oddly ("TREE-ahzh"). The two permissions are said as hyphenated words: "declare-incident" and "respond-incident". Numbers are written as words (two in the morning, three things, one response plan, five playbooks, three runbooks, five questions); on screen they are digits. Not said: the reference format INC-YYYY-NNN (on screen only; AiVA says "a reference"), and "master ISPPS", one of the document types, which the voice would have to spell. This lesson adds no `say` entries.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats: section 4 (governance documents and their lifecycle) is carried by two beats, the lifecycle first and the frozen published version second. Not said: the example of joining a call and hearing "we are in containment, moving to eradication"; that skipping ahead is one of the most common ways an incident reopens a week later; that the timeline removes the temptation to tidy the story; the example of a log file with and without a custody trail (verified against a hash, exported only to named people); that such a team can show it did what it had decided in calmer times it would do; the document types standard (as a type), master ISPPS, enterprise policy, process and plan; the five exercise steps in full and the forty minutes they take; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "2 in the morning. Something has gone wrong." with "Harbor Group, in the demo workspace" beneath it, then "Declaring an incident: one click", then "Every action, on one record" with "Entries added, never edited or deleted". They clear for the title card, "Incident response and governance documents".

**AiVA.**
It's two in the morning, and something has gone wrong at Harbor Group, the fictional company in the demo workspace.

In Enterprise Vision, declaring an incident is one click away.

From that moment, every action is gathered onto a single record. Entries are added, never edited or deleted.

This lesson shows you how that record is built, and what outlasts it.

## 2. Introduction (0:26)

**On screen.** Label "Lesson 5 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: declare an incident; the phases, on the append-only timeline; what makes a response hold up; a governance document's lifecycle.

**AiVA.**
Welcome back to AiVRIC Enterprise Vision. The last lesson covered decisions, risk appetite, and the plan of action and milestones. This one is about incident response and governance documents.

You'll declare an incident, follow its phases on the append-only timeline, and see what makes a response hold up afterward. Then you'll move a governance document through its lifecycle.

## 3. Beat one: declaring an incident (0:50)

**On screen.** Title: "Declaring an incident". Four cards, two by two, each appearing as AiVA reaches it: the incident beacon (in the header, one click away); two permissions (declare-incident to open, respond-incident to work); a reference (INC-YYYY-NNN); a severity (critical, high, medium or low). One line lands beneath: a declared, tracked event, with an append-only timeline of every response action.

**AiVA.**
Start with declaring an incident. When something goes wrong, the workspace needs to become an incident command surface in one step.

So Enterprise Vision keeps an incident beacon in the header. Declaring an incident is always one click away, at two in the morning as much as in a drill.

Declaring is gated. It takes the declare-incident permission to open an incident, and the respond-incident permission to work it. So the right people act, and the record shows who did.

Each incident gets a reference, and a severity of critical, high, medium or low.

From the moment it's declared, the incident has one job: to gather every action onto a single, trustworthy record.

So here's the definition. An incident in Enterprise Vision is a declared, tracked event with a reference, a severity and an append-only timeline of every response action.

## 4. Beat two: the response timeline (1:49)

**On screen.** Title: "The response timeline". The lesson's own figure: seven phases along one line (Declared, Triage, Containment, Eradication, Recovery, Post-incident, Closed), with its own line beneath: every action is appended with its time and author; nothing is edited or removed. Four notes arrive beside it as AiVA makes each point: entries added, never edited or deleted; the phases say where the response stands; lessons captured before it closes; the first draft of the review.

**AiVA.**
Next, the response timeline. An incident moves through a fixed sequence of phases. It's declared. Then come triage, containment, eradication and recovery. Then post-incident, and closed.

The whole response is recorded on an append-only timeline. Entries are added, never edited or deleted. So the record of what happened, and when, can't be quietly rewritten afterward.

The phases aren't just labels. They tell everyone where the response stands and what the next move is.

They also stop a team skipping ahead: declaring victory, and recovering before the cause has actually been removed.

The post-incident phase is where the lessons are captured, before the incident closes.

And because the timeline is append-only, it doubles as the first draft of the post-incident review. There's no separate reconstruction from memory and chat logs. What was done, when, and by whom is already there.

That saves hours after a tiring incident.

## 5. Beat three: evidence, contacts and what is ready in advance (2:50)

**On screen.** Title: "What makes a response hold up afterward". Three columns, one for each thing in the incident record, as AiVA names them: Evidence with custody (registered, accessed, verified, exported, transferred); A call list (the contacts to reach, in one place); A resource catalog (response plans, playbooks and runbooks). A box beneath fills with the starter set: 1 response plan, 5 playbooks, 3 runbooks.

**AiVA.**
Now, what makes a response hold up afterward. There are three things, and all three are in the incident record.

First, evidence with custody. Each piece of evidence carries a custody log: registered, accessed, verified, exported, transferred. You can show not just what the evidence is, but who handled it and when.

Second, a call list: the contacts to reach during a response, in one place. So nobody is hunting for a phone number mid-incident.

Third, a resource catalog: response plans, playbooks and runbooks, kept where the team can reach them.

The workspace ships a starter set of one response plan, five playbooks and three runbooks. So a new program isn't starting from a blank page.

And a response that follows a pre-agreed plan is both faster on the night and easier to defend afterward.

With an auditor, the difference is usually custody: being able to prove the evidence was handled cleanly, not just that it exists.

## 6. Beat four: governance documents and their lifecycle (3:56)

**On screen.** Title: "Governance documents and their lifecycle". Five steps in a row, from the lesson's list, each appearing as AiVA names it: Draft (being written, not yet in force), In review (out for approvals), Approved (signed off, ready to publish), Published (in force; this version is frozen), Retired (replaced or withdrawn, kept for the record). One line lands beneath: you can always show exactly what was in force at a given time.

**AiVA.**
Next, governance documents. Incidents pass. The program's written governance stays.

The Governance Docs studio is where policies, standards and the rest are authored and kept current. Documents come in types, such as policy, guideline, procedure and charter, matching the hierarchy the GRC course taught.

What makes the studio more than a text editor is the lifecycle. A document moves through defined states.

Draft: being written, not yet in force. In review: out for the approvals the document needs. Approved: signed off, ready to publish.

Published: in force, and this version is frozen. And retired: replaced or withdrawn, kept for the record.

A version freezes when it's published. So you can always show exactly what was in force at a given time.

## 7. Beat five: the frozen version (4:47)

**On screen.** Title: "One place, one version, one export". Five ticked lines, each appearing as AiVA reaches it: published documents print to PDF or Word, from the same governed source; one place a policy lives, one version in force, one export; a new version is published from the same place; the old version is retired, not deleted; editing a published policy starts a new draft.

**AiVA.**
Last, the frozen version, and why it matters. Published documents can be printed to PDF or Word. So the same governed source produces the file a colleague or an auditor needs.

There's one place a policy lives, one version that's in force, and one export anyone receives. Three slightly different copies of the same policy, circulating by email, simply doesn't arise.

When the policy changes, the new version is published from the same place.

The old one is retired rather than deleted. So the history of what the organization committed to, and when, stays intact.

And watch out for this. Editing a published policy doesn't change the published version. It starts a new draft.

The frozen version is what was in force, and an auditor relies on being able to see it unchanged.

## 8. Recap (5:43)

**On screen.** "Three things to take with you", then three short lines: "Declaring is one click, and gated" · "The timeline is append-only" · "Published means frozen".

**AiVA.**
Three things to take with you.

Declaring an incident is one click, and it's gated: one permission to open an incident, another to work it.

The timeline is append-only. Entries are added, never edited or deleted, and evidence carries a custody log.

And a published document is frozen. Editing it starts a new draft.

## 9. Handoff (6:06)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (run a response and a document), the knowledge check (five questions). Final card: "Next lesson: Reporting: ROAR, GROC and TrustSignals".

**AiVA.**
Now it's your turn. Work through the lesson below, then run a response and a document in the demo workspace: declare a drill, walk the phases, log evidence, and version a policy.

Then take the knowledge check. It has five questions. The next lesson is Reporting: ROAR, GROC and TrustSignals. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Declaring an incident is always one click away, at two in the morning as much as in a drill | Section 1, first paragraph |
| Harbor Group is the fictional company in the demo workspace | Lesson 1 (`what-enterprise-vision-is.html`), section 1: "the fictional company that ships with the demo workspace"; this lesson, section 1: "This lesson follows Harbor Group through a declared incident" |
| Every action is gathered onto a single record; entries are added, never edited or deleted | Section 1, second paragraph; section 2, first paragraph |
| The last lesson is "Decisions, risk appetite and the POA&M" (said in full); the next is "Reporting: ROAR, GROC and TrustSignals" | The course outline (`course.json`), lessons 4 and 6 |
| The four things the lesson covers | The lesson's objectives (`respond-and-govern.json`) |
| When something goes wrong, the workspace needs to become an incident command surface in one step; Enterprise Vision keeps an incident beacon in the header | Section 1, first paragraph |
| Declaring is gated: the declare-incident permission to open one and the respond-incident permission to work it, so the right people act and the record shows who did | Section 1, first paragraph; knowledge check 2 |
| Each incident gets a reference (on screen: INC-YYYY-NNN) and a severity of critical, high, medium or low | Section 1, second paragraph |
| From the moment it is declared, the incident has one job: to gather every action onto a single, trustworthy record | Section 1, second paragraph |
| The definition of an incident, word for word | Section 1, "Definition" |
| A fixed sequence of phases: declared, triage, containment, eradication, recovery, post-incident, closed | Section 2, first paragraph, the figure (the lesson's only `<svg>`, index 0) and its caption |
| The whole response is recorded on an append-only timeline: entries are added, never edited or deleted, so the record of what happened and when cannot be quietly rewritten afterward | Section 2, first paragraph |
| The phases are not just labels; they tell everyone where the response stands and what the next move is; they stop a team skipping ahead, declaring victory and recovering before the cause has actually been removed | Section 2, the paragraph after the figure |
| The post-incident phase is where the lessons are captured before the incident closes | Section 2, the paragraph after the figure |
| Because the timeline is append-only, it doubles as the first draft of the post-incident review; there is no separate reconstruction from memory and chat logs; what was done, when and by whom is already there; that saves hours after a tiring incident | Section 2, last paragraph |
| Three things make a response hold up afterward, and all three are in the incident record | Section 3, first paragraph |
| Evidence with custody: a custody log of registered, accessed, verified, exported, transferred; you can show not just what the evidence is but who handled it and when | Section 3, first tile |
| A call list: the contacts to reach during a response, in one place, so nobody is hunting for a phone number mid-incident | Section 3, second tile |
| A resource catalog: response plans, playbooks and runbooks, kept where the team can reach them; the workspace ships a starter set of one response plan, five playbooks and three runbooks, so a new program is not starting from a blank page | Section 3, third tile; knowledge check 4 |
| A response that follows a pre-agreed plan is both faster on the night and easier to defend afterward | Section 3, last paragraph |
| With an auditor the difference is usually custody: being able to prove the evidence was handled cleanly, not just that it exists | Section 3, last paragraph |
| Incidents pass; the program's written governance stays; the Governance Docs studio is where policies, standards and the rest are authored and kept current | Section 4, first paragraph |
| Documents come in types, such as policy, guideline, procedure and charter | Section 4, first paragraph (four of the types it lists; "matching the hierarchy the GRC course taught") |
| What makes the studio more than a text editor is the lifecycle; a document moves through defined states, and a version freezes when it is published, so you can always show exactly what was in force at a given time | Section 4, second paragraph |
| Draft, In review, Approved, Published, Retired, each as described | Section 4, the list, word for word |
| Published documents can be printed to PDF or Word, so the same governed source produces the file a colleague or an auditor needs | Section 4, the paragraph after the list |
| One place a policy lives, one version that is in force, one export anyone receives; three slightly different copies of the same policy circulating by email does not arise | Section 4, the paragraph after the list |
| When the policy changes, the new version is published from the same place, and the old one is retired rather than deleted, so the history of what the organization committed to, and when, stays intact | Section 4, the paragraph after the list |
| Editing a published policy does not change the published version; it starts a new draft; the frozen version is what was in force, and an auditor relies on being able to see it unchanged | Section 4, "Watch out" |
| "Run a response and a document" in the demo workspace: declare a drill, walk the phases, log evidence, version a policy | Section 5, title and steps 1, 2, 3 and 5 |
| The knowledge check has five questions (on screen: it counts toward the course certificate) | `respond-and-govern.json` (five checks); the lesson page, under the knowledge check |
