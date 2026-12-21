/**
 * The New Year's Eve plate fortune at /jaungads/. Every table is one record
 * from P. Šmits, «Latviešu tautas ticējumi», «Jaunsgads. Vispārīgā zīlēšana»:
 * the things on it, how many times you lift and what each thing means are
 * the record's, not ours. `tables.test.ts` checks each quote against
 * src/content/sources.ts.
 *
 * Where a record puts a thing on the table without saying what it means,
 * `says` is left out and the page tells the player so.
 */

export type ThingId =
  | 'maize' | 'gredzens' | 'atslega' | 'skalins' | 'ogle' | 'zeme' | 'nauda'
  | 'smiltis' | 'koks' | 'kronis' | 'berzs' | 'gala' | 'drebe';

export interface Thing {
  id: ThingId;
  /** The words of the record that give the meaning, verbatim. */
  says?: string;
  /** The record reads it as a death. */
  death?: boolean;
}

export interface Table {
  id: string;
  place: string;
  ref: string;
  teller: string;
  cover: 'skivis' | 'tasite';
  lifts: 1 | 3;
  things: Thing[];
}

export const THING_NAME: Record<ThingId, string> = {
  maize: 'Maize',
  gredzens: 'Gredzens',
  atslega: 'Atslēga',
  skalins: 'Skaliņš',
  ogle: 'Ogle',
  zeme: 'Zeme',
  nauda: 'Nauda',
  smiltis: 'Smiltis',
  koks: 'Koka gabals',
  kronis: 'Kronis',
  berzs: 'Bērza zars',
  gala: 'Gaļa',
  drebe: 'Drēbes gabals',
};

export const TABLES: Table[] = [
  {
    id: 'dole',
    place: 'Dole',
    ref: '10921',
    teller: 'K. Briežkalns',
    cover: 'skivis',
    lifts: 3,
    things: [
      { id: 'maize', says: 'maizi, kas nozīmē Dieva svētība' },
      { id: 'gredzens', says: 'gredzenu - līgava vai līgavainis' },
      { id: 'atslega', says: 'atslēgu - saimnieks' },
      { id: 'skalins', says: 'skaliņu - zārks', death: true },
    ],
  },
  {
    id: 'dzukste',
    place: 'Džūkste',
    ref: '10915',
    teller: 'R. Bērziņš',
    cover: 'skivis',
    lifts: 1,
    things: [
      { id: 'atslega', says: 'Kas uzceļ atslēgas, būs saimnieks' },
      { id: 'koks', says: 'kas koka gabalu, tas mirs', death: true },
      { id: 'kronis', says: 'kas kroni, tas precēsies' },
      { id: 'berzs', says: 'kas bērza zaru tas dabūs pērienu' },
    ],
  },
  {
    id: 'valle',
    place: 'Valle',
    ref: '10924',
    teller: 'I. Ābele',
    cover: 'tasite',
    lifts: 1,
    things: [
      { id: 'smiltis', says: 'Ja uzceļ pirmo šķīvīti, tad viņš mirs', death: true },
      { id: 'maize', says: 'ja otru, tad būs laba raža' },
      { id: 'nauda', says: 'ja trešo, tad paliks bagāts' },
      { id: 'gredzens', says: 'ja ceturto, tad apprecēsies' },
    ],
  },
  {
    id: 'jelgava',
    place: 'Jelgava',
    ref: '10918',
    teller: 'K. Corbiks',
    cover: 'skivis',
    lifts: 1,
    things: [
      { id: 'atslega', says: 'Ja kāds uzceļ atslēgu, tas būs saimnieks' },
      { id: 'maize', says: 'ja maizi, būs bagāts' },
      { id: 'gala' },
      { id: 'drebe' },
      { id: 'zeme', says: 'ja zemi, tad mirs', death: true },
    ],
  },
  {
    id: 'vircava',
    place: 'Kroņa-Vircava',
    ref: '10919',
    teller: 'K. Corbiks',
    cover: 'skivis',
    lifts: 1,
    things: [
      { id: 'gredzens', says: 'ja laulības gredzens - precības' },
      { id: 'ogle' },
      { id: 'zeme' },
      { id: 'nauda', says: 'Ja zem tā ir nauda - tad būs bagātība' },
    ],
  },
];

/** The record without its trailing /teller, place/, as the page prints it. */
export function recordText(full: string): string {
  return full.replace(/\s*\/[^/]+\/$/, '');
}

/** The year the fortune is for: December looks ahead, any other month at its own. */
export function fortuneYear(now: Date): number {
  return now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
}
