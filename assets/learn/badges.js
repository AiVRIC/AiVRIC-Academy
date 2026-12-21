/* AiVRIC Learning: the badge catalog, levels and the medallion artwork.
   One source for the profile, the share cards (canvas) and the build (tools/og.mjs renders the social preview images).
   The database awards badges (award_badges() in supabase/migrations/20261207_learner_profiles.sql); the ids and XP here
   mirror its learn_badge_defs table. Works in the browser (window.AivricBadges) and in Node (module.exports). */
(function (root) {
  'use strict';

  var TIERS = {
    bronze:   { name: 'Bronze',   a: '#ffcf9f', b: '#c9773c', c: '#6b3514', glow: 'rgba(255,170,110,.55)' },
    silver:   { name: 'Silver',   a: '#ffffff', b: '#b8c4d6', c: '#5d6a80', glow: 'rgba(200,215,235,.55)' },
    gold:     { name: 'Gold',     a: '#fff3b0', b: '#f5c542', c: '#9a6a06', glow: 'rgba(255,205,80,.6)' },
    platinum: { name: 'Platinum', a: '#e9fdff', b: '#7ce8ff', c: '#2f6fd6', glow: 'rgba(124,232,255,.6)' },
    aurora:   { name: 'Aurora',   a: '#7ce8ff', b: '#a78bfa', c: '#2ee59d', glow: 'rgba(167,139,250,.7)' },
  };

  // 24×24 stroke icons
  var ICONS = {
    flag: 'M6 21V4M6 4.5h11l-2.2 4.25L17 13H6',
    flame: 'M12 3c1.2 3.2 4.5 4.8 4.5 9a4.5 4.5 0 0 1-9 0c0-1.7.8-3 1.7-4 .3 1.6 1.3 2.3 2.2 2.3 0-3.2-.9-5.3.6-7.3Z',
    layers: 'M12 3 3 8l9 5 9-5-9-5ZM3 12.5l9 5 9-5M3 16.5l9 5 9-5',
    check: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM7.5 12.3l3 3 6-6.3',
    medal: 'M12 15.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM8.5 14.3 7 21l5-2.6 5 2.6-1.5-6.7M12 7.5l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1L9 9.7l2.1-.3.9-1.9Z',
    gem: 'M6.5 4h11L21 9l-9 11.5L3 9l3.5-5ZM3 9h18M9.5 4 12 20.5M14.5 4 12 20.5',
    pillars: 'M3.5 20.5h17M5 9h14M12 3 4 8h16l-8-5ZM7 9v9M12 9v9M17 9v9M5 18h14',
    hex: 'M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8ZM12 8.5v7M8.5 12h7',
    shield: 'M12 3 4.5 6v5.8c0 4.4 3.2 7.9 7.5 9.2 4.3-1.3 7.5-4.8 7.5-9.2V6L12 3ZM12 8l1.1 2.6 2.7.4-2 1.9.5 2.7L12 14.3l-2.3 1.3.5-2.7-2-1.9 2.7-.4L12 8Z',
    trophy: 'M8 4h8v5.5a4 4 0 0 1-8 0V4ZM8 6H5a3 3 0 0 0 3 4.2M16 6h3a3 3 0 0 1-3 4.2M12 13.5v3.5M8.5 20.5h7M9.5 17h5',
    bolt: 'M13.5 2.5 5 14h6.2l-1.2 7.5L19 10h-6.4l.9-7.5Z',
    rocket: 'M12 2.8c3.3 2.2 5 5.7 5 9.5l-2 4.2H9l-2-4.2c0-3.8 1.7-7.3 5-9.5ZM12 9a1.6 1.6 0 1 0 0 3.2A1.6 1.6 0 0 0 12 9ZM9 16.5 7 21l3.2-1.3M15 16.5l2 4.5-3.2-1.3',
    megaphone: 'M4 9.5v5h3.5L15 19V5L7.5 9.5H4ZM18.5 9a4.2 4.2 0 0 1 0 6M7.5 14.5 9 20',
    people: 'M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11ZM3.5 20a5.5 5.5 0 0 1 11 0M17.5 8v6M14.5 11h6',
    compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15.8 8.2l-2.1 5.5-5.5 2.1 2.1-5.5 5.5-2.1Z',
    book: 'M3 5.5c3-1.2 6-1.2 9 .8 3-2 6-2 9-.8v14c-3-1.2-6-1.2-9 .8-3-2-6-2-9-.8v-14ZM12 6.3v14',
    crown: 'M4 17.5h16l1.2-10-5.2 4L12 4.5l-4 7-5.2-4 1.2 10ZM4 20.5h16',
    lock: 'M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9.5h-13V11Z',
    target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM12 11.2a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Z',
    siren: 'M7 17.5V12a5 5 0 0 1 10 0v5.5M5 17.5h14v3H5v-3ZM12 2.8v2M4.3 6l1.4 1.4M19.7 6l-1.4 1.4M10 12a2 2 0 0 1 2-2',
    cloud: 'M7 18.5h9.5a4 4 0 0 0 .7-7.95A5.5 5.5 0 0 0 6.6 9.6 4.45 4.45 0 0 0 7 18.5ZM9.8 14.2l2.2-2.2 2.2 2.2M12 12v4.6',
    star: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7L12 3Z',
    keyhole: 'M12 3 4.5 6v5.8c0 4.4 3.2 7.9 7.5 9.2 4.3-1.3 7.5-4.8 7.5-9.2V6L12 3ZM12 8.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM12 12.4v3.2',
    scan: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.2 15.2 20.5 20.5M10.5 7.4l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9.9-2.2Z',
    chart: 'M4 3.5v16.5h16.5M7.5 15.5l3.5-4 3 2.5 5-6.2M15.6 7.8h3.4v3.4',
    cap: 'M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9ZM6.5 11v4.6c1.5 1.4 3.5 2.2 5.5 2.2s4-.8 5.5-2.2V11M21.5 9v5.2',
    chip: 'M8 8h8v8H8V8ZM5 5h14v14H5V5ZM9 2.5V5M15 2.5V5M9 19v2.5M15 19v2.5M2.5 9H5M2.5 15H5M19 9h2.5M19 15h2.5',
  };
  // progress toward a badge that needs certificates in a set of courses (from the learner's course list)
  function certsIn(s, slugs) { return (s.courses || []).filter(function (c) { return c.certificate && slugs.indexOf(c.slug) >= 0; }).length; }
  function school(s, k) { var x = (s.schools || {})[k] || {}; return [x.certs || 0, x.total || 1]; }
  function lab(s, slug) { var x = (s.labs || []).filter(function (l) { return l.slug === slug; })[0]; return [x ? x.best : 0, 85]; }

  // `need` tells the profile how close a learner is to a badge they don't have yet
  var BADGES = [
    { id: 'first-steps', title: 'First Steps', tier: 'bronze', icon: 'flag', xp: 25, what: 'Complete your first lesson.', how: 'Finish any lesson and its knowledge check.', need: function (s) { return [s.lessons_done, 1]; } },
    { id: 'on-a-roll', title: 'On a Roll', tier: 'bronze', icon: 'flame', xp: 50, what: 'Complete five lessons.', how: 'Keep going: five lessons, any course.', need: function (s) { return [s.lessons_done, 5]; } },
    { id: 'course-closer', title: 'Course Closer', tier: 'bronze', icon: 'check', xp: 50, what: 'Finish every lesson in a course.', how: 'Complete all the lessons of one course.', need: function (s) { return [s.courses_completed, 1]; } },
    { id: 'streak-3', title: 'Momentum', tier: 'bronze', icon: 'bolt', xp: 50, what: 'Learn three days in a row.', how: 'Complete or answer something three days running.', need: function (s) { return [s.streak_best, 3]; } },
    { id: 'ready-to-be-found', title: 'Ready to Be Found', tier: 'bronze', icon: 'compass', xp: 25, what: 'Complete your profile.', how: 'Add a photo, username, headline, organization and a social link.', need: null },
    { id: 'ambassador', title: 'Ambassador', tier: 'bronze', icon: 'megaphone', xp: 50, what: 'Share an achievement.', how: 'Share a certificate, badge or your profile.', need: function (s) { return [s.shares, 1]; } },
    { id: 'first-drill', title: 'First Drill', tier: 'bronze', icon: 'target', xp: 50, what: 'Finish your first lab.', how: 'Run any lab to its after-action report.', need: function (s) { return [s.labs_done || 0, 1]; } },
    { id: 'deep-diver', title: 'Deep Diver', tier: 'silver', icon: 'layers', xp: 75, what: 'Complete fifteen lessons.', how: 'Fifteen lessons across any courses.', need: function (s) { return [s.lessons_done, 15]; } },
    { id: 'certified', title: 'Certified', tier: 'silver', icon: 'medal', xp: 100, what: 'Earn your first certificate.', how: 'Finish a course at its pass mark and claim the certificate.', need: function (s) { return [s.certificates, 1]; } },
    { id: 'foundations-first', title: 'Foundations First', tier: 'silver', icon: 'pillars', xp: 75, what: 'Earn the GRC Management certificate.', how: 'Complete GRC Management Fundamentals and claim its certificate.', need: null },
    { id: 'ai-guardian', title: 'AI Guardian', tier: 'silver', icon: 'shield', xp: 75, what: 'Earn the AISignals certificate.', how: 'Complete AISignals: AI Security & Observability and claim its certificate.', need: null },
    { id: 'privacy-champion', title: 'Privacy Champion', tier: 'silver', icon: 'keyhole', xp: 75, what: 'Certified in data privacy and in building a privacy program.', how: 'Earn the Data Security and Privacy Fundamentals and Building a Privacy Program certificates.', need: function (s) { return [certsIn(s, ['data-privacy', 'privacy-program']), 2]; } },
    { id: 'ai-assurance', title: 'AI Assurance', tier: 'silver', icon: 'scan', xp: 75, what: 'Certified in AI governance and in AI auditing.', how: 'Earn the AI Governance Fundamentals and AI Auditing & Security Architecture certificates.', need: function (s) { return [certsIn(s, ['ai-governance', 'ai-auditing']), 2]; } },
    { id: 'incident-commander', title: 'Incident Commander', tier: 'silver', icon: 'siren', xp: 100, what: 'Take command of the ransomware lab.', how: 'Score 85% or more in Ransomware at 02:14.', need: function (s) { return lab(s, 'ir-ransomware'); } },
    { id: 'resilience-lead', title: 'Resilience Lead', tier: 'silver', icon: 'cloud', xp: 100, what: 'Take command of the outage lab.', how: 'Score 85% or more in The region goes dark.', need: function (s) { return lab(s, 'bcdr-region-outage'); } },
    { id: 'streak-7', title: 'Unstoppable', tier: 'silver', icon: 'rocket', xp: 100, what: 'Learn seven days in a row.', how: 'A full week of learning, one day at a time.', need: function (s) { return [s.streak_best, 7]; } },
    { id: 'connector', title: 'Connector', tier: 'silver', icon: 'people', xp: 100, what: 'Bring someone new to AiVRIC Learning.', how: 'Someone joins through your share link and completes a lesson.', need: function (s) { return [s.referrals, 1]; } },
    { id: 'flawless', title: 'Flawless', tier: 'gold', icon: 'gem', xp: 100, what: 'Score 100% across a whole course.', how: 'Every knowledge-check answer right in one course.', need: function (s) { return [s.perfect_courses, 1]; } },
    { id: 'platform-pro', title: 'Platform Pro', tier: 'gold', icon: 'hex', xp: 150, what: 'Certified in Enterprise Vision, CloudSignals and RiskOps.', how: 'Earn all three core platform certificates.', need: null },
    { id: 'triple-threat', title: 'Triple Threat', tier: 'gold', icon: 'trophy', xp: 150, what: 'Earn three certificates.', how: 'Three courses, three certificates.', need: function (s) { return [s.certificates, 3]; } },
    { id: 'tabletop-veteran', title: 'Tabletop Veteran', tier: 'gold', icon: 'star', xp: 150, what: 'Score 85% or more in every lab.', how: 'Take command of every lab in the academy.', need: function (s) { return [s.labs_strong || 0, s.labs_total || 1]; } },
    { id: 'revenue-ready', title: 'Revenue Ready', tier: 'gold', icon: 'chart', xp: 150, what: 'Earn every Sales & Marketing certificate.', how: 'A certificate in every course of the Sales & Marketing school.', need: function (s) { return school(s, 'sales-marketing'); } },
    { id: 'foundations-graduate', title: 'Foundations Graduate', tier: 'gold', icon: 'cap', xp: 200, what: 'Earn every Foundations certificate.', how: 'A certificate in every course of the Foundations school.', need: function (s) { return school(s, 'foundations'); } },
    { id: 'platform-expert', title: 'Platform Expert', tier: 'gold', icon: 'chip', xp: 200, what: 'Earn every AiVRIC Platform certificate.', how: 'A certificate in every course of the AiVRIC Platform school.', need: function (s) { return school(s, 'platform'); } },
    { id: 'completionist', title: 'Completionist', tier: 'platinum', icon: 'book', xp: 250, what: 'Complete every lesson in the academy.', how: 'Every lesson, every course.', need: function (s) { return [s.lessons_done, s.lessons_total]; } },
    { id: 'grand-master', title: 'Grand Master', tier: 'aurora', icon: 'crown', xp: 400, what: 'Earn every certificate.', how: 'A certificate in every course in the academy.', need: function (s) { return [s.certificates, s.courses_total]; } },
  ];
  var BY_ID = {}; BADGES.forEach(function (b) { BY_ID[b.id] = b; });

  var LEVELS = ['Novice', 'Explorer', 'Apprentice', 'Practitioner', 'Specialist', 'Expert', 'Strategist', 'Master', 'Luminary', 'Legend'];
  function levelName(n) { return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, (n || 1) - 1))]; }

  var seq = 0;
  // A medallion: scalloped rosette in the tier's metal, a dark enamel face, the icon, a highlight.
  function svg(badge, opt) {
    opt = opt || {};
    var b = typeof badge === 'string' ? BY_ID[badge] : badge;
    if (!b) return '';
    var t = TIERS[b.tier], earned = opt.earned !== false, size = opt.size || 120, id = 'bdg' + (opt.uid || ++seq);
    var pts = [], n = b.tier === 'aurora' ? 32 : b.tier === 'platinum' ? 28 : 24;
    for (var i = 0; i < n * 2; i++) {
      var r = i % 2 ? 53.5 : 58, a = (Math.PI * i) / n - Math.PI / 2;
      pts.push((60 + r * Math.cos(a)).toFixed(2) + ',' + (60 + r * Math.sin(a)).toFixed(2));
    }
    var stops = b.tier === 'aurora'
      ? '<stop offset="0" stop-color="#7ce8ff"/><stop offset=".5" stop-color="#a78bfa"/><stop offset="1" stop-color="#2ee59d"/>'
      : '<stop offset="0" stop-color="' + t.a + '"/><stop offset=".55" stop-color="' + t.b + '"/><stop offset="1" stop-color="' + t.c + '"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="' + size + '" height="' + size + '" role="img" aria-label="' +
      esc(b.title + (earned ? '' : ' (locked)')) + '"' + (opt.cls ? ' class="' + opt.cls + '"' : '') + '>' +
      '<defs>' +
      '<linearGradient id="' + id + 'm" x1="0" y1="0" x2="1" y2="1">' + stops + '</linearGradient>' +
      '<radialGradient id="' + id + 'f" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#1d3258"/><stop offset=".6" stop-color="#0b1730"/><stop offset="1" stop-color="#050c18"/></radialGradient>' +
      '<linearGradient id="' + id + 'i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="' + (b.tier === 'aurora' ? '#7ce8ff' : t.a) + '"/></linearGradient>' +
      (earned ? '' : '<filter id="' + id + 'g"><feColorMatrix type="saturate" values="0"/></filter>') +
      '</defs>' +
      '<g' + (earned ? '' : ' filter="url(#' + id + 'g)" opacity=".42"') + '>' +
      '<polygon points="' + pts.join(' ') + '" fill="url(#' + id + 'm)"/>' +
      '<circle cx="60" cy="60" r="47" fill="url(#' + id + 'f)" stroke="url(#' + id + 'm)" stroke-width="3"/>' +
      '<circle cx="60" cy="60" r="41.5" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="1"/>' +
      '<g transform="translate(36 36) scale(2)" fill="none" stroke="url(#' + id + 'i)" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="' + ICONS[b.icon] + '"/></g>' +
      '<path d="M22 46a40 40 0 0 1 76 0" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="7" stroke-linecap="round"/>' +
      '</g>' +
      (earned ? '' : '<g transform="translate(76 76)"><circle cx="16" cy="16" r="15" fill="#0b1730" stroke="rgba(182,191,206,.55)" stroke-width="1.5"/><g transform="translate(6.4 5.6) scale(.8)" fill="none" stroke="#d5dbe5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + ICONS.lock + '"/></g></g>') +
      '</svg>';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var api = { TIERS: TIERS, BADGES: BADGES, byId: function (id) { return BY_ID[id]; }, ICONS: ICONS, svg: svg, levelName: levelName, LEVELS: LEVELS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.AivricBadges = api;
})(this);
