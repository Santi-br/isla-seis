// Lugares del tablero que usa el tutorial. Se calculan a partir de las reglas,
// así cada ejemplo es siempre una jugada válida.
import { pips } from './logic.js';

export const other = (e, v) => (e.a === v ? e.b : e.a);
export const edgeBetween = (a, b) => a.edges.find(e => other(e, a) === b);
const has = (v, ...types) => types.every(t => v.tiles.some(x => x.type === t));

export function planLesson(board) {
  const mine = board.buildings.filter(b => b.player === 0).map(b => b.v);
  const A = mine.find(v => has(v, 'bosque', 'campo', 'pradera')), B = mine.find(v => v !== A);
  const port = board.ports.find(p => p.kind === 'arcilla');
  const step = [port.a, port.b].find(v => edgeBetween(A, v)), P = step === port.a ? port.b : port.a;
  const firstRoad = v => board.roads.find(r => r.e.a === v || r.e.b === v).e;
  const rivals = board.buildings.filter(b => b.player !== 0).map(b => ({ player: b.player, v: b.v, e: firstRoad(b.v) }));
  const round1 = rivals.slice(0, 3), round2 = rivals.slice(3);
  const busyV = new Set([...rivals.map(r => r.v), A, B, P]), busyE = new Set(rivals.map(r => r.e));
  const free = v => !busyV.has(v) && !v.edges.some(e => busyV.has(other(e, v)));

  // Ruta de tres caminos desde A, que termina donde cabe otro poblado.
  let trail = null;
  (function walk(v, path) {
    if (trail) return;
    if (path.length === 3) { if (free(v)) trail = path; return; }
    for (const e of v.edges) {
      const n = other(e, v);
      if (path.includes(e) || busyE.has(e) || busyV.has(n) || n === step) continue;
      walk(n, [...path, e]);
    }
  })(A, []);
  let D = A;
  trail?.forEach(e => (D = other(e, D)));

  const value = v => v.tiles.reduce((s, t) => s + (t.n ? pips(t.n) : 0), 0);
  const far = (v, list, d) => list.every(o => Math.hypot(o.x - v.x, o.z - v.z) > d);
  const near = round1.flatMap(r => r.v.edges.map(e => other(e, r.v))).find(v => far(v, [A], 12));
  const round1V = new Set(round1.map(r => r.v));
  const poor = board.vertices.filter(v => !round1V.has(v) && !v.edges.some(e => round1V.has(other(e, v))) && far(v, [A, near], 12)).sort((p, q) => value(p) - value(q))[0];

  const touching = (t, list) => list.some(v => v.tiles.includes(t));
  const own = [A, B, P], foe = rivals.map(r => r.v), land = board.tiles.filter(t => t.n);
  const target = land.filter(t => touching(t, foe) && !touching(t, own)).sort((a, b) => pips(b.n) - pips(a.n))[0];
  const victim = rivals.find(r => r.v.tiles.includes(target)).player;
  const lonely = land.find(t => !touching(t, foe) && !touching(t, own));
  const selfish = A.tiles.find(t => t.n === 8) || A.tiles[0];
  return {
    A, B, P, D, step, port, trail, near, poor, target, victim, lonely, selfish, round1, round2, rivals,
    desert: board.tiles.find(t => !t.n), eA: edgeBetween(A, step), eP: edgeBetween(step, P), eB: firstRoad(B),
  };
}
