import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { R, makeRng } from './logic.js';
import * as T from './textures.js';
import { art } from './art.js';
import { matte } from './matte.js';

export const PLAYERS = ['#0f8f8a', '#ee6a4d', '#6f3b72', '#e2a51f'];
export const TOP = 0.24; // altura de la cara superior del tablero
const CARD = { w: 5.4, h: 8 };

export function createSet(board, small) {
  const BIG = small ? 1.2 : 1, tokenScale = small ? 1.3 : 1; // en pantalla chica, piezas y números un poco más grandes
  const root = new THREE.Group();
  const picks = [], tiles = [], tokens = [], dice = [];
  const edgeMat = matte({ color: '#b9ab92' });
  const paperEdge = matte({ color: '#e6e3d6' });
  const grain = T.grainTex();
  const wood = color => new THREE.MeshPhysicalMaterial({ color, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.45, bumpMap: grain, bumpScale: 0.22 });
  const paint = PLAYERS.map(wood);
  // El papel no brilla más que la mesa.
  const printed = (name, w, h) => { const map = art(name); map.repeat.set(1 / w, 1 / h); map.offset.set(0.5, 0.5); return matte({ map, color: '#d3c9b6' }); };

  function add(obj, data, parent = root) {
    obj.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
    if (data) { obj.userData.info = data; picks.push(obj); }
    parent.add(obj);
    return obj;
  }
  // Recuerda el lugar de reserva de cada pieza, para poder volver.
  const home = m => { m.userData.home = { x: m.position.x, y: m.position.y, z: m.position.z, ry: m.rotation.y }; return m; };
  function slabGeo(pts, h, bevel = 0.045) {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: h - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2 });
    g.translate(0, 0, bevel); g.rotateX(-Math.PI / 2);
    return g;
  }
  const hexPts = r => [...Array(6)].map((_, k) => { const a = Math.PI / 6 + (k * Math.PI) / 3; return new THREE.Vector2(r * Math.cos(a), r * Math.sin(a)); });

  // Marco de mar, en seis piezas de cartón como las de una caja real.
  const C = R * 5.5, ap = C * Math.cos(Math.PI / 6);
  const ring = board.coast.map(v => ({ a: (Math.atan2(-v.z, v.x) + Math.PI * 2) % (Math.PI * 2), p: new THREE.Vector2(v.x, -v.z) }));
  for (let k = 0; k < 6; k++) {
    const a0 = Math.PI / 6 + (k * Math.PI) / 3, a1 = a0 + Math.PI / 3, am = (a0 + a1) / 2, at = (r, a) => new THREE.Vector2(r * Math.cos(a), r * Math.sin(a));
    const inner = ring.map(v => ({ p: v.p, a: v.a < a0 - 0.001 ? v.a + Math.PI * 2 : v.a })).filter(v => v.a <= a1 + 0.001).sort((p, q) => q.a - p.a).map(v => v.p);
    const m = new THREE.Mesh(slabGeo([at(ap, a0), at(C, am), at(ap, a1), ...inner], TOP), [edgeMat, edgeMat]);
    add(m).renderOrder = 6; // el mar, después de lo que tiene encima
  }
  const portGeo = new THREE.CylinderGeometry(1.05, 1.05, 0.12, 48);
  portGeo.rotateY(Math.PI / 2); // endereza el dibujo de la tapa
  for (const p of board.ports) {
    const m = new THREE.Mesh(portGeo, edgeMat);
    m.position.set(p.x, TOP + 0.06, p.z);
    add(m, { kind: 'port', port: p.kind });
  }

  // Terrenos y números.
  const hexGeo = slabGeo(hexPts(R - 0.035), TOP), tokenGeo = new THREE.CylinderGeometry(1.32, 1.32, 0.22, 6);
  tokenGeo.rotateY(Math.PI / 2);
  for (const t of board.tiles) {
    const g = new THREE.Group();
    g.position.set(t.x, 0, t.z);
    g.userData.tile = t;
    add(new THREE.Mesh(hexGeo, [edgeMat, edgeMat]), { kind: 'tile', type: t.type, n: t.n }, g).renderOrder = 5;
    if (t.n) {
      const tk = new THREE.Mesh(tokenGeo, edgeMat);
      tk.position.y = TOP + (small ? 0.3 : 0.11); tk.scale.setScalar(tokenScale);
      add(tk, { kind: 'token', n: t.n }, g);
      tokens.push(tk);
    }
    root.add(g); tiles.push(g);
  }

  // Piezas de madera, con silueta propia.
  const extrude = (pts, d) => {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(...p))), { depth: d - 0.12, bevelSize: 0.06, bevelThickness: 0.06, bevelOffset: -0.06, bevelSegments: 3 });
    g.translate(0, 0, -(d - 0.12) / 2);
    return g;
  };
  // Casa: cabaña de techo inclinado con chimenea. Ciudad: cabaña más torre.
  const townGeo = extrude([[-0.72, 0], [0.72, 0], [0.72, 0.78], [0.42, 0.98], [0.42, 1.36], [0.12, 1.36], [0.12, 1.18], [-0.3, 1.46], [-0.72, 0.98]], 1.1);
  const cityGeo = extrude([[-1.2, 0], [1.2, 0], [1.2, 0.95], [0.66, 1.4], [0.02, 0.98], [0.02, 1.95], [-0.32, 1.95], [-0.32, 1.72], [-0.86, 1.72], [-0.86, 1.95], [-1.2, 1.95]], 1.15);
  const roadGeo = new RoundedBoxGeometry(2.85, 0.52, 0.56, 4, 0.14);
  const make = (geo, player, kind, x, y, z, ry) => { const m = new THREE.Mesh(geo, paint[player]); m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(BIG); return add(m, { kind, player }); };
  const rng = makeRng(31);

  // Ladrón: figura torneada con sombrero de ala ancha.
  const robber = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.82, 0], [0.86, 0.1], [0.8, 0.24], [0.56, 0.6], [0.42, 1.25], [0.4, 1.5], [0.98, 1.6], [1.02, 1.68], [0.96, 1.75], [0.52, 1.82], [0.46, 2.25], [0.34, 2.4], [0, 2.44]].map(p => new THREE.Vector2(...p)), 56), wood('#2b2f33'));
  robber.scale.setScalar(BIG); add(robber, { kind: 'robber' });

  // Cartas.
  const roundRect = (w, h, r = 0.35) => {
    const pts = [];
    for (const [cx, cy, s] of [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 1], [-w / 2 + r, -h / 2 + r, 2], [w / 2 - r, -h / 2 + r, 3]])
      for (let i = 0; i <= 6; i++) { const a = ((s + i / 6) * Math.PI) / 2; pts.push(new THREE.Vector2(cx + r * Math.cos(a), cy + r * Math.sin(a))); }
    return pts;
  };
  const cardGeo = slabGeo(roundRect(CARD.w, CARD.h), 0.05, 0.008);
  const resMat = Object.fromEntries(Object.keys(T.RES_COLOR).map(r => [r, printed(`carta-${r}`, CARD.w, CARD.h)]));
  const deckTop = {};
  function deck(face, count, x, z, data) {
    deckTop[data.res || 'dev'] = { x, y: count * 0.056 + 0.03, z, ry: 0 };
    // El mazo es un solo bloque con la carta de arriba aparte: se dibuja mucho más rápido.
    const g = new THREE.Group(), block = [];
    for (let i = 0; i < count; i++) {
      const c = new THREE.Mesh(cardGeo, [face, paperEdge]);
      c.position.set((rng() - 0.5) * 0.14, i * 0.056, (rng() - 0.5) * 0.14); c.rotation.y = (rng() - 0.5) * 0.03;
      if (i === count - 1) g.add(c);
      else { c.updateMatrix(); block.push(cardGeo.clone().applyMatrix4(c.matrix)); }
    }
    g.add(new THREE.Mesh(mergeGeometries(block), paperEdge));
    g.position.set(x, 0, z);
    return add(g, data);
  }
  Object.keys(resMat).forEach((r, i) => deck(resMat[r], 14, -40 + (i % 2) * 6.6, -12 + Math.floor(i / 2) * 9.4, { kind: 'deck', res: r }));
  const devMat = printed('carta-dorso', CARD.w, CARD.h);
  deck(devMat, 18, 40, -12, { kind: 'dev' });
  const awards = {};
  const awardGeo = slabGeo(roundRect(6.6, 8), 0.12, 0.02);
  for (const [which, z] of [['road', -3.4], ['army', 5.2]]) {
    const m = new THREE.Mesh(awardGeo, [printed(`premio-${which}`, 6.6, 8), edgeMat]);
    m.position.set(40, 0, z); m.rotation.y = (rng() - 0.5) * 0.08; add(m, { kind: 'award', which });
    awards[which] = home(m);
  }
  // Cartas sueltas: esperan ocultas sobre su mazo hasta que alguien las recibe.
  const loose = (face, from, data) => {
    const m = add(new THREE.Mesh(cardGeo, [face, paperEdge]), data), d = deckTop[from];
    m.position.set(d.x, d.y, d.z); m.visible = false;
    return home(m);
  };
  const cards = {}, devs = {};
  for (const r of Object.keys(resMat)) cards[r] = [...Array(5)].map(() => loose(resMat[r], r, { kind: 'hand' }));
  cards.dev = [loose(devMat, 'dev', { kind: 'dev' })];
  for (const [k, n] of [['caballero', 3], ['punto', 1], ['caminos', 1], ['abundancia', 1], ['monopolio', 1]]) {
    const face = printed(`carta-${k}`, CARD.w, CARD.h);
    devs[k] = [...Array(n)].map(() => loose(face, 'dev', { kind: 'dev' }));
  }

  // Reserva de cada jugador, ordenada en su lugar de la mesa.
  const pool = [];
  const costGeo = slabGeo(roundRect(6.4, 8), 0.1, 0.02);
  [[-26, 30, 0], [26, 30, 0], [26, -30, Math.PI], [-26, -30, Math.PI]].forEach(([x, z, ry], p) => {
    const at = (dx, dz) => (ry ? [x - dx, z - dz] : [x + dx, z + dz]);
    const jig = () => (rng() - 0.5) * 0.1;
    const mine = (pool[p] = { road: [], town: [], city: [] });
    for (let i = 0; i < 15; i++) { const [px, pz] = at(-1.6 + i * 0.86, 3.4); mine.road.push(home(make(roadGeo, p, 'road', px, 0.26, pz, Math.PI / 2 + jig()))); }
    for (let i = 0; i < 5; i++) { const [px, pz] = at(-1.2 + i * 2.1, -0.6); mine.town.push(home(make(townGeo, p, 'town', px, 0, pz, ry + jig()))); }
    for (let i = 0; i < 4; i++) { const [px, pz] = at(-0.8 + i * 3, -3.4); mine.city.push(home(make(cityGeo, p, 'city', px, 0, pz, ry + jig()))); }
    const c = new THREE.Mesh(costGeo, [printed(`costos-${p}`, 6.4, 8), edgeMat]), [cx, cz] = at(-7, 0.6);
    c.position.set(cx, 0, cz); c.rotation.y = ry + jig() * 0.6; add(c, { kind: 'cost' });
  });

  // Dados: las caras opuestas suman 7.
  const dieGeo = new RoundedBoxGeometry(1.7, 1.7, 1.7, 5, 0.24);
  [['#f4efe0', INKY], ['#c93c2b', '#fff4e2']].forEach(([bg, fg], i) => {
    const m = new THREE.Mesh(dieGeo, [3, 4, 1, 6, 2, 5].map(n => new THREE.MeshPhysicalMaterial({ map: T.dieFace(n, bg, fg), roughness: 0.6, specularIntensity: 0.25 })));
    const size = small ? 1.5 : 1.4;
    m.position.set(38.6 + i * 3.4, 0.85 * size, 12.5 + i * 1.1); m.rotation.y = 0.3 + i * 0.7; m.scale.setScalar(size);
    dice.push(add(m, { kind: 'dice' }));
  });
  return { root, picks, tiles, tokens, dice, robber, pool, cards, devs, awards, deckTop, tokenScale };
}
const INKY = '#1d2b2a';

const X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1);
const UP = { 1: [X, 0], 6: [X, Math.PI], 3: [Z, Math.PI / 2], 4: [Z, -Math.PI / 2], 2: [X, -Math.PI / 2], 5: [X, Math.PI / 2] };
export function dieQuaternion(value, yaw) {
  return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw).multiply(new THREE.Quaternion().setFromAxisAngle(...UP[value]));
}
