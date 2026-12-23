# Welcome to the AiVRIC Academy

**Script, for approval.** The welcome video: the first thing a new visitor may watch, on the home page. AiVA says what the academy is, what is in it, who it is for, what you earn, what is free, and what to do next. What is on screen, and when, is in `01-welcome.scenes.json`.

| | |
|---|---|
| Page | `index.html` (the home page; built by `tools/build.mjs`) |
| Target length | about 2 minutes 15 seconds |
| Spoken words | about 290 |
| Chapters | What's inside · Three schools · Who it's for · Labs · What you earn · Free to start |
| Published as | `academy/welcome` (`node tools/video/publish.mjs <render-output-dir> --course academy`) |

**AiVA is animated in this video.** She is on camera for the welcome, for her words that introduce the labs and for the close, and her face moves in the corner for the rest (`"aiva"` and `"camera"` in the scenes file; clips made by `tools/video/animate.mjs`). No paragraph may run past 14.7 seconds; the longest here is 25 words.

**Premium visuals.** This video uses the flagship kit, `tools/video/kits/flagship.html`: a title sequence, a wall of the real course covers with counters, the three schools, the roles and a path, the lab pages, a certificate with the site's badge medallions, the free tiers and a closing call to action. The situation board in section 6 is a real lab's board, drawn by the lab's own code. The numbers, names, covers and badges on screen are read from the repository when the video is rendered (`tools/video/kits/flagship.mjs`), so re-rendering after a course or a lab is added brings the picture up to date; the spoken words are written to stay true without it.

**Pronunciation.** AiVA: "Ayva" and AiVRIC: "Ayvrick" (set in `_course.json`). "Sales and Marketing" is written with "and" in the spoken lines and with an ampersand on screen. Numbers are written as words: twenty, a hundred and twenty, three, eighty percent; on screen they are digits.

**Rules this script keeps.** It names only AiVRIC, AiVA and AiVRIC's own school names. It names no other company or product, gives no price beyond "free", makes no comparison, and shows no real person: the certificate on screen reads "Your name".

Only the **AiVA** lines are spoken. **On screen** describes what the viewer sees.

---

## 1. Welcome (0:00)

**On screen.** A title sequence before AiVA speaks: on a dark stage the three bars of the AiVRIC mark rise one after another, the name arrives beside them, rings of light open out behind and the word "Academy" settles under the mark. The dark then opens from AiVA outwards, like an iris, while the mark flies to its place top left. AiVA is on camera, with "AiVA · AI presenter" top right. Beside her the title rises word by word: "Welcome to the" and, large and in the brand gradient, "AiVRIC Academy". On her second paragraph: "Learn the work. Then prove it." and "Security, risk and compliance, taught by practitioners".

**AiVA.**
Welcome to the AiVRIC Academy. I'm AiVA, AiVRIC's AI guide.

This is where you learn the work of security, risk and compliance, and then prove it.

## 2. What's inside (0:14)

**On screen.** AiVA moves to her corner. A wall of the academy's real course covers and lab pages, tilted back in depth, its rows drifting past each other. As AiVA gives the numbers the wall dims and softens, and three glass panels arrive over it: a counter that runs up to the number of courses, a counter that runs up to the number of lessons, and "In every lesson" with three lines that land on her words: "A short video from AiVA", "The written lesson", "A knowledge check".

**AiVA.**
Inside are more than twenty courses and more than a hundred and twenty lessons, written by practitioners.

Every lesson has a short video from me, the written lesson, and a knowledge check.

## 3. Three schools (0:29)

**On screen.** "Three schools". Three faint outlines wait; three tall panels turn in from depth to fill them, one per paragraph, each in its school's own color and each glowing while AiVA talks about it: Foundations, "Vendor-neutral courses on the work itself"; AiVRIC Platform, "Operator training for AiVRIC's own apps"; Sales & Marketing, "For the teams who take it to market". Each panel fills with the names of its courses and counts them.

**AiVA.**
The courses sit in three schools.

Foundations is vendor-neutral. It teaches the work itself, from governance, risk and compliance to AI governance, security operations and privacy.

AiVRIC Platform is operator training for AiVRIC's own apps.

Sales and Marketing is for the teams who take it to market.

## 4. Who it's for (0:51)

