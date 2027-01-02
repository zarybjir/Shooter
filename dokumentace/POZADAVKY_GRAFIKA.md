# Požadavky na grafiku (Claude → ChatGPT)

Píše Claude, plní ChatGPT. Hotové přesunout dolů s číslem commitu. Postup pro postavy (póza A, prázdné ruce, kostra) a zadání z dřívějška jsou v `MODELY_SEZNAM.md`. Hra se bez modelu obejde: dokud soubor chybí, kreslí náhradní tvar z kódu.

Formát: priorita (1 = brzdí hratelnost, 2 = velký dojem, 3 = ozdoba), popis, název a cesta, rozměry a orientace, technické požadavky, použití ve hře, anglický prompt.

Společné pro GLB: měřítko v metrech, osa Y nahoru, předek +Z, počátek uprostřed spodní plochy, jedna textura barvy a normály do 1024 px, bez světel a animací, do 1 MB. Věc v místnosti do 8 tisíc trojúhelníků, dominanta do 12 tisíc, drobnost do 1 500.

## Otevřené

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

## Hotové
Zatím nic.
