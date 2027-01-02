# Modely pro příběh a atmosféru

Zadání od uživatele z 1. 1. 2027. Každý prompt je hotový, stačí ho zkopírovat do Meshy (nebo do Gemini na obrázek a ten do Meshy). Hra model použije sama, jakmile se soubor objeví v `main` pod uvedeným jménem. Dokud chybí, kreslí se náhradní tvar z kódu.

Společné: formát GLB, osa Y nahoru, čelem k +Z, počátek na zemi uprostřed podstavy, žádné světlo ani kamera v souboru. Jiné soubory hry neměnit, zapojení dělá Claude.

Pořadí: nejdřív část 1, pak 6 a 2. Ostatní podle času.

## 1. Monumentální architektura

Složka `navrh/modely/svet/`, do 15 tisíc trojúhelníků, textury 1024, do 1,5 MB, bez kostry. Andělé, stěna kostnice, oblouk a kadidelnice stojí na patře mnohokrát, těm stačí 6 až 8 tisíc trojúhelníků.

### `andel_placici.glb`
Plačící kamenný anděl: obří sochy podél chrámové lodi.

```text
Monumental weeping stone angel statue, four times human height, folded broken wings, head bowed, face buried in both hands, long carved robe with deep folds, cracked grey stone with dark water stains like tears running down the arms, moss in the cracks, standing on a square gothic pedestal. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `andel_otoceny.glb`
Druhá póza téhož anděla (pro sochy, které se pohnou, když se hráč nedívá).

```text
The same monumental weeping stone angel statue on the same square gothic pedestal, but now the hands are lowered and reaching forward, the head is raised and turned to the side, the eyes are hollow black sockets, wings half opened, cracked grey stone with dark tear stains. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `obr_ukrizovany.glb`
Ukřižovaný obr: dominanta arény bosse.

```text
Gigantic dead giant crucified on a massive rough timber cross, five times human height, skeletal and mummified, wrapped in ragged burial cloth, iron chains and thick ropes around the arms, a rusted iron crown covering the face, hundreds of small candles melted at the base of the cross. Solemn, not gory. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `oltar_goticky.glb`
Gotický oltář: oběti, relikvie, interakce.

```text
Gothic stone altar with a carved triptych of saints with worn-away faces behind it, pointed arches and small pinnacles, black cloth over the stone table, bone relics in small glass cases, an empty shallow offering bowl in the middle, dripping candles on both sides. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `kostnice_stena.glb`
Kostnice: díl stěny z lebek, opakovatelný vedle sebe.

```text
Modular ossuary wall segment, four metres wide and four metres tall, made of thousands of neatly stacked human skulls and long bones in decorative rows, framed by dark stone pillars on the left and right edge so the segments can repeat side by side, flat back side. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `kostnice_oblouk.glb`
Kostnice: oblouk nad průchodem.

```text
Ossuary archway, a tall pointed gothic arch built from stacked human skulls and crossed thigh bones, dark stone keystone with a carved hourglass, open walkable passage in the middle, flat on both sides. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `varhany.glb`
Monumentální varhany (tělo bez píšťal, píšťaly zvlášť).

```text
Monumental gothic pipe organ case, five times human height, black carved oak with pointed arches, skull and ivy carvings, a large keyboard console with yellowed keys at the bottom, empty round sockets on top where the pipes stand, brass bellows on the sides. No pipes in the sockets. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `varhany_pistala.glb`
Jedna píšťala varhan (hra je poskládá a rozhýbe).

```text
Single tall organ pipe, tarnished tin and brass, round body with a pointed mouth opening near the bottom, small verdigris stains, slightly dented, standing upright. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `rozeta_rozbita.glb`
Rozbitá rozeta: barevné paprsky měsíčního světla.

```text
Huge broken gothic rose window, circular stone tracery frame, half of the coloured glass is missing, remaining shards in deep blue, violet, green and amber, cracked stone ribs, flat circular object seen from the front. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `kadidelnice_obri.glb`
Obří kadidelnice: houpe se nad hráčem.

```text
Giant swinging church censer, twice human height, blackened silver with pierced gothic windows, glowing embers visible inside, three short chains joined by one large ring at the top, soot stains. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `zvon_obri.glb`
Obří prasklý zvon: dominanta Zvonové jámy v huti (hra ho sama nakloní a zaboří).

