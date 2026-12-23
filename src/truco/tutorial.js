// Guion de Truco. Cada paso dice qué cambia en la mesa (set), qué se mira (shot) y qué tiene que hacer la persona (task).
import { ORDER, cardName, envido, falta, flor, winner } from './rules.js';
import { cara } from './caras.js';
import { HANDS, LANE, SCORE } from './table.js';

export const CHAPTERS = ['La idea', 'Las cartas', 'La mano', 'El truco', 'El envido', 'Mentir', 'La flor', 'En equipo', 'Repaso'];

const PLAY = { x: 0, z: 1, w: 25, h: 44, phi: 0.5 }, HAND = { x: 0, z: HANDS.far - 0.9, w: 20, h: 16, phi: 0.5, m: { x: 0, z: HANDS.far - 0.4, w: 19.6, h: 13, phi: 0.52 } };
// m: encuadre propio del celular. En la compu hace falta más aire arriba, donde está el encabezado.
const TALK = { x: 0, z: 0, w: 22, h: 32, phi: 0.5, m: { x: 0, z: 0, w: 19, h: 25, phi: 0.5 } };
const TIE = { x: -3.3, z: 0.6, w: 18, h: 27, phi: 0.35, m: { x: -3.3, z: 0.8, w: 15, h: 21, phi: 0.35 } };
const PAIR = { x: 0, z: -0.4, w: 17.5, h: 26, phi: 0.35, m: { x: 0, z: 0.4, w: 16.5, h: 22, phi: 0.37 } }, TRIO = { ...PAIR, w: 22, m: { ...PAIR.m, w: 22.6 } };
const MATCHES = { x: SCORE.x, z: 0, w: 19, h: 30, phi: 0.35, m: { x: SCORE.x, z: 0, w: 17, h: 24, phi: 0.37 } }, ROW = { x: 0, z: -0.4, w: 27, h: 26, phi: 0.35, m: { x: 0, z: 0.2, w: 22.6, h: 20, phi: 0.37 } };
const me = text => ({ pos: { x: 0, y: 0.4, z: 0.1 }, text, voice: 'vos' }), him = text => ({ pos: { x: 0, y: 0.4, z: -1.6 }, text, voice: 'rival' });
const say = (tag, ms = 1300) => ({ tag, ms, alone: true });
const cap = s => s[0].toUpperCase() + s.slice(1);

