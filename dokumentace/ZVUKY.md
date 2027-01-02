# Zvuky střelby: odkud jsou

Výstřely, přebíjení, dopady, sekundární útoky (`recepty.py`) a zvuky událostí, tedy proměny bossů, Zvoníkův rytmus, mechaniky povolání, zvednutou dlažbu a proud plamenů (`recepty2.py`), skládá `nastroje/strelba/vyrob.py` z nahrávek v tabulkách níže. Všechny jsou z opengameart.org a všechny mají licenci CC0 (volné dílo, lze je měnit i prodávat, uvedení autora není podmínkou). Zdrojové nahrávky v repozitáři nejsou, ve hře jsou jen hotové složeniny v `navrh/zvuk/`.

Kde autor nabízí víc licencí, je použitá CC0. Použité soubory celkem: 439 z 76 sbírek.

## Jak zvuky vyrobit znovu

1. Stáhni sbírky z adres níže, každou rozbal do vlastní složky a všechny dej do jedné společné.
2. `python3 -I nastroje/strelba/vyrob.py <složka> [složka pro WAV]` (numpy, scipy, ffmpeg s libopus a libmp3lame). Zapíše `navrh/zvuk/` a `navrh/strelbaData.js`.
3. `python3 -I nastroje/strelba/zmer.py <složka WAV> [obrázek.png]` změří náběh, hlasitost, těžiště a podobnost zbraní a namaluje spektrogramy. Jen zvuky událostí vyrobí `pridej=prom_brez,prom_bvdo,prom_kat,zvonar,zeme,st_hrobnik,st_kopac,st_posel,st_zvonik,st_vdovec,st_kramar,st_medium` (soubory podle 2. údaje v `Z`), ostatní nechá být. Potom `node nastroje/zvuk.cjs <port> <složka> zbrane,sekund,ukazka,bojT` změří totéž ve hře, scénář `nove` přehraje všechny zvuky událostí za sebou (seznam je v `nastroje/strelba/ukazka.js`), `rytV,rytP,rytR` Zvoníkův odpočet přes palbu a `mecV,mecP,mecR` předzvěsti přes zvuky mechanik.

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
| Mosin Nagant/M_21P.wav | blesk, delo, ocasK, puska, s_hromn, vd_hrom, vybuch |
| Mosin Nagant/M_26P.wav | ocasV, puska |
| Mossberg/N_26P.wav | brok, ocasV |
| Mossberg/N_30P.wav | brok, delo, ocasK |
| Nova/O_17P.wav | brok |
| Nova/O_21P.wav | brok, mozd |
| PPSh/P_16P.wav | samo |
| PPSh/P_30P.wav | samo |
| Ruger Mark III/R_35P.wav | bic, dvoj, s_bic |
| Ruger Single Six/S_14P.wav | bic, blesk, dvoj, flin, hromn, pr_zvob_lano, s_hromn |
| Savage 10 .300 Blackout/T_27P.wav | harp, lebk, vyst |
| Smith & Wesson 642/V_22P.wav | bic, revo |
| Smith & Wesson 642/V_27P.wav | hr_rana, krit, ocasK, revo, s_dvoj |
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
| hammer_01.ogg | hreb, zr_chyt, zvek |
| hammer_02.ogg | hreb, zr_chyt, zvek |
| hammer_03.ogg | hreb, zr_chyt, zvek |
| hammer_04.ogg | hreb, s_zvek, zr_chyt, zvek |
| keys_07.ogg | km_proh, km_saz, km_vyh, nabojnice |
| lock_open_01.ogg | puska |
| metal_close_01.ogg | n_kov, nabitoS |
| metal_falling_01.ogg | pr_brez_uder, pr_zvob_uder |
| metal_falling_02.ogg | nabojnice |
| metal_hit_02.ogg | ladi, nabojnice, odskok, pr_kat_plat |
| metal_hit_03.ogg | d_kov, pr_kat_plat |
| metal_hit_04.ogg | ladi, odskok, pr_kat_plat, s_ladi, zv_klep |
| metal_hit_05.ogg | ladi, odskok, pr_kat_plat, revo, samo |
| metal_sheet_01.ogg | pila |
| metal_sheet_02.ogg | pila |
| metal_sheet_03.ogg | pr_brez_ret, pr_kat_plat |
| metal_sheet_04.ogg | pila |
| metal_sheet_05.ogg | kadi, pr_brez_ret, pr_kat_plat |
| metal_sheet_06.ogg | pila, pr_brez_ret, pr_kat_plat, s_mec, s_pila |
| metal_slam_01.ogg | harp, palc_k, palc_p, pr_zvob_pad, s_harp, s_samo, special, zv_uder |
| metal_spring_01.ogg | pila |
| metal_spring_02.ogg | kuse, pila |
| tools_03.ogg | nabojnice |
| tools_04.ogg | s_samo |
| wood_cracking_01.ogg | bic, d_drevo, pr_bvdo_nit |
| wood_cracking_02.ogg | bic, d_drevo, pr_bvdo_nit, vd_hrom |
| wood_cracking_03.ogg | bic, d_drevo, palc_n, pr_bvdo_nit, pr_zvob_lano, s_bic |
| wood_cracking_04.ogg | bic, d_drevo, pr_bvdo_nit |
| wood_hammer_01.ogg | hreb, pr_zvob_klep, zv_klep |
| wood_hammer_02.ogg | hreb, pr_zvob_klep, s_hreb, zv_klep |
| wood_hit_01.ogg | d_drevo |
| wood_hit_04.ogg | d_drevo |
| wood_hit_06.ogg | d_drevo |
| wood_hit_08.ogg | d_drevo |
| wood_slam_01.ogg | km_proh, km_saz, kuse |
| wood_slam_02.ogg | km_saz, palc_d, s_roj |
| wood_slam_03.ogg | km_saz, kuse, palc_d, palc_p, s_kuse, s_sekr |
| wood_slam_04.ogg | km_vyh, kuse, pist, zv_klep |
| wood_squeak_01.ogg | pr_zvob_lano |

