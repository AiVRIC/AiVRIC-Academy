/* AiVRIC Learning: sharing and celebration.
   open(o)       the share composer: a live preview of the post, the personalised image (1200×630, drawn here on a
                 canvas), text in three tones, and one-tap sharing to LinkedIn, X, Facebook, WhatsApp, email, the
                 phone's share sheet, copy and download. Certificates also get "Add to LinkedIn profile".
   celebrate(a)  the moment a badge or certificate is earned: medallion, confetti, and a share button.
   modal(html)   the dialog both use.
   Shared links point at /share/certificate/<course>/ or /share/badge/<id>/ (static pages with a designed social
   preview for every certificate and badge) and carry ?ref=<username>, so friends who join credit the sharer. */
(function () {
  'use strict';
  var A = window.AivricAccount, B = window.AivricBadges;
  var ROOT = A.root, esc = A.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var KEYS = (window.AivricLearn && window.AivricLearn.data && window.AivricLearn.data.keys) || {};
  var SITE = 'academy.aivric.com';

  /* ---- modal ---------------------------------------------------------------------------------------- */
  function modal(html, onMount, cls) {
    var prev = document.activeElement;
    var wrap = document.createElement('div');
    wrap.className = 'sh-modal' + (cls ? ' ' + cls : '');
    wrap.innerHTML = '<div class="sh-backdrop" data-close></div><div class="sh-dialog" role="dialog" aria-modal="true" tabindex="-1">' +
      '<button type="button" class="sh-x" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' + html + '</div>';
    // inside the page's main element so the design tokens (.sx-page) apply
    (document.querySelector('main.sx-page') || document.body).appendChild(wrap);
    document.documentElement.classList.add('sh-open');
    requestAnimationFrame(function () { wrap.classList.add('is-in'); $('.sh-dialog', wrap).focus(); });
    function close() {
      wrap.classList.remove('is-in'); document.documentElement.classList.remove('sh-open');
      removeEventListener('keydown', key);
      setTimeout(function () { wrap.remove(); if (prev && prev.focus) prev.focus(); }, 220);
    }
    function key(e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { // keep focus inside
        var f = $$('a[href],button:not([disabled]),textarea,input,select,[tabindex="0"]', wrap).filter(function (x) { return x.offsetParent; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    }
    addEventListener('keydown', key);
    wrap.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) close(); });
    if (onMount) onMount(wrap, close);
    return close;
  }

  /* ---- what is being shared --------------------------------------------------------------------------- */
  function first(p) { return ((p && (p.display_name || p.username)) || '').split(/\s+/)[0]; }
  function model(o) {
    var p = o.profile || {}, u = p.username, ref = u ? 'ref=' + encodeURIComponent(u) : '';
    if (o.kind === 'certificate') {
      var c = o.cert, k = KEYS[c.course] || {};
      return {
        kind: 'certificate', ref: c.id, eyebrow: 'Certificate earned', title: c.title, name: c.name || p.display_name || '',
        meta: [c.score + '% across every knowledge check', 'Issued ' + new Date(c.issued_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), 'ID ' + c.id],
        art: { id: 'cert', title: 'Certificate', tier: 'gold', icon: 'medal' },
        url: ROOT + 'share/certificate/' + c.course + '/?id=' + encodeURIComponent(c.id) + (ref ? '&' + ref : ''),
        linkedInCert: linkedInCertUrl(c),
        texts: {
          Celebrate: '🎉 I just earned my ' + c.title + ' certificate from AiVRIC Learning, scoring ' + c.score + '% across every knowledge check.\n\n' +
            'It\'s free, written by practitioners, and genuinely useful. If you work in security, risk or compliance, take it with me 👇',
          Professional: 'I\'ve completed ' + c.title + ' on AiVRIC Learning and earned a verifiable certificate (' + c.score + '% across the knowledge checks).' +
            (k.summary ? '\n\nWhat it covers: ' + k.summary : '') + '\n\nThe course is free, and the certificate can be verified at the link.',
          Invite: 'Who\'s in? I finished ' + c.title + ' and earned the certificate' + (k.hours ? ' in about ' + k.hours : '') + '. It\'s free. Take it, then let\'s compare scores 👇',
        },
        tags: '#AiVRIC #GRC #CyberSecurity #ContinuousLearning',
      };
    }
    if (o.kind === 'badge') {
      var b = B.byId(o.badge);
      return {
        kind: 'badge', ref: b.id, eyebrow: B.TIERS[b.tier].name + ' badge unlocked', title: b.title, name: p.display_name || '',
        meta: [b.what, '+' + b.xp + ' XP'], art: b,
        url: ROOT + 'share/badge/' + b.id + '/' + (u ? '?u=' + encodeURIComponent(u) + '&' + ref : ''),
        texts: {
          Celebrate: '🏅 New badge unlocked on AiVRIC Learning: ' + b.title + '. ' + b.what + '\n\nFree courses in governance, risk and AI security, with certificates. Learning with me? 👇',
          Professional: 'Earned the ' + b.title + ' badge on AiVRIC Learning (' + b.what.replace(/\.$/, '').toLowerCase() + '). Steady progress on governance, risk and AI assurance.',
          Invite: 'I\'m building my skills in GRC and AI security on AiVRIC Learning, and just unlocked ' + b.title + '. It\'s free. Join me and let\'s keep each other going 👇',
        },
        tags: '#AiVRIC #LearningInPublic #CyberSecurity',
      };
    }
    var s = o.stats || {}, certs = (o.certificates || []).length, badges = (o.badges || []).length;
    return {
      kind: 'profile', ref: u || '', eyebrow: 'Learner profile', title: p.display_name || '@' + u, name: p.headline || '',
      meta: ['Level ' + (s.level || 1) + ' · ' + B.levelName(s.level), certs + ' certificate' + (certs === 1 ? '' : 's') + ' · ' + badges + ' badge' + (badges === 1 ? '' : 's')],
      avatar: p.avatar_url, level: s.level, url: u ? ROOT + 'u/?' + encodeURIComponent(u) : '',
      blocked: !u ? 'Choose a username in Edit profile to get a shareable profile link.' : !p.is_public && o.owner ? 'Your profile is private. Turn on "Public profile" in Edit profile so people can open your link.' : '',
      texts: {
        Celebrate: 'My learning record on AiVRIC Learning: ' + certs + ' certificate' + (certs === 1 ? '' : 's') + ', ' + badges + ' badge' + (badges === 1 ? '' : 's') + ', level ' + (s.level || 1) + ' ' + B.levelName(s.level) + '. Every course is free. Come learn with me 👇',
        Professional: 'Sharing my AiVRIC Learning profile: verified certificates and progress in governance, risk, compliance and AI assurance.',
        Invite: 'Building skills in GRC and AI security on AiVRIC Learning. Free courses, verifiable certificates. Join me 👇',
      },
      tags: '#AiVRIC #LearningInPublic',
    };
  }
  function linkedInCertUrl(c) {
    var d = new Date(c.issued_at);
    return 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=' + encodeURIComponent(c.title + ' Certificate') +
      '&organizationId=109254024&issueYear=' + d.getFullYear() + '&issueMonth=' + (d.getMonth() + 1) +
      '&certUrl=' + encodeURIComponent(ROOT + 'certificate/?id=' + c.id) + '&certId=' + encodeURIComponent(c.id);
  }

  /* ---- the share image (canvas) --------------------------------------------------------------------- */
  function loadImg(src, cors) {
    return new Promise(function (ok, fail) { var i = new Image(); if (cors) i.crossOrigin = 'anonymous'; i.onload = function () { ok(i); }; i.onerror = fail; i.src = src; });
  }
  function svgImg(svg) { return loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)); }
  function wrapText(g, text, maxW, maxLines) {
    var words = String(text).split(/\s+/), lines = [], line = '';
    words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line);
    if (lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] = lines[maxLines - 1].replace(/\s+\S*$/, '') + '…'; }
    return lines;
  }
  function image(m) {
    var W = 1200, H = 630, c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d');
    var fonts = document.fonts ? Promise.all(['600 64px Jost', '500 30px Inter', '600 18px Inter', '400 22px Inter'].map(function (f) { return document.fonts.load(f); })).catch(function () {}) : Promise.resolve();
    var art = m.kind === 'profile' ? null : svgImg(B.svg(m.art, { size: 360, uid: 'cv' }));
    var logo = loadImg(ROOT + 'assets/brand/aivric-horizontal-reversed.svg').catch(function () { return null; });
    var av = m.kind === 'profile' && m.avatar ? loadImg(m.avatar, true).catch(function () { return null; }) : Promise.resolve(null);
    return Promise.all([fonts, art, logo, av]).then(function (r) {
      var artImg = r[1], logoImg = r[2], avImg = r[3];
      // background: deep navy, two glows, a faint grid
      g.fillStyle = '#050c18'; g.fillRect(0, 0, W, H);
      glow(g, 250, 280, 420, 'rgba(0,209,255,.28)'); glow(g, 1080, 640, 520, 'rgba(167,139,250,.26)'); glow(g, 760, -60, 380, 'rgba(46,229,157,.12)');
      g.strokeStyle = 'rgba(175,178,206,.06)'; g.lineWidth = 1;
      for (var x = 0; x <= W; x += 48) { g.beginPath(); g.moveTo(x + .5, 0); g.lineTo(x + .5, H); g.stroke(); }
      for (var y = 0; y <= H; y += 48) { g.beginPath(); g.moveTo(0, y + .5); g.lineTo(W, y + .5); g.stroke(); }
      // frame
      g.strokeStyle = 'rgba(0,209,255,.35)'; g.lineWidth = 2; round(g, 18, 18, W - 36, H - 36, 26); g.stroke();
      // artwork
      if (artImg) { g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 50; g.shadowOffsetY = 18; g.drawImage(artImg, 90, 135, 360, 360); g.restore(); }
      else drawAvatar(g, avImg, m, 270, 315, 150);
      // text column
      var X = 520, maxW = 600;
      if (logoImg) g.drawImage(logoImg, X, 88, 171, 32);
      g.fillStyle = '#7ce8ff'; g.font = '600 18px Inter, sans-serif'; spaced(g, m.eyebrow.toUpperCase(), X, 190, 4);
      // the largest title size that fits on two lines
      var fs = 64, lines;
      [64, 56, 50, 44].some(function (sz) { fs = sz; g.font = '600 ' + sz + 'px Jost, Inter, sans-serif'; lines = wrapText(g, m.title, maxW, 99); return lines.length <= 2; });
      lines = wrapText(g, m.title, maxW, 2);
      g.fillStyle = '#eef2f8';
      var lh = Math.round(fs * 1.1), ty = 262;
      lines.forEach(function (l, i) { g.fillText(l, X, ty + i * lh); });
      ty += (lines.length - 1) * lh;
      if (m.name) { g.fillStyle = '#b6bfce'; g.font = '500 30px Inter, sans-serif'; g.fillText(wrapText(g, m.name, maxW, 1)[0], X, ty + 58); }
      g.fillStyle = '#7f8a9d'; g.font = '400 22px Inter, sans-serif';
      (m.meta || []).slice(0, 2).forEach(function (t, i) { g.fillText(wrapText(g, t, maxW, 1)[0], X, ty + 110 + i * 34); });
      // call to action pill
      var cta = 'Learn free at ' + SITE; g.font = '600 20px Inter, sans-serif';
      var w = g.measureText(cta).width + 64, py = H - 112;
      var grd = g.createLinearGradient(X, 0, X + w, 0); grd.addColorStop(0, '#00d1ff'); grd.addColorStop(1, '#2ee59d');
      g.fillStyle = grd; round(g, X, py, w, 52, 26); g.fill();
      g.fillStyle = '#04101f'; g.fillText(cta, X + 32, py + 33);
      return new Promise(function (ok) { c.toBlob(function (b) { ok(b); }, 'image/png'); });
    });
  }
  function glow(g, x, y, r, col) { var rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(5,12,24,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2); }
  function round(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function spaced(g, t, x, y, sp) { for (var i = 0; i < t.length; i++) { g.fillText(t[i], x, y); x += g.measureText(t[i]).width + sp; } }
  function drawAvatar(g, img, m, cx, cy, r) {
    var ring = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r); ring.addColorStop(0, '#00d1ff'); ring.addColorStop(.5, '#a78bfa'); ring.addColorStop(1, '#2ee59d');
    g.save(); g.shadowColor = 'rgba(0,209,255,.45)'; g.shadowBlur = 40; g.beginPath(); g.arc(cx, cy, r + 10, 0, Math.PI * 2); g.fillStyle = ring; g.fill(); g.restore();
    g.save(); g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.clip();
    if (img) g.drawImage(img, cx - r, cy - r, r * 2, r * 2);
    else {
      var bg = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r); bg.addColorStop(0, '#13284a'); bg.addColorStop(1, '#0a1530'); g.fillStyle = bg; g.fillRect(cx - r, cy - r, r * 2, r * 2);
      g.fillStyle = '#eef2f8'; g.font = '600 110px Jost, Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText((m.title || '?').replace('@', '').split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(), cx, cy + 6);
      g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    }
    g.restore();
    if (m.level) {
      g.beginPath(); g.arc(cx + r * .72, cy + r * .72, 36, 0, Math.PI * 2); g.fillStyle = '#050c18'; g.fill();
      g.lineWidth = 4; g.strokeStyle = ring; g.stroke();
      g.fillStyle = '#eef2f8'; g.font = '600 32px Jost, Inter, sans-serif'; g.textAlign = 'center'; g.fillText(String(m.level), cx + r * .72, cy + r * .72 + 11); g.textAlign = 'left';
    }
  }

  /* ---- the composer --------------------------------------------------------------------------------- */
  var ICON = {
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.57l11.1 14.47Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.3 4.3c-2.3 0-3.8 1.4-3.8 3.96v2.24H8v3h2.5V21h3Z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.5 21.5l4.9-1.3A9.4 9.4 0 1 0 12 2.5Zm5.5 13.3c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.5-4-.1-.2-1.1-1.4-1.1-2.7 0-1.3.7-1.9.9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.8.9c.3.1.5.2.5.3.1.2.1.6-.1 1.1Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true" class="is-line"><path d="M3.5 5.5h17v13h-17v-13ZM4 6l8 6.5L20 6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true" class="is-line"><path d="M8 8h11v12H8V8ZM5 16V4h11"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true" class="is-line"><path d="M12 4v12M7.5 11.5 12 16l4.5-4.5M4 20h16"/></svg>',
    more: '<svg viewBox="0 0 24 24" aria-hidden="true" class="is-line"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6.5h14V13"/></svg>',
    add: '<svg viewBox="0 0 24 24" aria-hidden="true" class="is-line"><path d="M12 5v14M5 12h14"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true" class="is-line"><path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/></svg>',
  };

  function open(o) {
    var m = model(o), p = o.profile || {}, tone = 'Celebrate', blob = null, blobUrl = null;
    var canNative = !!(navigator.share && navigator.canShare);
    var full = function () { return ($('[data-text]', root) || {}).value || ''; };
    var root;
    var initials = ((p.display_name || p.username || '?').split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2)).toUpperCase();
    var html = '<div class="sh-comp">' +
      '<div class="sh-left"><p class="sh-k">Share ' + (m.kind === 'certificate' ? 'your certificate' : m.kind === 'badge' ? 'your badge' : 'your profile') + '</p>' +
        '<div class="sh-post"><div class="sh-post-h"><span class="sh-post-av">' + esc(initials) + (p.avatar_url ? '<img src="' + esc(p.avatar_url) + '" alt="" onerror="this.classList.add(\'is-broken\')" />' : '') + '</span><div><b>' + esc(p.display_name || 'You') + '</b><small>' + esc(p.headline || 'Now') + '</small></div></div>' +
          '<textarea class="sh-text" data-text rows="6" aria-label="Post text"></textarea>' +
          '<div class="sh-card"><div class="sh-img" data-img><span class="sh-img-load"></span></div><div class="sh-card-f"><small>' + SITE + '</small><b>' + esc(m.title) + (m.kind === 'profile' ? ' on AiVRIC Learning' : ' — AiVRIC Learning') + '</b></div></div>' +
        '</div>' +
        '<div class="sh-tones" role="radiogroup" aria-label="Tone">' + Object.keys(m.texts).map(function (t) { return '<button type="button" role="radio" aria-checked="' + (t === tone) + '" data-tone="' + t + '">' + t + '</button>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="sh-right">' +
        (m.blocked ? '<div class="sh-block"><p>' + esc(m.blocked) + '</p><a class="sh-btn" href="' + ROOT + 'account/#edit" data-close>Edit profile</a></div>' : '') +
        '<p class="sh-k">Post to</p><div class="sh-chan">' +
          chan('linkedin', 'LinkedIn', ICON.linkedin) + chan('x', 'X', ICON.x) + chan('facebook', 'Facebook', ICON.facebook) + chan('whatsapp', 'WhatsApp', ICON.whatsapp) +
          chan('email', 'Email', ICON.mail) + (canNative ? chan('native', 'More…', ICON.more) : '') +
        '</div>' +
        (m.linkedInCert ? '<a class="sh-feature" href="' + esc(m.linkedInCert) + '" target="_blank" rel="noopener" data-ch="linkedin-cert">' + ICON.linkedin + '<span><b>Add to your LinkedIn profile</b><small>Shows under Licenses &amp; certifications, with a link that verifies it.</small></span>' + ICON.add + '</a>' : '') +
        '<p class="sh-k">Or</p><div class="sh-row">' +
          '<button type="button" class="sh-btn" data-ch="copy">' + ICON.copy + '<span>Copy text &amp; link</span></button>' +
          '<button type="button" class="sh-btn" data-ch="download">' + ICON.down + '<span>Download image</span></button>' +
        '</div>' +
        '<div class="sh-link">' + ICON.link + '<input readonly value="' + esc(m.url) + '" aria-label="Share link" /><button type="button" data-ch="copylink">Copy</button></div>' +
        '<p class="sh-note" data-note role="status" aria-live="polite">' + (m.kind !== 'profile' ? 'Your link opens a page that shows your achievement and invites people to start the course. Anyone who joins through it counts toward your Connector badge.' : 'Anyone who joins through your link counts toward your Connector badge.') + '</p>' +
      '</div></div>';
    modal(html, function (wrap, close) {
      root = wrap;
      setTone(tone);
      $$('[data-tone]', wrap).forEach(function (b) { b.addEventListener('click', function () { setTone(b.getAttribute('data-tone')); }); });
      image(m).then(function (b) {
        blob = b; blobUrl = URL.createObjectURL(b);
        $('[data-img]', wrap).innerHTML = '<img src="' + blobUrl + '" alt="Share image: ' + esc(m.title) + '" />';
      }).catch(function (e) { console.warn('share image', e); $('[data-img]', wrap).classList.add('is-failed'); });
      wrap.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ch]'); if (!b) return;
        var ch = b.getAttribute('data-ch');
        if (m.blocked && ch !== 'download') { e.preventDefault(); note('Fix the note above first: your link won\'t open for others yet.', true); return; }
        send(ch, e);
      });
    }, 'sh-modal-share');

    function setTone(t) {
      tone = t;
      $$('[data-tone]', root).forEach(function (b) { b.setAttribute('aria-checked', b.getAttribute('data-tone') === t); });
      $('[data-text]', root).value = m.texts[t] + '\n\n' + m.url + (m.tags ? '\n\n' + m.tags : '');
    }
    function note(t, err) { var n = $('[data-note]', root); n.textContent = t; n.classList.toggle('is-err', !!err); n.classList.add('is-flash'); setTimeout(function () { n.classList.remove('is-flash'); }, 900); }
    function textOnly() { return full().replace(m.url, '').replace(/\n{3,}/g, '\n\n').trim(); }
    function copy(t) { return navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject(); }
    function send(ch, e) {
      var t = full(), url = m.url, w = null;
      if (ch === 'linkedin') {
        copy(t).catch(function () {});
        w = 'https://www.linkedin.com/feed/?shareActive=true&text=' + encodeURIComponent(t);
        note('Opening LinkedIn with your post. We also copied the text, so you can paste it if LinkedIn asks.');
      } else if (ch === 'x') { w = 'https://x.com/intent/post?text=' + encodeURIComponent(textOnly().slice(0, 240)) + '&url=' + encodeURIComponent(url); }
      else if (ch === 'facebook') { copy(t).catch(function () {}); w = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url); note('Opening Facebook. Your text is copied: paste it into the post.'); }
      else if (ch === 'whatsapp') { w = 'https://wa.me/?text=' + encodeURIComponent(t); }
      else if (ch === 'email') { location.href = 'mailto:?subject=' + encodeURIComponent(m.kind === 'profile' ? 'My AiVRIC Learning profile' : m.title + ' — AiVRIC Learning') + '&body=' + encodeURIComponent(t); }
      else if (ch === 'copy') { copy(t).then(function () { note('Text and link copied. Paste them anywhere.'); }, function () { prompt('Copy this', t); }); }
      else if (ch === 'copylink') { copy(url).then(function () { note('Link copied.'); }, function () { prompt('Copy this link', url); }); ch = 'copy'; }
      else if (ch === 'download') { if (!blob) { note('The image is still being made. One moment…'); return; } dl(blobUrl, filename()); note('Image saved. Attach it to your post for the most eye-catching version.'); }
      else if (ch === 'native') {
        var file = blob ? new File([blob], filename(), { type: 'image/png' }) : null, payload = { title: m.title, text: textOnly(), url: url };
        if (file && navigator.canShare({ files: [file] })) payload.files = [file];
        navigator.share(payload).then(function () { record('native'); }, function () {});
        return;
      }
      else if (ch === 'linkedin-cert') { record(ch); return; }
      if (w) window.open(w, '_blank', 'noopener,width=680,height=720');
      record(ch);
    }
    function filename() { return 'aivric-' + m.kind + '-' + String(m.ref || 'profile').toLowerCase().replace(/[^a-z0-9-]/g, '') + '.png'; }
    function record(ch) {
      var sb = A.client(); if (!sb || !A.user()) return;
      sb.rpc('record_share', { p_kind: m.kind, p_ref: String(m.ref || ''), p_channel: ch }).then(function () { A.award(); });
    }
    function chan(id, label, svg) { return '<button type="button" class="sh-ch sh-ch-' + id + '" data-ch="' + id + '">' + svg + '<span>' + label + '</span></button>'; }
  }
  function dl(url, name) { var a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); }

  /* ---- celebration ---------------------------------------------------------------------------------- */
  var queue = [], showing = false;
  function celebrate(items) { queue = queue.concat(items || []); if (!showing) next(); }
  function next() {
    var it = queue.shift(); if (!it) { showing = false; return; }
    showing = true;
    var me = cached(), p = it.profile || me;
    var isCert = it.kind === 'certificate', b = isCert ? null : B.byId(it.id);
    if (!isCert && !b) return next();
    var art = isCert ? B.svg({ id: 'cert', title: 'Certificate', tier: 'gold', icon: 'medal' }, { size: 200, uid: 'cel' + Date.now() }) : B.svg(b, { size: 200, uid: 'cel' + Date.now() });
    var html = '<div class="sh-cel ' + (isCert ? 'pf-tier-gold' : 'pf-tier-' + b.tier) + '"><canvas class="sh-confetti" aria-hidden="true"></canvas>' +
      '<div class="sh-cel-art"><span class="sh-cel-rays" aria-hidden="true"></span>' + art + '</div>' +
      '<p class="sh-k">' + (isCert ? 'Certificate earned' : B.TIERS[b.tier].name + ' badge unlocked') + '</p>' +
      '<h2>' + esc(isCert ? it.cert.title : b.title) + '</h2>' +
      '<p class="sh-cel-sub">' + esc(isCert ? 'Verified: ' + it.cert.score + '% across every knowledge check.' : b.what) + '</p>' +
      '<p class="sh-cel-xp">+' + (isCert ? 150 : b.xp) + ' XP</p>' +
      '<div class="sh-cel-acts"><button type="button" class="sh-btn sh-btn-glow" data-cel-share>' + ICON.more + '<span>Share it</span></button>' +
      (queue.length ? '<button type="button" class="sh-btn" data-close>Next (' + queue.length + ' more)</button>' : '<button type="button" class="sh-btn" data-close>Keep learning</button>') + '</div></div>';
    var closer = modal(html, function (wrap, close) {
      confetti($('.sh-confetti', wrap));
      $('[data-cel-share]', wrap).addEventListener('click', function () {
        queue = []; close();
        setTimeout(function () { open(isCert ? { kind: 'certificate', cert: it.cert, profile: p, owner: true } : { kind: 'badge', badge: b.id, profile: p, owner: true }); }, 240);
      });
    }, 'sh-modal-cel');
    // move on when this one closes
    var iv = setInterval(function () { if (!document.querySelector('.sh-modal-cel')) { clearInterval(iv); setTimeout(next, 120); } }, 250);
    return closer;
  }
  function cached() { try { var c = JSON.parse(localStorage.getItem('lx-me')) || {}; return { display_name: c.name, username: c.username, avatar_url: c.avatar }; } catch (e) { return {}; } }
  function confetti(cv) {
    if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var g = cv.getContext('2d'), W = cv.width = cv.offsetWidth * 2, H = cv.height = cv.offsetHeight * 2;
    var cols = ['#00d1ff', '#7ce8ff', '#2ee59d', '#a78bfa', '#ffc46b', '#ffffff'], parts = [];
    for (var i = 0; i < 160; i++) parts.push({ x: W / 2, y: H * .38, vx: (Math.random() - .5) * 26, vy: -Math.random() * 26 - 6, r: Math.random() * 7 + 4, c: cols[i % cols.length], a: Math.random() * 6, s: (Math.random() - .5) * .3 });
    var t0 = performance.now();
    (function frame(t) {
      var k = (t - t0) / 1000; g.clearRect(0, 0, W, H);
      parts.forEach(function (q) { q.vy += .7; q.vx *= .99; q.x += q.vx; q.y += q.vy; q.a += q.s; g.save(); g.translate(q.x, q.y); g.rotate(q.a); g.globalAlpha = Math.max(0, 1 - k / 3); g.fillStyle = q.c; g.fillRect(-q.r / 2, -q.r / 4, q.r, q.r / 2); g.restore(); });
      if (k < 3.2 && cv.isConnected) requestAnimationFrame(frame); else g.clearRect(0, 0, W, H);
    })(t0);
  }

  window.AivricShare = { open: open, celebrate: celebrate, modal: modal, image: function (o) { return image(model(o)); }, linkedInCertUrl: linkedInCertUrl };
})();
