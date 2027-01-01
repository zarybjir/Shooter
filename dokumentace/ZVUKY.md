# Zvuky střelby: odkud jsou

Výstřely, přebíjení, dopady a sekundární útoky skládá `nastroje/strelba/vyrob.py` z nahrávek v tabulkách níže. Všechny jsou z opengameart.org a všechny mají licenci CC0 (volné dílo, lze je měnit i prodávat, uvedení autora není podmínkou). Zdrojové nahrávky v repozitáři nejsou, ve hře jsou jen hotové složeniny v `navrh/zvuk/`.

Kde autor nabízí víc licencí, je použitá CC0. Použité soubory celkem: 340 z 52 sbírek.

## Jak zvuky vyrobit znovu

1. Stáhni sbírky z adres níže, každou rozbal do vlastní složky a všechny dej do jedné společné.
2. `python3 -I nastroje/strelba/vyrob.py <složka> [složka pro WAV]` (numpy, scipy, ffmpeg s libopus a libmp3lame). Zapíše `navrh/zvuk/` a `navrh/strelbaData.js`.
3. `python3 -I nastroje/strelba/zmer.py <složka WAV> [obrázek.png]` změří náběh, hlasitost, těžiště a podobnost zbraní a namaluje spektrogramy. Potom `node nastroje/zvuk.cjs <port> <složka> zbrane,sekund,ukazka,bojT` změří totéž ve hře.

## The Free Firearm Sound Library

Autor: Ben Jaszczak a další (vložil bart). Licence: CC0. Adresa: https://opengameart.org/content/the-free-firearm-sound-library

| Soubor | Použito v |
|---|---|
| 1911/A_42P.wav | revo, s_dvoj |
| 1917/B_24P.wav | delo, puska, vybuch |
| Arisaka/E_25P.wav | puska, vyst |
| Bersa/F_47P.wav | dvoj, s_dvoj |
| CD/H_21P.wav | brok, s_brok |
| Carl Gustav M45/G_20P.wav | samo |
| Carl Gustav M45/G_31P.wav | samo |
| Marlin 336/I_22P.wav | revo, vyst |
| Model 12/K_17P.wav | brok |
| Model 12/K_22P.wav | brok, mozd, s_mozd, vyst |
| Mosin Nagant/M_21P.wav | blesk, delo, ocasK, puska, s_hromn, vybuch |
| Mosin Nagant/M_26P.wav | ocasV, puska |
| Mossberg/N_26P.wav | brok, ocasV |
| Mossberg/N_30P.wav | brok, delo, ocasK |
| Nova/O_17P.wav | brok |
| Nova/O_21P.wav | brok, mozd |
| PPSh/P_16P.wav | samo |
| PPSh/P_30P.wav | samo |
| Ruger Mark III/R_35P.wav | bic, dvoj, s_bic |
| Ruger Single Six/S_14P.wav | bic, blesk, dvoj, flin, hromn, s_hromn |
| Savage 10 .300 Blackout/T_27P.wav | harp, lebk, vyst |
| Smith & Wesson 642/V_22P.wav | bic, revo |
| Smith & Wesson 642/V_27P.wav | krit, ocasK, revo, s_dvoj |
| Tikka/W_24P.wav | ocasV, puska |
| Tikka/W_29P.wav | delo, puska, vybuch |
| Walther PPQ/X_31P.wav | dvoj, revo |
| Walther PPQ/X_39P.wav | dvoj, revo, s_dvoj |

## 10 Book Page Flips

Autor: StarNinjas. Licence: CC0. Adresa: https://opengameart.org/content/10-book-page-flips

| Soubor | Použito v |
|---|---|
| book_flip.1.ogg | n_papir |
| book_flip.10.ogg | s_zalm, zalm |
| book_flip.2.ogg | s_zalm |
| book_flip.3.ogg | n_papir, s_zalm |
| book_flip.4.ogg | s_zalm, zalm |
| book_flip.5.ogg | s_zalm, zalm |
| book_flip.6.ogg | s_zalm, zalm |
| book_flip.7.ogg | s_zalm, zalm |
| book_flip.8.ogg | s_zalm, zalm |
| book_flip.9.ogg | n_papir |

