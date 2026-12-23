# Lesson videos

Turns a lesson's video script into a narrated 1080p video with AiVA as the trainer. The format and voice rules are in `content/video/aiva-trainer-guide.md`.

```
node tools/video/render.mjs content/video/<course>/<nn>-<lesson>.md            # the video (uses ElevenLabs characters)
node tools/video/render.mjs content/video/<course>/<nn>-<lesson>.md --stills   # one frame per segment, with narration
node tools/video/render.mjs content/video/<course>/<nn>-<lesson>.md --silent --stills --out <dir>   # layout check, free
```

Output goes to `video-out/<course>/` (not committed): the `.mp4`, captions (`.vtt`), chapters, a transcript and a poster. Speech is cached per paragraph in `.video-cache/`, so a re-render only pays for paragraphs whose text changed.

## Files for one lesson

| File | What it holds |
|---|---|
| `content/video/<course>/_course.json` | Defaults for the course: `course` (title shown top right), `voice`, `model`, and `say` (pronunciation: `["as written", "as sent to the voice"]`). |
| `<nn>-<lesson>.md` | The script. A header table with `| Lesson | \`path to the lesson's .html\` |`, then one section per segment: `## 3. Title (1:50)`, a `**On screen.**` paragraph for people, and `**AiVA.**` followed by the paragraphs AiVA says. A section without a number (for example the fact check) is ignored. |
| `<nn>-<lesson>.scenes.json` | What is on screen for each numbered section, and when: `{ "lessonLabel": "Lesson 2 of 8", "segments": { "1": { "template": ... }, ... } }`. May add its own `say` entries. |

## Cues

Every `at` (and `until`, `title_at`, `count_to`) is a cue, relative to the section's own paragraphs. Paragraph 0 is the first thing AiVA says in the section.

| Cue | Means |
|---|---|
| `2` | when paragraph 2 starts |
| `"2$"` | when paragraph 2 ends |
| `"2+0.5"` | halfway through paragraph 2 |
| `"2:the words"` | when those words are spoken in paragraph 2 (case-insensitive; use a short phrase that appears once) |
| `"start"`, `"end"` | the section's start and end |

A scene with no `at` of its own starts with its section. Nothing should appear before AiVA mentions it, so give every item a cue at or just before the words that introduce it. A phrase that is not found prints a warning and falls back to the paragraph's start.

## Segment fields

Every segment has a `template`. `chapter` is optional: it shows as the small label top left and becomes a chapter marker; leave it off the cold open, the introduction and the bridge. `"skip": true` leaves a section out of the video.

Text is plain unless a field is called `html` or is a `title` (titles may use `<span class="grad">…</span>` for the gradient words). Tones are `cyan`, `green`, `amber`, `violet`, `red`.

The content area is about 1660 by 640 pixels. The limits below are what fits; test with `--silent --stills` and look at the frames.

