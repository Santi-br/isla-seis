// Todas las ilustraciones se dibujan acá, por código. Son propias del proyecto.
import * as THREE from 'three';
import { makeRng, pips, R } from './logic.js';

export const FONT = '"Bricolage Grotesque Variable"';
export const INK = '#1d2b2a';
const PAPER = '#f1f0e6';
export const RES_COLOR = { madera: '#2f6b4a', arcilla: '#c4573a', lana: '#8fb84a', trigo: '#e6ad2e', mineral: '#6d7f96' };
// Nombres que ve la persona; las claves internas no cambian.
const RES_NAME = { madera: 'Madera', arcilla: 'Ladrillo', lana: 'Oveja', trigo: 'Trigo', mineral: 'Roca' };
const TERRAIN_OF = { madera: 'bosque', arcilla: 'arcilla', lana: 'pradera', trigo: 'campo', mineral: 'montana' };

export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function speckle(ctx, w, h, rng, n = 5000, alpha = 0.06) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = rng() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(10,20,20,${alpha})`;
    const s = 1 + rng() * 2.4;
    ctx.fillRect(rng() * w, rng() * h, s, s);
  }
}
function poly(ctx, pts, fill) {
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
}
function dot(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = fill; ctx.fill(); }

// Lomas superpuestas, de atrás hacia adelante. each() decora cada una.
function hills(ctx, w, h, rng, n, colors, amp, each) {
  for (let i = 0; i < n; i++) {
    const base = (h * (i - 0.4)) / (n - 0.6), p = rng() * 6, f = 0.8 + rng() * 0.7;
    const y = x => base + Math.sin((x / w) * 6.28 * f + p) * amp + Math.sin((x / w) * 13 + p * 2) * amp * 0.25;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 8) ctx.lineTo(x, y(x));
    ctx.lineTo(w, h); ctx.closePath();
    ctx.fillStyle = colors[i % colors.length]; ctx.fill(); ctx.clip();
    each?.(y, i);
    ctx.restore();
  }
}
function sheep(ctx, x, y, s, flip) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  ctx.fillStyle = 'rgba(20,50,20,.28)'; ctx.beginPath(); ctx.ellipse(2, 15, 21, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#2c3431'; for (const lx of [-10, -4, 6, 12]) ctx.fillRect(lx, 6, 3, 10);
  for (const [cx, cy, r] of [[-10, 0, 9], [0, -4, 11], [10, 0, 9], [0, 4, 10]]) dot(ctx, cx, cy, r, '#f6f4ea');
  ctx.beginPath(); ctx.ellipse(20, -3, 7, 5, 0.4, 0, 7); ctx.fillStyle = '#2c3431'; ctx.fill();
  ctx.restore();
}
function tree(ctx, x, y, s, tone) {
  const [lit, mid, dark] = tone;
  ctx.fillStyle = 'rgba(5,25,18,.35)'; ctx.beginPath(); ctx.ellipse(x + s * 0.12, y, s * 0.42, s * 0.12, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#5b3d2a'; ctx.fillRect(x - s * 0.05, y - s * 0.2, s * 0.1, s * 0.22);
  for (let k = 0; k < 3; k++) {
    const b = y - s * (0.14 + k * 0.34), half = s * (0.4 - k * 0.09), top = b - s * 0.56;
    poly(ctx, [[x, top], [x + half, b], [x, b + s * 0.07], [x - half, b]], mid);
    poly(ctx, [[x, top], [x + half, b], [x, b + s * 0.07]], dark);
    poly(ctx, [[x, top], [x - half, b], [x - half * 0.45, b + s * 0.02]], lit);
  }
}
function peak(ctx, x, y, s, rng) {
  const top = y - s * (0.95 + rng() * 0.35), kx = x + s * (rng() - 0.5) * 0.2;
  poly(ctx, [[x - s * 0.62, y], [kx, top], [x + s * 0.62, y]], '#8d9db0');
  poly(ctx, [[kx, top], [x + s * 0.62, y], [x + s * 0.05, y], [kx + s * 0.1, y - s * 0.45]], '#54657c');
  poly(ctx, [[kx, top], [x - s * 0.3, y - s * 0.12], [x - s * 0.08, y - s * 0.5]], '#aebbc9');
  const c = 0.3;
  poly(ctx, [[kx, top], [kx - s * 0.2 * 1.05, top + s * c], [kx - s * 0.06, top + s * 0.24], [kx + s * 0.03, top + s * 0.36], [kx + s * 0.1, top + s * 0.25], [kx + s * 0.2, top + s * c]], '#f3f6f7');
}

export function paintTerrain(ctx, w, h, type, rng) {
  const u = w / 1024;
  if (type === 'bosque') {
    ctx.fillStyle = '#24543c'; ctx.fillRect(0, 0, w, h);
    const tones = [['#6fa565', '#3f8158', '#25583f'], ['#8bb765', '#528c50', '#2f6440'], ['#4f9477', '#2d7058', '#1a4a3c']];
    for (let y = 40 * u, row = 0; y < h + 160 * u; y += 74 * u, row++)
      for (let x = (row % 2) * 58 * u; x < w + 60 * u; x += 116 * u)
        tree(ctx, x + (rng() - 0.5) * 34 * u, y + (rng() - 0.5) * 24 * u, (140 + rng() * 50) * u, tones[Math.floor(rng() * 3)]);
  } else if (type === 'campo') {
    hills(ctx, w, h, rng, 7, ['#f0bd3c', '#dd9a24', '#f4cb58', '#e8ab2c'], 26 * u, (y, i) => {
      const lean = (i % 2 ? 1 : -1) * 0.5;
      ctx.lineCap = 'round';
      for (let x = -100 * u; x < w + 100 * u; x += 27 * u)
        for (let d = 26 * u; d < 250 * u; d += 36 * u) {
          const px = x + d * lean, py = y(px) + d;
          ctx.strokeStyle = 'rgba(140,82,12,.5)'; ctx.lineWidth = 4.5 * u;
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 7 * u, py - 20 * u); ctx.stroke();
          ctx.strokeStyle = 'rgba(255,238,170,.75)'; ctx.lineWidth = 3.5 * u;
          ctx.beginPath(); ctx.moveTo(px - 5 * u, py - 4 * u); ctx.lineTo(px + 1 * u, py - 22 * u); ctx.stroke();
        }
    });
  } else if (type === 'pradera') {
    hills(ctx, w, h, rng, 6, ['#a5cb58', '#86b445', '#b7d668', '#95c04d'], 40 * u, (y, i) => {
      for (let k = 0; k < 90; k++) {
        const x = rng() * w, py = y(x) + 20 * u + rng() * 190 * u;
        ctx.strokeStyle = 'rgba(56,104,36,.45)'; ctx.lineWidth = 3 * u;
        ctx.beginPath(); ctx.moveTo(x - 5 * u, py - 10 * u); ctx.lineTo(x, py); ctx.lineTo(x + 6 * u, py - 12 * u); ctx.stroke();
      }
      for (let k = 0; k < 3; k++) { const x = ((k + 0.25 + rng() * 0.5) / 3) * w; sheep(ctx, x, y(x) + (52 + rng() * 60) * u, 1.75 * u, rng() > 0.5); }
    });
  } else if (type === 'arcilla') {
    hills(ctx, w, h, rng, 6, ['#d2704a', '#b94f33', '#dd8359', '#c65f3e'], 58 * u, (y, i) => {
      for (let d = 24 * u, k = 0; d < 260 * u; d += (20 + (k % 3) * 11) * u, k++) {
        ctx.strokeStyle = k % 2 ? 'rgba(105,32,22,.42)' : 'rgba(255,205,165,.45)'; ctx.lineWidth = (k % 3 ? 5 : 11) * u;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 12) { const py = y(x) + d + Math.sin(x / (60 * u) + k) * 4 * u; x ? ctx.lineTo(x, py) : ctx.moveTo(x, py); }
        ctx.stroke();
      }
    });
  } else if (type === 'montana') {
    ctx.fillStyle = '#5e6f85'; ctx.fillRect(0, 0, w, h);
    for (let y = 90 * u, row = 0; y < h + 260 * u; y += 128 * u, row++)
      for (let x = (row % 2) * 105 * u; x < w + 120 * u; x += 210 * u)
        peak(ctx, x + (rng() - 0.5) * 50 * u, y, (205 + rng() * 60) * u, rng);
  } else {
    hills(ctx, w, h, rng, 6, ['#e7c795', '#d9b27a', '#efd5a8', '#dfbd88'], 46 * u, (y, i) => {
      ctx.strokeStyle = 'rgba(150,102,52,.38)'; ctx.lineWidth = 4 * u;
      for (let d = 26 * u; d < 200 * u; d += 26 * u) {
        ctx.beginPath(); const a = rng() * w * 0.5, b = a + w * (0.25 + rng() * 0.35);
        for (let x = a; x < b; x += 10) ctx.lineTo(x, y(x) + d);
        ctx.stroke();
      }
      const cx = rng() * w, cy = y(cx) + 78 * u;
      ctx.strokeStyle = '#4f8560'; ctx.lineWidth = 17 * u; ctx.lineCap = ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - 74 * u); ctx.moveTo(cx, cy - 24 * u); ctx.lineTo(cx + 27 * u, cy - 24 * u); ctx.lineTo(cx + 27 * u, cy - 52 * u); ctx.stroke();
    });
  }
}

export function icon(ctx, res, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.lineJoin = ctx.lineCap = 'round';
  if (res === 'madera') {
    for (const [lx, ly] of [[-6, 22], [6, -16]]) {
      ctx.fillStyle = '#8a5633'; ctx.beginPath(); ctx.roundRect(lx - 42, ly - 17, 84, 34, 17); ctx.fill();
      ctx.fillStyle = '#6b3f25'; ctx.fillRect(lx - 26, ly + 5, 46, 4); ctx.fillRect(lx - 16, ly - 6, 30, 4);
      dot(ctx, lx + 27, ly, 17, '#e9bf85'); dot(ctx, lx + 27, ly, 10, '#c78f55'); dot(ctx, lx + 27, ly, 4.5, '#e9bf85');
    }
  } else if (res === 'arcilla') {
    for (const [bx, by] of [[-46, 8], [2, 8], [-22, -24]]) {
      ctx.fillStyle = '#8f3523'; ctx.beginPath(); ctx.roundRect(bx, by, 44, 28, 5); ctx.fill();
      ctx.fillStyle = '#d9694a'; ctx.beginPath(); ctx.roundRect(bx, by, 44, 21, 5); ctx.fill();
      ctx.fillStyle = '#f0977a'; ctx.fillRect(bx + 6, by + 4, 24, 4);
    }
  } else if (res === 'lana') {
    // Oveja sola, con contorno oscuro para que se lea sobre cartón claro incluso en chico.
    const dark = '#2b3336', wool = [[-26, 2, 17], [-20, -15, 16], [-2, -22, 17], [16, -14, 15], [20, 4, 15], [6, 13, 16], [-14, 14, 16], [-3, -3, 22]];
    ctx.strokeStyle = dark; ctx.lineWidth = 9; ctx.lineCap = 'round';
    for (const x of [-22, -9, 5, 17]) { ctx.beginPath(); ctx.moveTo(x, 20); ctx.lineTo(x, 42); ctx.stroke(); }
    for (const [x, y, r] of wool) dot(ctx, x, y, r + 4.5, dark);
    for (const [x, y, r] of wool) dot(ctx, x, y, r, '#fffdf6');
    ctx.fillStyle = dark;
    for (const [x, y, t] of [[18, -21, -0.5], [47, -20, 0.5]]) { ctx.beginPath(); ctx.ellipse(x, y, 10, 5.5, t, 0, 7); ctx.fill(); }
    ctx.beginPath(); ctx.ellipse(33, -9, 13, 18, -0.2, 0, 7); ctx.fill();
    dot(ctx, 28, -13, 3, '#fffdf6'); dot(ctx, 38, -14, 3, '#fffdf6');
  }
  else if (res === 'trigo') {
    for (const a of [-0.42, 0, 0.42]) {
      ctx.save(); ctx.translate(0, 42); ctx.rotate(a);
      ctx.strokeStyle = '#a06a12'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -62); ctx.stroke();
      for (let k = 0; k < 4; k++) for (const sgn of [-1, 1]) {
        ctx.beginPath(); ctx.ellipse(sgn * 7, -42 - k * 12, 5.5, 9, sgn * 0.5, 0, 7); ctx.fillStyle = sgn > 0 ? '#e0a01f' : '#f9d565'; ctx.fill();
      }
      ctx.restore();
    }
    ctx.fillStyle = '#b8452f'; ctx.fillRect(-11, 18, 22, 8);
  } else {
    poly(ctx, [[-44, 24], [-34, -12], [-6, -36], [28, -26], [46, 8], [34, 30], [-20, 36]], '#6a7b92');
    poly(ctx, [[-34, -12], [-6, -36], [4, -6], [-14, 12]], '#c3cedb');
    poly(ctx, [[-6, -36], [28, -26], [4, -6]], '#93a3b8');
    poly(ctx, [[4, -6], [28, -26], [46, 8], [34, 30], [8, 16]], '#4b5b72');
  }
  ctx.restore();
}

export const tileTex = (type, seed, size) => canvasTex(size, size, (ctx, w, h) => {
  const rng = makeRng(seed);
  paintTerrain(ctx, w, h, type, rng);
  speckle(ctx, w, h, rng);
  // Borde impreso, para que cada hexágono se lea como una pieza.
  ctx.beginPath();
  for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + (k * Math.PI) / 3; ctx.lineTo(w / 2 + (w / 2) * Math.cos(a), h / 2 + (h / 2) * Math.sin(a)); }
  ctx.closePath(); ctx.strokeStyle = '#f0e3c0'; ctx.lineWidth = w * 0.045; ctx.stroke();
});

export const tokenTex = n => canvasTex(256, 256, (ctx) => {
  const hot = n === 6 || n === 8;
  ctx.fillStyle = hot ? '#5b2f56' : PAPER; ctx.fillRect(0, 0, 256, 256);
  const fg = hot ? '#fff6e6' : INK;
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = `800 128px ${FONT}`; ctx.fillText(n, 128, 160);
  const p = pips(n);
  for (let i = 0; i < p; i++) dot(ctx, 128 + (i - (p - 1) / 2) * 21, 192, 7.5, fg);
});

export const seaTex = (board, C, size) => canvasTex(size, size, (ctx, w) => {
  const k = w / (2 * C), rng = makeRng(77), P = (x, z) => [w / 2 + x * k, w / 2 + z * k];
  ctx.fillStyle = '#1f6f8f'; ctx.fillRect(0, 0, w, w);
  // Olas: hileras de arcos cortos.
  for (let y = 0, row = 0; y < w; y += k * 0.62, row++)
    for (let x = (row % 2) * k * 0.9; x < w; x += k * 1.8) {
      ctx.strokeStyle = ['rgba(145,208,214,.5)', 'rgba(14,66,92,.55)', 'rgba(80,160,178,.6)'][Math.floor(rng() * 3)];
      ctx.lineWidth = k * 0.09; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(x, y + k * 0.5, k * 0.7, Math.PI * 1.22, Math.PI * 1.78); ctx.stroke();
    }
  // Espuma junto a la costa.
  ctx.lineJoin = 'round';
  for (const [lw, col] of [[1.5, 'rgba(120,200,205,.45)'], [0.8, 'rgba(240,248,240,.8)']]) {
    ctx.beginPath(); board.coast.forEach(v => ctx.lineTo(...P(v.x, v.z))); ctx.closePath();
    ctx.lineWidth = k * lw; ctx.strokeStyle = col; ctx.stroke();
  }
  for (const p of board.ports) for (const v of [p.a, p.b]) {
    const [x1, y1] = P(p.x, p.z), [x2, y2] = P(v.x, v.z);
    ctx.lineCap = 'butt';
    ctx.strokeStyle = '#6b3f25'; ctx.lineWidth = k * 0.62; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.strokeStyle = '#cf9c62'; ctx.lineWidth = k * 0.46; ctx.setLineDash([k * 0.2, k * 0.07]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
  }
  speckle(ctx, w, w, rng, 16000);
});

export const portTex = kind => canvasTex(256, 256, (ctx) => {
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = kind === '3:1' ? '#1f6f8f' : RES_COLOR[kind]; ctx.lineWidth = 20; ctx.beginPath(); ctx.arc(128, 128, 112, 0, 7); ctx.stroke();
  ctx.fillStyle = INK; ctx.textAlign = 'center';
  if (kind === '3:1') { ctx.font = `800 92px ${FONT}`; ctx.fillText('3:1', 128, 160); }
  else { icon(ctx, kind, 128, 100, 96); ctx.font = `800 58px ${FONT}`; ctx.fillText('2:1', 128, 206); }
});

function cardBase(ctx, w, h) { ctx.fillStyle = PAPER; ctx.fillRect(0, 0, w, h); }
export const resourceCard = res => canvasTex(432, 640, (ctx, w, h) => {
  cardBase(ctx, w, h);
  const rng = makeRng(res.length * 91);
  ctx.save(); ctx.beginPath(); ctx.roundRect(24, 24, w - 48, h - 142, 26); ctx.clip();
  ctx.translate(24, 24); paintTerrain(ctx, w - 48, w + 130, TERRAIN_OF[res], rng); ctx.restore();
  dot(ctx, w / 2, 262, 122, PAPER); icon(ctx, res, w / 2, 264, 182);
  ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.font = `750 62px ${FONT}`;
  ctx.fillText(RES_NAME[res], w / 2, h - 44);
  speckle(ctx, w, h, rng, 1500, 0.04);
});
export const devBack = () => canvasTex(432, 640, (ctx, w, h) => {
  cardBase(ctx, w, h);
  ctx.save(); ctx.beginPath(); ctx.roundRect(24, 24, w - 48, h - 48, 26); ctx.clip();
  ctx.fillStyle = '#5b2f56'; ctx.fillRect(0, 0, w, h);
  const s = 48;
  for (let row = 0; row < 12; row++) for (let c = -1; c < 7; c++) {
    const x = c * s * 1.732 + (row % 2) * s * 0.866, y = row * s * 1.5;
    for (const [r, col] of [[0.86, '#7c4674'], [0.52, '#5b2f56'], [0.24, '#e6ad2e']])
      poly(ctx, [0, 1, 2, 3, 4, 5].map(k => { const a = Math.PI / 6 + (k * Math.PI) / 3; return [x + s * r * Math.cos(a), y + s * r * Math.sin(a)]; }), col);
  }
  ctx.restore();
});
export const awardCard = which => canvasTex(640, 640, (ctx, w, h) => {
  cardBase(ctx, w, h);
  ctx.fillStyle = which === 'road' ? '#1f6f8f' : '#b8452f'; ctx.beginPath(); ctx.roundRect(28, 28, w - 56, h - 56, 34); ctx.fill();
  ctx.lineCap = ctx.lineJoin = 'round';
  if (which === 'road') {
    ctx.beginPath(); [[110, 330], [205, 385], [300, 330], [300, 220], [395, 165], [490, 220], [545, 190]].forEach(p => ctx.lineTo(...p));
    ctx.strokeStyle = '#f1f0e6'; ctx.lineWidth = 44; ctx.stroke(); ctx.strokeStyle = '#e6ad2e'; ctx.lineWidth = 22; ctx.setLineDash([70, 40]); ctx.stroke(); ctx.setLineDash([]);
  } else for (const dx of [-120, 0, 120]) {
    const x = w / 2 + dx, y = 270 - (dx ? 0 : 26);
    ctx.beginPath(); ctx.moveTo(x - 50, y - 90); ctx.lineTo(x + 50, y - 90); ctx.lineTo(x + 50, y + 20); ctx.quadraticCurveTo(x + 46, y + 74, x, y + 104); ctx.quadraticCurveTo(x - 46, y + 74, x - 50, y + 20); ctx.closePath();
    ctx.fillStyle = dx ? '#f1f0e6' : '#e6ad2e'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = '#7d2a1c'; ctx.stroke();
  }
  ctx.fillStyle = '#fff8ea'; ctx.textAlign = 'center'; ctx.font = `800 58px ${FONT}`;
  ctx.fillText(which === 'road' ? 'Camino más largo' : 'Ejército más grande', w / 2, 480);
  ctx.font = `650 46px ${FONT}`; ctx.fillText('2 puntos', w / 2, 546);
});
export const costCard = color => canvasTex(640, 800, (ctx, w, h) => {
  cardBase(ctx, w, h);
  ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(24, 24, w - 48, 116, 26); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = `800 62px ${FONT}`; ctx.fillText('Construir', 56, 104);
  [['Camino', ['madera', 'arcilla']], ['Casa', ['madera', 'arcilla', 'lana', 'trigo']], ['Ciudad', ['trigo', 'trigo', 'mineral', 'mineral', 'mineral']], ['Desarrollo', ['mineral', 'lana', 'trigo']]]
    .forEach(([name, list], i) => {
      const y = 188 + i * 152;
      ctx.fillStyle = INK; ctx.font = `750 42px ${FONT}`; ctx.fillText(name, 44, y + 20);
      list.forEach((r, k) => icon(ctx, r, 90 + k * 112, y + 84, 88));
    });
});

export const dieFace = (n, bg, fg) => canvasTex(128, 128, (ctx) => {
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 128, 128);
  const a = 34, b = 64, c = 94;
  const P = { 1: [[b, b]], 2: [[a, a], [c, c]], 3: [[a, a], [b, b], [c, c]], 4: [[a, a], [c, a], [a, c], [c, c]], 5: [[a, a], [c, a], [b, b], [a, c], [c, c]], 6: [[a, a], [c, a], [a, b], [c, b], [a, c], [c, c]] };
  P[n].forEach(([x, y]) => dot(ctx, x, y, 12, fg));
});

export const tableTex = size => canvasTex(size, size, (ctx, w) => {
  const rng = makeRng(5), planks = 7, ph = w / planks;
  for (let i = 0; i < planks; i++) {
    const l = 23 + rng() * 6, hue = 21 + rng() * 5;
    ctx.save(); ctx.beginPath(); ctx.rect(0, i * ph, w, ph); ctx.clip();
    ctx.fillStyle = `hsl(${hue} 44% ${l}%)`; ctx.fillRect(0, i * ph, w, ph);
    const knot = rng() * w, ky = (i + 0.2 + rng() * 0.6) * ph;
    for (let g = 0; g < 95; g++) {
      const y0 = i * ph + rng() * ph, p = rng() * 6, dark = rng() > 0.35;
      ctx.strokeStyle = dark ? `hsl(${hue - 4} 50% ${l - 10}% / ${0.12 + rng() * 0.3})` : `hsl(${hue + 6} 52% ${l + 11}% / .22)`;
      ctx.lineWidth = (0.6 + rng() * 2.6) * (w / 2048);
      ctx.beginPath();
      for (let x = 0; x <= w; x += 24) {
        const d = (x - knot) / (w * 0.05), side = y0 < ky ? -1 : 1;
        ctx.lineTo(x, y0 + Math.sin(x / (w * 0.13) + p * 0.25 + i) * ph * 0.03 + side * Math.exp(-d * d) * ph * 0.12 * Math.exp(-Math.abs(y0 - ky) / (ph * 0.3)));
      }
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(35,16,6,.6)'; ctx.fillRect(0, i * ph, w, w * 0.0016);
    ctx.restore();
  }
});
// Veta fina para que la madera pintada no parezca plástico.
export const grainTex = () => {
  const t = canvasTex(256, 256, (ctx) => {
    const rng = makeRng(9); ctx.fillStyle = '#888'; ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 260; i++) { ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.2)'; ctx.fillRect(rng() * 256 - 60, rng() * 256, 60 + rng() * 200, 1 + rng() * 1.5); }
  });
  t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.4, 0.4);
  return t;
};
export { R };

const DEV = { caballero: 'Caballero', punto: 'Un punto', caminos: 'Dos caminos', abundancia: 'Abundancia', monopolio: 'Monopolio' };
export const devFace = kind => canvasTex(432, 640, (ctx, w, h) => {
  cardBase(ctx, w, h);
  ctx.fillStyle = '#5b2f56'; ctx.beginPath(); ctx.roundRect(24, 24, w - 48, h - 142, 26); ctx.fill();
  dot(ctx, w / 2, 262, 140, '#7c4674');
  ctx.save(); ctx.translate(w / 2, 262); ctx.lineCap = ctx.lineJoin = 'round';
  if (kind === 'caballero') {
    // Escudo partido con una espada detrás.
    ctx.strokeStyle = '#f1f0e6'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-86, 92); ctx.lineTo(86, -92); ctx.stroke();
    ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-84, 48); ctx.lineTo(-44, 90); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-58, -66); ctx.lineTo(58, -66); ctx.lineTo(58, 8); ctx.quadraticCurveTo(52, 62, 0, 90); ctx.quadraticCurveTo(-52, 62, -58, 8); ctx.closePath();
    ctx.fillStyle = '#e6ad2e'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = '#c93c2b'; ctx.fillRect(0, -80, 80, 190); ctx.restore();
    ctx.lineWidth = 9; ctx.strokeStyle = '#3d1c3a'; ctx.stroke();
  } else if (kind === 'punto') {
    ctx.fillStyle = '#e6ad2e'; ctx.beginPath();
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6 - Math.PI / 2, r = i % 2 ? 58 : 100; ctx.lineTo(r * Math.cos(a), r * Math.sin(a)); }
    ctx.closePath(); ctx.fill(); ctx.fillStyle = '#3d1c3a'; ctx.textAlign = 'center'; ctx.font = `800 92px ${FONT}`; ctx.fillText('1', 0, 32);
  } else if (kind === 'caminos') {
    for (const [y, a, c] of [[-34, -0.35, '#e6ad2e'], [38, 0.3, '#f1f0e6']]) { ctx.save(); ctx.translate(0, y); ctx.rotate(a); ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-92, -21, 184, 42, 14); ctx.fill(); ctx.restore(); }
  } else if (kind === 'abundancia') { icon(ctx, 'trigo', -48, -4, 112); icon(ctx, 'madera', 50, 14, 104); }
  else for (const [x, y] of [[-52, 34], [52, 34], [0, -40]]) icon(ctx, 'mineral', x, y, 100);
  ctx.restore();
  ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.font = `750 56px ${FONT}`; ctx.fillText(DEV[kind], w / 2, h - 46);
});
