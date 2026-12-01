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
  // Cada facultad es una burbuja flotante; al tocarla se despliega con sus carreras
  grid.innerHTML = F.map(function (f, i) {
    var n = f[3].length || 1;
    var carreras = (f[3].length ? f[3] : [[f[1], f[2]]]).map(function (c) {
      return '<li><a href="' + c[1] + '" target="_blank" rel="noopener">' + c[0] + '</a></li>';
    }).join('');
    return '<li class="fac fac--' + f[0] + '" data-area="' + f[0] + '" style="--i:' + i + '">' +
      '<button class="fac__btn" type="button" aria-expanded="false" aria-controls="fac-' + i + '">' +
        '<span class="fac__nombre">' + f[1] + '</span>' +
        '<span class="fac__meta">' + AREA[f[0]] + ', ' + n + (n === 1 ? ' carrera' : ' carreras') + '</span></button>' +
      '<div class="fac__panel" id="fac-' + i + '"><div><ul>' + carreras + '</ul>' +
        '<a class="fac__sitio" href="' + f[2] + '" target="_blank" rel="noopener">Sitio de la facultad</a></div></div></li>';
  }).join('');
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.fac__btn'); if (!b) return;
    var abrir = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(abrir));
    b.parentNode.classList.toggle('fac--abierta', abrir);
  });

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

  var html = document.documentElement;
  var anima = html.classList.contains('anima');

  // ---------- Intro: moneda que gira, botón Entrar, crece y revela ----------
  window.UNSA_INTRO = true;
  var giro = document.querySelector('[data-moneda-giro]');
  // canto de la moneda: discos apilados en profundidad
  for (var k = -6; k <= 6; k++) {
    var d = document.createElement('span');
    d.className = 'moneda__capa' + (k === 6 ? ' moneda__frente' : k === -6 ? ' moneda__dorso' : '');
    d.style.transform = 'translateZ(' + k * 1.5 + 'px)' + (k === -6 ? ' rotateY(180deg)' : '');
    giro.appendChild(d);
  }
  function entrar(conSonido) {
    if (conSonido) sonar();
    html.classList.add('entrando');
    setTimeout(function () {
      html.classList.remove('cargando', 'entrando');
      document.dispatchEvent(new Event('unsa:entrar'));
    }, 1500);
  }
  if (html.classList.contains('cargando')) {
    var listo = function () {
      document.querySelector('[data-intro-estado]').textContent = 'Universidad Nacional de San Agustín de Arequipa';
      var acc = document.querySelector('[data-intro-acciones]');
      acc.hidden = false;
      acc.querySelector('button').focus();
    };
    var minimo = new Promise(function (r) { setTimeout(r, 1800); });
    var carga = new Promise(function (r) { if (document.readyState === 'complete') r(); else addEventListener('load', r); });
    Promise.all([minimo, carga]).then(listo);
    document.querySelectorAll('[data-entrar]').forEach(function (b) {
      b.addEventListener('click', function () { entrar(b.dataset.entrar === 'sonido'); });
    });
  }

  // Sonido sintetizado (sin archivos): soplo que sube + campana en acorde mayor
  function sonar() {
    try {
      var A = new (window.AudioContext || window.webkitAudioContext)(), t = A.currentTime;
      var master = A.createGain(); master.gain.value = 0.5; master.connect(A.destination);
      var len = A.sampleRate * 1.4, buf = A.createBuffer(1, len, A.sampleRate), ch = buf.getChannelData(0);
      for (var i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
      var ruido = A.createBufferSource(); ruido.buffer = buf;
      var bp = A.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2;
      bp.frequency.setValueAtTime(200, t); bp.frequency.exponentialRampToValueAtTime(4000, t + 1.2);
      var g = A.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.6, t + 1); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      ruido.connect(bp).connect(g).connect(master); ruido.start(t);
      [261.6, 329.6, 392, 523.3, 784].forEach(function (f, j) {
        var o = A.createOscillator(), og = A.createGain();
        o.type = j < 3 ? 'triangle' : 'sine'; o.frequency.value = f;
        og.gain.setValueAtTime(0.0001, t + 1.05); og.gain.exponentialRampToValueAtTime(0.22 / (j + 1), t + 1.12); og.gain.exponentialRampToValueAtTime(0.0001, t + 4);
        o.connect(og).connect(master); o.start(t + 1.05); o.stop(t + 4.1);
      });
    } catch (e) { /* sin audio, la intro sigue igual */ }
  }

  // ---------- Efectos al hacer scroll ----------
  if (anima) {
    // revelado en 3D: el bloque o cada hijo (escalonado) entra al aparecer en pantalla
    document.querySelectorAll('[data-revela-hijos]').forEach(function (p) {
      Array.prototype.forEach.call(p.children, function (c, i) { c.setAttribute('data-revela', ''); c.style.setProperty('--d', (i % 8) * 70 + 'ms'); });
    });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('[data-revela]').forEach(function (el) { io.observe(el); });
  }

  var barra = document.querySelector('[data-progreso]');
  var heroTxt = document.querySelector('[data-hero-txt]');
  var parallax = document.querySelectorAll('[data-parallax]');
  var gal = document.querySelector('[data-galeria]'), pista = document.querySelector('[data-galeria-pista]');
  var pendiente = false;
  function cuadro() {
    pendiente = false;
    var y = scrollY, vh = innerHeight;
    barra.style.transform = 'scaleX(' + y / Math.max(1, document.documentElement.scrollHeight - vh) + ')';
    if (!anima) return;
    if (y < vh) { heroTxt.style.transform = 'translateY(' + y * 0.35 + 'px)'; heroTxt.style.opacity = 1 - y / (vh * 0.8); }
    parallax.forEach(function (img) {
      var r = img.parentNode.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      img.style.transform = 'translateY(' + ((r.top + r.height / 2 - vh / 2) * -0.12) + 'px) scale(1.18)';
    });
    // galería: el avance vertical dentro de la sección mueve la pista de lado; cada foto gira según su posición
    var g = gal.getBoundingClientRect(), recorrido = g.height - vh;
    var k = Math.min(1, Math.max(0, -g.top / recorrido));
    var dx = (pista.scrollWidth - innerWidth + 80) * k;
    pista.style.transform = 'translateX(' + -dx + 'px)';
    Array.prototype.forEach.call(pista.children, function (li) {
      var c = li.getBoundingClientRect(), off = Math.max(-1, Math.min(1, (c.left + c.width / 2 - innerWidth / 2) / innerWidth));
      li.style.transform = 'perspective(1200px) rotateY(' + off * -28 + 'deg) translateZ(' + (-Math.abs(off) * 160) + 'px)';
    });
  }
  addEventListener('scroll', function () { if (!pendiente) { pendiente = true; requestAnimationFrame(cuadro); } }, { passive: true });
  addEventListener('resize', cuadro);
  cuadro();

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
