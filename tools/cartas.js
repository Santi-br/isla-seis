// Dibuja las cartas de desarrollo y los dos premios de Catán: arte propio, con la misma estructura que las cartas reales
// (franja de color con el título, ilustración pintada arriba, efecto escrito abajo). Se corre con `npm run dev` abierto:
//   const m = await import('/tools/cartas.js'); const cartas = await m.dibujar();   // { nombre: canvas }
// y cada canvas se guarda como src/baked/<nombre>.webp.
import { icon } from '../src/textures.js';
import { makeRng } from '../src/logic.js';

const INK = '#2a1b12', lerp = (a, b, t) => a + (b - a) * t;
const P = (x, d, fill, m) => { x.save(); if (m) x.transform(...m); x.fillStyle = fill; x.fill(new Path2D(d)); x.restore(); };
const grad = (x, y0, y1, ...cs) => { const g = x.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => g.addColorStop(i / (cs.length - 1), c)); return g; };

function sky(x, W, H, cs, seed, cloud = 'rgba(255,255,255,.5)') {
  x.fillStyle = grad(x, 0, H * 0.75, ...cs); x.fillRect(0, 0, W, H);
  const r = makeRng(seed);
  for (let c = 0; c < 7; c++) { const cx = r() * W, cy = H * (0.06 + r() * 0.32), s = H * (0.05 + r() * 0.06); x.fillStyle = cloud;
    for (let i = 0; i < 12; i++) { x.globalAlpha = 0.16 + r() * 0.2; x.beginPath(); x.ellipse(cx + (r() - 0.5) * s * 6, cy + (r() - 0.5) * s * 0.9, s * (0.6 + r()), s * (0.3 + r() * 0.35), 0, 0, 7); x.fill(); } x.globalAlpha = 1; }
}
function hill(x, W, H, y, amp, seed, top, low, trees = 0) {
  const r = makeRng(seed), a = r() * 6, b = r() * 6, f = u => y + amp * (Math.sin(u * 4 + a) * 0.6 + Math.sin(u * 9 + b) * 0.25);
  x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= 60; i++) x.lineTo((i / 60) * W, f(i / 60)); x.lineTo(W, H); x.closePath(); x.fillStyle = grad(x, y - amp, Math.min(H, y + H * 0.35), top, low); x.fill();
  for (let i = 0; i < trees; i++) { const u = r(), s = H * (0.02 + r() * 0.025), tx = u * W, ty = f(u) + r() * H * 0.05; x.fillStyle = r() > 0.5 ? '#2f4a2a' : '#3f5f31'; for (const [dx, dy, k] of [[0, -1, 1], [-0.7, -0.5, 0.8], [0.7, -0.5, 0.8]]) { x.beginPath(); x.arc(tx + dx * s, ty + dy * s, s * k, 0, 7); x.fill(); } }
  return f;
}
const HORSE = 'M62,118 C70,102 92,99 112,105 C132,111 150,108 163,97 C174,84 184,62 198,44 C203,37 208,30 211,20 L219,33 C228,38 238,50 246,63 C251,71 249,79 241,80 C232,81 226,76 217,75 C212,86 207,98 205,112 C207,126 203,138 195,147 L192,170 L197,197 L194,221 L201,230 L186,230 L184,199 L178,173 L171,153 C150,161 122,161 106,153 C100,163 100,171 93,182 L99,201 L95,221 L101,230 L86,230 L83,203 L75,184 C73,170 66,160 61,148 C55,138 56,128 62,118 Z';
const FAR = 'M180,146 L207,163 L212,187 L203,198 L198,184 L179,166 Z M74,150 L63,182 L53,204 L53,226 L41,230 L40,202 L54,168 Z', TAIL = 'M63,117 C44,122 35,150 40,186 C50,174 58,152 67,138 Z', MANE = 'M211,20 C196,32 178,60 160,98 C172,96 184,86 190,72 C197,60 205,48 213,38 Z';
// Jinete con armadura, escudo y lanza. tone: pelaje; cloth: tela y estandarte.
function rider(x, px, py, s, { coat = ['#7a4a2b', '#3d2214'], cloth = ['#3f5fa8', '#24386c'], rideless = false, flag = true } = {}) {
  const m = [s, 0, 0, s, px, py];
  x.save(); x.transform(...m); x.fillStyle = 'rgba(30,25,10,.35)'; x.beginPath(); x.ellipse(128, 231, 96, 9, 0, 0, 7); x.fill();
  if (!rideless && flag) { x.strokeStyle = '#5a3c22'; x.lineWidth = 5; x.beginPath(); x.moveTo(166, 150); x.lineTo(178, -78); x.stroke(); P(x, 'M178,-74 C150,-84 132,-62 104,-72 C116,-56 110,-46 100,-34 C130,-30 146,-48 175,-36 Z', grad(x, -80, -34, ...cloth)); P(x, 'M178,-96 L184,-76 L172,-76 Z', '#d9dcda'); }
  P(x, FAR, coat[1]); P(x, TAIL, '#24150d'); P(x, HORSE, grad(x, 30, 215, ...coat));
  x.save(); x.clip(new Path2D(HORSE)); x.fillStyle = 'rgba(255,214,160,.28)'; for (const [cx, cy, a, b, t] of [[92, 112, 30, 9, 0.1], [186, 84, 9, 36, 0.55], [232, 60, 13, 7, 0.8], [196, 122, 8, 18, 0]]) { x.beginPath(); x.ellipse(cx, cy, a, b, t, 0, 7); x.fill(); } x.fillStyle = 'rgba(15,8,4,.35)'; x.beginPath(); x.ellipse(138, 160, 46, 12, 0, 0, 7); x.fill(); x.restore();
  P(x, MANE, '#24150d'); x.fillStyle = '#140b06'; x.beginPath(); x.arc(226, 50, 3.2, 0, 7); x.fill();
  x.strokeStyle = '#2b1a10'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(236, 72); x.lineTo(222, 44); x.moveTo(236, 72); x.quadraticCurveTo(190, 92, 158, 84); x.stroke();
  if (!rideless) {
    P(x, 'M112,48 C92,62 70,96 52,122 C76,126 98,120 120,110 Z', grad(x, 48, 124, ...cloth)); // capa
    P(x, 'M96,100 C112,92 148,92 158,100 L160,124 C140,132 112,132 98,124 Z', cloth[1]); // montura
    P(x, 'M124,96 C140,92 156,100 162,116 L158,150 L168,162 L146,162 L144,124 L122,114 Z', grad(x, 96, 162, '#b9bfc1', '#5b6266')); // pierna
    P(x, 'M110,104 C106,80 108,58 116,46 C128,38 144,40 150,50 C156,68 152,90 148,106 Z', grad(x, 40, 106, '#d6dadb', '#737b80')); // peto
    P(x, 'M118,52 C126,46 146,48 150,56 L149,98 L114,98 Z', grad(x, 46, 98, ...cloth));
    P(x, 'M142,52 C154,54 162,68 172,84 L166,92 C152,86 142,74 138,62 Z', grad(x, 50, 92, '#cfd4d6', '#6c7478')); // brazo
    P(x, 'M121,30 C120,12 128,4 137,4 C148,4 154,14 153,28 L150,42 L126,43 Z', grad(x, 4, 43, '#e3e6e6', '#7b8387')); P(x, 'M136,20 L155,20 L154,26 L137,27 Z', '#1f2224'); P(x, 'M136,4 C126,-12 108,-8 98,4 C112,2 124,6 134,12 Z', '#b3372a'); // yelmo y penacho
  }
  x.restore();
}
function cart(x, px, py, s) {
  x.save(); x.transform(s, 0, 0, s, px, py);
  x.strokeStyle = '#5a3a20'; x.lineWidth = 7; x.beginPath(); x.moveTo(-10, 172); x.lineTo(90, 140); x.stroke();
  for (let i = 0; i < 6; i++) P(x, `M${-150 + i * 8},${118 - i * 13} L${-12 - i * 8},${118 - i * 13} L${-12 - i * 8},${129 - i * 13} L${-150 + i * 8},${129 - i * 13} Z`, ['#b98a55', '#a47443', '#c79a63'][i % 3]);
  P(x, 'M-168,126 L4,126 L-8,176 L-156,176 Z', grad(x, 126, 176, '#8a5a33', '#5a381e'));
  for (const wx of [-122, -38]) { x.lineWidth = 9; x.strokeStyle = '#3f2614'; x.beginPath(); x.arc(wx, 190, 38, 0, 7); x.stroke(); x.lineWidth = 5; x.strokeStyle = '#6b4325'; for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4; x.beginPath(); x.moveTo(wx - 36 * Math.cos(a), 190 - 36 * Math.sin(a)); x.lineTo(wx + 36 * Math.cos(a), 190 + 36 * Math.sin(a)); x.stroke(); } }
  x.restore();
}
function road(x, W, H, pts) { // pts: [x, y, ancho] de lejos a cerca
  const L = [], Rr = []; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k <= 12; k++) { const t = k / 12, q = pts.map(p => p), a = q[Math.max(0, i - 1)], b = q[i], c = q[i + 1], d = q[Math.min(q.length - 1, i + 2)], cr = j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); L.push([cr(0) * W - (cr(2) * W) / 2, cr(1) * H]); Rr.unshift([cr(0) * W + (cr(2) * W) / 2, cr(1) * H]); }
  x.beginPath(); [...L, ...Rr].forEach(p => x.lineTo(...p)); x.closePath(); x.fillStyle = grad(x, H * 0.4, H, '#e2c692', '#b98d55'); x.fill(); x.strokeStyle = 'rgba(90,60,25,.45)'; x.lineWidth = W * 0.006; x.stroke();
}
function house(x, px, py, s) { P(x, 'M-20,0 L-20,-22 L20,-22 L20,0 Z', '#e4d3b0', [s, 0, 0, s, px, py]); P(x, 'M-26,-20 L0,-46 L26,-20 Z', '#a5452c', [s, 0, 0, s, px, py]); P(x, 'M-5,0 L-5,-13 L5,-13 L5,0 Z', '#5a3a20', [s, 0, 0, s, px, py]); }
// Pincelada: repasa el dibujo con trazos cortos del mismo color, para que se vea pintado y no recortado.
function paint(x, W, H, seed, size = 1) {
  const src = x.getImageData(0, 0, W, H).data, r = makeRng(seed);
  x.lineCap = 'round';
  for (const [n, len, w, al] of [[5200, 15, 5.5, 0.42], [15000, 7, 2.4, 0.6]]) for (let i = 0; i < n; i++) {
    const px = r() * W, py = r() * H, o = ((py | 0) * W + (px | 0)) * 4, j = (r() - 0.5) * 26, a = Math.sin(px * 0.012) + Math.cos(py * 0.015) + (r() - 0.5) * 0.7, l = len * size * (0.5 + r());
    x.strokeStyle = `rgba(${src[o] + j},${src[o + 1] + j},${src[o + 2] + j * 0.8},${al})`; x.lineWidth = w * size * (0.6 + r() * 0.7);
    x.beginPath(); x.moveTo(px - (Math.cos(a) * l) / 2, py - (Math.sin(a) * l) / 2); x.lineTo(px + (Math.cos(a) * l) / 2, py + (Math.sin(a) * l) / 2); x.stroke();
  }
}

