# Masterplan Gravedigger

Živý dokument. Kdo na hře pracuje, začíná tady. Zadání uživatele z 2. 1. 2027: zvednout kvalitu samotného hraní, ne přidávat obsah. Hlavní laťka: každý výstřel radost, každá výprava jiná, každý boss zážitek, každá smrt důvod začít znovu.

## Kdo co dělá
- **Claude:** hratelnost, souboj, nepřátelé, generování pater, rozvoj postavy, příběh a motivace, technika, výkon, zkoušky, napojení modelů, ukládání.
- **ChatGPT (Astra):** výtvarné vedení (`VIZUALNI_BIBLE.md`), modely z Meshy, architektura, materiály, světla, atmosféra, vzhled zbraní a rozhraní.
- Požadavky na grafiku se píší do `POZADAVKY_GRAFIKA.md`. Hotové modely a jejich postup jsou v `MODELY_SEZNAM.md`.
- Ověřené změny jdou rovnou do `main`. Před každou úpravou načíst aktuální `main`, cizí změny nikdy nepřepsat.

## Nedotknutelné
Základ pohybu, rychlost a ovládání hrdiny. Oba pohledy kamery. Telefon, klávesnice, myš i ovladač. Uložené hry. Červená a zlatá patří útokům nepřátel. Žádné kroužky na zemi, neon ani další ikony, panely a hlášení. Nová mechanika jen tehdy, když ji neumí rozšíření té stávající.

## Současný stav (měřeno 2. 1. 2027, verze ce80e14)
Robot, 351 běhů s vlastní zbraní povolání:

| Co | Hodnota | Co to znamená |
|---|---|---|
| Bojů na prvním patře | medián 11 (8 až 13) | moc a stejných |
| Délka boje v síni | medián **6 s** (2 až 21) | než se situace rozvine, je konec |
| Zranění v boji | medián **0 %** zdraví | polovina bojů hráče neohrozí |
| Boje celkem na patře | 95 s z asi 5 minut | většinu času se chodí |
| Boss prvního patra | medián 35 s | na tři fáze krátké |
| Podíl boje v celém běhu | 40 až 47 % | |
| Proměna zbraně (`EVO`) | 1,1 za běh, hlavně na konci | v prvních deseti minutách ji hráč nepotká |
| Relikvie | 9 až 11 za běh | na prvním patře 3 až 4 |
| Výhry robota | 42 až 48 % | obtížnost celkem v pořádku, jen špatně rozložená |

Robot hraje bez chyb v míření a bez nudy, člověk dostane víc ran a chodí pomaleji. Čísla proto slouží k porovnání verzí, ne jako popis pocitu.

## Největší slabiny
1. **Stejné boje.** Houf je vždy chumel (horda a jeden dva těžší), který se probudí a běží. Neliší se rozestavení, úkol ani průběh.
2. **Rytmus patra.** Jedenáct krátkých soubojů bez stupňování, mezi nimi chůze. Chybí riskantní odbočka, ticho a jedna událost, na kterou se vzpomíná.
3. **Sestava se nepozná včas.** Kombinací je hodně (42 spojení duší, 33 proměn, přes 90 relikvií), ale na prvním patře skoro žádná nezmění, jak se hraje.
4. **Zbraně se liší čísly víc než způsobem hry.** Nejvíc to platí o brokovnici, revolveru, lucerně, biči a kose.
5. **První boss** je rychle po smrti a aréna se během něj nemění.

## Co už hra má a má se využít, ne dělat znovu
- Pohřbívání a epitafy (`mrtvi.js`, `jamy.js`, `epitafy.js`), návrat nepohřbených, jámy jako past, pohřbení zaživa.
- Duše, spojení a proměny (`zbrane.js`: `EF` 18, `SP` 42, `EVO` 33), relikvie s pravidly (`relikvie2.js`, `KOMBINACE.md`), zvyky, strom, sedm stylů boje (`styly.js`) s vlastní zbraní.
- Role v houfu, vůdci a vzácní (`houf.js`), pohyb a přeskoky (`chovani.js`), cesty podle šířky těla (`cesty.js`), rozuzlení (`rozuzleni.js`).
- Odhození, náraz do zdi a do druhých, rozpad věcí, tlaková vlna (`fyzika.js`), škubnutí a zakolísání (`odezva.js`), zastavení obrazu, kop kamery, dokonalé přebití, poslední rána (`pocit.js`).
- Protiútok lopatou po dokonalém úskoku, dorážky, odražení (hra.js).
- Generátor pater s kontrolou pravidel (`generator.js`, `pravidlaPatra.js`), 12 tajemství, úkoly pater, mechanismy síní, vedlejší patra.
- Čtyři velcí bossové s proměnou v polovině (`promena.js`), Zvoník do rytmu (`zvonar.js`).
- Dvůr, Nell, vlastní hrob z minulého běhu, síň trofejí, zakázky, svíce, tři konce.

## První etapa: prvních deset minut
Krypty a jejich boss, dotažené na nejlepší úroveň. Teprve ověřené věci se přenesou na další patra.