```text
Gigantic broken bronze church bell, four times human height, standing on its rim, one long crack from the rim to the crown widening into a gap a man could step through, molten orange glow inside the crack, band of skull reliefs and worn inscription, torn iron hanger on top, verdigris and soot. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `sarkofag.glb`
Sarkofág zavřený.

```text
Closed gothic stone sarcophagus with a lying carved knight effigy on the lid, face worn smooth, carved mourners along the sides, cracked corner, dust and candle wax. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `sarkofag_rozbity.glb`
Sarkofág po rozbití.

```text
The same gothic stone sarcophagus broken open, the lid with the carved knight split in two and slid to the side, dark empty inside with torn burial cloth, loose stone chunks resting against the sides. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

## 2. Druhá podoba bossů

Složka `navrh/modely/`, do 20 tisíc trojúhelníků, textury 1024 až 2048, stejná kostra a póza jako první podoba.

### `brez2.glb`
Řezník: prasklá železná maska, pod ní zdeformovaná tvář.

```text
The Butcher, second form: a huge hunched butcher in a blood-dark leather apron, his riveted iron mask is cracked and half fallen away, underneath is a monstrous swollen non-human face of scar tissue and bone, broken mask straps hanging, chains around the shoulders, one giant cleaver arm. Dark gothic graveyard world, realistic, weathered cloth, worn leather and bone. Single full-body character in a neutral A-pose, arms slightly away from the body, facing forward, game-ready PBR, clean silhouette from above, no ground plane, no background, no text.
```

### `bvdo2.glb`
Vdova: roztržený závoj a kostěné končetiny ze zad.

```text
The Widow, second form: a tall thin woman in a torn black mourning dress, the long veil is ripped open and trailing, six long jointed bone limbs like spider legs grow out of her back and arch over her shoulders, the face is an empty dark hollow with a cracked porcelain mask, silver wedding rings on bone fingers. Dark gothic graveyard world, realistic, weathered cloth, worn leather and bone. Single full-body character in a neutral A-pose, arms slightly away from the body, facing forward, game-ready PBR, clean silhouette from above, no ground plane, no background, no text. The face is hidden by a mask, veil, hood or deep shadow.
```

### `kat2.glb`
Kat: odpadlá zbroj, rozpálená kostra.

```text
The Hangman, second form: a giant executioner whose black plate armour has fallen off, only a few burnt straps and one shoulder plate remain, a massive glowing red-hot skeleton with cracked charcoal bones and embers between the ribs, a scorched hood hanging over the skull, thick rope around one arm. Dark gothic graveyard world, realistic, weathered cloth, worn leather and bone. Single full-body character in a neutral A-pose, arms slightly away from the body, facing forward, game-ready PBR, clean silhouette from above, no ground plane, no background, no text. The face is hidden by a mask, veil, hood or deep shadow.
```

### `zvonik_boss.glb`
Nový boss Zvoník, první podoba.

```text
The Ringer, colossal boss: a gigantic swollen church bell-ringer, four times human size, a huge cracked bronze church bell is overgrown into his chest and belly with flesh, rope and iron bands around it, thick bell ropes hang from his arms, a small head under a rough sackcloth hood, bare heavy feet, verdigris running down the skin. Dark gothic graveyard world, realistic, weathered cloth, worn leather and bone. Single full-body character in a neutral A-pose, arms slightly away from the body, facing forward, game-ready PBR, clean silhouette from above, no ground plane, no background, no text. The face is hidden by a mask, veil, hood or deep shadow.
```

### `zvonik_boss2.glb`
Zvoník, druhá podoba.

```text
The Ringer, second form: the same gigantic bell-ringer, the bronze bell in his chest has burst open and glows inside, an iron clapper on a chain swings out of it like a tongue, the sackcloth hood is gone and the head is a smooth bronze bell with no face, ropes whip around the arms. Dark gothic graveyard world, realistic, weathered cloth, worn leather and bone. Single full-body character in a neutral A-pose, arms slightly away from the body, facing forward, game-ready PBR, clean silhouette from above, no ground plane, no background, no text. The face is hidden by a mask, veil, hood or deep shadow.
```

## 3. Evoluce zbraní a výbava hrobníka

Složka `navrh/modely/zbrane/`, do 7 tisíc trojúhelníků, textura 1024, hlaveň míří na -Y jako u brokData.js.

### `brok_posvecena.glb`
Brokovnice posvěcená.

```text
Double-barrelled shotgun, consecrated version: dark walnut stock, polished silver engravings of angels and gothic tracery on the receiver and barrels, a small silver cross inlaid in the stock, a strip of white prayer cloth tied around the forend. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `brok_prokleta.glb`
Brokovnice prokletá, organická proměna.

