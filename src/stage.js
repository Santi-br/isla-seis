// La mesa como estado: se describe qué hay en juego y las piezas viajan solas
// desde su reserva hasta su lugar (y vuelven). Por eso se puede ir y venir entre pasos.
import * as THREE from 'three';
import { TOP, dieQuaternion } from './pieces.js';

const ORDER = ['madera', 'arcilla', 'lana', 'trigo', 'mineral', 'dev'];
const TOKEN_TOP = 0.21; // de la cara del tablero a la cara de la ficha
const ease = t => 1 - Math.pow(1 - t, 3);

// Dónde va cada cosa. En el celular todo queda pegado al tablero, así la cámara puede acercarse.
export const PLACES = {
  wide: { hand: 59.5, dice: { x: -1.8, z: 25.2, gap: 3.6, dz: 0 }, diceShot: { x: 0, z: 25.4, w: 25, h: 12, phi: 0.42 }, road: { x: -11.9, z: 27.2 }, roadShow: { x: -11.9, z: 27.2 }, army: { x: 11.9, z: 27.2 }, armyShow: { x: 11.9, z: 27.2 } },
  small: { hand: 53.5, dice: { x: 13.7, z: 21.6, gap: 2.4, dz: -2.6 }, diceShot: { x: 14.6, z: 20.4, w: 15, h: 12, phi: 0.38, m: { x: 14.6, z: 20.4, w: 15, h: 12, phi: 0.38 } }, road: { x: -18.8, z: 18.6 }, roadShow: { x: 0, z: 26.6 }, army: { x: 18.8, z: -18.6 }, armyShow: { x: 0, z: 36.4 } },
};
// Cartas mostradas: en fila; en el celular, de a tres por renglón.
export const shownSpot = (i, n, small) => {
  if (!small) return { x: (i - (n - 1) / 2) * 6.1, z: 33.5 };
  const row = Math.floor(i / 3), wide = Math.min(3, n - row * 3);
  return { x: ((i % 3) - (wide - 1) / 2) * 6.1, z: 27.5 + row * 8.8 };
};

