/* ===== header.js — Encabezado: buscador, idioma ES/EN, botón MENÚ y sombra al desplazar ===== */
(function () {
  'use strict';
  var header = document.querySelector('[data-header]');
  if (!header) return;

  /* ---- Idioma (cualquier elemento con data-es / data-en) ---- */
  var UNSA = window.UNSA = window.UNSA || { lang: 'es' };
  var PLACEHOLDER = { es: '¿Qué estás buscando?', en: 'What are you looking for?' };
  UNSA.applyLang = function (lang) {
    UNSA.lang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-en]').forEach(function (el) { el.textContent = el.getAttribute('data-' + lang); });
    document.getElementById('q').placeholder = PLACEHOLDER[lang];
    header.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    document.dispatchEvent(new CustomEvent('unsa:lang', { detail: lang }));
  };
  header.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { UNSA.applyLang(b.getAttribute('data-lang')); });
  });

  /* ---- Buscador ---- */
  var toggle = header.querySelector('[data-search-toggle]');
  var panel = header.querySelector('[data-search-panel]');
  var form = header.querySelector('[data-search-form]');
  function setSearch(open) {
    panel.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) document.getElementById('q').focus();
  }
  toggle.addEventListener('click', function () { setSearch(!panel.classList.contains('is-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('is-open')) { setSearch(false); toggle.focus(); } });
  document.addEventListener('click', function (e) { if (!header.contains(e.target)) setSearch(false); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = document.getElementById('q').value.trim();
    if (q) window.open('https://www.google.com/search?q=' + encodeURIComponent('site:unsa.edu.pe ' + q), '_blank', 'noopener');
  });

  /* ---- Botón MENÚ: avisa al módulo del menú (js/menu.js) ---- */
  var menuBtn = header.querySelector('[data-menu-toggle]');
  menuBtn.addEventListener('click', function () { document.dispatchEvent(new CustomEvent('unsa:menu')); });
  document.addEventListener('unsa:menustate', function (e) { menuBtn.setAttribute('aria-expanded', String(e.detail)); });

  /* ---- Sombra al desplazar ---- */
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