```text
Double-barrelled shotgun, cursed version: the wooden stock is turning into bone and dark sinew, the two barrels are grown together with ribs, small teeth around the muzzles, black thorns along the top, a dim sickly green glow in the cracks. Still clearly readable as a shotgun. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `vybava_koruna.glb`
Nasazená relikvie: trnová koruna na klobouk.

```text
Crown of iron thorns shaped to sit around the brim of a wide gravedigger hat, rusted iron, one dried red rose. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `vybava_lampa.glb`
Nasazená relikvie: lucerna na opasek.

```text
Small old mining lantern on a leather belt loop, soot-stained glass, brass frame, warm candle inside. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `vybava_prsteny.glb`
Nasazená relikvie: řetízek s prsteny na hruď.

```text
Short tarnished silver chain holding seven old wedding rings, meant to hang across a coat chest. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `vybava_zvon.glb`
Nasazená relikvie: zvonek na rameno.

```text
Small cracked bronze hand bell with a leather strap, meant to hang from a coat shoulder. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

## 3b. Zbraně nablízko

Složka `navrh/modely/zbrane/`, do 7 tisíc trojúhelníků, textura 1024, do 1 MB, bez kostry a bez animací, jedna síť s jedním materiálem. Zbraň stojí svisle: rukojeť nahoře (+Y), čepel nebo hlava dole (-Y), ostří míří do stran po ose Z, naplocho je po ose X. Nic se na modelu nedoplňuje: žádná ruka, stojan, řetěz ani podstavec. Velikost ani střed řešit netřeba, hra si model srovná podle náhradního tvaru (`zbraneGlb.js`). Nakonec přidej název souboru do `navrh/modely/seznam.json`.

### `mec.glb`
Popravčí meč (Headsman’s sword).

Obrázek:

```text
Product photo of one medieval executioner’s sword, hanging vertically with the grip at the top and the blade straight down, seen from the broad flat side, centred, whole weapon in frame, plain mid-grey background, soft even light. Wide straight double-edged blade with parallel edges and a blunt, squared-off rounded end without a point, two shallow fullers, three small round holes near the end, a small worn brass cross inlaid below the guard. Plain straight iron crossguard with slightly flared ends, long two-handed grip wrapped in cracked dark leather, disc-shaped iron pommel with a brass rim. Old cold steel with nicks and faint rust near the guard, no blood, no gems, no runes, no glow.
```

Meshy (obrázek → model):

```text
Medieval executioner’s sword, broad straight blade with a blunt rounded end and no point, two fullers, three small holes near the end, straight iron crossguard, long leather-wrapped two-handed grip, disc pommel. Thin sharp edges, flat blade, symmetrical. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `palc.glb`
Náhrobní palice (Tombstone maul).

Obrázek:

```text
Product photo of one heavy two-handed maul made from a gravestone, standing vertically with the handle at the top and the head at the bottom, seen from the side, centred, whole weapon in frame, plain mid-grey background, soft even light. The head is a small weathered limestone headstone lying on its side: a rounded arch on one end and a broken flat foot on the other, a worn carved cross and a few illegible lines on the broad faces, chipped corners, a little dry moss in the cracks. Two wide forged iron straps with rivets clamp the stone to a thick oak handle with iron wedges, dark leather wrap on two places of the handle and an iron cap at its end. No readable letters, no blood, no glow.
```

Meshy (obrázek → model):

```text
Two-handed war maul whose head is a small weathered gravestone lying on its side, rounded arch on one end, broken flat foot on the other, carved worn cross, two riveted iron straps, thick oak handle with leather wraps and an iron end cap. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `srpy.glb`
Srp (Twin sickles). Jen jeden kus, hra ho nakreslí do každé ruky.

Obrázek:

```text
Product photo of one old harvest sickle turned into a weapon, hanging vertically with the wooden handle at the top and the curved blade below, seen from the flat side, centred, whole tool in frame, plain mid-grey background, soft even light. Slim crescent blade that leaves the handle, swings out to one side and curls back in a long narrow hook with a needle point, sharpened on the inner edge, dark forged spine and a bright honed edge. Short turned ash handle wrapped in dark cord, iron ferrule with a thin brass ring, rounded iron butt. Worn, oiled, a little rust at the base, no blood, no runes, no glow.
```

Meshy (obrázek → model):

```text
Single harvest sickle as a weapon, slim crescent blade curling into a long narrow hook, sharpened inner edge, dark spine, short cord-wrapped ash handle with an iron ferrule and a brass ring. One sickle only, thin blade. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

## 4. Živý dvůr

Složka `navrh/modely/`, do 15 tisíc trojúhelníků, textura 1024, kostra a klipy Idle, Work, Talk.

