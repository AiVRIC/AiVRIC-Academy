#!/usr/bin/env node
// Publish rendered lesson videos: put what the site needs in the repo, and upload the video files to storage.
//
//   node tools/video/publish.mjs <render-output-dir> --course <course-slug>            prepare (free, local)
//   node tools/video/publish.mjs <render-output-dir> --course <course-slug> --upload   also upload the .mp4 files
//
// For every <nn>-<lesson>.mp4 in the folder (with the .chapters.json and .txt that render.mjs wrote beside it) this:
//   - draws the cover the player shows before it starts, assets/learn/video/<course>/<lesson>.jpg, and the course's
//     own cover, assets/learn/video/<course>/cover.jpg (tools/video/covers.mjs)
//   - cuts the course's teaser, assets/learn/video/<course>/teaser.mp4, the short silent clip its card plays, when the
//     course's first lesson with a video is in the folder (tools/video/teaser.mjs)
//   - copies the transcript to content/video/published/<course>/<lesson>.txt
//   - records the video in content/video/published.json: its file name in storage, length, size and chapters
// Lab briefing videos are published the same way with --course labs: files named <nn>-<lab slug>.mp4 become
// "labs/<lab slug>", and the lab's page shows the player above its written briefing.
// The lesson page shows a player for a lesson once it is in published.json and "base" there is set (the public
// address of the bucket). Run node tools/build.mjs afterwards.
//
// The file name in storage carries a short hash of the video (01-what-grc-is.3fa9c1d2.mp4), so a re-rendered video
// gets a new address and browsers never show a stale copy.
//
// --upload sends each file to the Cloudflare R2 bucket named in published.json ("bucket", with "account") through the
// Cloudflare API. The API token is never read here unless you pass one in CLOUDFLARE_API_TOKEN: in the cloud
// environment the network proxy adds the saved token to requests to api.cloudflare.com. The token needs the
// "Workers R2 Storage: Edit" permission. Files already in the bucket at the same size are skipped.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync, copyFileSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2), flag = (k) => args.includes(`--${k}`), opt = (k) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : null; };
const dir = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--course'), course = opt('course');
if (!dir || !course) { console.error('usage: node tools/video/publish.mjs <render-output-dir> --course <course-slug> [--upload]'); process.exit(1); }

const manifestPath = join(repo, 'content/video/published.json');
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : { base: '', account: '', bucket: '', videos: {} };
manifest.videos = manifest.videos || {};
const today = new Date().toISOString().slice(0, 10);

