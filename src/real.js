// Piezas realistas: relieve, agua, madera y vidrio. Todo modelado por código, con arte propio.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex, icon } from './textures.js';
import { R, makeRng, pips } from './logic.js';

const TOP = 0.24, AP = Math.cos(Math.PI / 6), TAU = Math.PI * 2;
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rgb = h => new THREE.Color(h).toArray();
const edge = (x, z, r = R) => r * AP - Math.max(Math.abs(x), Math.abs(x / 2 + z * AP), Math.abs(x / 2 - z * AP));
const at = (x, y, z, s = 1, ry = 0, sy = s, rx = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(s, sy, s));

// Geometrías chicas pintadas por vértice: cada terreno queda en una sola malla.
function part(geo, color, m) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  g.deleteAttribute('uv');
  if (m) g.applyMatrix4(m);
  g.computeBoundingBox(); g.computeVertexNormals();
  const { min, max } = g.boundingBox, p = g.attributes.position, c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) c.set(typeof color === 'function' ? color((p.getY(i) - min.y) / (max.y - min.y || 1)) : color, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}

const K = Object.fromEntries(Object.entries({
  monteA: '#6d675f', monteB: '#a39c90', nieve: '#f2f3f1', pasto: '#56662f', pastoB: '#8a9a45', pastoC: '#6d8636', musgo: '#2b3a1e', musgoB: '#55602f',
  trigo: '#a87a2c', tierra: '#6b4a2b', arcA: '#8e4025', arcB: '#c56a41', arcC: '#5f2b1c', arcD: '#dc9468', arena: '#d3b27c', arenaB: '#b48f5a',
}).map(([k, v]) => [k, rgb(v)]));

function sheep(M) {
  const ball = new THREE.IcosahedronGeometry(1, 1), leg = new THREE.CylinderGeometry(0.018, 0.018, 0.16, 5), dark = rgb('#2c2622'), out = [];
  const wool = v => rgb('#e9e2d2').map(k => k * (0.55 + v * 0.5)), q = (geo, c, ...a) => out.push(part(geo, c, M.clone().multiply(at(...a))));
  for (const b of [[0, 0.27, 0, 0.17], [0.13, 0.27, 0.03, 0.14], [-0.13, 0.28, -0.02, 0.15], [0.03, 0.34, 0.05, 0.12], [-0.05, 0.33, -0.05, 0.12]]) q(ball, wool, ...b);
  q(ball, dark, 0.3, 0.32, 0, 0.075, 0, 0.09);
  for (const [a, b] of [[0.12, 0.07], [0.12, -0.07], [-0.12, 0.07], [-0.12, -0.07]]) q(leg, dark, a, 0.09, b);
  return out;
}

