# Recepty zvuků proměn bossů, Zvoníkova rytmu, mechanik povolání a zvednuté dlažby. Doplněk recepty.py, stejná pravidla: jen vrstvy skutečných nahrávek.
# Obměny s rad=1 jdou po řadě nebo si je hra vybere číslem (ruch(jméno, {i})), pak každá znamená něco jiného (stupeň, pořadí klepnutí).
# pr=1 je předzvěst: hraje mimo sběrnici palby, palbu i hudbu na okamžik ztiší. pr=2 hraje mimo palbu, ale neztiší ji.
import numpy as np
from dsp import *
import recepty
from recepty import V, rana, svih, ZV
def Z(jm, soub, v, L, pr=0, **k):
    def dek(f): recepty.Z(jm, soub, v, L, **k)(f); ZV[jm]['pr'] = pr; return f
    return dek
def zvon_(n, d, t60, g=0, jas=0, hr=1, lp=0):
    """Velký zvon z cinknutí malých: stažené nahrávky dorovnané na společný tón (n půltónů od D4), stažením se prodlouží i dozvuk."""
    v = [(0, kus('bell_ding4', None, d, pul=n - 1.04, t60=t60, lp=lp)), (0, kus('ding.2', None, d, pul=n - 10.42, g=-5 + jas, t60=t60 * 1.1, lp=lp)), (0, kus('ding.3', None, d, pul=n - 10.54, g=-7 + jas, t60=t60, lp=lp))]
    if hr: v.append((0, kus('gong_02', None, d * .6, pul=n + 1.5, g=-9, t60=t60 * .6, lp=lp)))
    x = norm(sloz(*v)); return (norm(komp(x, -26, 3.2, .004, .12)) if n <= -7 else x) * db(g)
def roztrh(pul, d=.45, g=0, t=.05, hp=0, lp=0):
    """Trhání látky nebo kůže: roztržený papír stažený dolů, bez šustění nahoře."""
    return kus('Paper Ripped - 1.wav', t, d, pul=pul, g=g, hp=hp, lp=lp or 7000, nab=.01, vyr=0)
def klouz(x, a, b, tr=0):
    """Výška se během zvuku posune z a na b půltónů, tr je chvění hlasu v půltónech."""
    n = len(x); k = np.linspace(a, b, n) + tr * np.sin(2 * np.pi * 7.3 * np.arange(n) / SR); q = np.cumsum(2 ** (k / 12)); return norm(np.interp(q[q < n - 1], np.arange(n), x))
def narust(x, k=2.2):
    """Nádech: hlasitost roste až do konce a utne se."""
    return x * np.linspace(0, 1, len(x)) ** k

# ================= Řezník =================
@Z('pr_brez_ret', 'prom_brez', 3, -18, pr=2, o=.34, p=4, mx=2, rad=1, ostr=.26, spod=.2)
def _(i, r):
    # trhne klecí na hlavě: řetěz se napne, řemen praskne; pokaždé výš a silněji
    return sloz((0, kus('chain_0' + V('123', i), None, .42, pul=-11 + 2 * i, lp=4500)), (.02, kus('winch - Marker ' + V(['#6', '#8', '#2'], i), [.2, .29, .7][i], .34, pul=-3 + 2 * i, g=-2)), (.1, kus('metal_sheet_0' + V('635', i), None, .3, pul=-8 + 2 * i, g=-3, t60=.4)),
        (.1, kus('Wet Break ' + V('367', i), None, .16, pul=-6 + i, g=-5)), (.12, roztrh(-7 + 2 * i, .22, -6)), (.1, uder(104 + 8 * i, 66, .1, -6)))
@Z('pr_brez_uder', 'prom_brez', 1, -10, pr=2, o=.5, p=6, mx=1, d_=6, ostr=.2, sat=2, spod=.24)
def _(i, r):
    # klec i s kůží letí z tváře: železo, maso, krev a dopad masky na podlahu
    return sloz((0, kus('clang1', None, .6, pul=-13, t60=.7)), (0, kus('bfh1_metal_hit_02', None, .5, pul=-8, g=-1)), (0, kus('cannon_hit_cannon_1', None, .8, pul=-1, g=-4, t60=.8)), (.01, roztrh(-11, .6, -2)), (.02, kus('Wet Break 1', None, .4, pul=-7, g=-2)),
        (.05, kus('impactsplat02', None, .4, pul=-7, g=-3)), (0, uder(82, 40, .34, -3)), (.16, kus('squish_06', None, .5, pul=-6, g=-8)), (.5, kus('metal_12', None, .8, pul=-4, g=-5, t60=.9)), (.52, kus('metal_falling_01', .7, .8, pul=-9, g=-9, lp=5000)), (.5, uder(92, 60, .12, -9)))
@Z('pr_brez_rev', 'prom_brez', 1, -12, pr=2, o=.5, p=6, mx=1, d_=4, ostr=.24, sat=1.8, spod=.24)
def _(i, r):
    # první nádech bez masky a řev holou tlamou
    return sloz((0, narust(kus('snore_02', .0, .22, pul=-4, g=-6, nab=.03))), (.2, kus('troll-roars', 1.95, 1.1, pul=-4, nab=.03, sat=1.8, t60=1.9)), (.2, kus('monster_roar', .3, 1.3, pul=2, g=-3, nab=.04, t60=1.7)), (.24, kus('bear_02', .1, .9, pul=-6, g=-6, nab=.04)), (.3, kus('slime_07', None, .7, pul=-8, g=-12)), (.22, kus('sfx100v2_air_01', .05, 1, pul=-9, g=-13, lp=1800, nab=.08)))

# ================= Vdova =================
@Z('pr_bvdo_nit', 'prom_bvdo', 4, -19, pr=2, o=.3, p=4, mx=2, rad=1, ostr=.3, spod=.1)
def _(i, r):
    # praskají švy rubáše, každý delší a hlubší
    return sloz((0, kus('spring_0' + V('2579', i), None, .12, pul=7 - 2 * i, g=-5)), (0, kus('wood_cracking_0' + V('1234', i), None, .08, pul=3 - i, g=-7)), (.01, roztrh(-2 - 2.2 * i, .2 + .06 * i, 0)), (.03, kus('Paper Sound - 2', .2, .3, pul=-6 - i, g=-8, nab=.02)), (0, uder(150, 104, .05, -12)))
