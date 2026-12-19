/* AiVRIC Learning: the teaser on a course card. A card with data-teaser plays a short silent clip over its cover while the
   pointer rests on the card or the keyboard is inside it, and goes back to the cover when they leave. The clip is not
   fetched until the first time it is wanted. Touch screens have no hover, so there a tap simply follows the link; and
   nothing plays for anyone who asked for less motion or for data saving. */
(function () {
  'use strict';
  var cards = [].slice.call(document.querySelectorAll('[data-teaser]'));
  if (!cards.length || !window.matchMedia) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (navigator.connection && navigator.connection.saveData) return;
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  cards.forEach(function (card) {
    var v = card.querySelector('video'), bar = card.querySelector('.lx-course-scrub');
    if (!v) return;
    var wanted = false, timer = null, tracked = false;
    function start() {
      if (wanted) return;
      wanted = true;
      clearTimeout(timer);
      timer = setTimeout(function () {   // a pointer only passing over the card does not start anything
        if (!wanted) return;
        v.muted = true;
        if (!v.getAttribute('src')) v.src = card.getAttribute('data-teaser');
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      }, 160);
    }
    function stop() {
      wanted = false;
      clearTimeout(timer);
      card.classList.remove('is-previewing');
      v.pause();
      setTimeout(function () { if (!wanted) { try { v.currentTime = 0; } catch (e) {} if (bar) bar.style.setProperty('--p', 0); } }, 360);   // after the fade back to the cover
    }
    v.addEventListener('playing', function () {
      if (!wanted) { v.pause(); return; }
      card.classList.add('is-previewing');
      if (!tracked && typeof window.gtag === 'function') { tracked = true; window.gtag('event', 'video_teaser', { course: card.getAttribute('data-course') }); }
    });
    v.addEventListener('timeupdate', function () { if (bar && v.duration) bar.style.setProperty('--p', (v.currentTime / v.duration).toFixed(3)); });
    var hover = false, focus = false;
    function sync() { if (hover || focus) start(); else stop(); }
    card.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') { hover = true; sync(); } });
    card.addEventListener('pointerleave', function () { hover = false; sync(); });
    card.addEventListener('focusin', function () { focus = !!card.querySelector(':focus-visible'); sync(); });   // the keyboard, not a click
    card.addEventListener('focusout', function (e) { if (!card.contains(e.relatedTarget)) { focus = false; sync(); } });
    window.addEventListener('pagehide', function () { hover = focus = false; stop(); });
  });
})();
