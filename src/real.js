// Piezas realistas: relieve, agua, madera y vidrio. Todo modelado por código, con arte propio.
import * as THREE from 'three';
import { art } from './art.js';
import { matte } from './matte.js';
import { canvasTex, icon } from './textures.js';
import { R, makeRng, pips } from './logic.js';

const TOP = 0.24, AP = Math.cos(Math.PI / 6), TAU = Math.PI * 2;
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rgb = h => new THREE.Color(h).toArray();
const edge = (x, z, r = R) => r * AP - Math.max(Math.abs(x), Math.abs(x / 2 + z * AP), Math.abs(x / 2 - z * AP));
const at = (x, y, z, s = 1, ry = 0, sy = s, rx = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(s, sy, s));

// Ruido suave, para alturas y manchas.
function noise(seed, nx, ny) {
  const r = makeRng(seed), g = Float32Array.from({ length: nx * ny }, r), s = t => t * t * (3 - 2 * t);
  return (u, v) => {
    const x = u * nx, y = v * ny, x0 = Math.floor(x), y0 = Math.floor(y), fx = s(x - x0), fy = s(y - y0);
    const at = (a, b) => g[(((b % ny) + ny) % ny) * nx + (((a % nx) + nx) % nx)];
    return (at(x0, y0) * (1 - fx) + at(x0 + 1, y0) * fx) * (1 - fy) + (at(x0, y0 + 1) * (1 - fx) + at(x0 + 1, y0 + 1) * fx) * fy;
  };
}