**On screen.** "Built for the job you do". Three rows of role names drift past in opposite directions, large at first: every role the academy has a path for. Each one lights as AiVA names its group. On "Pick a path" the rows draw back and a panel rises under them: the path for a GRC analyst, a line running through its courses in order, each stop lighting as the line reaches it; then the same for an account executive.

**AiVA.**
Who is it for? Analysts, security leaders, auditors, privacy leads, engineers and service providers.

Not sure where to start? Pick a path. Each one puts the courses in order for a job.

## 5. Labs (1:05)

**On screen.** AiVA is on camera again. Beside her, large: "Know it." and, in the gradient, "Then run it under pressure." Under the words the academy's lab pages fan out, each with its lab's name.

**AiVA.**
Then there are the labs. Knowing it is one thing. Running it under pressure is another.

## 6. A lab's situation board (1:12)

**On screen.** AiVA moves to her corner as a real lab's situation board comes in: "Ask BV and what it touches", from the AI incident tabletop, as that lab first shows it. On "You decide" the camera moves in on the customers and the assistant, two systems change color ("3 complaints", "One screenshot") and the strip under the board reads the lab's own first line. On the last paragraph the camera pulls back to the whole board.

**AiVA.**
In a tabletop lab, you take the call in a simulated incident. You decide, turn by turn, and a live situation board shows what changed.

You leave with an after-action report against the strongest run.

## 7. What you earn (1:28)

**On screen.** "What you earn". Three lines light in turn: "Skills you can use at work", "A certificate anyone can verify", "Badges and a profile to share". They start large in the middle; as AiVA reaches the certificate they move to the left and, on the right, a certificate turns in from depth and a band of light crosses it: the site's own certificate, made out to "Your name" for GRC Management Fundamentals, pass mark 80%, with the address where anyone can verify it. On the third, six of the site's badge medallions spring up under it, bronze to aurora, and a profile bar starts to fill, from Novice toward Legend.

**AiVA.**
What do you get? Skills you can use at work. Lessons end with something to try on your own program.

Finish a course with eighty percent across its knowledge checks, and you can claim a certificate anyone can verify.

Along the way, you earn badges and build a profile to share.

## 8. Free to start (1:51)

**On screen.** "Free to start". Three panels rise in turn into three faint outlines, joined by arrows: "No sign-up: read every lesson"; "No account: your first video and your first lab"; and, brighter than the others and marked "Free", "A free account unlocks the rest", where a padlock opens and three ticks land: "Every lesson video and lab", "Your progress on any device", "Certificates, badges and a profile".

**AiVA.**
The courses are free. Every lesson is open to read, with no sign-up.

Your first video and your first lab need no account. A free account unlocks the rest and keeps your progress.

## 9. Start (2:06)

**On screen.** AiVA on camera again. Beside her: "Pick a course." and, in the gradient, "Or pick a path." Then the address, "academy.aivric.com", in a panel with light running round its edge, and two notes: "Free to read", "No sign-up". The picture holds on her to the end.

**AiVA.**
So pick a course, or pick a path, and start your first lesson.

I'll see you inside.

---

## Fact check

Every claim, spoken or on screen, and where it comes from in the repository. Counts are as of this script; the pictures count again each time the video is rendered.