## 100 CC0 SFX

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/100-cc0-sfx

| Soubor | Použito v |
|---|---|
| glass_01.ogg | slzy, vd_sklo |
| glass_02.ogg | slzy, vd_sklo |
| glass_03.ogg | slzy |
| glass_04.ogg | slzy |
| gong_01.ogg | s_ladi |
| gong_02.ogg | km_proh, pr_zvob_klep, pr_zvob_pad, pr_zvob_uder, s_cep, s_kadi, s_zvek, zr_chyt, zv_uder, zvek |
| metal_05.ogg | mozd, pr_kat_plat |
| metal_07.ogg | mozd, palc_k, pr_kat_plat, s_mozd |
| metal_09.ogg | pr_zvob_klep, ps_ztr |
| metal_10.ogg | mozd, pr_kat_plat, pr_kat_uder |
| metal_12.ogg | pr_brez_uder |
| plop_01.ogg | cibu, flas, roj |
| plop_02.ogg | cibu, mozd, s_cibu |
| pot_01.ogg | cep, kadi |
| pot_02.ogg | cep, kadi |
| splash_02.ogg | d_voda, flas2, vd_para |
| spring_02.ogg | pr_bvdo_nit |
| spring_05.ogg | luk, pr_bvdo_nit, s_luk |
| spring_07.ogg | pr_bvdo_nit |
| spring_09.ogg | pr_bvdo_nit |
| switch_01.ogg | hreb, prazdno, samo |
| switch_02.ogg | hreb, prazdno |
| wooden_01.ogg | n_papir |
| wooden_02.ogg | km_kon, n_papir, s_zalm |
| wooden_03.ogg | n_papir |

## 100 CC0 SFX #2

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/100-cc0-sfx-2

| Soubor | Použito v |
|---|---|
| sfx100v2_air_01.ogg | md_roz, md_sta, mozd, pist, plameny, pr_brez_rev, pr_zvob_lano, s_pist, s_zalm, svice, vd_para, zv_uder, zv_vlna |
| sfx100v2_glass_01.ogg | flas |
| sfx100v2_glass_02.ogg | flas, s_lucr |
| sfx100v2_glass_03.ogg | n_sklo, vd_sklo |
| sfx100v2_glass_04.ogg | flas |
| sfx100v2_glass_05.ogg | n_sklo, vd_sklo |
| sfx100v2_glass_06.ogg | flas, n_sklo |
| sfx100v2_metal_hit_01.ogg | d_kov |
| sfx100v2_switch_01.ogg | prazdno |
| sfx100v2_switch_02.ogg | prazdno |
| sfx100v2_thunder_01.ogg | hromn, vd_hrom |

## 16 Monster Growls

Autor: StarNinjas. Licence: CC0. Adresa: https://opengameart.org/content/16-monster-growls

| Soubor | Použito v |
|---|---|
| monster.11.ogg | md_pov |
| monster.6.ogg | pr_bvdo_rev |
| monster.8.ogg | md_pov |

## 20 Sword Sound Effects (Attacks and Clashes)

Autor: StarNinjas. Licence: CC0. Adresa: https://opengameart.org/content/20-sword-sound-effects-attacks-and-clashes

| Soubor | Použito v |
|---|---|
| sword.10.ogg | cep, kosa, mec, mec_b, mec_t, palc, palc_t, pila, s_kosa, s_sekr, s_srpy, sekr, slzy, srpy, srpy_t |
| sword.4.ogg | cep, kosa, mec, mec_b, mec_t, palc, palc_t, pila, s_cep, s_sekr, s_srpy, sekr, slzy, special, srpy, srpy_t |
| sword.5.ogg | cep, kosa, mec, mec_b, mec_t, palc, palc_t, pila, s_kosa, s_mec, s_palc, s_revo, s_sekr, s_srpy, sekr, slzy, special, srpy, srpy_t |
| sword.7.ogg | kosa, mec, mec_b, mec_t, palc, s_srpy, sekr, slzy, srpy, srpy_t |
| sword.8.ogg | cep, kosa, mec, mec_b, mec_t, palc, palc_t, pila, s_sekr, s_slzy, s_srpy, sekr, slzy, special, srpy, srpy_t |
| sword_clash.10.ogg | hr_rez |
| sword_clash.4.ogg | hr_rez |
| sword_clash.8.ogg | hr_rez |

