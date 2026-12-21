/**
 * /jaungads/ — «Ko tu uzcelsi?». Things go on the table, the plates come down
 * over them, the plates are shuffled in front of you, and you lift one (or
 * three, where the record says three). No Phaser: the page has to open at once
 * on a phone at a New Year's party.
 */
import { track } from '../core/track';
import { CUPS, PLATES, THINGS } from './drawings';
import { RECORDS } from './records';
import { shareResult } from './share';
import { fortuneYear, recordText, TABLES, THING_NAME, type Table, type Thing } from './tables';

/** Timings, tuned with the dev panel (npm run dev, /jaungads/?panelis). */
const T = { drop: 420, stagger: 90, swaps: 7, swapMs: 330, arc: 0.34, lift: 460, liftUp: 0.62, tilt: -16 };

const $ = <E extends HTMLElement>(id: string) => document.getElementById(id) as E;
const table = $('table');
const stage = $('stage');
const panel = $('panel');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const year = fortuneYear(new Date());

interface Spot { thing: Thing; el: HTMLElement; cover: HTMLButtonElement; slot: number }

let current: Table = TABLES.find((t) => t.id === location.hash.slice(1)) ?? TABLES[0];
let spots: Spot[] = [];
let got: Thing[] = [];
/** Bumped whenever the table is relaid, so an animation left over from the old one stops. */
let run = 0;

const svg = (body: string) => `<svg viewBox="0 0 200 200" aria-hidden="true">${body}</svg>`;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, still ? 0 : ms));

/** Centres and size of the plates, as fractions of the stage. */
function layout(n: number): { size: number; at: [number, number][] } {
  if (n === 5) {
    return { size: 0.32, at: [[0.16, 0.3], [0.5, 0.3], [0.84, 0.3], [0.33, 0.67], [0.67, 0.67]] };
  }
  return { size: 0.44, at: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]] };
}

function place(s: Spot): string {
  const l = layout(spots.length);
  const [x, y] = l.at[s.slot];
  const k = 100 / l.size;
  return `translate(${(x - l.size / 2) * k}%, ${(y - l.size / 2) * k}%)`;
}

function say(html: string, focus = true): void {
  panel.innerHTML = html;
  if (focus) {
    const h = panel.querySelector<HTMLElement>('h1, h2');
    h?.setAttribute('tabindex', '-1');
    h?.focus({ preventScroll: true });
  }
}

const accusative = (t: Table) => (t.cover === 'tasite' ? 'tasīti' : 'šķīvi');

function enableCovers(on: boolean): void {
  for (const s of spots) s.cover.disabled = !on;
}

function labelCovers(): void {
  // Tab order and labels follow what is seen, not what is underneath.
  const inOrder = [...spots].sort((a, b) => a.slot - b.slot);
  inOrder.forEach((s, i) => {
    s.cover.setAttribute('aria-label', `Celt ${i + 1}. ${accusative(current)}`);
  });
  if (inOrder.some((s, i) => stage.children[i] !== s.el)) stage.append(...inOrder.map((s) => s.el));
}

/** Puts a table's things out in the open and shows the opening words. */
function lay(t: Table, intro: boolean): void {
  run++;
  current = t;
  got = [];
  table.classList.remove('done');
  stage.classList.add('off');
  stage.replaceChildren();
  const skins = t.cover === 'tasite' ? CUPS : PLATES;
  const { size } = layout(t.things.length);
  spots = t.things.map((thing, slot) => {
    const el = document.createElement('div');
    el.className = 'spot';
    el.style.width = el.style.height = `${size * 100}%`;
    el.innerHTML =
      `<div class="thing">${svg(THINGS[thing.id])}</div>` +
      `<button class="cover" type="button" disabled><span class="hover">${svg(skins[slot % skins.length])}</span></button>`;
    const s: Spot = { thing, el, cover: el.querySelector('button')!, slot };
    s.cover.addEventListener('click', () => void lift(s));
    return s;
  });
  for (const s of spots) {
    s.el.style.transform = place(s);
    stage.append(s.el);
  }
  const names = t.things.map((x) => THING_NAME[x.id].toLowerCase()).join(', ');
  const often = t.lifts === 3 ? 'Cel trīs reizes.' : 'Cel vienu reizi.';
  const start = `<div class="row"><button class="btn main" id="go" type="button">Apsegt un jaukt</button></div>`;
  if (intro) {
    panel.insertAdjacentHTML('beforeend', `<p class="soft">Šis galds ir no Doles. ${often}</p>${start}`);
  } else {
    say(`<h2>${t.place}</h2><p class="lead">Uz galda: ${names}. ${often}</p>${start}`);
  }
  $('go').addEventListener('click', () => void begin());
  marks();
}