@Z('pr_bvdo_uder', 'prom_bvdo', 1, -11.5, pr=2, o=.44, p=6, mx=1, d_=5, ostr=.28, sat=1.8, spod=.22)
def _(i, r):
    # šaty se rozletí: tři dlouhé trhliny přes sebe, zavlnění látky a rána zevnitř
    return sloz((0, roztrh(-12, .8)), (.03, roztrh(-7, .6, -2, .0)), (.12, roztrh(-15, .9, -3)), (0, kus('Deep Break 4', None, .3, pul=-4, g=-2)), (0, kus('cannon_fire_1', None, .5, pul=5, g=-5, lp=1500, t60=.5)), (0, uder(96, 50, .22, -4)),
        (.06, kus('swish-7', None, .6, pul=-15, g=-4, nab=.12)), (.3, kus('swish-9', None, .6, pul=-16, g=-8, nab=.15)), (.34, kus('Paper Sound - 4', .9, .9, pul=-11, g=-10, nab=.1, t60=1.1)), (.1, kus('steam hisses - Marker #2', None, .8, pul=-15, g=-11, lp=3800, nab=.08, t60=.9)))
@Z('pr_bvdo_noha', 'prom_bvdo', 4, -14.5, pr=2, o=.34, p=5, mx=3, rad=1, ostr=.28, sat=1.7, spod=.2)
def _(i, r):
    # kostěná noha vystřelí z boku a zabodne se do dlažby
    return sloz((0, kus('Wet Break ' + V(['9', '4', '10', '5'], i), None, .2, pul=-4 - i)), (0, kus('Deep Break ' + V(['3', '7', '5', '2'], i), None, .2, pul=-3 - i, g=-1)), (.0, kus('swish-' + V(['3', '5', '8', '4'], i), None, .14, pul=-5, g=-7, nab=.04)), (.05, kus(V(['qubodupImpactStone.flac', 'rock_break_0', 'bfh1_hit_06', 'qubodupImpactStone.flac'], i), None, .22, pul=-4 - i, g=1, t60=.25)),
        (.05, kus('bfh1_rock_hit_01', None, .06, pul=-7, g=-3)), (.05, uder(122 - 6 * i, 66, .1, -3)), (.1, kus('bfh1_rock_falling_0' + V('1348', i), None, .3, pul=-5, g=-12)))
@Z('pr_bvdo_rev', 'prom_bvdo', 1, -12.5, pr=2, o=.56, p=6, mx=1, d_=4, ostr=.3, sat=1.6, spod=.12)
def _(i, r):
    # jekot: ženský nářek přes zvířecí hrdlo, pod ním zaskřípe kost
    return sloz((0, klouz(kus('scream_01', .0, .95, pul=-5, nab=.04, sat=1.6, t60=1.6), 3, -6, .5)), (.02, klouz(kus('/monster.6', .15, 1.1, pul=-7, nab=.05, t60=1.5), 2, -5, .3) * db(-1)), (.0, klouz(kus('undead-3', .5, 1, pul=2, nab=.08), 2, -4) * db(-8)), (.05, kus('bones-rattle/x/4', None, .5, pul=-6, g=-9)), (.1, kus('boulder_drop', None, .5, pul=2, g=-7)), (.1, kus('steam hisses - Marker #3', None, .9, pul=-12, g=-13, lp=5000, nab=.1)))

# ================= Kat =================
@Z('pr_kat_plat', 'prom_kat', 8, -17, pr=2, o=.34, p=4, mx=4, rad=1, ostr=.26, spod=.18)
def _(i, r):
    # osm plátů zbroje padá na kámen: od náramku po kyrys, pokaždé níž a tíž
    return sloz((0, kus('bfh1_metal_falling_0' + V('54321', i), None, .4, pul=-3 - .9 * i, t60=.5)), (0, kus(V(['metal_hit_03', 'metal_sheet_05', 'metal_sheet_06', 'plate1', 'metal_sheet_03', 'metal_05', 'metal_10', 'metal_07'], i), None, .8, pul=-2 - 1.1 * i, g=2, t60=.9)), (0, kus('cast_iron_clangs-prev', [1.9, 6.87, 11.85, 20.55, 24, 28.9, 5.15, .05][i], .8, pul=-7 - .7 * i, g=-1, t60=.9)), (0, kus('ding.3', None, .8, pul=-7 - 1.3 * i, g=-9, t60=.8)),
        (0, kus('item_stone_0' + V('1234', i), None, .12, pul=-6, g=-6)), (0, uder(140 - 8 * i, 84 - 4 * i, .05 + .01 * i, -7 + .5 * i)), (.13 + .03 * r(), kus('metal_hit_0' + V('245', i), None, .12, pul=-6 - i * .5, g=-13)))
@Z('pr_kat_uder', 'prom_kat', 1, -9.5, pr=2, o=.5, p=6, mx=1, d_=6, ostr=.18, sat=2.1, spod=.24)
def _(i, r):
    # po tichu se v něm vznítí výheň: dutý náraz, zážeh, řev ohně a dopraskávání
    f = norm(komp(norm(filt(nacti('/fire.wav')[3 * SR:5 * SR], hp=70)), -24, 5))
    return sloz((0, kus('cannon_fire_1', None, .9, pul=0, t60=.9)), (0, kus('ignition', .2, 1, pul=-9, g=0, lp=3600, nab=.006, t60=1.3)), (0, kus('spell_fire_03', .1, 1.3, pul=-9, g=-3, nab=.03, t60=1.6)), (.02, kus('fire_staff_20-audio.mp3', .0, 1.2, pul=-7, g=-2, t60=1.3)), (0, uder(78, 36, .4, -2)), (0, kus('metal_10', None, .6, pul=-9, g=-6, t60=.6)),
        (.12, okraj(dozni(f, 1.7), .15, .5) * db(-4)), (.16, kus('monster_roar', .3, 1, pul=-3, g=-9, nab=.15, t60=1.4)), (.3, kus('fire-1.wav', .4, 1.3, pul=-1, g=-9, nab=.1, t60=1.8)))