| Claim | Source |
|---|---|
| "AiVA, AiVRIC's AI guide"; an AI presenter, labelled | `content/video/aiva-trainer-guide.md` (who AiVA is on camera); the "AI presenter" label is drawn by `tools/video/stage.html` |
| "learn the work ... and then prove it"; "Learn the work. Then prove it."; "Security, risk and compliance, taught by practitioners" | The home page headline and title in `tools/build.mjs` ("Learn the work. Then prove it."; "AiVRIC Learning — security, risk and compliance, taught by practitioners") |
| "more than twenty courses" (on screen: 21) | `content/catalog.json`: 21 courses, all `"status": "live"` (8 Foundations, 9 AiVRIC Platform, 4 Sales & Marketing) |
| "more than a hundred and twenty lessons" (on screen: 127) | The `lessons` lists of the 21 `course.json` files: 127 lessons. `node tools/build.mjs` reports "21 courses, 127 lessons" |
| "written by practitioners" | Home page: "Free, practitioner-written courses"; "Lessons are written by practitioners" (`tools/build.mjs`) |
| "Every lesson has a short video from me" (on screen: "Each with its own video") | `content/video/published.json`: 127 lesson videos, one for each of the 127 lessons (checked key by key) |
| "the written lesson, and a knowledge check" | Each of the 127 lessons has its page and its answer key: `node tools/build.mjs` writes "answer keys: 21 courses, 127 lessons"; the Foundations school lede says "a knowledge check in every lesson" |
| "three schools": Foundations, AiVRIC Platform, Sales & Marketing | `content/catalog.json`, the three schools that hold courses |
| Foundations "is vendor-neutral", "the work itself" | `content/catalog.json`: "Vendor-neutral courses in the disciplines behind security, risk and compliance"; "Courses on the work itself, not on a product" |
| "governance, risk and compliance ... AI governance, security operations and privacy" | Foundations courses: GRC Management Fundamentals, AI Governance Fundamentals, Security Operations Fundamentals, Data Security and Privacy Fundamentals (and four more, shown on screen) |
| AiVRIC Platform "is operator training for AiVRIC's own apps" | `content/catalog.json`: "Operator training for the AiVRIC platform" |
| Sales & Marketing "for the teams who take it to market" | `content/catalog.json` and the home page: "for the people who take this technology to market" |
| "Analysts, security leaders, auditors, privacy leads, engineers and service providers" | The roles of `content/catalog.json` `paths`: GRC analyst; Security leader / CISO; Auditor; Privacy lead / DPO; Cloud security operator, AI governance / ML engineer, Application security / DevSecOps engineer; MSP or vCISO. The other five roles (platform administrator and four sales and marketing roles) are on screen too |
| "Pick a path. Each one puts the courses in order for a job" | `content/catalog.json`: 13 paths by role; "The order to take courses in for the job you do, or the one you're moving into" |
| The two paths shown | `paths`: GRC analyst (4 courses) and Account executive (4 courses), with the courses' own short names |
| "the labs"; "Knowing it is one thing. Running it under pressure is another." | Home page: "Know it. Then run it under pressure." No number of labs is spoken or shown: there are four today and another is on the way |
| "In a tabletop lab, you take the call in a simulated incident. You decide, turn by turn, and a live situation board shows what changed." | `content/catalog.json` labs lede: "You make the calls one turn at a time, watch a live situation board change with each one". Three of the four labs are tabletops; the fourth is a capture the flag, which is why the line says "a tabletop lab" |
| "an after-action report against the strongest run" | Labs lede: "leave with an after-action report that sets your run against the strongest one" |
| The board, its clock, the two changes and the line under it | `content/labs/ai-assistant-incident/lab.json`: the board "Ask BV and what it touches", "Thu 16:40", and the first board step of stage 1. Nothing later in the lab is shown |
| "Skills you can use at work. Lessons end with something to try on your own program." | Home page: lessons "end with something to try on your own program" |
| "Finish a course with eighty percent across its knowledge checks, and you can claim a certificate anyone can verify." | Home page: "Finish every lesson in a course with 80% across its knowledge checks, then sign in and claim a certificate with an ID anyone can verify"; every `course.json` has `"pass": 80` |
| The certificate on screen | The words of the site's certificate in `assets/learn/account.js`; the verify address `academy.aivric.com/verify.html` from the same file. "Your name" stands where a learner's name goes |
| "you earn badges and build a profile to share" | `assets/learn/badges.js` (26 badges; levels Novice to Legend) and the public profile and share pages (`assets/learn/profile.js`, `assets/learn/share.js`). The six medallions are drawn by `badges.js` itself |
| "The courses are free. Every lesson is open to read, with no sign-up." | Home page: "Every lesson is open. No sign-up to read."; every live course carries the "Free" chip |
| "Your first video and your first lab need no account." | `assets/learn/gate.js`: "Without an account a visitor can watch one lesson video and run one lab"; home page: "Your first lesson video and lab need no account either; a free one unlocks the rest" |
| "A free account unlocks the rest and keeps your progress" (on screen: "Every lesson video and lab", "Your progress on any device", "Certificates, badges and a profile") | `assets/learn/gate.js` and `assets/learn/account.js`: "A free account unlocks every lesson video and lab, keeps your progress and knowledge-check answers on any device, and lets you claim a verifiable certificate"; the account page: "your profile, progress on every device, badges, and course certificates" |
| "academy.aivric.com"; "Free to read", "No sign-up" | `CNAME`; home page: "Every lesson is open. No sign-up to read." |
| The cover: "The academy in two minutes. What is inside, who it is for, what you earn and what is free." | This script; the length is about two minutes (check it against the narrated length before publishing, and change the words in `_course.json` if it is not) |