## 25 CC0 mud sfx

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/25-cc0-mud-sfx

| Soubor | Použito v |
|---|---|
| mud_02.ogg | cibu, kp_ztr, md_vst |
| mud_03.ogg | cibu, kp_hlina, palc_d, s_cibu |
| mud_04.ogg | cibu, kp_ztr |
| mud_05.ogg | cibu, kp_hlina |
| mud_08.ogg | cibu, kp_hlina |
| mud_09.ogg | kp_hlina |
| mud_10.ogg | kp_drt, kp_drtP |
| mud_11.ogg | cibu, kp_hlina, md_vst |
| mud_12.ogg | cibu, kp_hlina |
| mud_16.ogg | cibu, kp_drtP, kp_plny |
| mud_17.ogg | cibu, kp_drt, kp_drtP, kp_hlina |
| mud_18.ogg | cibu, kp_hlina, palc_d, s_cibu |
| mud_19.ogg | palc_d, s_cibu |
| mud_20.ogg | cibu, kp_hlina |
| mud_21.ogg | kp_ztr, md_vst |
| mud_23.ogg | kp_drt, kp_drtP |
| mud_25.ogg | cibu, kp_hlina |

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
| cast_iron_clangs-prev.mp3 | pr_kat_plat |

## 35 wooden cracks/hits/destructions

Autor: Independent.nu. Licence: CC0. Adresa: https://opengameart.org/content/35-wooden-crackshitsdestructions

| Soubor | Použito v |
|---|---|
| crack04.mp3.flac | km_proh |
| crack09.mp3.flac | km_proh |

## 4 Metal Dings/Rings

Autor: StarNinjas. Licence: CC0. Adresa: https://opengameart.org/content/4-metal-dingsrings

| Soubor | Použito v |
|---|---|
| ding.1.ogg | hr_rana, lucr, s_lucr, s_revo |
| ding.2.ogg | hr_rez, ladi, nabitoS, pr_zvob_klep, pr_zvob_pad, pr_zvob_uder, s_ladi, zr_chyt, zr_doba, zv_klep, zv_prask, zv_uder, zvek |
| ding.3.ogg | ladi, pr_kat_plat, pr_zvob_klep, pr_zvob_pad, pr_zvob_uder, s_ladi, zr_chyt, zr_doba, zv_prask, zv_uder, zvek |
| ding.4.ogg | hr_nab, hr_ostri, odskok, zr_doba |

## 40 CC0 water / splash / slime SFX

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/40-cc0-water-splash-slime-sfx

| Soubor | Použito v |
|---|---|
| bubble_01.ogg | flas, vd_morohen |
| bubble_02.ogg | flas, vd_morohen |
| bubble_03.ogg | flas, vd_morohen |
| loop_bubbles_02.ogg | flas2, s_flas |
| slime_01.ogg | kp_hlina |
| slime_02.ogg | kp_hlina |
| slime_03.ogg | kp_hlina |
| slime_04.ogg | kp_hlina |
| slime_05.ogg | vd_sklo |
| slime_07.ogg | pr_brez_rev |
| slime_08.ogg | vd_sklo |
| slime_09.ogg | vd_morohen |
| slime_12.ogg | vd_morohen |
| splash_03.ogg | d_voda, flas2 |
| splash_04.ogg | s_harp |
| splash_05.ogg | d_voda, flas2, vd_para |
| splash_08.ogg | flas2, s_flas |
| splash_09.ogg | d_voda |
| splash_10.ogg | d_voda |

## 54 Casino sound effects (cards, dice, chips)

Autor: Kenney. Licence: CC0. Adresa: https://opengameart.org/content/54-casino-sound-effects-cards-dice-chips

| Soubor | Použito v |
|---|---|
| die-throw-1.ogg | km_saz |
| die-throw-3.ogg | km_saz |
| die-throw-4.ogg | km_saz |

## 75 CC0 breaking / falling / hit sfx

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx

| Soubor | Použito v |
|---|---|
| bfh1_glass_breaking_01.ogg | flas2, krystal, led, vd_sklo |
| bfh1_glass_breaking_03.ogg | flas2, krystal, led |
| bfh1_glass_breaking_04.ogg | led, vd_sklo |
| bfh1_glass_breaking_05.ogg | flas2, krystal |
| bfh1_glass_breaking_06.ogg | flas2, led |
| bfh1_glass_falling_01.ogg | flas2 |
| bfh1_glass_falling_02.ogg | flas2 |
| bfh1_glass_falling_03.ogg | flas2 |
| bfh1_glass_falling_04.ogg | flas2 |
| bfh1_glass_hit_01.ogg | vd_sklo |
| bfh1_hit_06.ogg | d_kamen, dl_pruh, pr_bvdo_noha |
| bfh1_hit_08.ogg | d_kamen, dl_pruh, dl_vlna |
| bfh1_hit_10.ogg | vd_led |
| bfh1_hit_11.ogg | nabojnice, vd_led |
| bfh1_metal_falling_01.ogg | pr_kat_plat, pr_zvob_uder, zv_prask |
| bfh1_metal_falling_02.ogg | pr_kat_plat, zv_prask |
| bfh1_metal_falling_03.ogg | pr_kat_plat, retez, zv_prask |
| bfh1_metal_falling_04.ogg | nabojnice, pr_kat_plat, retez |
| bfh1_metal_falling_05.ogg | pr_kat_plat, retez |
| bfh1_metal_hit_01.ogg | nabojnice |
| bfh1_metal_hit_02.ogg | d_kov, pr_brez_uder, zv_prask |
| bfh1_metal_hit_04.ogg | d_kov, zv_prask |
| bfh1_metal_hit_05.ogg | zv_prask |
| bfh1_metal_hit_06.ogg | d_kov |
| bfh1_rock_breaking_01.ogg | kp_drtP, kp_ztr, pr_zvob_pad |
| bfh1_rock_breaking_02.ogg | kp_ztr |
| bfh1_rock_breaking_03.ogg | dl_pruh, kp_ztr |
| bfh1_rock_falling_01.ogg | cibu, d_kamen, dl_vlna, kp_drt, kp_ztr, palc_d, pr_bvdo_noha, vybuch |
| bfh1_rock_falling_02.ogg | cibu, d_kamen, dl_vlna, palc_d, palc_n, s_cibu, s_palc, vybuch |
| bfh1_rock_falling_03.ogg | cibu, d_kamen, kp_drt, kp_ztr, palc_d, pr_bvdo_noha, vybuch |
| bfh1_rock_falling_04.ogg | d_kamen, palc_d, pr_bvdo_noha |
| bfh1_rock_falling_08.ogg | cibu, d_kamen, kp_drt, kp_ztr, md_vst, palc_d, pr_bvdo_noha, vybuch |
| bfh1_rock_falling_09.ogg | vybuch |
| bfh1_rock_hit_01.ogg | d_kamen, kp_plny, odskok, pr_bvdo_noha |
| bfh1_wood_breaking_01.ogg | bic |
| bfh1_wood_breaking_02.ogg | bic |
| bfh1_wood_hit_01.ogg | d_drevo |
| bfh1_wood_hit_02.ogg | d_drevo |
| bfh1_wood_hit_03.ogg | d_drevo |

## 8 wet squish, slurp impacts

Autor: Independent.nu. Licence: CC0. Adresa: https://opengameart.org/content/8-wet-squish-slurp-impacts

| Soubor | Použito v |
|---|---|
| impactsplat02.mp3.flac | d_maso, pr_brez_uder |
| impactsplat03.mp3.flac | d_maso, vd_morohen |
| impactsplat05.mp3.flac | d_maso |
| impactsplat06.mp3.flac | vd_morohen |

## 80 CC0 creature SFX

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/80-cc0-creature-sfx

| Soubor | Použito v |
|---|---|
| burble_01.ogg | vd_krec |
| burble_02.ogg | vd_krec |
| grunt_01.ogg | vd_krec |
| grunt_04.ogg | vd_krec |
| scream_01.ogg | pr_bvdo_rev |
| scream_02.ogg | md_roz |

## 80 CC0 creture SFX #2

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/80-cc0-creture-sfx-2

| Soubor | Použito v |
|---|---|
| breath_02.ogg | plameny_n |
| monster_20.ogg | pr_zvob_uder, zv_uder |
| snore_02.ogg | pr_brez_rev |

## 80 CC0 RPG SFX

Autor: rubberduck. Licence: CC0. Adresa: https://opengameart.org/content/80-cc0-rpg-sfx

| Soubor | Použito v |
|---|---|
| blade_01.ogg | hr_rez, mec, mec_y, mec_z, sekr, srpy_z |
| blade_02.ogg | hr_rez, mec, mec_y, mec_z, sekr, srpy_z |
| blade_03.ogg | hr_rez, mec, mec_y, mec_z, s_sekr, sekr, srpy_z |
| book_01.ogg | zalm |
| book_02.ogg | zalm |
| book_03.ogg | zalm |
| book_04.ogg | zalm |
| chain_01.ogg | cep, harp, kadi, n_kov, pr_brez_ret, retez |
| chain_02.ogg | cep, harp, kadi, n_kov, pr_brez_ret, retez |
| chain_03.ogg | cep, harp, kadi, n_kov, pr_brez_ret, retez, s_cep, s_harp, s_kadi |
| item_coins_01.ogg | km_proh, km_saz, km_vyh |
| item_coins_02.ogg | km_kon, km_proh, km_saz, km_vyh |
| item_coins_03.ogg | km_proh, km_saz, km_vyh |
| item_gem_01.ogg | slzy |
| item_gem_02.ogg | km_proh, km_saz, km_vyh, slzy, vd_sklo |
| item_gem_03.ogg | km_proh, km_saz, km_vyh, slzy |
| item_gem_04.ogg | slzy |
| item_stone_01.ogg | d_kamen, dl_pruh, dl_vlna, pr_kat_plat |
| item_stone_02.ogg | dl_pruh, dl_vlna, pr_kat_plat |
| item_stone_03.ogg | dl_pruh, dl_vlna, pr_kat_plat |
| item_stone_04.ogg | dl_pruh, dl_vlna, pr_kat_plat |
| lock_01.ogg | n_bubinek, n_kov, prazdno, revo, s_revo, vymena |
| lock_02.ogg | dvoj, n_bubinek, n_kov, prazdno, revo, s_revo, vymena |
| lock_03.ogg | n_bubinek, n_kov, prazdno, revo, s_revo, vymena |
| spell_fire_01.ogg | plamen, svice_z |
| spell_fire_03.ogg | plamen, pr_kat_uder, s_svice, svice_k |
| spell_fire_04.ogg | plamen, plameny, plameny_k, svice_k |
| spell_fire_06.ogg | plamen, svice_z |
| spell_fire_07.ogg | hr_rana, plameny_z, vd_morohen |
| stones_01.ogg | kp_ztr |
| stones_02.ogg | kp_ztr |
| stones_03.ogg | kp_ztr |
| stones_04.ogg | kp_plny |
| wood_02.ogg | palc, sekr |
| wood_03.ogg | palc, sekr |
| wood_05.ogg | palc, sekr |

