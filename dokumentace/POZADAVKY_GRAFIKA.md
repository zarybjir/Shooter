# Požadavky na grafiku (Claude → ChatGPT)

Píše Claude, plní ChatGPT. Hotové přesunout dolů s číslem commitu. Postup pro postavy (póza A, prázdné ruce, kostra) a zadání z dřívějška jsou v `MODELY_SEZNAM.md`. Hra se bez modelu obejde: dokud soubor chybí, kreslí náhradní tvar z kódu.

Formát: priorita (1 = brzdí hratelnost, 2 = velký dojem, 3 = ozdoba), popis, název a cesta, rozměry a orientace, technické požadavky, použití ve hře, anglický prompt.

Společné pro GLB: měřítko v metrech, osa Y nahoru, předek +Z, počátek uprostřed spodní plochy, jedna textura barvy a normály do 1024 px, bez světel a animací, do 1 MB. Věc v místnosti do 8 tisíc trojúhelníků, dominanta do 12 tisíc, drobnost do 1 500.

## Kde se co ve hře opravdu vidí
Hráč tráví skoro všechen čas v **sestupu** (Descent). Ten kreslí jiné soubory než starší režim vln (Vigil), takže úprava na špatném místě se v sestupu neukáže.

| Místo | Sestup: půdorys a ozdoby | Modely | Jen ve vlnách (Vigil) |
|---|---|---|---|
| Hřbitov, první patro | `planKrypty.js` | `planObraz.js`, `dominanty.js` | `krajina.js`, `stavby*.js` |
| Katakomby | `planKat.js` | `planModely.js`, `dominanty.js` | |
| Katedrála | `planChr.js` | `planModely.js`, `dominanty.js` (rozeta, varhany, obr, andělé) | `podzemi.js`, `katedrala.js`, `ambit.js` |
| Zatopená ves, sůl, huť | `planVes.js`, `planSul.js`, `planHut.js` | `planModely.js` | |
| Vedlejší patra a Hlubiny | `kobka.js`, `sine*.js` | `zdi.js`, `stavby*.js` | |

- Stěny místností (`zdi.js`, výklenky s lebkami, oblouky) jsou vidět i v sestupu: v Katakombách a v Katedrále u míst, která mají v plánu `zdi`.
- Tónování, mlha a světlo pro každé místo: `SV` v `svet.js`, `mista.js`, `prostredi.js`. Platí v obou režimech.
- **Kruh obrů z bible** proto patří do lodi v `planChr.js` a `dominanty.js`. Síň bosse tam má střed `P.boss_`, rozeta je `P.rozeta`. Modely obrů z Meshy se načtou samy, když dostanou řádek v `MIRY_SV` (`modelyMiry.js`).
- Porovnání před a po: `node nastroje/srovnani.cjs <předpona> <port> [port druhé verze] kde=2 druh=lod`. Kde: 0 hřbitov, 1 katakomby, 2 katedrála, 3 ves, 4 sůl, 5 huť.
- Hra se staví z kusů, které se každý běh skládají jinak. Nic nesmí počítat s pevnou souřadnicí, jen s místem, které vrátí plán.

## Otevřené
### Hromada kostí (priorita 2)
- **Soubor a cesta:** `navrh/modely/svet/hromada_kosti.glb`
- **Popis:** nízká kupa lebek a hnátů, ze které se ve hře skládá nepřítel. Musí být poznat z výšky jako věc, kterou jde rozkopnout.
- **Rozměry:** průměr 1,7 m, výška 0,8 m, počátek uprostřed spodku.
- **Technicky:** do 1 200 trojúhelníků (bývá jich osm naráz), jedna textura do 512 px.
- **Použití:** výjimečná událost Kostnice v Kryptách, nahradí zmenšený `hrbKosti`.
- **Prompt:** `Low heap of human bones and skulls, loosely piled, aged ivory and brown tones, a few long bones sticking out at angles, dust in the gaps, gothic ossuary, game prop seen from above, clean readable silhouette, no base, no glow`

