import { DECKS } from './words.js';
import { pose, poseFromGravity, gesture, isUpright } from './tilt.js';

const $ = id => document.getElementById(id);
const app = $('app'), stage = $('stage'), big = $('big'), small = $('small');

/* ---------- saved data ---------- */
const KEY = 'on-your-head';
const save = { decks: [], extras: {}, seen: {}, secs: 60, mode: 'tilt' };
try { Object.assign(save, JSON.parse(localStorage.getItem(KEY)) || {}); } catch {}
function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(save)); return true; } catch { return false; }
}

const uniq = list => [...new Set(list)];
const toLines = text => uniq(text.split('\n').map(s => s.trim()).filter(Boolean));

function allDecks() {
  const decks = [
    ...save.decks.map(d => ({ ...d, custom: true })),
    ...DECKS.map(d => ({ ...d, words: uniq([...d.words, ...(save.extras[d.id] || [])]) })),
  ];
  return [...decks, { id: 'mix', emoji: '🎲', name: 'Mix of Everything', words: uniq(decks.filter(d => !d.notInMix).flatMap(d => d.words)) }];
}
const findDeck = id => allDecks().find(d => d.id === id);

// Unseen words come first, so a category doesn't repeat until it runs out.
function drawWord(deck) {
  let seen = new Set(save.seen[deck.id]);
  let pool = deck.words.filter(w => !seen.has(w));
  if (!pool.length) {
    const last = [...seen].pop();
    seen = new Set();
    pool = deck.words.filter(w => w !== last);
    if (!pool.length) pool = deck.words;
  }
  const word = pool[Math.floor(Math.random() * pool.length)];
  save.seen[deck.id] = [...seen, word];
  persist();
  return word;
}

/* ---------- screens ---------- */
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k in el ? el[k] = v : el.setAttribute(k, v);
  el.append(...kids);
  return el;
}
function show(...kids) { app.replaceChildren(...kids); scrollTo(0, 0); }
const backBtn = (label, fn) => h('button', { className: 'back', onclick: fn }, '‹ ' + label);
const count = n => `${n} ${n === 1 ? 'word' : 'words'}`;

function home() {
  show(
    h('h1', {}, 'On Your Head'),
    h('p', { className: 'lede' }, 'Pick a category, hold the phone to your forehead, and guess from the clues.'),
    h('div', { className: 'decks' },
      ...allDecks().map(d => h('button', { className: 'deck', onclick: () => deckView(d.id) },
        h('span', { className: 'emoji' }, d.emoji), h('b', {}, d.name), h('small', {}, count(d.words.length)))),
      h('button', { className: 'deck add', onclick: () => editor() },
        h('span', { className: 'emoji' }, '+'), h('b', {}, 'New category'))),
  );
}

function choice(title, key, options) {
  const buttons = options.map(([value, label]) => h('button', {
    'aria-pressed': String(save[key] === value),
    onclick: e => {
      save[key] = value; persist();
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
    },
  }, label));
  return h('fieldset', {}, h('legend', {}, title), h('div', { className: 'seg' }, ...buttons));
}

function deckView(id) {
  const d = findDeck(id);
  show(
    backBtn('Categories', home),
    h('div', { className: 'huge' }, d.emoji),
    h('h1', {}, d.name),
    h('p', {}, count(d.words.length)),
    choice('Round length', 'secs', [[30, '30s'], [60, '60s'], [90, '90s'], [120, '2 min']]),
    choice('Controls', 'mode', [['tilt', 'Tilt'], ['tap', 'Tap buttons']]),
    h('p', {}, 'Got it? Tilt the screen toward the floor. Pass? Tilt it toward the ceiling. Then bring it back upright for the next word.'),
    h('button', { className: 'main', onclick: () => startRound(d) }, 'Start round'),
    ...(id === 'mix' ? [] : [h('button', { className: 'sub', onclick: () => editor(id) }, d.custom ? 'Edit category' : 'Add your own words')]),
  );
}

