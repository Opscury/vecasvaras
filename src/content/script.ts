/**
 * Every player-facing line in the game, in both languages.
 *
 * Scenes never contain literal text. If you want to rewrite the game's voice,
 * or hand the Latvian to a proofreader, this is the only file that matters
 * (with `elder.ts` and `ticejumi.ts` beside it).
 *
 * THE RIDDLES are all traditional, and quoted (checked Sept 2026, the frost
 * one Oct 2026 — sources in FOLKLORE.md and src/content/sources.ts, tested by
 * lore.test.ts):
 *   velns.riddle          — the wind: I. Kalniņa, «Latviešu tautas mīklas –
 *                           lieliem un maziem» (Avots, 2015)
 *   velns.riddleFrost     — the frost, which builds a bridge without hands or
 *                           feet: «Latviešu bērnu folklora», no. 11
 *   velns.riddle2         — sweeter than honey: asked by the Devil himself in
 *                           Šmits, «Latviešu pasakas un teikas» X, «Velna
 *                           uzdotās mīklas» 2 (Valmiera district)
 *   velns.askBack.riddle  — the cock: «Latviešu bērnu folklora»
 * The earlier "faster than the wind — a thought" and "what sings, and the
 * night is over" were not traditional and are gone.
 * `velns.opening` is the pool he draws his first riddle from, at the bottom
 * of this file — add one there and the scene, «Avoti» and the test pick it up.
 *
 * Lines added in the September "fun pass" are marked NEW in a comment and have
 * not been through a proofreader yet.
 */

import { L, type Loc } from '../core/i18n';

export const ui = {
  langSwitch: L('EN', 'LV'),
  begin: L('Sākt', 'Begin'),
  resume: L('Turpināt', 'Continue'),
  restart: L('Sākt no jauna', 'Start over'),
  subtitle: L('Latviešu folkloras spēle', 'A game of Latvian folklore'),
  /** The button that moves the narration on. */
  next: L('Tālāk', 'Next'),
  // Heading of the page that shows everything said so far (⟲ / H).
  history: L('Teiktais', 'Said so far'),
  loading: L('Ielādē', 'Loading'),
  loadFailed: L('Neizdevās ielādēt zīmējumus.', 'Some of the pictures did not load.'),
  retry: L('Mēģināt vēlreiz', 'Try again'),
  /** The small link in the corner of the title screen. */
  sources: L('Avoti', 'Sources'),
  /** Under the subtitle: which chapter this is and how long it takes. */
  chapter: L('1. nodaļa · Rudzu laiks · 10–15 minūtes', 'Chapter 1 · Rudzu laiks, the rye harvest · 10–15 minutes'),
  /** The link to the page that says what the game is and who makes it. */
  about: L('Par spēli', 'About'),
  /**
   * What chapter one is, in the same words wherever it is said: here, on
   * /par/ and in «Avoti». Change one, change all three.
   */
  proto: L(
    'Prototips, tapis ar MI rīku palīdzību. Folklora citēta no pierakstiem.',
    'A prototype, made with the help of AI tools. The folklore is quoted from records.',
  ),
};

/**
 * Marks a line as the game's own invention at the moment it is played, not
 * only at the back of the book. For the three places where the story makes
 * something up that a player could take for tradition.
 */
const OWN_TAG = L('(Spēles izdomājums · sk. Avotus)', '(The game’s own · see Sources)');
const own = (line: Loc): Loc => ({ lv: `${line.lv}\n${OWN_TAG.lv}`, en: `${line.en}\n${OWN_TAG.en}` });

/** NEW — the beliefs page and the note that a new one was found. */
export const loreUi = {
  heading: L('Ticējumi', 'Beliefs'),
  found: L('{} no {}', '{} of {}'),
  toast: L('Jauns ticējums', 'A new belief'),
  locked: L('Vēl nav atrasts.', 'Not found yet.'),
  source: L('Pēc P. Šmita «Latviešu tautas ticējumiem», Nr. {}', 'After P. Šmits, Latvian Folk Beliefs, no. {}'),
  /** The same, citing more than one record: «nos.» as the cards before each spirit have it. */
  sources: L('Pēc P. Šmita «Latviešu tautas ticējumiem», Nr. {}', 'After P. Šmits, Latvian Folk Beliefs, nos. {}'),
  /** For a legend rather than a belief: volume and tale. */
  sourceTale: L('Pēc P. Šmita «Latviešu pasakām un teikām», {}', 'After P. Šmits, Latvian Tales and Legends, {}'),
  close: L('Pieskaries ārpus grāmatas, lai aizvērtu', 'Touch outside the book to close'),
  /** Under the heading on the book's first page. */
  epigraph: L(
    'Ko vecie zināja, pierakstīts tā, kā tu to atradi.',
    'What the old people knew, written down as you came across it.',
  ),
  unfound: L('Vēl nav atrasts', 'Not yet found'),
};

/** The settings page. */
export const settingsUi = {
  heading: L('Iestatījumi', 'Settings'),
  textSize: L('Teksta lielums', 'Text size'),
  sizes: { small: L('Mazs', 'Small'), normal: L('Vidējs', 'Medium'), large: L('Liels', 'Large') },
  textSpeed: L('Teksta ātrums', 'Text speed'),
  speeds: {
    slow: L('Lēni', 'Slow'),
    normal: L('Vidēji', 'Normal'),
    fast: L('Ātri', 'Fast'),
    instant: L('Uzreiz', 'Instant'),
  },
  volume: L('Skaļums', 'Volume'),
  /** Shown in the chosen size and at the chosen speed, so the choice can be judged. */
  sample: L(
    '«Rudzi stāv gatavi. Rudzi negaida. Es ietu pati, bet ceļi vairs neiet.»',
    '“The rye is standing ready. Rye doesn’t wait. I’d go myself, but my knees have stopped going.”',
  ),
  sizeNote: L('Jaunais izmērs būs redzams nākamajā vietā, kur ieiesi.', 'The new size applies from the next place you go.'),
  close: L('Pieskaries ārpusē, lai aizvērtu', 'Touch outside to close'),
};

/**
 * The map: the valley as the village knows it, and the reason for every place
 * it cannot get to. Drawn from `core/atlas.ts`.
 *
 * The notes matter more than the names. A place the player cannot reach yet is
 * only interesting if the map says what is in the way — a bridge that is not
 * there, a road the stream took — because that turns a locked door into the
 * next thing to do.
 */
export const mapUi = {
  heading: L('Kas zināms', 'What is known'),
  north: L('Z', 'N'),
  open: L('Karte', 'Map'),
  close: L('Pieskaries, lai aizvērtu', 'Touch to close'),
  /** Said under the panel when a way that was shut has opened. */
  newWay: L('Kartē atvēries ceļš', 'A way has opened on the map'),

  village: L('Ciems', 'The village'),
  field: L('Rudzu lauks', 'The rye field'),
  bog: L('Purvs', 'The bog'),
  bogShut: L('Tukšām rokām neiet', 'Not to be walked empty-handed'),
  fieldDone: L('Nopļauts', 'Harvested'),
  bogDone: L('Šķērsots', 'Crossed'),
  bridge: L('Jaunais tilts', 'The new bridge'),
  beyond: L('Aiz purva', 'Beyond the bog'),
  beyondShut: L('Nav pārejas', 'No crossing'),
  beyondOpen: L('Tur neviens nav gājis', 'Nobody has walked there'),
  mill: L('Mūra dzirnavas', 'The stone mill'),
  millShut: L('Ceļu aiznesa strauts', 'The stream took the road'),

  /** Said along the foot of the sheet when a place is touched. */
  hint: L('Pieskaries vietai kartē.', 'Touch a place on the map.'),
  go: L('Pieskaries vēlreiz, lai ietu.', 'Touch again to go.'),
  lines: {
    village: L('Mājas. Te tu esi.', 'Home. This is where you are.'),
    field: L(
      'Rudzu lauks. Vectēvs to pļāva, un viņa tēvs pirms viņa.',
      'The rye field. Your grandfather cut it, and his father before him.',
    ),
    bog: L(
      'Purvā naktīs deg ugunis. Vecie teica: neej tām pakaļ.',
      'Lights burn on the bog at night. The old people said: do not follow them.',
    ),
    beyondShut: L(
      'Kamēr tilts stāvēja, pa šo ceļu brauca uz tirgu. Tagad pa to neiet neviens.',
      'While the bridge stood, this was the road to market. Now nobody takes it.',
    ),
    beyondOpen: L(
      'Aiz tilta sākas zeme, kurā neviens no ciema nav bijis. Kas tur ir, vēl nezina neviens.',
      'Past the bridge is country nobody from the village has been to. Nobody knows yet what is out there.',
    ),
    mill: L(
      'Dzirnavnieku neviens nav redzējis kopš pavasara. Saka, ka strauts viņu aiznesa reizē ar ceļu.',
      'Nobody has seen the miller since spring. They say the stream took him along with the road.',
    ),
  },
};

