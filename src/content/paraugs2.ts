/**
 * Chapter 2, «Veļu laiks» — the SAMPLE built for the VKKF application
 * (Dec 2026). Two scenes from the chapter plan, playable on their own from
 * the title screen: heating the rija (scene 2) and the feast of the dead
 * (scene 3). Not the chapter: no hub, no chores, no save.
 *
 * DRAFT TEXT. Written by Claude from the chapter plan so the scenes can be
 * played and judged. The plan wants chapter 2 in Valdis's own words, so every
 * line here is a placeholder to rewrite before the sample is shown as the
 * author's text (attachment PDF page 3 asks for «autora teksts, bez MI»).
 *
 * FOLKLORE. Every custom the scenes present as tradition rests on a Šmits
 * record checked on 4 Dec 2026 (VKKF plan tab, "Chapter 2 sources" and
 * "Zemgale records I found"). The numbers are in `rec` beside each line and
 * on the closing sources card. Story — Anna, the dead of this house, who said
 * what — is fiction. Rijnieks, the rooster's name, is the game's own and is
 * marked so on screen.
 *
 *   32546  Rundāle — in veļu laiks the first food goes to the household gods;
 *          «kūlēju jeb Rijas dievs» on or behind the rija oven; food left
 *          untouched means the god is angry
 *   25524  Jelgava — «Rijā mēdz uzturēties velns»; children won't go in alone
 *   32489  Kroņa-Vircava — don't talk loudly on autumn evenings, it disturbs
 *          the dead
 *   32512  Rusvurms 1861 — each of the dead called by name, then sent off and
 *          asked to guard the farm
 *   32509  Tetsch 1767 — food laid out, the father calls the dead with a
 *          burning splinter; sent off «not over the fields»
 *   32521  Einhorns 1649 — called by name with fire; whoever sees them dies
 *          within the year; sent off by the road, not over the rye
 *   32531  Šilings 1832, Tirza — a feast, the dead called by name, then driven
 *          out with brooms and sticks
 *   32530  «Wöchentliche Unterhaltungen» — table for the spirits in the
 *          priekšnams, rija or pirts; in the morning the housewife drives
 *          them off with a splinter (the morning send-off)
 *   32542  Vecumnieki — pies and porridge with meat for the dead on Mārtiņu
 *          vakars; «Ēdiet, dzeriet, Veļu mātes svētīti» (Veļu māte in Zemgale)
 *   32591  Biksere — Veļu māte, who waits at the cemetery gate
 *
 * LEFT OUT ON PURPOSE (mock jury round 2, 4 Dec 2026): spoons standing upright
 * in the bowls and candles (32517, a Latin Jesuit report from Latgale, 1598)
 * and bread and beer offered to the dead (32518, Latgale, 1606). Avoti says
 * those may only be shown as an old outsider's account, so the feast table
 * holds the Vecumnieki food (32542) instead.
 *
 * COMPOSITE. The rija scene stands on a Zemgale record (32546). The feast's
 * actions — calling with the splinter, sweeping out, by the road — come from
 * Kurzeme (32509, 32521), Vidzeme (32531) and unlocated descriptions (32512,
 * 32530), 17th–19th c. The sources card says so on screen.
 *
 * Where the feast is held is an open decision (VKKF plan, due 16 Dec): the
 * istaba, as in the chapter plan, or the rija on Mārtiņu vakars, as in the
 * Vecumnieki record (32542). This sample follows the chapter plan.
 */

import { L, type Loc } from '../core/i18n';

