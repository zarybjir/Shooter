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
Zatím nic. Týmy doplní podle první etapy.

## Hotové
Zatím nic.
