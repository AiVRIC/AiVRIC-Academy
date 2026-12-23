# Video script: Launch, plans and the audit trail

**Script, for approval.** Enterprise Vision Administration, lesson 4 of 4, the last lesson of the course. Follows `content/video/aiva-trainer-guide.md`, and `pipeline/08-measurement.md` for how a course ends when its school continues. The Platform school continues, so the handoff points to its next course, Platform Administration: Control Panel, after the certificate. What is on screen, and when, is in `04-launch-plans-audit.scenes.json`.

| | |
|---|---|
| Lesson | `content/platform/enterprise-vision-admin/launch-plans-audit.html` |
| Target length | 6½ to 7 minutes (silent timing 6.56) |
| Spoken words | about 940 |
| Chapters | The launch guide · Ending on a decision · The AI allowance · Whose AI key · The audit trail |
| Bridge | None. The lesson is about the product |

**Pronunciation.** AiVA: "Ayva" and AiVRIC: "Ayvrick"; SIEM: "sim" (all set in `_course.json`). AI in capitals is read as letters. Enterprise Vision and RiskOps are read as written, as are "append-only" and "hash-chained". The next course's title is written with a colon ("Platform Administration: Control Panel"). Numbers are written as words: eight steps, ninety days, the third week, thirty-five minutes, four lessons, eighty percent; on screen they are digits. The scenes file adds no `say` entry.

**Left to the written lesson.** The lesson has three teaching sections and the video has five beats: section 1 (the launch guide) is split in two, steps one to four and then steps five to eight with the closing decision, and section 2 (the AI allowance) is split into the allowance and the choice of provider key. In the key beat the order of two points is changed so that the line that holds for both options ("either way the metering and the honesty rules apply") comes last. Not in the video: that the three topics belong together as the finishing touches; that predictability is what a finance team wants from any feature that spends money per use; that the allowance is a budget best set with the actual need in mind; that the audit trail settles a dispute by the chain rather than by whose memory is trusted, and turns every action into a fact on the record; that SIEM export lets audit events be correlated with other telemetry; two of the five "In practice" steps (export to a SIEM, diagnose a stop), which the handoff does not list; and the key terms. The lesson names no example company and no other vendor's product, so the video names none.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** Dark stage, no title yet. Two large lines, one per paragraph: "The AI narratives have stopped" with "Third week of the month" beneath it, then "Nothing is broken" with "The monthly AI allowance is reached". On the third paragraph they clear for the title card: "Launch, plans and the audit trail".

**AiVA.**
It's the third week of the month, and the AI narratives have stopped generating.

Nothing is broken. The workspace has reached its monthly AI allowance, and further requests are refused by design.

Knowing that, and being able to prove what happened in a workspace, is what finishes the setup.

## 2. Introduction (0:20)

**On screen.** Label "Lesson 4 of 4" and the lesson title. Then four lines, one for each thing the lesson covers, as AiVA names them: walk the eight-step launch guide; manage the AI allowance; choose whose provider key to use; verify and export the audit trail.

**AiVA.**
Welcome back to the last lesson of Enterprise Vision Administration. The last lesson covered signal sources and connectors. This one is about the launch guide, the AI allowance and the audit trail.

You'll walk the eight-step launch guide, manage the AI allowance, and choose whose provider key to use. Then the audit trail: why it can't be quietly rewritten, and how to verify and export it.

## 3. Beat one: the launch guide (0:48)

**On screen.** Title: "The launch guide: steps 1 to 4". Four cards, each appearing as AiVA names the step: 1 Welcome; 2 Say where you stand; 3 Choose your framework; 4 Let the estate speak, each with what it does.

**AiVA.**
Start with the launch guide. A blank workspace is daunting. Enterprise Vision answers that with a guided launch: an eight-step sequence, from an empty workspace to a running program.

Nothing essential is forgotten, and the order makes sense. Each step is a real setup decision. Here are the first four.

One: Welcome, orienting to what the workspace is for. Two: Say where you stand, a first read of the organization's starting posture.

Three: Choose your framework, the standard the program will answer to first. Four: Let the estate speak, connecting a source so real posture appears.

## 4. Beat two: ending on a decision (1:28)

**On screen.** Title: "Steps 5 to 8, and a first real decision". Five ticked lines, each appearing as AiVA reaches it: 5 Say where decisions live; 6 Be ready to declare; 7 Invite your people; 8 Publish a trust page; then the first real decision: start remediation now, or plan it over the next 90 days.

**AiVA.**
Now the second half of the launch. Five: Say where decisions live, self-managed or governed by RiskOps.

Six: Be ready to declare, preparing incident response. Seven: Invite your people, bringing in the team with their roles.

Eight: Publish a trust page, making posture shareable.

The launch ends by asking for a first real decision: whether to start remediation now, or plan it over the next ninety days.

That closing nudge is deliberate. The failure mode of a setup process is a workspace that is perfectly configured, and then sits idle because nobody decided what to do first.

