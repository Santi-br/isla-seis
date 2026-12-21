// Guion del tutorial: una partida corta, contada paso a paso.
// Cada paso dice qué cambia en la mesa (set), qué se mira (shot) y, si hay, qué tiene que hacer la persona (task).
import { planLesson } from './lesson.js';
import { pips } from './logic.js';

export const CHAPTERS = ['Objetivo', 'La isla', 'Preparación', 'Tu turno', 'Comercio', 'Construir', 'El ladrón', 'Cartas especiales', 'Ganar', 'Repaso'];

export function buildTutorial(board) {
  const L = planLesson(board);
  const eight = board.tiles.filter(t => t.n === 8), hot = board.tiles.filter(t => t.n === 8 || t.n === 6);
  const first = type => board.tiles.filter(t => t.type === type).sort((a, b) => b.z - a.z)[0];
  const at = (o, y = 1.6) => ({ x: o.x, y, z: o.z });
  const mid = e => ({ x: (e.a.x + e.b.x) / 2, y: 1, z: (e.a.z + e.b.z) / 2 });
  const tileOf = (v, type) => ({ ...at(v.tiles.find(t => t.type === type)), y: 1.5 });
  const pay = (s, ...list) => { for (const r of list) s.hand.splice(s.hand.indexOf(r), 1); };
  const gain = (s, ...list) => s.hand.push(...list);

  const ISLAND = { x: 0, z: 0, w: 45, h: 43 };
  const ISLAND_HAND = { x: 0, z: 9, w: 46, h: 56, phi: 0.62 };
  const NEAR_A = { x: (L.A.x + L.P.x) / 2, z: (L.A.z + L.P.z) / 2, w: 17, h: 15, phi: 0.7 };
  const HAND = { x: 0, z: 30, w: 27, h: 20, phi: 0.5 };

  const steps = [
    { ch: 0, title: 'Llegá a 10 puntos', shot: { x: -23, z: 29, w: 21, h: 17, phi: 0.75 },
      text: 'Gana quien llega primero, en su turno. Un poblado vale 1 punto y una ciudad, 2. Estas son tus piezas.',
      tags: [{ pos: { x: -23, y: 2.4, z: 29.4 }, text: 'Poblado, 1 punto' }, { pos: { x: -21.5, y: 3, z: 26.4 }, text: 'Ciudad, 2 puntos' }, { pos: { x: -21, y: 1.4, z: 34 }, text: 'Caminos' }] },
    { ch: 1, title: 'Cada terreno da un recurso', shot: ISLAND,
      text: 'Con esos recursos se construye todo. El desierto es el único que no da nada.',
      tags: [['bosque', 'Madera'], ['arcilla', 'Ladrillo'], ['pradera', 'Oveja'], ['campo', 'Trigo'], ['montana', 'Roca'], ['desierto', 'Nada']].map(([t, text]) => ({ pos: { x: first(t).x, y: 0.3, z: first(t).z + 2.3 }, text })) },
    { ch: 1, title: 'El número dice cuándo', shot: ISLAND, raise: hot,
      text: 'En cada turno se tiran dos dados. Si la suma coincide con el número, el terreno produce. El 6 y el 8 son los que más salen: tienen más puntitos.' },
    { ch: 2, title: 'Elegí tu primera esquina', shot: ISLAND, points: true,
      set: s => L.round1.forEach(r => { s.builds.push([r.player, r.v]); s.roads.push([r.player, r.e]); }),
      text: 'Se empieza con 2 poblados y 2 caminos. Buscá una esquina con terrenos distintos y números que salgan seguido.',
      task: { spots: [
        { pos: at(L.A), good: true, name: 'Esquina con oveja 12, madera 8 y trigo 5' },
        { pos: at(L.near), name: 'Esquina al lado de un rival', no: 'Muy cerca de un rival. Entre dos poblados tiene que haber al menos dos bordes.' },
        { pos: at(L.poor), name: 'Esquina de la costa', no: `Se puede, pero ahí solo tocás ${L.poor.tiles.length === 1 ? 'un terreno' : `${L.poor.tiles.length} terrenos`}. Buscá una con tres.` }],
        after: s => s.builds.push([0, L.A]), ok: 'Muy buena: oveja, madera y trigo, y con un 8.' } },
    { ch: 2, title: 'Sumale un camino', shot: NEAR_A, points: true,
      text: 'Sale del poblado hacia donde quieras crecer. Acá conviene ir a la costa, donde hay un puerto.',
      task: { spots: L.A.edges.map(e => ({ pos: mid(e), good: e === L.eA, name: e === L.eA ? 'Camino hacia la costa' : 'Camino hacia el interior', no: 'Es válido, pero por ahí te alejás del puerto. Probá hacia la costa.' })),
        after: s => s.roads.push([0, L.eA]), ok: 'Listo. Más adelante vas a llegar al puerto por ahí.' } },
    { ch: 2, title: 'El segundo poblado ya te da cartas', shot: ISLAND_HAND, points: true,
      set: s => { s.builds.push([0, L.B]); s.roads.push([0, L.eB]); gain(s, 'lana', 'arcilla', 'arcilla'); L.round2.forEach(r => { s.builds.push([r.player, r.v]); s.roads.push([r.player, r.e]); }); },
      text: 'Recibís 1 recurso por cada terreno que toca: 1 oveja y 2 ladrillos. La segunda vuelta se juega al revés: quien puso último, ahora pone primero.',
      from: { lana: tileOf(L.B, 'pradera'), arcilla: tileOf(L.B, 'arcilla') } },
    { ch: 3, title: 'Primero, los dados', shot: ISLAND_HAND, points: true,
      text: 'Tu turno siempre empieza así. Después podés comerciar y construir.',
      task: { button: 'Tirar los dados', roll: [5, 3], raise: eight, after: s => gain(s, 'madera', 'lana'),
        from: { madera: tileOf(L.A, 'bosque'), lana: tileOf(L.B, 'pradera') },
        ok: 'Salió 8: te tocan 1 madera y 1 oveja. Los rivales que tocan un 8 también cobran, aunque sea tu turno.' } },
    { ch: 4, title: 'Cambiá con otros jugadores', shot: { ...HAND, x: 7, w: 44, h: 22 }, points: true,
      text: 'Te sobra una oveja y te falta trigo. En tu turno podés proponer cualquier cambio. Los demás solo pueden comerciar con vos.',
      task: { button: 'Ofrecer 1 oveja por 1 trigo', after: s => { pay(s, 'lana'); gain(s, 'trigo'); }, from: { trigo: { x: 24, y: 1, z: 28 } }, ok: 'Coral aceptó. Los dos ganaron algo.' } },
    { ch: 4, title: 'O cambiá con el banco', shot: { x: -37, z: -2.6, w: 18, h: 29, phi: 0.45 }, points: true,
      text: 'Si nadie quiere, el banco siempre acepta: 4 cartas iguales por 1 a elección. Es caro, pero nunca falla.',
      tags: [{ pos: { x: -33.4, y: 0.3, z: 6.8 }, text: '4 iguales por 1' }] },
    { ch: 5, title: 'Todo tiene un costo', shot: { x: -33, z: 30.6, w: 12, h: 11, phi: 0.3 }, points: true,
      set: s => gain(s, 'madera', 'lana'),
      from: { madera: tileOf(L.A, 'bosque'), lana: tileOf(L.B, 'pradera') },
      text: 'Volvió a salir 8 y cobraste otra vez. La tabla dice qué cartas entregás: un camino cuesta 1 madera y 1 ladrillo.' },
    { ch: 5, title: 'Construí un camino', shot: NEAR_A, points: true,
      text: 'Tiene que seguir desde una pieza tuya. Tocá el borde que lleva al puerto.',
      task: { spots: [{ pos: mid(L.eP), good: true, name: 'Borde que lleva al puerto' }], after: s => { pay(s, 'madera', 'arcilla'); s.roads.push([0, L.eP]); }, ok: 'Pagaste 1 madera y 1 ladrillo, y ya llegaste al puerto.' } },
    { ch: 5, title: 'Fundá un poblado', shot: NEAR_A, points: true,
      text: 'Cuesta 1 madera, 1 ladrillo, 1 oveja y 1 trigo. Va en una esquina a la que lleguen tus caminos.',
      task: { spots: [{ pos: at(L.P), good: true, name: 'Esquina del puerto' }, { pos: at(L.step), name: 'Esquina intermedia', no: 'Queda pegada a tu otro poblado. Tiene que haber al menos dos bordes entre los dos.' }],
        after: s => { pay(s, 'madera', 'arcilla', 'lana', 'trigo'); s.builds.push([0, L.P]); }, ok: '¡Ya tenés 3 puntos!' } },
    { ch: 5, title: 'Aprovechá el puerto', shot: { x: L.port.x, z: L.port.z - 1.5, w: 14, h: 12, phi: 0.55 }, points: true,
      text: 'Con un poblado en este puerto, cambiás 2 ladrillos por 1 carta a elección. En los puertos 3:1, van 3 iguales de cualquier recurso.',
      tags: [{ pos: { x: L.port.x, y: 0.5, z: L.port.z + 1.6 }, text: '2 ladrillos por 1' }] },
    { ch: 5, title: 'Convertilo en ciudad', shot: { ...NEAR_A, x: L.A.x, z: L.A.z + 1 }, points: true,
      set: s => gain(s, 'trigo', 'trigo', 'mineral', 'mineral', 'mineral'),
      text: 'Pasaron unos turnos y juntaste 2 trigos y 3 rocas. Tocá tu poblado para reemplazarlo.',
      task: { spots: [{ pos: at(L.A, 2.2), good: true, name: 'Tu poblado' }], after: s => { pay(s, 'trigo', 'trigo', 'mineral', 'mineral', 'mineral'); s.builds.find(b => b[1] === L.A)[2] = true; },
        ok: 'Vale 2 puntos y ahora cobra 2 cartas en vez de 1.' } },
    { ch: 6, title: '¡Salió 7!', shot: ISLAND_HAND, points: true, roll: [4, 3], set: s => (s.dice.vals = [4, 3]),
      text: 'Con un 7 no produce nadie. Quien tenga más de 7 cartas en la mano descarta la mitad, redondeando para abajo.' },
    { ch: 6, title: 'Mové el ladrón', shot: ISLAND, points: true,
      text: 'Quien sacó el 7 lo lleva a otro terreno, que deja de producir. Elegí uno que moleste a un rival.',
      task: { spots: [
        { pos: at(L.target), good: true, name: `Bosque ${L.target.n}, con un rival` },
        { pos: at(L.selfish), name: `Bosque ${L.selfish.n}, con tu ciudad`, no: 'Ahí está tu propia ciudad: te bloquearías a vos.' },
        { pos: at(L.lonely), name: `Campo ${L.lonely.n}, sin nadie`, no: 'Ahí no hay nadie a quien molestar ni robarle.' }],
        after: s => { s.robber = L.target; gain(s, 'mineral'); }, from: { mineral: { x: L.target.x, y: 2, z: L.target.z } },
        ok: 'Ese bosque queda bloqueado, y le robaste 1 carta al azar a un rival que lo toca.' } },
    { ch: 7, title: 'Comprá una carta de desarrollo', shot: { x: 18, z: 12, w: 58, h: 56, phi: 0.55 }, points: true,
      set: s => gain(s, 'lana', 'trigo'),
      text: 'Cuesta 1 roca, 1 oveja y 1 trigo. Se compra boca abajo: solo vos sabés cuál te tocó.',
      task: { button: 'Comprar una carta', after: s => { pay(s, 'mineral', 'lana', 'trigo'); gain(s, 'dev'); }, ok: 'Es tuya. Se juega una por turno, y nunca la que compraste en ese mismo turno.' } },
    { ch: 7, title: 'Hay cinco tipos', shot: { x: 0, z: 35, w: 31, h: 15, phi: 0.3 }, points: true,
      set: s => { s.hand = []; s.shown = ['caballero', 'punto', 'caminos', 'abundancia', 'monopolio']; },
      text: 'Tocá cada carta para ver qué hace.',
      look: [
        ['Caballero', 'Caballero (hay 14): movés el ladrón y robás 1 carta, como si hubiera salido 7.'],
        ['Un punto', 'Punto (hay 5): vale 1 punto. La guardás en secreto y la mostrás cuando te alcanza para ganar.'],
        ['Dos caminos', 'Dos caminos (hay 2): los ponés gratis.'],
        ['Abundancia', 'Abundancia (hay 2): tomás 2 recursos a elección del banco.'],
        ['Monopolio', 'Monopolio (hay 2): nombrás un recurso y todos te dan los que tengan.'],
      ].map(([name, say], i) => ({ pos: { x: (i - 2) * 6.1, y: 0.2, z: 39 }, name, say })) },
    { ch: 7, title: 'El camino más largo', shot: { x: -1, z: 14, w: 32, h: 32, phi: 0.6 }, points: true,
      set: s => { s.shown = []; L.trail.forEach(e => s.roads.push([0, e])); s.awards.road = true; },
      text: 'Con 5 caminos seguidos ganás esta carta, que vale 2 puntos. Si alguien arma una ruta más larga, te la saca.' },
    { ch: 7, title: 'El ejército más grande', shot: { x: 2, z: 30, w: 31, h: 17, phi: 0.5 }, points: true,
      set: s => { s.shown = ['caballero', 'caballero', 'caballero']; s.awards.army = true; },
      text: 'Con 3 caballeros jugados te llevás otros 2 puntos. También te la pueden sacar, si alguien juega más que vos.' },
    { ch: 8, title: '¡Ganaste!', shot: { x: 0, z: 5, w: 46, h: 52, phi: 0.6 }, points: true,
      set: s => { s.shown = []; s.builds.find(b => b[1] === L.B)[2] = true; s.builds.push([0, L.D]); },
      text: 'Dos ciudades, dos poblados y las dos cartas especiales: 10 puntos en tu turno. Se termina la partida.',
      tags: [[L.A, 2], [L.B, 2], [L.P, 1], [L.D, 1], [{ x: -11, z: 27.2 }, 2], [{ x: 11, z: 27.2 }, 2]].map(([o, n]) => ({ pos: at(o, 2), text: `+${n}`, big: true })) },
    { ch: 9, title: 'Sale un 8 en el turno de un rival. ¿Cobrás?', shot: ISLAND, points: true, raise: eight,
      quiz: [['Sí, si toco un 8', true, 'Exacto. Los dados son para todos, sin importar de quién sea el turno.'], ['No, solo en mi turno', false, 'En realidad sí: los dados son para todos. Por eso conviene mirar cada tirada.']] },
    { ch: 9, title: 'Tenés 9 cartas y sale un 7. ¿Cuántas descartás?', shot: ISLAND_HAND, points: true,
      set: s => (s.hand = ['madera', 'madera', 'arcilla', 'arcilla', 'lana', 'lana', 'trigo', 'trigo', 'mineral']),
      quiz: [['4', true, 'Bien. La mitad de 9 es 4 y medio, y se redondea para abajo.'], ['5', false, 'Son 4: la mitad se redondea para abajo.'], ['Ninguna', false, 'Con más de 7 cartas descartás la mitad: acá serían 4.']] },
    { ch: 9, title: '¿Dónde podés fundar un poblado?', shot: { ...NEAR_A, w: 20, h: 18 }, points: true,
      quiz: [['En cualquier esquina libre', false, 'Falta algo: tiene que llegar un camino tuyo y haber al menos dos bordes hasta el poblado más cercano.'], ['Donde llegue mi camino, a dos bordes de otro', true, 'Eso es. Ya sabés lo que más se olvida en la mesa.']] },
    { ch: 9, title: 'Ya sabés jugar', shot: { x: 0, z: 5, w: 60, h: 58, phi: 0.7 }, end: true,
      text: 'En cada turno: tirás los dados, comerciás y construís. Si en plena partida te queda una duda, tocá esa pieza en la mesa.' },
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