export function buildTruco() {
  const lane = s => (who => s.played.filter(p => p[0] === who).length);
  const play = (who, id) => ({ alone: true, do: s => {
    const list = who ? s.rival : s.mine, l = lane(s)(who);
    list.splice(list.indexOf(id), 1); s.played.push([who, id, l]);
  } });
  const mio = id => play(0, id), suyo = id => play(1, id);
  const deal = (mine, rival) => s => { Object.assign(s, { mine: [...mine], rival: [...rival], played: [], spread: [], open: false, solo: false }); };
  const alone = (mine, rival) => s => { deal(mine, rival)(s); s.solo = true; };
  const add = (who, n) => s => { s.score[who] += n; };
  // Puntos sobre las cartas de la mano.
  const handAt = (hand, id) => { const k = hand.indexOf(id) - (hand.length - 1) / 2; return { x: k * 5.95, y: 0.8, z: HANDS.far + 3.8 + Math.abs(k) * 0.3 }; };
  const pick = (hand, good, no) => hand.map(id => ({ pos: handAt(hand, id), name: cap(cardName(id)), good: id === good, no: no[id] }));

  // Cartas sueltas sobre la mesa, en renglones.
  const rows = (ids, per, gx = 6.3, gz = 9.6) => ids.map((id, i) => {
    const r = Math.floor(i / per), n = Math.min(per, ids.length - r * per), total = Math.ceil(ids.length / per);
    return { id, x: ((i % per) - (n - 1) / 2) * gx, z: (r - (total - 1) / 2) * gz };
  });
  const under = (list, texts) => list.map((c, i) => ({ pos: { x: c.x, y: 0.3, z: c.z + 5.2 }, text: texts[i] })).filter(t => t.text);
  const under1 = c => ({ x: c.x, y: 0.3, z: c.z + 4.1 });
  const spread = list => s => { Object.assign(s, { spread: list, mine: [], rival: [], played: [] }); };

  const TOP4 = ['1e', '1b', '7e', '7o'], top4 = rows(TOP4, 2, 8.8, 11.6);
  const mixed = [2, 0, 3, 1].map((k, i) => ({ id: TOP4[k], x: top4[i].x, z: top4[i].z }));
  const middle = rows(['3o', '2c', '1c', '12b', '11e', '10o'], 3, 7.2, 11.6), low = rows(['7b', '6c', '5o', '4e'], 2, 7.2, 11.6);
  const trap = rows(['12b', '2c'], 2, 8.4);
  const all = rows(ORDER.map(g => g[g.length > 2 ? 2 : 0]), 5, 6.4, 9.8);
  const LEVEL = ['El ancho de espada le gana a todas.', 'El ancho de basto: solo pierde con el de espada.', 'El 7 de espada: tercero.', 'El 7 de oro: cuarto, y el último de los fuertes.', 'Los 3, de cualquier palo.', 'Los 2, de cualquier palo.', 'Los anchos falsos: el 1 de oro y el 1 de copa.', 'Los 12.', 'Los 11.', 'Los 10.', 'Los 7 falsos: el de basto y el de copa.', 'Los 6.', 'Los 5.', 'Los 4: no le ganan a ninguna.'];
  const signs = rows(['1e', '1b', '7e', '7o', '3o', '2c'], 3, 7.2, 10.6);
  const SIGNS = [['cejas', 'Ancho de espada: levantás las cejas.'], ['guino', 'Ancho de basto: guiñás un ojo.'], ['derecha', '7 de espada: torcés la boca hacia tu derecha. Si te la hacen de frente, la ves para tu izquierda.'], ['izquierda', '7 de oro: torcés la boca hacia tu izquierda. De frente, la ves para tu derecha.'], ['labio', 'Un 3: te mordés el labio de abajo.'], ['beso', 'Un 2: tirás un besito.']];
  const face = (gesto, x, z, wide, text) => ({ pos: { x, y: 0.3, z }, face: cara(gesto), wide, text });
  const DUO = { x: 0.4, z: 0, w: 19, h: 15, phi: 0.35, m: { x: 0.4, z: 0.2, w: 17.6, h: 12, phi: 0.35 } };
  const four = [...rows(['?a', '?b', '?c'], 3, 2.6).map((c, i) => ({ ...c, z: -14.5, down: true, lift: i })), ...[-1, 1].flatMap(k => ['d', 'e', 'f'].map((q, i) => ({ id: `?${q}${k}`, x: k * 13, z: (i - 1) * 2.6, down: true, lift: i })))];

  const A = { mine: ['2b', '7o', '5c'], rival: ['12c', '3e', '6o'] }, B = { mine: ['3e', '6c', '1b'], rival: ['2o', '7e', '12o'] };
  const E = { mine: ['7o', '6o', '2b'], rival: ['5b', '4b', '12e'] }, F = { mine: ['7b', '4b', '5o'], rival: ['1o', '3c', '6e'] };
  const M = { mine: ['4c', '5o', '6e'], rival: ['12b', '11c', '2e'] }, FL = { mine: ['3c', '6c', '11c'], rival: ['4o', '7e', '10b'] };
  const VUELTAS = ['Primera', 'Segunda'].map((text, i) => ({ pos: { x: LANE[i], y: 0.3, z: 10 }, text }));
  const parda = (...r) => s => { Object.assign(s, { mine: [], rival: [], spread: [], played: r.flatMap(([a, b], i) => [[0, a, i], [1, b, i]]) }); };

  const steps = [
    { ch: 0, title: '¿A cuánto se juega?', shot: MATCHES, set: s => (s.score = [7, 4]),
      text: '*A 30 puntos, o a 15* si quieren una partida más corta. Arréglenlo antes de empezar. Gana quien llega primero. Acá jugamos a 30.',
      tags: [{ pos: { x: SCORE.x + 4.6, y: 0.4, z: SCORE.z[0] + 2.4 }, text: 'Vos: 7' }, { pos: { x: SCORE.x + 4.6, y: 0.4, z: SCORE.z[1] + 2.4 }, text: 'Rival: 4' }] },
    { ch: 0, title: 'Se anota con fósforos', shot: MATCHES, set: s => (s.score = [17, 9]),
      text: 'Cuatro arman un cuadrado y el quinto lo cruza: *son 5 puntos*. Los tuyos son los de abajo. ¿Cuántos tenés?',
      task: { options: [['12', false, 'Contá de nuevo: cada cuadrado cruzado son 5.'], ['17', true], ['20', false, 'Casi. El último cuadrado todavía no está completo.']],
        ok: 'Tres cuadrados cruzados y 2 sueltos: 17.' } },
    { ch: 0, title: 'Tres cartas para cada uno', shot: TALK, set: s => (s.score = [0, 0]),
      text: 'Se juega con cartas españolas, sin los 8, los 9 ni los comodines. En cada mano *se reparten 3*. Se puede jugar de a 2, de a 4 o de a 6. Acá arrancamos de a 2.',
      task: { button: 'Repartir', after: deal(A.mine, A.rival), ok: 'Las de abajo son tuyas. A quien no repartió se le dice "mano": juega primero y tiene ventaja en los empates.' } },

    { ch: 1, title: 'Las cuatro más fuertes', shot: PAIR, set: spread(top4),
      text: 'En el truco el número engaña: *el 1 de espada le gana a todo*. Estas son las cuatro mejores, en orden.',
      tags: under(top4, ['1. Ancho de espada', '2. Ancho de basto', '3. Siete de espada', '4. Siete de oro']) },
    { ch: 1, title: 'Ahora ordenalas vos', shot: PAIR, set: spread(mixed),
      text: 'Tocalas *de la más fuerte a la más floja*. Si te equivocás, tocá la carta otra vez para sacarla.',
      task: { sequence: TOP4.map(id => ({ pos: under1(mixed.find(c => c.id === id)), name: cap(cardName(id)) })),
        after: spread(top4), ok: 'Eso: espada, basto, 7 de espada y 7 de oro. Son las únicas que hay que saber de memoria.',
        tags: under(top4, ['1', '2', '3', '4']) } },
    { ch: 1, title: 'Después vienen los 3', shot: TRIO, set: spread(middle),
      text: 'Siguen los 3 y los 2. Después *los anchos falsos*, que son el 1 de oro y el de copa. Y recién ahí las figuras: 12, 11 y 10.',
      tags: under(middle, ['5. Los 3', '6. Los 2', '7. Ancho falso', '8. Los 12', '9. Los 11', '10. Los 10']) },
    { ch: 1, title: 'Y las más flojas', shot: PAIR, set: spread(low),
      text: 'Los 7 de basto y de copa son *los 7 falsos*: valen poco. Al final quedan los 6, los 5 y los 4.',
      tags: under(low, ['11. Los 7 falsos', '12. Los 6', '13. Los 5', '14. Los 4']) },
    { ch: 1, title: '¿Cuál gana?', shot: { ...ROW, h: 17, w: 20, m: { ...ROW.m, w: 17, h: 12 } }, set: spread(trap),
      text: 'Un 12 de basto contra un 2 de copa. *Tocá la que gana*.',
      task: { spots: trap.map(c => ({ pos: under1(c), name: cap(cardName(c.id)), good: c.id === '2c', no: 'Parece, pero no: las figuras están abajo de los 3, los 2 y los 1.' })),
        ok: 'El 2 mata al 12. El palo no importa, salvo en los 1 y los 7.' } },
    { ch: 1, id: 'orden', title: 'El orden completo', shot: { x: 0, z: -0.6, w: 32, h: 38, phi: 0.25, m: { x: 0, z: 0, w: 33.4, h: 31, phi: 0.27 } }, set: spread(all),
      text: 'Tocá cualquiera para recordar su lugar. Las del mismo número empatan, *salvo los 1 y los 7*, que cambian según el palo.',
      look: all.map((c, i) => ({ pos: under1(c), name: cap(cardName(c.id)), say: `${i + 1}. ${LEVEL[i]}` })) },

    { ch: 2, title: 'La primera', shot: PLAY, set: s => { deal(A.mine, A.rival)(s); suyo('12c').do(s); }, turns: [suyo('12c')], before: deal(A.mine, A.rival),
      text: 'Cada uno tira una carta por vez, y gana la más fuerte. El rival es mano y tiró un 12 de copa. ¿Con cuál le ganás *gastando lo menos posible*?',
      task: { spots: pick(A.mine, '2b', { '7o': 'Le gana, pero es una de tus mejores cartas. Con menos alcanza.', '5c': 'El 5 pierde contra el 12.' }),
        turns: [mio('2b')], ok: 'Ganaste la primera con lo justo. Quien gana tira primero en la que sigue.' } },
    { ch: 2, title: 'La segunda', shot: PLAY,
      text: 'Te quedan un 7 de oro y un 5. *Guardate la buena para el final*: tirá el 5.',
      task: { spots: pick(['7o', '5c'], '5c', { '7o': 'También se puede, y es buena jugada. Esta vez guardalo, así ves cómo se define una tercera.' }),
        turns: [mio('5c'), suyo('3e')], ok: 'El 3 mata al 5. Ganaron una cada uno, así que se define en la tercera.' } },
    { ch: 2, title: 'La tercera', shot: PLAY, set: s => suyo('6o').do(s), turns: [suyo('6o')],
      text: 'El rival ganó la segunda, así que *tira primero*: un 6. Te queda una sola carta.',
      task: { spots: pick(['7o'], '7o', {}), turns: [mio('7o'), { do: add(0, 1) }], ok: 'Ganaste dos de tres, y con eso la mano: 1 punto. Un fósforo para vos.' } },
    { ch: 2, title: 'Si empatan, es parda', shot: TIE, tags: VUELTAS, set: parda(['3c', '3b'], ['2o', '12e']), who: 'vos',
      text: 'Dos cartas de igual valor *empatan*. La primera salió parda y en la segunda tiraste un 2 contra un 12. ¿Quién ganó la mano?',
      task: { options: [['Yo', true], ['El rival', false, 'Fijate en la segunda: el 2 mata al 12.'], ['Falta la tercera', false, 'No hace falta. Con la primera parda, define la segunda.']],
        ok: 'Con la primera parda, gana quien se lleva la segunda. Ya está: no se juega la tercera.', tags: VUELTAS } },
    { ch: 2, title: 'La primera vale más', shot: TIE, tags: VUELTAS, set: parda(['3o', '2e'], ['6o', '6b']), who: 'vos',
      text: 'Ahora *ganaste la primera* y la segunda salió parda. ¿Quién ganó la mano?',
      task: { options: [['Yo', true], ['Nadie', false, 'Siempre gana alguien. ¿Quién se llevó la primera?'], ['Falta la tercera', false, 'No hace falta: quien ganó la primera ya tiene ventaja.']],
        ok: 'Con cualquier empate después, gana quien se llevó la primera. ¿Y si las tres salen pardas? Gana el mano.', tags: VUELTAS } },

    { ch: 3, title: 'Cantá truco', shot: TALK, set: deal(B.mine, B.rival),
      text: 'Una mano vale 1 punto. Si alguien canta truco y el otro quiere, *pasa a valer 2*. Tenés ancho de basto, 3 y 6: hay con qué.',
      task: { button: 'Cantar truco', turns: [say(me('¡Truco!')), say(him('Quiero'))], ok: 'Quiso: la mano vale 2. Si te decía "no quiero", se terminaba ahí y te llevabas 1.' } },
    { ch: 3, title: 'Te suben la apuesta', shot: TALK, turns: [say(him('¡Quiero retruco!'))],
      text: 'Quien acepta una apuesta puede subirla. *Retruco vale 3 y vale cuatro vale 4*. Tenés ancho de basto, 3 y 6. ¿Qué le decís?',
      task: { options: [['Quiero', true], ['No quiero', false, 'Con el ancho de basto y un 3 conviene pelearla. Si no querés, se lleva 2.'], ['¡Quiero vale cuatro!', false, 'Se puede, y él tendría que contestar. Pero el ancho de espada puede estar del otro lado. Esta vez, con querer alcanza.']],
        turns: [say(me('Quiero'))], ok: 'La mano ahora vale 3. Solo puede subir quien dijo el último "quiero": o sea, vos.' } },
    { ch: 3, title: 'A jugarla', shot: TALK,
      text: '*Sos mano*, así que arrancás. Mirá cómo se define.',
      task: { button: 'Jugar la mano', shot: PLAY, turns: [mio('3e'), suyo('2o'), mio('6c'), suyo('7e'), suyo('12o'), mio('1b'), { do: add(0, 3) }],
        ok: 'El 3 ganó la primera, el 7 de espada la segunda y tu ancho de basto la tercera. Son 3 puntos.' } },
    { ch: 3, title: '¿Cuánto se pierde?', shot: TALK, turns: [say(him('¡Truco!'))], set: deal(['4e', '10c', '6b'], ['3b', '1o', '5e']),
      text: 'Nueva mano, y te cantan truco. *Si no querés*, ¿cuántos puntos se lleva el rival?',
      task: { options: [['Ninguno', false, 'Algo se lleva: no querer tiene su precio.'], ['1 punto', true], ['2 puntos', false, 'Serían 2 si querías y perdías la mano.']],
        turns: [say(me('No quiero')), { do: add(1, 1) }], ok: 'No querer cuesta lo que valía antes de subir: truco 1, retruco 2, vale cuatro 3.' } },

    { ch: 4, title: 'El envido va aparte', shot: HAND, set: alone(E.mine, E.rival),
      text: 'Es otra apuesta: quién suma más con *dos cartas del mismo palo*. Tocá las dos que son del mismo palo.',
      task: { collect: E.mine.map(id => ({ pos: handAt(E.mine, id), name: cap(cardName(id)), ...(id === '2b' ? { no: 'Esa es de basto. Buscá las dos de oro.' } : { say: 'Esa es de oro. Falta la otra.' }) })),
        raise: ['7o', '6o'], ok: 'Dos del mismo palo valen 20 más sus números: 20 + 7 + 6 son 33. Es el máximo que existe.' } },
    { ch: 4, title: 'Las figuras valen cero', shot: HAND, set: alone(['12c', '5c', '3e'], E.rival), points: 25,
      text: 'Para el envido, *el 10, el 11 y el 12 valen 0*. ¿Cuánto tenés acá?',
      task: { options: [['37', false, 'El 12 no suma 12: para el envido vale 0.'], ['25', true], ['28', false, 'El 3 es de espada. Contá solo las dos de copa.']], raise: ['12c', '5c'], ok: '20 + 0 + 5 son 25.' } },
    { ch: 4, title: 'Sin dos del mismo palo', shot: HAND, set: alone(['7e', '4c', '11b'], E.rival), points: 7,
      text: 'Si las tres son de distinto palo, no se suman los 20: vale *solo tu carta más alta*. ¿Cuánto tenés?',
      task: { options: [['31', false, 'Los 20 van solo con dos cartas del mismo palo.'], ['11', false, 'El 11 es figura: vale 0.'], ['7', true]], raise: ['7e'], ok: 'Tenés 7. Con tan poco conviene callarse, o mentir.' } },
    { ch: 4, title: 'Cantá envido', shot: TALK, set: deal(E.mine, E.rival),
      text: 'Se canta en la primera, *antes de tirar tu carta*. Tenés 33: aprovechalo.',
      task: { button: 'Cantar envido', turns: [say(me('¡Envido!')), say(him('Quiero')), say(me('Treinta y tres')), say(him('Son buenas')), { do: add(0, 2) }],
        ok: '"Son buenas" quiere decir que perdió: tenía 29. El envido vale 2. Si empatan, gana el mano. Y ahora se juegan las cartas.' } },
    { ch: 4, title: 'Se puede subir', shot: TALK,
      text: '*Envido suma 2 y real envido suma 3*. Si no se quiere, vale lo que ya estaba cantado, o 1 si recién empezaba. Cantás envido, te dicen real envido y querés. ¿Cuánto vale?',
      task: { options: [['3', false, 'Se suman los dos cantos, no solo el último.'], ['5', true], ['6', false, 'Envido son 2 y real envido son 3.']], ok: '2 + 3 son 5. Si no querías, eran 2 para el rival: los del envido que ya estaba.' } },
    { ch: 4, title: 'La falta envido', shot: MATCHES, set: s => { s.keep = s.score; s.score = [22, 18]; s.mine = []; s.rival = []; }, falta: [22, 18, 8],
      text: 'Depende de la mesa: arréglenlo antes. Lo común, jugando a 30: si ninguno llegó a 15, vale el partido entero. Si no, vale *lo que le falta para 30 al que va ganando*. ¿Cuánto vale con 22 a 18?',
      task: { options: [['12', false, 'Eso le falta a quien va perdiendo.'], ['8', true], ['30', false, 'No: solo lo que le falta al que va ganando.']], ok: 'De 22 a 30 faltan 8. Si la gana quien va adelante, se termina el partido.' } },
    { ch: 4, title: 'El envido está primero', shot: TALK, set: s => { s.score = s.keep; deal(F.mine, F.rival)(s); }, turns: [say(him('¡Truco!'))],
      text: 'Te cantan truco de entrada, pero *tenés 31 de envido*. ¿Qué le decís?',
      task: { options: [['¡El envido está primero!', true], ['Quiero', false, 'Si querés el truco, ya no podés cantar envido. Y tenés 31.'], ['No quiero', false, 'Así perdés 1 punto sin aprovechar tus 31.']],
        turns: [say(me('¡El envido está primero!')), say(him('No quiero')), { do: add(0, 1) }], ok: 'No quiso: 1 punto para vos. Pero el truco sigue en pie: después del envido, siempre hay que contestarlo.' } },

    { ch: 5, title: 'Acá se miente', shot: TALK, set: deal(M.mine, M.rival),
      text: 'Un 4, un 5 y un 6: no le ganás a nadie. Pero *el rival no lo sabe*. Cantá igual.',
      task: { button: 'Cantar truco', turns: [say(me('¡Truco!')), say(him('No quiero')), { do: add(0, 1) }], ok: 'Se achicó y ganaste 1 punto con las peores cartas. Y no tenés que mostrarlas.' } },
    { ch: 5, title: 'A veces no te creen', shot: TALK, set: deal(['4e', '6o', '5b'], ['1e', '3c', '2b']), turns: [say(me('¡Truco!')), say(him('¡Quiero retruco!'))],
      text: 'Cantaste truco de nuevo y *el rival te subió a retruco*. Tenés un 4, un 6 y un 5. ¿Qué hacés?',
      task: { options: [['Quiero', false, 'Valiente, pero con estas cartas perderías 3.'], ['No quiero', true]], turns: [say(me('No quiero')), { do: add(1, 2) }],
        ok: 'Perdiste 2 en vez de 3. También podés "irte al mazo": dejás la mano y el rival cobra lo que estaba en juego.' } },

    { ch: 6, title: 'La flor', shot: HAND, set: alone(FL.mine, FL.rival),
      text: 'En general no se usa, así que arréglenlo antes de empezar. Es tener *las tres cartas del mismo palo*, como estas de copa. Se canta antes de tirar la primera.',
      task: { button: 'Cantar flor', shot: TALK, turns: [{ do: s => { s.solo = false; } }, say(me('¡Flor!')), { do: add(0, 3) }], ok: 'Vale 3 puntos, y en esa mano no se juega el envido. Si juegan sin flor, contás el envido con tus dos mejores.' } },
    { ch: 6, title: 'Flor contra flor', shot: HAND, set: alone(FL.mine, ['3o', '4o', '10o']), flor: 29,
      text: 'Si los dos tienen, gana la más alta: *20 más las tres cartas*. ¿Cuánto vale la tuya?',
      task: { options: [['40', false, 'El 11 es figura: vale 0.'], ['26', false, 'Te faltó sumar una carta.'], ['29', true]], raise: FL.mine, shot: TALK, after: s => { s.solo = false; s.open = true; },
        ok: '20 + 3 + 6 + 0 son 29. La del rival vale 27: gana la tuya. También se puede subir, con contraflor y contraflor al resto. Cuánto valen cambia según la mesa.' } },

    { ch: 7, title: 'De a 4 o de a 6', shot: { x: 0, z: 0, w: 34, h: 42, phi: 0.45 }, set: s => { deal(['3b', '7c', '12o'], [])(s); s.spread = four; },
      text: 'Son dos equipos, de 2 o de 3, sentados intercalados: *al lado tuyo siempre hay un rival*. Los puntos son del equipo. En cada vuelta tiran todos, y la carta más alta la gana para su equipo. En el envido cuenta el mejor de cada equipo.',
      tags: [{ pos: { x: 0, y: 0.4, z: -8.6 }, text: 'Tu compañero' }, { pos: { x: -13, y: 0.4, z: 7.6 }, text: 'Rival' }, { pos: { x: 13, y: 0.4, z: 7.6 }, text: 'Rival' }, { pos: { x: 0, y: 0.4, z: 9.9 }, text: 'Vos' }] },
    { ch: 7, title: 'Las señas', shot: DUO, set: spread([]),
      text: 'Son gestos para avisarle a tu compañero qué cartas tenés, sin hablar. Hacelas *cuando los rivales no miran*: si te ven, también se enteran.',
      tags: [face('normal', 0.4, 0, 8.4, 'Cara de tu compañero, sin hacer ninguna seña')],
      task: { button: 'Ver las señas', shot: ROW, after: spread(signs),
        tour: signs.map((c, i) => ({ set: spread([{ id: c.id, x: -4.4, z: 0 }]), say: SIGNS[i][1].replace(/: (.*?)\./, ': *$1*.'), tags: [face(SIGNS[i][0], 4.4, 0, 7.8, SIGNS[i][1])], next: i < 5 ? 'Siguiente seña' : 'Ver todas juntas' })),
        tags: signs.map((c, i) => face(SIGNS[i][0], c.x + 1.1, c.z + 1.9, 4.3, SIGNS[i][1])), ok: 'Esas son las seis. Pueden cambiar según la mesa: repásenlas con tu compañero antes de empezar.' } },
    { ch: 7, title: '¿Qué te está diciendo?', shot: DUO, set: spread([]), tags: [face('guino', 0.4, 0, 8.4, 'Tu compañero guiña un ojo')],
      text: 'Tu compañero te hace esta seña. *¿Qué carta tiene?*',
      task: { options: [['Ancho de espada', false, 'Para esa se levantan las cejas.'], ['Ancho de basto', true], ['7 de oro', false, 'Para esa se tuerce la boca a la izquierda.']], after: spread([{ id: '1b', x: -4.4, z: 0 }]), tags: [face('guino', 4.4, 0, 7.8, 'Tu compañero guiña un ojo')],
        ok: 'Eso: guiñar un ojo es el ancho de basto. Tiene la segunda carta más fuerte. Ahora sabés que pueden cantar truco.' } },

    { ch: 8, title: '¿Cuál es la más fuerte?', shot: { ...ROW, h: 17, m: { ...ROW.m, w: 23, h: 12 } }, set: spread(rows(['1c', '3b', '7c'], 3, 7.6)),
      quiz: [['El 1 de copa', false, 'Es un ancho falso: pierde contra los 3 y los 2.'], ['El 3 de basto', true, 'Bien. El 1 de copa y el 7 de copa son falsos.'], ['El 7 de copa', false, 'Es un 7 falso. Los buenos son el de espada y el de oro.']] },
    { ch: 8, title: 'Los dos tienen 27 de envido y vos sos mano. ¿Quién gana?', shot: TALK, set: deal(['5e', '2e', '10b'], ['4o', '3o', '11c']),
      quiz: [['Yo', true, 'Eso: en el envido, el empate es del mano.'], ['El rival', false, 'El empate tiene dueño: el que juega primero.'], ['Nadie', false, 'Siempre lo gana alguien.']] },
    { ch: 8, title: 'Cantaste truco, te dicen retruco y querés. ¿Cuánto vale la mano?', shot: TALK,
      quiz: [['2 puntos', false, 'Eso vale el truco solo.'], ['3 puntos', true, 'Bien: truco 2, retruco 3, vale cuatro 4.'], ['4 puntos', false, 'Eso es el vale cuatro.']] },
    { ch: 8, title: 'Ya sabés jugar al truco', shot: ROW, set: spread(top4), end: true, cheer: true,
      text: 'Lo que falta se aprende jugando: cuándo cantar, cuándo callarse y *cuándo mentir*. Si te trabás con las cartas, volvé a mirar el orden.' },
  ];

  const allTurns = list => s => list?.forEach(t => t.do?.(s));
  const start = () => ({ mine: [], rival: [], played: [], spread: [], score: [0, 0], open: false });
  // El estado de un paso se rehace siempre desde el principio: así se puede ir y venir.
  function stateAt(i, done) {
    const s = start();
    for (let k = 0; k <= i; k++) {
      const st = steps[k];
      st.set?.(s);
      if (st.task && (k < i || done)) { allTurns(st.task.turns)(s); st.task.after?.(s); }
    }
    return s;
  }
  // Lo que se ve justo antes de que jueguen los turnos de entrada de un paso.
  function beforeTurns(i) { const s = stateAt(i - 1, true), st = steps[i]; if (st.before) st.before(s); else if (!st.turns.some(t => t.do)) st.set?.(s); return s; }
  return {
    steps, stateAt, beforeTurns, check: { envido, falta, flor, winner },
    showcase: () => ({ ...start(), mine: ['1b', '1e', '7o'], rival: ['?a', '?b', '?c'], played: [[1, '12c', 0], [0, '3o', 0]], score: [7, 4] }),
  };
}