By ending on a decision, the launch guide makes the natural next step a piece of real work, rather than a return to an empty dashboard.

## 5. Beat three: the AI allowance (2:19)

**On screen.** Title: "The AI allowance". Five rows, each appearing as AiVA reaches it: Metered (a monthly token allowance, set by the plan), Warning (as the allowance runs low), Hard stop (further AI requests are refused, not silently billed), Predictable (know in advance what AI use will cost), and Watch out (check the allowance first; the fix is more allowance, through the plan).

**AiVA.**
Next, the AI allowance. Enterprise Vision uses AI for its narratives and explanations, and that use is metered, so it cannot run away with cost.

Each workspace has a monthly token allowance set by its plan, and the system watches it. A warning appears as the allowance runs low.

When it is reached, further AI requests are refused rather than silently billed. The behavior is deliberately a hard stop, not a soft overage, so AI cost is predictable.

An organization can know in advance what its AI use will cost, rather than discovering it on a bill. The trade is that heavy AI use needs enough allowance planned for.

So if AI narratives stop generating mid-month, check the allowance before assuming a fault. Hitting the monthly limit is a refusal by design. The fix is more allowance, through the plan, not a configuration change.

## 6. Beat four: whose AI key (3:19)

**On screen.** Title: "Whose AI provider key?". Two panels. "Your own sealed key" on the left fills as AiVA describes it: your own AI account and agreements; the platform key as a fallback; usage on an account you control and can govern. "The platform key" on the right fills with: for a workspace without an AI provider relationship; the full feature set from day one. One line lands beneath: either way, the metering and the honesty rules apply.

**AiVA.**
Now the one real choice an administrator has here: whether the workspace uses its own AI provider key, or the platform's.

A workspace can supply its own sealed key. That lets an organization use its own AI account and agreements, with the platform key as a fallback.

Most organizations that already have an AI provider relationship prefer to use their own key. The AI usage then sits on an account they control and can govern.

A workspace without such a relationship can rely on the platform key, and still get the full feature set from day one.

Either way, the metering and the honesty rules apply. So the choice is about whose account and contract the AI runs under, not about whether the controls are in place.

## 7. Beat five: the audit trail (4:11)

**On screen.** Title: "The audit trail". The lesson's own figure: Entry 1, Entry 2 and Entry 3 linked by hashes, a SIEM export, and the line "append-only · each entry linked to the last · verifiable". Four short notes appear beside it as AiVA speaks: entries are added, never edited or deleted; tampering would show; a one-click integrity check; a safeguard and a deliverable.

**AiVA.**
Last, the audit trail. Everything consequential that happens in a workspace is recorded on it, and its properties are what make the whole program trustworthy.

The trail is append-only. Entries are added, never edited or deleted, so the record of what happened cannot be quietly rewritten.

It is hash-chained. Each entry is linked to the one before by a cryptographic hash, so the chain can be checked, and any tampering would show.

A one-click integrity check verifies the chain. And the trail can be exported to a SIEM, so your organization's own security monitoring sees workspace activity alongside everything else it watches.

For an administrator, the trail is both a safeguard and a deliverable. It makes actions accountable, and it is itself evidence an auditor will want.

It also protects good administrators as much as it catches bad actors. When every action is on an unalterable record, an administrator who did the right thing can prove it.

That's worth explaining to a nervous team. The trail is not surveillance of their work. It is protection for everyone.

## 8. Recap (5:25)

**On screen.** "Three things to take with you", then three short lines: "The launch ends on a first real decision" · "The AI allowance is a hard stop" · "The audit trail is append-only and hash-chained".

**AiVA.**
Three things to take with you.

The launch guide has eight steps, and it ends on a first real decision.

The AI allowance is a hard stop by design. If narratives stop mid-month, check the allowance first.

And the audit trail is append-only and hash-chained. Verify its integrity, and export it to your SIEM.

## 9. Handoff (5:48)

**On screen.** Three steps for the page beneath the player: work through the lesson, the "In practice" exercise (finish the setup), the knowledge check (5 questions). Final card: "Course complete · Next course: Platform Administration: Control Panel".

**AiVA.**
Now it's your turn. Work through the lesson below, then spend about thirty-five minutes in a workspace you can administer, or a demo: run the launch, read the allowance, and verify the chain.

Then take the knowledge check. When you've completed all four lessons and scored eighty percent across the knowledge checks, sign in to claim your certificate.

After your certificate, the next course in the Platform school is Platform Administration: Control Panel.

This course began with the decisions an administrator makes once, and lives with for a long time. Now you can make each one deliberately.

Thank you for learning with me.

---

## Fact check against the lesson