// Bolsa donde se juntan muchas geometrías chicas pintadas por vértice: cada terreno queda en una sola malla.
// Cada forma se prepara una vez y después solo se copia movida, sin crear objetos nuevos.
const forms = new WeakMap(), NM = new THREE.Matrix3();
function form(geo) {
  if (forms.has(geo)) return forms.get(geo);
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  g.computeVertexNormals(); g.computeBoundingBox();
  const { min, max } = g.boundingBox, p = g.attributes.position, v = Float32Array.from({ length: p.count }, (_, i) => (p.getY(i) - min.y) / (max.y - min.y || 1));
  const out = { p: p.array, n: g.attributes.normal.array, v, count: p.count };
  forms.set(geo, out);
  return out;
}
class Bag {
  size = 0; cap = 4096; p = new Float32Array(4096 * 3); n = new Float32Array(4096 * 3); c = new Float32Array(4096 * 3);
  room(k) {
    if (this.size + k <= this.cap) return;
    while (this.size + k > this.cap) this.cap *= 2;
    for (const q of ['p', 'n', 'c']) { const old = this[q]; this[q] = new Float32Array(this.cap * 3); this[q].set(old.subarray(0, this.size * 3)); }
  }
  add(geo, color, m) {
    const { p, n, v, count } = form(geo), e = m.elements, k = NM.getNormalMatrix(m).elements, paint = typeof color === 'function';
    this.room(count);
    let tone = paint ? null : color, last = -1;
    for (let i = 0, o = this.size * 3; i < count; i++, o += 3) {
      const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], a = n[i * 3], b = n[i * 3 + 1], c = n[i * 3 + 2];
      this.p[o] = e[0] * x + e[4] * y + e[8] * z + e[12]; this.p[o + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; this.p[o + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      const nx = k[0] * a + k[3] * b + k[6] * c, ny = k[1] * a + k[4] * b + k[7] * c, nz = k[2] * a + k[5] * b + k[8] * c, l = Math.hypot(nx, ny, nz) || 1;
      this.n[o] = nx / l; this.n[o + 1] = ny / l; this.n[o + 2] = nz / l;
      if (paint && v[i] !== last) { last = v[i]; tone = color(last); }
      this.c[o] = tone[0]; this.c[o + 1] = tone[1]; this.c[o + 2] = tone[2];
    }
    this.size += count;
  }
  raw(g) {
    const k = g.attributes.position.count;
    this.room(k);
    this.p.set(g.attributes.position.array, this.size * 3); this.n.set(g.attributes.normal.array, this.size * 3); this.c.set(g.attributes.color.array, this.size * 3);
    this.size += k;
  }
  geometry() {
    if (!this.size) return null;
    const g = new THREE.BufferGeometry();
    for (const [k, a] of [['position', this.p], ['normal', this.n], ['color', this.c]]) g.setAttribute(k, new THREE.BufferAttribute(a.slice(0, this.size * 3), 3));
    return g;
  }
}

const K = Object.fromEntries(Object.entries({
  monteA: '#6d675f', monteB: '#a39c90', nieve: '#f2f3f1', pasto: '#56662f', pastoB: '#8a9a45', pastoC: '#6d8636', musgo: '#2b3a1e', musgoB: '#55602f',
  trigo: '#a87a2c', tierra: '#6b4a2b', arcA: '#8e4025', arcB: '#c56a41', arcC: '#5f2b1c', arcD: '#dc9468', arena: '#d3b27c', arenaB: '#b48f5a',
}).map(([k, v]) => [k, rgb(v)]));

const BALL = new THREE.IcosahedronGeometry(1, 1), LEG = new THREE.CylinderGeometry(0.018, 0.018, 0.16, 5), DARK = rgb('#2c2622'), WOOL = rgb('#e9e2d2');
const EAR = new THREE.ConeGeometry(0.05, 0.44, 4, 1, true).translate(0, 0.22, 0), BRICK = new THREE.BoxGeometry(0.24, 0.09, 0.12);
const ROCK = new THREE.IcosahedronGeometry(1, 1), RP = ROCK.attributes.position;
for (let i = 0; i < RP.count; i++) { const k = 0.8 + 0.4 * Math.abs(Math.sin(RP.getX(i) * 9 + RP.getY(i) * 7 + RP.getZ(i) * 5)); RP.setXYZ(i, RP.getX(i) * k, RP.getY(i) * k * 0.7, RP.getZ(i) * k); }
const PINE = [[0.36, 0.12, 0.62], [0.28, 0.42, 0.9], [0.18, 0.74, 1.25]].map(([w, b, t]) => {
  const c = new THREE.ConeGeometry(w, t - b, 6, 1, true), p = c.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) { const k = i % 2 ? 1.16 : 0.8; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  return [c.translate(0, (b + t) / 2, 0), b];
});
function sheep(bag, M) {
  const wool = v => WOOL.map(k => k * (0.55 + v * 0.5)), q = (geo, c, ...a) => bag.add(geo, c, M.clone().multiply(at(...a)));
  for (const b of [[0, 0.27, 0, 0.17], [0.13, 0.27, 0.03, 0.14], [-0.13, 0.28, -0.02, 0.15], [0.03, 0.34, 0.05, 0.12], [-0.05, 0.33, -0.05, 0.12]]) q(BALL, wool, ...b);
  q(BALL, DARK, 0.3, 0.32, 0, 0.075, 0, 0.09);
  for (const [a, b] of [[0.12, 0.07], [0.12, -0.07], [-0.12, 0.07], [-0.12, -0.07]]) q(LEG, DARK, a, 0.09, b);
}

function terrain(type, seed, small) {
  const n1 = noise(seed, 7, 7), n2 = noise(seed + 1, 17, 17), n3 = noise(seed + 2, 41, 41), rng = makeRng(seed + 5);
  const read = (n, x, z) => n((x / R + 1) / 2, (z / R + 1) / 2);
  const ang = rng() * 3, ca = Math.cos(ang), sa = Math.sin(ang), RR = R - 0.14;
  // Altura: plana en el borde y debajo de la ficha.
  const h = (x, z) => {
    const r = Math.hypot(x, z), a = read(n1, x, z), b = read(n2, x, z), c = read(n3, x, z);
    const m = sm(0.12, 1.05, edge(x, z, RR)) * (type === 'desierto' ? sm(0.7, 1.9, r) : sm(1.45, 2.15, r));
    if (type === 'montana') return m * (1 - 0.62 * sm(-0.6, 1.6, z)) * (0.25 + 2.1 * Math.pow((1 - Math.abs(2 * b - 1)) * (0.55 + a * 0.6), 1.7) + (1 - Math.abs(2 * c - 1)) * 0.42) + c * 0.05;
    if (type === 'arcilla') { const v = (a * 0.7 + b * 0.55) * 4.4, f = Math.floor(v); return m * (f + sm(0.62, 1, v - f)) * 0.27 + c * 0.04; }
    if (type === 'pradera') return m * (a * 0.75 + b * 0.16) + c * 0.05;
    if (type === 'campo') return m * a * 0.3 + (0.5 + 0.5 * Math.sin((x * ca + z * sa) * 11)) * 0.07;
    if (type === 'desierto') { const w = (x * ca + z * sa) * 2.1 + a * 5; return m * (0.16 + 0.34 * Math.pow(0.5 + 0.5 * Math.sin(w), 1.8)) + 0.025 * Math.sin(w * 7 + b * 6); }
    return m * a * 0.4 + c * 0.06;
  };
  const paint = (x, z, y, slope) => {
    const a = read(n1, x, z), b = read(n2, x, z), c = read(n3, x, z);
    let k;
    if (type === 'montana') { k = mix(K.monteA, K.monteB, b); k = mix(k, K.pasto, (1 - sm(0.1, 0.42, y)) * 0.85); k = mix(k, K.nieve, sm(0.95, 1.35, y + c * 0.5 - slope * 0.12)); }
    else if (type === 'arcilla') { k = mix(K.arcA, K.arcB, 0.5 + 0.5 * Math.sin(y * 34 + a * 3)); k = mix(k, K.arcC, sm(1, 2.6, slope) * 0.75); k = mix(k, K.arcD, sm(0.6, 0.9, b) * 0.5); }
    else if (type === 'pradera') { k = mix(K.pastoC, K.pastoB, b); k = mix(k, K.pasto, sm(0.55, 0.85, a) * 0.8); }
    else if (type === 'campo') k = mix(K.tierra, K.trigo, sm(0, 0.09, y) * 0.8);
    else if (type === 'desierto') k = mix(K.arenaB, K.arena, sm(0.1, 0.6, b));
    else k = mix(K.musgo, K.musgoB, b);
    return k.map(v => v * (0.82 + c * 0.36));
  };
  // Disco hexagonal en anillos: el borde calza justo con la pieza.
  const N = (small ? 24 : 28) * (type === 'montana' || type === 'arcilla' ? 1 : type === 'campo' ? 0.875 : 0.5), pos = [0, h(0, 0), 0], idx = [], first = i => (i ? 1 + 3 * i * (i - 1) : 0);
  for (let i = 1; i <= N; i++) for (let k = 0; k < 6 * i; k++) {
    const s = Math.floor(k / i), t = (k % i) / i, a0 = Math.PI / 6 + (s * Math.PI) / 3, a1 = a0 + Math.PI / 3, q = (RR * i) / N;
    const x = q * (Math.cos(a0) * (1 - t) + Math.cos(a1) * t), z = q * (Math.sin(a0) * (1 - t) + Math.sin(a1) * t);
    pos.push(x, i === N ? 0 : h(x, z), z);
    const A = first(i), next = A + ((k + 1) % (6 * i)), kk = s * (i - 1) + (k % i), inner = v => (i === 1 ? 0 : first(i - 1) + (v % (6 * (i - 1))));
    idx.push(A + k, inner(kk), next);
    if (k % i !== i - 1) idx.push(next, inner(kk), inner(kk + 1));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const col = [], nn = g.attributes.normal;
  for (let i = 0; i < pos.length / 3; i++) { const ny = Math.max(0.2, nn.getY(i)); col.push(...paint(pos[i * 3], pos[i * 3 + 2], pos[i * 3 + 1], Math.sqrt(1 - ny * ny) / ny)); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const ground = g.toNonIndexed();
  if (type === 'montana') ground.computeVertexNormals(); // roca con aristas
  const parts = new Bag(), low = new Bag();
  (type === 'montana' || type === 'arcilla' ? parts : low).raw(ground);

  // Lo que crece encima, sin tapar la ficha del número ni los caminos.
  const spots = (n, gap, e0 = 0.42, r0 = small ? 2 : 1.62) => {
    const out = [];
    for (let i = 0; i < n * 30 && out.length < n; i++) {
      const x = (rng() * 2 - 1) * R, z = (rng() * 2 - 1) * R;
      if (edge(x, z) > e0 && Math.hypot(x, z) > r0 && !out.some(p => Math.hypot(p[0] - x, p[1] - z) < gap)) out.push([x, z]);
    }
    return out;
  };
  const stones = (n, c) => spots(n, 0.3, 0.3).forEach(([x, z]) => { const s = 0.05 + rng() * 0.13; parts.add(ROCK, rgb(c).map(v => v * (0.7 + rng() * 0.5)), at(x, h(x, z) + s * 0.2, z, s, rng() * 6)); });
  const pine = (x, z, s) => {
    const tone = mix(rgb('#1c3a1f'), rgb('#4c6b2c'), rng()), y = h(x, z), ry = rng() * 6, lean = (rng() - 0.5) * 0.1;
    for (const [c, b] of PINE) parts.add(c, v => tone.map(q => q * (0.45 + v * 1.05)), at(x, y, z, s, ry + b * 5, s, lean, lean));
  };
  const bush = (x, z, s, c) => { const tone = rgb(c); for (let i = 0; i < 3; i++) parts.add(ROCK, v => tone.map(q => q * (0.5 + v * 0.7)), at(x + (rng() - 0.5) * s, h(x, z) + s * 0.4, z + (rng() - 0.5) * s, s * (0.6 + rng() * 0.4), rng() * 6)); };

  if (type === 'bosque') { spots(small ? 62 : 72, 0.36).forEach(([x, z]) => pine(x, z, (0.62 + rng() * 0.55) * (1 - 0.3 * sm(0, 1.8, z) * sm(2.6, 1.2, Math.abs(x))))); stones(8, '#77736a'); }
  if (type === 'montana') { spots(9, 0.4, 0.3).forEach(([x, z]) => h(x, z) < 0.55 && pine(x, z, 0.4 + rng() * 0.2)); stones(14, '#8f897f'); }
  if (type === 'pradera') {
    spots(6, 1.05, 0.75, 1.8).forEach(([x, z]) => {
      sheep(parts, at(x, h(x, z), z, 1.2, rng() * 6));
    });
    spots(12, 0.6).forEach(([x, z]) => bush(x, z, 0.1 + rng() * 0.12, '#46602a')); stones(9, '#9b958a');
  }
  if (type === 'campo') {
    const step = TAU / 11, pale = rgb('#b98528'), gold = rgb('#efc869');
    for (let r = -8; r <= 8; r++) for (let t = -4.2; t < 4.2; t += small ? 0.18 : 0.165) {
      const u = r * step + step / 4 + (rng() - 0.5) * 0.16, v = t + (rng() - 0.5) * 0.1, x = u * ca - v * sa, z = u * sa + v * ca;
      if (edge(x, z) < 0.42 || Math.hypot(x, z) < 1.6) continue;
      const c = mix(pale, gold, rng());
      low.add(EAR, k => c.map(q => q * (0.42 + k * 0.75)), at(x, h(x, z), z, 1, rng() * 6, 0.8 + rng() * 0.5, (rng() - 0.5) * 0.4, (rng() - 0.5) * 0.4));
    }
  }
  if (type === 'arcilla') {
    spots(2, 2, 1.1, 2.1).forEach(([x, z]) => {
      const M = at(x, h(x, z), z, 1.15, rng() * 3);
      for (let l = 0; l < 4; l++) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++)
        if (l < 3 || i) parts.add(BRICK, mix(rgb('#a4492c'), rgb('#d47a50'), rng()), M.clone().multiply(at((i - 1) * 0.26, 0.045 + l * 0.095, (j - 0.5) * 0.14, 1, (rng() - 0.5) * 0.12)));
    });
    stones(26, '#a5522f'); spots(5, 0.6).forEach(([x, z]) => bush(x, z, 0.08 + rng() * 0.06, '#6d6a34'));
  }
  if (type === 'desierto') { stones(20, '#a98a62'); spots(6, 0.8).forEach(([x, z]) => bush(x, z, 0.08 + rng() * 0.07, '#7d7a48')); }
  return [parts.geometry(), low.geometry()];
}

// Maderas claras para fichas y muelles, con el número quemado.
function maple(ctx, w, h, seed, tone = ['#d9b27a', '#a9793f']) {
  const r = makeRng(seed);
  ctx.fillStyle = tone[0]; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = tone[1];
  for (let i = 0; i < 90; i++) {
    const y = r() * h; ctx.globalAlpha = 0.05 + r() * 0.2; ctx.lineWidth = 0.7 + r() * 3.4;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(w * 0.3, y + (r() - 0.5) * 26, w * 0.7, y + (r() - 0.5) * 26, w, y + (r() - 0.5) * 20); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
const burnt = (n, font) => canvasTex(256, 256, ctx => {
  maple(ctx, 256, 256, n * 7);
  ctx.fillStyle = n === 6 || n === 8 ? '#9c1f16' : '#2a1a10'; ctx.textAlign = 'center'; ctx.font = `700 138px ${font}`; ctx.fillText(n, 128, 158);
  const p = pips(n);
  for (let i = 0; i < p; i++) { ctx.beginPath(); ctx.arc(128 + (i - (p - 1) / 2) * 20, 192, 6.5, 0, 7); ctx.fill(); }
});
const portFace = (kind, font) => canvasTex(256, 256, ctx => {
  maple(ctx, 256, 256, kind.length * 5, ['#c99d63', '#7f5528']);
  ctx.strokeStyle = '#4a2c16'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(128, 128, 112, 0, 7); ctx.stroke();
  ctx.fillStyle = '#2a1a10'; ctx.textAlign = 'center';
  if (kind === '3:1') { ctx.font = `700 96px ${font}`; ctx.fillText('3:1', 128, 160); }
  else { icon(ctx, kind, 128, 98, 92); ctx.fillStyle = '#2a1a10'; ctx.textAlign = 'center'; ctx.font = `700 60px ${font}`; ctx.fillText('2:1', 128, 208); }
});
async function catan(root, { parts: { set, board }, small, font, breathe }) {
  const land = matte({ vertexColors: true }), path = matte({ color: '#b79b6a' });
  const solid = m => { m.castShadow = m.receiveShadow = true; return m; };
  // Un terreno por vez, dejando respirar a la pantalla entre uno y otro.
  for (const [i, g] of set.tiles.entries()) {
    g.children[0].material = [path, g.children[0].material[1]];
    terrain(g.userData.tile.type, 300 + i * 13, small).forEach((geo, flat) => {
      if (!geo) return;
      const m = solid(new THREE.Mesh(geo, land));
      m.castShadow = !flat; m.raycast = () => {}; m.position.y = TOP + 0.012; g.add(m);
    });
    await breathe(i / set.tiles.length);
  }

  // Agua: más clara cerca de la costa, con reflejo.
  const C = R * 5.5, map = art('agua'), bump = art('agua-relieve');
  bump.colorSpace = THREE.NoColorSpace;
  for (const t of [map, bump]) { t.repeat.set(1 / (2 * C), 1 / (2 * C)); t.offset.set(0.5, 0.5); }
  const water = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.6, roughness: 0.2 }), rim = matte({ color: '#7a5a38' });
  root.children.slice(0, 6).forEach(m => (m.material = [water, rim]));

  // Fichas de número, puertos y muelles de madera.
  const side = matte({ color: '#a87a45' }), faces = {};
  const face = (k, tex) => (faces[k] ??= matte({ map: tex() }));
  for (const t of set.tokens) { const k = t.userData.info.n; t.material = [side, face(k, () => burnt(k, font)), side]; }
  for (const m of root.children) if (m.userData.info?.kind === 'port') { const k = m.userData.info.port; m.material = [side, face(k, () => portFace(k, font)), side]; }
  const planks = new Bag(), box = new THREE.BoxGeometry(0.62, 0.07, 0.17), rng = makeRng(9);
  for (const p of board.ports) for (const v of [p.a, p.b]) {
    const dx = v.x - p.x, dz = v.z - p.z, L = Math.hypot(dx, dz), ry = Math.atan2(dx, dz);
    for (let s = 1.1; s < L - 0.3; s += 0.225) planks.add(box, mix(rgb('#6b4526'), rgb('#a77a48'), rng()), at(p.x + (dx * s) / L, TOP + 0.08, p.z + (dz * s) / L, 1, ry + (rng() - 0.5) * 0.09));
  }
  root.add(solid(new THREE.Mesh(planks.geometry(), land)));
  // Pintura sobre madera: tono más profundo y brillo de esmalte, no de plástico.
  set.pool.forEach(p => {
    const old = p.road[0].material, o = {}; old.color.getHSL(o);
    const m = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(o.h, Math.min(1, o.s * 1.15), o.l * 0.8), roughness: 0.42, bumpMap: old.bumpMap, bumpScale: 0.6 });
    for (const list of Object.values(p)) for (const x of list) x.material = m;
  });
  set.robber.material = new THREE.MeshStandardMaterial({ color: '#17181a', roughness: 0.32, bumpMap: set.robber.material.bumpMap, bumpScale: 0.5 });
}