### `dvur_kovar.glb`
Kovář brousící zbraně.

```text
Old blacksmith, broad shoulders, heavy leather apron, rolled sleeves, a dark iron welding-like visor of riveted plates covering the face, burn scars on the forearms, holding an axe blade against an invisible grindstone. Animations: Idle, Work (grinding the blade), Talk. Dark gothic graveyard world, realistic, weathered cloth, worn leather and bone. Single full-body character in a neutral A-pose, arms slightly away from the body, facing forward, game-ready PBR, clean silhouette from above, no ground plane, no background, no text. The face is hidden by a mask, veil, hood or deep shadow.
```

### `dvur_brus.glb`
Brus ke kováři.

```text
Foot-powered grindstone, large round sandstone wheel in a heavy oak frame, iron crank and pedal, small water trough, metal dust. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `dvur_jeptiska.glb`
Slepá jeptiška sešívající rubáše.

```text
Blind nun, elderly and thin, black habit, a white linen bandage wrapped over the eyes and a deep hood keeping the rest of the face in shadow, sitting on a low stool, sewing a long grey burial shroud on her lap with a bone needle. Animations: Idle, Work (sewing), Talk. Dark gothic graveyard world, realistic, weathered cloth, worn leather and bone. Single full-body character in a neutral A-pose, arms slightly away from the body, facing forward, game-ready PBR, clean silhouette from above, no ground plane, no background, no text. The face is hidden by a mask, veil, hood or deep shadow.
```

### `dvur_obchodnik.glb`
Obchodník přepočítávající mince.

```text
Travelling merchant, hunched and wrapped in many layered coats, wide scarf up to the eyes and a low brimmed hat, pouches and small bones on strings, slowly counting old coins from one palm into the other. Animations: Idle, Work (counting coins), Talk. Dark gothic graveyard world, realistic, weathered cloth, worn leather and bone. Single full-body character in a neutral A-pose, arms slightly away from the body, facing forward, game-ready PBR, clean silhouette from above, no ground plane, no background, no text. The face is hidden by a mask, veil, hood or deep shadow.
```

### `dvur_alchymista.glb`
Alchymista s pochybnými lektvary.

```text
Alchemist, tall and crooked, long stained coat, leather plague mask with round dark glass eyes, belt full of vials, stirring a small steaming cauldron with a long spoon. Animations: Idle, Work (stirring), Talk. Dark gothic graveyard world, realistic, weathered cloth, worn leather and bone. Single full-body character in a neutral A-pose, arms slightly away from the body, facing forward, game-ready PBR, clean silhouette from above, no ground plane, no background, no text. The face is hidden by a mask, veil, hood or deep shadow.
```

### `dvur_stul.glb`
Alchymistův stůl.

```text
Alchemist work table, dark wood, crooked glass retorts and tubes with green and amber liquid, small cauldron on an iron stand, jars with roots and bones, open book with unreadable marks, candle stubs. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

## 5. Prostředí, které reaguje

Složka `navrh/modely/svet/`, do 6 tisíc trojúhelníků, textura 1024, bez kostry, není-li uvedeno jinak.

### `chrlic.glb`
Chrlič: tělo a hlava zvlášť, hlava se otáčí za hráčem.

```text
Crouching stone gargoyle on a ledge, folded bat wings, long claws, cracked dark stone with rain streaks. The head is a separate mesh named head with its pivot at the neck so it can rotate. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `lavice.glb`
Kostelní lavice celá.

```text
Old gothic church pew, dark worn oak, carved ends with pointed arches, dust and wax drops. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `zpovednice.glb`
Zpovědnice celá.

```text
Gothic wooden confessional booth, three parts with a dark curtain in the middle, carved pinnacles, small iron grille, cracked boards. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `viselec.glb`
Zavinuté tělo na provaze (houpe se).

```text
Human-shaped bundle fully wrapped in grey burial cloth and tied with ropes, hanging from a long rope, no face and no skin visible, a small paper tag tied to the feet. Solemn, not gory. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

## 6. Síň trofejí

Složka `navrh/modely/trofeje/`, do 5 tisíc trojúhelníků, textura 1024, bez kostry, bez podstavce.

### `trofej_podstavec.glb`
Podstavec společný pro všechny trofeje.

```text
Low gothic stone plinth for a trophy, square, carved pointed arches on the sides, empty brass name plate in front, flat top. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_brez.glb`
Řezník: prasklá železná maska.