/** Shown on the title screen and at the top of the sample. */
export const paraugsUi = {
  link: L('2. nodaļa · paraugs', 'Chapter 2 · sample'),
  heading: L('«Veļu laiks» · paraugs', '“Time of the Dead” · sample'),
  intro: [
    L(
      'Šis ir paraugs no spēles otrās nodaļas «Veļu laiks», kas top 2027. gadā. Divas ainas: rijas kurināšana un veļu mielasts.',
      'This is a sample from the game’s second chapter, “Time of the Dead”, in the making for 2027. Two scenes: heating the threshing barn, and the feast of the dead.',
    ),
    L(
      'Attēli ir pagaidu skices, kas tapušas ar MI rīku. Nodaļas gleznas gleznos māksliniece Anda Viška.',
      'The pictures are temporary sketches made with an AI tool. The chapter’s paintings will be by the artist Anda Viška.',
    ),
  ],
  /** The content note from Production notes, shown before the feast. */
  contentNote: L(
    'Šajā ainā ģimene aicina mājās savus mirušos uz rudens mielastu, kā to darīja senāk. Tiek pieminēti miruši cilvēki, arī bērns. Ir īsa, klusa aina tumsā ar klusām skaņām. Nekas pēkšņi neizlec.',
    'In this scene a family welcomes the souls of its dead home for an autumn meal, as people did long ago. People who have died are remembered, including a child. There is a short, quiet scene in the dark with soft sounds. Nothing jumps out at you.',
  ),
  contentGo: L('Turpināt', 'Continue'),
  /** Marks a custom the game made up, wherever it appears. */
  ownMark: L('Spēles paša izdomājums, nav tautas paraža.', 'The game’s own invention, not a folk custom.'),
  /** Longer marks where the invention isn't obvious from the moment. */
  ownMarkTable: L(
    'Lietas pie vietām un sēdvietu mīkla ir spēles izdomājums, nav tautas paraža.',
    'The belongings at each place and the seating puzzle are the game’s own, not a folk custom.',
  ),
  ownMarkLoaf: L('Mirušo maize plauktā ir spēles izdomājums.', 'The loaf for the dead on the shelf is the game’s own invention.'),
  sourcesHeading: L('Uz ko balstās šīs ainas', 'What these scenes stand on'),
  sourcesNote: L(
    'Rijas aina balstās Zemgales pierakstā (Rundāle). Veļu mielasta darbības ir spēles kompozīcija no Kurzemes, Vidzemes un nelokalizētiem 17.–19. gadsimta aprakstiem. Spēles izdomājums: mirušo lietas pie vietām un sēdvietu mīkla, saplaisājusī krūze, uguns, kas aizķeras pēc ziedojuma, un maizes klaips plauktā. Salīdzināts ar P. Šmita «Latviešu tautas ticējumiem» (1940–41); ar oriģinālpierakstiem Folkloras krātuvē vēl nav salīdzināts, konsultācija plānota 2027. gadā.',
    'The barn scene stands on a Zemgale record (Rundāle). The feast’s actions are the game’s composite of 17th–19th-century descriptions from Courland, Vidzeme and unrecorded places. The game’s own inventions: the belongings at each place and the seating puzzle, the cracked mug, the fire catching after the offering, and the loaf on the shelf. Compared with P. Šmits, Latvian Folk Beliefs (1940–41); not yet compared with the original records at the Archives of Latvian Folklore, where a consultation is planned for 2027.',
  ),
  again: L('Vēlreiz no sākuma', 'Play again'),
  back: L('Uz sākumu', 'Back to the title'),
  heard: L('Dzirdēts', 'Heard'),
  heardClose: L('Pieskaries, lai aizvērtu', 'Touch to close'),
  ready: L('Jautāt Annas mātei', 'Ask Mother Anna'),
  /** The goal line, in Anna's words. */
  goal: {
    rija: L('«Krāsns kūp, kūlēji guļ. Dabū riju kurties.»', '“The oven smokes, the threshers sleep. Get the barn going.”'),
    bowl: L('«Pirmais kumoss nav tavs. Noliec to, kur pienākas.»', '“The first bite isn’t yours. Put it where it belongs.”'),
    table: L(
      '«Sešas vietas. Saliec, kurš kur sēž.» Izvēlies vārdu augšā, tad vietu.',
      '“Six places. Work out who sits where.” Pick a name at the top, then a place.',
    ),
    call: L('«Skals tev rokā. Sauc viņus.»', '“The splinter’s yours. Call them.”'),
    sweep: L('«Gaisma jau. Izslauki viņus. Pa ceļu.»', '“It’s light. Sweep them out. By the road.”'),
  },
};

/**
 * The belief cards. One line in a villager's voice, as the chapter plan asks;
 * the record and what it really says go on the sources card at the end.
 */
export interface Card {
  title: Loc;
  line: Loc;
  rec: string;
}