/**
 * The opening. Three short lines, and they are Annas māte's, shouted over the
 * fence: the rye will not wait, her knees will not go, and the field gets its
 * share because it always has.
 *
 * It used to be unattributed narration about what the old people knew and
 * what your father stopped doing. Same share, but nobody was saying it — and
 * the share is what the whole of the loaf logic rests on, so it is better off
 * in the mouth of the woman who will be checking.
 */
export const intro = {
  lines: [
    L(
      '«Nu beidzot!» Annas māte sauc pār sētu tādā balsī, it kā tu būtu {kavējies|kavējusies} trīs dienas. «Rudzi stāv gatavi. Rudzi negaida.»',
      '“There you are!” Mother Anna shouts over the fence, in a voice that says you are three days late. “The rye is standing ready. Rye doesn’t wait.”',
    ),
    L(
      '«Es ietu pati, bet ceļi vairs neiet. Neklausa mani vairs.»',
      '“I’d go myself, but my knees have stopped going. They don’t take orders from me any more.”',
    ),
    L(
      '«Un vēl viena lieta. Tavs vectēvs vienmēr atstāja laukam savu daļu. Tā arī tu darīsi. Es skatīšos.»',
      '“And one more thing. Your grandfather always left the field its share. So will you. I’ll be watching.”',
    ),
  ],
};

export const village = {
  /**
   * The two things the village has more or less of, shown in the corner.
   */
  /** The one standing number the village keeps: what there is to eat. */
  measures: {
    grain: L('Maize', 'Bread'),
  },
  stone: {
    label: L('Akmens', 'The stone'),
    lines: [
      L(
        // A plain stone: the cult stones of Zemgale carry footprints or cup
        // hollows or nothing, never ornament (Grīnbergs 2012; izskats.ts). The
        // painting lost its carved pattern to match, and this line its «iekalts».
        'Pelēks, ķērpjiem apaudzis akmens ciema vidū, vecāks par visām mājām ap to. Neviens vairs neatceras, kas to te nolicis.',
        'A grey stone in the middle of the village, grown over with lichen, older than every house around it. Nobody remembers any more who set it here.',
      ),
      // Šmits 19325: the house spirit may dwell «pašu laukā kādā akmenī»;
      // 19340: the first bite of baked bread is his.
      // The spirit in a stone and his first bite are recorded; a stone in the
      // middle of the village is ours, and the line says so.
      own(
        L(
          'Vecie saka, ka tajā mīt mājas kungs un pirmais kumoss no katras maizes pienākas viņam. To dod, ne brīdi nedomājot.',
          'The old people say the house spirit lives in it, and the first bite of every loaf is his. People give it without a second thought.',
        ),
      ),
    ],
    // NEW — after the crumb.
    crumbThere: L(
      'Akmens pakājē guļ tava drupača. Putni to vēl nav aizkampuši.',
      'At the foot of the stone lies your crumb. The birds have not had it yet.',
    ),
  },
  /** NEW — the first bite, which the stone text has always described and nobody could do. */
  crumb: {
    give: [
      L(
        'Tu atlauz no klaipa pirmo kumosu un noliec to akmens pakājē mājas kungam, kā to dara visi, nedomājot.',
        'You break the first bite off the loaf and set it at the foot of the stone for the house spirit, the way everyone does without thinking.',
      ),
      L('Tu šoreiz par to padomāji.', 'This time you thought about it.'),
    ],
    already: L('Pirmais kumoss jau ir akmenim.', 'The stone already has the first crumb.'),
  },
  granarySlot: {
    label: L('Pamati', 'The foundation'),
    empty: L(
      'Klēts pamati, sūnām apauguši. Klēts te nav stāvējusi tavā mūžā.',
      'A granary foundation, grown over with moss. No granary has stood here in your lifetime.',
    ),
    poor: L(
      'Uz vecajiem pamatiem — lāpīta būda. Graudi tajā ir, bet apcirkņi pustukši.',
      'A patched shed on the old foundation. There is grain in it, but the bins are half empty.',
    ),
    good: L(
      'Klēts stāv uz saviem pamatiem, jumts jauns, apcirkņi pilni. Iekšā smaržo pēc rudziem.',
      'The granary stands on its foundation, new-roofed, its grain bins full. Inside it smells of rye.',
    ),
    // NEW
    take: L(
      'Klēts stāv uz saviem pamatiem. Aiz sijas glabājas divvārpa.',
      'The granary stands on its own foundation. The double ear is kept behind the beam.',
    ),
  },
  bridgeSlot: {
    label: L('Pāreja', 'The crossing'),
    empty: L(
      'Strauts un tiltiņa atliekas: divi baļķi, pārējo aiznesa ūdens. Tālāk par šo neviens neiet.',
      'The stream, and what is left of a bridge: two beams, the rest washed away. Nobody goes further than this.',
    ),
    poor: L(
      'Divi baļķi, pār tiem pāris dēļu. Tikt otrā pusē var, ja iet uzmanīgi un pa vienam.',
      'Two logs and a few planks across them. You can get over, carefully, one at a time.',
    ),
    good: L(
      'Akmens un ozola tilts, pa kuru var vest ratus. Otrā pusē sākas zeme, kurā neviens no ciema nav bijis.',
      'A bridge of stone and oak, wide enough for a cart. On the far side begins country nobody from the village has seen.',
    ),
  },
  pathField: {
    label: L('Ceļš uz lauku', 'The path to the field'),
    ready: L(
      'Ceļš uz rudzu lauku. Rudzi stāv gatavi jau trešo dienu, un neviens tos nav aizticis.',
      'The path to the rye field. The rye has stood ready three days now, and nobody has touched it.',
    ),
    // NEW — the field can be walked back out to now.
    done: L('Ceļš uz nopļauto lauku.', 'The path to the cut field.'),
  },
  pathBog: {
    label: L('Ceļš uz purvu', 'The path to the bog'),
    locked: L(
      'Ceļš uz purvu. Uz turieni tukšām rokām neiet, un tavas rokas ir tukšas.',
      'The path to the bog. You do not go that way empty-handed, and your hands are empty.',
    ),
    ready: L(
      'Ceļš uz purvu. Tev kulē ir rudzu maize, un pār purvu nav pārejas.',
      'The path to the bog. There is rye bread in your bag, and there is no crossing over the bog.',
    ),
    done: L(
      'Purva ceļš. Tur vairs nav nekā, kas tevi gaidītu.',
      'The bog road. There is nothing waiting out there for you any more.',
    ),
    // NEW
    gone: L(
      'Purva ceļš. Ciņš ir tukšs, vismaz šogad.',
      'The bog road. The hummock is empty, this year at least.',
    ),
  },
  /** NEW — the cat's doorstep, once the cat is not on it. */
  doorstep: {
    label: L('Slieksnis', 'The doorstep'),
    empty: L('Tukšs slieksnis. Kaķis te vairs nesēž.', 'An empty doorstep. The cat does not sit here any more.'),
    asleep: L(
      'Kaķis guļ uz sliekšņa, saritinājies. Pa miegam tas parausta ausi.',
      'The cat is asleep on the doorstep, curled up. In its sleep it twitches an ear.',
    ),
  },
  /**
   * NEW — something from the bag used on something in the village. Each
   * pairing that a player is likely to try gets its own answer; the genre
   * lives on these.
   */
  replies: {
    sickleOnAnna: L('«Ar to uz mani nevicini, {puis|meit}.»', '“Don’t wave that at me, {lad|lass}.”'),
    catOnAnna: L(
      'Annas māte pakasa kaķim aiz auss. «Tas nav mans. Tas ir neviena.»',
      'Old Anna scratches the cat behind the ear. “It isn’t mine. It’s nobody’s.”',
    ),
    breadOnAnna: L('«Tā ir tava. Es to cepu tev, ne sev.»', '“That one is yours. I baked it for you, not for me.”'),
    breadOnCat: L(
      'Kaķis apošņā klaipu un novēršas. Tas gaida ko labāku.',
      'The cat sniffs the loaf and turns away. It is holding out for something better.',
    ),
    sickleOnCat: L('Nē.', 'No.'),
    sickleOnStone: L(
      'Akmenī ar sirpi negriež. Tas te stāv ilgāk nekā jebkurš sirpis.',
      'You do not cut stone with a sickle. It has stood here longer than any sickle.',
    ),
    catOnStone: L(
      'Kaķis nolec, apiet akmenim apkārt un ielec atpakaļ kulē.',
      'The cat jumps down, walks once round the stone, and hops back into the bag.',
    ),
    onFoundation: L(
      'Klēts vēl nav. Nav kur ko likt.',
      'There is no granary yet to put anything in.',
    ),
    onGranary: L(
      'Klētī tas nav jānes. Tur tas nebūs vajadzīgs.',
      'That does not go in the granary. It will not be wanted there.',
    ),
    onStream: L('Strauts paņem visu, ko tam dod. To tu nedosi.', 'The stream takes whatever it is given. You will not give it that.'),
    onPath: L('Ceļš pats aizvedīs. Ej.', 'The path will take you itself. Go.'),
    // The Devil's hat, shown around the village.
    hatOnAnna: L(
      'Annas māte atkāpjas par soli. «To tu man nerādi.» Tad, klusāk: «Bet glabā. Tādu dāvanu otrreiz nedod.»',
      'Old Anna steps back. “Don’t show me that.” Then, more quietly: “But keep it. He doesn’t hand those out twice.”',
    ),
    hatOnCat: L('Kaķis cepuri apošņā, nošņācas un aiziet.', 'The cat sniffs the hat, hisses, and walks off.'),
    // Anna says to hang it in the granary, and the tally has it on the beam:
    // the stock «not wanted there» reply to anything else contradicted both.
    hatOnGranary: L(
      'Tu pacel cepuri pie klēts sijas. Te tā karāsies, kad visi būs sanākuši to redzēt.',
      'You hold the hat up to the granary beam. That is where it will hang, once everyone is there to see it.',
    ),
    hatOnStone: L(
      'Tu noliec cepuri pie akmens. Tā tur negrib palikt: vējš to atgrūž atpakaļ pie tavām kājām.',
      'You set the hat by the stone. It will not stay put, and the wind pushes it back to your feet.',
    ),
  },
  // A click on nothing in particular gets one of these, in rotation, rather
  // than silence — which in a click-the-picture game reads as broken.
  nothing: [
    L('Nekā.', 'Nothing.'),
    L('Ciema māja. Durvis aizvērtas.', 'A cottage. The door is shut.'),
    L('Zāle, dubļi, vistu pēdas.', 'Grass, mud, hen tracks.'),
    L('Te nav ko darīt.', 'Nothing to do here.'),
  ],
};