### Rozbitá stěna kostnice (priorita 2)
- **Soubor a cesta:** `navrh/modely/svet/kostnice_rozbita.glb`
- **Popis:** zbytek téže stěny, jakou je `kostnice_stena.glb`, po zřícení: utržený dřevěný rám, spodní řada lebek, vysypaný střed.
- **Rozměry:** délka 4 m podél X, hloubka 1 m, výška nejvýš 1,2 m, předek +Z, navazuje sama na sebe.
- **Technicky:** do 3 000 trojúhelníků, textura do 1024 px ve stejných barvách jako celá stěna.
- **Použití:** po události Kostnice zůstane stát místo celé stěny. Teď stěna jen zmizí a zbude plot za ní.
- **Prompt:** `Collapsed section of an ossuary wall, torn dark wooden frame, only the bottom row of skulls still in place, the middle spilled open, broken planks, aged bone and stained oak, gothic, modular game prop, same style as a skull shelf wall, no glow`

### Otevřená rakev na kamenném stupni (priorita 2)
- **Soubor a cesta:** `navrh/modely/svet/rakev_otevrena.glb`
- **Popis:** otevřená dřevěná rakev vystlaná plátnem na nízkém stupni, víko opřené o bok. Uvnitř prázdná, hra do ní položí relikvii.
- **Rozměry:** délka 2,9 m podél Z, šířka 1,6 m (s víkem 2,7 m), výška 1 m, hlava směrem k −Z.
- **Technicky:** do 4 000 trojúhelníků, textura do 1024 px.
- **Použití:** hlídaná relikvie v odbočce a rakev pohřebního průvodu, nahradí náhradní tvar `strRakev` v `stretyObraz.js`.
- **Prompt:** `Open wooden coffin on a low stone plinth, linen lining, lid leaning against its side, dark oak with worn brass fittings, empty inside, 17th century gothic, game prop seen from above, clear silhouette, no body, no glow`

### Čerstvá mohyla (priorita 3)
- **Soubor a cesta:** `navrh/modely/svet/mohyla_cerstva.glb`
- **Popis:** podlouhlá hromada čerstvě nakopané hlíny, tmavší a vyšší než staré mohyly v poli chudých, aby se poznalo, že se pod ní něco může pohnout.
- **Rozměry:** 1,6 × 2,4 m, výška 0,55 m, delší strana podél Z.
- **Technicky:** do 800 trojúhelníků (bývá jich devět naráz), textura do 512 px.
- **Použití:** léčka u odměny a hroby, které budí zvoník.
- **Prompt:** `Freshly dug grave mound, dark wet soil with clumps and a few roots, elongated, slightly cracked across the top as if pushed from below, game prop seen from above, no cross, no headstone, no glow`


### Řezník a hrobka (Krypty, první boss)
Všechno teď kreslí náhradní tvar z `navrh/arenaObraz.js`. Barva i tvar musí sednout k `mauzoleum` a `sarkofag`: šedý kámen hřbitova, lebky, vosk.

#### `hrobSloup.glb` a `hrobSloupP.glb`
- **Priorita 2.** Sloup hrobky, celý a naštípnutý. V síni jich stojí osm, boss je během souboje láme.
- Cesta: `navrh/modely/svet/`. Hra je použije sama, jakmile budou v `main` (`modelyMiry.js`).
- Rozměry: výška 6,3 m, patka 2,2 × 2,2 m, dřík do průměru 1,7 m. Počátek uprostřed spodní plochy, **osa přesně svisle**, protože sloup padá kolem paty.
- Obě verze musí mít stejný obrys a stejnou patku, hra je za souboje vymění. Naštípnutý má hluboké šikmé trhliny a chybějící kusy u paty.
- Do 4 tisíc trojúhelníků, jedna textura 1024 px. Prasklina musí být čitelná z výšky 24 m.

```text
Single freestanding gothic crypt pillar, 6.3 meters tall, square stepped base, round weathered grey stone shaft with four thin engaged colonnettes, a ring of carved human skulls at one third of the height, heavy square capital, melted candle wax on the base, perfectly vertical, symmetrical, game-ready low poly, dark gothic graveyard. Second version: exactly the same pillar, same silhouette and base, but badly fractured: deep diagonal cracks running around the shaft, chunks missing near the base, about to collapse.
```

