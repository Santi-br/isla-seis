// Panel del tutorial: portada, pasos, tareas, preguntas e índice.
// Sirve para cualquier juego: cada uno trae sus textos en `game`.
import { portrait } from './look.js';
const $ = s => document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms));

// game: { chapters, key, name, intro, home, free: { label, go }, score(paso, estado), cardName(clave) }
export function createGuide({ game, tutorial, stage, shoot, setTags, setFree }) {
  const { steps, stateAt } = tutorial, CHAPTERS = game.chapters;
  const memo = {
    get: () => { try { return +localStorage.getItem(game.key) || 0; } catch { return 0; } },
    set: v => { try { localStorage.setItem(game.key, v); } catch { /* sin guardado */ } },
  };
  const box = $('#lesson'), title = $('#title'), say = $('#say'), choices = $('#choices'), next = $('#next'), back = $('#back');
  const chapter = $('#chapter'), score = $('#score'), index = $('#index'), phase = $('#phase'), track = $('.track');
  const done = new Set();
  let cur = -1, run = 0, mode = 'home', lastShot = null, beat = 0;

  const frame = (s, ms) => shoot((lastShot = s), ms);
  // Lo que va entre asteriscos en un texto sale subrayado con el trazo azul.
  function message(text, tone = '') {
    say.replaceChildren(...text.split('*').map((t, i) => (i % 2 ? Object.assign(document.createElement('b'), { textContent: t }) : t)));
    say.dataset.tone = tone;
  }
  function button(text, onTap, main) {
    const b = document.createElement('button');
    b.textContent = text; b.className = main ? 'main' : 'option';
    b.addEventListener('click', () => onTap(b));
    choices.append(b);
  }
  function showIndex(on) { box.classList.toggle('indexing', on); chapter.setAttribute('aria-expanded', on); }
  function showScore(state) {
    const text = game.score(steps[cur], state);
    score.hidden = !text; score.textContent = text;
  }

  function home() {
    setFree(false);
    run++; cur = -1; mode = 'home';
    box.hidden = false; box.className = 'home'; showIndex(false);
    title.textContent = game.name;
    message(game.intro);
    choices.replaceChildren();
    const saved = Math.min(memo.get(), steps.length - 1), resume = saved > 0 && saved < steps.length - 1;
    if (resume) button(`Seguir desde “${CHAPTERS[steps[saved].ch]}”`, () => go(saved), true);
    button(resume ? 'Empezar de nuevo' : 'Empezar', restart, !resume);
    button(game.free.label, leave);
    button('Elegir otro juego', () => { const u = new URL(location.href); u.searchParams.delete('juego'); location.href = u; });
    setTags([]); stage.raise(); stage.apply(tutorial.showcase());
    frame(game.home, 1500);
  }
  // En el celular, al resolver se muestra primero el tablero y después la mano (task.show).
  const ending = task => (portrait() && task?.show ? task.show.at(-1) : task?.shot);
  function restart() { done.clear(); go(0); }
  function leave() {
    if (game.free.go !== undefined) return go(game.free.go);
    run++; box.hidden = true; mode = 'free'; setFree(true);
  }

  // Una tirada: la cámara se acerca, los dados ruedan y la suma queda un momento a la vista. Devuelve false si se interrumpe.
  async function throwDice(vals, mine, { src, who, ms, hold = 1300 } = {}) {
    setTags([]);
    if (lastShot !== stage.dice.shot) { frame(stage.dice.shot, 750); await wait(520); if (mine !== run) return false; }
    await stage.roll(vals, 'center', { src, ms });
    if (mine !== run) return false;
    setTags([stage.dice.sum(vals, who)]);
    await wait(hold);
    if (mine !== run) return false;
    setTags([]);
    return true;
  }

  // Muestra turnos de a uno: tira o pone piezas, deja el cartel y pasa al siguiente. Devuelve false si se interrumpe.
  async function playTurns(turns, state, mine) {
    let tags = [];
    for (const t of turns) {
      if (t.m && portrait()) { frame(t.m, 750); await wait(420); if (mine !== run) return false; }
      if (t.roll && !await throwDice(t.roll, mine, { src: t.src, who: t.who, ms: 950, hold: 850 })) return false;
      t.do?.(state); stage.apply(state);
      if (t.alone) tags = [];
      if (t.tag) tags.push(t.tag);
      showScore(state);
      if (t.roll) continue; // los carteles de cada uno van todos juntos al final, sobre la mesa entera
      setTags(tags);
      await wait(t.ms || 1100);
      if (mine !== run) return false;
    }
    if (turns.some(t => t.roll) || (portrait() && turns.some(t => t.m))) frame(steps[cur].shot, 900);
    if (turns.some(t => t.roll)) setTags(tags);
    return true;
  }

  const shake = el => { el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope'); };
  // Los carteles que quedan a la vista cuando terminan los turnos.
  const lastTags = turns => turns.reduce((l, t) => [...(t.alone ? [] : l), ...(t.tag ? [t.tag] : [])], []);
  const askSpots = spots => setTags(spots.map(s => ({ ...s, onTap: el => { if (s.good) return finish(); shake(el); message(s.no, 'hint'); } })));
  // Ordenar: cada toque pone el número siguiente y tocar de nuevo lo saca. Se revisa cuando están todas.
  function askSequence(list) {
    let picked = [];
    const draw = () => setTags(list.map(c => {
      const at = picked.indexOf(c);
      return { ...c, mark: at < 0 ? '' : `${at + 1}`, name: at < 0 ? c.name : `${c.name}, puesta en el lugar ${at + 1}. Tocá para sacarla`, onTap: () => {
        if (at >= 0) { picked = picked.filter(o => o !== c); message('La sacaste. Elegí de nuevo.'); return draw(); }
        picked.push(c);
        if (picked.length < list.length) { message(`Van ${picked.length} de ${list.length}. Si te equivocaste, tocá la carta otra vez para sacarla.`); return draw(); }
        const wrong = list.findIndex((o, i) => picked[i] !== o);
        if (wrong < 0) return finish();
        picked = picked.slice(0, wrong);
        message(`${wrong === 0 ? 'La primera no es esa' : wrong === 1 ? 'La primera está bien, la segunda no' : 'Las dos primeras están bien, la tercera no'}: hay una más fuerte. Seguí desde ahí.`, 'hint');
        draw();
      } };
    }).sort((p, q) => p.pos.z - q.pos.z || p.pos.x - q.pos.x));
    draw();
  }

  // Tocar varios lugares: cada uno manda su carta a la mano; tocar de nuevo la devuelve.
  function askCollect(task, state) {
    const picked = new Set(), goal = task.collect.filter(c => !c.no).length;
    const draw = () => setTags(task.collect.map(c => ({ ...c, mark: picked.has(c) ? '✓' : '', onTap: el => {
      if (c.no) { shake(el); return message(c.no, 'hint'); }
      if (picked.delete(c)) {
        if (c.res) { state.hand.splice(state.hand.lastIndexOf(c.res), 1); stage.apply(state); }
        message('La sacaste. Tocá de nuevo para elegirla.'); return draw();
      }
      picked.add(c);
      if (c.res) { state.hand.push(c.res); stage.apply(state, { from: { [c.res]: c.pos } }); }
      if (picked.size === goal) return finish();
      message(c.say, 'good'); draw();
    } })));
    draw();
  }
  // Tocar cartas de la mano: para pagar (need) o para descartar (count).
  function askCards(task, state) {
    const need = task.need && [...task.need], picked = [];
    const undo = () => {
      const res = picked.pop();
      need?.push(res); state.hand.push(res); stage.apply(state);
      message(picked.length ? task.more(need ? need.length : task.count - picked.length) : steps[cur].text); draw();
    };
    const draw = () => { choices.replaceChildren(); if (picked.length) button('Devolver la última', undo); setTags(stage.handSpots().map(c => ({ pos: c.pos, name: `Carta de ${game.cardName(c.res)}`, onTap: el => {
      if (need && !need.includes(c.res)) { shake(el); return message(task.no, 'hint'); }
      need?.splice(need.indexOf(c.res), 1);
      state.hand.splice(state.hand.indexOf(c.res), 1); picked.push(c.res);
      const left = need ? need.length : task.count - picked.length;
      if (left) { stage.apply(state); message(task.more(left), 'good'); return draw(); }
      task.picked = picked;
      if (!task.spots) return finish();
      choices.replaceChildren(); stage.apply(state); frame(task.shot); message(task.then, 'good'); askSpots(task.spots);
    } }))); };
    draw();
  }

  async function go(i) {
    const mine = ++run, st = steps[i], ready = done.has(i), onward = i === cur + 1;
    cur = i; mode = 'step'; beat = 0; memo.set(i);
    box.className = ''; showIndex(false);
    chapter.querySelector('span').textContent = CHAPTERS[st.ch];
    $('#bar').style.scale = `${(i + 1) / steps.length} 1`;
    track.setAttribute('aria-valuenow', i + 1);
    title.textContent = st.title;
    choices.replaceChildren();
    if (ready && st.task) message(st.task.ok, 'good'); else message(st.text || 'Elegí una respuesta.');
    const pending = (st.task || st.quiz) && !ready;
    next.disabled = false; next.hidden = !!st.end;
    // Si la tarea es una sola acción, va en el botón principal: menos cosas en pantalla y más lugar para la mesa.
    next.textContent = st.task && !ready ? st.task.button || 'Mostrame' : 'Seguir';
    next.classList.toggle('quiet', !!pending && !st.task?.button);

    st.quiz?.forEach(([text, right, why]) => button(text, b => {
      for (const o of choices.children) delete o.dataset.state;
      b.dataset.state = right ? 'right' : 'wrong';
      message(why, right ? 'good' : 'hint');
      if (right) { done.add(i); next.classList.remove('quiet'); }
    }));
    if (!ready) st.task?.options?.forEach(([text, right, why]) => button(text, b => {
      if (right) return finish();
      b.dataset.state = 'wrong'; message(why, 'hint');
    }));
    if (st.end) { button(game.free.label, leave, true); button('Repetir el tutorial', restart); }

    const state = stateAt(i, ready);
    showScore(state); setTags([]);
    const rolls = st.roll && onward;
    if (!rolls) frame((ready && ending(st.task)) || st.shot);
    phase.hidden = st.phase === undefined;
    [...phase.children].forEach((li, k) => { const on = st.phase === k || st.phase === 'all'; li.classList.toggle('on', on); st.phase === k ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current'); });
    if (rolls) { if (!await throwDice(st.roll, mine)) return; frame(st.shot); }
    if (st.turns && onward) {
      const before = () => (tutorial.beforeTurns ? tutorial.beforeTurns(i) : stateAt(i - 1, true));
      stage.raise(); stage.apply(before());
      if (game.wait) await new Promise(r => setTimeout(r, game.wait));
      if (mine !== run || !await playTurns(st.turns, before(), mine)) return;
      if (!st.task) return;
    }
    stage.raise(st.raise || (ready && st.task?.raise) || []);
    stage.apply(state, { from: st.from });
    if (st.cheer) setTimeout(() => mine === run && stage.cheer(), 1100);
    if (st.task?.sequence && !ready) askSequence(st.task.sequence);
    else if (st.task?.collect && !ready) askCollect(st.task, state);
    else if ((st.task?.need || st.task?.count) && !ready) askCards(st.task, state);
    else if (st.task?.spots && !ready) askSpots(st.task.spots);
    else if (st.look) setTags(st.look.map(l => ({ ...l, onTap: el => {
      const again = el.classList.contains('on');
      document.querySelectorAll('.spot.on').forEach(o => o.classList.remove('on'));
      if (l.shot) frame(again ? st.shot : l.shot, 700);
      if (again) return message(st.text);
      el.classList.add('on'); message(`${l.say}${l.shot ? ' Tocala de nuevo para ver las demás.' : ''}`);
    } })));
    else if (ready && st.task?.tags) setTags(st.task.tags);
    else if (ready && st.task?.turns) setTags(lastTags(st.task.turns));
    else if (st.tags) setTags(st.tags);
    else if (st.turns) setTags(lastTags(st.turns));
  }

  // Explicación obligada (tour): se ve de a una, y el botón se habilita cuando ya se alcanzó a mirar.
  async function showBeat(k) {
    const mine = ++run, { tour } = steps[cur].task, t = tour[k], state = stateAt(cur, false), focused = document.activeElement === next;
    beat = k + 1; t.set(state); stage.apply(state); setTags(t.tags);
    message(`${k + 1} de ${tour.length}. ${t.say}`);
    if (t.shot && lastShot !== t.shot) frame(t.shot);
    next.textContent = t.next; next.disabled = true;
    await wait(1700); if (mine !== run) return;
    next.disabled = false; if (focused) next.focus({ preventScroll: true });
  }

  async function finish() {
    const i = cur, task = steps[i].task, mine = ++run;
    done.add(i); setTags([]); choices.replaceChildren();
    if (task.roll) { next.disabled = true; if (!await throwDice(task.roll, mine)) return; next.disabled = false; }
    if (task.turns) { next.disabled = true; if (!await playTurns(task.turns, stateAt(i, false), mine)) return; next.disabled = false; }
    const state = stateAt(i, true), beats = portrait() && task.show;
    stage.raise(task.raise || []);
    if (beats) {
      message(task.ok, 'good');
      if (beats.length > 1) {
        // Primero el tablero, con la pieza ya puesta; las cartas esperan a que la cámara llegue a la mano.
        frame(beats[0], 800); stage.apply({ ...state, hand: stateAt(i, false).hand });
        next.textContent = 'Seguir'; next.classList.remove('quiet');
        await wait(1900); if (mine !== run) return;
      }
      frame(beats.at(-1), 900);
    } else {
      const end = task.shot || (task.roll && steps[i].shot);
      if (end && lastShot !== end) frame(end);
    }
    stage.apply(state, { from: task.from });
    if (task.tags) setTags(task.tags);
    message(task.ok, 'good'); showScore(state);
    next.textContent = 'Seguir'; next.classList.remove('quiet');
    next.focus({ preventScroll: true });
  }
  function forward() {
    if (mode !== 'step' || next.disabled) return;
    const { task } = steps[cur];
    if (task && !done.has(cur)) task.tour && beat < task.tour.length ? showBeat(beat) : finish();
    else if (cur < steps.length - 1) go(cur + 1);
  }
  const backward = () => {
    if (beat && !done.has(cur)) return beat > 1 ? showBeat(beat - 2) : go(cur);
    cur > 0 ? go(cur - 1) : home();
  };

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
    home, go, forward, at: () => (mode === 'step' ? cur : -1),
    reframe: () => lastShot && shoot(lastShot, 1),
    key(e) {
      if (mode !== 'step' || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight') forward();
      else if (e.key === 'ArrowLeft') backward();
      else if (e.key === 'Escape') showIndex(false);
    },
  };
}