export const cards = {
  rijasDievs: {
    title: L('Rijas dievs', 'The barn god'),
    line: L(
      'Veļu laikā pirmo ēdienu nes mājas dieviem: zirgu dievam uz stalli, **Rijas dievam** uz rijas krāsns vai aiz tās.',
      'In the time of the dead the first food goes to the house gods: to the horse god in the stable, to the **barn god** on the rija oven or behind it.',
    ),
    rec: '32546',
  },
  saukt: {
    title: L('Veļu saukšana', 'Calling the dead'),
    line: L(
      'Saimnieks ar degošu **skalu** sauc mirušos pie galda, katru savā vārdā.',
      'The master of the house calls the dead to the table with a burning **splinter**, each by name.',
    ),
    rec: '32509, 32512, 32521',
  },
  izslaucit: {
    title: L('Veļu izvadīšana', 'Seeing the dead off'),
    line: L(
      'Kad veļi paēduši, viņus izslauka ar **slotu** un izvada pa ceļu, ne pāri laukiem.',
      'When the dead have eaten, they are swept out with a **broom** and seen off by the road, not over the fields.',
    ),
    rec: '32509, 32521, 32530, 32531',
  },
} satisfies Record<string, Card>;

/**
 * Every record the sample rests on, in the order the closing card lists them.
 * The card reads title, place and citation from `velulaiks.ts`, so the
 * sample, «Avoti» and the application all cite one list. 32518 (a Latin
 * Jesuit report from Latgale) is left out on purpose: 32531 from Tirza gives
 * the brooms in Latvian. 32542 gives the food on the table and Veļu māte in
 * Zemgale; 32530 the morning send-off.
 */
export const RECORDS = ['32546', '25524', '32489', '32542', '32509', '32512', '32521', '32530', '32531', '32591'] as const;

/* ------------------------------------------------------------------ */
/* Scene 2 — heating the rija                                         */
/* ------------------------------------------------------------------ */