// Cosas de la mesa: un vaso sobre su posavasos y la caja de fósforos.
function props(root, game) {
  const g = new THREE.Group(), put = (geo, mat, x, y, z, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; g.add(m); return m; };
  const [x, z] = game === 'catan' ? [31, -19] : [25, -15], phys = o => new THREE.MeshPhysicalMaterial({ transparent: true, clearcoat: 1, ...o });
  put(new THREE.CylinderGeometry(3.7, 3.7, 0.22, 48), matte({ color: '#8d6a43' }), x, 0.11, z);
  put(new THREE.CylinderGeometry(2.55, 2.3, 4.2, 40), new THREE.MeshStandardMaterial({ color: '#4a1c06', emissive: '#5a1d04', emissiveIntensity: 0.55, roughness: 0.12 }), x, 2.85, z);
  const wall = [[0, 0], [2.5, 0], [2.62, 0.2], [2.98, 8], [2.84, 8.05], [2.46, 0.7], [0, 0.6]].map(p => new THREE.Vector2(...p));
  put(new THREE.LatheGeometry(wall, 48), phys({ color: '#cfd8d4', roughness: 0.04, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false }), x, 0.22, z, false);
  for (const [a, b, c, r] of [[0.7, 4.75, 0.4, 0.4], [-0.9, 4.9, -0.5, 1.1], [0.2, 4.6, -1.2, 2]]) put(new THREE.BoxGeometry(1.35, 1.35, 1.35), phys({ color: '#d9a878', roughness: 0.1, opacity: 0.5 }), x + a, b, z + c, false).rotation.set(r, r * 2, r / 2);
  if (game === 'truco') {
    const label = canvasTex(512, 320, ctx => {
      ctx.fillStyle = '#1d4a45'; ctx.fillRect(0, 0, 512, 320); ctx.strokeStyle = ctx.fillStyle = '#ecd9ae'; ctx.lineWidth = 9; ctx.strokeRect(22, 22, 468, 276);
      for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(256 + (i - 2) * 64, 160); ctx.rotate((i - 2) * 0.12); ctx.fillRect(-7, -58, 14, 150); ctx.beginPath(); ctx.ellipse(0, -72, 15, 23, 0, 0, 7); ctx.fill(); ctx.restore(); }
    });
    const s = matte({ color: '#5a3a26' }), t = matte({ map: label });
    put(new THREE.BoxGeometry(6.4, 1.6, 4), [s, s, t, t, s, s], -29, 0.8, 17).rotation.y = 0.35;
  }
  root.add(g);
}

export async function realize(root, ctx) {
  if (ctx.game === 'catan') await catan(root, ctx);
  props(root, ctx.game);
}
