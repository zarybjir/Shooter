# Hrobník

## Účel
Rychlá akční střílečka pro krátké, pokaždé jiné běhy. Hráč přežívá vlny nemrtvých na otevřené mapě, mezi vlnami se posiluje a skládá zbraně, duše a relikvie. Závisí na uhýbání, míření a na tom, co z nabídky poskládá.

## Prostředí
Prohlížeč s WebGL 2: počítač, Legion Go S, telefon. Three.js 0.180 uložený v `navrh/lib`, vlastní ES moduly bez sestavení. Rekord a poslední volby v localStorage, hra funguje i bez něj.

## Průběh běhu
- Začátek: povolání (6), obtížnost (klidná, běžná, krutá), pohled, jedna ze čtyř zbraní (svícen je vždy v nabídce) a jedno ze tří kouzel povolání.
- Tři patra, v každém pět vln po 28 až 56 vteřinách a boss (Řezník, Vdova, Kat). Celý běh s nákupy asi 20 minut. Po výhře jde kopat hlouběji.
- Patro je jedna velká krajina ze čtyř druhů čtvrtí s vlastní podlahou, světlem, zdmi a zařízením.
- Vlna: horda (drobek, krysa, netopýr, nafouklý, hořící lebka) a mezi ní těžší nepřátelé (16 druhů), od třetí vlny strážce s aurou. Kdo zůstane daleko, přijde odjinud.
- Místa zájmu, stačí stát v kruhu: truhla, oltář krve (posila za zdraví), hrobka strážce, rituální kruh, studna. Líhně vypouštějí krysy a netopýry, dokud je hráč nezničí.
- Po vlně: otevření truhel, výběr posily za každou úroveň, kram.

## Pravidla souboje
- Červenému útoku jde jen uhnout, zlatý jde odrazit lopatou. Každý útok má předzvěst, dotek sám nezraňuje.
- Úskok je celou dobu nezranitelný. Těsné uhýbání nabíjí speciální útok, úskok na poslední chvíli zpomalí čas.
- Najednou smí zdálky útočit jen omezený počet nepřátel, s pořadím vlny roste. Kdo je u hrdiny déle než půl vteřiny, kousne i mimo pořadí.
- Stání na místě se trestá: po 2,6 s sahají ze země ruce, s předzvěstí a stále častěji. Kdo jen stojí, do 15 vteřin zemře.
- Nic běžného neumírá na jednu ránu: horda snese v průměru 4 až 6 zásahů, těžší nepřítel 7 a víc.
- Lopata kope hroby (8 na patro, tři údery): mince, zdraví, truhla nebo nepřátelé. Zůstane jáma. Horda do ní padá sama, těžší nepřítel jen po odhození nebo omráčení, bossové, strážci a létající nikdy. Vejde se 6 malých nebo 2 těžší. Do 4 až 6 vteřin vylezou, dalším úderem je hrdina pohřbí: žár, mince a od 3 naráz rázová vlna. Zasypaný hrob jde vykopat znovu, už bez kořisti. První hrob běhu vždy ukáže obojí.
- Žeň: série zabití zrychluje hrdinu, na konci dá mince.

## Růst
- Strom povolání: 3 větve, v každé kouzlo, dva pasivní talenty a mistrovství (kratší obnova o 2 s a silnější účinek). Bod za každé dvě úrovně do úrovně 16, utrácí se v kramu. Aktivní je jedno kouzlo, přepnutí je zdarma, pasivní talenty platí dál.
- 16 vlastností, posily ve čtyřech vzácnostech. Zelené krystaly jsou zkušenosti, mince platí v kramu.
- 18 zbraní, dvě v ruce. Každá zbraň dá duši. Stejná zbraň se spojí do vyšší úrovně, jiná vymění tu v ruce, roztavená nechá jen duši.
- Brašna unese šest druhů duší do stupně 4, další druh vytlačí nejslabší. Dvojice a trojice duší tvoří 42 spojení.
- 53 relikvií, z toho 5 prokletých.

## Pohled
- Shora (výchozí) a z první osoby, přepíná tlačítko pod mapou, klávesa V, Y na ovladači a volba v pauze i na začátku. Pravidla jsou stejná. V první osobě smí ze zad útočit jen dva nepřátelé naráz, zranění je o 15 % nižší a směr hrozeb ukazují oblouky kolem zaměřovače.
- První osoba je zkušební.

## Vzhled
- Na severu mapy vede schodiště do katedrály. Střed lodi je volný pro budoucí velké bossy. Vnitřní zdi a čtyři zlaté schránky jdou rozbít, nosné pilíře a okraj mapy ne.
- Ponurá gotika, realistické materiály a světlo: opotřebený kámen, kost, rezavé železo, látka, svíčky a měsíc. Tlumené barvy, sytá je jen červená a zlatá u útoků.
- Hřbitov s hrobkami a mlhou, katakomby s kostmi ve zdech, kostnice s vitrážemi.
- Každý druh nepřítele má vlastní chůzi, nápřah, zásah a smrt. Hrdina má krok s oporou nohou, úkroky, zpětný ráz, přebíjení, lopatu, kotoul a látku kabátu.
- Když je obraz pomalý, sám postupně ubere rozlišení a jemné efekty.

## Hotovo znamená
- [x] Běh jde dohrát od výběru zbraně po Kata (robot, stovky běhů).
- [x] Obrazovky jdou projít klávesnicí, myší, ovladačem i dotykem.
- [ ] Přeměřit po verzi VII. Čísla níž platí pro starší verzi bez kouzel.
- [x] Robot s lidskou chybou a reakcí 0,5 s vyhraje na běžnou obtížnost 5 z 12 běhů shora a 7 ze 14 z první osoby, na klidnou 10 ze 14. Přesný robot, který neuhýbá, 1 z 12.
- [x] Skládání duší se vyplatí víc než jedna vylepšovaná zbraň (6 z 10 proti 2 z 10 výher).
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
  - Duelist (šermíř): krouží, uskočí před střelou a odpoví výpadem, umí klamný nápřah. Když mine, je odkrytý.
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

## Později
- Hroby: tři druhy podle náhrobku (prostý, bohatý se strážcem, prokletý s duší), rychlejší kopání pro povolání Digger, pohřeb bosse.
- Podle vyzkoušení: jeden z pohledů jako hlavní, případně mapa a nepřátelé upravení pro něj.
- Odemykání řemesel a zbraní mezi běhy, další patra.
