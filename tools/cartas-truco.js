// Dibuja las cartas españolas del truco, con diseño propio. Se corre con `npm run dev` abierto:
//   const m = await import('/tools/cartas-truco.js'); const cartas = await m.dibujar();   // { nombre: canvas }
// y cada canvas se guarda como src/baked/<nombre>.webp.
// El volumen se calcula con decimales y a triple tamaño, y recién al final se achica: hecho con 8 bits quedaba
// un borde serruchado blanco y negro alrededor de cada dibujo, que titilaba al moverse la carta.
import { INK } from '../src/textures.js';
import { num, suit } from '../src/truco/rules.js';

const FONT = '"Instrument Sans Variable"';
const K = 3; // cuántas veces más grande se dibuja antes de achicar
const W = 416, H = 640;
const PAPER = '#f6f1e2', RED = '#c8372b', BLUE = '#23508f', GOLD = '#eeb02c', GREEN = '#3c7d3f', SKIN = '#efc29a', WINE = '#8c2230', WOOD = '#bd7a3c';
const line = (ctx, w = 5, c = INK) => { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineJoin = ctx.lineCap = 'round'; ctx.stroke(); };
function shape(ctx, pts, fill, w = 5) {
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill(); if (w) line(ctx, w);
}
function disc(ctx, x, y, r, fill, w = 5) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = fill; ctx.fill(); if (w) line(ctx, w); }
function path(ctx, d, fill, w = 5) { const p = new Path2D(d); ctx.fillStyle = fill; ctx.fill(p); if (w) { ctx.lineWidth = w; ctx.strokeStyle = INK; ctx.lineJoin = ctx.lineCap = 'round'; ctx.stroke(p); } }

// Cada palo ocupa unos 150 de alto, centrado en 0,0.
const PIP = {
  o(ctx) {
    disc(ctx, 0, 0, 54, GOLD); disc(ctx, 0, 0, 41, '#fbd86c', 4);
    for (let i = 0; i < 8; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 4); shape(ctx, [[0, -34], [8, -14], [-8, -14]], RED, 0); ctx.restore(); }
    disc(ctx, 0, 0, 14, RED, 4); disc(ctx, 0, 0, 5, GOLD, 0);
  },
  c(ctx) {
    path(ctx, 'M-13 22 L13 22 L17 48 L-17 48Z', GOLD); path(ctx, 'M-40 70 Q-36 46 0 46 Q36 46 40 70Z', RED);
    path(ctx, 'M-48 -52 Q-50 26 0 28 Q50 26 48 -52Z', GOLD);
    path(ctx, 'M-46 -22 Q0 -4 46 -22 L42 0 Q0 18 -42 0Z', RED, 4);
    ctx.beginPath(); ctx.ellipse(0, -52, 48, 13, 0, 0, 7); ctx.fillStyle = WINE; ctx.fill(); line(ctx);
  },
  e(ctx) {
    path(ctx, 'M0 -78 L13 -56 L11 30 L-11 30 L-13 -56Z', '#a9cbe4'); path(ctx, 'M0 -78 L13 -56 L11 30 L0 30Z', '#5d8fc0', 0);
    path(ctx, 'M0 -78 L13 -56 L11 30 L-11 30 L-13 -56Z', 'transparent');
    path(ctx, 'M-34 28 Q0 40 34 28 L34 42 Q0 52 -34 42Z', GOLD); path(ctx, 'M-7 46 L7 46 L7 66 L-7 66Z', RED); disc(ctx, 0, 71, 9, GOLD);
  },
  b(ctx) {
    // Garrote: grueso arriba, angosto en el puño, con ramas cortadas y un par de hojas.
    path(ctx, 'M22 6 Q46 -10 50 8 Q36 24 18 18Z', GREEN, 4); path(ctx, 'M-20 -30 Q-46 -44 -48 -24 Q-36 -10 -18 -18Z', GREEN, 4);
    path(ctx, 'M-8 76 Q0 82 8 76 L13 40 L20 16 L19 -8 L28 -34 L25 -64 Q10 -80 -8 -76 Q-28 -70 -27 -48 L-22 -22 L-24 2 L-15 26 L-12 48Z', WOOD);
    path(ctx, 'M10 -72 Q24 -66 23 -52 L25 -34 L16 -8 L17 14 L10 40 L6 74 L2 76 Q6 20 8 -10Z', '#8f5426', 0);
    path(ctx, 'M-14 -56 Q-10 -30 -13 -14 M-10 6 Q-5 30 -5 54 M2 -64 Q0 -50 3 -38', 'transparent', 3.5);
    path(ctx, 'M18 -40 L36 -54 L44 -42 L24 -24Z', WOOD, 4); ctx.save(); ctx.translate(40, -48); ctx.rotate(0.95); ctx.beginPath(); ctx.ellipse(0, 0, 9, 6, 0, 0, 7); ctx.fillStyle = '#f0cf94'; ctx.fill(); line(ctx, 3.5); ctx.restore();
    ctx.beginPath(); ctx.ellipse(-3, -22, 8, 10, 0.2, 0, 7); ctx.fillStyle = '#f0cf94'; ctx.fill(); line(ctx, 3.5);
    path(ctx, 'M-11 50 L11 50 L10 60 L-10 60Z', RED, 3.5);
  },
};
const pip = (ctx, s, x, y, k = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); PIP[s](ctx); ctx.restore(); };

