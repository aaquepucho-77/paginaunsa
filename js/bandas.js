/* ===== bandas.js — Banda de portal y banda de campaña con cuenta regresiva ===== */
(function () {
  'use strict';
  var band = document.querySelector('[data-banda-campana]');
  if (!band) return;
  var target = new Date(band.getAttribute('data-fecha')).getTime();
  var box = band.querySelector('[data-contador]');
  var els = {};
  ['d', 'h', 'm', 's'].forEach(function (k) { els[k] = band.querySelector('[data-c="' + k + '"]'); });
  var pad = function (n) { return String(n).padStart(2, '0'); };

  function tick() {
    var diff = Math.max(0, target - Date.now());
    var s = Math.floor(diff / 1000);
    els.d.textContent = pad(Math.floor(s / 86400));
    els.h.textContent = pad(Math.floor(s % 86400 / 3600));
    els.m.textContent = pad(Math.floor(s % 3600 / 60));
    els.s.textContent = pad(s % 60);
    if (diff === 0) { clearInterval(iv); box.setAttribute('aria-label', 'Proceso en curso'); }
  }
  var iv = setInterval(tick, 1000);
  tick();

})();