# ================= Zvoník: proměna =================
@Z('pr_zvob_lano', 'zvonar', 1, -18, pr=2, o=.3, p=4, mx=1, ostr=.28, spod=.14)
def _(i, r):
    # provaz povolí a praskne, něco velkého letí dolů (dopad je .65 s po prasknutí)
    return sloz((0, kus('wood_squeak_01', None, .2, pul=-5, g=-4)), (.03, rana('S_14P', 0, .06, pul=-6, g=-4, t60=.06)), (.03, kus('wood_cracking_03', None, .14, pul=-5)), (.04, roztrh(-5, .26, -3)), (.06, kus('swish-4', None, .24, pul=-8, g=-5, nab=.05)),
        (.12, narust(kus('sfx100v2_air_01', .05, .5, pul=-12, g=1, lp=1500, nab=.1), 1.6)), (.14, narust(kus('swish-7', None, .48, pul=-17, g=-2, nab=.1), 1.4)))
@Z('pr_zvob_pad', 'zvonar', 1, -9.5, pr=2, o=.5, p=6, mx=1, d_=7, ostr=.14, sat=2.1, spod=.24)
def _(i, r):
    # tuny bronzu na dlažbě; zvon se přiklopí, proto zazní jen krátce a dutě
    return sloz((0, kus('cannon_hit_wall_no_splash', None, 1.1, pul=-3, t60=1.1)), (0, zvon_(-14, 1.3, 1.1, 2, 0, lp=1500)), (0, kus('boulder_drop', None, .6, pul=-1, g=-2)), (0, uder(70, 34, .44, -1)), (0, kus('metal_slam_01', None, .4, pul=-7, g=-5)), (.06, kus('bfh1_rock_breaking_01', None, .5, pul=-7, g=-14)))
@Z('pr_zvob_klep', 'zvonar', 3, -15, pr=2, o=.5, p=5, mx=2, rad=1, ostr=.16, spod=.22)
def _(i, r):
    # tři rány zevnitř na plášť zvonu, pokaždé výš: dutý bronz, který ruka hned utlumí
    n = [-10, -5, 0][i]; return sloz((0, zvon_(n, .5, .5, 0, -2, lp=1500)), (0, kus('wood_hammer_0' + V('12', i), None, .1, pul=-8 + 3 * i, g=-3)), (0, kus('metal_09', None, .25, pul=-7 + 4 * i, g=-6, lp=1600)), (0, uder(98 + 12 * i, 64, .1, -4)))
@Z('pr_zvob_uder', 'zvonar', 1, -9, pr=2, o=.62, p=6, mx=1, d_=7, ostr=.2, sat=2, spod=.24)
def _(i, r):
    # zvon pukne a rozletí se: dva tóny, které k sobě nesedí, střepy bronzu a hlas uvnitř
    return sloz((0, zvon_(-12, 1.9, 2.2, 0, 1)), (.004, zvon_(-10.6, 1.5, 1.6, -3, 2, 0)), (0, zvon_(-5.3, 1, .9, -7, 0, 0)), (0, kus('cannon_hit_cannon_1', None, .7, pul=0, g=-2, t60=.7)), (0, kus('qubodup-crash.ogg', None, .5, pul=-7, g=-2)), (0, kus('clang1', None, .4, pul=-9, g=-5)), (0, uder(84, 42, .3, -3)),
        (.14, kus('bfh1_metal_falling_01', None, 1, pul=-6, g=-8)), (.3, kus('metal_falling_01', .3, 1, pul=-7, g=-12, lp=6000)), (.1, kus('monster_20', .1, 1.2, pul=-5, g=-8, nab=.1)))

# ================= Zvoník: rytmus v boji =================
@Z('zv_klep', 'zvonar', 3, -14.5, pr=1, o=.3, p=6, mx=2, rad=1, ostr=.3, spod=.16)
def _(i, r):
    # odpočet: tři krátká klepnutí srdcem o plášť, tón stoupá a, c, e; na čtvrtou dobu udeří zvon. Leží pod zvonky, které má v rukou hrdina
    n = [-5, -2, 2][i]; return sloz((0, kus('bell_ding4', None, .44, pul=n - 1.04, g=-3, t60=.7)), (0, kus('blacksmithhammer.wav', None, .42, pul=n - 2.78, g=1, t60=.75)), (0, kus('ding.2', None, .44, pul=n - 10.42, g=-5, t60=.8)), (0, kus('wood_hammer_0' + V('12', i), None, .08, pul=-3 + 1.5 * i, g=2)), (0, kus('wood_slam_04', None, .1, pul=-1 + 1.5 * i, g=-3)), (0, kus('metal_hit_04', None, .05, pul=-3, g=-6)), (0, uder(147, 100, .06, -6)))
@Z('zv_uder', 'zvonar', 2, -10.5, pr=1, o=.6, p=6, mx=2, rad=1, d_=8, ostr=.16, sat=1.8, spod=.24)
def _(i, r):
    # úder zvonu a tlaková vlna; druhá obměna (zvon v těle) je vyšší, drsnější a pod ní zaúpí
    n = [-12, -9][i]; v = [(0, zvon_(n, 1.8, 2.4, 0, 2)), (0, kus('cannon_fire_1', None, .7, pul=3 + i, g=-3, lp=1400, t60=.7)), (0, uder(76 + 10 * i, 38, .34, -3)), (0, kus('metal_slam_01', None, .3, pul=-5, g=-6)), (.03, kus('sfx100v2_air_01', .02, .9, pul=-10, g=-9, lp=1600, nab=.03, t60=.9))]
    if i: v += [(.01, zvon_(n + 1.3, 1.2, 1.2, -5, 2, 0)), (.05, kus('monster_20', .1, .9, pul=-7, g=-8, nab=.08))]
    return sloz(*v)
@Z('zv_vlna', 'zvonar', 2, -16, pr=1, o=.14, p=6, mx=1, ostr=.3, spod=.2)
def _(i, r):
    # vlna dobíhá k hrdinovi: svist roste .34 s a utne se přesně ve chvíli, kdy je třeba uskočit
    a = narust(kus('sfx100v2_air_01', .05 + .3 * i, .34, pul=-7, lp=3600, nab=.02), 2.4); b = narust(kus('swish-' + V('79', i), None, .34, pul=-12, nab=.02), 1.8); c = narust(kus('qubodup-bowling_roll-nofadeout', .1 + .5 * i, .34, pul=5, hp=110, nab=.02, vyr=0), 2)
    return sloz((0, norm(sloz((0, a), (0, b * .7), (0, c * .6)))), (.34, kus('boulder_drop', None, .16, pul=9, g=-7, t60=.16)))
