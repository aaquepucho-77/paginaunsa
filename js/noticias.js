/* ===== noticias.js — Carrusel de UNSA Noticias con filtros por etiqueta ===== */
(function () {
  'use strict';
  /* Contenido de ejemplo para la propuesta (no corresponde a noticias reales). */
  var IMG = ['img/banner-2.jpg', 'img/banner-3.jpg', 'img/banner-4.jpg'];
  var NEWS = [
    { tag:'Actualidad', d:'2026-11-20', es:'Inicia la matrícula del próximo semestre académico', en:'Enrollment for the next academic semester begins', ex_es:'La comunidad universitaria podrá realizar su matrícula en línea siguiendo el cronograma por facultad.', ex_en:'Students can enroll online following each faculty’s schedule.' },
    { tag:'Ciencia',   d:'2026-11-18', es:'Estudiantes presentan proyectos de investigación', en:'Students present research projects' },
    { tag:'Historia',  d:'2026-11-15', es:'Exposición sobre la historia de la universidad', en:'Exhibition on the university’s history' },
    { tag:'Actualidad',d:'2026-11-12', es:'Campaña de reforestación en el campus', en:'Reforestation campaign on campus' },

    { tag:'Ciencia',   d:'2026-11-10', es:'Nuevo laboratorio fortalece la investigación aplicada', en:'New laboratory strengthens applied research', ex_es:'El espacio permitirá a docentes y estudiantes desarrollar proyectos de ciencia y tecnología.', ex_en:'The space will let faculty and students develop science and technology projects.' },
    { tag:'Actualidad',d:'2026-11-08', es:'Taller de educación inclusiva para docentes', en:'Inclusive education workshop for teachers' },
    { tag:'Historia',  d:'2026-11-05', es:'Archivo histórico abre sus puertas a la comunidad', en:'Historical archive opens to the community' },
    { tag:'Ciencia',   d:'2026-11-03', es:'Publican nueva edición de revista científica', en:'New issue of scientific journal published' },

    { tag:'Historia',  d:'2026-10-30', es:'Biblioteca recibe donación de fondo bibliográfico', en:'Library receives bibliographic donation', ex_es:'La colección enriquecerá los recursos de consulta disponibles para estudiantes e investigadores.', ex_en:'The collection will enrich the reference resources for students and researchers.' },
    { tag:'Actualidad',d:'2026-10-28', es:'Jornada deportiva y cultural universitaria', en:'University sports and cultural day' },
    { tag:'Ciencia',   d:'2026-10-25', es:'Charla internacional sobre innovación educativa', en:'International talk on educational innovation' },
    { tag:'Actualidad',d:'2026-10-22', es:'Convocatoria a intercambio estudiantil', en:'Student exchange call' }
  ];
  NEWS.forEach(function (n, i) { n.img = IMG[i % IMG.length]; });

  var TAGS = [
    { k:'Todas', es:'Todas', en:'All' }, { k:'Actualidad', es:'Actualidad', en:'Current' },
    { k:'Ciencia', es:'Ciencia', en:'Science' }, { k:'Historia', es:'Historia', en:'History' }
  ];
  var PER_PAGE = 4;

  var track = document.querySelector('[data-noticias-track]');
  var dots = document.querySelector('[data-noticias-dots]');
  var filtros = document.querySelector('[data-noticias-filtros]');
  var prev = document.querySelector('[data-noticias-prev]');
  var next = document.querySelector('[data-noticias-next]');
  var count = document.querySelector('[data-noticias-count]');
  if (!track) return;

  var state = { tag:'Todas', page:0, pages:1 };

  function fmt(iso, lang) {
    var d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-PE', { day:'numeric', month:'long', year:'numeric' });
  }
  function lang() { return (window.UNSA && window.UNSA.lang) || 'es'; }

  function card(n, feat, j) {
    var L = lang();
    var title = L === 'en' ? n.en : n.es;
    var ex = feat && n.ex_es ? '<p data-es="' + n.ex_es + '" data-en="' + n.ex_en + '">' + (L === 'en' ? n.ex_en : n.ex_es) + '</p>' : '';
    return '<a class="card' + (feat ? ' card--feat' : ' card--c' + ((j - 1) % 3)) + '" href="#">' +
      '<div class="card__img" style="background-image:url(' + n.img + ')" aria-hidden="true"></div>' +
      '<div class="card__body"><span class="card__tag tag--' + n.tag + '">' + n.tag + '</span>' +
      '<h3 data-es="' + n.es + '" data-en="' + n.en + '">' + title + '</h3>' + ex +
      '<time datetime="' + n.d + '">' + fmt(n.d, L) + '</time></div></a>';
  }

  function render() {
    var items = NEWS.filter(function (n) { return state.tag === 'Todas' || n.tag === state.tag; });
    var pages = [];
    for (var i = 0; i < items.length; i += PER_PAGE) pages.push(items.slice(i, i + PER_PAGE));
    state.pages = Math.max(pages.length, 1);
    state.page = Math.min(state.page, state.pages - 1);
    track.innerHTML = pages.map(function (p, idx) {
      return '<div class="noticias__page" role="group" aria-roledescription="página" aria-label="' + (idx + 1) + ' / ' + pages.length + '"' + (idx === state.page ? '' : ' aria-hidden="true"') + '>' +
        p.map(function (n, j) { return card(n, j === 0, j); }).join('') + '</div>';
    }).join('');
    dots.innerHTML = pages.map(function (_, idx) {
      return '<button class="ndot" type="button" aria-label="Página ' + (idx + 1) + '"' + (idx === state.page ? ' aria-current="true"' : '') + ' data-i="' + idx + '"></button>';
    }).join('');
    count.textContent = items.length + (lang() === 'en' ? ' news items' : ' noticias') + ' · ' + (state.page + 1) + ' / ' + state.pages;
    go(state.page, true);
  }

  function go(i, silent) {
    state.page = Math.max(0, Math.min(i, state.pages - 1));
    track.style.transform = 'translateX(' + (-100 * state.page) + '%)';
    prev.disabled = state.page === 0;
    next.disabled = state.page >= state.pages - 1;
    track.querySelectorAll('.noticias__page').forEach(function (p, idx) {
      if (idx === state.page) { p.removeAttribute('aria-hidden'); p.removeAttribute('inert'); }
      else { p.setAttribute('aria-hidden', 'true'); p.setAttribute('inert', ''); }
    });
    dots.querySelectorAll('.ndot').forEach(function (d, idx) {
      if (idx === state.page) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
    if (!silent) count.textContent = count.textContent.replace(/\d+ \/ \d+$/, (state.page + 1) + ' / ' + state.pages);
  }

  filtros.innerHTML = TAGS.map(function (t) {
    return '<button class="chip" type="button" data-tag="' + t.k + '" aria-pressed="' + (t.k === 'Todas') + '" data-es="' + t.es + '" data-en="' + t.en + '">' + t.es + '</button>';
  }).join('');
  filtros.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    state.tag = b.getAttribute('data-tag'); state.page = 0;
    filtros.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === b)); });
    render();
  });
  prev.addEventListener('click', function () { go(state.page - 1); });
  next.addEventListener('click', function () { go(state.page + 1); });
  dots.addEventListener('click', function (e) { var d = e.target.closest('.ndot'); if (d) go(+d.getAttribute('data-i')); });

  /* Deslizar con el dedo en móvil */
  var x0 = null;
  track.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive:true });
  track.addEventListener('touchend', function (e) {
    if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) go(state.page + (dx < 0 ? 1 : -1));
  });

  /* Si cambia el idioma, se vuelve a dibujar (fechas y contador) */
  document.addEventListener('unsa:lang', render);
  render();
})();
