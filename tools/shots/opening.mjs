/**
 * Pass/fail: a first run by hand, from the title to the first sickle stroke,
 * with the browser's own mouse. Counts the taps it takes, and checks that the
 * two events the opening is judged by («started», «first-stroke») go out.
 */
const at = (page, x, y) =>
  page.evaluate(([gx, gy]) => {
    const r = window.__game.canvas.getBoundingClientRect();
    return [r.left + (gx / 1920) * r.width, r.top + (gy / 1080) * r.height];
  }, [x, y]);

const step = (page, ms) => page.evaluate((t) => window.__advance(t), ms);

const tap = async (page, x, y) => {
  const [px, py] = await at(page, x, y);
  await page.mouse.move(px, py);
  await page.mouse.down();
  await step(page, 50);
  await page.mouse.up();
  await step(page, 900);
};

export default [
  {
    drive: async (page, counted) => {
      const scene = () => page.evaluate(() => window.__game.scene.getScenes(true).map((s) => s.scene.key).filter((k) => k !== 'Stream').pop());
      let taps = 0;
      const start = await page.evaluate(() => {
        const s = window.__game.scene.getScene('Title');
        window.__advance(1500);
        const t = s.children.list.find((o) => o.type === 'Text' && o.text.startsWith('Sākt'));
        return [t.x, t.y];
      });
      await tap(page, ...start);
      taps++;
      await page.click('.vv-hero .go');
      taps++;
      if (!counted.some((e) => e.name === 'started')) await page.waitForTimeout(300);
      await step(page, 3000);

      // The errand, as the corner gives it: Anna, the sickle, the road.
      for (let i = 0; i < 60; i++) {
        const now = await page.evaluate(() => {
          const key = window.__game.scene.getScenes(true).map((s) => s.scene.key).filter((k) => k !== 'Stream').pop();
          const s = window.__game.scene.getScene(key);
          return {
            key,
            phase: s.phase,
            busy: !!s.narration?.busy,
            choices: s.narration?.choices?.length ?? 0,
            line: s.narration?.current?.lv?.slice(0, 50) ?? '',
            met: window.__vv.state.get().metElder,
            sickle: window.__vv.bag.has('sickle'),
            spots: (s.spots ?? []).map((h) => ({ id: h.id, c: h.center, on: h.enabled })),
          };
        });
        console.log('at', taps, JSON.stringify({ ...now, spots: now.spots.map((s) => s.id).join() }));
        if (now.key === 'Jumis' && now.phase === 'cutting' && !now.busy) break;
        if (now.choices) {
          await page.evaluate((k) => window.__h.pick(k, 0), now.key);
          await step(page, 900);
        } else {
          const want = now.busy || now.key !== 'Village' ? null : !now.met ? 'anna' : !now.sickle ? 'shed' : 'pathField';
          const spot = now.spots.find((s) => s.id === want);
          if (want && !spot) console.log('no spot', want);
          await tap(page, ...(spot ? [spot.c.x, spot.c.y] : [960, 300]));
          await step(page, 1500);
        }
        taps++;
      }
      console.log('taps to the standing field', taps, await scene());

      // What most people would do next: put a finger on the rye and pull.
      const drag = async (x0, y0, x1, y1) => {
        const [ax, ay] = await at(page, x0, y0);
        const [bx, by] = await at(page, x1, y1);
        await page.mouse.move(ax, ay);
        await page.mouse.down();
        for (let i = 1; i <= 8; i++) {
          await page.mouse.move(ax + ((bx - ax) * i) / 8, ay + ((by - ay) * i) / 8);
          await step(page, 50);
        }
        await page.mouse.up();
        await step(page, 200);
      };
      const cut = () => page.evaluate(() => window.__h.scene('Jumis').cover.cut);
      await drag(300, 600, 900, 640);
      console.log('cut by a bare drag', await cut());
      if (!(await cut())) {
        // The old way in: the bag, the sickle, then the drag.
        const where = (what) =>
          page.evaluate((w) => {
            const b = window.__h.scene('Jumis').bagUi;
            const o = w === 'bag' ? b.bagImg : b.tray.list.find((x) => x.type === 'Image');
            return o ? [b.root.x + o.x, b.root.y + o.y] : null;
          }, what);
        await tap(page, ...(await where('bag')));
        console.log('tray', await where('sickle'));
        await tap(page, ...(await where('sickle')));
        console.log('in hand', await page.evaluate(() => window.__h.scene('Jumis').bagUi.holding));
        await drag(300, 600, 900, 640);
        console.log('cut', await cut());
      }
      await page.waitForTimeout(300);
      const names = counted.map((e) => e.name);
      if (!names.includes('started') || !names.includes('first-stroke')) throw new Error('not counted: ' + names.join());
    },
  },
  { shot: 'first-stroke' },
];
