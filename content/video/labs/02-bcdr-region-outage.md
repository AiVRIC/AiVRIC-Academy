# Lab briefing video: The region goes dark

**Script, for approval.** The briefing a learner watches before starting the business continuity tabletop. Follows `content/video/aiva-trainer-guide.md`, shortened to a briefing: a cold open, the role, the board, how the lab runs, what a strong run looks like, and the handoff. What is on screen, and when, is in `02-bcdr-region-outage.scenes.json`.

| | |
|---|---|
| Lab | `content/labs/bcdr-region-outage/lab.json` |
| Target length | about 3 minutes |
| Spoken words | about 390 |
| Chapters | Your role · The situation board · How the lab runs · A strong run |
| Bridge | None. Labs name no product |

**AiVA is animated in this video.** She is on camera for the cold open, for her first words in section 2 and for the closing, and her face moves in the corner for the rest (`"aiva"` and `"camera"` in the scenes file; clips made by `tools/video/animate.mjs`). No paragraph may run past 14.7 seconds.

**Pronunciation.** AiVA and AiVRIC are set in `_course.json`. API, CTO and VP are left as written; the voice reads them as letters. Numbers and times are written as words (nine forty-two, forty-one thousand, six hundred, four hours, fifteen minutes).

**No spoilers.** The video stops where the lab starts: the call at 09:42. It names only what the written briefing and the first inject name, shows the board as stage 1 first shows it, and gives away no later inject, no decision and no answer to a drill.

**Fact check against the lab.** About 600 people; customers book and track shipments on the platform; four distribution centers; a Monday in peak season, forecast to be the busiest shipping day of the year, with about 41,000 consignments due to leave the sites; the phone rings at 09:42 and the failures began at 09:38; the crisis lead may declare a major incident and invoke the continuity plan; the CTO owns the platform and the VP of Operations runs the four sites; production runs in one region of the primary cloud (booking, tracking, the customer API and the order feed); the second cloud holds a warm standby, a smaller copy with its database replicated continuously; the sites can work through the orders they hold, but without the platform get no new orders and cannot produce the manifest a carrier's driver signs; the tolerance is restored within 4 hours with no more than 15 minutes of data lost; since 09:38 about half of all requests fail, and the order feed and the replication link have dropped (the lab's first board step); the three meters are shipments delayed, platform downtime and trust lost; the drills named are reading the monitoring, sorting the numbers and taking workers off the floor; "Nobody has attacked Big Venture. This is a failure at a supplier" is the lab's fourth ground rule.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** AiVA on camera, speaking, with "AiVA · AI presenter" top right. No title yet. Three large lines on the left, one per paragraph: "Monday, peak season" with "About 41,000 consignments due to leave today"; "09:42. Your phone rings" with "Something started failing four minutes ago"; "You are the crisis lead on call". They clear for the title card: "The region goes dark".

**AiVA.**
It's Monday in peak season, forecast to be the busiest shipping day of the year. About forty-one thousand consignments are due to leave the sites.

At nine forty-two, your phone rings. Something started failing four minutes ago.

You're the crisis lead on call. What you do next is this lab.

## 2. Your role (0:20)

**On screen.** AiVA stays on camera for her first paragraph, then moves to her corner as the scene comes in. Six cards in two rows, each as AiVA reaches it. Top row, the company: "Big Venture", "The platform", "Four distribution centers". Bottom row, the learner: "You", then in green "Yours to decide: declaring a major incident, invoking the plan", then in amber "Owned by others: the platform, the CTO; the sites, the VP of Operations".

**AiVA.**
I'm AiVA, AiVRIC's AI guide. Here's your briefing before you take that call.

You work for Big Venture, a freight software company of about six hundred people. Customers book and track shipments on its platform, and four distribution centers ship what they book.

You're the business continuity manager, and this week you're the crisis lead. You may declare a major incident and invoke the continuity plan.

The platform belongs to the CTO, and the four sites to the VP of Operations. You'll be working with both.

## 3. The situation board (0:50)

**On screen.** The lab's own situation board, whole at first. The camera moves along the primary region, ringing the customer API, booking, the database and the order feed in turn; up to the second cloud, ringing the standby; across to the distribution centers, ringing the four sites and then the paper manifests; to the plan and decisions corner, ringing risk R-03; then back down to the region and the customers above it. On "about half" booking and the customer API turn red ("Half failing"), the order feed reads "No answer", customers read "Error pages", the feed to the sites and the replication link are cut, and the strip under the board reads "Since 09:38 about half of all requests fail. The order feed and the replication link to the standby have dropped."

**AiVA.**
This is your situation board. It shows what you know, not what is true, and it changes after every decision you make.

Production runs in one region of the primary cloud: the customer API, booking and tracking, the database, and the order feed that passes each booking to the distribution centers.

A second cloud holds a warm standby: a smaller copy of the platform, with its database replicated continuously.

The four sites can keep working through the orders they already hold. Without the platform, they get no new orders, and no manifest for a carrier's driver to sign.

On paper, the promise is this: back within four hours, with no more than fifteen minutes of data lost.

Since nine thirty-eight, about half of all requests have failed. The order feed to the sites has dropped, and so has replication to the standby.

## 4. How the lab runs (1:38)

**On screen.** Four steps in a row: "Decide", "Watch", "Work the problem", "Count the cost". Under them, on the last paragraph: "Nobody has attacked Big Venture: this is a failure at a supplier."

**AiVA.**
Here's how the lab runs. Every decision is a turn. You commit, the clock moves, and the board shows what your move changed.

Between turns, you work the problem by hand. You'll read the monitoring, sort the numbers people give you, and decide who comes off the shipping floor.

Three meters keep count of the damage: shipments delayed, platform downtime, and trust lost.

Nobody has attacked Big Venture. This is a failure at a supplier, and the job is to keep the business running through it.

## 5. A strong run (2:10)

**On screen.** Three cards, one per habit: "Count the loss, and by when", "Keep the critical work moving", "Tell people on a rhythm". Then a line under them: "Then: an after-action report against the strongest run, turn by turn".

**AiVA.**
What does a strong run look like? Three habits.

Turn the outage into what the business loses, and by when.

Keep the critical work moving by hand, with the most time-critical freight first.

And tell people on a rhythm, even when you can't say when it ends.

At the end, an after-action report sets your run against the strongest one, turn by turn.

## 6. Take the call (2:36)

**On screen.** AiVA on camera again. One statement on the left: "Your phone is ringing. Take the call." with "Start the exercise below this video" beneath it.

**AiVA.**
It's nine forty-two, and your phone is ringing.

Take the call.
