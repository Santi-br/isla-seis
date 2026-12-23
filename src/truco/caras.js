// La cara que hace las señas: dibujo propio, sobre una carta en blanco como las del mazo.
// Lo que se ve quieto es la seña ya hecha; la animación arranca de la cara normal (mesa.css, .cara).
// Mira de frente: su derecha queda a la izquierda de quien la mira.
const INK = '#2b1a12', LIP = '#c9695b', eye = (x, extra = '') => `<g class="ojo ${extra}"><ellipse cx="${x}" cy="116" rx="13" ry="9.5" fill="#fffaf0" stroke="${INK}" stroke-width="3"/><circle cx="${x}" cy="116" r="6" fill="#4a2d1c"/><circle cx="${x + 2}" cy="113.5" r="1.9" fill="#fff"/></g>`;
const brow = (x, s) => `<path class="ceja" d="M${x - 17 * s},100 Q${x},86 ${x + 16 * s},97" fill="none" stroke="#3a2114" stroke-width="7.5" stroke-linecap="round"/>`;
const line = (d, w = 4.5) => `<path d="${d}" fill="none" stroke="#7e2c22" stroke-width="${w}" stroke-linecap="round"/>`;
const NORMAL = line('M82,170 Q100,179 118,170', 5);
const lado = k => `<g transform="translate(${100 + 23 * k} 168) scale(${k} 1)">${line('M-20,5 Q-2,5 13,-7', 6)}${line('M17,-17 Q25,-7 18,4', 3)}</g>`;
const BOCA = {
  derecha: lado(-1), izquierda: lado(1),
  // Sutil, con la misma línea que las demás bocas: el labio de abajo se mete bajo un borde finito de dientes.
  labio: `<g class="bajo"><path d="M86,173 Q100,177 114,173 Q110,182 100,182.5 Q90,182 86,173 Z" fill="${LIP}"/></g>
    <g class="dientes"><path d="M88,168.5 Q100,171 112,168.5 L110.5,173 Q100,176 89.5,173 Z" fill="#fffdf5" stroke="#7e2c22" stroke-width="1"/></g>
    ${line('M79,165.5 Q89,169.5 100,169.5 Q111,169.5 121,165.5', 4.5)}<g class="aprieta">${line('M93,189 Q100,191.5 107,189', 2.2)}</g>`,
  // Los labios se juntan apenas y sale un corazón chico.
  beso: `<g class="labios"><path d="M100,163.5 Q96.5,160 93,163 Q90.5,166 93.5,168.5 Q91.5,172 95,174.5 Q100,177 105,174.5 Q108.5,172 106.5,168.5 Q109.5,166 107,163 Q103.5,160 100,163.5 Z" fill="${LIP}"/>${line('M94.5,168.8 Q100,167 105.5,168.8', 1.8)}</g>
    <g class="corazon"><path d="M132,152 C126,147 123,142.5 126,139 C128.5,136.5 131,138 132,141 C133,138 135.5,136.5 138,139 C141,142.5 138,147 132,152 Z" fill="#d8503f"/></g>`,
};
// Los gestos de la boca se muestran un poco más de cerca.
const CERCA = ['labio', 'beso'];
// gesto: cejas, guino, derecha, izquierda, labio, beso o nada (cara normal).
export const cara = (gesto = 'normal') => `<svg class="cara-${gesto}" viewBox="0 0 200 250" aria-hidden="true">
  <rect x="1" y="1" width="198" height="248" rx="13" fill="#f6efdf"/><rect x="11" y="11" width="178" height="228" rx="6" fill="#d9e0c4" stroke="#8d8671" stroke-width="1.5"/>
  <svg x="12" y="12" width="176" height="226" viewBox="${CERCA.includes(gesto) ? '27 40 146 187.5' : '12 12 176 226'}">
  <path d="M11,239 V226 Q28,203 76,197 H124 Q172,203 189,226 V239 Z" fill="#1f6b60" stroke="${INK}" stroke-width="3"/><path d="M74,197 L100,222 L126,197" fill="#f6efdf" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M80,180 V200 Q100,220 120,200 V180 Z" fill="#d79a6c" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="42" cy="124" rx="10" ry="15" fill="#e3a97b" stroke="${INK}" stroke-width="3"/><ellipse cx="158" cy="124" rx="10" ry="15" fill="#e3a97b" stroke="${INK}" stroke-width="3"/>
  <path d="M46,104 Q46,48 100,48 Q154,48 154,104 V136 Q152,200 100,204 Q48,200 46,136 Z" fill="#efbb8d" stroke="${INK}" stroke-width="3.5"/>
  <path d="M42,112 Q30,34 98,30 Q172,28 158,112 Q153,72 134,58 Q104,66 70,56 Q51,72 42,112 Z" fill="#4a2a19" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="66" cy="150" rx="12" ry="7" fill="#e28d6f" opacity=".5"/><ellipse cx="134" cy="150" rx="12" ry="7" fill="#e28d6f" opacity=".5"/>
  ${brow(72, 1)}${brow(128, -1)}${eye(72, 'der')}${eye(128)}
  ${gesto === 'cejas' ? `<g class="gesto">${line('M74,72 Q100,67 126,72', 2.5)}</g>` : ''}<g class="cerrado"><path d="M114,117 Q128,127 143,115" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${line('M147,108 L154,104 M148,115 L156,115', 3)}</g>
  <path d="M100,118 Q91,140 95,145 Q100,149 107,145" fill="none" stroke="#a8633f" stroke-width="4" stroke-linecap="round"/>
  <g class="normal">${NORMAL}</g><g class="gesto">${BOCA[gesto] || NORMAL}</g>
  </svg>
</svg>`;
