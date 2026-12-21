const TERRAIN = {
  bosque: ['Bosque', 'madera', 4], arcilla: ['Colinas', 'ladrillos', 3], pradera: ['Pradera', 'ovejas', 4],
  campo: ['Campo', 'trigo', 4], montana: ['Montaña', 'rocas', 3],
};
const PLURAL = { madera: 'maderas', arcilla: 'ladrillos', lana: 'ovejas', trigo: 'trigos', mineral: 'rocas' };
export const PLAYER_NAMES = ['turquesa', 'coral', 'ciruela', 'mostaza'];
const chance = n => 6 - Math.abs(7 - n);
export function describe(d) {
  switch (d.kind) {
    case 'tile': {
      if (d.type === 'desierto') return ['Desierto', 'No da nada y no lleva número. El ladrón empieza la partida acá.'];
      const [name, res, count] = TERRAIN[d.type];
      return [name, `Da ${res}. Hay ${count} en el tablero. Este produce cuando los dados suman ${d.n}.`];
    }
    case 'token': return [`Número ${d.n}`, `Si los dados suman ${d.n}, este terreno produce. Pasa ${chance(d.n)} de cada 36 tiradas${chance(d.n) === 1 ? '' : ', y los puntitos te lo recuerdan'}.`];
    case 'town': return ['Poblado', `Vale 1 punto. Se apoya en una esquina y recibe 1 recurso de cada terreno que toca. Este es del jugador ${PLAYER_NAMES[d.player]}.`];
    case 'city': return ['Ciudad', `Vale 2 puntos y recibe 2 recursos en vez de 1. Se construye reemplazando un poblado. Esta es del jugador ${PLAYER_NAMES[d.player]}.`];
    case 'road': return ['Camino', `Va en el borde entre dos esquinas y te deja llegar a lugares nuevos. Este es del jugador ${PLAYER_NAMES[d.player]}.`];
    case 'robber': return ['Ladrón', 'El terreno donde está parado no produce. Se mueve cuando los dados suman 7.'];
    case 'port': return ['Puerto', d.port === '3:1'
      ? 'Con un poblado o ciudad en este puerto, cambiás 3 recursos iguales por 1 a elección.'
      : `Con un poblado o ciudad en este puerto, cambiás 2 ${PLURAL[d.port]} por 1 recurso a elección.`];
    case 'deck': return [`Mazo de ${PLURAL[d.res]}`, 'Hay 19 cartas de cada recurso. De acá salen las que producen los terrenos y acá vuelven cuando construís.'];
    case 'dev': return ['Cartas de desarrollo', 'Son 25 y se compran boca abajo. Cada una cuesta 1 roca, 1 oveja y 1 trigo.'];
    case 'cost': return ['Tabla de costos', 'Qué recursos pagás para construir cada cosa. Conviene tenerla siempre a la vista.'];
    case 'award': return d.which === 'road'
      ? ['Camino más largo', 'Vale 2 puntos. Es de quien tenga la ruta continua más larga, con 5 caminos como mínimo.']
      : ['Ejército más grande', 'Vale 2 puntos. Es de quien haya jugado más caballeros, con 3 como mínimo.'];
    case 'hand': return ['Tu mano', 'Los recursos que juntaste. En la partida real no se los mostrás a nadie.'];
    case 'dice': return ['Dados', 'Cada turno empieza tirando los dos. La suma dice qué terrenos producen, para todos los jugadores.'];
  }
}