const files = readdirSync(dir).filter((f) => /^\d\d-[a-z0-9-]+\.mp4$/.test(f)).sort();
if (!files.length) { console.error(`No <nn>-<lesson>.mp4 files in ${dir}`); process.exit(1); }
const todo = [];
for (const f of files) {
  const name = basename(f, '.mp4'), lesson = name.replace(/^\d\d-/, ''), key = `${course}/${lesson}`, src = join(dir, f);
  const side = (ext) => join(dir, `${name}.${ext}`);
  for (const ext of ['chapters.json', 'txt']) if (!existsSync(side(ext))) { console.error(`${name}: missing ${name}.${ext} (render it again)`); process.exit(1); }
  const hash = createHash('sha1').update(readFileSync(src)).digest('hex').slice(0, 8);
  const ch = JSON.parse(readFileSync(side('chapters.json'), 'utf8'));
  const object = `${course}/${name}.${hash}.mp4`;
  const txt = join(repo, `content/video/published/${course}/${lesson}.txt`);
  mkdirSync(dirname(txt), { recursive: true });
  copyFileSync(side('txt'), txt);
  const was = manifest.videos[key];
  manifest.videos[key] = {
    file: object, bytes: statSync(src).size, duration: Math.round(ch.duration * 10) / 10,
    chapters: (ch.chapters || []).map((c) => ({ start: Math.round(c.start * 10) / 10, title: c.title })),
    published: was && was.file === object ? was.published : today,
  };
  todo.push({ src, object, bytes: statSync(src).size });
  console.log(`  ${key}  ->  ${object}  ${(statSync(src).size / 1048576).toFixed(1)} MB, ${(ch.duration / 60).toFixed(2)} min, ${(ch.chapters || []).length} chapters`);
}
const ordered = Object.fromEntries(Object.entries(manifest.videos).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(manifestPath, JSON.stringify({ ...manifest, videos: ordered }, null, 2) + '\n');
console.log(`${files.length} videos recorded in content/video/published.json` + (manifest.base ? '' : '  (no "base" yet: lesson pages show no player until it is set)'));
// the covers the players show before they start: one per lesson, one for the course
const covers = spawnSync(process.execPath, [join(dirname(fileURLToPath(import.meta.url)), 'covers.mjs'), '--course', course], { stdio: 'inherit' });
if (covers.status !== 0) console.error('The covers were not drawn. Run node tools/video/covers.mjs once Playwright is available; until then the players have no cover picture.');
// the course's teaser, the short silent clip its card plays: cut from the course's first lesson with a video, when that
// lesson is in this folder (tools/video/teaser.mjs)
{
  const here = dirname(fileURLToPath(import.meta.url));
  const school = (JSON.parse(readFileSync(join(repo, 'content/catalog.json'), 'utf8')).courses[course] || {}).school;
  const lessons = school ? (JSON.parse(readFileSync(join(repo, `content/${school}/${course}/course.json`), 'utf8')).lessons || []) : [];
  const first = lessons.find((l) => manifest.videos[`${course}/${l.slug}`]);
  const file = first && files.find((f) => basename(f, '.mp4').replace(/^\d\d-/, '') === first.slug);
  if (file) {
    const teaser = spawnSync(process.execPath, [join(here, 'teaser.mjs'), join(dir, file), '--course', course], { stdio: 'inherit' });
    if (teaser.status !== 0) console.error('The teaser was not cut. Run node tools/video/teaser.mjs once ffmpeg is available; until then the course card shows its picture without a preview.');
  }
}

if (flag('upload')) {
  if (!manifest.account || !manifest.bucket) { console.error('Set "account" and "bucket" in content/video/published.json before uploading.'); process.exit(1); }
  const api = `https://api.cloudflare.com/client/v4/accounts/${manifest.account}/r2/buckets/${manifest.bucket}/objects/`;
  const auth = ['-H', `Authorization: Bearer ${process.env.CLOUDFLARE_API_TOKEN || 'added-by-the-network-proxy'}`];
  // what is already in the bucket for this course, so an unchanged video is not sent again
  const list = spawnSync('curl', ['-sS', '-m', '60', ...auth, `${api.replace(/\/$/, '')}?prefix=${encodeURIComponent(course + '/')}&per_page=1000`], { encoding: 'utf8' });
  let have = {};
  try { const j = JSON.parse(list.stdout); if (!j.success) throw new Error(JSON.stringify(j.errors)); for (const o of j.result || []) have[o.key] = o.size; }
  catch (e) { console.error(`Could not list the bucket: ${(e.message || '').slice(0, 200) || (list.stdout || list.stderr || '').slice(0, 200)}`); process.exit(1); }
  let failed = 0;
  for (const t of todo) {
    if (have[t.object] === t.bytes) { console.log(`  already there  ${t.object}`); continue; }
    const put = spawnSync('curl', ['-sS', '-m', '900', '-o', '/dev/null', '-w', '%{http_code}', '-X', 'PUT', ...auth, '-H', 'Content-Type: video/mp4',
      '-H', 'Cache-Control: public, max-age=31536000, immutable', '--data-binary', `@${t.src}`, api + t.object], { encoding: 'utf8' });
    const ok = put.status === 0 && (put.stdout || '').trim() === '200';
    console.log(`  ${ok ? 'uploaded      ' : 'FAILED ' + (put.stdout || put.stderr || '').trim().slice(0, 120)}  ${t.object}`);
    if (!ok) failed++;
  }
  if (failed) { console.error(`${failed} upload(s) failed.`); process.exit(1); }
}
