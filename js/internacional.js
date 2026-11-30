/* ===== internacional.js — Subsección aparte: Internacional + bases de datos suscritas ===== */
(function () {
  'use strict';
  var box = document.querySelector('[data-aparte]');
  if (!box) return;
  var ARROW = '<svg class="arrow-svg" viewBox="0 0 34 18" aria-hidden="true"><path d="M2 9h28M23 2l8 7-8 7"/></svg>';
  var P = [
    { cls:'apanel--foto', foto:'img/banner-2.jpg', es:'Internacional', en:'International',
      d_es:'Convenios y redes que conectan a la UNSA con universidades del mundo.', d_en:'Agreements and networks connecting UNSA with universities worldwide.',
      items:[['Convenios internacionales','International agreements'],['Intercambio estudiantil','Student exchange']] },
    { cls:'apanel--datos', es:'Bases de datos suscritas', en:'Subscribed databases',
      d_es:'Recursos académicos y científicos a los que la UNSA está suscrita.', d_en:'Academic and scientific resources UNSA subscribes to.',
      items:[['Listado de bases de datos de la UNSA','List of UNSA databases'],['Acceso desde el campus y remoto','On-campus and remote access']] }
  ];
  box.innerHTML = P.map(function (p) {
    var img = p.foto ? '<img src="' + p.foto + '" alt="" loading="lazy">' : '';
    return '<div class="apanel ' + p.cls + '">' + img +
      '<div><h3 data-es="' + p.es + '" data-en="' + p.en + '">' + p.es + '</h3><p class="apanel__desc" data-es="' + p.d_es + '" data-en="' + p.d_en + '">' + p.d_es + '</p></div>' +
      '<ul class="apanel__list">' + p.items.map(function (i) {
        return '<li><a href="#"><span data-es="' + i[0] + '" data-en="' + i[1] + '">' + i[0] + '</span>' + ARROW + '</a></li>';
      }).join('') + '</ul></div>';
  }).join('');
})();
