/* ===== investigacion.js — Panel Investigación del cuerpo ===== */
(function () {
  'use strict';
  var ul = document.querySelector('[data-cuerpo-investigacion]');
  if (!ul) return;
  var T = [['Institutos de investigación','Research institutes'],['Fondos concursables','Competitive funds'],['Semilleros de investigación','Research seedbeds'],
           ['Publicaciones UNSA','UNSA publications'],['Transferencia tecnológica','Technology transfer']];
  ul.innerHTML = T.map(function (t) { return '<li><a href="#" data-es="' + t[0] + '" data-en="' + t[1] + '">' + t[0] + '</a></li>'; }).join('');
})();
