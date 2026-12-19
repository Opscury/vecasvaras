/**
 * «Kā ciems izskatās» — where the look of chapter one comes from.
 *
 * The same house rule as the folklore (FOLKLORE.md): what the game shows as
 * the old village is either checked against a source, or it is named as
 * unchecked. This is the list for pictures: clothes, tools, the stone. It is
 * kept apart from avoti.ts on purpose, so the count of «folklore in the game»
 * stays a count of folklore.
 *
 * The research behind it is the 19 December 2026 pass (25 rows; museum
 * records read through the joint catalogue of the national museum holdings,
 * nmkk.lv). Only what that pass marked as read and matching is «Atbilst
 * avotam». Records of the right period but with no region given, or from
 * another region than Zemgale, are «Daļēji pārbaudīts» and say so. Two
 * questions wait for an answer from specialists and are «Jāapstiprina».
 * ART_NOTES.md has the working list of what was repainted and what is left.
 */

import { type Loc, L } from '../core/i18n';

export type LookStatus = 'match' | 'partial' | 'confirm' | 'unsourced';

export const LOOK_STATUS_LABEL: Record<LookStatus, Loc> = {
  match: L('Atbilst avotam', 'Matches the source'),
  partial: L('Daļēji pārbaudīts', 'Partly checked'),
  confirm: L('Jāapstiprina', 'To be confirmed'),
  unsourced: L('Bez avota', 'No source yet'),
};

export const LOOK_STATUS_EXPLAIN: Record<LookStatus, Loc> = {
  match: L('avots izlasīts, un attēls tam atbilst', 'the source was read and the picture agrees with it'),
  partial: L(
    'avots ir no īstā laika, bet cita novada vai bez norādīta novada',
    'the source is of the right period, but from another region or with no region given',
  ),
  confirm: L('jautājums uzdots speciālistiem, atbildes vēl nav', 'the question has been put to specialists; no answer yet'),
  unsourced: L('zīmēts pēc nojautas; avotu vēl meklējam', 'drawn by feel; we are still looking for a source'),
};

export interface LookEntry {
  key: string;
  /** What the player sees, by name. */
  title: Loc;
  /** Where in the game. */
  where: Loc;
  status: LookStatus;
  /** The record or work it was checked against, or null where there is none. */
  cite: Loc | null;
  url: string | null;
  /** What the source shows, and where the picture differs from it. */
  note: Loc;
}

/** The joint catalogue has no stable links to single records: they are found by inventory number. */
const NMKK = 'https://www.nmkk.lv/';
const GRINBERGS = 'https://www.senvietas.lv/wp-content/uploads/2019/12/Zemgales_regiona_senas_kulta_vietas_2012_A_Grinbergs.pdf';
const SUITI = 'https://suitunovads.lv/en/national-costume/dress-of-men/';
const JUMIS = 'https://valoda.ailab.lv/folklora/ticejumi/jumis.htm';