#### `hrobSloupPahyl.glb` a `hrobSloupBuben.glb`
- **Priorita 2.** Co ze sloupu zbyde: pahýl s patkou (výška 1,4 m, průměr 1,6 m) a ulomený válec dříku na zemi (průměr 1,4 m, délka 1,35 m, osa podél Z, leží na boku) s pár úlomky kolem.
- Cesta: `navrh/modely/svet/`. Zapojí je Claude místo `sloupPa` a `sloupBu`.
- Pahýl do 1 500, buben do 800 trojúhelníků (leží jich až patnáct), stejný kámen jako sloup.

```text
Broken stump of a gothic crypt pillar, square stepped base with a jagged fractured shaft top, 1.4 meters tall, and a separate broken cylindrical drum section of the same pillar lying on its side with small stone debris around it. Weathered grey stone, game-ready low poly.
```

#### `reznik_hak.glb`
- **Priorita 2.** Řeznický hák, kterým Řezník loví. Letí na řetězu a zasekává se do sloupů, po smrti mu vypadne z ruky.
- Cesta: `navrh/modely/svet/`. Délka 1,5 m, oko na řetěz v −Z, hrot dopředu k +Z, počátek uprostřed. Do 1 200 trojúhelníků.

```text
Huge forged iron meat hook, 1.5 meters long, thick rusty shaft with a ring at the back, one large sharpened curved point and a smaller barb, dried dark blood, worn edges, game-ready low poly prop, dark gothic.
```

#### Díra ve stěně
- **Priorita 3.** Rozlámané okraje otvoru, kterým Řezník vtrhne (dnes prostě chybí tři díly stěny). Rám 6 m široký a 5 m vysoký, plochý, čelem k +Z: rozbité cihly do otvoru, nahoře prasklý překlad, za ním černo. `navrh/modely/svet/stena_dira.glb`, do 3 tisíc trojúhelníků.

```text
Irregular hole smashed through a thick gothic stone wall, 6 meters wide, 5 meters tall, broken bricks and jagged masonry around the edges, cracked lintel, rubble at the bottom, flat back, pure black opening, modular wall piece, game-ready low poly.
```

#### Druhá podoba Řezníka bez klece
- **Priorita 3.** `brez2` je tmavý a shora splývá s podlahou víc než první podoba. Pomohla by světlejší kůže a krev na hrudi, kde držely řemeny klece.

### Výbava: proměněné zbraně a relikvie na těle

Model stačí uložit na uvedenou cestu a doplnit do `navrh/modely/seznam.json` (`node nastroje/seznam_modelu.mjs`), hra ho stáhne, až když je potřeba.

**Jak je to zapojené.** Proměněná zbraň (`navrh/podobaZbrane.js`) je posvěcená, nebo prokletá podle duše, kterou k proměně potřebuje (`PODOBA`). Hra hledá `<zbraň>_posvecena.glb` nebo `<zbraň>_prokleta.glb`. Když soubor není, původní zbraň se jen přebarví: posvěcená je bělené stříbro s teplými rytinami, prokletá černý kov s rzí a prasklinami. Relikvie (`navrh/vybava.js`) mají místo na těle v `NOSI` a `MISTA_V`, nese se nejvýš pět a každé místo jednou.

Posvěcené: brok, kuse, puska, svice, hromn, zebro, pist, slzy, dvoj, zvek, mozd, luk, lucr, flin, bic, ladi. Prokleté: revo, samo, kadi, roj, pila, lebk, harp, flas, kosa, hreb, cep, cibu, sekr, zalm, mec, palc, srpy.

**Společné technické požadavky**