export const rija = {
  open: [
    L(
      'Miķeļi pagājuši. Labība zem jumta, un rītā jākuļ. Rija ir auksta, krāsns kūp, un kūlēji vēl guļ uz pakulām.',
      'Michaelmas is past. The grain is under the roof, and tomorrow is threshing. The barn is cold, the oven smokes, and the threshers are still asleep on the tow.',
    ),
    L(
      'Annas māte ienāk ar bļodu un ar savu balsi pa priekšu. «Nu? Uguns neņem? Protams, ka neņem.»',
      'Mother Anna comes in with a bowl, her voice arriving first. “Well? Fire won’t take? Of course it won’t.”',
    ),
    L(
      '«Veļu laiks, {nameV}. Sēta tagad nav tikai mūsējā. Pirms kāds ēd, ēd tie, kam pienākas.»',
      '“It’s the time of the dead, {name}. The farm isn’t only ours now. Before anyone eats, those it belongs to eat.”',
    ),
    L(
      'Viņa iespiež tev rokās bļodu: putra ar gaļu, vēl silta. «Mana māte bija no Rundāles puses. Tur zināja, kur to likt. Paskaties apkārt.»',
      'She pushes the bowl into your hands: porridge with meat, still warm. “My mother was from Rundāle way. They knew where this goes. Look around.”',
    ),
  ],
  /** Hotspot labels. */
  spot: {
    oven: L('Rijas krāsns', 'The barn oven'),
    rooster: L('Gailis', 'The rooster'),
    door: L('Durvis', 'The door'),
    pot: L('Katls', 'The pot'),
    flail: L('Spriguļi', 'The flail'),
    sheaves: L('Kūļi uz ārdiem', 'Sheaves on the poles'),
  },
  look: {
    sheaves: L('Kūļi karājas virs galvas un gaida siltumu. Bez tā tie nekalst, un neizžuvušus nevar nokult.', 'The sheaves hang overhead, waiting for heat. Without it they won’t dry, and wet sheaves won’t thresh.'),
    flail: L('«Neaiztiec. Spriguļi ir rītdienai.»', '“Leave that. The flail is for tomorrow.”'),
    pot: L('«Tur vairs nekā nav. Viss, kas bija, ir tev rokās.»', '“There’s nothing left in there. All there was is in your hands.”'),
    door: L('Ārā migla. «Aizver. Ne jau tās dēļ, ka salst.»', 'Mist outside. “Shut it. And not because of the cold.”'),
    ovenEmpty: L('Krāsns kūp un nedeg. Akmeņi auksti kā ūdens.', 'The oven smokes and won’t burn. The stones are cold as water.'),
  },
  /** The bowl taken to the wrong place. Funny, no penalty. */
  wrong: {
    door: L('«Tev, laikam, liekas, ka viņi paši atnāks pakaļ? Vēl nav laiks.»', '“You think they’ll come and fetch it? It’s not time yet.”'),
    pot: L('«Atpakaļ katlā? Gudri. Tad jau labāk uzreiz pats apēd. Ne!»', '“Back in the pot? Clever. Might as well eat it yourself. Don’t!”'),
    rooster: L('Gailis paskatās uz bļodu ar lielu interesi. «Viņš nav nekāds dievs. Viņš tā tikai domā.»', 'The rooster looks at the bowl with great interest. “He’s no god. He only thinks he is.”'),
    flail: L('«Spriguļiem neko nevajag. Spriguļiem vajag rokas.»', '“The flail wants nothing. The flail wants hands.”'),
    sheaves: L('«Kūļiem neko. Paskaties zemāk. Kur silts.»', '“Not the sheaves. Look lower. Where it’s warm.”'),
  },
  /** Two wrong tries and she says it. */
  helpAfterTwo: L('«Uz krāsns, bērns. Vai aiz tās. Kur gan citur rijā kāds varētu dzīvot?»', '“On the oven, child. Or behind it. Where else in a barn would anyone live?”'),
  /** The bowl goes behind the oven. */
  offer: [
    L(
      'Tu noliec bļodu aiz krāsns, kur akmeņi saiet ar sienu. Tumsā tā gandrīz pazūd.',
      'You set the bowl behind the oven, where the stones meet the wall. In the dark it almost disappears.',
    ),
    L(
      'Annas māte nogaida, tad pamāj. «Rijas dievam. Kūlēju dievam, mana māte teica. Pirmais kumoss ir viņa, ne tavs un ne mans.»',
      'Old Anna waits, then nods. “For the barn god. The threshers’ god, my mother said. The first bite is his, not yours and not mine.”',
    ),
    L(
      'Krāsnī kaut kas nokrakšķ. Uguns aizķeras un sāk vilkt, it kā kāds būtu atvēris durvis otrā galā.',
      'Something cracks inside the oven. The fire catches and starts to draw, as if someone had opened a door at the far end.',
    ),
  ],
  /** Rijnieks: naming the rooster. Game's own, marked on screen. */
  rooster: {
    ask: L('Gailis stāv uz sliekšņa un raugās uz tevi ar vienu aci.', 'The rooster stands on the threshold and looks at you with one eye.'),
    name: L('Nosaukt viņu par Rijnieku', 'Name him Rijnieks'),
    leave: L('Likt viņu mierā', 'Leave him be'),
    named: [
      L('«Rijniek,» tu saki. Gailis izslej kaklu, it kā būtu to vien gaidījis.', '“Rijnieks,” you say. The rooster stretches his neck as if he had been waiting for nothing else.'),
      L('Viņš ieskrien rijā un sāk dziedāt tik skaļi, ka uz pakulām kāds ievaidas.', 'He runs into the barn and starts crowing so loudly that someone on the tow groans.'),
      L('«Nu, vārds viņam ir,» saka Annas māte. «Bet bļoda joprojām tev rokās. Ar gaili vien dievu nepabarosi.»', '“Well, he’s got a name,” says Old Anna. “But the bowl is still in your hands. You can’t feed a god with a rooster.”'),
    ],
    again: L('«Rijnieks dzied. Rijnieks vienmēr dzied. Bļoda, {nameV}.»', '“Rijnieks crows. Rijnieks always crows. The bowl, {name}.”'),
  },
  /** The farmhand wakes. */
  farmhand: [
    L(
      'No pakulām izrāpjas kalps Ansis, mati salmos. «Kas te par troksni? Kas tas par gaili?»',
      'Ansis the farmhand crawls out of the tow, hair full of straw. “What’s the noise? Whose is that rooster?”',
    ),
    L(
      'Viņš pieliek malku un pūš, līdz krāsns sāk dūkt. «Vakar Kalēju puikas negribēja viens rijā nākt. Saka, te velns dzīvo.»',
      'He feeds the fire and blows until the oven hums. “Yesterday the Kalēji boys wouldn’t come into the barn alone. They say the Devil lives here.”',
    ),
    L(
      '«Dzīvo arī,» saka Annas māte, nemaz neapgriezusies. «Bet ne šonakt. Šonakt te ir citi saimnieki.»',
      '“So he does,” says Old Anna, without turning round. “But not tonight. Tonight there are other masters here.”',
    ),
    L(
      'Ansis pasmaida pie uguns. «Lienei pie Kalējiem teicu, ka Mārtiņos atnākšu ar budēļiem. Viņa teica, lai nāku bez velna.»',
      'Ansis grins at the fire. “I told Liene at the Kalēji place I’d come round with the maskers at Mārtiņi. She said to come without the Devil.”',
    ),
    L('«Gudra meita,» saka Annas māte. «Nedomāju, ka tev izdosies.»', '“Clever girl,” says Old Anna. “I doubt you’ll manage it.”'),
  ],
  /** Next morning. 32546: untouched food means the god is angry. */
  morning: [
    L(
      'Nākamajā rītā tu paskaties aiz krāsns. Bļoda ir tukša, nolaizīta tīra.',
      'The next morning you look behind the oven. The bowl is empty, licked clean.',
    ),
    L(
      '«Redzi,» saka Annas māte. «Ja būtu palikusi pilna, tad dieviņš dusmotos. Kas apēda, to es neprasīšu. Bet kūlēji cēlās.»',
      '“See,” says Old Anna. “If it had stayed full, the god would be angry. Who ate it, I won’t ask. But the threshers got up.”',
    ),
    L(
      '«Tagad nāc. Vakarā tev nesīs malku, un man jāklāj galds. Sešām vietām.»',
      '“Now come. Tonight you’re hauling wood, and I have a table to lay. For six.”',
    ),
  ],
};