const L = 126, R = W - 126, C = W / 2;
const LAYOUT = {
  2: [[C, 190], [C, 450]], 3: [[C, 140], [C, 320], [C, 500]], 4: [[L, 190], [R, 190], [L, 450], [R, 450]],
  5: [[L, 160], [R, 160], [C, 320], [L, 480], [R, 480]], 6: [[L, 146], [R, 146], [L, 320], [R, 320], [L, 494], [R, 494]],
  7: [[L, 146], [R, 146], [C, 233], [L, 320], [R, 320], [L, 494], [R, 494]],
};

const COAT = { o: [RED, GOLD], c: [WINE, '#e98a4b'], e: [BLUE, '#a9cbe4'], b: [GREEN, '#e8c65a'] };
function face(ctx, x, y, r, { beard, hair = '#6b3f22' } = {}) {
  disc(ctx, x, y, r, hair); ctx.save(); ctx.translate(x, y); ctx.scale(r / 50, r / 50);
  path(ctx, 'M-34 -22 Q0 -40 34 -22 L32 14 Q24 46 0 48 Q-24 46 -32 14Z', SKIN, 4);
  if (beard) { path(ctx, 'M-34 4 Q-22 22 0 14 Q22 22 34 4 Q36 62 0 84 Q-36 62 -34 4Z', '#efe9da', 4); path(ctx, 'M-12 28 Q0 34 12 28', 'transparent', 5); }
  else path(ctx, 'M-10 28 Q0 35 10 28', 'transparent', 5);
  disc(ctx, -13, -4, 4.5, INK, 0); disc(ctx, 13, -4, 4.5, INK, 0); path(ctx, 'M0 -2 L-5 12 L3 13', 'transparent', 4);
  ctx.restore();
}
function sota(ctx, s) {
  const [a, b] = COAT[s];
  path(ctx, 'M170 440 L160 560 L128 574 L200 574 L206 450Z', b); path(ctx, 'M212 450 L222 574 L292 574 L262 560 L250 440Z', b);
  path(ctx, 'M150 268 Q208 236 266 268 L286 452 Q208 486 130 452Z', a);
  path(ctx, 'M194 256 L222 256 L230 466 L186 466Z', b, 4); path(ctx, 'M136 398 L280 398 L282 420 L134 420Z', GOLD, 4);
  path(ctx, 'M152 270 L112 370 L140 384 L172 316Z', a); path(ctx, 'M264 270 L322 330 L302 354 L246 318Z', a);
  disc(ctx, 126, 384, 15, SKIN, 4); disc(ctx, 316, 346, 15, SKIN, 4);
  face(ctx, 208, 200, 50); path(ctx, 'M146 178 Q150 122 214 120 Q276 122 272 178 Q208 156 146 178Z', a); path(ctx, 'M256 140 Q300 92 318 112 Q300 142 262 160Z', b, 4);
  pip(ctx, s, 322, 262, 0.95);
}
function rey(ctx, s) {
  const [a, b] = COAT[s];
  path(ctx, 'M136 270 Q208 226 280 270 L322 574 L94 574Z', a); path(ctx, 'M178 262 L238 262 L252 574 L164 574Z', b);
  for (let y = 320; y < 560; y += 52) disc(ctx, 208, y, 9, a, 3);
  path(ctx, 'M94 574 L99 540 L317 540 L322 574Z', PAPER, 4); for (let x = 116; x < 312; x += 32) disc(ctx, x, 557, 4, INK, 0);
  path(ctx, 'M138 270 L92 398 L128 416 L172 326Z', a); path(ctx, 'M278 270 L330 340 L304 366 L248 322Z', a);
  disc(ctx, 110, 416, 16, SKIN, 4); disc(ctx, 322, 360, 16, SKIN, 4);
  path(ctx, 'M148 256 Q208 306 268 256 L262 288 Q208 330 154 288Z', PAPER, 4);
  face(ctx, 208, 200, 52, { beard: true, hair: '#d9d2c0' });
  path(ctx, 'M154 170 L146 98 L178 132 L208 84 L238 132 L270 98 L262 170 Q208 152 154 170Z', GOLD); for (const [x, y] of [[178, 150], [208, 144], [238, 150]]) disc(ctx, x, y, 7, RED, 3);
  pip(ctx, s, 326, 262, 0.95);
}
function caballo(ctx, s) {
  const [a, b] = COAT[s], H1 = '#efe6d2', H2 = '#8a5633';
  path(ctx, 'M318 420 Q372 430 352 530 Q340 470 306 462Z', H2);
  path(ctx, 'M138 480 L126 560 L104 576 L150 576 L172 492Z', H1); path(ctx, 'M190 492 L196 562 L180 576 L224 576 L226 492Z', H1);
  path(ctx, 'M262 488 L272 560 L256 576 L302 576 L300 480Z', H1);
  path(ctx, 'M128 400 Q208 368 312 402 Q344 440 316 490 Q220 520 140 496 Q112 450 128 400Z', H1);
  path(ctx, 'M176 420 L146 500 L116 470 L132 400 L112 382 L80 398 Q56 396 62 372 L96 312 Q104 290 126 284 L132 262 L150 288 Q190 330 196 402Z', H1);
  path(ctx, 'M136 278 Q196 306 206 398 L178 390 Q172 330 130 296Z', H2, 4); disc(ctx, 112, 326, 5, INK, 0); path(ctx, 'M70 382 Q82 384 88 378', 'transparent', 4);
  path(ctx, 'M94 352 L140 372 M100 330 Q128 372 120 384', 'transparent', 5);
  path(ctx, 'M196 392 L286 392 L294 440 L188 440Z', b); path(ctx, 'M214 392 L252 392 L262 478 L236 520 L214 512 L226 470Z', a);
  path(ctx, 'M196 262 Q234 240 272 262 L284 402 L190 402Z', a); path(ctx, 'M190 366 L282 366 L284 386 L188 386Z', GOLD, 4);
  path(ctx, 'M200 266 L150 352 L172 370 L220 318Z', a); path(ctx, 'M268 264 L324 318 L302 342 L252 312Z', a); disc(ctx, 162, 364, 13, SKIN, 4); disc(ctx, 316, 334, 14, SKIN, 4);
  face(ctx, 234, 204, 44); path(ctx, 'M176 184 Q234 146 292 184 Q286 196 234 180 Q182 196 176 184Z', b); path(ctx, 'M196 172 Q200 122 236 122 Q270 122 272 172 Q234 156 196 172Z', a);
  pip(ctx, s, 326, 250, 0.9);
}

