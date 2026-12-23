// Cartas, fósforos y mazo en 3D, y cómo viajan según el estado de la mesa.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { art } from '../art.js';
import { matte } from '../matte.js';

const CW = 5.6, CH = CW * (640 / 416), ease = t => 1 - Math.pow(1 - t, 3);
export const LANE = [-6.6, 0, 6.6];
// Mientras nadie tiró, las dos manos están más cerca del centro: se ven más grandes y el canto entra en el medio.
// Con solo (cuando se cuenta el envido) se separan, para mirar únicamente la tuya.
export const HANDS = { near: 8, far: 15.8 };
export const SCORE = { x: -29, z: [6.2, -6.2] };

export function createTable({ tween, wake, shades }) {
  const root = new THREE.Group(), cards = new Map(), backMat = printed('dorso');
  const edge = matte({ color: '#e4dcc6' });
  // Si el dibujo todavía está bajando, la carta muestra el dorso, y la cara aparece apenas llega: en blanco parecía un error.
  function printed(id, meanwhile) {
    const map = art(`truco-${id}`), m = matte({ color: '#f3ead6' });
    map.repeat.set(1 / CW, 1 / CH); map.offset.set(0.5, 0.5);
    const dress = () => { m.map = map; m.needsUpdate = true; wake(); };
    if (map.userData.done) dress(); else { m.map = meanwhile || null; map.userData.ready.then(dress, () => {}); }
    return m;
  }

  // Una carta: cara, dorso y canto.
  const outline = new THREE.Shape(), r = 0.36, w = CW / 2, h = CH / 2;
  outline.moveTo(w, h - r); outline.absarc(w - r, h - r, r, 0, Math.PI / 2); outline.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI); outline.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5); outline.absarc(w - r, -h + r, r, Math.PI * 1.5, Math.PI * 2);
  const flat = new THREE.ShapeGeometry(outline, 6), T = 0.05;
  const top = flat.toNonIndexed().rotateX(-Math.PI / 2).translate(0, T / 2 + 0.004, 0);
  const under = flat.toNonIndexed().rotateX(-Math.PI / 2).rotateZ(Math.PI).translate(0, -T / 2 - 0.004, 0);
  const solid = new THREE.ExtrudeGeometry(outline, { depth: T, bevelEnabled: false, curveSegments: 6 }).rotateX(-Math.PI / 2).translate(0, -T / 2, 0);
  // Solo el canto: las tapas quedaban a un pelo de la cara y, de lejos, se mezclaban con el dibujo.
  const rim = solid.groups[1], side = new THREE.BufferGeometry();
  for (const k of ['position', 'normal', 'uv']) { const at = solid.attributes[k]; side.setAttribute(k, new THREE.BufferAttribute(at.array.slice(rim.start * at.itemSize, (rim.start + rim.count) * at.itemSize), at.itemSize)); }
  const geo = mergeGeometries([top, under, side], true);

  const DECK = { x: 24, z: 0, ry: 0.12 };
  const back = { x: DECK.x, y: 1.2, z: DECK.z, rx: 0, ry: DECK.ry, rz: Math.PI };
  function mesh(id) {
    if (cards.has(id)) return cards.get(id);
    const m = new THREE.Mesh(geo, [id[0] === '?' ? backMat : printed(id, backMat.map), backMat, edge]);
    m.castShadow = m.receiveShadow = true; m.rotation.order = 'YXZ'; m.visible = false;
    m.userData.cur = { ...back }; put(m, back);
    root.add(m); cards.set(id, m);
    return m;
  }
  function put(m, p) { m.position.set(p.x, p.y, p.z); m.rotation.set(p.rx, p.ry, p.rz); m.userData.cur = p; }
  const KEYS = ['x', 'y', 'z', 'rx', 'ry', 'rz'];
  function move(m, to, { ms = 620, delay = 0, arc = 4, hide } = {}) {
    const u = m.userData, id = (u.moveId = (u.moveId || 0) + 1), a = { ...u.cur };
    const far = Math.hypot(to.x - a.x, to.z - a.z), flip = Math.abs(to.rz - a.rz) > 1;
    if (KEYS.every(k => Math.abs(a[k] - to[k]) < 0.004)) { if (hide) m.visible = false; shades.drop(m); return; }
    const up = flip ? Math.max(3.4, arc) : Math.min(arc, 0.3 + far * 0.2);
    // En el aire lleva una mancha suave; la sombra de verdad se rehace al apoyarse (shade.js).
    shades.lift(m);
    tween(ms, k => {
      if (u.moveId !== id) return;
      const e = ease(k), p = {};
      for (const q of KEYS) p[q] = a[q] + (to[q] - a[q]) * e;
      p.y += Math.sin(e * Math.PI) * up;
      put(m, p);
      if (k === 1) { if (hide) m.visible = false; shades.drop(m); }
    }, delay, 'light');
  }

  // Mazo: un bloque con una carta encima.
  const block = new THREE.Mesh(new THREE.ExtrudeGeometry(outline, { depth: 1.1, bevelEnabled: false, curveSegments: 6 }).rotateX(-Math.PI / 2), edge);
  const lid = new THREE.Mesh(geo, [backMat, backMat, edge]);
  lid.position.y = 1.13; lid.rotation.z = Math.PI;
  const deck = new THREE.Group(); deck.add(block, lid);
  deck.position.set(DECK.x, 0, DECK.z); deck.rotation.y = DECK.ry;
  deck.traverse(o => (o.castShadow = o.receiveShadow = true));
  root.add(deck);

  // Fósforos: cuatro forman un cuadrado y el quinto lo cruza. Tres cuadrados por renglón: 15 puntos.
  const tint = (g, c) => { const col = new THREE.Color(c), n = g.attributes.position.count; g.setAttribute('color', new THREE.BufferAttribute(new Float32Array([...Array(n)].flatMap(() => [col.r, col.g, col.b])), 3)); return g; };
  const LEN = 3.1;
  const stick = mergeGeometries([tint(new THREE.BoxGeometry(LEN, 0.2, 0.2), '#e9c78e'), tint(new THREE.SphereGeometry(0.24, 12, 8).scale(1.45, 1, 1).translate(LEN / 2, 0, 0), '#b92d20')]);
  const matchMat = matte({ vertexColors: true });
  const matches = [0, 1].map(p => [...Array(30)].map((_, i) => {
    const sq = Math.floor(i / 5), k = i % 5, half = LEN / 2 + 0.12;
    const cx = SCORE.x + ((sq % 3) - 1) * 4.5, cz = SCORE.z[p] + (sq < 3 ? -2.5 : 2.5), wob = ((i * 37) % 11) / 11 - 0.5;
    const [dx, dz, ry] = [[-half, 0, Math.PI / 2], [0, -half, 0], [half, 0, -Math.PI / 2], [0, half, Math.PI], [0, 0, Math.PI / 4]][k];
    const m = new THREE.Mesh(stick, matchMat);
    m.castShadow = m.receiveShadow = true; m.visible = false; m.rotation.order = 'YXZ';
    m.userData.to = { x: cx + dx + wob * 0.12, y: k === 4 ? 0.33 : 0.1, z: cz + dz, rx: 0, ry: ry + wob * 0.07, rz: 0 };
    m.userData.off = { x: SCORE.x - 11, y: 0.2, z: SCORE.z[p], rx: 0, ry: ry + 1, rz: 0 };
    put(m, m.userData.off); root.add(m);
    return m;
  }));

  let raised = [];
  const raise = (ids = []) => { raised = ids; };
  function apply(state) {
    const want = new Map(), jig = id => (((id.charCodeAt(0) * 31 + id.charCodeAt(id.length - 1) * 7) % 13) / 13 - 0.5) * 0.09;
    const fan = (ids, at) => ids.forEach((id, i) => want.set(id, at(i - (ids.length - 1) / 2)));
    // La del rival va escalonada: con menos separación, las cartas inclinadas se atraviesan donde se pisan.
    // Tu mano, apenas inclinada hacia vos; la del rival, de espaldas.
    const z = !state.played.length && state.rival.length && !state.solo ? HANDS.near : HANDS.far;
    fan(state.mine, k => ({ x: k * 5.95, y: 1.75, z: z + Math.abs(k) * 0.35, rx: 0.36, ry: -k * 0.07, rz: 0 }));
    fan(state.rival, k => (state.open ? { x: k * 5.95, y: 0.05, z: 0.4 - z, rx: 0, ry: 0, rz: 0 } : { x: k * 4.4, y: 1.8 + k * 0.2, z: 0.4 - z, rx: 0.36, ry: k * 0.1, rz: Math.PI }));
    state.played.forEach(([who, id, lane]) => want.set(id, { x: LANE[lane] + (who ? 0.5 : -0.2), y: 0.04, z: who ? -4.7 : 4.7, rx: 0, ry: jig(id), rz: 0 }));
    for (const { id, x, z, down, lift = 0 } of state.spread) want.set(id, { x, y: 0.04 + lift * 0.07, z, rx: 0, ry: down ? jig(id) * 2 : 0, rz: down ? Math.PI : 0 });
    for (const id of raised) if (want.has(id)) want.get(id).y += 1.5;

    let k = 0;
    for (const [id, to] of want) {
      const m = mesh(id), fresh = !m.userData.on;
      m.userData.on = true; m.visible = true;
      move(m, to, fresh ? { ms: 720, delay: k++ * 110, arc: 6 } : { ms: 560 });
    }
    for (const [id, m] of cards) if (!want.has(id) && m.userData.on) { m.userData.on = false; move(m, back, { hide: true, ms: 480 }); }
    matches.forEach((list, p) => {
      let n = 0;
      list.forEach((m, i) => {
        const on = i < state.score[p];
        if (on === !!m.userData.on) return;
        m.userData.on = on;
        if (on) { m.visible = true; move(m, m.userData.to, { delay: n++ * 60, arc: 3 }); } else move(m, m.userData.off, { hide: true, ms: 400 });
      });
    });
  }
  function cheer() {
    let i = 0;
    for (const m of cards.values()) if (m.userData.on) {
      const u = m.userData, id = u.moveId, y = u.cur.y;
      shades.lift(m);
      tween(1500, k => { if (k === 1 && u.moveId === id) shades.drop(m); if (u.moveId === id) m.position.y = y + Math.abs(Math.sin(k * Math.PI * 3)) * (1 - k) * 4; }, i++ * 90, 'light');
    }
  }
  return { root, stage: { mesh, apply, raise, cheer, roll: async () => {} } };
}