## 100 CC0 metal and wood SFX

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/100-cc0-metal-and-wood-sfx

| Soubor | Použito v |
|---|---|
| door_open_01.ogg | nabito, puska, s_puska |
| hammer_01.ogg | hreb, zvek |
| hammer_02.ogg | hreb, zvek |
| hammer_03.ogg | hreb, zvek |
| hammer_04.ogg | hreb, s_zvek, zvek |
| keys_07.ogg | nabojnice |
| lock_open_01.ogg | puska |
| metal_close_01.ogg | n_kov, nabitoS |
| metal_falling_02.ogg | nabojnice |
| metal_hit_02.ogg | ladi, nabojnice, odskok |
| metal_hit_03.ogg | d_kov |
| metal_hit_04.ogg | ladi, odskok, s_ladi |
| metal_hit_05.ogg | ladi, odskok, revo, samo |
| metal_sheet_01.ogg | pila |
| metal_sheet_02.ogg | pila |
| metal_sheet_04.ogg | pila |
| metal_sheet_05.ogg | kadi |
| metal_sheet_06.ogg | pila, s_mec, s_pila |
| metal_slam_01.ogg | harp, palc_k, palc_p, s_harp, s_samo, special |
| metal_spring_01.ogg | pila |
| metal_spring_02.ogg | kuse, pila |
| tools_03.ogg | nabojnice |
| tools_04.ogg | s_samo |
| wood_cracking_01.ogg | bic, d_drevo |
| wood_cracking_02.ogg | bic, d_drevo |
| wood_cracking_03.ogg | bic, d_drevo, palc_n, s_bic |
| wood_cracking_04.ogg | bic, d_drevo |
| wood_hammer_01.ogg | hreb |
| wood_hammer_02.ogg | hreb, s_hreb |
| wood_hit_01.ogg | d_drevo |
| wood_hit_04.ogg | d_drevo |
| wood_hit_06.ogg | d_drevo |
| wood_hit_08.ogg | d_drevo |
| wood_slam_01.ogg | kuse |
| wood_slam_02.ogg | palc_d, s_roj |
| wood_slam_03.ogg | kuse, palc_d, palc_p, s_kuse, s_sekr |
| wood_slam_04.ogg | kuse, pist |

## 100 CC0 SFX

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/100-cc0-sfx

| Soubor | Použito v |
|---|---|
| glass_01.ogg | slzy |
| glass_02.ogg | slzy |
| glass_03.ogg | slzy |
| glass_04.ogg | slzy |
| gong_01.ogg | s_ladi |
| gong_02.ogg | s_cep, s_kadi, s_zvek, zvek |
| metal_05.ogg | mozd |
| metal_07.ogg | mozd, palc_k, s_mozd |
| metal_10.ogg | mozd |
| plop_01.ogg | cibu, flas, roj |
| plop_02.ogg | cibu, mozd, s_cibu |
| pot_01.ogg | cep, kadi |
| pot_02.ogg | cep, kadi |
| splash_02.ogg | d_voda, flas2 |
| spring_05.ogg | luk, s_luk |
| switch_01.ogg | hreb, prazdno, samo |
| switch_02.ogg | hreb, prazdno |
| wooden_01.ogg | n_papir |
| wooden_02.ogg | n_papir, s_zalm |
| wooden_03.ogg | n_papir |

## 100 CC0 SFX #2

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/100-cc0-sfx-2

| Soubor | Použito v |
|---|---|
| sfx100v2_air_01.ogg | mozd, pist, s_pist, s_zalm, svice |
| sfx100v2_glass_01.ogg | flas |
| sfx100v2_glass_02.ogg | flas, s_lucr |
| sfx100v2_glass_03.ogg | n_sklo |
| sfx100v2_glass_04.ogg | flas |
| sfx100v2_glass_05.ogg | n_sklo |
| sfx100v2_glass_06.ogg | flas, n_sklo |
| sfx100v2_metal_hit_01.ogg | d_kov |
| sfx100v2_switch_01.ogg | prazdno |
| sfx100v2_switch_02.ogg | prazdno |
| sfx100v2_thunder_01.ogg | hromn |

