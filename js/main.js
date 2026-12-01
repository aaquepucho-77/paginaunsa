/* main.js — menú, facultades, inclinación 3D de tarjetas y accesibilidad */
(function () {
  'use strict';

  // Enlaces externos en pestaña nueva
  document.querySelectorAll('a[href^="http"]').forEach(function (a) { a.target = '_blank'; a.rel = 'noopener'; });

  // Cabecera: cambia de fondo al salir del hero
  var top = document.querySelector('[data-top]');
  function onScroll() { top.classList.toggle('top--solida', scrollY > innerHeight * 0.6); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Menú móvil
  var btn = document.querySelector('[data-menu]');
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    top.classList.toggle('top--abierta', open);
  });
  document.getElementById('nav').addEventListener('click', function (e) {
    if (e.target.closest('a')) { btn.setAttribute('aria-expanded', 'false'); top.classList.remove('top--abierta'); }
  });

  // Facultades y carreras (enlaces de unsa.edu.pe)
  var F = [
    ['ing', 'Ingeniería de Producción y Servicios', 'http://fips.unsa.edu.pe', [
      ['Ingeniería de Sistemas', 'http://fips.unsa.edu.pe/ingenieriadesistemas'], ['Ciencia de la Computación', 'http://fips.unsa.edu.pe/cienciadelacomputacion'],
      ['Ingeniería Industrial', 'http://fips.unsa.edu.pe/ingenieriaindustrial'], ['Ingeniería Electrónica', 'http://fips.unsa.edu.pe/ingenieriaelectronica'],
      ['Ingeniería Eléctrica', 'http://fips.unsa.edu.pe/ingenierialectrica'], ['Ingeniería Mecánica', 'http://fips.unsa.edu.pe/ingenieriamecanica'],
      ['Ingeniería de Telecomunicaciones', 'http://fips.unsa.edu.pe/telecomunicaciones/']]],
    ['ing', 'Ingeniería de Procesos', 'http://fip.unsa.edu.pe', [
      ['Ingeniería Química', 'http://fip.unsa.edu.pe/ingquimica'], ['Ingeniería Metalúrgica', 'http://fip.unsa.edu.pe/ingmetalurgica'],
      ['Ingeniería de Materiales', 'http://fip.unsa.edu.pe/ingmateriales'], ['Ingeniería Ambiental', 'http://fip.unsa.edu.pe/ingambiental'],
      ['Industrias Alimentarias', 'http://fip.unsa.edu.pe/ingalimentarias']]],
    ['ing', 'Ingeniería Civil', 'http://fic.unsa.edu.pe', [
      ['Ingeniería Civil', 'http://fic.unsa.edu.pe/ingcivil'], ['Ingeniería Sanitaria', 'http://fic.unsa.edu.pe/ingsanitaria']]],
    ['ing', 'Geología, Geofísica y Minas', 'http://fggm.unsa.edu.pe', [
      ['Ingeniería Geológica', 'http://fggm.unsa.edu.pe/inggeologica'], ['Ingeniería Geofísica', 'http://fggm.unsa.edu.pe/inggeofisica'],
      ['Ingeniería de Minas', 'http://fggm.unsa.edu.pe/ingminas']]],
    ['ing', 'Ciencias Naturales y Formales', 'http://fcnf.unsa.edu.pe', [
      ['Física', 'http://fcnf.unsa.edu.pe/fisica'], ['Matemáticas', 'http://fcnf.unsa.edu.pe/matematica'], ['Química', 'http://fcnf.unsa.edu.pe/quimica/']]],
    ['ing', 'Arquitectura y Urbanismo', 'http://fau.unsa.edu.pe', []],
    ['bio', 'Medicina', 'https://fmd.unsa.edu.pe/', []],
    ['bio', 'Enfermería', 'http://fen.unsa.edu.pe', []],
    ['bio', 'Ciencias Biológicas', 'http://fcb.unsa.edu.pe', [
      ['Biología', 'http://fcb.unsa.edu.pe/biologia/'], ['Ciencias de la Nutrición', 'http://fcb.unsa.edu.pe/nutricion'], ['Ingeniería Pesquera', 'http://fcb.unsa.edu.pe/pesquera']]],
    ['bio', 'Agronomía', 'http://fag.unsa.edu.pe', []],
    ['soc', 'Ciencias de la Educación', 'http://fce.unsa.edu.pe/', [
      ['Educación Inicial', 'http://fce.unsa.edu.pe/competencias-de-especialidad-educacion-inicial/'], ['Educación Primaria', 'http://fce.unsa.edu.pe/competencias-de-especialidad-educacion-primaria/'],
      ['Informática Educativa', 'http://fce.unsa.edu.pe/competencias-de-especialidad-informatica-educativa/'], ['Físico Matemática', 'http://fce.unsa.edu.pe/competencias-de-especialidad-fisico-matematica/'],
      ['Ciencias Naturales', 'http://fce.unsa.edu.pe/competencias-de-especialidad-ciencias-naturales/'], ['Ciencias Sociales', 'http://fce.unsa.edu.pe/competencias-de-especialidad-de-ciencias-sociales/'],
      ['Idiomas', 'http://fce.unsa.edu.pe/competencias-de-especialidad-idiomasingles-frances/'], ['Educación Física', 'http://fce.unsa.edu.pe/competencias-de-especialidad-educacion-fisica/'],
      ['Lengua, Literatura, Filosofía y Psicología', 'http://fce.unsa.edu.pe/competencias-de-especialidad-lengua-literatura-filosofia-y-psicologia/']]],
    ['soc', 'Administración', 'http://fad.unsa.edu.pe', [
      ['Administración', 'http://fad.unsa.edu.pe/administracion'], ['Marketing', 'http://fad.unsa.edu.pe/marketing'], ['Banca y Seguros', 'http://fad.unsa.edu.pe/bancayseguros/'],
      ['Gestión Pública', 'http://fad.unsa.edu.pe/gestion/perfil-del-egresado-de-gestion-con-mencion-en-gestion-publica/']]],
    ['soc', 'Ciencias Contables y Financieras', 'http://fccf.unsa.edu.pe/', [
      ['Contabilidad', 'http://fccf.unsa.edu.pe/contabilidad'], ['Finanzas', 'http://fccf.unsa.edu.pe/finanzas/']]],
    ['soc', 'Economía', 'http://fec.unsa.edu.pe', []],
    ['soc', 'Derecho', 'http://fde.unsa.edu.pe', []],
    ['soc', 'Ciencias Histórico Sociales', 'http://fchs.unsa.edu.pe', [
      ['Historia', 'http://fchs.unsa.edu.pe/historia/'], ['Antropología', 'http://fchs.unsa.edu.pe/antropologia'], ['Sociología', 'http://fchs.unsa.edu.pe/sociologia'],
      ['Trabajo Social', 'http://fchs.unsa.edu.pe/trabajosocial/'], ['Turismo y Hotelería', 'http://fchs.unsa.edu.pe/turismo']]],
    ['soc', 'Filosofía y Humanidades', 'http://ffh.unsa.edu.pe', [
      ['Filosofía', 'http://ffh.unsa.edu.pe/filosofia'], ['Literatura y Lingüística', 'http://ffh.unsa.edu.pe/literatura'],
      ['Artes: Música', 'http://ffh.unsa.edu.pe/artes/perfil-del-egresado-especialidad-de-musica/'], ['Artes: Plásticas', 'http://ffh.unsa.edu.pe/artes/perfil-del-egresado-especialidad-de-plasticas/']]],
    ['soc', 'Psicología, RR. II. y Ciencias de la Comunicación', 'http://fpsrriicc.unsa.edu.pe', [
      ['Psicología', 'http://fpsrriicc.unsa.edu.pe/psicologia'], ['Relaciones Industriales', 'http://fpsrriicc.unsa.edu.pe/relindustriales'],
      ['Periodismo', 'http://fpsrriicc.unsa.edu.pe/ciecomunicacion/perfil-del-egresado-especialidad-de-periodismo/'],
      ['Relaciones Públicas', 'http://fpsrriicc.unsa.edu.pe/ciecomunicacion/competencias-de-especialidad-de-relaciones-publicas/']]]
  ];
  var AREA = { ing: 'Ingenierías', bio: 'Biomédicas', soc: 'Sociales' };
  var grid = document.querySelector('[data-facultades]');
  grid.innerHTML = F.map(function (f) {
    var carreras = f[3].length ? '<ul>' + f[3].map(function (c) {
      return '<li><a href="' + c[1] + '" target="_blank" rel="noopener">' + c[0] + '</a></li>';
    }).join('') + '</ul>' : '<p class="fac__unica">Escuela profesional única</p>';
    return '<li class="fac fac--' + f[0] + '" data-area="' + f[0] + '" data-tilt>' +
      '<span class="fac__area">' + AREA[f[0]] + '</span>' +
      '<h3><a href="' + f[2] + '" target="_blank" rel="noopener">' + f[1] + '</a></h3>' + carreras + '</li>';
  }).join('');

  var filtro = document.querySelector('[data-filtro]');
  filtro.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var a = b.dataset.area;
    filtro.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    grid.querySelectorAll('.fac').forEach(function (li) { li.hidden = a !== 'todas' && li.dataset.area !== a; });
  });

  // Inclinación 3D al pasar el puntero (solo con mouse y si se permite movimiento)
  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest('[data-tilt]'); if (!el) return;
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = 'perspective(900px) rotateX(' + (-y * 7) + 'deg) rotateY(' + (x * 9) + 'deg) translateZ(6px)';
      el.style.setProperty('--mx', (x + 0.5) * 100 + '%'); el.style.setProperty('--my', (y + 0.5) * 100 + '%');
    });
    document.addEventListener('pointerout', function (e) {
      var el = e.target.closest('[data-tilt]');
      if (el && !el.contains(e.relatedTarget)) el.style.transform = '';
    });
  }

  // Accesibilidad: alto contraste y tamaño de texto (se recuerda en el navegador)
  var KEY = 'unsa-a11y', st = { hc: false, size: 100 };
  try { st = JSON.parse(localStorage.getItem(KEY)) || st; } catch (e) {}
  var hcBtn = document.querySelector('[data-a11y="contraste"]');
  function apply() {
    document.body.classList.toggle('hc', st.hc);
    hcBtn.setAttribute('aria-pressed', String(st.hc));
    document.documentElement.style.fontSize = st.size + '%';
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  }
  document.querySelectorAll('[data-a11y]').forEach(function (b) {
    b.addEventListener('click', function () {
      var a = b.dataset.a11y;
      if (a === 'contraste') st.hc = !st.hc;
      if (a === 'mas') st.size = Math.min(130, st.size + 10);
      if (a === 'menos') st.size = Math.max(90, st.size - 10);
      if (a === 'reset') st = { hc: false, size: 100 };
      apply();
    });
  });
  apply();
})();