export const jumis = {
  arrive: [
    L(
      'Rudzi stāv līdz krūtīm un gaida pļāvēju.',
      'The rye stands chest-high, waiting for a reaper.',
    ),
  ],
  /**
   * Said when the blade first comes up to the island, just before the card
   * that says who Jumis is. Until then nobody has asked.
   */
  found: L(
    'Šeit viens stiebrs nes divas vārpas. Tā ir divvārpa, Jumis.',
    'Here one stem carries two ears. That is a double ear, and that is Jumis.',
  ),
  /** Said once the day's work is done and the one thing left standing is the point. */
  standing: [
    L(
      'Lauks nopļauts. Divvārpa stāv savā saliņā, tur, kur tu to atstāji.',
      'The field is down. The double ear stands in its island, where you left it.',
    ),
  ],
  /** NEW — the sheaf count above the field, and the way to say the day is done. */
  sheaves: L('Kūļi', 'Sheaves'),
  enough: L('Pietiek', 'That will do'),
  enoughHint: L('Pietiks tad, kad tu teiksi, ka pietiek.', 'It is enough when you say it is.'),
  notEnough: L('Vēl pat puse nav nopļauta.', 'Not even half of it is cut yet.'),
  /** NEW — stopping with a third of the field still standing. */
  spareAsk: L(
    'Trešdaļa lauka vēl stāv. Ar to, kas nopļauts, ciems ziemu nepārlaidīs.',
    'A third of the field is still standing. What is cut will not see the village through the winter.',
  ),
  spareChoices: {
    more: L('Pļaut tālāk.', 'Keep cutting.'),
    stop: L('Atstāt tā. Lai laukam paliek.', 'Leave it. Let the field keep it.'),
  },
  titheWarn: L(
    'Tur ir divvārpa. Nocērt to, un tā ir prom.',
    'The double ear is there. Cut it and it is gone.',
  ),
  /** NEW — what the double ear asks of the hand, once the field is down. */
  // The tithe as Šmits 11992 has it: the ears tied in a knot.
  gesturePrompt: L(
    'Jumis. Velc uz leju, lai sasietu un atstātu laukam, vai uz augšu, lai izrautu un nestu mājās.',
    'Jumis. Drag down to tie him and leave him to the field, or up to pull him and take him home.',
  ),
  gestureTap: L(
    'Nespied, bet velc: uz leju, lai sasietu, uz augšu, lai izrautu.',
    'Drag it, don’t tap: down ties him, up pulls him.',
  ),
  gestureNoBlade: L('Nocirst to var tikai ar sirpi.', 'Only the sickle will cut it.'),
  hintStone: {
    label: L('Lauka akmens', 'The field stone'),
    // Rewritten for the pass: the field is now judged by how much is left, so
    // the rule has to say "a little island", not just "a share".
    text: L(
      'Robežakmens, ķērpjiem apaudzis. Vecmāmiņa teica: nopļauj visu, tikai divvārpai atstāj mazu saliņu, ne vairāk, ne mazāk.',
      'A boundary stone, grown over with lichen. Grandmother used to say: cut it all, but leave the double ear a little island, and only a little.',
    ),
  },
  question: L('Ko tu darīsi ar Jumi? To vairs nevarēs pārdomāt.', 'What do you do with Jumis? There is no undoing it.'),
  // The list is the fallback now; the double ear is bent or pulled by hand.
  choices: {
    leave: L(
      'Sasiet tās vārpas mezglā un atstāt laukam.',
      'Tie its ears in a knot and leave it to the field.',
    ),
    take: L(
      'Izraut to ar saknēm un nest mājās klētī.',
      'Pull it up by the roots and carry it home to the granary.',
    ),
  },
  outcomes: {
    all: [
      L(
        'Tu nopļauj visu. Lauks noguļas vienā pēcpusdienā, un divvārpa aiziet kūlī kopā ar visu pārējo.',
        'You cut everything. The field goes flat in one afternoon, and the double ear goes into the sheaf with the rest.',
      ),
      L(
        'Nekas nenotiek, un tieši tas ir slikti.',
        'Nothing happens, and that is what’s wrong.',
      ),
    ],
    leave: [
      L(
        'Tu sasien saliņas vārpas mezglā ap divvārpu un atstāj to laukam.',
        'You tie the ears of the little island in a knot around the double ear, and leave it to the field.',
      ),
      L(
        'Pār saliņu uz mirkli pārskrien vējš, lai gan citur lauks stāv mierā.',
        'For a moment a wind runs over the little island, though the rest of the field is still.',
      ),
    ],
    // NEW — the other good. Carrying Jumis home to the granary is attested
    // (Šmits 11992, 11998). That he then eats from the granary is the game's
    // own reading, and the records say otherwise — see FOLKLORE.md, «Open».
    take: [
      L(
        'Tu izrauj divvārpu ar visām saknēm. Zeme nāk līdzi, smaga un melna.',
        'You pull the double ear up, roots and all. The earth comes with it, heavy and black.',
      ),
      L(
        'Mājās tu to noliksi klētī aiz sijas, kā vecie. Tur Jumis dzīvos un ēdīs no klēts, nevis no lauka.',
        'At home you will put it away behind the granary beam, as the old people did. Jumis will live there and eat from the granary instead of the field.',
      ),
    ],
    // NEW — the opposite mistake.
    spare: [
      L(
        'Tu noliec sirpi. Trešdaļa lauka paliek stāvam, un divvārpa kaut kur tās vidū.',
        'You put the sickle away. A third of the field is left standing, with the double ear somewhere in the middle of it.',
      ),
      L(
        'Laukam tas patīk. Ciemam — mazāk.',
        'The field likes that. The village, less so.',
      ),
    ],
  },
  /** NEW — the cart, said as it leaves the field. What it is worth is Anna's to say. */
  cart: {
    leave: L('Tu pārved mājās vezumu.', 'You bring the cart home.'),
    take: L('Tu pārved mājās vezumu, un Jumis brauc pašā vezuma galā.', 'You bring the cart home, with Jumis riding on top.'),
    all: L(
      'Tu pārved mājās lielāko vezumu, kādu ciems pēdējos gados redzējis. Tas ir savādi viegls.',
      'You bring home the biggest cart the village has seen in years. It is strangely light.',
    ),
    spare: L('Tu pārved mājās pusvezumu.', 'You bring half a cart home.'),
  },
  // A click on nothing in particular gets one of these, in rotation.
  nothing: [
    L('Tikai rudzi.', 'Only rye.'),
    L('Viena vārpa, un vēl viena. Katra uz sava stiebra.', 'One ear, and another. Each on its own stem.'),
    L('Rudzi šalc. Nekā.', 'The rye rustles. Nothing.'),
  ],
  /** NEW — something from the bag that is not the sickle. */
  replies: {
    cat: L('Kaķis nav pļāvējs.', 'The cat is not a reaper.'),
    bread: L('Maizi laukā atpakaļ nenes. No lauka tā nāca.', 'You do not bring bread back to the field. That is where it came from.'),
  },
  /** NEW — walking back out to the field once it is cut. */
  after: {
    arrive: L(
      'Nopļautais lauks. Vējš norimis, un pa rugājiem staigā putni.',
      'The cut field. The wind has dropped, and birds are walking in the stubble.',
    ),
    exit: L('Atpakaļ uz ciemu', 'Back to the village'),
    earLabel: L('Divvārpa', 'The double ear'),
    holeLabel: L('Bedrīte', 'The hole'),
    patchLabel: L('Nenopļautais', 'The uncut rye'),
    bound: L(
      'Divvārpa guļ, vārpas sasietas mezglā. Kāds, ne tu, tai blakus nolicis graudu.',
      'The double ear lies with its ears tied in a knot. Someone, and it wasn’t you, has left a grain beside it.',
    ),
    hole: L(
      'Tur, kur stāvēja divvārpa, ir tukša bedrīte. Zeme vēl irdena.',
      'Where the double ear stood there is an empty little hole. The earth is still loose.',
    ),
    cut: L(
      'Rugāji. Neviena stiebra, kas atšķirtos no citiem.',
      'Stubble. Not one stem that stands out from the rest.',
    ),
    spare: L(
      'Nenopļautais šalc viens pats. Divvārpa kaut kur tā vidū.',
      'The uncut rye rustles on its own. The double ear is somewhere in the middle of it.',
    ),
  },
};

