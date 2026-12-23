#!/usr/bin/env node
// Covers for the video players: the picture shown before a video plays.
//
//   node tools/video/covers.mjs                       every published video, and every course that has one
//   node tools/video/covers.mjs --course grc-management
//
// For each video in content/video/published.json this draws tools/video/cover.html with the lesson's own words
// and saves assets/learn/video/<course>/<lesson>.jpg. For each course with at least one video it also draws the
// course's cover, assets/learn/video/<course>/cover.jpg, which the course page shows in its featured player.
// A lab's briefing video (key "labs/<lab>") gets assets/learn/video/labs/<lab>.jpg, drawn from the lab's own title.
// The academy's own videos (key "academy/<name>") get assets/learn/video/academy/<name>.jpg, from the words in
// content/video/academy/_course.json.
// Every live Foundations course also gets a card picture, assets/learn/video/<course>/card.jpg, for its course card.
// AiVA's picture comes from tools/video/assets/aiva-cover-*.jpg; lessons take them in turn so neighbours differ.
// Free and local: it needs Playwright, nothing else. tools/video/publish.mjs runs it for you.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url)), repo = join(here, '..', '..');
const args = process.argv.slice(2), opt = (k) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : null; };
const only = opt('course');
const json = (p) => JSON.parse(readFileSync(join(repo, p), 'utf8'));
const manifest = json('content/video/published.json');
const catalog = json('content/catalog.json');
const dataUrl = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
const photos = readdirSync(join(here, 'assets')).filter((f) => /^aiva-cover-\d+\.jpg$/.test(f)).sort().map((f) => dataUrl(join(here, 'assets', f), 'image/jpeg'));
if (!photos.length) { console.error('No tools/video/assets/aiva-cover-*.jpg to draw from.'); process.exit(1); }
const logo = dataUrl(join(repo, 'assets/brand/aivric-horizontal-reversed.svg'), 'image/svg+xml');
const template = readFileSync(join(here, 'cover.html'), 'utf8');

