/**
 * Playing with a hand instead of `__h`: real pointer events through the
 * browser, so everything between the finger and the scene is tested too.
 * TOUCH=1 sends touches, as a phone does; otherwise it is a mouse.
 */
export const hand = async (page) => {
  const touch = process.env.TOUCH === '1' ? await page.context().newCDPSession(page) : null;
  const client = (x, y) =>
    page.evaluate(([gx, gy]) => {
      const r = window.__game.canvas.getBoundingClientRect();
      return [r.left + (gx / 1920) * r.width, r.top + (gy / 1080) * r.height];
    }, [x, y]);
  const send = (type, points) => touch.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y]) => ({ x, y })) });
  const step = (ms) => page.evaluate((t) => window.__advance(t), ms);
  const down = async (x, y) => {
    const p = await client(x, y);
    if (touch) await send('touchStart', [p]);
    else {
      await page.mouse.move(...p);
      await page.mouse.down();
    }
    await step(50);
  };
  const move = async (x, y) => {
    const p = await client(x, y);
    if (touch) await send('touchMove', [p]);
    else await page.mouse.move(...p);
    await step(50);
  };
  const up = async () => {
    if (touch) await send('touchEnd', []);
    else await page.mouse.up();
    await step(100);
  };
  const tap = async (x, y, after = 900) => {
    await down(x, y);
    await up();
    await step(after);
  };
  const drag = async (x0, y0, x1, y1, n = 8) => {
    await down(x0, y0);
    for (let i = 1; i <= n; i++) await move(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n);
    await up();
  };
  /** What the field is doing, for a route to steer by. */
  const field = () =>
    page.evaluate(() => {
      const j = window.__h.scene('Jumis');
      return {
        phase: j.phase, cut: j.cover.cut, met: j.met, holding: j.bagUi.holding,
        busy: j.narration.busy, choices: j.narration.choices.length,
        line: j.narration.current?.lv ?? '', card: j.children.list.some((o) => o.type === 'Container' && o.depth === 880 && o.visible && o.list[0]?.width === 1920),
      };
    });
  /** Taps through lines and cards until the field wants something else. */
  const read = async () => {
    for (let i = 0; i < 20; i++) {
      const f = await field();
      if (f.choices || !(f.busy || f.card || f.phase === 'arrive' || f.phase === 'meeting')) return f;
      await tap(960, 260, 1100);
    }
    return field();
  };
  return { step, down, move, up, tap, drag, field, read };
};
