# Hrobník

## Účel
Rychlá akční střílečka pro krátké, pokaždé jiné běhy. Hráč sestupuje souvislými patry pod farností (nebo přežívá vlny), skládá zbraně, duše, relikvie a dovednosti a mezi běhy odemyká další obsah. Závisí na uhýbání, míření a na tom, co z nabídky poskládá.

## Prostředí
Prohlížeč s WebGL 2: počítač, Legion Go S, telefon. Three.js 0.180 uložený v `navrh/lib`, vlastní ES moduly bez sestavení. Trvalý postup, kniha a volby v localStorage (`hrobnik.meta1`), hra funguje i bez něj.

## Vydávání
- Aplikace ke stažení z GitHub Releases: AppImage pro SteamOS (Legion Go S, Steam Deck) a ZIP pro Windows. Hru má v sobě, jede i bez internetu. Instaluje se jedním příkazem, který ji přidá i do knihovny Steamu. Při spuštění si tam doplní obrázky, pokud chybí.
- Novou verzi hry si aplikace stahuje sama z větve `main`: při spuštění, po probuzení a každých 15 minut, jen změněné soubory. Převezme ji na úvodní obrazovce, nikdy uprostřed běhu. Verzi, která se nespustí, vrátí zpět.
- Postup je uložený v aplikaci na daném zařízení, mezi zařízeními se nepřenáší.

## Režimy
- **Descent (sestup, hlavní):** tři patra farnosti. Každé je jedno souvislé místo s vlastním konceptem, dominantou, úkolem a asi čtrnácti pojmenovanými místy, která do sebe volně přecházejí (vzor Diablo a Path of Exile). Mříže se zavírají jen v síni bosse. Nepřátelé stojí předem v houfech, na patře jsou dva až tři houfy s vůdcem a jeden vzácný nepřítel se jménem, který má klíč od pokladny. Cestu k bossovi otevře úkol patra, ostatní odbočky jsou dobrovolné. Mapa je skutečný půdorys toho, co hráč prošel, a jde zapnout přes hru (Tab). Hlubiny a vedlejší patra zůstávají z místností.
- **Vigil (hlídka):** původní vlny na otevřené mapě, tři patra po pěti vlnách a boss. Mezi vlnami křižovatka: tři brány se složením vlny, úkolem, ztížením a odměnou.
- **Daily dig (denní běh):** stejný sestup, zbraně, znamení a povolání pro všechny v daný den, počítá se skóre.
- Zbraně, strom, duše, relikvie, skutky a kaple jsou pro oba režimy společné.

## Příběh
Prastarý kult zaživa pohřbil Smrt, na její hrob přivázal zvonek a zůstal ji hlídat. Od té doby nikdo nezůstane mrtvý a mrtvých je stokrát víc než živých. Dnes v noci zvonek zvoní. Hrdina jde po provázku dolů a rozhodne, jestli Smrt pustí ven.
- Příběh se musí dát převyprávět třemi větami. Žádná data, částky ani životopisy.
- Provázek leží na zemi a vede od vchodu k bossovi každého patra. S hloubkou se zvonek ozývá hlasitěji.
- Bossové jsou mrtví, kteří se nechtějí vrátit do hrobu. Každý má jméno podle role a jednu větu.
- Sedm stránek po řadě, každý běh s poraženým bossem odkryje další, a tři konce (`farnost.js`). Po výhrách se třemi povoláními vedou z posledního patra i druhé schody na pole pod sněhem, kde je hrob Smrti. Smrt má tvář i zbraň hrdiny.
- Konce: pustit Smrt (lidé budou zase umírat, Nell v klidu odejde), přestřihnout provázek (nikdo už nezemře, Nell zůstane navždy nemocná) a skrytý třetí, převzít její práci. Ten se nabídne, až hráč viděl oba předchozí a pohřbil všechny bosse. Každý konec má krátkou scénu na dvoře a hra po něm pokračuje.
- Hrobník pohřbil Smrt kvůli nemocné dceři Nell. Od té doby se jí nepřitížilo ani neulevilo. Nell na pravdu přijde, nejdřív se zlobí, pak řekne, co chce: aby na ni přišla řada.
- Mezi běhy se hráč vrací na dvůr. Mluví tam s Nell, se Smrtí na konci provázku a s lidmi, kteří se přistěhují (slepý kovář se střelnicí, svíčkářka, převozník). Dvůr se mění podle postupu: náhrobky bossů, květiny, zhaslé svíce, sníh, po třetím konci ráno a prázdné křeslo.
- Rozhovory mají vydržet přes sto běhů: příběhové zazní jednou, k nim reakce na skutečný běh. Z úvodu jde dál sestoupit i přímo.
- Prohra zapadá do příběhu: nikdo nezůstane mrtvý, ani hrdina.

## Průběh běhu
- Začátek: režim, povolání (7), stupeň svic, jedna zbraň ze tří.
- Každá hloubka má dvě podoby a na schodech se mezi nimi volí: hřbitov nebo zatopená ves (příliv), katakomby nebo solný důl (sůl z krystalů zpomaluje a zraňuje mrtvé), kostnice nebo zvonařská huť (odpich bronzu). Bossů je jedenáct, na každé podobě se střídají dva, ve zvonařské huti a v kostnici tři.
- Kde hrdina zemře, tam v dalším běhu najde vlastní hrob. Kdo ho vykope, bojuje se svým předchůdcem a vybere si jednu z jeho věcí.
- Běh má kolem deseti úrovní, deseti až třinácti relikvií a čtyřiceti výběrů (dřív 25, 32 a 63). Každá věc je výrazně silnější. Boss dává na výběr vlastní trofej.
- Patra a jejich úkoly: Krypty (hřbitov kolem mauzolea, rozeznít tři hrobní zvonky), Utopená ves (ulice a kostel v laguně, najít kliku a zvednout stavidlo), Katakomby (ochozy kolem šachty, třemi rumpály spustit most na ostrov), Solný důl (jeskyně se solným sloupem, dotlačit vozík s prachem k zátce), Katedrála (loď, ambit a krypta, zhasnout čtyři zastavení), Huť (pec a kanály kovu, odlít srdce zvonu a donést ho na dvůr).
- Odměny leží na místě od začátku: hlavní u důležitých míst, čtyři truhly, studna a oltář v odbočkách. Vůdci a vzácný nepřítel upustí svou tam, kde padnou. Po vyčištění místa se nic neotevírá.
- Úkoly: vyčistit, přežít, ulovit označené, držet obřadní kruh, vykopat označené hroby.
- Ztížení místnosti nebo brány (9) dávají lepší odměnu. Událostí s volbou je 13, k tomu pět vzácných (asi jedno setkání z deseti).
- Nepřátelé jsou v obou režimech stejní: horda a mezi ní těžší druhy, strážci s aurou. V kobce jich útočí najednou víc, protože je místnost omezená.
- Po patře schodiště, po výhře jde sestoupit hlouběji.

