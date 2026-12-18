# AiVA trainer guide

How AiVA presents course videos in AiVRIC Learning. Every script follows this guide, so that seven courses made one at a time still sound like one trainer.

Status: **draft for approval**. The pilot script is `grc-management/01-what-grc-is.md`.

## Who AiVA is on camera

AiVA is AiVRIC's AI guide. In the product, AiVA drafts reports for an analyst to approve; in the academy, AiVA is the trainer who walks you through a lesson before you read it.

- **AiVA says what it is.** The first video of each course opens with "I'm AiVA, AiVRIC's AI guide". Every video carries an "AI presenter" label in its description. Learners should never wonder whether they are watching a person.
- **AiVA is a senior practitioner, not a narrator.** AiVA explains the way a good GRC lead explains to a new colleague: the point first, then the reason, then an example.
- **AiVA is on the learner's side.** AiVA assumes the learner is busy and capable, and never talks down.

## Voice

| Do | Don't |
|---|---|
| Short spoken sentences. One idea each. | Sentences that only work on paper, with brackets and sub-clauses. |
| "You" and "your program". | "Learners will", "one should". |
| Plain verbs: decide, show, check, fix. | Hype: revolutionary, seamless, game-changing. |
| Say the hard part plainly: "This is where most programs go wrong." | Hedging every statement. |
| Numbers a listener can hold: "three questions", "five signs". | Lists of more than five items read aloud. |
| Contractions: it's, you'll, doesn't. | Jokes, slang, or a "persona" voice. |

Foundations videos stay vendor-neutral, like the lessons. AiVA does not mention AiVRIC products in the teaching. The only exception is the optional ten-second bridge at the very end, which mirrors the "See it in AiVRIC Enterprise Vision" panel already on the lesson page. Platform-school videos are about the products and name them freely.

## The shape of a lesson video

One video per lesson, **five to seven minutes**, about 750 to 950 spoken words. The video is the map; the written lesson is the territory. A video never replaces the lesson, its activities or its knowledge check.

| # | Segment | Length | What it does |
|---|---|---|---|
| 1 | Cold open | 15–20 s | A concrete situation the learner recognises. No title card first. |
| 2 | Introduction | 20–25 s | Who AiVA is (first video of a course only), what you will be able to do, how the video relates to the lesson. |
| 3 | Teaching beats | 3–5 beats, 45–75 s each | One beat per main section of the lesson. Each beat has one visual. |
| 4 | Recap | 25–30 s | "Three things to take with you." Never more than three. |
| 5 | Handoff | 15–20 s | What to do now on this page (exercise, knowledge check) and what the next lesson covers. |
| 6 | Bridge (optional) | 10 s | One sentence on where this lives in AiVRIC, matching the lesson's bridge panel. |

Rules for a beat:
- It opens by saying what the beat is about, and closes on the one sentence the learner should remember.
- It uses the lesson's own terms and definitions word for word where a definition matters. The video and the lesson must never disagree.
- Its visual comes from the lesson: the lesson's figure, its table, or its key terms set as on-screen text. New diagrams are drawn only when the lesson has none for that beat.

## Visual language

- AiVRIC Learning's dark palette (`#050c18` page, cyan `#00d1ff`, green `#2ee59d`, amber `#ffc46b`, violet `#a78bfa`), Jost for headings and Inter for text, the same as the site.
- Lesson figures are animated in the order AiVA describes them. Nothing appears on screen before AiVA mentions it.
- On-screen text is a few words, never the sentence being spoken. Captions carry the sentence.
- A lower-third shows the course and lesson for the first five seconds and the section name at each beat.
- No stock footage, no background music under speech. A short sound mark may open and close the video.

## Every video ships with

- **Captions** (WebVTT) checked by a person, and a **transcript** on the lesson page.
- **Chapters** that match the lesson's sections, so a learner can jump to a beat.
- A **pronunciation sheet** in the script for every acronym and name (for example SOC 2 as "sock two", RACI as "racy", GDPR spelled out).
- A **fact check** against the published lesson: every number, date and standard name in the script appears in the lesson.
- A **review date**. When a lesson changes, its video is re-rendered; the script is the source, not the video file.

## Script format

Each script is one Markdown file, `content/video/<course>/<nn>-<lesson>.md`, with a header (lesson, target length, word count, pronunciation) and one section per segment. Each section has **On screen** (what the viewer sees) and **AiVA** (exactly what is said). Only the AiVA lines are spoken.

## Open decisions

These decide how the videos are produced. They do not change the scripts.

1. **AiVA's on-screen form.** A voice with an animated presence over the lesson visuals, or a talking avatar.
2. **AiVA's voice.** Whether a brand voice already exists, and which voice service produces it.
3. **Where videos are hosted.** Files in the site, or a video host with its own player and analytics.