## 20 Sword Sound Effects (Attacks and Clashes)

Autor: StarNinjas. Licence: CC0. Adresa: https://opengameart.org/content/20-sword-sound-effects-attacks-and-clashes

| Soubor | Použito v |
|---|---|
| sword.10.ogg | cep, kosa, mec, mec_b, mec_t, palc, palc_t, pila, s_kosa, s_sekr, s_srpy, sekr, slzy, srpy, srpy_t |
| sword.4.ogg | cep, kosa, mec, mec_b, mec_t, palc, palc_t, pila, s_cep, s_sekr, s_srpy, sekr, slzy, special, srpy, srpy_t |
| sword.5.ogg | cep, kosa, mec, mec_b, mec_t, palc, palc_t, pila, s_kosa, s_mec, s_palc, s_revo, s_sekr, s_srpy, sekr, slzy, special, srpy, srpy_t |
| sword.7.ogg | kosa, mec, mec_b, mec_t, palc, s_srpy, sekr, slzy, srpy, srpy_t |
| sword.8.ogg | cep, kosa, mec, mec_b, mec_t, palc, palc_t, pila, s_sekr, s_slzy, s_srpy, sekr, slzy, special, srpy, srpy_t |

## 25 CC0 mud sfx

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/25-cc0-mud-sfx

| Soubor | Použito v |
|---|---|
| mud_02.ogg | cibu |
| mud_03.ogg | cibu, palc_d, s_cibu |
| mud_04.ogg | cibu |
| mud_05.ogg | cibu |
| mud_08.ogg | cibu |
| mud_11.ogg | cibu |
| mud_12.ogg | cibu |
| mud_16.ogg | cibu |
| mud_17.ogg | cibu |
| mud_18.ogg | cibu, palc_d, s_cibu |
| mud_19.ogg | palc_d, s_cibu |
| mud_20.ogg | cibu |
| mud_25.ogg | cibu |

## 30 CC0 SFX loops

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/30-cc0-sfx-loops

| Soubor | Použito v |
|---|---|
| saw.ogg | pila, s_pila |

## 33 metal clang sounds from cast iron pans

Autor: bart. Licence: CC0. Adresa: https://opengameart.org/content/33-metal-clang-sounds-cast-iron-pans

| Soubor | Použito v |
|---|---|
| cast iron clangs - Marker #14.wav | d_kov |
| cast iron clangs - Marker #21.wav | d_kov |
| cast iron clangs - Marker #27.wav | d_kov |
| cast iron clangs - Marker #3.wav | d_kov |
| cast iron clangs - Marker #8.wav | d_kov |

## 4 Metal Dings/Rings

Autor: StarNinjas. Licence: CC0. Adresa: https://opengameart.org/content/4-metal-dingsrings

| Soubor | Použito v |
|---|---|
| ding.1.ogg | lucr, s_lucr, s_revo |
| ding.2.ogg | ladi, nabitoS, s_ladi, zvek |
| ding.3.ogg | ladi, s_ladi, zvek |
| ding.4.ogg | odskok |

## 40 CC0 water / splash / slime SFX

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/40-cc0-water-splash-slime-sfx

| Soubor | Použito v |
|---|---|
| bubble_01.ogg | flas |
| bubble_02.ogg | flas |
| bubble_03.ogg | flas |
| loop_bubbles_02.ogg | flas2, s_flas |
| splash_03.ogg | d_voda, flas2 |
| splash_04.ogg | s_harp |
| splash_05.ogg | d_voda, flas2 |
| splash_08.ogg | flas2, s_flas |
| splash_09.ogg | d_voda |
| splash_10.ogg | d_voda |

## 75 CC0 breaking / falling / hit sfx

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx

| Soubor | Použito v |
|---|---|
| bfh1_glass_breaking_01.ogg | flas2, krystal, led |
| bfh1_glass_breaking_03.ogg | flas2, krystal, led |
| bfh1_glass_breaking_04.ogg | led |
| bfh1_glass_breaking_05.ogg | flas2, krystal |
| bfh1_glass_breaking_06.ogg | flas2, led |
| bfh1_glass_falling_01.ogg | flas2 |
| bfh1_glass_falling_02.ogg | flas2 |
| bfh1_glass_falling_03.ogg | flas2 |
| bfh1_glass_falling_04.ogg | flas2 |
| bfh1_hit_06.ogg | d_kamen |
| bfh1_hit_08.ogg | d_kamen |
| bfh1_hit_11.ogg | nabojnice |
| bfh1_metal_falling_03.ogg | retez |
| bfh1_metal_falling_04.ogg | nabojnice, retez |
| bfh1_metal_falling_05.ogg | retez |
| bfh1_metal_hit_01.ogg | nabojnice |
| bfh1_metal_hit_02.ogg | d_kov |
| bfh1_metal_hit_04.ogg | d_kov |
| bfh1_metal_hit_06.ogg | d_kov |
| bfh1_rock_falling_01.ogg | cibu, d_kamen, palc_d, vybuch |
| bfh1_rock_falling_02.ogg | cibu, d_kamen, palc_d, palc_n, s_cibu, s_palc, vybuch |
| bfh1_rock_falling_03.ogg | cibu, d_kamen, palc_d, vybuch |
| bfh1_rock_falling_04.ogg | d_kamen, palc_d |
| bfh1_rock_falling_08.ogg | cibu, d_kamen, palc_d, vybuch |
| bfh1_rock_falling_09.ogg | vybuch |
| bfh1_rock_hit_01.ogg | d_kamen, odskok |
| bfh1_wood_breaking_01.ogg | bic |
| bfh1_wood_breaking_02.ogg | bic |
| bfh1_wood_hit_01.ogg | d_drevo |
| bfh1_wood_hit_02.ogg | d_drevo |
| bfh1_wood_hit_03.ogg | d_drevo |

## 8 wet squish, slurp impacts

Autor: Independent.nu. Licence: CC0. Adresa: https://opengameart.org/content/8-wet-squish-slurp-impacts

| Soubor | Použito v |
|---|---|
| impactsplat02.mp3.flac | d_maso |
| impactsplat03.mp3.flac | d_maso |
| impactsplat05.mp3.flac | d_maso |

## 80 CC0 RPG SFX

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/80-cc0-rpg-sfx

| Soubor | Použito v |
|---|---|
| blade_01.ogg | mec, mec_y, mec_z, sekr, srpy_z |
| blade_02.ogg | mec, mec_y, mec_z, sekr, srpy_z |
| blade_03.ogg | mec, mec_y, mec_z, s_sekr, sekr, srpy_z |
| book_01.ogg | zalm |
| book_02.ogg | zalm |
| book_03.ogg | zalm |
| book_04.ogg | zalm |
| chain_01.ogg | cep, harp, kadi, n_kov, retez |
| chain_02.ogg | cep, harp, kadi, n_kov, retez |
| chain_03.ogg | cep, harp, kadi, n_kov, retez, s_cep, s_harp, s_kadi |
| item_gem_01.ogg | slzy |
| item_gem_02.ogg | slzy |
| item_gem_03.ogg | slzy |
| item_gem_04.ogg | slzy |
| item_stone_01.ogg | d_kamen |
| lock_01.ogg | n_bubinek, n_kov, prazdno, revo, s_revo, vymena |
| lock_02.ogg | dvoj, n_bubinek, n_kov, prazdno, revo, s_revo, vymena |
| lock_03.ogg | n_bubinek, n_kov, prazdno, revo, s_revo, vymena |
| spell_fire_01.ogg | plamen, svice_z |
| spell_fire_03.ogg | plamen, s_svice, svice_k |
| spell_fire_04.ogg | plamen, svice_k |
| spell_fire_06.ogg | plamen, svice_z |
| wood_02.ogg | palc, sekr |
| wood_03.ogg | palc, sekr |
| wood_05.ogg | palc, sekr |

