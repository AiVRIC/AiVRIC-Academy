// AiVRIC Learning: builds the hub, the schools, the course pages and the lessons from content/ into static HTML.
//   node tools/vendor.mjs   (once, and after aivric.com's header, footer or kit changes)
//   node tools/build.mjs
// content/catalog.json   the schools, every course (live or outline) and the paths by role
// content/<school>/<course>/course.json   a course: summary, outcomes, lessons, assessment
// content/<school>/<course>/<lesson>.html + .json   a written lesson (sections) and its objectives, checks and product bridge
// A lesson listed in course.json without its .html is shown as "in writing" and not linked.
// content/labs/<slug>/lab.json   a lab: a simulation played by assets/learn/labs.js, with a situation board drawn by lab-board.js (check with tools/review-labs.mjs)
//                                 or, with "kind": "ctf", a capture-the-flag lab played by assets/learn/ctf.js; its answers are in solutions.json beside it
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';

const here = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const repo = join(here, '..');
const SITE = 'https://academy.aivric.com/';
const read = (p) => readFileSync(join(repo, p), 'utf8');
const json = (p) => JSON.parse(read(p));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FOOTER = read('partials/footer.html');   // the header is the academy's own: see academyHeader()
const catalog = json('content/catalog.json');
/* Lesson videos (tools/video/publish.mjs writes this). A lesson shows its player once it has an entry and "base", the
   public address of the video files, is set. Until then the pages are built without one. */
const VIDEOS = existsSync(join(repo, 'content/video/published.json')) ? json('content/video/published.json') : { base: '', videos: {} };
const videoFor = (course, lesson) => { const v = VIDEOS.base && (VIDEOS.videos || {})[`${course}/${lesson}`]; return v ? { ...v, url: `${VIDEOS.base.replace(/\/$/, '')}/${v.file}` } : null; };
const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
// the player itself: the video, and over it the designed cover with a labelled play control (tools/video/covers.mjs draws the cover)
// The videos are for watching here, not for saving: the player offers no download (controlslist), assets/learn/video.js takes
// away the right-click "Save video as", and nothing on the page links to the file. Someone who digs the address out of the
// page can still fetch it; closing that needs the host to refuse requests that do not come from the academy.
// The address sits in data-src: video.js attaches it only when assets/learn/gate.js lets the learner watch (signed in, or a
// visitor's one free video), so the page needs its scripts to play.
const videoFrame = (vid, cover, label, fallback = 'The transcript is below the player.') => `<div class="lx-video-frame">
              <video controls controlslist="nodownload" playsinline preload="none" poster="${cover}" width="1920" height="1080">
                <source data-src="${vid.url}" type="video/mp4" />
                <p>Your browser cannot play this video. ${fallback}</p>
              </video>
              <button type="button" class="lx-video-play" data-video-play aria-label="${esc(label)}">
                <img src="${cover}" alt="" width="1600" height="900" decoding="async" />
                <span class="lx-video-pill"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg><b>Play video</b><small>${clock(vid.duration)}</small></span>
              </button>
            </div>`;
const BADGES = createRequire(import.meta.url)('../assets/learn/badges.js');
let written = 0;
// the light/dark switch (assets/learn/theme.js wires it; the moon shows in dark mode, the sun in light)
const THEME_BTN = '<button type="button" class="lx-theme-btn" data-theme-toggle aria-label="Switch to light mode" title="Switch to light mode">' +
  '<svg class="lx-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>' +
  '<svg class="lx-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg></button>';

function course(slug) {
  const meta = catalog.courses[slug];
  const p = `content/${meta.school}/${slug}/course.json`;
  const c = existsSync(join(repo, p)) ? json(p) : { slug, lessons: [], ...meta };
  c.slug = slug; c.school = meta.school; c.status = meta.status;
  c.url = `${meta.school}/${slug}/`;
  for (const l of c.lessons || []) l.ready = existsSync(join(repo, `content/${meta.school}/${slug}/${l.slug}.html`));
  return c;
}
const COURSES = Object.keys(catalog.courses).map(course);
const bySlug = Object.fromEntries(COURSES.map((c) => [c.slug, c]));
const schoolOf = (c) => catalog.schools.find((s) => s.key === c.school) || { key: c.school, name: c.school };

// A capture-the-flag lab: challenges with a working artifact each, answered by a flag. The flags live in solutions.json,
// which is not published; the page gets a salted SHA-256 of each one, which assets/learn/ctf.js compares with what the
// learner types. flagCanon() must stay the same as canon() there.
const flagCanon = (v) => { const t = String(v).toLowerCase().replace(/[\s:]/g, ''); return /^flag\{.*\}$/.test(t) ? t : `flag{${t}}`; };
const sha256 = (v) => createHash('sha256').update(v).digest();
function ctfLab(lab, k) {
  const sol = json(`content/labs/${k}/solutions.json`);
  lab.nDecisions = 0; lab.nDrills = 0; lab.nChallenges = lab.challenges.length; lab.salt = sol.salt; lab.solutions = sol;
  for (const c of lab.challenges) {
    c.hash = sha256(`${sol.salt}:${c.id}:${flagCanon(sol.challenges[c.id].flag)}`).toString('hex');
    c.refs = (c.refs || []).filter((r) => bySlug[r.course]).map((r) => {
      const co = bySlug[r.course], l = co.lessons.find((x) => x.slug === r.lesson);
      return { title: `${co.short || co.title}: ${l ? l.title : r.lesson}`, url: `${co.url}${r.lesson}/` };
    });
    if (c.artifact.file) { c.artifact.lines = json(`content/labs/${k}/${c.artifact.file}`); delete c.artifact.file; }
    // the value the simulated assistant guards is kept out of plain sight in the page: XORed with a key made from the salt
    if (c.artifact.type === 'assistant') { const key = sha256(`${sol.salt}:seal`); c.artifact.sealed = Buffer.from(sol.code, 'utf8').map((b, i) => b ^ key[i % key.length]).toString('base64'); }
  }
  return lab;
}
// Labs: exercises that put several courses to work at once (content/labs/<slug>/lab.json; tools/review-labs.mjs checks them).
const LABS = (catalog.labs || []).filter((k) => existsSync(join(repo, `content/labs/${k}/lab.json`))).map((k) => {
  const lab = json(`content/labs/${k}/lab.json`);
  lab.url = `labs/${k}/`;
  if (lab.kind === 'ctf') return ctfLab(lab, k);
  lab.nDecisions = lab.stages.reduce((n, st) => n + st.decisions.length, 0);
  // a reference to a lesson becomes the title and URL the player links to
  lab.nDrills = lab.stages.reduce((n, st) => n + (st.challenges || []).length, 0);
  for (const st of lab.stages) for (const d of [...st.decisions, ...(st.challenges || [])]) d.refs = (d.refs || []).filter((r) => bySlug[r.course]).map((r) => {
    const c = bySlug[r.course], l = c.lessons.find((x) => x.slug === r.lesson);
    return { title: `${c.short || c.title}: ${l ? l.title : r.lesson}`, url: `${c.url}${r.lesson}/` };
  });
  return lab;
});
// the situation board of a lab, as it stands before the first inject (assets/learn/lab-board.js draws it; labs.js keeps it moving)
const BOARD = createRequire(import.meta.url)('../assets/learn/lab-board.js');
const labBoard = (lab, uid) => !lab.board ? '' : `<figure class="lab-board lx-island">
              <figcaption><span>Situation board</span>${esc(lab.board.title || '')}<small>Before the first inject</small></figcaption>
              <div class="lab-board-scroll" tabindex="0" role="group" aria-label="Situation board: scroll sideways to see all of it">${BOARD.svg(lab.board, BOARD.start(lab.board), { uid })}</div>
              ${lab.board.caption ? `<p class="lab-legend">${esc(lab.board.caption)}</p>` : ''}
            </figure>`;
// a drill for the facilitator: what is asked, and the answer
const allocBest = (c) => {
  let best = { value: -1, need: 0, set: [] };
  for (let mask = 0; mask < (1 << c.tasks.length); mask++) {
    const set = c.tasks.map((t, i) => i).filter((i) => mask & (1 << i)), need = set.reduce((n, i) => n + c.tasks[i].need, 0), value = set.reduce((n, i) => n + c.tasks[i].value, 0);
    if (need <= c.budget && (value > best.value || (value === best.value && need < best.need))) best = { value, need, set };
  }
  return best;
};
const DRILL = { spot: 'Find the lines that matter', order: 'Put it in order', sort: 'Sort it', allocate: 'Place the team', compose: 'Build the message' };
const drillGuide = (c) => {
  const row = (top, mark, text, note) => `<li${top ? ' class="is-top"' : ''}><b>${mark}</b><span>${esc(text)}${note ? ` <i>${esc(note)}</i>` : ''}</span></li>`;
  let rows = '';
  if (c.type === 'spot') rows = c.lines.map((l) => row(l.hit, l.hit ? '✓' : '·', l.text, l.why)).join('');
  else if (c.type === 'order') rows = c.items.map((it, i) => row(true, i + 1, it.text, it.why)).join('');
  else if (c.type === 'sort') rows = c.items.map((it) => row(false, '→', `${it.text} (${(c.buckets.find((b) => b.id === it.bucket) || {}).label})`, it.why)).join('');
  else if (c.type === 'allocate') { const best = allocBest(c); rows = c.tasks.map((t, i) => row(best.set.includes(i), t.need, t.label, best.set.includes(i) ? t.done : t.missed)).join(''); }
  else if (c.type === 'compose') rows = c.slots.map((sl) => { const top = Math.max(...sl.options.map((o) => o.points)); return sl.options.map((o) => row(o.points === top, o.points, `${sl.label}: ${o.text}`, o.why)).join(''); }).join('');
  return `<h4>Hands-on (${DRILL[c.type]}): ${esc(c.title)}</h4>
          <p>${esc(c.prompt)}${c.type === 'allocate' ? ` <i>${c.budget} ${esc(c.unit)} to place; the number beside each task is how many it takes, and the strongest split is marked.</i>` : ''}</p>
          <ol class="lab-g-opts">${rows}</ol>
          <p><b>What to draw out.</b> ${esc(c.debrief)}</p>`;
};
const labChips = (lab) => `<span class="lx-chip"><b>${esc(lab.level)}</b></span><span class="lx-chip">About ${lab.minutes} min</span>${lab.kind === 'ctf' ? `<span class="lx-chip">${lab.nChallenges} challenges</span><span class="lx-chip">${lab.nChallenges} flags</span>` : `<span class="lx-chip">${lab.nDecisions} decisions</span>`}${lab.nDrills ? `<span class="lx-chip">${lab.nDrills} hands-on drills</span>` : ''}<span class="lx-chip is-cyan"><span class="lx-dot"></span>Free</span>`;
const labCard = (lab, root) => `<a class="lab-card sx-card" href="${root}${lab.url}" data-reveal data-lab-card="${lab.slug}">
            <p class="sx-eyebrow">${esc(lab.eyebrow)}</p>
            <h3>${esc(lab.title)}</h3>
            <p>${esc(lab.summary)}</p>
            <div class="lx-meta">${labChips(lab)}</div>
          </a>`;
const labSoon = (x) => `<div class="lab-card sx-card is-soon" data-reveal>
            <p class="sx-eyebrow">${esc(x.eyebrow)}</p>
            <h3>${esc(x.title)}</h3>
            <p>${esc(x.summary)}</p>
            <div class="lx-meta"><span class="lx-chip is-soon"><span class="lx-dot"></span>In development</span></div>
          </div>`;

/* ============================ the academy's own navigation ============================
   Replaces aivric.com's product menus on academy pages: one mega menu per school, listing every course and lab, with
   a preview pane (a screenshot of the page, made by tools/previews.mjs) that follows the pointer or the keyboard.
   It reuses the site header's shell and its script (assets/kit/mnav.*), so the bar, the sheet that opens beneath it
   and the phone menu behave as they do on aivric.com. assets/learn/nav.js adds the previews and the learner's progress. */