function terrain(type, seed, noise, small) {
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
  const N = (small ? 24 : 32) * (type === 'montana' || type === 'arcilla' ? 1 : type === 'campo' ? 0.875 : 0.5), pos = [0, h(0, 0), 0], idx = [], first = i => (i ? 1 + 3 * i * (i - 1) : 0);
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
  const parts = [], low = [];
  (type === 'montana' || type === 'arcilla' ? parts : low).push(ground);

  // Lo que crece encima, sin tapar la ficha del número ni los caminos.
  const spots = (n, gap, e0 = 0.42, r0 = 1.62) => {
    const out = [];
    for (let i = 0; i < n * 30 && out.length < n; i++) {
      const x = (rng() * 2 - 1) * R, z = (rng() * 2 - 1) * R;
      if (edge(x, z) > e0 && Math.hypot(x, z) > r0 && !out.some(p => Math.hypot(p[0] - x, p[1] - z) < gap)) out.push([x, z]);
    }
    return out;
  };
  const rock = new THREE.IcosahedronGeometry(1, 1), rp = rock.attributes.position;
  for (let i = 0; i < rp.count; i++) { const k = 0.8 + 0.4 * Math.abs(Math.sin(rp.getX(i) * 9 + rp.getY(i) * 7 + rp.getZ(i) * 5)); rp.setXYZ(i, rp.getX(i) * k, rp.getY(i) * k * 0.7, rp.getZ(i) * k); }
  const stones = (n, c) => spots(n, 0.3, 0.3).forEach(([x, z]) => { const s = 0.05 + rng() * 0.13; parts.push(part(rock, rgb(c).map(v => v * (0.7 + rng() * 0.5)), at(x, h(x, z) + s * 0.2, z, s, rng() * 6))); });
  const pine = (x, z, s) => {
    const tone = mix(rgb('#1c3a1f'), rgb('#4c6b2c'), rng()), y = h(x, z), ry = rng() * 6, lean = (rng() - 0.5) * 0.1;
    for (const [w, b, t] of [[0.36, 0.12, 0.62], [0.28, 0.42, 0.9], [0.18, 0.74, 1.25]]) {
      const c = new THREE.ConeGeometry(w, t - b, 6, 1, true), p = c.attributes.position;
      for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) { const k = i % 2 ? 1.16 : 0.8; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
      c.translate(0, (b + t) / 2, 0);
      parts.push(part(c, v => tone.map(q => q * (0.45 + v * 1.05)), at(x, y, z, s, ry + b * 5, s, lean, lean)));
    }
  };
  const bush = (x, z, s, c) => { for (let i = 0; i < 3; i++) parts.push(part(rock, v => rgb(c).map(q => q * (0.5 + v * 0.7)), at(x + (rng() - 0.5) * s, h(x, z) + s * 0.4, z + (rng() - 0.5) * s, s * (0.6 + rng() * 0.4), rng() * 6))); };

  if (type === 'bosque') { spots(small ? 62 : 86, 0.36).forEach(([x, z]) => pine(x, z, (0.62 + rng() * 0.55) * (1 - 0.3 * sm(0, 1.8, z) * sm(2.6, 1.2, Math.abs(x))))); stones(8, '#77736a'); }
  if (type === 'montana') { spots(9, 0.4, 0.3).forEach(([x, z]) => h(x, z) < 0.55 && pine(x, z, 0.4 + rng() * 0.2)); stones(14, '#8f897f'); }
  if (type === 'pradera') {
    spots(6, 1.05, 0.75, 1.8).forEach(([x, z]) => {
      parts.push(...sheep(at(x, h(x, z), z, 1.2, rng() * 6)));
    });
    spots(12, 0.6).forEach(([x, z]) => bush(x, z, 0.1 + rng() * 0.12, '#46602a')); stones(9, '#9b958a');
  }
  if (type === 'campo') {
    const ear = new THREE.ConeGeometry(0.05, 0.44, 4, 1, true).translate(0, 0.22, 0), step = TAU / 11;
    for (let r = -8; r <= 8; r++) for (let t = -4.2; t < 4.2; t += small ? 0.18 : 0.145) {
      const u = r * step + step / 4 + (rng() - 0.5) * 0.16, v = t + (rng() - 0.5) * 0.1, x = u * ca - v * sa, z = u * sa + v * ca;
      if (edge(x, z) < 0.42 || Math.hypot(x, z) < 1.6) continue;
      const c = mix(rgb('#b98528'), rgb('#efc869'), rng());
      low.push(part(ear, k => c.map(q => q * (0.42 + k * 0.75)), at(x, h(x, z), z, 1, rng() * 6, 0.8 + rng() * 0.5, (rng() - 0.5) * 0.4, (rng() - 0.5) * 0.4)));
    }
  }
  if (type === 'arcilla') {
    const brick = new THREE.BoxGeometry(0.24, 0.09, 0.12);
    spots(2, 2, 1.1, 2.1).forEach(([x, z]) => {
      const M = at(x, h(x, z), z, 1.15, rng() * 3);
      for (let l = 0; l < 4; l++) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++)
        if (l < 3 || i) parts.push(part(brick, mix(rgb('#a4492c'), rgb('#d47a50'), rng()), M.clone().multiply(at((i - 1) * 0.26, 0.045 + l * 0.095, (j - 0.5) * 0.14, 1, (rng() - 0.5) * 0.12))));
    });
    stones(26, '#a5522f'); spots(5, 0.6).forEach(([x, z]) => bush(x, z, 0.08 + rng() * 0.06, '#6d6a34'));
  }
  if (type === 'desierto') { stones(20, '#a98a62'); spots(6, 0.8).forEach(([x, z]) => bush(x, z, 0.08 + rng() * 0.07, '#7d7a48')); }
  return [parts, low].map(l => l.length && mergeGeometries(l));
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
const pixels = (S, fn) => canvasTex(S, S, ctx => {
  const im = ctx.createImageData(S, S);
  for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i += 4) { const c = fn(x / S, y / S); im.data[i] = c[0]; im.data[i + 1] = c[1]; im.data[i + 2] = c[2]; im.data[i + 3] = 255; }
  ctx.putImageData(im, 0, 0);
});