## Battle at sea

Autor: Thimras. Licence: CC0. Adresa: https://opengameart.org/content/battle-at-sea

| Soubor | Použito v |
|---|---|
| cannon_fire_1.ogg | brok, delo, md_roz, mozd, plameny_z, pr_bvdo_uder, pr_kat_uder, s_brok, s_mozd, s_puska, special, vybuch, zv_uder |
| cannon_hit_cannon_1.ogg | delo, pr_brez_uder, pr_zvob_uder, vybuch |
| cannon_hit_ship_short.ogg | vybuch |
| cannon_hit_wall_no_splash.ogg | kp_drtP, palc_d, pr_zvob_pad, s_hreb, s_mec, s_palc, vybuch |

## Bear Growls

Autor: AntumDeluge. Licence: CC0. Adresa: https://opengameart.org/content/bear-growls

| Soubor | Použito v |
|---|---|
| bear_02.ogg | pr_brez_rev |

## Bell dings/chimes

Autor: PWL. Licence: CC0. Adresa: https://opengameart.org/content/bell-dingschimes

| Soubor | Použito v |
|---|---|
| bell_ding2.wav | hr_nab, hr_rana, km_vyh, ps_rad, s_zvek, zr_chyt, zr_doba, zvek |
| bell_ding4.wav | nabitoS, pr_zvob_klep, pr_zvob_pad, pr_zvob_uder, s_bic, s_zvek, zr_chyt, zr_doba, zv_klep, zv_prask, zv_uder, zvek |

## Big scary troll sounds

Autor: Darsycho. Licence: CC0. Adresa: https://opengameart.org/content/big-scary-troll-sounds

| Soubor | Použito v |
|---|---|
| troll-roars.ogg | pr_brez_rev |

## Bird,cricket,frog and mosquito sounds

Autor: Aj_. Licence: CC0. Adresa: https://opengameart.org/content/birdcricketfrog-and-mosquito-sounds

| Soubor | Použito v |
|---|---|
| distressedMosquito.wav | roj, s_roj |

## Blacksmith's Hammer

Autor: VishwaJai. Licence: CC0. Adresa: https://opengameart.org/content/blacksmiths-hammer

| Soubor | Použito v |
|---|---|
| blacksmithhammer.wav | ps_rad, ps_ztr, zv_klep |

## boiling water loops

Autor: TinyWorlds. Licence: CC0. Adresa: https://opengameart.org/content/boiling-water-loops

| Soubor | Použito v |
|---|---|
| cooking_without_cover_01.ogg | vd_para |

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
| 4.ogg | d_kost, lebk, n_kost, pr_bvdo_rev, zebro |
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

## Bowling Ball Rolling

Autor: qubodup. Licence: CC0. Adresa: https://opengameart.org/content/bowling-ball-rolling

| Soubor | Použito v |
|---|---|
| qubodup-bowling_roll-nofadeout.ogg | dl_vlna, zv_vlna |

## Breaking Rock

Autor: themightyglider. Licence: CC0. Adresa: https://opengameart.org/content/breaking-rock

| Soubor | Použito v |
|---|---|
| rock_break_0.ogg | d_kamen, dl_pruh, kp_drt, pr_bvdo_noha |

## Catching fire

Autor: themightyglider. Licence: CC0. Adresa: https://opengameart.org/content/catching-fire

| Soubor | Použito v |
|---|---|
| flame_0.ogg | plamen, s_kadi, s_svice |

## Cave In

Autor: StarNinjas. Licence: CC0. Adresa: https://opengameart.org/content/cave-in

| Soubor | Použito v |
|---|---|
| cave_in_-_starninjas.ogg | kp_drtP |

## CC0 Deep Monster Roar

Autor: trazzz123. Licence: CC0. Adresa: https://opengameart.org/content/cc0-deep-monster-roar

| Soubor | Použito v |
|---|---|
| monster_roar.wav | pr_brez_rev, pr_kat_uder |