const CHEV = '<svg class="mnav-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LAUNCH = 'https://vision.aivric.com/sign-up?plan=enterprise-vision-free&source=enterprise_vision&utm_content=academy_header';
const pathId = (p) => p.role.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const hasPreview = (key) => existsSync(join(repo, `assets/learn/previews/${key}.jpg`));
function navMenus() {
  const school = (key) => catalog.schools.find((s) => s.key === key);
  const courseItem = (c) => ({
    key: c.slug, href: c.status === 'live' ? c.url : null, title: c.short || c.title, full: c.title, summary: c.summary,
    meta: c.status === 'live' ? `${c.lessons.length} lessons · ${c.hours}` : 'In writing',
    chips: c.status === 'live' ? [c.level, c.hours, `${c.lessons.length} lessons`, 'Certificate'] : [c.level, 'In writing'],
    course: c.status === 'live' ? c.slug : null, order: c.lessons.filter((l) => l.ready).map((l) => l.slug),
  });
  // one menu for every school that has courses (Foundations, AiVRIC Platform, Sales & Marketing, and any added later)
  const menus = catalog.schools.filter((s) => (s.courses || []).length).map((s) => {
    const key = s.key;
    return { key, label: s.name, tight: s.tight || s.name.replace(/^AiVRIC /, ''), k: s.name, desc: s.tagline, all: [`All ${s.name} courses`, `${key}/`], cols: 2, items: s.courses.map((k) => courseItem(bySlug[k])) };
  });
  const labs = school('labs');
  if (labs) menus.push({ key: 'labs', label: 'Labs', k: 'Labs', desc: labs.tagline, all: ['All labs', 'labs/'], cols: 1,
    items: [...LABS.map((l) => ({ key: `lab-${l.slug}`, href: l.url, title: l.title, full: l.title, summary: l.summary, line: l.summary, meta: `${l.eyebrow} · about ${l.minutes} min`, kicker: l.eyebrow,
      chips: [l.level, `About ${l.minutes} min`, l.kind === 'ctf' ? `${l.nChallenges} challenges` : `${l.nDecisions} decisions`, 'After-action report'], lab: l.slug })),
    ...(catalog.labs_planned || []).map((x) => ({ key: null, href: null, title: x.title, full: x.title, summary: x.summary, line: x.summary, meta: 'In development', kicker: x.eyebrow, chips: ['In development'] }))] });
  const paths = school('paths');
  if (paths) menus.push({ key: 'paths', label: 'Paths', k: 'Paths by role', desc: paths.tagline, all: ['All paths', 'paths/'], cols: 2,
    items: catalog.paths.map((p) => ({ key: `path-${pathId(p)}`, href: `paths/#${pathId(p)}`, title: p.role, full: p.role, summary: 'The order to take them in:', meta: `${p.steps.length} steps`, kicker: 'Path',
      steps: p.steps.map(([t, k]) => (bySlug[k] ? bySlug[k].short || bySlug[k].title : t)), chips: [] })) });
  return menus;
}
function academyHeader(root, path) {
  const section = path.split('/')[0].replace(/\.html$/, '');
  const menus = navMenus();
  const brand = (cls) => `<a class="mnav-brand ${cls}" href="${root || './'}" aria-label="AiVRIC Learning home"><img src="${root}assets/brand/aivric-horizontal-reversed.svg" alt="AiVRIC" width="171" height="32" /><span>Learning</span></a>`;
  const item = (m, it, i) => {
    const shot = it.key && hasPreview(it.key) ? `${root}assets/learn/previews/${it.key}.jpg` : '';
    const attrs = ` data-lxn-item data-shot="${shot}" data-k="${esc(it.kicker || m.k)}" data-title="${esc(it.full)}" data-summary="${esc(it.summary || '')}" data-chips="${esc(JSON.stringify(it.chips || []))}"` +
      (it.steps ? ` data-steps="${esc(JSON.stringify(it.steps))}"` : '') + (it.href ? ` data-url="academy.aivric.com/${it.href}"` : '') +
      (it.course ? ` data-course="${it.course}" data-order="${it.order.join(',')}"` : '') + (it.lab ? ` data-lab="${it.lab}"` : '');
    const inner = `<span class="lxn-n">${String(i + 1).padStart(2, '0')}</span><span class="lxn-t"><b>${esc(it.title)}</b><small>${esc(it.meta)}</small>${it.line ? `<em>${esc(it.line)}</em>` : ''}</span><span class="lxn-state" data-lxn-state></span>`;
    return it.href ? `<li><a class="lxn-item" href="${root}${it.href}"${attrs}>${inner}</a></li>` : `<li><span class="lxn-item is-soon"${attrs} tabindex="0">${inner}</span></li>`;
  };
  const view = (m) => {
    const first = m.items[0], shot = first.key && hasPreview(first.key) ? `${root}assets/learn/previews/${first.key}.jpg` : '';
    return `<div class="mnav-view lxn-view" data-mnav-view="${m.key}" hidden>
        <div class="lxn-grid">
          <div class="lxn-list">
            <p class="mnav-col-title">${esc(m.k)}</p><p class="mnav-col-desc">${esc(m.desc)}</p>
            <ul class="lxn-items lxn-cols-${m.cols}">${m.items.map((it, i) => item(m, it, i)).join('')}</ul>
          </div>
          <aside class="lxn-preview" data-lxn-preview aria-hidden="true">
            <div class="lxn-frame"><div class="lxn-chrome"><i></i><i></i><i></i><span data-lxn-url>${first.href ? `academy.aivric.com/${first.href}` : 'academy.aivric.com'}</span></div>
              <div class="lxn-shot${shot ? '' : ' is-empty'}"><img alt="" data-lxn-img data-src="${shot}" width="768" height="480" /><img alt="" data-lxn-img width="768" height="480" /><span>Preview coming soon</span></div></div>
            <div class="lxn-info"><p class="lxn-k" data-lxn-k>${esc(first.kicker || m.k)}</p><h3 data-lxn-title>${esc(first.full)}</h3><p class="lxn-sum" data-lxn-summary>${esc(first.summary || '')}</p>
              <ol class="lxn-steps" data-lxn-steps${first.steps ? '' : ' hidden'}>${(first.steps || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
              <div class="lxn-chips" data-lxn-chips>${(first.chips || []).map((x) => `<span>${esc(x)}</span>`).join('')}</div>
              <p class="lxn-prog" data-lxn-prog hidden><i></i><span></span></p></div>
          </aside>
        </div>
        <div class="lxn-foot"><a class="mnav-foot" href="${root}${m.all[1]}">${esc(m.all[0])} <span aria-hidden="true">→</span></a><a class="lxn-continue" data-lxn-continue hidden href="#"><small>Continue learning</small><b></b><span aria-hidden="true">→</span></a></div>
      </div>`;
  };
  const sub = (m) => `<div class="mnav-sub" data-mnav-subview="${m.key}" hidden><div class="mnav-sub-cols"><div class="mnav-col"><p class="mnav-col-title">${esc(m.k)}</p><p class="mnav-col-desc">${esc(m.desc)}</p>
            <ul class="mnav-links lxn-sheet-links">${m.items.map((it) => {
              const thumb = it.key && hasPreview(`${it.key}.thumb`) ? `<img class="lxn-thumb" src="${root}assets/learn/previews/${it.key}.thumb.jpg" alt="" width="104" height="65" loading="lazy" decoding="async" />` : '';
              const inner = `${thumb}<span class="lxn-sl">${esc(it.title)}<small>${esc(it.meta)}</small></span>`;
              return it.href ? `<li><a href="${root}${it.href}">${inner}</a></li>` : `<li><span class="lxn-soon">${inner}</span></li>`;
            }).join('')}</ul></div></div>
          <a class="mnav-foot" href="${root}${m.all[1]}">${esc(m.all[0])} <span aria-hidden="true">→</span></a></div>`;
  return `<header class="site-header mnav lxn" data-mnav data-lxn data-root="${root}">
      <div class="mnav-bar">
        ${brand('lxn-brand')}
        <nav class="mnav-menus" aria-label="Academy"><ul>${menus.map((m) => `<li><button class="mnav-trigger${m.key === section ? ' is-current' : ''}" type="button" data-mnav-trigger="${m.key}" aria-expanded="false" aria-controls="mnav-panel">${m.tight && m.tight !== m.label ? `<span class="lxn-wide">${esc(m.label)}</span><span class="lxn-tight">${esc(m.tight)}</span>` : esc(m.label)}${CHEV}</button></li>`).join('')}</ul></nav>
        <div class="mnav-actions">
          ${THEME_BTN}
          <a class="mnav-login lx-acct-link" href="${root}account/" data-acct>Sign in</a>
          <a class="mnav-login lxn-out" href="https://aivric.com/">aivric.com <span aria-hidden="true">↗</span></a>
          <a class="mnav-cta" href="${LAUNCH}">Launch for Free</a>
        </div>
        <button class="mnav-burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mnav-sheet"><span></span><span></span></button>
      </div>
      <div class="mnav-panel" id="mnav-panel" aria-hidden="true">
      ${menus.map(view).join('\n      ')}
      </div>
      <div class="mnav-sheet" id="mnav-sheet" aria-hidden="true" aria-label="Menu" role="dialog">
        <div class="mnav-sheet-head">
          <button type="button" class="mnav-back" hidden><span aria-hidden="true">‹</span> Menu</button>
          ${brand('mnav-sheet-brand lxn-brand')}
          <button type="button" class="mnav-close" aria-label="Close menu">×</button>
        </div>
        <div class="mnav-sheet-body">
          <ul class="mnav-sheet-list"><li data-lxn-continue-li><a class="mnav-sheet-item lxn-sheet-continue" data-lxn-continue hidden href="#"><div><small>Continue learning</small><b></b></div><span aria-hidden="true">→</span></a></li>${menus.map((m) => `<li><button type="button" class="mnav-sheet-item" data-mnav-sub="${m.key}">${esc(m.label)}<span aria-hidden="true">›</span></button></li>`).join('')}<li><a class="mnav-sheet-item" href="${root}account/">My profile</a></li><li><a class="mnav-sheet-item" href="https://aivric.com/">aivric.com</a></li></ul>
          ${menus.map(sub).join('\n          ')}
        </div>
        <div class="mnav-sheet-cta">${THEME_BTN.replace('</button>', '<span></span></button>')}<a class="mnav-login-btn lx-acct-link" href="${root}account/" data-acct>Sign in</a><a class="mnav-cta" href="${LAUNCH}">Launch for Free</a></div>
      </div>
    </header>`;
}

// The social preview image for a page (tools/og.mjs draws them). Its address carries a hash of the file, because LinkedIn and
// others keep what they fetched from an address, a failed fetch included, for days: a changed or newly added image gets a
// new address and is fetched fresh. A page whose image has not been drawn falls back to default.jpg, with a warning.
const ogSeen = {}, ogMissing = new Set();
function ogImage(name) {
  if (!(name in ogSeen)) {
    const f = join(repo, `assets/og/${name}.jpg`);
    ogSeen[name] = existsSync(f) ? createHash('sha1').update(readFileSync(f)).digest('hex').slice(0, 10) : null;
  }
  if (ogSeen[name] === null) { if (name !== 'default') ogMissing.add(name); return name === 'default' ? `${SITE}assets/og/default.jpg` : ogImage('default'); }
  return `${SITE}assets/og/${name}.jpg?v=${ogSeen[name]}`;
}

