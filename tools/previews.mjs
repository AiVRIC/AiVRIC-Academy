#!/usr/bin/env node
/* Page previews for the academy menu.

   The menu's preview pane shows a screenshot of the page each entry leads to. This makes those screenshots from the
   built site: every live course, every lab and every path, in the dark theme, 1200 x 750, saved as
   assets/learn/previews/<key>.jpg (key = the course slug, lab-<slug>, or path-<id>), plus a small <key>.thumb.jpg of the
   page's opening for the phone menu.

     node tools/build.mjs          the pages must exist first
     node tools/previews.mjs       all previews             (--only grc-management,lab-ir-ransomware for some)
     node tools/build.mjs          again, so the menu picks up any preview that is new

   The build links a preview only when its file exists, so a course added without one still works: its entry shows
   "Preview coming soon" until this is run. Re-run it when a page's opening screen changes. Needs Playwright
   (npx playwright install chromium, or the copy already on the machine). */
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), opt = (k) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : null; };
const only = opt('only') ? opt('only').split(',') : null;
const W = 1200, H = 750, QUALITY = +(opt('quality') || 80);

const catalog = JSON.parse(readFileSync(join(repo, 'content/catalog.json'), 'utf8'));
const pathId = (p) => p.role.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const shots = [];
for (const school of catalog.schools) for (const slug of school.courses || []) {
  if (catalog.courses[slug]?.status === 'live') shots.push({ key: slug, url: `${school.key}/${slug}/` });
}
for (const slug of catalog.labs || []) shots.push({ key: `lab-${slug}`, url: `labs/${slug}/` });
for (const p of catalog.paths || []) shots.push({ key: `path-${pathId(p)}`, url: `paths/#${pathId(p)}`, target: pathId(p) });
const todo = only ? shots.filter((s) => only.includes(s.key)) : shots;
if (!todo.length) { console.error('Nothing to capture. Keys: ' + shots.map((s) => s.key).join(', ')); process.exit(1); }

/* a static server over the built site: just enough for the pages and their assets */
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const server = createServer((req, res) => {
  let p = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  let file = join(repo, p);
  if (!file.startsWith(repo)) { res.writeHead(403).end(); return; }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) { res.writeHead(404).end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(readFileSync(file));
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/`;

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { console.error('Playwright is not installed: npm i -D playwright && npx playwright install chromium'); process.exit(1); }
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, colorScheme: 'dark', reducedMotion: 'reduce' });
await ctx.addInitScript(() => { try { localStorage.setItem('lx-theme', 'dark'); } catch (e) {} });
// the previews show the page, not who made them: nothing is sent to analytics, and outside hosts other than fonts are skipped
await ctx.route('**/*', (route) => {
  const u = new URL(route.request().url());
  return u.hostname === '127.0.0.1' || /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname) ? route.continue() : route.abort();
});

const out = join(repo, 'assets/learn/previews');
mkdirSync(out, { recursive: true });
let failed = 0;
for (const s of todo) {
  const page = await ctx.newPage();
  try {
    const res = await page.goto(base + s.url, { waitUntil: 'load' });
    if (!res || !res.ok()) throw new Error(`HTTP ${res ? res.status() : '?'}`);
    await page.evaluate(() => document.fonts && document.fonts.ready);
    await page.addStyleTag({ content: '[data-reveal]{opacity:1!important;transform:none!important;transition:none!important}*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;caret-color:transparent!important}' });
    await page.evaluate(() => {
      document.querySelectorAll('[data-reveal]').forEach((n) => n.classList.add('is-in'));
      const pl = document.getElementById('aivric-pl'); if (pl) pl.remove();   // the site pre-loader (it skips itself under reduced motion anyway)
    });
    if (s.target) await page.evaluate((id) => { const n = document.getElementById(id); if (n) { const r = n.getBoundingClientRect(); scrollTo(0, Math.max(0, scrollY + r.top - 250)); } }, s.target);
    await page.waitForTimeout(700);
    await page.screenshot({ path: join(out, `${s.key}.jpg`), type: 'jpeg', quality: QUALITY });
    let note = '';
    if (!s.target) {   // the phone menu's thumbnail: the opening of the page, title and all, scaled down in steps so it stays sharp
      const b64 = await page.evaluate(async ([src, crop, w, h, q]) => {
        const img = new Image(); img.src = 'data:image/jpeg;base64,' + src; await img.decode();
        let c = document.createElement('canvas'); c.width = crop[2]; c.height = crop[3]; c.getContext('2d').drawImage(img, crop[0], crop[1], crop[2], crop[3], 0, 0, crop[2], crop[3]);
        while (c.width / 2 >= w) { const n = document.createElement('canvas'); n.width = c.width / 2; n.height = c.height / 2; const x = n.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, n.width, n.height); c = n; }
        const n = document.createElement('canvas'); n.width = w; n.height = h; const x = n.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, w, h);
        return n.toDataURL('image/jpeg', q).split(',')[1];
      }, [readFileSync(join(out, `${s.key}.jpg`)).toString('base64'), [0, 150, 800, 500], 312, 195, 0.8]);
      writeFileSync(join(out, `${s.key}.thumb.jpg`), Buffer.from(b64, 'base64'));
      note = ` + thumb ${(statSync(join(out, `${s.key}.thumb.jpg`)).size / 1024).toFixed(0)} KB`;
    }
    console.log(`  ${s.key}.jpg  ${(statSync(join(out, `${s.key}.jpg`)).size / 1024).toFixed(0)} KB${note}  <- ${s.url}`);
  } catch (e) { failed++; console.error(`  FAILED ${s.key} (${s.url}): ${e.message}`); }
  await page.close();
}
await browser.close();
server.close();
console.log(`${todo.length - failed} of ${todo.length} previews written to assets/learn/previews/` + (failed ? `, ${failed} failed` : '') + '. Run node tools/build.mjs to link any new ones.');
process.exit(failed ? 1 : 0);
