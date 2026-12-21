import { describe, expect, it } from 'vitest';
import { REGION_LABEL, VELU_RECORDS, VELU_SCENE_LABEL, ZEMGALE_RECORDS, veluEntry } from './velulaiks';
import { TICEJUMI_VELU } from './sources';
import { chapter2Entries } from './avoti';

/**
 * Chapter two's sources. Same rule as chapter one (FOLKLORE.md): a quote is
 * in its record word for word, or it fails the build.
 */
describe('Veļu laiks — chapter two records', () => {
  it('has the full text of every record it cites', () => {
    VELU_RECORDS.forEach((r) => expect(TICEJUMI_VELU[r.no], r.no).toBeTruthy());
  });

  it('quotes every record word for word', () => {
    VELU_RECORDS.forEach((r) => expect(TICEJUMI_VELU[r.no], r.no).toContain(r.quote));
  });

  it('names the place each record gives, as Šmits prints it', () => {
    VELU_RECORDS.filter((r) => r.region === 'zemgale' || r.region === 'latgale' || r.region === 'vidzeme').forEach((r) => {
      if (r.place === 'Latgale' || r.place.includes('Igaunija')) return;
      expect(TICEJUMI_VELU[r.no], r.no).toContain(`${r.place}./`);
    });
  });

  it('keeps the two Zemgale records the chapter is built on', () => {
    expect(veluEntry('32542').place).toBe('Vecumnieki');
    expect(veluEntry('32546').place).toBe('Rundāle');
    expect(ZEMGALE_RECORDS.length).toBeGreaterThanOrEqual(9);
  });

  it('says out loud when a detail is not from Zemgale', () => {
    VELU_RECORDS.filter((r) => r.region === 'latgale').forEach((r) => {
      expect(r.caveat?.lv, r.no).toMatch(/Latgal/);
      expect(r.caveat?.en, r.no).toMatch(/Latgale/);
    });
  });

  it('lists each record once and in both languages', () => {
    const nos = VELU_RECORDS.map((r) => r.no);
    expect(new Set(nos).size).toBe(nos.length);
    VELU_RECORDS.forEach((r) => {
      [r.title, r.retold, r.caveat].forEach((loc) => {
        if (!loc) return;
        expect(loc.lv.trim(), r.no).not.toBe('');
        expect(loc.en.trim(), r.no).not.toBe('');
      });
      r.scenes.forEach((s) => expect(VELU_SCENE_LABEL[s], r.no).toBeDefined());
      expect(REGION_LABEL[r.region], r.no).toBeDefined();
    });
  });

  it('looks records up by number for the scenes, and refuses unknown ones', () => {
    const e = veluEntry('32546');
    expect(e.cite.lv).toContain('Nr. 32546');
    expect(e.url).toBe('https://valoda.ailab.lv/folklora/ticejumi/velu.htm');
    expect(e.full).toContain('Rijas dievs');
    expect(() => veluEntry('99999')).toThrow();
  });

  it('flags the LD number Šmits prints for the barn song as unchecked', () => {
    const rij = chapter2Entries().find((e) => e.key === 'velu:25529');
    expect(rij?.pending?.lv).toContain('LD 31581');
    expect(TICEJUMI_VELU['25529']).toContain('LD 31581');
  });

  it('backs the mummers scene, and does not say «by name» where the record does not', () => {
    const mummers = VELU_RECORDS.filter((r) => r.scenes.includes('martinberni')).map((r) => r.no);
    for (const no of ['19489', '19490', '19497']) expect(mummers).toContain(no);
    const call = VELU_RECORDS.find((r) => r.no === '32509')!;
    expect(call.retold.lv).not.toContain('pie vārda');
    expect(call.retold.en).not.toContain('by name');
  });
});