## Battle at sea

Autor: Thimras. Licence: CC0. Adresa: https://opengameart.org/content/battle-at-sea

| Soubor | Použito v |
|---|---|
| cannon_fire_1.ogg | brok, delo, mozd, s_brok, s_mozd, s_puska, special, vybuch |
| cannon_hit_cannon_1.ogg | delo, vybuch |
| cannon_hit_ship_short.ogg | vybuch |
| cannon_hit_wall_no_splash.ogg | palc_d, s_hreb, s_mec, s_palc, vybuch |

## Bell dings/chimes

Autor: PWL. Licence: CC0. Adresa: https://opengameart.org/content/bell-dingschimes

| Soubor | Použito v |
|---|---|
| bell_ding2.wav | s_zvek, zvek |
| bell_ding4.wav | nabitoS, s_bic, s_zvek, zvek |

## Bird,cricket,frog and mosquito sounds

Autor: Aj_. Licence: CC0. Adresa: https://opengameart.org/content/birdcricketfrog-and-mosquito-sounds

| Soubor | Použito v |
|---|---|
| distressedMosquito.wav | roj, s_roj |

## Bones 2

Autor: AntumDeluge. Licence: CC0. Adresa: https://opengameart.org/content/bones-2

| Soubor | Použito v |
|---|---|
| bones-2.ogg | n_kost, s_puska, s_zebro |

## Bones rattle

Autor: congusbongus. Licence: CC0. Adresa: https://opengameart.org/content/bones-rattle

| Soubor | Použito v |
|---|---|
| 0.ogg | d_kost, lebk, mec_y, n_kost, puska, zebro |
| 1.ogg | d_kost, mec_y, puska, zebro |
| 2.ogg | d_kost, mec_y, n_kost, puska, zebro |
| 3.ogg | d_kost, mec_y, puska, zebro |
| 4.ogg | d_kost, lebk, n_kost, zebro |
| 5.ogg | d_kost, lebk, s_lebk |
| 6.ogg | d_kost |
| 7.ogg | d_kost |
| 8.ogg | d_kost |
| 9.ogg | d_kost, lebk |

## Book Flip Sounds

Autor: Voltiment555. Licence: CC0. Adresa: https://opengameart.org/content/book-flip-sounds

| Soubor | Použito v |
|---|---|
| BookFlip10.wav | zalm |
| BookFlip11.wav | zalm |
| BookFlip12.wav | zalm |
| BookFlip2.wav | zalm |

## Breaking Rock

Autor: themightyglider. Licence: CC0. Adresa: https://opengameart.org/content/breaking-rock

| Soubor | Použito v |
|---|---|
| rock_break_0.ogg | d_kamen |

## Catching fire

Autor: themightyglider. Licence: CC0. Adresa: https://opengameart.org/content/catching-fire

| Soubor | Použito v |
|---|---|
| flame_0.ogg | plamen, s_kadi, s_svice |

## Chain winch sounds

Autor: bart. Licence: CC0. Adresa: https://opengameart.org/content/chain-winch-sounds

| Soubor | Použito v |
|---|---|
| winch - Marker #5.wav | harp, s_samo |
| winch - Marker #6.wav | retez, s_harp |
| winch - Marker #7.wav | flin, s_flin, s_kuse |
| winch - Marker #8.wav | retez |
| winch - Marker 2.wav | retez |

## Children's Xylophone

Autor: AntumDeluge. Licence: CC0. Adresa: https://opengameart.org/content/childrens-xylophone

| Soubor | Použito v |
|---|---|
| child's_xylophone-1.wav | ladi |

## Compressed Gas Leak SFX

Autor: 0new4y. Licence: CC0. Adresa: https://opengameart.org/content/compressed-gas-leak-sfx

