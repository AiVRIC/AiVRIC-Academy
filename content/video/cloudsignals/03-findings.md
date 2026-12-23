# Video script: Findings, assets and the attack surface

**Script, for approval.** CloudSignals: Cloud Posture & Compliance, lesson 3 of 6. Follows `content/video/aiva-trainer-guide.md`. What is on screen, and when, is in `03-findings.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/cloudsignals/findings.html` |
| Target length | 6½ to 7 minutes (silent timing 6.51) |
| Spoken words | about 930 |
| Chapters | What a finding is · Severity · Filtering to what matters · Assets and Attack Surface · The mutelist, used honestly |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVRIC: "Ayvrick" (set in `_course.json`). CloudSignals and TrustSignals are read as written, as are Harbor Group, Findings, Assets, Attack Surface, Advanced Filters and the severity names. "Mutelist" is one word in the lesson and in the script; it should sound as "mute list". The scenes file adds no `say` entry. Numbers are written as words: three tools, three questions, three findings, five questions; on screen they are digits. Not said: ThreatScore, any cloud provider name, any acronym.

**Left to the written lesson.** The lesson has four teaching sections and the video has five beats, so section 1 (what a finding is) is split in two: the finding itself, and its severity. Not in the video: that pushing findings into the tools a team already uses is the point of a finding's completeness; saving the filters a team uses often, and that two people looking at "this week's work" then see the same list; the figure's caption about the short list "worth your afternoon"; the examples of forgotten resources (a database nobody owns, a key that has not been used in a year); that a dishonest mute is found when someone compares the muted list against the raw scan; that the exercise takes about forty minutes; two of the five "In practice" steps (add exposure, catch an acceptance), which the handoff does not list; and the key terms.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Three large lines, one per paragraph: "A first scan: thousands of results" with "Most of them pass" beneath it, then "The work is not to read every line", then "Find the few that matter" with "And move them toward a fix". They clear for the title card: "Findings, assets and the attack surface".

**AiVA.**
Harbor Group's first scan returns thousands of results. Most pass.

The work is not to read every line.

It's to find the few that matter, and move them toward a fix.

That's what this lesson is about.

## 2. Introduction (0:18)

**On screen.** Label "Lesson 3 of 6" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: read a finding and its severity; filter to what matters; judge urgency with Assets and Attack Surface; use the mutelist honestly.

**AiVA.**
Welcome back to CloudSignals: Cloud Posture & Compliance. The last lesson covered connecting clouds and running scans. This one is about findings, assets and the attack surface.

You'll read a finding and its severity, filter to what matters, judge urgency with Assets and Attack Surface, and use the mutelist honestly.

## 3. Beat one: what a finding is (0:45)

**On screen.** Title: "What a finding carries". Four cards in two columns, each appearing as AiVA names it: Which resource, Which check, Why it failed, How to fix it. One line lands beneath: a finding can become a ticket an engineer can act on.

**AiVA.**
Start with what a finding is. A finding is the result of one check against one resource.

Each check either passes or fails. A failed check becomes a finding you can act on: which resource, which check, why it failed and how to fix it.

That makes a finding more useful than a bare alert, because it comes with its context already attached.

It names the exact resource, so there's no hunting for which bucket or which role is meant. It names the check that failed, so you can see the rule in full rather than guessing at intent.

And it carries remediation guidance, so the person who picks it up is not starting from a web search.

That completeness is what lets a finding travel. It can become a ticket an engineer can act on, without coming back to ask what it means.

## 4. Beat two: severity (1:50)

**On screen.** Title: "Severity: a priority order". A table built one row at a time, from the lesson's table: Critical, High, Medium, Low and Informational, each with what it roughly means. One line lands beneath: the three tools, severity, filters and the attack surface.

**AiVA.**
Next, severity. Findings carry a severity, and the severity is what turns a long list into a priority order.

Critical is exploitable now, or a direct path to serious loss. Fix it first. High is a serious weakness that should be fixed soon.

Medium is a real issue to schedule, with lower urgency. Low is minor hardening, to fix when convenient.

And Informational is context, not a failure to act on.

Think of Harbor Group, the company this course follows, with its thousands of results. Severity, filters and the attack surface are the three tools for finding the few that matter.

