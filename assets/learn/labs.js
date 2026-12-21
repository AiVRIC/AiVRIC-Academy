/* AiVRIC Learning: the lab player. A lab is a tabletop exercise read from lx-data.lab (see content/labs/<slug>/lab.json
   and tools/review-labs.mjs for the shape). The page arrives with the briefing as plain HTML; this script runs the
   exercise in its place: injects on a scenario clock, decisions that cannot be undone, consequences that carry forward
   through flags and meters, and an after-action report at the end.
   Storage: localStorage "aivric.labs.v1" = { labs: { <slug>: { run: { picks, stage, team }, best: { pct, t }, runs } } }.
   Signed in, the best score and the number of runs are also saved to the account (account.js, on the lx:lab event).
   Everything is derived by replaying the picks, so a run can be resumed or reviewed at any point.
   A visitor without an account can run one lab (their first); starting any other asks them to create a free account
   (assets/learn/gate.js). Signed-in learners can run them all. */
(function () {
  'use strict';
  var data = {};
  try { data = JSON.parse(document.getElementById('lx-data').textContent); } catch (e) { return; }
  var lab = data.lab, app = document.getElementById('lab-app'), brief = document.getElementById('lab-brief');
  var KEY = 'aivric.labs.v1', store = { labs: {} };
  try { var s0 = JSON.parse(localStorage.getItem(KEY)); if (s0 && s0.labs) store = s0; } catch (e) {}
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
    var cur = null; try { cur = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    if (!cur || !cur.labs) return;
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

  var all = [];                                   // every decision, in order, with where it sits
  lab.stages.forEach(function (s, si) { s.decisions.forEach(function (d) { all.push({ d: d, si: si }); }); });
  var meterOf = {}; lab.meters.forEach(function (m) { meterOf[m.id] = m; });
  var RATING = ['Costly', 'Weak', 'Reasonable', 'Strong'], KIND = { log: 'Log', email: 'Email', chat: 'Chat', ticket: 'Ticket', note: 'Note' };

  function topPoints(d) { return d.options.map(function (o) { return o.points; }).sort(function (a, b) { return b - a; }).slice(0, d.pick || 1).reduce(function (a, b) { return a + b; }, 0); }
  /* the state of the exercise after the picks made so far; upTo limits it to the stages before that index */
  function replay(picks, upTo) {
    var st = { flags: {}, meters: {}, got: 0, max: 0, comp: {}, answered: 0 };
    lab.meters.forEach(function (m) { st.meters[m.id] = m.start; });
    lab.competencies.forEach(function (c) { st.comp[c.id] = { got: 0, max: 0 }; });
    all.forEach(function (x) {
      var chosen = picks[x.d.id];
      if (!chosen || (upTo != null && x.si >= upTo)) return;
      var top = topPoints(x.d);
      st.answered++; st.max += top; st.comp[x.d.comp].max += top;
      chosen.forEach(function (i) {
        var o = x.d.options[i]; if (!o) return;
        st.got += o.points; st.comp[x.d.comp].got += o.points;
        (o.flags || []).forEach(function (f) { st.flags[f] = 1; });
        Object.keys(o.effects || {}).forEach(function (k) { if (meterOf[k]) st.meters[k] = Math.max(0, Math.min(meterOf[k].max, st.meters[k] + o.effects[k])); });
      });
    });
    return st;
  }
  var shows = function (v, flags) { return v.when ? !!flags[v.when] : v.unless ? !flags[v.unless] : true; };
  var level = function (m, v) { var r = (v - 0) / (m.max || 1); return r < 0.34 ? 'ok' : r < 0.67 ? 'warn' : 'bad'; };
  var rate = function (d, chosen) {                 // 0..3 for the decision as a whole
    var got = chosen.reduce(function (n, i) { return n + d.options[i].points; }, 0), top = topPoints(d);
    return top ? Math.round(3 * got / top) : 0;
  };

  var run = null, cur = 0, sel = [];               // the run in progress, the stage on screen, the options picked but not committed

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
    var team = document.querySelector('[data-lab-team]');
    if (resume && mine.run && !mine.run.done) run = mine.run;
    else { run = mine.run = { picks: {}, stage: 0, team: !!(team && team.checked), t0: Date.now() }; track('lab_start', { mode: run.team ? 'team' : 'solo' }); }
    cur = Math.min(run.stage || 0, lab.stages.length - 1); sel = []; save();
    if (brief) brief.hidden = true; app.hidden = false;
    play(true);
  }

  /* ---------------- the exercise ---------------- */
  function decisionHtml(d, n) {
    var chosen = run.picks[d.id], pick = d.pick || 1, done = !!chosen;
    var comp = lab.competencies.filter(function (c) { return c.id === d.comp; })[0] || { label: '' };
    var opts = d.options.map(function (o, i) {
      var on = done ? chosen.indexOf(i) >= 0 : sel.indexOf(i) >= 0, tag = '';
      if (done && on) tag = '<span class="lab-tag is-p' + o.points + '">' + RATING[o.points] + '</span>';
      else if (done && o.points === 3) tag = '<span class="lab-tag is-best">Strongest</span>';
      return '<button type="button" class="lab-opt' + (on ? ' is-on' : '') + (done && on ? ' is-p' + o.points : '') + '" data-o="' + i + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (done ? ' disabled' : '') + '>' +
        '<span class="lab-opt-l">' + 'ABCDEFGH'[i] + '</span><span class="lab-opt-t">' + esc(o.text) + '</span>' + tag + '</button>';
    }).join('');
    var h = '<section class="lab-dec' + (done ? ' is-done' : ' is-open') + '" data-d="' + esc(d.id) + '">' +
      '<p class="lab-dec-k">Decision ' + n + ' of ' + all.length + ' · ' + esc(comp.label) + (pick > 1 ? ' · choose ' + pick : '') + '</p>' +
      '<h3>' + esc(d.prompt) + '</h3><div class="lab-opts" role="group" aria-label="Options">' + opts + '</div>';
    if (!done) {
      h += '<div class="lab-dec-foot"><button type="button" class="sx-btn sx-btn-primary" data-commit' + (sel.length === pick ? '' : ' disabled') + '>Commit the decision</button>' +
        '<span class="lab-hint">' + (pick > 1 ? 'You have time for ' + pick + '. ' : '') + 'Once committed it stands, as it would in the room.</span></div>';
    } else {
      // the meter change this decision caused
      var deltas = {};
      chosen.forEach(function (i) { var e = d.options[i].effects || {}; Object.keys(e).forEach(function (k) { deltas[k] = (deltas[k] || 0) + e[k]; }); });
      var chips = Object.keys(deltas).filter(function (k) { return deltas[k] && meterOf[k]; }).map(function (k) {
        var m = meterOf[k], v = deltas[k];
        return '<span class="' + (v > 0 ? 'is-bad' : 'is-good') + '">' + (v > 0 ? '+' : '−') + Math.abs(v) + (m.unit ? ' ' + esc(m.unit) : '') + ' ' + esc(m.label.toLowerCase()) + '</span>';
      }).join('');
      var got = chosen.reduce(function (s, i) { return s + d.options[i].points; }, 0);
      h += '<div class="lab-result" tabindex="-1"><p class="lab-k">What happens</p>' +
        chosen.map(function (i) { return '<p>' + esc(d.options[i].result) + '</p>'; }).join('') +
        (chips ? '<p class="lab-deltas">' + chips + '</p>' : '') + '</div>' +
        '<div class="lab-coach"><p class="lab-k">What strong responders do <b>' + got + ' of ' + topPoints(d) + ' points</b></p><p>' + esc(d.coach) + '</p>' +
        ((d.refs || []).length ? '<p class="lab-refs">Taught in ' + d.refs.map(function (r) { return '<a href="' + ROOT + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.title) + '</a>'; }).join(' and ') + '</p>' : '') + '</div>';
    }
    return h + '</section>';
  }

  function railHtml(st) {
    var answered = Object.keys(run.picks).length;
    return '<aside class="lab-rail" aria-label="Exercise status">' +
      '<p class="lab-rail-k">' + esc(lab.eyebrow) + '</p><b class="lab-rail-t">' + esc(lab.title) + '</b>' +
      '<div class="lab-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + all.length + '" aria-valuenow="' + answered + '" aria-label="Decisions made"><span style="width:' + Math.round(100 * answered / all.length) + '%"></span></div>' +
      '<ol class="lab-timeline">' + lab.stages.map(function (s, i) {
        var state = i < run.stage ? 'is-done' : i === run.stage ? 'is-now' : 'is-next', open = i <= run.stage;
        return '<li class="' + state + (i === cur ? ' is-cur' : '') + '"><button type="button" data-go="' + i + '"' + (open ? '' : ' disabled') + (i === cur ? ' aria-current="step"' : '') + '>' +
          '<span class="lab-tl-dot" aria-hidden="true"></span><span class="lab-tl-c">' + (open ? esc(s.clock) : 'Inject ' + (i + 1)) + '</span><span class="lab-tl-p">' + (open ? esc(s.phase) : 'Still to come') + '</span></button></li>';
      }).join('') + '</ol>' +
      '<div class="lab-meters">' + lab.meters.map(function (m) {
        var v = st.meters[m.id];
        return '<div class="lab-meter" data-level="' + level(m, v) + '"><p><span>' + esc(m.label) + '</span><b>' + v + (m.unit ? ' ' + esc(m.unit) : '') + '<small> of ' + m.max + '</small></b></p><div><span style="width:' + Math.round(100 * v / m.max) + '%"></span></div></div>';
      }).join('') + '</div>' +
      '<p class="lab-score">Score so far <b>' + st.got + ' / ' + st.max + '</b></p>' +
      '<button type="button" class="lab-link" data-lab-exit>Save and leave</button></aside>';
  }

  function play(focusTop) {
    var s = lab.stages[cur], st = replay(run.picks), flags = replay(run.picks, cur).flags;
    var first = 0; for (var i = 0; i < all.length; i++) { if (all[i].si === cur) { first = i; break; } }
    var open = -1;                                 // the first decision of this stage not yet committed
    s.decisions.forEach(function (d, k) { if (open < 0 && !run.picks[d.id]) open = k; });
    var decided = open < 0;
    var h = '<div class="sx-wrap lab-play">' + railHtml(st) + '<article class="lab-main">' +
      '<header class="lab-stage-head"><p class="lab-clock"><span>' + esc(s.clock) + '</span>' + esc(s.phase) + ' · Inject ' + (cur + 1) + ' of ' + lab.stages.length + '</p>' +
      '<h2 tabindex="-1" id="lab-stage-h">' + esc(s.title) + '</h2></header>' +
      '<div class="lab-inject">' + paras(s.inject) + (s.variants || []).filter(function (v) { return shows(v, flags); }).map(function (v) { return '<div class="lab-variant">' + paras(v.text) + '</div>'; }).join('') + '</div>' +
      ((s.artifacts || []).length ? '<div class="lab-artifacts">' + s.artifacts.map(function (a) {
        return '<figure class="lab-art lx-island" data-kind="' + esc(a.kind) + '"><figcaption><span>' + esc(KIND[a.kind] || 'Note') + '</span>' + esc(a.title) + (a.from ? '<small>' + esc(a.from) + '</small>' : '') + '</figcaption><pre>' + esc(a.body) + '</pre></figure>';
      }).join('') + '</div>' : '') +
      (run.team && (s.discuss || []).length ? '<div class="lab-discuss"><p class="lab-k">Discuss before you decide</p><ul>' + s.discuss.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul></div>' : '');
    s.decisions.forEach(function (d, k) { if (decided || k <= open) h += decisionHtml(d, first + k + 1); });
    if (decided) {
      var last = cur === lab.stages.length - 1;
      h += '<div class="lab-foot"><button type="button" class="sx-btn sx-btn-primary" data-next>' + (last ? 'See the after-action report' : 'Next inject') + ' <span class="sx-arrow" aria-hidden="true">→</span></button>' +
        (last ? '' : '<span class="lab-hint">The clock moves on.</span>') + '</div>';
    }
    app.innerHTML = h + '</article></div>';
    if (focusTop) { var hd = document.getElementById('lab-stage-h'); window.scrollTo(0, Math.max(0, app.getBoundingClientRect().top + window.pageYOffset - 84)); if (hd) hd.focus({ preventScroll: true }); }
  }

  function commit(id) {
    var x = all.filter(function (y) { return y.d.id === id; })[0]; if (!x || sel.length !== (x.d.pick || 1)) return;
    run.picks[id] = sel.slice().sort(); sel = [];
    save(); play(false);
    var res = app.querySelector('.lab-dec[data-d="' + id + '"] .lab-result');
    if (res) { res.focus({ preventScroll: true }); res.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  }

  /* ---------------- after-action report ---------------- */
  function report() {
    var st = replay(run.picks), pct = st.max ? Math.round(100 * st.got / st.max) : 0;
    var band = lab.bands.slice().sort(function (a, b) { return b.min - a.min; }).filter(function (b) { return pct >= b.min; })[0] || lab.bands[0];
    if (!run.done) {
      run.done = true; run.t1 = Date.now(); mine.runs = (mine.runs || 0) + 1;
      if (!mine.best || pct > mine.best.pct) mine.best = { pct: pct, t: run.t1, label: band.label };
      save(); track('lab_complete', { score: pct, mode: run.team ? 'team' : 'solo' });
      document.dispatchEvent(new CustomEvent('lx:lab', { detail: { slug: lab.slug, pct: pct, got: st.got, max: st.max } }));
    }
    var when = new Date(run.t1 || Date.now()).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    var weak = {}, review = [];
    all.forEach(function (x) { if (rate(x.d, run.picks[x.d.id] || []) < 3) (x.d.refs || []).forEach(function (r) { if (!weak[r.url]) { weak[r.url] = 1; review.push(r); } }); });
    var outcomes = (lab.outcomes || []).filter(function (o) { return shows(o, st.flags); });
    app.innerHTML = '<div class="sx-wrap lab-aar">' +
      '<header class="lab-aar-head"><p class="sx-eyebrow">After-action report</p><h2 tabindex="-1" id="lab-aar-h">' + esc(lab.title) + '</h2>' +
      '<p class="lab-aar-meta">' + esc(lab.eyebrow) + ' · ' + (run.team ? 'Team run' : 'Solo run') + ' · ' + esc(when) + '</p></header>' +
      '<div class="lab-aar-top"><div class="lab-ring" style="--v:' + pct + '" role="img" aria-label="Score ' + pct + ' percent"><b>' + pct + '%</b><small>' + st.got + ' of ' + st.max + ' points</small></div>' +
      '<div><h3>' + esc(band.label) + '</h3><p>' + esc(band.text) + '</p></div></div>' +
      '<h3 class="lab-h">By competency</h3><div class="lab-comps">' + lab.competencies.map(function (c) {
        var v = st.comp[c.id], p = v.max ? Math.round(100 * v.got / v.max) : 0;
        return '<div class="lab-comp" data-level="' + (p >= 80 ? 'ok' : p >= 55 ? 'warn' : 'bad') + '"><p><span>' + esc(c.label) + '</span><b>' + v.got + ' / ' + v.max + '</b></p><div><span style="width:' + p + '%"></span></div><small>' + esc(c.blurb || '') + '</small></div>';
      }).join('') + '</div>' +
      '<h3 class="lab-h">How it ended</h3><div class="lab-meters is-wide">' + lab.meters.map(function (m) {
        var v = st.meters[m.id];
        return '<div class="lab-meter" data-level="' + level(m, v) + '"><p><span>' + esc(m.label) + '</span><b>' + v + (m.unit ? ' ' + esc(m.unit) : '') + '<small> of ' + m.max + '</small></b></p><div><span style="width:' + Math.round(100 * v / m.max) + '%"></span></div></div>';
      }).join('') + '</div>' +
      (outcomes.length ? '<ul class="lab-outcomes">' + outcomes.map(function (o) { return '<li>' + esc(o.text) + '</li>'; }).join('') + '</ul>' : '') +
      '<h3 class="lab-h">Your decisions</h3><ol class="lab-log">' + all.map(function (x) {
        var d = x.d, s = lab.stages[x.si], chosen = run.picks[d.id] || [], r = rate(d, chosen);
        var best = d.options.filter(function (o, i) { return o.points === 3 && chosen.indexOf(i) < 0; });
        return '<li><p class="lab-log-k">' + esc(s.clock) + ' · ' + esc(s.phase) + '</p><p class="lab-log-q">' + esc(d.prompt) + '</p>' +
          chosen.map(function (i) { return '<p class="lab-log-a"><span class="lab-tag is-p' + d.options[i].points + '">' + RATING[d.options[i].points] + '</span>' + esc(d.options[i].text) + '</p>'; }).join('') +
          (r < 3 && best.length ? '<p class="lab-log-best"><b>Stronger:</b> ' + best.map(function (o) { return esc(o.text); }).join(' · ') + '</p>' : '') + '</li>';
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
      cur++; if (cur > run.stage) run.stage = cur; sel = []; save(); play(true); return;
    }
    if ((b = t.closest('[data-go]')) && !b.disabled) { cur = +b.getAttribute('data-go'); sel = []; play(true); return; }
    if (t.closest('[data-lab-exit]')) { save(); run = null; briefing(); window.scrollTo(0, 0); return; }
    if (t.closest('[data-lab-print]')) { window.print(); return; }
    if (t.closest('[data-lab-again]')) { mine.run = null; save(); begin(false); return; }
  });
  // results arrived from the account: show them on the briefing
  document.addEventListener('lx:labs', function () { absorb(); if (!run) briefing(); });
  briefing();
})();