const SCENES = {
  caballero(x, W, H) {
    sky(x, W, H, ['#5b8fc0', '#a9cbdc', '#f0e3c0'], 3); hill(x, W, H, H * 0.6, H * 0.05, 4, '#8fa9a4', '#6f8f7c'); hill(x, W, H, H * 0.7, H * 0.05, 8, '#7f9a52', '#4f6d34', 16);
    for (const [px, h] of [[0.1, 0.17], [0.15, 0.24], [0.21, 0.16]]) { x.fillStyle = '#9a9690'; x.fillRect(W * px, H * (0.66 - h), W * 0.045, H * h); P(x, 'M-8,0 L0,-26 L8,0 Z', '#7a3b2e', [W / 260, 0, 0, W / 260, W * (px + 0.0225), H * (0.66 - h)]); }
    hill(x, W, H, H * 0.86, H * 0.03, 12, '#86943f', '#4c5b26'); const s = H / 335; paint(x, W, H, 5, W / 560); rider(x, W * 0.5 - 140 * s, H * 0.93 - 230 * s, s, {});
  },
  caminos(x, W, H) {
    sky(x, W, H, ['#7fb0cf', '#cfe0d8', '#f4e8c4'], 21); hill(x, W, H, H * 0.44, H * 0.06, 14, '#9db59a', '#7c9c70'); hill(x, W, H, H * 0.54, H * 0.06, 17, '#8fae55', '#5f8338', 14); house(x, W * 0.76, H * 0.55, W / 620);
    hill(x, W, H, H * 0.68, H * 0.04, 33, '#9ab552', '#52742c', 6); road(x, W, H, [[0.7, 0.53, 0.015], [0.55, 0.6, 0.035], [0.72, 0.7, 0.07], [0.42, 0.83, 0.17], [0.55, 1.05, 0.42]]);
    paint(x, W, H, 9, W / 560); const s = W / 640; cart(x, W * 0.36, H * 0.9 - 228 * s, s); rider(x, W * 0.41, H * 0.9 - 230 * s, s, { rideless: true, coat: ['#a87a4c', '#5c3b20'] });
  },
  abundancia(x, W, H) {
    sky(x, W, H, ['#5a4a7c', '#c9708a', '#f6b566', '#ffe2a0'], 41, 'rgba(255,205,170,.6)'); x.fillStyle = '#fff0b8'; x.beginPath(); x.arc(W * 0.7, H * 0.43, W * 0.07, 0, 7); x.fill();
    hill(x, W, H, H * 0.52, H * 0.04, 6, '#7a5a78', '#5c4a52'); hill(x, W, H, H * 0.62, H * 0.03, 19, '#d9a540', '#8a5a20');
    const r = makeRng(8); for (let i = 0; i < 700; i++) { const px = r() * W, py = H * (0.64 + r() * 0.3); x.strokeStyle = r() > 0.5 ? '#f0c65c' : '#a8741f'; x.lineWidth = 2; x.beginPath(); x.moveTo(px, py); x.lineTo(px + 3, py - H * 0.05); x.stroke(); }
    paint(x, W, H, 14, W / 560);
    const crate = (cx, cy, w, h, res, n) => { for (let i = 0; i < n; i++) icon(x, res, cx + (i - (n - 1) / 2) * w * 0.42, cy - h * 0.72 - (i % 2) * h * 0.2, w * 0.66); for (let i = 0; i < 3; i++) { x.fillStyle = ['#a8733f', '#8d5c30', '#744824'][i]; x.fillRect(cx - w / 2, cy - h * 0.62 + (i * h) / 3.3, w, h / 3.6); } x.fillStyle = '#5a381e'; for (const k of [-0.5, 0.42]) x.fillRect(cx + k * w, cy - h * 0.66, w * 0.08, h * 1); };
    crate(W * 0.27, H * 0.72, W * 0.36, H * 0.22, 'madera', 2); crate(W * 0.73, H * 0.72, W * 0.36, H * 0.22, 'arcilla', 2); crate(W * 0.5, H * 0.91, W * 0.42, H * 0.25, 'trigo', 3);
  },
  monopolio(x, W, H) {
    x.fillStyle = grad(x, 0, H, '#5a3a22', '#2f1c10'); x.fillRect(0, 0, W, H); const r = makeRng(70); for (let i = 0; i < 160; i++) { x.strokeStyle = r() > 0.5 ? 'rgba(20,10,4,.35)' : 'rgba(190,130,80,.15)'; x.lineWidth = 1 + r() * 4; const y = r() * H; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(W * 0.3, y + 14, W * 0.6, y - 14, W, y + 6); x.stroke(); }
    x.save(); x.translate(W / 2, H * 0.5); x.rotate(-0.04); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = W * 0.04; x.shadowOffsetY = W * 0.015; const a = W * 0.42, b = H * 0.42; x.beginPath(); for (let i = 0; i <= 80; i++) { const t = i / 20, side = Math.min(3, t | 0), u = t - side, j = (r() - 0.5) * W * 0.013; const [px, py] = [[lerp(-a, a, u), -b + j], [a + j, lerp(-b, b, u)], [lerp(a, -a, u), b + j], [-a + j, lerp(b, -b, u)]][side]; x.lineTo(px, py); } x.closePath(); x.fillStyle = grad(x, -b, b, '#f2dfae', '#d3ad6b'); x.fill(); x.shadowColor = 'transparent';
    x.strokeStyle = 'rgba(95,55,20,.75)'; for (let l = 0; l < 6; l++) { const y = -b * 0.68 + l * b * 0.17; x.lineWidth = W * 0.006; x.beginPath(); const end = l === 5 ? a * 0.1 : a * 0.8; for (let px = -a * 0.8; px < end; px += W * 0.011) x.lineTo(px, y + (r() - 0.5) * H * 0.02); x.stroke(); }
    ['madera', 'arcilla', 'lana', 'trigo', 'mineral'].forEach((k, i) => icon(x, k, (i - 2) * a * 0.37, b * 0.36, W * 0.135));
    x.fillStyle = '#9c2418'; x.beginPath(); for (let i = 0; i < 22; i++) { const t = (i / 22) * 6.283, q = W * (0.062 + r() * 0.012); x.lineTo(a * 0.66 + q * Math.cos(t), b * 0.78 + q * Math.sin(t)); } x.closePath(); x.fill(); x.strokeStyle = '#d2604e'; x.lineWidth = W * 0.008; x.beginPath(); for (let i = 0; i <= 6; i++) { const t = (i * Math.PI) / 3; x.lineTo(a * 0.66 + W * 0.036 * Math.cos(t), b * 0.78 + W * 0.036 * Math.sin(t)); } x.stroke(); x.restore();
  },
  punto(x, W, H) {
    x.fillStyle = grad(x, 0, H, '#5b3c26', '#3a2416'); x.fillRect(0, 0, W, H); const r = makeRng(15), T = ['#8c2f26', '#2f5a4a', '#33507e', '#a9792c', '#6b3a5e', '#c9b38a', '#4a2f1e'];
    for (const [x0, x1] of [[0.02, 0.34], [0.66, 0.98]]) for (let s = 0; s < 6; s++) { const yb = H * (0.13 + s * 0.14); x.fillStyle = '#241409'; x.fillRect(W * x0, yb - H * 0.12, W * (x1 - x0), H * 0.12); for (let px = W * x0 + 3; px < W * x1 - W * 0.025;) { const bw = W * (0.014 + r() * 0.018), bh = H * (0.075 + r() * 0.035); x.fillStyle = T[(r() * T.length) | 0]; x.fillRect(px, yb - bh, bw, bh); x.fillStyle = 'rgba(255,225,150,.6)'; x.fillRect(px, yb - bh * 0.78, bw, H * 0.005); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(px + bw * 0.75, yb - bh, bw * 0.25, bh); px += bw + 1; } x.fillStyle = '#8a5b34'; x.fillRect(W * x0, yb, W * (x1 - x0), H * 0.018); }
    const cx = W / 2, w = W * 0.12, y0 = H * 0.24, y1 = H * 0.62; x.beginPath(); x.moveTo(cx - w, y1); x.lineTo(cx - w, y0); x.arc(cx, y0, w, Math.PI, 0); x.lineTo(cx + w, y1); x.closePath(); x.fillStyle = grad(x, y0 - w, y1, '#cfe6ee', '#fff1c0'); x.fill(); x.strokeStyle = '#a58a63'; x.lineWidth = W * 0.02; x.stroke(); x.lineWidth = W * 0.008; for (const k of [0.33, 0.66]) { x.beginPath(); x.moveTo(cx - w, lerp(y0, y1, k)); x.lineTo(cx + w, lerp(y0, y1, k)); x.stroke(); } x.beginPath(); x.moveTo(cx, y0 - w); x.lineTo(cx, y1); x.stroke();
    const g = x.createRadialGradient(cx, H * 0.4, 0, cx, H * 0.5, W * 0.6); g.addColorStop(0, 'rgba(255,232,170,.6)'); g.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); paint(x, W, H, 23, W / 620);
    x.fillStyle = grad(x, H * 0.82, H, '#a06a3a', '#5a3519'); x.fillRect(W * 0.08, H * 0.82, W * 0.84, H * 0.2); x.fillStyle = '#c48a50'; x.fillRect(W * 0.05, H * 0.8, W * 0.9, H * 0.035);
    P(x, 'M0,0 C-20,-14 -52,-14 -72,-4 L-72,-50 C-52,-60 -20,-58 0,-44 Z', '#f6ead0', [W / 330, 0, 0, W / 330, cx, H * 0.82]); P(x, 'M0,0 C20,-14 52,-14 72,-4 L72,-50 C52,-60 20,-58 0,-44 Z', '#e6d3ab', [W / 330, 0, 0, W / 330, cx, H * 0.82]); x.strokeStyle = 'rgba(80,50,25,.5)'; x.lineWidth = 2; for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const y = H * 0.82 - (W / 330) * (40 - i * 5.5); x.beginPath(); x.moveTo(cx + s * W * 0.035, y); x.lineTo(cx + s * W * 0.185, y - (W / 330) * 6); x.stroke(); }
    x.fillStyle = '#f3ead2'; x.fillRect(W * 0.8, H * 0.66, W * 0.03, H * 0.14); x.fillStyle = '#ffd25a'; x.beginPath(); x.ellipse(W * 0.815, H * 0.63, W * 0.011, H * 0.032, 0, 0, 7); x.fill();
  },
  road(x, W, H) {
    sky(x, W, H, ['#6fa5cc', '#c4dcdc', '#f6eac8'], 51); hill(x, W, H, H * 0.38, H * 0.07, 24, '#a4bba6', '#86a583'); hill(x, W, H, H * 0.48, H * 0.05, 27, '#9ab862', '#6a8d3f', 18); for (const [a, b, s] of [[0.18, 0.5, 1], [0.24, 0.52, 0.8], [0.85, 0.47, 0.9]]) house(x, W * a, H * b, (W / 800) * s);
    hill(x, W, H, H * 0.64, H * 0.04, 43, '#a3bd58', '#54772d', 7); road(x, W, H, [[0.2, 0.5, 0.012], [0.42, 0.55, 0.025], [0.3, 0.63, 0.04], [0.68, 0.72, 0.075], [0.4, 0.88, 0.15], [0.5, 1.08, 0.36]]);
    paint(x, W, H, 29, W / 640); const s = W / 700; cart(x, W * 0.38, H * 0.94 - 228 * s, s); rider(x, W * 0.43, H * 0.94 - 230 * s, s, { rideless: true, coat: ['#8a5a36', '#452a17'] });
  },
  army(x, W, H) {
    sky(x, W, H, ['#4f7fb4', '#a4c6da', '#f3dfb6'], 61); hill(x, W, H, H * 0.62, H * 0.06, 34, '#90a88c', '#6d8a62'); hill(x, W, H, H * 0.74, H * 0.04, 37, '#93984a', '#59652c', 9); hill(x, W, H, H * 0.88, H * 0.02, 47, '#a08e45', '#5e4f22'); paint(x, W, H, 39, W / 640);
    const s = H / 430; for (const [px, k, coat, cloth] of [[0.24, 0.86, ['#4b3324', '#22150d'], ['#b8402c', '#6f1f16']], [0.78, 0.86, ['#b9a083', '#6d583f'], ['#d29a2c', '#8a5c14']], [0.5, 1.04, ['#7a4a2b', '#3d2214'], ['#3f5fa8', '#24386c']]]) rider(x, W * px - 130 * s * k, H * (k > 1 ? 0.97 : 0.9) - 230 * s * k, s * k, { coat, cloth });
  },
};