// Lines shared by a clean bargain and the same bargain after a fumbled riddle.
// The trick works either way; only the bridge he leaves behind differs.
const catCrosses = L(
  'Tu palaid ciema kaķi. Tas aiziet pa jaunajiem dēļiem, nesteidzoties, un viņam pat nepaskatās virsū.',
  'You let the village cat go. It walks off along the new planks, unhurried, and does not so much as look at him.',
);
const breadThrown = L(
  'Tu pārlauz klaipu un aizsvied pusi pāri. Tā nokrīt otrā krastā, un viņš uzlec kājās. „Maize nav dzīva!“',
  'You break the loaf and throw half across. It lands on the far bank, and he leaps up. “Bread isn’t living!”',
);
const breadArgued = L(
  '„Tā ir cepta no rudziem, ko lauks man deva pats,“ tu saki. „Tajā ir viss lauks. Ja tas nav dzīvs, tad tu esi būvējis par velti.“',
  '“It’s baked from rye the field gave me itself,” you say. “The whole field is in it. If that isn’t living, then you have built for nothing.”',
);

export const velns = {
  /** Under his portrait. */
  name: L('Velns', 'The Devil'),
  arrive: [
    L(
      'Laipa pār purvu beidzas pusceļā. Tur tā beidzas jau tik ilgi, cik vien kāds atceras.',
      'The causeway across the bog stops halfway. It has stopped halfway for as long as anyone remembers.',
    ),
    L(
      'Uz ciņa otrā pusē kāds sēž. Viņš tevi ir gaidījis.',
      'Someone is sitting on a hummock on the far side. He has been waiting for you.',
    ),
  ],
  // Two lines now, not three: the offer and the riddle.
  greet: [
    L(
      '„Labvakar, labvakar! Cilvēciņš uz maniem dēļiem. Gribi pāri? Uzbūvēšu tev tiltu līdz gaiļiem, no akmens un ozola, un vēl lēti!“',
      '“Good evening, good evening! A little {man|woman} on my planks. Want to get across? I’ll build you a bridge before the cocks crow, stone and oak, and cheap too!”',
    ),
    L(
      '„Bet vispirms mīkla. Man laiks garš.“',
      '“But first, a riddle. I’m bored.”',
    ),
  ],
  // NEW — he has noticed what is in the bag. Foreshadowing, and nothing more.
  catNoticed: L(
    '„Un kas tev tur kulē ņaud?“ Viņš paošņā gaisu. „Nu, labi. Vēlāk.“',
    '“And what is that mewing in your bag?” He sniffs. “Never mind. Later.”',
  ),
  /** Getting out to him: the causeway, and the lights that offer a better way. */
  wade: {
    prompt: L(
      'Laipa ved purvā. Ej pa to.',
      'The causeway runs out into the bog. Walk out along it.',
    ),
    causeway: L('Laipa', 'The causeway'),
    light: L('Uguntiņa', 'A little light'),
    walk: L(
      'Dēļi zem kājām šūpojas, bet iztur. Ūdens ir melns un nekustīgs kā darva.',
      'The boards rock underfoot, but they hold. The water is black and as still as tar.',
    ),
    lured: L(
      'Uguntiņa aizved tevi sūnās. Tu iegrimsti līdz ceļiem un izrāpies atpakaļ krastā.',
      'The little light leads you into the moss. You sink to the knees and crawl back to the bank.',
    ),
    catAhead: L(
      'Kaķis izlec no kules un aiziet pa laipu tev pa priekšu.',
      'The cat jumps out of your bag and goes ahead of you along the planks.',
    ),
    catBack: L(
      'Ieraudzījis, kas sēž uz ciņa, kaķis ielec atpakaļ kulē.',
      'Seeing who sits on the hummock, the cat hops back into your bag.',
    ),
  },
  // Quoted: «Bez kājām, bez rokām, bet durvis attaisa. (vējš)» — Kalniņa 2015.
  riddle: L(
    '„Bez kājām, bez rokām, bet durvis attaisa. Kas tas ir?“',
    '“Without feet, without hands, and yet it opens doors. What is it?”',
  ),
  riddleChoices: {
    wind: L('Vējš.', 'The wind.'),
    thief: L('Zaglis.', 'A thief.'),
    bear: L('Lācis.', 'A bear.'),
  },
  riddleRight: L(
    '„Vējš,“ viņš saka un saviebjas. „Vējš, protams. Tu esi {klausījies|klausījusies} vecos ļaudīs.“',
    '“The wind,” he says, and pulls a face. “The wind, of course. You have been listening to old people.”',
  ),
  /** The frost riddle: the second one he can open with. */
  riddleFrost: L('„Bez roku, bez kāju, tiltu taisa. Kas tas ir?“', '“Without hands, without feet, it builds a bridge. What is it?”'),
  riddleFrostChoices: {
    beaver: L('Bebrs.', 'A beaver.'),
    spider: L('Zirneklis.', 'A spider.'),
    frost: L('Sals.', 'The frost.'),
  },
  riddleFrostRight: L(
    '„Sals,“ viņš nopūšas un paskatās uz savām rokām. „Sals to izdara vienā naktī un par velti. Es prasu dārgāk.“',
    '“The frost,” he sighs, and looks at his own hands. “The frost does it in one night and for nothing. I charge more.”',
  ),
  riddleFrostWrong: L(
    'Viņš smejas tā, ka no ciņa nokrīt sūnas. „Sals, {muļķi|muļķe}, sals! Tev ir kājas, bebram ir kājas, man arī. Labi, vēl vienu. Man tik un tā laiks garš.“',
    'He laughs so hard the moss falls off the hummock. “The frost, fool, the frost! You have legs, a beaver has legs, so have I. All right, one more. I’m bored anyway.”',
  ),
  /** NEW — after a right answer, the player may give one back. */
  askBack: {
    lead: L('„Nu? Par tiltu?“', '“Well? The bridge?”'),
    ask: L('„Pagaidi. Tagad es tev vienu.“', '“Wait. Now one from me.”'),
    skip: L('„Par tiltu.“', '“The bridge.”'),
    // Quoted: the cock, from «Latviešu bērnu folklora». The Devil will not
    // name what drives him off (Šmits 32406).
    riddle: L(
      '„Vīrs niķu, niķiem, svārki stiķu, stiķiem, kaula deguns, gaļas bārda. Kas tas ir?“',
      '“A man all airs and graces, a coat all stitch on stitch, a nose of bone and a beard of flesh. What is it?”',
    ),
    stumped: L(
      '„Tas ir… tas…“ Viņš saviebjas. „To vārdu es nesaukšu! Labi, tu esi {viltīgs|viltīga}. Strādāšu ātri.“',
      '“That’s… that…” He grimaces. “I’m not saying that word! Fine, you’re a sly one. I’ll work fast.”',
    ),
  },
  /** NEW — a wrong first answer is not the end of it: he wants to keep playing. */
  riddleWrong: L(
    'Viņš smejas tā, ka no ciņa nokrīt sūnas. „Nē! Vējš, {muļķi|muļķe}, vējš! Labi, vēl vienu. Man tik un tā laiks garš.“',
    'He laughs so hard the moss falls off the hummock. “No! The wind, fool, the wind! All right, one more. I’m bored anyway.”',
  ),
  // Quoted: the Devil's own riddle, and its answer, in Šmits LPT X, «Velna
  // uzdotās mīklas» 2 — «Kas ir saldāks par medu?» «Miegs.»
  riddle2: L('„Kas ir saldāks par medu?“', '“What is sweeter than honey?”'),
  riddle2Choices: {
    beer: L('Alus.', 'Beer.'),
    sleep: L('Miegs.', 'Sleep.'),
    berries: L('Ogas.', 'Berries.'),
  },
  riddle2Right: L(
    '„Miegs,“ viņš nopūšas. „Tātad tomēr esi {dzirdējis|dzirdējusi} vecos ļaudis. Labi. Tad par tiltu.“',
    '“Sleep,” he sighs. “So you have listened to the old people after all. Very well. The bridge, then.”',
  ),
  riddle2Wrong: L(
    '„Miegs, miegs! Nu, tad tilts būs tik labs, cik labas bija tavas atbildes.“',
    '“Sleep, sleep! Then the bridge will be as good as your answers were.”',
  ),
  terms: [
    // The price of the first to cross is the Central European legend's, not
    // a Latvian record's (see «Avoti»), and the line says so as it is spoken.
    own(
      L(
        '„Cena vienkārša: pirmais dzīvais, kas pāri ies, būs mans. Nu, pie darba!“',
        '“The price is simple: the first living thing to cross is mine. Right. To work!”',
      ),
    ),
  ],
  /** NEW — the night, while he builds. */
  /** A Devil answered as an equal and paid in full leaves something behind. */
  hat: L(
    'Prom ejot, viņš noņem cepuri un noliek to uz laipas. „{Tam|Tai}, kas man atbildēja kā {līdzīgs|līdzīga}.“',
    'As he goes, he takes off his hat and leaves it on the planks. “For the one who answered me as an equal.”',
  ),
  night: {
    prompt: L(
      'Viņš būvē. Līdz gaiļiem viņam jāsaņem samaksa: dod kaut ko no kules.',
      'He is building. Before the cocks crow he must be paid, so give him something from your bag.',
    ),
    built: L('Tilts gatavs. Viņš sēž un gaida.', 'The bridge is finished. He sits and waits.'),
    greying: L('Austrumos debess kļūst pelēka.', 'In the east the sky is turning grey.'),
    bridgeLabel: L('Jaunais tilts', 'The new bridge'),
    stepAsk: L('Iet pāri {pašam|pašai}?', 'Walk across yourself?'),
    stepYes: L('Iet.', 'Go.'),
    stepNo: L('Vēl ne.', 'Not yet.'),
  },
  question: L('Kā tu ar viņu norēķināsies?', 'How do you settle it?'),
  choices: {
    self: L(
      'Piekrist un iet pāri {pašam|pašai}.',
      'Agree, and walk across first yourself.',
    ),
    cat: L(
      'Piekrist un palaist pa priekšu ciema kaķi.',
      'Agree, and send the village cat over ahead of you.',
    ),
    bread: L(
      'Piekrist un aizsviest pāri rudzu klaipu, lai maize iet pirmā.',
      'Agree, and throw the rye loaf across, so the bread goes first.',
    ),
  },
  outcomes: {
    self: [
      L(
        'Tu sper soli uz jaunajiem dēļiem, un viņš pieceļas tik ātri, ka tu atkāpies atpakaļ.',
        'You put a foot on the new planks, and he stands up so fast that you step back.',
      ),
      L(
        'Viņš smejas visu nakti. Rītā pār purvu ir tikai divi baļķi un pāris dēļu.',
        'He laughs all night. In the morning there are only two logs and a few planks over the bog.',
      ),
    ],
    cat: [
      catCrosses,
      L(
        '„Kaķis,“ viņš saka. „Kaķis.“ Tad ceļas un iet tam līdzi, un tilts paliek, akmens un ozols, kā solīts.',
        '“A cat,” he says. “A cat.” Then he gets up and follows it, and the bridge stays, stone and oak, as promised.',
      ),
    ],
    catFumbled: [
      catCrosses,
      L(
        '„Kaķis,“ viņš saka. „Kaķis.“ Viņš ilgi skatās tam pakaļ. Tad ceļas un iet kaķim līdzi. Rītā pār ūdeni guļ divi baļķi un pāris dēļu.',
        '“A cat,” he says. “A cat.” He looks after it for a long time. Then he gets up and follows it. In the morning two logs and a few planks lie over the water.',
      ),
    ],
    breadGood: [
      breadThrown,
      breadArgued,
      L(
        'Viņš atver muti. Aizver. Purvā kaut kur iebrēcas gailis, vēl pirms laika. Tilts stāv gatavs, un viņa vairs nav.',
        'He opens his mouth. Closes it. Somewhere out in the bog a cock crows, well before its time. The bridge stands finished, and he is gone.',
      ),
    ],
    breadGoodFumbled: [
      breadThrown,
      breadArgued,
      L(
        'Viņš atver muti. Aizver. Purvā kaut kur iebrēcas gailis, vēl pirms laika. Viņa vairs nav, un pār ūdeni guļ divi baļķi un pāris dēļu.',
        'He opens his mouth. Closes it. Somewhere out in the bog a cock crows, well before its time. He is gone, and two logs and a few planks lie over the water.',
      ),
    ],
    // NEW — a loaf with Jumis in it. No argument needed.
    breadJumis: [
      breadThrown,
      L(
        'Viņš paceļ maizi, paošņā un apsēžas atpakaļ. „Tajā ir Jumis,“ viņš čukst.',
        'He picks up the bread, sniffs it and sits back down. “There’s Jumis in it,” he whispers.',
      ),
      L(
        'Viņš paklanās maizei, ne tev, un aiziet purvā. Kaut kur iebrēcas gailis, par agru. Tilts stāv gatavs, un uz ciņa šogad vairs neviens nesēdēs.',
        'He bows to the bread, not to you, and walks off into the bog. Somewhere a cock crows, too early. The bridge stands finished, and nobody will sit on that hummock again this year.',
      ),
    ],
    breadPoor: [
      L(
        'Tu pārlauz klaipu un aizsvied pusi pāri. Tā nokrīt smagi, kā akmens.',
        'You break the loaf and throw half across. It lands heavily, like a stone.',
      ),
      L(
        'Viņš to paceļ, pasver rokā un iesmejas. „Tas ir plāns gads, cilvēciņ. Tur iekšā nav nekā. Tukša kā vecs maks.“',
        'He picks it up, weighs it in his hand and laughs. “Thin year, little {man|woman}. Nothing inside. That’s counterfeit coin.”',
      ),
      L(
        'Viņš tomēr pārmet pār ūdeni divus baļķus un pāris dēļu, tik, cik tava maize bija vērta.',
        'He builds it anyway: two logs and some planks, as much as your bread was worth.',
      ),
    ],
    // NEW — the cocks crow with nothing paid.
    dawn: [
      L(
        'Austrumos debess kļūst gaiša. Kaut kur aiz purva iedziedas gailis.',
        'In the east the sky goes pale. Somewhere past the bog a cock crows.',
      ),
      L(
        '„Gaiļi,“ viņš saka un parausta plecus. „Nu, tad nekā.“ Viņš ieiet purvā, un neapmaksātie dēļi lēnām grimst.',
        '“Cocks,” he says, and shrugs. “Well, that is that.” He walks off into the bog, and the planks nobody paid for slowly sink.',
      ),
      L(
        'Rītā pār ūdeni guļ divi baļķi un pāris dēļu. Kulē tev viss, ar ko atnāci.',
        'In the morning two logs and a few planks lie over the water. Everything you came with is still in your bag.',
      ),
    ],
  },
  // A click on nothing in particular gets one of these, in rotation.
  nothing: [
    L('Melns ūdens.', 'Black water.'),
    L('Sūnas un ūdens. Tuvāk neej.', 'Moss and water. Do not go closer.'),
    L('Kaut kur kaut kas iešļakstās. Nekā nav redzams.', 'Something splashes somewhere. There is nothing to see.'),
  ],
  /**
   * The last thing he says, whatever the night came to: what is still owed.
   *
   * He is a comic rogue, not a lord of evil, and nothing sends him away for
   * good — so he books the debt before he goes, in June, three festivals off.
   * The game's own; no record has him collecting beer (FOLKLORE.md, «Avoti»).
   * A line per ending of the bargain, picked by `jugLine` in `core/rules`.
   *
   * Only one of these is ever heard in a run, so each glosses Jāņi for an
   * English player — once, in the sentence, not in brackets (English style
   * guide: the Latvian name plus its equivalent once).
   */
  jug: {
    cat: L(
      'Jau sūnās viņš vēl pagriež galvu atpakaļ. „Un vēl, cilvēciņ: krūzi alus Jāņos tu man paliec parādā. Tilts ir tilts, bet slāpes ir slāpes.“',
      'Already in the moss, he looks back over his shoulder. “And one more thing, little {man|woman}: at Jāņi, come midsummer, you owe me a jug of beer. A bridge is a bridge, but thirst is thirst.”',
    ),
    bread: L(
      // He is already gone when this is heard (the bread lines end on it),
      // so it comes out of the moss like the others, not from beside you.
      'No sūnām vēl atskan viņa balss: „Par tiltu samaksāts. Bet krūzi alus Jāņos tu man paliec parādā. To maize nesedz.“',
      'His voice comes back out of the moss: “The bridge is paid for. But at Jāņi, come midsummer, you owe me a jug of beer. Bread doesn’t cover that.”',
    ),
    jumis: L(
      'No sūnām, neatskatoties: „Līdz Jāņiem, {puis|meit}! Un krūzi alus tu man būsi parādā arī tad.“',
      'From the moss, without looking back: “Till Jāņi, {lad|lass}, come midsummer! And you’ll still owe me a jug of beer.”',
    ),
    self: L(
      'No purva vidus atskan: „Un krūzi alus Jāņos tu man joprojām paliec parādā! Par tādu tiltu, pusi krūzes.“',
      'From out in the bog: “And at Jāņi, come midsummer, you still owe me a jug of beer! For a bridge like that, half a jug.”',
    ),
    dawn: L(
      'Tad, jau no sūnām: „Bet krūzi alus Jāņos tu man paliec parādā. Par gaidīšanu es ņemu atsevišķi.“',
      'Then, from the moss: “But at Jāņi, come midsummer, you owe me a jug of beer. Waiting’s extra.”',
    ),
  },
  /** NEW */
  replies: {
    sickle: L('Ar sirpi te neko nepanāksi.', 'You will not settle anything here with a sickle.'),
  },
};