function catan(root, { parts: { set, board }, noise, renderer, scene, small, font }) {
  const land = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }), path = new THREE.MeshStandardMaterial({ color: '#b79b6a', roughness: 1 });
  const solid = m => { m.castShadow = m.receiveShadow = true; return m; };
  set.tiles.forEach((g, i) => {
    g.children[0].material = [path, g.children[0].material[1]];
    terrain(g.userData.tile.type, 300 + i * 13, noise, small).forEach((geo, flat) => {
      if (!geo) return;
      const m = solid(new THREE.Mesh(geo, land));
      m.castShadow = !flat; m.raycast = () => {}; m.position.y = TOP + 0.012; g.add(m);
    });
  });

  // Agua: más clara cerca de la costa, con reflejo.
  const C = R * 5.5, n = noise(71, 26, 26), f = noise(72, 90, 90);
  const map = pixels(small ? 640 : 1024, (u, v) => {
    const X = (u - 0.5) * 2 * C, Z = (v - 0.5) * 2 * C; let e = -99;
    for (const t of board.tiles) { const dx = X - t.x, dz = Z - t.z; if (dx * dx + dz * dz < 90) e = Math.max(e, edge(dx, dz)); }
    const q = f(u, v), dist = -e + (n(u, v) - 0.5) * 0.9, l = 0.86 + q * 0.28;
    const foam = (1 - sm(0, 0.2, Math.abs(dist - 0.32))) * sm(0.45, 0.8, q) * 0.6;
    return mix(mix([122, 170, 150], [22, 98, 108], sm(0, 1.1, dist)), [9, 52, 68], sm(0.9, 3.8, dist)).map(k => k * l * (1 - foam) + 232 * foam);
  });
  const wn = noise(74, 60, 60), wm = noise(75, 130, 130);
  const bump = pixels(1024, (u, v) => { const k = (wn(u, v * 1.6) * 0.65 + wm(u, v * 1.5) * 0.35) * 255; return [k, k, k]; });
  bump.colorSpace = THREE.NoColorSpace;
  for (const t of [map, bump]) { t.repeat.set(1 / (2 * C), 1 / (2 * C)); t.offset.set(0.5, 0.5); }
  const water = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.6, roughness: 0.2 }), rim = new THREE.MeshStandardMaterial({ color: '#7a5a38', roughness: 0.9 });
  root.children.slice(0, 6).forEach(m => (m.material = [water, rim]));

  // Fichas de número, puertos y muelles de madera.
  const side = new THREE.MeshStandardMaterial({ color: '#a87a45', roughness: 0.8 }), faces = {};
  const face = (k, tex) => (faces[k] ??= new THREE.MeshStandardMaterial({ map: tex(), roughness: 0.62 }));
  for (const t of set.tokens) { const k = t.userData.info.n; t.material = [side, face(k, () => burnt(k, font)), side]; }
  for (const m of root.children) if (m.userData.info?.kind === 'port') { const k = m.userData.info.port; m.material = [side, face(k, () => portFace(k, font)), side]; }
  const planks = [], box = new THREE.BoxGeometry(0.62, 0.07, 0.17), rng = makeRng(9);
  for (const p of board.ports) for (const v of [p.a, p.b]) {
    const dx = v.x - p.x, dz = v.z - p.z, L = Math.hypot(dx, dz), ry = Math.atan2(dx, dz);
    for (let s = 1.1; s < L - 0.3; s += 0.225) planks.push(part(box, mix(rgb('#6b4526'), rgb('#a77a48'), rng()), at(p.x + (dx * s) / L, TOP + 0.08, p.z + (dz * s) / L, 1, ry + (rng() - 0.5) * 0.09)));
  }
  root.add(solid(new THREE.Mesh(mergeGeometries(planks), land)));
  // Pintura sobre madera: tono más profundo y brillo de esmalte, no de plástico.
  set.pool.forEach(p => {
    const old = p.road[0].material, o = {}; old.color.getHSL(o);
    const m = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(o.h, Math.min(1, o.s * 1.15), o.l * 0.8), roughness: 0.42, bumpMap: old.bumpMap, bumpScale: 0.6 });
    for (const list of Object.values(p)) for (const x of list) x.material = m;
  });
  set.robber.material = new THREE.MeshStandardMaterial({ color: '#17181a', roughness: 0.32, bumpMap: set.robber.material.bumpMap, bumpScale: 0.5 });

  photoCards(root, set, board, renderer, scene, font);
}

