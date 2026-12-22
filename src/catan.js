// Catán: arma el tablero, el tutorial y la mesa libre.
import { buildBoard } from './logic.js';
import { createSet } from './pieces.js';
import { createStage } from './stage.js';
import { CHAPTERS, buildTutorial } from './tutorial.js';
import { createGuide } from './guide.js';
import { createExplorer } from './explore.js';

const RES = { madera: 'madera', arcilla: 'ladrillo', lana: 'oveja', trigo: 'trigo', mineral: 'roca', dev: 'desarrollo' };

// Imágenes que tienen que estar listas para mostrar la mesa.
export const CATAN_ART = ['agua', 'agua-relieve', ...['madera', 'arcilla', 'lana', 'trigo', 'mineral', 'dorso', 'caballero', 'punto', 'caminos', 'abundancia', 'monopolio'].map(k => `carta-${k}`), 'premio-road', 'premio-army', 'costos-0', 'costos-1', 'costos-2', 'costos-3'];

// Tablero y piezas, sin nada de la página: se puede armar por adelantado desde la portada.
export function buildCatan(small) {
  const board = buildBoard(2026);
  return { board, set: createSet(board, small) };
}

export function openCatan({ scene, tween, shoot, setTags, small, shades, built, ...view }) {
  document.title = 'Catán en 3D · Isla Seis';
  const { board, set } = built;
  scene.add(set.root);
  const stage = createStage({ set, tween, shades, small }), tutorial = buildTutorial(board, small);
  const explorer = createExplorer({ set, stage, board, tween, shoot, ...view });
  // Dos modos: tutorial y mesa libre.
  function setFree(on) {
    explorer.enable(on);
    document.body.classList.toggle('free', on);
    if (on) { setTags([]); stage.raise(); stage.apply(tutorial.showcase()); explorer.view('mesa'); }
  }
  const game = {
    chapters: CHAPTERS, key: 'isla-seis-paso-3', name: 'Catán',
    intro: 'Aprendé a jugar a Catán en unos minutos, con una partida guiada en esta mesa. Proyecto no oficial, con arte propio.',
    home: { x: 0, z: 1, w: 52, h: 50, phi: 0.72, th: -0.22, m: { x: 0, z: 0, w: 42, h: 38, phi: 0.55, th: -0.12 } }, free: { label: 'Explorar la mesa' }, cardName: r => RES[r],
    score(step, state) { const n = tutorial.points(state); return !step.points ? '' : n === 1 ? '1 punto' : `${n} puntos`; },
  };
  const guide = createGuide({ game, tutorial, stage, shoot, setTags, setFree });
  document.querySelector('#learn').addEventListener('click', () => guide.home());
  return { guide, explorer, set, board, tutorial };
}
