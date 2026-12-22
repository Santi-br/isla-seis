// Todas las ilustraciones se dibujan acá, por código. Son propias del proyecto.
import * as THREE from 'three';
import { makeRng } from './logic.js';

export const INK = '#1d2b2a';
export const RES_COLOR = { madera: '#2f6b4a', arcilla: '#c4573a', lana: '#8fb84a', trigo: '#e6ad2e', mineral: '#6d7f96' };

export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function poly(ctx, pts, fill) {
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
}
function dot(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = fill; ctx.fill(); }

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

export const dieFace = (n, bg, fg) => canvasTex(128, 128, (ctx) => {
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 128, 128);
  const a = 34, b = 64, c = 94;
  const P = { 1: [[b, b]], 2: [[a, a], [c, c]], 3: [[a, a], [b, b], [c, c]], 4: [[a, a], [c, a], [a, c], [c, c]], 5: [[a, a], [c, a], [b, b], [a, c], [c, c]], 6: [[a, a], [c, a], [a, b], [c, b], [a, c], [c, c]] };
  P[n].forEach(([x, y]) => dot(ctx, x, y, 12, fg));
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