// Todas las cartas de Catán son fotos sacadas en esta misma mesa.
function photoCards(root, set, board, renderer, scene, font) {
  const INK = '#241a12', PAPER = '#efe6d2', cam = new THREE.PerspectiveCamera(24, 1, 1, 200), extra = new THREE.Group();
  const bg = scene.background, expo = renderer.toneMappingExposure, spot = scene.children.find(o => o.isSpotLight), l0 = spot.position.clone(), t0 = spot.target.position.clone();
  scene.background = new THREE.Color('#1d2a2c'); renderer.toneMappingExposure = expo * 0.86; renderer.setPixelRatio(1); root.add(extra);
  set.tokens.forEach(t => (t.visible = false)); set.robber.visible = false;
  const find = (type, k = 0) => set.tiles.filter(o => o.userData.tile.type === type)[k].userData.tile;
  function photo(w, h, [x, y, z], [dx, dy, dz], pieces = []) {
    extra.clear(); pieces.forEach(p => { p.castShadow = p.receiveShadow = true; extra.add(p); });
    spot.position.set(x - 13, 66, z - 15); spot.target.position.set(x, 0, z); spot.target.updateMatrixWorld();
    cam.aspect = w / h; cam.updateProjectionMatrix(); cam.position.set(x + dx, y + dy, z + dz); cam.lookAt(x, y, z);
    renderer.setSize(w * 1.5, h * 1.5, false); renderer.shadowMap.needsUpdate = true; renderer.render(scene, cam);
    const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(renderer.domElement, 0, 0, w, h); return c;
  }
  const mesh = (src, x, y, z, ry = 0) => { const m = new THREE.Mesh(src.geometry, src.material); m.position.set(x, y, z); m.rotation.y = ry; return m; };
  const road = (e, p) => mesh(set.pool[p].road[0], (e.a.x + e.b.x) / 2, TOP + 0.26, (e.a.z + e.b.z) / 2, -Math.atan2(e.b.z - e.a.z, e.b.x - e.a.x));
  const print = (tex, w, h) => { tex.repeat.set(1 / w, 1 / h); tex.offset.set(0.5, 0.5); return tex; };
  const wear = (ctx, w, h) => { const r = makeRng(w + h); for (let i = 0; i < 1400; i++) { ctx.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(60,35,10,.05)'; ctx.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } };
  function card(pic, w, h, cw, ch, name, sub) {
    return print(canvasTex(w, h, ctx => {
      ctx.fillStyle = PAPER; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.roundRect(20, 20, w - 40, pic.height, 14); ctx.clip(); ctx.drawImage(pic, 20, 20); ctx.restore();
      ctx.fillStyle = INK; ctx.textAlign = 'center'; let size = sub ? 54 : 64;
      do ctx.font = `700 ${size--}px ${font}`; while (ctx.measureText(name).width > w - 56);
      ctx.fillText(name, w / 2, sub ? h - 82 : h - 38);
      if (sub) { ctx.font = `500 40px ${font}`; ctx.fillText(sub, w / 2, h - 32); }
      wear(ctx, w, h);
    }), cw, ch);
  }
  const wide = [-1.5, 10.5, 12.5], res = {}, CROP = { madera: [100, 60, 200, 200], arcilla: [90, 60, 200, 200], lana: [60, 250, 150, 150], trigo: [90, 250, 150, 150], mineral: [80, 30, 230, 230] };
  for (const [k, name, type, z] of [['madera', 'Madera', 'bosque', 1], ['arcilla', 'Ladrillo', 'arcilla', 1], ['lana', 'Oveja', 'pradera', 0.62], ['trigo', 'Trigo', 'campo', 1], ['mineral', 'Roca', 'montana', 1]]) {
    const t = find(type), herd = [];
    if (k === 'lana') { // el rebaño posa para la foto
      const m = new THREE.Mesh(mergeGeometries([[-0.75, 0.55, 0.5, 2.1], [0.85, 0.9, 2.7, 1.8], [0.25, -0.75, 0.2, 1.7], [-1.35, -0.9, 3.4, 1.5], [1.5, -0.6, 5.6, 1.5]].flatMap(([x, z2, ry, k2]) => sheep(at(x, 0, z2, k2, ry)))), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }));
      m.position.set(t.x, TOP + 0.03, t.z); herd.push(m);
    }
    res[k] = photo(392, 512, [t.x, 0.2, t.z + 0.3], wide.map(v => v * z), herd); set.cards[k][0].material[0].map = card(res[k], 432, 640, 5.4, 8, name);
  }
  // Desarrollo y premios.
  const TALL = { montana: 9, bosque: 6, arcilla: 2 }, inner = board.edges.filter(e => e.count === 2);
  const cost = (x, z, far) => board.tiles.reduce((n, t) => n + (Math.hypot(t.x - x, t.z - z) < far ? TALL[t.type] || 0 : 0), 0);
  const eCost = new Map(inner.map(e => [e, cost((e.a.x + e.b.x) / 2, (e.a.z + e.b.z) / 2, R * 1.1)]));
  // Recorre todos los caminos de n tramos sin volver a pisar una esquina y se queda con el más despejado.
  const best = n => { let top = null, low = Infinity;
    const walk = (list, end, seen, sum) => {
      if (sum >= low) return;
      if (list.length === n) { low = sum; top = list; return; }
      for (const e of inner) { const next = e.a === end ? e.b : e.b === end ? e.a : null; if (next && !seen.includes(next)) walk([...list, e], next, [...seen, next], sum + eCost.get(e)); }
    };
    for (const e of inner) for (const [p, q] of [[e.a, e.b], [e.b, e.a]]) walk([e], q, [p, q], eCost.get(e));
    return top; };
  const chain = best(5), pair = best(2);
  const mid = l => [l.reduce((n, e) => n + (e.a.x + e.b.x) / 2, 0) / l.length, 0.3, l.reduce((n, e) => n + (e.a.z + e.b.z) / 2, 0) / l.length];
  const sand = find('desierto'), corner = inner.map(e => e.a).sort((p, q) => cost(p.x, p.z, R * 1.1) - cost(q.x, q.z, R * 1.1))[0], wheat = find('campo', 1), peak = find('montana', 1);
  const dev = {
    caballero: ['Caballero', photo(392, 512, [sand.x, 1.5, sand.z], [-4, 5, 13], [mesh(set.robber, sand.x, TOP, sand.z)])],
    punto: ['Un punto', photo(392, 512, [corner.x, 1, corner.z], [-6, 9, 17], [mesh(set.pool[0].city[0], corner.x, TOP, corner.z, 0.35)])],
    caminos: ['Dos caminos', photo(392, 512, mid(pair), [-4, 15, 14], pair.map(e => road(e, 1)))],
    abundancia: ['Abundancia', photo(392, 512, [wheat.x + 2, 0.4, wheat.z + 1.2], [-2, 4, 8])],
    monopolio: ['Monopolio', photo(392, 512, [peak.x, 0.9, peak.z - 1.6], [-3, 4, 12])],
  };
  for (const [k, [name, pic]] of Object.entries(dev)) set.devs[k][0].material[0].map = card(pic, 432, 640, 5.4, 8, name);
  set.awards.road.material[0].map = card(photo(600, 470, mid(chain), [-4, 21, 21], chain.map(e => road(e, 0))), 640, 640, 6.4, 6.4, 'Camino más largo', '2 puntos');
  const guard = [[-1.9, -0.5], [0, 0.7], [1.9, -0.5]].map(([x, z]) => mesh(set.robber, sand.x + x, TOP, sand.z + z));
  set.awards.army.material[0].map = card(photo(600, 470, [sand.x, 1.2, sand.z], [-5, 7, 15], guard), 640, 640, 6.4, 6.4, 'Ejército más grande', '2 puntos');
  // Dorso: el dibujo del tablero, en hueso sobre verde profundo.
  set.cards.dev[0].material[0].map = print(canvasTex(432, 640, ctx => {
    ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 432, 640); ctx.beginPath(); ctx.roundRect(20, 20, 392, 600, 14); ctx.fillStyle = '#16302c'; ctx.fill(); ctx.strokeStyle = ctx.fillStyle = '#dcc797'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
    const k = 15; for (const t of board.tiles) { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; ctx.lineTo(216 + (t.z + R * 0.88 * Math.cos(a)) * (k / 2), 320 + (t.x + R * 0.88 * Math.sin(a)) * (k / 2)); } ctx.closePath(); ctx.stroke(); }
    wear(ctx, 432, 640);
  }), 5.4, 8);
  // Costos: cada recurso se reconoce por la misma foto de su carta.
  root.children.filter(o => o.userData.info?.kind === 'cost').forEach((m, p) => {
    m.material[0].map = print(canvasTex(640, 800, ctx => {
      ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 640, 800); ctx.fillStyle = set.pool[p].road[0].material.color.getStyle(); ctx.fillRect(0, 0, 640, 128);
      ctx.fillStyle = '#fff6e4'; ctx.font = `700 66px ${font}`; ctx.fillText('Construir', 40, 88);
      [['Camino', ['madera', 'arcilla']], ['Casa', ['madera', 'arcilla', 'lana', 'trigo']], ['Ciudad', ['trigo', 'trigo', 'mineral', 'mineral', 'mineral']], ['Desarrollo', ['mineral', 'lana', 'trigo']]].forEach(([name, list], i) => {
        const y = 212 + i * 160; ctx.fillStyle = INK; ctx.font = `700 44px ${font}`; ctx.fillText(name, 40, y - 14);
        list.forEach((k, j) => { const x = 84 + j * 106; ctx.save(); ctx.beginPath(); ctx.arc(x, y + 48, 45, 0, 7); ctx.clip(); ctx.drawImage(res[k], ...CROP[k], x - 46, y + 2, 92, 92); ctx.restore(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(x, y + 48, 45, 0, 7); ctx.stroke(); });
      });
      wear(ctx, 640, 800);
    }), 6.4, 8);
  });
  // El papel no brilla más que la mesa.
  const paper = [...Object.values(set.cards).flat(), ...Object.values(set.devs).flat(), set.awards.road, set.awards.army, ...root.children.filter(o => o.userData.info?.kind === 'cost')];
  for (const m of paper) m.material[0].color.set('#d3c9b6');
  root.remove(extra); root.traverse(o => { for (const m of o.isMesh ? [o.material].flat() : []) m.needsUpdate = true; });
  set.tokens.forEach(t => (t.visible = true)); set.robber.visible = true; spot.position.copy(l0); spot.target.position.copy(t0);
  scene.background = bg; renderer.toneMappingExposure = expo; renderer.shadowMap.needsUpdate = true;
}