| Template | Fields | Fits |
|---|---|---|
| `open` | `kicker`, `title`, `title_at`, `docs: [{ title, total, at, count_to, rows: [8 strings] }]` | Two scrolling questionnaires, then the lesson title. Specific to lesson 1. |
| `hook` | `kicker`, `title`, `title_at`, `lines: [{ text, sub?, at }]` | A cold open in 2 or 3 large lines (each up to about 60 characters), which clear at `title_at` for the title card. |
| `intro` | `tag`, `name`, `role`, `course`, `items: [{ text, at }]`, `foot?: { text, at }` | AiVA's large portrait and name. First video of a course only. Three items. |
| `agenda` | `kicker`, `title`, `items: [{ text, at }]` | The lesson title and 3 or 4 things it covers. Lessons after the first. |
| `columns` | `title`, `cols: [{ k, q, p?, tone, at }]` (three), `def?: { k, html, at }` | Three columns and a definition box of up to three lines. |
| `cards` | `title`, `cols` (2 or 3), `cards: [{ k, p?, tone?, at }]`, `note?` | Up to 6 cards in 3 columns, or 4 in 2. `p` up to about 70 characters. |
| `steps` | `title`, `steps: [{ k, p?, at }]`, `note?` | 3 to 5 steps in a row (6 is tight). `k` one or two words, `p` up to about 40 characters. |
| `compare` | `title`, `left` and `right`: `{ tag, k, tone, at, items: [{ text, at }] }`, `note?` | Two panels with up to 4 items each. |
| `rows` | `title`, `sub?`, `rows: [{ k, tag, tone, p, apart?, at }]`, `asks?: [{ text, at }]` | 4 rows (5 without `asks`). `p` one line, up to about 85 characters. |
| `table` | `title`, `head: [..]`, `rows: [{ cells: [..], at }]`, `note?` | 2 to 4 columns, up to 5 rows. Cells up to about 45 characters; the first column does not wrap. |
| `checklist` | `title`, `items: [{ text, at }]` | 5 ticked lines (6 is tight), each up to about 85 characters. |
| `hub` | `title`, `center`, `center_sub?`, `spokes: [{ k, p, at }]` (four), `chips?: [{ text, ghost?, at }]`, `once?: { text, at }` | A centre with four things pointing at it; up to 6 chips beneath, replaced by `once`. |
| `figure` | `title`, `figure: { index, caption?, at? }`, `notes?: [{ text, at }]` | The lesson's own figure (`index` 0 is the first `<svg>` in the lesson), with up to 4 short notes beside it. |
| `split` | `title`, `islands: [{ k, p, at }]` (four), `symptoms: [{ k, p, at }]` (four), `figure: { index, at, title, caption }` | Four separate things and four problems, which clear for the lesson's figure. |
| `statement` | `kicker`, `html`, `sub?: { text, at }` | One sentence to remember, up to about 150 characters, with `<b>` for the key phrases. |
| `recap` | `kicker`, `title`, `items: [{ text, sub?, at }]` | Exactly three. |
| `handoff` | `title`, `steps: [{ text, sub?, at }]` (three), `next: { k, title, at }` | What to do on the page now, and the next lesson. |
| `still` | `kicker`, `title`, `text`, `image`, `caption` | A product still from `assets/learn/stills/` (`image` without `.jpg`). The optional bridge at the end. |
| `board` | `title?`, `clock?`, `say?`, `view?`, `steps: [{ at, set, links, say?, clock? }]`, `views: [{ at, nodes: [..], pad? }]`, `spots: [{ at, until, nodes: [..] }]` | A lab's own situation board, filling the scene. Lab briefing videos only: see below. |

`note` is `{ text, at }` or `{ html, at }`: one line under the scene that lands the point.

## Lab briefing videos

A lab has one briefing video, which its page shows above the written briefing. The script lives in `content/video/labs/<nn>-<lab slug>.md`, and its scenes file names the lab: `"lab": "<lab slug>"`. With that, the `board` template draws the lab's situation board from `content/labs/<slug>/lab.json` with the lab's own code (`assets/learn/lab-board.js`) and styles, so the video and the lab cannot drift apart.

In a `board` segment:

- `steps` change the board. Each is a board step as in the lab (`set` for systems, `links` for connections, both using the lab's state names) with an `at` cue; `say` puts a line in the strip under the board and `clock` changes the time top right. A system that changes glows briefly.
- `views` move the camera: `{ "at": cue, "nodes": ["GW", "JMP-01"], "pad": 40 }` frames those systems with that much room around them (in board units), `{ "at": cue, "all": true }` the whole board, `{ "at": cue, "box": [x, y, w, h] }` a region. `view` is the framing the scene opens on (the whole board when left out). A move takes about a second and a quarter, so leave at least two seconds between views.
- `spots` ring systems while AiVA talks about them, from `at` until `until`.

Server names stay on the board: the script says "the jump host", not "JMP-01". A briefing stops where the lab starts, and gives away no later inject, decision or drill answer.

Publish with `--course labs` (files named `<nn>-<lab slug>.mp4` become `labs/<lab slug>` in `published.json`), then build.

## The flagship kit, and the welcome video

The academy's own videos (the welcome video on the home page, `content/video/academy/01-welcome.md`) use a kit of extra templates, a step above the lesson templates. A scenes file asks for it with `"kit": "flagship"`. `render.mjs` then adds `tools/video/kits/flagship.html` to the stage and gives it `DATA.kit` from `tools/video/kits/flagship.mjs`: the catalog's own numbers, the schools and their courses, the paths, the published course covers, the lab previews and the badge artwork (`assets/learn/badges.js`). Those are read at render time, so a re-render after a course or a lab is added brings the picture up to date. A video that names no kit never loads any of this, and renders exactly as before.

Three more settings in the scenes file go with it: `"lead"` is the silence before AiVA's first word (0.8 seconds by default; the title sequence needs about 2.8), `"brand"` is the word beside the logo top left ("Learning" by default), and `"lab"` still names the lab whose board a `board` segment draws.

| Template | Fields | What it draws |
|---|---|---|
| `titlecard` | `label`, `kicker`, `line`, `title`, `tagline: { html, at }`, `sub?: { text, at }` | The title sequence: the mark rises on a dark curtain with `label` under it, the curtain opens on AiVA and the mark flies to its place top left; then `line` and `title` (in the gradient) beside her. First segment, with `"camera": true`. |
| `mosaic` | `title`, `title_at`, `dim_at`, `counters: [{ n, label, sub?, at }]` (two), `every: { k, at, items: [{ icon, text, at }] }` | A wall of the real course covers and lab previews in depth, which dims at `dim_at` for two counters and a list. `n` names a count from the catalog: `courses`, `lessons`, `videos`, `paths`, `labs`. |
| `schools` | `title`, `schools: [{ key, line, at }]`, `all_at` | One panel per school, in its own color, with its courses' names and their number from the catalog. Each glows while it is talked about; all three settle at `all_at`. |
| `roles` | `title`, `lit: [{ roles: [..], at }]`, `route_at`, `routes: [{ role, at, sub? }]` | Every role the catalog has a path for, drifting past in three rows; `lit` lights roles as they are named. At `route_at` a panel shows each `routes` path in turn, a line running through its courses. |
| `spotlight` | `kicker`, `lines: [{ text, grad?, at }]`, `pics` (`"lab"` or `"course"`), `pics_at`, `max?` | A few large words beside AiVA, and up to four real page previews fanned under them. With `"camera": true`. |
| `rewards` | `title`, `items: [{ icon, k, p, at }]` (three), `cert: { at, course, pass, verify }`, `badges: { at, ids: [..] }`, `profile: { at }` | What a learner earns: three lines that light in turn, the site's certificate made out to "Your name", badge medallions drawn by `badges.js`, and a profile bar from the first level to the last. |
| `access` | `title`, `tiers: [{ icon, k, h, p?, items?, key?, tag?, at }]` (three), `note?` | Three panels joined by arrows; the `key` one is brighter, and `"icon": "lock"` opens as it arrives. |
| `cta` | `kicker`, `lines: [{ text, grad?, at }]`, `url`, `url_at`, `chips: [{ text, at }]` | The close beside AiVA: two lines, the address in a lit panel, and short notes. Last segment, with `"camera": true`. |

Icons are `play`, `doc`, `check`, `tools`, `medal`, `star`, `book`, `person`, `globe` (and `lock` in `access`). `dim_at`, `all_at`, `route_at`, `url_at` and `pics_at` are cues like `at`.

To see an animated video before paying for anything, ask for AiVA's timing and framing with her still picture standing in:

```
node tools/video/render.mjs content/video/academy/01-welcome.md --silent --aiva-still --stills --out <dir>   # frames
node tools/video/render.mjs content/video/academy/01-welcome.md --silent --aiva-still --out <dir>            # a silent storyboard video
```

Publish with `--course academy`: `01-welcome.mp4` becomes `academy/welcome` in `published.json`, its cover is drawn from the words under `"covers"` in `content/video/academy/_course.json` (`node tools/video/covers.mjs --course academy` draws it at any time), and after `node tools/build.mjs` the home page shows the player directly under its hero. It belongs to no course and no lab, and `assets/learn/gate.js` leaves every `academy/` video open to everyone: it is never a visitor's one free video.

## An animated AiVA

A video can show AiVA moving instead of her still portrait. Lab briefings do. Ask for it in the scenes file:

```json
"aiva": { "image": "aiva-cover-1" }
```

and say where she is on camera with `camera` on a segment: `"camera": true` for the whole segment, or `"camera": 1` for the paragraphs before paragraph 1 (her first words there are spoken on camera, then the scene comes in and she moves to her corner). On camera her picture fills the frame, the scene's text keeps to the left half, and "AiVA · AI presenter" shows top right. Everywhere else her face moves in the corner.

```
node tools/video/render.mjs content/video/<course>/<nn>-<name>.md --stills     # narrate first: the clips are driven by the narration
node tools/video/animate.mjs content/video/<course>/<nn>-<name>.md --dry       # the clips and what they would cost
node tools/video/animate.mjs content/video/<course>/<nn>-<name>.md             # make them (paid)
node tools/video/render.mjs content/video/<course>/<nn>-<name>.md              # the video, with AiVA animated
```

How it works, and what follows from it:

- `animate.mjs` makes **one clip per paragraph** with Higgsfield (`wan/v2.7/image-to-video`): her picture is the first and the last frame, and the paragraph's narration drives her. It costs about $0.11 a second on camera (1080p) and $0.075 in the corner (720p). The Higgsfield key is a network secret for `api.higgsfield.ai`; the tool never reads it.
- A clip is whole seconds long, from 2 to 15. So in an animated video each paragraph gets a **slot** of its length plus a breath, rounded up to a whole second, and the clips play back to back. Pauses between paragraphs are therefore 0.3 to 1.3 seconds, a little longer than in other videos. A paragraph longer than 14.7 seconds must be split in the script.
- Every clip ends close to the pose the next begins in, and a fifth-of-a-second dissolve takes up the rest.
- Clips are kept in `.video-cache/aiva/` by picture, narration, length, size and prompt. Change a paragraph's words and only that clip is made again.
- A bad take: `animate.mjs <script> --retake s3p1` makes that paragraph again. To keep the retake, record it in the scenes file, as the tool tells you: `"aiva": { "takes": { "s3p1": 1 } }`.
- `render.mjs --no-aiva` renders with the still portrait and the usual timing. A paragraph without a clip yet shows her still picture, with a warning.
- `"head"` in `aiva` says where her head is in the picture (`cx`, `cy` as fractions of width and height, `size` as a fraction of the height), for the corner. The default fits `aiva-cover-1`.

## Checking a render

- Look at the `--stills` frames for every segment: nothing clipped, nothing overlapping the captions or the chapter label.
- After a narrated render, the transcript (`.txt`) should match the script, and the `.vtt` captions should line up with the speech.

## Publishing a video

The `.mp4` files are too large for the repository. They live in a Cloudflare R2 bucket, `aivric-academy-videos`, served at `https://media.aivric.com`; the site keeps only what the lesson page needs.

```
node tools/video/publish.mjs <render-output-dir> --course <course-slug>            # prepare: free, local
node tools/video/publish.mjs <render-output-dir> --course <course-slug> --upload   # and upload the .mp4 files
node tools/build.mjs
```

`publish.mjs` reads every `<nn>-<lesson>.mp4` in the folder, with the files `render.mjs` wrote beside it, and:

- draws the cover the player shows before it starts, `assets/learn/video/<course>/<lesson>.jpg`, and the course's own cover, `assets/learn/video/<course>/cover.jpg`
- copies the transcript to `content/video/published/<course>/<lesson>.txt`
- records the video in `content/video/published.json`: its name in storage, length, size and chapters

A lesson page shows the player once its lesson is in `published.json` and `base` there is set to the public address of the bucket. With `base` empty, pages are built without a player.

The name in storage carries a short hash of the file (`01-what-grc-is.2c879aa6.mp4`), so a re-rendered video gets a new address and nobody is shown a stale copy. Old files can be deleted from the bucket once the site has been rebuilt and deployed.

`--upload` sends the files through the Cloudflare API to the bucket named in `published.json`. It needs an API token with the **Workers R2 Storage: Edit** permission: in the cloud environment it is saved as a network secret for `api.cloudflare.com` and never read by the tool; elsewhere, pass it as `CLOUDFLARE_API_TOKEN`.

The player is `assets/learn/video.js` and `video.css`: the cover with a labelled play control, chapter buttons that jump to their moment, the learner's place remembered in the browser, and the transcript under the video. On a lesson page the player is the first thing on the page, in place of the printed title. A course page features the course's first video beside its title. The videos carry their own captions, so no caption track is loaded.

### Covers

`tools/video/covers.mjs` draws the covers from `tools/video/cover.html`: AiVA on the right, the title on the dark left, and the lower left kept clear for the play control. A title of three lines or more drops the line under it so that corner stays clear at every size. AiVA's picture comes from `tools/video/assets/aiva-cover-*.jpg`, and lessons take them in turn. Run it on its own after changing a lesson or course title:

```
node tools/video/covers.mjs                        # every published video and course
node tools/video/covers.mjs --course grc-management
```

### Course cards and teasers

On the Foundations page each course card shows the course's video. The picture is `assets/learn/video/<course>/card.jpg`, which `covers.mjs` draws for every live Foundations course from the same template (only the course's short name, large, because a card shows it at a quarter of the size). For a course with a video, the card plays a teaser over the picture while the pointer or the keyboard is on it (`assets/learn/teaser.js`); the picture opens the lesson the video belongs to, and the words under it open the course. A course with no video yet shows the picture and "Video coming soon".

The teaser is `assets/learn/video/<course>/teaser.mp4`: about 14 seconds, silent, 768 x 432, a few hundred KB, kept in the repo beside the covers so it starts at once. `tools/video/teaser.mjs` cuts it from the course's first lesson video: AiVA's introduction, then the last seconds of the first four chapters, joined with quick fades. `publish.mjs` runs it when that lesson is in the folder it publishes; to cut one by hand:

```
node tools/video/teaser.mjs out/01-what-grc-is.mp4 --course grc-management
```

It needs ffmpeg. The teaser is not fetched until a card is first pointed at, and it does not play on touch screens, for anyone who asked for less motion, or with data saving on.
