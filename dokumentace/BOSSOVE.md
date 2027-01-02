# Jak postavit bosse na tři fáze

Vzor je Řezník (`brez`). Cíl souboje: 60 až 90 vteřin, tři fáze, síň se mění, žádný útok nezpůsobí víc než 40 % zranění, robot prohraje 10 až 20 % setkání.

## Kde co je
| Soubor | Co v něm je |
|---|---|
| `bossFaze.js` | Jen data: `FAZE` (kdy fáze začíná, tempo, váhy útoků, kolik ran boss dostává, pořadí navazujících útoků), `PRICHOD`, `RADY_S` (kde stojí sloupy) a výběr útoku `vyber` |
| `arena.js` | Pravidla síně pro kteréhokoli bosse: sloupy, napnuté řetězy, proražená stěna, světla. Rozhraní je `C.ar` |
| `reznik.js` | Chování Řezníka: příchod, přechod do druhé fáze, hák, útoky, konec. Rozhraní je `C.rz` |
| `promena.js` | `PM.obrad(e,{m,uder,v,dej,kon})`: krátká scéna, při které je hrdina v bezpečí, smí chodit a (při `v`) ji přeskočí úskokem. Velká proměna do druhého modelu a maska |
| `arenaObraz.js` | Obraz síně, řetězů a háku, náhradní tvary |

## Postup pro dalšího bosse
1. Zapsat ho do `FAZE`. Přechod `prech:'promena'` pustí velkou proměnu, jiné jméno si obslouží chování bosse.
2. Chování začne `if(!e.fz)zaloz(e); const p=prechod(e); if(p)…`, útoky vybírá `vyber(e,d,kdy)`. V kódu bosse nemá být `if(f2)`, rozdíly mezi fázemi patří do tabulky.
3. Příchod: záznam v `PRICHOD` a `PM.obrad` s `prichod:1`. Obřad `obrPrichod` se pak sám nespustí, dva nikdy neběží naráz.
4. Síň: `C.ar.priprav(m)` postaví sloupy tam, kde nejsou (volat ve tmě), `praskni` a `shod` je boří, `napni` natáhne řetěz, `naCeste` řekne, jestli mezi dvěma body stojí sloup, `drt(e,síla,úhel)` zraní a omráčí bosse.
5. Uložení je hotové: `G.arU` drží čísla sloupů, řetězy a otvor. Boj se neukládá, po načtení před bossem je síň celá.
6. Nový údaj o nepříteli prověřit nástrojem na střety jmen, změřit `turnaj.js plan=bossove jen=<boss> n=40` a celé běhy.

## Zásady, které se osvědčily
- **Jedna fyzická věta místo pravidel.** Železo se zasekne v kameni. První náraz sloup naštípne, druhý ho shodí tam, kam ho kdo táhne. Platí pro hák, kroužící řetěz, rozběh i dopad skoku, takže ji hráč pochopí jednou a v dalších fázích využije.
- **První fáze učí, druhá platí.** V první hák ve sloupu Řezníka jen zdrží. Ve druhé jsou všechny sloupy naštípnuté a stejná chyba mu sloup shodí na hlavu.
- **Předzvěst ukazuje i úkryt.** Zlatý pruh háku končí u sloupu, za kterým je bezpečno.
- **Kdo ránu schytá, nedostane hned další.** Série sekáčkem se po zásahu přeruší.
- **Velká rána fázi nepřeskočí.** `dal(e)` srovná zdraví těsně pod její začátek.
- Zničených věcí je pevný počet: leží nejvýš pět sloupů z osmi a tři řetězy. Sloup stojí vždy s volnem kolem sebe, takže jeho pád ani zmizení nikomu nezavře cestu.

## Řezník
| Útok | Barva | Nápřah | Odpověď |
|---|---|---|---|
| Sekáček, tři rány | 1. a 2. červená, 3. zlatá | 0,7 s, další 0,65 s | ustoupit, třetí odrazit |
| Hák na řetězu | zlatá | 1,1 s, posledních 0,34 s už drží směr | schovat se za sloup, uhnout, nebo odrazit (vrátí se do něj) |
| Rozběh | červená | 0,9 s (ve III. 0,7 s) | uhnout a nechat ho vrazit do sloupu nebo přes řetěz |
| Hod sekáčkem (I.), psi (I., jednou) | prostřední zlatý | 0,65 s | |
| Řetěz dokola (II.) | červená, zabarvená zem ukazuje dosah | 1 s | vyjít z kruhu, proskočit, schovat se za sloup |
| Sloup na hlavu (II.) | červený pruh | 1,25 s | vyjít z pruhu; kdo stojí u Řezníka, shodí ho i na něj |
| Kousnutí (III.) | zlatá | 0,75 s | odrazit, jinak se nají |
| Skok (III.) | červené místo dopadu | 0,57 s a 0,8 s letu | vyjít z místa |

Ve třetí fázi útoky navazují v pěti známých pořadích (`rady`) a po posledním zůstane Řezník téměř dvě vteřiny odkrytý.

## Ruchy, které čekají na zvuk
Hra je už spouští. Stačí recept stejného jména v `nastroje/strelba/recepty2.py`. Dokud nahrávka není, zahraje se náhrada z `NAHR` ve strelba.js.

| Jméno | Kdy | Náhradní |
|---|---|---|
| `br_tah` | řetěz tažený za zdí, čtyřikrát, pokaždé blíž | `pr_brez_ret` |
| `br_svice` | zhasínající svíčky, čtyřikrát během vteřiny | `udus` |
| `br_stena` | rána do zdi zevnitř, třikrát, pokaždé silnější | `kamen` |
| `br_proraz` | stěna povolí, vrchol příchodu | `zbor` |
| `br_hod` | hák letí na řetězu | `pr_brez_ret` |
| `br_zasek` | hák se zakousne do kamene a řetěz se napne | `kamen` |
| `br_prask` | sloup naštípnutý | `kamen` |
| `br_pada` | sloup se láme a začíná padat (0,5 až 0,85 s do dopadu) | `zbor` |
| `br_dopad` | sloup dopadne | `lustr` |
| `br_napne` | řetěz zůstane napnutý mezi sloupy | `pr_brez_ret` |
| `br_praskne` | napnutý řetěz praskne, když přes něj Řezník upadne | `retez` |
| `br_pusti` | hák mu vypadne z ruky, když klesne na kolena | `cink` |
