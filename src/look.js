// El ambiente de la mesa: madera, lámpara, letra y la entrada desde la foto de portada.
import * as THREE from 'three';
import '@fontsource-variable/instrument-sans';
import young from '@fontsource/young-serif/files/young-serif-latin-400-normal.woff2?url';
import { realize } from './real.js';
import { canvasTex } from './textures.js';
import { makeRng } from './logic.js';

const game = new URLSearchParams(location.search).get('juego'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Desde dónde se sacó cada foto de portada: posición y punto de mira. Si se rehacen las fotos, tienen que coincidir.
export const PHOTO = { catan: [[-13, 25, 40], [-1.5, 0, 3.5]], truco: [[-11, 27, 42], [0, 0.8, 11.5]] }, PHOTO_FOV = 26, PHOTO_ASPECT = 1.25;
const TITLE = 'Titulo';
// Se registra con todo el rango de pesos: así el navegador no la engorda por su cuenta.
const face = new FontFace(TITLE, `url(${young})`, { weight: '100 900' });
document.fonts.add(face); face.load();

// Ruido suave estirado, para vetas y manchas.
function noise(seed, nx, ny) {
  const r = makeRng(seed), g = Float32Array.from({ length: nx * ny }, r), s = t => t * t * (3 - 2 * t);
  return (u, v) => {
    const x = u * nx, y = v * ny, x0 = Math.floor(x), y0 = Math.floor(y), fx = s(x - x0), fy = s(y - y0);
    const at = (a, b) => g[(((b % ny) + ny) % ny) * nx + (((a % nx) + nx) % nx)];
    return (at(x0, y0) * (1 - fx) + at(x0 + 1, y0) * fx) * (1 - fy) + (at(x0, y0 + 1) * (1 - fx) + at(x0 + 1, y0 + 1) * fx) * fy;
  };
}
// Madera de bar: veta fina, poros, rayones y marcas de vaso. Devuelve color y brillo.
function barWood(S) {
  const warp = noise(3, 5, 9), broad = noise(4, 6, 46), fine = noise(5, 26, 620), fiber = noise(6, 90, S), blot = noise(7, 9, 8), pore = noise(8, 220, S), wear = noise(9, 14, 12);
  const col = new Uint8ClampedArray(S * S * 4), rough = new Uint8ClampedArray(S * S * 4), planks = 5, tone = [0.96, 1.08, 0.88, 1.03, 0.93];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S, p = Math.floor(v * planks), seam = Math.abs(v * planks - Math.round(v * planks)) * (S / planks), uu = u + p * 0.37;
    const w = v + (warp(uu, v) - 0.5) * 0.05, rings = 0.5 + 0.5 * Math.sin((w * 95 + broad(uu, w) * 7));
    let l = 0.5 + (rings - 0.5) * 0.2 + (fine(uu, w) - 0.5) * 0.34 + (fiber(uu, v) - 0.5) * 0.2 + (blot(u, v) - 0.5) * 0.24;
    if (pore(uu, v) > 0.8) l -= 0.16;
    l = l * tone[p] - (seam < 2 ? 0.42 : seam < 5 ? 0.12 : 0);
    const worn = Math.max(0, wear(u, v) - 0.55) * 0.5, i = (y * S + x) * 4;
    col[i] = 40 + l * 118 + worn * 60; col[i + 1] = 22 + l * 76 + worn * 52; col[i + 2] = 12 + l * 44 + worn * 42; col[i + 3] = 255;
    const ro = 116 + (1 - l) * 70 + worn * 190 + (fine(uu, w) - 0.5) * 40; rough[i] = rough[i + 1] = rough[i + 2] = ro; rough[i + 3] = 255;
  }
  const marks = (ctx, tint) => {
    const r = makeRng(31);
    for (let i = 0; i < 70; i++) { const x = r() * S, y = r() * S, a = r() * 6.3, len = (20 + r() * 190) * S / 2048; ctx.strokeStyle = tint(0.05 + r() * 0.16); ctx.lineWidth = 0.6 + r() * 1.3; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5 + r() * 12, y + Math.sin(a) * len * 0.5, x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.stroke(); }
    for (const [x, y, k] of [[0.27, 0.36, 1], [0.7, 0.3, 0.8], [0.74, 0.66, 1.05], [0.22, 0.72, 0.9]]) for (let j = 0; j < 3; j++) { ctx.strokeStyle = tint(0.1); ctx.lineWidth = (2 + j * 2.2) * S / 2048; ctx.beginPath(); ctx.arc(x * S, y * S, 62 * k * S / 2048, r() * 6, r() * 6 + 3.4 + r() * 2.4); ctx.stroke(); }
  };
  const make = (data, tint) => canvasTex(S, S, ctx => { ctx.putImageData(new ImageData(data, S, S), 0, 0); marks(ctx, tint); });
  const map = make(col, a => `rgba(226,190,150,${a})`), roughnessMap = make(rough, a => `rgba(235,235,235,${a * 2.5})`);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  return { map, roughnessMap };
}