- Složka `navrh/modely/zbrane/`, GLB, jedna síť s jedním materiálem, bez kostry a animací, bez komprese Draco a Meshopt.
- Zbraň do 7 000 trojúhelníků, předmět na těle do 1 500 (kreslí se i do stínu a nese se jich pět).
- Textury barva, normály, kov a drsnost: zbraň 1024, předmět na těle 512. Soubor do 600 kB.
- Zbraň stojí svisle: pažba nebo rukojeť nahoře (+Y), ústí nebo čepel dole (-Y), horní strana k +Z, pažba klesá k -Z. Hra ji sama srovná na délku a osu hlavně původní zbraně. Místa pro obě ruce musí zůstat hladká a stejně silná jako u původní.
- Předmět na těle stojí na Y = 0, střed v X = Z = 0, líc k +Z. Co visí, má závěs nahoře uprostřed.
- Rozměry jsou v jednotkách postavy (hrobník měří asi 1,95 i s kloboukem).
- Vlastní světlo nesmí být červené ani zlaté, to jsou barvy útoků nepřátel. Shora má hrdina kolem 110 bodů na výšku, rozhoduje obrys a světlost, ne drobný detail.

| Priorita | Soubor | Co to je |
| --- | --- | --- |
| 1 | `revo_prokleta.glb` | Revolver Devil’s Six |
| 1 | `kosa_prokleta.glb` | Kosa Harvest Moon |
| 1 | `lucr_posvecena.glb` | Hornická lucerna Lighthouse |
| 1 | `lopata_posvecena.glb` | Lopata hrobníka |
| 1 | `vybava_opratka.glb` | Oprátka, relikvie Hangman’s hood |
| 1 | `vybava_kotva.glb` | Kotva, relikvie Diver’s anchor |
| 1 | `vybava_nahrobek.glb` | Náhrobní deska, relikvie Tombstone shield |
| 2 | `vybava_pero.glb` | Kohoutí péra, relikvie Rooster |
| 2 | `vybava_svice.glb` | Svíce na krempě, relikvie Blessed candle, Sleepwalker’s candle a Candle end |
| 2 | `vybava_hak.glb` | Řeznický hák, relikvie Butcher’s hook |
| 2 | `vybava_maska.glb` | Morová maska, relikvie Plague mask |
| 2 | `vybava_mesec.glb` | Měšec, relikvie Heavy purse a Salt pouch |
| 2 | `vybava_hodiny.glb` | Přesýpací hodiny, relikvie Hourglass |
| 3 | `vybava_hodinky.glb` | Kapesní hodinky, relikvie Dead man’s watch a Stopped hands |
| 3 | `vybava_kniha.glb` | Kniha na řemeni, relikvie Choirbook a List of names |
| 3 | `vybava_stuha.glb` | Svatební stuha, relikvie Wedding ribbon |

#### `revo_prokleta.glb` (priorita 1)

Revolver Devil’s Six. Proměna revolveru, prokletá.

- Cesta: `navrh/modely/zbrane/revo_prokleta.glb`
- Rozměry a orientace: délka hlavně a rámu .47, s pažbičkou pod rámem (-Z), pažbička do .13 pod osou

```text
One heavy six-shot revolver, cursed version: blackened pitted iron frame and barrel, a row of short black thorns growing back along the top strap, deep cracks in the cylinder with a dim cold green glow inside, grip of dark splintered wood wrapped in rusted wire. Still clearly readable as a revolver, trigger guard open, grip free of spikes. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `kosa_prokleta.glb` (priorita 1)

Kosa Harvest Moon. Proměna kosy, prokletá.

- Cesta: `navrh/modely/zbrane/kosa_prokleta.glb`
- Rozměry a orientace: délka násady 1.71 po ose Y, čepel dole (-Y), vybočená do +X o .58

```text
One blood scythe, cursed version: long crooked black wooden snath with two grips, oversized crescent blade of blackened iron with a chipped bright edge, rust bleeding from the joint, a short loop of rusted chain around the collar, hairline cracks in the blade with a dim cold green glow. The two hand areas of the snath stay smooth and thin. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `lucr_posvecena.glb` (priorita 1)

Hornická lucerna Lighthouse. Proměna lucerny, posvěcená.

- Cesta: `navrh/modely/zbrane/lucr_posvecena.glb`
- Rozměry a orientace: délka .42, tubus dolů (-Y), držadlo nahoře vzadu, výška se závěsným okem .43

