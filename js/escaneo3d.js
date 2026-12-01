/* escaneo3d.js — El logo de la UNSA como nube de puntos 3D que se "escanea" al cargar la página */
import * as THREE from 'three';

const html = document.documentElement;
const canvas = document.querySelector('[data-escaneo]');
const pctEl = document.querySelector('[data-pct]');
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const terminar = () => html.classList.remove('cargando');

try { await iniciar(); } catch (e) { html.classList.add('sin-3d'); terminar(); }

async function iniciar() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  // 1. Leer los píxeles del logo
  const img = new Image();
  img.src = 'img/logo-unsa.png';
  await img.decode();
  const W = img.naturalWidth, H = img.naturalHeight;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
  const px = ctx.getImageData(0, 0, W, H).data;

  // 2. Convertir cada píxel visible en puntos con volumen
  const PASO = innerWidth < 700 ? 4 : 3;
  const S = 8 / W;                              // el logo mide 8 unidades de ancho
  const SELLO = { x: 124, y: 150, r: 124 };     // escudo circular del lado izquierdo
  const pos = [], col = [], rnd = [];
  for (let y = 0; y < H; y += PASO) for (let x = 0; x < W; x += PASO) {
    const i = (y * W + x) * 4;
    if (px[i + 3] < 140) continue;
    const dx = x - SELLO.x, dy = y - SELLO.y, d2 = dx * dx + dy * dy;
    const enSello = d2 < SELLO.r * SELLO.r;
    // el sello es una medalla abombada; las letras, un bloque con dos caras
    const capas = enSello ? [Math.sqrt(SELLO.r * SELLO.r - d2) * 0.35] : [-9, 9];
    for (const z of capas) {
      pos.push((x - W / 2) * S, (H / 2 - y) * S, z * S);
      // aclarar los grises del logo para que se lean sobre fondo oscuro
      col.push(Math.min(1, px[i] / 255 * 2.2), Math.min(1, px[i + 1] / 255 * 2.2), Math.min(1, px[i + 2] / 255 * 2.2));
      const a = Math.random() * Math.PI * 2, r = 1 + Math.random() * 3;
      rnd.push(Math.cos(a) * r, Math.random() * 2.5, Math.sin(a) * r);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute('aRand', new THREE.Float32BufferAttribute(rnd, 3));

  const uni = { uScan: { value: 2 }, uHecho: { value: quieto ? 1 : 0 }, uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() } };
  const mat = new THREE.ShaderMaterial({
    uniforms: uni, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 color; attribute vec3 aRand;
      uniform float uScan, uHecho, uTime, uPx;
      varying vec3 vCol; varying float vA;
      void main() {
        float d = position.y - uScan;                       // > 0: la línea ya pasó por aquí
        float listo = max(uHecho, smoothstep(0.0, 0.35, d));
        float brillo = exp(-abs(d) * 14.0);
        vec3 p = position + aRand * (1.0 - listo);
        p.z += sin(uTime * 1.3 + position.x * 2.0) * 0.03 * (1.0 - listo);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (1.6 + brillo * 2.5) * uPx * (10.0 / -mv.z);
        vCol = mix(vec3(0.83, 0.64, 0.23) * 0.5, color, listo) + brillo * vec3(1.0, 0.75, 0.35);
        vA = mix(0.12, 0.9, listo) + brillo;
      }`,
    fragmentShader: `
      varying vec3 vCol; varying float vA;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        if (r > 0.5) discard;
        gl_FragColor = vec4(vCol, vA * (1.0 - r * 1.6));
      }`
  });
  const logo = new THREE.Points(geo, mat);

  // Línea láser del escáner
  const laser = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 0.5), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec2 vUv; uniform float uA;
      void main(){ float y = abs(vUv.y - 0.5); float x = 1.0 - pow(abs(vUv.x - 0.5) * 2.0, 4.0);
        gl_FragColor = vec4(1.0, 0.72, 0.3, (exp(-y * 90.0) + exp(-y * 9.0) * 0.18) * x * uA); }`
  }));

  const grupo = new THREE.Group(); grupo.add(logo, laser);
  const scene = new THREE.Scene(); scene.add(grupo);
  const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

  // Encajar el logo al ancho de la pantalla; tras la carga sube para dejar sitio al texto
  let subir = 0;
  function medir() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
    const ancho = Math.min(0.86, 1000 / w);
    cam.position.z = (8 / ancho) / (2 * Math.tan(THREE.MathUtils.degToRad(17.5)) * cam.aspect);
    subir = Math.tan(THREE.MathUtils.degToRad(17.5)) * cam.position.z * (w < 700 ? 0.5 : 0.42);
  }
  medir(); addEventListener('resize', medir);

  const mouse = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; });

  if (quieto) {                                   // sin animación: logo completo, un solo dibujo
    laser.visible = false; grupo.position.y = subir;
    renderer.render(scene, cam); terminar();
    addEventListener('resize', () => { grupo.position.y = subir; renderer.render(scene, cam); });
    return;
  }

  const DUR = 2.6, ARRIBA = 1.7, ABAJO = -1.9;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const t0 = performance.now();
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

  renderer.setAnimationLoop((now) => {
    if (!visible) return;
    const t = (now - t0) / 1000;
    uni.uTime.value = t;
    if (t < DUR) {                                // fase de carga: el escaneo arma el logo
      const k = ease(t / DUR);
      uni.uScan.value = ARRIBA + (ABAJO - ARRIBA) * k;
      pctEl.textContent = Math.round(k * 100) + '%';
    } else {
      if (!uni.uHecho.value) { uni.uHecho.value = 1; terminar(); }
      // luego, un barrido suave cada 7 s
      const ciclo = ((t - DUR) % 7) / 2.2;
      uni.uScan.value = ciclo < 1 ? ARRIBA + (ABAJO - ARRIBA) * ciclo : -9;
      laser.material.uniforms.uA.value = ciclo < 1 ? 0.55 : 0;
    }
    laser.position.y = uni.uScan.value;
    const fin = t > DUR ? Math.min(1, (t - DUR) / 1.2) : 0;
    grupo.position.y += (subir * ease(fin) - grupo.position.y) * 0.08;
    grupo.rotation.y += ((Math.sin(t * 0.35) * 0.25 + mouse.x * 0.5) - grupo.rotation.y) * 0.05;
    grupo.rotation.x += ((mouse.y * 0.25) - grupo.rotation.x) * 0.05;
    renderer.render(scene, cam);
  });
}
