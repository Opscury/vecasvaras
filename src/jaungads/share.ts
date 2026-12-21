/** Draws what was lifted as a 1080×1350 picture and hands it to the phone's share sheet. */
import { THINGS } from './drawings';
import { THING_NAME, type Table, type Thing } from './tables';

const URL_ = 'https://senciems.protu.lv/jaungads/';
const W = 1080, H = 1350;

function load(src: string): Promise<HTMLImageElement> {
  return new Promise((ok, fail) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = fail;
    i.src = src;
  });
}

const thing = (t: Thing) =>
  load('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="600" height="600">${THINGS[t.id]}</svg>`));

export async function draw(got: Thing[], table: Table, year: number): Promise<HTMLCanvasElement> {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  await Promise.all([document.fonts.load("80px 'Gloock'", 'Āgšž'), document.fonts.load("italic 40px 'Alegreya'", 'Āgšž')]);
  g.fillStyle = '#2a211b';
  g.fillRect(0, 0, W, H);
  g.drawImage(await load('/jaungads/deli.svg'), 0, 0, 1080, 675, 0, 0, W * 2, H);
  g.textAlign = 'center';
  g.fillStyle = '#e8dfcd';
  g.font = "104px 'Gloock'";
  g.fillText(`Mans ${year}. gads`, W / 2, 190);

  const many = got.length > 1;
  const size = many ? 350 : 640;
  const top = many ? 430 : 270;
  for (let i = 0; i < got.length; i++) {
    const x = W / 2 + (i - (got.length - 1) / 2) * 330;
    g.drawImage(await thing(got[i]), x - size / 2, top, size, size);
    g.font = many ? "50px 'Gloock'" : "84px 'Gloock'";
    g.fillText(THING_NAME[got[i].id], x, top + size + (many ? 70 : 80));
  }
  g.fillStyle = '#c4b89f';
  g.font = "italic 42px 'Alegreya'";
  g.fillText('Vecgada vakara zīlēšana ar šķīvjiem', W / 2, 1115);
  g.fillText(`${table.place}, Šmits ${table.ref}`, W / 2, 1170);
  g.fillStyle = '#dcb04f';
  g.font = "46px 'Gloock'";
  g.fillText('senciems.protu.lv/jaungads', W / 2, 1265);
  return c;
}

export async function shareResult(got: Thing[], table: Table, year: number): Promise<'shared' | 'closed' | 'saved' | 'saved-only'> {
  const canvas = await draw(got, table, year);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', 0.9));
  const names = got.map((t) => THING_NAME[t.id].toLowerCase()).join(', ');
  const text = `Mans ${year}. gads: ${names}. Ko tu uzcelsi? ${URL_}`;
  if (blob) {
    const file = new File([blob], `mans-${year}.jpg`, { type: 'image/jpeg' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text });
        return 'shared';
      } catch (e) {
        if ((e as Error).name === 'AbortError') return 'closed';
      }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  try {
    await navigator.clipboard.writeText(URL_);
    return 'saved';
  } catch {
    return 'saved-only';
  }
}
