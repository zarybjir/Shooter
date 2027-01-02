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
