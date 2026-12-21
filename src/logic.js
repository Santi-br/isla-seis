// Geometría del tablero: 19 hexágonos, sus esquinas y sus bordes.
export const R = 4.5;
export function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle(list, rng) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const pips = n => 6 - Math.abs(7 - n);

export function buildBoard(seed) {
  const rng = makeRng(seed);
  const tiles = [], vertices = new Map(), edges = new Map();
  for (let r = -2; r <= 2; r++)
    for (let q = -2; q <= 2; q++)
      if (Math.abs(q + r) <= 2) tiles.push({ q, r, x: Math.sqrt(3) * R * (q + r / 2), z: 1.5 * R * r });

  const types = shuffle(['bosque', 'bosque', 'bosque', 'bosque', 'campo', 'campo', 'campo', 'campo', 'pradera', 'pradera',
    'pradera', 'pradera', 'arcilla', 'arcilla', 'arcilla', 'montana', 'montana', 'montana', 'desierto'], rng);
  tiles.forEach((t, i) => (t.type = types[i]));
  const land = tiles.filter(t => t.type !== 'desierto');
  const near = (a, b) => a !== b && Math.hypot(a.x - b.x, a.z - b.z) < R * 1.8;
  const nums = [2, 3, 3, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11, 11, 12];
  const hot = t => t.n === 6 || t.n === 8;
  for (let k = 0; k < 5000; k++) {
    const s = shuffle(nums, rng);
    land.forEach((t, i) => (t.n = s[i]));
    // Los 6 y 8 nunca quedan pegados.
    if (!land.some(a => hot(a) && land.some(b => hot(b) && near(a, b)))) break;
  }

  for (const t of tiles) {
    const vs = [];
    for (let k = 0; k < 6; k++) {
      const a = Math.PI / 6 + (k * Math.PI) / 3;
      const x = t.x + R * Math.cos(a), z = t.z + R * Math.sin(a);
      const key = `${Math.round(x * 20)},${Math.round(z * 20)}`;
      if (!vertices.has(key)) vertices.set(key, { key, x, z, tiles: [], edges: [] });
      const v = vertices.get(key);
      v.tiles.push(t); vs.push(v);
    }
    for (let k = 0; k < 6; k++) {
      const a = vs[k], b = vs[(k + 1) % 6], key = [a.key, b.key].sort().join('|');
      if (!edges.has(key)) { const e = { a, b, count: 0 }; edges.set(key, e); a.edges.push(e); b.edges.push(e); }
      edges.get(key).count++;
    }
  }
  const V = [...vertices.values()], E = [...edges.values()];
  const rim = E.filter(e => e.count === 1);
  const coast = [...new Set(rim.flatMap(e => [e.a, e.b]))].sort((p, q) => Math.atan2(p.z, p.x) - Math.atan2(q.z, q.x));

  const kinds = shuffle(['3:1', '3:1', '3:1', '3:1', 'madera', 'arcilla', 'lana', 'trigo', 'mineral'], rng);
  const ports = [0, 3, 7, 10, 13, 17, 20, 23, 27].map((i, k) => {
    const a = coast[i], b = coast[(i + 1) % 30], mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2;
    const e = rim.find(e => (e.a === a && e.b === b) || (e.a === b && e.b === a));
    const tile = a.tiles.find(t => b.tiles.includes(t));
    const l = Math.hypot(mx - tile.x, mz - tile.z);
    return { kind: kinds[k], a, b, e, x: mx + ((mx - tile.x) / l) * 2.05, z: mz + ((mz - tile.z) / l) * 2.05 };
  });

  // Una partida recién empezada, respetando la distancia entre poblados.
  const other = (e, v) => (e.a === v ? e.b : e.a);
  const buildings = [], roads = [];
  const score = v => v.tiles.reduce((s, t) => s + (t.n ? pips(t.n) : 0), 0) + rng() * 5;
  const ranked = V.map(v => [score(v), v]).sort((a, b) => b[0] - a[0]).map(p => p[1]);
  const taken = v => buildings.find(b => b.v === v);
  for (const player of [0, 1, 2, 3, 3, 2, 1, 0]) {
    const v = ranked.find(v => !taken(v) && !v.edges.some(e => taken(other(e, v))));
    buildings.push({ v, player, city: false });
  }
  for (const b of buildings) {
    let v = b.v;
    for (let s = 0, len = 1 + Math.floor(rng() * 2); s < len; s++) {
      const e = shuffle(v.edges, rng).find(e => !roads.some(r => r.e === e) && !taken(other(e, v)));
      if (!e) break;
      roads.push({ e, player: b.player }); v = other(e, v);
    }
  }
  buildings[0].city = true; buildings[5].city = true;
  return { tiles, coast, ports, buildings, roads, vertices: V, edges: E };
}
