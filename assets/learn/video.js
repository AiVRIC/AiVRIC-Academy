/* AiVRIC Learning: the lesson video player. The <video> element does the playing; this adds the large play button
   over the poster, chapter buttons that jump to their moment and show which one is playing, and remembering where
   the learner stopped (in this browser only, localStorage "aivric.video.v1" = { "<course>/<lesson>": seconds }).
   Nothing loads from the video host until the learner presses play, and the player offers no way to save the file. */
(function () {
  'use strict';
  var box = document.querySelector('[data-lx-video]');
  if (!box) return;
  var v = box.querySelector('video'), key = box.getAttribute('data-key'), KEY = 'aivric.video.v1';
  var chapters = [].slice.call(box.querySelectorAll('.lx-video-chapters button'));
  var read = function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  var write = function (t) { try { var s = read(); if (t === null) delete s[key]; else s[key] = Math.round(t); localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  var track = function (name, extra) {
    if (typeof window.gtag !== 'function') return;
    var p = { video: key }; for (var k in extra || {}) p[k] = extra[k];
    window.gtag('event', name, p);
  };

  var pending = null, started = false, half = false, lastSave = 0;
  v.controls = false;   // the large play button stands in until the video starts; without this script the browser's controls stay
  v.addEventListener('contextmenu', function (e) { e.preventDefault(); });   // no "Save video as": the videos are for watching here
  function go(t) {
    box.classList.add('is-started'); v.controls = true;
    if (v.readyState >= 1) { v.currentTime = t; } else { pending = t; }
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  v.addEventListener('loadedmetadata', function () {
    var t = pending;
    if (t === null) { var saved = read()[key]; if (saved > 5 && saved < v.duration - 15) t = saved; }   // pick up where they stopped
    if (t !== null && t > 0) v.currentTime = t;
    pending = null;
  });
  v.addEventListener('play', function () {
    box.classList.add('is-started'); v.controls = true;
    if (!started) { started = true; track('video_start'); }
  });
  v.addEventListener('timeupdate', function () {
    var t = v.currentTime, cur = null;
    chapters.forEach(function (b) { if (+b.getAttribute('data-t') <= t + 0.2) cur = b; });
    chapters.forEach(function (b) { var on = b === cur; b.classList.toggle('is-current', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    if (Math.abs(t - lastSave) > 5) { lastSave = t; write(t); }
    if (!half && v.duration && t > v.duration / 2) { half = true; track('video_progress', { percent: 50 }); }
  });
  v.addEventListener('ended', function () { write(null); track('video_complete'); });

  var play = box.querySelector('[data-video-play]');
  if (play) play.addEventListener('click', function () {
    box.classList.add('is-started'); v.controls = true;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    v.focus({ preventScroll: true });
  });
  chapters.forEach(function (b) { b.addEventListener('click', function () { go(+b.getAttribute('data-t')); }); });
})();
