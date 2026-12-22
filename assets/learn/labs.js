/* AiVRIC Learning: the lab player. A lab is a simulation read from lx-data.lab (see content/labs/<slug>/lab.json
   and tools/review-labs.mjs for the shape). The page arrives with the briefing as plain HTML; this script runs the
   exercise in its place, one turn at a time:
     - injects on a scenario clock, with chat and log evidence that arrives line by line
     - decisions that cannot be undone, each resolved as a turn: what happens, what it moves on the situation board
       (assets/learn/lab-board.js) and on the meters, then what strong responders do
     - hands-on drills after a stage's decisions: spot (find the lines that matter), order, sort, allocate (place a
       limited team) and compose (build a message). They score into the same competencies as the decisions.
     - consequences that carry forward through flags, and an after-action report: score, competencies, the run turn by
       turn, your meters against the strongest run, and where the board ended.
   Storage: localStorage "aivric.labs.v1" = { labs: { <slug>: { run: { picks, ch, stage, team }, best: { pct, t }, runs } } }.
   run.picks holds the options chosen per decision and run.ch the answer given per drill; everything else is derived by
   replaying them, so a run can be resumed or reviewed at any point.
   Signed in, the best score and the number of runs are also saved to the account (account.js, on the lx:lab event).
   A visitor without an account can run one lab (their first); starting any other asks them to create a free account
   (assets/learn/gate.js). Signed-in learners can run them all. */
