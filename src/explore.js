// Mesa libre: tocar cualquier pieza para consultar qué es y para qué sirve.
import * as THREE from 'three';
import { describe } from './info.js';
import { portrait } from './look.js';

const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const wait = ms => new Promise(r => setTimeout(r, ms));

export function createExplorer({ set, stage, board, camera, controls, tween, shoot, canvas, flying }) {
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), box = new THREE.Box3(), panel = $('#panel');
  let selected = null, hovered = null, free = false, down = null, pointer = null, rolling = false, tapped = -1e3;
  const VIEWS = {
    mesa: () => ({ x: 0, z: 4, w: 96, h: 84, phi: 0.67, th: -0.16, m: { x: 0, z: 1, w: 43, h: 44, phi: 0.45 } }),
    arriba: () => ({ x: 0, z: 0, w: 52, h: 48, phi: 0.02, m: { x: 0, z: 0, w: 41, h: 40, phi: 0.02 } }),
    ras: () => ({ x: 0, z: 1, w: 24, h: 16, phi: 1.4, th: -0.35 }),
  };
  function view(name, ms) {
    $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === name));
    return shoot(VIEWS[name](), ms);
  }
  function pick(ev) {
    mouse.set((ev.clientX / innerWidth) * 2 - 1, -(ev.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    let o = ray.intersectObject(set.root, true).find(h => h.object.visible)?.object;
    while (o && !o.userData.info) o = o.parent;
    return o || null;
  }
  function lift(o, h) {
    if (o.userData.info.kind === 'tile') o = o.parent; // el número sube junto con su terreno
    const u = o.userData, id = (u.liftId = (u.liftId || 0) + 1);
    u.baseY ??= o.position.y;
    const from = o.position.y, to = u.baseY + h;
    tween(280, k => { if (u.liftId === id) o.position.y = from + (to - from) * (1 - Math.pow(1 - k, 4)); });
  }
  const mayLift = o => o && o.userData.info.kind !== 'dice';
  function hover(o) {
    if (o === hovered) return;
    if (mayLift(hovered) && hovered !== selected) lift(hovered, 0);
    hovered = o;
    if (mayLift(o) && o !== selected) lift(o, 0.18);
    canvas.style.cursor = o ? 'pointer' : 'grab';
  }
  function deselect() {
    if (mayLift(selected)) lift(selected, 0);
    selected = null; panel.hidden = true;
    $$('[data-piece]').forEach(b => b.setAttribute('aria-pressed', 'false'));
  }
  function select(o) {
    if (selected !== o) deselect();
    selected = o;
    if (mayLift(o)) lift(o, 0.45);
    const info = o.userData.info, [title, text] = describe(info);
    $('#panel h2').textContent = title; $('#panel p').textContent = text;
    $('#roll').hidden = info.kind !== 'dice';
    panel.hidden = false;
    $$('[data-piece]').forEach(b => b.setAttribute('aria-pressed', b.dataset.piece.split(' ').includes(info.kind)));
    $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', 'false'));
    box.setFromObject(o);
    const c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3()).length();
    const span = Math.max(12, size * (portrait() ? 1.5 : 2.2)), flat = !['town', 'city', 'road', 'robber', 'dice'].includes(info.kind);
    shoot({ x: c.x, z: c.z + (portrait() ? span * 0.2 : 0), w: span, h: span, phi: flat ? 0.62 : 0.98, th: THREE.MathUtils.clamp(controls.getAzimuthalAngle(), -0.6, 0.6) });
  }
  const onDice = () => free && selected?.userData.info.kind === 'dice';

  canvas.addEventListener('pointerdown', e => (down = { x: e.clientX, y: e.clientY }));
  canvas.addEventListener('pointerup', e => {
    if (!free || !down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7) return;
    // Un doble toque no puede llevar a cualquier lado: con la cámara en viaje no se elige nada,
    // y tocar lo mismo o la mesa vacía vuelve a la vista completa.
    if (flying() || e.timeStamp - tapped < 450) return;
    tapped = e.timeStamp;
    const o = pick(e), was = selected;
    if (o && o !== was) return select(o);
    deselect(); if (was) view('mesa');
  });
  canvas.addEventListener('pointermove', e => { pointer = free && e.pointerType === 'mouse' && !e.buttons ? e : null; });
  canvas.addEventListener('pointerleave', () => { pointer = null; hover(null); });
  $('#close').addEventListener('click', () => { deselect(); view('mesa'); });
  $$('[data-view]').forEach(b => b.addEventListener('click', () => { deselect(); view(b.dataset.view); }));
  $$('[data-piece]').forEach(b => b.addEventListener('click', () => {
    // Cada toque pasa al siguiente ejemplo; primero los que están en el tablero.
    const kinds = b.dataset.piece.split(' ');
    const list = set.picks.filter(o => o.visible && kinds.includes(o.userData.info.kind)).sort((p, q) => !!q.userData.busy - !!p.userData.busy);
    select(list[(list.indexOf(selected) + 1) % list.length]);
  }));
  $('#roll').addEventListener('click', async () => {
    if (rolling) return;
    rolling = true; $('#roll').disabled = true;
    const vals = [0, 1].map(() => 1 + Math.floor(Math.random() * 6)), sum = vals[0] + vals[1];
    await stage.roll(vals, 'side');
    const hits = board.tiles.filter(t => t.n === sum);
    if (onDice()) {
      $('#panel h2').textContent = `Salió ${sum}`;
      $('#panel p').textContent = sum === 7 ? 'Con 7 no produce nadie: se mueve el ladrón.' : `${hits.length === 1 ? 'Produce 1 terreno' : `Producen ${hits.length} terrenos`} con el número ${sum}.`;
      await wait(1300);
      if (onDice()) {
        await view('arriba'); stage.raise(hits);
        await wait(1800);
        if (free) stage.raise();
      }
    }
    rolling = false; $('#roll').disabled = false;
  });

  return {
    view, on: () => free,
    enable(on) { deselect(); hover(null); free = on; },
    tick() { if (pointer && !flying()) { hover(pick(pointer)); pointer = null; } },
    reframe() { if (!selected) view('mesa', 1); },
    key(e) { if (e.key === 'Escape' && !panel.hidden) { deselect(); view('mesa'); } },
  };
}
