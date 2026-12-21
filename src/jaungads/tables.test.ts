import { describe, expect, it } from 'vitest';
import { TICEJUMI } from '../content/sources';
import { THINGS } from './drawings';
import { RECORDS } from './records';
import { fortuneYear, TABLES, THING_NAME } from './tables';

describe('the New Year tables', () => {
  for (const t of TABLES) {
    it(`${t.place} says only what Šmits ${t.ref} says`, () => {
      const source = TICEJUMI[t.ref];
      expect(source).toBeTruthy();
      expect(RECORDS[t.ref]).toBe(source);
      expect(source.endsWith(`/${t.teller}, ${t.place}./`)).toBe(true);
      for (const th of t.things) {
        if (th.says) expect(source).toContain(th.says);
        expect(THING_NAME[th.id]).toBeTruthy();
        expect(THINGS[th.id]).toContain('<');
      }
    });
  }

  it('lifts three times only where the record says so', () => {
    for (const t of TABLES) {
      expect(t.lifts === 3).toBe(TICEJUMI[t.ref].includes('jāceļ trīs reiz'));
    }
  });

  it('looks at the coming year in December and at its own year after that', () => {
    expect(fortuneYear(new Date(2026, 11, 31))).toBe(2027);
    expect(fortuneYear(new Date(2027, 0, 1))).toBe(2027);
  });
});