```text
One handheld miner’s signal lantern, consecrated version: bleached silver body with warm engraved gothic tracery, three small round lenses in front instead of one, thick drips of white wax over the top, two small silver saint medallions hanging on short chains, curved leather-wrapped handle at the back left clean for the hand. The glass is pale milky white, not yellow. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `lopata_posvecena.glb` (priorita 1)

Lopata hrobníka. Silnější lopata po relikvii Polished spade, Long handle nebo Mole claw. **Háček ve hře ještě není**, doplní se, až bude model.

- Cesta: `navrh/modely/zbrane/lopata_posvecena.glb`
- Rozměry a orientace: délka 1.70 po ose Y, list dole (-Y), plocha listu k +Z, šířka listu .32

```text
One gravedigger’s spade, consecrated version: polished steel blade with a worn silver cross inlaid in its face, engraved ivy along the shoulders, long ash handle darkened by hands, D-shaped wooden grip with a silver band and a strip of white prayer cloth tied below it. The middle of the handle stays smooth and thin. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_opratka.glb` (priorita 1)

Oprátka, relikvie Hangman’s hood. Místo pásky kolem hlavy klobouku.

- Cesta: `navrh/modely/zbrane/vybava_opratka.glb`
- Rozměry a orientace: šířka .30, leží vodorovně jako prstenec, vnitřní otvor .23, počátek uprostřed dole, volný konec dozadu (-Z)

```text
A hangman’s noose of thick frayed hemp rope coiled once into a flat ring as a hat band, with the knot on one side and a short cut end hanging at the back. The ring is open in the middle. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_kotva.glb` (priorita 1)

Kotva, relikvie Diver’s anchor. Na zádech pod lopatou. Má být poznat z obrysu i shora.

- Cesta: `navrh/modely/zbrane/vybava_kotva.glb`
- Rozměry a orientace: výška .62, šířka .42, hloubka do .10, záda k -Z, oko nahoře

```text
A small old iron boat anchor with two broad flukes, heavy rust and dried barnacles, a short loop of leather strap through its ring, flat enough to be carried on a man’s back. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_nahrobek.glb` (priorita 1)

Náhrobní deska, relikvie Tombstone shield. Na zádech, sdílí místo s kotvou.

- Cesta: `navrh/modely/zbrane/vybava_nahrobek.glb`
- Rozměry a orientace: výška .46, šířka .32, hloubka do .08, líc k +Z

```text
A small thin weathered headstone with a rounded top used as a shield on a man’s back, worn cross carved on its face, chipped corners, moss in the cracks, two crossed leather straps with iron buckles around it. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_pero.glb` (priorita 2)

Kohoutí péra, relikvie Rooster. Zastrčená za páskou klobouku.

- Cesta: `navrh/modely/zbrane/vybava_pero.glb`
- Rozměry a orientace: výška .34, stojí svisle, brky dole v počátku, prohnutá dozadu (-Z)

```text
Three long rooster tail feathers, glossy dark teal and one pale cream, bound at the quills with black thread, curving backwards, meant to be tucked into a hat band. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_svice.glb` (priorita 2)

Svíce na krempě, relikvie Blessed candle, Sleepwalker’s candle a Candle end. Přilepená voskem ke krempě. Plamen dokreslí hra.

- Cesta: `navrh/modely/zbrane/vybava_svice.glb`
- Rozměry a orientace: výška .16, podstava vosku do .11, stojí na Y = 0

```text
Two short uneven stubs of ivory candle stuck together in a puddle of white wax that drips over an edge, black burnt wicks, no flame. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_hak.glb` (priorita 2)

Řeznický hák, relikvie Butcher’s hook. Visí z opasku na levém boku.

- Cesta: `navrh/modely/zbrane/vybava_hak.glb`
- Rozměry a orientace: výška .34, závěs nahoře uprostřed, plochý v ose Z do .06

```text
A heavy butcher’s meat hook of dark iron hanging from a short rusted chain of five links with a leather belt loop at the top, worn bright point, no blood. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_maska.glb` (priorita 2)

Morová maska, relikvie Plague mask. Visí z opasku na boku, tváří ven.

- Cesta: `navrh/modely/zbrane/vybava_maska.glb`
- Rozměry a orientace: výška .28, zobák k +Z do .16, závěs nahoře uprostřed

```text
A plague doctor’s leather beak mask hanging by its strap, cracked dark brown leather, two round clouded glass eyes, brass rivets, stitched beak pointing slightly downward. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_mesec.glb` (priorita 2)

Měšec, relikvie Heavy purse a Salt pouch. Visí z opasku.

- Cesta: `navrh/modely/zbrane/vybava_mesec.glb`
- Rozměry a orientace: výška .22, šířka .17, závěs nahoře uprostřed

```text
A bulging drawstring purse of worn dark leather, tied with a cord that forms a belt loop, a few dull old coins pressing through a torn seam. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_hodiny.glb` (priorita 2)

Přesýpací hodiny, relikvie Hourglass. Visí z opasku.

- Cesta: `navrh/modely/zbrane/vybava_hodiny.glb`
- Rozměry a orientace: výška .24, průměr .12, závěs nahoře uprostřed

```text
A small hourglass in a frame of three turned bone pillars between dark wooden discs, grey ash instead of sand, cloudy glass with one crack, a short leather loop on top. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_hodinky.glb` (priorita 3)

Kapesní hodinky, relikvie Dead man’s watch a Stopped hands. Na hrudi, sdílí místo s prsteny. Shora skoro nejsou vidět.

- Cesta: `navrh/modely/zbrane/vybava_hodinky.glb`
- Rozměry a orientace: výška .20 i s řetízkem, závěs nahoře uprostřed, číselník k +Z

```text
A tarnished silver pocket watch with an open cracked face and stopped hands, hanging from a short chain that ends in a small bar. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_kniha.glb` (priorita 3)

Kniha na řemeni, relikvie Choirbook a List of names. Visí z opasku na pravém boku, když tam není lampa.

- Cesta: `navrh/modely/zbrane/vybava_kniha.glb`
- Rozměry a orientace: výška .30 i s řemenem, šířka .17, hloubka .07, závěs nahoře uprostřed

```text
A thick small hymn book with a cracked black leather cover, iron corners and a clasp, swollen uneven pages, hanging from a belt by two crossed leather straps. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

