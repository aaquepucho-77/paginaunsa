/* ===== vida.js — Panel Vida universitaria ===== */
(function () {
  'use strict';
  var ul = document.querySelector('[data-vida]');
  if (!ul) return;
  var T = [['Bienestar universitario','Student welfare'],['Deportes y cultura','Sports and culture'],['Biblioteca','Library'],
           ['Campus virtual','Virtual campus'],['Correo institucional','Institutional email']];
  ul.innerHTML = T.map(function (t) { return '<li><a href="#" data-es="' + t[0] + '" data-en="' + t[1] + '">' + t[0] + '</a></li>'; }).join('');
})();