```text
The Butcher's cracked riveted iron mask with a broken leather strap and a rusty meat hook lying through it. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_bvdo.glb`
Vdova: závoj s prsteny.

```text
Torn black mourning veil draped over an iron stand, four silver wedding rings sewn into the lace. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_kat.glb`
Kat: kápě a smyčka.

```text
Scorched executioner hood on a wooden stump, a thick burnt noose coiled around it. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_potap.glb`
Potápěč: přilba a kotva.

```text
Dented old brass diving helmet with a cracked round window, small rusted anchor leaning against it, dried seaweed. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_novo.glb`
Novomanželé: svatební dort pod sklem.

```text
Rotten wedding cake under a dusty glass dome, two small porcelain figures on top holding hands, one without a head. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_mernik.glb`
Zeměměřič: teodolit a řetěz.

```text
Old brass surveyor theodolite on a broken wooden tripod, measuring chain wrapped around the legs. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_loutk.glb`
Loutkář: kříž s nitěmi.

```text
Large wooden marionette control cross with many snapped strings, one wooden puppet hand still hanging from it. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_marg.glb`
Velký zvon: puklý kus bronzu se srdcem.

```text
Large broken piece of a bronze church bell with its iron clapper lying across it, verdigris, hairline cracks. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_zvoboss.glb`
Zvoník: smotaný provaz s rukojetí a puklý zvonek.

```text
Thick frayed bell rope coiled into a heavy pile, its worn red-and-white woollen grip standing upright out of the coil, a small cracked bronze bell half swallowed by the rope, a jagged split in the bell with a dull ember-orange glow inside. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_sbor.glb`
Shromáždění: zpěvník a svíce.

```text
Thick charred hymn book lying open, thirteen burnt-down candles melted together around it. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_opat.glb`
Stařešina: koruna ze svící a hůl.

```text
The Elder's crown made of melted candles on a bone ring, leaning against a broken wooden crozier. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

### `trofej_prvni.glb`
Smrt: kosa bez ostří a lopata.

```text
Ancient black scythe handle without a blade crossed with a worn gravedigger shovel, tied together with one white thread. Dark gothic graveyard world, weathered and believable, realistic hand-sculpted detail, muted cold palette with small warm accents. Single isolated object, game-ready PBR, clean readable silhouette from above, no ground plane, no background, no text.
```

## Postavy: postup od ledna 2027

Platí pro každou postavu, která se ve hře hýbe. Věcí a soch se netýká.

1. Obrázek v póze A: ruce šikmo od těla, dlaně k tělu, nohy na šířku ramen, viditelná mezera mezi pažemi a trupem i mezi nohama. Pohled zepředu, celá postava.
2. Prázdné ruce. Zbraň nebo nástroj je samostatný model.
3. Hlava z jednoho kusu: buď maska přes celý obličej bez vousů a kůže, nebo obličej bez přilby. Meshy vousy pod přilbou maluje na plech.
4. Dlouhá sukně a plášť nesmí zakrýt nohy, jinak kostra nesedí.
5. V Meshy zvolit Rigovat model a umístit značky kloubů. Vyexportovat GLB s kostrou (skin) a klipem Idle, ostatní pohyby dodá hra ze své knihovny.
6. Do 20 tisíc trojúhelníků, textura 1024, bez nápisů na modelu.

### Kovář znovu (`navrh/modely/dvur_kovar.glb`)

Obrázek (Gemini):

> Full body character reference, front view, strict A-pose, arms straight and angled 45 degrees away from the body, palms facing the body, empty hands with separated fingers, legs shoulder width apart, clear gap between arms and torso and between the legs. A massive medieval village blacksmith. His whole head is covered by a single riveted black iron welding helmet with one narrow horizontal eye slit, completely dark inside, no beard, no visible skin on the face or neck. Thick soot-stained leather apron ending above the knees, rolled-up dark blue linen sleeves, bare muscular forearms with burn scars, leather wrist straps, wool trousers, heavy boots. Gothic horror, realistic worn materials, muted colors, even soft lighting, plain light gray background, no text, no weapon, no tools.

Meshy: Image to 3D, symetrie zapnutá, póza A-pose, 15 000 trojúhelníků, textura 1024. Potom Rigovat model, Humanoid, export GLB.

Sekera kováře (`navrh/modely/dvur_sekera.glb`), samostatně:

> A single heavy blacksmith axe head on a short ash wood handle, hand-forged black iron, hammer marks, bright freshly ground edge, realistic worn materials, centered, isolated on plain light gray background, no text, no hands.

Meshy: Image to 3D, 3 000 trojúhelníků, textura 512, bez kostry.

