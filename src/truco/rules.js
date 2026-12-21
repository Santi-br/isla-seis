// Reglas del truco argentino. Una carta se escribe con número y palo: '1e' es el ancho de espada.
export const SUITS = { e: 'espada', b: 'basto', o: 'oro', c: 'copa' };
export const num = id => parseInt(id, 10);
export const suit = id => id.at(-1);

// De la más fuerte a la más floja. Las que comparten renglón empatan.
export const ORDER = [['1e'], ['1b'], ['7e'], ['7o'], ['3e', '3b', '3o', '3c'], ['2e', '2b', '2o', '2c'], ['1o', '1c'],
  ['12e', '12b', '12o', '12c'], ['11e', '11b', '11o', '11c'], ['10e', '10b', '10o', '10c'], ['7b', '7c'],
  ['6e', '6b', '6o', '6c'], ['5e', '5b', '5o', '5c'], ['4e', '4b', '4o', '4c']];
export const power = id => ORDER.length - ORDER.findIndex(g => g.includes(id));
// Mayor que 0 si gana la primera, 0 si es parda.
export const duel = (a, b) => power(a) - power(b);

const value = id => (num(id) >= 10 ? 0 : num(id));
export function envido(cards) {
  let best = Math.max(...cards.map(value));
  cards.forEach((a, i) => cards.slice(i + 1).forEach(b => { if (suit(a) === suit(b)) best = Math.max(best, 20 + value(a) + value(b)); }));
  return best;
}
export const isFlor = cards => cards.length === 3 && cards.every(c => suit(c) === suit(cards[0]));
export const flor = cards => 20 + cards.reduce((n, c) => n + value(c), 0);

// Quién gana la mano según las vueltas jugadas ([mía, suya]). 'vos', 'rival' o null si falta jugar.
export function winner(rounds, mano = 'vos') {
  const r = rounds.map(([a, b]) => Math.sign(duel(a, b))), who = s => (s > 0 ? 'vos' : 'rival');
  if (r.length < 2) return null;
  if (r[0] === 0) return r[1] ? who(r[1]) : r.length < 3 ? null : r[2] ? who(r[2]) : mano;
  if (r[1] === 0 || r[1] === r[0]) return who(r[0]);
  return r.length < 3 ? null : r[2] ? who(r[2]) : who(r[0]);
}
// Falta envido más común: en las malas va el partido; si no, lo que le falta al que va ganando.
export const falta = (a, b) => (a < 15 && b < 15 ? 'partido' : 30 - Math.max(a, b));
export function cardName(id) {
  const n = num(id), s = SUITS[suit(id)];
  return `${n === 1 ? (s === 'espada' || s === 'basto' ? 'ancho' : 'ancho falso') : n} de ${s}`;
}