| Soubor | Použito v |
|---|---|
| compressed_gas_leak_0.ogg | lucr, s_lucr, svice |

## Deep Bone Crack/Break SFX

Autor: Zane Little Music. Licence: CC0. Adresa: https://opengameart.org/content/deep-bone-crackbreak-sfx

| Soubor | Použito v |
|---|---|
| Deep Break 1.wav | d_kost, krit, lebk, mec_y, mec_z, n_kost, palc_k, palc_z, puska, s_zebro, zebro |
| Deep Break 10.wav | d_kost, mec_z, palc_z, s_zebro |
| Deep Break 2.wav | s_lebk |
| Deep Break 3.wav | s_puska |
| Deep Break 4.wav | d_kost, krit, lebk, puska, zebro |
| Deep Break 6.wav | d_kost, krit, lebk, mec_y, mec_z, n_kost, palc_k, palc_z, puska, s_zebro, zebro |
| Deep Break 8.wav | d_kost, krit, lebk, mec_y, mec_z, palc_z, puska, s_zebro, zebro |
| Deep Break 9.wav | d_kost, mec_y, mec_z, n_kost, palc_k, palc_z, s_zebro, zebro |

## Electric Buzz

Autor: themightyglider. Licence: CC0. Adresa: https://opengameart.org/content/electric-buzz

| Soubor | Použito v |
|---|---|
| buzz_0.ogg | blesk, hromn, s_hromn |

## Electricity Sound Effects

Autor: BMacZero. Licence: CC0. Adresa: https://opengameart.org/content/electricity-sound-effects-0

| Soubor | Použito v |
|---|---|
| continuousspark.wav | blesk, hromn, s_hromn |
| spark.wav | blesk, hromn, s_hromn |

## Fantasy Weapons and Apparel SFX Library

Autor: Vehicle. Licence: CC0. Adresa: https://opengameart.org/content/fantasy-weapons-and-apparel-sfx-library

| Soubor | Použito v |
|---|---|
| arrow-grab-from-quiver-02.wav | n_tetiva |
| arrow-grab-from-quiver-06.wav | n_tetiva |
| arrow-grab-from-quiver-07.wav | n_tetiva |
| knife-unsheathe-02.wav | vymena |
| knife-unsheathe-03.wav | vymena |
| knife-unsheathe-04.wav | vymena |
| quiver-leather-squeeze-02.wav | luk_tah, vymena |
| quiver-leather-squeeze-05.wav | vymena |
| quiver-leather-squeeze-07.wav | luk_tah, vymena |
| quiver-leather-squeeze-09.wav | vymena |
| sheath-squeeze-06.wav | bic |
| sheath-squeeze-07.wav | bic |
| sword-knife-clash-04.wav | krit |
| sword-knife-clash-05.wav | kosa, mec_b, mec_t |
| sword-knife-clash-06.wav | krit |
| sword-knife-clash-07.wav | kosa |
| sword-knife-clash-09.wav | kosa, krit, mec_b, mec_t, s_kosa, s_mec |
| sword-knife-clash-10.wav | kosa |
| sword-knife-clash-11.wav | kosa, krit, mec_b, mec_t, s_sekr |
| sword-thermos-scrape-04.wav | s_pila, s_srpy, srpy_t |

## Fire Crackling

Autor: AntumDeluge. Licence: CC0. Adresa: https://opengameart.org/content/fire-crackling

| Soubor | Použito v |
|---|---|
| fire-1.wav | svice_k |

## Fireplace Sound loop

Autor: PagDev. Licence: CC0. Adresa: https://opengameart.org/content/fireplace-sound-loop

| Soubor | Použito v |
|---|---|
| fire.wav | kadi, lucr, svice, vybuch |

## Flare ignition

Autor: qubodup. Licence: CC0. Adresa: https://opengameart.org/content/flare-ignition

| Soubor | Použito v |
|---|---|
| ignition.flac | kadi, nabitoS, plamen, s_kadi, s_lucr, s_svice, special, svice_z |

## Fleshy Bone Break/Snap SFX

