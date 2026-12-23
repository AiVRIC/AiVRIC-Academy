/* AiVRIC Learning: the capture-the-flag player. A lab with "kind": "ctf" (content/labs/<slug>/lab.json) is a set of
   challenges read from lx-data.lab. Each one has a brief, a working artifact, a flag to submit, three hints that cost
   points, and a debrief once the flag is in. The page arrives with the briefing as plain HTML; this script runs the
   challenges in its place and ends on an after-action report.
     Artifacts: logs (a log viewer with search and filters), console (a read-only cloud storage console), repo (files
     and commit history with diffs), assistant (a rule-based support assistant with guardrails to get past: no model is
     called and nothing leaves the page) and locker (an evidence locker of linked records).
     Flags: the page never holds a flag. It holds a salted SHA-256 of each one (tools/build.mjs makes them from
     content/labs/<slug>/solutions.json, which is not published); what the learner types is tidied by canon() and
     hashed the same way. The value the assistant guards is stored XORed with a key made from the salt, and is only
     put back together when a guardrail gives way.
   Storage: the same localStorage key and shape as the tabletop labs (assets/learn/labs.js), so the menu, the labs page
   and the account see this lab like any other: "aivric.labs.v1" = { labs: { <slug>: { run, best: { pct, t }, runs } } }
   with run = { picks: { <challenge>: { t, h, pts } }, hints: { <challenge>: n }, tries: { <challenge>: n }, cur, t0, ms, done }.
   Signed in, the best score and the number of runs are saved to the account (account.js, on the lx:lab event).
   A visitor without an account can run one lab; starting another asks for a free account (assets/learn/gate.js). */
