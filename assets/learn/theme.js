/* AiVRIC Learning: the light/dark switch.
   The page's <head> sets html[data-theme] before first paint (from the saved choice, else the device setting), so
   there is no flash. This wires the buttons ([data-theme-toggle]), remembers the choice in localStorage "lx-theme",
   and follows the device setting until the visitor picks one. Styles: assets/learn/theme.css. */
(function () {
  'use strict';
  var KEY = 'lx-theme', root = document.documentElement;
  var media = window.matchMedia ? matchMedia('(prefers-color-scheme: light)') : null;
  function saved() { try { var t = localStorage.getItem(KEY); return t === 'light' || t === 'dark' ? t : null; } catch (e) { return null; } }
  function current() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  function apply(t, animate) {
    if (animate) { root.classList.add('lx-theme-anim'); setTimeout(function () { root.classList.remove('lx-theme-anim'); }, 450); }
    root.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', t === 'light' ? '#f6f8fb' : '#050c18');
    [].forEach.call(document.querySelectorAll('[data-theme-toggle]'), function (b) {
      b.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
      b.setAttribute('aria-label', t === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
      b.title = b.getAttribute('aria-label');
    });
    document.dispatchEvent(new CustomEvent('lx:theme', { detail: t }));
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-theme-toggle]'); if (!b) return;
    var next = current() === 'light' ? 'dark' : 'light';
    try { localStorage.setItem(KEY, next); } catch (err) {}
    b.classList.add('is-spin'); setTimeout(function () { b.classList.remove('is-spin'); }, 220);
    apply(next, true);
  });
  // follow the device until the visitor chooses
  if (media && media.addEventListener) media.addEventListener('change', function (e) { if (!saved()) apply(e.matches ? 'light' : 'dark', true); });
  apply(current(), false);
  window.AivricTheme = { get: current, set: function (t) { try { localStorage.setItem(KEY, t); } catch (e) {} apply(t, true); } };
})();