// what to draw: one cover per published lesson, one per course
// a course's own cover takes AiVA's pictures in turn by the course's place in its school, so neighbouring cards differ
const coursePhoto = (slug) => { const list = ((catalog.schools || []).find((x) => (x.courses || []).includes(slug)) || {}).courses || [slug]; return photos[list.indexOf(slug) % photos.length]; };
const jobs = [];
const courses = [...new Set(Object.keys(manifest.videos || {}).map((k) => k.split('/')[0]))].filter((c) => !only || c === only);
for (const slug of courses) {
  if (slug === 'labs') {   // lab briefing videos: one cover each, in the lab's own words (content/labs/<lab>/lab.json)
    Object.keys(manifest.videos).filter((k) => k.startsWith('labs/')).sort().forEach((k, i) => {
      const lab = json(`content/labs/${k.slice(5)}/lab.json`);
      jobs.push({ out: `assets/learn/video/labs/${lab.slug}.jpg`, photo: photos[(i + 1) % photos.length], eyebrow: lab.eyebrow, badge: 'Lab briefing', title: lab.title,
        sub: 'AiVA briefs you before you start: your role, the situation board and how the lab runs.' });
    });
    continue;
  }
  if (slug === 'academy') continue;   // the academy's own videos belong to no course: their covers are drawn below
  const school = (catalog.courses[slug] || {}).school; if (!school) { console.error(`${slug}: not in content/catalog.json`); process.exit(1); }
  const course = json(`content/${school}/${slug}/course.json`), lessons = course.lessons || [];
  const withVideo = lessons.filter((l) => manifest.videos[`${slug}/${l.slug}`]);
  lessons.forEach((l, i) => {
    const v = manifest.videos[`${slug}/${l.slug}`]; if (!v) return;
    jobs.push({ out: `assets/learn/video/${slug}/${l.slug}.jpg`, photo: photos[i % photos.length],
      eyebrow: course.short || course.title, badge: `Lesson ${i + 1} of ${lessons.length}`, title: l.title,
      sub: 'A short video of this lesson, with captions and a transcript.' });
  });
  if (withVideo.length) {
    const first = withVideo[0], n = lessons.indexOf(first) + 1;
    jobs.push({ out: `assets/learn/video/${slug}/cover.jpg`, photo: coursePhoto(slug),
      eyebrow: `${({ foundations: 'Foundations', platform: 'AiVRIC Platform', 'sales-marketing': 'Sales & Marketing' })[school] || 'AiVRIC Learning'} course`, badge: `${withVideo.length} video${withVideo.length > 1 ? 's' : ''}`, title: course.title,
      sub: `<b>Start with lesson ${n}.</b> ${first.title.replace(/[.?!]$/, '')}.` });
  }
}
// The card picture, assets/learn/video/<course>/card.jpg: what the course's card on its school page shows (with the
// teaser playing over it for a course that has one). Every live Foundations and Sales & Marketing course gets one, video or
// not, so the cards sit evenly side by side; a card without a video says the video is on the way (tools/build.mjs).
const CARD_SCHOOLS = ['foundations', 'sales-marketing'];
for (const [slug, c] of Object.entries(catalog.courses)) {
  if (!CARD_SCHOOLS.includes(c.school) || c.status !== 'live' || (only && only !== slug)) continue;
  const course = json(`content/${c.school}/${slug}/course.json`);
  jobs.push({ out: `assets/learn/video/${slug}/card.jpg`, photo: coursePhoto(slug), variant: 'card', scale: 0.6, eyebrow: '', badge: '', title: course.short || course.title, sub: '' });
}
// The academy's own videos (key "academy/<name>", such as the welcome video on the home page) belong to no course and
// no lab. Their covers are written in content/video/academy/_course.json ("covers": { "<name>": { eyebrow, badge,
// title, titleHtml?, sub } }) and saved as assets/learn/video/academy/<name>.jpg. They are drawn for every one that is
// published, and for all of them when asked for by name (--course academy), so a cover can be seen before publishing.
{
  const file = 'content/video/academy/_course.json', own = existsSync(join(repo, file)) ? json(file).covers || {} : {};
  Object.entries(own).forEach(([name, c]) => {
    if (only ? only !== 'academy' : !(manifest.videos || {})[`academy/${name}`]) return;
    jobs.push({ out: `assets/learn/video/academy/${name}.jpg`, photo: photos[0], eyebrow: c.eyebrow || '', badge: c.badge || '', title: c.title, titleHtml: c.titleHtml, sub: c.sub || '' });
  });
}
if (!jobs.length) { console.log('No covers to draw.'); process.exit(0); }

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { console.error('Playwright is not installed: npm i -D playwright && npx playwright install chromium'); process.exit(1); }
const browser = await chromium.launch();
const pages = {};   // one page per output scale: the template is 1600 x 900, a card picture is saved at 960 x 540
const pageAt = async (scale) => pages[scale] || (pages[scale] = await (async () => { const p = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: scale }); p.on('pageerror', (e) => console.error('cover error:', e.message)); return p; })());
for (const j of jobs) {
  const page = await pageAt(j.scale || 1);
  const data = { photo: j.photo, logo, eyebrow: j.eyebrow, badge: j.badge, title: j.title, sub: j.sub, variant: j.variant || '', ...(j.titleHtml ? { titleHtml: j.titleHtml } : {}) };
  await page.setContent(template.replace('/*DATA*/', `window.DATA = ${JSON.stringify(data).replace(/</g, '\\u003c')};`), { waitUntil: 'load' });
  await page.evaluate(() => window.ready);
  await page.waitForTimeout(150);
  const file = join(repo, j.out);
  mkdirSync(dirname(file), { recursive: true });
  await page.screenshot({ path: file, type: 'jpeg', quality: 86 });
  console.log(`  ${j.out}  ${(statSync(file).size / 1024).toFixed(0)} KB`);
}
await browser.close();
console.log(`${jobs.length} covers drawn.`);