/**
 * Apjumības — the harvest-home feast, the evening the last swath goes down.
 *
 * The chapter used to end on the tally, which is a verdict and reads like
 * one. The year it judges had no evening in it: the harvest came home, Anna
 * threshed it, and the next thing the player saw was a stone marking them.
 * This is the evening between the two.
 *
 * FOLKLORE (FOLKLORE.md, «Avoti»). Retold from the records, not quoted:
 *   the wreath   woven from the grain being reaped, and handed to whoever the
 *                house belongs to — Šmits 11989, 11990
 *   the field    the last stalks left standing and decked with flowers —
 *                Šmits 11990
 *   the granary  the Jumis ear kept there — Šmits 11998
 * The double ear HUNG OVER THE TABLE is the game's own: it is not in any
 * record we could find, and it is listed as the game's own in «Avoti».
 */
export const feast = {
  open: [
    L(
      'Vakars. Annas mātes namā deg skals, un galds ir pievilkts pie sienas, lai visi tiktu klāt. Apjumības.',
      'Evening. A pine splinter burns in its holder in Mother Anna’s house, and the table has been pushed against the wall so that everyone fits. Apjumības, the harvest-home feast.',
    ),
    L(
      'No pļaujamajiem rudziem ir novīts vārpu vaiņags. Tas pienākas tai, kam pieder nams, un Annas māte to nes galvā kā kroni. Smieties neviens neuzdrošinās.',
      'A wreath of ears has been woven from the rye as it was reaped. It goes to whoever the house belongs to, and Mother Anna wears it like a crown. Nobody dares to laugh.',
    ),
  ],
  /** What is, or is not, over the table — by what was done in the field. */
  jumis: {
    take: L(
      'Divvārpa ir atnesta no klēts un pakārta virs galda. Tā tur šūpojas visu vakaru, un ik pa laikam kāds paskatās augšup, vai tā vēl ir.',
      'The double ear has been fetched in from the granary and hung over the table. It sways there all evening, and every so often somebody looks up to see whether it is still there.',
    ),
    leave: L(
      'Divvārpa šovakar stāv laukā, sasieta mezglā un appušķota. Tā tur paliks pār ziemu un sargās nākamo gadu. Pie galda par to nerunā, jo visi tāpat zina.',
      'Tonight the double ear is standing out in the field, tied in its knot and decked with flowers. It will stay there over the winter and guard next year. Nobody at the table mentions it, because everybody knows.',
    ),
    none: L(
      'Virs galda nekas nekarājas. Vaiņags ir, bet divvārpas nav ne klētī, ne mezglā laukā. Kāds to pamana, un neviens neko nesaka.',
      'Nothing hangs over the table. There is a wreath, but no double ear, not in the granary and not tied in a knot in the field. Somebody notices, and nobody says a word.',
    ),
  },
  /** Who you end up sitting next to, by how close you came. */
  seat: {
    close: L(
      '{Ilze|Krišs} apsēžas tev blakus galda galā, it kā tas būtu norunāts jau no rīta. Varbūt bija.',
      '{Ilze|Krišs} sits down beside you at the head of the table, as though it had been settled that morning. Perhaps it had.',
    ),
    anna: L(
      'Tu sēdi blakus Annas mātei, un viņa runā visu vakaru. Par ceļiem, par rudziem un par to, kā tas viss bija jādara.',
      'You sit next to Mother Anna, and she talks all evening. About her knees, about the rye, and about how all of it should have been done.',
    ),
  },
  /** The line the chapter is for, and the loaf that proves it. */
  anna: L(
    '«Katru maizi, ko šogad izcepsi, gads atcerēsies.»',
    '“Every loaf you bake this year, the year remembers.”',
  ),
  loaf: {
    good: L(
      'Pirmais klaips nonāk uz plaukta pie krāsns, augsts un zeltains. Tam tur stāvēt līdz nākamajiem svētkiem.',
      'The first loaf goes onto the shelf by the oven, tall and golden. It will stand there until the next festival.',
    ),
    flat: L(
      'Pirmais klaips nonāk uz plaukta pie krāsns, plakans un smags. Tam tur stāvēt līdz nākamajiem svētkiem.',
      'The first loaf goes onto the shelf by the oven, flat and heavy. It will stand there until the next festival.',
    ),
  },
  /**
   * Said at the door, and only to somebody who has been asked to the dancing
   * — which is where Miķeļi was glossed for an English player, so here it is
   * just the name.
   */
  mikeli: L(
    '«Miķeļi būs klāt, pirms paspēsi atskatīties,» Annas māte saka durvīs. «Nomazgā kaklu.»',
    '“Miķeļi will be here before you know it,” Mother Anna says at the door. “Wash your neck.”',
  ),
};

