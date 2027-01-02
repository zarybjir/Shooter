# Požadavky na grafiku

Společný seznam pro výtvarné vedení. Hratelnost a čitelnost útoků nepřátel řeší Claude, vzhled vlastních zbraní, kouzel a materiálů ChatGPT. Snímky jsou z herní kamery shora v síni bosse Katedrály (obrazovka 1280 × 800, výřez 1 : 1), vyrobil je `nastroje/prehled.cjs`. Stejný záběr po změně: `node nastroje/prehled.cjs <port> <předpona> sekund jen=svice` (sady `zbrane`, `sekund`, `evo`, `kouzla`, `palba`).

Platí pro všechny položky:
- Časy, dosahy a poškození se nemění, mění se jen kreslení.
- Vlastní efekt nesmí být červený ani zlatý, to jsou barvy útoků. Předzvěsti nepřátel musí zůstat vidět i pod ním.
- Hmota místo záře: hlína, kámen, oheň, kouř, kapalina. Na zemi žádné kruhy.
- V boji nejvýš o 3 % delší snímek na kvalitě 0, 3 i 5. Nové modely do 1 MB a 15 tisíc trojúhelníků, střely do 400.

## Vysoká priorita

| Co | Jak to vypadá teď | Kde se to vidí | Kde je to v kódu | Co je potřeba |
| --- | --- | --- | --- | --- |
| Runy kouzel | ![](pozadavky/runy.jpg) ![](pozadavky/led.jpg) Svítivé kruhy s hvězdami zabírají půl obrazu, u žlutých a oranžových splývají se zlatým útokem. | Všech 18 kouzel, nejhorší je Winter mourning, Cave-in a Funeral pyre. | `kresliMagii` v `navrh/magie.js`, tvar `Z.runa` v `navrh/efekty.js` (`ty<2.5`) | Nová podoba kouzla na zemi bez kruhů: praskliny, jinovatka, rozvířený prach nebo otisk do dlažby. Barva kouzla jen v tenkých liniích. Vejít se do jednoho čtverce `NaZemi`, parametr `p` je průběh 0 až 1. |
| Žluté a oranžové barvy kouzel | Cave-in `#ffda7e`, Resonance `#ffd961`, Golden rain `#ffcc54`, Funeral pyre `#ff844a` jsou barvy útoků. | Kopáč, Zvoník, Kramář, Vdovec. | sloupec barvy v `stromy` v `navrh/talenty.js` | Odstíny, které se nepletou se zlatou `#ffb222` a červenou `#ff3a2a`. |
| Tlama: výbuch lebky | ![](pozadavky/tlama.jpg) Neonové zelené hroty, zakryjí zasažené. | Ossuary Maw, základní i sekundární útok. | `vybuchD` v `navrh/efekty.js`, `O.duse` v `navrh/ostre.js` | Kost, popel a tmavá duše místo sytě zelených plátů, zelená jen v jádru. |
| Ledové krystaly | ![](pozadavky/krystaly.jpg) Ploché neprůhledné světle modré kusy bez lomu světla. | Každý zmrazený nepřítel, Widow's tears, kouzlo Winter mourning, útok Vdovy. | `F.kra` a `F.led` v `navrh/obraz.js`, materiál `sklo` v `navrh/jadro.js` | Model `navrh/modely/svet/krystal_ledu.glb` (výška 1,5 jednotky, střed dole, osa Y nahoru, do 300 trojúhelníků, kreslí se až 46 kusů) nebo úprava materiálu: vnitřní pukliny, tmavší jádro, světlá hrana. |

## Střední priorita

| Co | Jak to vypadá teď | Kde se to vidí | Kde je to v kódu | Co je potřeba |
| --- | --- | --- | --- | --- |
| Svícen: ohnivý kruh | ![](pozadavky/svicen.jpg) Stav před úpravou. Plameny zakryly celý obraz, teď jsou nižší, průhlednější a je jich méně. Pořád jsou to stejné ploché plamínky. | Candelabra, sekundární útok. | `G.ohne` s `svice` v `navrh/obraz.js` | Skutečný ohnivý val, který se žene od hrdiny, a za ním jen ohořelá dlažba. Kusů může být až 88. |
| Blesky | ![](pozadavky/hromnice.jpg) ![](pozadavky/blesky.jpg) Silné bílé pásy a sytě modré žhavé skvrny na zemi. Zaplavení světlem už je omezené. | Thunder candle, kouzlo Storm bell, Tuning fork. | `Blesk` v `navrh/efekty.js`, `f.k=='hrom'` a `'blesk'` v `navrh/obraz.js` | Tenčí vlákno s ostrým jádrem, na zemi sežehnutá skvrna s prasklinami místo modré záře. |
| Jed na zemi | ![](pozadavky/jed.jpg) Zelená plocha přes půl obrazu, stav před úpravou. Jas i sčítání jsou teď nižší, barva je pořád neonová. | Plague flask, sekundární útok úlu, doktor. | `Z.jed` v `navrh/efekty.js` (`ty<5.5`), `G.mraky` v `navrh/obraz.js` | Tmavá mastná kapalina s bublinami a výpary, zelená jen v odlesku. |
| Vír harpuny | ![](pozadavky/harpuna.jpg) Ohyb obrazu vypadá jako chromová koule. | Harpoon, sekundární útok. | `G.vir` v `navrh/obraz.js` (`ef.ch.dej(1,…,-1.3…)`) | Proud vody a prachu se strženým listím, ohyb nejvýš třetinový. |
| Spálenina | ![](pozadavky/spalenina.jpg) První vteřinu je to plochá broskvová skvrna jako barva na podlaze. | Každý výbuch. | `Z.spalenina` v `navrh/efekty.js` (`ty<1.5`) | Popraskaná začernalá dlažba, žár jen v tenkých spárách. |
| Lesklé skvrny na podlaze síně bosse | Mezi bossem a hrdinou svítí bílá ploška a pod středem síně krémové skvrny bez zdroje. Jsou vidět na všech snímcích výše. | Katedrála, síň bosse. | odlesk lamp v `lampy` (`navrh/jadro.js`), obtisky podlahy v `navrh/malba.js` | Matný střed podlahy podle výtvarné bible, odlesk nesmí vypadat jako střela. |

## Nízká priorita

| Co | Jak to vypadá teď | Kde se to vidí | Kde je to v kódu | Co je potřeba |
| --- | --- | --- | --- | --- |
| Svíčky za zády hrobníka | ![](pozadavky/svicky_za_zady.jpg) Ukazatel povolání se shora slije do bílé koule za ramenem. | Hrobník, v každém boji. | `hrobnik` v `navrh/stylyObraz.js` | Pět oddělených plamínků nebo svíčky s knotem, aby šel počet přečíst. |
| Sek kosy | ![](pozadavky/kosa.jpg) Jasný růžový oblouk. | Scythe, základní útok. | `KR.kosa` v `navrh/strely.js`, `X.oblouk` v `navrh/obraz.js` | Roztřepený vzduch a kovový odlesk, růžová jen v lemu. |

## Hotové podklady

Zatím žádné.
