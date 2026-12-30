# Příkazy
- Spuštění: `python3 -m http.server -d navrh` a otevřít v prohlížeči (moduly nejdou z file://).

# Soubory
- `navrh/hra.js` pravidla souboje a krok hry, `vlny.js` složení vln, nasazování, místa zájmu a žeň, `posily.js` vlastnosti, úrovně, truhly a kram (jen pravidla), `rozhrani.js` ukazatele a obrazovky.
- `nepratele.js` chování, `kulky.js` nepřátelské střely, `pasti.js` zařízení, `specialy.js` speciální útoky, `relikvie.js` bonusy a jejich háčky, `zbrane.js` data zbraní, duší a spojení.
- `krajina.js` čtvrtě, celky a rozmístění mapy, `svet.js` dlaždice, kolize a hledání cesty. `zdi.js` gotické zdi podle pater, `stavby.js`, `stavby2.js` ostatní modely prostředí, `postavy.js` díly hrdiny, zbraní a nepřátel, `postavy2.js` horda.
- `podzemi.js` výška terénu (`vyska`), schodiště a výbava katedrály, `katedrala.js` její modely, `ambit.js` brány a okolí nádvoří.
- `talenty.js` data a pravidla stromu povolání, `strom.js` jeho obrazovka, `magie.js` 18 kouzel a jejich kreslení. `zivel.js` oheň a stopy střel, `vystrel.js` záblesk u ústí.
- `jamy.js` hroby, jámy jako past a pohřbívání lopatou (pravidla), `hlina.js` modely hrobů a jam, náhrobky a odletující hroudy.
- `kopani.js` pózy kopání a zasypávání (tělo i první osoba), časy zásahu jsou v `CASY` a řídí se jimi i pravidla v jamy.js.
- `zbrojnice.js` modely většiny zbraní, `predmety.js` předměty a objekty (přepisují stejnojmenné ze stavby.js), `zrudy.js` modely a doplňky monster.
- `nemrtvi.js` modely postav s vlastním obrysem (šermíř `kostra`, lovec `strel`, doktor, kajícník `mnich`, zvoník, přízrak `duch`, vdova, plazivec `drobek`, bezhlavý jezdec, řezník, kat) i jejich míry, `pozy.js` jejich postoje. Na tyto díly se nepoužijí ozdoby z des, zrudy a rubas.
- `rezba.js`, `rubas.js`, `des.js` doplňky postav přidávané do dílů kloubů. `atlas.js` textury jako data URI (1,9 MB, nečíst celé).
- `kostra.js` pružiny kloubů, chůze s oporou nohou, dosah rukou, pád těla. `pohyb.js` pózy a pohyb všech postav, hrdina (`hrdina`), ruce v první osobě (`rukyFP`), smrt (`umri`).
- `malba.js` podlahy, povrchy, obtisky a efekty počítané na grafické kartě při načtení patra.
- `jadro.js` materiály, stíny, světelná mapa a hromadné kreslení, `post.js` zastínění koutů, záře a filmové ladění barev, `obraz.js` kreslení snímku a kamera shora, `oci.js` pohled z první osoby, `ikony.js` obrázky zbraní a značky, `vstup.js` ovládání, `zvuk.js` hudba a ruchy.
- `nastroje/bot.js` zkušební hráč. `const b=BOT(A,{re:.4,lid:1})`, pak `A.krok(1/90,b.krok())`, obrazovky mezi vlnami řeší sám. Volby jsou popsané v záhlaví souboru. `A.sim=true` vypne částice.
- `nastroje/modely.html` prohlížeč modelů. Server spusť z kořene repozitáře, pak v konzoli `arch(['z:revo','n:kat','h:brok','o:truhla'],{w:400,h:400,sl:4})`. Vrací i počty trojúhelníků. S `m:2.3` mají všichni stejné měřítko, `sil:1` ukáže jen obrysy.

# Pravidla
- Zadání je v SPEC.md, při změně rozhodnutí ho uprav.
- Nejdřív souboj: rychlost, čitelnost, dopad ran. Ozdoby až potom.
- Texty ve hře anglicky, neutrální tón. Kód, komentáře a dokumentace česky. Nápověda jen na úvodní obrazovce.
- Commit a push jen na pokyn.

# Na co pozor
- Barvy se zapisují jako na obrazovce, shader je převádí přes `li()` na světlo a `post.js` zpět (ColorManagement je vypnutý). Sytá žlutá a zelená se po zesílení přepálí, proto zlatá útoků je `#ffb222`.
- Materiál dílu určuje `k.mat('kost')` a platí pro další části. Obrysy ani šrafury se nekreslí.
- Díly končetin i zbraně míří po ose -Y, dopředu je +Z. Úhel je `atan2(x,z)`.
- Póza je 42 čísel (`KL` v kostra.js), kloub k ní dojíždí pružinou. Nový nepřítel potřebuje díly v postavy.js, rozměry v `MIRY` a pózu v `POZY`. Skok do pózy se dělá nárazem do `A.v`, ne nastavením `A.x`.
- Animace nesmí měnit pravidla: čte stav nepřítele (`st`, `ut`, `t`, `nt`), nic do něj nezapisuje. V `A.sim` se nekreslí.
- Postavy jsou shora o třetinu větší než mapa (`ZV`), dosahy útoků na tom nezávisí.
- Zlatá (`zl`) = jde odrazit, červená = jen uskočit. Předzvěst zadávej přes `nap`, `lah`, `pruh` a `pap`, ty čas samy prodlouží (`ZP`). Útočit smí jen ten, komu to dovolí `c.zb`, `c.da` nebo u hordy `c.hz`.
- Síla roste s pořadím vlny `G.vi`, křivky jsou v pomoc.js (`rust`, `mira`). Počty nepřátel drží `strop` a `nasad` ve vlny.js.
- `G.boj` je pravdivé jen během vlny, `G.mz` jen na obrazovkách mezi vlnami (pravidla tehdy stojí).
- Po změně duší, zbraní, vlastností nebo relikvií zavolej `prepocti`. Účinky spojení se ptají na `s.sp.klic`, síla účinků na `s.ur` a `s.zv`.
- Vlastní střely a efekty nesmí být červené ani zlaté, to jsou barvy útoků. V první osobě hlídej jas efektů blízko kamery.
- Poškození od zařízení a relikvií volat s `{past:1}`, jinak ho sníží pancíř.
- Překážky hledej přes `S.blizko(x,z)`, ne procházením `S.ob`, jsou jich stovky.
- Kreslení musí fungovat v obou pohledech: co je mimo záběr rozhoduje `C.na`, svislé plochy natoč podle `C.fp`.
- Mapa není rovná: na sever od `stred` klesá schodištěm. Výšku přičítá samo kreslení (`dej`, `usek`, `m4`), pravidla počítají jen s `x`, `z`. Promítání myši a kamera ji berou z `vyska(z)`.
- Zdi jdou zbourat (`bourat` v hra.js), kromě `S.pilire` a `S.opory`. Po změně dlaždice musí sedět `S.t`, `S.rm`, `S.data` i `S.pas`.
- Kouzlo na dotyku a ovladači se sesílá samo, na klávesnici klávesou E (`I.mag`). Bot kouzla sesílá a kope (vypne `kouzla:false`, `kope:false`), body do stromu nedává.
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