## Pravidla souboje
- Červenému útoku jde jen uhnout, zlatý jde odrazit lopatou. Každý útok má předzvěst, dotek sám nezraňuje.
- Úskok je celou dobu nezranitelný. Těsné uhýbání nabíjí sekundární útok zbraně v ruce, úskok na poslední chvíli zpomalí čas.
- Najednou smí zdálky útočit jen omezený počet nepřátel, s pořadím vlny roste. Kdo je u hrdiny déle než půl vteřiny, kousne i mimo pořadí.
- Stání na místě se trestá: po 2,6 s sahají ze země ruce, s předzvěstí a stále častěji. Kdo jen stojí, do 15 vteřin zemře.
- Nic běžného neumírá na jednu ránu: horda snese v průměru 4 až 6 zásahů, těžší nepřítel 7 a víc.
- Kopání má jedno pořadí: místo označené bílým křížem, provazem a lucernou se vykope třemi údery (mince, zdraví, truhla nebo nepřátelé), zůstane jáma jako past a jedním úderem se zasype. Tím vznikne hotový hrob s náhrobkem, který už otevřít nejde. Horda do jámy padá sama, těžší nepřítel jen po odhození nebo omráčení, bossové, strážci a létající nikdy. Vejde se 6 malých nebo 2 těžší, do 4 až 6 vteřin vylezou. Pohřbení dá žár, mince a výdrž, od 3 naráz rázovou vlnu. Vlastní hrob z minulého běhu má náhrobek od začátku.
- Výdrž: úskok, máchnutí lopatou a sekundární útok berou z jedné zásoby (28, 18, 34 ze 100) i mimo souboj, střelba a kopání jsou zadarmo. Po 0,8 vteřiny klidu se vrací. Kdo ji vybere do dna, čeká, než se z třetiny doplní. Odražený útok, úskok na poslední chvíli a pohřbení část vrátí. Zdraví a výdrž ukazují orby v dolních rozích, z první osoby malé a průhledné s obloučky u zaměřovače.
- Pohyb nepřátel: každý druh se pozná podle chůze. Kdo hrdinu teprve objevil, se k němu plíží, pod palbou a zblízka se rozběhne. Plazivec leze po čtyřech a skáče, pes krouží a skočí obloukem, šermíř přešlapuje a dělá dlouhý výpad, lovec před šípem poklekne, krysa běží v přískocích, netopýr nabere výšku a slétne střemhlav, zvoník se kymácí a s vlnou dupne, kajícník se šourá a občas se rozběhne. Nohy na zemi nekloužou, rozběh a obrat mají váhu, nízkou hráz lehčí druhy přeskočí. Předzvěsti útoků se pohybem nezkracují.
- Tempo: méně, ale odolnějších nepřátel, pomalejší pohyb hrdiny i hordy a delší předzvěst. Kdo v souboji půl vteřiny stojí, zaujme postoj: rány o čtvrtinu silnější a rychlejší návrat výdrže, první krok ho zruší.
- Souboj stojí na dovednosti: těžší nepřítel obyčejnou palbu zčásti vykryje a otevře ho úskok na poslední chvíli, odražený útok nebo střela, lopata, sekundární útok a kouzla. Různé dovednosti po sobě se zesilují. Pevné střely jdou vrátit lopatou.
- Ovladač: střelba RT, sekundární útok RB, úskok LB nebo A, lopata LT, kouzla X a B, zbraň z brašny Y, strom křížek nahoru, pohled levá páčka, mapa ☰. Všechno potřebné v boji jde bez sundání palce z pravé páčky. Popisky se přepnou podle toho, čím se hraje. Kouzla se sama sesílají jen na dotyku.
- Zdi jsou vysoké 6 až 7,5 jednotky s oblouky a branami. Shora se zeď mezi kamerou a hrdinou zasune. Podzemní patra kobky mají z první osoby klenbu.
- Žeň: série zabití zrychluje hrdinu, na konci dá mince.

## Povolání
Všech sedm povolání má vlastní strom, kouzla, břemena a svíce a k tomu jednu vlastní mechaniku boje. Musí být vidět v první půlminutě a dávat rozhodnutí každých pár vteřin. Nabídka zbraní a posil se povolání přizpůsobuje vahou, nic nezakazuje.
- **Gravedigger:** střídání. Zásah lopatou doplní komoru a požehná další rány, střelba zblízka brousí lopatu, pohřeb dá krátké vzepětí. Odpouští chyby, je pro první běhy.
- **Digger:** bijec. Lopata ho přitáhne k cíli, zásahy zblízka lepí na kabát hlínu, která tlumí rány. Třetí úder v řadě ji celou spotřebuje v drtivou ránu. Odražený zlatý útok řadu doplní.
- **Messenger:** střelec. Dokonalé přebití a zabití poslední ranou řadí vyšší převod (až pět): rychlejší palba i nohy. Minutí a zranění řadí dolů. Se zbraní nablízko řadí místo přebití závěr při plné sérii a odražený útok.
- **Bell ringer:** rytmus. Sekundární útok doznívá a v době (1,5 s) jde za zlomek ceny vypustit další, až třikrát po sobě. Zasažení nepřátelé znějí a v každé době si rozdělí zranění.
- **Widower:** mág. Zbraň nese jeden živel, úskok nebo přebití ho změní. Druhý živel na označeném nepříteli značku zažehne, šest dvojic má šest různých účinků. Kouzla má o pětinu dřív.
- **Peddler:** hazard. Mincemi vsadí na další vteřiny: silnější rány ve třech stupních, každé zabití vrací, zásah sázku zruší. Za dost zabití přijde najatá pomoc.
- **Medium:** vyvolávač. Kdo poblízku padne, vstane jako duch (nejvýš tři, se stromem pět) a bije toho, koho bije hráč. Povel je pošle na cíl, druhý je rozpustí ve výbuchu. Pohřbený se vrátí silnější.

## Arzenál
- Hrdina nese tři zbraně (až pět). Jedna je v ruce, ostatní se vznášejí vedle něj a střílejí samy asi třetinovou silou, kterou zvyšuje vlastnost Haunting.
- Štafeta: přepnutí z prázdné nebo přebíjené zbraně dá na 1,8 s rychlejší a silnější palbu. Střídat se vyplatí víc než přebíjet.
- 33 zbraní, z toho tři nablízko (popravčí meč, náhrobní palice, dva srpy). Každá má proměnu: zbraň úrovně IV a příslušná duše stupně 2, u kramáře za mince. Proměna mění chování, ne jen čísla.
- Stejná zbraň se spojí do vyšší úrovně, jiná vymění nejslabší, roztavená nechá jen duši.