@Z('zv_prask', 'zvonar', 3, -12, pr=2, o=.5, p=5, mx=1, rad=1, d_=4, ostr=.24, sat=1.8, spod=.18)
def _(i, r):
    # vrácený úder: zvon v hrudi praská, tóny se s každou ranou víc rozcházejí; třetí už je rozevřený
    q = [.5, 1.1, 1.8][i]; return sloz((0, zvon_(-7, 1.1, [1.3, 1, .7][i], 0, 2, 0)), (0, zvon_(-7 + q, 1, [1.1, .9, .6][i], -2, 2, 0)), (0, kus('bfh1_metal_hit_0' + V('245', i), None, .3, pul=-4, g=-1)), (.01, kus('Deep Break ' + V('684', i), None, .2, pul=-6, g=-8)), (0, uder(104, 60, .14, -8)), (.08, kus('bfh1_metal_falling_0' + V('321', i), None, .5 + .2 * i, pul=-5, g=-12 + 4 * i)))

# ================= dlažba a proud plamenů =================
@Z('dl_vlna', 'zeme', 1, -19, o=.14, p=1, mx=1, sm=1, ostr=.24, spod=.24)
def _(i, r):
    # dlažba se zvedá a sedá, jak pod ní běží vlna: dunění a neustálé klapání kamenů, smyčka 2 s
    n = int(2.3 * SR); g = np.random.default_rng(7); y = np.zeros(n + SR); b = norm(filt(nacti('qubodup-bowling_roll-nofadeout')[int(.3 * SR):], hp=130, lp=900, rad=4)); y[:n] += np.resize(b, n) * .5; d = norm(filt(nacti('stone_door')[int(.2 * SR):int(1.3 * SR)], hp=120, rad=4)); d = np.r_[d, d[::-1]]; y[:n] += np.resize(d, n) * .35
    for k in range(34):
        t = int((k + g.random() * .7) / 34 * 2.2 * SR); m = V(['item_stone_01', 'item_stone_02', 'item_stone_03', 'item_stone_04', 'bfh1_rock_falling_02', 'bfh1_hit_08', 'qubodupImpactStone.flac', 'bfh1_rock_falling_01'], int(g.integers(8))); x = kus(m, None, .14, pul=-3 - 6 * g.random(), g=-3 - 6 * g.random(), t60=.16, lp=5000); y[t:t + len(x)] += x
    x = komp(norm(y[:n]), -18, 3); return smycka(x, 2.)
@Z('dl_pruh', 'zeme', 3, -15, pr=0, o=.3, p=4, mx=2, ostr=.3, sat=1.6, spod=.2)
def _(i, r):
    # pruh vytrhne dlaždice jednu po druhé po celé délce: rychlé klapnutí kamene o kámen, každé výš, a zase spadnou
    v = [(.0, kus('boulder_drop', None, .3, pul=5 + i, g=-5, t60=.3)), (0, uder(112, 62, .12, -6))]
    for k in range(7): v.append((.042 * k + .008 * r(), kus(V(['qubodupImpactStone.flac', 'bfh1_hit_06', 'item_stone_01', 'bfh1_hit_08', 'rock_break_0', 'item_stone_03', 'bfh1_rock_breaking_03'], i * 2 + k), None, .1, pul=-7 + 1.6 * k - i, g=-k * .8, t60=.1)))
    for k in range(4): v.append((.36 + .07 * k + .02 * r(), kus('item_stone_0' + V('1234', i + k), None, .1, pul=-7 - k, g=-5 - 2 * k, t60=.12)))
    return sloz(*v)
@Z('plameny', 'zeme', 1, -19.5, o=.12, p=2, mx=1, sm=1, ostr=.2, spod=.22)
def _(i, r):
    # kajícníkův proud: široký hluboký hukot hořícího plynu, temnější než svícen v rukou hrdiny, smyčka 2,4 s
    n = int(2.7 * SR); f = lad(nacti('/fire.wav')[11 * SR:15 * SR], 1); a = np.tanh(norm(filt(f, hp=110, lp=1900))[:n] * 7); s = norm(filt(lad(nacti('spell_fire_04')[int(.2 * SR):int(1 * SR)], -14), hp=180, lp=2200)); s = np.r_[s, s[::-1]]; s = np.resize(s, n)
    w = norm(filt(lad(nacti('sfx100v2_air_01')[int(.1 * SR):int(2.3 * SR)], -12), hp=260, lp=2000)); w = np.resize(np.r_[w, w[::-1]], n); t = np.arange(n) / SR; return smycka(komp(norm(a * .6 + s * 1 + w * .9), -18, 4) * (1 + .34 * np.sin(2 * np.pi * t * 10) * np.sin(2 * np.pi * t / 2.4 + 1)), 2.4)
@Z('plameny_z', 'zeme', 2, -13, o=.3, p=5, mx=1, ostr=.2, sat=1.8, spod=.24)
def _(i, r):
    return sloz((0, kus('ignition', .2 + .15 * i, .6, pul=-7, lp=4000, nab=.006, t60=.8)), (0, kus('spell_fire_07', .05, .5, pul=-3, g=-1, nab=.01)), (0, kus('fire_staff_20-audio.mp3', .0, .6, pul=-3 - i, g=-3, t60=.7)), (0, kus('cannon_fire_1', None, .4, pul=4, g=-6, lp=1400, t60=.4)), (0, uder(92, 50, .2, -4)))
@Z('plameny_k', 'zeme', 1, -21, o=.3, p=2, mx=1, ostr=.24, spod=.16)
def _(i, r): return sloz((0, kus('spell_fire_04', .3, .8, pul=-9, nab=.04, t60=.8)), (.05, kus('fire-1.wav', .5, .7, pul=-2, g=-4, nab=.05, t60=.9)), (.1, kus('steam hisses - Marker #1', None, .6, pul=-14, g=-10, lp=3000, nab=.08)))
@Z('plameny_n', 'zeme', 1, -18, pr=1, o=.2, p=5, mx=1, ostr=.26, spod=.16)
def _(i, r):
    # před zážehem: plyn se hrne ven a syčí, ticho přeruší až oheň
    return sloz((0, narust(kus('compressed_gas_leak_0', .1, .52, pul=-9, lp=3200, nab=.05), 1.5)), (0, narust(kus('breath_02', .0, .36, pul=-7, g=-4, nab=.05), 1)), (.1, narust(kus('fire-1.wav', .4, .42, pul=3, g=-5, nab=.05), 1.4)), (0, uder(120, 90, .08, -10)))