export function lookEntries(): LookEntry[] {
  return [
    {
      key: 'izskats:cepure',
      title: L('Velna cepure: platmale ar sarkanu lenti', 'The Devil’s hat: wide brim, red band'),
      where: L('Purvā un kulē', 'The bog and the bag'),
      status: 'match',
      cite: L(
        'Suitu novads, «Alšvangas tautastērps: vīriešu apģērbs»; Latvijas Nacionālais vēstures muzejs, CVVM 244205 (Ā. Alksnis, zīmējums, 19. gs. beigas).',
        'Suitu novads, “Dress of men” (the Alšvanga costume); National History Museum of Latvia, CVVM 244205 (Ā. Alksnis, drawing, late 19th c.).',
      ),
      url: SUITI,
      note: L(
        'Velns nēsā parastu zemnieka cepuri. Ratene ir platmale ar augstu dibenu, tumši brūna vai melna, ar sarkanu vai zaļu lenti; zīmējumā tāda ir vīrietim sānskatā. Apraksts ir no Kurzemes, zīmējumam novads nav norādīts.',
        'The Devil wears an ordinary farmer’s hat. The ratene is wide-brimmed and high-crowned, dark brown or black, with a red or green band; the drawing shows a man in one, in profile. The description is from Courland; the drawing gives no region.',
      ),
    },
    {
      key: 'izskats:divvarpa',
      title: L('Divvārpa un mezglā sasietās vārpas', 'The double ear and the ears tied in a knot'),
      where: L('Laukā', 'The field'),
      status: 'match',
      cite: L('P. Šmits, «Latviešu tautas ticējumi», Nr. 11988, 11990, 11992', 'P. Šmits, Latviešu tautas ticējumi, nos. 11988, 11990, 11992'),
      url: JUMIS,
      note: L(
        'Zīmēts pēc pierakstu vārdiem: divas vārpas uz viena stiebra (11988), pēdējās vārpas sasien mezglā (11990, 11992). Attēlu avotos neatradām, tāpēc pats mezgla veids ir mākslinieka minējums.',
        'Drawn from the wording of the records: two ears on one stalk (11988), the last ears tied in a knot (11990, 11992). We found no picture of it, so the shape of the knot itself is the artist’s guess.',
      ),
    },
    {
      key: 'izskats:akmens',
      title: L('Akmens ciema vidū: bez iekaltiem rakstiem', 'The stone in the village: no engraved ornament'),
      where: L('Ciemā, sākuma ekrānā un kartītē', 'The village, the title screen and the card'),
      status: 'match',
      cite: L(
        'A. Grīnbergs. Zemgales reģiona senās kulta vietas. 2012. ISBN 978-9984-49-653-5.',
        'A. Grīnbergs. Zemgales reģiona senās kulta vietas (The Ancient Cult Sites of Zemgale Region). 2012. ISBN 978-9984-49-653-5.',
      ),
      url: GRINBERGS,
      note: L(
        'Zemgales kulta akmeņos ir dabiskas «velna pēdas» (pēdakmeņi) vai izdobtas bedrītes (bedrīšakmeņi), vai arī tie ir gludi. Iekaltu rakstu vai spirāļu grāmatā nav nevienam. Tāpēc akmens pārzīmēts: agrāk tajā bija spirāle, pīts raksts un iegrieztas līnijas, tagad tas ir neapstrādāts laukakmens, kartītē ar dažām bedrītēm. Zīmes, ko akmens rāda gada beigās, ir spēles izdomājums, tāpat kā pats ciema kopīgais akmens.',
        'The cult stones of Zemgale carry natural “Devil’s footprints”, or pecked cup hollows, or nothing at all. None in the book has engraved ornament or a spiral. So the stone was repainted: it used to carry a spiral, interlace and cut lines, and is now an unworked boulder, with a few cup hollows on the card. The marks the stone shows at the end of the year are the game’s own, as is a stone shared by a whole village.',
      ),
    },
    {
      key: 'izskats:sirpis',
      title: L('Sirpis', 'The sickle'),
      where: L('Laukā un kulē', 'The field and the bag'),
      status: 'partial',
      cite: L(
        'Madonas novadpētniecības un mākslas muzejs, MNM 1922 (19. gs. 2. puse); Aizkraukles vēstures un mākslas muzejs, AiVMM 4688 (19. gs. beigas); Dobeles novada muzejs, DNM pk 1437; Latvijas Nacionālais vēstures muzejs, CVVM 122359 (Jaunjelgavas–Ilūkstes zemkopības biedrības medaļa, 19. gs. 2. puse).',
        'Madona Museum of Local History and Art, MNM 1922 (2nd half of the 19th c.); Aizkraukle Museum of History and Art, AiVMM 4688 (late 19th c.); Dobele Museum, DNM pk 1437; National History Museum of Latvia, CVVM 122359 (medal of the Jaunjelgava–Ilūkste agricultural society, 2nd half of the 19th c.).',
      ),
      url: NMKK,
      note: L(
        'Muzeju sirpjiem ir plakans pusloka asmens un īss koka spals, tāpat kā spēlē. Medaļā sieviete tur sirpi vienā rokā un labības kūli otrā: sirpis tolaik bija pļaujas zīme. Vai Zemgalē 1860.–70. gados rudzus vēl pļāva ar sirpi vai jau ar izkapti, avotos neatradām.',
        'The museum sickles have a flat half-round blade on a short wooden handle, as in the game. On the medal a woman holds a sickle in one hand and a sheaf in the other: the sickle was the sign of the harvest. Whether rye in Zemgale in the 1860s–70s was still cut by sickle or already by scythe, we did not find.',
      ),
    },
    {
      key: 'izskats:pastalas',
      title: L('Pastalas un kāju auti', 'Pastalas and leg wraps'),
      where: L('Visi ciema ļaudis', 'Everyone in the village'),
      status: 'partial',
      cite: L(
        'Latvijas Nacionālais vēstures muzejs, CVVM 244205, 244212, 244216, 244265 (zīmējumi, 19. gs. beigas) un CVVM 244259 (akvarelis, 19. gs. beigas).',
        'National History Museum of Latvia, CVVM 244205, 244212, 244216, 244265 (drawings, late 19th c.) and CVVM 244259 (watercolour, late 19th c.).',
      ),
      url: NMKK,
      note: L(
        'Visos piecos attēlos zemniekiem kājās ir pastalas vai vīzes. Krišam agrāk bija gari zābaki; tādus vilka godos, ne darbā, tāpēc viņš pārzīmēts pastalās. Attēliem novads nav norādīts.',
        'In all five pictures the country people wear pastalas (one-piece leather shoes) or bast shoes. Krišs used to wear tall boots; those were for best, not for work, so he was repainted in pastalas. The pictures give no region.',
      ),
    },
    {
      key: 'izskats:sievietes',
      title: L('Sieviešu apģērbs: lakats, priekšauts, tumši brunči', 'Women’s dress: kerchief, apron, dark skirt'),
      where: L('Annas māte, Ilze un pļāvēja', 'Mother Anna, Ilze and the reaper'),
      status: 'partial',
      cite: L(
        'Latvijas Nacionālais vēstures muzejs, CVVM 244265 (J. Krēsliņš), CVVM 244216, CVVM 244212 (Ā. Alksnis), CVVM 244259; visi 19. gs. beigas.',
        'National History Museum of Latvia, CVVM 244265 (J. Krēsliņš), CVVM 244216, CVVM 244212 (Ā. Alksnis), CVVM 244259; all late 19th c.',
      ),
      url: NMKK,
      note: L(
        'Zīmējumos sievietēm ir galvas lakats vai balta galvassega, tumši vai gaiši zili vienkrāsaini brunči, priekšauts un pār pleciem balta villaine ar saktu. Pļāvējas brunči spēlē ir pelēki svītraini, un baltas villaines nav nevienai; to vēl salīdzināsim ar Zemgales tērpu aprakstu (V. Rozenberga u. c., «Latviešu tautas tērpi III», 2003), ko neesam atvēruši. Ilzes austā galvas lente ir spēles izvēle: zīmējumos jaunai sievietei zem lakata ir šaurs vainadziņš. Attēliem novads nav norādīts.',
        'In the drawings the women wear a kerchief or a white head-cover, a plain dark or light-blue skirt, an apron, and a white woollen shawl (villaine) pinned on the chest with a brooch. The reaper’s skirt in the game is grey-striped, and nobody wears a white villaine; that is still to be compared with the description of Zemgale dress (V. Rozenberga et al., Latviešu tautas tērpi III, 2003), which we have not opened. Ilze’s woven headband is the game’s choice: the drawings show a young woman with a narrow crown under her kerchief. The pictures give no region.',
      ),
    },
    {
      key: 'izskats:viriesi',
      title: L('Vīriešu apģērbs: krekls, garie svārki, josta', 'Men’s dress: shirt, long coat, sash'),
      where: L('Krišs un pļāvējs', 'Krišs and the reaper'),
      status: 'partial',
      cite: L(
        'Latvijas Nacionālais vēstures muzejs, CVVM 244205 (Ā. Alksnis, zīmējums, 19. gs. beigas); Suitu novads, «Alšvangas tautastērps: vīriešu apģērbs».',
        'National History Museum of Latvia, CVVM 244205 (Ā. Alksnis, drawing, late 19th c.); Suitu novads, “Dress of men” (the Alšvanga costume).',
      ),
      url: NMKK,
      note: L(
        'Zīmējumā vīrietim ir garie svārki ar sakrokotu muguru jostasvietā un pastalas; Alšvangas aprakstā svārkus aizdara ar āķiem un apjož. Kriša svārki ir vaļā un bez āķiem, un viņa sarkanā josta ir svētku krāsā. Apraksts ir no Kurzemes.',
        'The drawing shows a man in a long coat gathered at the back of the waist, and pastalas; in the Alšvanga description the coat is closed with hooks and belted. Krišs’s coat hangs open with no hooks, and his red sash is a feast-day colour. The description is from Courland.',
      ),
    },
    {
      key: 'izskats:annasLakats',
      title: L('Annas mātes tumši zaļais plecu lakats', 'Mother Anna’s dark green shawl'),
      where: L('Ciemā', 'The village'),
      status: 'confirm',
      cite: L(
        'Salīdzinājumam: Latvijas Nacionālais vēstures muzejs, CVVM 244265, CVVM 244216 (zīmējumi, 19. gs. beigas).',
        'For comparison: National History Museum of Latvia, CVVM 244265, CVVM 244216 (drawings, late 19th c.).',
      ),
      url: NMKK,
      note: L(
        'Zīmējumos vecākām sievietēm pār pleciem ir pussvārči vai balta villaine, nevis tumši zaļš lakats. Ko un kādās krāsās vecas sievietes nēsāja Zemgalē 1860.–70. gados, esam pajautājuši; līdz atbildei viņas lakats paliek, kāds ir.',
        'In the drawings older women wear a half-coat or a white villaine over the shoulders, not a dark green shawl. We have asked what old women wore in Zemgale in the 1860s–70s, and in what colours; until there is an answer her shawl stays as it is.',
      ),
    },
    {
      key: 'izskats:loguGaisma',
      title: L('Gaisma logos vakarā', 'The light in the windows at dusk'),
      where: L('Ciemā, kad satumst', 'The village at nightfall'),
      status: 'confirm',
      cite: null,
      url: null,
      note: L(
        'Logi vakarā spīd silti. Vai istabu tolaik apgaismoja skali, svece vai petrolejas lampa, vēl noskaidrojam; silta gaisma der visām trim, atšķiras tikai tas, kā tā mirgo.',
        'The windows glow warm in the evening. Whether a room was lit then by pine splints, a candle or a paraffin lamp we are still finding out; a warm light suits all three, and only the flicker differs.',
      ),
    },
    {
      key: 'izskats:parejais',
      title: L('Ciema izkārtojums, klēts, laipa, purva dēļi, kule, klaips un kūļi', 'The village layout, granary, footbridge, bog planks, bag, loaf and sheaves'),
      where: L('Visā nodaļā', 'Throughout the chapter'),
      status: 'unsourced',
      cite: null,
      url: null,
      note: L(
        'Šīm lietām Zemgales avotu vēl neesam atraduši. Nezinām, vai 1860.–70. gados Zemgales zemnieki dzīvoja ciemā ap laukumu vai viensētās; brīvdabas muzeja sētas, ko apskatījām, ir no Kurzemes un Vidzemes. Akmens krāvums laukumā, klaipa forma ar krustu un auduma kule ir mākslinieka minējums, un kūļu vārpas pie klēts vairāk līdzinās kviešiem vai miežiem nekā rudziem. Pirmās nodaļas attēli ir tapuši ar MI rīku palīdzību.',
        'For these we have not yet found a Zemgale source. We do not know whether Zemgale farmers in the 1860s–70s lived in a village round a square or on separate farmsteads; the open-air museum farms we looked at are from Courland and Vidzeme. The stone enclosure in the square, the shape of the loaf with its cross, and the cloth bag are the artist’s guess, and the ears of the sheaves by the granary look more like wheat or barley than rye. The pictures of chapter one were made with the help of AI tools.',
      ),
    },
  ];
}

export const LOOK_TEXT = {
  heading: L('Kā ciems izskatās: attēlu avoti', 'How the village looks: sources for the pictures'),
  intro: L(
    'Arī apģērbu, darbarīkus un akmeni esam salīdzinājuši ar avotiem: ar muzeju krājumu ierakstiem Nacionālā muzeju krājuma kopkatalogā (nmkk.lv), kur tos var atrast pēc inventāra numura, un ar grāmatu par Zemgales kulta akmeņiem. Kur attēls no avota atšķiras vai avota nav, tas ir pateikts.',
    'The clothes, the tools and the stone have been compared with sources too: with museum records in the joint catalogue of the national museum holdings (nmkk.lv), where they can be found by inventory number, and with a book on the cult stones of Zemgale. Where a picture differs from its source, or has none, it says so.',
  ),
  /** One line on the book's «Avoti» spread. */
  book: L(
    'Arī tas, kā ciems izskatās, ir salīdzināts ar muzeju krājumiem un grāmatām. Kas atbilst un kas vēl ne, ir avotu lapā.',
    'How the village looks has been compared with museum holdings and books too. What agrees and what does not yet is on the sources page.',
  ),
};