## Růst v běhu
- Strom povolání roste z hrobu: 65 uzlů, tři větve po 18, dva rouby a devět uzlů v kořenech. V patnácti dvojicích jde vzít jen jeden uzel a klíčových uzlů je šest, vzít jde jeden. Celý strom stojí kolem 70 bodů, za běh jich hráč dostane zhruba 10 až 18. Bod za každou úroveň, další z odměn.
- Dvě kouzla zároveň (E a R), z libovolných větví.
- 17 vlastností, posily ve čtyřech vzácnostech. Zelené krystaly jsou zkušenosti, mince platí u kramáře.
- Brašna unese šest druhů duší do stupně 4, další druh vytlačí nejslabší. Dvojice a trojice duší tvoří 42 spojení.
- 108 relikvií, z toho 9 prokletých a 10 trofejí bossů. V jednom běhu je každá nejvýš jednou. Nové mění pravidla a spouštějí se navzájem (`dokumentace/KOMBINACE.md`).

## Postup mezi běhy
- Skutky (133) odemykají povolání, zbraně, relikvie a kusy farnosti. Konec běhu ukáže splněné a nejbližší.
- Kosti z každého běhu se utrácejí v Kostnici (12 trvalých vylepšení). Mají pomáhat, ne nahradit hru.
- Svíce: žebříček dvaceti stupňů na povolání. Výhra na nejvyšším stupni jednu zhasne a ta přidá jedno pravidlo, další je vždy vidět. Znamení (12) zůstala jen v denním běhu. Klidná obtížnost svíce nezhasíná.
- Kniha: objevené zbraně, proměny, relikvie, spojení a nepřátelé.

## Znovuhratelnost
- **Síně:** 25 velkých síní, každá část farnosti vybírá ze čtyř až šesti svých. Zrcadlí se, mění velikost a na patře se neopakují. Jejich mechanismy na sebe navazují: oheň zapálí olej, plyn i dřevo, zvon rozzuří včely a rozbije sůl.
- **Zvláštnost patra:** každé patro má jednu ze sedmi (starý tunel, zvon, stoupající voda, tma, průvod, dvě pečeti, vyhlídka). Je vidět na mapě a mění cestu.
- **Vedlejší patra:** krátké nepovinné odbočky s vlastním pravidlem a odměnou za riziko (suchá studna, hostinec mrtvých, cizí hrob, zvonice).
- **Tajná místa:** tři, dvě z nich s vlastním bossem (Provazník, Funebrák). Hra o nich neříká nic, napoví jen věta u věci samé.
- **The Long Night:** po výhře jde sestupovat bez konce. Před každým patrem se bere jedna ze tří kleteb (27), sčítají se a každá přinese odměnu. Mrtví sílí rychleji než hrdina, rekord hloubky se drží podle povolání.
- **Břemena:** každé povolání tři, jiný začátek a jedno jiné pravidlo. První po dokončeném běhu s povoláním, druhé po třech bossech, třetí po výhře.
- **Zakázky:** 48 ručně vymyšlených. Platí pro další běhy, dokud se nesplní, a každá dá památku. S sebou jde vzít jedna.
- **Setkání:** 46, z toho šest příběhů na pokračování přes víc běhů. Některé volby se vrátí o několik síní později.
- **Tajemství:** hra o nich nemluví, jen pro skutky existují: klepání na provázek, příbuzní strážci, nechat vlastní hrob na pokoji, půlnoc, slova místo semínka.
- **Semínko:** stejné semínko dá stejná patra, odměny, setkání, bosse a kletby, souboj zůstává náhodný. Denní běh na něm stojí.

## Pohled
- Odezva: každá rána je na nepříteli vidět podle síly. Slabá jím škubne, nastřádaná ho zakolísá a přeruší mu červený útok, silná ho odhodí. Těžká rána na dvě až čtyři setiny vteřiny zastaví obraz, lehká palba nikdy. Tělo odletí po směru rány a leží, dokud ho hráč nepohřbí.
- Houf: tři až čtyři tlačí zepředu, další jednou obejdou hrdinu ze strany a hned útočí, střelci si po každém výstřelu najdou nové stanoviště a stojí vzadu. Kdo čeká na řadu, stojí čelem a hrozí, nikdo nekrouží bez konce. Nikdo nezůstane viset o zeď nebo předmět. Vůdce ostatní zrychluje a jeho smrt je rozhodí. Vzácný nepřítel se jménem má jedno pravidlo: roste se smrtí okolních, zepředu po něm střely sklouznou, v polovině zdraví se rozpadne na další, nebo každý úder zopakuje.
- Na zemi nejsou kroužky. Útok hlásí postava a její obrys (červený uskočit, zlatý odrazit), plošné útoky zabarví zem, věci k použití svítí samy.
- Zaměřování: směr pravé páčky vybere konkrétního nepřítele do 35 stupňů, samotná levá do 60. Cíl se drží, dokud hráč páčku neodkloní asi o 39 stupňů nebo cíl nezemře. Cvrnknutí stranou přeskočí na souseda. Střelba bez míření bere nepřítele ve směru pohybu, natočení, jinak nejbližšího. Kurzor myši se přichytí do 1,2 jednotky. Zaměřeného pozná hráč jen podle jemného obrysu v barvě zbraně. Volba Aim assist: Off míří přesně, Strong má širší výsek.
- Shora (výchozí) a z první osoby, přepíná tlačítko pod mapou, klávesa V, Y na ovladači a volba v pauze i na začátku. Pravidla jsou stejná. V první osobě smí ze zad útočit jen dva nepřátelé naráz, zranění je o 15 % nižší a směr hrozeb ukazují oblouky kolem zaměřovače.
- První osoba je zkušební.

## Vzhled
- Na severu mapy vede schodiště do katedrály. Ve Vigil se tu Řezník, Vdova a Kat utkají s hrdinou uvnitř pečeti o poloměru 14. V Descent zůstávají ve svých síních a jsou o pětinu menší. Při nástupu používají vějíř trhlin, ledové kruhy nebo otáčivou mříž, v polovině zdraví se promění. Kamera shora plynule rozšíří záběr (obri.js, obraz.js). Vnitřní zdi a čtyři zlaté schránky jdou rozbít, nosné pilíře a okraj mapy ne.
- Omezená barevnost jako u tištěného plakátu: každý kus farnosti má jen čtyři vlastní barvy (hřbitov indigo, ves modrá s mořskou zelenou, sůl vínová s růžovou, huť ocelová s oranžovou, pole bílé a modré). Postavy vystupují v papírové a černé, sytá zůstává jen červená a zlatá u útoků a oheň. Rozhraní přebírá barvy místa.
- Modely a světlo jsou dál realistické: opotřebený kámen, kost, železo, látka, svíčky a měsíc.
- Hřbitov s hrobkami a mlhou, katakomby s kostmi ve zdech, kostnice s vitrážemi.
- Každý druh nepřítele má vlastní chůzi, nápřah, zásah a smrt. Lidské postavy i hrdina mají pohyby z volné knihovny (Quaternius, CC0), převedené na jejich kostru: šermíř drží gardu, bodá a seká, lovec natahuje luk, doktor hází a máchá holí, kajícník klečí a drápe, zvoník tluče kladivem. Nápřah musí jít poznat shora podle postoje. Pravidla ani časy se tím nemění. Hrdina má krok s oporou nohou, úkroky, zpětný ráz, přebíjení, lopatu, kotoul a látku kabátu.
- Efekty mají objem a světlo: výbuch se valí, dýmá a nechá žhavé praskliny, oheň chvěje vzduchem, blesk se větví, kouzla kreslí runy, zabití nepřátelé se rozpadnou na popel, led nebo jed podle toho, co je zabilo. Hrdina a předzvěsti útoků musí zůstat vždy čitelné.
- Když je obraz pomalý, sám postupně ubere rozlišení a jemné efekty.

