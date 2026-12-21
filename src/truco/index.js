// Truco: arma las cartas, los fósforos y el tutorial.
import { createGuide } from '../guide.js';
import { createTable } from './table.js';
import { CHAPTERS, buildTruco } from './tutorial.js';

export function openTruco({ scene, tapCards, tween, shoot, setTags }) {
  document.body.classList.add('truco');
  document.title = 'Truco, para aprender a jugar en 3D';
  document.querySelector('#scene').setAttribute('aria-label', 'Mesa en 3D con cartas españolas y fósforos para anotar.');
  const { root, stage } = createTable({ tween }), tutorial = buildTruco();
  scene.add(root);
  tapCards({ w: 5.8, h: 8.8 });
  const game = {
    chapters: CHAPTERS, key: 'truco-paso-1', name: 'Truco', wait: 900,
    intro: 'Aprendé truco argentino jugando: qué carta gana, cuándo cantar y cómo mentir. Mano a mano, paso por paso.',
    home: { x: 0, z: 1, w: 27, h: 42, phi: 0.62, th: -0.16 },
    free: { label: 'Ver el orden de las cartas', go: tutorial.steps.findIndex(s => s.id === 'orden') },
    score: (step, s) => (step.ch < 2 || step.ch > 6 ? '' : `Vos ${s.score[0]} · Rival ${s.score[1]}`),
  };
  return { guide: createGuide({ game, tutorial, stage, shoot, setTags, setFree: () => {} }), tutorial, stage, root,
    // Todas las cartas del tutorial, en orden: se dibujan de a una mientras la mesa está quieta.
    ahead: [...new Set(tutorial.steps.flatMap((_, i) => { const s = tutorial.stateAt(i, true); return [...s.mine, ...s.rival, ...s.played.map(p => p[1]), ...s.spread.map(c => c.id)]; }))].map(id => () => stage.mesh(id)),
  };
}
