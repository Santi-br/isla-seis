// La mesa como estado: se describe qué hay en juego y las piezas viajan solas
// desde su reserva hasta su lugar (y vuelven). Por eso se puede ir y venir entre pasos.
import * as THREE from 'three';
import { TOP, dieQuaternion } from './pieces.js';

const ORDER = ['madera', 'arcilla', 'lana', 'trigo', 'mineral', 'dev'];
const TOKEN_TOP = 0.21; // de la cara del tablero a la cara de la ficha
const ease = t => 1 - Math.pow(1 - t, 3);

export function createStage({ set, tween }) {
  const onBoard = new Map(), hand = [];
  let shown = [], raised = [];

  // Mueve algo en arco. Un movimiento nuevo cancela al anterior.
  function move(o, to, { ms = 620, delay = 0, arc = 3.2, hide = false, quat = null } = {}) {
    const u = o.userData, id = (u.moveId = (u.moveId || 0) + 1);
    u.liftId = (u.liftId || 0) + 1; u.baseY = to.y;
    const p = o.position.clone(), r0 = o.rotation.y, far = Math.hypot(to.x - p.x, to.z - p.z);
    if (far < 0.02 && Math.abs(to.y - p.y) < 0.02 && !quat) { o.rotation.y = to.ry; if (hide) o.visible = false; return Promise.resolve(); }
    const turn = Math.atan2(Math.sin(to.ry - r0), Math.cos(to.ry - r0)), h = Math.min(arc, 0.5 + far * 0.25);
    return tween(ms, k => {
      if (u.moveId !== id) return;
      const e = ease(k);
      o.position.set(p.x + (to.x - p.x) * e, p.y + (to.y - p.y) * e + Math.sin(e * Math.PI) * h, p.z + (to.z - p.z) * e);
      if (!quat) o.rotation.y = r0 + turn * e;
      if (k === 1 && hide) o.visible = false;
    }, delay);
  }
  const jig = key => { let h = 7; for (const c of key) h = (h * 31 + c.charCodeAt(0)) | 0; return ((h & 255) / 255 - 0.5); };

  function setPieces(state) {
    const want = new Map();
    for (const [player, v, city] of state.builds) {
      const kind = city ? 'city' : 'town', key = `${kind}${player}:${v.key}`;
      want.set(key, { player, kind, to: { x: v.x, y: TOP, z: v.z, ry: jig(key) * 0.7 } });
    }
    for (const [player, e] of state.roads) {
      const key = `road${player}:${e.a.key}|${e.b.key}`;
      want.set(key, { player, kind: 'road', to: { x: (e.a.x + e.b.x) / 2, y: TOP + 0.26, z: (e.a.z + e.b.z) / 2, ry: -Math.atan2(e.b.z - e.a.z, e.b.x - e.a.x) + jig(key) * 0.05 } });
    }
    for (const [key, m] of onBoard) if (!want.has(key)) { move(m, m.userData.home); m.userData.busy = false; onBoard.delete(key); }
    let i = 0;
    for (const [key, w] of want) {
      if (onBoard.has(key)) continue;
      const m = set.pool[w.player][w.kind].findLast(m => !m.userData.busy);
      if (!m) continue;
      m.userData.busy = true; onBoard.set(key, m);
      move(m, w.to, { delay: i++ * 90 });
    }
  }

  function setHand(list, from) {
    const need = {};
    for (const r of list) need[r] = (need[r] || 0) + 1;
    let i = 0;
    for (const c of [...hand]) {
      if (need[c.res] > 0) { need[c.res]--; continue; }
      hand.splice(hand.indexOf(c), 1); c.mesh.userData.busy = false;
      move(c.mesh, c.mesh.userData.home, { hide: true, delay: i++ * 90, ms: 700, arc: 6 });
    }
    const fresh = new Set();
    for (const res of ORDER) for (let n = need[res] || 0; n > 0; n--) {
      const mesh = set.cards[res].find(m => !m.userData.busy);
      if (!mesh) continue;
      const src = from?.[res] || mesh.userData.home;
      mesh.userData.busy = true; mesh.visible = true;
      mesh.userData.moveId = (mesh.userData.moveId || 0) + 1;
      mesh.position.set(src.x, Math.max(src.y ?? 0, 0.6), src.z);
      const c = { res, mesh };
      hand.push(c); fresh.add(c);
    }
    hand.sort((a, b) => ORDER.indexOf(a.res) - ORDER.indexOf(b.res));
    let k = 0;
    hand.forEach((c, i) => {
      const a = (i - (hand.length - 1) / 2) * Math.min(0.13, 0.8 / hand.length);
      move(c.mesh, { x: Math.sin(a) * 26, y: 0.02 + i * 0.058, z: 59.5 - Math.cos(a) * 26, ry: -a }, fresh.has(c) ? { ms: 850, delay: k++ * 170, arc: 7 } : { ms: 400, arc: 0.6 });
    });
  }

  function setShown(kinds) {
    const next = [], n = kinds.length;
    kinds.forEach((kind, i) => {
      const mesh = set.devs[kind].find(m => !next.includes(m));
      next.push(mesh); mesh.visible = true;
      move(mesh, { x: (i - (n - 1) / 2) * 6.1, y: 0.03, z: 33.5, ry: 0 }, { delay: i * 110, ms: 750, arc: 6 });
    });
    for (const m of shown) if (!next.includes(m)) move(m, m.userData.home, { hide: true, arc: 5 });
    shown = next;
  }

  const die = i => ({ center: { x: -1.6 + i * 3.2, z: 25.5 }, side: { x: 38.6 + i * 3, z: 12.5 + i } });
  function setDice({ at, vals }) {
    set.dice.forEach((d, i) => {
      const p = die(i)[at];
      if (d.userData.at !== at) { d.userData.at = at; move(d, { ...p, y: 0.85, ry: 0 }, { quat: true }); }
      d.quaternion.copy(dieQuaternion(vals[i], 0.35 + i * 0.6));
    });
  }
  function roll(vals, at, { ms = 1050, src } = {}) {
    return Promise.all(set.dice.map((d, i) => {
      const u = d.userData, id = (u.moveId = (u.moveId || 0) + 1), p1 = die(i)[at];
      const p0 = src ? { x: src.x + i * 2.5, z: src.z } : at === 'center' ? { x: -13 + i * 2.5, z: 29 } : { x: d.position.x, z: d.position.z };
      u.at = at;
      const q = dieQuaternion(vals[i], 0.35 + i * 0.6), spin = new THREE.Quaternion();
      const axis = new THREE.Vector3(0.7 + Math.random() * 0.4, Math.random() * 0.3, -0.6 + Math.random() * 0.4).normalize();
      return tween(ms, k => {
        if (u.moveId !== id) return;
        const e = 1 - Math.pow(1 - k, 2.4), hop = Math.abs(Math.sin(Math.pow(k, 0.75) * Math.PI * 2.5)) * Math.pow(1 - k, 1.4) * 6;
        d.position.set(p0.x + (p1.x - p0.x) * e, 0.85 + hop + Math.sin(Math.min(1, (1 - e) * 1.2) * Math.PI) * 0.4, p0.z + (p1.z - p0.z) * e);
        d.quaternion.copy(spin.setFromAxisAngle(axis, (1 - e) * 14)).multiply(q);
        if (k === 1) d.quaternion.copy(q);
      }, i * 70);
    }));
  }

  // Números que "se encienden": suben y crecen mientras hablan de ellos.
  function raise(tiles = []) {
    const next = set.tiles.filter(g => tiles.includes(g.userData.tile) && g.children[1]).map(g => g.children[1]);
    for (const [list, on] of [[raised.filter(t => !next.includes(t)), 0], [next.filter(t => !raised.includes(t)), 1]])
      for (const t of list) {
        const u = t.userData, id = (u.moveId = (u.moveId || 0) + 1), y0 = t.position.y, s0 = t.scale.x;
        tween(420, k => { if (u.moveId === id) { const e = ease(k); t.position.y = y0 + (TOP + 0.11 + on * 1.5 - y0) * e; t.scale.setScalar(s0 + (1 + on * 0.55 - s0) * e); } });
      }
    raised = next;
  }

  function apply(state, { from } = {}) {
    setPieces(state); setHand(state.hand, from); setShown(state.shown); setDice(state.dice);
    const t = state.robber;
    // Parado sobre la ficha del número, como en la mesa: así se ve qué número bloquea.
    move(set.robber, { x: t.x, y: TOP + (t.n ? TOKEN_TOP : 0), z: t.z, ry: 0 }, { arc: 6, ms: 800 });
    for (const [which, m] of Object.entries(set.awards)) move(m, state.awards[which] ? { x: which === 'road' ? -11 : 11, y: 0, z: 27.2, ry: 0 } : m.userData.home, { arc: 5, ms: 800 });
  }
  // Dónde está cada carta de la mano, alternando altura para que los puntos no se pisen.
  const handSpots = () => hand.map((c, i) => {
    const a = (i - (hand.length - 1) / 2) * Math.min(0.13, 0.8 / hand.length), r = 26 + (i % 2 ? -1.8 : 1.8);
    return { res: c.res, pos: { x: Math.sin(a) * r, y: 0.5, z: 59.5 - Math.cos(a) * r } };
  });
  // Festejo: las casas y ciudades de la persona saltan una tras otra.
  function cheer() {
    let i = 0;
    for (const [key, m] of onBoard) if (/^(town|city)0/.test(key)) {
      const id = m.userData.moveId;
      tween(1500, k => { if (m.userData.moveId === id) m.position.y = TOP + Math.abs(Math.sin(k * Math.PI * 3)) * (1 - k) * 4.5; }, i++ * 140);
    }
  }
  return { apply, roll, raise, move, handSpots, cheer };
}