- Každá část farnosti má vlastní podlahy, mozaiku uprostřed síní, zátiší u zdí a barvu mlhy v propastech. Hlavní světlo je chladné, lampy a svíčky teplé. Postavy mají vlastní světlo, aby se od podlahy oddělily na první pohled, a předzvěsti nepřátel jsou vidět i skrz efekty.

- Okolí si hráče všímá: havrani vzlétnou po výstřelu a výbuchu a před blížícím se houfem proletí kolem hrdiny ze strany, odkud jde, krysy utečou před lucernou do děr, zavinutá těla, řetězy a lustry se rozhoupou, chrliče občas otočí hlavu za hrdinou a jedna socha za patro změní pózu, když se hráč nedívá. Dřevěný nábytek a sarkofágy před rozpadem viditelně praskají a zůstanou po nich trosky. Je to jen obraz, pravidla mění jediná věc: lavice, zpovědnice a rakve jdou rozstřílet i s překážkou.

## Hotovo znamená
- [x] Běh jde dohrát od výběru zbraně po posledního bosse v obou režimech (robot).
- [x] Obrazovky jdou projít klávesnicí, myší, ovladačem i dotykem.
- [x] Robot s lidskou chybou a reakcí 0,5 s: tři kariéry od prázdného uložení, 77 běhů, 40 výher. Povolání i pohledy dohromady, z první osoby 7 z 13.
- [x] Postup vydrží: po 25 bězích (asi 8 hodin) hotovo 50 až 53 skutků z 64, Kostnice skoro plná, svíce na páté z dvaceti.
- [ ] Poslední boss na poli po posledním přitvrzení, předtím robot prohrál 2 z 28.
- [x] Více zbraní naráz se vyplatí víc než jedna vylepšovaná (12 z 16 proti 8 z 15 výher).
- [x] Snímek není znatelně pomalejší než v minulé verzi: shora v průměru 1097 proti 1010 ms (jednotlivá měření kolísají o desetinu), z první osoby 1172 proti 1178 ms (softwarové kreslení).
- [ ] Plynulost na Legion Go S a na telefonu. Vyzkouší uživatel.

## Rozhodnutí
- 29. 12. 2026: koncept Hrobník, komiksový inkoust, rychlý souboj.
- 30. 12. 2026: místo komiksového inkoustu realistická ponurá gotika a nové animace postav. Pravidla souboje beze změny.
- 30. 12. 2026: místo místností otevřená mapa, vlny a levelování mezi nimi. Důvod: hra má smysl ve velkém počtu nepřátel, v místnostech nevynikla.
- 30. 12. 2026: zdraví je číslo, ne životy, kvůli hordě a drobnému zranění.
- 30. 12. 2026: brašna na šest duší, jinak měl každý běh na konci všechny.
- 30. 12. 2026: postih za stání a kousání zblízka bez pořadí. Důvod: v první osobě horda na hrdinu nedosáhla a dalo se stát na místě.
- 30. 12. 2026: první osoba jako druhý pohled stejné hry, ne náhrada. Rozhodne vyzkoušení.
- 30. 12. 2026: převzatá verze VII (katedrála, strom povolání, kouzla, bořitelné zdi, nové modely nepřátel).
- 30. 12. 2026: kopání a pohřbívání jako vlastní prvek hry. Důvod: hrobník hroby skoro nepotkal, na 24 mapách byly 4.
- 30. 12. 2026: nové modely hrobů, jam a lopaty se střídmým detailem. Důvod: zrnka hlíny počítaná v obraze by neutáhl telefon ani Legion.
- 30. 12. 2026: přepracovaní nepřátelé, aby se nedali zaměnit (vypadali komicky a všichni jako postava v plášti). Styly boje:
  - Duelist (šermíř): blíží se po krocích, uskočí před střelou a odpoví výpadem, umí klamný nápřah. Když mine, je odkrytý.
  - Huntsman (lovec): zlatý šíp jde odrazit, déšť šípů míří na směr útěku.
  - Plague doctor: očkuje ostatní (rychlejší, hojí se) a vyvolává plazivce.
  - Penitent (kajícník): hvězda z pěti čar, otáčivý paprsek, štít pro ostatní.
  - Bell bearer (zvoník): zvon tlumí střely, lopatou do zvonu omráčí všechny kolem.
  - Wraith (přízrak): objeví se i s dvojníky, předzvěst má jen pravý.
  - Widow (vdova): klikatý steh, jehly, prsteny s mezerou.
  - Crawler (plazivec): pověsí se na hrdinu a zpomalí ho, setřese ho úskok.
  - Headless rider (jezdec): mezi nájezdy hází vlastní lebku, jde odrazit.
- 30. 12. 2026: podrobnější modely zbraní, monster a objektů a pohyb při kopání, rychlost beze změny. Během kopání se asi 0,2 s nedá střílet.
- 30. 12. 2026: texty ve hře anglicky, název ve hře Gravedigger. Popisy spojení uvádějí skutečné hodnoty z kódu.
- 30. 12. 2026: hlavní režim je kobka po místnostech, vlny zůstávají jako druhý. Důvod: vlny nenutily hrát znovu, chyběla volba cesty a objevování. Starší výhrada, že v místnostech horda nevynikne, řeší větší síně a víc útočníků naráz.
- 30. 12. 2026: všechny zbraně střílejí najednou, místo jedné hlavní. Důvod: jedna zbraň byla po pár minutách nuda.
- 30. 12. 2026: dvě kouzla a klíčové uzly, které mění pravidla. Bod za každou úroveň, aby strom něco znamenal i v krátkém běhu.
- 30. 12. 2026: trvalý postup přes skutky a kosti. Oba režimy a stavební kameny běhu jsou dostupné hned, povolání a další zbraně se otevírají prvními běhy. Odemyká se hlavně šířka, síla z Kostnice je malá.
- 30. 12. 2026: rozhraní jako náhrobky a okno s rozetou, ikony z game-icons.net (CC BY 3.0, uvedeno v nastavení).
- 30. 12. 2026: efekty počítané na grafické kartě místo kreslených obrázků. Důvod: o řád lepší vzhled a přitom při velké palbě rychlejší snímek.
- 30. 12. 2026: aplikace, která si hru stahuje přímo z `main`, místo webu na GitHub Pages. Důvod: přání uživatele, žádná závislost na Pages ani Actions.

