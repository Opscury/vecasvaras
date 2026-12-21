/**
 * Pass/fail: the first visit to the field, played by hand to each of its four
 * endings, and once without the blade ever reaching the double ear. Every one
 * must meet Jumis exactly once, and none before some rye is down.
 *
 *   node tools/shot.mjs hands          mouse
 *   TOUCH=1 node tools/shot.mjs hands  touch
 */
import { hand } from './_hand.mjs';

const ROWS = [470, 600, 730, 850, 960];

const ok = (cond, ...what) => {
  if (!cond) throw new Error('ASSERT ' + what.join(' '));
  console.log('ok', ...what);
};

const fresh = (page) =>
  page.evaluate(() => {
    const v = window.__vv;
    v.state.reset();
    v.state.patch({ introSeen: true, metElder: true, heroChosen: true });
    v.bag.clear();
    v.bag.add('sickle');
    window.__h.start('Jumis');
    window.__advance(1800);
    // A real frame, so the new camera knows where a pointer is in the world.
    window.__paint();
  });

const settled = async (page, h, counted, want) => {
  for (let i = 0; i < 12; i++) {
    const pick = await page.evaluate(() => window.__vv.state.get().jumisPick);
    if (pick !== 'none') break;
    await h.step(400);
  }
  const pick = await page.evaluate(() => window.__vv.state.get().jumisPick);
  await page.waitForTimeout(100);
  const last = counted.filter((e) => e.name === 'field-settled').pop();
  ok(pick === want && last?.data.pick === want, 'field settled:', pick, '/ counted', JSON.stringify(last?.data));
  // On through the outcome, the reckoning and the belief, home to the village.
  for (let i = 0; i < 25; i++) {
    if (await page.evaluate(() => window.__game.scene.isActive('Village'))) return ok(true, 'home');
    await h.tap(960, 260, 1500);
  }
  throw new Error('never got home from ' + want);
};

/** Arrives, checks the sickle is in hand, and cuts until Jumis stops the blade. */
const meet = async (page, h, counted) => {
  await fresh(page);
  const strokes = () => counted.filter((e) => e.name === 'first-stroke').length;
  const before = strokes();
  let f = await h.read();
  ok(f.phase === 'cutting' && f.holding === 'sickle' && !f.met, 'in the field, sickle in hand, Jumis not met');
  await h.drag(200, ROWS[0], 1000, ROWS[0]);
  await page.waitForTimeout(100);
  f = await h.field();
  ok(f.cut > 0.05 && !f.met && strokes() === before + 1, 'the first drag cuts and is counted once', f.cut.toFixed(2));
  await h.drag(300, ROWS[1], 1800, ROWS[1], 12);
  f = await h.field();
  ok(f.phase === 'meeting' && f.met, 'the blade stops at the double ear', f.line);
  f = await h.read();
  ok(f.phase === 'cutting' && f.holding === 'sickle', 'and goes on after the card');
};

const reap = async (h, from = 0, to = 1880) => {
  for (const y of ROWS.slice(from)) await h.drag(40, y, to, y, 14);
};

const enough = async (page, h) => {
  const at = await page.evaluate(() => window.__h.scene('Jumis').tally.enoughCenter);
  ok(!!at, '«Pietiek» is offered');
  await h.tap(at.x, at.y, 1500);
};

const ear = async (page, h, dy) => {
  let f = await h.read();
  for (let i = 0; i < 8 && f.phase !== 'gesture'; i++) {
    await h.step(500);
    f = await h.read();
  }
  ok(f.phase === 'gesture', 'the ear waits for a hand');
  await h.drag(1596, 560, 1600, 560 + dy, 6);
  f = await h.field();
  const asked = await page.evaluate(() => {
    const j = window.__h.scene('Jumis');
    return { q: j.narration.label.text, angle: j.stalk.angle, y: j.stalk.y };
  });
  ok(f.choices === 2 && asked.q.startsWith(dy > 0 ? 'Sasiet' : 'Izraut'), 'and asks about what the hand did:', JSON.stringify(asked));
};

const pick = (page, i) => page.evaluate((n) => { window.__h.pick('Jumis', n); window.__advance(300); }, i);

const ending = (name, play) => ({ drive: async (page, counted) => {
  console.log('---', name);
  const h = await hand(page);
  await play(page, h, counted);
} });

export default [
  ending('leave', async (page, h, counted) => {
    await meet(page, h, counted);
    await reap(h);
    if ((await h.field()).phase === 'cutting') await enough(page, h);
    await ear(page, h, 170);
    await pick(page, 0);
    await settled(page, h, counted, 'leave');
  }),
  ending('take', async (page, h, counted) => {
    await meet(page, h, counted);
    await reap(h);
    if ((await h.field()).phase === 'cutting') await enough(page, h);
    await ear(page, h, -170);
    await pick(page, 0);
    await settled(page, h, counted, 'take');
  }),
  ending('all', async (page, h, counted) => {
    await meet(page, h, counted);
    // The card was the warning; a press on the ear itself is the deliberate cut.
    await h.tap(1596, 556, 1800);
    await settled(page, h, counted, 'all');
  }),
  ending('spare, after thinking again once', async (page, h, counted) => {
    await meet(page, h, counted);
    for (const y of ROWS.slice(2)) await h.drag(40, y, 700, y);
    ok((await h.field()).cut < 2 / 3, 'more than a third still stands');
    await enough(page, h);
    let f = await h.field();
    ok(f.choices === 2, 'asked about the third left standing');
    await pick(page, 0);
    f = await h.field();
    ok(f.phase === 'cutting' && f.holding === 'sickle', 'keep cutting: sickle back in hand');
    await enough(page, h);
    await pick(page, 1);
    await settled(page, h, counted, 'spare');
  }),
  ending('done without ever reaching the ear', async (page, h, counted) => {
    await fresh(page);
    await h.read();
    for (const y of ROWS) await h.drag(40, y, 1100, y, 12);
    let f = await h.field();
    ok(!f.met && f.phase === 'cutting', 'never near it', f.cut.toFixed(2));
    await enough(page, h);
    f = await h.field();
    ok(f.phase === 'meeting' && f.met, 'Jumis is met before anything is decided');
    f = await h.read();
    ok(f.choices === 2, 'then the question about what is left standing');
    await pick(page, 1);
    await settled(page, h, counted, 'spare');
  }),
  ending('sickle put away', async (page, h) => {
    await fresh(page);
    await h.read();
    const bag = await page.evaluate(() => window.__h.scene('Jumis').bagUi.anchor);
    await h.tap(bag.x, bag.y);
    ok((await h.field()).holding === null, 'put back');
    await h.tap(385, 985);
    let f = await h.field();
    ok(f.holding === 'sickle' && f.cut === 0, 'the painted sickle picks it up');
    await h.tap(bag.x, bag.y);
    await h.drag(200, 600, 900, 600);
    f = await h.field();
    ok(f.holding === 'sickle' && f.cut > 0.05, 'a bare drag on the rye takes it and cuts', f.cut.toFixed(2));
    await h.tap(888, 918);
    ok((await page.evaluate(() => window.__h.scene('Jumis').narration.history.at(-1).lv)).startsWith('Robežakmens'), 'the stone still reads');
  }),
];
