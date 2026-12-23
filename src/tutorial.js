// Guion del tutorial: una partida corta, contada paso a paso.
// Cada paso dice qué cambia en la mesa (set), qué se mira (shot) y, si hay, qué tiene que hacer la persona (task).
// En el celular la cámara va directo a lo importante: `m` es ese encuadre, y `show` los que siguen al resolver la tarea.
import { planLesson } from './lesson.js';
import { pips } from './logic.js';
import { PLACES, shownSpot } from './stage.js';

export const CHAPTERS = ['Objetivo', 'La isla', 'Preparación', 'Tu turno', 'Comercio', 'Construir', 'El ladrón', 'Cartas especiales', 'Ganar', 'Repaso'];

export function buildTutorial(board, small) {
  const place = PLACES[small ? 'small' : 'wide'];
  const L = planLesson(board);
  const eight = board.tiles.filter(t => t.n === 8), hot = board.tiles.filter(t => t.n === 8 || t.n === 6);
  const first = type => board.tiles.filter(t => t.type === type).sort((a, b) => b.z - a.z)[0];
  const at = (o, y = 1.6) => ({ x: o.x, y, z: o.z });
  const mid = e => ({ x: (e.a.x + e.b.x) / 2, y: 1, z: (e.a.z + e.b.z) / 2 });
  const tileOf = (v, type) => ({ ...at(v.tiles.find(t => t.type === type)), y: 1.5 });
  const pay = (s, ...list) => { for (const r of list) s.hand.splice(s.hand.indexOf(r), 1); };
  const gain = (s, ...list) => s.hand.push(...list);

  const ISLE = { x: 0, z: 0.6, w: 40, h: 36, phi: 0.4 }, hand = (w = 18, h = 11.5) => ({ x: 0, z: 27.6, w, h, phi: 0.35 });
  // De cerca, sin salirse de la isla.
  const near = (o, w = 21, h = 18) => ({ x: Math.max(-11, Math.min(11, o.x)), z: Math.max(-9, Math.min(10, o.z)), w, h, phi: 0.5 });
  const ISLAND = { x: 0, z: 0, w: 45, h: 43, m: ISLE };
  const ISLAND_HAND = { x: 0, z: 10.5, w: 46, h: 61, phi: 0.6, m: ISLE };
  const NEAR_A = { x: (L.A.x + L.P.x) / 2, z: (L.A.z + L.P.z) / 2, w: 17, h: 15, phi: 0.7, m: { x: (L.A.x + L.P.x) / 2, z: (L.A.z + L.P.z) / 2, w: 15, h: 12.5, phi: 0.6 } };
  const HAND = { x: 0, z: 30, w: 27, h: 20, phi: 0.5, m: hand(21, 12) };

  const TABLE = { x: 0, z: 3, w: 47, h: 56, phi: 0.5, m: { ...ISLE, w: 42 } };
  // Preparación, turno por turno: cada uno cambia la mesa (do) y deja su cartel (tag).
  const seat = small ? [{ x: -13, z: 17 }, { x: 13, z: 12 }, { x: 13, z: -15 }, { x: -13, z: -15 }] : [{ x: -15, z: 24 }, { x: 15, z: 24 }, { x: 15, z: -23 }, { x: -15, z: -23 }];
  const NAMES = ['Vos', 'Coral', 'Ciruela', 'Mostaza'];
  const rolls = [[0, 4, 2], [3, 6, 5], [2, 3, 2], [1, 5, 4]].map(([p, x, y]) => ({
    roll: [x, y], who: NAMES[p], src: { x: seat[p].x, z: seat[p].z }, do: s => { s.dice.vals = [x, y]; },
    tag: { pos: { ...seat[p], y: 1 }, text: `${NAMES[p]}: ${x + y}`, big: p === 3 } }));
  const lap = list => list.map((r, i) => ({ m: near(r.v), ms: small ? 1500 : 1100,
    do: s => { s.builds.push([r.player, r.v]); s.roads.push([r.player, r.e]); },
    tag: { pos: { x: r.v.x, y: 2.6, z: r.v.z - 1 }, text: `${i + 1}. ${NAMES[r.player]}` } }));
  const lap1 = lap(L.round1), lap2 = lap(L.round2);

  const demoTile = L.demo.tiles.find(x => x.type === 'arcilla') || L.demo.tiles[0];
  const discard = { count: 4, more: n => (n === 1 ? 'Falta 1.' : `Faltan ${n}.`),
    after: s => pay(s, ...(discard.picked || ['madera', 'arcilla', 'lana', 'trigo'])), ok: 'Descartaste 4. Por eso no conviene guardar demasiadas cartas.' };

  const steps = [
    { ch: 0, title: 'Llegá a 10 puntos', shot: { x: -23, z: 29, w: 21, h: 17, phi: 0.75, m: { x: -21.7, z: 30, w: 14.5, h: 11.5, phi: 0.6 } },
      text: 'Gana quien llega primero, en su turno. *Una casa vale 1 punto y una ciudad, 2*. Estas son tus piezas.',
      tags: [{ pos: { x: -23, y: 2.4, z: 29.4 }, text: 'Casa, 1 punto' }, { pos: { x: -21.5, y: 3, z: 26.4 }, text: 'Ciudad, 2 puntos' }, { pos: { x: -21, y: 1.4, z: 34 }, text: 'Caminos' }] },
    { ch: 1, title: 'Cada terreno da un recurso', shot: { ...ISLAND_HAND, m: { x: -1.6, z: 11.4, w: 31, h: 29, phi: 0.35 } },
      text: '*Tocá los seis puntos* y mirá qué carta sale de cada terreno.',
      task: { collect: [['bosque', 'madera', 'El bosque da madera.'], ['arcilla', 'arcilla', 'Las colinas dan ladrillo.'], ['pradera', 'lana', 'La pradera da ovejas.'], ['campo', 'trigo', 'El campo da trigo.'], ['montana', 'mineral', 'La montaña da roca.'], ['desierto', null, 'El desierto es el único que no da nada.']]
        .map(([type, res, say]) => ({ pos: { x: first(type).x, y: 0.4, z: first(type).z + 2.2 }, name: `Terreno: ${type === 'montana' ? 'montaña' : type === 'arcilla' ? 'colinas' : type}`, res, say })),
        after: s => gain(s, 'madera', 'arcilla', 'lana', 'trigo', 'mineral'), show: [hand(22)], ok: 'Estos son los 5 recursos. Con ellos se construye todo. El desierto no da nada.' } },
    { ch: 1, title: 'Los dados dicen qué produce', shot: ISLAND_HAND, set: s => (s.hand = []),
      text: '*Cada terreno tiene un número*. Tirá los dos dados y mirá cuáles se encienden.',
      task: { button: 'Tirar los dados', roll: [5, 3], raise: eight, after: () => {}, ok: '5 y 3 suman 8: esta vez producen solo los terrenos con un 8.' } },
    { ch: 1, title: 'El 6 y el 8 son los mejores', shot: ISLAND, raise: hot,
      text: 'Son los que más salen. Los puntitos te lo muestran: *más puntitos, más chances*. El 2 y el 12 casi no salen.' },
    { ch: 1, title: 'Una casa cobra de lo que toca', shot: { ...ISLAND_HAND, m: near(L.demo, 20, 17) }, raise: L.demo.tiles, roll: [3, 2],
      set: s => { s.builds.push([0, L.demo]); s.dice.vals = [3, 2]; },
      text: `Las casas van en las esquinas y *tocan hasta 3 terrenos*. Los dados suman ${demoTile.n}. ¿Qué terreno le paga a esta casa? Tocalo.`,
      task: { spots: L.demo.tiles.map(x => ({ pos: { x: x.x, y: 0.4, z: x.z + 2.4 }, good: x === demoTile, name: `Terreno con el número ${x.n}`, no: `Ese tiene el ${x.n}. Paga solo cuando sale su número.` })),
        after: s => gain(s, 'arcilla'), show: [hand(14)], from: { arcilla: { x: demoTile.x, y: 1, z: demoTile.z } }, raise: [demoTile],
        ok: 'Eso es: te da 1 ladrillo. Por eso conviene tocar 3 terrenos distintos, con números buenos.' } },
    { ch: 2, title: '¿Quién empieza?', shot: TABLE, set: s => { s.builds = []; s.hand = []; },
      text: 'El tablero arranca vacío. Cada jugador tira los dos dados, y *empieza quien saca más*.',
      task: { button: 'Tirar los dados', turns: rolls, after: s => rolls.forEach(r => r.do(s)), ok: 'Mostaza sacó 11 y empieza. Se sigue en el sentido de las agujas del reloj, así que vas último.' } },
    { ch: 2, title: 'Primera ronda: una casa y un camino', shot: ISLAND, turns: lap1, set: s => lap1.forEach(r => r.do(s)),
      text: 'En el sentido de las agujas del reloj, cada uno pone *1 casa y 1 camino*, gratis: mostaza, ciruela, coral y después vos.' },
    { ch: 2, title: 'Las casas no van pegadas', shot: ISLAND, points: true,
      text: 'Entre dos casas tiene que haber *al menos dos bordes*. Por eso, las esquinas con una cruz ya no se pueden usar.',
      tags: L.banned.map(v => ({ pos: at(v, 0.3), text: '✕', no: true })) },
    { ch: 2, title: 'Elegí tu primera esquina', shot: ISLAND, points: true,
      text: 'Te toca: en esta ronda ponés último. Buscá una esquina con *3\u00a0terrenos distintos* y *números que salgan seguido*.',
      task: { spots: [
        { pos: at(L.A), good: true, name: 'Esquina con oveja 12, madera 8 y trigo 5' },
        { pos: at(L.near), name: 'Esquina al lado de un rival', no: 'Muy cerca de un rival. Entre dos casas tiene que haber al menos dos bordes.' },
        { pos: at(L.poor), name: 'Esquina de la costa', no: `Se puede, pero ahí solo tocás ${L.poor.tiles.length === 1 ? 'un terreno' : `${L.poor.tiles.length} terrenos`}. Buscá una con tres.` }],
        after: s => s.builds.push([0, L.A]), ok: 'Muy buena: oveja, madera y trigo, y con un 8.' } },
    { ch: 2, title: 'Sumale un camino', shot: NEAR_A, points: true,
      text: 'Sale de la casa *hacia donde quieras crecer*. Acá conviene ir a la costa, donde hay un puerto.',
      task: { spots: L.A.edges.map(e => ({ pos: mid(e), good: e === L.eA, name: e === L.eA ? 'Camino hacia la costa' : 'Camino hacia el interior', no: 'Es válido, pero por ahí te alejás del puerto. Probá hacia la costa.' })),
        after: s => s.roads.push([0, L.eA]), ok: 'Listo. Más adelante vas a llegar al puerto por ahí.' } },
    { ch: 2, title: 'Sos el último: ponés dos veces', shot: ISLAND_HAND, points: true,
      text: 'Ahora empieza la segunda ronda, y *arranca quien puso último*. Poné tu segunda casa con su camino. Puede estar lejos de la primera.',
      task: { spots: [
        { pos: at(L.B), good: true, name: 'Esquina con oveja y ladrillo' },
        { pos: at(L.step), name: 'Esquina al lado de tu casa', no: 'Queda pegada a tu otra casa. Tiene que haber al menos dos bordes entre las dos.' }],
        show: [near(L.B), hand(16)],
        after: s => { s.builds.push([0, L.B]); s.roads.push([0, L.eB]); gain(s, 'lana', 'arcilla', 'arcilla'); },
        from: { lana: tileOf(L.B, 'pradera'), arcilla: tileOf(L.B, 'arcilla') },
        ok: 'La segunda casa ya te da cartas: 1 por cada terreno que toca. Cobrás 1 oveja y 2 ladrillos.' } },
    { ch: 2, title: 'Y se vuelve al revés', shot: ISLAND, points: true, turns: lap2, set: s => lap2.forEach(r => r.do(s)),
      text: 'En contra de las agujas del reloj: coral, ciruela y, al final, mostaza. Cada uno pone su segunda casa con su camino y *cobra sus cartas*.' },
    { ch: 3, title: 'Así es un turno', shot: ISLAND_HAND, points: true, phase: 'all',
      text: 'Abre mostaza, que puso primero, y se sigue como el reloj. Cada turno tiene tres partes: *tirás los dados, cambiás cartas si querés y construís si te alcanza*.' },
    { ch: 3, title: 'Te toca: tirá los dados', shot: ISLAND_HAND, points: true, phase: 0,
      text: 'Ya jugaron los rivales. Todo turno empieza con los dados, y *cobran todos los que toquen ese número*.',
      task: { button: 'Tirar los dados', roll: [5, 3], raise: eight, show: [ISLE, hand(19)], after: s => gain(s, 'madera', 'lana'),
        from: { madera: tileOf(L.A, 'bosque'), lana: tileOf(L.B, 'pradera') },
        ok: 'Salió 8 y tus dos casas tocan un 8: cobrás 1 madera y 1 oveja.' } },
    { ch: 4, title: 'Cambiá con otros jugadores', shot: { ...HAND, x: 7, w: 44, h: 22, m: hand(20) }, points: true, phase: 1,
      text: 'Te sobra una oveja y te falta trigo. En tu turno podés *proponer cualquier cambio*. Los demás solo pueden comerciar con vos.',
      task: { button: 'Ofrecer 1 oveja por 1 trigo', after: s => { pay(s, 'lana'); gain(s, 'trigo'); }, from: { trigo: { x: 24, y: 1, z: 28 } }, ok: 'Coral aceptó. Los dos ganaron algo.' } },
    { ch: 4, title: 'O cambiá con el banco', shot: { x: -13, z: 14, w: 62, h: 58, phi: 0.5, m: hand(24) }, points: true, phase: 1,
      set: s => gain(s, 'lana', 'lana', 'lana'),
      text: 'Pasaron unos turnos y juntaste 4 ovejas. Si nadie quiere cambiar, el banco siempre acepta: *4 cartas iguales por 1 a elección*.',
      task: { button: 'Dar 4 ovejas por 1 madera', after: s => { pay(s, 'lana', 'lana', 'lana', 'lana'); gain(s, 'madera'); }, ok: 'Hecho. Es caro, pero nunca falla.' } },
    { ch: 5, title: 'Todo tiene un costo', shot: { x: -33, z: 30.6, w: 12, h: 11, phi: 0.3, m: { x: -33, z: 30.6, w: 8.2, h: 9, phi: 0.2 } }, points: true, phase: 2,
      set: s => { gain(s, 'lana'); s.dice.vals = [6, 6]; }, from: { lana: tileOf(L.A, 'pradera') },
      text: 'Salió 12 y cobraste 1 oveja más. Esta tabla, que tiene cada jugador, dice *qué cartas entregás por cada cosa*.' },
    { ch: 5, title: 'Pagá un camino', shot: HAND, points: true, phase: 2,
      text: 'Un camino cuesta *1 madera y 1 ladrillo*. Tocá esas dos cartas para pagarlo.',
      task: { need: ['madera', 'arcilla'], no: 'Esa no hace falta. El camino lleva 1 madera y 1 ladrillo.', more: () => 'Bien. Falta una.',
        then: '¡Pagado! Ahora tocá el borde que lleva al puerto. Siempre tiene que seguir desde una pieza tuya.', shot: NEAR_A,
        spots: [{ pos: mid(L.eP), good: true, name: 'Borde que lleva al puerto' }],
        after: s => { pay(s, 'madera', 'arcilla'); s.roads.push([0, L.eP]); }, ok: 'Listo: tu camino ya llega al puerto.' } },
    { ch: 5, title: 'Construí una casa', shot: NEAR_A, points: true, phase: 2,
      text: 'Cuesta *1 madera, 1 ladrillo, 1 oveja y 1 trigo*, y justo los tenés. Va en una esquina a la que lleguen tus caminos.',
      task: { spots: [{ pos: at(L.P), good: true, name: 'Esquina del puerto' }, { pos: at(L.step), name: 'Esquina intermedia', no: 'Queda pegada a tu otra casa. Tiene que haber al menos dos bordes entre las dos.' }],
        after: s => { pay(s, 'madera', 'arcilla', 'lana', 'trigo'); s.builds.push([0, L.P]); }, ok: '¡Ya tenés 3 puntos!' } },
    { ch: 5, title: 'Aprovechá el puerto', shot: { x: L.port.x + 5, z: 27, w: 30, h: 24, phi: 0.5, m: { x: L.port.x / 2, z: 22.6, w: 21, h: 19, phi: 0.45 } }, points: true, phase: 1,
      set: s => gain(s, 'arcilla', 'arcilla'),
      text: 'Unos turnos después tenés 2 ladrillos. Tu casa toca el puerto de ladrillo, y ahí *los cambiás por 1 carta a elección*. En los puertos 3:1 son 3 iguales de cualquier recurso.',
      task: { button: 'Dar 2 ladrillos por 1 roca', after: s => { pay(s, 'arcilla', 'arcilla'); gain(s, 'mineral'); }, ok: '¡Mucho más barato que las 4 del banco!' } },
    { ch: 5, title: 'Convertila en ciudad', shot: { ...NEAR_A, x: L.A.x, z: L.A.z + 1, m: { ...NEAR_A.m, x: L.A.x, z: L.A.z } }, points: true, phase: 2,
      set: s => gain(s, 'trigo', 'trigo', 'mineral', 'mineral'),
      text: 'Unos turnos después tenés *2 trigos y 3 rocas*: lo que cuesta una ciudad. Tocá tu casa para reemplazarla.',
      task: { spots: [{ pos: at(L.A, 2.2), good: true, name: 'Tu casa' }], after: s => { pay(s, 'trigo', 'trigo', 'mineral', 'mineral', 'mineral'); s.builds.find(b => b[1] === L.A)[2] = true; },
        ok: 'Vale 2 puntos y ahora cobra 2 cartas en vez de 1.' } },
    { ch: 6, title: '¡Salió 7!', shot: { x: 0, z: 31.5, w: 27, h: 19, phi: 0.45, m: hand(27, 13) }, points: true, roll: [4, 3],
      set: s => { s.dice.vals = [4, 3]; s.hand = ['madera', 'madera', 'arcilla', 'arcilla', 'lana', 'lana', 'trigo', 'trigo', 'mineral']; },
      text: 'Con un 7 no cobra nadie. Y quien tiene *más de 7 cartas descarta la mitad*, redondeando para abajo. Tenés 9: tocá 4 para devolverlas.',
      task: discard },
    { ch: 6, title: 'Mové el ladrón', shot: ISLAND, points: true,
      text: 'Quien sacó el 7 lo lleva a otro terreno, que *deja de producir*. Elegí uno que moleste a un rival.',
      task: { spots: [
        { pos: at(L.target), good: true, name: `Bosque ${L.target.n}, con un rival` },
        { pos: at(L.selfish), name: `Bosque ${L.selfish.n}, con tu ciudad`, no: 'Ahí está tu propia ciudad: te bloquearías a vos.' },
        { pos: at(L.lonely), name: `Campo ${L.lonely.n}, sin nadie`, no: 'Ahí no hay nadie a quien molestar ni robarle.' }],
        show: [near(L.target), hand(28, 13)],
        after: s => { s.robber = L.target; gain(s, 'mineral'); }, from: { mineral: { x: L.target.x, y: 2, z: L.target.z } },
        ok: `Tapa el ${L.target.n}: ese bosque queda bloqueado, y le robaste 1 carta al azar a un rival que lo toca.` } },
    { ch: 7, title: 'Comprá una carta de desarrollo', shot: { x: 18, z: 12, w: 58, h: 56, phi: 0.55, m: hand(18) }, points: true,
      set: s => (s.hand = ['lana', 'trigo', 'mineral']),
      text: 'Cuesta *1 roca, 1 oveja y 1 trigo*. Se compra boca abajo: solo vos sabés cuál te tocó.',
      task: { button: 'Comprar una carta', after: s => { pay(s, 'mineral', 'lana', 'trigo'); gain(s, 'dev'); }, ok: 'Es tuya. Se juega una por turno, y nunca la que compraste en ese mismo turno.' } },
    { ch: 7, title: 'Hay cinco tipos', shot: { x: 0, z: 35, w: 31, h: 15, phi: 0.3, m: { x: 0, z: 32, w: 19, h: 18, phi: 0.15 } }, points: true,
      set: s => { s.hand = []; s.shown = ['caballero', 'punto', 'caminos', 'abundancia', 'monopolio']; },
      text: '*Tocá cada carta* para ver qué hace.',
      look: [
        ['Caballero', 'Caballero: movés el ladrón y robás 1 carta, como si hubiera salido 7.'],
        ['Biblioteca', 'Punto: hay varias, como la Biblioteca o el Mercado, y cada una vale 1 punto. La guardás en secreto y la mostrás cuando te alcanza para ganar.'],
        ['Dos caminos', 'Dos caminos: los ponés gratis.'],
        ['Abundancia', 'Abundancia: tomás 2 recursos a elección del banco.'],
        ['Monopolio', 'Monopolio: nombrás un recurso y todos te dan los que tengan.'],
      ].map(([name, say], i) => { const c = shownSpot(i, 5, small); return { pos: { x: c.x, y: 0.2, z: c.z + (small ? 3.4 : 5.5) }, name, say, shot: { x: c.x, z: c.z, w: 9, h: 9.6, phi: 0.12 } }; }) },
    { ch: 7, title: 'El camino más largo', shot: { x: -1, z: 14, w: 32, h: 32, phi: 0.6, m: { x: -1.5, z: 19.2, w: 24, h: 23, phi: 0.3 } }, points: true,
      set: s => { s.shown = []; L.trail.forEach(e => s.roads.push([0, e])); s.awards.road = 'show'; },
      text: 'Con *5 caminos seguidos* ganás esta carta, que vale 2 puntos. Si alguien arma una ruta más larga, te la saca.' },
    { ch: 7, title: 'El ejército más grande', shot: { x: 2, z: 30, w: 34, h: 17, phi: 0.5, m: { x: 0, z: 32, w: 19, h: 18, phi: 0.15 } }, points: true,
      set: s => { s.shown = ['caballero', 'caballero', 'caballero']; s.awards.road = true; s.awards.army = 'show'; },
      text: 'Con *3 caballeros jugados* te llevás otros 2 puntos. También te la pueden sacar, si alguien juega más que vos.' },
    { ch: 8, title: '¡Ganaste!', cheer: true, shot: { x: 0, z: 5, w: 46, h: 52, phi: 0.6, m: { ...ISLE, w: 44 } }, points: true,
      set: s => { s.shown = []; s.awards.army = true; s.builds.find(b => b[1] === L.B)[2] = true; s.builds.push([0, L.D]); },
      text: 'Dos ciudades, dos casas y las dos cartas especiales: *10 puntos en tu turno*. Se termina la partida.',
      tags: [[L.A, 2], [L.B, 2], [L.P, 1], [L.D, 1], [place.road, 2], [place.army, 2]].map(([o, n]) => ({ pos: at(o, 2), text: `+${n}`, big: true })) },
    { ch: 9, title: 'Sale un 8 en el turno de un rival. ¿Cobrás?', shot: ISLAND_HAND, points: true, raise: eight, set: s => (s.dice.vals = [5, 3]),
      quiz: [['Sí, si toco un 8', true, 'Exacto. Los dados son para todos, sin importar de quién sea el turno.'], ['No, solo en mi turno', false, 'En realidad sí: los dados son para todos. Por eso conviene mirar cada tirada.']] },
    { ch: 9, title: 'Tenés 7 cartas y sale un 7. ¿Cuántas descartás?', shot: { ...ISLAND_HAND, m: hand(24) }, points: true,
      set: s => { s.hand = ['madera', 'madera', 'arcilla', 'lana', 'lana', 'trigo', 'mineral']; s.dice.vals = [4, 3]; },
      quiz: [['3', false, 'Ninguna: solo se descarta si tenés más de 7.'], ['Ninguna', true, 'Bien. Con 7 zafás: se descarta desde 8.']] },
    { ch: 9, title: '¿Qué te falta para una casa?', shot: { x: 0, z: 31.5, w: 27, h: 19, phi: 0.45, m: hand(27, 13) }, points: true,
      set: s => (s.hand = ['madera', 'arcilla', 'trigo']),
      quiz: [['Una roca', false, 'La roca es para ciudades y cartas de desarrollo. Pensá en la pradera.'], ['Una oveja', true, 'Eso es: madera, ladrillo, oveja y trigo, uno de cada uno.']] },
    { ch: 9, title: '¿Dónde podés construir una casa?', shot: { ...NEAR_A, w: 20, h: 18, m: { ...NEAR_A.m, w: 18, h: 15 } }, points: true,
      quiz: [['En cualquier esquina libre', false, 'Falta algo: tiene que llegar un camino tuyo y haber al menos dos bordes hasta la casa más cercana.'], ['Donde llegue mi camino, a dos bordes de otra', true, 'Eso es. Ya sabés lo que más se olvida en la mesa.']] },
    { ch: 9, title: 'Ya sabés jugar', shot: { x: 0, z: 5, w: 60, h: 58, phi: 0.7, m: { ...ISLE, w: 44 } }, end: true,
      text: 'En cada turno: *tirás los dados, comerciás y construís*. Si en plena partida te queda una duda, tocá esa pieza en la mesa.' },
  ];

  const blank = () => ({ builds: [], roads: [], hand: [], shown: [], awards: {}, robber: L.desert, dice: { at: 'center', vals: [2, 4] } });
  // Estado de la mesa en un paso: se rehace desde cero, así "Atrás" siempre es exacto.
  function stateAt(i, done) {
    const s = blank();
    for (let k = 0; k <= i; k++) {
      const st = steps[k];
      st.set?.(s);
      if (st.task && (k < i || done)) { st.task.after(s); if (st.task.roll) s.dice.vals = st.task.roll; }
    }
    return s;
  }
  const points = s => s.builds.filter(b => b[0] === 0).reduce((n, b) => n + (b[2] ? 2 : 1), 0) + (s.awards.road ? 2 : 0) + (s.awards.army ? 2 : 0);
  // Partida armada para recorrer libremente.
  const showcase = () => ({ ...blank(), builds: board.buildings.map(b => [b.player, b.v, b.city]), roads: board.roads.map(r => [r.player, r.e]), hand: ['madera', 'arcilla', 'trigo', 'trigo', 'mineral'], dice: { at: 'side', vals: [1, 1] } });
  return { steps, stateAt, points, showcase, pips };
}