function editor(id) {
  const custom = save.decks.find(d => d.id === id);
  const builtIn = DECKS.find(d => d.id === id);
  const name = h('input', { id: 'fName', value: custom?.name || '', maxLength: 40, placeholder: '90s Music' });
  const emoji = h('input', { id: 'fEmoji', value: custom?.emoji || '', maxLength: 12, placeholder: '⭐' });
  const words = h('textarea', { id: 'fWords', placeholder: 'One per line', value: (custom?.words || save.extras[id] || []).join('\n') });
  const notice = h('p', { className: 'notice', hidden: true, role: 'alert' });
  const complain = text => { notice.textContent = text; notice.hidden = false; };
  const leave = () => id ? deckView(id) : home();

  function submit() {
    const list = toLines(words.value);
    let target = id;
    if (builtIn) {
      save.extras[id] = list;
    } else {
      if (!name.value.trim()) return complain('Give the category a name.');
      if (!list.length) return complain('Add at least one word.');
      const data = { name: name.value.trim(), emoji: emoji.value.trim() || '⭐', words: list };
      if (custom) Object.assign(custom, data);
      else save.decks.unshift({ id: target = 'c' + Date.now(), ...data });
    }
    if (!persist()) return complain("Your phone wouldn't save this. Private browsing or full storage can cause that.");
    deckView(target);
  }
  function remove() {
    if (!confirm(`Delete "${custom.name}" and its words?`)) return;
    save.decks = save.decks.filter(d => d.id !== id);
    delete save.seen[id];
    persist(); home();
  }

  show(
    backBtn('Cancel', leave),
    h('h1', {}, builtIn ? builtIn.name : custom ? 'Edit category' : 'New category'),
    ...(builtIn ? [] : [h('div', { className: 'row' },
      h('div', {}, h('label', { htmlFor: 'fName' }, 'Name'), name),
      h('div', {}, h('label', { htmlFor: 'fEmoji' }, 'Emoji'), emoji))]),
    h('label', { htmlFor: 'fWords' }, builtIn ? 'Your extra words, one per line' : 'Words, one per line'),
    words, notice,
    h('button', { className: 'main', onclick: submit }, 'Save'),
    ...(custom ? [h('button', { className: 'sub danger', onclick: remove }, 'Delete category')] : []),
  );
}

function results(deck, log) {
  const title = h('h1');
  const tally = () => { title.textContent = `${log.filter(r => r.right).length} correct`; };
  const items = log.map(r => {
    const mark = h('em');
    const li = h('li', {}, h('button', { onclick: () => { r.right = !r.right; paint(); } }, h('span', {}, r.word), mark));
    function paint() { li.className = r.right ? '' : 'no'; mark.textContent = r.right ? '✓ Correct' : 'Passed'; tally(); }
    paint();
    return li;
  });
  tally();
  show(
    h('div', { className: 'huge' }, deck.emoji), title,
    h('p', {}, log.length ? 'Wrong call? Tap a word to switch it.' : 'No words played this round.'),
    ...(log.length ? [h('ul', { className: 'results' }, ...items)] : []),
    h('button', { className: 'main', onclick: () => startRound(findDeck(deck.id)) }, 'Next player'),
    h('button', { className: 'sub', onclick: home }, 'Change category'),
  );
}

/* ---------- sound and screen ---------- */
let audio;
function beep(freq, at = 0, len = .12) {
  if (!audio) return;
  const t = audio.currentTime + at, osc = audio.createOscillator(), vol = audio.createGain();
  osc.frequency.value = freq;
  vol.gain.setValueAtTime(.25, t);
  vol.gain.exponentialRampToValueAtTime(.001, t + len);
  osc.connect(vol).connect(audio.destination);
  osc.start(t); osc.stop(t + len);
}
const sounds = {
  tick: () => beep(660),
  go: () => beep(990, 0, .3),
  right: () => { beep(784); beep(1175, .1, .2); },
  pass: () => beep(220, 0, .25),
  end: () => { beep(523, 0, .2); beep(392, .2, .2); beep(262, .4, .5); },
};

