/* ===== pie.js — Pie de página: mapa del sitio, redes y herramientas de accesibilidad ===== */
(function () {
  'use strict';
  var mapa = document.querySelector('[data-pie-mapa]');
  if (mapa) {
    var M = [['Sobre la UNSA','About UNSA','#sobre-la-unsa'],['Académico','Academics','#academico'],['Investigación','Research','#cuerpo-investigacion'],
      ['Vida universitaria','University life','#vida-universitaria'],['Comunicación','Communication','#comunicacion'],['Internacional','International','#internacional'],
      ['Bases de datos','Databases','#internacional'],['Transparencia y trámites','Transparency and procedures','#transparencia']];
    mapa.innerHTML = M.map(function (m) { return '<li><a href="' + m[2] + '" data-es="' + m[0] + '" data-en="' + m[1] + '">' + m[0] + '</a></li>'; }).join('');
  }
  var redes = document.querySelector('[data-pie-redes]');
  if (redes) {
    var R = [['IG','Instagram'],['X','X (Twitter)'],['FB','Facebook'],['IN','LinkedIn'],['YT','YouTube'],['WEB','Sitio web unsa.edu.pe']];
    redes.innerHTML = R.map(function (r) { return '<li><a href="#" aria-label="' + r[1] + '">' + r[0] + '</a></li>'; }).join('');
  }

  /* Accesibilidad: alto contraste y tamaño de texto (se recuerda en el navegador) */
  var root = document.documentElement, body = document.body;
  var KEY = 'unsa-a11y', state = { hc:false, size:100 };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved) state = saved; } catch (e) {}
  var btnHc = document.querySelector('[data-a11y="contraste"]');
  function apply() {
    body.classList.toggle('hc', !!state.hc);
    if (btnHc) btnHc.setAttribute('aria-pressed', String(!!state.hc));
    root.style.fontSize = state.size + '%';
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  document.querySelectorAll('[data-a11y]').forEach(function (b) {
    b.addEventListener('click', function () {
      var a = b.getAttribute('data-a11y');
      if (a === 'contraste') state.hc = !state.hc;
      if (a === 'mas') state.size = Math.min(130, state.size + 10);
      if (a === 'menos') state.size = Math.max(90, state.size - 10);
      if (a === 'reset') state = { hc:false, size:100 };
      apply();
    });
  });
  apply();
})();
