import '@fontsource-variable/bricolage-grotesque';
import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildBoard } from './logic.js';
import { createSet } from './pieces.js';
import { createStage } from './stage.js';
import { buildTutorial } from './tutorial.js';
import { createGuide } from './guide.js';
import { createExplorer } from './explore.js';
import { FONT, canvasTex, tableTex } from './textures.js';

const $ = s => document.querySelector(s);
const small = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

start().catch(err => {
  console.error(err);
  $('#loading').textContent = 'No se pudo mostrar la mesa. Probá con otro navegador o activá la aceleración gráfica.';
});

async function start() {
  await Promise.all([650, 750, 800].map(w => document.fonts.load(`${w} 40px ${FONT}`, 'Aá8')));
  const renderer = new THREE.WebGLRenderer({ canvas: $('#scene'), antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  // Fondo de estudio: más claro a la altura de la mesa.
  scene.background = canvasTex(16, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#174a47'); g.addColorStop(0.42, '#3f8f86'); g.addColorStop(1, '#174a47');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.48;

  // Una ventana a la izquierda; el ambiente rellena las sombras.
  const key = new THREE.DirectionalLight('#fff0d8', 3.1);
  key.position.set(-46, 62, -30);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(small ? 1536 : 2048);
  Object.assign(key.shadow.camera, { left: -66, right: 66, top: 58, bottom: -58, near: 10, far: 180 });
  key.shadow.radius = 4; key.shadow.normalBias = 0.05; key.shadow.bias = -0.0003;
  scene.add(key);

  const wood = tableTex(small ? 1024 : 2048);
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping;
  const table = new THREE.Mesh(new RoundedBoxGeometry(112, 4, 92, 4, 1.4), new THREE.MeshLambertMaterial({ map: wood }));
  table.position.y = -2; table.receiveShadow = true;
  scene.add(table);

  const board = buildBoard(2026);
  const set = createSet(board, { small });
  scene.add(set.root);

  const camera = new THREE.PerspectiveCamera(32, 1, 1, 500);
  const controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, { enableDamping: !still, dampingFactor: 0.07, minDistance: 11, maxDistance: 230, maxPolarAngle: 1.45, zoomToCursor: true, rotateSpeed: 0.7 });
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

  // Nitidez adaptable: si el equipo no llega, baja mientras hay movimiento
  // y vuelve al máximo apenas la imagen queda quieta.
  const maxRatio = () => Math.min(devicePixelRatio, small ? 2 : 1.5);
  let level = 0.8, ratio = 0, lastDraw = 0, slow = 0, fast = 0, sharp = false;
  function setRatio(r) {
    if (Math.abs(r - ratio) < 0.01) return;
    ratio = r; renderer.setPixelRatio(r); renderer.setSize(innerWidth, innerHeight, false);
  }
  function adapt(now) {
    const dt = now - lastDraw;
    lastDraw = now;
    if (dt > 250) return; // recién arranca el movimiento
    if (dt > 24) { slow++; fast = 0; } else { fast++; slow = Math.max(0, slow - 0.5); }
    if (slow >= 3 && level > 0.5) { level = Math.max(0.5, level * 0.75); slow = fast = 0; }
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
  const stage = createStage({ set, tween });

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
  controls.addEventListener('start', () => (flight = null));
  // Encuadre: centro, ancho y alto en cm de mesa, e inclinación.
  function shoot({ x, z, w, h, phi = 0.5, th = 0 }, ms) {
    const t = v3(x, 0, z), d = fit(w * 1.06, (h * Math.cos(phi) + 3) * 1.1);
    return fly(v3(0, 0, 0).setFromSphericalCoords(d, phi, th).add(t), t, ms);
  }

  // Carteles y puntos para tocar: son HTML ubicado sobre la mesa, nítido y accesible.
  const tagBox = $('#tags'), proj = v3(0, 0, 0);
  let tags = [];
  function setTags(list) {
    tagBox.replaceChildren();
    tags = list.map(t => {
      const el = document.createElement(t.onTap ? 'button' : 'span');
      el.className = t.onTap ? 'spot' : t.no ? 'tag no' : t.big ? 'tag big' : 'tag';
      if (t.onTap) { el.setAttribute('aria-label', t.name); el.addEventListener('click', () => t.onTap(el)); } else el.textContent = t.text;
      tagBox.append(el);
      return { el, pos: v3(t.pos.x, t.pos.y, t.pos.z) };
    });
    placeTags(); wake();
  }
  function placeTags() {
    for (const t of tags) {
      proj.copy(t.pos).project(camera);
      t.el.style.translate = `${((proj.x + 1) / 2) * innerWidth}px ${((1 - proj.y) / 2) * innerHeight}px`;
    }
  }

  // Dos modos: tutorial y mesa libre.
  const tutorial = buildTutorial(board);
  const explorer = createExplorer({ set, stage, board, camera, controls, tween, shoot, canvas: renderer.domElement, flying: () => flight });
  function setFree(on) {
    explorer.enable(on);
    document.body.classList.toggle('free', on);
    if (on) { setTags([]); stage.raise(); stage.apply(tutorial.showcase()); explorer.view('mesa'); }
  }
  const guide = createGuide({ tutorial, stage, shoot, setTags, setFree });
  $('#learn').addEventListener('click', () => guide.home());
  addEventListener('keydown', e => (explorer.on() ? explorer.key(e) : guide.key(e)));

  function resize() {
    camera.aspect = innerWidth / innerHeight; applyOffset();
    ratio = 0; setRatio(maxRatio() * level); wake();
  }
  let size = [innerWidth, innerHeight];
  addEventListener('resize', () => {
    resize();
    // La barra del navegador en el celular cambia apenas el alto: eso no reencuadra.
    if (innerWidth === size[0] && Math.abs(innerHeight - size[1]) < 90) return;
    size = [innerWidth, innerHeight];
    explorer.on() ? explorer.reframe() : guide.reframe();
  });
  resize();
  controls.target.set(0, 0, 4);
  camera.position.set(-30, 130, 90);
  controls.update();

  renderer.shadowMap.needsUpdate = true;
  renderer.setAnimationLoop(now => {
    explorer.tick();
    for (const tw of [...tweens]) {
      if (now < tw.t0) continue;
      const k = Math.min(1, (now - tw.t0) / tw.ms);
      tw.fn(k);
      if (tw.moves) renderer.shadowMap.needsUpdate = true;
      if (k === 1) { tweens.delete(tw); tw.done(); }
    }
    if (tweens.size) wake();
    controls.update();
    // Nunca salir de la mesa.
    const t = controls.target;
    t.set(THREE.MathUtils.clamp(t.x, -48, 48), THREE.MathUtils.clamp(t.y, 0, 4), THREE.MathUtils.clamp(t.z, -40, 40));
    if (frames > 0) {
      frames--; sharp = false;
      adapt(now); setRatio(maxRatio() * level);
    } else if (!sharp && now - lastDraw > 160) {
      sharp = true;
      if (level === 1) return;
      setRatio(maxRatio());
    } else return;
    renderer.render(scene, camera);
    placeTags();
  });
  if (import.meta.env.DEV) window.__mesa = { renderer, scene, camera, set, THREE, guide, tutorial, quality: () => ({ level, ratio }) };
  document.body.classList.add('ready');
  guide.home();
}
