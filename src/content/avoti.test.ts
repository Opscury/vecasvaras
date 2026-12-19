import { describe, expect, it } from 'vitest';
import { allEntries, beliefCite, chapter2Entries, WORKS } from './avoti';
import { dainas } from './dainas';
import { beliefs } from './ticejumi';
import { LORE_ORDER } from '../core/lore';
import { renderAvoti } from '../avoti-render';

describe('Avoti — the sources list', () => {
  const entries = allEntries();

  it('lists every belief in the book exactly once', () => {
    LORE_ORDER.forEach((id) => {
      expect(entries.filter((e) => e.key === `ticejums:${id}`)).toHaveLength(1);
    });
  });

  it('never presents something as recorded without a citation', () => {
    entries
      .filter((e) => e.status === 'attested')
      .forEach((e) => {
        expect(e.cite, e.key).not.toBeNull();
        if (e.url) expect(e.url, e.key).toMatch(/^https:\/\//);
      });
  });

  it('explains everything that is the game’s own', () => {
    entries
      .filter((e) => e.status === 'own')
      .forEach((e) => {
        expect(e.note?.lv, e.key).toBeTruthy();
        expect(e.note?.en, e.key).toBeTruthy();
      });
  });

  it('cites each belief by the reference it was checked against', () => {
    Object.entries(beliefs).forEach(([id, b]) => {
      if (b.ref) expect(beliefCite(id as keyof typeof beliefs)?.lv, id).toContain(b.ref);
    });
  });

  it('has both languages everywhere', () => {
    entries.forEach((e) => {
      [e.title, e.where, e.cite, e.note].forEach((loc) => {
        if (!loc) return;
        expect(loc.lv.trim(), e.key).not.toBe('');
        expect(loc.en.trim(), e.key).not.toBe('');
      });
    });
    WORKS.forEach((w) => expect(w.short.lv && w.short.en && w.cite.lv && w.cite.en).toBeTruthy());
  });

  it('renders the standalone page in both languages, with no scripts of its own', () => {
    const html = renderAvoti('2026-10-12');
    expect(html).toContain('lang="lv"');
    expect(html).toContain('lang="en"');
    expect(html).toContain('garamantas.lv');
    expect(html).not.toMatch(/<script/i);
    expect(html.split('class="entry"').length - 1).toBe((entries.length + chapter2Entries().length) * 2);
    expect(html).toContain('id="velu-laiks"');
  });

  it('flags every LD number nobody has looked up at dainuskapis.lv', () => {
    Object.entries(dainas).forEach(([key, d]) => {
      const e = entries.find((x) => x.key === `daina:${key}`);
      expect(e, key).toBeDefined();
      if (d.ldChecked) expect(e!.pending, key).toBeUndefined();
      else expect(e!.pending?.lv, key).toContain(d.ld);
    });
    const html = renderAvoti('2026-12-04');
    Object.values(dainas)
      .filter((d) => !d.ldChecked)
      .forEach((d) => expect(html).toContain(`${d.ld} numurs vēl jāsalīdzina`));
  });
});

import { LOOK_STATUS_LABEL, lookEntries } from './izskats';

describe('Kā ciems izskatās — the sources for the pictures', () => {
  const looks = lookEntries();

  it('has both languages and a note for every row', () => {
    looks.forEach((e) => {
      [e.title, e.where, e.note, e.cite].forEach((loc) => {
        if (!loc) return;
        expect(loc.lv.trim(), e.key).not.toBe('');
        expect(loc.en.trim(), e.key).not.toBe('');
      });
    });
    expect(new Set(looks.map((e) => e.key)).size).toBe(looks.length);
  });

  it('never says a picture matches or was partly checked without naming the source', () => {
    looks
      .filter((e) => e.status === 'match' || e.status === 'partial')
      .forEach((e) => {
        expect(e.cite, e.key).not.toBeNull();
        expect(e.url, e.key).toMatch(/^https:\/\//);
      });
  });

  it('cites museum records by inventory number', () => {
    looks
      .filter((e) => e.url === 'https://www.nmkk.lv/')
      .forEach((e) => expect(e.cite!.lv, e.key).toMatch(/(CVVM|MNM|AiVMM|DNM pk) ?\d+/));
  });

  it('keeps the two open questions marked to confirm, and names nobody as a consultant', () => {
    expect(looks.find((e) => e.key === 'izskats:annasLakats')?.status).toBe('confirm');
    expect(looks.find((e) => e.key === 'izskats:loguGaisma')?.status).toBe('confirm');
    const all = JSON.stringify(looks);
    expect(all).not.toMatch(/brīvdabas muzej\w* (konsult|ieteic|apstiprin)/i);
    expect(all).not.toMatch(/konsultant/i);
  });

  it('renders on the page as its own section, outside the folklore count', () => {
    const html = renderAvoti('2026-12-19');
    expect(html).toContain('id="izskats"');
    expect(html.split('class="entry look"').length - 1).toBe(looks.length * 2);
    (Object.keys(LOOK_STATUS_LABEL) as Array<keyof typeof LOOK_STATUS_LABEL>).forEach((st) =>
      expect(html).toContain(`tag-look-${st}`),
    );
  });
});