(function () {
  'use strict';
  var data = {};
  try { data = JSON.parse(document.getElementById('lx-data').textContent); } catch (e) { return; }
  var lab = data.lab, app = document.getElementById('lab-app'), brief = document.getElementById('lab-brief');
  var KEY = 'aivric.labs.v1', store = { labs: {} };
  // What is kept for one lab, read back defensively: a damaged or hand-edited save must never stop the page, and its
  // numbers are made numbers before anything prints them.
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
  // on the catalog, a lab the learner has finished shows their best result
  Array.prototype.forEach.call(document.querySelectorAll('[data-lab-card]'), function (card) {
    var r = store.labs[card.getAttribute('data-lab-card')], meta = card.querySelector('.lx-meta');
    if (r && r.best && meta) { var c = document.createElement('span'); c.className = 'lx-chip is-cyan'; c.textContent = 'Your best: ' + r.best.pct + '%'; meta.appendChild(c); }
    else if (r && r.run && !r.run.done && meta && Object.keys(r.run.picks || {}).length) { var c2 = document.createElement('span'); c2.className = 'lx-chip is-soon'; c2.textContent = 'In progress'; meta.appendChild(c2); }
  });
  if (!lab || !app) return;
  var ROOT = data.root || '';
  var mine = store.labs[lab.slug] || (store.labs[lab.slug] = { runs: 0, best: null, run: null });
  // take in results saved since this page loaded (another tab, or the account): the best score and the most runs win
  function absorb() {
    var cur = readStore();
    if (!cur) return;
    Object.keys(cur.labs).forEach(function (k) {
      var a = cur.labs[k], m = store.labs[k];
      if (!m) { store.labs[k] = a; return; }
      if (a.best && (!m.best || a.best.pct > m.best.pct)) m.best = a.best;
      if ((a.runs || 0) > (m.runs || 0)) m.runs = a.runs;
    });
  }
  function save() { absorb(); try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var paras = function (a) { return (a || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join(''); };
  var track = function (name, extra) { try { if (window.gtag) window.gtag('event', name, Object.assign({ lab: lab.slug }, extra || {})); } catch (e) {} };
  var f1 = function (n) { return Math.round(n * 10) / 10; };
  var B = window.AivricLabBoard, board = B && lab.board ? lab.board : null;
  var calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  // One status line for screen readers that outlives every redraw: a drill is redrawn on each press, so a live region
  // inside it would be a new one each time and would not be read reliably.
  var live = document.createElement('p'); live.className = 'lab-sr'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite');
  app.parentNode.insertBefore(live, app.nextSibling);
  var say = function (t) { live.textContent = t; };

  /* ---------------- the exercise as a list of events ---------------- */
  var events = [], all = [], turns = [], enterIdx = [];   // everything in play order; the decisions; decisions and drills; where each stage starts
  lab.stages.forEach(function (s, si) {
    enterIdx[si] = events.length; events.push({ t: 'enter', si: si });
    s.decisions.forEach(function (d) { var e = { t: 'd', d: d, si: si }; events.push(e); all.push(e); turns.push(e); });
    (s.challenges || []).forEach(function (c) { var e = { t: 'c', c: c, si: si }; events.push(e); turns.push(e); });
  });
  var meterOf = {}; lab.meters.forEach(function (m) { meterOf[m.id] = m; });
  var RATING = ['Costly', 'Weak', 'Reasonable', 'Strong'], VERDICT = ['Costly move', 'Weak move', 'Reasonable move', 'Strong move'];
  var KIND = { log: 'Log', email: 'Email', chat: 'Chat', ticket: 'Ticket', note: 'Note' };
  var compLabel = function (id) { return (lab.competencies.filter(function (c) { return c.id === id; })[0] || { label: '' }).label; };
  var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };

  function topPoints(d) { return sum(d.options.map(function (o) { return o.points; }).sort(function (a, b) { return b - a; }).slice(0, d.pick || 1)); }
  // "when" and "unless" name a flag, or a list of flags that must all hold (when) or all be absent (unless)
  var shows = function (v, flags) {
    return [].concat(v.when || []).every(function (f) { return !!flags[f]; }) && [].concat(v.unless || []).every(function (f) { return !flags[f]; });
  };
  var level = function (m, v) { var r = (v - 0) / (m.max || 1); return r < 0.34 ? 'ok' : r < 0.67 ? 'warn' : 'bad'; };
  var rate = function (d, chosen) {                 // 0..3 for the decision as a whole
    var got = sum(chosen.map(function (i) { return d.options[i].points; })), top = topPoints(d);
    return top ? Math.round(3 * got / top) : 0;
  };

  /* ---- drills: the answer a learner gave, marked ---- */
  // the strongest way to place a limited team: the tasks worth most that the budget can fully staff
  function allocBest(c) {
    var n = c.tasks.length, best = { value: -1, need: 0, set: [] };
    for (var mask = 0; mask < (1 << n); mask++) {
      var need = 0, value = 0, set = [];
      for (var i = 0; i < n; i++) if (mask & (1 << i)) { need += c.tasks[i].need; value += c.tasks[i].value; set.push(i); }
      if (need <= c.budget && (value > best.value || (value === best.value && need < best.need))) best = { value: value, need: need, set: set };
    }
    return best;
  }
  function grade(c, a) {
    var max = c.points || 3, frac = 0;
    if (a == null) return { got: 0, max: max, frac: 0 };
    if (c.type === 'spot') {
      var hits = c.lines.filter(function (l) { return l.hit; }).length, right = 0, wrong = 0;
      a.forEach(function (i) { if (c.lines[i] && c.lines[i].hit) right++; else wrong++; });
      frac = hits ? Math.max(0, right - wrong) / hits : 0;
    } else if (c.type === 'order') frac = a.filter(function (v, i) { return v === i; }).length / c.items.length;
    else if (c.type === 'sort') frac = c.items.filter(function (it, i) { return a[i] === it.bucket; }).length / c.items.length;
    else if (c.type === 'allocate') {
      var b = allocBest(c);
      frac = b.value > 0 ? sum(c.tasks.map(function (t, i) { return a[i] >= t.need ? t.value : 0; })) / b.value : 0;
    } else if (c.type === 'compose') {
      var g = 0, m = 0;
      c.slots.forEach(function (s, i) { m += Math.max.apply(null, s.options.map(function (o) { return o.points; })); g += (s.options[a[i]] || { points: 0 }).points; });
      frac = m ? g / m : 0;
    }
    frac = Math.max(0, Math.min(1, frac));
    return { got: Math.round(max * frac), max: max, frac: frac };
  }

  /* the state of the exercise after the first `stop` events (all of them when stop is null): flags, meters, score,
     the situation board, what the last event applied said about the board, and the meters after every turn */
  function walk(picks, ch, stop) {
    var st = { flags: {}, meters: {}, got: 0, max: 0, comp: {}, board: board ? B.start(board) : null, said: [], trail: [] };
    lab.meters.forEach(function (m) { st.meters[m.id] = m.start; });
    lab.competencies.forEach(function (c) { st.comp[c.id] = { got: 0, max: 0 }; });
    function step(s) { [].concat(s || []).forEach(function (x) { if (!st.board) return; B.apply(st.board, x); if (x.say) st.said.push(x.say); }); }
    function snap(e, r) { var m = {}; lab.meters.forEach(function (x) { m[x.id] = st.meters[x.id]; }); st.trail.push({ e: e, rate: r, meters: m }); }
    var n = stop == null ? events.length : Math.min(stop, events.length);
    for (var k = 0; k < n; k++) {
      var e = events[k];
      if (e.t === 'enter') {
        st.said = [];
        (lab.stages[e.si].board || []).forEach(function (s) { if (shows(s, st.flags)) step(s); });
      } else if (e.t === 'd') {
        var chosen = picks[e.d.id]; if (!chosen) continue;
        st.said = [];
        var top = topPoints(e.d), got = 0;
        chosen.forEach(function (i) {
          var o = e.d.options[i]; if (!o) return;
          got += o.points;
          (o.flags || []).forEach(function (f) { st.flags[f] = 1; });
          Object.keys(o.effects || {}).forEach(function (m) { if (meterOf[m]) st.meters[m] = Math.max(0, Math.min(meterOf[m].max, st.meters[m] + o.effects[m])); });
          step(o.board);
        });
        st.got += got; st.max += top; st.comp[e.d.comp].got += got; st.comp[e.d.comp].max += top;
        snap(e, top ? Math.round(3 * got / top) : 0);
      } else {
        var a = ch[e.c.id]; if (a == null) continue;
        st.said = [];
        var g = grade(e.c, a);
        st.got += g.got; st.max += g.max; st.comp[e.c.comp].got += g.got; st.comp[e.c.comp].max += g.max;
        snap(e, Math.round(3 * g.frac));
      }
    }
    return st;
  }
  // the strongest option, or options, at every decision
  function strongest() {
    var p = {};
    all.forEach(function (x) {
      p[x.d.id] = x.d.options.map(function (o, i) { return [o.points, i]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; })
        .slice(0, x.d.pick || 1).map(function (y) { return y[1]; }).sort();
    });
    return p;
  }

  var run = null, cur = 0, sel = [], draft = {}, prevMeters = null;   // the run in progress, the stage on screen, options picked but not committed, drill answers not yet submitted
  var isDone = function (t) { return t.t === 'd' ? !!run.picks[t.d.id] : run.ch[t.c.id] != null || !!(run.skip && run.skip[t.c.id]); };
  var turnNo = function (t) { return turns.indexOf(t) + 1; };

  /* A saved run, checked against the lab as it is now. An answer that no longer fits (the lab was edited, or the save
     was damaged) ends the run there: it and everything after it are dropped, and the learner picks up from that turn. */
  function validAnswer(e, a) {
    var idx = function (v, n) { return typeof v === 'number' && v % 1 === 0 && v >= 0 && v < n; };
    var uniq = function (x) { return x.every(function (v, i) { return x.indexOf(v) === i; }); };
    if (!Array.isArray(a)) return false;
    if (e.t === 'd') return a.length === (e.d.pick || 1) && uniq(a) && a.every(function (v) { return idx(v, e.d.options.length); });
    var c = e.c;
    if (c.type === 'spot') return a.length === hitsOf(c) && uniq(a) && a.every(function (v) { return idx(v, c.lines.length); });
    if (c.type === 'order') return a.length === c.items.length && uniq(a) && a.every(function (v) { return idx(v, c.items.length); });
    if (c.type === 'sort') return a.length === c.items.length && a.every(function (v) { return c.buckets.some(function (b) { return b.id === v; }); });
    if (c.type === 'allocate') return a.length === c.tasks.length && a.every(function (v) { return typeof v === 'number' && v % 1 === 0 && v >= 0; }) && sum(a) === c.budget;
    if (c.type === 'compose') return a.length === c.slots.length && a.every(function (v, i) { return idx(v, c.slots[i].options.length); });
    return false;
  }
  function fit(r) {
    var picks = r.picks && typeof r.picks === 'object' ? r.picks : {}, ch = r.ch && typeof r.ch === 'object' ? r.ch : null;
    var skip = r.skip && typeof r.skip === 'object' ? r.skip : null, keepP = {}, keepC = {}, open = -1;
    for (var i = 0; i < turns.length; i++) {
      var e = turns[i], a = e.t === 'd' ? picks[e.d.id] : ch ? ch[e.c.id] : null;
      if (a == null) {                                  // not answered: a drill the run never met, or the first open turn
        if (e.t === 'c' && (!ch || (skip && skip[e.c.id]))) continue;
        if (open < 0) open = i;
        continue;
      }
      if (open >= 0) break;                             // an answer after an open turn: the run ends at the open turn
      if (!validAnswer(e, a)) { open = i; break; }      // an answer that does not fit: the run ends here
      if (e.t === 'd') keepP[e.d.id] = a; else keepC[e.c.id] = a;
    }
    var last = open >= 0 ? turns[open].si : lab.stages.length - 1;
    r.picks = keepP; if (ch) { r.ch = keepC; if (skip) r.skip = skip; else delete r.skip; } else { delete r.ch; delete r.skip; }
    r.stage = Math.max(0, Math.min(typeof r.stage === 'number' && r.stage % 1 === 0 ? r.stage : last, last));
    r.team = !!r.team; r.t0 = +r.t0 || Date.now(); delete r.done;
    return r;
  }

  /* ---------------- briefing ---------------- */
  function briefing() {
    app.hidden = true; if (brief) brief.hidden = false;
    var slot = document.querySelector('[data-lab-status]'), start = document.querySelector('[data-lab-start]');
    if (!slot || !start) return;
    var bits = [];
    if (mine.best) bits.push('<span class="lx-chip is-cyan"><span class="lx-dot"></span>Your best: ' + mine.best.pct + '%</span>');
    if (mine.runs) bits.push('<span class="lx-chip">' + mine.runs + ' run' + (mine.runs > 1 ? 's' : '') + ' completed</span>');
    var midway = mine.run && Object.keys(mine.run.picks || {}).length && !mine.run.done;
    slot.innerHTML = bits.join('') + (midway ? '<button type="button" class="lab-link" data-lab-fresh>Start over instead</button>' : '') +
      (window.AivricGate && window.AivricGate.check('lab', lab.slug) === 'locked' ? '<p class="lab-gate-note">You\u2019ve used your free lab. <a href="' +
        window.AivricGate.account('lab') + '" data-lab-gate>Create a free account</a> to run this one and every other lab.</p>' : '');
    start.firstChild.nodeValue = midway ? 'Resume the exercise ' : mine.runs ? 'Run it again ' : 'Start the exercise ';
    start.setAttribute('data-resume', midway ? '1' : '');
  }
  function begin(resume) {
    var team = document.querySelector('[data-lab-team]'), fresh = !(resume && mine.run && !mine.run.done);
    if (!fresh) {
      run = fit(mine.run);
      if (!run.ch) {            // a run started before labs had drills: the drills of the stages already passed are not asked now
        run.ch = {}; run.skip = {};
        turns.forEach(function (t) { if (t.t === 'c' && t.si < (run.stage || 0)) run.skip[t.c.id] = 1; });
      }
    } else { run = mine.run = { picks: {}, ch: {}, stage: 0, team: !!(team && team.checked), t0: Date.now() }; track('lab_start', { mode: run.team ? 'team' : 'solo' }); }
    cur = Math.min(run.stage || 0, lab.stages.length - 1); sel = []; draft = {}; prevMeters = null; save();
    if (brief) { brief.hidden = true; var bv = brief.querySelector('video'); if (bv && !bv.paused) bv.pause(); }   // the briefing video stops with the briefing
    app.hidden = false;
    try { if (fresh && lab.cold_open) coldOpen(); else play(true, fresh ? 'stage' : null); }
    catch (err) {                                       // never a blank page: drop the run and bring the briefing back
      mine.run = null; run = null; app.innerHTML = ''; save(); briefing();
      var slot = document.querySelector('[data-lab-status]');
      if (slot) slot.insertAdjacentHTML('beforeend', '<p class="lab-gate-note" role="alert">' + (fresh ? 'The exercise could not be started. Reload the page and try again.' : 'Your saved run could not be opened, so the exercise will start from the beginning.') + '</p>');
      if (window.console && console.error) console.error(err);
    }
  }
  // the first moments of the scenario, before the first inject
  function coldOpen() {
    var c = lab.cold_open, n = (c.lines || []).length;
    app.innerHTML = '<div class="sx-wrap"><section class="lab-cold lx-island" aria-labelledby="lab-cold-h">' +
      '<span class="lab-cold-ring" aria-hidden="true"></span><p class="lab-cold-clock">' + esc(c.clock) + '</p>' +
      '<h2 id="lab-cold-h" tabindex="-1">' + esc(c.title) + '</h2>' +
      (c.lines || []).map(function (l, i) { return '<p class="lab-cold-l" style="--i:' + i + '">' + esc(l) + '</p>'; }).join('') +
      '<button type="button" class="sx-btn sx-btn-primary lab-cold-go" data-lab-go style="--i:' + n + '">' + esc(c.cta || 'Begin') + ' <span class="sx-arrow" aria-hidden="true">→</span></button>' +
      '</section></div>';
    window.scrollTo(0, Math.max(0, app.getBoundingClientRect().top + window.pageYOffset - 84));
    var hd = document.getElementById('lab-cold-h'); if (hd) hd.focus({ preventScroll: true });
  }

  /* ---------------- the situation board ---------------- */
  function boardFigure(state, changed, label, fresh, said, uid) {
    var lg = B.legend(board, state);
    return '<figure class="lab-board lx-island' + (fresh ? ' is-fresh' : '') + '">' +
      '<figcaption><span>Situation board</span>' + esc(board.title || '') + '<small>' + esc(label) + '</small></figcaption>' +
      '<div class="lab-board-scroll" tabindex="0" role="group" aria-label="Situation board: scroll sideways to see all of it">' + B.svg(board, state, { uid: uid, changed: fresh ? changed : null }) + '</div>' +
      (lg.length ? '<p class="lab-legend">' + lg.map(function (x) { return '<span class="is-' + esc(x.kind) + ' is-' + esc(x.tone) + '">' + esc(x.label) + '</span>'; }).join('') + '</p>' : '') +
      ((said || []).length ? '<ul class="lab-feed">' + said.map(function (s, i) { return '<li style="--i:' + i + '">' + esc(s) + '</li>'; }).join('') + '</ul>' : '') +
      '</figure>';
  }

  /* ---------------- evidence ---------------- */
  // "Name: what they said" lines become chat messages; a line without a name continues the one before
  function chatRows(body) {
    var rows = [];
    body.split('\n').forEach(function (ln) {
      var m = ln.match(/^([A-Z][A-Za-z .'-]{0,24}):\s+(.*)$/);
      if (m) rows.push({ who: m[1], text: m[2] }); else if (rows.length) rows[rows.length - 1].text += '\n' + ln; else rows.push({ who: '', text: ln });
    });
    return rows;
  }
  var hue = function (name) { var n = 0; for (var i = 0; i < name.length; i++) n = (n * 31 + name.charCodeAt(i)) % 997; return n % 5; };
  function artifactHtml(a, fresh) {
    var body;
    if (a.kind === 'chat') {
      body = '<div class="lab-chat">' + chatRows(a.body).map(function (m, i) {
        return '<p class="lab-chat-row" style="--i:' + i + '">' + (m.who ? '<b class="is-h' + hue(m.who) + '">' + esc(m.who) + '</b>' : '') + '<span>' + esc(m.text) + '</span></p>';
      }).join('') + '</div>';
    } else if (a.kind === 'log') {
      body = '<pre>' + a.body.split('\n').map(function (ln, i) {
        return '<span class="lab-ln' + (/\bALERT\b/.test(ln) ? ' is-alert' : '') + '" style="--i:' + i + '">' + esc(ln) + '</span>';
      }).join('\n') + '</pre>';
    } else body = '<pre>' + esc(a.body) + '</pre>';
    return '<figure class="lab-art lx-island' + (fresh ? ' is-stream' : '') + '" data-kind="' + esc(a.kind) + '"><figcaption><span>' + esc(KIND[a.kind] || 'Note') + '</span>' + esc(a.title) +
      (a.from ? '<small>' + esc(a.from) + '</small>' : '') + '</figcaption>' + body + '</figure>';
  }

  /* ---------------- a decision, and how its turn resolves ---------------- */
  var refsHtml = function (refs) {
    return (refs || []).length ? '<p class="lab-refs">Taught in ' + refs.map(function (r) { return '<a href="' + ROOT + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.title) + '</a>'; }).join(' and ') + '</p>' : '';
  };
  function decisionHtml(e, fresh) {
    var d = e.d, chosen = run.picks[d.id], pick = d.pick || 1, done = !!chosen;
    var opts = d.options.map(function (o, i) {
      var on = done ? chosen.indexOf(i) >= 0 : sel.indexOf(i) >= 0, tag = '';
      if (done && on) tag = '<span class="lab-tag is-p' + o.points + '">' + RATING[o.points] + '</span>';
      else if (done && o.points === 3) tag = '<span class="lab-tag is-best">Strongest</span>';
      return '<button type="button" class="lab-opt' + (on ? ' is-on' : '') + (done && on ? ' is-p' + o.points : '') + '" data-o="' + i + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (done ? ' disabled' : '') + '>' +
        '<span class="lab-opt-l">' + 'ABCDEFGH'[i] + '</span><span class="lab-opt-t">' + esc(o.text) + '</span>' + tag + '</button>';
    }).join('');
    var h = '<section class="lab-dec' + (done ? ' is-done' : ' is-open') + '" data-d="' + esc(d.id) + '">' +
      '<p class="lab-dec-k"><span>Turn ' + turnNo(e) + ' of ' + turns.length + '</span>Your move · ' + esc(compLabel(d.comp)) + (pick > 1 ? ' · choose ' + pick : '') + '</p>' +
      '<h3>' + esc(d.prompt) + '</h3><div class="lab-opts" role="group" aria-label="Options">' + opts + '</div>';
    if (!done) {
      h += '<div class="lab-dec-foot"><button type="button" class="sx-btn sx-btn-primary" data-commit' + (sel.length === pick ? '' : ' disabled') + '>Commit the decision</button>' +
        '<span class="lab-hint">' + (pick > 1 ? 'You have time for ' + pick + '. ' : '') + 'Once committed it stands, as it would in the room.</span></div>';
      return h + '</section>';
    }
    // the turn resolves: what happens, what it moves on the board and the meters, then the coaching
    var at = events.indexOf(e), after = walk(run.picks, run.ch, at + 1), moved = null;
    if (board) { moved = B.diff(walk(run.picks, run.ch, at).board, after.board); if (!moved.nodes.length && !moved.links.length) moved = null; }
    var deltas = {};
    chosen.forEach(function (i) { var fx = d.options[i].effects || {}; Object.keys(fx).forEach(function (k) { deltas[k] = (deltas[k] || 0) + fx[k]; }); });
    var chips = Object.keys(deltas).filter(function (k) { return deltas[k] && meterOf[k]; }).map(function (k) {
      var m = meterOf[k], v = deltas[k];
      return '<span class="' + (v > 0 ? 'is-bad' : 'is-good') + '">' + (v > 0 ? '+' : '−') + Math.abs(v) + (m.unit ? ' ' + esc(m.unit) : '') + ' ' + esc(m.label.toLowerCase()) + '</span>';
    }).join('');
    var got = sum(chosen.map(function (i) { return d.options[i].points; })), n = chosen.length;
    h += '<div class="lab-result' + (fresh ? ' is-fresh' : '') + '" tabindex="-1"><p class="lab-k"><span>Turn ' + turnNo(e) + ' resolves</span><b class="lab-verdict is-p' + rate(d, chosen) + '">' + VERDICT[rate(d, chosen)] + '</b></p>' +
      chosen.map(function (i, k) { return '<p class="lab-step" style="--i:' + k + '">' + esc(d.options[i].result) + '</p>'; }).join('') +
      (moved ? '<div class="lab-step" style="--i:' + n + '">' + boardFigure(after.board, moved, 'After your move', fresh, after.said, 'r' + at) + '</div>' : '') +
      (chips ? '<p class="lab-deltas lab-step" style="--i:' + (n + 1) + '">' + chips + '</p>' : '') + '</div>' +
      '<div class="lab-coach' + (fresh ? ' is-fresh' : '') + '" style="--i:' + (n + 2) + '"><p class="lab-k"><span>What strong responders do</span><b>' + got + ' of ' + topPoints(d) + ' points</b></p><p>' + esc(d.coach) + '</p>' + refsHtml(d.refs) + '</div>';
    return h + '</section>';
  }

  /* ---------------- hands-on drills ---------------- */
  // a fixed shuffle, so a drill looks the same when a run is resumed; never the answer itself
  function shuffled(n, seed) {
    var a = [], s = 7, i;
    for (i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) % 233280;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; var j = Math.floor(s / 233280 * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    if (a.every(function (v, k) { return v === k; }) && n > 1) a.push(a.shift());
    return a;
  }
  function draftOf(c) {
    if (draft[c.id]) return draft[c.id];
    var none = function () { return null; };
    return (draft[c.id] = c.type === 'spot' ? [] : c.type === 'order' ? shuffled(c.items.length, c.id) : c.type === 'sort' ? c.items.map(none) :
      c.type === 'allocate' ? c.tasks.map(function () { return 0; }) : c.slots.map(none));
  }
  var hitsOf = function (c) { return c.lines.filter(function (l) { return l.hit; }).length; };
  var bucketLabel = function (c, id) { return (c.buckets.filter(function (b) { return b.id === id; })[0] || { label: '' }).label; };
  var ONE = { people: 'person', staff: 'member of staff' };
  var units = function (n, unit) { return n + ' ' + (n === 1 ? ONE[unit] || unit.replace(/s$/, '') : unit); };   // "1 engineer", "2 engineers"
  function readyOf(c, a) {
    if (c.type === 'spot') return a.length === hitsOf(c);
    if (c.type === 'sort' || c.type === 'compose') return a.every(function (v) { return v != null; });
    if (c.type === 'allocate') return sum(a) === c.budget;
    return true;
  }
  var BODY = {
    spot: function (c, a, done) {
      return '<div class="lab-spot lx-island" role="group" aria-label="' + esc(c.source || 'Evidence') + '">' + (c.source ? '<p class="lab-spot-h"><span>Evidence</span>' + esc(c.source) + '</p>' : '') +
        c.lines.map(function (l, i) {
          var on = a.indexOf(i) >= 0, cls = done ? (l.hit ? (on ? ' is-right' : ' is-missed') : on ? ' is-wrong' : '') : on ? ' is-on' : '';
          return '<button type="button" class="lab-line' + cls + '" data-line="' + i + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (done ? ' disabled' : '') + '><span>' + esc(l.text) + '</span>' +
            (done && (l.hit || on) ? '<small><b>' + (l.hit ? on ? 'Found.' : 'Missed.' : 'Not this one.') + '</b>' + (l.why ? ' ' + esc(l.why) : '') + '</small>' : '') + '</button>';
        }).join('') + '</div>' + (done ? '' : '<p class="lab-ch-count">' + a.length + ' of ' + hitsOf(c) + ' selected</p>');
    },
    order: function (c, a, done) {
      return '<ol class="lab-order">' + a.map(function (idx, pos) {
        var ok = idx === pos;
        return '<li class="' + (done ? ok ? 'is-right' : 'is-wrong' : '') + '"><span class="lab-order-n">' + (pos + 1) + '</span><span class="lab-order-t">' + esc(c.items[idx].text) +
          (done ? ok ? '<span class="lab-sr"> In the right place.</span>' : '<small>Belongs at ' + (idx + 1) + '.</small>' : '') + '</span>' +
          (done ? '' : '<span class="lab-order-b"><button type="button" data-mv="-1" data-pos="' + pos + '" aria-label="Move up, from step ' + (pos + 1) + ': ' + esc(c.items[idx].text) + '"' + (pos === 0 ? ' disabled' : '') + '>↑</button>' +
            '<button type="button" data-mv="1" data-pos="' + pos + '" aria-label="Move down, from step ' + (pos + 1) + ': ' + esc(c.items[idx].text) + '"' + (pos === a.length - 1 ? ' disabled' : '') + '>↓</button></span>') + '</li>';
      }).join('') + '</ol>' +
        (done ? '<div class="lab-ch-key"><p class="lab-k"><span>The order, and why</span></p><ol>' + c.items.map(function (it) { return '<li><b>' + esc(it.text) + '</b>' + (it.why ? ' ' + esc(it.why) : '') + '</li>'; }).join('') + '</ol></div>' : '');
    },
    sort: function (c, a, done) {
      return '<ul class="lab-sort">' + c.items.map(function (it, i) {
        return '<li class="' + (done ? a[i] === it.bucket ? 'is-right' : 'is-wrong' : '') + '"><p>' + esc(it.text) + '</p><div class="lab-chips" role="group" aria-label="Where it belongs">' +
          c.buckets.map(function (b) {
            var on = a[i] === b.id;
            return '<button type="button" class="lab-chip' + (on ? ' is-on' : '') + (done && b.id === it.bucket ? ' is-key' : '') + '" data-bk="' + esc(b.id) + '" data-item="' + i + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (done ? ' disabled' : '') + '>' + esc(b.label) + '</button>';
          }).join('') + '</div>' + (done ? '<small><b>' + (a[i] === it.bucket ? 'Right.' : 'Belongs in: ' + esc(bucketLabel(c, it.bucket)) + '.') + '</b>' + (it.why ? ' ' + esc(it.why) : '') + '</small>' : '') + '</li>';
      }).join('') + '</ul>';
    },
    allocate: function (c, a, done) {
      var left = c.budget - sum(a), best = done ? allocBest(c) : null, same = false;
      if (done) {                                       // a different split worth just as much is marked as right, not against the one the lab lists
        var staffedNow = c.tasks.map(function (t, i) { return a[i] >= t.need ? i : -1; }).filter(function (i) { return i >= 0; });
        if (sum(staffedNow.map(function (i) { return c.tasks[i].value; })) === best.value && staffedNow.join() !== best.set.join()) { best = { set: staffedNow, value: best.value }; same = true; }
      }
      return '<div class="lab-alloc">' + (done ? '' : '<p class="lab-alloc-left"><b>' + left + '</b> of ' + (+c.budget) + ' ' + esc(c.unit) + ' still to place</p>') + '<ul>' +
        c.tasks.map(function (t, i) {
          var staffed = a[i] >= t.need, inBest = done && best.set.indexOf(i) >= 0;
          return '<li class="' + (done ? staffed ? inBest ? 'is-right' : 'is-meh' : inBest ? 'is-wrong' : 'is-skip' : '') + '"><div><p>' + esc(t.label) + '</p><small>Takes ' + esc(units(t.need, c.unit)) + '</small>' +
            (done ? '<small class="lab-alloc-o">' + esc(staffed ? t.done : t.missed) + '</small>' : '') + '</div>' +
            '<div class="lab-stepper"><button type="button" data-st="-1" data-task="' + i + '" aria-label="One fewer on: ' + esc(t.label) + ' (now ' + (+a[i] || 0) + ')"' + (done || !a[i] ? ' disabled' : '') + '>−</button><b>' + (+a[i] || 0) + '</b>' +
            '<button type="button" data-st="1" data-task="' + i + '" aria-label="One more on: ' + esc(t.label) + ' (now ' + (+a[i] || 0) + ')"' + (done || left <= 0 ? ' disabled' : '') + '>+</button></div></li>';
        }).join('') + '</ul>' +
        (done ? '<p class="lab-ch-note"><b>' + (same ? 'Your split is as strong as any. It staffs:' : 'The strongest split staffs:') + '</b> ' + best.set.map(function (i) { return esc(c.tasks[i].label); }).join(' · ') + '.</p>' : '') + '</div>';
    },
    compose: function (c, a, done) {
      var msg = c.slots.map(function (s, i) { return a[i] == null ? '<span class="lab-msg-gap">' + esc(s.label) + '</span>' : esc(s.options[a[i]].text); }).join(' ');
      return '<div class="lab-compose"><div>' + c.slots.map(function (s, si) {
        var top = Math.max.apply(null, s.options.map(function (o) { return o.points; }));
        return '<fieldset><legend>' + esc(s.label) + '</legend>' + s.options.map(function (o, oi) {
          var on = a[si] === oi, cls = on ? ' is-on' : '';
          if (done) cls += on ? ' is-p' + (o.points === top ? 3 : o.points > 0 ? 1 : 0) : o.points === top ? ' is-key' : '';
          return '<button type="button" class="lab-pick' + cls + '" data-slot="' + si + '" data-opt="' + oi + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (done ? ' disabled' : '') + '><span>' + esc(o.text) + '</span>' +
            (done && (on || o.points === top) ? '<small><b>' + (o.points === top ? 'Strongest.' : o.points > 0 ? 'Workable.' : 'Weak.') + '</b>' + (o.why ? ' ' + esc(o.why) : '') + '</small>' : '') + '</button>';
        }).join('') + '</fieldset>';
      }).join('') + '</div><figure class="lab-msg lx-island"><figcaption><span>Draft</span>' + esc(c.to || 'Your message') + '</figcaption><p>' + msg + '</p></figure></div>';
    },
  };
  var SUBMIT = { spot: 'Lock in your picks', order: 'Lock in the order', sort: 'Lock in the sort', allocate: 'Commit the team', compose: 'Send the draft for review' };
  var HINT = { spot: 'Tap a line to pick it, and again to let it go.', order: 'Move each step up or down.', sort: 'Choose a place for every item.', allocate: 'A task gets done only if it has everyone it takes.', compose: 'Choose one line for each part.' };
  function challengeHtml(e, fresh) {
    var c = e.c, a = run.ch[c.id], done = a != null, g = done ? grade(c, a) : null, now = done ? a : draftOf(c);
    if (!done && run.skip && run.skip[c.id]) return '';
    return '<section class="lab-dec lab-ch' + (done ? ' is-done' : ' is-open') + '" data-c="' + esc(c.id) + '" data-type="' + esc(c.type) + '">' +
      '<p class="lab-dec-k"><span>Turn ' + turnNo(e) + ' of ' + turns.length + '</span>Hands-on · ' + esc(compLabel(c.comp)) + '</p>' +
      '<h3>' + esc(c.title) + '</h3><p class="lab-ch-p">' + esc(c.prompt) + '</p>' + BODY[c.type](c, now, done) +
      (done ? '<div class="lab-coach' + (fresh ? ' is-fresh' : '') + '" tabindex="-1"><p class="lab-k"><span>' + (g.frac === 1 ? 'Clean work' : g.frac >= 0.6 ? 'Mostly there' : 'Worth another look') + '</span><b>' + g.got + ' of ' + g.max + ' points</b></p><p>' + esc(c.debrief) + '</p>' + refsHtml(c.refs) + '</div>'
        : '<div class="lab-dec-foot"><button type="button" class="sx-btn sx-btn-primary" data-submit' + (readyOf(c, now) ? '' : ' disabled') + '>' + SUBMIT[c.type] + '</button><span class="lab-hint">' + HINT[c.type] + '</span></div>') +
      '</section>';
  }
  // a tap inside an open drill: change the draft, redraw the drill, keep the focus where it was
  function drillClick(sec, t) {
    var e = turns.filter(function (x) { return x.t === 'c' && x.c.id === sec.getAttribute('data-c'); })[0]; if (!e) return false;
    var c = e.c, a = draftOf(c), b, focus = null;
    if ((b = t.closest('[data-submit]'))) {
      if (!readyOf(c, a)) return true;
      run.ch[c.id] = a.slice(); delete draft[c.id]; save(); track('lab_drill', { drill: c.id, score: grade(c, run.ch[c.id]).got });
      play(false, 'c:' + c.id); return true;
    }
    if ((b = t.closest('[data-line]'))) {
      var i = +b.getAttribute('data-line'), at = a.indexOf(i);
      if (at >= 0) a.splice(at, 1); else if (a.length < hitsOf(c)) a.push(i); else { say('You have picked ' + hitsOf(c) + '. Let one go to pick another.'); return true; }
      focus = '[data-line="' + i + '"]'; say(a.length + ' of ' + hitsOf(c) + ' selected');
    } else if ((b = t.closest('[data-mv]'))) {
      var pos = +b.getAttribute('data-pos'), to = pos + (+b.getAttribute('data-mv'));
      if (to < 0 || to >= a.length) return true;
      var tmp = a[pos]; a[pos] = a[to]; a[to] = tmp;
      focus = '[data-pos="' + to + '"][data-mv="' + b.getAttribute('data-mv') + '"]'; say('Now step ' + (to + 1) + ' of ' + a.length + ': ' + c.items[a[to]].text);
    } else if ((b = t.closest('[data-bk]'))) {
      var item = +b.getAttribute('data-item'), bk = b.getAttribute('data-bk');
      a[item] = a[item] === bk ? null : bk;
      focus = '[data-item="' + item + '"][data-bk="' + bk + '"]'; say(a[item] ? 'Placed in: ' + bucketLabel(c, bk) : 'No place chosen');
    } else if ((b = t.closest('[data-st]'))) {
      var task = +b.getAttribute('data-task'), dir = +b.getAttribute('data-st');
      if (dir > 0 && sum(a) >= c.budget) return true;
      a[task] = Math.max(0, a[task] + dir);
      focus = '[data-task="' + task + '"][data-st="' + dir + '"]'; say(c.tasks[task].label + ': ' + a[task] + '. ' + (c.budget - sum(a)) + ' of ' + c.budget + ' ' + c.unit + ' still to place');
    } else if ((b = t.closest('[data-slot]'))) {
      a[+b.getAttribute('data-slot')] = +b.getAttribute('data-opt');
      focus = '[data-slot="' + b.getAttribute('data-slot') + '"][data-opt="' + b.getAttribute('data-opt') + '"]';
      say('Draft: ' + c.slots.map(function (sl, k) { return a[k] == null ? '(' + sl.label + ')' : sl.options[a[k]].text; }).join(' '));
    } else return false;
    sec.insertAdjacentHTML('afterend', challengeHtml(e, false));
    var fresh = sec.nextElementSibling; sec.parentNode.removeChild(sec);
    var f = focus && fresh.querySelector(focus);
    if (f && f.disabled) f = fresh.querySelector(focus.replace(/\[data-(mv|st)="[^"]*"\]/, '') + ':not([disabled])');
    if (f) f.focus({ preventScroll: true });
    return true;
  }

  /* ---------------- the stage on screen ---------------- */
  function railHtml(st) {
    var made = turns.filter(isDone).length;
    return '<aside class="lab-rail" aria-label="Exercise status">' +
      '<p class="lab-rail-k">' + esc(lab.eyebrow) + '</p><b class="lab-rail-t">' + esc(lab.title) + '</b>' +
      '<div class="lab-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + turns.length + '" aria-valuenow="' + made + '" aria-label="Turns played"><span style="width:' + Math.round(100 * made / turns.length) + '%"></span></div>' +
      '<ol class="lab-timeline">' + lab.stages.map(function (s, i) {
        var state = i < run.stage ? 'is-done' : i === run.stage ? 'is-now' : 'is-next', open = i <= run.stage;
        return '<li class="' + state + (i === cur ? ' is-cur' : '') + '"><button type="button" data-go="' + i + '"' + (open ? '' : ' disabled') + (i === cur ? ' aria-current="step"' : '') + '>' +
          '<span class="lab-tl-dot" aria-hidden="true"></span><span class="lab-tl-c">' + (open ? esc(s.clock) : 'Inject ' + (i + 1)) + '</span><span class="lab-tl-p">' + (open ? esc(s.phase) : 'Still to come') + '</span></button></li>';
      }).join('') + '</ol>' +
      '<div class="lab-meters">' + lab.meters.map(function (m) {
        var v = st.meters[m.id], from = prevMeters && prevMeters[m.id] != null ? prevMeters[m.id] : v, d = v - from;
        return '<div class="lab-meter" data-level="' + level(m, v) + '"><p><span>' + esc(m.label) + '</span><b>' + v + (m.unit ? ' ' + esc(m.unit) : '') + '<small> of ' + m.max + '</small>' +
          (d ? '<i class="lab-meter-d ' + (d > 0 ? 'is-bad' : 'is-good') + '">' + (d > 0 ? '+' : '−') + Math.abs(d) + '</i>' : '') + '</b></p>' +
          '<div><span style="width:' + Math.round(100 * from / m.max) + '%" data-w="' + Math.round(100 * v / m.max) + '"></span></div></div>';
      }).join('') + '</div>' +
      '<p class="lab-score">Score so far <b>' + st.got + ' / ' + st.max + '</b></p>' +
      '<button type="button" class="lab-link" data-lab-exit>Save and leave</button></aside>';
  }
  // bars drawn at their old value move to the new one, so a change is seen happening
  function settle() {
    var bars = app.querySelectorAll('[data-w]');
    var go = function () { Array.prototype.forEach.call(bars, function (b) { b.style.width = b.getAttribute('data-w') + '%'; }); };
    if (calm) go(); else requestAnimationFrame(function () { requestAnimationFrame(go); });
  }

  /* fresh: 'stage' when the stage has just been reached, 'd:<id>' or 'c:<id>' for the turn just played */
  function play(focusTop, fresh) {
    var s = lab.stages[cur], st = walk(run.picks, run.ch), ei = enterIdx[cur], entry = walk(run.picks, run.ch, ei + 1), isNew = fresh === 'stage';
    var seq = turns.filter(function (t) { return t.si === cur; }), open = -1;
    seq.forEach(function (t, k) { if (open < 0 && !isDone(t)) open = k; });
    var decided = open < 0;
    var h = '<div class="sx-wrap lab-play">' + railHtml(st) + '<article class="lab-main' + (isNew ? ' is-fresh' : '') + '">' +
      '<header class="lab-stage-head"><p class="lab-clock"><span>' + esc(s.clock) + '</span>' + esc(s.phase) + ' · Inject ' + (cur + 1) + ' of ' + lab.stages.length + '</p>' +
      '<h2 tabindex="-1" id="lab-stage-h">' + esc(s.title) + '</h2></header>' +
      '<div class="lab-inject">' + paras(s.inject) + (s.variants || []).filter(function (v) { return shows(v, entry.flags); }).map(function (v) { return '<div class="lab-variant">' + paras(v.text) + '</div>'; }).join('') + '</div>' +
      (board ? boardFigure(entry.board, isNew ? B.diff(walk(run.picks, run.ch, ei).board, entry.board) : null, 'As of ' + s.clock, isNew, entry.said, 's' + cur) : '') +
      ((s.artifacts || []).length ? '<div class="lab-artifacts">' + s.artifacts.map(function (a) { return artifactHtml(a, isNew); }).join('') + '</div>' : '') +
      (run.team && (s.discuss || []).length ? '<div class="lab-discuss"><p class="lab-k">Discuss before you decide</p><ul>' + s.discuss.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul></div>' : '');
    seq.forEach(function (t, k) {
      if (!decided && k > open) return;
      h += t.t === 'd' ? decisionHtml(t, fresh === 'd:' + t.d.id) : challengeHtml(t, fresh === 'c:' + t.c.id);
    });
    if (decided) {
      var last = cur === lab.stages.length - 1;
      h += '<div class="lab-foot"><button type="button" class="sx-btn sx-btn-primary" data-next>' + (last ? 'See the after-action report' : 'Next inject') + ' <span class="sx-arrow" aria-hidden="true">→</span></button>' +
        (last ? '' : '<span class="lab-hint">The clock moves on.</span>') + '</div>';
    }
    app.innerHTML = h + '</article></div>';
    settle(); prevMeters = st.meters;
    if (focusTop) { var hd = document.getElementById('lab-stage-h'); window.scrollTo(0, Math.max(0, app.getBoundingClientRect().top + window.pageYOffset - 84)); if (hd) hd.focus({ preventScroll: true }); }
    else if (fresh) {
      var sec = app.querySelector(fresh.charAt(0) === 'd' ? '.lab-dec[data-d="' + fresh.slice(2) + '"]' : '.lab-ch[data-c="' + fresh.slice(2) + '"]');
      var res = sec && sec.querySelector('.lab-result, .lab-coach');
      if (res) { res.focus({ preventScroll: true }); res.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); }
    }
  }

  function commit(id) {
    var x = all.filter(function (y) { return y.d.id === id; })[0]; if (!x || sel.length !== (x.d.pick || 1)) return;
    run.picks[id] = sel.slice().sort(); sel = [];
    save(); play(false, 'd:' + id);
  }

  /* ---------------- after-action report ---------------- */
  function radar(st) {
    var cs = lab.competencies, n = cs.length, cx = 200, cy = 152, R = 92, pts = [], h = '', said = [];
    var at = function (i, r) { var a = -Math.PI / 2 + 2 * Math.PI * i / n; return [f1(cx + r * Math.cos(a)), f1(cy + r * Math.sin(a))]; };
    [1 / 3, 2 / 3, 1].forEach(function (f) { h += '<polygon class="lab-radar-ring" points="' + cs.map(function (c, i) { return at(i, R * f).join(','); }).join(' ') + '"/>'; });
    cs.forEach(function (c, i) {
      var v = st.comp[c.id], p = v.max ? v.got / v.max : 0, e = at(i, R), l = at(i, R + 14), w = c.label.split(' '), half = Math.ceil(w.length / 2);
      var lines = w.length > 2 ? [w.slice(0, half).join(' '), w.slice(half).join(' ')] : [c.label];
      var anchor = Math.abs(l[0] - cx) < 8 ? 'middle' : l[0] > cx ? 'start' : 'end', y = l[1] + (l[1] < cy - 10 ? -(lines.length - 1) * 13 - 2 : l[1] > cy + 10 ? 11 : 4);
      pts.push(at(i, Math.max(5, R * p))); said.push(c.label + ' ' + v.got + ' of ' + v.max);
      h += '<line class="lab-radar-axis" x1="' + cx + '" y1="' + cy + '" x2="' + e[0] + '" y2="' + e[1] + '"/><text class="lab-radar-l" text-anchor="' + anchor + '" y="' + y + '">' +
        lines.map(function (t, k) { return '<tspan x="' + l[0] + '"' + (k ? ' dy="13"' : '') + '>' + esc(t) + '</tspan>'; }).join('') + '</text>';
    });
    h += '<polygon class="lab-radar-v" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/>' + pts.map(function (p) { return '<circle class="lab-radar-d" cx="' + p[0] + '" cy="' + p[1] + '" r="3.5"/>'; }).join('');
    return '<svg class="lab-radar" viewBox="0 0 400 300" role="img" aria-label="Score by competency. ' + esc(said.join('. ')) + '.">' + h + '</svg>';
  }
  // one meter over the run, as steps: yours against the strongest run
  function trajectory(m, you, best) {
    var w = 340, h = 132, l = 10, r = 46, t = 16, b = 16, n = Math.max(1, you.length - 1), top = Math.max(1, Math.max.apply(null, you.concat(best))) * 1.12;
    var x = function (i) { return f1(l + (w - l - r) * i / n); }, y = function (v) { return f1(t + (h - t - b) * (1 - v / top)); };
    var path = function (a) { return 'M' + x(0) + ' ' + y(a[0]) + a.slice(1).map(function (v, i) { return 'H' + x(i + 1) + 'V' + y(v); }).join(''); };
    var ye = you[you.length - 1], be = best[best.length - 1], gap = Math.abs(y(ye) - y(be)) < 13, unit = m.unit ? ' ' + m.unit : '';
    return '<figure class="lab-traj" data-level="' + level(m, ye) + '"><figcaption>' + esc(m.label) + '<small>You ended at <b>' + ye + esc(unit) + '</b>. The strongest run ends at <b>' + be + esc(unit) + '</b>.</small></figcaption>' +
      '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(m.label) + ' after each decision: your run ended at ' + ye + ', the strongest run at ' + be + '.">' +
      '<path class="lab-traj-base" d="M' + l + ' ' + y(0) + 'H' + (w - r) + '"/><path class="lab-traj-best" d="' + path(best) + '"/><path class="lab-traj-you" d="' + path(you) + '"/>' +
      '<circle class="lab-traj-best-d" cx="' + x(n) + '" cy="' + y(be) + '" r="3.5"/><circle class="lab-traj-you-d" cx="' + x(n) + '" cy="' + y(ye) + '" r="4.5"/>' +
      '<text class="lab-traj-you-t" x="' + (w - r + 9) + '" y="' + (y(ye) + (gap && ye >= be ? -4 : 4)) + '">' + ye + '</text>' +
      (ye !== be ? '<text class="lab-traj-best-t" x="' + (w - r + 9) + '" y="' + (y(be) + (gap ? 13 : 4)) + '">' + be + '</text>' : '') + '</svg></figure>';
  }
  function report() {
    var st = walk(run.picks, run.ch), pct = st.max ? Math.round(100 * st.got / st.max) : 0;
    var band = lab.bands.slice().sort(function (a, b) { return b.min - a.min; }).filter(function (b) { return pct >= b.min; })[0] || lab.bands[0];
    if (!run.done) {
      run.done = true; run.t1 = Date.now(); mine.runs = (mine.runs || 0) + 1;
      if (!mine.best || pct > mine.best.pct) mine.best = { pct: pct, t: run.t1, label: band.label };
      save(); track('lab_complete', { score: pct, mode: run.team ? 'team' : 'solo' });
      document.dispatchEvent(new CustomEvent('lx:lab', { detail: { slug: lab.slug, pct: pct, got: st.got, max: st.max } }));
    }
    var when = new Date(run.t1 || Date.now()).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    var weak = {}, review = [];
    var addRefs = function (refs) { (refs || []).forEach(function (r) { if (!weak[r.url]) { weak[r.url] = 1; review.push(r); } }); };
    turns.forEach(function (x) {
      if (x.t === 'd') { if (rate(x.d, run.picks[x.d.id] || []) < 3) addRefs(x.d.refs); }
      else if (run.ch[x.c.id] != null && grade(x.c, run.ch[x.c.id]).frac < 1) addRefs(x.c.refs);
    });
    var outcomes = (lab.outcomes || []).filter(function (o) { return shows(o, st.flags); });
    var best = walk(strongest(), {}), series = function (trail, id) { return [meterOf[id].start].concat(trail.filter(function (p) { return p.e.t === 'd'; }).map(function (p) { return p.meters[id]; })); };
    var rated = {}; st.trail.forEach(function (p) { rated[p.e.t === 'd' ? p.e.d.id : p.e.c.id] = p.rate; });
    var meters = '<div class="lab-meters is-wide">' + lab.meters.map(function (m) {
      var v = st.meters[m.id];
      return '<div class="lab-meter" data-level="' + level(m, v) + '"><p><span>' + esc(m.label) + '</span><b>' + v + (m.unit ? ' ' + esc(m.unit) : '') + '<small> of ' + m.max + '</small></b></p><div><span style="width:' + Math.round(100 * v / m.max) + '%"></span></div></div>';
    }).join('') + '</div>';
    app.innerHTML = '<div class="sx-wrap lab-aar">' +
      '<header class="lab-aar-head"><p class="sx-eyebrow">After-action report</p><h2 tabindex="-1" id="lab-aar-h">' + esc(lab.title) + '</h2>' +
      '<p class="lab-aar-meta">' + esc(lab.eyebrow) + ' · ' + (run.team ? 'Team run' : 'Solo run') + ' · ' + esc(when) + '</p></header>' +
      '<div class="lab-aar-top"><div class="lab-ring" style="--v:' + pct + '" role="img" aria-label="Score ' + pct + ' percent"><b>' + pct + '%</b><small>' + st.got + ' of ' + st.max + ' points</small></div>' +
      '<div><h3>' + esc(band.label) + '</h3><p>' + esc(band.text) + '</p></div></div>' +
      '<h3 class="lab-h">By competency</h3><div class="lab-comp-grid"><div class="lab-radar-box lx-island">' + radar(st) + '</div><div class="lab-comps">' + lab.competencies.map(function (c) {
        var v = st.comp[c.id], p = v.max ? Math.round(100 * v.got / v.max) : 0;
        return '<div class="lab-comp" data-level="' + (p >= 80 ? 'ok' : p >= 55 ? 'warn' : 'bad') + '"><p><span>' + esc(c.label) + '</span><b>' + v.got + ' / ' + v.max + '</b></p><div><span style="width:' + p + '%"></span></div><small>' + esc(c.blurb || '') + '</small></div>';
      }).join('') + '</div></div>' +
      '<h3 class="lab-h">The run, turn by turn</h3><ol class="lab-strip">' + lab.stages.map(function (s, si) {
        return '<li><small>' + esc(s.clock) + '</small><b>' + esc(s.phase) + '</b><span>' + turns.filter(function (t) { return t.si === si; }).map(function (t) {
          var id = t.t === 'd' ? t.d.id : t.c.id, r = rated[id];
          return r == null ? '' : '<i class="is-p' + r + (t.t === 'c' ? ' is-drill' : '') + '" title="Turn ' + turnNo(t) + ': ' + esc(t.t === 'd' ? RATING[r] + ' move' : 'Hands-on, ' + RATING[r].toLowerCase()) + '"></i>';
        }).join('') + '</span></li>';
      }).join('') + '</ol><p class="lab-strip-key"><span class="is-p3">Strong</span><span class="is-p2">Reasonable</span><span class="is-p1">Weak</span><span class="is-p0">Costly</span><span class="is-drill">Square: hands-on</span></p>' +
      '<h3 class="lab-h">Your run against the strongest run</h3><p class="lab-traj-note">Each step is a decision. The solid line is your run; the dashed line is what the strongest choices would have cost.</p>' +
      '<div class="lab-trajs">' + lab.meters.map(function (m) { return trajectory(m, series(st.trail, m.id), series(best.trail, m.id)); }).join('') + '</div>' +
      '<h3 class="lab-h">How it ended</h3>' + (board ? boardFigure(st.board, null, 'At the end of the exercise', false, [], 'end') : '') + meters +
      (outcomes.length ? '<ul class="lab-outcomes">' + outcomes.map(function (o) { return '<li>' + esc(o.text) + '</li>'; }).join('') + '</ul>' : '') +
      '<h3 class="lab-h">Your turns</h3><ol class="lab-log">' + turns.map(function (x) {
        var s = lab.stages[x.si];
        if (x.t === 'c') {
          var a = run.ch[x.c.id]; if (a == null) return '';
          var g = grade(x.c, a);
          return '<li><p class="lab-log-k">' + esc(s.clock) + ' · ' + esc(s.phase) + ' · Hands-on</p><p class="lab-log-q">' + esc(x.c.title) + '</p>' +
            '<p class="lab-log-a"><span class="lab-tag is-p' + Math.round(3 * g.frac) + '">' + g.got + ' of ' + g.max + '</span>' + esc(x.c.debrief) + '</p></li>';
        }
        var d = x.d, chosen = run.picks[d.id] || [], r = rate(d, chosen);
        var better = d.options.filter(function (o, i) { return o.points === 3 && chosen.indexOf(i) < 0; });
        return '<li><p class="lab-log-k">' + esc(s.clock) + ' · ' + esc(s.phase) + '</p><p class="lab-log-q">' + esc(d.prompt) + '</p>' +
          chosen.map(function (i) { return '<p class="lab-log-a"><span class="lab-tag is-p' + d.options[i].points + '">' + RATING[d.options[i].points] + '</span>' + esc(d.options[i].text) + '</p>'; }).join('') +
          (r < 3 && better.length ? '<p class="lab-log-best"><b>Stronger:</b> ' + better.map(function (o) { return esc(o.text); }).join(' · ') + '</p>' : '') + '</li>';
      }).join('') + '</ol>' +
      '<h3 class="lab-h">What to take away</h3><ul class="lx-checklist">' + lab.takeaways.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      (review.length ? '<h3 class="lab-h">Lessons worth another look</h3><p class="lab-review">' + review.map(function (r) { return '<a class="lx-chip" href="' + ROOT + esc(r.url) + '">' + esc(r.title) + '</a>'; }).join('') + '</p>' : '') +
      '<div class="lab-aar-actions"><button type="button" class="sx-btn sx-btn-primary" data-lab-print>Print or save the report</button>' +
      '<button type="button" class="sx-btn sx-btn-ghost" data-lab-again>Run it again</button><a class="sx-btn sx-btn-ghost" href="' + ROOT + 'labs/">All labs</a></div>' +
      '<p class="lab-sources"><b>Sources.</b> ' + lab.sources.map(esc).join(' · ') + '. This exercise is training, not legal advice.</p></div>';
    window.scrollTo(0, Math.max(0, app.getBoundingClientRect().top + window.pageYOffset - 84));
    var hd = document.getElementById('lab-aar-h'); if (hd) hd.focus({ preventScroll: true });
  }

  /* ---------------- wiring ---------------- */
  // a visitor gets one free lab; any other start shows the free-account prompt
  var mayRun = function () { return !window.AivricGate || window.AivricGate.allow('lab', lab.slug); };
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement; if (!t) return;
    var b;
    if (t.closest('[data-lab-gate]')) { e.preventDefault(); window.AivricGate.show('lab', lab.slug); return; }
    if (t.closest('[data-lab-start], [data-lab-fresh], [data-lab-again]') && !mayRun()) { e.preventDefault(); return; }
    if ((b = t.closest('[data-lab-start]'))) { e.preventDefault(); begin(b.getAttribute('data-resume') === '1'); return; }
    if (t.closest('[data-lab-fresh]')) { mine.run = null; save(); begin(false); return; }
    if (!run) return;
    if (t.closest('[data-lab-go]')) { play(true, 'stage'); return; }
    if ((b = t.closest('.lab-ch.is-open')) && drillClick(b, t)) return;
    if ((b = t.closest('.lab-opt')) && !b.disabled) {
      var sec = b.closest('.lab-dec'), x = all.filter(function (y) { return y.d.id === sec.getAttribute('data-d'); })[0], i = +b.getAttribute('data-o'), pick = x.d.pick || 1, at = sel.indexOf(i);
      if (pick === 1) sel = at >= 0 ? [] : [i];
      else if (at >= 0) sel.splice(at, 1);
      else if (sel.length < pick) sel.push(i);
      else return;
      sec.querySelectorAll('.lab-opt').forEach(function (o) { var on = sel.indexOf(+o.getAttribute('data-o')) >= 0; o.classList.toggle('is-on', on); o.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      sec.querySelector('[data-commit]').disabled = sel.length !== pick;
      return;
    }
    if ((b = t.closest('[data-commit]'))) { commit(b.closest('.lab-dec').getAttribute('data-d')); return; }
    if (t.closest('[data-next]')) {
      if (cur === lab.stages.length - 1) { report(); return; }
      var reached = cur + 1 > run.stage;
      cur++; if (reached) run.stage = cur; sel = []; save(); play(true, reached ? 'stage' : null); return;
    }
    if ((b = t.closest('[data-go]')) && !b.disabled) { cur = +b.getAttribute('data-go'); sel = []; play(true, null); return; }
    if (t.closest('[data-lab-exit]')) { save(); run = null; briefing(); window.scrollTo(0, 0); return; }
    if (t.closest('[data-lab-print]')) { window.print(); return; }
    if (t.closest('[data-lab-again]')) { mine.run = null; save(); begin(false); return; }
  });
  // results arrived from the account: show them on the briefing
  document.addEventListener('lx:labs', function () { absorb(); if (!run) briefing(); });
  briefing();
})();
