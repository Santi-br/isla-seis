// Entrada: muestra la portada y, al elegir un juego, agranda su foto mientras se arma la mesa. Todo en la misma página:
// recargarla congelaba la pantalla justo en ese momento.
import '@fontsource-variable/instrument-sans';
import './style.css';
import './mesa.css';
import { LASTS, drawing } from './carga.js';

const $ = s => document.querySelector(s), body = document.body;
const linkTo = name => name && $(`#games a[href="?juego=${CSS.escape(name)}"]`);
let open = false;

function enter(name, link) {
  open = true;
  const load = $('#loading'), img = document.createElement('img'), big = document.createElement('strong'), bar = document.createElement('i');
  img.src = link.querySelector('img').src; img.alt = ''; big.textContent = link.querySelector('strong').textContent; bar.id = 'avance';
  load.setAttribute('aria-label', 'Armando la mesa'); load.replaceChildren(img);
  load.insertAdjacentHTML('beforeend', drawing(name)); load.querySelector('.carga').append(big, bar);
  const seen = new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : LASTS));
  body.classList.remove('cover');
  import('./motor.js').then(m => m.start(name, k => (bar.style.scale = `${k} 1`), seen)).catch(err => {
    console.error(err);
    load.textContent = 'No se pudo mostrar la mesa. Revisá la conexión y recargá la página.';
  });
}

const game = new URLSearchParams(location.search).get('juego'), first = linkTo(game);
if (first) enter(game, first);
else {
  body.classList.add('cover');
  for (const a of document.querySelectorAll('#games a')) a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (open) return;
    const name = new URL(a.href).searchParams.get('juego'), photo = a.querySelector('img');
    history.pushState(null, '', a.getAttribute('href'));
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return enter(name, a);
    photo.style.viewTransitionName = 'foto';
    document.startViewTransition(() => { photo.style.viewTransitionName = ''; enter(name, a); return $('#loading img').decode().catch(() => {}); });
  });
  // Mientras se elige, se prepara lo que usan todos los juegos.
  const ahead = () => import('./motor.js').then(m => m.preload()).catch(() => { /* se vuelve a intentar al entrar */ });
  addEventListener('load', () => setTimeout(ahead, 600));
}
addEventListener('popstate', () => location.reload());
