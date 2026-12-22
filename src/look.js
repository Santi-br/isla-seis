// El ambiente de la mesa: madera, lámpara, letra y la entrada desde la foto de portada.
import * as THREE from 'three';
import { realize } from './real.js';
import { art } from './art.js';

export const portrait = () => innerWidth <= 760 && innerHeight > innerWidth;
let game = null;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Desde dónde se sacó cada foto de portada: posición y punto de mira. Si se rehacen las fotos, tienen que coincidir.
export const PHOTO = { catan: [[-13, 25, 40], [-1.5, 0, 3.5]], truco: [[-11, 27, 42], [0, 0.8, 11.5]] }, PHOTO_FOV = 26, PHOTO_ASPECT = 1.25;
const TITLE = 'Titulo';
let lamp, first = true;
export const look = {
  play(name) { game = name; },
  wood: small => [small ? 'madera-c' : 'madera-g'],
  scene({ scene, renderer, table, small }) {
    renderer.toneMappingExposure = 1.12; scene.background = new THREE.Color('#123a38'); scene.environmentIntensity = 0.44;
    const [map] = look.wood(small).map(art);
    // La mesa es más grande que la pantalla: nunca se ve el borde.
    map.wrapS = map.wrapT = THREE.MirroredRepeatWrapping; map.repeat.set(3.23, 3.23); map.anisotropy = 4;
    table.scale.set(1.9, 1, 1.9);
    table.material = new THREE.MeshPhongMaterial({ map, specular: '#5a4a38', shininess: 22 });
    // El brillo sale de la propia veta (lo claro brilla más): la madera llena la pantalla y una imagen aparte costaba caro.
    table.material.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <specularmap_fragment>', 'float specularStrength = clamp( 0.3 + diffuseColor.g * 1.6, 0.0, 0.75 );'); };
    // Se dibuja al final: así no se pinta lo que tapan el tablero y las cartas.
    table.renderOrder = 10;
    // Una sola lámpara cálida sobre la mesa.
    lamp = new THREE.SpotLight('#ffe6c4', 23000, 0, 0.82, 1, 2);
    lamp.position.set(-13, 66, -15); lamp.castShadow = true; lamp.shadow.mapSize.setScalar(1024); lamp.shadow.radius = 1.3; lamp.shadow.bias = -0.0004; lamp.shadow.normalBias = 0.12;
    Object.assign(lamp.shadow.camera, { near: 20, far: 140 });
    scene.add(lamp, lamp.target);
  },
  // La lámpara acompaña al encuadre. En la compu la cámara mira más de costado; en el celular, más desde arriba.
  shot(s) {
    const wide = innerWidth > 760;
    if (portrait() && s.m) return s.m;
    return { ...s, phi: Math.min(1, (s.phi ?? 0.5) + (wide ? 0.2 : 0.02)), w: s.w * (wide ? 0.8 : 0.96), h: s.h * (wide ? 0.8 : 1) };
  },
  // Viaja junto con la cámara: si saltara de golpe, la luz de las cartas cambiaría de un cuadro al otro.
  lamp: () => lamp.target.position,
  light(x, z) { lamp.target.position.set(x, 0, z); lamp.position.set(x - 13, 66, z - 15); },
  pieces: (root, ctx) => realize(root, { ...ctx, font: TITLE }),
  ms: ms => { const slow = first; first = false; return slow ? 1700 : ms; },
  enter({ camera, controls }) { const [p, t] = PHOTO[game]; camera.position.set(...p); controls.target.set(...t); },
  // La foto llena la pantalla como un fondo; la lente se abre de a poco hasta la de siempre.
  zoom({ camera, tween, applyOffset }) {
    const end = camera.fov, half = Math.tan((PHOTO_FOV * Math.PI) / 360) * Math.min(1, PHOTO_ASPECT / (innerWidth / innerHeight)), from = (Math.atan(half) * 360) / Math.PI;
    const set = k => { const e = k < 0.5 ? 8 * k ** 4 : 1 - Math.pow(-2 * k + 2, 4) / 2; camera.fov = from + (end - from) * e; applyOffset(); };
    set(0);
    return () => tween(1700, set, 0, false);
  },
};

if (!still) {
  // Cada paso entra de abajo hacia arriba: primero el título, después el texto.
  const rise = (el, delay) => new MutationObserver(() => el.animate([{ opacity: 0, transform: 'translateY(.7em)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' })).observe(el, { childList: true });
  rise(document.querySelector('#title'), 0); rise(document.querySelector('#say'), 70);
}
