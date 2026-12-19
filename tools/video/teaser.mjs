#!/usr/bin/env node
// A course's teaser: the short silent clip its card plays when a learner points at it (assets/learn/teaser.js).
//
//   node tools/video/teaser.mjs <lesson-video.mp4> --course <course-slug>
//   node tools/video/teaser.mjs <lesson-video.mp4> --course <course-slug> --webm    also a .webm (for browsers without H.264)
//
// Give it the rendered video of the course's first lesson that has one (tools/video/publish.mjs does this for you when
// that lesson is in the folder it publishes). It cuts five short moments out of the video — AiVA introducing the lesson,
// then the end of each of the first four chapters, when the scene on screen is fully built — joins them with quick
// fades, and saves assets/learn/video/<course>/teaser.mp4: small (768 x 432, no sound, about 14 seconds), so it starts
// at once and lives in the repo beside the covers. The chapter times come from content/video/published.json.
// Free and local: it needs ffmpeg, nothing else.
import { readFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2), flag = (k) => args.includes(`--${k}`), opt = (k) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : null; };
const src = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--course'), course = opt('course');
if (!src || !course || !existsSync(src)) { console.error('usage: node tools/video/teaser.mjs <lesson-video.mp4> --course <course-slug> [--webm]'); process.exit(1); }

const manifest = JSON.parse(readFileSync(join(repo, 'content/video/published.json'), 'utf8'));
const catalog = JSON.parse(readFileSync(join(repo, 'content/catalog.json'), 'utf8'));
const school = (catalog.courses[course] || {}).school;
if (!school) { console.error(`${course}: not in content/catalog.json`); process.exit(1); }
const lessons = JSON.parse(readFileSync(join(repo, `content/${school}/${course}/course.json`), 'utf8')).lessons || [];
const first = lessons.find((l) => manifest.videos[`${course}/${l.slug}`]);
if (!first) { console.error(`${course}: no published video yet (run tools/video/publish.mjs first)`); process.exit(1); }
const v = manifest.videos[`${course}/${first.slug}`], ch = v.chapters || [];
if (ch.length < 2) { console.error(`${course}/${first.slug}: needs at least two chapters to cut a teaser from`); process.exit(1); }

// the moments: AiVA's introduction (just before the first chapter), then the last seconds of the first four chapters
const LEN = 3.1, FADE = 0.35;
const ends = ch.slice(1, 5).map((c) => c.start);                     // where chapters 1 to 4 end
const cuts = [Math.max(0, ch[0].start - 9), ...ends.map((t) => t - 6)].filter((t) => t + LEN < v.duration);
const n = cuts.length;

// one ffmpeg pass: open the video once per moment, seeking straight to it (so only those seconds are decoded), scale
// each down, cross-fade them in a row, and fade the two ends so the loop is soft
const inputs = cuts.flatMap((t) => ['-ss', t.toFixed(2), '-t', String(LEN), '-i', src]);
const parts = cuts.map((t, i) => `[${i}:v]fps=24,scale=768:432:flags=lanczos,format=yuv420p,setpts=PTS-STARTPTS[s${i}]`);
let last = 's0';
for (let i = 1; i < n; i++) { parts.push(`[${last}][s${i}]xfade=transition=fade:duration=${FADE}:offset=${(i * (LEN - FADE)).toFixed(2)}[x${i}]`); last = `x${i}`; }
const total = n * LEN - (n - 1) * FADE;
parts.push(`[${last}]fade=t=in:st=0:d=0.3,fade=t=out:st=${(total - 0.3).toFixed(2)}:d=0.3,format=yuv420p[out]`);

const outDir = join(repo, 'assets/learn/video', course);
mkdirSync(outDir, { recursive: true });
const run = (out, codec) => {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', parts.join(';'), '-map', '[out]', '-an', '-pix_fmt', 'yuv420p', ...codec, out], { stdio: ['ignore', 'inherit', 'inherit'] });
  if (r.status !== 0) { console.error(`ffmpeg failed for ${out}`); process.exit(1); }
  console.log(`  ${out.replace(repo + '/', '')}  ${(statSync(out).size / 1024).toFixed(0)} KB, ${total.toFixed(1)} s, ${n} moments at ${cuts.map((t) => t.toFixed(0) + 's').join(', ')}`);
};
run(join(outDir, 'teaser.mp4'), ['-c:v', 'libx264', '-profile:v', 'main', '-preset', 'slow', '-crf', '27', '-g', '48', '-movflags', '+faststart']);
if (flag('webm')) run(join(outDir, 'teaser.webm'), ['-c:v', 'libvpx-vp9', '-crf', '36', '-b:v', '0', '-row-mt', '1', '-g', '48']);
