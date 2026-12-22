# Lab briefing video: Ransomware at 02:14

**Script, for approval.** The briefing a learner watches before starting the incident response tabletop. Follows `content/video/aiva-trainer-guide.md`, shortened to a briefing: a cold open, the role, the board, how the lab runs, what a strong run looks like, and the handoff. What is on screen, and when, is in `01-ir-ransomware.scenes.json`.

| | |
|---|---|
| Lab | `content/labs/ir-ransomware/lab.json` |
| Target length | about 2½ minutes |
| Spoken words | about 350 |
| Chapters | Your role · The situation board · How the lab runs · A strong run |
| Bridge | None. Labs name no product |

**AiVA is animated in this video.** She is on camera for the cold open, for her first words in section 2 and for the closing, and her face moves in the corner for the rest (`"aiva"` and `"camera"` in the scenes file; clips made by `tools/video/animate.mjs`). No paragraph may run past 14.7 seconds.

**Pronunciation.** AiVA and AiVRIC are set in `_course.json`. Server names (JMP-01, FS-02, BKP-01) appear on the board and are never spoken: the script says "the jump host", "the file server for HR and finance", "a legacy file server" and "the backup server". Numbers and times are written as words (two fourteen, six hundred, forty).

**No spoilers.** The video stops where the lab starts: the first alert, at 02:14. It names only the systems the written briefing names, shows the board as stage 1 shows it, and gives away no later inject, no decision and no answer to a drill.

**Fact check against the lab.** About 600 people; customers book and track shipments on the platform; four distribution centers on an old warehouse system; administrators reach it through the jump host; about 40 servers; HR and finance shares on FS-02; the legacy file server FS-LEG01, kept running under a time-limited exception; backups on BKP-01 with a copy offline to a safe every Saturday night; the incident commander may isolate individual servers; taking the warehouse system offline needs the VP of Operations; the first alert is an administrator account reading credentials out of memory on the jump host; the three meters are servers affected, shipping disruption and trust lost; the drills named are the log reading, the order of evidence collection and the recovery crew; "There are no perfect answers" is the lab's first ground rule.

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Cold open (0:00)

**On screen.** AiVA on camera, speaking, with "AiVA · AI presenter" top right. No title yet. Three large lines on the left, one per paragraph: "Tuesday, 02:14" with "Your phone is ringing"; "One alert, on one server" with "Routine patching, or the first minutes of an attack?"; "You are the incident commander on call". They clear for the title card: "Ransomware at 02:14".

**AiVA.**
It's Tuesday, two fourteen in the morning, and your phone is ringing.

A night analyst has one alert, on one server. It might be routine patching. It might be the first minutes of a ransomware attack.

You're the incident commander on call. What you do next is this lab.

## 2. Your role (0:17)

**On screen.** AiVA stays on camera for her first paragraph, then moves to her corner as the scene comes in. Six cards in two rows, each as AiVA reaches it. Top row, the company: "Big Venture", "The platform", "Four distribution centers". Bottom row, the learner: "You", then in green "Yours to decide: isolating a single server", then in amber "Needs the VP of Operations: taking the warehouse system offline".

**AiVA.**
I'm AiVA, AiVRIC's AI guide. Here's your briefing before you take that call.

You work for Big Venture, a freight software company of about six hundred people. Customers book and track shipments on its platform, and four distribution centers run on an older warehouse system.

You're the security lead, and this week you're the incident commander. You may isolate a single server on your own authority.

Taking the warehouse system offline is not your call. That needs the VP of Operations.

## 3. The situation board (0:46)

**On screen.** The lab's own situation board, whole at first. The camera moves in on the gateway and the jump host, with a ring on the jump host; out to the data room, ringing the other servers, then FS-02, FS-LEG01 and BKP-01 in turn; down to BKP-01 and the offline safe, ringing the safe; then back to the gateway, the jump host and FS-02. On "reading credentials" the jump host turns amber ("Attacker tool"), the link from the gateway becomes the attacker's path, and the strip under the board reads "JMP-01: an administrator account is reading credentials out of memory."

**AiVA.**
This is your situation board. It shows what you know, not what is true, and it changes after every decision you make.

Administrators reach the warehouse system through one jump host. Around it sit about forty servers.

Among them: the file server for HR and finance, a legacy file server kept running under an exception, and the backup server.

One copy of the backups goes offline to a safe, every Saturday night.

Tonight's alert is on the jump host. An administrator account is reading credentials out of memory.

## 4. How the lab runs (1:21)

**On screen.** Four steps in a row: "Decide", "Watch", "Work the evidence", "Count the cost". Under them, on the last paragraph: "No perfect answers: every option costs something."

**AiVA.**
Here's how the lab runs. Every decision is a turn. You commit, the clock moves, and the board shows what your move changed.

Between turns, you work the evidence by hand. You'll read a log, put evidence collection in order, and place a recovery crew.

Three meters keep count of the damage: servers affected, shipping disruption, and trust lost.

There are no perfect answers. Every option is something a reasonable responder might do, and every one costs something.

## 5. A strong run (1:52)

**On screen.** Three cards, one per habit: "Scope first", "Contain, and keep the evidence", "Tell people yourself". Then a line under them: "Then: an after-action report against the strongest run, turn by turn".

**AiVA.**
What does a strong run look like? Three habits.

Find out how far it has gone before you act.

Contain it at the lowest cost that works, and keep the evidence.

And tell people yourself, before they hear it from someone else.

At the end, an after-action report sets your run against the strongest one, turn by turn.

## 6. Take the call (2:16)

**On screen.** AiVA on camera again. One statement on the left: "Your phone is still ringing. Take the call." with "Start the exercise below this video" beneath it.

**AiVA.**
Your phone is still ringing.

Take the call.