- 31. 12. 2026: znovuhratelnost: vlastní hrob, svíce, volba cesty, méně a silnější odměny, deset bossů, vzácná setkání. Důvod: po pěti bězích už nebylo co odemykat, běhy končily se stejnou hromadou věcí a stejnými třemi bossy.
- 1. 1. 2027: povolání zůstala všechna, každé dostalo vlastní mechaniku boje místo rozdílu v procentech. Důvod: přání uživatele, se všemi se bojovalo stejně.
- 31. 12. 2026: příběh o provázku a zvonku místo úředních záznamů o přesunu hrobů a omezená barevnost místo plně barevné gotiky. Důvod: uživateli přišel příběh mdlý a vzhled generický.
- 31. 12. 2026: každá zbraň má sekundární útok s vlastním nabitím a vlastní úrovní (nahradil speciální útok se společným žárem). Nabíjí se po dobu, kdy zbraň zasahuje,  Základní i sekundární útok se vylepšují zvlášť, stupně II až V sekundárního a III a V základního něco konkrétně mění. Vylepšení je u kramáře a vždy jako jedna ze čtyř posil za úroveň. Důvod: výběr zbraní působil nevýrazně a speciální útok nebyl vidět.
- 31. 12. 2026: každá zbraň má vlastní barvu, ústí, stopu a dopad, závěr obrazu barvu efektů nepřelívá do barev místa. Karta zbraně ukazuje oba útoky živě.
- Ověřeno botem: obtížnost zůstává přibližně jako dřív, 126 až 148 zabití za minutu proti 122 až 150 (výhry 4 ze 6 shora, 2 ze 3 z první osoby, 4 z 8 se svícemi 4 a 10, vzorek je malý). Proti davu dá sekundární útok obvykle 0,3 až 0,9 síly základního, nejvýš 1,65 (dvojník na stupni V), snímek trvá stejně dlouho.
- 31. 12. 2026: příběh o pohřbené Smrti místo příběhu o 412 zvoncích bez provázku. Důvod: podle uživatele byl kostrbatý a příliš detailní, má jít snadno vyprávět, být nadpřirozený a záležet na něm má osud lidstva.
- 31. 12. 2026: Smrt pohřbil prastarý kult a hlídá ji. Tři nepřátelé (Novice, Binder, Candle bearer) hlavně ve třetím patře, boss Elder na poli před Smrtí, Shromáždění je součást kultu. Důvod: přání uživatele, konec má mít vlastního protivníka.
- 31. 12. 2026: hrobník podle vlastní předlohy (`dokumentace/hrobnik_predloha.jpg`): čtyřicátník s prošedivělým plnovousem, kožený kabát s krátkým pláštěm, bandalír s kolíky a náboji, stříbrný kříž, lopata na zádech listem nahoru, havran na levém rameni. Tvář, ruce a držení zbraně jsou změřené podle realistických předloh. Důvod: předchozí tvář působila jako panenka a ruce nedržely zbraň.
- 31. 12. 2026: mimo boj drží hrdina zbraň napříč tělem, v souboji ji má zapřenou v rameni. Havran při úskoku vzlétne a zase dosedne.
- 31. 12. 2026: boss ve vlnách, který hrdinu ztratí na víc než 23 jednotek, vystoupí ze země poblíž. Důvod: na otevřené mapě se souboj vlekl i několik minut.
- 31. 12. 2026: konec omezené barevnosti (rozklad obrazu do čtyř barev místa), mapy mají zase přirozené barvy a světlo, podlahy jsou matnější. Důvod: rozklad roztrhal odlesky na ostré skvrny a obraz byl nečitelný.
- 31. 12. 2026: kamera drží hrdinu u středu a u kraje mapy neuhýbá. Propast při chůzi drží jako zábradlí, spadne se do ní jen úskokem. Předměty hrdina obejde sám. Důvod: hrdina se zasekával a skákal po obrazovce.
- 31. 12. 2026: nikdo nezůstane mrtvý, dokud ho nepohřbíš. Těžší nepřítel po smrti leží, po osmi vteřinách vstane s polovinou sil, jeden úder lopatou ho pohřbí a nechá po něm náhrobek jako kryt. Koho zabije místnost, ten nevstane. Důvod: hra působila genericky, tohle je její vlastní nápad a vychází z příběhu.
- 31. 12. 2026: velké síně s vlastním půdorysem místo obdélníků s náhodnými předměty: regály, které se kácejí jako domino, stavidlo, hráz, zvon na řetězu, solné pilíře držící strop, licí pánev, hřbitov s otevřenými hroby, propast s mosty a dělostřelecká síň. Důvod: místnosti byly malé, podobné si a prostředí v souboji nic neznamenalo.
- 31. 12. 2026: vysoké zdi, klenby v podzemí, kopání jen jednou na označeném místě, výdrž a orby. Důvod: nízké zdi působily jako stavebnice, zasypaný hrob vypadal jako nový a akce šlo opakovat bez rozmyslu.
- 31. 12. 2026: okrajové zdi kobky jsou tenké a za nimi není hmota. Pod zemí nejsou okna. Nadzemní místa (hřbitov, ves) mají kolem sebe krajinu s cestami a lampami, vitráže má jen kaple a světlo z nich se počítá od nejbližší lampy.
- 31. 12. 2026: Hrobník má plnější šedý vous, vyšší krempu, ovázané rukavice a upravený úchop dvojky. Mlha respektuje schody, světlo bran se mění při otevření a podle lokace.

- Hrobník používá model z Meshy s herní kostrou a samostatnými úchopy zbraní. Původní podobu zapne parametr `?model=classic` a použije se i při selhání načtení.
- Povrchy kamene a nepřátel mají patinu, stíny jsou méně syté. Rozhraní používá kované obruby, tmavý kov a krvavou červeň.
- 1. 1. 2027: kobka dostala různě velké síně, víc okruhů a jednu zvláštnost na patro, rozvržení se před použitím samo zkontroluje. Důvod: patra se lišila jen pořadím místností. Výškový rozdíl uvnitř patra pravidla neumějí, propojení nahoru a dolů proto dělají tunely a vedlejší patra.

