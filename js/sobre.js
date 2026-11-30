/* ===== sobre.js — Sección "Sobre la UNSA": bloques de color con acceso a cada tema ===== */
(function () {
  'use strict';
  var box = document.querySelector('[data-sobre-tiles]');
  if (!box) return;
  var TILES = [
    { es:'Historia y misión', en:'History and mission', d_es:'Reseña institucional desde 1828.', d_en:'Institutional overview since 1828.', bg:'#BDD7EE' },
    { es:'Autoridades', en:'Authorities', d_es:'Rectorado, vicerrectorados y decanatos.', d_en:'Rector’s office, vice-rectorates and deaneries.', bg:'#FBCD8E' },
    { es:'Consejo Universitario', en:'University Council', d_es:'Integrantes, sesiones y acuerdos.', d_en:'Members, sessions and resolutions.', bg:'#91BDE0' },
    { es:'Facultades y sedes', en:'Faculties and campuses', d_es:'Directorio y ubicación de cada sede.', d_en:'Directory and location of each campus.', bg:'#F7A600' }
  ];
  var ARROW = '<svg viewBox="0 0 34 18" aria-hidden="true"><path d="M2 9h28M23 2l8 7-8 7"/></svg>';
  box.innerHTML = TILES.map(function (t) {
    return '<a class="stile" href="#" style="--bg:' + t.bg + '">' +
      '<span><h3 data-es="' + t.es + '" data-en="' + t.en + '">' + t.es + '</h3>' +
      '<p data-es="' + t.d_es + '" data-en="' + t.d_en + '">' + t.d_es + '</p></span>' +
      '<span class="stile__go"><span data-es="Ver más" data-en="Learn more">Ver más</span>' + ARROW + '</span></a>';
  }).join('');
})();