function page({ path, title, desc, body, data, ld, crumbs, image, noindex, css = [], js = [] }) {
  const ogImg = ogImage(image || 'default');
  const depth = path.split('/').length - 1;
  const root = '../'.repeat(depth);
  const canonical = SITE + path.replace(/index\.html$/, '');
  const bc = crumbs ? { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) } : null;
  const graph = [bc, ...(ld || [])].filter(Boolean);
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <script>(function(){var t;try{t=localStorage.getItem('lx-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.setAttribute('data-theme',t)})()</script>
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(desc)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:site_name" content="AiVRIC Learning" />
    <meta property="og:image" content="${ogImg}" />
    <meta property="og:image:secure_url" content="${ogImg}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(desc)}" />
    <meta name="twitter:image" content="${ogImg}" />
${noindex ? '    <meta name="robots" content="noindex" />\n' : ''}    <meta name="theme-color" content="#050c18" />
    <link rel="icon" href="${root}assets/brand/favicon.svg" type="image/svg+xml" />
    <link rel="alternate icon" href="${root}assets/brand/favicon.ico" sizes="16x16 32x32 48x48" />
    <link rel="apple-touch-icon" href="${root}assets/brand/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Jost:wght@500;600;700&family=Sora:wght@600;700&family=IBM+Plex+Sans:wght@400;500&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="${root}assets/kit/shell.css" />
    <link rel="stylesheet" href="${root}assets/kit/mnav.css" />
    <link rel="stylesheet" href="${root}assets/kit/site.css" />
    <link rel="stylesheet" href="${root}assets/learn/learn.css" />
    <link rel="stylesheet" href="${root}assets/learn/tools.css" />
    <link rel="stylesheet" href="${root}assets/learn/theme.css" />
    <link rel="stylesheet" href="${root}assets/learn/nav.css" />
${css.map((f) => `    <link rel="stylesheet" href="${root}assets/learn/${f}.css" />\n`).join('')}    <script async src="https://www.googletagmanager.com/gtag/js?id=G-EG2Q8GD30V"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-EG2Q8GD30V');</script>
  </head>
  <body class="is-nav-solid">
    <script src="${root}assets/kit/preloader.js" data-aivric-preloader></script>
    ${academyHeader(root, path)}
    <main id="main" class="sx-page lx-page">
${body}
    </main>
    ${FOOTER.replace(/\{\{ROOT\}\}/g, root || './')}
${data ? `    <script type="application/json" id="lx-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n` : ''}${graph.length ? `    <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>\n` : ''}    <script defer src="${root}assets/kit/mnav.js"></script>
    <script defer src="${root}assets/kit/site.js"></script>
    <script defer src="${root}assets/learn/theme.js"></script>
    <script defer src="${root}assets/learn/nav.js"></script>
    <script defer src="${root}assets/learn/learn.js"></script>
    <script defer src="${root}assets/learn/account.js"></script>
    <script defer src="${root}assets/learn/tools.js"></script>
${data && data.activities && data.activities.length ? `    <script defer src="${root}assets/learn/activities.js"></script>
` : ''}${js.map((f) => `    <script defer src="${root}assets/learn/${f}.js"></script>\n`).join('')}  </body>
</html>
`;
  mkdirSync(dirname(join(repo, path)), { recursive: true });
  writeFileSync(join(repo, path), html);
  written++;
}

const pass = (c) => (c.assessment && c.assessment.pass) || 80;
const chips = (c) => `<span class="lx-chip"><b>${esc(c.level)}</b></span><span class="lx-chip">${esc(c.hours)}</span>` +
  (c.status === 'live' ? `<span class="lx-chip">${c.lessons.length} lessons</span><span class="lx-chip is-cyan"><span class="lx-dot"></span>Free</span>` : `<span class="lx-chip is-soon"><span class="lx-dot"></span>In writing</span>`);
const cardBody = (c) => `<p class="sx-eyebrow">${esc(schoolOf(c).name)}</p>
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.summary)}</p>
            ${c.status === 'live' ? `<div class="lx-course-bar" data-course-bar="${c.slug}" data-total="${c.lessons.length}"><span></span></div>` : ''}
            <div class="lx-meta">${chips(c)}</div>`;
// A course card. A course with a video shows it: the cover, a short silent teaser that plays while the pointer (or the
// keyboard) is on the card (assets/learn/teaser.js), and a click on the picture opens the lesson the video belongs to;
// the words under it still open the course. A course with a card picture but no video yet shows the picture and says so.
const hasFile = (p) => existsSync(join(repo, p));
const cardVideo = (c) => { const l = (c.lessons || []).find((x) => x.ready && videoFor(c.slug, x.slug)); return l ? { l, n: c.lessons.indexOf(l) + 1, v: videoFor(c.slug, l.slug), count: c.lessons.filter((x) => x.ready && videoFor(c.slug, x.slug)).length } : null; };
const card = (c, root) => {
  const cover = `assets/learn/video/${c.slug}/card.jpg`, f = c.status === 'live' && hasFile(cover) ? cardVideo(c) : null;   // tools/video/covers.mjs draws it
  const img = `<img src="${root}${cover}" alt="" width="960" height="540" loading="lazy" decoding="async" />`;
  if (f) {
    const teaser = `assets/learn/video/${c.slug}/teaser.mp4`;
    return `<article class="lx-course sx-card has-media" data-reveal${hasFile(teaser) ? ` data-teaser="${root}${teaser}" data-course="${c.slug}"` : ''}>
            <a class="lx-course-media" href="${root}${c.url}${f.l.slug}/" aria-label="Watch lesson ${f.n} of ${esc(c.title)}: ${esc(f.l.title)} (${Math.max(1, Math.round(f.v.duration / 60))} minute video)">
              ${img}
              <video muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" disablepictureinpicture></video>
              <span class="lx-course-tag">${f.count} video${f.count > 1 ? 's' : ''}</span>
              <span class="lx-course-tag is-live" aria-hidden="true"><i></i>Preview</span>
              <span class="lx-course-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg><b>Watch lesson ${f.n}</b><small>${clock(f.v.duration)}</small></span>
              <span class="lx-course-scrub" aria-hidden="true"></span>
            </a>
            <a class="lx-course-body" href="${root}${c.url}">
            ${cardBody(c)}
            </a>
          </article>`;
  }
  if (c.status === 'live' && hasFile(cover)) {
    return `<a class="lx-course sx-card has-media" href="${root}${c.url}" data-reveal>
            <div class="lx-course-media">
              ${img}
              <span class="lx-course-tag is-soon">Video coming soon</span>
            </div>
            <div class="lx-course-body">
            ${cardBody(c)}
            </div>
          </a>`;
  }
  return `<a class="lx-course sx-card" href="${root}${c.url}" data-reveal>
            ${cardBody(c)}
          </a>`;
};
const catalogData = () => ({ catalog: COURSES.filter((c) => c.status === 'live').map((c) => ({ slug: c.slug, title: c.title, url: c.url, lessons: c.lessons.filter((l) => l.ready).map((l) => ({ slug: l.slug, title: l.title })) })) });
const continueCard = `<a class="lx-continue" data-continue href="#">
              <span class="lx-continue-ring">0%</span>
              <span><small>Continue learning</small><b data-continue-course></b><br /><span data-continue-lesson></span></span>
            </a>`;
const orgLd = { '@type': 'EducationalOrganization', name: 'AiVRIC Learning', url: SITE, parentOrganization: { '@type': 'Organization', name: 'AiVRIC', url: 'https://aivric.com/' } };

function shareBody({ art, eyebrow, title, lede, facts, outcomes, cta }) {
  return `
      <section class="sx-hero lx-share-hero" aria-labelledby="lx-h1">
        <div class="sx-wrap lx-share">
          <div class="lx-share-art" data-reveal>${art}</div>
          <div class="sx-hero-inner">
            <p class="sx-eyebrow" data-reveal>${esc(eyebrow)}</p>
            <h1 class="sx-h1" id="lx-h1" data-reveal style="--d:.08s">${esc(title)}</h1>
            <p class="sx-lede" data-reveal style="--d:.16s">${esc(lede)}</p>
            <div class="lx-meta" data-reveal style="--d:.2s">${facts.filter(Boolean).map((f) => `<span class="lx-chip">${esc(f)}</span>`).join('')}</div>
            <div class="sx-actions" data-reveal style="--d:.24s"><a class="sx-btn sx-btn-primary" href="../../../${cta[0]}" data-keep-ref>${esc(cta[1])} <span class="sx-arrow" aria-hidden="true">→</span></a>
              <a class="sx-btn sx-btn-ghost" href="../../../account/" data-keep-ref>Create your free profile</a></div>
            <div data-share-landing hidden aria-live="polite"></div>
          </div>
        </div>
      </section>
      ${outcomes.length ? `<section class="sx-section" style="padding-top:0"><div class="sx-wrap"><p class="sx-eyebrow">What you'll be able to do</p><ul class="lx-outcomes">${outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></div></section>` : ''}
      <section class="sx-section sx-close"><div class="sx-wrap" data-reveal>
        <h2 class="sx-h">Learn the work. <span class="sx-grad">Then prove it.</span></h2>
        <p class="sx-lede">Free, practitioner-written courses in governance, risk, compliance and AI assurance. Knowledge checks in every lesson, badges as you go, and a certificate anyone can verify when you finish.</p>
        <div class="sx-actions"><a class="sx-btn sx-btn-primary" href="../../../" data-keep-ref>Explore AiVRIC Learning <span class="sx-arrow" aria-hidden="true">→</span></a></div>
      </div></section>`;
}

/* ================================== home ================================== */
{
  const grc = bySlug['grc-management'];
  const bySchool = (key) => catalog.schools.find((x) => x.key === key);
  const fnd = bySchool('foundations'), plat = bySchool('platform'), gtm = bySchool('sales-marketing'), paths = bySchool('paths');
  // The welcome video (content/video/academy/01-welcome.md, published as "academy/welcome"): once it is in published.json
  // it sits directly under the hero, the first thing a new visitor can play. It belongs to no course and no lab, and it is
  // open to everyone: assets/learn/gate.js never counts an "academy/" video against a visitor's one free video. Like every
  // player here it loads nothing and plays nothing until it is pressed. Until it is published the home page is built
  // exactly as before.
  const wvid = videoFor('academy', 'welcome'), wmin = wvid ? Math.max(1, Math.round(wvid.duration / 60)) : 0;
  const wtxt = wvid && existsSync(join(repo, 'content/video/published/academy/welcome.txt')) ? read('content/video/published/academy/welcome.txt') : '';
  const wtranscript = wtxt.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)
    .map((b) => (!/[.?!"”:]$/.test(b) && b.length < 60 ? `<h3>${esc(b.replace(/\s*\(.*\)$/, ''))}</h3>` : `<p>${esc(b)}</p>`)).join('');
  const welcome = wvid ? `
      <section class="sx-section lx-welcome" aria-labelledby="lx-welcome-h">
        <div class="sx-wrap">
          <div class="lx-welcome-grid" data-reveal>
            <div class="lx-welcome-copy">
              <p class="sx-eyebrow">New here? Start with this</p>
              <h2 class="sx-h" id="lx-welcome-h">The academy in <span class="sx-grad">${wmin === 1 ? 'a minute' : `${['', '', 'two', 'three', 'four', 'five'][wmin] || wmin} minutes`}.</span></h2>
              <p class="sx-lede">AiVA, AiVRIC's AI guide, shows you what is in the academy, who it is for, what you earn and what is free.</p>
              <p class="lx-welcome-note"><span class="lx-dot"></span>Anyone can watch this one. It does not use your free lesson video.</p>
            </div>
            <section class="lx-video is-welcome" id="welcome-video" aria-label="Welcome video, ${wmin} minute${wmin === 1 ? '' : 's'}" data-lx-video data-key="academy/welcome">
              ${videoFrame(wvid, 'assets/learn/video/academy/welcome.jpg', `Play the welcome video: the AiVRIC Academy in ${wmin} minute${wmin === 1 ? '' : 's'}`, 'The transcript is below the player.')}
              <ol class="lx-video-chapters" aria-label="Chapters">${[{ start: 0, title: 'Welcome' }, ...wvid.chapters].map((ch) => `<li><button type="button" data-t="${ch.start}"><span>${clock(ch.start)}</span>${esc(ch.title)}</button></li>`).join('')}</ol>
              ${wtranscript ? `<details class="lx-video-tr"><summary>Read the transcript</summary><div class="lx-video-tr-body">${wtranscript}</div></details>` : ''}
            </section>
          </div>
        </div>
      </section>
` : '';
  const welcomeLd = wvid ? [{ '@type': 'VideoObject', name: 'Welcome to the AiVRIC Academy', description: 'AiVA, AiVRIC\'s AI guide, introduces the academy: its courses and schools, who it is for, the labs, what you earn and what is free.', thumbnailUrl: `${SITE}assets/learn/video/academy/welcome.jpg`, uploadDate: wvid.published,
    duration: `PT${Math.floor(wvid.duration / 60)}M${Math.round(wvid.duration % 60)}S`, embedUrl: `${SITE}#welcome-video`, isAccessibleForFree: true, inLanguage: 'en' }] : [];
  page({
    path: 'index.html',
    title: 'AiVRIC Learning — security, risk and compliance, taught by practitioners',
    desc: 'Free courses in GRC management, AI governance, AI auditing, security operations, DevSecOps, data privacy and information management, training and certification for the AiVRIC platform, and courses for the sales and marketing teams who take it to market.',
    data: catalogData(), ld: [orgLd, ...welcomeLd], css: [...(LABS.length ? ['labs'] : []), ...(wvid ? ['video'] : [])], js: wvid ? ['gate', 'video'] : [],
    body: `
      <section class="sx-hero center" aria-labelledby="lx-h1">
        <div class="sx-wrap">
          <div class="sx-hero-inner">
            <p class="sx-eyebrow" data-reveal>AiVRIC Learning</p>
            <h1 class="sx-h1" id="lx-h1" data-reveal style="--d:.08s">Learn the work. <span class="sx-grad">Then prove it.</span></h1>
            <p class="sx-lede" data-reveal style="--d:.16s">Free, practitioner-written courses in governance, risk, compliance, AI governance and security operations, and the training for running it all in AiVRIC. Read any lesson, check what you learned, and pick up where you left off.</p>
            <div class="sx-actions" data-reveal style="--d:.24s">
              <a class="sx-btn sx-btn-primary" href="${grc.url}">Start GRC Management <span class="sx-arrow" aria-hidden="true">→</span></a>
              <a class="sx-btn sx-btn-ghost" href="foundations/">Browse the courses</a>
            </div>
            ${continueCard}
          </div>
        </div>
        <canvas class="sx-scene" data-scene="rise" aria-hidden="true" data-tiers='["Learn","Check","Practice","Certify"]'></canvas>
      </section>
${welcome}
      <section class="sx-section" aria-labelledby="lx-schools-h">
        <div class="sx-wrap">
          <div class="sx-head" data-reveal>
            <p class="sx-eyebrow">Where to start</p>
            <h2 class="sx-h" id="lx-schools-h">Start with the discipline. <span class="sx-grad">Finish in the platform.</span></h2>
            <p class="sx-lede">Foundations teaches the work any security, risk or compliance professional needs. The Platform school teaches doing it in AiVRIC. Sales &amp; Marketing is for the people who take this technology to market. Paths string the courses together for the job you have.</p>
          </div>
          <div class="lx-schools${gtm ? ' is-four' : ''}">
            ${[[fnd, 'foundations/', ['GRC Management', 'AI Governance', 'AI Auditing & Security', 'Security Operations', 'DevSecOps', 'Data Security & Privacy', 'Information Management']],
               [plat, 'platform/', ['AiVRIC Enterprise Vision', 'CloudSignals', 'RiskOps', 'Client Vision']],
               ...(gtm ? [[gtm, 'sales-marketing/', gtm.courses.map((k) => bySlug[k].short || bySlug[k].title)]] : []),
               [paths, 'paths/', catalog.paths.map((p) => p.role).slice(0, 4)]].map(([s, href, items], i) => `<a class="lx-school" href="${href}" style="--tone:${s.tone};--glow:${s.glow};--d:${(i * 0.08).toFixed(2)}s" data-reveal>
              <p class="lx-school-k">${esc(s.name)}</p>
              <h3>${esc(s.tagline)}</h3>
              <ul>${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
              <span class="lx-go">Explore ${esc(s.name)} <span aria-hidden="true">→</span></span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="sx-section" aria-labelledby="lx-feat-h">
        <div class="sx-wrap">
          <div class="sx-head" data-reveal>
            <p class="sx-eyebrow">Featured course</p>
            <h2 class="sx-h" id="lx-feat-h">${esc(grc.title)}</h2>
          </div>
          <div class="lx-feature" data-reveal>
            <div>
              <div class="lx-meta">${chips(grc)}</div>
              <h3>Who decided, what could go wrong, and can we show it.</h3>
              <p>${esc(grc.lede)}</p>
              <div class="sx-actions" style="margin-top:24px">
                <a class="sx-btn sx-btn-primary" href="${grc.url}">See the course <span class="sx-arrow" aria-hidden="true">→</span></a>
              </div>
            </div>
            <ol class="lx-feature-list">
              ${grc.lessons.map((l) => `<li>${esc(l.title)}<small>${l.minutes} min</small></li>`).join('\n              ')}
            </ol>
          </div>
        </div>
      </section>

${LABS.length ? `      <section class="sx-section" aria-labelledby="lx-labs-h">
        <div class="sx-wrap">
          <div class="sx-head" data-reveal>
            <p class="sx-eyebrow" style="color:var(--lx-amber-ink)">Labs</p>
            <h2 class="sx-h" id="lx-labs-h">Know it. <span class="sx-grad">Then run it under pressure.</span></h2>
            <p class="sx-lede">Simulations that put several courses to work at once. Make the calls one turn at a time, watch the situation board move, work the evidence hands-on, and leave with an after-action report.</p>
          </div>
          <div class="lab-feature" data-reveal>
            <div>
              <div class="lx-meta" style="margin-top:0">${labChips(LABS[0])}</div>
              <h3>${esc(LABS[0].title)}</h3>
              <p>${esc(LABS[0].summary)}</p>
              <div class="sx-actions" style="margin-top:24px">
                <a class="sx-btn sx-btn-primary" href="${LABS[0].url}">Open the exercise <span class="sx-arrow" aria-hidden="true">→</span></a>
                <a class="sx-btn sx-btn-ghost" href="labs/">All labs</a>
              </div>
            </div>
            <ol class="lx-feature-list">
              ${LABS[0].stages.map((st) => `<li>${esc(st.phase)}<small>${esc(st.clock)}</small></li>`).join('\n              ')}
            </ol>
          </div>
        </div>
      </section>

` : ''}      <section class="sx-section" aria-labelledby="lx-how-h">
        <div class="sx-wrap">
          <div class="sx-head" data-reveal>
            <p class="sx-eyebrow">How it works</p>
            <h2 class="sx-h" id="lx-how-h">Read. Check. <span class="sx-grad">Certify.</span></h2>
          </div>
          <div class="lx-how" data-reveal>
            <div><p class="lx-how-n">01 · LEARN</p><h3>Every lesson is open</h3><p>No sign-up to read. Lessons are written by practitioners, cite the frameworks they draw on, and end with something to try on your own program. Your first lesson video and lab need no account either; a free one unlocks the rest.</p></div>
            <div><p class="lx-how-n">02 · CHECK</p><h3>Knowledge checks as you go</h3><p>A short check closes each lesson, with the reasoning behind every answer. Progress is saved in this browser, and to your account on every device once you <a href="account/">sign in</a>.</p></div>
            <div><p class="lx-how-n">03 · CERTIFY</p><h3>Earn a certificate</h3><p>Finish every lesson in a course with 80% across its knowledge checks, then <a href="account/">sign in</a> and claim a certificate with an ID anyone can verify.</p></div>
          </div>
        </div>
      </section>

      <section class="sx-section" aria-labelledby="lx-paths-h">
        <div class="sx-wrap">
          <div class="sx-head" data-reveal>
            <p class="sx-eyebrow">Paths by role</p>
            <h2 class="sx-h" id="lx-paths-h">Where to start, <span class="sx-grad">for the job you do.</span></h2>
          </div>
          <div class="lx-paths">
            ${catalog.paths.map((p) => `<div class="lx-path" data-reveal><h3>${esc(p.role)}</h3><ol>${p.steps.map(([t, s]) => `<li${!s || bySlug[s]?.status !== 'live' ? ' class="is-soon"' : ''}>${s && bySlug[s]?.status === 'live' ? `<a href="${bySlug[s].url}">${esc(t)}</a>` : esc(t)}</li>`).join('')}</ol></div>`).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="sx-section sx-close" aria-labelledby="lx-close-h">
        <div class="sx-wrap" data-reveal>
          <h2 class="sx-h" id="lx-close-h">Put the course to work.</h2>
          <p class="sx-lede">Everything these courses teach runs in AiVRIC Enterprise Vision: one control set for every framework, risk decisions on the record, and evidence ready before the auditor asks.</p>
          <div class="sx-actions">
            <a class="sx-btn sx-btn-primary" href="https://aivric.com/enterprise/?utm_source=academy&utm_medium=web&utm_campaign=learning&utm_content=home_close">See Enterprise Vision <span class="sx-arrow" aria-hidden="true">→</span></a>
            <a class="sx-btn sx-btn-ghost" href="https://calendly.com/aivric-sales/aivric-walkthrough-demo?primary_color=00b8ff&utm_source=academy&utm_medium=web&utm_campaign=learning&utm_content=home_close">Book a walkthrough</a>
          </div>
        </div>
      </section>`,
  });
}

/* ============================== school pages ============================== */
for (const s of catalog.schools) {
  const root = '../';
  const list = s.courses.map((k) => bySlug[k]);
  let inner = '';
  if (list.length) inner = `<div class="lx-courses">${list.map((c) => card(c, root)).join('\n          ')}</div>`;
  if (s.key === 'platform') inner += `
          <div class="lx-soon" data-reveal><h2>Need the app in front of you?</h2><p>The <a href="https://aivric.com/AiVRIC-UserGuide/index.html">Platform Guide</a> covers setup and connectors, and the <a href="https://aivric.com/compliance/">compliance pages</a> walk through Enterprise Vision screen by screen. Want a guided tour? <a href="https://calendly.com/aivric-sales/aivric-walkthrough-demo?primary_color=00b8ff&utm_source=academy&utm_medium=web&utm_campaign=learning&utm_content=platform_school">Book a walkthrough</a>.</p></div>`;
  if (s.key === 'labs') inner = `<div class="lab-cards">${LABS.map((l) => labCard(l, root)).join('\n          ')}
          ${(catalog.labs_planned || []).map(labSoon).join('\n          ')}</div>
          <div class="lx-soon" data-reveal><h2>Running one with your team?</h2><p>Every lab has a facilitator guide with the injects, the options, the reasoning and discussion questions on one printable page. Use it to run the exercise in a room, then compare your team's choices with the after-action report.</p></div>`;
  if (s.key === 'paths') inner = `<div class="lx-paths">
            ${catalog.paths.map((p) => `<div class="lx-path" id="${pathId(p)}" data-reveal><h3>${esc(p.role)}</h3><ol>${p.steps.map(([t, k]) => `<li${!k || bySlug[k]?.status !== 'live' ? ' class="is-soon"' : ''}>${k && bySlug[k]?.status === 'live' ? `<a href="../${bySlug[k].url}">${esc(t)}</a>` : esc(t)}</li>`).join('')}</ol></div>`).join('\n            ')}
          </div>`;
  page({
    path: `${s.key}/index.html`,
    title: `${s.name} — AiVRIC Learning`,
    desc: s.tagline, data: catalogData(),
    css: s.key === 'labs' ? ['labs'] : [], js: s.key === 'labs' ? ['labs'] : /data-teaser=/.test(inner) ? ['teaser'] : [],
    crumbs: [['AiVRIC Learning', ''], [s.name, `${s.key}/`]],
    body: `
      <section class="sx-hero" aria-labelledby="lx-h1">
        <nav class="sx-crumbs sx-wrap" aria-label="Breadcrumb"><ol><li><a href="../">AiVRIC Learning</a></li><li><span aria-current="page">${esc(s.name)}</span></li></ol></nav>
        <div class="sx-wrap">
          <div class="sx-hero-inner">
            <p class="sx-eyebrow" data-reveal style="color:${s.tone}">${esc(s.name)}</p>
            <h1 class="sx-h1" id="lx-h1" data-reveal style="--d:.08s">${esc(s.tagline)}</h1>
            ${s.lede ? `<p class="sx-lede" data-reveal style="--d:.16s">${esc(s.lede)}</p>` : ''}
            ${continueCard}
          </div>
        </div>
      </section>
      <section class="sx-section" style="padding-top:0">
        <div class="sx-wrap">
          ${inner}
        </div>
      </section>`,
  });
}

/* ================================ lab pages ================================ */
for (const lab of LABS) {
  const root = '../../';
  const sch = catalog.schools.find((s) => s.key === 'labs') || { name: 'Labs', tone: '#ffc46b' };
  const courses = (lab.draws_on || []).map((k) => bySlug[k]).filter((c) => c && c.status === 'live');
  const KIND = { log: 'Log', email: 'Email', chat: 'Chat', ticket: 'Ticket', note: 'Note' };
  if (lab.kind === 'ctf') { ctfPages(lab, root, sch, courses); continue; }
  const { url, nDecisions, nDrills, terms, ...playable } = lab;
  // AiVA's briefing video, when one is published for this lab (content/video/labs/, key "labs/<slug>"): it leads the
  // written briefing, with its chapters and its transcript. The gate treats it as a video like any other.
  const bvid = videoFor('labs', lab.slug), bmin = bvid ? Math.max(1, Math.round(bvid.duration / 60)) : 0;
  const btxt = bvid && existsSync(join(repo, `content/video/published/labs/${lab.slug}.txt`)) ? read(`content/video/published/labs/${lab.slug}.txt`) : '';
  const btranscript = btxt.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)
    .map((b) => (!/[.?!"”:]$/.test(b) && b.length < 60 ? `<h3>${esc(b.replace(/\s*\(.*\)$/, ''))}</h3>` : `<p>${esc(b)}</p>`)).join('');
  const briefing = bvid ? `
            <section class="lx-video is-brief" id="briefing-video" aria-label="Briefing video, ${bmin} minutes" data-lx-video data-key="labs/${lab.slug}">
              ${videoFrame(bvid, `${root}assets/learn/video/labs/${lab.slug}.jpg`, `Play the briefing video: ${lab.title} (${bmin} minutes)`, 'The briefing is written out below.')}
              <ol class="lx-video-chapters" aria-label="Chapters">${[{ start: 0, title: 'The call' }, ...bvid.chapters].map((ch) => `<li><button type="button" data-t="${ch.start}"><span>${clock(ch.start)}</span>${esc(ch.title)}</button></li>`).join('')}</ol>
              ${btranscript ? `<details class="lx-video-tr"><summary>Read the transcript</summary><div class="lx-video-tr-body">${btranscript}</div></details>` : ''}
            </section>` : '';
  // the exercise: the briefing as plain HTML, then assets/learn/labs.js runs it in place
  page({
    path: `${lab.url}index.html`,
    title: `${lab.title} — ${lab.eyebrow} | AiVRIC Learning`,
    desc: lab.summary, css: bvid ? ['labs', 'video'] : ['labs'], js: bvid ? ['gate', 'lab-board', 'video', 'labs'] : ['gate', 'lab-board', 'labs'],
    data: { lab: playable, root },
    crumbs: [['AiVRIC Learning', ''], [sch.name, 'labs/'], [lab.title, lab.url]],
    ld: [...(bvid ? [{ '@type': 'VideoObject', name: `${lab.title}: briefing`, description: `AiVA's briefing for the lab "${lab.title}": your role, the situation board and how the exercise runs.`, thumbnailUrl: `${SITE}assets/learn/video/labs/${lab.slug}.jpg`, uploadDate: bvid.published,
      duration: `PT${Math.floor(bvid.duration / 60)}M${Math.round(bvid.duration % 60)}S`, embedUrl: `${SITE}${lab.url}#briefing-video`, isAccessibleForFree: true, inLanguage: 'en' }] : []),
      { '@type': 'LearningResource', name: lab.title, description: lab.summary, url: SITE + lab.url, isAccessibleForFree: true, timeRequired: `PT${lab.minutes}M`, learningResourceType: 'Simulation', educationalLevel: lab.level, provider: { '@type': 'Organization', name: 'AiVRIC', sameAs: 'https://aivric.com/' } }],
    body: `
      <div id="lab-brief">
      <section class="sx-hero" aria-labelledby="lx-h1">
        <nav class="sx-crumbs sx-wrap" aria-label="Breadcrumb"><ol><li><a href="${root}">AiVRIC Learning</a></li><li><a href="../">${esc(sch.name)}</a></li><li><span aria-current="page">${esc(lab.title)}</span></li></ol></nav>
        <div class="sx-wrap">
          <div class="sx-hero-inner">
            <p class="sx-eyebrow" data-reveal style="color:${sch.tone}">${esc(lab.eyebrow)}</p>
            <h1 class="sx-h1" id="lx-h1" data-reveal style="--d:.08s">${esc(lab.title)}</h1>
            <p class="sx-lede" data-reveal style="--d:.16s">${esc(lab.summary)}</p>
            <div class="lx-meta" data-reveal style="--d:.2s">${labChips(lab)}</div>
            <div class="sx-actions" data-reveal style="--d:.24s">
              <a class="sx-btn sx-btn-primary" href="#lab-app" data-lab-start>Start the exercise <span class="sx-arrow" aria-hidden="true">→</span></a>
              <a class="sx-btn sx-btn-ghost" href="facilitator/">Facilitator guide</a>
            </div>
            <label class="lab-team" data-reveal style="--d:.28s"><input type="checkbox" data-lab-team /><span>We're running this as a team. Show the discussion questions at each inject.</span></label>
            <div class="lab-status" data-lab-status></div>
            <noscript><p>The exercise needs JavaScript. The <a href="facilitator/">facilitator guide</a> has every inject and decision on one page.</p></noscript>
          </div>
        </div>
      </section>
      <section class="sx-section" style="padding-top:0">
        <div class="sx-wrap lab-brief-grid">
          <div class="lab-brief-body">${briefing}
            <p class="lab-role"><b>Your role</b>${esc(lab.role)}</p>
            <h2>The situation</h2>
            ${lab.briefing.map((p) => `<p>${esc(p)}</p>`).join('\n            ')}
            ${labBoard(lab, 'brief')}
${(lab.terms || []).length ? `            <h2>Terms you will use</h2>
            <ul class="lab-rules">${lab.terms.map((t) => `<li><b style="color:var(--sx-ink)">${esc(t.term)}.</b> ${esc(t.text)}</li>`).join('')}</ul>
` : ''}            <h2>Ground rules</h2>
            <ul class="lab-rules">${lab.ground_rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
            <h2>What the report scores</h2>
            <ul class="lab-rules">${lab.competencies.map((c) => `<li><b style="color:var(--sx-ink)">${esc(c.label)}.</b> ${esc(c.blurb || '')}</li>`).join('')}</ul>
          </div>
          <aside class="lab-side" aria-label="About this lab">
            <h3>Puts these courses to work</h3>
            <ul>${courses.map((c) => `<li><a href="${root}${c.url}">${esc(c.title)}</a><small>${esc(schoolOf(c).name)}</small></li>`).join('')}</ul>
            <h3>How it runs</h3>
            <ul>${bvid ? `<li>A ${bmin}-minute briefing video from AiVA</li>` : ''}<li>${lab.stages.length} injects on a scenario clock</li><li>${lab.nDecisions} decisions that stand once made, each resolved as a turn</li>${lab.board ? '<li>A situation board that moves with every turn</li>' : ''}${lab.nDrills ? `<li>${lab.nDrills} hands-on drills: evidence to read, steps to order, people to place</li>` : ''}<li>Consequences that carry into later injects</li><li>An after-action report you can print</li></ul>
          </aside>
        </div>
      </section>
      </div>
      <div id="lab-app" hidden></div>`,
  });
  // the facilitator guide: everything on one page, made to print
  const letter = (i) => 'ABCDEFGH'[i];
  page({
    path: `${lab.url}facilitator/index.html`,
    title: `Facilitator guide: ${lab.title} | AiVRIC Learning`,
    desc: `How to run "${lab.title}" with a team: every inject, option and discussion question on one printable page.`,
    css: ['labs'], noindex: true,
    crumbs: [['AiVRIC Learning', ''], [sch.name, 'labs/'], [lab.title, lab.url], ['Facilitator guide', `${lab.url}facilitator/`]],
    body: `
      <section class="sx-hero" aria-labelledby="lx-h1">
        <nav class="sx-crumbs sx-wrap" aria-label="Breadcrumb"><ol><li><a href="../../../">AiVRIC Learning</a></li><li><a href="../../">${esc(sch.name)}</a></li><li><a href="../">${esc(lab.title)}</a></li><li><span aria-current="page">Facilitator guide</span></li></ol></nav>
        <div class="sx-wrap">
          <div class="sx-hero-inner">
            <p class="sx-eyebrow" style="color:${sch.tone}">Facilitator guide</p>
            <h1 class="sx-h1" id="lx-h1">${esc(lab.title)}</h1>
            <p class="sx-lede">Everything you need to run this exercise in a room: the injects in order, the options with their scores and consequences, what strong teams do, and questions to put to the group.</p>
            <div class="sx-actions lab-print-hide"><a class="sx-btn sx-btn-primary" href="#" onclick="window.print();return false">Print this guide <span class="sx-arrow" aria-hidden="true">→</span></a><a class="sx-btn sx-btn-ghost" href="../">Open the exercise</a></div>
          </div>
        </div>
      </section>
      <section class="sx-section" style="padding-top:0"><div class="sx-wrap lab-guide">
        <h2 style="margin-top:0">Running it</h2>
        <ul>
          <li>Allow ${Math.round(lab.minutes * 2 / 15) * 15} minutes for a team: about ${Math.max(5, Math.round(lab.minutes * 1.5 / lab.stages.length))} minutes an inject, and fifteen for the debrief.</li>
          <li>Invite the people who would really be in the room: security, IT operations, legal or privacy, communications, and someone who can decide for the business.</li>
          <li>Put the <a href="../">exercise</a> on a shared screen with the team option ticked. Read each inject aloud, let the group discuss, and commit the decision the group makes, not the one you would make.</li>
          <li>Name one person to write down gaps as they appear: a contact nobody had, a decision nobody owned, a plan nobody had read.</li>
          <li>Finish on the after-action report. Turn each gap into an action with an owner and a date.</li>
        </ul>
        <h2>The situation</h2>
        <p><b>The role.</b> ${esc(lab.role)}</p>
        ${lab.briefing.map((p) => `<p>${esc(p)}</p>`).join('\n        ')}
        ${labBoard(lab, 'guide')}
${(lab.terms || []).length ? `        <h2>Terms the group will need</h2>
        <ul>${lab.terms.map((t) => `<li><b>${esc(t.term)}.</b> ${esc(t.text)}</li>`).join('')}</ul>
` : ''}        <h2>The injects</h2>
        ${lab.stages.map((st, si) => `<div class="lab-g-stage">
          <p class="lab-clock"><span>${esc(st.clock)}</span>${esc(st.phase)} · Inject ${si + 1} of ${lab.stages.length}</p>
          <h3>${esc(st.title)}</h3>
          ${st.inject.map((p) => `<p>${esc(p)}</p>`).join('')}
          ${(st.variants || []).map((v) => `<p class="lab-g-if"><b>${[v.when ? `If "${esc([].concat(v.when).join('" and "'))}" happened earlier` : '', v.unless ? `${v.when ? 'and' : 'Unless'} "${esc([].concat(v.unless).join('" or "'))}" ${v.when ? 'did not' : 'happened earlier'}` : ''].filter(Boolean).join(' ')}:</b> ${v.text.map(esc).join(' ')}</p>`).join('')}
          ${(st.artifacts || []).map((a) => `<figure class="lab-art lx-island" data-kind="${esc(a.kind)}"><figcaption><span>${KIND[a.kind] || 'Note'}</span>${esc(a.title)}${a.from ? `<small>${esc(a.from)}</small>` : ''}</figcaption><pre>${esc(a.body)}</pre></figure>`).join('')}
          <h4>Ask the group</h4>
          <ul class="lab-g-q">${(st.discuss || []).map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
          ${st.decisions.map((d) => `<h4>Decision: ${esc(d.prompt)}${d.pick > 1 ? ` (choose ${d.pick})` : ''}</h4>
          <ol class="lab-g-opts">${d.options.map((o, oi) => `<li${o.points === 3 ? ' class="is-top"' : ''}><b>${letter(oi)} · ${o.points}</b><span>${esc(o.text)} <i>${esc(o.result)}</i>${(o.flags || []).length ? ` <small>(sets "${o.flags.map(esc).join('", "')}")</small>` : ''}</span></li>`).join('')}</ol>
          <p><b>What strong teams do.</b> ${esc(d.coach)}</p>`).join('\n          ')}
          ${(st.challenges || []).map(drillGuide).join('\n          ')}
        </div>`).join('\n        ')}
        <h2>The debrief</h2>
        <ul>${lab.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <p class="lab-sources"><b>Sources.</b> ${lab.sources.map(esc).join(' · ')}. This exercise is training, not legal advice.</p>
      </div></section>`,
  });
}

/* A capture-the-flag lab: the briefing page that assets/learn/ctf.js plays in place, and its facilitator guide. */
function ctfPages(lab, root, sch, courses) {
  const { url, nDecisions, nDrills, nChallenges, solutions, ...rest } = lab;
  const playable = { ...rest, challenges: lab.challenges.map(({ discuss, ...c }) => c) };
  const costs = lab.scoring.hint_costs, n = lab.challenges.length;
  page({
    path: `${lab.url}index.html`,
    title: `${lab.title} — ${lab.eyebrow} | AiVRIC Learning`,
    desc: lab.summary, css: ['labs', 'ctf'], js: ['gate', 'ctf'],
    data: { lab: playable, root },
    crumbs: [['AiVRIC Learning', ''], [sch.name, 'labs/'], [lab.title, lab.url]],
    ld: [{ '@type': 'LearningResource', name: lab.title, description: lab.summary, url: SITE + lab.url, isAccessibleForFree: true, timeRequired: `PT${lab.minutes}M`, learningResourceType: 'Hands-on exercise', educationalLevel: lab.level, provider: { '@type': 'Organization', name: 'AiVRIC', url: 'https://aivric.com/' } }],
    body: `
      <div id="lab-brief">
      <section class="sx-hero" aria-labelledby="lx-h1">
        <nav class="sx-crumbs sx-wrap" aria-label="Breadcrumb"><ol><li><a href="${root}">AiVRIC Learning</a></li><li><a href="../">${esc(sch.name)}</a></li><li><span aria-current="page">${esc(lab.title)}</span></li></ol></nav>
        <div class="sx-wrap">
          <div class="sx-hero-inner">
            <p class="sx-eyebrow" data-reveal style="color:${sch.tone}">${esc(lab.eyebrow)}</p>
            <h1 class="sx-h1" id="lx-h1" data-reveal style="--d:.08s">${esc(lab.title)}</h1>
            <p class="sx-lede" data-reveal style="--d:.16s">${esc(lab.summary)}</p>
            <div class="lx-meta" data-reveal style="--d:.2s">${labChips(lab)}</div>
            <div class="sx-actions" data-reveal style="--d:.24s">
              <a class="sx-btn sx-btn-primary" href="#lab-app" data-lab-start>Start the challenges <span class="sx-arrow" aria-hidden="true">→</span></a>
              <a class="sx-btn sx-btn-ghost" href="facilitator/">Facilitator guide</a>
            </div>
            <div class="lab-status" data-lab-status></div>
            <noscript><p>The challenges need JavaScript. The <a href="facilitator/">facilitator guide</a> describes each one, with its solution.</p></noscript>
          </div>
        </div>
      </section>
      <section class="sx-section" style="padding-top:0">
        <div class="sx-wrap lab-brief-grid">
          <div class="lab-brief-body">
            <p class="lab-role"><b>Your role</b>${esc(lab.role)}</p>
            <h2>The situation</h2>
            ${lab.briefing.map((p) => `<p>${esc(p)}</p>`).join('\n            ')}
            <h2>The five challenges</h2>
            <ol class="ctf-brief-list">${lab.challenges.map((c, i) => `<li><span aria-hidden="true">${i + 1}</span><div><b>${esc(c.phrase)}</b><p>${esc(c.ask)}</p></div></li>`).join('')}</ol>
            <h2>Ground rules</h2>
            <ul class="lab-rules">${lab.ground_rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
            <h2>What the report scores</h2>
            <ul class="lab-rules">${lab.competencies.map((c) => `<li><b style="color:var(--sx-ink)">${esc(c.label)}.</b> ${esc(c.blurb || '')}</li>`).join('')}</ul>
          </div>
          <aside class="lab-side" aria-label="About this lab">
            <h3>Puts these courses to work</h3>
            <ul>${courses.map((c) => `<li><a href="${root}${c.url}">${esc(c.title)}</a><small>${esc(schoolOf(c).name)}</small></li>`).join('')}</ul>
            <h3>How it runs</h3>
            <ul><li>${n} challenges, in any order</li><li>A working artifact in each: logs, a cloud console, a repository, an assistant, an evidence locker</li><li>A flag to capture and submit in each</li><li>Three hints a challenge, each at a cost</li><li>A debrief after every flag: the weakness, how a defender finds it, how to fix it</li><li>An after-action report you can print</li></ul>
          </aside>
        </div>
      </section>
      </div>
      <div id="lab-app" hidden></div>`,
  });
  // the facilitator guide. Like the other labs' guides it is a public page that search engines are asked not to list, and
  // it holds the answers: the route to each flag, folded away until it is opened (and all of them open for printing).
  // The flags themselves are not printed on any page; they stay in solutions.json.
  const sol = solutions.challenges;
  page({
    path: `${lab.url}facilitator/index.html`,
    title: `Facilitator guide: ${lab.title} | AiVRIC Learning`,
    desc: `How to run "${lab.title}" with a team: every challenge, its hints, its solution and what to draw out, on one printable page.`,
    css: ['labs', 'ctf'], noindex: true,
    crumbs: [['AiVRIC Learning', ''], [sch.name, 'labs/'], [lab.title, lab.url], ['Facilitator guide', `${lab.url}facilitator/`]],
    body: `
      <section class="sx-hero" aria-labelledby="lx-h1">
        <nav class="sx-crumbs sx-wrap" aria-label="Breadcrumb"><ol><li><a href="../../../">AiVRIC Learning</a></li><li><a href="../../">${esc(sch.name)}</a></li><li><a href="../">${esc(lab.title)}</a></li><li><span aria-current="page">Facilitator guide</span></li></ol></nav>
        <div class="sx-wrap">
          <div class="sx-hero-inner">
            <p class="sx-eyebrow" style="color:${sch.tone}">Facilitator guide</p>
            <h1 class="sx-h1" id="lx-h1">${esc(lab.title)}</h1>
            <p class="sx-lede">Everything you need to run these challenges with a group: what each one asks, the hints in order, the solution, and the points to draw out afterwards.</p>
            <div class="sx-actions lab-print-hide"><a class="sx-btn sx-btn-primary" href="#" onclick="document.querySelectorAll('details.ctf-sol').forEach(function(d){d.open=true});window.print();return false">Print this guide <span class="sx-arrow" aria-hidden="true">→</span></a><a class="sx-btn sx-btn-ghost" href="../">Open the challenges</a></div>
          </div>
        </div>
      </section>
      <section class="sx-section" style="padding-top:0"><div class="sx-wrap lab-guide">
        <p class="ctf-spoiler" role="note"><b>This page has the answers.</b> Each solution is folded shut until you open it. If you plan to play the challenges yourself, do that first.</p>
        <h2>Running it</h2>
        <ul>
          <li>Allow ${Math.round(lab.minutes * 1.5 / 15) * 15} minutes for a group: about ${Math.round(lab.minutes / n)} minutes a challenge, and fifteen for the debrief.</li>
          <li>Pairs work best: one person drives the artifact and the other reads and keeps notes. Mix backgrounds, so that an engineer sits with someone from risk or audit.</li>
          <li>Each pair opens the <a href="../">challenges</a> on its own screen. Nothing needs installing, and nothing typed there leaves the browser.</li>
          <li>Let pairs choose their order. Give a hint from this page before a pair takes one on screen, since on-screen hints cost points: ${costs.join(', ')} in turn, from the ${lab.scoring.points} each challenge is worth.</li>
          <li>Stop after each flag, or at the end, and ask the group how they found it before you show the debrief. The route matters more than the flag.</li>
          <li>Finish on the questions under each challenge. Turn each "we do not know" into an action with an owner and a date.</li>
        </ul>
        <h2>The situation</h2>
        <p><b>The role.</b> ${esc(lab.role)}</p>
        ${lab.briefing.map((p) => `<p>${esc(p)}</p>`).join('\n        ')}
        <h2>The challenges</h2>
        ${lab.challenges.map((c, i) => `<div class="lab-g-stage">
          <p class="lab-clock"><span>${i + 1} of ${n}</span>${esc(c.phrase)}</p>
          <h3>${esc(c.title)}</h3>
          ${c.brief.map((p) => `<p>${esc(p)}</p>`).join('')}
          <p><b>The task.</b> ${esc(c.ask)} The flag takes the form <code>${esc(c.format)}</code>.</p>
          <h4>Hints, in order</h4>
          <ol class="lab-g-opts">${c.hints.map((h, hi) => `<li><b>−${costs[hi]}</b><span>${esc(h)}</span></li>`).join('')}</ol>
          <details class="ctf-sol"><summary>Solution: the route to the flag</summary>
            <ol class="ctf-sol-path">${sol[c.id].path.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
            <p><b>The flag.</b> Put what the route found into <code>${esc(c.format)}</code>. The challenge page checks it, so a pair that has the flag will know.</p>
          </details>
          <h4>What to draw out</h4>
          <p><b>The weakness.</b> ${esc(c.debrief.weakness)}</p>
          <p><b>How a defender finds it.</b> ${esc(c.debrief.find)}</p>
          <p><b>How to fix it.</b> ${esc(c.debrief.fix)}</p>
          <h4>Ask the group</h4>
          <ul class="lab-g-q">${(c.discuss || []).map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
          ${c.refs.length ? `<p><b>Lessons that cover it.</b> ${c.refs.map((r) => `<a href="${root}../${r.url}">${esc(r.title)}</a>`).join(' · ')}</p>` : ''}
        </div>`).join('\n        ')}
        <h2>The debrief</h2>
        <ul>${lab.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <p class="lab-sources"><b>Sources.</b> ${lab.sources.map(esc).join(' · ')}. This exercise is training. Use the techniques only on systems you are responsible for or have written permission to test.</p>
      </div></section>`,
  });
}

/* ============================== course pages ============================== */
// how many knowledge-check questions a lesson has: learn.js counts a lesson complete once every one is answered
const qCount = (c, l) => (json(`content/${c.school}/${c.slug}/${l.slug}.json`).checks || []).length;
for (const c of COURSES) {
  const root = '../../';
  const sch = schoolOf(c);
  const order = c.lessons.filter((l) => l.ready).map((l) => l.slug);
  const first = order[0];
  const syllabus = (c.lessons || []).map((l, i) => {
    const inner = `<span class="lx-mod-n"><span>${String(i + 1).padStart(2, '0')}</span></span><span><h3>${esc(l.title)}</h3><p>${esc(l.summary)}</p></span><span class="lx-mod-t">${l.ready ? `${l.minutes} min${videoFor(c.slug, l.slug) ? ' · video' : ''}` : 'In writing'}</span>`;
    return l.ready ? `<a class="lx-mod" href="${l.slug}/" data-course="${c.slug}" data-lesson="${l.slug}" data-q="${qCount(c, l)}">${inner}</a>` : `<div class="lx-mod is-locked">${inner}</div>`;
  }).join('\n            ');
  const certifiable = c.status === 'live' && c.lessons.length && c.lessons.every((l) => l.ready);
  const nq = certifiable ? c.lessons.reduce((n, l) => n + (json(`content/${c.school}/${c.slug}/${l.slug}.json`).checks || []).length, 0) : 0;
  // the course's video: the first lesson that has one, featured beside the title
  const featL = c.lessons.find((l) => l.ready && videoFor(c.slug, l.slug)), feat = featL && videoFor(c.slug, featL.slug);
  const nVideos = c.lessons.filter((l) => l.ready && videoFor(c.slug, l.slug)).length;
  const feature = feat ? `
            <section class="lx-video is-feature" aria-label="Course video" data-lx-video data-key="${c.slug}/${featL.slug}" data-reveal style="--d:.2s">
            ${videoFrame(feat, `${root}assets/learn/video/${c.slug}/cover.jpg`, `Play the course video: lesson ${c.lessons.indexOf(featL) + 1}, ${featL.title}`, 'The lesson page has its transcript.')}
              <div class="lx-feature-cap">
                <p><b>Lesson ${c.lessons.indexOf(featL) + 1}: ${esc(featL.title)}</b><span>AiVA, AiVRIC's AI guide, opens the course${nVideos > 1 ? `. ${nVideos} of its ${c.lessons.length} lessons have a video` : ''}.</span></p>
                <a class="sx-btn sx-btn-ghost" href="${featL.slug}/">Open the lesson <span class="sx-arrow" aria-hidden="true">→</span></a>
              </div>
            </section>` : '';
  const assess = certifiable ? `\n            <a class="lx-mod is-final" href="${root}account/"><span class="lx-mod-n"><span>✦</span></span><span><h3>Course certificate</h3><p>Complete all ${c.lessons.length} lessons and score ${pass(c)}% across their ${nq} knowledge-check questions, then sign in to claim a certificate with an ID anyone can verify.</p></span><span class="lx-mod-t">Sign in to claim</span></a>` : '';
  page({
    path: `${c.url}index.html`,
    title: `${c.title} — AiVRIC Learning`,
    desc: c.summary, data: catalogData(),
    css: feat ? ['video'] : [], js: feat ? ['gate', 'video'] : [],
    crumbs: [['AiVRIC Learning', ''], [sch.name, `${c.school}/`], [c.title, c.url]],
    ld: [{ '@type': 'Course', name: c.title, description: c.summary, url: SITE + c.url, isAccessibleForFree: true, inLanguage: 'en', educationalLevel: c.level, provider: { '@type': 'Organization', name: 'AiVRIC', sameAs: 'https://aivric.com/' } }],
    body: `
      <section class="sx-hero" aria-labelledby="lx-h1">
        <nav class="sx-crumbs sx-wrap" aria-label="Breadcrumb"><ol><li><a href="${root}">AiVRIC Learning</a></li><li><a href="${root}${c.school}/">${esc(sch.name)}</a></li><li><span aria-current="page">${esc(c.short || c.title)}</span></li></ol></nav>
        <div class="sx-wrap${feat ? ' lx-course-hero' : ''}">
          <div class="sx-hero-inner">
            <p class="sx-eyebrow" data-reveal>${esc(sch.name)} course</p>
            <h1 class="sx-h1" id="lx-h1" data-reveal style="--d:.08s">${esc(c.title)}</h1>
            <p class="sx-lede" data-reveal style="--d:.16s">${esc(c.lede || c.summary)}</p>
            <div class="lx-meta" data-reveal style="--d:.2s">${chips(c)}</div>
            ${first ? `<div class="sx-actions" data-reveal style="--d:.24s"><a class="sx-btn sx-btn-primary" href="${first}/" data-start="${c.slug}" data-base="" data-order="${order.join(',')}">Start the course <span class="sx-arrow" aria-hidden="true">→</span></a><span class="lx-chip" data-course-count="${c.slug}" data-total="${order.length}"></span></div>` : ''}
          </div>${feature}
        </div>
      </section>
      <section class="sx-section" style="padding-top:0">
        <div class="sx-wrap lx-course-grid">
          <div>
            ${c.outcomes ? `<div data-reveal><p class="sx-eyebrow">What you'll be able to do</p><ul class="lx-outcomes">${c.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></div>` : ''}
            <div style="margin-top:48px" data-reveal>
              <p class="sx-eyebrow">The course</p>
              ${c.lessons?.length ? `<div class="lx-syllabus">
            ${syllabus}${assess}
              </div>` : `<div class="lx-soon"><h2>Lessons in writing</h2><p>${esc(c.summary)} The outline is set and the lessons are being written.</p></div>`}
            </div>
            ${c.frameworks ? `<div style="margin-top:48px" data-reveal><p class="sx-eyebrow">Frameworks and sources referenced</p><div class="lx-frameworks">${c.frameworks.map((f) => `<span class="lx-chip">${esc(f)}</span>`).join('')}</div></div>` : ''}
          </div>
          <aside class="lx-side" data-reveal>
            ${c.audience ? `<h3>Who it's for</h3><ul>${c.audience.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}
            <button type="button" class="lx-tool" data-tool="notebook" style="justify-content:center">Your notebook <span data-nb-count></span></button>
            <h3>How it works</h3>
            <ul><li>Free and open: no sign-up to read</li>${c.lessons.some((l) => videoFor(c.slug, l.slug)) ? '<li>Watch a short video of each lesson, presented by AiVA</li>' : ''}<li>Listen to a two-minute TLDR of every lesson</li><li>Practice activities and a knowledge check in each lesson</li><li>Notebook and flashcards saved in this browser</li><li>Progress saved here, and on every device when you <a href="${root}account/">sign in</a></li>${certifiable ? `<li>A verifiable certificate when you finish</li>` : ''}</ul>
            ${first ? `<a class="sx-btn sx-btn-primary" href="${first}/">Start lesson 1 <span class="sx-arrow" aria-hidden="true">→</span></a>` : ''}
            ${order.length ? `<button type="button" class="sx-btn sx-btn-ghost" data-reset="${c.slug}" style="justify-content:center;cursor:pointer;font:inherit">Clear my progress</button>` : ''}
          </aside>
        </div>
      </section>`,
  });

  /* ------------------------------ lessons ------------------------------ */
  const ready = c.lessons.filter((l) => l.ready);
  c.lessons.forEach((l, i) => {
    if (!l.ready) return;
    const base = `content/${c.school}/${c.slug}/${l.slug}`;
    const body = read(`${base}.html`);
    const meta = json(`${base}.json`);
    const root = '../../../';
    const toc = [...body.matchAll(/<section class="lx-sec[^"]*" id="([^"]+)">\s*<h2>(?:<span class="lx-n">\d+<\/span>)?([^<]+)<\/h2>/g)].map((m) => [m[1], m[2]]);
    const ri = ready.indexOf(l), prev = ready[ri - 1], next = ready[ri + 1];
    const nextAll = c.lessons[i + 1];
    const rail = c.lessons.map((x, j) => x.ready
      ? `<li><a href="../${x.slug}/" data-course="${c.slug}" data-lesson="${x.slug}" data-q="${qCount(c, x)}"${x.slug === l.slug ? ' aria-current="page"' : ''}><span class="lx-rail-n"><span>${j + 1}</span></span><span>${esc(x.title)}</span></a></li>`
      : `<li><a aria-disabled="true" style="opacity:.45;pointer-events:none"><span class="lx-rail-n"><span>${j + 1}</span></span><span>${esc(x.title)}</span></a></li>`).join('');
    const bridges = existsSync(join(repo, `content/${c.school}/${c.slug}/bridges.json`)) ? json(`content/${c.school}/${c.slug}/bridges.json`) : {};
    const b = bridges[l.slug] || meta.bridge;
    const checks = meta.checks || [];
    const extras = existsSync(join(repo, `${base}.extras.json`)) ? json(`${base}.extras.json`) : {};
    const tldr = extras.tldr || [], acts = extras.activities || [];
    // each activity goes in right after the section it practices, in the order listed
    let lessonBody = body.replace(/\{\{ROOT\}\}/g, root);
    acts.forEach((a, k) => {
      const at = lessonBody.indexOf(`id="${a.after}"`);
      const end = at < 0 ? -1 : lessonBody.indexOf('</section>', at);
      const slot = `\n<div class="lx-act" data-act="${k}" id="activity-${k + 1}"><noscript><p>${esc(a.title)}: this activity needs JavaScript.</p></noscript></div>`;
      if (end < 0) { lessonBody += slot; return; }
      // after any activities already placed behind this section
      let pos = end + '</section>'.length;
      while (lessonBody.startsWith('\n<div class="lx-act"', pos)) pos = lessonBody.indexOf('</div>', pos) + '</div>'.length;
      lessonBody = lessonBody.slice(0, pos) + slot + lessonBody.slice(pos);
    });
    const secs = tldr.length ? Math.round(tldr.reduce((n, t) => n + t.text.split(/\s+/).length, 0) / 2.5) : 0;
    // the lesson video: the first thing on the page, in place of the printed title (its cover carries the title), with its
    // chapters and the transcript for anyone who would rather read. The title stays in the page for screen readers, search and print.
    const vid = videoFor(c.slug, l.slug);
    const vmin = vid ? Math.max(1, Math.round(vid.duration / 60)) : 0;
    const vtxt = vid && existsSync(join(repo, `content/video/published/${c.slug}/${l.slug}.txt`)) ? read(`content/video/published/${c.slug}/${l.slug}.txt`) : '';
    const transcript = vtxt.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)
      .map((b) => (!/[.?!"”:]$/.test(b) && b.length < 60 ? `<h3>${esc(b.replace(/\s*\(.*\)$/, ''))}</h3>` : `<p>${esc(b)}</p>`)).join('');
    const vchapters = vid ? [{ start: 0, title: 'Introduction' }, ...vid.chapters] : [];
    const video = vid ? `
          <div class="lx-lesson-top">
            <nav class="sx-crumbs" aria-label="Breadcrumb" style="padding:0"><ol><li><a href="${root}">Learning</a></li><li><a href="${root}${c.school}/">${esc(sch.name)}</a></li><li><a href="../">${esc(c.short || c.title)}</a></li><li aria-current="page">${esc(l.title)}</li></ol></nav>
            <h1 class="lx-title-covered" id="lx-title">${esc(l.title)}</h1>
            <section class="lx-video is-top" id="video" aria-label="Lesson video, ${vmin} minutes" data-lx-video data-key="${c.slug}/${l.slug}">
              ${videoFrame(vid, `${root}assets/learn/video/${c.slug}/${l.slug}.jpg`, `Play the lesson video: ${l.title} (${vmin} minutes)`)}
              <ol class="lx-video-chapters" aria-label="Chapters">${vchapters.map((ch) => `<li><button type="button" data-t="${ch.start}"><span>${clock(ch.start)}</span>${esc(ch.title)}</button></li>`).join('')}</ol>
              ${transcript ? `<details class="lx-video-tr"><summary>Read the transcript</summary><div class="lx-video-tr-body">${transcript}</div></details>` : ''}
            </section>
          </div>` : '';
    const ICON = {
      listen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
      notebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 3h12a2 2 0 0 1 2 2v16l-4-2-4 2-4-2-4 2V5a2 2 0 0 1 2-2z"/><path d="M9 8h6M9 12h6"/></svg>',
      flash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v10"/></svg>',
    };
    const tools = `<div class="lx-tools" role="toolbar" aria-label="Learning tools">
              ${tldr.length ? `<button type="button" class="lx-tool is-main" data-tool="listen">${ICON.listen}Listen to the TLDR <small>${Math.max(1, Math.round(secs / 60))} min</small></button>` : ''}
              <button type="button" class="lx-tool" data-tool="notebook">${ICON.notebook}Notebook <span data-nb-count></span></button>
              <button type="button" class="lx-tool" data-tool="flash">${ICON.flash}Flashcards</button>
              ${acts.length ? `<a class="lx-tool" href="#activity-1">Practice: ${acts.length} activit${acts.length > 1 ? 'ies' : 'y'}</a>` : ''}
            </div>`;
    page({
      path: `${c.url}${l.slug}/index.html`,
      title: `${l.title} — ${c.short || c.title} | AiVRIC Learning`,
      desc: l.summary,
      data: { course: c.slug, lesson: l.slug, title: l.title, checks: checks.map((q) => ({ answer: q.answer })), tldr, activities: acts },
      css: vid ? ['video'] : [], js: vid ? ['gate', 'video'] : [],
      crumbs: [['AiVRIC Learning', ''], [sch.name, `${c.school}/`], [c.title, c.url], [l.title, `${c.url}${l.slug}/`]],
      ld: [...(vid ? [{ '@type': 'VideoObject', name: `${l.title} (${c.short || c.title})`, description: l.summary, thumbnailUrl: `${SITE}assets/learn/video/${c.slug}/${l.slug}.jpg`, uploadDate: vid.published,
        duration: `PT${Math.floor(vid.duration / 60)}M${Math.round(vid.duration % 60)}S`, embedUrl: `${SITE}${c.url}${l.slug}/#video`, isAccessibleForFree: true, inLanguage: 'en' }] : []), { '@type': 'LearningResource', name: l.title, description: l.summary, url: `${SITE}${c.url}${l.slug}/`, isAccessibleForFree: true, timeRequired: `PT${l.minutes}M`, learningResourceType: 'Lesson', isPartOf: { '@type': 'Course', name: c.title, url: SITE + c.url }, provider: { '@type': 'Organization', name: 'AiVRIC', sameAs: 'https://aivric.com/' } }],
      body: `
      <div class="lx-progress" aria-hidden="true"><span></span></div>
      <div class="sx-wrap lx-lesson${vid ? ' has-video' : ''}">
        <nav class="lx-rail" aria-label="Course outline">
          <a class="lx-rail-course" href="../"><small>${esc(c.level)} · ${esc(c.short || c.title)}</small><b>${esc(c.title)}</b>
            <div class="lx-course-bar lx-rail-bar" data-course-bar="${c.slug}" data-total="${ready.length}"><span></span></div></a>
          <ol>${rail}</ol>
          ${toc.length ? `<div class="lx-toc"><p>On this page</p>${toc.map(([id, t]) => `<a href="#${id}">${esc(t.trim())}</a>`).join('')}<a href="#check">Knowledge check</a></div>` : ''}
        </nav>${video}
        <article class="lx-article"${vid ? ' aria-labelledby="lx-title"' : ''}>
          <header class="lx-article-head">${vid ? '' : `
            <nav class="sx-crumbs" aria-label="Breadcrumb" style="padding:0"><ol><li><a href="${root}">Learning</a></li><li><a href="${root}${c.school}/">${esc(sch.name)}</a></li><li><a href="../">${esc(c.short || c.title)}</a></li></ol></nav>`}
            <p class="sx-eyebrow"${vid ? '' : ' style="margin-top:22px"'}>Lesson ${i + 1} of ${c.lessons.length} · ${l.minutes} min</p>${vid ? '' : `
            <h1>${esc(l.title)}</h1>`}
            <p class="sx-lede">${esc(l.summary)}</p>
            ${tools}
            ${meta.objectives ? `<div class="lx-objectives"><p>By the end of this lesson you can</p><ul>${meta.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></div>` : ''}
          </header>
${lessonBody}
          ${checks.length ? `<section class="lx-check" id="check" aria-labelledby="lx-check-h">
            <div class="lx-check-head"><h2 id="lx-check-h">Knowledge check</h2><span class="lx-check-score" data-score>${checks.length} questions</span></div>
            ${checks.map((q, qi) => `<div class="lx-q">
              <p class="lx-q-t"><span>Q${qi + 1}</span>${esc(q.q)}</p>
              <div class="lx-opts">${q.options.map((o, oi) => `<button type="button" class="lx-opt"><span class="lx-opt-l">${'ABCD'[oi]}</span><span>${esc(o)}</span></button>`).join('')}</div>
              <p class="lx-why" data-why="${esc(q.why)}" aria-live="polite"></p>
            </div>`).join('\n            ')}
            <div class="lx-check-foot">
              <p>Answer every question to complete the lesson. Answers count toward the course certificate, and are saved to your account when you're <a href="${root}account/">signed in</a>.</p>
              <span>
                <button type="button" class="sx-btn sx-btn-ghost" data-retry style="cursor:pointer;font:inherit">Try again</button>
                <span class="lx-done" data-complete-msg hidden role="status">✓ Lesson complete</span>
                ${next ? `<a class="sx-btn sx-btn-primary" data-complete-next href="../${next.slug}/" hidden>Next lesson <span class="sx-arrow" aria-hidden="true">→</span></a>`
                  : `<a class="sx-btn sx-btn-primary" data-complete-next href="../" hidden>Finish the course <span class="sx-arrow" aria-hidden="true">→</span></a>`}
              </span>
            </div>
          </section>` : ''}
          ${b ? `<aside class="lx-bridge" aria-label="${esc(b.eyebrow || 'See it in AiVRIC Enterprise Vision')}">
            <div class="lx-bridge-copy">
              <p class="sx-eyebrow">${esc(b.eyebrow || 'See it in AiVRIC Enterprise Vision')}</p>
              <h3>${esc(b.title)}</h3>
              <p>${esc(b.text)}</p>
              <a class="sx-btn sx-btn-ghost" href="${b.link}${b.link.includes('?') ? '&' : '?'}utm_source=academy&utm_medium=web&utm_campaign=learning&utm_content=${c.slug}_${l.slug}">${esc(b.cta)} <span class="sx-arrow" aria-hidden="true">→</span></a>
            </div>
            ${b.still ? `<figure><img src="${root}assets/learn/stills/${b.still}.jpg" alt="${esc(b.alt)}" loading="lazy" decoding="async" width="1280" height="800" /><figcaption>Demo workspace · sample data</figcaption></figure>` : ''}
          </aside>` : ''}
          <nav class="lx-pager" aria-label="Lessons">
            ${prev ? `<a href="../${prev.slug}/"><small>← Previous</small><b>${esc(prev.title)}</b></a>` : `<a href="../"><small>← Course</small><b>${esc(c.title)}</b></a>`}
            ${next ? `<a class="is-next" href="../${next.slug}/"><small>Next lesson →</small><b>${esc(next.title)}</b></a>` : nextAll ? `<a class="is-next" href="../"><small>Coming next</small><b>${esc(nextAll.title)}</b></a>` : `<a class="is-next" href="../"><small>Course complete →</small><b>Back to the course</b></a>`}
          </nav>
        </article>
      </div>`,
    });
  });
}
/* ===================== learner accounts: account, certificate, answer keys ===================== */
{
  // what the account page needs to show progress and scores: every certifiable course, its lessons and answer keys
  const certifiable = COURSES.filter((c) => c.status === 'live' && c.lessons.length && c.lessons.every((l) => l.ready));
  const keys = Object.fromEntries(certifiable.map((c) => [c.slug, {
    title: c.title, url: c.url, pass: pass(c), summary: c.summary, hours: c.hours,
    lessons: c.lessons.map((l) => ({ slug: l.slug, title: l.title, key: (json(`content/${c.school}/${c.slug}/${l.slug}.json`).checks || []).map((q) => q.answer) })),
  }]));
  const acctData = { ...catalogData(), keys };

  page({
    path: 'account/index.html',
    title: 'Your profile — AiVRIC Learning',
    desc: 'Sign in to AiVRIC Learning: your profile, progress on every device, badges, and course certificates anyone can verify.', noindex: true,
    data: acctData,
    crumbs: [['AiVRIC Learning', ''], ['Your learning', 'account/']],
    body: `
      <section class="sx-hero" aria-labelledby="lx-h1" data-account-hero>
        <nav class="sx-crumbs sx-wrap" aria-label="Breadcrumb"><ol><li><a href="../">AiVRIC Learning</a></li><li><span aria-current="page">Your learning</span></li></ol></nav>
        <div class="sx-wrap">
          <div class="sx-hero-inner">
            <p class="sx-eyebrow" data-reveal>Learner account</p>
            <h1 class="sx-h1" id="lx-h1" data-reveal style="--d:.08s">Your learning</h1>
            <p class="sx-lede" data-reveal style="--d:.16s">Progress on every device, and a certificate for every course you finish.</p>
          </div>
        </div>
      </section>
      <div class="lx-acct lx-acct-host" data-account aria-live="polite"><p class="lx-acct-sub">Loading your account…</p>
        <noscript><p>Signing in needs JavaScript. Every lesson is still open to read.</p></noscript></div>`,
  });

  page({
    path: 'certificate/index.html',
    title: 'Certificate — AiVRIC Learning',
    desc: 'An AiVRIC Learning course certificate. Look it up by credential ID to confirm who earned it and when.',
    data: { keys: Object.fromEntries(Object.entries(keys).map(([k, v]) => [k, { title: v.title, url: v.url }])) },
    body: `
      <section class="sx-section lx-cert-page">
        <div class="sx-wrap">
          <div data-cert aria-live="polite"><p class="lx-acct-sub" style="text-align:center">Looking up the certificate…</p>
            <noscript><p>Showing a certificate needs JavaScript. You can also check the ID at <a href="../verify.html">academy.aivric.com/verify.html</a>.</p></noscript></div>
        </div>
      </section>`,
  });

  // public learner profiles: /u/?<username>
  page({
    path: 'u/index.html',
    title: 'Learner profile — AiVRIC Learning',
    desc: 'A learner’s certificates, badges and progress on AiVRIC Learning: free courses in governance, risk, compliance and AI assurance.',
    image: 'profile', data: { keys: Object.fromEntries(Object.entries(keys).map(([k, v]) => [k, { title: v.title, url: v.url, summary: v.summary, hours: v.hours }])) },
    body: `
      <div data-public-profile aria-live="polite"><div class="pf-wrap" style="padding:180px 0 120px;text-align:center;color:var(--sx-ink-3)">Loading profile…</div>
        <noscript><p style="padding:160px 20px;text-align:center">Profiles need JavaScript.</p></noscript></div>`,
  });

  // share landing pages: a designed social preview per certificate and badge, and an invitation to start
  const lite = Object.fromEntries(Object.entries(keys).map(([k, v]) => [k, { title: v.title, url: v.url, summary: v.summary, hours: v.hours }]));
  for (const c of certifiable) {
    const nq = c.lessons.reduce((n, l) => n + (json(`content/${c.school}/${c.slug}/${l.slug}.json`).checks || []).length, 0);
    page({
      path: `share/certificate/${c.slug}/index.html`,
      title: `${c.title} certificate — AiVRIC Learning`,
      desc: `Earned on AiVRIC Learning: ${c.summary} Free course, ${c.lessons.length} lessons, certificate anyone can verify.`,
      image: `cert-${c.slug}`, data: { share: { kind: 'certificate', course: c.slug, courseUrl: c.url }, keys: lite },
      body: shareBody({
        art: BADGES.svg({ id: 'cert', title: 'Certificate', tier: 'gold', icon: 'medal' }, { size: 220, uid: 'hero' }),
        eyebrow: 'AiVRIC Learning certificate', title: c.title, lede: c.lede || c.summary,
        facts: [`${c.lessons.length} lessons`, c.hours, `${nq} knowledge-check questions`, `${pass(c)}% to certify`, 'Free'],
        outcomes: c.outcomes || [], cta: [c.url, 'Start the course, free'],
      }),
    });
  }
  for (const b of BADGES.BADGES) {
    page({
      path: `share/badge/${b.id}/index.html`,
      title: `${b.title} badge — AiVRIC Learning`,
      desc: `${b.what} A ${BADGES.TIERS[b.tier].name.toLowerCase()} badge on AiVRIC Learning: free courses in governance, risk, compliance and AI assurance.`,
      image: `badge-${b.id}`, data: { share: { kind: 'badge', badge: b.id }, keys: lite },
      body: shareBody({
        art: BADGES.svg(b, { size: 220, uid: 'hero' }),
        eyebrow: `${BADGES.TIERS[b.tier].name} badge · +${b.xp} XP`, title: b.title, lede: `${b.what} ${b.how}`,
        facts: [`${BADGES.BADGES.length} badges to collect`, 'XP and levels', 'Learning streaks', 'Free courses', 'Verifiable certificates'],
        outcomes: [], cta: ['platform/', 'Start learning, free'],
      }),
    });
  }
  // the answer keys for the database, which scores certificates on the server (re-run after lessons change)
  const q = (v) => `'${String(v).replace(/'/g, "''")}'`;
  const slugs = certifiable.map((c) => q(c.slug)).join(', ');
  const sql = `-- GENERATED by tools/build.mjs from content/ — do not edit by hand.
-- Run in Supabase → SQL Editor after supabase/migrations/ (through 20261221_badges_and_labs.sql),
-- and again whenever lessons, their knowledge checks or the labs change.
BEGIN;

INSERT INTO public.learn_courses (course_slug, title, school, pass_pct, certifiable, updated_at) VALUES
${certifiable.map((c) => `  (${q(c.slug)}, ${q(c.title)}, ${q(c.school)}, ${pass(c)}, TRUE, NOW())`).join(',\n')}
ON CONFLICT (course_slug) DO UPDATE
  SET title = EXCLUDED.title, school = EXCLUDED.school, pass_pct = EXCLUDED.pass_pct, certifiable = TRUE, updated_at = NOW();

UPDATE public.learn_courses SET certifiable = FALSE, updated_at = NOW()
  WHERE course_slug NOT IN (${slugs});

DELETE FROM public.learn_lessons WHERE course_slug IN (${slugs});
DELETE FROM public.learn_lessons WHERE course_slug NOT IN (${slugs});

INSERT INTO public.learn_lessons (course_slug, lesson_slug, position, title, answer_key) VALUES
${certifiable.flatMap((c) => keys[c.slug].lessons.map((l, i) => `  (${q(c.slug)}, ${q(l.slug)}, ${i + 1}, ${q(l.title)}, '{${l.key.join(',')}}')`)).join(',\n')};
${LABS.length ? `
-- the labs, for lab results and lab badges; strong_pct is the score of a lab's top band
INSERT INTO public.learn_labs (lab_slug, title, strong_pct, updated_at) VALUES
${LABS.map((l) => `  (${q(l.slug)}, ${q(l.title)}, ${Math.max(...l.bands.map((b) => b.min))}, NOW())`).join(',\n')}
ON CONFLICT (lab_slug) DO UPDATE SET title = EXCLUDED.title, strong_pct = EXCLUDED.strong_pct, updated_at = NOW();

DELETE FROM public.learn_labs WHERE lab_slug NOT IN (${LABS.map((l) => q(l.slug)).join(', ')});
` : ''}
COMMIT;
`;
  mkdirSync(join(repo, 'supabase'), { recursive: true });
  writeFileSync(join(repo, 'supabase/learn-catalog.sql'), sql);
  console.log(`answer keys: ${certifiable.length} courses, ${Object.values(keys).reduce((n, k) => n + k.lessons.length, 0)} lessons -> supabase/learn-catalog.sql`);
}
if (ogMissing.size) console.warn(`WARNING: no social preview image for ${[...ogMissing].join(', ')}: those pages use default.jpg. Run node tools/og.mjs.`);
console.log(`built ${written} pages`);
