/* ===== academico.js — Panel Académico: pregrado, posgrado, admisión e inclusiva ===== */
(function () {
  'use strict';
  var box = document.querySelector('[data-academico]');
  if (!box) return;
  var G = [
    { es:'Pregrado', en:'Undergraduate', items:[['Facultades y carreras','Faculties and programs'],['Currícula y sílabos','Curricula and syllabi']] },
    { es:'Posgrado', en:'Graduate', items:[['Maestrías','Master’s programs'],['Doctorados','Doctoral programs'],['Segunda especialidad','Second specialty']] },
    { es:'Admisión', en:'Admission', items:[['Proceso de postulación','Application process'],['Becas y apoyo económico','Scholarships and financial aid']] },
    { es:'Educación inclusiva', en:'Inclusive education', items:[['Servicios de accesibilidad','Accessibility services'],['Tutoría académica','Academic tutoring']] }
  ];
  box.innerHTML = G.map(function (g) {
    return '<div class="cp__grupo"><h4 data-es="' + g.es + '" data-en="' + g.en + '">' + g.es + '</h4><ul class="cp__sub">' +
      g.items.map(function (i) { return '<li><a href="#" data-es="' + i[0] + '" data-en="' + i[1] + '">' + i[0] + '</a></li>'; }).join('') + '</ul></div>';
  }).join('');
})();