## Později
- Hroby: tři druhy podle náhrobku (prostý, bohatý se strážcem, prokletý s duší), rychlejší kopání pro povolání Digger, pohřeb bosse.
- Podle vyzkoušení: jeden z pohledů jako hlavní, případně mapa a nepřátelé upravení pro něj.
- 31. 12. 2026: pomalejší tempo a postoj. Důvod: souboj byl hlavně o utíkání. Robot, který jen stojí a střílí, vydržel 150 vteřin vlny v 8 z 12 pokusů, teď v 10 z 11, délka běhu zůstala.
- 31. 12. 2026: ovladač s novým rozložením a vlastními popisky, protože rozhraní ukazovalo klávesy i při hře na Legionu.
- 31. 12. 2026: držení zbraně podle fotky (`dokumentace/drzeni_predloha.jpg`): dlouhé zbraně dostaly pistolovou rukojeť s lučíkem, prsty se na každé zbrani zavírají až po dotyk. Důvod: ruka působila zlomeně, prsty byly válečky a procházely zbraní.
- 31. 12. 2026: strom z hrobu místo rozety a 12 nových zbraní s vlastní mechanikou. Důvod: strom se rychle zaplnil bez nutnosti vybírat a vypadal chudě, zbraní bylo málo. Podmínky odemykání zbraní jsou zhruba poloviční.
- 31. 12. 2026: další vývoj řídí `dokumentace/VIZE.md`: pohřbívání jako jádro, dvůr mezi běhy, příběh hrobníka a jeho dcery Nell, epitafy. Přání uživatele: hloubka, příběh, dokonalá hratelnost, špičková grafika.
- 31. 12. 2026: epitafy, dorážka bosse lopatou, povahy bossů a budík patra. Důvod: pohřbívání bylo jen povinnost, teď je to volba, koho pohřbít, jak a kdy. Mrtví spolu hrají: šermíř kryje kouzelníky, doktor budí ležící, zvoník jim zkracuje čas, vazač chyceného nabídne šermíři.
- 31. 12. 2026: síla v hlubinách (nad patrem 3) roste o 28 % za patro místo kubicky. Důvod: na třicátém patře čísla přestala dávat smysl.
- 31. 12. 2026: dvůr jako domov mezi běhy a konec běhu vrací na dvůr místo na úvod. Důvod: hráč má mít kvůli komu se vracet a příběh má jít dál i po prohře.
- 31. 12. 2026: nové podlahy, kapaliny, propasti a světlo na postavách. Důvod: shora byl obraz tmavý a zmačkaný, nepřátelé v něm mizeli.
- 1. 1. 2027: nová těla nepřátel, bossové viditelně změnění ve druhé fázi, vlastní chůze, smrt podle příčiny a pohřeb s náhrobkem, který vyjede ze země. Lidské tváře skládané z tvarů se zblízka neukazují. Důvod: postavy vypadaly jako figuríny a pohřbívání, hlavní čin hry, nebylo vidět.
- 1. 1. 2027: kvalita obrazu se měří hned v úvodu a skočí rovnou na správný z šesti stupňů, nejnižší je v softwarovém kreslení asi šestnáctkrát rychlejší. Hra běží skutečnou rychlostí do deseti snímků za vteřinu. Důvod: na slabém zařízení trvalo snižování desítky vteřin a hra byla zpomalená.
- 1. 1. 2027: první běh začíná s jednou zbraní, druhou dá první síň, body do stromu přijdou po druhé síni a nabídky se otevírají postupně. Důvod: systémů je hodně a nový hráč jim zpočátku nemůže rozumět.
- 1. 1. 2027: rozehraný běh se ukládá mezi síněmi a jde v něm pokračovat. Esc na dvoře otevírá pauzu. Nastavení má hlasitost, otřesy, záblesky, velikost textu, kvalitu, míření, klávesy, ovladač a zálohu postupu.
- 1. 1. 2027: mezi místnostmi se chodí, neteleportuje (kvůli provázku a pocitu z podzemí). Neznámá místnost je černá, při vkročení do chodby se rozsvítí v plné kvalitě. Důvod: náhradní střecha vypadala jako nedodělaná místnost v nízkém rozlišení.
- 1. 1. 2027: hráč má jen jednu zbraň, tu v ruce. Létající zbraně a štafeta se ruší (uživatel je nechtěl, rozmělňovaly souboj). Nalezená zbraň nahradí nesenou a převezme její stupně, stará dá duši, stejná ji vylepší. Karta ukazuje rozdíl síly proti nesené. Co dřív sílilo létající zbraně, teď posiluje duchové výstřely: Haunting je šance, že přízrak zopakuje výstřel (60 % síly). Výkon létajících zbraní přešel do zbraně v ruce (`RUKA`, kratší přebití). Tlačítko přepnutí je volné.
- 1. 1. 2027: půdorys souvislého patra vymýšlí generátor pokaždé znovu, místo zůstává stejné (hřbitov, dominanta, úkol). Pravidla: 1 boss daleko od vchodu, 10 až 14 míst, 3 až 4 odbočky, aspoň 2 okruhy, 2 až 3 vůdci, 1 vzácný nepřítel s klíčem, 4 truhly (2 mimo hlavní cestu), kramář, setkání a pokladna po jednom, 1 až 2 léčení, 90 až 130 nepřátel, slabý první houf. Složení nepřátel je téma, které se losuje. Důvod: přání uživatele, každý běh má mít nový tvar i jiný souboj.
- 1. 1. 2027: na každém patře je právě jedno tajemství (12 druhů), v každém běhu jiné. Nikde se neprozrazuje, má jednu stopu ve světě. Důvod: přání uživatele.
- 1. 1. 2027: síně a chodby v sestupu nahradila souvislá patra (`plan.js`, `planHra.js`). Plán každého patra je navržený rukou, zrcadlí se a losuje se obsazení. Důvod: uživatel nechtěl systém chodeb a místností, patra působila genericky.
- 1. 1. 2027: zdmi neprojde nikdo, ani přízrak a netopýr (působilo to jako chyba). Vzor pro patra jsou dungeony v Diablu a Path of Exile: souvislá mapa, houfy předem, žádné mříže po každé síni.
- 1. 1. 2027: původní ruchy a zvon jsou zpět (vypočtené ruchy uživateli nezněly), do podzemí se jde s jednou zbraní, druhou dá první síň. Většina síní je volná aréna: velký mechanismus mají nejvýš dvě na patře, v aréně je nejvýš pět předmětů. Důvod: v každé síni bylo průměrně 13 překážek a mechanismus, na souboj nezbývalo místo.
- 1. 1. 2027: střelba, přebíjení, sekundární útoky a zásahy zní ze skutečných nahrávek (CC0, `dokumentace/ZVUKY.md`) v obou sadách ruchů. Každá zbraň má vlastní zvuk podle toho, co to je, se čtyřmi až šesti obměnami, zásah podle materiálu nepřítele, doznění podle místa. Ostatní ruchy i zvon zůstávají. Předzvěst útoku ztiší palbu na čtvrtinu a hudbu o 9 dB. Důvod: uživateli vadily výstřely složené z tónů a šumu (zněly jako stará videohra).
- 1. 1. 2027: čistá obrazovka a klidné efekty jsou výchozí (plné jdou zapnout v nastavení). V boji zmizí mapa a tlačítka, nadpis a úkol se ukážou jen při změně. Důvod: naráz svítilo kolem patnácti ukazatelů a vlastní efekty přebíjely nepřátele.
- 1. 1. 2027: výdrž berou úskok, máchnutí a sekundární útok i mimo souboj (28, 18, 34), vrací se pomaleji (v boji 30 za vteřinu po 0,8 s klidu). Ovladač se pozná sám a při startu platí poslední použité zařízení, v aplikaci na Linuxu ovladač. Strom se na ovladači chodí po větvích (`stromPohyb.js`).
- 1. 1. 2027: svět reaguje na hráče (fyzika.js). Silné rány odhazují podle váhy, zeď zraní, srážka srazí i dalšího, obři se jen zakymácejí. Boření zvedne prach a nechá ležet kusy, tlaková vlna hne kusy, těly, lampami a svíčkami. Důvod: přání uživatele; reakce jsou fyzické a krátké, žádné nové svítící efekty.
- 1. 1. 2027: prvních pět běhů. Posily za úroveň byly jen procenta, proto každá nabízí jeden zvyk (13 pravidel po dvou stupních) a požehnání dva. Dosah sběru a štěstí se v posilách nenabízejí. Po síni následuje jen jedna obrazovka odměny. Klíčové uzly se ve výběru povolání ukazují až po třech bězích. Relikvie Zlatý zub a Svěcená voda jsou přepsané z čísel na pravidla. Příjem (Income) a úroky se v sestupu nevyplácely vůbec, teď přijdou po každé síni. Robot .5 tím vyhrál 21 ze 40 běhů, bez opravy 11 ze 40 (před změnami 12 ze 40).
- 1. 1. 2027: rovnováha podle turnaje robota (`nastroje/turnaj.js`), výsledky v závorce jsou výhry robota.
  - Křivka: zranění a život nepřátel rostou od druhého patra strměji, bossové podle pořadí vlny (`mira` v pomoc.js). Důvod: kdo přežil první patro, zbytek prošel bez odporu. Běžný hráč (reakce 0,5 s) 50 % z 50 běhů, z první osoby 46 % z 24, začátečník (0,9 s) 12 % z 25 a k prvnímu bossovi 84 %. Vítězný běh trvá kolem 21 minut.
  - Bossové: každý má vlastní násobek zranění (`BOSS_U`) a upravený život. Důvod: Zvon a Kat zabíjeli několikrát častěji než Ženich s Nevěstou. Smrt měla asi čtyřikrát víc života než ostatní a robot ji nikdy nedohrál, teď souboj na poli trvá dvě až tři minuty.
  - Zbraně: měřené samy v síni na třech patrech. Kulomet, revolver, hřebíkovačka, dvojče, brokovnice a žebro dostaly víc poškození, rozpětí kleslo z 0,81 až 1,58 na 0,81 až 1,18 času střední zbraně (bez zaseknutých běhů). Lucerna, zvonec, luk a provaz slabé nebyly, zkreslil je malý vzorek.
  - Relikvie, epitafy a další účinky s měřítkem `rel` jsou o 40 % silnější. Důvod: jedna relikvie dávala 5 až 10 % poškození a nebyla znát. Povinná ani zbytečná nevyšla žádná (375 běhů).
  - První běh: v první síni nesahají ruce ze země a není v ní úkol, na zbytku prvního patra přijdou pozdě a s radou. Důvod: kdo jen střílel, umíral na ně ve třech čtvrtinách případů. První síň projde i hráč, který neuhýbá (robot 13 z 13, skutečnými klávesami 4 z 5, pátému naživu došel čas zkoušky).
  - Přízrak jde po devíti vteřinách trefit pořád a rakev rakváře se drolí dřív, souboje s nimi trvaly i přes tři minuty. Nafouklý vybuchuje později, byl nejčastější příčinou smrti.
  - Nové zbraně a relikvie se odemykají nejvýš po čtyřech za běh, dřív jich v prvních bězích přišlo až 22 najednou.
  - Pokračování uloženého běhu vrací tytéž síně a místa ke kopání, dřív se losovaly znovu.
