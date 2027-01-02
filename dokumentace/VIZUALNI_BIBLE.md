# Gravedigger – výtvarná bible

## 01 / Krypta v katakombách

**První dojem.** Z chodby je vidět světlo zapomenuté lucerny. Ve výklenku za ní stojí prázdná rakev. Na mokré podlaze vede od rakve stopa do tmy. Hráč si má všimnout, že odtud někdo odešel, ještě než ho potká.

Jde o návrh jedné zkušební místnosti. Paleta níže vychází z [navrh/svet.js](../navrh/svet.js), položky `SV[1]` na revizi `ce80e14`. Barvy jsou vstupy vykreslování. Výsledný obraz ovlivní materiály, světla a následné zpracování.

![Referenční paleta katakomb](katakomby-paleta.svg)

### Co v záběru ponechat

| Vrstva | Rozhodnutí | Kontrola při hraní |
| --- | --- | --- |
| Silueta | Jeden lomený oblouk v zadní třetině, rakev otočená šikmo ke vstupu. | Shora se víko neztratí ve zdi. V první osobě zůstane průchod vidět i za postavou. |
| Světlo | Jedna jantarová lucerna pod obloukem. Studené boční světlo oddělí ramena nepřítele od kamene. | Nejsvětlejší místo v klidu je lucerna. Při útoku přebírá pozornost varování na zemi. |
| Podlaha | Střed je matný a klidný. Úzký mokrý pás a otisk vedou jen podél kraje. | Odlesk nesmí vypadat jako střela ani skrýt rozhraní jámy. |
| Materiály | Hrubý kámen, matná kost a zašlý kov. Lesk jen na hranách a mokrých plochách. | I v odstínech šedi se odděluje hrdina, útočník a podlaha. |
| Pohyb | Po vstupu stačí jediný krátký pohyb stínu u rakve. | Bez nového upozornění, povinné zastávky nebo odměny. Při omezení pohybu stačí samotná stopa. |

### Barevná pravidla

Jasnou žlutozelenou `rim` nejprve prověřit v boji vedle jedu `tox`. Pokud se slévají, ztlumit okraj postavy pouze v této místnosti a zopakovat porovnání. Jantar lampy držet v malém souvislém světle. Zlato útoku má ostrý pohyblivý obrys a značku odražení. Červenou nepoužívat jako dekorativní záři.

### Porovnání před změnou a po ní

Stejný seed, poloha kamery a výbava. V obou pohledech zachytit vstup, nápřah protivníka na mokré podlaze a zásah brokovnicí. Zopakovat na nízkou kvalitu bez částic. Pokud bez efektů zmizí vodítko k rakvi, opravit kompozici. Jestli se v boji ztratí obrys útoku, ubrat odlesk. Změřit čas snímků na stejném zařízení.

### Rozdělení práce

Claude připravuje opakovatelný souboj a testy v existující místnosti. ChatGPT řeší výtvarný návrh, materiály, modely a světla. První pokus zachová pohyb, kolize, generování mapy a HUD. Před změnou společného souboru porovnat aktuální main s výchozí revizí. V této části nejsou žádné úpravy hry.

### Obrazová studie 01 — Prázdná rakev

![Pohled od vstupu a šikmo shora](katakomby-01.png)

Koncepční návrh, nikoli snímek ze hry. Pro první prototyp použít stávající místnost a ponechat průchozí střed. Z obou kamer má být vidět zvednuté víko, mosazný zvon pod rukama truchlící postavy a temný pravý východ. Vyzkoušet nejprve s existujícími modely.

**Korekce oproti kresbě.** První mokrý otisk umístit pod pravý roh rakve. Další stopy stočit podél stěny k pravému východu, prsty směrem ven. U vstupních schodů nechat dlažbu suchou. Hráč tak pozná, odkud pohřbený odešel.

## 02 / Katedrála – Kruh obrů

![Katedrála od vstupu a šikmo shora](katedrala-01.png)

