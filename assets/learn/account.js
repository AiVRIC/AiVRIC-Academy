/* AiVRIC Learning: learner accounts.
   - Header: the "Sign in" link becomes the learner's name once signed in (read from the stored session, no network).
   - Sync: when signed in, lesson progress and knowledge-check answers merge between this browser and the account
     (Supabase table learn_progress), and every change made here is saved to the account.
   - /account/: sign in (email link, Google, Microsoft), the name printed on certificates, progress by course,
     and claiming a certificate. Certificates are scored and issued by the database (issue_learn_certificate).
   - /certificate/?id=: a public, printable certificate, looked up by credential ID (get_learn_certificate).
   - Profiles: on /account/ (signed in) and /u/?<username> the profile app (profile.js) takes over; badges are checked
     after lessons are completed and celebrated (share.js); a ?ref=<username> on any link is credited once the visitor
     signs up (claim_referral).
   The Supabase SDK is loaded only when there is a session, a sign-in callback, or an account/profile page: readers who
   never sign in download nothing extra. Schema: supabase/migrations/20261206_learner_accounts.sql and later. */
(function () {
  'use strict';
  // Public project URL and anon key (the same ones js/academy-config.js uses). Row-level security protects the data.
  var SB_URL = 'https://mvabdxypurmwunzhrlxm.supabase.co';
  var SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im12YWJkeHlwdXJtd3VuemhybHhtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA4NTIwMzAsImV4cCI6MjA5NjQyODAzMH0.M3UaPZ4_3DxGhFMOI9KxLeoQlJ5RUglva7oeGCD3sI4';
  var SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
  var STORE = 'sb-mvabdxypurmwunzhrlxm-auth-token';

  var me = document.currentScript;
  var ROOT = me ? me.src.replace(/assets\/learn\/account\.js.*$/, '') : location.origin + '/';
  var ACCOUNT_URL = ROOT + 'account/';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var learn = window.AivricLearn;
  var data = (learn && learn.data) || {};
  var acctBox = $('[data-account]'), certBox = $('[data-cert]'), pubBox = $('[data-public-profile]'), shareBox = $('[data-share-landing]');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function stored() {
    try { var s = JSON.parse(localStorage.getItem(STORE)); return s && (s.user ? s : s.currentSession) || null; } catch (e) { return null; }
  }
  function nameOf(user) {
    var m = (user && user.user_metadata) || {};
    return m.full_name || m.name || (user && user.email ? user.email.split('@')[0] : '');
  }
  var hashq = new URLSearchParams(location.hash.replace(/^#/, ''));
  var searchq = new URLSearchParams(location.search);
  var isCallback = hashq.has('access_token') || hashq.has('error_description') || searchq.has('error_description') ||
    (searchq.has('code') && !!acctBox);
  var authError = hashq.get('error_description') || searchq.get('error_description');

  /* ---- header link --------------------------------------------------------------------------------- */
  // lx-me: { name, avatar, username } cached by the profile so the header can show it without a network call
  function cachedMe() { try { return JSON.parse(localStorage.getItem('lx-me')) || {}; } catch (e) { return {}; } }
  function paintHeader(user) {
    var cm = cachedMe();
    $$('[data-acct]').forEach(function (a) {
      if (user) {
        var name = cm.name || nameOf(user) || 'My learning', first = name.split(/\s+/)[0];
        var ini = name.split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
        a.innerHTML = '<span class="lx-acct-av" aria-hidden="true">' + (cm.avatar && cm.uid === user.id ? '<img src="' + esc(cm.avatar) + '" alt="" />' : esc(ini)) + '</span><span>' + esc(first) + '</span>';
        a.title = 'Your profile'; a.classList.add('is-in');
      } else { a.textContent = 'Sign in'; a.title = 'Sign in to save progress and earn certificates'; a.classList.remove('is-in'); }
    });
  }
  // remember who invited this visitor (credited after sign-up)
  (function () {
    var ref = (searchq_ref() || '').toLowerCase();
    if (/^[a-z0-9][a-z0-9_]{1,22}[a-z0-9]$/.test(ref)) try { localStorage.setItem('lx-ref', JSON.stringify({ u: ref, t: Date.now() })); } catch (e) {}
    function searchq_ref() { return new URLSearchParams(location.search).get('ref'); }
  })();
  var s0 = stored();
  paintHeader(s0 && s0.user);

  /* ---- SDK, loaded on demand ----------------------------------------------------------------------- */
  var clientP = null;
  function client() {
    if (clientP) return clientP;
    clientP = new Promise(function (ok, fail) {
      if (window.supabase && window.supabase.createClient) return ok();
      var sc = document.createElement('script'); sc.src = SDK; sc.async = true;
      sc.onload = function () { ok(); }; sc.onerror = function () { fail(new Error('Could not load the sign-in service. Check your connection and try again.')); };
      document.head.appendChild(sc);
    }).then(function () {
      return window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    });
    return clientP;
  }
  function session() {
    return client().then(function (sb) { return sb.auth.getSession().then(function (r) { return { sb: sb, session: r.data && r.data.session }; }); });
  }

  /* ---- extra modules, loaded on demand ------------------------------------------------------------- */
  var loaded = {};
  function need(names) {
    return names.reduce(function (p, n) {
      return p.then(function () {
        if (loaded[n]) return loaded[n];
        return (loaded[n] = new Promise(function (ok, fail) {
          var sc = document.createElement('script'); sc.src = ROOT + 'assets/learn/' + n + '.js'; sc.async = true;
          sc.onload = function () { ok(); }; sc.onerror = function () { delete loaded[n]; fail(new Error('Could not load ' + n)); };
          document.head.appendChild(sc);
        }));
      });
    }, Promise.resolve());
  }
  function needCss() {
    if ($('link[data-lx-profile-css]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = ROOT + 'assets/learn/profile.css'; l.setAttribute('data-lx-profile-css', '');
    document.head.appendChild(l);
  }
  // check for newly earned badges and celebrate them
  var awarding = null;
  function award() {
    if (!user || !sbc) return Promise.resolve([]);
    if (awarding) return awarding;
    awarding = inflight.then(function () { return sbc.rpc('award_badges'); }).then(function (r) {
      awarding = null;
      if (r.error || !r.data || !r.data.length) return [];
      needCss();
      return need(['badges', 'share']).then(function () {
        window.AivricShare.celebrate(r.data.map(function (b) { return { kind: 'badge', id: b.badge_id, earned_at: b.earned_at }; }));
        document.dispatchEvent(new CustomEvent('lx:badges', { detail: r.data }));
        return r.data;
      });
    }, function () { awarding = null; return []; });
    return awarding;
  }

  /* ---- progress sync ------------------------------------------------------------------------------- */
  var user = null, sbc = null, queue = {}, timer = null, inflight = Promise.resolve();
  function count(a) { return (a || []).filter(function (x) { return x != null; }).length; }
  function norm(a) { var out = []; for (var i = 0; i < Math.min((a || []).length, 20); i++) out.push(a[i] == null ? null : +a[i]); return out; }
  function rowFor(cs, ls) {
    var c = learn.course(cs), done = c.done.indexOf(ls) >= 0;
    return { user_id: user.id, course_slug: cs, lesson_slug: ls, done: done, answers: norm(c.answers[ls]),
      completed_at: done ? new Date().toISOString() : null, updated_at: new Date().toISOString() };
  }
  function upsert(rows) {
    if (!rows.length || !sbc) return Promise.resolve();
    return sbc.from('learn_progress').upsert(rows, { onConflict: 'user_id,course_slug,lesson_slug' }).then(function (r) { if (r.error) throw r.error; });
  }
  function flush() {
    clearTimeout(timer); timer = null;
    var rows = Object.keys(queue).map(function (k) { return queue[k]; }); queue = {};
    inflight = inflight.then(function () { return upsert(rows); }).catch(function (e) { console.warn('AiVRIC Learning: could not save progress to your account', e); });
    return inflight;
  }
  function onChange(e) {
    if (!user) return;
    var d = e.detail || {};
    if (d.reset) {
      Object.keys(queue).forEach(function (k) { if (k.indexOf(d.course + '/') === 0) delete queue[k]; });
      inflight = inflight.then(function () { return sbc.from('learn_progress').delete().eq('course_slug', d.course); })
        .catch(function (err) { console.warn('AiVRIC Learning: could not clear account progress', err); });
      return;
    }
    if (!d.course || !d.lesson) return;
    queue[d.course + '/' + d.lesson] = rowFor(d.course, d.lesson);
    var finished = learn.course(d.course).done.indexOf(d.lesson) >= 0;
    clearTimeout(timer); timer = setTimeout(function () { flush().then(function () { if (finished) award(); }); }, 700);
  }
  document.addEventListener('lx:progress', onChange);
  addEventListener('pagehide', function () { if (timer) flush(); });

  /* ---- lab results sync: best score and runs per lab (table learn_lab_results, written by record_lab_run) ---- */
  var LABS = 'aivric.labs.v1', labsOff = false;
  function labStore() { try { var x = JSON.parse(localStorage.getItem(LABS)); return x && x.labs ? x : { labs: {} }; } catch (e) { return { labs: {} }; } }
  function recordLab(slug, pct, runs, at) {
    if (!user || !sbc || labsOff) return Promise.resolve(false);
    inflight = inflight.then(function () {
      return sbc.rpc('record_lab_run', { p_lab: slug, p_pct: pct, p_runs: Math.max(1, runs || 1), p_at: at ? new Date(at).toISOString() : null });
    }).then(function (r) { if (r && r.error) throw r.error; return true; })
      .catch(function (e) { console.warn('AiVRIC Learning: could not save the lab result to your account', e); return false; });
    return inflight;
  }
  // a lab finished here: save it to the account, then check for badges
  document.addEventListener('lx:lab', function (e) {
    var d = e.detail || {}; if (!user || !d.slug) return;
    var m = labStore().labs[d.slug] || {};
    recordLab(d.slug, d.pct, m.runs || 1, Date.now()).then(function (ok) { if (ok) award(); });
  });
  // account → browser (best score and runs), then browser → account for what the account is missing
  function pullLabs() {
    if (labsOff) return Promise.resolve(0);
    return sbc.from('learn_lab_results').select('lab_slug,best_pct,runs,best_at').then(function (r) {
      if (r.error) { labsOff = true; throw r.error; }   // not set up in the database yet
      var st = labStore(), changed = false, remote = {};
      r.data.forEach(function (row) {
        remote[row.lab_slug] = row;
        var m = st.labs[row.lab_slug] || (st.labs[row.lab_slug] = { runs: 0, best: null, run: null });
        if (!m.best || row.best_pct > m.best.pct) { m.best = { pct: row.best_pct, t: Date.parse(row.best_at) || Date.now() }; changed = true; }
        if ((m.runs || 0) < row.runs) { m.runs = row.runs; changed = true; }
      });
      if (changed) {
        try { localStorage.setItem(LABS, JSON.stringify(st)); } catch (e) {}
        document.dispatchEvent(new CustomEvent('lx:labs', { detail: { synced: true } }));
        document.dispatchEvent(new CustomEvent('lx:progress', { detail: { refresh: true } }));   // the menu shows lab scores
      }
      var push = Object.keys(st.labs).filter(function (k) {
        var m = st.labs[k], t = remote[k];
        return m.best && (!t || m.best.pct > t.best_pct || (m.runs || 0) > t.runs);
      });
      return push.reduce(function (pr, k) { var m = st.labs[k]; return pr.then(function () { return recordLab(k, m.best.pct, m.runs, m.best.t); }); }, Promise.resolve())
        .then(function () { return push.length; });
    }).catch(function (e) { console.warn('AiVRIC Learning: lab results are not saved to accounts yet', e); return 0; });
  }

  // account → browser, then browser → account for anything the account is missing
  function pull() {
    return sbc.from('learn_progress').select('course_slug,lesson_slug,done,answers,completed_at,updated_at').then(function (r) {
      if (r.error) throw r.error;
      var remote = {}, here = data.course && data.lesson ? data.course + '/' + data.lesson : null, hereChanged = false;
      r.data.forEach(function (row) {
        var k = row.course_slug + '/' + row.lesson_slug; remote[k] = row;
        var c = learn.course(row.course_slug), changed = false;
        if (row.done && c.done.indexOf(row.lesson_slug) < 0) { c.done.push(row.lesson_slug); changed = true; }
        if (count(row.answers) > count(c.answers[row.lesson_slug])) { c.answers[row.lesson_slug] = norm(row.answers); changed = true; }
        var t = Date.parse(row.updated_at) || 0;
        if (t > (c.t || 0)) { c.t = t; c.last = row.lesson_slug; }
        if (changed && k === here) hereChanged = true;
      });
      var rows = [];
      Object.keys(learn.mem.courses).forEach(function (cs) {
        var c = learn.course(cs), seen = {};
        c.done.concat(Object.keys(c.answers)).forEach(function (ls) {
          if (seen[ls]) return; seen[ls] = 1;
          var mine = rowFor(cs, ls), theirs = remote[cs + '/' + ls];
          if (!mine.done && !count(mine.answers)) return;
          if (theirs && theirs.done === mine.done && JSON.stringify(norm(theirs.answers)) === JSON.stringify(mine.answers)) return;
          if (theirs && theirs.completed_at && mine.done) mine.completed_at = theirs.completed_at;
          rows.push(mine);
        });
      });
      learn.save(); learn.paint();
      return upsert(rows).then(function () { return hereChanged; });
    });
  }

  function start() {
    if (!learn) return Promise.resolve(null);
    var wanted = !!(stored() || isCallback || acctBox);
    if (!wanted) return Promise.resolve(null);
    return session().then(function (r) {
      sbc = r.sb;
      user = r.session ? r.session.user : null;
      paintHeader(user);
      sbc.auth.onAuthStateChange(function (ev, s) {
        var u = s ? s.user : null;
        if ((u && u.id) === (user && user.id)) return;
        user = u; paintHeader(user);
        if (acctBox) renderAccount();
      });
      // a sign-in link that landed somewhere other than the account page: finish there
      if (isCallback && !acctBox && (user || authError)) { location.replace(ACCOUNT_URL + (authError ? location.hash || location.search : '')); return null; }
      if (isCallback) history.replaceState(null, '', location.pathname);
      if (!user) return null;
      claimReferral();
      return pull().then(function (hereChanged) {
        return pullLabs().then(function (pushed) { if (pushed) award(); return hereChanged; });
      }).then(function (hereChanged) {
        var flag = 'lx-acct-reloaded';
        if (hereChanged && !sessionStorage.getItem(flag)) { sessionStorage.setItem(flag, '1'); location.reload(); }
        else sessionStorage.removeItem(flag);
        return user;
      }).catch(function (e) { console.warn('AiVRIC Learning: could not load account progress', e); return user; });
    }).catch(function (e) { console.warn('AiVRIC Learning:', e); if (acctBox) acctError(e); return null; });
  }

  function claimReferral() {
    var r; try { r = JSON.parse(localStorage.getItem('lx-ref')); } catch (e) {}
    if (!r || !r.u || Date.now() - r.t > 30 * 864e5) return;
    sbc.rpc('claim_referral', { p_username: r.u }).then(function (res) { if (!res.error) try { localStorage.removeItem('lx-ref'); } catch (e) {} });
  }
  // a public client for pages that only read public data (public profiles, share pages)
  var anonP = null;
  function anonClient() {
    if (sbc) return Promise.resolve(sbc);
    return anonP || (anonP = client());
  }

  window.AivricAccount = {
    signedIn: function () { return !!(user || (stored() && stored().user)); },
    flush: function () { return user ? flush() : Promise.resolve(); },
    user: function () { return user; },
    client: function () { return sbc; },
    anonClient: anonClient,
    award: award, need: need, needCss: needCss, root: ROOT, esc: esc, paintHeader: function () { paintHeader(user); },
    rpcAnon: function (fn, args) {
      return fetch(SB_URL + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(args || {}) })
        .then(function (r) { if (!r.ok) throw new Error('lookup failed (' + r.status + ')'); return r.json(); });
    },
    signOut: function () {
      return flush().then(function () { return sbc.auth.signOut(); }).then(function () {
        user = null; try { localStorage.removeItem('lx-me'); } catch (e) {} paintHeader(null);
      });
    },
  };

  /* ---- account page -------------------------------------------------------------------------------- */
  var keys = data.keys || {};
  function acctError(e) {
    acctBox.innerHTML = '<div class="lx-acct-card"><h2>Sign-in is unavailable</h2><p class="lx-acct-err">' + esc(e && e.message || e) +
      '</p><p>The lessons still work without an account, and your progress is kept in this browser.</p></div>';
  }
  function courseState(slug) {
    var k = keys[slug], c = learn.course(slug);
    var lessons = k.lessons, done = 0, answered = 0, right = 0, total = 0, next = null;
    lessons.forEach(function (l) {
      var a = c.answers[l.slug] || [], isDone = c.done.indexOf(l.slug) >= 0;
      if (isDone) done++; else if (!next) next = l;
      l.key.forEach(function (ans, i) { total++; if (a[i] != null) { answered++; if (+a[i] === ans) right++; } });
    });
    return { k: k, done: done, lessons: lessons.length, answered: answered, total: total, right: right, next: next,
      score: total ? Math.round(100 * right / total) : 0, complete: done === lessons.length && answered === total };
  }

  function renderSignedOut() {
    var gated = /^(video|lab)$/.test(searchq.get('for') || '');   // arrived from the free-account prompt (assets/learn/gate.js)
    acctBox.innerHTML = '<div class="lx-acct-grid"><div class="lx-acct-card">' +
      (gated ? '<h2>Create your free account</h2>' +
        '<p>A free account unlocks every lesson video and lab, keeps your progress and knowledge-check answers on any device, and lets you claim a verifiable certificate when you finish a course. Already have one? Sign in the same way.</p>'
      : '<h2>Sign in to AiVRIC Learning</h2>' +
        '<p>An account unlocks every lesson video and lab, keeps your progress and knowledge-check answers across devices, and lets you claim a verifiable certificate when you finish a course. The lesson text stays open without one.</p>') +
      (authError ? '<p class="lx-acct-err" role="alert">' + esc(authError) + '</p>' : '') +
      '<form class="lx-acct-form" data-email-form novalidate><label for="lx-email">Work email</label>' +
      '<input id="lx-email" type="email" name="email" autocomplete="email" required placeholder="you@company.com" />' +
      '<button class="sx-btn sx-btn-primary" type="submit">Email me a sign-in link</button>' +
      '<p class="lx-acct-msg" data-email-msg role="status" aria-live="polite"></p></form>' +
      '<div class="lx-acct-or"><span>or</span></div>' +
      '<div class="lx-acct-sso"><button type="button" class="sx-btn sx-btn-ghost" data-oauth="google">Continue with Google</button>' +
      '<button type="button" class="sx-btn sx-btn-ghost" data-oauth="azure">Continue with Microsoft</button></div>' +
      '<p class="lx-acct-fine">No password to remember. We use your email only to sign you in and to put your name on certificates.</p>' +
      '</div>' + localSummary() + '</div>';
    var form = $('[data-email-form]', acctBox), msg = $('[data-email-msg]', acctBox);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.email.value.trim(), btn = $('button', form);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.className = 'lx-acct-msg is-err'; msg.textContent = 'Enter a valid email address.'; return; }
      btn.disabled = true; msg.className = 'lx-acct-msg'; msg.textContent = 'Sending…';
      client().then(function (sb) { return sb.auth.signInWithOtp({ email: email, options: { emailRedirectTo: ACCOUNT_URL } }); })
        .then(function (r) {
          if (r.error) throw r.error;
          msg.className = 'lx-acct-msg is-ok'; msg.textContent = 'Check your inbox at ' + email + ' for a sign-in link. You can close this tab.';
        })
        .catch(function (err) { msg.className = 'lx-acct-msg is-err'; msg.textContent = err.message || 'Could not send the link. Try again.'; })
        .then(function () { btn.disabled = false; });
    });
    $$('[data-oauth]', acctBox).forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-oauth');
        b.disabled = true;
        client().then(function (sb) {
          return sb.auth.signInWithOAuth({ provider: p, options: Object.assign({ redirectTo: ACCOUNT_URL }, p === 'azure' ? { scopes: 'email' } : {}) });
        }).then(function (r) { if (r.error) throw r.error; })
          .catch(function (err) { b.disabled = false; msg.className = 'lx-acct-msg is-err'; msg.textContent = err.message || 'Could not start sign-in.'; });
      });
    });
  }

  function localSummary() {
    var started = Object.keys(keys).filter(function (s) { var c = learn.course(s); return c.done.length || Object.keys(c.answers).length; });
    if (!started.length) return '<div class="lx-acct-card lx-acct-aside"><h3>New here?</h3><p>Start with a <a href="' + ROOT + 'foundations/">Foundations course</a> such as GRC Management or AI Governance, or browse the <a href="' + ROOT + 'platform/">AiVRIC Platform school</a>. Sign in whenever you like: progress you make first comes with you.</p></div>';
    return '<div class="lx-acct-card lx-acct-aside"><h3>On this browser</h3><p>You have progress in ' + started.length + ' course' + (started.length > 1 ? 's' : '') +
      '. Sign in and it is saved to your account.</p><ul>' + started.map(function (s) { var st = courseState(s); return '<li>' + esc(st.k.title) + ' <small>' + st.done + ' of ' + st.lessons + '</small></li>'; }).join('') + '</ul></div>';
  }

  function renderSignedIn() {
    acctBox.innerHTML = '<div class="lx-acct-head"><div><p class="sx-eyebrow">Signed in</p><h2>' + esc(nameOf(user) || user.email) + '</h2><p class="lx-acct-sub">' + esc(user.email || '') + '</p></div>' +
      '<button type="button" class="sx-btn sx-btn-ghost" data-signout>Sign out</button></div>' +
      '<div class="lx-acct-card lx-acct-name"><form data-name-form><label for="lx-name">Name on your certificates</label>' +
      '<div class="lx-acct-row"><input id="lx-name" name="name" maxlength="120" autocomplete="name" placeholder="Your full name" />' +
      '<button class="sx-btn sx-btn-ghost" type="submit">Save</button></div><p class="lx-acct-msg" data-name-msg role="status" aria-live="polite"></p></form></div>' +
      '<div data-certs></div><h3 class="lx-acct-h">Your courses</h3><div class="lx-acct-courses" data-courses><p class="lx-acct-sub">Loading…</p></div>';
    $('[data-signout]', acctBox).addEventListener('click', function () {
      flush().then(function () { return sbc.auth.signOut(); }).then(function () { user = null; paintHeader(null); renderAccount(); });
    });
    var nameForm = $('[data-name-form]', acctBox), nameMsg = $('[data-name-msg]', acctBox);
    sbc.from('user_profiles').select('display_name').eq('id', user.id).maybeSingle().then(function (r) {
      nameForm.name.value = (r.data && r.data.display_name) || nameOf(user) || '';
    });
    nameForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = nameForm.name.value.replace(/\s+/g, ' ').trim();
      if (!v) { nameMsg.className = 'lx-acct-msg is-err'; nameMsg.textContent = 'Enter the name to print on your certificates.'; return; }
      sbc.from('user_profiles').upsert({ id: user.id, display_name: v, updated_at: new Date().toISOString() }).then(function (r) {
        if (r.error) { nameMsg.className = 'lx-acct-msg is-err'; nameMsg.textContent = r.error.message; return; }
        nameMsg.className = 'lx-acct-msg is-ok'; nameMsg.textContent = 'Saved. New certificates will use this name.';
      });
    });
    loadCourses();
  }

  function loadCourses() {
    var list = $('[data-courses]', acctBox), certsEl = $('[data-certs]', acctBox);
    sbc.from('learn_certificates').select('credential_id,course_slug,course_title,score_pct,issued_at').order('issued_at', { ascending: false }).then(function (r) {
      var certs = {}; (r.data || []).forEach(function (c) { certs[c.course_slug] = c; });
      certsEl.innerHTML = r.data && r.data.length ? '<h3 class="lx-acct-h">Your certificates</h3><div class="lx-acct-certs">' + r.data.map(function (c) {
        return '<a class="lx-acct-cert" href="' + ROOT + 'certificate/?id=' + encodeURIComponent(c.credential_id) + '"><small>Certificate · ' + esc(new Date(c.issued_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })) +
          '</small><b>' + esc(c.course_title) + '</b><span>' + esc(c.credential_id) + ' · ' + c.score_pct + '%</span></a>';
      }).join('') + '</div>' : '';
      var slugs = Object.keys(keys), started = slugs.filter(function (s) { var c = learn.course(s); return certs[s] || c.done.length || Object.keys(c.answers).length; });
      if (!started.length) { list.innerHTML = '<p class="lx-acct-sub">You haven\'t started a course yet. <a href="' + ROOT + 'foundations/">Browse Foundations</a> or the <a href="' + ROOT + 'platform/">Platform school</a>.</p>'; return; }
      list.innerHTML = started.map(function (s) {
        var st = courseState(s), cert = certs[s], pass = st.k.pass, action;
        if (cert) action = '<a class="sx-btn sx-btn-ghost" href="' + ROOT + 'certificate/?id=' + encodeURIComponent(cert.credential_id) + '">View certificate</a>';
        else if (st.complete && st.score >= pass) action = '<button type="button" class="sx-btn sx-btn-primary" data-claim="' + esc(s) + '">Claim certificate</button>';
        else if (st.complete) action = '<a class="sx-btn sx-btn-ghost" href="' + ROOT + st.k.url + '">Retake checks to reach ' + pass + '%</a>';
        else action = '<a class="sx-btn sx-btn-ghost" href="' + ROOT + st.k.url + (st.next ? st.next.slug + '/' : '') + '">Continue</a>';
        return '<div class="lx-acct-course"><div><b>' + esc(st.k.title) + '</b><span class="lx-acct-sub">' + st.done + ' of ' + st.lessons + ' lessons · knowledge checks ' +
          (st.answered ? st.score + '% (' + st.right + ' of ' + st.total + ')' : 'not started') + ' · ' + pass + '% to certify</span>' +
          '<div class="lx-course-bar" style="--done:' + Math.round(100 * st.done / st.lessons) + '%"><span></span></div></div>' +
          '<div class="lx-acct-act">' + action + '<p class="lx-acct-msg" role="status" aria-live="polite"></p></div></div>';
      }).join('');
      $$('[data-claim]', list).forEach(function (b) {
        b.addEventListener('click', function () {
          var s = b.getAttribute('data-claim'), msg = b.parentNode.querySelector('.lx-acct-msg');
          var name = $('[data-name-form]', acctBox).name.value.replace(/\s+/g, ' ').trim();
          if (!name) { msg.className = 'lx-acct-msg is-err'; msg.textContent = 'Add the name to print on your certificate above first.'; $('#lx-name').focus(); return; }
          b.disabled = true; msg.className = 'lx-acct-msg'; msg.textContent = 'Checking your answers…';
          flush().then(function () { return sbc.rpc('issue_learn_certificate', { p_course: s, p_name: name }); }).then(function (r) {
            if (r.error) throw r.error;
            var c = Array.isArray(r.data) ? r.data[0] : r.data;
            location.href = ROOT + 'certificate/?id=' + encodeURIComponent(c.credential_id);
          }).catch(function (err) { b.disabled = false; msg.className = 'lx-acct-msg is-err'; msg.textContent = err.message || 'Could not issue the certificate.'; });
        });
      });
    });
  }

  function renderAccount() {
    if (!acctBox) return;
    if (!user) return renderSignedOut();
    needCss();
    need(['badges', 'share', 'profile']).then(function () {
      return window.AivricProfile.mount(acctBox, { sb: sbc, user: user, keys: keys, learn: learn });
    }).catch(function (e) { console.warn('AiVRIC Learning: profile unavailable, showing the basic view', e); renderSignedIn(); });
  }

  /* ---- certificate page ---------------------------------------------------------------------------- */
  function renderCert() {
    var id = (searchq.get('id') || '').trim().toUpperCase();
    function notFound(text) {
      certBox.innerHTML = '<div class="lx-acct-card lx-cert-missing"><h2>Certificate not found</h2><p>' + esc(text) +
        '</p><p><a href="' + ROOT + 'verify.html">Verify another credential</a> · <a href="' + ROOT + '">AiVRIC Learning</a></p></div>';
    }
    if (!/^AIL-[0-9A-F]{12}$/.test(id)) return notFound(id ? 'No AiVRIC Learning certificate has the ID ' + id + '.' : 'This link is missing a certificate ID.');
    fetch(SB_URL + '/rest/v1/rpc/get_learn_certificate', {
      method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_id: id }),
    }).then(function (r) { if (!r.ok) throw new Error('lookup failed (' + r.status + ')'); return r.json(); }).then(function (rows) {
      var c = rows && rows[0];
      if (!c) return notFound('No AiVRIC Learning certificate has the ID ' + id + '.');
      var issued = new Date(c.issued_at), when = issued.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
      var link = location.origin + location.pathname + '?id=' + encodeURIComponent(c.credential_id);
      var li = 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=' + encodeURIComponent(c.course_title) +
        '&organizationId=109254024&issueYear=' + issued.getFullYear() + '&issueMonth=' + (issued.getMonth() + 1) +
        '&certUrl=' + encodeURIComponent(link) + '&certId=' + encodeURIComponent(c.credential_id);
      document.title = c.course_title + ' certificate — ' + c.learner_name + ' | AiVRIC Learning';
      certBox.innerHTML = '<div class="lx-cert" role="document" aria-label="Certificate of completion">' +
        '<img class="lx-cert-logo" src="' + ROOT + 'assets/brand/aivric-horizontal-reversed.svg" alt="AiVRIC" width="171" height="32" />' +
        '<p class="lx-cert-k">Certificate of completion</p><p class="lx-cert-pre">This certifies that</p>' +
        '<h1 class="lx-cert-name">' + esc(c.learner_name) + '</h1>' +
        '<p class="lx-cert-pre">completed every lesson and knowledge check of the AiVRIC Learning course</p>' +
        '<h2 class="lx-cert-course">' + esc(c.course_title) + '</h2>' +
        '<dl class="lx-cert-meta"><div><dt>Issued</dt><dd>' + esc(when) + '</dd></div><div><dt>Knowledge-check score</dt><dd>' + c.score_pct + '%</dd></div>' +
        '<div><dt>Credential ID</dt><dd>' + esc(c.credential_id) + '</dd></div></dl>' +
        '<p class="lx-cert-verify">Verify at academy.aivric.com/verify.html?id=' + esc(c.credential_id) + '</p></div>' +
        '<div class="lx-cert-tools"><button type="button" class="sx-btn sx-btn-primary" data-cert-share>Share</button><button type="button" class="sx-btn sx-btn-ghost" data-print>Print or save as PDF</button>' +
        '<button type="button" class="sx-btn sx-btn-ghost" data-copy>Copy link</button>' +
        '<a class="sx-btn sx-btn-ghost" href="' + esc(li) + '" target="_blank" rel="noopener">Add to LinkedIn</a>' +
        (keys[c.course_slug] ? '<a class="sx-btn sx-btn-ghost" href="' + ROOT + keys[c.course_slug].url + '">See the course</a>' : '') + '</div>';
      $('[data-print]', certBox).addEventListener('click', function () { print(); });
      $('[data-cert-share]', certBox).addEventListener('click', function () {
        needCss();
        need(['badges', 'share']).then(function () {
          var cm = cachedMe(), mine = user && cm.uid === user.id;
          window.AivricShare.open({ kind: 'certificate', owner: !!mine,
            cert: { id: c.credential_id, title: c.course_title, course: c.course_slug, score: c.score_pct, issued_at: c.issued_at, name: c.learner_name },
            profile: mine ? { display_name: cm.name, username: cm.username, avatar_url: cm.avatar } : { display_name: c.learner_name } });
        });
      });
      $('[data-copy]', certBox).addEventListener('click', function (e) {
        var b = e.currentTarget;
        (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(function () { b.textContent = 'Link copied'; }, function () { prompt('Copy this link', link); });
      });
    }).catch(function () { notFound('The certificate service could not be reached. Try again in a moment.'); });
  }

  /* ---- go ------------------------------------------------------------------------------------------ */
  if (certBox) renderCert();
  if (pubBox || shareBox) {
    needCss();
    need(['badges', 'share', 'profile']).then(function () {
      if (pubBox) window.AivricProfile.mountPublic(pubBox, { keys: keys });
      if (shareBox) window.AivricProfile.mountLanding(shareBox, { keys: keys, data: data });
    });
  }
  // back to the video or lab that asked for an account (assets/learn/gate.js): once, within the hour, after signing in
  function returnAfterSignIn() {
    var r = null; try { r = JSON.parse(localStorage.getItem('lx-return')); localStorage.removeItem('lx-return'); } catch (e) {}
    if (!r || typeof r.u !== 'string' || !/^\/(?!\/)/.test(r.u) || Date.now() - (+r.t || 0) > 60 * 60 * 1000) return false;
    location.replace(r.u); return true;
  }
  start().then(function () {
    if (acctBox && user && returnAfterSignIn()) return;
    if (acctBox) return renderAccount();
    if (!user) return;
    // catch up on badges now and then (lesson completions check straight away)
    var last = +(sessionStorage.getItem('lx-award') || 0);
    if (Date.now() - last > 10 * 60 * 1000) { try { sessionStorage.setItem('lx-award', String(Date.now())); } catch (e) {} award(); }
  });
})();