Autor: Zane Little Music. Licence: CC0. Adresa: https://opengameart.org/content/fleshy-bone-breaksnap-sfx

| Soubor | Použito v |
|---|---|
| Wet Break 10.wav | kosa, krit, mec_y, mec_z, palc_z, srpy_z |
| Wet Break 2.wav | kosa, krit, mec_y, mec_z, palc_z, srpy_z |
| Wet Break 4.wav | kosa, mec_y, mec_z, palc_z, s_kosa, s_mec, srpy_z |
| Wet Break 5.wav | kosa, krit, mec_y, mec_z, palc_z, srpy_z |
| Wet Break 9.wav | kosa, krit, mec_z, palc_z, srpy_z |

## Ghost breath

Autor: qubodup. Licence: CC0. Adresa: https://opengameart.org/content/ghost-breath

| Soubor | Použito v |
|---|---|
| ghostbreath.flac | s_dvoj |

## glass bottle (open & close)

Autor: sinny. Licence: CC0. Adresa: https://opengameart.org/content/glass-bottle-open-close

| Soubor | Použito v |
|---|---|
| glass_bottle_open_0.mp3 | flas, n_sklo |

## Glass Break

Autor: Till Behrend. Licence: CC0. Adresa: https://opengameart.org/content/glass-break

| Soubor | Použito v |
|---|---|
| glass_breaking.wav | krystal, s_flas |

## Gun reload sounds

Autor: SpringySpringo. Licence: CC0. Adresa: https://opengameart.org/content/gun-reload-sounds

| Soubor | Použito v |
|---|---|
| assaultriflereload1_0.wav | nabito |
| gunreload1.wav | n_bubinek, nabito, s_revo |
| shotguncock_0.wav | brok, n_hlaven, s_brok |

## Hammer on Anvil

Autor: themightyglider. Licence: CC0. Adresa: https://opengameart.org/content/hammer-on-anvil

| Soubor | Použito v |
|---|---|
| forger_0.ogg | hreb, s_hreb |

## Ice breaking/shattering

Autor: IgnasD. Licence: CC0. Adresa: https://opengameart.org/content/ice-breakingshattering

| Soubor | Použito v |
|---|---|
| LedasLuzta.ogg | led, slzy |
| LedasLuzta2.ogg | slzy |
| LedasLuzta33.ogg | krystal, led, s_slzy, slzy |
| LedasLuzta4.ogg | led, slzy |
| LedasLuzta5.ogg | led, slzy |

## Ice spells

Autor: bart. Licence: CC0. Adresa: https://opengameart.org/content/ice-spells

| Soubor | Použito v |
|---|---|
| coldsnap.wav | krystal, s_slzy |
| ice.wav | led, s_slzy |

## Impact

Autor: qubodup. Licence: CC0. Adresa: https://opengameart.org/content/impact

| Soubor | Použito v |
|---|---|
| qubodupImpactMeat01.flac | d_maso |
| qubodupImpactMeat02.flac | d_maso |
| qubodupImpactStone.flac | d_kamen |

## Insect Sounds

Autor: fvcalderan. Licence: CC0. Adresa: https://opengameart.org/content/insect-sounds

| Soubor | Použito v |
|---|---|
| insect0.ogg | roj, s_roj |
| insect1.ogg | roj |
| insect2.ogg | roj |
| insect3.ogg | roj |
| insect4.ogg | roj |
| insect5.ogg | roj |

## Medieval sound effects - Weapon Textures

Autor: Ben Jaszczak & Brian Nelson. Licence: CC0. Adresa: https://opengameart.org/content/medieval-sound-effects-weapon-textures

| Soubor | Použito v |
|---|---|
| Crossbow Bolt Pass.wav | s_kuse |
| Crossbow Bolt Passby.wav | kuse, odskok |
| Crossbow Place Bolt.wav | n_tetiva |
| Crossbow Set Nut Against Sear.wav | n_tetiva |
| Crossbow Shoot.wav | harp, kuse, s_kuse |
| English Longbow Draw.wav | luk_tah, s_luk |
| English Longbow Shoot.wav | luk, s_luk |
| Scythian Recurve Arrow Pass.wav | luk |
| Scythian Recurve Heavy Arrow Pass.wav | s_luk |

