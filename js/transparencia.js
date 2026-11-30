/* ===== transparencia.js — Información extra: Transparencia y trámites ===== */
(function () {
  'use strict';
  var list = document.querySelector('[data-transparencia]');
  if (!list) return;
  var ARROW = '<svg class="arrow-svg" viewBox="0 0 34 18" aria-hidden="true"><path d="M2 9h28M23 2l8 7-8 7"/></svg>';
  var L = [
    ['Normativa institucional','Institutional regulations'],
    ['Rendición de cuentas','Accountability'],
    ['Recursos humanos y convocatorias','Human resources and job calls'],
    ['Concursos','Competitions'],
    ['Trámites UNSA','UNSA procedures']
  ];
  list.innerHTML = L.map(function (i) {
    return '<li><a href="#"><span data-es="' + i[0] + '" data-en="' + i[1] + '">' + i[0] + '</span>' + ARROW + '</a></li>';
  }).join('');
})();