| Claim in the script | Where it is in the lesson |
|---|---|
| AI narratives stop generating in the third week of the month; the monthly allowance is reached and requests are refused by design | Knowledge check 2 and its explanation (`launch-plans-audit.json`); section 2, "Watch out" |
| The last lesson is "Signal sources and connectors"; this one is "Launch, plans and the audit trail", the fourth of four | The course outline (`course.json`) |
| This lesson covers the launch, the AI allowance and the audit trail; the four things the lesson covers | Section 1, last paragraph; the lesson's objectives |
| A blank workspace is daunting; a guided launch: an **eight**-step sequence that walks an administrator from an empty workspace to a running program, so nothing essential is forgotten and the order makes sense; each step is a real setup decision | Section 1, first paragraph |
| Step 1: Welcome, orienting to what the workspace is for. Step 2: Say where you stand, a first read of the organization's starting posture. Step 3: Choose your framework, the standard the program will answer to first. Step 4: Let the estate speak, connecting a source so real posture appears | Section 1, the list, items 1 to 4 |
| Step 5: Say where decisions live, self-managed or governed by RiskOps. Step 6: Be ready to declare, preparing incident response. Step 7: Invite your people, bringing in the team with their roles. Step 8: Publish a trust page, making posture shareable | Section 1, the list, items 5 to 8 |
| The launch ends by asking for a first real decision, whether to start remediation now or plan it over the next **ninety** days | Section 1, paragraph after the list |
| That closing nudge is deliberate design: the failure mode of a setup process is a workspace that is perfectly configured and then sits idle because nobody decided what to do first; by ending on a decision, the launch guide makes the natural next step a piece of real work rather than a return to an empty dashboard | Section 1, paragraph after the list |
| Enterprise Vision uses AI for its narratives and explanations, and that use is metered so it cannot run away with cost | Section 2, first paragraph |
| Each workspace has a monthly token allowance set by its plan, and the system watches it: a warning appears as the allowance runs low, and when it is reached, further AI requests are refused rather than silently billed | Section 2, first paragraph |
| The behavior is deliberately a hard stop, not a soft overage, so AI cost is predictable; an organization can know in advance what its AI use will cost rather than discovering it on a bill; the trade is that heavy AI use needs enough allowance planned for | Section 2, first paragraph |
| If AI narratives stop generating mid-month, check the allowance before assuming a fault; hitting the monthly limit is a refusal by design, and the fix is more allowance, through the plan, not a configuration change | Section 2, "Watch out" |
| An administrator has one real choice here: whether the workspace uses its own AI provider key or the platform's | Section 2, second paragraph; knowledge check 3 |
| A workspace can supply its own sealed key, which lets an organization use its own AI account and agreements, with the platform key as a fallback | Section 2, second paragraph |
| Most organizations that already have an AI provider relationship prefer to use their own key, so the AI usage sits on an account they control and can govern; a workspace without such a relationship can rely on the platform key and still get the full feature set from day one | Section 2, second paragraph |
| Either way the metering and the honesty rules apply, so the choice is about whose account and contract the AI runs under, not about whether the controls are in place | Section 2, second paragraph |
| Everything consequential that happens in a workspace is recorded on an audit trail, and its properties are what make the whole program trustworthy | Section 3, first paragraph |
| Append-only: entries are added, never edited or deleted, so the record of what happened cannot be quietly rewritten | Section 3, first paragraph |
| Hash-chained: each entry is linked to the one before by a cryptographic hash, so the chain can be checked and any tampering would show | Section 3, first paragraph; knowledge check 4 |
| A one-click integrity check verifies the chain, and the trail can be exported to a SIEM, so an organization's own security monitoring sees workspace activity alongside everything else it watches | Section 3, first paragraph; knowledge check 5 |
| The figure: three entries linked by hashes, SIEM export, "append-only · each entry linked to the last · verifiable" | Section 3, the figure (the lesson's only `<svg>`, index 0) |
| For an administrator, the audit trail is both a safeguard and a deliverable: it protects the program by making actions accountable, and it is itself evidence an auditor will want | Section 3, paragraph after the figure |
| A tamper-evident trail protects good administrators as much as it catches bad actors: when every action is on an unalterable record, an administrator who did the right thing can prove it | Section 3, paragraph after the figure |
| Worth explaining to a nervous team: the trail is not surveillance of their work, it is protection for everyone | Section 3, paragraph after the figure |
| "In practice": about **thirty-five** minutes in a workspace you can administer, or a demo; run the launch, read the allowance, verify the chain | Section 4, first line and steps 1 to 3 |
| The knowledge check has five questions (on screen) | `launch-plans-audit.json` (five checks) |
| Certificate: all **four** lessons completed, **eighty** percent across the knowledge checks, sign in to claim | `course.json` (four lessons; `assessment.pass` is 80) and the certificate wording the site builds, not the lesson |
| The next course in the Platform school is Platform Administration: Control Panel | `content/catalog.json` (the course after `enterprise-vision-admin` in the Platform school), not the lesson |
| The decisions an administrator makes once and lives with for a long time | Lesson 1 (`setup-and-scopes.html`), section 1, second paragraph |

No law, date or price is said. No company is named other than AiVRIC; the only products named are Enterprise Vision and RiskOps, each as the lesson names it, and the next course by its title.