#### `vybava_stuha.glb` (priorita 3)

Svatební stuha, relikvie Wedding ribbon. Visí z ramene vzadu, sdílí místo se zvonkem.

- Cesta: `navrh/modely/zbrane/vybava_stuha.glb`
- Rozměry a orientace: výška .40, šířka .16, závěs nahoře uprostřed, plochá v ose Z do .05

```text
A faded ivory wedding ribbon tied into a flat bow with two long torn tails, a small withered white flower in the knot, yellowed lace edges. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### Střepiny zbraní (pravidla v `navrh/rady.js`)
Zbraně nově zraňují i tím, co z nepřítele zbylo. Náhradní tvar je dnes žebro (`P.hrob.zebro`) a litinová koule (`F.bomba`), ve hře platí už teď, model je jen doladí.

**1. Kostěná střepina** (priorita 2)
- Použití: letí z rozbitého nepřítele do dalších (Shotgun od začátku, Bone rifle a Headsman’s sword od stupně II). Bývá jich na obraze do 30 naráz a letí třetinu vteřiny, rozhoduje jen obrys a světlost.
- Cesta: `navrh/modely/svet/strepina_kosti.glb`
- Rozměry a orientace: délka .45 podél +Z (hrot dopředu), šířka .14, střed v počátku
- Technicky: do 120 trojúhelníků, jedna textura do 256 px, bez vlastního světla

```text
A single broken shard of old human long bone, sharp splintered point at one end, jagged hollow break with dark marrow at the other, pale ivory with grey-brown stains. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail. Single isolated object, very low poly game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

**2. Kámen z otřesu** (priorita 3)
- Použití: Tombstone maul od stupně II vymrští ze země sedm kamenů do kruhu.
- Cesta: `navrh/modely/svet/kamen_otres.glb`
- Rozměry a orientace: průměr .3, střed v počátku
- Technicky: do 100 trojúhelníků, jedna textura do 256 px

```text
A single rough chunk of broken grave paving stone with one flat worn face and damp soil clinging to the others, cold grey with brown earth. Dark gothic graveyard world, realistic hand-sculpted detail. Single isolated object, very low poly game-ready PBR, clean silhouette, no ground plane, no background, no text.
```

