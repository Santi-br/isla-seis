// Imágenes ya terminadas de las mesas (src/baked). Ver tools/LEEME.md.
import * as THREE from 'three';

const URLS = import.meta.glob('./baked/*.webp', { eager: true, query: '?url', import: 'default' }), cache = {};
// Descomprimir la imagen en segundo plano evita que la pantalla se congele al subirla a la placa.
// Safari no lo hace bien en todas sus versiones (la da vuelta): ahí se usa una imagen común.
const safari = /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent) || /iP(hone|ad|od)/.test(navigator.userAgent);
const bitmap = !safari && typeof createImageBitmap === 'function';
const load = async (url, tries = 2) => {
  if (bitmap) try { return await createImageBitmap(await (await fetch(url)).blob(), { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch { /* con doble clic en el archivo puede no dejar: sigue por el camino común */ }
  const img = new Image();
  img.decoding = 'async'; img.src = url;
  try { await img.decode(); return img; } catch (err) { if (!tries) throw err; await new Promise(r => setTimeout(r, 500)); return load(url, tries - 1); }
};
// Devuelve la textura enseguida; la imagen le llega cuando termina de bajar.
export function art(name) {
  if (cache[name]) return cache[name];
  const t = (cache[name] = new THREE.Texture());
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.userData.ready = load(URLS[`./baked/${name}.webp`]).then(img => { t.image = img; t.flipY = !(bitmap && img instanceof ImageBitmap); t.needsUpdate = true; t.userData.done = true; });
  t.userData.ready.catch(() => {});
  return t;
}
// Espera varias a la vez y avisa cuánto va.
export function arrive(names, tell = () => {}) {
  let n = 0;
  return Promise.all(names.map(k => art(k).userData.ready.then(() => tell(++n / names.length))));
}
// Todos los dibujos cuyo nombre empieza así.
export const every = start => Object.keys(URLS).map(u => u.slice(8, -5)).filter(n => n.startsWith(start));
