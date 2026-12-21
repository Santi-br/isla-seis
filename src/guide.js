// Panel del tutorial: portada, pasos, tareas, preguntas e índice.
import { CHAPTERS } from './tutorial.js';

const $ = s => document.querySelector(s);
const KEY = 'isla-seis-paso';
const memo = {
  get: () => { try { return +localStorage.getItem(KEY) || 0; } catch { return 0; } },
  set: v => { try { localStorage.setItem(KEY, v); } catch { /* sin guardado */ } },
};

export function createGuide({ tutorial, stage, shoot, setTags, setFree }) {
  const { steps, stateAt, points } = tutorial;
  const box = $('#lesson'), title = $('#title'), say = $('#say'), choices = $('#choices'), next = $('#next'), back = $('#back');
  const chapter = $('#chapter'), score = $('#score'), index = $('#index'), track = $('.track');
  const done = new Set();
  let cur = -1, run = 0, mode = 'home', lastShot = null;

  const frame = (s, ms) => shoot((lastShot = s), ms);
  function message(text, tone = '') { say.textContent = text; say.dataset.tone = tone; }
  function button(text, onTap, main) {
    const b = document.createElement('button');
    b.textContent = text; b.className = main ? 'main' : 'option';
    b.addEventListener('click', () => onTap(b));
    choices.append(b);
  }
  function showIndex(on) { box.classList.toggle('indexing', on); chapter.setAttribute('aria-expanded', on); }
  function showScore(state) {
    score.hidden = !steps[cur].points;
    const n = points(state);
    score.textContent = n === 1 ? '1 punto' : `${n} puntos`;
  }

  function home() {
    setFree(false);
    run++; cur = -1; mode = 'home';
    box.hidden = false; box.className = 'home'; showIndex(false);
    title.textContent = 'Isla Seis';
    message('Aprendé a jugar a Catán en unos minutos, con una partida guiada en esta mesa. Proyecto no oficial, con arte propio.');
    choices.replaceChildren();
    const saved = Math.min(memo.get(), steps.length - 1), resume = saved > 0 && saved < steps.length - 1;
    if (resume) button(`Seguir desde “${CHAPTERS[steps[saved].ch]}”`, () => go(saved), true);
    button(resume ? 'Empezar de nuevo' : 'Empezar', restart, !resume);
    button('Explorar la mesa', leave);
    setTags([]); stage.raise(); stage.apply(tutorial.showcase());
    frame({ x: 0, z: 1, w: 52, h: 50, phi: 0.72, th: -0.22 }, 1500);
  }
  function restart() { done.clear(); go(0); }
  function leave() { run++; box.hidden = true; mode = 'free'; setFree(true); }

  async function go(i) {
    const mine = ++run, st = steps[i], ready = done.has(i), onward = i === cur + 1;
    cur = i; mode = 'step'; memo.set(i);
    box.className = ''; showIndex(false);
    chapter.querySelector('span').textContent = CHAPTERS[st.ch];
    $('#bar').style.scale = `${(i + 1) / steps.length} 1`;
    track.setAttribute('aria-valuenow', i + 1);
    title.textContent = st.title;
    choices.replaceChildren();
    if (ready && st.task) message(st.task.ok, 'good'); else message(st.text || 'Elegí una respuesta.');
    const pending = (st.task || st.quiz) && !ready;
    next.disabled = false; next.hidden = !!st.end;
    next.textContent = st.task && !ready ? 'Mostrame' : 'Seguir';
    next.classList.toggle('quiet', !!pending);

    if (st.task?.button && !ready) button(st.task.button, finish, true);
    st.quiz?.forEach(([text, right, why]) => button(text, b => {
      for (const o of choices.children) delete o.dataset.state;
      b.dataset.state = right ? 'right' : 'wrong';
      message(why, right ? 'good' : 'hint');
      if (right) { done.add(i); next.classList.remove('quiet'); }
    }));
    if (st.end) { button('Explorar la mesa', leave, true); button('Repetir el tutorial', restart); }

    const state = stateAt(i, ready);
    showScore(state); setTags([]);
    frame(st.shot);
    if (st.roll && onward) { await stage.roll(st.roll, 'center'); if (mine !== run) return; }
    stage.raise(st.raise || (ready && st.task?.raise) || []);
    stage.apply(state, { from: st.from });
    if (st.task?.spots && !ready) setTags(st.task.spots.map(s => ({ ...s, onTap: el => {
      if (s.good) return finish();
      el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope');
      message(s.no, 'hint');
    } })));
    else if (st.look) setTags(st.look.map(l => ({ ...l, onTap: el => {
      document.querySelectorAll('.spot.on').forEach(o => o.classList.remove('on'));
      el.classList.add('on'); message(l.say);
    } })));
    else if (st.tags) setTags(st.tags);
  }

  async function finish() {
    const i = cur, task = steps[i].task, mine = ++run;
    done.add(i); setTags([]); choices.replaceChildren();
    if (task.roll) { next.disabled = true; await stage.roll(task.roll, 'center'); if (mine !== run) return; next.disabled = false; }
    const state = stateAt(i, true);
    stage.raise(task.raise || []);
    stage.apply(state, { from: task.from });
    message(task.ok, 'good'); showScore(state);
    next.textContent = 'Seguir'; next.classList.remove('quiet');
    next.focus({ preventScroll: true });
  }
  function forward() {
    if (mode !== 'step' || next.disabled) return;
    if (steps[cur].task && !done.has(cur)) finish();
    else if (cur < steps.length - 1) go(cur + 1);
  }
  const backward = () => (cur > 0 ? go(cur - 1) : home());

  next.addEventListener('click', forward);
  back.addEventListener('click', backward);
  $('#exit').addEventListener('click', home);
  chapter.addEventListener('click', () => showIndex(!box.classList.contains('indexing')));
  CHAPTERS.forEach((name, c) => {
    const b = document.createElement('button');
    b.textContent = name;
    b.addEventListener('click', () => go(steps.findIndex(s => s.ch === c)));
    index.append(b);
  });
  track.setAttribute('aria-valuemax', steps.length);

  return {
    home, go, forward,
    reframe: () => lastShot && shoot(lastShot, 1),
    key(e) {
      if (mode !== 'step' || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight') forward();
      else if (e.key === 'ArrowLeft') backward();
      else if (e.key === 'Escape') showIndex(false);
    },
  };
}
