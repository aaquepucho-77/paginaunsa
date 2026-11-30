/* ===== hero.js — Franja principal: imágenes que se intercalan ===== */
(function () {
  'use strict';
  var root = document.querySelector('[data-hero]');
  if (!root) return;
  var slides = Array.prototype.slice.call(root.querySelectorAll('.hero__slide'));
  var dotsBox = root.querySelector('[data-hero-dots]');
  var btnPrev = root.querySelector('[data-hero-prev]');
  var btnNext = root.querySelector('[data-hero-next]');
  var btnPause = root.querySelector('[data-hero-pause]');
  var status = root.querySelector('[data-hero-status]');
  var bar = root.querySelector('[data-hero-progress]');
  var DELAY = 6000;
  var current = 0, timer = null;
  var userPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hoverPaused = false;

  root.style.setProperty('--hero-ms', DELAY + 'ms');

  /* Si falta una imagen (p. ej. banner-1.jpg) se muestra la diapositiva institucional de reserva */
  slides.forEach(function (s, i) {
    var img = s.querySelector('.hero__img');
    s.style.setProperty('--pos', s.getAttribute('data-pos') || '50% 50%');
    s.setAttribute('aria-label', (i + 1) + ' / ' + slides.length);
    function fail() { s.classList.add('is-fallback'); if (img) img.style.display = 'none'; }
    if (img) {
      img.addEventListener('error', fail);
      if (img.complete && img.naturalWidth === 0) fail();
    }
  });

  slides.forEach(function (_, i) {
    var d = document.createElement('button');
    d.type = 'button'; d.className = 'hero__dot';
    d.setAttribute('aria-label', 'Ir a la imagen ' + (i + 1));
    d.addEventListener('click', function () { show(i); restart(); });
    dotsBox.appendChild(d);
  });
  var dots = Array.prototype.slice.call(dotsBox.children);

  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, idx) {
      var on = idx === current;
      s.classList.toggle('is-active', on);
      s.setAttribute('aria-hidden', String(!on));
      if (on) s.removeAttribute('inert'); else s.setAttribute('inert', '');
    });
    dots.forEach(function (d, idx) { if (idx === current) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    if (status && !isPlaying()) status.textContent = 'Imagen ' + (current + 1) + ' de ' + slides.length;
  }
  function isPlaying() { return !userPaused && !hoverPaused; }

  function restartBar() {
    root.classList.remove('is-playing'); void bar.offsetWidth;
    if (isPlaying()) root.classList.add('is-playing');
  }
  function stop() { clearTimeout(timer); timer = null; }
  function schedule() {
    stop(); restartBar();
    if (isPlaying()) timer = setTimeout(function () { show(current + 1); schedule(); }, DELAY);
  }
  function restart() { schedule(); }

  function setPaused(p) {
    userPaused = p;
    btnPause.setAttribute('aria-label', p ? 'Reanudar carrusel' : 'Pausar carrusel');
    btnPause.innerHTML = p
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>';
    schedule();
  }

  btnPrev.addEventListener('click', function () { show(current - 1); restart(); });
  btnNext.addEventListener('click', function () { show(current + 1); restart(); });
  btnPause.addEventListener('click', function () { setPaused(!userPaused); });

  /* Pausa temporal al pasar el ratón o enfocar un control */
  root.addEventListener('mouseenter', function () { hoverPaused = true; schedule(); });
  root.addEventListener('mouseleave', function () { hoverPaused = false; schedule(); });
  root.addEventListener('focusin', function () { hoverPaused = true; schedule(); });
  root.addEventListener('focusout', function () { hoverPaused = false; schedule(); });

  /* Teclado y gesto táctil */
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { show(current - 1); restart(); }
    if (e.key === 'ArrowRight') { show(current + 1); restart(); }
  });
  var x0 = null;
  root.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive:true });
  root.addEventListener('touchend', function (e) {
    if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) { show(current + (dx < 0 ? 1 : -1)); restart(); }
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else schedule(); });

  show(0);
  if (userPaused) setPaused(true); else schedule();
})();