let lock;
async function keepAwake() { try { lock = await navigator.wakeLock?.request('screen'); if (!round) letSleep(); } catch {} }
function letSleep() { lock?.release().catch(() => {}); lock = null; }

// Tablets like the Surface are landscape by design, so they never need the sideways handling phones do.
function wideDevice() {
  const o = screen.orientation;
  return !!o && o.type.startsWith('landscape') === (o.angle % 180 === 0);
}

let turn = 90;
function layout() {
  if (stage.hidden) return;
  const w = innerWidth, ht = innerHeight, tall = ht > w && !wideDevice();
  stage.style.width = (tall ? ht : w) + 'px';
  stage.style.height = (tall ? w : ht) + 'px';
  stage.style.transform = `translate(-50%, -50%) rotate(${tall ? turn : 0}deg)`;
  fit();
}
function fit() {
  const box = $('face');
  let lo = 16, hi = 220;
  while (hi - lo > 1) {
    const mid = (lo + hi) / 2;
    big.style.fontSize = mid + 'px';
    big.scrollWidth <= box.clientWidth && big.offsetHeight <= box.clientHeight ? lo = mid : hi = mid;
  }
  big.style.fontSize = lo + 'px';
}
addEventListener('resize', layout);

function face(state, text, note = '') {
  document.body.className = 'playing ' + state;
  big.textContent = text; small.textContent = note;
  fit();
}

/* ---------- the round ---------- */
let round = null;

async function askForMotion() {
  if (!('DeviceOrientationEvent' in window)) return false;
  if (!DeviceOrientationEvent.requestPermission) return true;
  try { return await DeviceOrientationEvent.requestPermission() === 'granted'; } catch { return false; }
}

let starting = false;
async function startRound(deck) {
  if (starting || round) return;
  starting = true;
  // Both of these must begin inside the tap, or iOS refuses them.
  try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch {}
  const tilt = save.mode === 'tilt' && await askForMotion();
  starting = false;

  const r = round = { deck, log: [], phase: 'place', word: null, tilt, sensed: false, since: 0, timers: [] };
  keepAwake();
  stage.hidden = false;
  $('taps').hidden = true;
  $('clock').textContent = $('score').textContent = '';
  r.wide = wideDevice();
  if (r.wide) face('', 'Ready?', tilt ? 'Tap the screen, then hold it to your forehead, facing your friends.' : 'Tap the screen to start.');
  else face('', 'Phone on your forehead', tilt ? 'Screen facing your friends. It starts when you hold still.' : 'Tap the screen to start.');
  layout();
  if (tilt) {
    addEventListener('deviceorientation', onTilt);
    // iOS always reports angles, and its raw data has the opposite sign, so skip it there.
    if (!DeviceOrientationEvent.requestPermission) addEventListener('devicemotion', onMotion);
    later(r, 2000, () => { if (!r.sensed && !r.wide) useTaps(r); });
  } else if (save.mode === 'tilt') useTaps(r);
}

function useTaps(r) {
  r.tilt = false;
  if (r.phase === 'place') { small.textContent = 'No motion sensor access, so this round uses buttons. Tap to start.'; fit(); }
  else { $('taps').hidden = false; fit(); }
}

function later(r, ms, fn) { r.timers.push(setTimeout(() => { if (round === r) fn(); }, ms)); }

function onTilt(e) {
  const r = round;
  if (!r || e.beta == null || e.gamma == null) return;
  r.angles = true;
  moved(r, pose(e.beta, e.gamma));
}

function onMotion(e) {
  const r = round, g = e.accelerationIncludingGravity;
  if (!r || r.angles || !g || g.x == null || g.y == null || g.z == null) return;
  const p = poseFromGravity(g);
  if (p) moved(r, p);
}

