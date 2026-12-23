# Lab briefing video: The assistant said so

**Script, for approval.** The briefing a learner watches before starting the AI incident tabletop. Follows `content/video/aiva-trainer-guide.md`, shortened to a briefing: a cold open, the role, the board, how the lab runs, what a strong run looks like, and the handoff. What is on screen, and when, is in `03-ai-assistant-incident.scenes.json`.

| | |
|---|---|
| Lab | `content/labs/ai-assistant-incident/lab.json` |
| Target length | about 2½ minutes |
| Spoken words | about 370 |
| Chapters | Your role · The situation board · How the lab runs · A strong run |
| Bridge | None. Labs name no product |

**AiVA is animated in this video.** She is on camera for the cold open, for her first words in section 2 and for the closing, and her face moves in the corner for the rest (`"aiva"` and `"camera"` in the scenes file; clips made by `tools/video/animate.mjs`). No paragraph may run past 14.7 seconds.

**Pronunciation.** AiVA and AiVRIC are set in `_course.json`. The assistant is "Ask BV", spoken as written. Risk R-15 and prompt v14 appear on the board and are never spoken. Numbers and times are written as words (four forty, six hundred, nine thousand).

**No spoilers.** The video stops where the lab starts: the first call, on Thursday at 16:40. It names only what the written briefing names, shows the board as stage 1 shows it, and gives away no later inject, no decision and no answer to a drill. It does not say what is wrong with the assistant.

**Fact check against the lab.** About 600 people; customers book and track shipments on the platform; Ask BV answers customers in the help panel, about 9,000 conversations a day, about two in three ending without a person; a support team of 38 agents; built on a language model reached through the model provider's API, a system prompt, a search index over the help center and a lookup tool that reads shipment records; the learner is the AI governance lead with the AI incident duty phone; out of hours the lead on duty may restrict the assistant, and suspending it needs Leila Haddad, the head of customer support who owns it, or the COO; the first call is three customers who say the assistant told them something that is not in the terms, and one has posted a screenshot on a freight forum; the three meters are new harmful answers, support wait and trust lost; the drills named are reading conversation traces, ordering evidence by how soon it disappears, and writing the customer message; "There are no perfect answers" is the lab's first ground rule; "Nobody has broken into Big Venture" is its fourth.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** AiVA on camera, speaking, with "AiVA · AI presenter" top right. No title yet. Three large lines on the left, one per paragraph: "Thursday, 16:40" with "The duty phone is ringing"; "Three complaints, one screenshot" with "Three people who misread, or something in the system?"; "You are the AI governance lead on duty". They clear for the title card: "The assistant said so".

**AiVA.**
It's Thursday, four forty in the afternoon, and the duty phone is ringing.

Three customers say the support assistant told them something that is not in the terms. It might be three people who misread. It might not.

You're the AI governance lead on duty. What you do next is this lab.

## 2. Your role (0:18)

**On screen.** AiVA stays on camera for her first paragraph, then moves to her corner as the scene comes in. Six cards in two rows, each as AiVA reaches it. Top row: "Big Venture", "Ask BV", "The support team". Bottom row, the learner: "You", then in green "Yours to decide: restricting the assistant", then in amber "Needs its owner or the COO: switching it off".

**AiVA.**
I'm AiVA, AiVRIC's AI guide. Here's your briefing before you take that call.

You work for Big Venture, a freight software company of about six hundred people. Customers book and track shipments on its platform.

Its support assistant, Ask BV, answers about nine thousand conversations a day. Two in three end without a person, and the rest go to thirty-eight agents.

You're the AI governance lead, and this week the AI incident duty phone is yours. Out of hours, you may restrict the assistant on your own authority.

Switching it off is not your call. That needs its owner, the head of customer support, or the chief operating officer.

## 3. The situation board (0:55)

**On screen.** The lab's own situation board, whole at first. The camera moves in on the assistant and what it is built from, ringing the model, the prompt and the help index in turn; across to the lookup tool and the shipment data, ringing the tool; down to the governance row, ringing the AI register and the risk; then back to the customers and the assistant. On "three complaints" the customers and the freight forum turn amber, and the strip under the board reads "Three customers were charged a fee after Ask BV quoted terms that are not Big Venture's. One posted it."

**AiVA.**
This is your situation board. It shows what you know, not what is true, and it changes after every decision you make.

Ask BV is built from four parts. Three are a language model from an outside provider, a prompt the engineers maintain, and an index of the help center.

The fourth is a lookup tool that reads shipment records, so the assistant can tell a customer where a shipment is.

Below them are the records you keep: the AI register, and the risk that the assistant tells customers something wrong.

Today's call is about three complaints in three days. One customer has posted a screenshot on a public forum.

## 4. How the lab runs (1:30)

**On screen.** Four steps in a row: "Decide", "Watch", "Work the evidence", "Count the cost". Under them, on the last paragraph: "No perfect answers: every option costs something."

**AiVA.**
Here's how the lab runs. Every decision is a turn. You commit, the clock moves, and the board shows what your move changed.

Between turns, you work the evidence by hand. You'll read conversation traces, put evidence in the order it disappears, and write the message to customers.

Three meters keep count of the damage: new harmful answers, support wait, and trust lost.

There are no perfect answers. Taking the assistant away protects customers, and it also sends them to a queue. Every option costs something.

## 5. A strong run (2:03)

**On screen.** Three cards, one per habit: "Find out before you take away", "Contain, and keep the evidence", "Tell the right people, in the right order". Then a line under them: "Then: an after-action report against the strongest run, turn by turn".

**AiVA.**
What does a strong run look like? Three habits.

Find out what the assistant is doing before you decide what to take away.

Contain it at a cost support can carry, and keep the evidence.

And tell the right people, in the right order.

At the end, an after-action report sets your run against the strongest one, turn by turn.

## 6. Take the call (2:27)

**On screen.** AiVA on camera again. One statement on the left: "Nobody has broken in. The assistant is doing this itself. Take the call." with "Start the exercise below this video" beneath it.

**AiVA.**
Nobody has broken into Big Venture. Whatever this is, the assistant is doing it with the access it was given.

The duty phone is still ringing. Take the call.