## Chain winch sounds

Autor: bart. Licence: CC0. Adresa: https://opengameart.org/content/chain-winch-sounds

| Soubor | Použito v |
|---|---|
| winch - Marker #2.wav | pr_brez_ret |
| winch - Marker #5.wav | harp, s_samo |
| winch - Marker #6.wav | pr_brez_ret, retez, s_harp |
| winch - Marker #7.wav | flin, ps_ztr, s_flin, s_kuse |
| winch - Marker #8.wav | pr_brez_ret, retez |
| winch - Marker 2.wav | retez |

## Children's Xylophone

Autor: AntumDeluge. Licence: CC0. Adresa: https://opengameart.org/content/childrens-xylophone

| Soubor | Použito v |
|---|---|
| child's_xylophone-1.wav | ladi |

## Clock Wind Sounds

Autor: BMacZero. Licence: CC0. Adresa: https://opengameart.org/content/clock-wind-sounds

| Soubor | Použito v |
|---|---|
| tickloop-amp.wav | ps_rad |

## Coin Drop

Autor: Vinrax. Licence: CC0. Adresa: https://opengameart.org/content/coin-drop

| Soubor | Použito v |
|---|---|
| coin_drop.wav | km_kon, km_proh, km_saz, km_vyh |

## Compressed Gas Leak SFX

Autor: 0new4y. Licence: CC0. Adresa: https://opengameart.org/content/compressed-gas-leak-sfx

| Soubor | Použito v |
|---|---|
| compressed_gas_leak_0.ogg | lucr, plameny_n, s_lucr, svice |

## Crash Collision

Autor: qubodup. Licence: CC0. Adresa: https://opengameart.org/content/crash-collision

| Soubor | Použito v |
|---|---|
| qubodup-crash.ogg | pr_zvob_uder |

## Deep Bone Crack/Break SFX

Autor: Zane Little Music. Licence: CC0. Adresa: https://opengameart.org/content/deep-bone-crackbreak-sfx

| Soubor | Použito v |
|---|---|
| Deep Break 1.wav | d_kost, krit, lebk, mec_y, mec_z, n_kost, palc_k, palc_z, puska, s_zebro, zebro |
| Deep Break 10.wav | d_kost, kp_drt, mec_z, palc_z, s_zebro |
| Deep Break 2.wav | kp_drt, kp_drtP, pr_bvdo_noha, s_lebk |
| Deep Break 3.wav | pr_bvdo_noha, s_puska |
| Deep Break 4.wav | d_kost, krit, lebk, pr_bvdo_uder, puska, zebro, zv_prask |
| Deep Break 5.wav | kp_drt, kp_drtP, pr_bvdo_noha |
| Deep Break 6.wav | d_kost, krit, lebk, mec_y, mec_z, n_kost, palc_k, palc_z, puska, s_zebro, zebro, zv_prask |
| Deep Break 7.wav | pr_bvdo_noha |
| Deep Break 8.wav | d_kost, krit, lebk, mec_y, mec_z, palc_z, puska, s_zebro, zebro, zv_prask |
| Deep Break 9.wav | d_kost, mec_y, mec_z, n_kost, palc_k, palc_z, s_zebro, zebro |

## Electric Buzz

Autor: themightyglider. Licence: CC0. Adresa: https://opengameart.org/content/electric-buzz

| Soubor | Použito v |
|---|---|
| buzz_0.ogg | blesk, hromn, s_hromn, vd_krec |

## Electricity Sound Effects

Autor: BMacZero. Licence: CC0. Adresa: https://opengameart.org/content/electricity-sound-effects-0

| Soubor | Použito v |
|---|---|
| continuousspark.wav | blesk, hromn, s_hromn, vd_hrom, vd_krec, vd_led |
| spark.wav | blesk, hromn, s_hromn |

## Fantasy Weapons and Apparel SFX Library

Autor: Vehicle. Licence: CC0. Adresa: https://opengameart.org/content/fantasy-weapons-and-apparel-sfx-library

| Soubor | Použito v |
|---|---|
| arrow-grab-from-quiver-02.wav | n_tetiva |
| arrow-grab-from-quiver-06.wav | n_tetiva |
| arrow-grab-from-quiver-07.wav | n_tetiva |
| knife-unsheathe-02.wav | hr_ostri, vymena |
| knife-unsheathe-03.wav | vymena |
| knife-unsheathe-04.wav | hr_ostri, vymena |
| quiver-leather-squeeze-02.wav | luk_tah, vymena |
| quiver-leather-squeeze-05.wav | kp_plny, vymena |
| quiver-leather-squeeze-07.wav | luk_tah, vymena |
| quiver-leather-squeeze-09.wav | vymena |
| seax-unsheathe-01.wav | hr_ostri |
| seax-unsheathe-03.wav | hr_ostri |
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
| fire-1.wav | plameny_k, plameny_n, pr_kat_uder, svice_k, vd_morohen |

## Fire Staff Sound Effects

Autor: LEGIT Audio. Licence: CC0. Adresa: https://opengameart.org/content/fire-staff-sound-effects

