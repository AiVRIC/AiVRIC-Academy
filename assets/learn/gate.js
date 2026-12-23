/* AiVRIC Learning: the visitor allowance. Without an account a visitor can watch one lesson video and run one lab;
   every other video or lab asks them to create a free account (signing up and signing in are the same step).
   - The first video a visitor plays and the first lab they start become their free ones, and stay open to them.
   - Signed-in learners are never asked. Lesson text, knowledge checks and the course-card previews stay open to all.
   - The academy's own videos (keys that begin "academy/", such as the welcome video on the home page) are open to
     everyone, always: they are never asked for and never become, or use up, a visitor's free video.
   - The allowance is kept in this browser only (localStorage "aivric.free.v1" = { video: "<course>/<lesson>", lab: "<slug>" }).
     It is a sign-up prompt, not access control: the video files are public, so someone who clears their browser
     storage or digs the address out of the page can still watch.
   - After signing in on /account/, the learner is sent back to the page that asked (localStorage "lx-return").
   Used by assets/learn/video.js and assets/learn/labs.js through window.AivricGate. */
(function () {
  'use strict';
  var KEY = 'aivric.free.v1', STORE = 'sb-mvabdxypurmwunzhrlxm-auth-token';
  var me = document.currentScript;
  var ROOT = me ? me.src.replace(/assets\/learn\/gate\.js.*$/, '') : location.origin + '/';
  var memory = {};   // when the browser refuses storage, the allowance still holds for this page

  function read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return memory; } }
  function write(s) { memory = s; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function signedIn() {
    if (window.AivricAccount && window.AivricAccount.signedIn) return window.AivricAccount.signedIn();
    try { var s = JSON.parse(localStorage.getItem(STORE)); return !!(s && (s.user || (s.currentSession && s.currentSession.user))); } catch (e) { return false; }
  }
  function open(kind, id) { return kind === 'video' && String(id || '').indexOf('academy/') === 0; }
  // 'member' (signed in), 'open' (open to everyone), 'free' (this is, or would become, the visitor's free one) or 'locked'
  function check(kind, id) {
    if (signedIn()) return 'member';
    if (open(kind, id)) return 'open';
    var used = read()[kind];
    return !used || used === id ? 'free' : 'locked';
  }
  function track(name, extra) { try { if (typeof window.gtag === 'function') window.gtag('event', name, extra || {}); } catch (e) {} }

  var COPY = {
    video: { h: 'Keep watching with a free account', p: 'You\u2019ve watched your free lesson video. Create a free AiVRIC Learning account to watch every lesson video and run every lab, keep your progress on any device, and earn certificates.' },
    lab: { h: 'Run more labs with a free account', p: 'You\u2019ve used your free lab. Create a free AiVRIC Learning account to run every lab and watch every lesson video, keep your progress on any device, and earn certificates.' },
  };
  var dlg = null, lastFocus = null;
  function show(kind, id) {
    var c = COPY[kind] || COPY.video, to = ROOT + 'account/?for=' + kind;
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'lx-gate'; dlg.setAttribute('aria-labelledby', 'lx-gate-h'); dlg.setAttribute('aria-describedby', 'lx-gate-p');
      document.body.appendChild(dlg);
      dlg.addEventListener('click', function (e) {
        if (e.target === dlg || e.target.closest('[data-gate-close]')) { close(); return; }
        var go = e.target.closest('[data-gate-go]');
        if (go) {
          // come back here after signing in (the account page reads this once, within the hour)
          var back = location.pathname + location.search + (dlg.getAttribute('data-kind') === 'video' ? '#video' : '');
          try { localStorage.setItem('lx-return', JSON.stringify({ u: back, t: Date.now() })); } catch (err) {}
          track('signup_gate_click', { gate: dlg.getAttribute('data-kind'), item: dlg.getAttribute('data-item') });
        }
      });
      dlg.addEventListener('close', function () { document.documentElement.classList.remove('lx-gate-open'); if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); });
    }
    dlg.setAttribute('data-kind', kind); dlg.setAttribute('data-item', id || '');
    dlg.innerHTML = '<div class="lx-gate-card">' +
      '<button type="button" class="lx-gate-x" data-gate-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<p class="sx-eyebrow">Free account</p><h2 id="lx-gate-h">' + c.h + '</h2><p id="lx-gate-p">' + c.p + '</p>' +
      '<div class="lx-gate-act"><a class="sx-btn sx-btn-primary" data-gate-go href="' + to + '">Create a free account <span class="sx-arrow" aria-hidden="true">\u2192</span></a>' +
      '<a class="sx-btn sx-btn-ghost" data-gate-go href="' + to + '">I have an account</a></div>' +
      '<p class="lx-gate-fine">No password to remember: use your work email, Google or Microsoft. The lesson text stays open without an account.</p>' +
      '<button type="button" class="lx-gate-later" data-gate-close>Not now</button></div>';
    lastFocus = document.activeElement;
    document.documentElement.classList.add('lx-gate-open');
    if (dlg.showModal) { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    var first = dlg.querySelector('[data-gate-go]'); if (first) first.focus({ preventScroll: true });
    track('signup_gate', { gate: kind, item: id || '' });
  }
  function close() { if (!dlg) return; if (dlg.close && dlg.open) dlg.close(); else { dlg.removeAttribute('open'); document.documentElement.classList.remove('lx-gate-open'); } }

  window.AivricGate = {
    check: check,
    signedIn: signedIn,
    show: show,
    account: function (kind) { return ROOT + 'account/?for=' + kind; },
    // true when this video or lab may start now (and, for a visitor, marks it as their free one); otherwise shows the gate
    allow: function (kind, id) {
      var st = check(kind, id);
      if (st === 'locked') { show(kind, id); return false; }
      if (st === 'free') { var s = read(); if (!s[kind]) { s[kind] = id; s[kind + '_t'] = Date.now(); write(s); track('free_' + kind, { item: id }); } }
      return true;
    },
  };
})();