### Efekty, které v boji kazí obraz

Čitelnost útoků nepřátel řeší Claude, tohle je vzhled vlastních zbraní, kouzel a podlahy. Snímky jsou z herní kamery shora v síni bosse Katedrály (obrazovka 1280 × 800, výřez 1 : 1). Stejný záběr po změně: `node nastroje/prehled.cjs <port> <předpona> sekund jen=svice` (sady `zbrane`, `sekund`, `evo`, `kouzla`, `palba`).

Platí pro všechny položky:
- Časy, dosahy a poškození se nemění, mění se jen kreslení.
- Vlastní efekt nesmí být červený ani zlatý, to jsou barvy útoků. Předzvěsti nepřátel musí zůstat vidět i pod ním.
- Hmota místo záře: hlína, kámen, oheň, kouř, kapalina. Na zemi žádné kruhy.
- V boji nejvýš o 3 % delší snímek na kvalitě 0, 3 i 5. Nové modely do 1 MB a 15 tisíc trojúhelníků, střely do 400.

#### Priorita 1

| Co | Jak to vypadá teď | Kde se to vidí | Kde je to v kódu | Co je potřeba |
| --- | --- | --- | --- | --- |
| Kruh obrů v síni bosse | ![](pozadavky/kruh_obru.jpg) Shora se linky rozpadají na čárky a kříží se s mozaikou, která v síni už je. | Katedrála v sestupu, síň bosse, herní kamera. | `chrKruhObru` v `navrh/dominanty.js`, mozaika je `mozaika` v `navrh/jadro.js` | Linky široké .065 jednotky jsou z herní výšky užší než bod obrazu. Aspoň .2, nebo kresbu dát rovnou do mozaiky v shaderu (vyhlazuje se sama a nestojí nic navíc). V síni nechat jen jednu ze dvou kreseb. |
| Runy kouzel | ![](pozadavky/runy.jpg) ![](pozadavky/led.jpg) Svítivé kruhy s hvězdami zabírají půl obrazu, u žlutých a oranžových splývají se zlatým útokem. | Všech 18 kouzel, nejhorší je Winter mourning, Cave-in a Funeral pyre. | `kresliMagii` v `navrh/magie.js`, tvar `Z.runa` v `navrh/efekty.js` (`ty<2.5`) | Nová podoba kouzla na zemi bez kruhů: praskliny, jinovatka, rozvířený prach nebo otisk do dlažby. Barva kouzla jen v tenkých liniích. Vejít se do jednoho čtverce `NaZemi`, parametr `p` je průběh 0 až 1. |
| Žluté a oranžové barvy kouzel | Cave-in `#ffda7e`, Resonance `#ffd961`, Golden rain `#ffcc54`, Funeral pyre `#ff844a` jsou barvy útoků. | Kopáč, Zvoník, Kramář, Vdovec. | sloupec barvy v `stromy` v `navrh/talenty.js` | Odstíny, které se nepletou se zlatou `#ffb222` a červenou `#ff3a2a`. |
| Tlama: výbuch lebky | ![](pozadavky/tlama.jpg) Neonové zelené hroty, zakryjí zasažené. | Ossuary Maw, základní i sekundární útok. | `vybuchD` v `navrh/efekty.js`, `O.duse` v `navrh/ostre.js` | Kost, popel a tmavá duše místo sytě zelených plátů, zelená jen v jádru. |
| Ledové krystaly | ![](pozadavky/krystaly.jpg) Ploché neprůhledné světle modré kusy bez lomu světla. | Každý zmrazený nepřítel, Widow's tears, kouzlo Winter mourning, útok Vdovy. | `F.kra` a `F.led` v `navrh/obraz.js`, materiál `sklo` v `navrh/jadro.js` | Model `navrh/modely/svet/krystal_ledu.glb` (výška 1,5 jednotky, střed dole, osa Y nahoru, do 300 trojúhelníků, kreslí se až 46 kusů) nebo úprava materiálu: vnitřní pukliny, tmavší jádro, světlá hrana. |