// Las "pintas": los cortes del marco dicen el palo aunque se vea solo el borde.
const GAPS = { o: 0, c: 1, e: 2, b: 3 };
function frame(ctx, s) {
  const x0 = 34, x1 = W - 34, n = GAPS[s];
  ctx.beginPath(); ctx.moveTo(x0, 40); ctx.lineTo(x0, H - 40); ctx.moveTo(x1, 40); ctx.lineTo(x1, H - 40); line(ctx, 5);
  for (const y of [40, H - 40]) {
    const seg = (x1 - x0) / (n + 1), gap = n ? 22 : 0;
    ctx.beginPath();
    for (let i = 0; i <= n; i++) { ctx.moveTo(x0 + i * seg + (i ? gap / 2 : 0), y); ctx.lineTo(x0 + (i + 1) * seg - (i < n ? gap / 2 : 0), y); }
    line(ctx, 5);
  }
}

const big = () => { const c = document.createElement('canvas'); c.width = W * K; c.height = H * K; const x = c.getContext('2d', { willReadFrequently: true }); x.scale(K, K); x.fillStyle = PAPER; x.fillRect(0, 0, W, H); return [c, x]; };
function small(c) {
  const o = document.createElement('canvas'); o.width = W; o.height = H;
  const x = o.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, W, H); return o;
}
// Promedio móvil en una dirección; tres pasadas equivalen a un desenfoque suave.
function blur(src, w, h, r) {
  let a = src, b = new Float32Array(w * h);
  for (let pass = 0; pass < 3; pass++) for (const [n, m, step, jump] of [[h, w, 1, w], [w, h, w, 1]]) {
    for (let i = 0; i < n; i++) {
      const at = k => a[i * jump + Math.min(m - 1, Math.max(0, k)) * step];
      let sum = 0; for (let k = -r; k <= r; k++) sum += at(k);
      for (let k = 0; k < m; k++) { b[i * jump + k * step] = sum / (2 * r + 1); sum += at(k + r + 1) - at(k - r); }
    }
    [a, b] = [b, a === src ? new Float32Array(w * h) : a];
  }
  return a;
}
// Volumen suave, con la luz desde arriba a la izquierda.
function volume(c, x) {
  const w = c.width, h = c.height, img = x.getImageData(0, 0, w, h), d = img.data, mask = new Float32Array(w * h);
  const [pr, pg, pb] = [0xf6, 0xf1, 0xe2];
  for (let i = 0; i < mask.length; i++) mask[i] = Math.min(1, (Math.abs(d[i * 4] - pr) + Math.abs(d[i * 4 + 1] - pg) + Math.abs(d[i * 4 + 2] - pb)) / 60);
  const soft = blur(mask, w, h, 5 * K);
  for (let y = 1; y < h - 1; y++) for (let q = 1; q < w - 1; q++) {
    const i = y * w + q; if (!mask[i]) continue;
    const s = ((soft[i + 1] - soft[i - 1]) * 0.6 + (soft[i + w] - soft[i - w]) * 0.8) * 5 * K, k = 1 + Math.max(-0.3, Math.min(0.24, s * 0.55)) * mask[i];
    for (let n = 0; n < 3; n++) d[i * 4 + n] = d[i * 4 + n] * k;
  }
  x.putImageData(img, 0, 0);
}
function cardFace(id) {
  const n = num(id), s = suit(id), [c, ctx] = big();
  if (n === 1) {
    if (s === 'e' || s === 'b') { pip(ctx, s, C, H / 2, 2.75); path(ctx, `M${C - 92} 470 Q${C} 520 ${C + 92} 470 L${C + 80} 508 Q${C} 556 ${C - 80} 508Z`, RED); }
    else pip(ctx, s, C, H / 2, 2.2);
  } else if (n < 10) { const k = n < 4 ? 1.02 : 0.98; for (const [x, y] of LAYOUT[n]) pip(ctx, s, x, y, k); }
  else ({ 10: sota, 11: caballo, 12: rey })[n](ctx, s);
  volume(c, ctx);
  // Marco y número van impresos planos. El marco, por detrás del dibujo.
  ctx.globalCompositeOperation = 'multiply'; frame(ctx, s); ctx.globalCompositeOperation = 'source-over';
  for (const r of [0, Math.PI]) {
    ctx.save(); ctx.translate(C, H / 2); ctx.rotate(r); ctx.translate(-C, -H / 2);
    ctx.font = `700 82px ${FONT}`; const w = ctx.measureText(n).width;
    ctx.fillStyle = PAPER; ctx.fillRect(10, 10, w + 22, 82);
    ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(n, 20, 82); ctx.restore();
  }
  return small(c);
}
function cardBack() {
  const [c, ctx] = big();
  ctx.save(); ctx.beginPath(); ctx.roundRect(24, 24, W - 48, H - 48, 18); ctx.fillStyle = '#a42a27'; ctx.fill(); ctx.clip();
  for (let y = 24, r = 0; y < H; y += 37, r++) for (let x = 24 + (r % 2) * 37; x < W; x += 74) shape(ctx, [[x, y - 27], [x + 27, y], [x, y + 27], [x - 27, y]], r % 2 ? '#c94a3c' : '#7d1b1f', 0);
  ctx.restore(); ctx.beginPath(); ctx.roundRect(38, 38, W - 76, H - 76, 12); line(ctx, 5, '#f3d9a4');
  return small(c);
}
export async function dibujar() {
  await document.fonts.load(`700 82px ${FONT}`, '0123456789');
  const out = { 'truco-dorso': cardBack() };
  for (const s of ['e', 'b', 'o', 'c']) for (const n of [1, 2, 3, 4, 5, 6, 7, 10, 11, 12]) out[`truco-${n}${s}`] = cardFace(`${n}${s}`);
  return out;
}
