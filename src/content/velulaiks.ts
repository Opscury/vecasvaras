/**
 * «Veļu laiks» — the records chapter two is built on.
 *
 * Chapter two (three scenes, all on Mārtiņi) is not playable yet. This is the
 * list of Šmits records its scenes rest on, so that the scenes, «Avoti» and
 * the grant application all cite the same thing. Each record was read in full
 * at valoda.ailab.lv on 4 Dec 2026 (19489, 19490 and 19497 on 22 Dec); the text is in `sources.ts`
 * (TICEJUMI_VELU) and `velulaiks.test.ts` fails if a quote here is not in it,
 * word for word.
 *
 * Use it from a scene by number: `veluEntry('32546')` gives the citation, the
 * place, the short quote and the retelling in both languages.
 *
 * Two things a reader of this list should know, and that the page says:
 *   • Where a record was written down matters. Nine of them are from Zemgale,
 *     the chapter's own region, and those carry the scenes. Records from
 *     Latgale or Vidzeme are kept where they add a detail, and say so.
 *   • This is checked against Šmits (1940–41), not against the original
 *     manuscripts. A consultation at the Latviešu folkloras krātuve is
 *     planned for exactly that; until then nothing here claims more than
 *     «pēc Šmita».
 *
 * The retellings marked NEW want a native proofread (FOLKLORE.md).
 */

import { type Loc, L } from '../core/i18n';
import { TICEJUMI_VELU } from './sources';

/** Where chapter two will use a record. */
export type VeluScene = 'mikeli' | 'rija' | 'martinberni' | 'mielasts' | 'martini' | 'laiks';

export const VELU_SCENE_LABEL: Record<VeluScene, Loc> = {
  // No scene of its own since the plan put all three on Mārtiņi; kept as background.
  mikeli: L('Miķeļi (fonam)', 'Miķeļi, Michaelmas (background)'),
  rija: L('Rija', 'The threshing barn'),
  martinberni: L('Mārtiņbērni', 'The Mārtiņi mummers'),
  mielasts: L('Veļu mielasts', 'The feast for the dead'),
  martini: L('Mārtiņi', 'Mārtiņi (Martinmas)'),
  laiks: L('Veļu laiks sētā', 'The season on the farm'),
};

/** Region of the record, as far as the record itself says. */
export type Region = 'zemgale' | 'kurzeme' | 'kolka' | 'vidzeme' | 'latgale' | 'nav';

export const REGION_LABEL: Record<Region, Loc> = {
  zemgale: L('Zemgale', 'Zemgale'),
  kurzeme: L('Kurzemes hercogiste', 'Duchy of Courland'),
  kolka: L('Kurzeme', 'Courland'),
  vidzeme: L('Vidzeme', 'Vidzeme'),
  latgale: L('Latgale', 'Latgale'),
  nav: L('vieta nav minēta', 'place not given'),
};

export interface VeluRecord {
  /** Šmits, «Latviešu tautas ticējumi», record number. */
  no: string;
  /** Page of the digital edition the record is on. */
  page: string;
  /** Place as Šmits gives it, or the publication for old printed accounts. */
  place: string;
  region: Region;
  /** Who wrote it down, or the printed source, as Šmits gives it. */
  by: string;
  /** Short title for lists. NEW */
  title: Loc;
  /** A short verbatim phrase from the record (Latvian), checked by the test. */
  quote: string;
  /** Plain retelling, not a quotation. NEW */
  retold: Loc;
  scenes: VeluScene[];
  /** A caution a folklorist would want to see. */
  caveat?: Loc;
  /** An LD number Šmits prints that has not been checked at dainuskapis.lv. */
  ldUnchecked?: string;
}

const BASE = 'https://valoda.ailab.lv/folklora/ticejumi/';

