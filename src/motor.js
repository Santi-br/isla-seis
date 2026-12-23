import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CATAN_ART, buildCatan, openCatan } from './catan.js';
import { TRUCO_ART, openTruco } from './truco/index.js';
import { arrive, art, every } from './art.js';
import { look, portrait } from './look.js';
import { createShades } from './shade.js';
import { TOP } from './pieces.js';

const $ = s => document.querySelector(s);
const small = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Cada juego se abre con ?juego=nombre; sin eso, se ve la portada.
const GAMES = { catan: [openCatan, CATAN_ART], truco: [openTruco, TRUCO_ART] };
// Deja que la pantalla se actualice entre una tarea y otra, solo si ya pasaron unos milisegundos de trabajo.
// Con la pestaña de fondo no hay cuadros, por eso el tope.
let busy = performance.now();
const breathe = async () => {
  if (performance.now() - busy < 24) return;
  await new Promise(r => { const t = setTimeout(r, 40); requestAnimationFrame(() => { clearTimeout(t); setTimeout(r); }); });
  busy = performance.now();
};
// Desde la portada: arma lo común a todos los juegos (placa de video, luz, madera) y baja las imágenes de cada uno,
// mientras se elige. Así, al tocar un juego queda poco por hacer.
export const preload = async () => {
  await arrive(look.wood(small)); await base();
  if (navigator.connection?.saveData) return;
  for (const [, pictures] of Object.values(GAMES)) await arrive(pictures);
  await ahead();
  // Las demás cartas del truco se bajan al final: así ninguna aparece en blanco en medio de una jugada.
  if (chosen !== 'catan') await arrive(every('truco-'));
};
const FONTS = ['Titulo', '"Instrument Sans Variable"'];
const letters = () => Promise.all(FONTS.map(f => document.fonts.load(`400 40px ${f}`, 'Aá8')));
// El tablero de Catán es lo más pesado de armar: se hace una sola vez, desde la portada si da el tiempo o al entrar.
let chosen = null, island = null;
const catanTable = (tell = () => {}) => {
  island ??= { tell, done: (async () => {
    await letters();
    await breathe();
    const built = buildCatan(small);
    await breathe();
    await look.pieces(built.set.root, { parts: built, small, game: 'catan', breathe: k => { island.tell(k); return breathe(); } });
    return built;
  })() };
  island.tell = tell;
  return island.done;
};
// Con la portada quieta: arma el tablero y lo sube a la placa de a partes. Se corta apenas se elige un juego.
async function ahead() {
  const { renderer, scene } = await base();
  if (chosen) return;
  const { root } = (await catanTable()).set, camera = new THREE.PerspectiveCamera(32, 1, 4, 500);
  camera.position.set(0, 90, 60); camera.lookAt(0, 0, 0);
  for (const name of [...CATAN_ART, ...TRUCO_ART]) { await breathe(); if (chosen) return; renderer.initTexture(art(name)); }
  await renderer.compileAsync(root, camera, scene);
  const parts = [...root.children];
  for (let i = 0; i < parts.length; i += 6) {
    await breathe();
    if (chosen) return;
    const back = [], now = new Set(parts.slice(i, i + 6));
    for (const o of parts) { back.push([o, 'visible', o.visible]); o.visible = now.has(o); }
    for (const o of now) o.traverse(m => { back.push([m, 'frustumCulled', m.frustumCulled]); m.frustumCulled = false; });
    scene.add(root); renderer.setPixelRatio(1); renderer.setSize(64, 64, false); renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
    scene.remove(root);
    for (const [o, key, v] of back) o[key] = v;
  }
}
// Si al final se eligió otro juego, se libera la memoria del tablero.
function forget() {
  island?.done.then(({ set }) => set.root.traverse(o => { o.geometry?.dispose(); for (const m of [o.material].flat()) m?.map?.dispose(); }), () => {});
  island = null;
}
let ground = null;
const base = () => (ground ??= (async () => {
  await breathe();
  const renderer = new THREE.WebGLRenderer({ canvas: $('#scene'), antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  await breathe();
  const maker = new THREE.PMREMGenerator(renderer);
  scene.environment = maker.fromScene(new RoomEnvironment(), 0.04).texture;
  await breathe();
  const table = new THREE.Mesh(new RoundedBoxGeometry(112, 4, 92, 4, 1.4), undefined);
  table.position.y = -2; table.receiveShadow = true;
  scene.add(table);
  look.scene({ scene, renderer, table, small });
  await breathe();
  await arrive(look.wood(small));
  renderer.initTexture(table.material.map);
  await breathe();
  return { renderer, scene };
})());

// seen: se cumple cuando la animación de carga ya se vio entera.
export async function start(name, tell, seen) {
  const [open, pictures] = GAMES[name];
  chosen = name;
  if (name !== 'catan') forget();
  let done = 0;
  const mark = k => tell((done = Math.max(done, k)));
  const images = arrive([...look.wood(small), ...pictures], k => mark(0.05 + k * 0.35));
  images.catch(() => {});
  await letters();
  const { renderer, scene } = await base();
  const built = name === 'catan' ? await catanTable(k => mark(0.4 + k * 0.35)) : null;
  look.play(name);
  const shades = createShades(scene, name === 'catan' ? TOP : 0);

  const camera = new THREE.PerspectiveCamera(32, 1, 4, 500);
  const controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, { enableDamping: !still, minDistance: 11, maxDistance: 230, maxPolarAngle: small ? 1.2 : 1.45, zoomToCursor: true, rotateSpeed: small ? 0.45 : 0.7 });
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

  // La inercia se mide en tiempo y no en cuadros: el tablero sigue al dedo igual a 30, 60 o 120 cuadros por segundo.
  const DRAG = small ? 0.24 : 0.12;

  // Nitidez: se mide durante la carga cuánto aguanta el equipo (`measure`) y se usa siempre la misma, para que el dibujo
  // de las cartas no salte entre borroso y nítido. Si igual no llega, baja de a poco mientras hay movimiento
  // y vuelve al máximo apenas la imagen queda quieta.
  const maxRatio = () => Math.min(devicePixelRatio, small ? 2 : 1.5);
  // En la compu no se baja mucho: si no, las cartas saltan de borrosas a nítidas cada vez que algo se mueve.
  const LEAST = small ? 0.5 : 0.85;
  let level = 1, ratio = 0, lastDraw = 0, slow = 0, fast = 0, sharp = false, held = false, pace = 24, trial = null, spent = 0;
  function setRatio(r) {
    if (Math.abs(r - ratio) < 0.01) return;
    ratio = r; renderer.setPixelRatio(r); renderer.setSize(innerWidth, innerHeight, false); trim();
  }
  function adapt(now) {
    const dt = now - lastDraw;
    lastDraw = now;
    if (dt > 250) return; // recién arranca el movimiento
    // Si bajar la nitidez no lo aceleró, el límite es del teléfono (ahorro de batería: 30 por segundo): se vuelve atrás.
    if (trial) {
      if (++trial.n > 4) trial.sum += dt;
      if (trial.n < 16) return;
      const now12 = trial.sum / 12;
      if (now12 > trial.was * 0.85) { level = trial.level; pace = now12 * 1.5; }
      trial = null; slow = fast = 0;
      return;
    }
    if (dt > pace) { slow += 1; fast = 0; spent += dt; } else { fast++; slow = Math.max(0, slow - 0.5); if (!slow) spent = 0; }
    if (slow >= 10 && level > LEAST) { trial = { n: 0, sum: 0, was: Math.min(spent / 10, 60), level }; level = Math.max(LEAST, level * 0.82); slow = fast = spent = 0; }
    if (fast > 1500 && level < 1) { level = Math.min(1, level * 1.12); fast = 0; } // subir, muy de vez en cuando: si no, sube y baja
  }

  // Solo se dibuja cuando algo cambia: así no gasta batería.
  let frames = 4;
  const wake = (n = 4) => (frames = Math.max(frames, n));
  const tweens = new Set();
  const easeIO = t => (t < 0.5 ? 8 * t ** 4 : 1 - Math.pow(-2 * t + 2, 4) / 2);
  // moves: true si mueve piezas y hay que rehacer las sombras; 'light' si llevan su propia mancha (shade.js); false si no mueve nada.
  const tween = (ms, fn, delay = 0, moves = true) => new Promise(done => {
    tweens.add({ t0: performance.now() + (still ? 0 : delay), ms: still ? 1 : ms, fn, done, moves });
  });
  controls.addEventListener('change', () => wake());

  // Cámara. "Libre" es la parte de la pantalla que no tapa el panel.
  const lesson = $('#lesson');
  // El fondo del panel es opaco desde los 11rem (mesa.css): lo que queda debajo no se dibuja.
  let covered = 0;
  // Se guarda en píxeles reales: hay que repetirlo cada vez que cambia la nitidez o el tamaño.
  function trim() { renderer.setScissorTest(covered > 0); renderer.setScissor(0, covered, innerWidth, innerHeight - covered); }
  new ResizeObserver(() => {
    covered = lesson.hidden || lesson.classList.contains('indexing') ? 0 : Math.max(0, lesson.offsetHeight - 11 * parseFloat(getComputedStyle(document.documentElement).fontSize) - 8);
    trim(); wake();
  }).observe(lesson);
  let flight = null, lit = false; // lit: la lámpara llegó a su lugar. Mientras viaja no se rehacen sombras: es lo más caro de Catán
  const off = { x: 0, y: 0 };
  function freeArea() {
    const W = innerWidth, H = innerHeight;
    if (lesson.hidden) return { x: 0, y: 0, w: W, h: H };
    const r = lesson.getBoundingClientRect();
    // En el celular se descuenta la franja de arriba y se aprovecha el comienzo del degradado, que es transparente.
    if (portrait()) return { x: 0, y: 46, w: W, h: Math.max(140, r.top - 18) };
    return r.width > W * 0.7 ? { x: 0, y: 0, w: W, h: Math.max(120, r.top) } : { x: r.right, y: 0, w: W - r.right, h: H };
  }
  const applyOffset = () => camera.setViewOffset(innerWidth, innerHeight, -off.x, -off.y, innerWidth, innerHeight);
  function fit(w, h) {
    const a = freeArea(), f = Math.tan((camera.fov * Math.PI) / 360);
    return Math.max((h / 2 / f) * (innerHeight / a.h), (w / 2 / (f * camera.aspect)) * (innerWidth / a.w));
  }
  function fly(pos, target, ms = 1100) {
    const p0 = camera.position.clone(), t0 = controls.target.clone(), l0 = look.lamp().clone(), mine = (flight = {});
    const a = new THREE.Spherical().setFromVector3(p0.clone().sub(t0)), b = new THREE.Spherical().setFromVector3(pos.clone().sub(target));
    const dth = Math.atan2(Math.sin(b.theta - a.theta), Math.cos(b.theta - a.theta));
    const free = freeArea(), o0 = { ...off }, o1 = { x: free.x + free.w / 2 - innerWidth / 2, y: free.y + free.h / 2 - innerHeight / 2 };
    return tween(ms, k => {
      if (flight !== mine) return;
      const e = easeIO(k);
      off.x = o0.x + (o1.x - o0.x) * e; off.y = o0.y + (o1.y - o0.y) * e; applyOffset();
      if (l0.distanceTo(target) > 0.5) lit = k === 1, look.light(l0.x + (target.x - l0.x) * e, l0.z + (target.z - l0.z) * e);
      controls.target.lerpVectors(t0, target, e);
      camera.position.setFromSpherical(new THREE.Spherical(a.radius + (b.radius - a.radius) * e, a.phi + (b.phi - a.phi) * e, a.theta + dth * e)).add(controls.target);
      if (k === 1) flight = null;
    }, 0, false);
  }
  // Un toque no corta el viaje de la cámara; arrastrar o acercar, sí.
  const canvas = renderer.domElement;
  let press = null;
  canvas.addEventListener('pointerdown', e => { press = [e.clientX, e.clientY]; held = true; });
  canvas.addEventListener('pointermove', e => { if (press && Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 8) flight = null; });
  for (const type of ['pointerup', 'pointercancel']) addEventListener(type, () => { press = null; held = false; });
  canvas.addEventListener('wheel', () => (flight = null), { passive: true });
  // Encuadre: centro, ancho y alto en cm de mesa, e inclinación.
  let last = null, goal = null;
  function shoot(shot, ms) {
    last = shot;
    const { x, z, w, h, phi = 0.5, th = 0 } = look.shot(shot);
    const t = v3(x, 0, z), d = portrait() && shot.m ? fit(w, h * Math.cos(phi) + 3) : fit(w * 1.06, (h * Math.cos(phi) + 3) * 1.1);
    free();
    goal = { pos: v3(0, 0, 0).setFromSphericalCoords(d, phi, th).add(t), t, d, th };
    return fly(goal.pos, t, look.ms(ms));
  }
  // Durante el tutorial se puede mover y acercar, pero no perderse: nunca más lejos que un poco alrededor del encuadre.
  function free() { Object.assign(controls, { minDistance: 6, maxDistance: 230, minAzimuthAngle: -Infinity, maxAzimuthAngle: Infinity }); }
  function fence() {
    if (!goal || flight || explorer?.on()) return;
    Object.assign(controls, { minDistance: goal.d * 0.4, maxDistance: goal.d * 1.5, minAzimuthAngle: goal.th - 0.9, maxAzimuthAngle: goal.th + 0.9 });
    const t = controls.target, far = goal.d * 0.32, dx = THREE.MathUtils.clamp(t.x, goal.t.x - far, goal.t.x + far) - t.x, dz = THREE.MathUtils.clamp(t.z, goal.t.z - far, goal.t.z + far) - t.z;
    if (dx || dz) { t.x += dx; t.z += dz; camera.position.x += dx; camera.position.z += dz; }
  }
  // Botón para volver al encuadre del paso: aparece solo si la cámara se fue.
  const center = $('#center');
  let away = false;
  center.addEventListener('click', () => shoot(last, 700));
  function checkCenter() {
    const now = !!goal && !flight && (camera.position.distanceTo(goal.pos) > goal.d * 0.07 || controls.target.distanceTo(goal.t) > goal.d * 0.05);
    if (now === away) return;
    away = now; center.classList.toggle('on', now); center.tabIndex = now ? 0 : -1;
    if (now) center.style.top = `${(lesson.hidden ? $('.dock').getBoundingClientRect().top + 40 : freeArea().h) - 30}px`;
  }

  // Carteles y puntos para tocar: son HTML ubicado sobre la mesa, nítido y accesible.
  const tagBox = $('#tags'), proj = v3(0, 0, 0);
  let tags = [];
  function setTags(list) {
    tagBox.replaceChildren();
    tags = list.map(t => {
      const el = document.createElement(t.onTap ? 'button' : 'span');
      el.className = t.onTap ? 'spot' : t.face ? 'cara' : t.voice ? `voice ${t.voice}` : t.no ? 'tag no' : t.sum ? 'tag sum' : t.big ? 'tag big' : 'tag';
      if (t.mark) { el.classList.add('mark'); el.textContent = t.mark; }
      if (t.onTap) { el.setAttribute('aria-label', t.name); el.addEventListener('click', () => t.onTap(el)); }
      else if (t.face) { el.innerHTML = t.face; el.setAttribute('role', 'img'); el.setAttribute('aria-label', t.text); }
      else el.textContent = t.text;
      tagBox.append(el);
      return { el, pos: v3(t.pos.x, t.pos.y, t.pos.z), tap: !!t.onTap, wide: t.wide, label: !t.onTap && !t.voice && !t.no && !t.face };
    });
    for (const t of tags) if (t.label) { t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; }
    placeTags(); wake();
  }
  function placeTags() {
    const taken = [];
    for (const t of tags) {
      proj.copy(t.pos).project(camera);
      let x = ((proj.x + 1) / 2) * innerWidth, y = ((1 - proj.y) / 2) * innerHeight;
      if (t.label) {
        // Los carteles no se salen de la pantalla ni se pisan: el que choca baja.
        const half = t.w / 2 + 6;
        if (x > 0 && x < innerWidth) x = Math.max(half, Math.min(innerWidth - half, x));
        for (const o of taken) if (Math.abs(o.x - x) < (o.w + t.w) / 2 + 4 && Math.abs(o.y - y) < (o.h + t.h) / 2 + 3) y = o.y + (o.h + t.h) / 2 + 3;
        taken.push({ x, y, w: t.w, h: t.h });
      }
      // Un dibujo (wide) mide lo que mediría apoyado en la mesa.
      if (t.wide) { proj.copy(t.pos).setX(t.pos.x + t.wide / 2).project(camera); t.el.style.width = `${Math.abs(((proj.x + 1) / 2) * innerWidth - x) * 2}px`; }
      t.el.style.translate = `${x}px ${y}px`;
    }
  }

  // Tocar la carta entera vale igual que tocar su punto, que está en el borde de abajo.
  function tapCards({ w, h }) {
    const canvas = renderer.domElement, ray = new THREE.Raycaster(), floor = new THREE.Plane(v3(0, 1, 0), -0.6), hit = v3(0, 0, 0);
    let down = null;
    canvas.addEventListener('pointerdown', e => (down = [e.clientX, e.clientY]));
    canvas.addEventListener('pointerup', e => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return;
      ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2), camera);
      if (!ray.ray.intersectPlane(floor, hit)) return;
      tags.find(t => t.tap && Math.abs(hit.x - t.pos.x) < w / 2 && hit.z < t.pos.z + 1 && hit.z > t.pos.z - h)?.el.click();
    });
  }
  const { guide, explorer, ahead = [], ...parts } = open({ built, tapCards, scene, small, tween, shades, wake, shoot, setTags, camera, controls, canvas: renderer.domElement, flying: () => flight });
  addEventListener('keydown', e => (explorer?.on() ? explorer.key(e) : guide.key(e)));

  await breathe();
  if (!built) await look.pieces(parts.root || parts.set.root, { parts, small, game: name, breathe: k => { mark(0.4 + k * 0.35); return breathe(); } });
  await images;
  mark(0.78);

  function resize() {
    camera.aspect = innerWidth / innerHeight; applyOffset();
    ratio = 0; setRatio(maxRatio() * level); trim(); wake();
  }
  let size = [innerWidth, innerHeight];
  addEventListener('resize', () => {
    resize(); away = false; center.classList.remove('on');
    // La barra del navegador en el celular cambia apenas el alto: eso no reencuadra.
    if (innerWidth === size[0] && Math.abs(innerHeight - size[1]) < 90) return;
    size = [innerWidth, innerHeight];
    explorer?.on() ? explorer.reframe() : guide.reframe();
  });
  resize();
  controls.target.set(0, 0, 4);
  camera.position.set(-30, 130, 90);
  controls.update();

  renderer.shadowMap.needsUpdate = true;
  let before = 0, shaded = 0;
  const loop = now => {
    controls.dampingFactor = 1 - Math.pow(1 - DRAG, Math.min(now - before, 50) / 16.7); before = now;
    explorer?.tick();
    let moved = false, ended = false;
    for (const tw of [...tweens]) {
      if (now < tw.t0) continue;
      const k = Math.min(1, (now - tw.t0) / tw.ms);
      tw.fn(k);
      if (tw.moves === true) { moved = true; ended ||= k === 1; }
      if (k === 1) { tweens.delete(tw); tw.done(); }
    }
    // Mientras algo viaja, la sombra se rehace hasta 40 veces por segundo (30 en el celular); al apoyarse, siempre.
    if (shades.tick(now) || ended || lit || (moved && now - shaded > (small ? 32 : 24))) { renderer.shadowMap.needsUpdate = true; shaded = now; lit = false; }
    if (tweens.size) wake();
    fence(); controls.update();
    // Nunca salir de la mesa.
    const t = controls.target;
    t.set(THREE.MathUtils.clamp(t.x, -48, 48), THREE.MathUtils.clamp(t.y, 0, 4), THREE.MathUtils.clamp(t.z, -40, 40));
    if (frames > 0) {
      frames--; sharp = false;
      adapt(now); setRatio(maxRatio() * level);
    } else if (!sharp && !held && now - lastDraw > (small ? 450 : 160)) {
      sharp = true;
      if (level === 1 || maxRatio() * level >= 0.99) return; // ya se ve bien: subir más haría saltar el dibujo
      setRatio(maxRatio());
    } else return;
    renderer.render(scene, camera);
    placeTags(); checkCenter();
  };
  // Si el teléfono descarta la memoria gráfica (pasa al cambiar de app), se vuelve a armar la mesa en el mismo paso.
  const BACK = 'volver-al-paso';
  canvas.addEventListener('webglcontextlost', () => { try { sessionStorage.setItem(BACK, guide.at()); } catch { /* sin guardado */ } });
  canvas.addEventListener('webglcontextrestored', () => location.reload());
  if (import.meta.env.DEV) window.__mesa = { renderer, scene, camera, THREE, guide, ...parts, controls, quality: () => ({ level, ratio, max: maxRatio() }) };
  // Todo se sube a la placa mientras se ve la foto de carga, así nada se traba al aparecer por primera vez.
  async function warm() {
    const hidden = [], culled = [], maps = new Set();
    scene.traverse(o => {
      if (o.isLight) return;
      if (!o.visible) { hidden.push(o); o.visible = true; }
      if (!o.material) return;
      if (o.frustumCulled) { culled.push(o); o.frustumCulled = false; }
      for (const m of [o.material].flat()) for (const key in m) if (m[key]?.isTexture && m[key].image) maps.add(m[key]);
    });
    let n = 0;
    for (const t of maps) { renderer.initTexture(t); mark(0.78 + 0.12 * (++n / maps.size)); await breathe(); }
    await renderer.compileAsync(scene, camera);
    mark(0.95); await breathe();
    renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
    for (const o of hidden) o.visible = false;
    for (const o of culled) o.frustumCulled = true;
    renderer.shadowMap.needsUpdate = true;
  }
  // Tiempo de un cuadro a nitidez completa y a la mitad; con eso se elige la mayor que entra en un cuadro de 60 por segundo.
  async function measure() {
    const gl = renderer.getContext(), px = new Uint8Array(4);
    const time = async r => {
      setRatio(maxRatio() * r); let best = Infinity;
      for (let i = 0; i < 4; i++) { await breathe(); const t = performance.now(); renderer.render(scene, camera); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (i) best = Math.min(best, performance.now() - t); }
      return best;
    };
    const half = await time(0.5), full = await time(1), room = 7.5; // con margen: los pasos con el tablero cerca cuestan más que la entrada
    // El costo crece con la cantidad de píxeles, o sea con el cuadrado.
    const k = full <= room ? 1 : Math.sqrt(Math.max(0, 0.25 + (0.75 * (room - half)) / Math.max(0.1, full - half)));
    // En el celular, nunca menos de 1,4 puntos por punto de pantalla: con eso las cartas se leen bien.
    level = Math.min(1, Math.max(small ? 1.4 / maxRatio() : LEAST, k)); if (level > 0.93) level = 1;
    setRatio(maxRatio() * level);
  }
  look.enter({ camera, controls });
  guide.home();
  for (const tw of [...tweens]) if (tw.moves) { tweens.delete(tw); tw.fn(1); tw.done(); } // la mesa ya aparece armada
  const zoom = look.zoom({ camera, tween, applyOffset });
  shades.settle();
  await warm(); await measure(); mark(1);
  renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera);
  // La foto se va mientras la mesa está quieta en el mismo encuadre; recién después arranca la cámara.
  await seen;
  await breathe();
  document.body.classList.add('ready');
  await new Promise(r => setTimeout(r, still ? 0 : 420));
  for (const tw of tweens) tw.t0 = Math.max(tw.t0, performance.now());
  zoom();
  renderer.setAnimationLoop(loop);
  let step = -1;
  try { step = +(sessionStorage.getItem(BACK) ?? -1); sessionStorage.removeItem(BACK); } catch { /* sin guardado */ }
  if (step >= 0) guide.go(step);
  // Lo que va a aparecer después se baja ya, y se sube a la placa de a poco, solo cuando no hay nada moviéndose.
  for (const a of ahead) a.ready().then(() => { a.done = true; }, () => {});
  const prepare = setInterval(() => {
    if (!ahead.length) return clearInterval(prepare);
    if (frames > 0 || tweens.size || held) return;
    const i = ahead.findIndex(a => a.done);
    if (i < 0) return;
    const m = ahead.splice(i, 1)[0].make();
    for (const mat of [m.material].flat()) if (mat.map?.image) renderer.initTexture(mat.map);
  }, 60);
}
