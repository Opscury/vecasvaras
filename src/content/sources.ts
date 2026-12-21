/**
 * The printed sources the game quotes, copied verbatim from the digital
 * editions at valoda.ailab.lv/folklora/ (Sept 2026), with the print's
 * line-break hyphens joined — nothing else touched.
 *
 * The game never imports this. It is here so `lore.test.ts` (and, for the New
 * Year page, `src/jaungads/tables.test.ts`) can check that
 * every verse, belief and riddle the game presents as folklore really is in
 * the source it cites. Change a quote in the game and the test tells you if
 * it has drifted from its record; add a new one and it must be added here too.
 *
 * P. Šmits, «Latviešu tautas ticējumi», I–IV (Rīga, 1940–41):
 *   https://valoda.ailab.lv/folklora/ticejumi/
 * P. Šmits, «Latviešu pasakas un teikas», I–XV (Rīga, 1925–37):
 *   https://valoda.ailab.lv/folklora/pasakas/
 */

/** Šmits, «Latviešu tautas ticējumi», by record number. */
export const TICEJUMI: Record<string, string> = {
  // The plate fortunes of New Year's Eve, for /jaungads/ («Vispārīgā zīlēšana»,
  // jaunsg.htm#jaunsg2, read 22 Dec 2026).
  '10915':
    "Jauna gada vakarā liek apakš šķīvjiem dažādas lietas. Kas uzceļ atslēgas, būs saimnieks, kas koka gabalu, tas mirs, kas kroni, tas precēsies, kas bērza zaru tas dabūs pērienu, u. t. t. [Sal. Ziemas svētki.] /R. Bērziņš, Džūkste./",
  '10918':
    "Jaungada vakarā uz galda zem apgāztiem šķīvjiem saliek dažādus priekšmetus, kā atslēgu, maizi, gaļu, drēbes gabalus, zemi u. t. t. Tad katrs no mājniekiem iet un paceļ vienu šķīvi. Ja kāds uzceļ atslēgu, tas būs saimnieks, ja maizi, būs bagāts, ja zemi, tad mirs. /K. Corbiks, Jelgava./",
  '10919':
    "Jaungada naktī zem viena šķīvja jāpaliek laulības gredzens, zem otra ogle, zem trešā zeme, zem ceturtā nauda. Kas grib uzzināt savu likteni, tam divpadsmitos naktī viens no tiem šķīvjiem jāpaceļ. Ja zem tā ir nauda - tad būs bagātība, ja laulības gredzens - precības. /K. Corbiks, Kroņa-Vircava./",
  '10921':
    "Jauna gada naktī pareģo nākotni šādi: ņem četrus šķīvjus, zem tiem paliek maizi, kas nozīmē Dieva svētība, gredzenu - līgava vai līgavainis, atslēgu - saimnieks un skaliņu - zārks. Katram dalībniekam jāceļ trīs reiz, ko uzceļ, tas piepildās. /K. Briežkalns, Dole./",
  '10924':
    "Jaunā gadā jānoliek 4 tasītes. Zem pirmās noliek smiltis, zem otras maizi, zem trešās naudu un zem ceturtās gredzenu. Pēc tam viens iet celt šķīvīti augšā. Ja uzceļ pirmo šķīvīti, tad viņš mirs, ja otru, tad būs laba raža, ja trešo, tad paliks bagāts, bet ja ceturto, tad apprecēsies. /I. Ābele, Valle./",
  // Quoted for its last sentence, which is the apjumības wreath: «Pļāvējam
  // bija jānovij vaiņagi no pļaujamās labības, Jumja ņemot.» The rest of the
  // record is Skuja's long account of the custom, kept whole so the sentence
  // can be read in it.
  '11989':
    "Pēc seno latviešu domām Jumītis dzīvoja tikai labībā, un tam saimniekam, kura labībā viņš mājoja, auga braša maize. Tādēļ bija jāpamet arvien drusciņa labības, lai Jumi pielabinātu un lai viņš druvas neatstātu uz visiem laikiem, jo ja vienu vien reizi tīrums bija atstāts bez labības škumšķina, tad Jumītis bija sasirdīts un viņš vairs neatgriezās. Tādā kušķītī Jumis pārdzīvoja ziemu. Nu ņēma un sasēja šo salmiņu rogas kopā, jumtiņa veidā, no kā, domājams, viņš arī savu vārdu dabūjis. Tagad Jumim bija sava māja gatava. Sāka rakt zemi, pie Jumja saknēm. Ja kukaiņi, kuri parādījās pie rakšanas, steigšus vien bēga atpakaļ, tad tas nozīmēja uz priekšu visu labu: arī citu gadu tiem pašiem pļāvējiem bija jāpļauj tās pašas druvas; turpretim, ja bija otrādi, tad citu gadu daži darbinieki pietrūka. Jeb arī visi pļāvēji svieda savas izkaptis par kreiso plecu. Kura strādnieka izkapts tālāk aizskrēja, to izprecēja, ja bija sieviete, un ja bija vīrietis, tad tas nomira. Labāk teikt, ka pēc katra savādāka atgadījuma, pēc katra savādāka priekšmeta latvietis kaut ko tēmēja. Vai nu pļāvējam salūza izkapts barā, atradās akmens, rupucis, zaķēns, visur mūsu senči redzēja Dieva pirkstu! Pļāvējam bija jānovij vaiņagi no pļaujamās labības, Jumja ņemot. /A. Skuja, Mālupe./",
  '11990':
    "Kad beidz rudzus pļaut, tad gūn Jumi. Atstāj tīrumā pēdējos rudzu steibrus un appušķo to ar puķēm. Mājas saimniekam pasniedz vārpu vaiņagu un jostu. Jumi gūnot dzied šādu dziesmu: Jumi dzynu visu dīnu Pa tū lelu teirumeņu. Jumis saucja, Jumis klīdzja, Kur palyka Jumaleņa? Atsasaucja, atsaklīdzja Teirumeņa galiņā. Pļaunīt, muni pļuovējiņi, Kaušu uozi vokoram. As nūguoju gūvu slauktu, Gauži raud muns uozītis. Neraud' gauži, muns uozīti, Ar pļuvotjom samaluovu. /P. Š., Skaista./",
  '11991':
    "Beidzot pļaut, runā par Jumja saņemšanu, parasti tā runā, kad beidz rudzus pļaut. Par Jumi saukuši pēdējo kūlīti, arī tieši pašu pēdējo sauju. Divas vārpas, kas saaugušas uz viena salma, arī saukuši par Jumi. Jauni ļaudis centušies atrast tādas saaugušas vārpas, tā esot zīme, ka tādas vārpas atradējs ātri apprecēsies. Par Jumi saukuši arī tos dzīvnieciņus, kas bēguši ārā no pēdējā bara. Arī tārpiņus un visādus vagulīšus, kas bijuši zem pēdējā kūļa, saukuši par Jumi. Beidzamo bara daļu pļāvuši steidzīgi no visām pusēm, lai Jumis neizbēgtu. Bieži no pēdējā bara bēg peles, vardes un citi kustoņi, tos tad arī saukuši par Jumi. Ja atrastais kukainītis bijis skaists, tad meitas teikušas, viņām būšot skaisti vīri. Ja saka: \"Mēs jau sajēmām Jumi\", tad tas nozīmē, ka beiguši pļaut. /B. Eriņa, Latgale./",
  '11992':
    "Pļaujas beigās lauka vidū atstāj nenopļautu mazu pauguriņu. Atstātos rudzos pļāvēji izravē visas nezāles, un saimnieks vai vecākais puisis vārpas sasien mezglā. Katrs pļāvējs izvēlas sev vienu stiebru un vēro, vai kādi sabaidīti kukainīši pa to nerāpuļo. Ja atrod kādu kukainīti, kas kāpj uz augšu un paslēpjas sasējumā, tad neprecējies apprecēsies, precēts dabūs kādu mājas lopu. Pēc šī kukainīša izskata vēro par nākamo līgavu jeb dabūjamo mājas lopu; pēc gaitas par gaidāmā notikuma ātrumu. Ja kukainītis drīz atgriežas, viss paliks bez pārmaiņām. Ja kukainītis nokāpj zemē, kas notiek ļoti reti, tad zīlētājam jāmirst. Pēc katras pļāvas beigšanas apsēstas un piemin Jumi, lai nākošā gadā nesāpētu mugura. Jumi izrauj, nes mājā, vai noliek pie statiem. Viņu paglabā klētī, tad rodas svētība, pilna klēts labības. /P. Retelis, Latvis, 1930. g. 21. aug./",
  '11998':
    "Jumja vārpu vajagot glabāt klētī aiz sijas, tad tur guļot klāt pūķis, kas velk bagātību klētī. /Atpūta, 1932, 404, 21./",
  '12002':
    "Kur, Jumīti, tu gulēji Šo garo vasariņu? - Tīrumiņa vidiņā Zem pelēku akmentiņu. /LD 28543. Sal. 28513-59./",
  '18623':
    "Maizes kukuli nekad nedrīkst likt ar virsējo garozu uz leju, jo tad Dievs soda ar badu. /V. Bērziņa, Priekule./",
  '19325':
    "Pie mums [Vidzemē] citiem saimniekiem ir elkadievi, ko sauc par mājas kungiem. Šiem ir mājas vieta vai kādā kokā, vai kādā vecā krāsmatā, vai sētmalā, vai pašu laukā kādā akmenī. Šās vietas ir cienījamas saimniekam, kas mājas kungus tura, un tur citi nedrīkst pieiet klāt. Pats saimnieks tur tos mielo, upurus nesdams, Jurģa dienā, Miķēļa dienā un vēl daudz citās dienās. Brandavīns un jauns alus šiem gauži patīkot, un to izlej tai cienījamā vietā. Cits noslaktē gaili un ierok turpat līdzās, un cits atkal dzīvu gaili ierokot zemē. Blēņu ticīgi ļaudis saka: šie mājas kungi esot ļauni gari, ko vajagot apmielot, lai pie mājas nedarot nekādu skādi. /Latv. ļaužu draugs, 1836. 81./",
  '19340':
    "Katru reiz, kad liek uz galda bļodu, vajaga ar karoti drusku ēdiena nomest zemē Mājas kungam. Vecos laikos katrreiz, darbu sākot un beidzot, vajadzējis dot ziedu Mājas kungam, kuru cienājuši vai nu mājinieki mājā vai visi radinieki pie kāda koka. Ja saimniece vāra kādu ēdienu jeb cep maizi, pirmais kumoss arvien bijis jādod šim garam. Ja svinējuši Ziemassvētkus, Jāņa dienu jeb citus svētkus, jeb vīkšuši kādas bēres vai kristības, garam bijis jāatmet gardākais kumoss, labākais dzēriens. Ja tas nav ievērots jeb arī aizmirsts, tad Mājas kungs uzsūtījis lielu nelaimi, pat nāvi. /F. Brīvzemnieks, 1881, VI, 207./",
  '24910':
    "Ēdat, govis, purva zāli, Nedzeŗt purva ūdentiņu: Velna bērni piebradāj'ši Spalvainām kājiņām. /LD 28994./",
  '28643':
    "Kad dažkārt mazi uguntiņi purvu virsū rādās, tad saka, ka vells caur tādām svecēm ļaudis gribot pievilt. /W. Maczewski, Spred. gr. 1793, 698./",
  '28650':
    "Ja nakti purvainās vietās parādās maldugunis (spīgaiņi), tad sagaidāms pērkona negaiss. /V. Greble, Litene./",
  '32406':
    "Gaiļi ar dziedāšanu varot padzīt velnu un viņa garus . Tiklīdz gaiļi pret rītu sākot dziedāt, viņam jāejot projām . Tādēļ arī ļaudis tic, ka agrāki nevarot izceļot, kamēr vēl gaiļi neesot dziedājuši, jo tad varot būt droši no velniem un ļauniem gariem. /P. Einhorns, 1627./",
  '21224':
    "Ja mīklas min, tad velns aiz stūra klausās. /H. Siliņa, Penkule./",
};