| # | Celek | Cíl, podle kterého se pozná hotovo | Stav |
|---|---|---|---|
| 1 | **Střety a rytmus** | 6 až 8 bojů místo 11, medián 14 až 22 s, každý má vlastní situaci a průběh; jedna výjimečná událost, jedna riskantní odbočka, jedno tiché místo na patro | pracuje se |
| 2 | **Nepřátelé** | každý druh prvního patra má úkol pro hráče a slabinu, která se dá využít; houf spolupracuje; mrtví bez pohřbu jsou hrozba | hotovo ve větvi etapa1, čeká na spojení |
| 3 | **Zbraně a synergie** | brokovnice, revolver, kosa, lopata a lucerna se hrají jinak i bez vylepšení; do konce prvního patra má hráč aspoň jednu kombinaci, která změnila, jak hraje | hotovo ve větvi etapa1, čeká na spojení |
| 4 | **První boss** | Řezník 60 až 90 s, tři fáze, aréna se mění, příchod do 4 s a přeskočitelný, pohřbení jako závěr | hotovo, postup pro další bosse je v `BOSSOVE.md` |
| 5 | **Zkušební scéna** | `nastroje/srovnani.cjs`: stejný souboj ve stejné místnosti před změnou a po ní, oba pohledy, plná i nízká kvalita, čas snímku | hotovo, viz níže |
| 6 | **Vyrovnaná povolání** | všech sedm s vlastní zbraní 40 až 55 % | první kolo v main (31 z 58), po spojení přeměřit |

### Další etapy
7. Přenést střety, slabiny a výjimečné události na Katakomby a Katedrálu, pak na čtyři nová místa.
8. Zbylé zbraně po skupinách: každá dostane jedno pravidlo, které hráč pozná poslepu.
9. Bossové 2 až 7: tři fáze a měnící se aréna.
10. Důvod vrátit se: dvůr reaguje na rozhodnutí z běhu, obrazovka smrti ukáže nejsilnější kombinaci a co zkusit příště.
11. Výkon: 60 snímků na Legionu Go S, aspoň 30 na telefonu, měřeno na zařízení.

## Jak se měří
- `nastroje/turnaj.js` robot, `plan=povolani`, aspoň 50 běhů na závěr. Sledovat délku boje v síni, zranění, podíl boje, uváznutí (0) a výhry (40 až 50 %).
- `nastroje/hrac.cjs` celý první běh klávesami včetně smrti a návratu, `nastroje/prechody.cjs` přechody a uložená hra, `nastroje/srovnani.cjs` vzhled.
- Výkon na Legionu a telefonu nikdo neměřil. V cloudu je jen softwarová grafika, platí jen poměr dvou verzí.

## Zbývající problémy
- Legion, skutečný ovladač, telefon a zvuk ve sluchátkách ověří jen uživatel.
- Katedrála je v klidu na střední kvalitě až o 20 % pomalejší než dřív (cloud, 2. 1. 2027).
- Katakomby jsou nejtěžší patro (asi třetina proher těch, kdo tam dojdou).

## Deník
- 2. 1. 2027: audit prvního patra, rozdělení práce s ChatGPT, masterplan. Opraven nečitelný nadpis po smrti. Zkouška klávesami poprvé projde i smrt a návrat.
- 2. 1. 2027: Řezník přestavěn na tři fáze (`BOSSOVE.md`). Příchod z proražené stěny, hák na řetězu, sloupy, které padají i na něj, napnuté řetězy, konec s tichem a návratem světel.
- 2. 1. 2027, main: proměněné zbraně a relikvie na těle (modely od ChatGPT), zvuky proměn a povolání z nahrávek, útoky nepřátel jako popraskaná dlažba místo kotoučů a linek.
- 2. 1. 2027, main, hlášení uživatele: ztracené stisky (zastavení obrazu, klepnutí kratší než snímek, stisk těsně před koncem čekání), strom dovedností neuměl přepnout na navazující uzel v jiné výšce (42 ze 158 spojení), hrdina se zasekával o rohy živých plotů (32 ze 600 cest, teď 4).
- 2. 1. 2027, větev etapa1: osm zbraní s vlastním pravidlem a stupni, které mění střelu (`rady.js`), deset nepřátel s úkolem a slabinou (`druhy.js`, zkouška `nastroje/slabiny.cjs`). Poznatek: životy ani chování samy délku boje neprodlouží (medián 7 s), musí to udělat složení střetů.
- 2. 1. 2027, hlášení uživatele: na prvním patře spousta lootu a skoro žádné souboje (osmá úroveň před bossem). Naměřeno v main: obrazovka s výběrem každých 23 s, 11 stupňů zbraní na prvním patře a jen 5 na druhém, boj 40 % času. Přestavěno: 7 až 9 delších střetů místo 11 krátkých, rozpočet zkušeností a strop zbraní podle patra, míň truhel, mincí a voleb. Teď 12 obrazovek, 8 stupňů, boj 52 %, výhry 50 %. Dál: krátké střety na cestách mezi místy (cíl 10 až 12 na patro a 60 % času).
- 2. 1. 2027: obři (Řezník, Kat, Vdova) byli v tmavé síni vybělení, mají teď stlačený jas a barvu; při příchodu Řezníka je vidět celý a jméno stojí pod ním.