// Naipes: trazo más fino, volumen y trama de imprenta en vez de color plano.
function litho(tex) {
  const cv = tex.image, w = cv.width, h = cv.height, ctx = cv.getContext('2d', { willReadFrequently: true }), im = ctx.getImageData(0, 0, w, h), d = im.data, kind = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; kind[i] = r + g + b < 170 ? 0 : r > 236 && g > 228 && b > 205 ? 2 : 1; }
  for (let pass = 0; pass < 2; pass++) {
    const src = kind.slice();
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      if (src[i]) continue;
      const j = [i - 1, i + 1, i - w, i + w].find(q => src[q] === 1);
      if (j === undefined) continue;
      kind[i] = 1; for (let k = 0; k < 3; k++) d[i * 4 + k] = d[j * 4 + k];
    }
  }
  // Desenfoque hecho a mano: Safari no tiene ctx.filter.
  let B = Float32Array.from(kind, k => (k === 1 ? 255 : 0));
  for (let pass = 0; pass < 3; pass++) B = boxBlur(boxBlur(B, w, h, 1, w, 6), h, w, w, 1, 6);
  const r = makeRng(w);
  for (let y = 6; y < h - 6; y++) for (let x = 6; x < w - 6; x++) {
    const i = y * w + x, q = i * 4, grain = (r() - 0.5) * 9;
    if (kind[i] === 1) {
      const lit = (B[i + 6] - B[i - 6] + B[i + w * 6] - B[i - w * 6]) / 150, hatch = lit < -0.14 && (x + y * 2) % 7 < 2.4 ? 0.2 : 0;
      const l = 1.02 + Math.max(-0.62, Math.min(0.42, lit)) - hatch, avg = (d[q] + d[q + 1] + d[q + 2]) / 3;
      for (let k = 0; k < 3; k++) d[q + k] = (d[q + k] * 0.8 + avg * 0.2) * l + (lit > 0.3 ? 14 : 0) + grain;
    } else if (kind[i] === 2) { const v = 0.93 + 0.05 * sm(0, 60, Math.min(x, w - x, y, h - y)); for (let k = 0; k < 3; k++) d[q + k] = d[q + k] * v - k * 5 + grain; }
    else for (let k = 0; k < 3; k++) d[q + k] = [44, 31, 24][k] + grain;
  }
  // Se sube desde memoria y no desde el lienzo: en el iPhone los lienzos a veces llegan vacíos o a medias.
  const out = new THREE.DataTexture(new Uint8Array(d.buffer), w, h);
  for (const k of ['wrapS', 'wrapT', 'minFilter', 'magFilter', 'anisotropy', 'colorSpace', 'flipY']) out[k] = tex[k];
  out.generateMipmaps = true; out.repeat.copy(tex.repeat); out.offset.copy(tex.offset); out.needsUpdate = true;
  tex.dispose(); cv.width = cv.height = 0;
  return out;
}
// Promedio corrido en una dirección: n puntos por línea, separados por `step`; las líneas, por `jump`.
function boxBlur(src, n, lines, step, jump, r) {
  const out = new Float32Array(src.length), size = 2 * r + 1;
  for (let l = 0; l < lines; l++) {
    const at = i => src[l * jump + Math.max(0, Math.min(n - 1, i)) * step];
    let sum = 0;
    for (let i = -r; i <= r; i++) sum += at(i);
    for (let i = 0; i < n; i++) { out[l * jump + i * step] = sum / size; sum += at(i + r + 1) - at(i - r); }
  }
  return out;
}
function lithoAll(root) {
  const seen = new WeakSet();
  return () => root.traverse(o => {
    for (const m of o.isMesh ? [o.material].flat() : []) if (m.map && !seen.has(m)) { seen.add(m); if (m.map.image.width === 416) { m.map = litho(m.map); m.color.set('#f3ead6'); m.roughness = 0.5; } }
  });
}

