/* ===== accesos.js — Mosaico de accesos: bloques planos de colores (composición UBA) ===== */
(function () {
  'use strict';
  /* Colores tomados de la paleta de la UBA; el texto va en azul oscuro sobre fondos claros (contraste >= 4.5:1) */
  var NAVY = '#1D2554', SKY = '#91BDE0', PALE = '#BDD7EE', PEACH = '#FBCD8E', GOLD = '#F7A600', GUINDA = '#6E2433';
  var FILAS = [
    [ { t:'Admisión UNSA', en:'UNSA Admission', bg:NAVY, fg:'#fff', span:2, href:'#' },
      { t:'Facultades y carreras', en:'Faculties and programs', bg:SKY, fg:NAVY, span:2, href:'#' } ],
    [ { t:'Posgrado', en:'Graduate school', bg:PALE, fg:NAVY, href:'#' },
      { t:'Investigación', en:'Research', bg:PEACH, fg:NAVY, href:'#investigacion' },
      { t:'Campus virtual', en:'Virtual campus', bg:GOLD, fg:NAVY, href:'https://aulavirtual.unsa.edu.pe/2026A/login/index.php' },
      { t:'Bases de datos', en:'Databases', bg:GUINDA, fg:'#fff', href:'#' } ],
    [ { t:'Vida universitaria', en:'University life', bg:GOLD, fg:NAVY, href:'#' },
      { foto:'img/banner-4.jpg', pos:'50% 60%', t:'Un campus verde', en:'A green campus', alt:'Jardín de la UNSA con una palmera', href:'#noticias' },
      { t:'Educación inclusiva', en:'Inclusive education', bg:SKY, fg:NAVY, href:'#' },
      { foto:'img/banner-3.jpg', pos:'50% 45%', t:'Biblioteca', en:'Library', alt:'Biblioteca César Guardia Mayorga', href:'#noticias' } ]
  ];
  var box = document.querySelector('[data-accesos]');
  if (!box) return;
  box.innerHTML = FILAS.map(function (fila) {
    return '<div class="mosaico__fila">' + fila.map(function (a) {
      var cls = 'tile' + (a.span === 2 ? ' tile--2' : '') + (a.foto ? ' tile--foto' : '');
      var style = a.foto ? '' : ' style="--bg:' + a.bg + ';--fg:' + a.fg + '"';
      var img = a.foto ? '<img src="' + a.foto + '" alt="' + a.alt + '" loading="lazy" style="object-position:' + a.pos + '">' : '';
      return '<a class="' + cls + '" href="' + a.href + '"' + style + '>' + img +
        '<span data-es="' + a.t + '" data-en="' + a.en + '">' + a.t + '</span></a>';
    }).join('') + '</div>';
  }).join('');
})();