/**
 * Chapter two, «Veļu laiks»: the records the chapter is built on, copied
 * verbatim from valoda.ailab.lv on 4 Dec 2026 (line-break hyphens joined,
 * nothing else touched; 32517 and 32518 keep Šmits' Latin with his Latvian
 * translation). `velulaiks.ts` cites them; `velulaiks.test.ts` checks every
 * quote against this text.
 */
export const TICEJUMI_VELU: Record<string, string> = {
  '11995':
    "Miķēļa dienā saimnieks sasauca visus mājas ļaudis, arī tos, kas nebija viņa maizē. Pats sēdēja galda galā ar vārpu vaiņagu galvā, ko meitas viņam bija uzlikušas. Galdā bija kāposti ar svaigu cūkas gaļu un arī šņabis. Pirmo šņabi palēja zem galda, tāpat arī pa kumosam gaļas un plāceņa - Jumim. Apēda, zināms, suņi. /Zemes spēks, 1928, 176./",
  '19470':
    "Mārtiņu vakarā katra meita nober zemē sauju graudu, ienes istabā gaili un palaiž vaļā, - pie kuras čupiņas tas sāks ēst, tā meita pirmā apprecēsies. /K. Corbiks, Valgunde./",
  '19479':
    "Priekš kādiem pāra desmit gadiem Mārtiņu vakaru tā svētīja. Saimnieks ņēma gaili, nonesa uz zirgu stalli, piestājās pie viena zirga un apcēla gaili zirgam visapkārt riņķī, pret sauli, nevis pa saulei. Kad tas bija izdarīts pie visiem zirgiem, kas tai stallī atradās, tad saimnieks nokāva gaili, turēdams to pāri par sieku ar auzām un iztecinādams turpat tās asinis. Tās auzas ar asinīm izbēra silē, ka visi zirgi no tām dabūja ēst. Bet ar gaiļa asinaino galvu un kaklu apsmērēja staļļa stenderes un palodi, un uz durvīm uzvilka krustu. Tad pataisīja gaili namā gatavu ēšanai, ņēma plāceni un krūzi ar jaunu uzrūgušu alu, aiznesa visu atkal uz stalli un uzlika turpat uz plaukta, kas taisni tādēļ bija taisīts. Rītā agri priekš gaismas saimniekam ar visiem mājas puišiem vajadzēja stallī sanākt, turpat gaili un plāceni apēst un alu izdzert. Tāpat darīja lopu kūtī, tik tur kāva ne gaili, bet katrā kūtī vienu vistu, un saimniece līdz ar mājas meitiešiem apēda. /K. Šilings, 1832. g., Tirza./",
  '19480':
    "Mārtiņvakarā jāņem kukulis maizes un jāiet uz zirgu stalli. Tur jānokauj gailis un ar viņa asinīm jāaptraipa katra zirga kreisā pakaļkāja. Pēc tam maizes kukulis ar gaili jāapnes zirgiem apkārt, tad zirgiem nesitīsies nekāds ļaunums un viņus nejās lietuvēns. /L. Kārkliņa, Dzelzava./",
  '19489':
    "Mārtiņa vakarā jaunekļi pārģērbjas un staigā apkārt dāvanas lūgdami, kuras tad visi kopā nolietā. /A. Hūpelis, 1781./",
  '19490':
    "Mārtiņa vakarā, tad iet vīrieši pa ciemu, kažokus ļaunā pusē apgrieztus apģērbušies un apjozušies ar jostām no salmiem pītām, un arī tāda pate aste pakaļā; viņi tā iet bērnus baidīt, lai pātarus mācās un vecākiem klausa. /No Kolkas jūrmalas. \"Ziņas un stāsti par Dieva valstības lietām.\" IV, 1852. Aizliegts izd./",
  '19497':
    "Ja Mārtiņvakarā nāk Mārtiņbērni, tad pirmie nav laižami iekšā, jo tie nav īstie. /A. Bērziņa, Aloja./",
  '25524':
    "Rijā mēdz uzturēties velns; bērni vieni tāpēc bīstas rijā iet. /J. A. Jansons, Jelgava./",
  '25529':
    "Nāc ārā, rijnieciņ, Ko es tev parādīšu: Redz kur tava dvēselīte Vidū gaisa lidināja. /LD 31581 - 7. 31609 - 10./",
  '25530':
    "Apkūlību ēšana un dzeršana uz rijas krāsns tikusi rīkota Rijas kungam par godu, kas vienmēr dzīvojot rijā. Tādas viesības varēja būt arī lielākas un no rijas pāriet uz istabu. Parasti vārījuši biezputru, lai nākošā gadā attiecīgā raža būtu biezāka. /B. Eriņa, Latgale./",
  '32489':
    "Pa rudens vakariem nevajaga pārāk stipri runāt, jo tad varot iztraucēt veļus. /K. Corbiks, Kroņa-Vircava./",
  '32500':
    "Veļu laiku, novembra mēneša miglas, sauc pie mums par garu laiku, gariņiem, arī gariem. /R. Straudovskis, Lielplatone./",
  '32502':
    "Vecumnieki skaitīja veļu laiku no Mārtiņiem līdz 12. decembra dienai. /M. Ziķēns, Vecumnieki./",
  '32509':
    "Veļu-laiks, zemlika, jeb Dieva -dienas tika svinētas četras nedēļas, no 29. sept. līdz 28. oktobrim. Šai laikā nedarīja nekāda darba, sevišķi nekūla labības, domādami, ka veļu laikā kulta labība nedīgst. Viņi sataisīja visādus ēdienus un nolika tos zemē atsevišķā rūpīgi izslaucītā istabā. Vakarā tur iegāja mājas - tēvs ar degošu skalu rokā un sauca skaļā balsī savus mirušos vecākus, radus un draugus, lai tie nāktu ēst un dzert. Ja skala turētājs dabūjis kādu garu redzēt, tad domājuši, ka tam drīzumā jāmirst. Kad nu vērojuši, ka uzlūgtās dvēseles jau bijušas paēdušas, tad saimnieks pārcirtis skalu ar cirvi uz sliekšņa un licis, lai gari iet atkal atpakaļ, bet lai neiet pār tīrumiem. /C. Tetsch, Curlāndischer Kirchen-Geschichte, 1767, I, 32-33./",
  '32510':
    "Latvieši svin svētkus mirušajām dvēselēm par piemiņu no trim līdz piecām nedēļām, iesākot Miķeļa dienu. Šai laikā neviens vakaros nestrādā. Kā paliek tumšs, tūliņ iet visi gulēt, lai netraucētu senču garus, kas tad staigājot pa viņu mājām. Pat ja dzird troksni klētīs un staļļos, viņi nerīda suņus, ko, zināms, prot izlietot zagļi sev par labu. Pēdējā svētku vakarā tiek daudz dzerts, bet arī gariem nolikts bagātīgi klāts galds priekšistabā, kur aizdedz arī skalu vai sveci, no kā dažreiz izceļas ugunsgrēks. Prātīgākie latvieši gan par to ierašu smejas, bet taisa svinības tomēr līdz. /J. Petri, Neuestes Gemāhlde von Lief- und Ehstland, 1809, 479./",
  '32512':
    "Mirušo dvēselēm tiek sevišķi svētki svinēti, kur ikkatru sauc vārdā un uzaicina ēst un dzert. Pēc dažām stundām viņas atlaiž un lūdz mājai un laukiem nekaitēt, bet tos sargāt un par tiem gādāt /K. Rusvurms, Baltische Monatsschrift, 1861, 141./",
  '32517':
    "\"Inducti similiter a nostris variis in locis, ut a superstitione quadam desisterent epulum praebendi animis mortuorum pascendis; quo pro suis quisque opibus apparato cibo effundit primo aquam sub mensa, tum cochlearia erigit in patinis, tum deinde et cereas inter prandendum etiam media luce acendit, ad extremum ad tumulum escis mortui nomen per sortilegium inclamat escasque relinquit in vasculis, ut noctu mortuorum animi prodeuntes habeant quo sese alant, cum interim praesto sint canes et quae parata sint devorent, illi vero confecta putent ab animis.\" \"Tāpat mūsējie viņus dažās vietās pamācīja, lai viņi atmestu kādu māņticību: mirušo dvēselēm dot ēdienu, kur katrs kā spēdams sataisa ēdienus un vispirms izlej pagaldē ūdeni, tad ieliek stāvu bļodās karotes, tad ēdot aizdedzina gaišā dienā vīrāku un vasku sveces, pēdīgi aiznes ēdienus uz kapu, pēc zīlēšanas piesauc mirušā vārdu un atstāj tur traukos ēdienu, lai naktī mirušo dvēseles pārnākdamas varētu ēst. Par to laiku tur jau gadās suņi, kas ēdienus norij; bet viņi domā, ka dvēseles tos apēdušas.\" /Rīgas jezuiti no Latgales, 1598.g./",
  '32518':
    "\"Die vero animarum in domos suas animas suorum advocantes nominatim quamlibet paratoque prandio eis exprobrant, quod ab eis non fuerint defensi a bestiis, tonitruis et aliis damnis; quo facto proponunt eis panem cum cerevisia, invisibiles tractantes; quae tandem in ignem abjicientes scopis domum undique verrunt, animas accersitas inde expellentes; arreptaque securi hine inde parietes domus secant, ne quae alicubi haereant. Quibus hoc modo pulsis, ipsi sine mensura ethnico more epulantur.\" \"Dvēseļu dienā viņi aicina savās mājās savēju dvēseles, saukdami katru vārdā, un sataisījuši maltīti pārmet tām, ka neesot sargājušas no meža zvēriem, no pērkona un citām nelaimēm: pēc kam viņi tām piedāvā maizi un alu, cienādami neredzamās dvēseles. Pēdīgi viņi met visu ugunī un izslauka māju no visām pusēm ar slotām, dzīdami pieaicinātās dvēseles atkal projām. Tad ar cirvi viņi šur tur aizcērt mājas sienas, lai dvēseles kur nepaliktu karājamies. Kad nu viņas ir tā aizdzītas, tad viņi paši dzīro bez mēra pēc pagānu ierašas. /Rīgas jezuitu ziņojums no Latgales, 1606.g./",
  '32521':
    "Katru gadu oktobra mēnesī viņi izrīkojuši mirušo dvēseļu mielojamos svētkus, kad sataisījuši visādus ēdienus, nolikuši tos kādā istabā zemē. Tur iegājis pats saimnieks un, rādīdams mirušiem uguni, saucis mirušos pie vārda un aicinājis ēst un dzert. Ja šīs uguns rādītājs esot redzējis kādas dvēseles, tad viņam tai gadā bijis jāmirst; ja viņš nekā neredzējis, tad viņš vēl droši visu gadu nodzīvojot. Kad nu domājis, ka dvēseles jau diezgan ēdušas, tad viņš uz sliekšņa pārcirtis ar cirvi uguns rādāmo skalu, un licis dvēselēm , lai tās ietu savu ceļu, jo esot diezgan ēdušas un dzērušas. Bet lai ejot pa ceļu, nevis pa rudzu lauku, ka nesaminot saknes un lai nākamā gadā neizceltos neraža. /P. Einhorns. 1649./",
  '32530':
    "Šie svētki iesākas ar Miķēļa dienu un velkas trīs, citos apgabalos piecas nedēļas. Par šo laiku netiek nevienā zemnieku mājā vakaros strādāts. Kā paliek tumšs, tā visi iet gulēt, bet ceļas agri augšā, lai pabeigtu nokavētos darbus. Naktī visiem vajaga būt klusu, lai netiktu traucētas mirušo dvēseles, sauktas par pauriem jeb iļģiem, kas šai laikā staigājot pa savām agrākām mājām. Viņi nākot vakaros no kapsētām un ejot uz rīta pusi atkal atpakaļ. Ja arī dzird troksni klētīs, staļļos un kūtīs, nedrīkst pucināt suni, ko gluži labi prot zagļi izlietot. Pēdējā svētku vakarā tiek sevišķas dzīres sarīkotas, kur ļoti daudz tiek dzerts. Priekšnamā, rijā jeb pirtī vēl klāj savu galdu gariem, kur saliek ēdienu, aizdedz sveces un tad paši iet gulēt. Tur tad sanāk nabagi, kas šos ēdienus apēd... Rītā saimniece dzen savus garus atkal pie miera. Viņa staigā visapkārt ar vienu aizdegtu skalu un dzenā garus ar otru skalu. Tā viņa apstaigā visas ēkas. Arī uz kapiem tai laikā notiekot dzīva kustība. Lai gari, pa naktīm staigādami, atrastu tumsā ceļu, tad uz kapiem noliek skalu saini. Daži latvieši gan paši smejas par to ierašu, šos svētkus viņi tomēr svētī. /Wo'chentliche Unterhaltungen, 1895, 200-204./",
  '32531':
    "Rudens laikā lielas dzīres sataisa un mirušos sauc pie vārda, lai nāk, lai ēd un dzer; un kad domā, ka viņi labi piepildījušies, tad ar slotām un kokiem atkal izdzen no mājas laukā. /K. Šilings, 1832.g., Tirza./",
  '32542':
    "Mārtiņu vakarā tikuši cepti pīrāgi un vārīta biezputra ar gaļu. Tad nākusi veļu mielošana. Veļus aicinājuši pie mielasta un no tiem izlūgušies svētību Andreja dienas un pēc tam jauno Ziemassvētku vakarā. Ja ēdiens visu nakti bija stāvējis neaiztikts, tad nekādas svētības nevarēja jaunā gadā cerēt. Ja ēdieni bija ēsti, tad visi mājas ļaudis apsēdās ap galdiem saukdami: \"Ēdiet, dzeriet, Veļu mātes svētīti, nīkstiet, putiet raganas burvji!\" Ja ēdieni nebija ēsti, tad saime klusām atstāja riju, tikai saimnieks ar saimnieci palika, ēdienus nokrāmējot. /Etn. 1891, I, 62. J. Ziķēns, Vecumnieki./",
  '32546':
    "Veļu laikā ziedoja dažādiem dieviņiem, kuri dzīvojuši dažādās vietās. Zirgu dievs uzturējies uz zirgu staļļa, kūlēju jeb Rijas dievs mājojis rijā uz vai aiz krāsns, citi dieviņi sagruvušu ēku lielajās akmeņu kaudzēs vai arī lielos, vecos kokos, kuriem izpuvuši vidi (serdes). No visiem ēdieniem, ko veļu laikā vārīja, dieviem ziedoja vispirms, iekām vēl neviens nebija baudījis; to izdarīja saimnieks pats, nolikdams ēdienus dieviņam dažādās vietās, tā ka neviens to neredzēja un nemanīja. Ja dieviņi bija baudījuši, tad saimnieks priecājās, bet kad ēdiens nebija aiztikts vai trauks apgāzts, tad bēdājās un teica: \"Dieviņš dusmojas.\" /J. Bēdulis, Rundāle./",
  '32568':
    "Veļu laikā (ap Mārtiņiem) nav brīv izbraukt ceļā, jo tad varot satikt garus, kas cilvēku samaitājot. /I. Jansons, Īle./",
  '32570':
    "Veļu laikā jāapkopj kūtis, jāapmet pamati u.t.t., tad tās ziemu ir siltas. /I. Jansons, Īle./",
  '32591':
    "Pie kapsētas vārtiem sagaidot jauno kapu iemītnieku Veļu māte, kas pazemē dzīvo un kapu atslēgas glabā. /J. Dāvids, Biksere./",
};