#### Priorita 2

| Co | Jak to vypadá teď | Kde se to vidí | Kde je to v kódu | Co je potřeba |
| --- | --- | --- | --- | --- |
| Svícen: ohnivý kruh | ![](pozadavky/svicen.jpg) Stav před úpravou. Plameny zakryly celý obraz, teď jsou nižší, průhlednější a je jich méně. Pořád jsou to stejné ploché plamínky. | Candelabra, sekundární útok. | `G.ohne` s `svice` v `navrh/obraz.js` | Skutečný ohnivý val, který se žene od hrdiny, a za ním jen ohořelá dlažba. Kusů může být až 88. |
| Blesky | ![](pozadavky/hromnice.jpg) ![](pozadavky/blesky.jpg) Silné bílé pásy a sytě modré žhavé skvrny na zemi. Zaplavení světlem už je omezené. | Thunder candle, kouzlo Storm bell, Tuning fork. | `Blesk` v `navrh/efekty.js`, `f.k=='hrom'` a `'blesk'` v `navrh/obraz.js` | Tenčí vlákno s ostrým jádrem, na zemi sežehnutá skvrna s prasklinami místo modré záře. |
| Jed na zemi | ![](pozadavky/jed.jpg) Zelená plocha přes půl obrazu, stav před úpravou. Jas i sčítání jsou teď nižší, barva je pořád neonová. | Plague flask, sekundární útok úlu, doktor. | `Z.jed` v `navrh/efekty.js` (`ty<5.5`), `G.mraky` v `navrh/obraz.js` | Tmavá mastná kapalina s bublinami a výpary, zelená jen v odlesku. |
| Vír harpuny | ![](pozadavky/harpuna.jpg) Ohyb obrazu vypadá jako chromová koule. | Harpoon, sekundární útok. | `G.vir` v `navrh/obraz.js` (`ef.ch.dej(1,…,-1.3…)`) | Proud vody a prachu se strženým listím, ohyb nejvýš třetinový. |
| Spálenina | ![](pozadavky/spalenina.jpg) První vteřinu je to plochá broskvová skvrna jako barva na podlaze. | Každý výbuch. | `Z.spalenina` v `navrh/efekty.js` (`ty<1.5`) | Popraskaná začernalá dlažba, žár jen v tenkých spárách. |
| Lesklé skvrny na podlaze síně bosse | Mezi bossem a hrdinou svítí bílá ploška a pod středem síně krémové skvrny bez zdroje. Jsou vidět na všech snímcích výše. | Katedrála, síň bosse. | odlesk lamp v `lampy` (`navrh/jadro.js`), obtisky podlahy v `navrh/malba.js` | Matný střed podlahy podle výtvarné bible, odlesk nesmí vypadat jako střela. |

#### Priorita 3

| Co | Jak to vypadá teď | Kde se to vidí | Kde je to v kódu | Co je potřeba |
| --- | --- | --- | --- | --- |
| Svíčky za zády hrobníka | ![](pozadavky/svicky_za_zady.jpg) Ukazatel povolání se shora slije do bílé koule za ramenem. | Hrobník, v každém boji. | `hrobnik` v `navrh/stylyObraz.js` | Pět oddělených plamínků nebo svíčky s knotem, aby šel počet přečíst. |
| Sek kosy | ![](pozadavky/kosa.jpg) Jasný růžový oblouk. | Scythe, základní útok. | `KR.kosa` v `navrh/strely.js`, `X.oblouk` v `navrh/obraz.js` | Roztřepený vzduch a kovový odlesk, růžová jen v lemu. |

## Hotové
Zapojeno ve větvi tym-vybava: `brok_posvecena` (proměna Widowmaker), `vybava_koruna` (Crown of thorns), `vybava_lampa` (Soul lantern, Will-o’-the-wisp), `vybava_prsteny` (Four wedding rings), `vybava_zvon` (Bell shard, Bell rope, Passing bell rope).

`brok_prokleta` je připravená, ale ve hře se zatím neukáže: Widowmaker je podle své duše posvěcená. Ukázala by ji změna duše proměny v `PODOBA` (podobaZbrane.js).