| Soubor | Použito v |
|---|---|
| 00_-_legit_audio_-_legit_fir_fire_staff_20-audio.mp3 | plameny_z, pr_kat_uder |

## Fireplace Sound loop

Autor: PagDev. Licence: CC0. Adresa: https://opengameart.org/content/fireplace-sound-loop

| Soubor | Použito v |
|---|---|
| fire.wav | kadi, lucr, plameny, pr_kat_uder, svice, vybuch |

## Flare ignition

Autor: qubodup. Licence: CC0. Adresa: https://opengameart.org/content/flare-ignition

| Soubor | Použito v |
|---|---|
| ignition.flac | kadi, nabitoS, plamen, plameny_z, pr_kat_uder, s_kadi, s_lucr, s_svice, special, svice_z, vd_morohen |

## Fleshy Bone Break/Snap SFX

Autor: Zane Little Music. Licence: CC0. Adresa: https://opengameart.org/content/fleshy-bone-breaksnap-sfx

| Soubor | Použito v |
|---|---|
| Wet Break 1.wav | pr_brez_uder |
| Wet Break 10.wav | hr_rez, kosa, krit, mec_y, mec_z, palc_z, pr_bvdo_noha, srpy_z |
| Wet Break 2.wav | hr_rez, kosa, krit, mec_y, mec_z, palc_z, srpy_z |
| Wet Break 3.wav | pr_brez_ret |
| Wet Break 4.wav | kosa, mec_y, mec_z, palc_z, pr_bvdo_noha, s_kosa, s_mec, srpy_z |
| Wet Break 5.wav | hr_rez, kosa, krit, mec_y, mec_z, palc_z, pr_bvdo_noha, srpy_z |
| Wet Break 6.wav | pr_brez_ret |
| Wet Break 7.wav | pr_brez_ret |
| Wet Break 9.wav | kosa, krit, mec_z, palc_z, pr_bvdo_noha, srpy_z |

## Ghost

Autor: Ogrebane. Licence: CC0. Adresa: https://opengameart.org/content/ghost

| Soubor | Použito v |
|---|---|
| ghost.wav | md_sta, md_vst |

## Ghost breath

Autor: qubodup. Licence: CC0. Adresa: https://opengameart.org/content/ghost-breath

| Soubor | Použito v |
|---|---|
| ghostbreath.flac | md_pov, md_roz, md_vst, s_dvoj |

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
| gunreload1.wav | hr_nab, n_bubinek, nabito, s_revo |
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
| LedasLuzta.ogg | led, slzy, vd_led |
| LedasLuzta2.ogg | slzy, vd_led |
| LedasLuzta33.ogg | krystal, led, s_slzy, slzy, vd_led |
| LedasLuzta4.ogg | led, slzy, vd_led |
| LedasLuzta5.ogg | led, slzy, vd_led |

## Ice spells

Autor: bart. Licence: CC0. Adresa: https://opengameart.org/content/ice-spells

| Soubor | Použito v |
|---|---|
| coldsnap.wav | krystal, s_slzy |
| ice.wav | led, s_slzy, vd_led |

## Impact

Autor: qubodup. Licence: CC0. Adresa: https://opengameart.org/content/impact

| Soubor | Použito v |
|---|---|
| qubodupImpactMeat01.flac | d_maso, hr_rez |
| qubodupImpactMeat02.flac | d_maso, hr_rez |
| qubodupImpactStone.flac | d_kamen, dl_pruh, dl_vlna, pr_bvdo_noha |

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

## Mechanical Sounds

Autor: BMacZero. Licence: CC0. Adresa: https://opengameart.org/content/mechanical-sounds

| Soubor | Použito v |
|---|---|
| clank1.wav | ps_rad, ps_ztr |
| mechanical2.wav | ps_rad |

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

## Metal Clang Explosions Zing

Autor: qubodup. Licence: CC0. Adresa: https://opengameart.org/content/metal-clang-explosions-zing

| Soubor | Použito v |
|---|---|
| clang1.wav | pr_brez_uder, pr_zvob_uder |
| plate1.wav | pr_kat_plat |

## Moving Boulder

Autor: themightyglider. Licence: CC0. Adresa: https://opengameart.org/content/moving-boulder

| Soubor | Použito v |
|---|---|
| boulder_drop.ogg | dl_pruh, kp_drt, kp_drtP, kp_plny, pr_bvdo_rev, pr_zvob_pad, zv_vlna |

## Rain + Long Thunder

Autor: WuxiaScrub. Licence: CC0. Adresa: https://opengameart.org/content/rain-long-thunder

| Soubor | Použito v |
|---|---|
| rain-thunder.ogg | blesk, s_hromn, vd_hrom |

## Sack of Gold

Autor: Amarikah. Licence: CC0. Adresa: https://opengameart.org/content/sack-of-gold

| Soubor | Použito v |
|---|---|
| gold_sack.wav | km_vyh |

## Saw or Wood Impact

Autor: StarNinjas. Licence: CC0. Adresa: https://opengameart.org/content/saw-or-wood-impact

| Soubor | Použito v |
|---|---|
| saw_-_starninjas_0.ogg | pila, s_pila |

