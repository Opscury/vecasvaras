/** Dev-only sliders for the table's timings: `npm run dev`, then /jaungads/?panelis. */
const RANGE: Record<string, [number, number, number]> = {
  drop: [100, 1200, 10], stagger: [0, 300, 10], swaps: [0, 16, 1], swapMs: [120, 900, 10],
  arc: [0, 1.2, 0.02], lift: [100, 1200, 10], liftUp: [0.2, 1.2, 0.02], tilt: [-60, 60, 1],
};

export function mount(t: Record<string, number>, relay: () => void): void {
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;right:10px;bottom:10px;z-index:99;background:#14161aee;color:#e8dfcd;padding:12px;font:13px monospace;border-radius:6px;width:250px';
  for (const [k, [min, max, step]] of Object.entries(RANGE)) {
    const label = document.createElement('label');
    label.style.display = 'block';
    const out = document.createElement('span');
    out.textContent = `${k} ${t[k]}`;
    const input = document.createElement('input');
    Object.assign(input, { type: 'range', min, max, step, value: t[k] });
    input.style.width = '100%';
    input.addEventListener('input', () => { t[k] = Number(input.value); out.textContent = `${k} ${t[k]}`; });
    label.append(out, input);
    box.append(label);
  }
  const again = document.createElement('button');
  again.textContent = 'Uzklāt no jauna';
  again.addEventListener('click', relay);
  box.append(again);
  document.body.append(box);
}
