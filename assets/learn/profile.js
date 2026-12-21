/* AiVRIC Learning: the learner profile.
   mount(box)        /account/ when signed in: the learner's own profile (overview, courses, certificates, badges, edit).
   mountPublic(box)  /u/?<username>: a profile the learner made public.
   mountLanding(box) /share/certificate/<course>/ and /share/badge/<id>/: who earned it, and an invitation to start.
   Data comes from the database (my_profile, get_public_profile; supabase/migrations/20261207_learner_profiles.sql).
   Needs account.js (window.AivricAccount), badges.js (window.AivricBadges) and share.js (window.AivricShare). */
(function () {
  'use strict';
  var A = window.AivricAccount, B = window.AivricBadges, S = window.AivricShare;
  var ROOT = A.root, esc = A.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var THEMES = [['aurora', 'Aurora'], ['cyan', 'Glacier'], ['violet', 'Nebula'], ['emerald', 'Signal'], ['ember', 'Ember'], ['graphite', 'Graphite']];

  /* ---- small helpers ------------------------------------------------------------------------------- */
  var I = {
    edit: 'M4 20h4L19 9l-4-4L4 16v4ZM14 6l4 4',
    share: 'M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6.5h14V13',
    eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    building: 'M4 21V4.5h10V21M14 9h6v12M7.5 8h3M7.5 12h3M7.5 16h3M4 21h17',
    pin: 'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11ZM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
    cal: 'M4.5 6h15v14h-15V6ZM4.5 10h15M8.5 3.5V8M15.5 3.5V8',
    globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3Z',
    check: 'M5 12.5l4.5 4.5L19 7',
    copy: 'M8 8h11v12H8V8ZM5 16V4h11',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    upload: 'M12 16V4M7.5 8.5 12 4l4.5 4.5M4 15v5h16v-5',
    flame: 'M12 3c1.2 3.2 4.5 4.8 4.5 9a4.5 4.5 0 0 1-9 0c0-1.7.8-3 1.7-4 .3 1.6 1.3 2.3 2.2 2.3 0-3.2-.9-5.3.6-7.3Z',
    spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
    book: 'M3 5.5c3-1.2 6-1.2 9 .8 3-2 6-2 9-.8v14c-3-1.2-6-1.2-9 .8-3-2-6-2-9-.8v-14ZM12 6.3v14',
    medal: 'M12 15.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM8.5 14.3 7 21l5-2.6 5 2.6-1.5-6.7',
    lock: 'M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9.5h-13V11Z',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5a7.5 7.5 0 0 1 15 0',
    verified: 'M12 2.8l2.3 1.7 2.8-.2.9 2.7 2.4 1.5-.9 2.7.9 2.7-2.4 1.5-.9 2.7-2.8-.2L12 21.2l-2.3-1.7-2.8.2-.9-2.7-2.4-1.5.9-2.7-.9-2.7 2.4-1.5.9-2.7 2.8.2L12 2.8ZM8.5 12.2l2.4 2.4 4.6-4.8',
  };
  function ic(name, cls) { return '<svg class="pf-ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + I[name] + '"/></svg>'; }
  var BRAND = {
    linkedin: '<svg class="pf-ic pf-ic-fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z"/></svg>',
    x: '<svg class="pf-ic pf-ic-fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.57l11.1 14.47Z"/></svg>',
    github: '<svg class="pf-ic pf-ic-fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-3 18.52c.48.09.65-.2.65-.46v-1.6c-2.65.57-3.2-1.27-3.2-1.27-.44-1.1-1.06-1.4-1.06-1.4-.87-.6.06-.58.06-.58.96.07 1.47.98 1.47.98.85 1.46 2.23 1.04 2.78.8.08-.62.33-1.04.6-1.28-2.12-.24-4.34-1.06-4.34-4.7 0-1.04.37-1.89.98-2.55-.1-.24-.42-1.21.09-2.53 0 0 .8-.26 2.62.97a9.1 9.1 0 0 1 4.77 0c1.82-1.23 2.62-.97 2.62-.97.52 1.32.2 2.29.1 2.53.6.66.97 1.51.97 2.55 0 3.65-2.23 4.46-4.35 4.7.34.29.65.87.65 1.76v2.6c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5Z"/></svg>',
  };
  function fmt(iso, long) { if (!iso) return ''; var d = new Date(iso); return d.toLocaleDateString('en-US', long ? { year: 'numeric', month: 'long', day: 'numeric' } : { year: 'numeric', month: 'short', day: 'numeric' }); }
  function monthYear(iso) { return iso ? new Date(iso).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : ''; }
  function initials(name) { return (name || '?').split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : null; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }

  function avatar(p, size) {
    var name = p.display_name || p.username || 'Learner';
    // initials underneath, so a photo that fails to load falls back to them
    return '<span class="pf-av-ini" aria-hidden="true">' + esc(initials(name)) + '</span>' +
      (p.avatar_url ? '<img class="pf-av-img" src="' + esc(p.avatar_url) + '" alt="' + esc(name) + '" width="' + size + '" height="' + size + '" onerror="this.classList.add(\'is-broken\')" />' : '');
  }
  function socials(p) {
    var out = [];
    if (safeUrl(p.linkedin)) out.push('<a href="' + esc(p.linkedin) + '" target="_blank" rel="noopener nofollow ugc" aria-label="LinkedIn">' + BRAND.linkedin + '</a>');
    if (p.x_handle) out.push('<a href="https://x.com/' + encodeURIComponent(p.x_handle) + '" target="_blank" rel="noopener nofollow ugc" aria-label="X">' + BRAND.x + '</a>');
    if (p.github) out.push('<a href="https://github.com/' + encodeURIComponent(p.github) + '" target="_blank" rel="noopener nofollow ugc" aria-label="GitHub">' + BRAND.github + '</a>');
    if (safeUrl(p.website)) out.push('<a href="' + esc(p.website) + '" target="_blank" rel="noopener nofollow ugc" aria-label="Website">' + ic('globe') + '</a>');
    return out.length ? '<div class="pf-socials">' + out.join('') + '</div>' : '';
  }

  /* ---- shared building blocks ---------------------------------------------------------------------- */
  function hero(d, mode) {
    var p = d.profile || {}, s = d.stats || {}, name = p.display_name || (mode === 'owner' ? 'Your name' : p.username);
    var span = Math.max(1, (s.level_next || 100) - (s.level_floor || 0)), pct = Math.min(100, Math.round(100 * ((s.xp || 0) - (s.level_floor || 0)) / span));
    var certs = (d.certificates || []).length;
    var meta = [];
    if (p.company || p.job_role) meta.push(ic('building') + '<span>' + esc([p.job_role, p.company].filter(Boolean).join(' at ')) + '</span>');
    if (p.location) meta.push(ic('pin') + '<span>' + esc(p.location) + '</span>');
    var joined = d.joined || p.joined; if (joined) meta.push(ic('cal') + '<span>Learning since ' + esc(monthYear(joined)) + '</span>');
    var actions = mode === 'owner'
      ? '<button type="button" class="pf-btn pf-btn-glow" data-act="share-profile">' + ic('share') + 'Share profile</button>' +
        '<a class="pf-btn" href="#edit" data-tab-link="edit">' + ic('edit') + 'Edit profile</a>' +
        (p.is_public && p.username ? '<a class="pf-btn pf-btn-quiet" href="' + ROOT + 'u/?' + encodeURIComponent(p.username) + '" target="_blank" rel="noopener">' + ic('eye') + 'View public</a>' : '')
      : '<button type="button" class="pf-btn" data-act="share-profile">' + ic('share') + 'Share</button>' +
        '<a class="pf-btn pf-btn-glow" href="' + ROOT + 'foundations/?ref=' + encodeURIComponent(p.username || '') + '">Learn with ' + esc((name || '').split(/\s+/)[0]) + ic('arrow') + '</a>';
    return '<section class="pf-hero pf-th-' + esc(p.theme || 'aurora') + '">' +
      '<div class="pf-cover" aria-hidden="true"><span class="pf-aurora"></span><span class="pf-mesh"></span><span class="pf-cover-fade"></span></div>' +
      '<div class="pf-wrap pf-hero-in">' +
        '<div class="pf-av" style="--p:' + pct + '"><div class="pf-av-face">' + avatar(p, 132) + '</div>' +
          '<span class="pf-av-lvl" title="Level ' + (s.level || 1) + '">' + (s.level || 1) + '</span></div>' +
        '<div class="pf-id">' +
          '<p class="pf-eyebrow">Level ' + (s.level || 1) + ' · ' + esc(B.levelName(s.level)) + (mode === 'owner' && !p.is_public ? ' <span class="pf-pill">Private profile</span>' : '') + '</p>' +
          '<h1 class="pf-name">' + esc(name || 'Learner') + (certs ? '<span class="pf-verified" title="Holds ' + plural(certs, 'verified certificate') + '">' + ic('verified') + '</span>' : '') + '</h1>' +
          (p.username ? '<p class="pf-handle">@' + esc(p.username) + '</p>' : mode === 'owner' ? '<p class="pf-handle"><a href="#edit" data-tab-link="edit">Claim your @username</a></p>' : '') +
          (p.headline ? '<p class="pf-headline">' + esc(p.headline) + '</p>' : '') +
          (meta.length ? '<ul class="pf-meta">' + meta.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>' : '') +
          socials(p) +
        '</div>' +
        '<div class="pf-actions">' + actions + '</div>' +
      '</div></section>';
  }

  function statsBar(d) {
    var s = d.stats || {}, earned = (d.badges || []).length;
    var span = Math.max(1, (s.level_next || 100) - (s.level_floor || 0)), into = (s.xp || 0) - (s.level_floor || 0);
    return '<div class="pf-wrap"><div class="pf-stats">' +
      '<div class="pf-stat pf-stat-xp"><div class="pf-ring" style="--p:' + Math.round(100 * into / span) + '"><b>' + (s.level || 1) + '</b></div>' +
        '<div><small>' + esc(B.levelName(s.level)) + '</small><strong>' + (s.xp || 0).toLocaleString() + ' XP</strong><span>' + Math.max(0, (s.level_next || 100) - (s.xp || 0)).toLocaleString() + ' XP to ' + esc(B.levelName((s.level || 1) + 1)) + '</span></div></div>' +
      stat('book', s.courses_completed || 0, 'Courses completed', (s.courses_started || 0) + ' started') +
      stat('medal', s.certificates || 0, 'Certificates', 'of ' + (s.courses_total || 10)) +
      stat('spark', earned, 'Badges', 'of ' + B.BADGES.length) +
      stat('flame', s.streak_current || 0, 'Day streak', 'Best ' + (s.streak_best || 0)) +
    '</div></div>';
    function stat(icon, n, label, sub) { return '<div class="pf-stat">' + ic(icon, 'pf-stat-ic') + '<div><strong>' + n + '</strong><small>' + label + '</small><span>' + sub + '</span></div></div>'; }
  }

  function tabs(d, mode, active) {
    var s = d.stats || {}, list = [['overview', 'Overview'], ['courses', 'Courses', (s.courses || []).length], ['certificates', 'Certificates', (d.certificates || []).length], ['badges', 'Badges', (d.badges || []).length + '/' + B.BADGES.length]];
    if (mode === 'owner') list.push(['edit', 'Edit profile']);
    return '<div class="pf-wrap"><nav class="pf-tabs" role="tablist" aria-label="Profile">' + list.map(function (t) {
      return '<a role="tab" href="#' + t[0] + '" data-tab-link="' + t[0] + '" aria-selected="' + (t[0] === active) + '"' + (t[0] === active ? ' class="is-on"' : '') + '>' + t[1] +
        (t[2] != null && t[2] !== '' ? '<span>' + t[2] + '</span>' : '') + '</a>';
    }).join('') + '</nav></div>';
  }

  function certSeal(uid, size) { return B.svg({ id: 'cert', title: 'Certificate', tier: 'gold', icon: 'medal' }, { size: size || 64, uid: uid }); }

  function certCard(c, d, owner) {
    var p = d.profile || {};
    return '<article class="pf-cert">' +
      '<div class="pf-cert-face"><div class="pf-cert-top">' + certSeal('c' + c.id, 58) + '<div><small>Certificate of completion</small><b>' + esc(c.title) + '</b></div></div>' +
        '<p class="pf-cert-name">' + esc(c.name || p.display_name || '') + '</p>' +
        '<dl><div><dt>Issued</dt><dd>' + esc(fmt(c.issued_at)) + '</dd></div><div><dt>Score</dt><dd>' + c.score + '%</dd></div><div><dt>ID</dt><dd>' + esc(c.id) + '</dd></div></dl></div>' +
      '<div class="pf-cert-acts">' +
        '<button type="button" class="pf-btn pf-btn-glow pf-btn-sm" data-act="share-cert" data-id="' + esc(c.id) + '">' + ic('share') + 'Share</button>' +
        '<a class="pf-btn pf-btn-sm" href="' + ROOT + 'certificate/?id=' + encodeURIComponent(c.id) + '">View</a>' +
        (owner ? '<a class="pf-btn pf-btn-sm pf-btn-quiet" target="_blank" rel="noopener" href="' + esc(S.linkedInCertUrl(c)) + '">Add to LinkedIn</a>' : '') +
      '</div></article>';
  }

  function badgeTile(b, have, s, owner) {
    var need = !have && b.need && s ? b.need(s) : null, pct = need ? Math.min(100, Math.round(100 * (need[0] || 0) / Math.max(1, need[1]))) : 0;
    return '<button type="button" class="pf-badge' + (have ? ' is-earned' : '') + ' pf-tier-' + b.tier + '" data-act="badge" data-id="' + b.id + '">' +
      B.svg(b, { earned: !!have, size: 96, uid: 't' + b.id }) +
      '<b>' + esc(b.title) + '</b><small>' + esc(have ? 'Earned ' + fmt(have.earned_at) : b.what) + '</small>' +
      (have ? '<span class="pf-tier">' + B.TIERS[b.tier].name + ' · +' + b.xp + ' XP</span>'
        : need ? '<span class="pf-prog" style="--p:' + pct + '%"><i></i></span><span class="pf-tier">' + Math.min(need[0] || 0, need[1]) + ' / ' + need[1] + '</span>'
        : '<span class="pf-tier">' + B.TIERS[b.tier].name + ' · +' + b.xp + ' XP</span>') +
      '</button>';
  }

  function heatmap(days) {
    var set = {}; (days || []).forEach(function (d) { set[String(d).slice(0, 10)] = 1; });
    var today = new Date(); today.setUTCHours(0, 0, 0, 0);
    var end = new Date(today); end.setUTCDate(end.getUTCDate() + (6 - end.getUTCDay()));
    var cells = '', active = 0, weeks = 26;
    for (var w = weeks - 1; w >= 0; w--) {
      cells += '<span class="pf-hm-col">';
      for (var dw = 6; dw >= 0; dw--) {
        var dt = new Date(end); dt.setUTCDate(end.getUTCDate() - (w * 7 + dw));
        var key = dt.toISOString().slice(0, 10), on = set[key], future = dt > today;
        if (on) active++;
        cells += '<i class="' + (on ? 'is-on' : '') + (future ? ' is-future' : '') + '" title="' + (on ? 'Learned on ' : '') + esc(fmt(key)) + '"></i>';
      }
      cells += '</span>';
    }
    return '<div class="pf-hm" role="img" aria-label="' + active + ' learning days in the last six months">' + cells + '</div>' +
      '<p class="pf-sub">' + plural(active, 'learning day') + ' in the last six months</p>';
  }

  // the labs a learner has run: best score and runs; for the owner, an invitation when there are none yet
  function labsCard(s, owner) {
    var labs = s.labs || [];
    if (!owner && !labs.length) return '';
    return '<div class="pf-card"><div class="pf-card-h"><h3>Labs</h3><a href="' + ROOT + 'labs/">All labs</a></div>' +
      (labs.length ? '<ul class="pf-labs">' + labs.map(function (l) {
        return '<li><a href="' + ROOT + 'labs/' + esc(l.slug) + '/"><b>' + esc(l.title) + '</b><small>Best ' + l.best + '%' + (l.strong ? ' · in command' : '') +
          (owner ? ' · ' + plural(l.runs || 1, 'run') : '') + '</small><span class="pf-bar" style="--p:' + l.best + '%"><i></i></span></a></li>';
      }).join('') + '</ul>' : '<p class="pf-empty-sm">Run a tabletop exercise: decisions against the clock, and an after-action report at the end.</p>') +
      (owner && s.labs_total ? '<p class="pf-sub">' + (s.labs_done || 0) + ' of ' + s.labs_total + ' labs finished</p>' : '') + '</div>';
  }

  function achievements(d, limit) {
    var items = (d.badges || []).map(function (b) { var def = B.byId(b.id); return def && { t: b.earned_at, html: B.svg(def, { size: 44, uid: 'a' + b.id }), title: def.title, sub: B.TIERS[def.tier].name + ' badge', act: 'share-badge', id: b.id }; })
      .concat((d.certificates || []).map(function (c) { return { t: c.issued_at, html: certSeal('ac' + c.id, 44), title: c.title, sub: 'Certificate · ' + c.score + '%', act: 'share-cert', id: c.id }; }))
      .filter(Boolean).sort(function (a, b) { return new Date(b.t) - new Date(a.t); }).slice(0, limit || 6);
    if (!items.length) return '<p class="pf-empty-sm">Achievements appear here as you learn.</p>';
    return '<ul class="pf-feed">' + items.map(function (it) {
      return '<li>' + it.html + '<div><b>' + esc(it.title) + '</b><small>' + esc(it.sub) + ' · ' + esc(fmt(it.t)) + '</small></div>' +
        '<button type="button" class="pf-icon-btn" data-act="' + it.act + '" data-id="' + esc(it.id) + '" aria-label="Share ' + esc(it.title) + '">' + ic('share') + '</button></li>';
    }).join('') + '</ul>';
  }

  /* ==================================== the learner's own profile ==================================== */
  function mount(box, ctx) {
    var st = { sb: ctx.sb, user: ctx.user, keys: ctx.keys || {}, learn: ctx.learn, d: null, tab: tabFromHash() || 'overview' };
    box.classList.add('pf-root');
    box.innerHTML = skeleton();
    hideStaticHero();
    function load() {
      return st.sb.rpc('my_profile').then(function (r) {
        if (r.error) throw r.error;
        st.d = r.data; cacheMe(st.d, st.user); render();
      });
    }
    function render() {
      var d = st.d;
      box.innerHTML = hero(d, 'owner') + statsBar(d) + tabs(d, 'owner', st.tab) + '<div class="pf-wrap"><div class="pf-panel" data-panel></div></div>';
      renderTab();
    }
    function renderTab() {
      var el = $('[data-panel]', box); if (!el) return;
      $$('.pf-tabs a', box).forEach(function (a) { var on = a.getAttribute('data-tab-link') === st.tab; a.classList.toggle('is-on', on); a.setAttribute('aria-selected', on); });
      el.innerHTML = ({ overview: ownerOverview, courses: coursesTab, certificates: certsTab, badges: badgesTab, edit: editTab }[st.tab] || ownerOverview)(st);
      if (st.tab === 'edit') wireEdit(st, el, reload);
    }
    function reload() { return load().then(function () { return A.award(); }); }
    st.reload = reload; st.load = load;

    box.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tab-link]');
      if (t) { e.preventDefault(); go(t.getAttribute('data-tab-link')); return; }
      var a = e.target.closest('[data-act]'); if (!a) return;
      act(a.getAttribute('data-act'), a.getAttribute('data-id'), a, st);
    });
    addEventListener('hashchange', function () { var t = tabFromHash(); if (t && t !== st.tab) { st.tab = t; renderTab(); } });
    document.addEventListener('lx:badges', function () { load(); });
    function go(tab) { st.tab = tab; history.replaceState(null, '', '#' + tab); renderTab(); var tb = $('.pf-tabs', box); if (tb && tb.getBoundingClientRect().top < 0) tb.scrollIntoView({ behavior: 'smooth' }); }
    st.go = go;

    return load().then(function () { return A.award(); }).catch(function (e) {
      if (/my_profile|function|schema cache/i.test(e && e.message || '')) throw e; // profiles not set up: fall back
      box.innerHTML = '<div class="pf-wrap"><div class="pf-card pf-error"><h2>We couldn\'t load your profile</h2><p>' + esc(e.message || e) + '</p><button class="pf-btn" type="button" onclick="location.reload()">Try again</button></div></div>';
    });
  }
  function tabFromHash() { var h = location.hash.replace('#', ''); return /^(overview|courses|certificates|badges|edit)$/.test(h) ? h : null; }
  function skeleton() {
    return '<section class="pf-hero pf-th-aurora is-loading"><div class="pf-cover"><span class="pf-aurora"></span><span class="pf-mesh"></span><span class="pf-cover-fade"></span></div>' +
      '<div class="pf-wrap pf-hero-in"><div class="pf-av"><div class="pf-av-face pf-shimmer"></div></div><div class="pf-id"><span class="pf-sk pf-sk-s"></span><span class="pf-sk pf-sk-l"></span><span class="pf-sk pf-sk-m"></span></div></div></section>' +
      '<div class="pf-wrap"><div class="pf-stats">' + '<div class="pf-stat pf-shimmer"></div>'.repeat(5) + '</div></div>';
  }
  function hideStaticHero() { var h = $('[data-account-hero]'); if (h) h.hidden = true; }
  function cacheMe(d, user) {
    var p = d.profile || {};
    try { localStorage.setItem('lx-me', JSON.stringify({ uid: user.id, name: p.display_name || '', avatar: p.avatar_url || '', username: p.username || '' })); } catch (e) {}
    A.paintHeader();
  }

  /* ---- overview ------------------------------------------------------------------------------------- */
  function ownerOverview(st) {
    var d = st.d, s = d.stats || {}, p = d.profile || {}, have = {};
    (d.badges || []).forEach(function (b) { have[b.id] = b; });
    // continue learning: the most recent course with lessons left, from this browser's progress
    var cont = null;
    (s.courses || []).forEach(function (c) {
      if (cont || c.done >= c.lessons) return;
      var k = st.keys[c.slug]; if (!k) return;
      var lc = st.learn.course(c.slug), next = k.lessons.filter(function (l) { return lc.done.indexOf(l.slug) < 0; })[0];
      if (next) cont = { c: c, k: k, next: next };
    });
    var close = B.BADGES.filter(function (b) { return !have[b.id] && b.need; }).map(function (b) { var n = b.need(s); return { b: b, r: (n[0] || 0) / Math.max(1, n[1]) }; })
      .sort(function (x, y) { return y.r - x.r; }).slice(0, 3);
    var checks = [['Photo', !!p.avatar_url], ['Username', !!p.username], ['Headline', !!p.headline], ['Organization', !!p.company], ['A social link', !!(p.linkedin || p.x_handle || p.github || p.website)], ['Bio', !!p.bio], ['Public profile', !!p.is_public]];
    var strength = Math.round(100 * checks.filter(function (c) { return c[1]; }).length / checks.length);
    var invite = p.username ? ROOT + '?ref=' + encodeURIComponent(p.username) : null;
    return '<div class="pf-grid">' +
      '<div class="pf-col">' +
        (cont ? '<a class="pf-card pf-continue" href="' + ROOT + cont.k.url + cont.next.slug + '/"><div><p class="pf-k">Continue learning</p><h3>' + esc(cont.c.title) + '</h3><p class="pf-sub">Next: ' + esc(cont.next.title) + '</p>' +
          '<span class="pf-bar" style="--p:' + Math.round(100 * cont.c.done / cont.c.lessons) + '%"><i></i></span><p class="pf-sub">' + cont.c.done + ' of ' + cont.c.lessons + ' lessons</p></div><span class="pf-go">' + ic('arrow') + '</span></a>'
          : '<a class="pf-card pf-continue" href="' + ROOT + 'platform/"><div><p class="pf-k">Start something new</p><h3>Pick your next course</h3><p class="pf-sub">' + Object.keys(st.keys).length + ' free courses, each with a certificate.</p></div><span class="pf-go">' + ic('arrow') + '</span></a>') +
        '<div class="pf-card"><div class="pf-card-h"><h3>Within reach</h3><a href="#badges" data-tab-link="badges">All badges</a></div>' +
          (close.length ? '<ul class="pf-next">' + close.map(function (x) {
            var n = x.b.need(s);
            return '<li>' + B.svg(x.b, { earned: false, size: 52, uid: 'n' + x.b.id }) + '<div><b>' + esc(x.b.title) + '</b><small>' + esc(x.b.how) + '</small><span class="pf-bar" style="--p:' + Math.round(100 * x.r) + '%"><i></i></span></div><em>' + Math.min(n[0] || 0, n[1]) + '/' + n[1] + '</em></li>';
          }).join('') + '</ul>' : '<p class="pf-empty-sm">You\'ve earned every badge that tracks progress. Remarkable.</p>') + '</div>' +
        labsCard(s, true) +
        '<div class="pf-card"><div class="pf-card-h"><h3>Learning activity</h3><span class="pf-sub">' + ic('flame') + ' ' + plural(s.streak_current || 0, 'day') + ' streak</span></div>' + heatmap(s.activity) + '</div>' +
      '</div>' +
      '<div class="pf-col">' +
        '<div class="pf-card"><div class="pf-card-h"><h3>Profile strength</h3><b class="pf-strength">' + strength + '%</b></div><span class="pf-bar pf-bar-lg" style="--p:' + strength + '%"><i></i></span>' +
          '<ul class="pf-checks">' + checks.map(function (c) { return '<li class="' + (c[1] ? 'is-ok' : '') + '">' + ic(c[1] ? 'check' : 'lock') + esc(c[0]) + '</li>'; }).join('') + '</ul>' +
          (strength < 100 ? '<a class="pf-btn pf-btn-sm" href="#edit" data-tab-link="edit">' + ic('edit') + 'Complete your profile</a>' : '<p class="pf-sub">Your profile is complete.</p>') + '</div>' +
        '<div class="pf-card"><div class="pf-card-h"><h3>Recent achievements</h3></div>' + achievements(d, 6) + '</div>' +
        '<div class="pf-card pf-invite"><p class="pf-k">Learn together</p><h3>Invite your team</h3><p class="pf-sub">Every course is free. When someone joins through your link and finishes a lesson, you earn the Connector badge.</p>' +
          (invite ? '<div class="pf-copy"><input readonly value="' + esc(invite) + '" aria-label="Your invite link" /><button type="button" class="pf-btn pf-btn-sm" data-act="copy" data-id="' + esc(invite) + '">' + ic('copy') + 'Copy</button></div>'
            : '<a class="pf-btn pf-btn-sm" href="#edit" data-tab-link="edit">Choose a username to get your invite link</a>') + '</div>' +
      '</div></div>';
  }

  /* ---- courses -------------------------------------------------------------------------------------- */
  function coursesTab(st) {
    var d = st.d, list = (d.stats && d.stats.courses) || [], owner = !!st.user;
    if (!list.length) return emptyState('book', owner ? 'No courses yet' : 'No courses shown', owner ? 'Start any course and it appears here, with your progress, scores and dates.' : 'This learner hasn\'t started a course yet, or keeps courses private.', owner ? '<a class="pf-btn pf-btn-glow" href="' + ROOT + 'platform/">Browse courses</a>' : '');
    var inProg = list.filter(function (c) { return c.done < c.lessons; }), done = list.filter(function (c) { return c.done >= c.lessons; });
    return (inProg.length ? '<h3 class="pf-h">In progress <span>' + inProg.length + '</span></h3><div class="pf-courses">' + inProg.map(row).join('') + '</div>' : '') +
      (done.length ? '<h3 class="pf-h">Completed <span>' + done.length + '</span></h3><div class="pf-courses">' + done.map(row).join('') + '</div>' : '');
    function row(c) {
      var k = st.keys[c.slug] || {}, pct = Math.round(100 * c.done / Math.max(1, c.lessons)), act = '';
      if (owner) {
        if (c.certificate) act = '<button type="button" class="pf-btn pf-btn-sm pf-btn-glow" data-act="share-cert" data-id="' + esc(c.certificate.id) + '">' + ic('share') + 'Share certificate</button>';
        else if (c.done >= c.lessons && c.score >= c.pass) act = '<button type="button" class="pf-btn pf-btn-sm pf-btn-glow" data-act="claim" data-id="' + esc(c.slug) + '">' + ic('medal') + 'Claim certificate</button>';
        else if (c.done >= c.lessons) act = '<a class="pf-btn pf-btn-sm" href="' + ROOT + (k.url || '') + '">Retake checks to reach ' + c.pass + '%</a>';
        else {
          var lc = st.learn.course(c.slug), next = (k.lessons || []).filter(function (l) { return lc.done.indexOf(l.slug) < 0; })[0];
          act = '<a class="pf-btn pf-btn-sm" href="' + ROOT + (k.url || '') + (next ? next.slug + '/' : '') + '">Continue' + ic('arrow') + '</a>';
        }
      }
      return '<div class="pf-course' + (c.certificate ? ' has-cert' : '') + '"><div class="pf-course-main">' +
        '<div class="pf-course-t"><a href="' + ROOT + (k.url || '') + '"><b>' + esc(c.title) + '</b></a>' + (c.certificate ? '<span class="pf-pill pf-pill-gold">' + ic('medal') + 'Certified</span>' : c.done >= c.lessons ? '<span class="pf-pill pf-pill-green">' + ic('check') + 'Complete</span>' : '') + '</div>' +
        '<span class="pf-bar" style="--p:' + pct + '%"><i></i></span>' +
        '<p class="pf-sub">' + c.done + ' of ' + c.lessons + ' lessons' + (c.score != null && owner ? ' · checks ' + c.score + '% (' + c.pass + '% to certify)' : '') +
          (c.started_at ? ' · started ' + esc(fmt(c.started_at)) : '') + (c.completed_at ? ' · completed ' + esc(fmt(c.completed_at)) : '') + '</p>' +
        '</div><div class="pf-course-act">' + act + '<p class="pf-msg" role="status" aria-live="polite"></p></div></div>';
    }
  }

  /* ---- certificates --------------------------------------------------------------------------------- */
  function certsTab(st) {
    var d = st.d, list = d.certificates || [];
    if (!list.length) return emptyState('medal', 'No certificates yet', st.user ? 'Finish every lesson in a course at 80% across its knowledge checks, then claim a certificate anyone can verify.' : 'Certificates this learner earns appear here.', st.user ? '<a class="pf-btn pf-btn-glow" href="#courses" data-tab-link="courses">See your courses</a>' : '');
    return '<div class="pf-certs">' + list.map(function (c) { return certCard(c, d, !!st.user); }).join('') + '</div>';
  }

  /* ---- badges --------------------------------------------------------------------------------------- */
  function badgesTab(st) {
    var d = st.d, have = {}, s = d.stats || {};
    (d.badges || []).forEach(function (b) { have[b.id] = b; });
    var xp = (d.badges || []).reduce(function (n, b) { var x = B.byId(b.id); return n + (x ? x.xp : 0); }, 0);
    var shown = st.user ? B.BADGES : B.BADGES.filter(function (b) { return have[b.id]; });
    if (!shown.length) return emptyState('spark', 'No badges yet', 'Badges this learner earns appear here.', '');
    return '<div class="pf-badges-h"><p><b>' + (d.badges || []).length + '</b> of ' + B.BADGES.length + ' earned · <b>' + xp.toLocaleString() + '</b> XP from badges</p>' +
      '<p class="pf-tiers">' + Object.keys(B.TIERS).map(function (t) { return '<span class="pf-tier-dot pf-tier-' + t + '">' + B.TIERS[t].name + '</span>'; }).join('') + '</p></div>' +
      '<div class="pf-badges">' + shown.map(function (b) { return badgeTile(b, have[b.id], st.user ? s : null, !!st.user); }).join('') + '</div>';
  }

  function emptyState(icon, title, text, cta) {
    return '<div class="pf-empty">' + ic(icon, 'pf-empty-ic') + '<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' + (cta || '') + '</div>';
  }

  /* ---- actions -------------------------------------------------------------------------------------- */
  function act(kind, id, el, st) {
    var d = st.d, p = d.profile || {};
    if (kind === 'share-profile') return S.open({ kind: 'profile', profile: p, stats: d.stats, badges: d.badges, certificates: d.certificates, owner: !!st.user });
    if (kind === 'share-cert') {
      var c = (d.certificates || []).filter(function (x) { return x.id === id; })[0];
      if (c) S.open({ kind: 'certificate', cert: c, profile: p, owner: !!st.user });
      return;
    }
    if (kind === 'share-badge') return S.open({ kind: 'badge', badge: id, earned: (d.badges || []).filter(function (b) { return b.id === id; })[0], profile: p, owner: !!st.user });
    if (kind === 'badge') {
      var have = (d.badges || []).filter(function (b) { return b.id === id; })[0];
      return badgeModal(B.byId(id), have, st);
    }
    if (kind === 'copy') {
      (navigator.clipboard ? navigator.clipboard.writeText(id) : Promise.reject()).then(function () { flash(el, ic('check') + 'Copied'); }, function () { prompt('Copy this link', id); });
      return;
    }
    if (kind === 'claim') return claim(st, id, el);
  }
  function flash(el, html) { var old = el.innerHTML; el.innerHTML = html; setTimeout(function () { el.innerHTML = old; }, 1800); }

  function claim(st, slug, btn) {
    var p = st.d.profile || {}, msg = btn.parentNode.querySelector('.pf-msg');
    if (!p.display_name) { msg.className = 'pf-msg is-err'; msg.textContent = 'Add your full name in Edit profile first: it is printed on the certificate.'; return; }
    btn.disabled = true; msg.className = 'pf-msg'; msg.textContent = 'Checking your answers…';
    A.flush().then(function () { return st.sb.rpc('issue_learn_certificate', { p_course: slug, p_name: p.display_name }); }).then(function (r) {
      if (r.error) throw r.error;
      var c = Array.isArray(r.data) ? r.data[0] : r.data;
      // the certificate first, then any badges it unlocked
      return st.load().then(function () {
        var cert = (st.d.certificates || []).filter(function (x) { return x.id === c.credential_id; })[0];
        S.celebrate([{ kind: 'certificate', cert: cert || { id: c.credential_id, title: c.course_title, score: c.score_pct, issued_at: c.issued_at, course: c.course_slug }, profile: st.d.profile }]);
        return A.award();
      });
    }).catch(function (err) { btn.disabled = false; msg.className = 'pf-msg is-err'; msg.textContent = err.message || 'Could not issue the certificate.'; });
  }

  function badgeModal(b, have, st) {
    var s = st.d.stats || {}, need = !have && b.need && st.user ? b.need(s) : null;
    S.modal('<div class="pf-bm pf-tier-' + b.tier + '"><div class="pf-bm-art' + (have ? ' is-earned' : '') + '">' + B.svg(b, { earned: !!have, size: 180, uid: 'm' + b.id }) + '</div>' +
      '<p class="pf-k">' + B.TIERS[b.tier].name + ' badge · +' + b.xp + ' XP</p><h2>' + esc(b.title) + '</h2><p class="pf-bm-what">' + esc(b.what) + '</p>' +
      (have ? '<p class="pf-sub">Earned ' + esc(fmt(have.earned_at, true)) + '</p>' + (st.user ? '<button type="button" class="pf-btn pf-btn-glow" data-modal-share>' + ic('share') + 'Share this badge</button>' : '')
        : '<p class="pf-sub">' + esc(b.how) + '</p>' + (need ? '<span class="pf-bar pf-bar-lg" style="--p:' + Math.min(100, Math.round(100 * (need[0] || 0) / Math.max(1, need[1]))) + '%"><i></i></span><p class="pf-sub">' + Math.min(need[0] || 0, need[1]) + ' of ' + need[1] + '</p>' : '')) +
      '</div>', function (root, close) {
      var sh = $('[data-modal-share]', root);
      if (sh) sh.addEventListener('click', function () { close(); S.open({ kind: 'badge', badge: b.id, earned: have, profile: st.d.profile, owner: true }); });
    });
  }

  /* ---- edit profile --------------------------------------------------------------------------------- */
  function editTab(st) {
    var d = st.d, p = d.profile || {};
    function f(name, label, val, o) {
      o = o || {};
      var input = o.area ? '<textarea id="pf-' + name + '" name="' + name + '" rows="4" maxlength="' + (o.max || 600) + '" placeholder="' + esc(o.ph || '') + '">' + esc(val || '') + '</textarea>'
        : '<input id="pf-' + name + '" name="' + name + '" value="' + esc(val || '') + '"' + (o.max ? ' maxlength="' + o.max + '"' : '') + (o.type ? ' type="' + o.type + '"' : '') + ' placeholder="' + esc(o.ph || '') + '" autocomplete="' + (o.ac || 'off') + '"' + (o.pre ? ' class="has-pre"' : '') + ' />';
      return '<div class="pf-f' + (o.wide ? ' pf-f-wide' : '') + '"><label for="pf-' + name + '">' + label + (o.max ? '<span class="pf-count" data-count="' + name + '"></span>' : '') + '</label>' +
        (o.pre ? '<div class="pf-pre"><span>' + o.pre + '</span>' + input + '</div>' : input) + (o.hint ? '<p class="pf-hint" data-hint="' + name + '">' + o.hint + '</p>' : '') + '</div>';
    }
    return '<form class="pf-edit" data-edit novalidate>' +
      '<section class="pf-card"><div class="pf-card-h"><h3>Identity</h3></div>' +
        '<div class="pf-photo"><div class="pf-photo-av">' + avatar(p, 96) + '</div><div><label class="pf-btn pf-btn-sm" for="pf-photo">' + ic('upload') + 'Upload photo</label>' +
          '<input id="pf-photo" type="file" accept="image/png,image/jpeg,image/webp" hidden />' + (p.avatar_url ? ' <button type="button" class="pf-btn pf-btn-sm pf-btn-quiet" data-photo-remove>Remove</button>' : '') +
          '<p class="pf-hint">Square works best. JPG, PNG or WebP; we resize it for you.</p><p class="pf-msg" data-photo-msg role="status" aria-live="polite"></p></div></div>' +
        '<div class="pf-fields">' +
          f('display_name', 'Full name', p.display_name, { max: 80, ac: 'name', ph: 'As it should appear on certificates', hint: 'Printed on new certificates. Certificates you already hold keep the name they were issued with.' }) +
          f('username', 'Username', p.username, { max: 24, pre: '@', ph: 'yourname', hint: 'Your profile lives at academy.aivric.com/u/?yourname' }) +
          f('headline', 'Headline', p.headline, { max: 120, wide: true, ph: 'e.g. GRC lead building an AI governance program' }) +
          f('bio', 'About', p.bio, { area: true, max: 600, wide: true, ph: 'What you work on, what you are learning, what you care about.' }) +
        '</div></section>' +
      '<section class="pf-card"><div class="pf-card-h"><h3>Work</h3></div><div class="pf-fields">' +
        f('company', 'Organization', p.company, { max: 100, ac: 'organization', ph: 'Where you work' }) +
        f('job_role', 'Role', p.job_role, { max: 100, ac: 'organization-title', ph: 'e.g. Security Engineer' }) +
        f('location', 'Location', p.location, { max: 80, ph: 'City, Country' }) +
      '</div></section>' +
      '<section class="pf-card"><div class="pf-card-h"><h3>Links</h3></div><div class="pf-fields">' +
        f('linkedin', 'LinkedIn', p.linkedin, { type: 'url', ph: 'https://www.linkedin.com/in/your-name' }) +
        f('x_handle', 'X', p.x_handle, { pre: '@', max: 15, ph: 'handle' }) +
        f('github', 'GitHub', p.github, { pre: '@', max: 39, ph: 'username' }) +
        f('website', 'Website', p.website, { type: 'url', ph: 'https://' }) +
      '</div></section>' +
      '<section class="pf-card"><div class="pf-card-h"><h3>Look</h3></div><div class="pf-themes" role="radiogroup" aria-label="Profile banner">' +
        THEMES.map(function (t) { return '<label class="pf-theme pf-th-' + t[0] + '"><input type="radio" name="theme" value="' + t[0] + '"' + ((p.theme || 'aurora') === t[0] ? ' checked' : '') + ' /><span class="pf-theme-sw"><span class="pf-aurora"></span></span><b>' + t[1] + '</b></label>'; }).join('') +
      '</div></section>' +
      '<section class="pf-card"><div class="pf-card-h"><h3>Privacy</h3></div>' +
        tog('is_public', 'Public profile', 'Anyone with your link can see your name, headline, achievements and links. Your email is never shown.', p.is_public) +
        tog('show_courses', 'Show courses on my public profile', 'Lists the courses you have started and completed, with progress.', p.show_courses !== false) +
      '</section>' +
      '<section class="pf-card"><div class="pf-card-h"><h3>Account</h3></div><div class="pf-fields">' +
        '<div class="pf-f pf-f-wide"><label for="pf-email">Email</label><div class="pf-row"><input id="pf-email" type="email" value="' + esc(d.email || '') + '" autocomplete="email" /><button type="button" class="pf-btn pf-btn-sm" data-email-change>Change email</button></div>' +
          '<p class="pf-hint">Used only to sign you in. Changing it sends a confirmation link to the new address.</p><p class="pf-msg" data-email-msg role="status" aria-live="polite"></p></div>' +
        '<div class="pf-f pf-f-wide"><button type="button" class="pf-btn pf-btn-quiet" data-signout>Sign out</button></div>' +
      '</div></section>' +
      '<div class="pf-savebar"><p class="pf-msg" data-save-msg role="status" aria-live="polite"></p><button type="submit" class="pf-btn pf-btn-glow">' + ic('check') + 'Save profile</button></div>' +
    '</form>';
    function tog(name, label, hint, on) {
      return '<label class="pf-toggle"><input type="checkbox" name="' + name + '"' + (on ? ' checked' : '') + ' /><span class="pf-switch" aria-hidden="true"></span><span><b>' + label + '</b><small>' + hint + '</small></span></label>';
    }
  }

  function wireEdit(st, el, reload) {
    var form = $('[data-edit]', el), p = st.d.profile || {};
    // character counters
    $$('[data-count]', form).forEach(function (c) {
      var inp = form.elements[c.getAttribute('data-count')], max = +inp.getAttribute('maxlength');
      function upd() { c.textContent = inp.value.length + '/' + max; c.classList.toggle('is-near', inp.value.length > max * 0.9); }
      inp.addEventListener('input', upd); upd();
    });
    // username availability
    var uIn = form.elements.username, uHint = $('[data-hint="username"]', form), uTimer = null, uOk = true;
    uIn.addEventListener('input', function () {
      uIn.value = uIn.value.toLowerCase().replace(/[^a-z0-9_]/g, '');
      clearTimeout(uTimer); var v = uIn.value;
      if (!v || v === p.username) { uOk = true; uHint.className = 'pf-hint'; uHint.textContent = 'Your profile lives at academy.aivric.com/u/?' + (v || 'yourname'); return; }
      if (!/^[a-z0-9][a-z0-9_]{1,22}[a-z0-9]$/.test(v)) { uOk = false; uHint.className = 'pf-hint is-err'; uHint.textContent = '3–24 letters, numbers or underscores; start and end with a letter or number.'; return; }
      uHint.className = 'pf-hint'; uHint.textContent = 'Checking…';
      uTimer = setTimeout(function () {
        st.sb.rpc('username_available', { p_username: v }).then(function (r) {
          if (uIn.value !== v) return;
          uOk = !!r.data; uHint.className = 'pf-hint ' + (uOk ? 'is-ok' : 'is-err');
          uHint.textContent = uOk ? '@' + v + ' is available' : '@' + v + ' is taken or reserved';
        });
      }, 350);
    });
    // photo
    var photo = $('#pf-photo', form), pMsg = $('[data-photo-msg]', form);
    photo.addEventListener('change', function () {
      var file = photo.files && photo.files[0]; if (!file) return;
      if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { pMsg.className = 'pf-msg is-err'; pMsg.textContent = 'Use a JPG, PNG or WebP image.'; return; }
      pMsg.className = 'pf-msg'; pMsg.textContent = 'Uploading…';
      squareImage(file, 512).then(function (blob) {
        var path = st.user.id + '/avatar-' + Date.now() + '.webp';
        return st.sb.storage.from('avatars').upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000', upsert: false }).then(function (r) {
          if (r.error) throw r.error;
          var url = st.sb.storage.from('avatars').getPublicUrl(path).data.publicUrl;
          return st.sb.from('user_profiles').update({ avatar_url: url }).eq('id', st.user.id).then(function (u) {
            if (u.error) throw u.error;
            removeOld(st, p.avatar_url);
            return reload();
          });
        });
      }).then(function () { st.go('edit'); }).catch(function (e) { pMsg.className = 'pf-msg is-err'; pMsg.textContent = e.message || 'Upload failed.'; });
    });
    var rm = $('[data-photo-remove]', form);
    if (rm) rm.addEventListener('click', function () {
      st.sb.from('user_profiles').update({ avatar_url: null }).eq('id', st.user.id).then(function (u) {
        if (u.error) { pMsg.className = 'pf-msg is-err'; pMsg.textContent = u.error.message; return; }
        removeOld(st, p.avatar_url); reload().then(function () { st.go('edit'); });
      });
    });
    // email
    $('[data-email-change]', form).addEventListener('click', function () {
      var v = $('#pf-email', form).value.trim(), m = $('[data-email-msg]', form);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { m.className = 'pf-msg is-err'; m.textContent = 'Enter a valid email address.'; return; }
      if (v === st.d.email) { m.className = 'pf-msg'; m.textContent = 'That is already your email.'; return; }
      st.sb.auth.updateUser({ email: v }, { emailRedirectTo: ROOT + 'account/' }).then(function (r) {
        if (r.error) { m.className = 'pf-msg is-err'; m.textContent = r.error.message; return; }
        m.className = 'pf-msg is-ok'; m.textContent = 'Check ' + v + ' (and your current inbox) for a link to confirm the change.';
      });
    });
    $('[data-signout]', form).addEventListener('click', function () { A.signOut().then(function () { location.href = ROOT + 'account/'; }); });
    // save
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = $('[data-save-msg]', form), btn = $('button[type=submit]', form);
      if (!uOk) { m.className = 'pf-msg is-err'; m.textContent = 'Choose a different username.'; uIn.focus(); return; }
      var v = function (n) { return form.elements[n].value.trim() || null; };
      var row = { display_name: v('display_name'), username: v('username'), headline: v('headline'), bio: v('bio'), company: v('company'), job_role: v('job_role'),
        location: v('location'), linkedin: v('linkedin'), x_handle: v('x_handle'), github: v('github'), website: v('website'),
        theme: (form.querySelector('input[name=theme]:checked') || {}).value || 'aurora', is_public: form.elements.is_public.checked, show_courses: form.elements.show_courses.checked };
      if (row.website && !/^https?:\/\//i.test(row.website)) row.website = 'https://' + row.website;
      if (row.linkedin && !/^https?:\/\//i.test(row.linkedin)) row.linkedin = 'https://' + row.linkedin.replace(/^\/+/, '');
      btn.disabled = true; m.className = 'pf-msg'; m.textContent = 'Saving…';
      st.sb.from('user_profiles').update(row).eq('id', st.user.id).select('id').then(function (r) {
        if (r.error) throw r.error;
        if (!r.data || !r.data.length) return st.sb.from('user_profiles').insert(Object.assign({ id: st.user.id }, row)).then(function (i) { if (i.error) throw i.error; });
      }).then(reload).then(function () {
        st.go('edit');
        var mm = $('[data-save-msg]'); if (mm) { mm.className = 'pf-msg is-ok'; mm.textContent = 'Saved.'; }
      }).catch(function (err) {
        btn.disabled = false; m.className = 'pf-msg is-err';
        m.textContent = /user_profiles_username_key|duplicate/.test(err.message || '') ? 'That username was just taken. Try another.' : (err.message || 'Could not save.');
      });
    });
  }
  function removeOld(st, url) {
    var pre = '/storage/v1/object/public/avatars/';
    if (!url || url.indexOf(pre) < 0) return;
    st.sb.storage.from('avatars').remove([url.split(pre)[1]]).then(function () {}, function () {});
  }
  // centre-crop to a square and re-encode as WebP
  function squareImage(file, size) {
    return new Promise(function (ok, fail) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var s = Math.min(img.naturalWidth, img.naturalHeight), c = document.createElement('canvas'), out = Math.min(size, s);
        c.width = c.height = out;
        var g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
        g.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, out, out);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { b ? ok(b) : fail(new Error('Could not process the image.')); }, 'image/webp', 0.9);
      };
      img.onerror = function () { URL.revokeObjectURL(url); fail(new Error('Could not read that image.')); };
      img.src = url;
    });
  }

  /* ==================================== public profile ==================================== */
  function mountPublic(box, ctx) {
    var q = location.search.replace(/^\?/, ''), uname = (new URLSearchParams(location.search).get('u') || q.split('&')[0] || '').toLowerCase();
    var st = { keys: ctx.keys || {}, d: null, tab: tabFromHash() || 'overview', user: null };
    box.classList.add('pf-root');
    if (!/^[a-z0-9][a-z0-9_]{1,22}[a-z0-9]$/.test(uname)) return notFound();
    box.innerHTML = skeleton();
    A.rpcAnon('get_public_profile', { p_username: uname }).then(function (d) {
      if (!d) return notFound();
      st.d = d;
      document.title = (d.profile.display_name || '@' + d.profile.username) + ' — AiVRIC Learning';
      if (!A.signedIn()) try { localStorage.setItem('lx-ref', JSON.stringify({ u: d.profile.username, t: Date.now() })); } catch (e) {}
      render();
    }).catch(function () { notFound('The profile service could not be reached. Try again in a moment.'); });
    function render() {
      var d = st.d, first = (d.profile.display_name || d.profile.username).split(/\s+/)[0];
      box.innerHTML = hero(d, 'public') + statsBar(d) + tabs(d, 'public', st.tab) + '<div class="pf-wrap"><div class="pf-panel" data-panel></div></div>' +
        '<div class="pf-wrap"><div class="pf-cta"><div><p class="pf-k">AiVRIC Learning</p><h2>Learn alongside ' + esc(first) + '.</h2><p>Free, practitioner-written courses in governance, risk, compliance and AI assurance, each with a certificate anyone can verify.</p></div>' +
        '<a class="pf-btn pf-btn-glow pf-btn-lg" href="' + ROOT + 'account/?ref=' + encodeURIComponent(d.profile.username) + '">Start free' + ic('arrow') + '</a></div></div>';
      renderTab();
    }
    function renderTab() {
      var el = $('[data-panel]', box); if (!el) return;
      $$('.pf-tabs a', box).forEach(function (a) { var on = a.getAttribute('data-tab-link') === st.tab; a.classList.toggle('is-on', on); a.setAttribute('aria-selected', on); });
      el.innerHTML = ({ overview: publicOverview, courses: coursesTab, certificates: certsTab, badges: badgesTab }[st.tab] || publicOverview)(st);
    }
    box.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tab-link]');
      if (t) { e.preventDefault(); st.tab = t.getAttribute('data-tab-link'); history.replaceState(null, '', location.search + '#' + st.tab); renderTab(); return; }
      var a = e.target.closest('[data-act]'); if (a && st.d) act(a.getAttribute('data-act'), a.getAttribute('data-id'), a, st);
    });
    function notFound(msg) {
      box.innerHTML = '<div class="pf-wrap pf-notfound">' + ic('user', 'pf-empty-ic') + '<h1>Profile not found</h1><p>' + esc(msg || 'This profile doesn\'t exist, or its owner keeps it private.') + '</p>' +
        '<a class="pf-btn pf-btn-glow" href="' + ROOT + '">Explore AiVRIC Learning</a></div>';
    }
  }
  function publicOverview(st) {
    var d = st.d, p = d.profile || {};
    return '<div class="pf-grid"><div class="pf-col">' +
      (p.bio ? '<div class="pf-card"><div class="pf-card-h"><h3>About</h3></div><p class="pf-bio">' + esc(p.bio) + '</p></div>' : '') +
      ((d.certificates || []).length ? '<div class="pf-card"><div class="pf-card-h"><h3>Certificates</h3><a href="#certificates" data-tab-link="certificates">All</a></div><div class="pf-certs pf-certs-1">' + certCard(d.certificates[0], d, false) + '</div></div>' : '') +
      labsCard(d.stats || {}, false) +
      '</div><div class="pf-col"><div class="pf-card"><div class="pf-card-h"><h3>Recent achievements</h3></div>' + achievements(d, 8) + '</div></div></div>';
  }

  /* ==================================== share landing pages ==================================== */
  function mountLanding(box, ctx) {
    var info = (ctx.data && ctx.data.share) || {}, qs = new URLSearchParams(location.search);
    var ref = (qs.get('ref') || '').toLowerCase();
    var startUrl = ROOT + (info.courseUrl || 'platform/') + (ref ? '?ref=' + encodeURIComponent(ref) : '');
    if (info.kind === 'certificate') {
      var id = (qs.get('id') || '').toUpperCase();
      if (!/^AIL-[0-9A-F]{12}$/.test(id)) return;
      A.rpcAnon('get_learn_certificate', { p_id: id }).then(function (rows) {
        var c = rows && rows[0]; if (!c || c.course_slug !== info.course) return;
        box.innerHTML = '<div class="pf-land"><div class="pf-land-art">' + certSeal('land', 120) + '</div><div><p class="pf-k">Verified certificate</p>' +
          '<h2>' + esc(c.learner_name) + ' earned this certificate</h2><p class="pf-sub">Issued ' + esc(fmt(c.issued_at, true)) + ' · knowledge-check score ' + c.score_pct + '% · ID ' + esc(c.credential_id) + '</p>' +
          '<div class="pf-land-acts"><a class="pf-btn pf-btn-glow" href="' + startUrl + '">Earn yours, free' + ic('arrow') + '</a><a class="pf-btn" href="' + ROOT + 'certificate/?id=' + encodeURIComponent(c.credential_id) + '">View the certificate</a>' +
          (ref ? '<a class="pf-btn pf-btn-quiet" href="' + ROOT + 'u/?' + encodeURIComponent(ref) + '">See their profile</a>' : '') + '</div></div></div>';
        box.hidden = false;
      }, function () {});
    } else if (info.kind === 'badge') {
      var u = (qs.get('u') || ref || '').toLowerCase();
      if (!/^[a-z0-9][a-z0-9_]{1,22}[a-z0-9]$/.test(u)) return;
      A.rpcAnon('get_public_profile', { p_username: u }).then(function (d) {
        if (!d) return;
        var has = (d.badges || []).filter(function (b) { return b.id === info.badge; })[0]; if (!has) return;
        var p = d.profile;
        box.innerHTML = '<div class="pf-land"><div class="pf-land-av">' + avatar(p, 96) + '</div><div><p class="pf-k">Earned ' + esc(fmt(has.earned_at, true)) + '</p>' +
          '<h2>' + esc(p.display_name || '@' + p.username) + ' earned ' + esc(B.byId(info.badge).title) + '</h2>' + (p.headline ? '<p class="pf-sub">' + esc(p.headline) + '</p>' : '') +
          '<div class="pf-land-acts"><a class="pf-btn pf-btn-glow" href="' + ROOT + 'account/?ref=' + encodeURIComponent(p.username) + '">Start learning free' + ic('arrow') + '</a><a class="pf-btn" href="' + ROOT + 'u/?' + encodeURIComponent(p.username) + '">See their profile</a></div></div></div>';
        box.hidden = false;
      }, function () {});
    }
  }

  window.AivricProfile = { mount: mount, mountPublic: mountPublic, mountLanding: mountLanding };
})();
