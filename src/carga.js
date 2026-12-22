// Pantalla de carga de cada juego: una animación cortita con arte propio, sobre la foto de la portada.
// Todo se mueve con transform y opacity, que el navegador anima aparte: no se traba aunque se esté armando la mesa.
import basto from './baked/truco-1b.webp';
import espada from './baked/truco-1e.webp';
import oro from './baked/truco-7o.webp';

export const LASTS = 1250; // lo mínimo que se ve, en milisegundos: que llegue a terminar, y nada más
const div = (cls, style = '') => `<div class="${cls}" style="${style}"></div>`;
const LAND = [['#d3b27c', 0, 0], ['#3f6b35', -0.5, -0.866], ['#d9a53c', 0.5, -0.866], ['#c8663f', 1, 0], ['#8fb04e', 0.5, 0.866], ['#a9a69c', -0.5, 0.866], ['#d9a53c', -1, 0]];
const DRAW = {
  // Los terrenos caen de a uno y, al final, aterriza una casa.
  catan: () => `<div class="isla">${LAND.map(([c, x, y], i) => div('hexa', `--c:${c};--x:${x};--y:${y};--i:${i}`)).join('')}${div('casita')}</div>`,
  // Se reparten tres cartas y cinco fósforos arman el primer cuadrado del puntaje.
  truco: () => `<div class="mano">${[basto, espada, oro].map((src, i) => `<img class="naipe" alt="" src="${src}" style="--i:${i}">`).join('')}</div>
    <div class="fosforos">${[0, 1, 2, 3, 4].map(i => div('fosforo', `--i:${i}`)).join('')}</div>`,
};
export const drawing = name => `<div class="carga ${name}" aria-hidden="true">${DRAW[name]?.() ?? ''}</div>`;
