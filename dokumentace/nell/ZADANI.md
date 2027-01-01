# Nell: 3D model z Meshy

1. Meshy, obrázek na model z více pohledů: `1-zepredu.jpg`, `2-zleva.jpg`, `3-zezadu.jpg`. Tvář zblízka je v `../nell_predloha.jpg` vpravo.
2. A-póza, ruce oddělené od sukně. Textury v plném rozlišení, PBR zapnuté.
3. Export GLB s texturami, do 30 tisíc trojúhelníků, nejlépe i s kostrou (rig) z Meshy.
4. Soubor ulož jako `dokumentace/nell/nell.glb` a nahraj do větve `claude/charming-ride-gztahl`. Do `navrh/` ho nedávej, aby ho nestahovali hráči.

Převod do hry (zmenšení, posazení do křesla, pohyb, světlo) se dělá až potom v `navrh/dvurLide.js`, vzor je `sit.js` a `obri.js`.
