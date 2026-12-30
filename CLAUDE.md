# Příkazy
- Spuštění: `python3 -m http.server -d navrh` a otevřít v prohlížeči (moduly nejdou z file://).

- Aplikace: `cd aplikace && npm install && npm run sestav` udělá AppImage pro SteamOS a ZIP pro Windows do `aplikace/dist`. `npm run zkouska` prověří aktualizace, `npm start` spustí okno (hraje `main` z GitHubu).
- Hru k hráčům dostane samo nahrání do `main`. Nové vydání na GitHub Releases je potřeba jen při změně v `aplikace/`.

# Soubory
- `aplikace/` program pro Legion (Electron): `main.js` okno, adresa `hra://`, spuštění a návrat z vadné verze, `obnova.js` stahování z `main` po souborech s kontrolou otisků, `preload.js` dává hře `window.aplikace`.
- `navrh/hra.js` pravidla souboje a krok hry, `vlny.js` složení vln, křižovatka, místa zájmu a žeň, `posily.js` vlastnosti, úrovně, odměny a kram (jen pravidla).
- Kobka: `kobka.js` rozvržení patra (čistá funkce), `sestup.js` průběh místností, mříže, odměny, schodiště, `ukoly.js` úkoly místností a vln, `zmeny.js` ztížení a znamení, `udalosti.js` události, `mapa.js` kreslení mapy.
- `arzenal.js` vznášející se zbraně a štafeta, `umeni.js` účinky dovedností a klíčových uzlů.
- `ulozeni.js` localStorage, `skutky.js` skutky, Kostnice, odemykání, skóre a denní běh.
- UI: `rozhrani.js` ukazatele, propojení a konec běhu, `obrazovky.js` obrazovky uvnitř běhu, `menu.js` úvod a jeho obrazovky, `strom.js` rozeta, `ui.css` vzhled, `ikony_data.js` cesty ikon (349 kB, nečíst celé).
- `nepratele.js` chování, `kulky.js` nepřátelské střely, `pasti.js` zařízení, `specialy.js` speciální útoky, `relikvie.js` bonusy a jejich háčky, `zbrane.js` data zbraní, duší a spojení.
- `krajina.js` čtvrtě, celky a rozmístění mapy, `svet.js` dlaždice, kolize a hledání cesty. `zdi.js` gotické zdi podle pater, `stavby.js`, `stavby2.js` ostatní modely prostředí, `postavy.js` díly hrdiny, zbraní a nepřátel, `postavy2.js` horda.
- `podzemi.js` výška terénu (`vyska`), schodiště a výbava katedrály, `katedrala.js` její modely, `ambit.js` brány a okolí nádvoří.
- `talenty.js` data a pravidla stromu povolání, `magie.js` 18 kouzel a jejich kreslení. `zivel.js` plameny a proud ohně, `vystrel.js` ústí zbraní a stopy střel.
- Efekty: `castice.js` částice počítané na grafice, kniha ohně a kouře, chvění vzduchu. `efekty.js` skladby (výbuch, jiskry, kouř, ústí, popel, runy), kresby na zemi, blesky a stuhy.
- `jamy.js` hroby, jámy jako past a pohřbívání lopatou (pravidla), `hlina.js` modely hrobů a jam, náhrobky a odletující hroudy.
- `kopani.js` pózy kopání a zasypávání (tělo i první osoba), časy zásahu jsou v `CASY` a řídí se jimi i pravidla v jamy.js.
- `zbrojnice.js` modely většiny zbraní, `predmety.js` předměty a objekty (přepisují stejnojmenné ze stavby.js), `zrudy.js` modely a doplňky monster.
- `nemrtvi.js` modely postav s vlastním obrysem (šermíř `kostra`, lovec `strel`, doktor, kajícník `mnich`, zvoník, přízrak `duch`, vdova, plazivec `drobek`, bezhlavý jezdec, řezník, kat) i jejich míry, `pozy.js` jejich postoje. Na tyto díly se nepoužijí ozdoby z des, zrudy a rubas.
- `rezba.js`, `rubas.js`, `des.js` doplňky postav přidávané do dílů kloubů. `atlas.js` textury jako data URI (1,9 MB, nečíst celé).
- `kostra.js` pružiny kloubů, chůze s oporou nohou, dosah rukou, pád těla. `pohyb.js` pózy a pohyb všech postav, hrdina (`hrdina`), ruce v první osobě (`rukyFP`), smrt (`umri`).
- `malba.js` podlahy, povrchy, obtisky a efekty počítané na grafické kartě při načtení patra.
- `jadro.js` materiály, stíny, světelná mapa a hromadné kreslení, `post.js` zastínění koutů, záře a filmové ladění barev, `obraz.js` kreslení snímku a kamera shora, `oci.js` pohled z první osoby, `ikony.js` obrázky zbraní a značky, `vstup.js` ovládání, `zvuk.js` hudba a ruchy.
- `nastroje/bot.js` zkušební hráč. `const b=BOT(A,{re:.4,lid:1})`, pak `A.krok(1/90,b.krok())`, obrazovky a cestu kobkou řeší sám. Režim určuje `A.novy({rez:'kobka'|'vlny',rem,obt})`, `A.G.zkus=1` vypne zápis postupu. Volby jsou popsané v záhlaví souboru. `A.sim=true` vypne částice.
- `nastroje/modely.html` prohlížeč modelů. Server spusť z kořene repozitáře, pak v konzoli `arch(['z:revo','n:kat','h:brok','o:truhla'],{w:400,h:400,sl:4})`. Vrací i počty trojúhelníků. S `m:2.3` mají všichni stejné měřítko, `sil:1` ukáže jen obrysy.

# Pravidla
- Zadání je v SPEC.md, při změně rozhodnutí ho uprav.
- Nejdřív souboj: rychlost, čitelnost, dopad ran. Ozdoby až potom.
- Texty ve hře anglicky, neutrální tón. Kód, komentáře a dokumentace česky. Nápověda jen na úvodní obrazovce.
- Commit a push jen na pokyn.

# Na co pozor
- Co je v `main`, dostanou hráči samo při spuštění nebo do 15 minut. Aplikace bere jen složku `navrh/`. Do `main` jen vyzkoušenou verzi. Změna tvaru uloženého postupu musí umět načíst starý (`ulozeni.js`).
- Barvy se zapisují jako na obrazovce, shader je převádí přes `li()` na světlo a `post.js` zpět (ColorManagement je vypnutý). Sytá žlutá a zelená se po zesílení přepálí, proto zlatá útoků je `#ffb222`.
- Materiál dílu určuje `k.mat('kost')` a platí pro další části. Obrysy ani šrafury se nekreslí.
- Díly končetin i zbraně míří po ose -Y, dopředu je +Z. Úhel je `atan2(x,z)`.
- Póza je 42 čísel (`KL` v kostra.js), kloub k ní dojíždí pružinou. Nový nepřítel potřebuje díly v postavy.js, rozměry v `MIRY` a pózu v `POZY`. Skok do pózy se dělá nárazem do `A.v`, ne nastavením `A.x`.
- Animace nesmí měnit pravidla: čte stav nepřítele (`st`, `ut`, `t`, `nt`), nic do něj nezapisuje. V `A.sim` se nekreslí.
- Postavy jsou shora o třetinu větší než mapa (`ZV`), dosahy útoků na tom nezávisí.
- Zlatá (`zl`) = jde odrazit, červená = jen uskočit. Předzvěst zadávej přes `nap`, `lah`, `pruh` a `pap`, ty čas samy prodlouží (`ZP`). Útočit smí jen ten, komu to dovolí `c.zb`, `c.da` nebo u hordy `c.hz`.
- Síla roste s pořadím vlny `G.vi`, křivky jsou v pomoc.js (`rust`, `mira`). Počty nepřátel drží `strop` a `nasad` ve vlny.js.
- `G.boj` je pravdivé jen během vlny nebo souboje v místnosti, `G.mz` jen na obrazovkách (pravidla tehdy stojí). `G.rez` je `kobka` nebo `vlny`, pořadí síly `G.vi` je společné (v kobce patro*6 + vyčištěné síně).
- Souboj patří místnosti `G.mb`, hrdina stojí v `G.m`. Dlaždice 5 je zavřená mříž, 7 popraskaná zeď, viditelnost je v `S.vid` a `data[1]` mapy.
- Násobky ze ztížení a znamení se skládají do `G.mn` (`slozMn`), nic jiného je nenásobí.
- Strom: uzel je `větev*9+j`, účinky dovedností jsou háčky `C.U` v umeni.js, klíčový uzel jen jeden za běh.
- Nové zbraně, relikvie a povolání musí mít záznam ve skutky.js, jinak jsou odemčené hned.
- Zkoušky v prohlížeči: `window.ZKUS=1` před načtením zastaví živou úvodní scénu, `window.hotovo` hlásí načtení.
- Barvy karet jsou z proměnné `--b`. V `ui.css` drž tři rozvržení: počítač, výška do 480 px (telefon na šířku) a na výšku.
- Po změně duší, zbraní, vlastností nebo relikvií zavolej `prepocti`. Účinky spojení se ptají na `s.sp.klic`, síla účinků na `s.ur` a `s.zv`.
- Nový efekt skládej z `C.ef.p(druh,…)` (částice), `C.ef.kresba(Z.…)` (na zemi), `C.ef.bl.dej` (blesk), `C.ef.st.usek` (stuha) a `C.ef.ch.dej` (chvění). Částice se jen vypustí, nic se po snímcích nepočítá. Počty násob přes `C.ef.N`, na telefonu a při pomalém obrazu se samy zmenší.
- Efekty v `G.fx` se vypouštějí jednou (`f.ef`), blesky a vlny se kreslí po celou dobu. Pozice částic je ve světě, výšku terénu přičítá `dej`.
- Efekty kolem hrdiny shora samy zprůhlední (`uHr` v castice.js) a ohnivé částice mají strop jasu, jinak se při velké palbě sečtou do bíla.
- `iT.a` pod nulou u postav znamená rozpad (0 až -1) a `iT.rgb` barvu hrany, u staveb násobek barvy.
- Vlastní střely a efekty nesmí být červené ani zlaté, to jsou barvy útoků. V první osobě hlídej jas efektů blízko kamery.
- Poškození od zařízení a relikvií volat s `{past:1}`, jinak ho sníží pancíř.
- Překážky hledej přes `S.blizko(x,z)`, ne procházením `S.ob`, jsou jich stovky.
- Kreslení musí fungovat v obou pohledech: co je mimo záběr rozhoduje `C.na`, svislé plochy natoč podle `C.fp`.
- Mapa není rovná: na sever od `stred` klesá schodištěm. Výšku přičítá samo kreslení (`dej`, `usek`, `m4`), pravidla počítají jen s `x`, `z`. Promítání myši a kamera ji berou z `vyska(z)`.
- Zdi jdou zbourat (`bourat` v hra.js), kromě `S.pilire` a `S.opory`. Po změně dlaždice musí sedět `S.t`, `S.rm`, `S.data` i `S.pas`.
- Kouzla se na dotyku sesílají sama, na klávesnici klávesami E a R (`I.mag`, `I.mag2`), na ovladači X. Bot kouzla sesílá, kope a učí se dovednosti (vypne `kouzla:false`, `kope:false`, `talent:false`).
- Nepřítel v jámě zůstává v `G.foes` s `e.jam` a zamrzlým `e.sn` > 0, proto ho všechno ostatní přeskočí. Jáma není v `S.ob`, je v `G.jamy`. Po `S.rek` za běhu přiřaď `S.ob=[...S.ob]`, jinak zůstane stará mřížka.
- Jáma je skutečná díra: podlaha a kresby na zemi se v obrysu `vJame` (jadro.js) nekreslí. Obrys musí sedět s `obrys` v hlina.js.
- Modely drž střídmé, hra má běžet na telefonu a Legionu. Po změně vzhledu porovnej čas snímku s předchozí verzí, víc než o desetinu pomalejší nemá být. Stíny a posuny zrnek v shaderu ho u jámy zvedly 2,5krát.
- Úder lopatou u hrobu nebo jámy spustí `h.kop` (jamy.js, `zacni`). Efekt nastane až při zabodnutí, úskok ho zruší, výstřel ho utne. S nepřítelem na dosah zůstane obyčejným švihem.
- Počty dílů: zbraň do 7 tisíc trojúhelníků, těžší nepřítel do 20, horda do 7, mince a bodce do 350 (jsou jich desítky naráz).
- Každý nepřítel má mít obrys, který jiný nemá, poznávací barvu a vlastní úkol pro hráče. Nového porovnej s ostatními v obrysech z výšky (`shora:.8`), malá hlava a dlouhé končetiny, žádné svítící tečky místo očí.
- Dvojník přízraku (`e.klam`) je skutečný nepřítel v `G.foes` bez odměny a předzvěsti. Plazivec pověšený na hrdinovi má stav `drz`, zpomalení počítá `G.drz`. Očkovaný nepřítel má `e.zur`.
- Názvy tříd v HTML: `.v` je celoobrazovková vrstva, `.o` obrys písma, nepoužívat pro nic jiného.
- Vzdálenost, na kterou nepřítel zasáhne, musí být větší než odstup od kamery v první osobě (nepratele.js, `C.fp`), jinak horda neškodí.
- Po změně souboje přeměř botem `re` 0,5 s s `lid:1` shora i s `fp:1`, `neuhyba` a všechny čtyři styly, a taky hrdinu, který jen stojí.
