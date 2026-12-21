/**
 * Pass/fail: the one question on the last screen. Asked once, one tap, counted
 * with nothing but the answer; the ways on come up after it; the next run does
 * not ask again. TOUCH=1 answers with a finger.
 */
import { hand } from './_hand.mjs';

const ok = (cond, ...what) => {
  if (!cond) throw new Error('ASSERT ' + what.join(' '));
  console.log('ok', ...what);
};

const tally = (page) =>
  page.evaluate(() => {
    window.__h.start('Outro');
    window.__advance(2600);
    const s = window.__h.scene('Outro');
    s.narration.dismiss?.();
    s.showTally();
    window.__advance(7000);
    window.__paint();
  });

const find = (page, label) =>
  page.evaluate((l) => {
    const o = window.__h.scene('Outro').children.list.find((x) => x.type === 'Text' && x.text.startsWith(l) && x.depth === 720);
    return { x: o.x, y: o.y, up: o.visible && o.alpha > 0.9 };
  }, label);

export default [
  {
    drive: async (page, counted) => {
      const h = await hand(page);
      await tally(page);
      ok((await find(page, 'Nezināju')).up, 'the question is up');
      ok(!(await find(page, 'Sākt no jauna')).up, 'the ways on wait');
    },
  },
  { shot: 'asked' },
  {
    drive: async (page, counted) => {
      const h = await hand(page);
      const a = await find(page, 'Nezināju');
      await h.tap(a.x, a.y, 150); // a double tap: the second one lands on what comes up there
      await h.tap(a.x, a.y, 1500);
      await page.waitForTimeout(100);
      const sent = counted.filter((e) => e.name === 'question');
      ok(sent.length === 1 && JSON.stringify(sent[0].data) === '{"jumis":"new"}', 'counted once', JSON.stringify(sent));
      ok((await find(page, 'Sākt no jauna')).up, 'and the ways on are up');
      ok(!(await page.evaluate(() => window.__h.scene('Outro').picking)), 'the second tap started nothing over');
    },
  },
  { shot: 'answered' },
  {
    drive: async (page) => {
      await tally(page);
      ok(!(await find(page, 'Nezināju')).up && (await find(page, 'Sākt no jauna')).up, 'not asked a second time');
      await page.evaluate(() => localStorage.clear());
    },
  },
];