# ================= Gravedigger =================
@Z('hr_nab', 'st_hrobnik', 3, -18, o=.24, p=3, mx=1, ostr=.3, spod=.14)
def _(i, r):
    # lopata nasype do zbraně požehnané náboje: mosaz klouže do komory a na konci tichý zvonek
    return sloz((0, kus('First Shell', None, .2, pul=-3 + i, g=-1)), (.09, kus('Subsequent Shells', None, .2, pul=-2 + i, g=-1)), (.19, kus('gunreload1', 1.26, .2, pul=-3, g=1)), (.19, uder(136, 98, .05, -9)), (.19, kus('bell_ding2', None, .7, pul=9.93, g=-8, t60=.6)), (.2, kus('ding.4', None, .4, pul=-4, g=-13, t60=.5)))
@Z('hr_rana', 'st_hrobnik', 4, -16.5, o=.4, p=3, mx=2, ostr=.33, sat=1.6, spod=.2)
def _(i, r):
    # požehnaná rána jde přes výstřel zbraně: hluboké žuchnutí a za ním rozkvete jas vysokého zvonu, bez úderu srdce, ať se neplete s klepnutím Zvoníka
    n = V([17, 20, 17, 22], i); return sloz((0, rana('V_27P', i, .16, pul=-7, g=0, t60=.15)), (0, uder(104, 54, .16, -2)), (0, kus('spell_fire_07', .1, .2, pul=3, g=-5, t60=.2)), (.012, kus('ding.1', .24, .6, pul=n - 24, g=-2, nab=.035, t60=.55, vyr=0)), (.02, kus('bell_ding2', .12, .5, pul=n - 2.07, g=-5, nab=.04, t60=.5, vyr=0)), (.0, kus('swish-' + V(['11', '12', '10', '13'], i), None, .3, pul=-2, g=-4, nab=.02)))
@Z('hr_ostri', 'st_hrobnik', 2, -19, o=.3, p=3, mx=1, ostr=.33, spod=.06)
def _(i, r):
    # lopata je nabroušená: čepel sjede po ocílce
    return sloz((0, kus('knife-unsheathe-0' + V('24', i), None, .3, pul=-3)), (.05, kus('seax-unsheathe-0' + V('13', i), None, .3, pul=-4, g=-3)), (.16, kus('ding.4', None, .5, pul=3, g=-5, t60=.5)), (0, uder(150, 110, .04, -14)))
@Z('hr_rez', 'st_hrobnik', 3, -12, o=.3, p=4, mx=1, d_=3, ostr=.26, sat=1.8, spod=.22)
def _(i, r):
    # úder ostrou lopatou: ostří projde masem i kostí, ocel po něm dozní
    return sloz((0, kus('sword_clash.' + V(['4', '10', '8'], i), None, .4, pul=-11, g=-1, t60=.45)), (0, kus('blade_0' + V('312', i), None, .2, pul=-7, g=-1)), (.01, kus('Wet Break ' + V(['10', '2', '5'], i), None, .25, pul=-5)), (0, kus('qubodupImpactMeat0' + V('12', i) + '.flac', None, .2, pul=-5, g=0)), (.02, roztrh(-9, .25, -5)), (0, uder(90, 46, .2, -2)), (.03, kus('ding.2', None, .7, pul=-8.42, g=-12, t60=.8)))

# ================= Digger =================
@Z('kp_hlina', 'st_kopac', 4, -19, o=.08, p=2, mx=2, rad=1, ostr=.24, spod=.2)
def _(i, r):
    # na kabát se přilepí další kus hlíny: mlasknutí, s každým kusem hlubší a plnější; pátý kus je kp_plny
    return sloz((0, kus('mud_' + V(['05', '12', '03', '20', '09'], i), None, .2, pul=1 - 1.8 * i)), (.0, kus('thwack-0' + V('25', i), None, .09, pul=2 - 1.8 * i, g=-3)), (.03, kus('mud_' + V(['11', '18', '08', '25', '17'], i), None, .2, pul=-1 - 1.6 * i, g=-3)), (.02, kus('slime_0' + V('1234', i), None, .16, pul=-4 - i, g=-7)), (0, uder(150 - 13 * i, 96 - 8 * i, .06 + .01 * i, -6)))
@Z('kp_plny', 'st_kopac', 1, -16.5, o=.2, p=3, mx=1, ostr=.24, spod=.24)
def _(i, r):
    # krunýř je celý: hlína se stáhne a ztvrdne
    return sloz((0, kus('mud_16', None, .35, pul=-8)), (.05, kus('quiver-leather-squeeze-05', None, .3, pul=-9, g=-3, nab=.02)), (.2, kus('stones_04', None, .3, pul=-8, g=-1)), (.2, kus('boulder_drop', None, .3, pul=5, g=-2)), (.2, uder(104, 62, .14, -4)), (.24, kus('bfh1_rock_hit_01', None, .08, pul=-9, g=-4)))
@Z('kp_ztr', 'st_kopac', 3, -18.5, o=.16, p=3, mx=1, ostr=.28, spod=.16)
def _(i, r):
    # kus krunýře se odlomí a rozsype
    return sloz((0, kus('bfh1_rock_breaking_0' + V('132', i), None, .2, pul=-4, t60=.25)), (.05, kus('bfh1_rock_falling_0' + V('138', i), None, .35, pul=-3, g=-2)), (0, kus('mud_' + V(['04', '02', '21'], i), None, .16, pul=-2, g=-3)), (.14, kus('stones_0' + V('123', i), None, .3, pul=-2, g=-8)), (0, uder(136, 96, .05, -8)))