## 5. Beat three: filtering to what matters (2:40)

**On screen.** The lesson's own figure: a funnel from All results (mostly passing), to Failed findings (Critical and High), to One account (a short list). Four short notes appear beside it as AiVA speaks: the quick views; Advanced Filters; a task with edges; and the three questions a good filter answers.

**AiVA.**
Now, filtering to what matters. The Findings area gives you ready-made views, and a filter for everything else.

The quick views, All, Critical and High, get you to the pointed end of the list in one click. Start from Critical and High, to triage the sharpest risk first.

Advanced Filters is where you narrow by what matters to your situation: provider, account, resource type, framework, status and more.

Filter to one account or resource type when you're working a specific area. Filter by framework when you're preparing for a particular audit.

The filter is also how you turn a scan into a fair piece of work to assign. Handing an engineer all the findings is a way to guarantee nothing gets done.

Handing them the high-severity, failing findings on the payments account, this week, is a task with edges.

A good filter answers three questions at once: how bad, where, and in what state. The result is a list someone can finish, rather than a backlog they'll avoid.

## 6. Beat four: Assets and Attack Surface (3:50)

**On screen.** Title: "Where, and how exposed". Two panels. "Assets" on the left, under "Inventory", fills as AiVA describes it: everything the scan found, start from a resource, what you had forgotten about. "Attack Surface" on the right, under "From the outside", fills with: what is reachable, what an attacker would meet first. One line lands beneath: exposure separates urgent from merely bad.

**AiVA.**
Next, Assets and Attack Surface. Findings tell you what is wrong. These two tell you where, and how exposed.

Assets is the inventory of everything the scan found, from critical to inactive resources. So you can start from a resource and see its findings, rather than the other way around.

Attack Surface is the view from the outside: what of your estate is reachable, and therefore what an attacker would meet first.

Reading a finding alongside its asset and its exposure is what separates urgent from merely bad.

A high-severity finding on an internet-facing resource is a different problem from the same finding on something isolated and unused.

The inventory also shows what you had forgotten about. Inactive and orphaned resources are exactly where risk accumulates quietly, because no one is watching them.

A resource with no owner and an old high-severity finding is a stronger candidate for attention than its severity alone suggests.

So read findings and assets together, rather than one or the other.

## 7. Beat five: the mutelist, used honestly (4:55)

**On screen.** Title: "The mutelist, used honestly". Four rows, each appearing as AiVA reaches it: What it is for (accepted risks, false positives, out of scope), Used well or badly, The honest test (could you explain it to an auditor?), and, set apart, Muting is not deciding (a risk acceptance needs an owner and, usually, an expiry).

**AiVA.**
Last, the mutelist. Not every finding is work. Some are accepted risks, some are false positives for your environment, and some are out of scope.

The mutelist is how you take those out of the active view, one finding at a time or in bulk, so the list stays about real work.

Used well, it keeps attention on what matters. Used badly, it hides risk.

The test for an honest mute is simple. Could you explain it out loud to an auditor without flinching?

A mute with a clear reason that anyone can read passes. A mute whose real purpose is to make the dashboard look better does not.

And muting is not deciding. Anything you're muting because you've chosen to live with it is a risk acceptance.

That belongs in a decision with an owner and, usually, an expiry. Not a quiet mute that nobody revisits.

## 8. Recap (6:05)

**On screen.** "Three things to take with you", then three short lines: "Triage by severity" · "Judge urgency by exposure" · "Muting is not deciding".

**AiVA.**
Three things to take with you.

Triage by severity. Start from Critical and High, and filter down to a list someone can finish.

Judge urgency by exposure. Read a finding alongside its asset, and what's reachable from the outside.

And muting is not deciding. A risk you've chosen to live with belongs in a decision with an owner.

## 9. Handoff (6:32)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (triage a scan), the knowledge check (five questions). Final card: "Next lesson: Compliance frameworks and TrustSignals".

**AiVA.**
Now it's your turn. Work through the lesson below, then triage a scan in a demo or test workspace. Read three Critical findings, narrow with a filter, and mute one false positive with a reason.