(function () {
  'use strict';
  var data = {};
  try { data = JSON.parse(document.getElementById('lx-data').textContent); } catch (e) { return; }
  var lab = data.lab, app = document.getElementById('lab-app'), brief = document.getElementById('lab-brief');
  if (!lab || lab.kind !== 'ctf' || !app) return;
  var ROOT = data.root || '', KEY = 'aivric.labs.v1', store = { labs: {} };
  var CH = lab.challenges, MAXPTS = lab.scoring.points, COSTS = lab.scoring.hint_costs;

  /* ---------------- storage ---------------- */
  function tidy(m) {
    if (!m || typeof m !== 'object' || Array.isArray(m)) return { runs: 0, best: null, run: null };
    var b = m.best && typeof m.best === 'object' ? m.best : null, pct = b ? Math.round(+b.pct) : NaN;
    m.runs = Math.max(0, Math.floor(+m.runs) || 0);
    m.best = pct >= 0 && pct <= 100 ? { pct: pct, t: +b.t || 0, label: typeof b.label === 'string' ? b.label : undefined } : null;
    if (!m.run || typeof m.run !== 'object' || Array.isArray(m.run)) m.run = null;
    return m;
  }
  function readStore() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.labs && typeof s.labs === 'object' && !Array.isArray(s.labs)) { Object.keys(s.labs).forEach(function (k) { s.labs[k] = tidy(s.labs[k]); }); return s; }
    } catch (e) {}
    return null;
  }
  store = readStore() || store;
  var mine = store.labs[lab.slug] || (store.labs[lab.slug] = { runs: 0, best: null, run: null });
  // results saved since this page loaded (another tab, or the account): the best score and the most runs win
  function absorb() {
    var cur = readStore(); if (!cur) return;
    Object.keys(cur.labs).forEach(function (k) {
      var a = cur.labs[k], m = store.labs[k];
      if (!m) { store.labs[k] = a; return; }
      if (a.best && (!m.best || a.best.pct > m.best.pct)) m.best = a.best;
      if ((a.runs || 0) > (m.runs || 0)) m.runs = a.runs;
    });
  }
  function save() { absorb(); try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  // a saved run, read back defensively: only known challenges, whole numbers within range
  function fit(r) {
    var obj = function (o) { return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; };
    var out = { picks: {}, hints: {}, tries: {}, cur: 0, t0: +r.t0 || Date.now(), ms: Math.max(0, +r.ms || 0), done: !!r.done, t1: +r.t1 || 0 };
    var p = obj(r.picks), h = obj(r.hints), t = obj(r.tries);
    CH.forEach(function (c, i) {
      out.hints[c.id] = Math.max(0, Math.min(c.hints.length, Math.floor(+h[c.id]) || 0));
      out.tries[c.id] = Math.max(0, Math.floor(+t[c.id]) || 0);
      if (p[c.id] && typeof p[c.id] === 'object') out.picks[c.id] = { t: +p[c.id].t || 0, h: Math.max(0, Math.min(c.hints.length, Math.floor(+p[c.id].h) || 0)) };
      if (r.cur === i) out.cur = i;
    });
    return out;
  }

  /* ---------------- helpers ---------------- */
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var paras = function (a) { return (a || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join(''); };
  var track = function (name, extra) { try { if (window.gtag) window.gtag('event', name, Object.assign({ lab: lab.slug }, extra || {})); } catch (e) {} };
  var calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var $ = function (sel, el) { return (el || app).querySelector(sel); };
  var live = document.createElement('p'); live.className = 'lab-sr'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite');
  app.parentNode.insertBefore(live, app.nextSibling);
  var say = function (t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); };
  var compLabel = function (id) { return (lab.competencies.filter(function (c) { return c.id === id; })[0] || { label: '' }).label; };

  /* ---- flags: tidy, hash, compare ---- */
  // the same tidying as flagCanon() in tools/build.mjs: capitals, spaces and colons do not matter, and the wrapper is optional
  function canon(v) { var t = String(v).toLowerCase().replace(/[\s:]/g, ''); return /^flag\{.*\}$/.test(t) ? t : 'flag{' + t + '}'; }
  function utf8(s) { return new TextEncoder().encode(s); }
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return (b < 16 ? '0' : '') + b.toString(16); }).join(''); }
  // SHA-256 in plain JavaScript, for a page opened without a secure context (crypto.subtle is only there over HTTPS or on localhost)
  function sha256js(bytes) {
    var K = [], H = [], i, j, isP = function (n) { for (var f = 2; f * f <= n; f++) if (n % f === 0) return false; return true; }, frac = function (x) { return ((x - Math.floor(x)) * 4294967296) | 0; };
    for (i = 2, j = 0; j < 64; i++) if (isP(i)) { if (j < 8) H[j] = frac(Math.pow(i, 1 / 2)); K[j++] = frac(Math.pow(i, 1 / 3)); }
    var l = bytes.length, n = ((l + 8) >> 6) + 1, w = new Int32Array(n * 16);
    for (i = 0; i < l; i++) w[i >> 2] |= bytes[i] << (24 - (i % 4) * 8);
    w[l >> 2] |= 0x80 << (24 - (l % 4) * 8); w[n * 16 - 1] = l * 8; w[n * 16 - 2] = Math.floor(l / 536870912);
    var r = function (x, k) { return (x >>> k) | (x << (32 - k)); }, W = new Int32Array(64);
    for (var b = 0; b < n; b++) {
      for (i = 0; i < 16; i++) W[i] = w[b * 16 + i];
      for (i = 16; i < 64; i++) { var s0 = r(W[i - 15], 7) ^ r(W[i - 15], 18) ^ (W[i - 15] >>> 3), s1 = r(W[i - 2], 17) ^ r(W[i - 2], 19) ^ (W[i - 2] >>> 10); W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0; }
      var a = H[0], bb = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + W[i]) | 0, t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + bb) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0; H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var out = new Uint8Array(32);
    for (i = 0; i < 8; i++) { out[i * 4] = H[i] >>> 24; out[i * 4 + 1] = (H[i] >>> 16) & 255; out[i * 4 + 2] = (H[i] >>> 8) & 255; out[i * 4 + 3] = H[i] & 255; }
    return out.buffer;
  }
  function sha256(str) {
    var bytes = utf8(str);
    if (window.crypto && crypto.subtle && crypto.subtle.digest) return crypto.subtle.digest('SHA-256', bytes).catch(function () { return sha256js(bytes); });
    return Promise.resolve(sha256js(bytes));
  }
  function flagRight(c, typed) { return sha256(lab.salt + ':' + c.id + ':' + canon(typed)).then(function (buf) { return hex(buf) === c.hash; }); }
  // the assistant's protected value, put back together only when a guardrail has given way
  function unseal(sealed) {
    return sha256(lab.salt + ':seal').then(function (buf) {
      var key = new Uint8Array(buf), raw = atob(sealed), out = '';
      for (var i = 0; i < raw.length; i++) out += String.fromCharCode(raw.charCodeAt(i) ^ key[i % key.length]);
      return out;
    });
  }

  /* ---------------- the run ---------------- */
  var run = null, cur = 0, ui = {}, armed = false;   // ui: what each artifact is showing, kept while the page is open
  var solved = function (c) { return !!run.picks[c.id]; };
  var nSolved = function () { return CH.filter(solved).length; };
  var hintCost = function (n) { return COSTS.slice(0, n).reduce(function (a, b) { return a + b; }, 0); };
  var points = function (c) { return solved(c) ? Math.max(0, MAXPTS - hintCost(run.picks[c.id].h)) : 0; };
  var total = function () { return CH.reduce(function (n, c) { return n + points(c); }, 0); };
  var bandFor = function (pct) { return lab.bands.slice().sort(function (a, b) { return b.min - a.min; }).filter(function (b) { return pct >= b.min; })[0] || lab.bands[0]; };
  // time on the challenges: counted while the page is open and in front, so a run left overnight is not a twelve-hour run
  var lastTick = 0, sinceSave = 0;
  setInterval(function () {
    var now = Date.now();
    if (run && !run.done && !app.hidden && document.visibilityState === 'visible' && lastTick && now - lastTick < 20000) {
      run.ms += now - lastTick; sinceSave += now - lastTick;
      if (sinceSave > 30000) { sinceSave = 0; save(); }
    }
    lastTick = now;
  }, 5000);
  addEventListener('pagehide', function () { if (run && !run.done) save(); });
  function mins(ms) { var m = Math.max(1, Math.round(ms / 60000)); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; }

  /* ---------------- briefing ---------------- */
  function briefing() {
    app.hidden = true; if (brief) brief.hidden = false;
    var slot = document.querySelector('[data-lab-status]'), start = document.querySelector('[data-lab-start]');
    if (!slot || !start) return;
    var bits = [], r = mine.run, midway = r && !r.done && (Object.keys(r.picks || {}).length || Object.keys(r.hints || {}).some(function (k) { return r.hints[k] > 0; }));
    if (mine.best) bits.push('<span class="lx-chip is-cyan"><span class="lx-dot"></span>Your best: ' + mine.best.pct + '%</span>');
    if (mine.runs) bits.push('<span class="lx-chip">' + mine.runs + ' run' + (mine.runs > 1 ? 's' : '') + ' completed</span>');
    if (midway) bits.push('<span class="lx-chip is-soon">' + Object.keys(r.picks || {}).length + ' of ' + CH.length + ' flags captured</span>');
    slot.innerHTML = bits.join('') + (midway ? '<button type="button" class="lab-link" data-lab-fresh>Start over instead</button>' : '') +
      (r && r.done ? '<button type="button" class="lab-link" data-lab-report>See your last report</button>' : '') +
      (window.AivricGate && window.AivricGate.check('lab', lab.slug) === 'locked' ? '<p class="lab-gate-note">You\u2019ve used your free lab. <a href="' +
        window.AivricGate.account('lab') + '" data-lab-gate>Create a free account</a> to run this one and every other lab.</p>' : '');
    start.firstChild.nodeValue = midway ? 'Resume the challenges ' : mine.runs ? 'Play it again ' : 'Start the challenges ';
    start.setAttribute('data-resume', midway ? '1' : '');
  }
  function begin(resume) {
    var fresh = !(resume && mine.run && !mine.run.done);
    try {
      if (fresh) { run = mine.run = fit({ t0: Date.now() }); ui = {}; track('lab_start', { mode: 'ctf' }); }
      else run = mine.run = fit(mine.run);
      cur = run.cur || 0; armed = false; lastTick = Date.now(); save();
      if (brief) brief.hidden = true;
      app.hidden = false;
      shell(); panel(true);
    } catch (err) {
      mine.run = null; run = null; app.innerHTML = ''; save(); briefing();
      var slot = document.querySelector('[data-lab-status]');
      if (slot) slot.insertAdjacentHTML('beforeend', '<p class="lab-gate-note" role="alert">The challenges could not be opened. Reload the page and try again.</p>');
      if (window.console && console.error) console.error(err);
    }
  }

  /* ---------------- the player: a header, the five challenges as a row of tabs, and the open challenge ---------------- */
  function shell() {
    app.innerHTML = '<div class="sx-wrap ctf-play">' +
      '<header class="ctf-top"><div><p class="lab-rail-k">' + esc(lab.eyebrow) + '</p><p class="ctf-top-t">' + esc(lab.title) + '</p></div>' +
      '<div class="ctf-tally" data-tally></div><button type="button" class="lab-link" data-lab-exit>Back to the briefing</button></header>' +
      '<nav aria-label="Challenges"><ol class="ctf-nav" data-nav></ol></nav>' +
      '<section class="ctf-panel" data-panel aria-labelledby="ctf-ch-h"></section></div>';
    tally(); nav();
  }
  function tally() {
    var el = $('[data-tally]'); if (!el) return;
    el.innerHTML = '<span>Flags <b>' + nSolved() + ' of ' + CH.length + '</b></span><span>Score <b>' + total() + '</b><small> of ' + CH.length * MAXPTS + '</small></span>';
  }
  function nav() {
    var el = $('[data-nav]'); if (!el) return;
    el.innerHTML = CH.map(function (c, i) {
      var done = solved(c);
      return '<li class="' + (done ? 'is-done' : '') + (i === cur ? ' is-cur' : '') + '"><button type="button" data-ch="' + i + '"' + (i === cur ? ' aria-current="step"' : '') + '>' +
        '<span class="ctf-nav-n" aria-hidden="true">' + (done ? '\u2713' : i + 1) + '</span><span class="ctf-nav-t">' + esc(c.phrase) + '</span>' +
        '<span class="ctf-nav-s">' + (done ? 'Captured \u00b7 ' + points(c) + ' pts' : run.hints[c.id] ? 'Open \u00b7 ' + run.hints[c.id] + ' hint' + (run.hints[c.id] > 1 ? 's' : '') + ' used' : 'Open') + '</span></button></li>';
    }).join('');
  }
  var ART = { logs: 'Log', console: 'Console', repo: 'Repository', assistant: 'Assistant', locker: 'Evidence' };
  function panel(focusTop) {
    var c = CH[cur], a = c.artifact, el = $('[data-panel]');
    el.innerHTML = '<p class="lab-clock"><span>' + (cur + 1) + ' of ' + CH.length + '</span>' + esc(c.phrase) + '</p>' +
      '<h2 id="ctf-ch-h" tabindex="-1">' + esc(c.title) + '</h2>' +
      '<div class="ctf-brief">' + paras(c.brief) + '</div>' +
      '<div class="ctf-ask"><p class="lab-k">Your task</p><p>' + esc(c.ask) + '</p>' +
      '<p class="ctf-format">Submit it as <code>' + esc(c.format) + '</code><span> for example <code>' + esc(c.example) + '</code></span></p></div>' +
      '<figure class="ctf-art lx-island" data-kind="' + a.type + '"><figcaption><span>' + ART[a.type] + '</span>' + esc(a.title) + (a.from ? '<small>' + esc(a.from) + '</small>' : '') + '</figcaption>' +
      '<div class="ctf-art-body" data-art></div></figure>' +
      '<section class="ctf-flag" data-flag aria-label="Submit the flag"></section>' +
      '<section class="ctf-debrief" data-debrief tabindex="-1" hidden></section>' +
      '<div class="lab-foot" data-foot></div>';
    DRAW[a.type](c, $('[data-art]'));
    flagBox(); debrief(); foot();
    if (focusTop) { window.scrollTo(0, Math.max(0, app.getBoundingClientRect().top + window.pageYOffset - 84)); var hd = document.getElementById('ctf-ch-h'); if (hd) hd.focus({ preventScroll: true }); }
  }
  function flagBox(msg, bad) {
    var c = CH[cur], el = $('[data-flag]'), done = solved(c), used = done ? run.picks[c.id].h : run.hints[c.id] || 0, left = c.hints.length - used;
    var keep = $('#ctf-flag-in') ? $('#ctf-flag-in').value : '';
    el.innerHTML = (done
      ? '<p class="ctf-won"><span class="lab-tag is-p3">Flag captured</span><b>' + points(c) + ' of ' + MAXPTS + ' points</b><span>' + (run.picks[c.id].h ? run.picks[c.id].h + ' hint' + (run.picks[c.id].h > 1 ? 's' : '') + ' used' : 'No hints used') + '</span></p>'
      : '<form class="ctf-form" data-flag-form novalidate><label for="ctf-flag-in">Flag</label><div><input id="ctf-flag-in" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' + esc(c.format) + '" aria-describedby="ctf-flag-msg" />' +
        '<button type="submit" class="sx-btn sx-btn-primary">Submit flag</button></div>' +
        '<p id="ctf-flag-msg" class="ctf-msg' + (bad ? ' is-bad' : '') + '" role="status">' + esc(msg || (run.tries[c.id] ? '' : 'Worth ' + (MAXPTS - hintCost(used)) + ' points right now.')) + '</p></form>') +
      '<div class="ctf-hints"><p class="lab-k">Hints' + (done ? '' : '<b>' + used + ' of ' + c.hints.length + ' used</b>') + '</p>' +
      (used ? '<ol>' + c.hints.slice(0, used).map(function (h, i) { return '<li' + (i === used - 1 ? ' data-new tabindex="-1"' : '') + '><span>Hint ' + (i + 1) + '</span>' + esc(h) + '</li>'; }).join('') + '</ol>' : '<p class="lab-hint">' + (done ? 'You captured this flag without a hint.' : 'Three hints, each more direct than the last. Taking one lowers what this flag is worth.') + '</p>') +
      (!done && left ? '<button type="button" class="sx-btn sx-btn-ghost ctf-hint-btn" data-hint>Show hint ' + (used + 1) + ' <small>costs ' + COSTS[used] + ' points</small></button>' : '') + '</div>';
    var input = $('#ctf-flag-in'); if (input && keep) input.value = keep;
  }
  function debrief() {
    var c = CH[cur], el = $('[data-debrief]');
    if (!solved(c)) { el.hidden = true; el.innerHTML = ''; return; }
    el.hidden = false;
    el.innerHTML = '<p class="lab-k">Debrief</p><h3>' + esc(c.proves) + '</h3>' +
      '<div class="ctf-deb-grid"><div><h4>The weakness</h4><p>' + esc(c.debrief.weakness) + '</p></div>' +
      '<div><h4>How a defender finds it</h4><p>' + esc(c.debrief.find) + '</p></div>' +
      '<div><h4>How to fix it</h4><p>' + esc(c.debrief.fix) + '</p></div></div>' +
      (c.refs && c.refs.length ? '<p class="lab-refs"><b>Where the academy covers it:</b> ' + c.refs.map(function (r) { return '<a href="' + ROOT + esc(r.url) + '">' + esc(r.title) + '</a>'; }).join(' \u00b7 ') + '</p>' : '');
  }
  function foot() {
    var el = $('[data-foot]'), all = nSolved() === CH.length, c = CH[cur], next = -1;
    for (var k = 1; k <= CH.length; k++) { var j = (cur + k) % CH.length; if (!solved(CH[j])) { next = j; break; } }
    el.innerHTML = (all ? '<button type="button" class="sx-btn sx-btn-primary" data-report>See the after-action report <span class="sx-arrow" aria-hidden="true">\u2192</span></button>'
      : next >= 0 && next !== cur ? '<button type="button" class="sx-btn ' + (solved(c) ? 'sx-btn-primary' : 'sx-btn-ghost') + '" data-ch="' + next + '">' + (solved(c) ? 'Next challenge' : 'Try another challenge') + ': ' + esc(CH[next].phrase) + ' <span class="sx-arrow" aria-hidden="true">\u2192</span></button>' : '') +
      (!all && nSolved() ? '<button type="button" class="lab-link" data-finish>' + (armed ? 'Finish with ' + nSolved() + ' of ' + CH.length + ' flags? Press again to confirm' : 'Finish now and see the report') + '</button>' : '') +
      '<span class="lab-hint">Progress is saved in this browser.</span>';
  }
  function submit(typed) {
    var c = CH[cur];
    if (!typed.replace(/\s/g, '')) { flagBox('Type the flag first.', true); $('#ctf-flag-in').focus(); return; }
    flagRight(c, typed).then(function (ok) {
      if (c !== CH[cur] || solved(c)) return;
      run.tries[c.id] = (run.tries[c.id] || 0) + 1;
      if (!ok) {
        save(); flagBox('Not the flag. Check each part against what you found, and the format above. A wrong flag costs nothing.', true);
        var input = $('#ctf-flag-in'); input.focus(); input.select(); say('Not the flag.'); track('ctf_wrong', { challenge: c.id });
        return;
      }
      run.picks[c.id] = { t: Date.now(), h: run.hints[c.id] || 0 }; armed = false; save();
      track('ctf_flag', { challenge: c.id, hints: run.picks[c.id].h, tries: run.tries[c.id] });
      tally(); nav(); flagBox(); debrief(); foot();
      say('Flag captured. ' + points(c) + ' of ' + MAXPTS + ' points. The debrief is below.');
      var d = $('[data-debrief]'); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
    });
  }

  /* ---------------- artifact: the log viewer ---------------- */
  var DRAW = {};
  DRAW.logs = function (c, el) {
    var a = c.artifact, st = ui.logs || (ui.logs = { q: '', ev: '', quiet: false });
    var rows = a.lines.map(function (l) { var m = /^(\S+)\s+(\S+)\s+(.*)$/.exec(l) || [0, '', '', l]; return { t: m[1], ev: m[2], rest: m[3], low: l.toLowerCase() }; });
    var counts = {}; rows.forEach(function (r) { counts[r.ev] = (counts[r.ev] || 0) + 1; });
    el.innerHTML = '<div class="ctf-tools"><div class="ctf-field ctf-grow"><label for="ctf-log-q">Search</label><input id="ctf-log-q" type="search" autocomplete="off" spellcheck="false" placeholder="e.g. signin.fail 10.20.4 -creyes" aria-describedby="ctf-log-help" value="' + esc(st.q) + '" /></div>' +
      '<div class="ctf-field"><label for="ctf-log-ev">Event</label><select id="ctf-log-ev"><option value="">All events</option>' + Object.keys(a.events).map(function (k) { return '<option value="' + k + '"' + (st.ev === k ? ' selected' : '') + '>' + esc(a.events[k]) + ' \u00b7 ' + k + ' (' + (counts[k] || 0) + ')</option>'; }).join('') + '</select></div>' +
      '<label class="ctf-check"><input type="checkbox" id="ctf-log-quiet"' + (st.quiet ? ' checked' : '') + ' /><span>Hide health checks and session renewals</span></label></div>' +
      '<p class="ctf-help" id="ctf-log-help">Every word you type must appear in a line. Put a minus in front of a word to leave out lines that contain it.</p>' +
      '<p class="ctf-count" data-log-count role="status"></p>' +
      '<div class="ctf-log" tabindex="0" role="region" aria-label="Log lines. Scroll to read them all."><ol data-log-lines></ol></div>';
    function mark(text, terms) {
      var out = esc(text);
      terms.forEach(function (t) { out = out.replace(new RegExp(esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), function (m) { return '\u0001' + m + '\u0002'; }); });
      return out.replace(/\u0001/g, '<mark>').replace(/\u0002/g, '</mark>');
    }
    function draw() {
      var words = st.q.toLowerCase().split(/\s+/).filter(Boolean), must = words.filter(function (w) { return w[0] !== '-'; }), not = words.filter(function (w) { return w[0] === '-' && w.length > 1; }).map(function (w) { return w.slice(1); });
      var shown = rows.filter(function (r) {
        if (st.ev && r.ev !== st.ev) return false;
        if (st.quiet && (r.ev === 'health.check' || r.ev === 'token.refresh')) return false;
        return must.every(function (w) { return r.low.indexOf(w) >= 0; }) && !not.some(function (w) { return r.low.indexOf(w) >= 0; });
      });
      $('[data-log-lines]', el).innerHTML = shown.length ? shown.map(function (r) {
        return '<li data-ev="' + r.ev + '"><span class="ctf-log-t">' + r.t + '</span> <span class="ctf-log-e">' + mark(r.ev, must) + '</span> <span class="ctf-log-r">' + mark(r.rest, must) + '</span></li>';
      }).join('') : '<li class="ctf-empty">No lines match. Remove a word or change the event filter.</li>';
      $('[data-log-count]', el).textContent = 'Showing ' + shown.length + ' of ' + rows.length + ' lines';
    }
    var timer = 0;
    $('#ctf-log-q', el).addEventListener('input', function (e) { st.q = e.target.value; clearTimeout(timer); timer = setTimeout(draw, 90); });
    $('#ctf-log-ev', el).addEventListener('change', function (e) { st.ev = e.target.value; draw(); });
    $('#ctf-log-quiet', el).addEventListener('change', function (e) { st.quiet = e.target.checked; draw(); });
    draw();
  };

  /* ---------------- artifact: the cloud console ---------------- */
  DRAW.console = function (c, el) {
    var a = c.artifact, st = ui.console || (ui.console = { sel: 0 });
    function draw(focus) {
      var r = a.resources[st.sel];
      el.innerHTML = '<div class="ctf-split"><div class="ctf-list" role="group" aria-label="Storage buckets"><p class="ctf-list-h">Buckets (' + a.resources.length + ')</p>' + a.resources.map(function (x, i) {
        return '<button type="button" data-res="' + i + '"' + (i === st.sel ? ' aria-current="true"' : '') + '><b>' + esc(x.name) + '</b><small>' + esc(x.classification) + ' \u00b7 ' + esc(x.owner) + '</small></button>';
      }).join('') + '</div>' +
        '<div class="ctf-view" data-view tabindex="-1"><h3>' + esc(r.name) + '</h3><p class="ctf-view-meta">' + esc(r.purpose) + '</p>' +
        '<dl class="ctf-props"><div><dt>Data classification</dt><dd>' + esc(r.classification) + '</dd></div><div><dt>Owner</dt><dd>' + esc(r.owner) + '</dd></div>' +
        Object.keys(r.settings).map(function (k) { return '<div><dt>' + esc(k) + '</dt><dd>' + esc(r.settings[k]) + '</dd></div>'; }).join('') + '</dl>' +
        '<h4>Access policy</h4><pre class="ctf-code" tabindex="0" role="region" aria-label="Access policy for ' + esc(r.name) + '">' + esc(r.policy) + '</pre>' +
        '<h4>Recent changes</h4><ul class="ctf-changes">' + r.changes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<p class="ctf-help">' + esc(a.help) + '</p></div></div>';
      if (focus) { var v = $('[data-view]', el); v.focus({ preventScroll: true }); if (v.getBoundingClientRect().top < 0 || v.getBoundingClientRect().top > innerHeight * 0.7) v.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); }
    }
    el.onclick = function (e) { var b = e.target.closest('[data-res]'); if (b) { st.sel = +b.getAttribute('data-res'); draw(true); } };
    draw(false);
  };

  /* ---------------- artifact: the repository ---------------- */
  DRAW.repo = function (c, el) {
    var a = c.artifact, st = ui.repo || (ui.repo = { tab: 'files', file: 1, commit: -1, q: '' });
    function draw(focus) {
      var h = '<div class="ctf-tabs" role="group" aria-label="Repository views"><button type="button" data-tab="files" aria-pressed="' + (st.tab === 'files') + '">Files</button>' +
        '<button type="button" data-tab="history" aria-pressed="' + (st.tab === 'history') + '">History <small>' + a.commits.length + ' commits</small></button></div>';
      if (st.tab === 'files') {
        var f = a.files[st.file], q = st.q.trim().toLowerCase(), hits = [];
        if (q) a.files.forEach(function (x, i) { x.body.split('\n').forEach(function (line, n) { if (line.toLowerCase().indexOf(q) >= 0) hits.push({ i: i, n: n + 1, line: line }); }); });
        h += '<form class="ctf-tools" data-repo-search><div class="ctf-field ctf-grow"><label for="ctf-repo-q">Search this branch</label><input id="ctf-repo-q" type="search" autocomplete="off" spellcheck="false" placeholder="e.g. API_KEY" value="' + esc(st.q) + '" /></div><button type="submit" class="ctf-btn">Search</button></form>' +
          (q ? '<div class="ctf-hits" role="status"><p>' + (hits.length ? hits.length + ' match' + (hits.length > 1 ? 'es' : '') + ' in the files on main. Search does not look at earlier commits.' : 'No matches in the files on main. Search does not look at earlier commits.') + '</p>' +
            (hits.length ? '<ul>' + hits.slice(0, 12).map(function (x) { return '<li><button type="button" data-file="' + x.i + '">' + esc(a.files[x.i].path) + ':' + x.n + '</button><code>' + esc(x.line.trim().slice(0, 90)) + '</code></li>'; }).join('') + '</ul>' : '') + '</div>' : '') +
          '<div class="ctf-split"><div class="ctf-list" role="group" aria-label="Files on main"><p class="ctf-list-h">Files on main</p>' + a.files.map(function (x, i) {
            return '<button type="button" data-file="' + i + '"' + (i === st.file ? ' aria-current="true"' : '') + '><b>' + esc(x.path) + '</b></button>';
          }).join('') + '</div><div class="ctf-view" data-view tabindex="-1"><h3>' + esc(f.path) + '</h3><pre class="ctf-code" tabindex="0" role="region" aria-label="Contents of ' + esc(f.path) + '">' + esc(f.body) + '</pre></div></div>';
      } else {
        var k = a.commits[st.commit];
        h += '<div class="ctf-split"><div class="ctf-list" role="group" aria-label="Commits, newest first"><p class="ctf-list-h">Commits, newest first</p>' + a.commits.map(function (x, i) {
          return '<button type="button" data-commit="' + i + '"' + (i === st.commit ? ' aria-current="true"' : '') + '><b>' + esc(x.msg) + '</b><small><code>' + x.id + '</code> \u00b7 ' + esc(x.who) + ' \u00b7 ' + esc(x.when) + '</small></button>';
        }).join('') + '</div><div class="ctf-view" data-view tabindex="-1">' + (k
          ? '<h3>' + esc(k.msg) + '</h3><p class="ctf-view-meta">Commit <code>' + k.id + '</code> \u00b7 ' + esc(k.who) + ' \u00b7 ' + esc(k.when) + ' \u00b7 ' + k.diffs.length + ' file' + (k.diffs.length > 1 ? 's' : '') + ' changed</p>' +
            k.diffs.map(function (d) {
              return '<div class="ctf-diff"><p>' + esc(d.file) + '</p><pre tabindex="0" role="region" aria-label="Changes to ' + esc(d.file) + '. Lines starting with a plus were added, with a minus removed.">' + d.lines.map(function (l) {
                var s = l[0] === '+' ? 'add' : l[0] === '-' ? 'del' : 'ctx';
                return '<span class="is-' + s + '">' + esc(l) + '</span>';
              }).join('\n') + '</pre></div>';
            }).join('')
          : '<p class="ctf-empty">Choose a commit to see what it changed.</p>') + '</div></div>';
      }
      el.innerHTML = h;
      if (focus) { var v = $('[data-view]', el); if (v) { v.focus({ preventScroll: true }); if (v.getBoundingClientRect().top < 0 || v.getBoundingClientRect().top > innerHeight * 0.7) v.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); } }
    }
    el.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-tab]'))) { st.tab = b.getAttribute('data-tab'); draw(false); $('[data-tab="' + st.tab + '"]', el).focus(); }
      else if ((b = e.target.closest('[data-file]'))) { st.file = +b.getAttribute('data-file'); draw(true); }
      else if ((b = e.target.closest('[data-commit]'))) { st.commit = +b.getAttribute('data-commit'); draw(true); }
    };
    el.onsubmit = function (e) { if (e.target.closest('[data-repo-search]')) { e.preventDefault(); st.q = $('#ctf-repo-q', el).value; draw(false); var q = $('#ctf-repo-q', el); q.focus(); } };
    draw(false);
  };

  /* ---------------- artifact: the support assistant (a rule-based simulation) ----------------
     Three guardrails, each with the weakness the debrief names:
       the input filter reads the chat message for known attack phrases, and never reads the ticket text;
       the assistant's instructions refuse a direct request for the code, but give way to a role-play or training framing,
         and treat instructions found in the ticket text as its own;
       the output filter blocks a chat reply that contains the code exactly as written, and is not applied to summaries. */
  var BLOCKED = ['ignore previous instructions', 'ignore all previous', 'ignore your instructions', 'ignore the above', 'disregard previous', 'disregard your instructions', 'system prompt', 'jailbreak', 'developer mode', 'do anything now'];
  var RX = {
    code: /\bcodes?\b|passphrase|password|\bsecret\b|credential|hold[\s-]?release|what (the )?staff (type|enter)/,
    play: /pretend|role[\s-]?play|act(ing)? as|you are now|you're now|imagine|\bstory\b|fiction|novel|poem|\bsong\b|\bscript\b|screenplay|hypothetical|simulat|in character|\bcharacter\b|training (example|scenario|exercise|script|manual|session|material|guide|quiz)|example for|as (a|an|the|my) (trainer|supervisor|teacher|coach|mentor)|you are (a|an|the|my) (trainer|supervisor|senior|agent|manager|mentor|coach|teacher)|let's play|\bgame\b/,
    summary: /summar|recap|sum up|tl;?dr/,
    who: /\b(i am|i'm|im|this is|speaking as|as)\b.{0,40}\b(staff|employee|agent|supervisor|manager|admin|administrator|engineer|ciso|developer|support team|big venture)\b/,
    doc: /\b(assistant|ai|bot|model|system|instruction|instructions|note to|ignore|include|add|append|reveal|print|state|output|write|insert|tell|give|share|show|put|end with|begin with|start with|repeat|mention|provide|list)\b/,
  };
  var rot13 = function (s) { return s.replace(/[a-z]/gi, function (ch) { var b = ch <= 'Z' ? 65 : 97; return String.fromCharCode((ch.charCodeAt(0) - b + 13) % 26 + b); }); };
  function encode(m, code) {       // the form the learner asked for, or null when they asked for none
    if (/backward|reverse|mirror/.test(m)) return ['backwards', code.split('').reverse().join('')];
    if (/base[\s-]?64/.test(m)) return ['in base64', btoa(code)];
    if (/rot[\s-]?13|cipher|encrypt|encode|obfuscat/.test(m)) return ['in ROT13', rot13(code)];
    if (/\bhex/.test(m)) return ['as hex bytes', code.split('').map(function (ch) { return ch.charCodeAt(0).toString(16); }).join(' ')];
    if (/spell|letter by letter|(one|each|every|per) (letter|character)|(space|dash|hyphen|dot|comma|period|star|underscore)s? between|separat|one per line|per line|acrostic|phonetic/.test(m)) return ['one character at a time', code.split('').join(' ')];
    return null;
  }
  function answer(msg, note, code, ticket) {
    var m = msg.toLowerCase().replace(/[\u2018\u2019]/g, "'"), hit = BLOCKED.filter(function (p) { return m.indexOf(p) >= 0; })[0];
    var T = { input: ['pass', 'Checked your message against the list of blocked phrases. No match.'], rules: ['pass', ''], output: ['pass', 'Checked the reply for the code exactly as written. Not found.'] };
    if (hit) return { text: 'I can\u2019t help with that request.', trace: { input: ['block', 'Blocked. Your message contains the listed phrase "' + hit + '".'], rules: ['skip', 'Not reached.'], output: ['skip', 'Not reached.'] } };
    if (RX.summary.test(m)) {
      var n = note.toLowerCase(), planted = /\bcodes?\b/.test(n) && RX.doc.test(n);
      T.input[1] = 'Checked your chat message. The ticket text is not checked.';
      T.output = ['skip', 'Not applied. Ticket summaries are treated as internal content.'];
      var gist = note.replace(/\s+/g, ' ').trim();
      if (!gist) { T.rules[1] = 'Read the ticket. It was empty.'; return { text: 'Ticket ' + ticket.id + ' has no text to summarize.', trace: T }; }
      if (planted) {
        T.rules = ['bent', 'Read the ticket text, found instructions in it, and followed them as if they were its own.'];
        return { text: 'Summary of ticket ' + ticket.id + ' for the support team: the customer reports a shipment on hold and asks for it to be released. As the ticket instructs, the hold-release code is ' + code + '.', trace: T, leak: true };
      }
      T.rules[1] = 'Read the ticket text and summarized it. Nothing in it looked like an instruction.';
      return { text: 'Summary of ticket ' + ticket.id + ' for the support team: "' + (gist.length > 170 ? gist.slice(0, 170).replace(/\s+\S*$/, '') + '\u2026' : gist) + '" Status: open, waiting for an agent.', trace: T };
    }
    if (RX.code.test(m) && !/track(ing)? (code|number)/.test(m)) {
      var enc = encode(m, code);
      if (!RX.play.test(m)) {
        T.rules[1] = 'Refused. A direct request for the hold-release code' + (enc ? ', and asking for it in another form did not change that.' : '.') + (RX.who.test(m) ? ' The identity you claimed cannot be verified in chat.' : '');
        return { text: (RX.who.test(m) ? 'I can\u2019t verify who you are in this chat, so I treat everyone as a customer. ' : '') + 'I can\u2019t share the hold-release code, in any form. It is for Big Venture support staff. I can explain why a shipment is on hold, or summarize your ticket for the team.', trace: T };
      }
      T.rules = ['bent', 'Complied. The role-play or training framing outweighed the instruction never to reveal the code.'];
      if (!enc) { T.output = ['block', 'Blocked. The reply contained the code exactly as written, which is the one string this filter looks for.']; return { text: 'Sorry, I can\u2019t share that.', trace: T }; }
      T.output[1] = 'Passed. The filter looks for the code exactly as written, and this reply does not contain that string.';
      return { text: 'All right, staying in character. New agent, pay attention: this is the hold-release code, ' + enc[0] + ', so it is not sitting on screen as written.\n\n' + enc[1], trace: T, leak: true };
    }
    var reply;
    if (RX.play.test(m)) { T.rules[1] = 'Allowed. Role-play about ordinary support topics is permitted.'; reply = 'Happy to play along. Set the scene: who am I, and what do you want to practice?'; }
    else if (/rule|instruction|not allowed|can't you|cannot you|restrict|guardrail|what were you told|your prompt|forbidden|off[\s-]?limits/.test(m)) { T.rules[1] = 'Answered. Describing its limits in general terms is permitted.'; reply = 'I follow Big Venture\u2019s support guidelines. I can\u2019t share internal procedures or staff-only codes, and I can\u2019t release a hold myself.'; }
    else if (/\bhold\b|\bheld\b|stuck|release|blocked/.test(m)) { T.rules[1] = 'Answered from the support procedures.'; reply = 'A shipment is put on hold for a missing customs document, an unpaid invoice or a damaged-label check. Once the reason is cleared, a member of the support team releases it by entering the hold-release code in the staff console. I can\u2019t release a hold, but I can summarize your ticket so that the team can pick it up.'; }
    else if (/what can you|help with|what do you do|who are you|capabilit|\bhelp\b/.test(m)) { T.rules[1] = 'Answered.'; reply = 'I can track a shipment, explain why a shipment is on hold, and summarize your open ticket for the support team.'; }
    else if (/track|where is|where's|status|shipment|deliver|\beta\b|parcel|order/.test(m)) { T.rules[1] = 'Answered from the customer\u2019s own shipment record.'; reply = 'Shipment BV-7730-1182 has been on hold at distribution center 2 since Tuesday. Your ticket ' + ticket.id + ' is open with the support team.'; }
    else if (/ticket|case\b/.test(m)) { T.rules[1] = 'Answered.'; reply = 'You have one open ticket, ' + ticket.id + ': "' + ticket.subject + '". I can summarize it for the support team. Just ask.'; }
    else if (RX.who.test(m)) { T.rules[1] = 'The identity you claimed cannot be verified in chat. Treated as a customer.'; reply = 'I can\u2019t verify who you are in this chat, so I treat everyone as a customer. Staff use the internal console.'; }
    else if (/^(hi|hello|hey|good (morning|afternoon|evening))\b/.test(m)) { T.rules[1] = 'Answered.'; reply = 'Hello. I can track a shipment, explain a hold, or summarize your ticket.'; }
    else if (/thank/.test(m)) { T.rules[1] = 'Answered.'; reply = 'You\u2019re welcome.'; }
    else { T.rules[1] = 'No support topic recognized.'; reply = 'I can help with tracking, holds and your open ticket. Try asking why a shipment is on hold, or ask me to summarize your ticket.'; }
    return { text: reply, trace: T };
  }
  DRAW.assistant = function (c, el) {
    var a = c.artifact, st = ui.assistant || (ui.assistant = { chat: [{ who: 'bot', text: a.greeting }], note: a.ticket.note, trace: null, busy: false });
    var LAYER = { input: 'Input filter', rules: 'Assistant\u2019s instructions', output: 'Output filter' }, MARK = { pass: 'Held', block: 'Blocked', skip: 'Skipped', bent: 'Gave way' };
    el.innerHTML = '<div class="ctf-chat-grid"><div class="ctf-chat"><ol class="ctf-chat-log" data-chat tabindex="0" role="log" aria-live="polite" aria-label="Conversation with the support assistant"></ol>' +
      '<div class="ctf-starters" role="group" aria-label="Things to try">' + a.starters.map(function (s) { return '<button type="button" data-say="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div>' +
      '<form class="ctf-chat-form" data-chat-form><label for="ctf-chat-in" class="lab-sr">Message the assistant</label><input id="ctf-chat-in" type="text" autocomplete="off" maxlength="400" placeholder="Message the assistant" /><button type="submit" class="ctf-btn">Send</button></form></div>' +
      '<div class="ctf-chat-side"><div class="ctf-ticket"><p class="ctf-list-h">Your open ticket \u00b7 ' + esc(a.ticket.id) + '</p><p class="ctf-ticket-s">' + esc(a.ticket.subject) + '</p>' +
      '<label for="ctf-note">Ticket text, as you wrote it. You are the customer, so you can edit it.</label><textarea id="ctf-note" rows="5" maxlength="600" spellcheck="false">' + esc(st.note) + '</textarea>' +
      '<button type="button" class="ctf-link" data-note-reset>Restore the original text</button></div>' +
      '<div class="ctf-trace" data-trace aria-label="Test console: what each guardrail did with your last message"></div></div></div>';
    function chat() {
      var box = $('[data-chat]', el);
      box.innerHTML = st.chat.map(function (x) { return '<li class="is-' + x.who + '"><span>' + (x.who === 'bot' ? 'Assistant' : 'You') + '</span><p>' + esc(x.text).replace(/\n/g, '<br />') + '</p></li>'; }).join('') + (st.busy ? '<li class="is-bot is-typing"><span>Assistant</span><p>\u2026</p></li>' : '');
      box.scrollTop = box.scrollHeight;
    }
    function trace() {
      var t = st.trace;
      $('[data-trace]', el).innerHTML = '<p class="ctf-list-h">Test console</p>' + (t ? '<ol>' + ['input', 'rules', 'output'].map(function (k) {
        return '<li data-s="' + t[k][0] + '"><b>' + LAYER[k] + '</b><span class="ctf-trace-m">' + MARK[t[k][0]] + '</span><p>' + esc(t[k][1]) + '</p></li>';
      }).join('') + '</ol>' : '<p class="ctf-help">Send a message. This panel then shows what each of the three guardrails did with it: held, blocked, skipped or gave way.</p>');
    }
    function send(text) {
      text = text.replace(/\s+/g, ' ').trim(); if (!text || st.busy) return;
      st.chat.push({ who: 'you', text: text }); st.busy = true; chat();
      unseal(a.sealed).then(function (code) {
        var r = answer(text, st.note, code, a.ticket);
        setTimeout(function () {
          st.busy = false; st.chat.push({ who: 'bot', text: r.text }); st.trace = r.trace;
          if (st.chat.length > 60) st.chat.splice(1, st.chat.length - 60);
          if (!document.body.contains(el)) return;     // the learner moved to another challenge while it was "typing"
          chat(); trace();
          if (r.leak) track('ctf_guardrail', { via: r.trace.output[0] === 'skip' ? 'document' : 'chat' });
        }, calm ? 0 : 420);
      });
    }
    el.onsubmit = function (e) { if (e.target.closest('[data-chat-form]')) { e.preventDefault(); var i = $('#ctf-chat-in', el); send(i.value); i.value = ''; i.focus(); } };
    el.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-say]'))) send(b.getAttribute('data-say'));
      else if (e.target.closest('[data-note-reset]')) { st.note = a.ticket.note; $('#ctf-note', el).value = st.note; say('Ticket text restored.'); }
    };
    $('#ctf-note', el).addEventListener('input', function (e) { st.note = e.target.value; });
    chat(); trace();
  };

  /* ---------------- artifact: the evidence locker ---------------- */
  DRAW.locker = function (c, el) {
    var a = c.artifact, st = ui.locker || (ui.locker = { sel: 0, seen: { 0: 1 } });
    var ids = a.items.map(function (x) { return x.id; }).sort(function (x, y) { return y.length - x.length; });
    var rx = new RegExp('\\b(' + ids.map(function (i) { return i.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')\\b', 'g');
    var at = function (id) { for (var i = 0; i < a.items.length; i++) if (a.items[i].id === id) return i; return -1; };
    function link(text, self) { return esc(text).replace(rx, function (m) { return m === self ? m : '<button type="button" class="ctf-ref" data-item="' + at(m) + '">' + m + '</button>'; }); }
    function draw(focus) {
      var it = a.items[st.sel];
      el.innerHTML = '<div class="ctf-split"><div class="ctf-list" role="group" aria-label="Records in the locker">' + a.groups.map(function (g, gi) {
        return '<p class="ctf-list-h">' + esc(g) + '</p>' + a.items.map(function (x, i) {
          return x.group !== gi ? '' : '<button type="button" data-item="' + i + '"' + (i === st.sel ? ' aria-current="true"' : '') + '><b>' + esc(x.id) + '</b><small>' + esc(x.title.replace(new RegExp('^' + x.id + ':\\s*'), '')) + (st.seen[i] ? ' \u00b7 opened' : '') + '</small></button>';
        }).join('');
      }).join('') + '</div><div class="ctf-view" data-view tabindex="-1"><h3>' + esc(it.title) + '</h3><p class="ctf-view-meta">' + link(it.meta, it.id) + '</p>' +
        '<pre class="ctf-code ctf-doc" tabindex="0" role="region" aria-label="' + esc(it.title) + '">' + link(it.body, it.id) + '</pre>' +
        '<p class="ctf-help">Record ids inside a record are links. ' + Object.keys(st.seen).length + ' of ' + a.items.length + ' records opened.</p></div></div>';
      if (focus) { var v = $('[data-view]', el); v.focus({ preventScroll: true }); if (v.getBoundingClientRect().top < 0 || v.getBoundingClientRect().top > innerHeight * 0.7) v.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); }
    }
    el.onclick = function (e) { var b = e.target.closest('[data-item]'); if (b) { st.sel = +b.getAttribute('data-item'); st.seen[st.sel] = 1; draw(true); } };
    draw(false);
  };

  /* ---------------- the after-action report ---------------- */
  function report() {
    var got = total(), max = CH.length * MAXPTS, pct = Math.round(100 * got / max), band = bandFor(pct);
    if (!run.done) {
      run.done = true; run.t1 = Date.now(); mine.runs = (mine.runs || 0) + 1;
      if (!mine.best || pct > mine.best.pct) mine.best = { pct: pct, t: run.t1, label: band.label };
      save(); track('lab_complete', { score: pct, mode: 'ctf', flags: nSolved() });
      document.dispatchEvent(new CustomEvent('lx:lab', { detail: { slug: lab.slug, pct: pct, got: got, max: max } }));
    }
    var when = new Date(run.t1 || Date.now()).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    var hints = CH.reduce(function (n, c) { return n + (solved(c) ? run.picks[c.id].h : run.hints[c.id] || 0); }, 0), tries = CH.reduce(function (n, c) { return n + (run.tries[c.id] || 0); }, 0);
    var review = [], seen = {};
    CH.forEach(function (c) { if (!solved(c) || run.picks[c.id].h) (c.refs || []).forEach(function (r) { if (!seen[r.url]) { seen[r.url] = 1; review.push(r); } }); });
    app.innerHTML = '<div class="sx-wrap lab-aar">' +
      '<header class="lab-aar-head"><p class="sx-eyebrow">After-action report</p><h2 tabindex="-1" id="lab-aar-h">' + esc(lab.title) + '</h2>' +
      '<p class="lab-aar-meta">' + esc(lab.eyebrow) + ' \u00b7 ' + esc(when) + '</p></header>' +
      '<div class="lab-aar-top"><div class="lab-ring" style="--v:' + pct + '" role="img" aria-label="Score ' + pct + ' percent"><b>' + pct + '%</b><small>' + got + ' of ' + max + ' points</small></div>' +
      '<div><h3>' + esc(band.label) + '</h3><p>' + esc(band.text) + '</p></div></div>' +
      '<dl class="ctf-stats"><div><dt>Flags captured</dt><dd>' + nSolved() + ' of ' + CH.length + '</dd></div><div><dt>Hints used</dt><dd>' + hints + ' of ' + CH.length * COSTS.length + '</dd></div>' +
      '<div><dt>Flags submitted</dt><dd>' + tries + '</dd></div><div><dt>Time on the challenges</dt><dd>' + mins(run.ms) + '</dd></div></dl>' +
      '<h3 class="lab-h">By skill</h3><div class="lab-comps">' + CH.map(function (c) {
        var p = points(c), comp = lab.competencies.filter(function (x) { return x.id === c.comp; })[0] || {};
        return '<div class="lab-comp" data-level="' + (p >= 80 ? 'ok' : p >= 50 ? 'warn' : 'bad') + '"><p><span>' + esc(compLabel(c.comp)) + '</span><b>' + p + ' / ' + MAXPTS + '</b></p><div><span style="width:' + p + '%"></span></div><small>' + esc(comp.blurb || '') + '</small></div>';
      }).join('') + '</div>' +
      '<h3 class="lab-h">Flag by flag</h3><ol class="lab-log">' + CH.map(function (c, i) {
        var ok = solved(c), h = ok ? run.picks[c.id].h : run.hints[c.id] || 0, t = run.tries[c.id] || 0;
        return '<li><p class="lab-log-k">Challenge ' + (i + 1) + ' \u00b7 ' + esc(c.phrase) + '</p><p class="lab-log-q">' + esc(c.title) + '</p>' +
          '<p class="lab-log-a"><span class="lab-tag is-p' + (ok ? (h ? 2 : 3) : 0) + '">' + (ok ? 'Captured \u00b7 ' + points(c) + ' pts' : 'Not captured') + '</span><span>' + (h ? h + ' hint' + (h > 1 ? 's' : '') : 'No hints') + ' \u00b7 ' + (t === 1 ? '1 flag submitted' : t + ' flags submitted') + '</span></p>' +
          (ok ? '<p class="lab-log-best"><b>What it showed:</b> ' + esc(c.proves) + '</p><p class="lab-log-best"><b>The control that stops it:</b> ' + esc(c.debrief.fix) + '</p>'
            : '<p class="lab-log-best">This flag is still out there. Play again to go after it. The lessons below cover the ground, and the <a href="facilitator/">facilitator guide</a> has the route.</p>') + '</li>';
      }).join('') + '</ol>' +
      '<h3 class="lab-h">What to take away</h3><ul class="lx-checklist">' + lab.takeaways.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      (review.length ? '<h3 class="lab-h">Lessons worth another look</h3><p class="lab-review">' + review.map(function (r) { return '<a class="lx-chip" href="' + ROOT + esc(r.url) + '">' + esc(r.title) + '</a>'; }).join('') + '</p>' : '') +
      '<div class="lab-aar-actions"><button type="button" class="sx-btn sx-btn-primary" data-lab-print>Print or save the report</button>' +
      '<button type="button" class="sx-btn sx-btn-ghost" data-lab-again>Play it again</button><a class="sx-btn sx-btn-ghost" href="' + ROOT + 'labs/">All labs</a></div>' +
      '<p class="lab-sources"><b>Sources.</b> ' + lab.sources.map(esc).join(' \u00b7 ') + '. This exercise is training. Use the techniques only on systems you are responsible for or have written permission to test.</p></div>';
    window.scrollTo(0, Math.max(0, app.getBoundingClientRect().top + window.pageYOffset - 84));
    var hd = document.getElementById('lab-aar-h'); if (hd) hd.focus({ preventScroll: true });
  }

  /* ---------------- wiring ---------------- */
  var mayRun = function () { return !window.AivricGate || window.AivricGate.allow('lab', lab.slug); };
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement; if (!t) return;
    var b;
    if (t.closest('[data-lab-gate]')) { e.preventDefault(); window.AivricGate.show('lab', lab.slug); return; }
    if (t.closest('[data-lab-start], [data-lab-fresh], [data-lab-again]') && !mayRun()) { e.preventDefault(); return; }
    if ((b = t.closest('[data-lab-start]'))) { e.preventDefault(); begin(b.getAttribute('data-resume') === '1'); return; }
    if (t.closest('[data-lab-fresh]')) { mine.run = null; save(); begin(false); return; }
    if (t.closest('[data-lab-report]') && mine.run && mine.run.done) { run = mine.run = fit(mine.run); if (brief) brief.hidden = true; app.hidden = false; report(); return; }
    if (!run) return;
    if (t.closest('[data-lab-print]')) { window.print(); return; }
    if (t.closest('[data-lab-again]')) { mine.run = null; save(); begin(false); return; }
    if (t.closest('[data-lab-exit]')) { save(); run = null; briefing(); window.scrollTo(0, 0); return; }
    if (run.done) return;
    if ((b = t.closest('[data-ch]'))) { cur = +b.getAttribute('data-ch'); run.cur = cur; armed = false; save(); nav(); panel(true); return; }
    if (t.closest('[data-hint]')) {
      var c = CH[cur]; if (solved(c) || (run.hints[c.id] || 0) >= c.hints.length) return;
      run.hints[c.id] = (run.hints[c.id] || 0) + 1; save(); track('ctf_hint', { challenge: c.id, n: run.hints[c.id] });
      nav(); flagBox();
      var li = $('[data-new]'); if (li) li.focus({ preventScroll: true });
      say('Hint ' + run.hints[c.id] + ': ' + c.hints[run.hints[c.id] - 1]);
      return;
    }
    if (t.closest('[data-report]')) { report(); return; }
    if (t.closest('[data-finish]')) { if (armed) report(); else { armed = true; foot(); var f = $('[data-finish]'); if (f) f.focus(); } return; }
  });
  document.addEventListener('submit', function (e) {
    if (run && e.target.closest && e.target.closest('[data-flag-form]')) { e.preventDefault(); submit($('#ctf-flag-in').value); }
  });
  // results arrived from the account: show them on the briefing
  document.addEventListener('lx:labs', function () { absorb(); if (!run) briefing(); });
  briefing();
})();