/* ------------------------------------------------------------------ */
/* Scene 3 — the feast of the dead                                    */
/* ------------------------------------------------------------------ */

/** The dead of this house, and the thing that marks each place. */
export type Guest = 'mikelis' | 'trine' | 'lote' | 'jekabs' | 'lize';
export type Place = Guest | 'mug';

export const guests: Record<Guest, { name: Loc; object: Loc }> = {
  mikelis: { name: L('Miķelis', 'Miķelis'), object: L('Māla pīpe', 'A clay pipe') },
  trine: { name: L('Trīne', 'Trīne'), object: L('Vārpstiņa ar dziju', 'A spindle with yarn') },
  lote: { name: L('Lote', 'Lote'), object: L('Maza karotīte', 'A little spoon') },
  jekabs: { name: L('Jēkabs', 'Jēkabs'), object: L('Misiņa poga', 'A brass button') },
  lize: { name: L('Līze', 'Līze'), object: L('Sarkana lente', 'A red ribbon') },
};

export const mugLabel = L('Saplaisājusi krūze', 'A cracked mug');

export const feast = {
  /** Hauling wood: the gossip that becomes the clues. */
  wood: [
    L(
      'Vakarā tu nes malku. Sievas pie akas runā klusi, kā veļu laikā pienākas.',
      'In the evening you haul wood. The women at the well talk quietly, as is proper in the time of the dead.',
    ),
  ],
  /**
   * The clues, two per guest: one plain, one oblique. Shown as they are heard
   * and kept in «Dzirdēts». The child's place is never the hardest one.
   */
  clues: [
    { who: 'mikelis', line: L('«Vecais Miķelis kūpēja kā rija. Bites no viņa bēga.»', '“Old Miķelis smoked like a barn. The bees ran from him.”') },
    { who: 'trine', line: L('«Kalēju Trīne vērpa pat bērēs. Pirksti viņai nekad nestāvēja mierā.»', '“Trīne from the Kalēji place spun even at funerals. Her fingers never kept still.”') },
    { who: 'lote', line: L('«Mazā Lote ēda tikai no savas karotītes. Ar citu ne kumosa, kaut raudi.»', '“Little Lote would only eat from her own spoon. Not a bite with any other, cry as you like.”') },
    { who: 'jekabs', line: L('«Jēkabu paņēma zaldātos. Mājās pārnāca vēstule un viena poga.»', '“Jēkabs was taken for a soldier. A letter came home, and one button.”') },
    { who: 'lize', line: L('«Līze nomira pavasarī. Nedēļu pirms kāzām.»', '“Līze died in the spring. A week before her wedding.”') },
    { who: 'mikelis', line: L('«Kad Miķeli aizveda, istaba pirmo reizi trīsdesmit gados smaržoja pēc maizes.»', '“When they carried Miķelis out, the room smelled of bread for the first time in thirty years.”') },
    { who: 'lote', line: L('«Lote dziedāja zosīm. Zosis viņai atbildēja, tas tiesa.»', '“Lote used to sing to the geese. And the geese sang back, that’s the truth.”') },
    { who: 'lize', line: L('«Pūra lāde stāvēja gatava, un vainaga vietā jau bija piešūta lente.»', '“The dowry chest stood ready, and the ribbon was already sewn on.”') },
    { who: 'jekabs', line: L('«Viņa māte vēl tagad spodrina to, ko atsūtīja. Svētdienās.»', '“His mother still polishes what they sent. On Sundays.”') },
    { who: 'trine', line: L('«Krišam un Ilzei zeķes vēl tagad no vecmāmiņas dzijas.»', '“Krišs and Ilze still wear socks from their grandmother’s yarn.”') },
  ] as ReadonlyArray<{ who: Guest; line: Loc }>,
  arrive: [
    L(
      'Istabā ir tumšs. Uz galda pīrāgi, biezputra ar gaļu un sešas bļodas.',
      'The room is dark. On the table, pies, porridge with meat and six bowls.',
    ),
    L(
      'Annas māte runā pusbalsī. Rudens vakaros skaļi nerunā, tas traucē tos, kas nāk. «Sešas vietas, {nameV}. Pie katras kaut kas no viņiem.»',
      'Old Anna speaks under her breath. On autumn evenings you don’t talk loudly; it disturbs the ones who are coming. “Six places, {name}. At each one, something of theirs.”',
    ),
    L(
      '«Es zinu, kurš kur sēž. Bet gribu redzēt, vai tu pie akas klausījies, vai tikai nesi malku.»',
      '“I know who sits where. But I want to see whether you listened at the well, or only carried wood.”',
    ),
  ],
  /** Tapping a place with no name picked. */
  placeLook: L('{}. Kurš te sēdēs?', '{}. Who sits here?'),
  mugLook: L('«To neaiztiec. Tā ir mana darīšana.»', '“Leave that one. That’s my business.”'),
  /** Asking Anna with names still missing. */
  notAll: L('«Vēl ne visi sasēdināti. Pieci vārdi, piecas vietas.»', '“Not everyone’s seated yet. Five names, five places.”'),
  /** At least three right, never which. */
  most: L('«Vairums sēž, kur vajag. Kuri, to es neteikšu. Paskaties vēlreiz.»', '“Most of them are where they should be. Which ones, I won’t say. Look again.”'),
  /** Fewer than three. Funny, no penalty. */
  few: [
    L('«Miķelis ar lenti? Viņš apgrieztos kapā, ja vien tur būtu.»', '“Miķelis with a ribbon? He’d turn in his grave, if he were in it tonight.”'),
    L('«Nē, nē. Tā viņi visu nakti mainīsies vietām kā kāzās.»', '“No, no. They’ll be swapping seats all night like at a wedding.”'),
  ],
  /** After two tries she fixes one place herself. */
  fixOne: L('«Nu labi. Šo es pasaku.» Viņa pārliek vienu vārdu.', '“All right. This one I’ll tell you.” She moves one name.'),
  solved: [
    L('Annas māte paskatās uz galdu ilgi. «Tā. Visi savās vietās.»', 'Old Anna looks at the table for a long time. “There. Everyone in their place.”'),
  ],
  /** The cracked mug: no clue anywhere. She fills it herself, last. */
  mug: [
    L(
      'Tad viņa paņem saplaisājušo krūzi, ielej tajā alu un noliek pēdējā vietā. Kam, viņa nesaka.',
      'Then she takes the cracked mug, pours beer into it and sets it at the last place. Whose it is, she doesn’t say.',
    ),
    L(
      'Skalu viņa pasniedz tev. Viņas roka trīc, un viņa to izliekas nemanām.',
      'She hands the splinter to you. Her hand is shaking, and she pretends not to notice.',
    ),
  ],
  /** Calling them in, one by one: tap each place with the splinter. */
  callIntro: L(
    '«Ej gar galdu un sauc katru vārdā. Ar uguni, lai atrod ceļu.»',
    '“Go along the table and call each by name. With the fire, so they find the way.”',
  ),
  call: L('«{}, nāc mājās. Galds klāts.»', '“{}, come home. The table is laid.”'),
  callMug: L('Pie pēdējās vietas Annas māte pasaka vārdu pati, tik klusi, ka tu to nesadzirdi.', 'At the last place Old Anna says the name herself, so quietly that you don’t catch it.'),
  /** The dark. About ten seconds, captions on. */
  dark: {
    before: L('Annas māte nopūš skalu. «Tagad neskaties. Vienkārši esi.»', 'Old Anna blows out the splinter. “Now don’t look. Just be here.”'),
    captions: [
      L('[karotes pieskaras bļodām]', '[spoons touch the bowls]'),
      L('[sols nočīkst]', '[a bench creaks]'),
      L('[pazīstams klepus]', '[a familiar cough]'),
      L('[Annas mātes roka uz tava pleca]', '[Old Anna’s hand on your shoulder]'),
    ],
    /** Any input during the dark. */
    peek: L(
      'Tu pagriez galvu, un viņas plauksta aizsedz tev acis. «Kas viņus ierauga, tas gada laikā mirst. Tā vecie teica. Mana vecmāmiņa daudz ko teica.»',
      'You turn your head, and her palm covers your eyes. “Whoever sees them dies within the year. That’s what the old folk said. My own gran said a lot of things.”',
    ),
  },
  after: [
    L('Kad skals atkal deg, bļodas ir tādas pašas kā bija. Vai gandrīz.', 'When the splinter burns again, the bowls look as they did. Or nearly.'),
    L('Annas māte kādu brīdi neko nesaka. Tad, klusi: «Reiz tu sauksi manējo.»', 'Old Anna says nothing for a while. Then, quietly: “One day you’ll call mine.”'),
  ],
  answer: {
    notYet: L('Vēl ilgi ne.', 'Not for a long time.'),
    quiet: L('Neko neteikt.', 'Say nothing.'),
  },
  answerReply: L('«Varbūt. Katrā ziņā tu zināsi, kā.»', '“Maybe. Either way, you’ll know how.”'),
  quietReply: L('Viņa pamāj, it kā tu būtu kaut ko pateicis.', 'She nods, as if you had said something.'),
  /** Dawn: sweeping them out. 32509/32521: by the road, not over the fields. */
  dawn: [
    L('Pirms gaismas Annas māte iespiež tev rokā slotu. «Tagad izvadi viņus. Lūdz, lai sargā sētu, kamēr nāks nākamais rudens.»', 'Before dawn Old Anna puts a broom in your hand. “Now see them off. Ask them to guard the farm until next autumn.”'),
  ],
  sweepAsk: L('Kurp slaucīt?', 'Which way do you sweep?'),
  sweepRoad: L('Pa durvīm, uz ceļa pusi', 'Out the door, towards the road'),
  sweepFields: L('Pa sānu durvīm, pāri laukiem — tā tuvāk', 'Out the side door, over the fields — it’s closer'),
  sweepWrong: L(
    '«Ne pāri laukiem! Lai viņi rudzus nesamin. Pa ceļu, kā cilvēki.»',
    '“Not over the fields! They’d trample the rye. By the road, like decent people.”',
  ),
  swept: [
    L(
      'Tu slauki no galda līdz slieksnim un tālāk, līdz ceļam. «Ejiet ar Dievu. Sargājiet sētu,» saka Annas māte.',
      'You sweep from the table to the threshold and on, to the road. “Go with God. Guard the farm,” says Old Anna.',
    ),
    L(
      '«Veļu māte gaida pie kapsētas vārtiem. Viņai atslēgas. Mēs savējos aizvedām līdz ceļam, tālāk viņa.»',
      '“Veļu māte waits at the cemetery gate. She has the keys. We took ours as far as the road; from there, it’s her.”',
    ),
    L(
      'Uz plaukta paliek maizes klaips. Mirušo maize. To šodien neviens neaizskars.',
      'A loaf stays on the shelf. The loaf for the dead. Nobody will touch it today.',
    ),
  ],
  end: L(
    'Te paraugs beidzas. Nodaļā vēl būs Miķeļi ar deju pie Kalējiem un Mārtiņi, kad pie durvīm nāk budēļi un viens no viņiem nav tas, par ko izliekas.',
    'The sample ends here. The chapter will also have Michaelmas with the dance at the Kalēji farm, and Mārtiņi, when the maskers come to the door and one of them isn’t what he seems.',
  ),
};
