/* AiVRIC Learning: progress kept in this browser (and synced to a learner account by account.js when signed in),
   the knowledge checks, the lesson outline and the reading bar. The pages carry their data as attributes and one JSON block; this file never fetches anything.
   Storage: localStorage "aivric.learn.v1" = { courses: { <slug>: { done: [lesson], last: lesson, answers: { lesson: [i] } } } }.
   If storage is blocked, everything still works for the visit; it just isn't remembered.
   Every change fires `lx:progress` on document ({ course, lesson } or { course, reset: true }); window.AivricLearn
   exposes the store so account.js can merge an account's progress in and repaint.
   A lesson is complete once every knowledge-check question is answered. Lessons answered in full before that rule
   (when completing took a separate button) are counted complete the next time a page lists them (data-q = questions).
   Several tabs share the store: each save first takes in what other tabs saved (a lesson completed anywhere stays
   completed; answers this tab changed win), and a page brought back by Back or changed from another tab repaints. */
(function () {
  'use strict';
  var KEY = 'aivric.learn.v1';
  var mem = { courses: {} };
  var mine = {};      // "<course>/<lesson>" whose answers this tab changed: those answers win over other tabs'
  var cleared = {};   // courses this tab reset: nothing from other tabs comes back into them
  function stored() { try { var s = JSON.parse(localStorage.getItem(KEY)); return s && s.courses ? s : null; } catch (e) { return null; } }
  // every course() hands back the same live object, so a change made anywhere is the one save() writes
  var s0 = stored(); if (s0) mem = s0;
  // take in what other tabs saved; true when something here changed
  function absorb(s) {
    if (!s || s === mem) return false;
    var changed = false;
    Object.keys(s.courses).forEach(function (cs) {
      if (cleared[cs]) return;
      var theirs = s.courses[cs] || {}, c = course(cs);
      (theirs.done || []).forEach(function (l) { if (c.done.indexOf(l) < 0) { c.done.push(l); changed = true; } });
      Object.keys(theirs.answers || {}).forEach(function (l) {
        if (mine[cs + '/' + l] || JSON.stringify(theirs.answers[l]) === JSON.stringify(c.answers[l])) return;
        c.answers[l] = theirs.answers[l]; changed = true;
      });
      if ((theirs.t || 0) > (c.t || 0)) { c.t = theirs.t; c.last = theirs.last; }
    });
    return changed;
  }
  function save(detail) {
    absorb(stored());
    try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {}
    if (detail) document.dispatchEvent(new CustomEvent('lx:progress', { detail: detail }));
  }
  function course(slug) { var c = mem.courses[slug] || (mem.courses[slug] = { done: [], last: null, answers: {} }); c.done = c.done || []; c.answers = c.answers || {}; return c; }
  function answered(c, l) { return (c.answers[l] || []).filter(function (x) { return x != null; }).length; }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var data = {};
  try { var el = document.getElementById('lx-data'); if (el) data = JSON.parse(el.textContent); } catch (e) {}

  /* ---- marks: any [data-course][data-lesson] gets is-done; bars get --done; continue cards light up ---- */
  function paint() {
    // a lesson answered in full is complete, even if it was answered before completing became automatic
    var promoted = [];
    $$('[data-lesson][data-course][data-q]').forEach(function (n) {
      var cs = n.getAttribute('data-course'), l = n.getAttribute('data-lesson'), q = +n.getAttribute('data-q'), c = course(cs);
      if (q > 0 && c.done.indexOf(l) < 0 && answered(c, l) >= q) { c.done.push(l); promoted.push({ course: cs, lesson: l }); }
    });
    if (promoted.length) { save(); promoted.forEach(function (d) { document.dispatchEvent(new CustomEvent('lx:progress', { detail: d })); }); }
    $$('[data-lesson][data-course]').forEach(function (n) {
      n.classList.toggle('is-done', course(n.getAttribute('data-course')).done.indexOf(n.getAttribute('data-lesson')) >= 0);
    });
    $$('[data-course-bar]').forEach(function (n) {
      var c = course(n.getAttribute('data-course-bar')), total = +n.getAttribute('data-total') || 1;
      n.style.setProperty('--done', Math.round(100 * c.done.length / total) + '%');
    });
    $$('[data-course-count]').forEach(function (n) {
      var c = course(n.getAttribute('data-course-count')), total = +n.getAttribute('data-total') || 1;
      n.textContent = c.done.length ? c.done.length + ' of ' + total + ' done' : '';
    });
    // the course page's main button: start, continue, or review
    $$('[data-start]').forEach(function (a) {
      var slug = a.getAttribute('data-start'), c = course(slug), list = (a.getAttribute('data-order') || '').split(',');
      var next = list.filter(function (l) { return c.done.indexOf(l) < 0; })[0];
      if (!c.done.length && !c.last) return;
      var target = next || list[list.length - 1];
      a.href = a.getAttribute('data-base') + target + '/';
      a.firstChild.nodeValue = next ? (c.done.length ? 'Continue the course ' : 'Pick up where you left off ') : 'Review the course ';
    });
    // the home and catalog "continue" card: the most recent course with unfinished lessons
    var card = $('[data-continue]');
    if (card && data.catalog) {
      var best = null;
      data.catalog.forEach(function (k) {
        var c = course(k.slug); if (!c.last && !c.done.length) return;
        var next = k.lessons.filter(function (l) { return c.done.indexOf(l.slug) < 0; })[0];
        if (!next) return;
        if (!best || (c.t || 0) > (best.t || 0)) best = { k: k, next: next, n: c.done.length, t: c.t || 0 };
      });
      if (best) {
        // course URLs are relative to the site root, not to this page (school pages sit one level down)
        var me = document.querySelector('script[src*="assets/learn/learn.js"]');
        var root = me ? me.src.replace(/assets\/learn\/learn\.js.*$/, '') : location.origin + '/';
        card.href = root + best.k.url + best.next.slug + '/';
        $('[data-continue-course]', card).textContent = best.k.title;
        $('[data-continue-lesson]', card).textContent = best.next.title;
        var ring = $('.lx-continue-ring', card); var pct = Math.round(100 * best.n / best.k.lessons.length);
        ring.style.setProperty('--v', pct); ring.textContent = pct + '%';
        card.classList.add('is-on');
      }
    }
  }

  /* ---- lesson page --------------------------------------------------------------------------------- */
  var lesson = data.lesson, slug = data.course, repaintCheck = null;
  if (lesson && slug) {
    var c = course(slug); c.last = lesson; c.t = Date.now(); save();

    // reading bar, under the header
    var bar = $('.lx-progress span'), art = $('.lx-article');
    var hdr = document.querySelector('.site-header');
    function setTop() { if (hdr) document.documentElement.style.setProperty('--lx-bar-top', Math.round(hdr.getBoundingClientRect().bottom) + 'px'); }
    function onScroll() {
      if (!bar || !art) return;
      var r = art.getBoundingClientRect(), h = r.height - innerHeight * 0.6;
      bar.style.setProperty('--p', Math.max(0, Math.min(1, -r.top / Math.max(1, h))).toFixed(3));
      // the "on this page" list follows the section in view
      var here = null;
      $$('.lx-sec').forEach(function (s) { if (s.getBoundingClientRect().top < innerHeight * 0.35) here = s.id; });
      $$('.lx-toc a').forEach(function (a) { a.classList.toggle('is-here', a.getAttribute('href') === '#' + here); });
    }
    setTop(); onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', function () { setTop(); onScroll(); });

    // knowledge check
    var box = $('.lx-check'), checks = data.checks || [];
    if (box && checks.length) {
      var saved = c.answers[lesson] || [];
      var score = $('[data-score]', box), doneMsg = $('[data-complete-msg]', box), nextBtn = $('[data-complete-next]', box);
      var doneBtn = $('[data-complete]', box);   // pages built before completing became automatic
      function tally() {
        var a = c.answers[lesson] || [], n = 0, right = 0;
        checks.forEach(function (q, i) { if (a[i] != null) { n++; if (a[i] === q.answer) right++; } });
        if (score) score.textContent = n ? right + ' of ' + checks.length + ' correct' : checks.length + ' questions';
        var complete = c.done.indexOf(lesson) >= 0;
        if (doneBtn) { doneBtn.disabled = n < checks.length; doneBtn.hidden = complete; }
        if (doneMsg) doneMsg.hidden = !complete;
        if (nextBtn) nextBtn.hidden = !complete;
      }
      // answering the last question completes the lesson
      function settle() {
        var a = c.answers[lesson] || [], all = checks.every(function (q, i) { return a[i] != null; });
        if (all && c.done.indexOf(lesson) < 0) { c.done.push(lesson); c.t = Date.now(); return true; }
        return false;
      }
      function reveal(qEl, i, pick) {
        var q = checks[i];
        qEl.classList.add('is-answered');
        $$('.lx-opt', qEl).forEach(function (b, j) {
          b.disabled = true;
          if (j === q.answer) b.classList.add('is-right');
          else if (j === pick) b.classList.add('is-wrong');
          b.setAttribute('aria-pressed', j === pick ? 'true' : 'false');
        });
        var w = $('.lx-why', qEl);
        if (w) w.innerHTML = '<b>' + (pick === q.answer ? 'Correct. ' : 'Not quite. ') + '</b>' + w.getAttribute('data-why');
      }
      $$('.lx-q', box).forEach(function (qEl, i) {
        if (saved[i] != null) reveal(qEl, i, saved[i]);
        $$('.lx-opt', qEl).forEach(function (b, j) {
          b.addEventListener('click', function () {
            var a = c.answers[lesson] || (c.answers[lesson] = []);
            if (a[i] != null) return;
            a[i] = j; mine[slug + '/' + lesson] = 1;
            var finished = settle();
            save({ course: slug, lesson: lesson }); reveal(qEl, i, j); tally();
            if (finished) paint();
          });
        });
      });
      $('[data-retry]', box) && $('[data-retry]', box).addEventListener('click', function () {
        c.answers[lesson] = []; mine[slug + '/' + lesson] = 1; save({ course: slug, lesson: lesson });
        $$('.lx-q', box).forEach(function (qEl) {
          qEl.classList.remove('is-answered');
          $$('.lx-opt', qEl).forEach(function (b) { b.disabled = false; b.classList.remove('is-right', 'is-wrong'); b.removeAttribute('aria-pressed'); });
        });
        tally();
      });
      doneBtn && doneBtn.addEventListener('click', function () {
        if (c.done.indexOf(lesson) < 0) c.done.push(lesson);
        c.t = Date.now(); save({ course: slug, lesson: lesson }); tally(); paint();
        var next = $('.lx-pager .is-next'); if (next) next.focus();
      });
      // answered in full on an earlier visit, before completing became automatic
      if (settle()) save({ course: slug, lesson: lesson });
      tally();
      repaintCheck = tally;
    }
  }

  /* ---- course page: forget my progress ----------------------------------------------------------------- */
  $$('[data-reset]').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = b.getAttribute('data-reset');
      var acct = window.AivricAccount && window.AivricAccount.signedIn();
      if (!confirm(acct ? 'Clear your progress in this course, on this browser and in your account?' : 'Clear your progress in this course on this browser?')) return;
      delete mem.courses[s]; cleared[s] = 1; save({ course: s, reset: true });
      // give the account a moment to clear its copy before the page reloads
      Promise.resolve(window.AivricAccount && window.AivricAccount.flush && window.AivricAccount.flush()).then(function () { location.reload(); }, function () { location.reload(); });
    });
  });

  // another tab saved, or Back brought this page out of the browser's cache: show what is true now
  function refresh() {
    if (!absorb(stored())) return;
    paint(); if (repaintCheck) repaintCheck();
    document.dispatchEvent(new CustomEvent('lx:progress', { detail: { refresh: true } }));   // the menu repaints too
  }
  addEventListener('storage', function (e) { if (e.key === KEY) refresh(); });
  addEventListener('pageshow', function (e) { if (e.persisted) refresh(); });

  window.AivricLearn = { mem: mem, course: course, save: save, paint: paint, data: data };
  paint();
})();
