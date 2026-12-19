/* AiVRIC Learning: what the academy menu adds to the site header's script (assets/kit/mnav.js, which opens and
   closes the menus and runs the phone sheet).
   - The preview pane: pointing at, or tabbing to, a course, lab or path shows a screenshot of that page with its
     summary, and the learner's own progress in it. Screenshots load the first time a menu opens, not with the page.
   - Hover: on a device with a mouse a menu opens when the pointer rests on its name and closes shortly after the
     pointer leaves the header. A click pins it open, as on aivric.com.
   - Keys: Down from a menu's name moves into its list; the arrow keys, Home and End move within it; Escape closes.
   - The learner's place: done counts beside each course, best scores beside each lab, and a "Continue learning" link.
   Progress is read from the same localStorage keys learn.js and labs.js write; nothing is fetched. */
(function () {
  'use strict';
  var nav = document.querySelector('[data-lxn]');
  if (!nav) return;
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var triggers = $$('[data-mnav-trigger]', nav), views = $$('[data-mnav-view]', nav);
  var keyOf = function (t) { return t.getAttribute('data-mnav-trigger'); };
  var isOpen = function (t) { return t.getAttribute('aria-expanded') === 'true'; };
  var openTrigger = function () { return triggers.filter(isOpen)[0] || null; };
  var viewOf = function (key) { return views.filter(function (v) { return v.getAttribute('data-mnav-view') === key; })[0]; };
  var json = function (s, d) { try { return JSON.parse(s) || d; } catch (e) { return d; } };
  var read = function (key, d) { try { return json(localStorage.getItem(key), d); } catch (e) { return d; } };

  /* ---- the learner's place ---- */
  function progress(item) {
    var slug = item.getAttribute('data-course'), lab = item.getAttribute('data-lab');
    if (slug) {
      var live = window.AivricLearn && window.AivricLearn.mem, c = ((live || read('aivric.learn.v1', {})).courses || {})[slug];
      var order = (item.getAttribute('data-order') || '').split(',').filter(Boolean), done = ((c && c.done) || []).filter(function (l) { return order.indexOf(l) >= 0; });
      if (!c || (!done.length && !c.last)) return null;
      var next = order.filter(function (l) { return done.indexOf(l) < 0; })[0];
      return { n: done.length, total: order.length, pct: Math.round(100 * done.length / (order.length || 1)), next: next, t: c.t || 0,
        short: next ? done.length + '/' + order.length : 'Done', label: next ? done.length + ' of ' + order.length + ' lessons done' : 'Course complete' };
    }
    if (lab) {
      var l = (read('aivric.labs.v1', {}).labs || {})[lab];
      if (l && l.best) return { pct: l.best.pct, short: 'Best ' + l.best.pct + '%', label: 'Your best score: ' + l.best.pct + '%' };
      if (l && l.run) return { pct: 0, part: true, short: 'In progress', label: 'A run is in progress' };
    }
    return null;
  }
  function paint() {
    var best = null;
    $$('[data-lxn-item]', nav).forEach(function (item) {
      var p = progress(item), s = item.querySelector('[data-lxn-state]');
      if (s) { s.textContent = p ? p.short : ''; s.classList.toggle('is-part', !!p && (p.part || (p.total && p.n < p.total))); }
      if (p && p.next && item.href && (!best || p.t > best.p.t)) best = { p: p, item: item };
    });
    $$('[data-lxn-continue]', nav).forEach(function (a) {
      a.hidden = !best; if (!best) return;
      a.href = best.item.href + best.p.next + '/';
      a.querySelector('b').textContent = best.item.getAttribute('data-title') + ' · ' + best.p.n + ' of ' + best.p.total + ' done';
    });
    views.forEach(function (v) { if (v._lxnShow && v._lxnItem) v._lxnShow(v._lxnItem, true); });
  }

  /* ---- the preview pane ---- */
  views.forEach(function (view) {
    var pane = view.querySelector('[data-lxn-preview]'), items = $$('[data-lxn-item]', view);
    if (!pane || !items.length) return;
    var box = pane.querySelector('.lxn-shot'), imgs = $$('[data-lxn-img]', pane), front = 0;
    var q = function (s) { return pane.querySelector(s); };
    function picture(src) {
      box.classList.toggle('is-empty', !src);
      if (!src) { imgs.forEach(function (i) { i.classList.remove('is-on'); }); return; }
      if (imgs[front].getAttribute('src') === src) { imgs[front].classList.add('is-on'); return; }
      var back = imgs[1 - front], old = imgs[front];
      var swap = function () {
        if (back.getAttribute('src') !== src || view._lxnSrc !== src) return;   // the pointer has moved on
        back.classList.add('is-on'); old.classList.remove('is-on'); front = imgs.indexOf(back);
      };
      view._lxnSrc = src; back.onload = swap; back.setAttribute('src', src);
      if (back.complete && back.naturalWidth) swap();
    }
    function show(item, repaint) {
      if (item === view._lxnItem && !repaint) return;
      view._lxnItem = item;
      items.forEach(function (i) { i.classList.toggle('is-active', i === item); });
      q('[data-lxn-k]').textContent = item.getAttribute('data-k') || '';
      q('[data-lxn-title]').textContent = item.getAttribute('data-title') || '';
      q('[data-lxn-summary]').textContent = item.getAttribute('data-summary') || '';
      q('[data-lxn-url]').textContent = item.getAttribute('data-url') || 'academy.aivric.com';
      var steps = json(item.getAttribute('data-steps'), []), ol = q('[data-lxn-steps]');
      ol.hidden = !steps.length; ol.textContent = '';
      steps.forEach(function (s) { var li = document.createElement('li'); li.textContent = s; ol.appendChild(li); });
      var chips = q('[data-lxn-chips]'); chips.textContent = '';
      json(item.getAttribute('data-chips'), []).forEach(function (c) { var s = document.createElement('span'); s.textContent = c; chips.appendChild(s); });
      var p = progress(item), bar = q('[data-lxn-prog]');
      if (bar) { bar.hidden = !p; if (p) { bar.style.setProperty('--v', p.pct + '%'); bar.querySelector('span').textContent = p.label; } }
      if (view._lxnLoaded) picture(item.getAttribute('data-shot'));
    }
    view._lxnShow = show; view._lxnItem = items[0];
    view._lxnLoad = function () {          // first open: show the current item's page, then fetch the rest while the reader looks
      if (view._lxnLoaded) return; view._lxnLoaded = true;
      picture(view._lxnItem.getAttribute('data-shot'));
      var rest = items.map(function (i) { return i.getAttribute('data-shot'); }).filter(Boolean);
      var warm = function () { rest.forEach(function (src) { var im = new Image(); im.decoding = 'async'; im.src = src; }); };
      if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 1200 }); else setTimeout(warm, 300);
    };
    items.forEach(function (item) {
      item.addEventListener('pointerenter', function () { show(item); });
      item.addEventListener('focus', function () { show(item); });
    });
    items[0].classList.add('is-active');

    // arrow keys within the list (it is laid out in columns, so Left and Right step the same way as Up and Down)
    view.addEventListener('keydown', function (e) {
      var i = items.indexOf(document.activeElement); if (i < 0) return;
      var to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: items.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      if (to < 0) { var t = openTrigger(); if (t) t.focus(); return; }
      items[Math.min(to, items.length - 1)].focus();
    });
  });

  /* ---- opening: load the pictures, and follow the pointer on devices that have one ---- */
  var synthetic = false, byHover = null, pinned = false, openT = 0, closeT = 0;
  var hoverable = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  function loaded() { var t = openTrigger(), v = t && viewOf(keyOf(t)); if (v && v._lxnLoad) { paint(); v._lxnLoad(); } }
  function press(t) { synthetic = true; t.click(); synthetic = false; }
  function close() { var t = openTrigger(); if (t) press(t); byHover = null; pinned = false; }

  triggers.forEach(function (t) {
    // runs before the kit's own handler: a click on a menu the pointer already opened pins it instead of closing it
    t.addEventListener('click', function (e) {
      if (synthetic) return;
      clearTimeout(openT); clearTimeout(closeT);
      if (isOpen(t) && byHover === keyOf(t) && !pinned) { e.stopImmediatePropagation(); pinned = true; return; }
      pinned = !isOpen(t); byHover = null;
    }, true);
    t.addEventListener('click', function () { setTimeout(loaded, 0); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown') return;
      e.preventDefault();
      if (!isOpen(t)) { press(t); pinned = true; loaded(); }
      var v = viewOf(keyOf(t)), first = v && v.querySelector('[data-lxn-item]');
      if (first) first.focus();
    });
    if (!hoverable) return;
    t.addEventListener('pointerenter', function () {
      clearTimeout(closeT); clearTimeout(openT);
      if (isOpen(t) || innerWidth < 1024) return;
      openT = setTimeout(function () {
        if (isOpen(t)) return;
        var was = !!openTrigger();
        press(t); loaded();
        if (!was || !pinned) { byHover = keyOf(t); pinned = false; } // swapping from a pinned menu keeps it pinned
      }, openTrigger() ? 70 : 150);
    });
    t.addEventListener('pointerleave', function () { clearTimeout(openT); });
  });
  if (hoverable) {
    var leave = function () {
      clearTimeout(openT); clearTimeout(closeT);
      if (!pinned && openTrigger()) closeT = setTimeout(function () { if (!pinned) close(); }, 320);
    };
    nav.addEventListener('pointerleave', leave);
    // the dimmed page behind an open menu is drawn by the header itself, so the pointer is "out" when it is over that
    nav.addEventListener('pointerover', function (e) { if (e.target === nav) leave(); else clearTimeout(closeT); });
  }
  nav.addEventListener('click', function (e) { if (e.target === nav && openTrigger()) close(); });
  // the kit closes on Escape and on a click outside; forget the hover state when it does
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { byHover = null; pinned = false; } });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) { byHover = null; pinned = false; } });

  paint();
  document.addEventListener('lx:progress', paint);
  document.addEventListener('lx:lab', paint);
  addEventListener('storage', function (e) { if (e.key === 'aivric.learn.v1' || e.key === 'aivric.labs.v1') paint(); });
  addEventListener('pageshow', paint);
})();