Then take the knowledge check: five questions on this lesson. The next lesson is Compliance frameworks and TrustSignals. I'll see you there.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| Harbor Group's first scan returns thousands of results; most pass; the work is not to read every line, it is to find the few that matter and move them toward a fix | Section 1, paragraph after the table |
| Previous lesson: "Connecting clouds and running scans" | The course outline (`course.json`) |
| A finding is the result of one check against one resource; each check either passes or fails, and a failed check becomes a finding you can act on: which resource, which check, why it failed and how to fix it | Section 1, first paragraph |
| A finding is more useful than a bare alert because it comes with its context already attached; it names the exact resource (no hunting for which bucket or which role), names the check that failed (the rule in full rather than guessing at intent), and carries remediation guidance (not starting from a web search) | Section 1, last paragraph |
| That completeness is what lets a finding travel: it can become a ticket an engineer can act on without coming back to ask what it means | Section 1, last paragraph |
| Findings carry a severity, and the severity is what turns a long list into a priority order | Section 1, first paragraph |
| Critical: exploitable now, or a direct path to serious loss; fix first. High: serious weakness that should be fixed soon. Medium: a real issue to schedule, lower urgency. Low: minor hardening, fix when convenient. Informational: context, not a failure to act on | Section 1, the table |
| Severity, filters and the attack surface are the **three** tools for finding the few that matter | Section 1, paragraph after the table |
| The Findings area gives you ready-made views and a filter for everything else; the quick views, All, Critical and High, get you to the pointed end of the list in one click; start from Critical and High to triage the sharpest risk first | Section 2, first paragraph and first list item; knowledge check, question 1 |
| Advanced Filters is where you narrow by the things that matter to your situation: provider, account, resource type, framework, status and more | Section 2, first paragraph |
| Filter to one account or resource type when you are working a specific area; filter by framework when you are preparing for a particular audit | Section 2, the list |
| The filter is how you turn a scan into a fair piece of work to assign; handing an engineer "all the findings" is a way to guarantee nothing gets done; handing them "the high-severity, failing findings on the payments account, this week" is a task with edges | Section 2, last paragraph |
| A good filter answers **three** questions at once: how bad, where, and in what state, so the result is a list someone can finish rather than a backlog they will avoid | Section 2, last paragraph |
| Findings tell you what is wrong; Assets and Attack Surface tell you where and how exposed | Section 3, first paragraph |
| Assets is the inventory of everything the scan found, from critical to inactive resources, so you can start from a resource and see its findings rather than the other way around | Section 3, first paragraph |
| Attack Surface is the view from the outside: what of your estate is reachable, and therefore what an attacker would meet first | Section 3, first paragraph; knowledge check, question 4 |
| Reading a finding alongside its asset and its exposure is what separates urgent from merely bad; a high-severity finding on an internet-facing resource is a different problem from the same finding on something isolated and unused | Section 3, second paragraph |
| The inventory answers what you have that you had forgotten about; inactive and orphaned resources are exactly where risk accumulates quietly, because no one is watching them; a resource with no owner and an old high-severity finding is a stronger candidate for attention than its severity alone suggests; reading findings and assets together, rather than one or the other, is the habit | Section 3, last paragraph |
| Not every finding is work: some are accepted risks, some are false positives for your environment, some are out of scope; the mutelist takes those out of the active view, one finding at a time or in bulk, so the list stays about real work | Section 4, first paragraph |
| Used well, it keeps attention on what matters; used badly, it hides risk; the test: could you explain it out loud to an auditor without flinching? | Section 4, first paragraph |
| A mute with a clear reason that anyone can read passes; a mute whose real purpose is to make the dashboard look better does not | Section 4, first paragraph |
| Muting is not deciding; anything you are muting because you have chosen to live with it is a risk acceptance that belongs in a decision with an owner and, usually, an expiry, not a quiet mute that nobody revisits | Section 4, "Watch out"; knowledge check, question 3 |
| "In practice": a demo or test workspace; read **three** findings in the Critical view; narrow with a filter; mute one genuine false positive with a reason | Section 5, "In practice" |
| The knowledge check has **five** questions | `findings.json`, `checks` |
| Next lesson: "Compliance frameworks and TrustSignals" | The course outline (`course.json`) |

No standard, law, date or price is said. The only company named is Harbor Group.