- 1. 1. 2027: rovnováha, druhé kolo (robot po opravě, výhry z běhů).
  - Robot neuhýbal vlnám po zemi a zkušený proto vycházel hůř než běžný. Po opravě stoupají výhry s dovedností.
  - Zranění hrdiny je jedna křivka: první patro asi o pětinu mírnější, závěr stejný jako dřív. Důvod: start s jednou zbraní a dražší výdrž. Běžný 22 z 51, průměrný s prázdným uložením 16 z 52, tedy první výhra průměrně ve třetím až čtvrtém běhu.
  - Hlubiny: síla se s každým patrem zrychluje, mrtví útočí častěji, zboží zdražuje, relikvie a úrovně zbraní zaostávají a štít pohltí jen část rány. Důvod: sestup neměl konec, robot došel na dvacáté patro a dvacet pater nedostal ránu, protože štíty se doplňovaly rychleji, než přicházely zásahy.
  - Ženich a Nevěsta: klečícího už nezvedne omráčení ani nedorazí rána, dřív se souboj mohl točit donekonečna.
  - Tajní bossové zraňují dvakrát tolik (robot jim podlehl jednou z 56 soubojů, teď sedmkrát ze 48).
  - Svíce: první jsou znát víc a poslední méně. Břemena Working hands, Hour bell a Shared body jsou mírnější, kletba On a leash má delší vodítko.