@Z('kp_drt', 'st_kopac', 3, -11.5, o=.3, p=4, mx=1, d_=3, ostr=.2, sat=1.9, spod=.24)
def _(i, r):
    # drtivá rána: celá váha hlíny do jednoho místa, kosti a roztříštěný krunýř
    return sloz((0, kus('boulder_drop', None, .5, pul=2 - i)), (0, kus('mud_' + V(['17', '23', '10'], i), None, .4, pul=-9, g=-1)), (0, kus('Deep Break ' + V(['5', '2', '10'], i), None, .25, pul=-6, g=-1)), (0, kus('thwack-08', None, .15, pul=-9, g=-1)), (0, uder(86, 44, .26, -2)), (.02, kus('rock_break_0', None, .4, pul=-6 - i, g=-3)), (.1, kus('bfh1_rock_falling_0' + V('138', i), None, .5, pul=-5, g=-8)))
@Z('kp_drtP', 'st_kopac', 2, -9.5, o=.44, p=5, mx=1, d_=6, ostr=.16, sat=2.1, spod=.2)
def _(i, r):
    # z plného krunýře: totéž, ale povolí i zem a dlouho se sype
    return sloz((0, kus('cannon_hit_wall_no_splash', None, .9, pul=0 + i, t60=.9)), (0, kus('boulder_drop', None, .6, pul=-3, g=0)), (0, kus('mud_' + V(['17', '10'], i), None, .5, pul=-12, g=-2)), (0, kus('Deep Break ' + V(['5', '2'], i), None, .3, pul=-8, g=-2)), (0, uder(72, 34, .42, 0)), (.08, kus('cave_in_-_starninjas', .4 + 1.3 * i, 1.4, pul=0, g=-1, nab=.03, t60=1.9)), (.05, kus('mud_' + V(['23', '16'], i), None, .4, pul=-7, g=-2)), (.3, kus('bfh1_rock_breaking_01', None, .8, pul=-3, g=-8)))

# ================= Messenger =================
@Z('ps_rad', 'st_posel', 5, -17, o=.16, p=3, mx=1, rad=1, ostr=.3, spod=.12)
def _(i, r):
    # převod nahoru: zub zapadne, kolo se roztočí; tón stoupá d, f, g, a, d a otáčky s ním, pátý se rozezní
    n = [0, 3, 5, 7, 12][i]; v = [(0, kus('clank1', .15, .2, pul=-5 + .5 * n)), (.0, kus('mechanical2', .42, .14, pul=-6 + .5 * n, g=-4)), (.05, kus('blacksmithhammer.wav', None, .42, pul=n - 6.78 - 8, g=1, t60=.5)), (.05, kus('blacksmithhammer.wav', None, .34, pul=n - 2.78, g=-4, t60=.35)), (.0, uder(122 + 8 * i, 84, .06, -6))]
    for k in range(3 + i): v.append((.08 + .3 * (k / (3 + i)) ** .8, kus('tickloop-amp', None, .04, pul=-4 + .8 * n + k * .8, g=-9 - k * .6)))
    if i == 4: v += [(.05, kus('bell_ding2', None, .9, pul=-2.07 + 12, g=-4, t60=.9)), (.05, kus('swish-13', None, .5, pul=-6, g=-6, nab=.1))]
    return sloz(*v)
@Z('ps_ztr', 'st_posel', 2, -16.5, o=.16, p=3, mx=1, ostr=.28, spod=.18)
def _(i, r):
    # převod dolů: ozubení zaskřípe, zub přeskočí a kolo těžce dosedne
    return sloz((0, kus('scrape-' + V('54', i), .9, .24, pul=-3 - i, g=0, nab=.01)), (.02, kus('winch - Marker #7', .19, .2, pul=-2, g=-3)), (.17, kus('clank1', .15, .22, pul=-11, g=1)), (.17, kus('metal_09', None, .25, pul=-6 - i, g=-2)), (.17, kus('blacksmithhammer.wav', None, .3, pul=-20.78, g=-3, t60=.25)), (.17, uder(98, 56, .12, -3)))

# ================= Bell ringer =================
@Z('zr_doba', 'st_zvonik', 3, -17, o=.5, p=3, mx=2, rad=1, t=1, ostr=.33, spod=.08)
def _(i, r):
    # doba dozvuku: malý zvon nad hrdinou udeří sám, s každou dobou slabší a temnější. Je o oktávu výš než odpočet Zvoníka a nemá klepnutí dřeva.
    return sloz((0, zvon_([12, 10, 7][i], 1, [1.2, 1, .8][i], 0, [2, -1, -4][i], 0)), (0, kus('bell_ding2', None, .9, pul=[9.93, 7.93, 4.93][i], g=-4, t60=.8)), (0, kus('ding.4', None, .4, pul=-4 - i, g=[-10, -13, -16][i], t60=.4)), (0, uder(160, 120, .05, -12)))
@Z('zr_chyt', 'st_zvonik', 4, -13.5, o=.5, p=4, mx=1, rad=1, t=1, d_=2, ostr=.3, sat=1.6, spod=.14)
def _(i, r):
    # dozvuk chycený do rytmu: k hlubokému zvonu přibývají vyšší a poslední vždy vyčnívá: d, f, a, d
    N = [0, 3, 7, 12]; v = [(.0, zvon_(-12, 1.1, 1.2, -5, 0))]
    for k in range(i + 1): v.append((.05 * k, zvon_(N[k], .95, 1.1, 2 if k == i else -8, 2, 0)))
    v.append((.05 * i, kus('bell_ding2', None, .9, pul=N[i] + 9.93, g=-3, t60=.9)))
    return sloz(*v, (0, kus('hammer_0' + V('1234', i), None, .05, pul=-3, g=-7)), (0, uder(98, 60, .18, -4)))

# ================= Widower: šest výbuchů dvojic živlů =================
@Z('vd_para', 'st_vdovec', 2, -14.7, o=.3, p=3, mx=2, d_=2, ostr=.3, sat=1.5, spod=.08)
def _(i, r):
    # oheň a mráz: kotel vyletí do vzduchu. Jen pára: široké syčení, které drží a teprve pak uniká, skoro bez spodku
    h = komp(norm(sloz((0, kus('steam hisses - Marker #' + V('13', i), None, 1.3, pul=-9, lp=5200, nab=.003)), (0, kus('steam hisses - Marker #' + V('24', i), None, 1.3, pul=-16, lp=3600, nab=.01)), (0, kus('sfx100v2_air_01', .02, 1.3, pul=-6, g=-2, lp=3600, nab=.003)))), -26, 5)
    return sloz((0, dozni(h, 1.1, .45)), (0, kus('splash_0' + V('25', i), None, .22, pul=-5, g=-7)), (.1, kus('cooking_without_cover_01', .3 + i, 1, pul=-3, g=-8, nab=.05, t60=1)), (0, uder(132, 88, .07, -7)))
