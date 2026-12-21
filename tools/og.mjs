// AiVRIC Learning: the social preview images (Open Graph, 1200×630 JPEG) that LinkedIn, X, Facebook and others show when a
// link is shared. One per certificate (assets/og/cert-<course>.jpg), one per badge (badge-<id>.jpg), plus profile.jpg
// and default.jpg. The site is static, so these are drawn once here; the personal touch (name, score, credential ID)
// lives in the shared post's text and the image the learner downloads from the share composer.
//   node tools/og.mjs     (after content or badge changes; needs Playwright + Chromium)
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const here = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const repo = join(here, '..');
const json = (p) => JSON.parse(readFileSync(join(repo, p), 'utf8'));
const B = require('../assets/learn/badges.js');
const { chromium } = require('playwright');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const logo = readFileSync(join(repo, 'assets/brand/aivric-horizontal-reversed.svg'), 'utf8');

const catalog = json('content/catalog.json');
const certs = Object.entries(catalog.courses).filter(([, m]) => m.status === 'live').map(([slug, m]) => {
  const c = json(`content/${m.school}/${slug}/course.json`);
  return { slug, title: c.title, lessons: c.lessons.length, hours: c.hours, pass: (c.assessment && c.assessment.pass) || 80 };
});

function card({ art, eyebrow, title, sub, chips, cta }) {
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Jost:wght@500;600&display=swap" rel="stylesheet">
<style>
  *{margin:0;box-sizing:border-box} body{width:1200px;height:630px;overflow:hidden;background:#050c18;font-family:Inter,sans-serif;color:#eef2f8}
  .bg{position:absolute;inset:0;background:
    radial-gradient(420px 420px at 250px 290px,rgba(0,209,255,.28),transparent 70%),
    radial-gradient(520px 520px at 1080px 640px,rgba(167,139,250,.26),transparent 70%),
    radial-gradient(380px 380px at 760px -60px,rgba(46,229,157,.12),transparent 70%)}
  .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(175,178,206,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(175,178,206,.06) 1px,transparent 1px);background-size:48px 48px}
  .frame{position:absolute;inset:18px;border-radius:26px;box-shadow:inset 0 0 0 2px rgba(0,209,255,.35)}
  .art{position:absolute;left:90px;top:135px;width:360px;height:360px;filter:drop-shadow(0 18px 50px rgba(0,0,0,.55))}
  .art svg{width:360px;height:360px}
  .col{position:absolute;left:520px;top:88px;right:70px}
  .logo svg{width:171px;height:32px;display:block}
  .eb{margin-top:68px;font:600 18px/1 Inter;letter-spacing:.26em;text-transform:uppercase;color:#7ce8ff}
  h1{margin-top:22px;font:600 62px/1.08 Jost,Inter;letter-spacing:-.01em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .sub{margin-top:18px;font:400 24px/1.4 Inter;color:#b6bfce;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .chips{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}
  .chips span{padding:9px 14px;border-radius:999px;font:600 16px/1 Inter;color:#b6bfce;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(175,178,206,.22)}
  .cta{position:absolute;left:520px;bottom:60px;padding:16px 30px;border-radius:999px;font:600 20px/1 Inter;color:#04101f;background:linear-gradient(90deg,#00d1ff,#2ee59d)}
</style></head><body><div class="bg"></div><div class="grid"></div><div class="frame"></div>
<div class="art">${art}</div>
<div class="col"><div class="logo">${logo}</div><p class="eb">${esc(eyebrow)}</p><h1>${esc(title)}</h1><p class="sub">${esc(sub)}</p>
<div class="chips">${chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div></div>
<div class="cta">${esc(cta)}</div></body></html>`;
}

const profileArt = `<svg viewBox="0 0 360 360" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00d1ff"/><stop offset=".5" stop-color="#a78bfa"/><stop offset="1" stop-color="#2ee59d"/></linearGradient>
<radialGradient id="f" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#1d3258"/><stop offset="1" stop-color="#050c18"/></radialGradient></defs>
<circle cx="180" cy="180" r="170" fill="url(#r)"/><circle cx="180" cy="180" r="158" fill="url(#f)"/>
<g fill="none" stroke="url(#r)" stroke-width="10" stroke-linecap="round"><circle cx="180" cy="148" r="48"/><path d="M96 268a84 84 0 0 1 168 0"/></g>
<g transform="translate(250 250)">${B.svg('certified', { size: 92, uid: 'p1' }).replace('<svg', '<svg x="0" y="0"')}</g></svg>`;

const jobs = [
  ...certs.map((c) => ({ file: `cert-${c.slug}`, html: card({ art: B.svg({ id: 'cert', title: 'Certificate', tier: 'gold', icon: 'medal' }, { size: 360, uid: 'c' }), eyebrow: 'Certificate earned',
    title: c.title, sub: 'A verified AiVRIC Learning certificate. The course is free: earn yours.', chips: [`${c.lessons} lessons`, c.hours, `${c.pass}% to certify`].filter(Boolean), cta: 'Start free at academy.aivric.com' }) })),
  ...B.BADGES.map((b) => ({ file: `badge-${b.id}`, html: card({ art: B.svg(b, { size: 360, uid: 'b' }), eyebrow: `${B.TIERS[b.tier].name} badge unlocked`,
    title: b.title, sub: b.what, chips: [`+${b.xp} XP`, `${B.BADGES.length} badges to collect`, 'Free courses'], cta: 'Learn free at academy.aivric.com' }) })),
  { file: 'profile', html: card({ art: profileArt, eyebrow: 'Learner profile', title: 'Certificates, badges and progress', sub: 'Free courses in governance, risk, compliance and AI assurance.', chips: ['Verifiable certificates', 'Badges', 'Streaks'], cta: 'Join free at academy.aivric.com' }) },
  { file: 'default', html: card({ art: B.svg('grand-master', { size: 360, uid: 'd' }), eyebrow: 'AiVRIC Learning', title: 'Learn the work. Then prove it.', sub: 'Free, practitioner-written courses in governance, risk, compliance and AI assurance.', chips: ['10 courses', 'Certificates', 'Badges'], cta: 'Start free at academy.aivric.com' }) },
];

const out = join(repo, 'assets/og');
if (!existsSync(out)) mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const j of jobs) {
  await page.setContent(j.html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(out, `${j.file}.jpg`), type: 'jpeg', quality: 90 });
}
await browser.close();
console.log(`og: ${jobs.length} images -> assets/og/`);