// Pergamino del marco y del recuadro de texto.
function parchment(x, X, Y, W, H, seed, base = '#e6cf9f') {
  const r = makeRng(seed); x.fillStyle = base; x.fillRect(X, Y, W, H);
  for (let i = 0; i < 900; i++) { x.fillStyle = r() > 0.5 ? 'rgba(255,248,220,.06)' : 'rgba(110,70,25,.028)'; const s = 4 + r() * 34; x.beginPath(); x.ellipse(X + r() * W, Y + r() * H, s, s * 0.5, r() * 3, 0, 7); x.fill(); }
}
const wrap = (x, text, max) => text.split(' ').reduce((l, w) => { const t = `${l.at(-1)} ${w}`.trim(); if (x.measureText(t).width > max) l.push(w); else l[l.length - 1] = t; return l; }, ['']);
const sun = (x, cx, cy, r) => { x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fillStyle = grad(x, cy - r, cy + r, '#c8412a', '#f2a63a', '#7b9440'); x.fill(); x.clip(); x.fillStyle = '#ffe08a'; x.beginPath(); x.arc(cx, cy + r * 0.12, r * 0.42, 0, 7); x.fill(); x.fillStyle = '#6d8a3a'; x.fillRect(cx - r, cy + r * 0.3, r * 2, r); x.restore(); x.lineWidth = r * 0.12; x.strokeStyle = '#7a4a1c'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };

const DEV = {
  caballero: ['Caballero', ['#a99bd0', '#7a68ac'], 'Mové el ladrón y robale 1 carta a un rival que toque ese terreno.'],
  caminos: ['Dos caminos', ['#8fbf78', '#55883f'], 'Poné 2 caminos gratis.'],
  abundancia: ['Abundancia', ['#8fbf78', '#55883f'], 'Tomá del banco 2 cartas de recursos a elección.'],
  monopolio: ['Monopolio', ['#8fbf78', '#55883f'], 'Nombrá un recurso. Todos te dan las cartas que tengan de ese.'],
  punto: ['Biblioteca', ['#f0b060', '#c97a26'], '1 punto', true],
};
export async function dibujar() {
  await Promise.all(['Titulo', '"Instrument Sans Variable"'].map(f => document.fonts.load(`600 40px ${f}`, 'Aá8')));
  const out = {};
  for (const [key, [name, bar, text, point]] of Object.entries(DEV)) {
    const W = 648, H = 960, [c, x] = canvas(W, H), [pc, px] = canvas(548, 520), m = 50; SCENES[key](px, 548, 520);
    parchment(x, 0, 0, W, H, key.length * 7); x.strokeStyle = '#8a6330'; x.lineWidth = 3; x.beginPath(); x.roundRect(24, 24, W - 48, H - 48, 22); x.stroke();
    x.fillStyle = grad(x, 40, 124, ...bar); x.beginPath(); x.roundRect(38, 38, W - 76, 88, [14, 14, 0, 0]); x.fill(); x.strokeStyle = 'rgba(50,30,10,.6)'; x.stroke();
    x.fillStyle = bar[1]; x.fillRect(48, 48, 68, 68); x.strokeStyle = '#fff3d6'; x.lineWidth = 4; x.beginPath(); for (let i = 0; i <= 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; x.lineTo(82 + 24 * Math.cos(a), 82 + 24 * Math.sin(a)); } x.closePath(); x.stroke();
    x.fillStyle = INK; x.textAlign = 'center'; x.font = '400 56px Titulo'; x.fillText(name, W / 2 + 36, 101);
    x.drawImage(pc, m, 134); 
    // Recuadro de texto con el borde de arriba en arco, sobre la ilustración.
    x.save(); x.beginPath(); x.moveTo(m, 650); x.quadraticCurveTo(W / 2, 556, W - m, 650); x.lineTo(W - m, H - 44); x.lineTo(m, H - 44); x.closePath(); x.clip(); parchment(x, m, 540, W - 2 * m, 400, 5, '#f3e6c6'); x.restore();
    x.strokeStyle = '#8a6330'; x.lineWidth = 5; x.beginPath(); x.moveTo(m, 650); x.quadraticCurveTo(W / 2, 556, W - m, 650); x.stroke(); x.lineWidth = 4; x.strokeRect(m, 134, W - 2 * m, H - 178);
    x.fillStyle = INK;
    if (point) { x.font = '400 78px Titulo'; x.fillText(text, W / 2, 728); sun(x, W / 2, 822, 58); }
    else { x.font = '600 44px "Instrument Sans Variable"'; const l = wrap(x, text, W - 150); l.forEach((t, i) => x.fillText(t, W / 2, 776 - ((l.length - 1) / 2) * 54 + i * 54 + 6)); }
    out[`carta-${key}`] = c;
  }
  for (const [key, name, text] of [['road', 'Camino más largo', 'Para quien tenga la ruta más larga, desde 5 caminos seguidos.'], ['army', 'Ejército más grande', 'Para quien tenga más caballeros jugados, desde 3.']]) {
    const W = 792, H = 960, [c, x] = canvas(W, H), [pc, px] = canvas(700, 520); SCENES[key](px, 700, 520);
    parchment(x, 0, 0, W, H, key.length * 11); x.strokeStyle = '#8a6330'; x.lineWidth = 3; x.strokeRect(24, 24, W - 48, H - 48); x.drawImage(pc, 46, 46); x.lineWidth = 6; x.strokeRect(46, 46, 700, 520);
    x.fillStyle = INK; x.textAlign = 'center'; x.font = '400 68px Titulo'; x.fillText(name, W / 2, 648); x.fillStyle = '#9c2f1c'; x.font = '400 56px Titulo'; x.fillText('2 puntos', W / 2, 722);
    x.fillStyle = INK; x.font = '600 36px "Instrument Sans Variable"'; wrap(x, text, W - 150).forEach((t, i) => x.fillText(t, W / 2, 780 + i * 43)); for (const k of [-1, 1]) sun(x, W / 2 + k * 40, 884, 32);
    out[`premio-${key}`] = c;
  }
  return out;
}