// Cosas de la mesa: un vaso sobre su posavasos y la caja de fósforos.
function props(root, game) {
  const g = new THREE.Group(), put = (geo, mat, x, y, z, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; g.add(m); return m; };
  const [x, z] = game === 'catan' ? [31, -19] : [25, -15], phys = o => new THREE.MeshPhysicalMaterial({ transparent: true, clearcoat: 1, ...o });
  put(new THREE.CylinderGeometry(3.7, 3.7, 0.22, 48), new THREE.MeshStandardMaterial({ color: '#8d6a43', roughness: 1 }), x, 0.11, z);
  put(new THREE.CylinderGeometry(2.55, 2.3, 4.2, 40), new THREE.MeshStandardMaterial({ color: '#4a1c06', emissive: '#5a1d04', emissiveIntensity: 0.55, roughness: 0.12 }), x, 2.85, z);
  const wall = [[0, 0], [2.5, 0], [2.62, 0.2], [2.98, 8], [2.84, 8.05], [2.46, 0.7], [0, 0.6]].map(p => new THREE.Vector2(...p));
  put(new THREE.LatheGeometry(wall, 48), phys({ color: '#cfd8d4', roughness: 0.04, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false }), x, 0.22, z, false);
  for (const [a, b, c, r] of [[0.7, 4.75, 0.4, 0.4], [-0.9, 4.9, -0.5, 1.1], [0.2, 4.6, -1.2, 2]]) put(new THREE.BoxGeometry(1.35, 1.35, 1.35), phys({ color: '#d9a878', roughness: 0.1, opacity: 0.5 }), x + a, b, z + c, false).rotation.set(r, r * 2, r / 2);
  if (game === 'truco') {
    const label = canvasTex(512, 320, ctx => {
      ctx.fillStyle = '#1d4a45'; ctx.fillRect(0, 0, 512, 320); ctx.strokeStyle = ctx.fillStyle = '#ecd9ae'; ctx.lineWidth = 9; ctx.strokeRect(22, 22, 468, 276);
      for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(256 + (i - 2) * 64, 160); ctx.rotate((i - 2) * 0.12); ctx.fillRect(-7, -58, 14, 150); ctx.beginPath(); ctx.ellipse(0, -72, 15, 23, 0, 0, 7); ctx.fill(); ctx.restore(); }
    });
    const s = new THREE.MeshStandardMaterial({ color: '#5a3a26', roughness: 1 }), t = new THREE.MeshStandardMaterial({ map: label, roughness: 0.8 });
    put(new THREE.BoxGeometry(6.4, 1.6, 4), [s, s, t, t, s, s], -29, 0.8, 17).rotation.y = 0.35;
  }
  root.add(g);
}

export function realize(root, ctx) {
  if (ctx.game === 'catan') catan(root, ctx);
  else { const go = lithoAll(root); go(); ctx.scene.onBeforeRender = go; }
  props(root, ctx.game);
}