## Scrapes

Autor: AntumDeluge. Licence: CC0. Adresa: https://opengameart.org/content/scrapes

| Soubor | Použito v |
|---|---|
| scrape-4.ogg | ps_ztr |
| scrape-5.ogg | ps_ztr |

## Shotgun Reload Sound effects

Autor: zer0_sol. Licence: CC0. Adresa: https://opengameart.org/content/shotgun-reload-sound-effects

| Soubor | Použito v |
|---|---|
| First Shell.mp3 | hr_nab |
| Rack.mp3 | n_hlaven, s_brok |
| Subsequent Shells.mp3 | hr_nab |

## Squish Sounds Effects

Autor: EZduzziteh. Licence: CC0. Adresa: https://opengameart.org/content/squish-sounds-effects

| Soubor | Použito v |
|---|---|
| squish_01_0.mp3 | d_maso |
| squish_02.mp3 | d_maso, vd_krec |
| squish_03.mp3 | d_maso, vd_sklo |
| squish_04.mp3 | vd_sklo |
| squish_05.mp3 | d_maso |
| squish_06.mp3 | d_maso, pr_brez_uder |

## Steam release sounds

Autor: bart. Licence: CC0. Adresa: https://opengameart.org/content/steam-release-sounds

| Soubor | Použito v |
|---|---|
| steam hisses - Marker #1.wav | flas2, harp, hreb, plameny_k, vd_para |
| steam hisses - Marker #2.wav | flas2, harp, hreb, pr_bvdo_uder, s_flas, vd_para |
| steam hisses - Marker #3.wav | flas2, harp, hreb, pr_bvdo_rev, s_hreb, vd_para |
| steam hisses - Marker #4.wav | flas2, harp, hreb, vd_para |
| steam hisses - Marker #5.wav | hreb |

## Stone Door

Autor: bonebrah. Licence: CC0. Adresa: https://opengameart.org/content/stone-door

| Soubor | Použito v |
|---|---|
| stone_door.ogg | dl_vlna |

## Swishes Sound Pack

Autor: artisticdude. Licence: CC0. Adresa: https://opengameart.org/content/swishes-sound-pack

| Soubor | Použito v |
|---|---|
| swish-1.wav | sekr, srpy |
| swish-10.wav | hr_rana, zalm, zebro |
| swish-11.wav | hr_rana, zalm, zebro |
| swish-12.wav | hr_rana, zalm, zebro |
| swish-13.wav | hr_rana, ps_rad, zebro |
| swish-2.wav | mec_b, sekr, srpy |
| swish-3.wav | bic, cep, lebk, md_vst, pr_bvdo_noha, vyst |
| swish-4.wav | bic, flas, md_pov, mec_b, pr_bvdo_noha, pr_zvob_lano, sekr, srpy, vyst |
| swish-5.wav | cep, lebk, md_vst, pr_bvdo_noha, s_cep |
| swish-6.wav | bic, mec_b, sekr, srpy |
| swish-7.wav | bic, flas, lebk, md_pov, md_sta, pr_bvdo_uder, pr_zvob_lano, s_bic, s_zebro, srpy, vyst, zv_vlna |
| swish-8.wav | bic, cep, flas, md_pov, pr_bvdo_noha, vyst |
| swish-9.wav | cep, flas, lebk, md_pov, md_vst, mec_b, pr_bvdo_uder, sekr, srpy, vyst, zebro, zv_vlna |

## Thwack Sounds

Autor: AntumDeluge. Licence: CC0. Adresa: https://opengameart.org/content/thwack-sounds

| Soubor | Použito v |
|---|---|
| thwack-02.wav | d_maso, kp_hlina, kuse, luk, slzy, vyst |
| thwack-03.wav | kadi |
| thwack-05.wav | d_maso, kadi, kp_hlina, luk |
| thwack-06.wav | kadi, md_pov |
| thwack-07.wav | kadi |
| thwack-08.wav | kp_drt |

## Undead Moans

Autor: AntumDeluge. Licence: CC0. Adresa: https://opengameart.org/content/undead-moans

| Soubor | Použito v |
|---|---|
| undead-1.ogg | lebk |
| undead-2.ogg | lebk, s_lebk |
| undead-3.ogg | lebk, pr_bvdo_rev, s_lebk |
| undead-4.ogg | lebk |

## Various Paper Sound Effects

Autor: Luckius. Licence: CC0. Adresa: https://opengameart.org/content/various-paper-sound-effects

| Soubor | Použito v |
|---|---|
| Paper Ripped - 1.wav | hr_rez, md_roz, pr_brez_ret, pr_brez_uder, pr_bvdo_nit, pr_bvdo_uder, pr_zvob_lano |
| Paper Sound - 2.mp3 | pr_bvdo_nit |
| Paper Sound - 4.mp3 | pr_bvdo_uder |

## WIP Raw Pan Flute Audio

Autor: pattingthestar. Licence: CC0. Adresa: https://opengameart.org/content/wip-raw-pan-flute-audio

| Soubor | Použito v |
|---|---|
| Pan Flute D4 1.flac | flin, pist, s_flin, s_pist |
