/* ===== comunicacion.js — Sección Comunicación: enlaces + formulario de contacto con validación ===== */
(function () {
  'use strict';
  var list = document.querySelector('[data-comunicacion]');
  var form = document.querySelector('[data-contacto]');
  var L = function () { return (window.UNSA && window.UNSA.lang) || 'es'; };

  if (list) {
    var ITEMS = [
      ['UNSA Noticias','UNSA News','#noticias'],
      ['Comunicados y agenda','Announcements and events','#'],
      ['Galería histórica','Historical gallery','#']
    ];
    list.innerHTML = ITEMS.map(function (i) {
      return '<li><a href="' + i[2] + '" data-es="' + i[0] + '" data-en="' + i[1] + '">' + i[0] + '</a></li>';
    }).join('');
  }
  if (!form) return;

  var MSG = {
    es: { nombre:'Escribe tu nombre completo (mínimo 3 letras).', correo:'Ingresa un correo electrónico válido.', mensaje:'Escribe un mensaje de al menos 10 caracteres.', ok:'¡Gracias! Tu mensaje fue validado correctamente (demostración: no se envía a ningún servidor).' },
    en: { nombre:'Enter your full name (at least 3 letters).', correo:'Enter a valid email address.', mensaje:'Write a message of at least 10 characters.', ok:'Thank you! Your message passed validation (demo: nothing is sent to a server).' }
  };
  var RULES = {
    nombre: function (v) { return v.trim().length >= 3; },
    correo: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    mensaje: function (v) { return v.trim().length >= 10; }
  };
  var ok = form.querySelector('[data-form-ok]');

  function check(name, show) {
    var f = form.elements[name]; var err = document.getElementById('e-' + name);
    var valid = RULES[name](f.value);
    if (show) { f.setAttribute('aria-invalid', String(!valid)); err.textContent = valid ? '' : MSG[L()][name]; }
    return valid;
  }
  Object.keys(RULES).forEach(function (n) {
    var f = form.elements[n];
    f.addEventListener('blur', function () { if (f.value !== '') check(n, true); });
    f.addEventListener('input', function () { if (f.getAttribute('aria-invalid') === 'true') check(n, true); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); ok.hidden = true;
    var results = Object.keys(RULES).map(function (n) { return check(n, true); });
    if (results.every(Boolean)) {
      ok.textContent = MSG[L()].ok; ok.hidden = false; form.reset();
      Object.keys(RULES).forEach(function (n) { form.elements[n].removeAttribute('aria-invalid'); });
    } else {
      var firstBad = Object.keys(RULES).find(function (n) { return !RULES[n](form.elements[n].value); });
      form.elements[firstBad].focus();
    }
  });
})();
