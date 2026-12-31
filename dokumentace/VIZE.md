# Vize: nejlepší hra svého druhu

Akční roguelite, ve které zabít nestačí. Nikdo nezůstane mrtvý, dokud ho nepohřbíš. Tohle žádná jiná hra nemá a všechno se k tomu vrací: souboj, růst, příběh i konce.

## Čtyři pilíře
1. **Pohřbít, ne jen zabít.** Lopata je stejně důležitá jako zbraň. Pohřbený nepřítel dá hráči něco ze sebe.
2. **Každé rozhodnutí něco zavírá.** Strom, epitafy, cesta patrem i konec příběhu nutí vybírat.
3. **Je kam se vracet.** Mezi běhy žije dvůr s lidmi, kteří si pamatují, co se stalo.
4. **Vždy je vidět, co se děje.** Nejdřív hrdina, pak hrozba, pak nepřátelé, pak prostředí. Krása nikdy nejde proti čitelnosti.

## Příběh
Vyprávění ve třech větách: Prastarý kult zaživa pohřbil Smrt a hrob jim vykopal hrobník. Udělal to, protože mu umírala dcera. Od té doby nikdo neumřel, ani ona, a nikdo se ani neuzdravil.

- **Hrobník** ví, co udělal, ale zpočátku to nikomu neřekne. Hráč na to přijde postupně.
- **Nell**, jeho dcera, sedí na dvoře u hrobu, který si sama vybrala. Není strašidelná, je vtipná a unavená. Nechce soucit. Chce vědět, kde byl.
- **Smrt** mluví po provázku. Neumí lhát, nespěchá a je zdvořilá. Klepe. Zná hrobníka jménem řemesla: „Digger“.
- **Tři jednání podle počtu běhů a poražených bossů:** 1. hrobník jde za zvonkem a Smrt je hlas neznámého. 2. zjistí se, kdo hrob vykopal a proč. 3. Nell ví všechno a sama řekne, co chce.
- **Tři konce:** pustit Smrt (Nell odejde v klidu, lidé zase umírají), přestřihnout provázek (Nell zůstane navždy nemocná, svět patří mrtvým) a skrytý třetí: hrobník převezme její práci. Smrt už dávno nosí jeho tvář, protože na to čekala. Otevře se tomu, kdo viděl oba konce a pohřbil každého bosse.
- Texty krátké, civilní, neutrální, bez patosu, žádná data ani životopisy. Každá věta má jít říct nahlas. Vtip je suchý. Anglicky.

## Dvůr (domov mezi běhy)
Malý hřbitovní dvůr za soumraku, po kterém se chodí. Nahradí cestu přes nabídky, ty ale zůstanou jako zkratka. Obyvatelé přicházejí postupně, jak je hráč v podzemí potká:
- **Nell** (příběh, povolání a tvář dvora), **Smrt** na konci provázku ve studni (denní běh, svíce, konce), **slepý kovář** (zbraně a jejich skutky, vyzkoušení zbraně na terčích), **svíčkářka** (kostnice), **převozník** (kniha, vydá hráče na cestu dolů).
- Dvůr se mění: přibývají náhrobky pohřbených bossů, zapálené a zhasnuté svíce, květiny, sníh po dohrání pole.
- Rozhovory reagují na to, co se stalo: kdo hráče zabil, čím hrál, koho pohřbil, jak dlouho to trvalo. Nic se neopakuje, dokud je co nového říct.

## Souboj: epitafy
- Kdo pohřbí těžšího nepřítele, vezme si jeho **epitaf**: malou schopnost po něm. Nese nejvýš tři, čtvrtý vytlačí nejstarší. Vydrží do konce patra. Dva stejné se zesílí.
- Každý druh dává jiný a hráč ho má poznat podle toho, co nepřítel sám uměl (šermíř výpad po úskoku, zvoník omráčení, lovec přesný první výstřel…). Vzniká tak volba, koho pohřbít první.
- Strážce dá epitaf zesílený, boss vlastní trofej jako dosud.
- Zůstává pravidlo: předzvěst u všeho, červená jen uskočit, zlatá odrazit.

## Obraz
- Shora musí být každý nepřítel vidět na první pohled: oddělení od podlahy světlem, ne obrysem.
- Podlahy a kapaliny jsou dnes nejslabší místo: zmačkaný povrch katakomb, maskáčový jed. Cíl je kvalita úvodní scény a stromu dovedností.
- Světlo skládá obraz: jedno hlavní, jedno doplňkové, tma s kresbou, ne černá plocha. Barvy míst zůstávají, ale tlumené.
- Snímek nesmí být víc než o desetinu pomalejší než teď.

## Zvuk
Komorní temná hudba s vlastním motivem (zvonek na provázku, tři klepnutí), která roste s bojem, má téma pro každou část farnosti a pro bosse. Ruchy s hloubkou a dozvukem prostoru. Všechno syntetizované v prohlížeči, žádné stažené nahrávky.

## Týmy a hranice
Každý tým pracuje ve vlastní kopii repozitáře a na vlastní větvi, slučuje režisér.

| Tým | Vlastní | Nesahá na |
|---|---|---|
| Příběh a dvůr | nové `dvur*.js`, `hlasy.js`, `farnost.js`, `uvodni.js`, `menu.js`, konec běhu | souboj, podlahy, zvuk |
| Obraz | `malba.js`, `jadro.js`, `post.js`, `svet.js`, světla a podlahy, `prostredi.js` | pravidla, rozhraní |
| Souboj | nové `epitafy.js`, `mrtvi.js`, `nepratele.js`, `farniciAI.js`, `kultAI.js`, bossové, ukazatel epitafů | podlahy, dvůr, zvuk |
| Zvuk | `zvuk.js`, nové `hudba*.js` | ostatní; nové ruchy jen přidá |
| Zkoušky a rovnováha | `nastroje/`, čísla v `pomoc.js`, `zbrane.js`, `umeni.js` | vzhled |

## Hotovo znamená
- Robot dohraje oba režimy, výhry s reakcí 0,5 s mezi 35 a 55 %, žádné povolání ani zbraň mimo dvojnásobek ostatních.
- Žádná chyba na stránce, starý uložený postup se načte.
- Na snímku shora jde do vteřiny ukázat hrdinu a všechny nepřátele.
- První běh jde pochopit bez čtení nápovědy.