export const outro = {
  both: [
    L(
      'Klēts stāv pilna, un pār purvu ved tilts, kas turēs ratus.',
      'The granary stands full, and a bridge crosses the bog that will hold a cart.',
    ),
    L(
      'Ciems to vēl neprot pateikt, bet redz: šogad neviens netika apkrāpts. Kāds beidzot atcerējās, ko atstāt.',
      'Nobody in the village says it out loud, but everyone can see that nobody was short-changed this year.',
    ),
    L(
      'Aiz jaunā tilta sākas zeme, kurā neviens no ciema nav bijis, un arī tur kaut kas mīt.',
      'Past the new bridge is country nobody from the village has walked, and something lives out there as well.',
    ),
  ],
  half: [
    L(
      'Vienu tu izdarīji pareizi. Otru — kā {pratis|pratusi}.',
      'One of them you got right. The other you got through.',
    ),
    L(
      'Ciems dzīvos. Ne bagāti, bet dzīvos, un nākamgad kāds atcerēsies šo gadu un darīs labāk.',
      'The village will live. Not richly, but it will live, and next year somebody will remember this year and do better.',
    ),
    L(
      'Vecās varas tevi par to nesodīs. Tās atcerēsies, cik tu iedevi.',
      'The old powers will not punish you for it. They will remember how much you gave.',
    ),
  ],
  neither: [
    L(
      'Tev ir būda un divi baļķi pār purvu, un ir ziema priekšā.',
      'You have a shed and two logs over the bog, and a winter ahead.',
    ),
    L(
      'Neviens tevi nenolādēja un neviens nedusmojās. Tu dabūji atpakaļ tik, cik atstāji, un ne vairāk.',
      'Nobody cursed you and nobody was angry. You got back what you left, and no more.',
    ),
    L(
      'Nākamgad rudzi atkal stāvēs gatavi. Lauks gaida ilgi.',
      'Next year the rye will stand ready again. A field waits a long time.',
    ),
  ],
};

