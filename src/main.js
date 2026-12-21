import '@fontsource-variable/bricolage-grotesque';
import './style.css';
import './mesa.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { openCatan } from './catan.js';
import { openTruco } from './truco/index.js';
import { look } from './look.js';
import { FONT } from './textures.js';

const $ = s => document.querySelector(s);
const small = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Cada juego se abre con ?juego=nombre; sin eso, se ve la portada.
const GAMES = { catan: openCatan, truco: openTruco };
const open = GAMES[new URLSearchParams(location.search).get('juego')];
if (open) start().catch(err => {
  console.error(err);
  $('#loading').textContent = 'No se pudo mostrar la mesa. Probá con otro navegador o activá la aceleración gráfica.';
});
else document.body.classList.add('cover');

async function start() {
  await look.ready();
  await Promise.all([650, 750, 800].map(w => document.fonts.load(`${w} 40px ${FONT}`, 'Aá8')));
  const renderer = new THREE.WebGLRenderer({ canvas: $('#scene'), antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;

  const table = new THREE.Mesh(new RoundedBoxGeometry(112, 4, 92, 4, 1.4), undefined);
  table.position.y = -2; table.receiveShadow = true;
  scene.add(table);

  look.scene({ scene, renderer, table, small });

  const camera = new THREE.PerspectiveCamera(32, 1, 4, 500);
  const controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, { enableDamping: !still, minDistance: 11, maxDistance: 230, maxPolarAngle: small ? 1.2 : 1.45, zoomToCursor: true, rotateSpeed: small ? 0.45 : 0.7 });
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

  // La inercia se mide en tiempo y no en cuadros: el tablero sigue al dedo igual a 30, 60 o 120 cuadros por segundo.
  const DRAG = small ? 0.24 : 0.12;

  // Nitidez adaptable: si el equipo no llega, baja mientras hay movimiento
  // y vuelve al máximo apenas la imagen queda quieta.
  const maxRatio = () => Math.min(devicePixelRatio, small ? 2 : 1.5);
  let level = small ? 0.75 : 0.8, ratio = 0, lastDraw = 0, slow = 0, fast = 0, sharp = false, held = false, pace = 24, trial = null, spent = 0;
  function setRatio(r) {
    if (Math.abs(r - ratio) < 0.01) return;
    ratio = r; renderer.setPixelRatio(r); renderer.setSize(innerWidth, innerHeight, false);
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
    if (slow >= 6 && level > 0.5) { trial = { n: 0, sum: 0, was: Math.min(spent / 6, 60), level }; level = Math.max(0.5, level * 0.75); slow = fast = spent = 0; }
    if (fast > 240 && level < 1) { level = Math.min(1, level * 1.12); fast = 0; }
  }

  // Solo se dibuja cuando algo cambia: así no gasta batería.
  let frames = 4;
  const wake = (n = 4) => (frames = Math.max(frames, n));
  const tweens = new Set();
  const easeIO = t => (t < 0.5 ? 8 * t ** 4 : 1 - Math.pow(-2 * t + 2, 4) / 2);
  // moves: true si mueve piezas; solo entonces hay que rehacer las sombras.
  const tween = (ms, fn, delay = 0, moves = true) => new Promise(done => {
    tweens.add({ t0: performance.now() + (still ? 0 : delay), ms: still ? 1 : ms, fn, done, moves });
  });
  controls.addEventListener('change', () => wake());

  // Cámara. "Libre" es la parte de la pantalla que no tapa el panel.
  const lesson = $('#lesson');
  let flight = null;
  const off = { x: 0, y: 0 };
  function freeArea() {
    const W = innerWidth, H = innerHeight;
    if (lesson.hidden) return { x: 0, y: 0, w: W, h: H };
    const r = lesson.getBoundingClientRect();
    return r.width > W * 0.7 ? { x: 0, y: 0, w: W, h: Math.max(120, r.top) } : { x: r.right, y: 0, w: W - r.right, h: H };
  }
  const applyOffset = () => camera.setViewOffset(innerWidth, innerHeight, -off.x, -off.y, innerWidth, innerHeight);
  function fit(w, h) {
    const a = freeArea(), f = Math.tan((camera.fov * Math.PI) / 360);
    return Math.max((h / 2 / f) * (innerHeight / a.h), (w / 2 / (f * camera.aspect)) * (innerWidth / a.w));
  }
  function fly(pos, target, ms = 1100) {
    const p0 = camera.position.clone(), t0 = controls.target.clone(), mine = (flight = {});
    const a = new THREE.Spherical().setFromVector3(p0.clone().sub(t0)), b = new THREE.Spherical().setFromVector3(pos.clone().sub(target));
    const dth = Math.atan2(Math.sin(b.theta - a.theta), Math.cos(b.theta - a.theta));
    const free = freeArea(), o0 = { ...off }, o1 = { x: free.x + free.w / 2 - innerWidth / 2, y: free.y + free.h / 2 - innerHeight / 2 };
    return tween(ms, k => {
      if (flight !== mine) return;
      const e = easeIO(k);
      off.x = o0.x + (o1.x - o0.x) * e; off.y = o0.y + (o1.y - o0.y) * e; applyOffset();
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
    const t = v3(x, 0, z), d = fit(w * 1.06, (h * Math.cos(phi) + 3) * 1.1);
    goal = { pos: v3(0, 0, 0).setFromSphericalCoords(d, phi, th).add(t), t, d };
    return fly(goal.pos, t, look.ms(ms));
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
      el.className = t.onTap ? 'spot' : t.voice ? `voice ${t.voice}` : t.no ? 'tag no' : t.big ? 'tag big' : 'tag';
      if (t.mark) { el.classList.add('mark'); el.textContent = t.mark; }
      if (t.onTap) { el.setAttribute('aria-label', t.name); el.addEventListener('click', () => t.onTap(el)); } else el.textContent = t.text;
      tagBox.append(el);
      return { el, pos: v3(t.pos.x, t.pos.y, t.pos.z), tap: !!t.onTap, label: !t.onTap && !t.voice && !t.no };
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
  const { guide, explorer, ahead = [], ...parts } = open({ tapCards, scene, small, tween, shoot, setTags, camera, controls, canvas: renderer.domElement, flying: () => flight });
  addEventListener('keydown', e => (explorer?.on() ? explorer.key(e) : guide.key(e)));

  look.pieces(scene.children.at(-1), { parts, renderer, scene, small, game: open === openCatan ? 'catan' : 'truco' });

  function resize() {
    camera.aspect = innerWidth / innerHeight; applyOffset();
    ratio = 0; setRatio(maxRatio() * level); wake();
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
  let before = 0, odd = false;
  renderer.setAnimationLoop(now => {
    controls.dampingFactor = 1 - Math.pow(1 - DRAG, Math.min(now - before, 50) / 16.7); before = now;
    explorer?.tick();
    let moved = false, ended = false;
    for (const tw of [...tweens]) {
      if (now < tw.t0) continue;
      const k = Math.min(1, (now - tw.t0) / tw.ms);
      tw.fn(k);
      if (tw.moves) { moved = true; ended ||= k === 1; }
      if (k === 1) { tweens.delete(tw); tw.done(); }
    }
    // En el celular la sombra se rehace cuadro por medio mientras una pieza viaja; al apoyarse, siempre.
    if (moved && (ended || !small || (odd = !odd))) renderer.shadowMap.needsUpdate = true;
    if (tweens.size) wake();
    controls.update();
    // Nunca salir de la mesa.
    const t = controls.target;
    t.set(THREE.MathUtils.clamp(t.x, -48, 48), THREE.MathUtils.clamp(t.y, 0, 4), THREE.MathUtils.clamp(t.z, -40, 40));
    if (frames > 0) {
      frames--; sharp = false;
      adapt(now); setRatio(maxRatio() * level);
    } else if (!sharp && !held && now - lastDraw > (small ? 450 : 160)) {
      sharp = true;
      if (level === 1) return;
      setRatio(maxRatio());
    } else return;
    renderer.render(scene, camera);
    placeTags(); checkCenter();
  });
  // Si el teléfono descarta la memoria gráfica (pasa al cambiar de app), se vuelve a armar la mesa en el mismo paso.
  const BACK = 'volver-al-paso';
  canvas.addEventListener('webglcontextlost', () => { try { sessionStorage.setItem(BACK, guide.at()); } catch { /* sin guardado */ } });
  canvas.addEventListener('webglcontextrestored', () => location.reload());
  if (import.meta.env.DEV) window.__mesa = { renderer, scene, camera, THREE, guide, ...parts, controls, quality: () => ({ level, ratio }) };
  // Todo se sube a la placa mientras se ve la foto de carga, así nada se traba al aparecer por primera vez.
  function warm() {
    const hidden = [], culled = [];
    scene.traverse(o => {
      if (o.isLight) return;
      if (!o.visible) { hidden.push(o); o.visible = true; }
      if (!o.material) return;
      if (o.frustumCulled) { culled.push(o); o.frustumCulled = false; }
      for (const m of [o.material].flat()) for (const key in m) if (m[key]?.isTexture) renderer.initTexture(m[key]);
    });
    renderer.render(scene, camera);
    for (const o of hidden) o.visible = false;
    for (const o of culled) o.frustumCulled = true;
    renderer.shadowMap.needsUpdate = true;
  }
  look.enter({ camera, controls });
  guide.home();
  for (const tw of [...tweens]) if (tw.moves) { tweens.delete(tw); tw.fn(1); tw.done(); } // la mesa ya aparece armada
  look.zoom({ camera, tween, applyOffset });
  warm();
  renderer.render(scene, camera);
  document.body.classList.add('ready');
  let step = -1;
  try { step = +(sessionStorage.getItem(BACK) ?? -1); sessionStorage.removeItem(BACK); } catch { /* sin guardado */ }
  if (step >= 0) guide.go(step);
  // Lo que va a aparecer después se prepara de a poco, solo cuando no hay nada moviéndose.
  const prepare = setInterval(() => {
    if (!ahead.length) return clearInterval(prepare);
    if (frames > 0 || tweens.size || held) return;
    const m = ahead.shift()();
    scene.onBeforeRender();
    for (const mat of [m.material].flat()) if (mat.map) renderer.initTexture(mat.map);
  }, 90);
}