@Z('vd_morohen', 'st_vdovec', 2, -13.7, o=.26, p=3, mx=2, d_=2, ostr=.18, sat=1.8, spod=.24)
def _(i, r):
    # mor a oheň: vznícený bahenní plyn. Temné mlaskavé bublání, které chytne a dohořívá
    v = [(0, kus('ignition', .2 + .2 * i, .9, pul=-10, lp=2600, nab=.01, t60=1)), (0, kus('spell_fire_07', .05, .6, pul=-6, g=0, nab=.01)), (0, kus('impactsplat0' + V('36', i), None, .35, pul=-9, g=0)), (0, uder(88, 48, .24, -3))]
    for k in range(5): v.append((.1 + .12 * k + .03 * r(), kus('bubble_0' + V('123', i + k), None, .16, pul=-10 + 1.5 * k, g=-3 - k)))
    return sloz(*v, (.15, kus('slime_' + V(['09', '12'], i), None, .5, pul=-7, g=-6)), (.3, kus('fire-1.wav', .6, .7, pul=-3, g=-8, nab=.05, t60=.9)))
@Z('vd_hrom', 'st_vdovec', 2, -13.7, o=.5, p=4, mx=2, d_=5, ostr=.2, sat=2, spod=.24)
def _(i, r):
    # oheň a blesk: úder hromu. Suché prásknutí a valící se dunění
    return sloz((0, rana('M_21P', i, .3, pul=0, g=0, t60=.2)), (0, kus('continuousspark', .05, .14, pul=-4, g=-3)), (.01, kus('rain-thunder', [21.75, 24.0][i], 1.2, pul=-2, g=0, nab=.004, t60=1.5, lp=1800)), (.03, kus('sfx100v2_thunder_01', .89, 1.3, pul=1, g=0, nab=.01, t60=1.7)), (0, uder(80, 38, .36, -1)), (0, kus('wood_cracking_02', None, .12, pul=-3, g=-4)))
@Z('vd_sklo', 'st_vdovec', 2, -15.2, o=.34, p=3, mx=2, d_=2, ostr=.33, sat=1.5, spod=.08)
def _(i, r):
    # mor a mráz: shnilé sklo. Tabule praskne jednou ranou, mlaskne to a střepy cinkají řídce po sobě
    v = [(0, kus('bfh1_glass_breaking_0' + V('14', i), None, .3, pul=-8, t60=.3)), (0, kus('glass_02', None, .3, pul=-4, g=0, t60=.35)), (.0, kus('squish_0' + V('34', i), None, .3, pul=-9, g=0)), (.06, kus('slime_0' + V('58', i), None, .4, pul=-8, g=-4)), (0, uder(128, 84, .07, -9))]
    for k in range(6): v.append((.16 + .11 * k + .03 * r(), kus(V(['glass_02', 'sfx100v2_glass_05', 'item_gem_02', 'glass_01', 'bfh1_glass_hit_01', 'sfx100v2_glass_03'], k + i), None, .16, pul=-3 + [0, 3, -2, 5, 1, 7][k], g=-2 - 1.6 * k, t60=.18)))
    return sloz(*v)
@Z('vd_led', 'st_vdovec', 2, -15.2, o=.44, p=3, mx=2, d_=2, ostr=.3, sat=1.6, spod=.14)
def _(i, r):
    # mráz a blesk: řetěz. Pět prasknutí ledu po sobě, každé výš, mezi nimi přeskakuje jiskra
    v = [(0, uder(112, 74, .08, -7))]
    for k in range(5): v += [(.1 * k, kus('LedasLuzta' + V(['', '2', '33', '4', '5'], i + k), None, .2, pul=-14 + 3 * k, g=-1.2 * k, t60=.26)), (.1 * k, kus('bfh1_hit_1' + V('01', k), None, .05, pul=-6 + 3 * k, g=-6)), (.1 * k + .05, kus('continuousspark', V([.05, .1], k), .04, pul=-7 + 3 * k, g=-8 - k))]
    return sloz(*v, (.42, kus('/ice.wav', .12, .6, pul=-2, g=-7, t60=.7)))
@Z('vd_krec', 'st_vdovec', 2, -15.2, o=.2, p=3, mx=2, d_=2, ostr=.22, sat=1.8, spod=.18)
def _(i, r):
    # mor a blesk: křeč. Proud teče v trhaných dávkách a tělo do něj chroptí
    n = int(.85 * SR); b = np.resize(norm(nacti('buzz_0')[int(.05 * SR):int(.9 * SR)]), n); t = np.arange(n) / SR; f = 15 - 6 * t / .85; h = np.cumsum(f) / SR; b = norm(filt(np.tanh(b * 2.5), hp=70, lp=3200)) * (np.mod(h, 1) < .55) * np.exp(-1.4 * t); b = filt(b, lp=5000)
    return sloz((0, okraj(b, .002, .1)), (0, kus('continuousspark', .05, .12, pul=-8, g=-3)), (.02, kus('burble_0' + V('12', i), None, .6, pul=-6, g=-3)), (.05, kus('grunt_0' + V('14', i), .1, .6, pul=-3, g=-5, nab=.04)), (0, uder(118, 70, .12, -4)), (.3, kus('squish_02', None, .3, pul=-6, g=-9)))

# ================= Peddler =================
def mincirna(i, r, n, d, pul=-3, g=0, k0=0):
    """Hrst mincí: n cinknutí rozsypaných po dobu d, doopravdy drobné kovy stažené z pásma nad 8 kHz."""
    return [(d * (k / n) ** .9 + .012 * r(), kus(V(['item_coins_01', 'item_gem_02', 'item_coins_03', 'keys_07', 'item_coins_02', 'item_gem_03', 'coin_drop.wav'], k + i + k0), None, .14, pul=pul + 3 * r(), g=g - 6 * r(), t60=.16)) for k in range(n)]
