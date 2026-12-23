/* Sticky tabs with scroll parallax for #features */
(function () {
  'use strict';
  var sec = document.getElementById('features'); if (!sec) return;
  var track = sec.querySelector('.px-track'), list = sec.querySelector('.px-tabs');
  var tabs = [].slice.call(list.querySelectorAll('button'));
  var panels = [].slice.call(sec.querySelectorAll('.px-panel'));
  var n = panels.length, cur = -1, queued = false;
  var fits = window.matchMedia('(min-height:560px) and (prefers-reduced-motion:no-preference)');
  function navH() { var el = document.getElementById('mainNav'); return el ? el.offsetHeight : 76; }
  function range() { return track.offsetHeight - sec.querySelector('.px-sticky').offsetHeight; }

  function select(i) {
    if (i === cur) return; cur = i;
    tabs.forEach(function (t, k) {
      t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1;
      panels[k].classList.toggle('is-on', k === i);
    });
    var t = tabs[i];
    list.scrollTo({ left: t.offsetLeft - (list.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
  }
  function update() {
    queued = false;
    if (!sec.classList.contains('on')) return;
    sec.style.setProperty('--nav', navH() + 'px');
    var p = Math.min(1, Math.max(0, (navH() - track.getBoundingClientRect().top) / range()));
    var f = Math.min(n - 0.001, p * n), i = Math.floor(f);
    select(i);
    var up = document.getElementById('backTop'); /* keep it off the pinned text */
    if (up) up.style.visibility = p > 0 && p < 1 ? 'hidden' : '';
    sec.style.setProperty('--p-all', p.toFixed(4));
    sec.style.setProperty('--p', (f - i).toFixed(3));
    panels.forEach(function (el, k) {
      el.style.setProperty('--d', Math.max(-1, Math.min(1, f - k - 0.5)).toFixed(3));
    });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  function mode() {
    var on = fits.matches;
    sec.classList.toggle('on', on);
    panels.forEach(function (el) {
      if (on) { el.setAttribute('role', 'tabpanel'); } else { el.removeAttribute('role'); el.classList.remove('is-on'); }
    });
    cur = -1; update();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      var y = window.scrollY + track.getBoundingClientRect().top - navH() + range() * ((i + 0.5) / n);
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      e.preventDefault(); var j = (i + d + n) % n; tabs[j].focus({ preventScroll: true }); tabs[j].click();
    });
  });
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  fits.addEventListener('change', mode);
  mode();
})();