- 1. 1. 2027: plynulost. Titul nečeká na všechny díly postav (procesor do titulu z 4,5 na 2,1 s), dvůr se staví na pozadí, kvalita se volí podle změřeného času grafiky a nepovedený návrat se vrací na původní stupeň. Dřív stačilo na 60 Hz o málo překročit 16,7 ms a hra spadla o tři stupně.
- 1. 1. 2027: tvar každého patra vymyslí generátor pro každý běh znovu (boss 1, houfy s vůdcem 2 až 3, místa 10 až 14, truhly 4, tajemství právě 1). Mapa nekreslí zem, jen zdi a objekty. Zaměřený nepřítel má jemný obrys, kroužky pod nepřáteli se ruší.
- 1. 1. 2027: havran z ramene útočí na povel (klávesa G, stisk pravé páčky, na dotyku tlačítko). Má vlastní větev stromu společnou všem povoláním: základ, oslepení nebo otevřená rána, bez oddechu, krádež střel nebo hostina na mrtvých, druhý nálet a klíčový uzel s hejnem. Připravenost je vidět na něm: dokud krouží, čeká, když sedne na rameno, jde poslat. Kdo má i relikvii Raven, má pořád jednoho havrana: klove sám a povel ho na chvíli převezme.
- 1. 1. 2027: druhá zbraň smí být v brašně, prohazuje se tlačítkem (Y, klávesa Q). V ruce a ve hře je vždy jen jedna. Duše schované zbraně neplatí, aby druhá zbraň nebyla povinnost, a nezaostává o víc než jeden stupeň, aby nebyla zbytečná. Ovladač: nově připojený se vybere sám, jde zvolit i ručně, rozložení písmen Xbox nebo Nintendo a nastavení si hra pamatuje pro každý ovladač.
- 1. 1. 2027: monumentální architektura. Každé patro má dominantu, podle které ho hráč pozná: Krypty plačící anděly u vchodu do hrobky a sarkofágy, Katakomby stěny a oblouky z lebek, Katedrála anděly podél lodi, rozbitou rozetu s barevným světlem na podlaze, varhany a ukřižovaného obra nad hlavním oltářem, ves anděly napůl ve vodě, důl obra obaleného solí, huť obřím prasklým zvonem zabořeným do vlastní jámy, řetězy přes celou síň a dvěma velkými kadidelnicemi. Anděl měří přes čtyři výšky hrdiny, obr pět. Kadidelnice jde strhnout střelbou (zásah v kruhu), pára z varhan zraňuje jen mrtvé a hrdinu odtlačí, sarkofágy jdou rozbít a občas v nich někdo leží. Oltář v kapli nabízí volbu: krev za vylepšení, relikvii za body, slib (relikvie a náhodná kletba do konce běhu), nebo odejít. Modely jsou zatím z kódu, soubory z Meshy je nahradí samy.
- 1. 1. 2027: pohyby nepřátel a hrdiny z knihovny Universal Animation Library (CC0) místo ohýbaných klipů z Meshy. Skenovaní lidé a druhé podoby bossů dostali společnou kostru s 21 kostmi a nové váhy, tvar a textury beze změny. Žádná placená služba.
- 1. 1. 2027: síň trofejí na dvoře. Otevřený kněžištní výklenek v řadě s plotem, je vidět hned od vstupu a prázdný má třináct podstavců se zhaslou svící. Každý poprvé pohřbený boss tam má svou věc (krátká ukázka při návratu), u ní je počet pohřbů, nejrychlejší souboj, poslední zbraň a věta od Nell nebo Smrti. Kdo bosse pohřbil už dřív, má trofeje rovnou. Tajní bossové mají jedno společné místo bez štítku.
- 1. 1. 2027: dvůr při práci. Kovář brousí, přibyli obchodník, slepá jeptiška a alchymista, každý s pracovní smyčkou a tichým zvukem. Stěhují se po jednom podle postupu v příběhu. Dávají věc na jeden běh, bez nové měny a obrazovky: jeptiška šije tři noci rubáš (jednou přežije smrtelnou ránu), alchymista dává lahvičku, která něco přidá a něco vezme, obchodník půjčí 45 mincí za 15 kostí. Denní běh dary nemá, aby byl pro všechny stejný.
- 1. 1. 2027: tři zbraně nablízko do slotu zbraně, lopata zůstává. Důvod: uživateli chyběl pocit ze zásahu a zbraň na tělo ve hře nebyla. Meč má tři údery z různých stran a třetí dorazí omráčené (počítá se jako pohřbení) a zraněné pod pětinou zdraví (od třetí úrovně zbraně pod čtvrtinou). Palice se drží nad hlavou, čím déle, tím širší otřes, a láme krunýře. Srpy doskočí k zaměřenému, otevírají krvácející rány a po úskoku udeří zezadu. Místo zásobníku roste série, plná dá silnější závěr, dech a jednou za 16 s štít. Riziko blízka vyvažuje menší zranění (o 14 až 34 %, během úderu ještě méně) a to, že údery neberou výdrž. Odemykají se za 250 zabitých, 25 pohřbených a 12 dokonalých úskoků.
- 2. 1. 2027: každé povolání má vlastní zbraň (brokovnice, palice, revolver, ruční zvon, vdoviny slzy, dvojče, Ossuary Maw), která je vždy první v nabídce na začátku a v jeho rukou má pravidlo navíc. Ostatní zbraně zůstaly společné, jinak by se běhy rychle opakovaly.
- 1. 1. 2027: čtyři velcí bossové se v polovině souboje promění (do 2,75 s, hrdina je v bezpečí, opakovanou proměnu přeskočí úskok). Model vypráví příběh: Řezník si strhne klec z hlavy, Vdově se roztrhne závoj a ze zad vyrostou kostěné nohy, Kat ztratí pláty a rozžhne se, na Zvoníka spadne zvon a sroste s ním. Co odpadlo, zůstane ležet.
  - Druhá fáze má každá jedno pravidlo a dva nové útoky. Řezník: maska na zemi, lopata mu ji vrátí na tvář; skok a zlaté kousnutí. Vdova: poslední bodnutá noha uvízne a jde useknout; bodání a skok se sevřením. Kat: seky zůstávají v podlaze a úder do země je otevře; trojitý výpad a zlatá poprava, která po odražení podlahu zhasí. Vdovin manžel vstává už v první fázi.
  - Nový boss Zvoník (The Toller, huť a kostnice): zvon bije v pevném rytmu, tři klepnutí a úder. Před úderem se jde schovat za žok vlny, proskočit ho, nebo ho v dobu odrazit lopatou. Ve druhé fázi tři vrácené údery otevřou zvon v jeho hrudi. Trofej Bell rope.
  - Oprava: bossové v sestupu začínali omylem vždy s polovinou zdraví, takže první fázi nikdo neviděl. Teď začínají s celým, zmenšeným podle bosse (`BOSS_H`) a s nižším zraněním (`BOSS_U`). Změřeno robotem na 60 celých bězích: 47 % výher, souboj s bossem má medián 48 s.
- 2. 1. 2027: Krypty nemají houfy, ale střety: 11 až 12 situací na patro: 7 v místech a 4 až 5 krátkých na cestách mezi nimi, vybraných z jednadvaceti druhů tak, aby se co nejméně opakovaly z minulého běhu. Pořadí je první krátký boj u vchodu, jedna výjimečná událost (kostnice, pohřební průvod, poslední jízda), hlídaná rakev s relikvií v odbočce označené kříži a ohni, tiché místo s léčením a bez nepřátel, čestná stráž před hrobkou. Každý střet má začátek, zvrat a závěr. Ostatní patra mají houfy dál, střety se přenesou, až se v Kryptách osvědčí.