function moved(r, p) {
  r.sensed = true;
  // Some sensors stay silent until the device moves, so a late first reading turns tilt back on.
  if (!r.tilt) {
    r.tilt = true;
    $('taps').hidden = true;
    if (r.phase === 'place') small.textContent = 'Screen facing your friends. It starts when you hold still.';
    fit();
  }
  r.pose = p;
  if (Math.abs(p.side) > .5) {
    const next = p.side > 0 ? 90 : -90;
    if (next !== turn) { turn = next; layout(); }
  }
  if (r.phase === 'place' && !r.wide) {
    if (isUpright(p.face) && Math.abs(p.side) > .75) {
      r.since ||= Date.now();
      if (Date.now() - r.since > 800) countdown(r);
    } else r.since = 0;
  } else step(r);
}

// Also run on the clock, because some browsers go quiet while the device is still.
function step(r) {
  const p = r.pose;
  if (!r.tilt || !p) return;
  if (r.phase === 'word') {
    const g = gesture(p.face);
    if (g) answer(r, g === 'right');
  } else if (r.phase === 'flash' && isUpright(p.face) && Date.now() - r.since > 500) nextWord(r);
}

function countdown(r) {
  r.phase = 'count';
  const from = r.wide && r.tilt ? 5 : 3; // a tablet takes longer to lift
  Array.from({ length: from }, (_, i) => from - i).forEach((n, i) => later(r, i * 1000, () => { face('', String(n)); sounds.tick(); }));
  later(r, from * 1000, () => {
    r.ends = Date.now() + save.secs * 1000;
    if (r.tilt && !r.sensed) useTaps(r);
    $('taps').hidden = r.tilt;
    sounds.go();
    // If it isn't upright yet, wait, so the first word isn't scored by accident.
    if (r.tilt && r.pose && !isUpright(r.pose.face)) { r.phase = 'flash'; r.since = 0; face('', 'Hold it upright'); }
    else nextWord(r);
    clock(r);
    r.ticker = setInterval(() => { clock(r); step(r); }, 100);
  });
}

function clock(r) {
  const left = Math.max(0, Math.ceil((r.ends - Date.now()) / 1000));
  if (left === r.left) return;
  r.left = left;
  $('clock').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  if (!left) finish(r);
  else if (left <= 5) sounds.tick();
}

function nextWord(r) {
  r.phase = 'word';
  r.word = drawWord(r.deck);
  $('score').textContent = r.log.filter(x => x.right).length;
  face('', r.word);
}

function answer(r, right) {
  if (r.phase !== 'word') return;
  r.phase = 'flash'; r.since = Date.now();
  r.log.push({ word: r.word, right }); r.word = null;
  right ? sounds.right() : sounds.pass();
  face(right ? 'right' : 'pass', right ? 'Correct!' : 'Pass');
  if (!r.tilt) later(r, 600, () => { if (r.phase === 'flash') nextWord(r); });
}

function finish(r) {
  if (r.phase === 'done') return;
  clearInterval(r.ticker);
  if (r.word) r.log.push({ word: r.word, right: false });
  r.phase = 'done';
  $('taps').hidden = true;
  sounds.end();
  face('', "Time's up!");
  later(r, 1800, () => close(r));
}

function close(r) {
  if (round !== r) return;
  clearInterval(r.ticker); r.timers.forEach(clearTimeout);
  removeEventListener('deviceorientation', onTilt);
  removeEventListener('devicemotion', onMotion);
  round = null; letSleep();
  stage.hidden = true; document.body.className = '';
  results(r.deck, r.log);
}

stage.addEventListener('click', e => {
  if (e.target.closest('button')) return;
  if (round?.phase === 'place') countdown(round);
});
$('tapRight').onclick = () => round && answer(round, true);
$('tapPass').onclick = () => round && answer(round, false);
$('quit').onclick = () => round && close(round);
document.addEventListener('visibilitychange', () => { if (document.hidden && round) close(round); });

home();
navigator.serviceWorker?.register('sw.js').catch(() => {});