/** In the order a reader should meet them: Zemgale first, then the rest by scene. */
export const VELU_RECORDS: readonly VeluRecord[] = [
  // ── Zemgale ────────────────────────────────────────────────────────────
  {
    no: '32542',
    page: 'velu.htm',
    place: 'Vecumnieki',
    region: 'zemgale',
    by: 'J. Ziķēns, Etn. 1891',
    title: L('Veļu mielošana rijā Mārtiņu vakarā', 'Feeding the dead in the barn on Mārtiņi eve'),
    quote: 'Ēdiet, dzeriet, Veļu mātes svētīti',
    retold: L(
      'Mārtiņu vakarā cep pīrāgus un vāra biezputru ar gaļu, un veļus aicina pie mielasta rijā. Ja ēdiens visu nakti paliek neaiztikts, jaunajā gadā svētības nebūs. Ja tas ir apēsts, saime sēžas pie galda un sauc: «Ēdiet, dzeriet, Veļu mātes svētīti…»',
      'On Mārtiņi eve pies are baked and porridge with meat is cooked, and the dead are invited to the feast in the threshing barn. If the food stands untouched all night, there will be no blessing in the new year. If it has been eaten, the household sits down and calls: “Eat, drink, blessed by the Mother of the Dead…”',
    ),
    scenes: ['mielasts', 'martini', 'rija'],
  },
  {
    no: '32546',
    page: 'velu.htm',
    place: 'Rundāle',
    region: 'zemgale',
    by: 'J. Bēdulis',
    title: L('Rijas dievs uz krāsns vai aiz tās', 'The barn god on or behind the oven'),
    quote: 'kūlēju jeb Rijas dievs mājojis rijā uz vai aiz krāsns',
    retold: L(
      'Veļu laikā saimnieks pirmo daļu no katra ēdiena noliek dieviņiem, pirms kāds cits to nobauda: zirgu dievam stallī, Rijas dievam rijā uz krāsns vai aiz tās. Ja ēdiens paliek neaiztikts vai trauks apgāzts, saka: «Dieviņš dusmojas.»',
      'In the season of the dead the farmer sets the first share of every dish out for the little gods before anyone else has tasted it: for the horse god in the stable, for the barn god on or behind the oven in the threshing barn. If the food is left untouched or the bowl knocked over, people say: “The god is angry.”',
    ),
    scenes: ['rija'],
  },
  {
    no: '32502',
    page: 'velu.htm',
    place: 'Vecumnieki',
    region: 'zemgale',
    by: 'M. Ziķēns',
    title: L('Veļu laiks no Mārtiņiem līdz 12. decembrim', 'The season from Mārtiņi to 12 December'),
    quote: 'no Mārtiņiem līdz 12. decembra dienai',
    retold: L(
      'Vecumniekos veļu laiku skaitīja no Mārtiņiem līdz 12. decembrim, vēlāk nekā citur.',
      'In Vecumnieki the season of the dead was counted from Mārtiņi to 12 December, later than elsewhere.',
    ),
    scenes: ['laiks', 'martini'],
  },
  {
    no: '32500',
    page: 'velu.htm',
    place: 'Lielplatone',
    region: 'zemgale',
    by: 'R. Straudovskis',
    title: L('Novembra miglas: «garu laiks»', 'November mists: “the spirits’ time”'),
    quote: 'novembra mēneša miglas, sauc pie mums par garu laiku, gariņiem',
    retold: L(
      'Veļu laiku, novembra miglas, Lielplatonē sauc par garu laiku jeb gariņiem.',
      'In Lielplatone the season of the dead, the November mists, is called the spirits’ time, or “the little spirits”.',
    ),
    scenes: ['laiks'],
  },
  {
    no: '32489',
    page: 'veli.htm',
    place: 'Kroņa-Vircava',
    region: 'zemgale',
    by: 'K. Corbiks',
    title: L('Rudens vakaros nerunā skaļi', 'No loud talk on autumn evenings'),
    quote: 'nevajaga pārāk stipri runāt, jo tad varot iztraucēt veļus',
    retold: L(
      'Rudens vakaros nerunā pārāk skaļi, lai neiztraucētu veļus.',
      'On autumn evenings you do not talk too loudly, so as not to disturb the dead.',
    ),
    scenes: ['laiks', 'mielasts'],
  },
  {
    no: '32568',
    page: 'velu.htm',
    place: 'Īle',
    region: 'zemgale',
    by: 'I. Jansons',
    title: L('Ap Mārtiņiem ceļā nebrauc', 'Around Mārtiņi you do not travel'),
    quote: 'nav brīv izbraukt ceļā, jo tad varot satikt garus',
    retold: L(
      'Veļu laikā, ap Mārtiņiem, ceļā nebrauc: var satikt garus, kas cilvēkam kaitē.',
      'In the season of the dead, around Mārtiņi, you do not set out on the road: you may meet spirits that do a person harm.',
    ),
    scenes: ['laiks', 'martini'],
  },
  {
    no: '32570',
    page: 'velu.htm',
    place: 'Īle',
    region: 'zemgale',
    by: 'I. Jansons',
    title: L('Veļu laikā apkopj kūtis', 'Tidy the byres in the season of the dead'),
    quote: 'Veļu laikā jāapkopj kūtis',
    retold: L(
      'Veļu laikā apkopj kūtis un apmet pamatus, tad tās ziemā ir siltas.',
      'In the season of the dead the byres are tidied and their footings banked, so they stay warm through the winter.',
    ),
    scenes: ['laiks'],
  },
  {
    no: '25524',
    page: 'rija.htm',
    place: 'Jelgava',
    region: 'zemgale',
    by: 'J. A. Jansons',
    title: L('Rijā mēdz uzturēties velns', 'The Devil likes to stay in the barn'),
    quote: 'Rijā mēdz uzturēties velns',
    retold: L(
      'Rijā mēdz uzturēties velns, tāpēc bērni vieni rijā iet baidās.',
      'The Devil likes to stay in the threshing barn, so children are afraid to go in alone.',
    ),
    scenes: ['rija'],
  },
  {
    no: '19470',
    page: 'martd.htm',
    place: 'Valgunde',
    region: 'zemgale',
    by: 'K. Corbiks',
    title: L('Gailis izvēlas, kura meita precēsies', 'The rooster picks who marries first'),
    quote: 'pie kuras čupiņas tas sāks ēst, tā meita pirmā apprecēsies',
    retold: L(
      'Mārtiņu vakarā katra meita nober sauju graudu, istabā ienes gaili un palaiž: pie kuras čupiņas tas sāks ēst, tā pirmā apprecēsies.',
      'On Mārtiņi eve each girl pours out a handful of grain, a rooster is brought in and let go: whichever heap it starts on, that girl will be the first to marry.',
    ),
    scenes: ['martinberni'],
  },

  // ── The feast for the dead: the oldest accounts ─────────────────────────
  {
    no: '32509',
    page: 'velu.htm',
    place: 'Kurzeme',
    region: 'kurzeme',
    by: 'C. Tetsch, «Curländische Kirchen-Geschichte», 1767',
    title: L('Saimnieks sauc veļus ar degošu skalu', 'The father calls the dead with a burning splinter'),
    quote: 'pārcirtis skalu ar cirvi uz sliekšņa',
    retold: L(
      'Veļu laiks ilgst četras nedēļas no 29. septembra, un tajā nekuļ labību. Ēdienu noliek izslaucītā istabā, mājas tēvs ar degošu skalu skaļā balsī sauc mirušos vecākus, radus un draugus ēst un dzert. Kurš garu ierauga, drīz mirs. Beigās skalu uz sliekšņa pārcērt ar cirvi un garus sūta projām, «bet lai neiet pār tīrumiem».',
      'The season lasts four weeks from 29 September, and no grain is threshed. Food is set out in a swept room, and the father of the house, a burning splinter in hand, calls loudly to his dead parents, kin and friends to come and eat and drink. Whoever sees a spirit will soon die. At the end the splinter is cut through on the threshold with an axe and the spirits sent away, “but not over the fields”.',
    ),
    scenes: ['mielasts'],
  },
  {
    no: '32521',
    page: 'velu.htm',
    place: 'Kurzeme',
    region: 'kurzeme',
    by: 'P. Einhorns, 1649',
    title: L('Pa ceļu, nevis pa rudzu lauku', 'By the road, not over the rye'),
    quote: 'lai ejot pa ceļu, nevis pa rudzu lauku',
    retold: L(
      'Oktobrī saimnieks ar uguni rokā sauc mirušos pie vārda ēst un dzert. Kas dvēseles ierauga, tas tajā gadā mirs. Pēc tam skalu uz sliekšņa pārcērt un dvēseles sūta pa ceļu, nevis pa rudzu lauku, lai nesamin saknes.',
      'In October the farmer, fire in hand, calls the dead by name to eat and drink. Whoever sees the souls will die that year. Then the splinter is cut on the threshold and the souls are sent off by the road, not over the rye, so they do not trample the roots.',
    ),
    scenes: ['mielasts'],
    caveat: L(
      'Vecākais pieraksts šajā sarakstā. Einhorns bija Kurzemes superintendents; vai viņš to pierakstīja Jelgavā, vēl jāpārbauda.',
      'The oldest record in this list. Einhorn was superintendent of the Courland church; whether he wrote it down in Jelgava is still to be checked.',
    ),
  },
  {
    no: '32512',
    page: 'velu.htm',
    place: 'Baltische Monatsschrift',
    region: 'nav',
    by: 'K. Rusvurms, 1861',
    title: L('Katru sauc vārdā, tad lūdz sargāt sētu', 'Each called by name, then asked to guard the farm'),
    quote: 'lūdz mājai un laukiem nekaitēt, bet tos sargāt',
    retold: L(
      'Mirušos sauc katru vārdā ēst un dzert, pēc dažām stundām atlaiž un lūdz mājai un laukiem nekaitēt, bet tos sargāt.',
      'The dead are called each by name to eat and drink; after a few hours they are let go and asked not to harm the house and fields, but to guard them.',
    ),
    scenes: ['mielasts'],
    caveat: L('Pierakstīts 1861. gadā, tieši spēles laikā.', 'Written down in 1861, the very decade the game is set in.'),
  },
  {
    no: '32531',
    page: 'velu.htm',
    place: 'Tirza',
    region: 'vidzeme',
    by: 'K. Šilings, 1832',
    title: L('Veļus izslauka ar slotām', 'The dead swept out with brooms'),
    quote: 'ar slotām un kokiem atkal izdzen no mājas laukā',
    retold: L(
      'Rudenī sarīko dzīres un mirušos sauc pie vārda ēst un dzert, bet, kad tie paēduši, ar slotām un kokiem izdzen no mājas.',
      'In autumn a feast is laid and the dead are called by name to eat and drink; when they have had their fill, they are driven out of the house with brooms and sticks.',
    ),
    scenes: ['mielasts'],
  },
  {
    no: '32518',
    page: 'velu.htm',
    place: 'Latgale',
    region: 'latgale',
    by: 'Rīgas jezuītu ziņojums, 1606',
    title: L('Maize un alus, tad slotas', 'Bread and beer, then brooms'),
    quote: 'izslauka māju no visām pusēm ar slotām',
    retold: L(
      'Dvēseļu dienā mirušos sauc katru vārdā, piedāvā maizi un alu, bet pēc tam māju izslauka ar slotām, lai dvēseles dzītu projām.',
      'On the day of souls the dead are called each by name and offered bread and beer; then the house is swept with brooms to drive the souls away.',
    ),
    scenes: ['mielasts'],
    caveat: L(
      'Svešinieku ziņojums latīņu valodā; spēle balstās uz Šmita tulkojumu, un šī detaļa nāk no Latgales.',
      'An outsider’s report in Latin; the game relies on Šmits’ translation, and this detail comes from Latgale.',
    ),
  },
  {
    no: '32517',
    page: 'velu.htm',
    place: 'Latgale',
    region: 'latgale',
    by: 'Rīgas jezuīti, 1598',
    title: L('Karotes stāvus bļodās, sveces', 'Spoons standing in the bowls, candles'),
    quote: 'ieliek stāvu bļodās karotes',
    retold: L(
      'Mirušo mielastā vispirms izlej ūdeni zem galda, karotes ieliek bļodās stāvus un aizdedz sveces.',
      'At the meal for the dead water is first poured under the table, spoons are stood upright in the bowls and candles are lit.',
    ),
    scenes: ['mielasts'],
    caveat: L(
      'Arī šis ir latīņu ziņojums no Latgales, gandrīz 300 gadus pirms spēles laika. Spēlē to drīkst rādīt tikai kā vecu svešinieka liecību.',
      'Also a Latin report from Latgale, nearly 300 years before the game’s time. The game may only show it as an old outsider’s account.',
    ),
  },
  {
    no: '32591',
    page: 'velum.htm',
    place: 'Biksere',
    region: 'vidzeme',
    by: 'J. Dāvids',
    title: L('Veļu māte pie kapsētas vārtiem', 'The Mother of the Dead at the cemetery gate'),
    quote: 'kapu atslēgas glabā',
    retold: L(
      'Jauno mirušo pie kapsētas vārtiem sagaida Veļu māte, kas dzīvo pazemē un glabā kapu atslēgas.',
      'The newly dead are met at the cemetery gate by the Mother of the Dead, who lives under the ground and keeps the keys of the graves.',
    ),
    scenes: ['mielasts'],
    caveat: L('Viens pieraksts, tāpēc spēlē Veļu māte paliek tikai pieminēta.', 'A single record, so the game only mentions her.'),
  },

  // ── The season, the barn, the feasts ─────────────────────────────────────
  {
    no: '32510',
    page: 'velu.htm',
    place: 'Vidzeme un Igaunija',
    region: 'vidzeme',
    by: 'J. Petri, «Neuestes Gemählde von Lief- und Ehstland», 1809',
    title: L('Klusie vakari', 'The quiet evenings'),
    quote: 'Kā paliek tumšs, tūliņ iet visi gulēt',
    retold: L(
      'No Miķeļiem trīs līdz piecas nedēļas vakaros nestrādā: kad satumst, visi iet gulēt, lai netraucētu senču garus, un pat uz trokšņiem klētī suņus nerīda.',
      'For three to five weeks from Miķeļi nobody works in the evening: when it gets dark everyone goes to bed so as not to disturb the ancestors’ spirits, and even at noises in the granary nobody sets the dogs on.',
    ),
    scenes: ['laiks'],
  },
  {
    no: '32530',
    page: 'velu.htm',
    place: 'Wöchentliche Unterhaltungen',
    region: 'nav',
    by: '«Wöchentliche Unterhaltungen»',
    title: L('Galds gariem priekšnamā, rijā vai pirtī', 'A table for the spirits in the porch, barn or sauna'),
    quote: 'Priekšnamā, rijā jeb pirtī vēl klāj savu galdu gariem',
    retold: L(
      'Svētki sākas ar Miķeļiem, vakaros nestrādā un naktīs ir klusu. Pēdējā vakarā priekšnamā, rijā vai pirtī klāj galdu gariem un aizdedz sveces, bet rītā saimniece ar skalu garus aizdzen.',
      'The feast begins at Miķeļi; evenings are free of work and nights are quiet. On the last evening a table for the spirits is laid in the porch, the barn or the sauna and candles are lit; in the morning the mistress drives the spirits off with a splinter.',
    ),
    scenes: ['laiks', 'mielasts', 'rija'],
  },
  {
    no: '11995',
    page: 'jumis.htm',
    place: '«Zemes spēks», 1928',
    region: 'nav',
    by: '«Zemes spēks», 1928',
    title: L('Miķeļu mielasts un Jumja tiesa', 'The Miķeļi feast and Jumis’ share'),
    quote: 'Pirmo šņabi palēja zem galda',
    retold: L(
      'Miķeļos saimnieks sēž galda galā ar vārpu vaiņagu galvā. Pirmo malku un pirmos kumosus gaļas un plāceņa nolej un nomet zem galda Jumim. «Apēda, zināms, suņi.»',
      'On Miķeļi the farmer sits at the head of the table in a wreath of ears. The first drink and the first bites of meat and flatbread go under the table for Jumis. “The dogs ate it, of course.”',
    ),
    scenes: ['mikeli'],
  },
  {
    no: '25530',
    page: 'rijas.htm',
    place: 'Latgale',
    region: 'latgale',
    by: 'B. Eriņa',
    title: L('Apkūlības uz rijas krāsns Rijas kungam', 'The end-of-threshing meal on the oven for the Rijas kungs'),
    quote: 'Apkūlību ēšana un dzeršana uz rijas krāsns',
    retold: L(
      'Apkūlību mielastu ēd uz rijas krāsns par godu Rijas kungam, kas vienmēr dzīvo rijā.',
      'The end-of-threshing meal is eaten on the barn oven in honour of the Rijas kungs, the lord of the barn, who always lives there.',
    ),
    scenes: ['rija'],
    caveat: L(
      'Latgales pieraksts. Zemgales rijas ainai pamatā ir Rundāles pieraksts par Rijas dievu (32546); šis to tikai papildina.',
      'A Latgale record. The Zemgale barn scene rests on the Rundāle record of the barn god (32546); this one only adds to it.',
    ),
  },
  {
    no: '25529',
    page: 'rijnieks.htm',
    place: '—',
    region: 'nav',
    by: 'tautasdziesma',
    title: L('«Nāc ārā, rijnieciņ…»', '“Come out, little barn man…”'),
    quote: 'Nāc ārā, rijnieciņ',
    retold: L(
      'Tautasdziesma, kas uzrunā rijnieciņu. Ka spēlē tā sauc gaili, ir spēles izdomājums.',
      'A folk song addressing the “rijnieciņš”, the little barn man. Giving that name to the rooster is the game’s own.',
    ),
    scenes: ['rija'],
    ldUnchecked: 'LD 31581',
  },
  {
    no: '19490',
    page: 'martd.htm',
    place: 'Kolkas jūrmala',
    region: 'kolka',
    by: '«Ziņas un stāsti par Dieva valstības lietām» IV, 1852',
    title: L('Vīrieši ļauno pusi apgrieztos kažokos', 'Men in coats turned inside out'),
    quote: 'kažokus ļaunā pusē apgrieztus apģērbušies',
    retold: L(
      'Mārtiņa vakarā vīrieši iet pa ciemu ļauno pusi apgrieztos kažokos, ar pītām salmu jostām un salmu asti, un baida bērnus, lai tie mācās pātarus un klausa vecākiem.',
      'On Mārtiņi eve men go through the village in coats turned inside out, with belts of plaited straw and a straw tail, and frighten the children so that they learn their prayers and obey their parents.',
    ),
    scenes: ['martinberni'],
    caveat: L(
      'Pieraksts no Kolkas jūrmalas, nevis no Zemgales. Iespiests 1852. gadā.',
      'From the coast at Kolka, not from Zemgale. Printed in 1852.',
    ),
  },
  {
    no: '19489',
    page: 'martd.htm',
    place: 'A. Hūpelis, 1781',
    region: 'nav',
    by: 'A. Hūpelis, 1781',
    title: L('Pārģērbušies jaunekļi lūdz dāvanas', 'Young men in disguise ask for gifts'),
    quote: 'jaunekļi pārģērbjas un staigā apkārt dāvanas lūgdami',
    retold: L(
      'Mārtiņa vakarā jaunekļi pārģērbjas un staigā apkārt, lūgdami dāvanas, ko pēc tam visi kopā izlieto.',
      'On Mārtiņi eve young men dress up and go about asking for gifts, which they then all use up together.',
    ),
    scenes: ['martinberni'],
    caveat: L(
      'Pierakstā vieta nav minēta; vai Hūpelis te raksta par latviešiem, vēl jāpārbauda.',
      'The record gives no place; whether Hupel is writing about Latvians here is still to be checked.',
    ),
  },
  {
    no: '19497',
    page: 'martd.htm',
    place: 'Aloja',
    region: 'vidzeme',
    by: 'A. Bērziņa',
    title: L('Pirmos Mārtiņbērnus nelaiž iekšā', 'The first Mārtiņi mummers are not let in'),
    quote: 'pirmie nav laižami iekšā, jo tie nav īstie',
    retold: L(
      'Ja Mārtiņu vakarā nāk Mārtiņbērni, pirmos iekšā nelaiž, jo tie nav īstie.',
      'If the Mārtiņi mummers come on Mārtiņi eve, the first ones are not to be let in, because they are not the real ones.',
    ),
    scenes: ['martinberni'],
    caveat: L('Pieraksts no Vidzemes, nevis no Zemgales.', 'Recorded in Vidzeme, not in Zemgale.'),
  },
  {
    no: '19480',
    page: 'martd.htm',
    place: 'Dzelzava',
    region: 'vidzeme',
    by: 'L. Kārkliņa',
    title: L('Mārtiņu gailis zirgu stallī', 'The Mārtiņi rooster in the stable'),
    quote: 'viņus nejās lietuvēns',
    retold: L(
      'Mārtiņu vakarā stallī nokauj gaili, ar tā asinīm aptraipa zirgu kājas un maizi ar gaili apnes zirgiem apkārt, tad zirgiem nekas ļauns nenotiks un lietuvēns tos nejās.',
      'On Mārtiņi eve a rooster is killed in the stable, the horses’ legs are marked with its blood, and a loaf and the rooster are carried round the horses; then no harm will come to them and the nightmare spirit will not ride them.',
    ),
    scenes: ['martini'],
    caveat: L('Spēlē to pastāsta, nerāda.', 'The game tells this, it does not show it.'),
  },
  {
    no: '19479',
    page: 'martd.htm',
    place: 'Tirza',
    region: 'vidzeme',
    by: 'K. Šilings, 1832',
    title: L('Gaili nes ap zirgiem pret sauli', 'The rooster carried round the horses'),
    quote: 'apcēla gaili zirgam visapkārt riņķī',
    retold: L(
      'Saimnieks nes gaili ap katru zirgu, tad to nokauj virs auzu sieka, un auzas ar asinīm izber zirgiem silē. Gaili ar plāceni un alu saimnieks un puiši apēd stallī pirms gaismas.',
      'The farmer carries the rooster round each horse, then kills it over a measure of oats, and the oats with the blood go into the horses’ trough. The farmer and the farmhands eat the rooster with flatbread and beer in the stable before dawn.',
    ),
    scenes: ['martini'],
    caveat: L('Spēlē to pastāsta, nerāda.', 'The game tells this, it does not show it.'),
  },
];

const BY_NO: Record<string, VeluRecord> = Object.fromEntries(VELU_RECORDS.map((r) => [r.no, r]));

/** One record by its Šmits number. Throws on a number that is not on the list. */
export function veluEntry(no: string): VeluRecord & { cite: Loc; url: string; full: string } {
  const r = BY_NO[no];
  if (!r) throw new Error(`[Senciems] Šmits ${no} is not in velulaiks.ts — add it (with its text in sources.ts) before quoting it.`);
  return { ...r, cite: veluCite(r), url: veluUrl(r), full: TICEJUMI_VELU[no] };
}

export const veluUrl = (r: VeluRecord): string => BASE + r.page;

export function veluCite(r: VeluRecord): Loc {
  const where = r.region === 'nav' ? r.by : `${r.place}, ${r.by}`;
  return L(
    `P. Šmits, «Latviešu tautas ticējumi», Nr. ${r.no} (${where})`,
    `P. Šmits, Latviešu tautas ticējumi, no. ${r.no} (${where})`,
  );
}

/** Records written down in Zemgale, the chapter's own region. */
export const ZEMGALE_RECORDS = VELU_RECORDS.filter((r) => r.region === 'zemgale');
