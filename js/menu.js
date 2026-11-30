/* ===== menu.js — Panel del menú principal (se abre con MENÚ; en móvil, una sola columna) ===== */
(function () {
  'use strict';
  var panel = document.querySelector('[data-menu]');
  if (!panel) return;
  var items = Array.prototype.slice.call(panel.querySelectorAll('.menu__item'));
  var mobile = window.matchMedia('(max-width:640px)');
  var opener = null;

  function setOpen(item, open) {
    item.classList.toggle('is-open', open);
    item.querySelector('.menu__btn').setAttribute('aria-expanded', String(open));
  }
  /* En escritorio todos los grupos se ven; en móvil funcionan como acordeón */
  function syncMode() { items.forEach(function (i) { setOpen(i, !mobile.matches); }); }
  syncMode();
  (mobile.addEventListener ? mobile.addEventListener('change', syncMode) : mobile.addListener(syncMode));

  items.forEach(function (item) {
    item.querySelector('.menu__btn').addEventListener('click', function () {
      if (mobile.matches) setOpen(item, !item.classList.contains('is-open'));
    });
  });

  function open() {
    opener = document.activeElement;
    panel.classList.add('is-open'); document.body.classList.add('menu-open');
    document.dispatchEvent(new CustomEvent('unsa:menustate', { detail: true }));
    var first = panel.querySelector('.menu-close'); if (first) first.focus();
  }
  function close() {
    if (!panel.classList.contains('is-open')) return;
    panel.classList.remove('is-open'); document.body.classList.remove('menu-open');
    document.dispatchEvent(new CustomEvent('unsa:menustate', { detail: false }));
    if (opener && opener.focus) opener.focus();
  }
  document.addEventListener('unsa:menu', function () { panel.classList.contains('is-open') ? close() : open(); });
  panel.querySelectorAll('[data-menu-close]').forEach(function (b) { b.addEventListener('click', close); });
  panel.querySelectorAll('.menu__sub a').forEach(function (a) { a.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) {
    if (!panel.classList.contains('is-open')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {   /* mantiene el foco dentro del panel */
      var f = panel.querySelectorAll('a[href],button'); var vis = Array.prototype.filter.call(f, function (x) { return x.offsetParent !== null; });
      if (!vis.length) return; var first = vis[0], last = vis[vis.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