/**
 * The reckoning: what the player is told after each encounter.
 *
 *   verdict — did the spirit accept it, yes or no
 *   gain    — what you are actually walking home with
 *   cost    — NEW, only on a good outcome that had a price: what it cost
 *   missed  — only on a diminished outcome: what you should have done, and
 *             what it would have got you
 */
export const reckoning = {
  title: L('Kā izgāja', 'How it went'),
  jumis: {
    leave: {
      verdict: L('Jumis ir mierā.', 'Jumis is satisfied.'),
      gain: L('Klēts: pilna. Lauks: atstāts, kā pieklājas.', 'Granary: full. The field: left as it should be.'),
    },
    take: {
      verdict: L('Jumis brauc uz klēti.', 'Jumis rides home to the granary.'),
      gain: L('Klēts: stāv, un Jumis tajā. Maize: Jumja klaips.', 'Granary: standing, with Jumis in it. Bread: a Jumis loaf.'),
      cost: own(L('Cena: Jumis tagad ēdīs no klēts.', 'The price: Jumis will eat from the granary now.')),
    },
    all: {
      verdict: L('Jumis nav mierā.', 'Jumis is not satisfied.'),
      gain: L('Klēts: lāpīta būda. Maize: viens smags klaips.', 'Granary: a patched shed. Bread: one heavy loaf.'),
      missed: L(
        'Divvārpu nenocērt. Pļauj apkārt un atstāj to stāvam mazā saliņā. Tad klēts būtu bijusi pilna.',
        'Never cut the double ear. Cut around it and leave it standing in a little island. Then the granary would have been full.',
      ),
    },
    spare: {
      verdict: L('Jumis ir mierā. Ciems — ne.', 'Jumis is content. The village is not.'),
      gain: L('Klēts: lāpīta būda. Maize: laba, bet maz.', 'Granary: a patched shed. Bread: good, but little of it.'),
      missed: L(
        'Laukam pienākas saliņa, ne trešdaļa lauka. Nopļauj visu, tikai divvārpai atstāj, kur stāvēt.',
        'The field is owed an island, not a third of itself. Cut it all, and leave the double ear somewhere to stand.',
      ),
    },
  },
  velns: {
    good: {
      verdict: L('Velns dabūja, ko gribēja.', 'The Devil got what he wanted.'),
      gain: L(
        'Pāreja: akmens un ozola tilts. Aiz tā — jauna zeme.',
        'Crossing: a bridge of stone and oak. Beyond it, new ground.',
      ),
    },
    /**
     * Paid in bread: he built for a loaf and was argued out of anything
     * living. "Got what he wanted" was the cat's verdict, and read wrong here.
     */
    outwitted: L('Velnu apvedi ap stūri.', 'You got the better of the Devil.'),
    // NEW
    gone: {
      verdict: L('Velns padzīts līdz Jāņiem.', 'The Devil is chased off until Jāņi.'),
      gain: L(
        'Pāreja: akmens un ozola tilts. Uz ciņa šogad vairs neviens nesēž.',
        'Crossing: a bridge of stone and oak. Nobody sits on the hummock this year.',
      ),
    },
    // NEW
    catCost: L('Cena: ciema kaķis.', 'The price: the village cat.'),
    catKept: L('Kaķis vēl ir tavā kulē.', 'The cat is still in your bag.'),
    hatKept: L('Velna cepure ir tavā kulē.', 'The Devil’s hat is in your bag.'),
    poor: {
      verdict: L('Velns guva virsroku.', 'The Devil came out ahead.'),
      gain: L(
        'Pāreja: divi baļķi un daži dēļi.',
        'Crossing: two logs and a few planks.',
      ),
      // Every reason that applies is shown, in the order it happened, then one
      // closing line.
      missedRiddle: L(
        'Būtu pieticis ar vienu pareizu atbildi no divām, un viņš būtu runājis ar tevi kā ar sev līdzīgu.',
        'One right answer out of the two, and he would have dealt with you as an equal.',
      ),
      // Reworded so it no longer names the cat: the reckoning may teach, but
      // the bargain is still the player's to work out.
      missedSelf: L(
        'Nekad neej pāri {pirmais|pirmā}. Pirmajam jābūt kaut kam dzīvam, kas nav tu, vai kaut kam, kas reiz bija dzīvs.',
        'Never cross first. The first across must be something living that is not you, or something that once was.',
      ),
      missedBread: L(
        'Maize bija plāna, jo lauks tika nopļauts līdz pēdējam. Ja laukam būtu atstāts tas, kas tam pienākas, velns tev neko nebūtu varējis iebilst.',
        'The bread was thin because the field was cut to the last stem. If the field had been left its share, he would have had no answer to it.',
      ),
      missedDawn: L(
        'Tu vilcinājies līdz gaiļiem. Tilts, par kuru nav samaksāts, rītu nesagaida.',
        'You waited for the cocks. A bridge nobody paid for does not last till morning.',
      ),
      thenWhole: L('Izlabo to, un tilts būs vesels.', 'Put that right and the bridge comes out whole.'),
      thenWholeBoth: L('Izlabo abus, un tilts būs vesels.', 'Put both right and the bridge comes out whole.'),
    },
  },
};

/**
 * The riddle he opens with: one of these, drawn when the night begins.
 *
 * He asks a riddle because that is what he does in the records, and a second
 * year that asks the same question has nothing in it but the answer the
 * player already wrote down. Both are quoted from riddle collections; the
 * frost one is the better joke, because frost throws a bridge across water in
 * one night for nothing, which is exactly his price list.
 *
 * One shape per riddle, so the scene does not need to know which it drew and
 * nobody can add a third without its own right and wrong answers.
 */
export interface OpeningRiddle {
  ask: Loc;
  /** The three answers offered, in the order they are shown. */
  choices: readonly [Loc, Loc, Loc];
  /** Which of the three is the one the collection prints. */
  right: 0 | 1 | 2;
  /** What he says to it, right and wrong. A wrong answer goes on to `riddle2`. */
  onRight: Loc;
  onWrong: Loc;
  /** Where it is from, for «Avoti». */
  where: Loc;
  cite: Loc;
  url: string | null;
}

export const opening: readonly OpeningRiddle[] = [
  {
    ask: velns.riddle,
    choices: [velns.riddleChoices.thief, velns.riddleChoices.wind, velns.riddleChoices.bear],
    right: 1,
    onRight: velns.riddleRight,
    onWrong: velns.riddleWrong,
    where: L('Velna pirmā mīkla', 'The Devil’s first riddle'),
    cite: L(
      'I. Kalniņa, «Latviešu tautas mīklas – lieliem un maziem» (2015). Atminējums: vējš.',
      'I. Kalniņa, Latviešu tautas mīklas – lieliem un maziem (2015). Answer: the wind.',
    ),
    url: 'https://e-biblioteka.lv/latviesu-miklas-berniem/miklas-par-dabu/',
  },
  {
    ask: velns.riddleFrost,
    choices: [velns.riddleFrostChoices.beaver, velns.riddleFrostChoices.spider, velns.riddleFrostChoices.frost],
    right: 2,
    onRight: velns.riddleFrostRight,
    onWrong: velns.riddleFrostWrong,
    where: L('Velna pirmā mīkla', 'The Devil’s first riddle'),
    cite: L(
      '«Latviešu bērnu folklora», Nr. 11 (D. Kindzule, «Latviešu tautas mīklas», 2022). Atminējums: sals.',
      '«Latviešu bērnu folklora», no. 11 (D. Kindzule, Latviešu tautas mīklas, 2022). Answer: the frost.',
    ),
    url: null,
  },
];