async function begin(): Promise<void> {
  const me = run;
  track('jaungads-sakts', { galds: current.id });
  const covers = current.cover === 'tasite' ? 'tasītes' : 'šķīvji';
  say(`<h2>Skaties līdzi</h2><p class="lead">Kad ${covers} apstājas, izvēlies vienu.</p>`);
  stage.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
  stage.classList.remove('off');
  if (!still) {
    await Promise.all(
      spots.map((s, i) =>
        s.cover.animate(
          [{ transform: 'translateY(-70%) rotate(-14deg)', opacity: 0 }, { transform: 'none', opacity: 1 }],
          { duration: T.drop, delay: i * T.stagger, easing: 'cubic-bezier(.5,0,.8,.6)', fill: 'backwards' },
        ).finished,
      ),
    );
  }
  if (me !== run) return;
  await shuffle(me);
  if (me === run) ask();
}

function ask(): void {
  const n = got.length + 1;
  const step = current.lifts === 3 ? `<p class="step">${n}. reize no 3</p>` : '';
  say(`${step}<h2>Izvēlies ${accusative(current)}</h2>`);
  labelCovers();
  enableCovers(true);
}

async function shuffle(me: number): Promise<void> {
  if (still) {
    // No movement to follow, so the order is simply dealt again.
    const slots = spots.map((s) => s.slot);
    for (let i = slots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }
    spots.forEach((s, i) => { s.slot = slots[i]; s.el.style.transform = place(s); });
    return;
  }
  await sleep(180);
  let last = '';
  for (let k = 0; k < T.swaps && me === run; k++) {
    let a = 0, b = 0, key = '';
    do {
      a = Math.floor(Math.random() * spots.length);
      b = Math.floor(Math.random() * spots.length);
      key = [a, b].sort().join();
    } while (a === b || key === last);
    last = key;
    await swap(spots[a], spots[b]);
  }
}

async function swap(a: Spot, b: Spot): Promise<void> {
  const pa = place(a), pb = place(b);
  [a.slot, b.slot] = [b.slot, a.slot];
  const l = layout(spots.length);
  const move = (s: Spot, from: string, to: string, side: number) => {
    // The two pass each other on either side instead of sliding through.
    const [x1, y1] = l.at[a.slot], [x2, y2] = l.at[b.slot];
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const k = 100 / l.size;
    const mx = (x1 + x2) / 2 + (-dy / len) * T.arc * side * len * 0.6 - l.size / 2;
    const my = (y1 + y2) / 2 + (dx / len) * T.arc * side * len * 0.6 - l.size / 2;
    s.el.style.zIndex = side > 0 ? '2' : '1';
    s.el.style.transform = to;
    return s.el.animate(
      [{ transform: from }, { transform: `translate(${mx * k}%, ${my * k}%)` }, { transform: to }],
      { duration: T.swapMs, easing: 'ease-in-out' },
    ).finished;
  };
  await Promise.all([move(a, pa, pb, 1), move(b, pb, pa, -1)]);
  a.el.style.zIndex = b.el.style.zIndex = '';
}

async function lift(s: Spot): Promise<void> {
  const me = run;
  enableCovers(false);
  got.push(s.thing);
  s.el.style.zIndex = '3';
  // Always towards the middle of the table: a top plate moved up would cover
  // the words and the button above it on a small phone.
  const way = layout(spots.length).at[s.slot][1] < 0.5 ? 1 : -1;
  const up = `translateY(${way * T.liftUp * 100}%) rotate(${T.tilt}deg)`;
  s.cover.style.transform = up;
  if (!still) {
    await s.cover.animate([{ transform: 'none' }, { transform: up }], { duration: T.lift, easing: 'cubic-bezier(.2,.8,.2,1)' }).finished;
  }
  if (me !== run) return;
  const more = got.length < current.lifts;
  const step = current.lifts === 3 ? `<p class="step">${got.length}. reize no 3</p>` : '';
  say(
    `${step}<h2>${THING_NAME[s.thing.id]}</h2>${meaning(s.thing)}` +
    `<div class="row"><button class="btn main" id="next" type="button">${more ? 'Celt vēlreiz' : 'Mans gads'}</button></div>`,
  );
  $('next').addEventListener('click', () => void (more ? again(s) : finish()));
}