export function createStage({ set, tween, shades, small }) {
  const place = PLACES[small ? 'small' : 'wide'];
  const onBoard = new Map(), hand = [];
  let shown = [], raised = [];

  // Mueve algo en arco. Un movimiento nuevo cancela al anterior.
  function move(o, to, { ms = 620, delay = 0, arc = 3.2, hide = false, quat = null } = {}) {
    const u = o.userData, id = (u.moveId = (u.moveId || 0) + 1);
    u.liftId = (u.liftId || 0) + 1; u.baseY = to.y;
    const p = o.position.clone(), r0 = o.rotation.y, far = Math.hypot(to.x - p.x, to.z - p.z);
    if (far < 0.02 && Math.abs(to.y - p.y) < 0.02 && !quat) { o.rotation.y = to.ry; if (hide) o.visible = false; shades.drop(o); return Promise.resolve(); }
    shades.lift(o);
    const turn = Math.atan2(Math.sin(to.ry - r0), Math.cos(to.ry - r0)), h = Math.min(arc, 0.5 + far * 0.25);
    return tween(ms, k => {
      if (u.moveId !== id) return;
      const e = ease(k);
      o.position.set(p.x + (to.x - p.x) * e, p.y + (to.y - p.y) * e + Math.sin(e * Math.PI) * h, p.z + (to.z - p.z) * e);
      if (!quat) o.rotation.y = r0 + turn * e;
      if (k === 1) { if (hide) o.visible = false; shades.drop(o); }
    }, delay, 'light');
  }
  // Una carta entra a la mano (o sale) deslizándose desde el lado de quien la tiene, a su altura final.
  // Antes bajaba en arco y atravesaba a las vecinas: se veía como un parpadeo del dibujo.
  function slip(o, inHand, away, { ms = 900, delay = 0, out = false } = {}) {
    const u = o.userData, id = (u.moveId = (u.moveId || 0) + 1);
    u.liftId = (u.liftId || 0) + 1; u.baseY = (out ? away : inHand).y;
    const via = { x: inHand.x - Math.sin(-inHand.ry) * 20, z: inHand.z + Math.cos(inHand.ry) * 20 };
    shades.lift(o);
    return tween(ms, k => {
      if (u.moveId !== id) return;
      const e = out ? 1 - (k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2) : 1 - (1 - k) ** 2.4, v = 1 - e, up = Math.min(1, e / 0.7);
      o.position.set(v * v * away.x + 2 * e * v * via.x + e * e * inHand.x, away.y + (inHand.y - away.y) * up + Math.sin(up * Math.PI) * 6, v * v * away.z + 2 * e * v * via.z + e * e * inHand.z);
      o.rotation.y = away.ry + (inHand.ry - away.ry) * up;
      if (k === 1) { if (out) o.visible = false; shades.drop(o); }
    }, delay, 'light');
  }
  // Las que ya están en la mano se corren sin levantarse; primero hacen lugar o esperan a que la otra salga.
  function slide(o, to) {
    const u = o.userData, id = (u.moveId = (u.moveId || 0) + 1), p = o.position.clone(), r0 = o.rotation.y, down = to.y < p.y;
    u.liftId = (u.liftId || 0) + 1; u.baseY = to.y;
    if (Math.hypot(to.x - p.x, to.z - p.z) < 0.02 && Math.abs(to.y - p.y) < 0.002) { o.rotation.y = to.ry; shades.drop(o); return; }
    shades.lift(o);
    tween(850, k => {
      if (u.moveId !== id) return;
      const e = ease(Math.min(1, k / 0.6)), h = down ? Math.max(0, (k - 0.6) / 0.4) : Math.min(1, k / 0.25);
      o.position.set(p.x + (to.x - p.x) * e, p.y + (to.y - p.y) * h, p.z + (to.z - p.z) * e);
      o.rotation.y = r0 + (to.ry - r0) * e;
      if (k === 1) shades.drop(o);
    }, 0, 'light');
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
      slip(c.mesh, { x: c.mesh.position.x, y: c.mesh.position.y, z: c.mesh.position.z, ry: c.mesh.rotation.y }, c.mesh.userData.home, { out: true, delay: i++ * 90 });
    }
    const fresh = new Set();
    for (const res of ORDER) for (let n = need[res] || 0; n > 0; n--) {
      const mesh = set.cards[res].find(m => !m.userData.busy);
      if (!mesh) continue;
      const src = from?.[res] || mesh.userData.home;
      mesh.userData.busy = true; mesh.visible = true;
      mesh.userData.moveId = (mesh.userData.moveId || 0) + 1;
      mesh.position.set(src.x, Math.max(src.y ?? 0, 0.6), src.z);
      const c = { res, mesh, away: { x: src.x, y: mesh.position.y, z: src.z, ry: 0 } };
      hand.push(c); fresh.add(c);
    }
    hand.sort((a, b) => ORDER.indexOf(a.res) - ORDER.indexOf(b.res));
    let k = 0;
    hand.forEach((c, i) => {
      const a = (i - (hand.length - 1) / 2) * Math.min(0.13, 0.8 / hand.length);
      const to = { x: Math.sin(a) * 26, y: 0.02 + i * 0.058, z: place.hand - Math.cos(a) * 26, ry: -a };
      fresh.has(c) ? slip(c.mesh, to, c.away, { delay: k++ * 170 }) : slide(c.mesh, to);
    });
  }

  function setShown(kinds) {
    const next = [], n = kinds.length;
    kinds.forEach((kind, i) => {
      const mesh = set.devs[kind].find(m => !next.includes(m));
      next.push(mesh); mesh.visible = true;
      move(mesh, { ...shownSpot(i, n, small), y: 0.03, ry: 0 }, { delay: i * 110, ms: 750, arc: 6 });
    });
    for (const m of shown) if (!next.includes(m)) move(m, m.userData.home, { hide: true, arc: 5 });
    shown = next;
  }

  const die = i => ({ center: { x: place.dice.x + i * place.dice.gap, z: place.dice.z + i * place.dice.dz }, side: { x: 38.6 + i * 3.4, z: 12.5 + i } });
  const REST = 0.85 * set.dice[0].scale.x; // apoyado justo sobre la mesa
  function setDice({ at, vals }) {
    set.dice.forEach((d, i) => {
      const p = die(i)[at];
      if (d.userData.at !== at) { d.userData.at = at; move(d, { ...p, y: REST, ry: 0 }, { quat: true }); }
      d.quaternion.copy(dieQuaternion(vals[i], 0.35 + i * 0.6));
    });
  }
  // El tiro entra desde el lado de quien tira, siempre dentro de lo que muestra la cámara (diceShot).
  function roll(vals, at, { ms = 1250, src } = {}) {
    const mid = { x: (die(0)[at].x + die(1)[at].x) / 2, z: (die(0)[at].z + die(1)[at].z) / 2 }, from = src || { x: mid.x - 6, z: mid.z + 9 };
    const away = Math.hypot(from.x - mid.x, from.z - mid.z) || 1, dx = (from.x - mid.x) / away, dz = (from.z - mid.z) / away;
    return Promise.all(set.dice.map((d, i) => {
      const u = d.userData, id = (u.moveId = (u.moveId || 0) + 1), p1 = die(i)[at];
      const p0 = { x: p1.x + dx * 9, z: p1.z + dz * 9 };
      u.at = at; shades.lift(d);
      const q = dieQuaternion(vals[i], 0.35 + i * 0.6), spin = new THREE.Quaternion();
      const axis = new THREE.Vector3(0.7 + Math.random() * 0.4, Math.random() * 0.3, -0.6 + Math.random() * 0.4).normalize();
      return tween(ms, k => {
        if (u.moveId !== id) return;
        const e = 1 - Math.pow(1 - k, 2.4), hop = Math.abs(Math.sin(Math.pow(k, 0.75) * Math.PI * 2.5)) * Math.pow(1 - k, 1.4) * 6;
        d.position.set(p0.x + (p1.x - p0.x) * e, REST + hop + (1 - e) * 2.5 + Math.sin(Math.min(1, (1 - e) * 1.2) * Math.PI) * 0.6, p0.z + (p1.z - p0.z) * e);
        d.quaternion.copy(spin.setFromAxisAngle(axis, (1 - e) * 14)).multiply(q);
        if (k === 1) { d.quaternion.copy(q); shades.drop(d); }
      }, i * 70, 'light');
    }));
  }

  // Números que "se encienden": suben y crecen mientras hablan de ellos.
  function raise(tiles = []) {
    const next = set.tiles.filter(g => tiles.includes(g.userData.tile) && g.children[1]).map(g => g.children[1]);
    for (const [list, on] of [[raised.filter(t => !next.includes(t)), 0], [next.filter(t => !raised.includes(t)), 1]])
      for (const t of list) {
        const u = t.userData, id = (u.moveId = (u.moveId || 0) + 1), y0 = t.position.y, s0 = t.scale.x, size = set.tokenScale * (1 + on * (small ? 0.35 : 0.55));
        shades.lift(t);
        tween(420, k => { if (u.moveId === id) { const e = ease(k); t.position.y = y0 + (TOP + (small ? 0.3 : 0.11) + on * 1.5 - y0) * e; t.scale.setScalar(s0 + (size - s0) * e); if (k === 1) shades.drop(t); } }, 0, 'light');
      }
    raised = next;
  }

  function apply(state, { from } = {}) {
    setPieces(state); setHand(state.hand, from); setShown(state.shown); setDice(state.dice);
    const t = state.robber;
    // Parado sobre la ficha del número, como en la mesa: así se ve qué número bloquea.
    move(set.robber, { x: t.x, y: TOP + (t.n ? TOKEN_TOP * set.tokenScale + (small ? 0.19 : 0) : 0), z: t.z, ry: 0 }, { arc: 6, ms: 800 });
    for (const [which, m] of Object.entries(set.awards)) move(m, state.awards[which] ? { ...place[state.awards[which] === 'show' ? `${which}Show` : which], y: 0, ry: 0 } : m.userData.home, { arc: 5, ms: 800 });
  }
  // Dónde está cada carta de la mano, alternando altura para que los puntos no se pisen.
  const handSpots = () => hand.map((c, i) => {
    const a = (i - (hand.length - 1) / 2) * Math.min(0.13, 0.8 / hand.length), r = 26 + (i % 2 ? -1.8 : 1.8);
    return { res: c.res, pos: { x: Math.sin(a) * r, y: 0.5, z: place.hand - Math.cos(a) * r } };
  });
  // Festejo: las casas y ciudades de la persona saltan una tras otra.
  function cheer() {
    let i = 0;
    for (const [key, m] of onBoard) if (/^(town|city)0/.test(key)) {
      const id = m.userData.moveId;
      shades.lift(m);
      tween(1500, k => { if (k === 1) shades.drop(m); if (m.userData.moveId === id) m.position.y = TOP + Math.abs(Math.sin(k * Math.PI * 3)) * (1 - k) * 4.5; }, i++ * 140, 'light');
    }
  }
  // Cómo mirar una tirada y dónde va el cartel con la suma.
  const dice = { shot: place.diceShot, sum: (vals, who) => ({ pos: { x: (die(0).center.x + die(1).center.x) / 2, y: 1, z: Math.min(die(0).center.z, die(1).center.z) - 4 }, text: `${who ? `${who}: ` : ''}${vals[0]} + ${vals[1]} = ${vals[0] + vals[1]}`, sum: true }) };
  return { apply, dice, roll, raise, move, handSpots, cheer };
}