/** The closing tally — the player's whole record, said plainly. */
export const tally = {
  heading: L('Vecās varas', 'The old powers'),
  both: L('Abas godā pavadītas.', 'Both were honoured as they should be.'),
  half: L('Viena godā. Otra ne.', 'One with honour. One not.'),
  neither: L('Neviena nav godā pavadīta.', 'Neither was honoured as it should be.'),
  rowJumis: {
    leave: L('Jumis: palika mierā', 'Jumis: left content'),
    take: L('Jumis: klētī', 'Jumis: in the granary'),
    all: L('Jumis: paņemts viss', 'Jumis: everything taken'),
    spare: L('Jumis: atstāts par daudz', 'Jumis: too much left'),
  },
  rowVelns: {
    good: L('Velns: tilts vesels', 'The Devil: a whole bridge'),
    gone: L('Velns: padzīts līdz Jāņiem', 'The Devil: chased off until Jāņi'),
    poor: L('Velns: divi baļķi', 'The Devil: two logs'),
  },
  // NEW — the smaller facts under the two marks.
  bread: L('Maize ziemai: {}', 'Bread for the winter: {}'),
  catLost: L('Kaķis palika purvā.', 'The cat stayed at the bog.'),
  catHome: L('Kaķis guļ uz sliekšņa.', 'The cat is asleep on its doorstep.'),
  hat: L('Velna cepure karājas klētī pie sijas.', 'The Devil’s hat hangs from the granary beam.'),
  again: L('Otrā reizē var labāk.', 'Next time it can go better.'),
  perfect: L('Labāk vairs nevar.', 'It cannot be done better than that.'),
  // NEW — what stood between this year and a perfect one, when both shares
  // are whole but something was still given up.
  shortBread: L('Klēts varēja būt pilnāka.', 'The granary could have been fuller.'),
  shortCat: L('Kaķa uz sliekšņa nav.', 'There is no cat on the doorstep.'),
  /** Under the verdict: what was found, and that there is more coming. */
  beliefs: L('Atrasti ticējumi: {}.', 'Beliefs found: {}.'),
  /** One question, one tap, asked once. Counted without anything about who answered. */
  ask: L('Anonīms jautājums. Vai jau pirms spēles zināji, kas ir Jumis?', 'One anonymous question. Did you know who Jumis was before you played?'),
  answers: {
    knew: L('Zināju', 'I knew'),
    heard: L('Kaut ko dzirdēju', 'I had heard of him'),
    new: L('Nezināju', 'I did not'),
  },
  skip: L('Izlaist', 'Skip'),
  ch2: L('Otrā nodaļa «Veļu laiks» vēl top.', 'Chapter two, «Veļu laiks», is in the making.'),
};

/** Said in the village the moment the player walks back in and sees the change. */
export const arrival = {
  granaryGood: L('Klēts stāv uz vecajiem pamatiem, un tā ir pilna.', 'The granary stands on the old foundation, and it is full.'),
  // NEW
  granaryTake: L(
    'Klēts stāv uz vecajiem pamatiem. Aiz sijas glabājas Jumis.',
    'The granary stands on the old foundation. Jumis is kept behind the beam.',
  ),
  granaryPoor: L(
    'Uz pamatiem stāv būda. Vietu tā aizņem, un tas arī viss.',
    'A shed stands on the foundation. It holds the space, and that is all.',
  ),
  // NEW
  granarySpare: L(
    'Uz pamatiem stāv būda. Kas tajā ir, tas labs, tikai maz.',
    'A shed stands on the foundation. What is in it is good, but there is not much of it.',
  ),
  bridgeGood: L(
    'Pār strautu ved jauns ozola tilts. Pa to var vest ratus.',
    'A new oak bridge crosses the stream. A cart could go over it.',
  ),
  bridgePoor: L(
    'Pār strautu guļ divi baļķi. Pa vienam, uzmanīgi.',
    'Two logs lie across the stream. One at a time, carefully.',
  ),
  // NEW
  catHome: L(
    'Kaķis izlec no kules, aiziet uz savu slieksni un tūlīt aizmieg.',
    'The cat jumps out of your bag, goes back to its doorstep and falls asleep at once.',
  ),
  evening: L(
    'Pār ciemu nāk vakars, un logos iedegas gaisma.',
    'Evening comes over the village, and lights come on in the windows.',
  ),
};

/**
 * Lines for the bag and the two things it makes concrete: you do not cut rye
 * with your hands, and you do not walk out to a bog with nothing to offer.
 */
export const items = {
  bag: {
    open: L('Kule', 'Your bag'),
    close: L('Aizvērt kuli', 'Close the bag'),
  },
  shed: {
    label: L('Nojume', 'The lean-to'),
    withSickle: L(
      'Zem nojumes karājas vectēva sirpis. Asmens plāns no daudzām pļaujām, bet ass.',
      'Your grandfather’s sickle hangs under the lean-to. The blade is thin from many harvests, but sharp.',
    ),
    taken: L('Tukšs āķis. Sirpis ir tavā kulē.', 'An empty hook. The sickle is in your bag.'),
    tookIt: L('Tu noņem sirpi no āķa un ieliec kulē.', 'You lift the sickle off its hook and put it in your bag.'),
  },
  cat: {
    label: L('Kaķis', 'The cat'),
    there: L(
      'Pelēks kaķis sēž uz sliekšņa un skatās uz tevi tā, it kā tu būtu {aizkavējies|aizkavējusies}.',
      'A grey cat sits on a doorstep, looking at you as though you were late.',
    ),
    tookIt: L(
      'Tu paņem kaķi. Tas neiebilst. Kaķi nekad neiebilst, kad tie paši tā grib.',
      'You pick the cat up. It does not object. Cats never object when it was their idea.',
    ),
    already: L('Kaķis jau nāk tev līdzi.', 'The cat is already coming with you.'),
  },
  needSickle: L(
    'Rudzus ar rokām nerauj. Bez sirpja laukā nav ko iet.',
    'You do not pull rye up by hand. There is no going to the field without a sickle.',
  ),
  // No longer says "and do not go alone": that was the bog's answer, given
  // away before the question.
  needOffering: L(
    'Uz purvu tukšām rokām neiet. Paņem maizi.',
    'You do not go to the bog empty-handed. Take the bread.',
  ),
  // Field: the harvest is an action, not a menu entry. The wording has to say
  // "sweep", not "tap".
  cutPrompt: L(
    'Ņem sirpi no kules un velc to pāri rudziem.',
    'Take the sickle from your bag and sweep it across the rye.',
  ),
  // The same instruction once the sickle is already in hand.
  cutPromptHeld: L('Velc sirpi pāri rudziem.', 'Sweep the sickle across the rye.'),
  cutWrongTool: L('Ar to te nav ko darīt.', 'That is no use here.'),
  // Replies to an item used in the wrong place or at the wrong time.
  cutWrongPlace: L('Sirpis rudziem, ne debesīm.', 'The sickle is for the rye, not the sky.'),
  notYet: L('Vēl ne.', 'Not yet.'),
  // Said beside the bag when it is opened.
  teach: L(
    'Paņem lietu rokā, tad norādi, kur to likt.',
    'Take a thing in hand, then point at where it goes.',
  ),
  // Said every time something is taken in hand.
  inHand: L('{} rokā. Pieskaries tam, kam to likt klāt.', '{} in hand. Touch what to use it on.'),
  // The way back out of holding something, for a screen with no right button.
  putBack: L('Nolikt atpakaļ', 'Put it back'),
  /** The bag's own introduction, shown as a card the first time something goes into it. */
  intro: {
    title: L('Tava kule', 'Your bag'),
    body: L(
      'Viss, ko atrodi, nonāk šeit. Pieskaries kulei, lai to atvērtu, tad paņem lietu rokā un norādi, kur to likt.',
      'Everything you find goes in here. Touch the bag to open it, take a thing in hand, then point at where it goes.',
    ),
    ok: L('Sapratu', 'Got it'),
  },
  // The loaf says what kind of year it came from — the one fact the bread
  // argument at the bog turns on. Shown under its name in the bag.
  breadNote: {
    good: L(
      'Cepts no rudziem, kad laukam atstāja tā daļu. Smaržo pēc visa lauka.',
      'Baked in a year the field was not cut to the last stem. It smells of the whole field.',
    ),
    jumis: L(
      'Cepts no graudiem, kas gulēja blakus Jumim. Smags un silts, kā dzīvs.',
      'Baked from grain that lay beside Jumis. Heavy and warm, as if alive.',
    ),
    poor: L(
      'Cepts no plāna gada graudiem. Smags kā akmens, un iekšā maz.',
      'Baked from a thin year’s grain. Heavy as a stone, with little inside it.',
    ),
  },
};