function meaning(t: Thing): string {
  if (!t.says) return `<p class="lead">Šo lietu pieraksts liek uz galda, bet nepasaka, ko tā nozīmē.</p>`;
  const quote = `<p class="says">«${t.says}»</p>`;
  return t.death
    ? `${quote}<p class="soft">Vecajos pierakstos starp šķīvjiem bieži ir arī nāve. Tev tas nav pareģojums.</p>`
    : quote;
}

async function again(s: Spot): Promise<void> {
  const me = run;
  const up = s.cover.style.transform;
  s.cover.style.transform = '';
  say(`<h2>Skaties līdzi</h2>`);
  if (!still) await s.cover.animate([{ transform: up }, { transform: 'none' }], { duration: T.lift * 0.8, easing: 'ease-in' }).finished;
  s.el.style.zIndex = '';
  if (me !== run) return;
  await shuffle(me);
  if (me === run) ask();
}

function finish(): void {
  const names = got.map((t) => t.id).join(',');
  track('jaungads-pabeigts', { galds: current.id, uzcelts: names });
  table.classList.add('done');
  const items = got
    .map((t) => `<li>${svg(THINGS[t.id])}<span><b>${THING_NAME[t.id]}</b><i>${t.says ? `«${t.says}»` : 'nozīme nav pierakstīta'}</i></span></li>`)
    .join('');
  say(
    `<h2>Tavs ${year}. gads</h2><ul class="got">${items}</ul>` +
    `<p class="ref">${current.place} · Šmits ${current.ref}</p>` +
    `<div class="row"><button class="btn main" id="share" type="button">Dalīties ar bildi</button>` +
    `<a class="btn" data-game="rezultats" href="../">Nospēlēt gadu Senciemā</a></div>` +
    `<div class="row"><button class="btn" id="redo" type="button">Celt no jauna</button><a class="btn" href="#galdi">Cits galds</a></div>` +
    `<p class="soft" id="share-note" role="status"></p>`,
  );
  if (matchMedia('(max-width: 820px)').matches) table.scrollIntoView();
  $('redo').addEventListener('click', () => lay(current, false));
  $('share').addEventListener('click', async () => {
    const how = await shareResult(got, current, year);
    if (how === 'closed') return;
    track('jaungads-dalits', { veids: how });
    if (how === 'saved') $('share-note').textContent = 'Bilde lejupielādēta, saite nokopēta.';
    if (how === 'saved-only') $('share-note').textContent = 'Bilde lejupielādēta.';
  });
}

/** The five records under the table, each with a seat. */
function marks(): void {
  const ul = $('tables');
  if (!ul.children.length) {
    ul.innerHTML = TABLES.map(
      (t) =>
        `<li data-t="${t.id}"><div><h3>${t.place}</h3><span class="ref">Šmits ${t.ref} · ${t.teller}</span></div>` +
        `<blockquote>«${recordText(RECORDS[t.ref])}»</blockquote><button class="btn" type="button"></button></li>`,
    ).join('');
    ul.addEventListener('click', (e) => {
      const li = (e.target as HTMLElement).closest('button')?.closest('li');
      const t = TABLES.find((x) => x.id === li?.dataset.t);
      if (!t) return;
      lay(t, false);
      history.replaceState(null, '', `#${t.id}`);
      table.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
    });
  }
  for (const li of Array.from(ul.children) as HTMLElement[]) {
    const here = li.dataset.t === current.id;
    li.classList.toggle('here', here);
    const b = li.querySelector('button')!;
    b.textContent = here ? 'Tu sēdi šeit' : 'Sēsties';
    b.disabled = here;
    if (here) b.removeAttribute('aria-label');
    else b.setAttribute('aria-label', `Sēsties pie galda: ${TABLES.find((t) => t.id === li.dataset.t)!.place}`);
  }
}

document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-game]');
  if (a) track('jaungads-uz-speli', { no: a.dataset.game! });
});

lay(current, current.id === 'dole');
if (import.meta.env.DEV && new URLSearchParams(location.search).has('panelis')) {
  void import('./panel').then((m) => m.mount(T, () => lay(current, false)));
}