/** Šmits, «Latviešu pasakas un teikas»: the passages quoted or drawn on. */
export const TEIKAS = {
  /** XV, «Kalni» 14, «Naudas kalns» by Vecpiebalga (Dzintariņš, «Balss», 1896, 16). */
  alauksts: "Jau agrāk velns bijis nodomājis pār Alauksta ezeru tiltu taisīt, bet tikai ar tādu nolīgumu, ka deviņi pār to var pāriet, bet desmitam Dievs to neļāvis. Tagad Dievs bijis mierā un velns apsolījies vienā naktī, pirms gailis dziedās, tiltu uztaisīt. Naudas mucu atstājis uz krasta, bet lai Dievs to nepamanītu, uzbēris vienu cepuri zemes un tad aizsteidzies pie darba. Dievs, redzēdams, ka viņa nodoms, velna naudu paņemt, neizdosies, apaudzējis tās zemes, kuras velns uzbēris uz naudas mucas, ar kokiem un zāli tā, kā to vietu vairs nekā nevarējis pazīt, un tad lai velns nevarētu tiltu uztaisīt, gājis gaili celt. Velns pa to laiku strādājis vienos sviedros. Pielasījis vienu klēpi akmeņu un iebēris ezerā. Tāpat arī otru. Ar trešo jau bijis ezera tuvumā, tad gailis dziedājis.",
  /** X, «Velna uzdotās mīklas» 2 (A. 812), Valtenberga parish, Valmiera district. */
  devilsRiddles: "Došu jums abiem mīklas minēt, un kurš nevarēs atminēt manas mīklas, to ņemšu līdz. Kas ir saldāks par medu?\" jautā viņš dēlam. \"Miegs.\" \"Jā, bet kas ir mīkstāks par spilvenu?\" \"Mātes klēpis.\" \"Arī pareizi. Tu esi brīvs un vari iet.\" Tagad melnais kungs liek čigānam minēt. \"Kas skrien ātrāki par vēju?\" jautā melnais kungs čigānam. Tas paskatas uz savu veco, stīvo zirgu un uz to ar džindžālu rādīdams saka: \"Mans zirgs.\"",
  /** VII, «Pateicīgie kustoņi» 19 (A. 554): the Devil's bridge falls at cockcrow. */
  bridgeAtCockcrow: "Noskārta velns: pāri gan netiks šai jūŗai, loba tad atpakaļ, atvilka visu nocirsto mežu un sāks tikai tiltu celt jūŗai pāri. Uzcēla tiltu, dzinās krauklim pa jūŗu pakaļ, te itin piepēži gailis iedziedājās. Tūliņ sabruka tilts un velns vidū jūŗā noslīka.",
} as const;

/** Riddle collections, each riddle as printed with its answer. */
export const MIKLAS = {
  /**
   * I. Kalniņa, «Latviešu tautas mīklas – lieliem un maziem» (Avots, 2015), as
   * reprinted at e-biblioteka.lv/latviesu-miklas-berniem/miklas-par-dabu/.
   */
  kalnina2015: ['Bez kājām, bez rokām, bet durvis attaisa. (vējš)'],
  /**
   * «Latviešu bērnu folklora», as reprinted in D. Kindzule, «Latviešu tautas
   * mīklas» (Rēzeknes pamatskola, 2022), riac.lv — nos. 11, 23 and 40.
   */
  bernuFolklora: [
    'Bez roku, bez kāju Tiltu taisa. Sals',
    'Vīrs niķu, niķiem, Svārki stiķu, stiķiem, Kaula deguns, gaļas bārda. Gailis',
    'Kas saldāks par medu un stiprāks par lauvu? Miegs',
  ],
} as const;