let lamp, redo, first = true;
export const look = {
  ready: () => face.load(),
  scene({ scene, renderer, table, small }) {
    renderer.toneMappingExposure = 1.12; scene.background = new THREE.Color('#123a38'); scene.environmentIntensity = 0.44;
    const { map, roughnessMap: shine } = barWood(small ? 1024 : 2048);
    // La mesa es más grande que la pantalla: nunca se ve el borde.
    for (const t of [map, shine]) { t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(3.23, 3.23); }
    table.scale.set(1.9, 1, 1.9);
    const g = shine.image.getContext('2d'); g.globalCompositeOperation = 'difference'; g.fillStyle = '#fff'; g.fillRect(0, 0, g.canvas.width, g.canvas.height);
    table.material = new THREE.MeshPhongMaterial({ map, specularMap: shine, specular: '#5a4a38', shininess: 22 });
    // Una sola lámpara cálida sobre la mesa.
    lamp = new THREE.SpotLight('#ffe6c4', 23000, 0, 0.82, 1, 2);
    lamp.position.set(-13, 66, -15); lamp.castShadow = true; lamp.shadow.mapSize.setScalar(small ? 1024 : 2048); lamp.shadow.radius = 7; lamp.shadow.bias = -0.0004; lamp.shadow.normalBias = 0.04;
    Object.assign(lamp.shadow.camera, { near: 20, far: 140 });
    scene.add(lamp, lamp.target); redo = () => (renderer.shadowMap.needsUpdate = true);
  },
  // La lámpara acompaña al encuadre. En la compu la cámara mira más de costado; en el celular, más desde arriba.
  shot(s) {
    const wide = innerWidth > 760;
    lamp.target.position.set(s.x, 0, s.z); lamp.position.set(s.x - 13, 66, s.z - 15); redo();
    return { ...s, phi: Math.min(1, (s.phi ?? 0.5) + (wide ? 0.2 : 0.02)), w: s.w * (wide ? 0.8 : 0.96), h: s.h * (wide ? 0.8 : 1) };
  },
  pieces: (root, ctx) => realize(root, { ...ctx, noise, font: TITLE }),
  ms: ms => { const slow = first; first = false; return slow ? 2600 : ms; },
  enter({ camera, controls }) { const [p, t] = PHOTO[game]; camera.position.set(...p); controls.target.set(...t); },
  // La foto llena la pantalla como un fondo; la lente se abre de a poco hasta la de siempre.
  zoom({ camera, tween, applyOffset }) {
    const end = camera.fov, half = Math.tan((PHOTO_FOV * Math.PI) / 360) * Math.min(1, PHOTO_ASPECT / (innerWidth / innerHeight)), from = (Math.atan(half) * 360) / Math.PI;
    const set = k => { const e = k < 0.5 ? 8 * k ** 4 : 1 - Math.pow(-2 * k + 2, 4) / 2; camera.fov = from + (end - from) * e; applyOffset(); };
    set(0); tween(2600, set, 0, false);
  },
};

if (PHOTO[game]) {
  const load = document.querySelector('#loading'), img = document.createElement('img'), big = document.createElement('strong');
  img.src = document.querySelector(`#games a[href*=${game}] img`).src; img.alt = ''; big.textContent = game === 'catan' ? 'Isla Seis' : 'Truco'; load.replaceChildren(img, big);
}
if (!still) {
  // Cada paso entra de abajo hacia arriba: primero el título, después el texto.
  const rise = (el, delay) => new MutationObserver(() => el.animate([{ opacity: 0, transform: 'translateY(.7em)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' })).observe(el, { childList: true });
  rise(document.querySelector('#title'), 0); rise(document.querySelector('#say'), 70);
  for (const a of document.querySelectorAll('#games a')) a.addEventListener('click', () => { a.querySelector('img').style.viewTransitionName = 'foto'; });
}