@Z('km_saz', 'st_kramar', 3, -17, o=.2, p=3, mx=1, rad=1, ostr=.33, spod=.14)
def _(i, r):
    # sázka: hrst mincí na stůl a úder dlaní, s každým stupněm větší hromádka a těžší rána
    return sloz(*mincirna(i, r, 4 + 4 * i, .1 + .1 * i), (.1 + .1 * i, kus('wood_slam_0' + V('123', i), None, .25, pul=-1 - 2 * i, g=0)), (.1 + .1 * i, uder(126 - 14 * i, 78 - 8 * i, .08 + .03 * i, -4)), (.1 + .1 * i, kus('die-throw-' + V('134', i), None, .2, pul=-3, g=-6)))
@Z('km_vyh', 'st_kramar', 2, -13.5, o=.36, p=4, mx=1, d_=3, ostr=.33, sat=1.5, spod=.12)
def _(i, r):
    # bank vyplácí: čtyři stoupající zvonky a mezi nimi se sype kov
    v = [(.085 * k, kus('bell_ding2', None, .9, pul=m - 2.07, g=-1 if k == 3 else -3, t60=.9 if k == 3 else .5)) for k, m in enumerate([5, 9, 12, 17])]
    return sloz(*v, *[(t + .16, x * db(-1)) for t, x in mincirna(i, r, 16, .95, -2)], (0, kus('wood_slam_04', None, .2, pul=-2, g=-4)), (0, uder(118, 78, .1, -5)), (.2, kus('gold_sack.wav', .9, .7, pul=-10, g=-6)))
@Z('km_proh', 'st_kramar', 2, -13.5, o=.3, p=4, mx=1, d_=3, ostr=.3, sat=1.7, spod=.22)
def _(i, r):
    # prohra: stůl se převrhne, mince se rozletí a dva tóny spadnou dolů
    return sloz((0, kus('crack0' + V('49', i) + '.mp3', None, .5, pul=-4, g=0)), (0, kus('wood_slam_01', None, .3, pul=-5)), (0, uder(92, 50, .2, -2)), (.02, kus('gong_02', None, .5, pul=-2.5, g=-3, t60=.4)), (.17, kus('gong_02', None, .7, pul=-8.5, g=-2, t60=.6)), *[(t + .05, x * db(-5)) for t, x in mincirna(i, r, 8, .5, -7)])
@Z('km_kon', 'st_kramar', 1, -21, o=.2, p=2, mx=1, ostr=.33, spod=.1)
def _(i, r):
    # sázka jen vyprchala: jedna mince se dotočí a lehne
    v = [(.5 * (1 - (1 - k / 9) ** 1.8), kus('coin_drop.wav', .45, .1, pul=-2 - .5 * k, g=-1.2 * k, t60=.12)) for k in range(9)]; return sloz((0, kus('item_coins_02', None, .3, pul=-3, g=-2)), *v, (.52, kus('wooden_02', None, .08, pul=-3, g=-10)))

# ================= Medium =================
def duch_(t, d, pul, g=0, nab=.1, t60=0, z='ghostbreath'): return kus(z, t, d, pul=pul, g=g, nab=nab, t60=t60, vyr=0)
@Z('md_vst', 'st_medium', 3, -17, o=.5, p=3, mx=2, t=1, ostr=.22, spod=.1)
def _(i, r):
    # duch se vytrhne z těla: hlína povolí a dech vystoupá nahoru
    x = duch_(.7 + .5 * i, 1.1, -5 + 2 * i, 0, .05); x = klouz(x, -3, 4); return sloz((.02, okraj(x, .1, .4)), (.06, kus('ghost/ghost.wav', .3 + .2 * i, .8, pul=3 + i, g=-5, nab=.12, t60=1, vyr=0)), (0, kus('mud_' + V(['11', '02', '21'], i), None, .2, pul=-4, g=-4)), (0, kus('swish-' + V('395', i), None, .4, pul=-9, g=-4, nab=.1)), (.0, kus('bfh1_rock_falling_08', None, .2, pul=-4, g=-9)), (0, uder(110, 76, .1, -7)))
@Z('md_pov', 'st_medium', 2, -15, o=.4, p=3, mx=1, ostr=.26, sat=1.6, spod=.16)
def _(i, r):
    # povel: sbor duchů vyrazí od hrdiny pryč, hlasy klesají, jak se vzdalují
    x = duch_(1.0 + .5 * i, 1., 6, 0, .01); x = klouz(x, 3, -7)
    return sloz((.03, dozni(okraj(x, .03, .3), .9, .1)), (.0, kus('swish-' + V('47', i), None, .4, pul=-7, g=1, nab=.03)), (.06, kus('swish-' + V(['8', '9'], i), None, .45, pul=-11, g=0, nab=.05)), (.04, kus('/monster.' + V(['11', '8'], i), .5, .6, pul=-3, g=-5, nab=.05, t60=.7)), (0, uder(104, 62, .14, -4)), (0, kus('thwack-06', None, .1, pul=-5, g=-4)))
@Z('md_sta', 'st_medium', 1, -16.5, o=.16, p=3, mx=1, ostr=.24, spod=.12)
def _(i, r):
    # druhý povel: všechno se nasaje do jednoho bodu a utne (.28 s před roztržením)
    return sloz((0, narust(kus('ghost/ghost.wav', .3, .28, pul=5, nab=.01, vyr=0, obr=1), 1.6)), (0, narust(kus('sfx100v2_air_01', .0, .28, pul=-5, g=-1, lp=3600, obr=1), 1.2)), (0, narust(kus('swish-7', None, .28, pul=-8, g=-2, obr=1), 1)))
@Z('md_roz', 'st_medium', 3, -13.5, o=.5, p=4, mx=3, d_=3, ostr=.24, sat=1.8, spod=.24)
def _(i, r):
    # duch se roztrhne: plátno, výkřik, který se rozprchne, a dutá rána
    return sloz((0, roztrh(-6 - 2 * i, .4, 1)), (.01, kus('scream_02', .0, .6, pul=-3 - 2 * i, g=-3, nab=.01, t60=.5)), (.0, duch_(1. + .3 * i, .8, 4 - i, -2, .01, .7)), (0, kus('cannon_fire_1', None, .5, pul=4 - i, g=-2, lp=1800, t60=.5)), (0, uder(94, 48, .22, -2)), (.02, kus('sfx100v2_air_01', .02, .6, pul=-7, g=-5, lp=3000, nab=.004, t60=.6)))