## Rain + Long Thunder

Autor: WuxiaScrub. Licence: CC0. Adresa: https://opengameart.org/content/rain-long-thunder

| Soubor | Použito v |
|---|---|
| rain-thunder.ogg | blesk, s_hromn |

## Saw or Wood Impact

Autor: StarNinjas. Licence: CC0. Adresa: https://opengameart.org/content/saw-or-wood-impact

| Soubor | Použito v |
|---|---|
| saw_-_starninjas_0.ogg | pila, s_pila |

## Shotgun Reload Sound effects

Autor: zer0_sol. Licence: CC0. Adresa: https://opengameart.org/content/shotgun-reload-sound-effects

| Soubor | Použito v |
|---|---|
| Rack.mp3 | n_hlaven, s_brok |

## Squish Sounds Effects

Autor: EZduzziteh. Licence: CC0. Adresa: https://opengameart.org/content/squish-sounds-effects

| Soubor | Použito v |
|---|---|
| squish_01_0.mp3 | d_maso |
| squish_02.mp3 | d_maso |
| squish_03.mp3 | d_maso |
| squish_05.mp3 | d_maso |
| squish_06.mp3 | d_maso |

## Steam release sounds

Autor: bart. Licence: CC0. Adresa: https://opengameart.org/content/steam-release-sounds

| Soubor | Použito v |
|---|---|
| steam hisses - Marker #1.wav | flas2, harp, hreb |
| steam hisses - Marker #2.wav | flas2, harp, hreb, s_flas |
| steam hisses - Marker #3.wav | flas2, harp, hreb, s_hreb |
| steam hisses - Marker #4.wav | flas2, harp, hreb |
| steam hisses - Marker #5.wav | hreb |

## Swishes Sound Pack

Autor: artisticdude. Licence: CC0. Adresa: https://opengameart.org/content/swishes-sound-pack

| Soubor | Použito v |
|---|---|
| swish-1.wav | sekr, srpy |
| swish-10.wav | zalm, zebro |
| swish-11.wav | zalm, zebro |
| swish-12.wav | zalm, zebro |
| swish-13.wav | zebro |
| swish-2.wav | mec_b, sekr, srpy |
| swish-3.wav | bic, cep, lebk, vyst |
| swish-4.wav | bic, flas, mec_b, sekr, srpy, vyst |
| swish-5.wav | cep, lebk, s_cep |
| swish-6.wav | bic, mec_b, sekr, srpy |
| swish-7.wav | bic, flas, lebk, s_bic, s_zebro, srpy, vyst |
| swish-8.wav | bic, cep, flas, vyst |
| swish-9.wav | cep, flas, lebk, mec_b, sekr, srpy, vyst, zebro |

## Thwack Sounds

Autor: AntumDeluge. Licence: CC0. Adresa: https://opengameart.org/content/thwack-sounds

| Soubor | Použito v |
|---|---|
| thwack-02.wav | d_maso, kuse, luk, slzy, vyst |
| thwack-03.wav | kadi |
| thwack-05.wav | d_maso, kadi, luk |
| thwack-06.wav | kadi |
| thwack-07.wav | kadi |

## Undead Moans

Autor: AntumDeluge. Licence: CC0. Adresa: https://opengameart.org/content/undead-moans

| Soubor | Použito v |
|---|---|
| undead-1.ogg | lebk |
| undead-2.ogg | lebk, s_lebk |
| undead-3.ogg | lebk, s_lebk |
| undead-4.ogg | lebk |

## WIP Raw Pan Flute Audio

Autor: pattingthestar. Licence: CC0. Adresa: https://opengameart.org/content/wip-raw-pan-flute-audio

| Soubor | Použito v |
|---|---|
| Pan Flute D4 1.flac | flin, pist, s_flin, s_pist |