Obrazový koncept. Horní záběr zpoza hrobníka ukazuje měřítko stavby, spodní prověřuje přehlednost arény. Pro první osobu ověřit stejnou osu ve výšce očí.

**Od vstupu.** Dvě kamenné postavy sklánějí hlavy nad prázdným kruhem. Jejich pohled vede k hrdinovi. Studené světlo rozety odděluje sochy od pilířů. Svíčky u pat a zvon na vínovém praporu odkazují na kryptu.

**Shora.** Střed zůstává volný. Matná mosaz se neanimuje, aby se nepletla se zlatým varováním před útokem. Nechat rozpoznatelný vzor vitráže na straně u chóru. Při zkoušce vést přes jeho okraj odrazitelný útok a zkontrolovat čitelnost značky.

### Sestup (Descent) – umístění podle plánu

- [planChr.js](../navrh/planChr.js) ukládá do `P.kruhyObru` střed síně obra podle `P.boss_` (poloměr 10,75) a střed první lodi podle `m.x` a `m.z` (poloměr 4,65). Menší motiv se vejde mezi pilíře vzdálené od osy 6,5 jednotky.
- [dominanty.js](../navrh/dominanty.js) kreslí pět kružnic s 24 značkami. Poloha rozety v křížení se řídí `P.rozeta`. Koncept zobrazuje více částí chrámu v jediném záběru. Ve hře respektovat vygenerovaný půdorys.
- Ve větvi s nástrojem pro porovnání použít `node nastroje/srovnani.cjs chr 8080 8081 kde=2 druh=lod` se starou a novou verzí na odpovídajících portech. Síň obra zkontrolovat zvlášť. Ověřit čitelnost dlažby v obou kamerách, na nízkou kvalitu a při útoku.
- [podzemi.js](../navrh/podzemi.js), [katedrala.js](../navrh/katedrala.js) a [ambit.js](../navrh/ambit.js) obsluhují režim vln (Vigil). Jejich pevné souřadnice se na Sestup nevztahují.
- Novým návrhem jsou především dvě truchlící postavy. Nejdřív vyzkoušet jediný model u obou pilířů, natočený vždy do středu. Sokly držet mimo průchozí plochu. Nezakrývat boční průchody ani měnit kolize.
- Při nízké kvalitě zachovat siluety a kontrast podlahy i bez světelných paprsků. Porovnat snímky v obou kamerách před přidáním dalších dekorací.

## 03 / Kostnice – žebra klenby

![Kostnice od vstupu a z herní výšky](kostnice-01.png)

Hlavní průchod připomíná klíčovou dírku. Zvon visí v jejím obrysu. Žebra vedou oči do hloubky. Lavice a drobné kosti zůstávají u stěn.

První krok využívá stávající výklenky v [zdi.js](../navrh/zdi.js). Kostěné oblouky patří nad výklenky s lebkami. Velká klenba a závěsný lustr jsou návrhy pro další modelování. Shora skrýt vysoké části, které zakrývají boj.

## 04–06 / Tři krajiny

![Hřbitov, morová čtvrť a říše smrti shora dolů](krajiny-01.png)

| Místo | Vodítko pro hráče | Co nechat volné |
| --- | --- | --- |
| Hřbitov | Studená modrošedá cesta, starý dub se zvonem u rozcestí, jediná lucerna mezi kořeny. | Mezeru mezi oběma větvemi cesty. Náhrobky sdružovat po stranách. |
| Morová čtvrť | Příčně odstavený pohřební vůz a světlé kříže na dveřích. Okrová mlha oddělí zadní domy. | Střed náměstí. Prádlo nesmí shora zakrýt hrdinu. |
| Říše smrti | Prasklý zvon ze světlého kamene se vznáší nad cestou. Věže visí obráceně v temnotě. | Obrys okraje mostu. Zlato ponechat jen ve spárách kamene. |

Hřbitov je návrh úpravy existujícího prostředí. Poslední dva obrazy jsou studie možných lokací. Nezakládají nová patra. Všechny tři kompozice ověřit ze skutečné výšky herní kamery.
