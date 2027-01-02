# Recepty zvuků střelby. Každý je složený z vrstev skutečných nahrávek: ostrý náběh, tělo, spodek, mechanika, krátký dozvuk.
# Delší dozvuk přidává hra podle místa (ocasV venku, ocasK v podzemí) až po poslední ráně, aby se rychlá palba neslévala.
# Z(jméno, soubor, obměn, L, ...): L hlasitost (LUFS nejhlasitějších 50 ms), o díl v dozvuku místa, p přednost, mx nejvyšší souběh, oc hlasitost doznění v dB, rad = obměny jdou po řadě, t = ladí s tóninou místa
import numpy as np
from dsp import *
ZV = {}
def Z(jm, soub, v, L, o=.2, p=2, mx=3, oc=None, rad=0, t=0, sm=0, ostr=.3, sat=1.4, d_=0, spod=.25):
    def dek(f): ZV[jm] = dict(f=soub, v=v, L=L, o=o, p=p, mx=mx, oc=oc, rad=rad, t=t, sm=sm, ostr=ostr, sat=sat, d_=d_, spod=spod, fn=f); return f
    return dek
V = lambda l, i: l[i % len(l)]
# časy jednotlivých výstřelů v nahrávkách knihovny palných zbraní (blízký mikrofon)
RANY = dict(V_27P=[.81, 6.22], A_42P=[.94, 5.0], F_47P=[.34, 4.41], X_39P=[1.41, 6.45, 10.66], S_14P=[.67, 5.46], R_35P=[.48, 4.49],
    G_31P=[.31, 3.5, 6.73], P_30P=[.97, 4.38, 8.24, 11.42, 15.09], K_22P=[.84, 7.45], N_30P=[1.7, 4.96], O_21P=[.43, 3.46], H_21P=[.47, 3.08],
    M_21P=[1.03, 5.02, 9.15, 14.13], W_29P=[.58, 5.67], B_24P=[1.31, 6.73], I_22P=[.74, 7.0], U_14P=[3.58, 6.75, 10.21, 13.29, 16.78], E_25P=[.53, 4.03],
    V_22P=[.68, 5.5], N_26P=[.79, 4.58, 7.95], K_17P=[.91, 7.06], M_26P=[1.14, 6.11, 10.74], W_24P=[.76, 5.38], T_27P=[.95, 4.97], O_17P=[.69, 3.71], X_31P=[1.08, 5.25])
def rana(z, i, d, **k):
    t = V(RANY[z], i); return kus(z, max(0, t - .03), d, **k)
def svih(i, d=.2, pul=0, g=0, lp=0, hp=0):
    """Švih: nahrávka mávnutí ostřím, podladěná a se zaobleným náběhem."""
    return kus(V(['/sword.4', '/sword.5', '/sword.8', '/sword.10', '/sword.7'], i), V([.05, .18, .15, .24, .15], i), d, pul=pul, g=g, lp=lp, hp=hp, nab=d * .3)

# ================= palné zbraně =================
def telo(blizko, dalky, i, d, pul, t60, g=-3, tl=-22):
    """Tělo výstřelu: blízký mikrofon dá prásknutí, vzdálený objem. Skutečná ozvěna přijde až po desetině vteřiny, tady se přisune hned za prásknutí, ať je rána jeden celek."""
    b = V(RANY[dalky], i); o = komp(kus(dalky, b + .085, d, pul=pul - 1, nab=.006, vyr=0), tl, 4)
    return sloz((0, komp(rana(blizko, i, .07, pul=pul, t60=.14, drz=.012), -18, 3)), (.006, okraj(dozni(o, t60, .02), .005, d * .4) * db(g)))
@Z('brok', 'brok', 4, -11.5, o=.34, p=3, mx=3, oc=-9, d_=3, ostr=.2, spod=.24, sat=2.2)
def _(i, r):
    a, b = V([('N_30P', 'N_26P'), ('O_21P', 'K_17P'), ('K_22P', 'N_26P'), ('H_21P', 'O_17P')], i)
    return sloz((0, telo(a, b, i, .5, -3, .75, -3)), (.0015, rana(V(['K_22P', 'N_30P', 'H_21P', 'O_21P'], i), i // 2, .4, pul=-6, g=-4, lp=2200, t60=.5)), (0, uder(105, 52, .2, -9, k=3)),
        (.002, kus('cannon_fire_1', None, .4, pul=5, hp=110, g=-9, t60=.5)), (.19 + .01 * r(), kus('shotguncock_0', .04, .36, pul=-2, g=-19, hp=250)))
@Z('revo', 'revo', 5, -13, o=.32, p=3, mx=3, oc=-12, d_=1, ostr=.25, spod=.1, sat=2)
def _(i, r):
    a, b = V([('V_27P', 'V_22P'), ('A_42P', 'V_22P'), ('V_27P', 'X_31P'), ('X_39P', 'V_22P'), ('A_42P', 'X_31P')], i)
    return sloz((0, telo(a, b, i, .34, -1 - .5 * r(), .5, -4)), (.001, rana(V(['A_42P', 'V_27P', 'I_22P'], i), i // 2, .25, pul=-4, g=-6, t60=.3)), (0, uder(150, 86, .09, -14, k=3)),
        (0, kus('metal_hit_05', None, .05, pul=-3, g=-15, hp=1500)), (.1, kus('lock_0' + V('123', i), None, .09, pul=-2, g=-19, hp=500)))
@Z('samo', 'samo', 6, -18.5, o=.1, p=1, mx=3, oc=-13, ostr=.3, spod=.08, sat=2)
def _(i, r):
    a = V(['P_30P', 'G_31P'], i)
    b = V(['P_16P', 'G_20P'], i); p = -2.5 if i % 2 else -1
    return sloz((0, komp(rana(a, i // 2 + i, .05, pul=p, t60=.1, drz=.012), -18, 3)), (.004, kus(b, [.62, 2.35][i % 2] + .03 * i, .12, pul=p - 1, g=-7, nab=.004, vyr=0, t60=.13)), (0, uder(165, 100, .05, -14)), (.03, kus('switch_01', None, .05, pul=V([3, 5, 4], i), g=-9, hp=700)), (.045, kus('metal_hit_05', None, .05, pul=-2, g=-17, hp=900)))
@Z('dvoj', 'dvoj', 5, -16.5, o=.16, p=2, mx=3, oc=-13, ostr=.3, spod=.1, sat=1.9)
def _(i, r):
    # dvě hlavně: slyšitelné dvojité prásknutí, druhá hlubší
    a, b = V([('F_47P', 'X_39P'), ('X_39P', 'S_14P'), ('S_14P', 'F_47P'), ('F_47P', 'R_35P'), ('X_39P', 'F_47P')], i); q = .032 + .006 * r()
    return sloz((0, komp(rana(a, i, .1, pul=3, t60=.13), -18, 4) * db(-1)), (q, komp(rana(b, i + 1, .08, pul=-4, t60=.16), -20, 4)), (q + .004, kus('X_31P', [1.18, 5.35][i % 2] + .04 * i, .2, pul=-3, g=-5, nab=.005, vyr=0, t60=.24)), (q, uder(140, 84, .07, -12)), (.1, kus('lock_02', None, .06, g=-17, hp=800)))
@Z('puska', 'puska', 4, -10.5, o=.5, p=3, mx=2, oc=-5, d_=5, ostr=.2, spod=.26, sat=2.2)
def _(i, r):
    a, b = V([('M_21P', 'M_26P'), ('B_24P', 'W_24P'), ('M_21P', 'W_24P'), ('W_29P', 'M_26P')], i)
    return sloz((0, telo(a, b, i, .95, -4, 1.3, -2, -26)), (.002, rana(V(['W_29P', 'M_21P', 'E_25P'], i), i // 2, .5, pul=-8, lp=1600, g=-4, t60=.7)), (0, uder(95, 44, .32, -8, k=3)),
        (.001, kus('Deep Break ' + V(['1', '8', '4', '6'], i), None, .25, pul=2, g=-5)), (.012, kus('bones_rattle/' + str(i), None, .1, pul=-5, g=-11)),
        (.38, kus('lock_open_01', .44, .16, pul=-4, g=-20, hp=250)), (.5, kus('door_open_01', None, .12, pul=-1, g=-21, hp=200)))
@Z('hreb', 'hreb', 6, -18, o=.12, p=1, mx=3, oc=None, ostr=.34, spod=.06, sat=1.5)
def _(i, r):
    # hřebíkovačka: píst se vzduchem, kladivo na hřebík, krátké zakousnutí do dřeva
    return sloz((0, kus('hammer_0' + V('1234', i), None, .1, pul=-6 - r(), t60=.16)), (0, kus('hammer-on-anvil/forger_0', .07, .09, pul=-5 - i % 2, g=-8, t60=.1)), (.001, kus('wood_hammer_0' + V('12', i), None, .12, pul=-1 + i % 3, g=-4, t60=.16)),
        (0, uder(190, 120, .04, -12)), (.018, kus('steam hisses - Marker #' + V('12345', i), None, .16, pul=-9, g=-5, lp=6000, nab=.004, t60=.2)), (.07, kus('switch_0' + V('12', i), None, .04, pul=-3, g=-11)))
@Z('mozd', 'mozd', 4, -12.5, o=.36, p=3, mx=2, oc=-8, d_=2, ostr=.14, spod=.32, sat=2)
def _(i, r):
    # hmoždíř: dutá rána z trubky, zvon hlavně, odfuk
    return sloz((0, kus('cannon_fire_1', None, .6, pul=7 + i % 2, lp=1800, t60=.7)), (0, rana(V(['O_21P', 'K_22P'], i), i // 2, .35, pul=-9, lp=1500, g=-2, t60=.45)), (.001, kus(V(['metal_07', 'metal_10', 'metal_05', 'metal_07'], i), None, .5, pul=-2 - i % 3, g=-2, t60=.7)),
        (0, uder(110, 58, .22, -7, k=3)), (.004, kus('plop_02', None, .14, pul=-12, g=-3)), (.06, kus('sfx100v2_air_01', .05, .4, pul=-10, g=-12, lp=1800, nab=.05)))

# ================= tětivy, hroty, kov =================
@Z('kuse', 'kuse', 5, -15.5, o=.2, p=2, mx=3, ostr=.3, spod=0.15)
def _(i, r):
    t = [.34, .85, 1.43, 1.95, 2.5][i]
    return sloz((0, kus('Crossbow Shoot', t - .03, .24, pul=-3, t60=.4)), (0, kus('wood_slam_0' + V('134', i), None, .18, pul=1, g=-5, t60=.25)), (.001, kus('metal_spring_02', None, .2, pul=-7, g=-13, t60=.25)),
        (.0, kus('thwack-02', None, .12, pul=-1 + .7 * r(), g=-4)), (.03, kus('Crossbow Bolt Passby', V([.95, 1.79, .29], i) - .05, .22, pul=-2, g=-13, nab=.05)), (0, uder(105, 70, .07, -9)))
@Z('luk', 'luk', 6, -16, o=.2, p=2, mx=3, ostr=.3, spod=0.14)
def _(i, r):
    t = [.47, .8, 1.28, 2.11, 3.23, .13][i]
    return sloz((0, kus('English Longbow Shoot', t - .03, .3, pul=-4, t60=.5)), (0, kus('spring_05', None, .32, pul=5 + i % 3, g=-3, t60=.35)), (0, kus('thwack-0' + V('25', i), None, .12, pul=V([0, 7], i), g=-7)),
        (.02, kus('Scythian Recurve Arrow Pass', V([.57, 1.14, 1.92], i) - .05, .3, pul=-1, g=-10, hp=300, nab=.04)), (0, uder(98, 72, .09, -9)))
@Z('luk_tah', 'luk', 2, -27, o=.1, p=1, mx=1)
def _(i, r): return sloz((0, kus('English Longbow Draw', [1.81, 3.3][i], .5, pul=-1, nab=.04)), (.05, kus('quiver-leather-squeeze-0' + V('27', i), None, .4, pul=-4, g=-9, nab=.05)))
@Z('harp', 'harp', 4, -14, o=.26, p=2, mx=2, oc=-16, ostr=.28, sat=1.6, spod=0.22)
def _(i, r):
    return sloz((0, kus('metal_slam_01', None, .22, pul=2 + i % 2, t60=.3)), (0, kus('Crossbow Shoot', [.34, .85, 1.43, 2.5][i] - .03, .18, pul=-8, g=-3)), (0, rana('T_27P', i, .1, pul=-7, g=-5, t60=.14)), (0, uder(96, 54, .13, -3)),
        (.012, kus('steam hisses - Marker #' + V('1234', i), None, .22, pul=-12, lp=3600, g=-13, t60=.25)), (.05, kus('chain_0' + V('123', i), None, .42, pul=-9, g=-14, lp=6500)), (.06, kus('winch - Marker #5', .37 + .07 * i, .36, pul=5, g=-13, t60=.5)))
@Z('pila', 'pila', 4, -16, o=.2, p=2, mx=2, ostr=.27, spod=0.1)
def _(i, r):
    # kotouč: cvaknutí napínáku, drnčící ocel a zařezávání
    return sloz((0, kus('metal_spring_0' + V('12', i), None, .2, pul=-5, g=-3)), (0, kus('metal_sheet_0' + V('1246', i), None, .4, pul=-4 - i % 3, t60=.6)), (.01, kus('/saw', .1 + .08 * i, .45, pul=7 + i, g=-2, sat=2, t60=.7)),
        (.02, kus('saw_-_starninjas_0', [.4, .79, .93, 1.4][i], .3, pul=10, g=-8, t60=.5)), (0, uder(110, 76, .09, -8)), (.03, svih(i, .3, -9, -12)))
@Z('kosa', 'kosa', 5, -15, o=.26, p=2, mx=2, ostr=.27, spod=0.14)
def _(i, r):
    return sloz((0, svih(i, .26, -9, 0)), (.01, svih(i + 2, .24, -16, -2, lp=2500)), (.045, kus('sword-knife-clash-' + V(['05', '09', '11', '07', '10'], i), None, .4, pul=-9 - i % 3, g=-15, nab=.03, t60=.8)), (.055, kus('Wet Break ' + V(['10', '2', '4', '9', '5'], i), None, .14, pul=-3, g=-12)), (.035, uder(104, 68, .12, -11, nab=.01)))
@Z('sekr', 'sekr', 5, -18, o=.16, p=2, mx=3, ostr=.28, spod=0.1)
def _(i, r):
    # sekera: krátké zamručení švihu a tři přetočení vzduchem, každé slabší
    v = [(0, svih(i, .16, -10, 0)), (0, kus('wood_0' + V('235', i), None, .1, pul=-3, g=-10)), (.005, kus('blade_0' + V('123', i), None, .15, pul=-10, g=-14)), (0, uder(120, 85, .07, -10))]
    for k in range(3): v.append((.1 + k * .075, kus('swish-' + V(['4', '9', '1', '2', '6'], i + k), None, .11, pul=2 - k, g=-5 - 3.5 * k, nab=.03)))
    return sloz(*v)
@Z('bic', 'bic', 5, -14, o=.32, p=2, mx=2, ostr=.34, sat=1.8, spod=0.08)
def _(i, r):
    # švih lana a prásknutí konce: nadzvukové lusknutí je výstřel z malorážky bez těla
    k = .045 + .008 * r()
    return sloz((0, kus('swish-' + V(['3', '8', '4', '7', '6'], i), None, .09, pul=-1, g=-16, nab=.03)), (0, kus('sheath-squeeze-0' + V('67', i), .17, .12, pul=-7, g=-17)), (k, rana(V(['R_35P', 'S_14P'], i), i, .07, pul=4, hp=700, t60=.07)),
        (k, kus('wood_cracking_0' + V('1234', i), None, .08, pul=-3, g=-3)), (k, kus('bfh1_wood_breaking_0' + V('12', i), None, .09, pul=-3, g=-5)), (k, uder(190, 110, .04, -13)), (k + .01, kus('V_22P', [.77, 5.6][i % 2] + .03 * i, .3, pul=1, hp=250, g=-9, nab=.004, vyr=0, t60=.3)))
@Z('zebro', 'zebro', 5, -18, o=.2, p=2, mx=3, ostr=.3, spod=0.08)
def _(i, r):
    v = [(0, kus('bones_rattle/' + str(i), None, .12, pul=-6, g=-3)), (0, kus('Deep Break ' + V(['9', '1', '6', '8', '4'], i), None, .12, pul=3, g=-6)), (0, uder(128, 90, .06, -9))]
    for k in range(4): v.append((.02 + k * .062, kus('swish-' + V(['10', '11', '12', '13', '9'], i + k), None, .09, pul=-1 - k * .8, g=-2 - 3 * k, nab=.02)))
    return sloz(*v)
@Z('retez', 'harp', 4, -21, o=.24, p=1, mx=2)
def _(i, r): return sloz((0, kus('chain_0' + V('123', i), None, .5, pul=-6 - i, lp=6500)), (.03, kus('winch - Marker ' + V(['2', '#8', '#6', '2'], i), [.06, .29, .2, .5][i], .4, pul=2, g=-3)), (.05, kus('bfh1_metal_falling_0' + V('345', i), None, .3, pul=-7, g=-9)))

# ================= oheň, kouř, blesk =================
@Z('kadi', 'kadi', 4, -15, o=.3, p=2, mx=2, oc=-16, ostr=.2, spod=.2)
def _(i, r):
    # kadidelnice: cinknutí řetízků, tupý hod a zážeh žhavého uhlí, který střelu provází
    return sloz((0, kus('thwack-0' + V('3567', i), None, .2, pul=V([7, 5, 0, 1], i), g=-2)), (0, kus('pot_0' + V('12', i), None, .16, pul=-5, g=-2)), (0, kus('metal_sheet_05', None, .2, pul=-2 - i, g=-6, t60=.3)), (0, kus('chain_0' + V('123', i), None, .24, pul=-8, g=-9, lp=6000)), (0, uder(110, 66, .14, -9)),
        (.015, kus('ignition', .2 + .07 * i, .36, pul=-2, g=0, hp=250, lp=4200, nab=.02, t60=.55)), (.05, kus('/fire.wav', 3.5 + 4 * i, .4, pul=3, g=-9, nab=.06, vyr=0)))
@Z('svice', 'svice', 1, -20.5, o=.08, p=0, mx=1, sm=1, ostr=.22)
def _(i, r):
    # proud plamene: hluboké hučení krbu, syčení plynu a praskání, smyčka 2,4 s
    a = filt(nacti('/fire.wav')[2 * SR:5 * SR], hp=60); a = np.tanh(norm(a) * 3.2); b = norm(filt(nacti('compressed_gas_leak_0')[int(.35 * SR):int(1.55 * SR)], hp=250, lp=2600)); b = np.concatenate([b, b[::-1], b])[:len(a)]
    c = norm(filt(nacti('sfx100v2_air_01')[int(.15 * SR):int(2.5 * SR)], hp=300, lp=3000)); c = np.r_[c, c[::-1]][:len(a)]; t = np.arange(len(a)) / SR; m = 1 + .22 * np.sin(2 * np.pi * t * 2.5) * np.sin(2 * np.pi * t * 5 / 2.4 + 1)
    return smycka((komp(norm(a), -20, 4) * .75 + b * .42 + c * .36) * m, 2.4)
@Z('svice_z', 'svice', 2, -19, o=.16, p=1, mx=1)
def _(i, r): return sloz((0, kus('ignition', .2 + .2 * i, .4, pul=-4, lp=4200, nab=.008, t60=.5)), (0, uder(100, 70, .12, -8)), (.02, kus('spell_fire_0' + V('61', i), None, .35, pul=-7, g=-6, nab=.03)))
@Z('svice_k', 'svice', 2, -24, o=.24, p=1, mx=1)
def _(i, r): return sloz((0, kus('spell_fire_0' + V('34', i), .3, .7, pul=-9, nab=.05, t60=.8)), (.05, kus('fire-1.wav', .4 + .5 * i, .6, pul=2, g=-5, nab=.05, t60=.9)))
def jiskra(i, r, g=0):
    return sloz((0, kus(V(['continuousspark', 'electricity-sound-effects-0/spark'], i), V([.05, .1, .0], i), .16, pul=-5 - 2 * (i % 3), t60=.3)), (.004, kus('buzz_0', .09 + .07 * i, .22, pul=V([4, 9, 2, 7, 12], i), g=-5, t60=.28)),
        (0, rana('S_14P', i, .09, pul=3, hp=700, g=-3, t60=.08)), (.03 + .03 * r(), kus('continuousspark', .07, .1, pul=-8, g=-8)))
@Z('hromn', 'hromn', 4, -16, o=.3, p=2, mx=3, oc=-17, ostr=.28, sat=1.7, spod=0.16)
def _(i, r): return sloz((0, jiskra(i, r)), (0, uder(118, 66, .1, -6)), (.008, kus('sfx100v2_thunder_01', .89 + .12 * i, .34, pul=7, g=-8, t60=.5)))
@Z('blesk', 'hromn', 5, -17, o=.34, p=1, mx=3, ostr=.28, sat=1.7, spod=0.16)
def _(i, r): return sloz((0, jiskra(i + 1, r)), (0, rana('M_21P', i, .2, pul=5, hp=250, g=-6, t60=.22)), (.01, kus('rain-thunder', 21.77 + .25 * i, .5, pul=8, g=-5, t60=.6, lp=1800)))
@Z('lucr', 'lucr', 1, -25, o=.16, p=0, mx=1, sm=1, ostr=.2)
def _(i, r):
    # paprsek: rozezněné sklo a plyn hořáku
    n = int(2.6 * SR); a = lad(nacti('ding.1')[int(.5 * SR):int(2.4 * SR)], -19.15); a = norm(komp(norm(filt(a, hp=120)), -30, 8))[:n]; a = np.r_[a, a[::-1]][:n]
    b = norm(filt(nacti('compressed_gas_leak_0')[int(.35 * SR):int(1.65 * SR)], hp=500, lp=3200)); b = np.r_[b, b[::-1], b][:n]; c = norm(filt(nacti('/fire.wav')[9 * SR:9 * SR + n], hp=70)); t = np.arange(n) / SR
    return smycka((a * .8 + b * .2 * (1 + .3 * np.sin(2 * np.pi * 5 / 2.2 * t)) + c * .5), 2.2)
@Z('plamen', 'ziv', 4, -18, o=.22, p=1, mx=2, ostr=.22, spod=0.28)
def _(i, r): return sloz((0, kus('ignition', .2 + .15 * i, .5, pul=-5 - i, lp=3800, nab=.01, t60=.7)), (0, kus('flame_0', None, .4, pul=3, g=-3)), (.04, kus('spell_fire_0' + V('1346', i), None, .6, pul=-5, g=-5, nab=.05, t60=.9)), (0, uder(86, 56, .16, -7)))

# ================= dech, hlasy, nástroje =================
def pistala(t, pul, d, g=0, jas=1.6):
    """Píšťala: skutečný tón panovy flétny (D4, dorovnaný o 12 centů). Nesouměrným nasycením dostane sudé i liché alikvoty jazýčkového rejstříku."""
    x = kus('Pan Flute D4 1', t, d, pul=pul + .12, nab=.014, vyr=0); y = np.tanh(x * 3.2 + 1.1) ; y = y - y.mean(); return norm(police(x * .25 + filt(y, hp=90) * jas, 800, 8)) * db(g)
def struna(pul, d, t=2.2, g=0):
    """Struna niněry: tentýž dech přebuzený až k pile, s rezonancí korpusu na 900 a 2100 Hz a drnčením kobylky."""
    x = kus('Pan Flute D4 1', t, d, pul=pul + .12, nab=.003, vyr=0); y = np.tanh(x * 9 + 2.6) + .5 * np.tanh(x * 30 - 12); y = filt(y - y.mean(), hp=150, lp=7000)
    return norm(zvon(zvon(y, 900, 7, 1.2), 2100, 6, 1.6)) * db(g)
@Z('pist', 'pist', 4, -16, o=.42, p=2, mx=2, oc=-18, t=1, d_=1, ostr=.2, spod=.14, sat=1.3)
def _(i, r):
    # varhany: píšťaly v akordu d moll přes čtyři oktávy a náraz vzduchu z měchu
    d = .6; y = sloz((.01, pistala(1.2 + .4 * i, -12, d, -3)), (0, pistala(2 + .3 * i, -5, d, -4)), (.006, pistala(2.6, 0, d, -2)), (.012, pistala(1.5, 3, d, -3)), (.008, pistala(2.9, 7, d, -2)), (.004, pistala(3.3, 12, d, -1)), (.01, pistala(1.9, 15, d, -3)), (.006, pistala(2.2, 19, d, -4)))
    return sloz((0, dozni(norm(y), .8, .12)), (0, kus('sfx100v2_air_01', .02, .3, pul=-7, g=-5, lp=3600, nab=.004, t60=.3)), (0, uder(98, 70, .16, -9, k=3)), (0, kus('wood_slam_04', None, .2, pul=3, g=-7)))
@Z('flin', 'flin', 6, -18.5, o=.18, p=1, mx=3, oc=-20, rad=1, t=0, ostr=.26, spod=0.1)
def _(i, r):
    # niněra: šest tónů nápěvu po řadě, kolo drnčí o strunu a každý tón vyrazí střelu
    pul = [0, 2, 3, 7, 5, 2][i]
    return sloz((0, dozni(struna(pul + 12, .2, 1.5 + .4 * i), .34, .02)), (.004, dozni(struna(pul, .2, 3, -4), .3, .02)), (0, rana('S_14P', i, .07, pul=-2, g=-3, t60=.07)), (0, uder(118, 84, .06, -8)), (.01, kus('winch - Marker #7', .19, .09, pul=6, g=-14)))
@Z('zvek', 'zvek', 4, -14, o=.5, p=2, mx=3, oc=None, t=1, ostr=.3, spod=0.14)
def _(i, r):
    # ruční zvonec: srdce o kov, dva různě velké zvony a dunivý spodek
    return sloz((0, kus('bell_ding2', None, 1.1, pul=-2.07, t60=1.3)), (0, kus('bell_ding4', None, 1.2, pul=-1.04, g=-2, t60=1.5)), (0, kus('ding.' + V('232', i), None, 1.1, pul=-3.4, g=-11, t60=1.4)), (0, kus('hammer_0' + V('1234', i), None, .05, pul=-5, g=-8)), (0, uder(98, 73, .16, -6)), (0, kus('gong_02', None, .6, pul=-3, g=-9, t60=.9)))
@Z('ladi', 'ladi', 4, -17, o=.44, p=2, mx=3, t=1, ostr=.3)
def _(i, r):
    # ladička: čistý kov s dlouhým zněním, rozkmit dvou blízkých tónů
    return sloz((0, kus('ding.2', None, 1.2, pul=-10.42, t60=1.9)), (.0, kus('ding.3', None, 1.2, pul=-10.54, g=-4, t60=1.7)), (0, kus("child's_xylophone-1.wav", .06, .3, pul=-3.8, g=-9, t60=.4)), (0, kus('metal_hit_0' + V('245', i), None, .04, pul=-2, g=-9)), (0, uder(147, 110, .08, -9)))
@Z('lebk', 'lebk', 4, -15, o=.3, p=2, mx=2, oc=-17, ostr=.24, sat=1.7, spod=0.24)
def _(i, r):
    # čelist vychrlí lebku: cvaknutí kostí, zasténání a tupá rána
    return sloz((0, kus('bones_rattle/' + V('0459', i), None, .1, pul=-8, g=-1)), (0, kus('Deep Break ' + V(['1', '4', '6', '8'], i), None, .2, pul=-3, g=-2)), (0, uder(92, 52, .17, -1)), (0, rana('T_27P', i, .12, pul=-10, g=-6, t60=.16)),
        (.02, kus(V(['undead-2', 'undead-4', 'undead-1', 'undead-3'], i), V([1.5, 1.05, 1.85, .7], i), .34, pul=-4, g=-4, nab=.03, sat=2, t60=.7, vyr=0)), (.04, kus('swish-' + V(['7', '9', '3', '5'], i), None, .2, pul=-6, g=-11, nab=.04)))
@Z('roj', 'roj', 6, -22, o=.08, p=0, mx=3, ostr=.25, spod=0.05)
def _(i, r):
    # žihadlo: bzučení křídel skutečného hmyzu stažené na výšku včely
    return sloz((0, kus('distressedMosquito', .15 + .11 * i, .16, pul=-13 - (i % 3), sat=2.5, nab=.006, vyr=0, t60=.3)), (0, kus('insect' + str(i), None, .14, pul=-22, g=-3, nab=.004)), (0, kus('plop_01', None, .05, pul=-3 + i % 3, g=-6)), (0, uder(150, 110, .04, -11)))
@Z('zalm', 'zalm', 6, -19, o=.24, p=1, mx=3, ostr=.26, spod=0.08)
def _(i, r):
    return sloz((0, kus('book_flip.' + str([4, 6, 8, 5, 7, 10][i]), None, .2, pul=-5, nab=.002, t60=.4)), (.02, kus('BookFlip' + V(['11', '12', '2', '10'], i), None, .16, pul=-3, g=-4)), (0, kus('book_0' + V('1234', i), None, .09, pul=-6, g=-6)), (.03, kus('swish-' + V(['11', '12', '10'], i), None, .1, pul=3, g=-9)), (0, uder(125, 95, .05, -12)))
@Z('cep', 'cep', 4, -18, o=.2, p=2, mx=2, ostr=.24, spod=0.24)
def _(i, r):
    return sloz((0, kus('swish-' + V(['5', '3', '8', '9'], i), None, .36, pul=-13, nab=.07)), (.05, svih(i, .34, -16, -5, lp=2400)), (.02, kus('chain_0' + V('123', i), None, .4, pul=-7, g=-11, lp=7000)), (.1, kus('pot_0' + V('12', i), None, .2, pul=-12, g=-9)), (.03, uder(84, 62, .2, -8, nab=.04)))

# ================= sklo, led, hlína =================
@Z('slzy', 'slzy', 5, -17, o=.34, p=2, mx=3, ostr=.28, spod=0.08)
def _(i, r):
    return sloz((0, kus('LedasLuzta' + V(['', '2', '33', '4', '5'], i), None, .28, pul=-6, t60=.45)), (0, kus('glass_0' + V('1234', i), None, .2, pul=-8, g=-5)), (.014, kus('item_gem_0' + V('1234', i), None, .2, pul=-5, g=-7)), (.02, svih(i, .2, -6, -9)), (0, kus('thwack-02', None, .08, pul=3, g=-7)), (0, uder(132, 92, .06, -9)))
@Z('led', 'ziv', 4, -17.5, o=.36, p=1, mx=2, ostr=.28, spod=0.16)
def _(i, r): return sloz((0, kus('/ice.wav', .12, .7, pul=-5 - i, t60=.9)), (0, kus('LedasLuzta' + V(['33', '4', '', '5'], i), None, .6, pul=-9, g=-2, t60=.8)), (0, kus('bfh1_glass_breaking_0' + V('1346', i), None, .3, pul=-9, g=-7)), (0, uder(112, 72, .1, -7)))
@Z('krystal', 'ziv', 3, -15, o=.4, p=2, mx=2, ostr=.28, spod=0.18)
def _(i, r): return sloz((0, kus('glass_breaking', None, .9, pul=-5 - i, t60=1.2)), (.01, kus('bfh1_glass_breaking_0' + V('135', i), None, .6, pul=-7, g=-4)), (.03, kus('LedasLuzta33', None, .9, pul=-4, g=-5, t60=1)), (0, uder(98, 62, .13, -4)), (0, kus('coldsnap', None, .1, pul=-6, g=-5)))
@Z('flas', 'flas', 4, -18, o=.18, p=2, mx=2, ostr=.28, spod=0.1)
def _(i, r):
    return sloz((0, kus(V(['glass_bottle_open_0', 'plop_01'], i), None, .12, pul=V([-4, -7], i // 2))), (0, kus('sfx100v2_glass_0' + V('1246', i), None, .14, pul=-7, g=-7)), (.02, kus('swish-' + V(['7', '9', '4', '8'], i), None, .28, pul=-5, g=-3, nab=.06)), (.05, kus('bubble_0' + V('123', i), .05, .25, pul=-3, g=-9)), (0, uder(118, 84, .07, -8)))
@Z('flas2', 'flas', 4, -16, o=.28, p=1, mx=2, ostr=.28, spod=0.18)
def _(i, r):
    return sloz((0, kus('bfh1_glass_breaking_0' + V('1356', i), None, .5, pul=-4, t60=.6)), (.004, kus('bfh1_glass_falling_0' + V('1234', i), None, .5, pul=-5, g=-6, t60=.7)), (0, kus('splash_0' + V('2358', i), None, .4, pul=-4, g=-4)), (.03, kus('steam hisses - Marker #' + V('1234', i), None, .8, pul=-11, g=-8, lp=4200, nab=.03, t60=.9)), (.1, kus('loop_bubbles_02', .2 + .3 * i, .5, pul=-2, g=-11, nab=.06, vyr=0)), (0, uder(105, 70, .1, -6)))
@Z('cibu', 'cibu', 4, -18, o=.14, p=2, mx=2, ostr=.22, spod=0.16)
def _(i, r):
    return sloz((0, kus('plop_0' + V('12', i), None, .1, pul=-6 - i)), (.0, kus('mud_' + V(['05', '12', '03', '20'], i), None, .2, pul=-2, g=-2)), (.03, kus('mud_' + V(['11', '18', '08', '25'], i), None, .2, pul=-1, g=-4)), (.05, kus('mud_' + V(['17', '04', '16', '02'], i), None, .34, pul=-4, g=-6)), (.09, kus('bfh1_rock_falling_0' + V('1283', i), None, .3, pul=-6, g=-13)), (0, uder(112, 72, .1, -6)))

# ================= dopady podle materiálu =================
@Z('d_maso', 'dopady', 5, -20.5, o=.06, p=1, mx=3, ostr=.25, spod=0.22)
def _(i, r): return sloz((0, kus(V(['qubodupImpactMeat02.flac', 'qubodupImpactMeat01.flac', 'impactsplat03', 'impactsplat02', 'impactsplat05'], i), None, .15, pul=-2, t60=.2)), (0, kus('thwack-0' + V('25', i), None, .09, pul=V([0, 4], i), g=-3)), (.008, kus('squish_0' + V(['1_0', '2', '3', '6', '5'], i), None, .12, pul=-3, g=-7)), (0, uder(125, 80, .06, -5)))
@Z('d_kost', 'dopady', 6, -20, o=.08, p=1, mx=3, ostr=.27, spod=0.14)
def _(i, r): return sloz((0, kus('bones_rattle/' + str(i), None, .1, pul=-7)), (0, kus('Deep Break ' + str([1, 4, 6, 8, 9, 10][i]), None, .13, pul=1, g=-2, t60=.18)), (.02, kus('bones_rattle/' + str(9 - i), None, .08, pul=-4, g=-9)), (0, uder(132, 86, .05, -6)))
@Z('d_kov', 'dopady', 5, -19, o=.2, p=1, mx=3, ostr=.28, spod=0.1)
def _(i, r): return sloz((0, kus(V(['metal_hit_03', 'bfh1_metal_hit_02', 'bfh1_metal_hit_04', 'sfx100v2_metal_hit_01', 'bfh1_metal_hit_06'], i), None, .26, pul=-3, t60=.35)), (0, kus('cast iron clangs - Marker #' + str([3, 8, 14, 21, 27][i]), None, .25, pul=-5, g=-8, t60=.35)), (0, uder(140, 92, .05, -6)))
@Z('d_drevo', 'dopady', 4, -20, o=.1, p=1, mx=2, ostr=.26, spod=0.16)
def _(i, r): return sloz((0, kus('bfh1_wood_hit_0' + V('123', i), None, .16, pul=i - 1)), (0, kus('wood_hit_0' + V('1468', i), None, .14, pul=-3, g=-3)), (.01, kus('wood_cracking_0' + V('1234', i), None, .1, pul=-5, g=-9)), (0, uder(118, 82, .06, -7)))
@Z('d_kamen', 'dopady', 5, -21, o=.16, p=0, mx=3, ostr=.28, spod=0.18)
def _(i, r): return sloz((0, kus(V(['qubodupImpactStone.flac', 'rock_break_0', 'bfh1_hit_06', 'bfh1_hit_08', 'item_stone_01'], i), None, .14, pul=1, t60=.18)), (0, kus('bfh1_rock_hit_01', None, .06, pul=-4 + i, g=-4)), (.03, kus('bfh1_rock_falling_0' + V('12348', i), None, .28, pul=-3, g=-10)), (0, uder(120, 78, .05, -6)))
@Z('d_voda', 'dopady', 4, -21, o=.14, p=0, mx=2, ostr=.26, spod=0.2)
def _(i, r): return sloz((0, kus('splash_0' + V('2359', i), None, .3, pul=-4, t60=.5)), (0, kus('splash_10', None, .1, pul=-2 + i, g=-2)), (0, uder(112, 75, .07, -7)))
@Z('krit', 'dopady', 4, -16.5, o=.2, p=2, mx=2, ostr=.28, sat=1.7, spod=0.25)
def _(i, r):
    # kritický zásah: lom kosti, kov a hluboká rána najednou
    return sloz((0, kus('Wet Break ' + V(['10', '9', '5', '2'], i), None, .22, pul=-3, t60=.35)), (0, kus('Deep Break ' + V(['6', '8', '1', '4'], i), None, .16, pul=-2, g=-2)), (0, rana('V_27P', i, .1, pul=-4, g=-4, t60=.1)), (0, kus('sword-knife-clash-' + V(['04', '09', '11', '06'], i), None, .35, pul=-8, g=-12, t60=.5)), (0, uder(98, 56, .13, -2)))
@Z('odskok', 'dopady', 4, -24, o=.2, p=0, mx=2, ostr=.3)
def _(i, r): return sloz((0, kus('metal_hit_0' + V('245', i), None, .07, pul=-4)), (.0, kus('bfh1_rock_hit_01', None, .05, g=-3)), (.01, kus('Crossbow Bolt Passby', V([.95, 1.79, .29, 1.98], i) - .04, .2, pul=2 + i, g=-7, nab=.01)), (0, kus('ding.4', None, .2, pul=-2 + i, g=-14, t60=.25)))
@Z('nabojnice', 'dopady', 6, -29, o=.14, p=0, mx=3, ostr=.45, sat=0)
def _(i, r):
    # mosaz na kameni: dvě až tři cinknutí a dokutálení
    v, t = [], 0
    for k in range(3): v.append((t, kus(V(['keys_07', 'metal_hit_02', 'bfh1_metal_hit_01', 'bfh1_hit_11', 'tools_03', 'bfh1_metal_falling_04'], i + k), None, .1, pul=-3 + 2 * r() + k, g=-5 * k, t60=.12))); t += .07 + .05 * r()
    v.append((t, kus('metal_falling_02', .12 + .05 * i, .16, pul=-4, g=-16))); return sloz(*v)

# ================= přebíjení a mechanika =================
@Z('prazdno', 'prebiti', 4, -25, o=.1, p=2, mx=2, ostr=.34)
def _(i, r): return sloz((0, kus('switch_0' + V('12', i), None, .08, pul=V([1, 2, 4, 5], i))), (0, kus('lock_0' + V('1231', i), None, .07, pul=-4, g=-4)), (.055, kus('sfx100v2_switch_0' + V('12', i), None, .06, pul=2, g=-12)))
@Z('nabito', 'prebiti', 3, -21, o=.12, p=2, mx=1, ostr=.32)
def _(i, r): return sloz((0, kus('gunreload1', 1.26, .22, pul=-3)), (0, kus('assaultriflereload1_0', V([1.05, 1.21, 1.28], i) - .02, .14, pul=-4, g=-4)), (.0, kus('door_open_01', None, .1, pul=-3, g=-5)), (0, uder(140, 100, .05, -10)))
# přebití podle toho, čím zbraň střílí: jméno je n_ a druh
@Z('n_hlaven', 'prebiti', 3, -20.5, o=.12, p=2, mx=1, ostr=.32)
def _(i, r): return sloz((0, kus('shotguncock_0', .04, .4, pul=-3)), (.02, kus('Rack', .62, .34, pul=-5, g=-5)), (0, uder(132, 98, .05, -11)), (.17, uder(120, 88, .05, -11)))
@Z('n_bubinek', 'prebiti', 3, -21, o=.12, p=2, mx=1, ostr=.32)
def _(i, r):
    v = [(k * .034, kus('lock_0' + V('123', i + k), None, .05, pul=-3 + k * .5, g=-9 + k)) for k in range(5)]; return sloz(*v, (.2, kus('gunreload1', 1.26, .18, pul=-2)), (.2, uder(145, 105, .05, -10)))
@Z('n_tetiva', 'prebiti', 3, -22, o=.1, p=2, mx=1, ostr=.3)
def _(i, r): return sloz((0, kus('Crossbow Set Nut Against Sear', [.2, .94, 1.94][i] - .03, .2, pul=-4)), (.0, kus('arrow-grab-from-quiver-0' + V('267', i), None, .2, pul=-3, g=-6)), (.16, kus('Crossbow Place Bolt', [.4, 1.51, 2.4][i] - .02, .14, pul=-3, g=-3)), (.16, uder(135, 100, .05, -11)))
@Z('n_kov', 'prebiti', 3, -21, o=.14, p=2, mx=1, ostr=.3)
def _(i, r): return sloz((0, kus('metal_close_01', None, .28, pul=-4 - i)), (.01, kus('chain_0' + V('123', i), None, .2, pul=-8, g=-10, lp=6000)), (.05, kus('lock_0' + V('123', i), None, .08, pul=-5, g=-4)), (0, uder(125, 92, .06, -11)))
@Z('n_sklo', 'prebiti', 3, -23, o=.16, p=2, mx=1, ostr=.3)
def _(i, r): return sloz((0, kus('sfx100v2_glass_0' + V('356', i), None, .22, pul=-6)), (.1, kus('glass_bottle_open_0', None, .1, pul=-5, g=-4)), (.1, uder(150, 110, .04, -12)))
@Z('n_papir', 'prebiti', 3, -22, o=.1, p=2, mx=1, ostr=.28)
def _(i, r): return sloz((0, kus('book_flip.' + str([9, 3, 1][i]), None, .3, pul=-4, nab=.01)), (.16, kus('wooden_0' + V('123', i), None, .1, pul=-4, g=-4)))
@Z('n_kost', 'prebiti', 3, -21.5, o=.14, p=2, mx=1, ostr=.28)
def _(i, r): return sloz((0, kus('bones-2.ogg', [.07, .31, .54][i], .22, pul=-4)), (.15, kus('Deep Break ' + str([9, 1, 6][i]), None, .1, pul=2, g=-3)), (.15, kus('bones_rattle/' + str(i * 2), None, .07, pul=-6, g=-4)))
@Z('vymena', 'prebiti', 4, -23, o=.1, p=2, mx=1, ostr=.3)
def _(i, r): return sloz((0, kus('knife-unsheathe-0' + V('234', i), None, .18, pul=-8, g=-4, nab=.01)), (0, kus('quiver-leather-squeeze-0' + V('2579', i), None, .18, pul=-5, nab=.01)), (.12, kus('lock_0' + V('123', i), None, .07, pul=-3, g=-3)))

# ================= velké rány =================
@Z('vybuch', 'velke', 5, -12, o=.4, p=3, mx=3, oc=-9, d_=4, ostr=.14, sat=2.1, spod=0.42)
def _(i, r):
    return sloz((0, kus(V(['cannon_fire_1', 'cannon_hit_cannon_1', 'cannon_hit_ship_short', 'cannon_fire_1', 'cannon_hit_wall_no_splash'], i), None, .8, pul=V([2, 3, 4, 0, -3], i), t60=1)), (0, rana(V(['W_29P', 'M_21P', 'B_24P'], i), i, .5, pul=-9, g=-2, t60=.6)), (0, uder(74, 36, .32, 0)),
        (.03, kus('bfh1_rock_falling_0' + V('12389', i), None, .5, pul=-5, g=-15)), (.05, kus('/fire.wav', 6 + 3 * i, .5, pul=5, g=-10, nab=.05, t60=.8, vyr=0)))
@Z('delo', 'velke', 4, -11, o=.5, p=4, mx=2, oc=-6, d_=6, ostr=.12, sat=2.3, spod=0.42)
def _(i, r):
    return sloz((0, kus('cannon_fire_1', None, 1.1, pul=-2 + i, t60=1.3)), (0, rana(V(['M_21P', 'W_29P', 'N_30P', 'B_24P'], i), i, .6, pul=-7, g=-1, t60=.7)), (0, uder(70, 32, .42, 0)), (.0, kus('cannon_hit_cannon_1', None, .8, pul=-3, g=-5, t60=.9)))
@Z('vyst', 'velke', 5, -20, o=.16, p=1, mx=3, oc=-22, ostr=.24, spod=0.2)
def _(i, r):
    # střela nepřítele: dušený výstřel z dálky a svist, nesmí se plést s hrdinovou palbou
    return sloz((0, rana(V(['E_25P', 'T_27P', 'I_22P', 'K_22P', 'T_27P'], i), i, .16, pul=-6, lp=1500, t60=.2)), (0, kus('thwack-02', None, .1, pul=-2, g=-5)), (.02, kus('swish-' + V(['7', '9', '3', '8', '4'], i), None, .18, pul=-3, g=-6, nab=.03)), (0, uder(105, 72, .08, -6)))
@Z('ocasV', 'velke', 3, -21, o=.3, p=1, mx=2, sat=1, ostr=.2)
def _(i, r):
    # doznění venku: ozvěna výstřelu ze vzdáleného mikrofonu bez náběhu
    z, t = [('M_26P', 1.14), ('N_26P', 4.58), ('W_24P', .76)][i]; x = nacti(z)[int((t + .07) * SR):int((t + 1.35) * SR)]; x = komp(norm(filt(lad(x, -3), hp=90, lp=1900)), -26, 5); return okraj(dozni(x, 1.5), .03, .4)
@Z('ocasK', 'velke', 3, -21, o=.5, p=1, mx=2, sat=1, ostr=.15)
def _(i, r):
    # doznění v podzemí: táž rána roznesená po klenbě (husté tmavé odrazy)
    g = np.random.default_rng(40 + i); n = int(1.3 * SR); ir = g.normal(size=n) * 10 ** (-3 * np.arange(n) / SR / 1.25); ir = filt(ir, hp=90, lp=1300)
    z, t = [('V_27P', .81), ('N_30P', 4.96), ('M_21P', 5.02)][i]; x = rana(z, [0, 1, 1][i], .25, pul=-5); y = S_conv(x, ir)[:n]; return okraj(y, .02, .5)
def S_conv(a, b):
    from scipy.signal import fftconvolve
    return fftconvolve(a, b)

# ================= nabitý a sekundární útok =================
@Z('nabitoS', 'sek', 2, -18.5, o=.4, p=3, mx=1, t=1, ostr=.26, spod=0.16)
def _(i, r):
    # útok je připravený: kov se rozezní, zbraň zaklapne
    return sloz((0, kus('bell_ding4', None, .9, pul=5.95, g=-3, t60=1)), (0, kus('ding.2', None, .8, pul=-3.42, g=-7, t60=.9)), (0, kus('metal_close_01', None, .2, pul=-3, g=-4)), (0, uder(110, 82, .12, -7)), (.05, kus('ignition', .4, .4, pul=-3, g=-12, lp=3500, nab=.06)))
@Z('special', 'sek', 3, -14, o=.4, p=4, mx=1, d_=4, ostr=.2, sat=1.8, spod=0.36)
def _(i, r):
    return sloz((0, svih(i, .2, -14, -3)), (.06, kus('cannon_fire_1', None, .6, pul=4 - i, lp=1500, t60=.7)), (.06, uder(84, 42, .28, 0)), (.06, kus('metal_slam_01', None, .3, pul=-2, g=-5)), (.07, kus('ignition', .2, .5, pul=-7, g=-7, lp=3000, nab=.02)))
# ================= zbraně nablízko: švih, závěr řady (_t) a dopad do těla (_z); materiál zásahu přidává hra (d_maso, d_kost…) =================
@Z('mec', 'mec', 5, -17, o=.18, p=2, mx=2, ostr=.27, spod=.16)
def _(i, r): return sloz((0, svih(i, .24, -11, 0)), (.012, svih(i + 2, .22, -19, -2, lp=2100)), (.03, kus('blade_0' + V('123', i), None, .22, pul=-7, g=-17, nab=.02)), (.03, uder(98, 66, .1, -12, nab=.012)))
@Z('mec_b', 'mec', 4, -17, o=.18, p=2, mx=2, ostr=.29, spod=.1)
def _(i, r): return sloz((0, svih(i + 2, .2, -7, 0)), (.02, svih(i, .22, -14, -3, lp=3000)), (.045, kus('swish-' + V(['6', '2', '9', '4'], i), None, .16, pul=-7, g=-6, nab=.02)), (.05, kus('sword-knife-clash-' + V(['05', '11', '09', '05'], i), None, .2, pul=-6 - i, g=-19, nab=.03, t60=.4)), (.04, uder(112, 78, .08, -14, nab=.012)))
@Z('mec_y', 'mec', 4, -14.5, o=.2, p=3, mx=1, ostr=.22, spod=.3, d_=2)
def _(i, r): return sloz((0, kus('Deep Break ' + V(['6', '1', '9', '8'], i), None, .3, pul=-7, g=0)), (0, kus('Wet Break ' + V(['4', '10', '2', '5'], i), None, .28, pul=-8, g=-2)), (.006, kus('blade_0' + V('132', i), None, .16, pul=-13, g=-6)), (.02, kus('bones_rattle/' + str(i), None, .14, pul=-6, g=-9)), (0, uder(92, 44, .2, 0, k=2.8)))
@Z('mec_t', 'mec', 3, -14.5, o=.28, p=3, mx=1, ostr=.24, spod=.22, d_=2)
def _(i, r): return sloz((0, svih(i + 1, .42, -17, 0)), (.05, svih(i, .34, -10, -2)), (.09, svih(i + 3, .3, -23, -1, lp=1600)), (.11, kus('sword-knife-clash-' + V(['09', '05', '11'], i), None, .5, pul=-13, g=-15, nab=.03, t60=.9)), (.1, uder(84, 50, .22, -6, nab=.02)))
@Z('mec_z', 'mec', 5, -19, o=.1, p=2, mx=2, ostr=.25, spod=.2)
def _(i, r): return sloz((0, kus('Wet Break ' + V(['10', '2', '4', '9', '5'], i), None, .2, pul=-4, g=-2)), (0, kus('blade_0' + V('312', i), None, .1, pul=-9, g=-9)), (.004, kus('Deep Break ' + V(['1', '6', '8', '9', '10'], i), None, .14, pul=-3, g=-7)), (0, uder(108, 64, .09, -5)))
@Z('srpy', 'srpy', 6, -20.5, o=.12, p=2, mx=3, ostr=.3, spod=.07)
def _(i, r): return sloz((0, svih(i, .13, -4 + i % 3, 0)), (.006, kus('swish-' + V(['4', '9', '1', '2', '6', '7'], i), None, .14, pul=-2, g=-5, nab=.01)), (.01, svih(i + 2, .12, -12, -7, lp=2600)))
@Z('srpy_t', 'srpy', 3, -17, o=.2, p=3, mx=1, ostr=.28, spod=.14)
def _(i, r): return sloz((0, svih(i, .16, -5, 0)), (.05, svih(i + 2, .18, -7, 0)), (.075, kus('sword-thermos-scrape-04', .06 + .05 * i, .22, pul=-2, g=-14, nab=.02)), (.06, uder(104, 70, .1, -10, nab=.01)))
@Z('srpy_z', 'srpy', 5, -21, o=.08, p=2, mx=2, ostr=.28, spod=.12)
def _(i, r): return sloz((0, kus('Wet Break ' + V(['5', '9', '4', '2', '10'], i), None, .12, pul=1, g=-2)), (0, kus('blade_0' + V('123', i), None, .07, pul=-3, g=-8)), (0, uder(126, 80, .06, -8)))
@Z('palc', 'palc', 4, -17.5, o=.2, p=2, mx=2, ostr=.2, spod=.24)
def _(i, r): return sloz((0, svih(i, .34, -21, 0, lp=2000)), (.03, svih(i + 1, .3, -16, -4)), (.02, kus('wood_0' + V('235', i), None, .14, pul=-7, g=-12)), (.05, uder(80, 56, .16, -7, nab=.02)))
@Z('palc_t', 'palc', 3, -18.5, o=.2, p=2, mx=1, ostr=.18, spod=.24)
def _(i, r): return sloz((0, svih(i + 1, .22, -19, 0, lp=1800)), (.0, svih(i, .2, -24, -2, lp=1200)), (.02, uder(76, 54, .12, -8, nab=.02)))
@Z('palc_n', 'palc', 3, -26, o=.1, p=1, mx=1, ostr=.2, spod=.12)
def _(i, r): return sloz((0, kus('wood_cracking_03', None, .26, pul=-9 - i, g=-3, nab=.05)), (.05, kus('bfh1_rock_falling_02', .05 + .12 * i, .34, pul=-5, g=-5, nab=.06, lp=2600)))
@Z('palc_p', 'palc', 2, -22, o=.2, p=3, mx=1, ostr=.2, spod=.2)
def _(i, r): return sloz((0, kus('metal_slam_01', None, .22, pul=-11 - i, g=-4, lp=2400)), (0, kus('wood_slam_03', None, .2, pul=-8, g=-2)), (0, uder(92, 70, .14, -4)))
@Z('palc_d', 'palc', 4, -12, o=.5, p=3, mx=2, ostr=.18, spod=.34, sat=1.9, d_=3)
def _(i, r): return sloz((0, kus('cannon_hit_wall_no_splash', None, .55, pul=-4 - i % 3, g=0)), (0, kus('wood_slam_0' + V('23', i), None, .3, pul=-10, g=-4)), (.01, kus('bfh1_rock_falling_02', .05 + .1 * i, .7, pul=-3 - i % 2, g=-4)), (0, uder(78, 36, .42, 1, k=3)), (.03, kus('mud_' + V(['03', '18', '19'], i), None, .3, pul=-7, g=-8)),
        # dlouhé doznění: sesouvající se kamení a hluboké dunění
        (.1, kus('bfh1_rock_falling_0' + V('1348', i), None, 1.1, pul=-8, g=-9, nab=.05, t60=1.3)), (.24, kus('bfh1_rock_falling_0' + V('8413', i), None, .9, pul=-4, g=-14, nab=.04, t60=1.1)), (.06, uder(52, 34, 1.1, -9, k=2.4, nab=.05)))
@Z('palc_k', 'palc', 3, -14.5, o=.3, p=3, mx=1, ostr=.24, spod=.2, d_=2)
def _(i, r): return sloz((0, kus('metal_slam_01', None, .4, pul=-5 - i, g=0)), (.005, kus('metal_0' + V('77', i), None, .4, pul=-9 + i, g=-5)), (.02, kus('Deep Break ' + V(['6', '9', '1'], i), None, .25, pul=-6, g=-3)), (0, uder(88, 48, .2, -3)))
@Z('palc_z', 'palc', 5, -17, o=.14, p=2, mx=2, ostr=.18, spod=.3)
def _(i, r): return sloz((0, kus('Deep Break ' + V(['1', '6', '8', '9', '10'], i), None, .22, pul=-8, g=0)), (0, kus('Wet Break ' + V(['2', '4', '10', '5', '9'], i), None, .2, pul=-10, g=-4)), (0, uder(90, 46, .18, 0, k=2.8)))
def sek(jm, L=-14.5, soub=None, **k): return Z('s_' + jm, soub or jm, 1, L, o=.4, p=4, mx=1, d_=4, ostr=k.pop('ostr', .22), spod=.36, sat=1.8, **k)
@sek('brok')
def _(i, r): return sloz((0, kus('Rack', .62, .4, pul=-6)), (.02, kus('shotguncock_0', .04, .4, pul=-6, g=-1)), (.1, uder(78, 40, .3, 1)), (.1, rana('H_21P', 0, .6, pul=-9, t60=.7)), (.1, kus('cannon_fire_1', None, .7, pul=1, g=-3, t60=.8)))
@sek('revo')
def _(i, r):
    v = [(k * .03, kus('lock_0' + '123'[k % 3], None, .05, pul=-5 + k * .8, g=-9 + k)) for k in range(7)]; return sloz(*v, (.2, kus('gunreload1', 1.26, .3, pul=-6, g=-1)), (.2, uder(95, 58, .2, 0)), (.2, kus('ding.1', None, .6, pul=-9, g=-9, t60=.7)), (.0, svih(1, .3, -12, -8)))
@sek('samo')
def _(i, r): return sloz((0, kus('tools_04', .3, .3, pul=-4)), (.12, kus('metal_slam_01', None, .3, pul=-1)), (.12, uder(92, 55, .2, -1)), (.2, kus('winch - Marker #5', .37, .5, pul=3, g=-5)))
@sek('kuse')
def _(i, r): return sloz((0, kus('winch - Marker #7', .19, .2, pul=2, g=-6)), *[(.1 + k * .022, kus('Crossbow Shoot', [.34, .85, 1.43][k] - .03, .3, pul=-6 - k, g=-k)) for k in range(3)], (.1, uder(88, 56, .2, -1)), (.1, kus('wood_slam_03', None, .3, pul=-3, g=-3)), (.14, kus('Crossbow Bolt Pass', .5, .5, pul=-4, g=-6, nab=.05)))
@sek('kadi')
def _(i, r): return sloz((0, kus('chain_03', None, .5, pul=-9, g=-7, lp=6000)), (.05, kus('flame_0', None, .5, pul=-2)), (.05, kus('ignition', .2, .8, pul=-9, g=-2, lp=2800, t60=1)), (.05, uder(80, 44, .32, -1)), (.05, kus('gong_02', None, .8, pul=-7, g=-7, t60=1)))
@sek('puska')
def _(i, r): return sloz((0, kus('door_open_01', None, .12, pul=-6, g=-5)), (.02, kus('Deep Break 3', .1, .5, pul=-5, g=-3)), (.1, uder(70, 34, .4, 1)), (.1, kus('bones-2.ogg', .07, .7, pul=-7, g=-4)), (.1, kus('cannon_fire_1', None, .8, pul=-3, g=-2, t60=.9)))
@sek('svice')
def _(i, r): return sloz((0, kus('ignition', .2, .9, pul=-8, lp=3400, t60=1.1)), (.02, kus('flame_0', None, .6, pul=-4, g=-1)), (.06, kus('spell_fire_03', .1, 1, pul=-8, g=-4, nab=.05, t60=1.2)), (0, uder(82, 46, .3, -2)))
@sek('hromn')
def _(i, r): return sloz((0, jiskra(1, r)), (.06, jiskra(2, r)), (.1, kus('rain-thunder', 22.5, 1.1, pul=3, g=1, t60=1.2, lp=2400)), (0, rana('M_21P', 2, .3, pul=2, hp=300, g=-4, t60=.3)), (.02, uder(76, 40, .34, -1)))
@sek('zebro')
def _(i, r):
    v = [(.05 * k, kus('Deep Break ' + str([1, 9, 6, 8, 10][k]), None, .2, pul=-2 + k, g=-1 - k)) for k in range(5)]; return sloz(*v, (0, kus('bones-2.ogg', .07, .9, pul=-3, g=-3)), (0, uder(90, 54, .22, -2)), (.05, kus('swish-7', None, .5, pul=-12, g=-7)))
@sek('roj', L=-16)
def _(i, r): return sloz((0, kus('distressedMosquito', .1, 1., pul=-19, sat=3, nab=.1, vyr=0)), (0, kus('distressedMosquito', .4, 1., pul=-15, sat=3, g=-4, nab=.15, vyr=0)), (.03, kus('insect0', None, .9, pul=-24, g=-3, nab=.05)), (0, kus('wood_slam_02', None, .2, pul=-5, g=-3)), (0, uder(95, 65, .16, -3)))
@sek('pila')
def _(i, r): return sloz((0, kus('sword-thermos-scrape-04', .06, .7, pul=-10, g=-3)), (0, kus('/saw', .1, .6, pul=2, sat=3, g=-1)), (0, kus('metal_sheet_06', None, .6, pul=-7, g=-2)), (0, uder(92, 58, .2, -2)), (.1, kus('saw_-_starninjas_0', 1.0, .6, pul=5, g=-5)))
@sek('pist', t=1)
def _(i, r):
    d = 1.25; y = sloz(*[(.01 * k, pistala(1.2 + .3 * k, p, d, g)) for k, (p, g) in enumerate([(-24, 0), (-12, 0), (-5, -1), (0, -1), (3, -2), (7, -3), (12, -4)])]); return sloz((0, dozni(norm(y), 1.6, .5)), (0, uder(88, 58, .3, -5)), (0, kus('sfx100v2_air_01', .02, .6, pul=-9, g=-7, lp=3000)))
@sek('lebk')
def _(i, r): return sloz((0, kus('undead-3', .4, 1, pul=-9, sat=3, nab=.06, vyr=0)), (.05, kus('undead-2', .3, .9, pul=-14, sat=2, g=-2, nab=.06, vyr=0)), (0, kus('Deep Break 2', .07, .6, pul=-5, g=-2)), (.05, uder(78, 44, .32, -1)), (0, kus('bones_rattle/5', None, .1, pul=-10, g=-2)))
@sek('slzy', ostr=.26)
def _(i, r): return sloz((0, kus('LedasLuzta33', None, 1, pul=-9, t60=1.3)), (.02, kus('coldsnap', None, .8, pul=-8, g=-2, t60=.9)), (0, kus('/ice.wav', .12, .8, pul=-10, g=-2)), (0, uder(86, 50, .26, -2)), (.02, svih(2, .5, -14, -6)))
@sek('dvoj')
def _(i, r): return sloz(*[(k * .045, rana(z, 0, .25, pul=p, g=-k, t60=.3)) for k, (z, p) in enumerate([('F_47P', -4), ('X_39P', -6), ('V_27P', -8), ('A_42P', -10)])], (0, uder(95, 55, .2, -1)), (.1, kus('ghostbreath', 1.3, .8, pul=-4, g=-8, nab=.1, vyr=0)))
@sek('harp')
def _(i, r): return sloz((0, kus('metal_slam_01', None, .4, pul=-4)), (0, kus('chain_03', None, .8, pul=-10, g=-3, lp=6000)), (.05, kus('winch - Marker #6', .12, .7, pul=-2, g=-3)), (0, kus('splash_04', .15, .7, pul=-3, g=-4)), (0, uder(82, 46, .3, 0)))
@sek('flas')
def _(i, r): return sloz((0, kus('glass_breaking', None, .8, pul=-7, t60=1)), (.01, kus('splash_08', None, .6, pul=-7, g=-1)), (.04, kus('steam hisses - Marker #2', None, 1.1, pul=-13, g=-3, lp=3600, nab=.04)), (.1, kus('loop_bubbles_02', .2, .9, pul=-5, g=-5, nab=.08, vyr=0)), (0, uder(88, 54, .22, -2)))
@sek('kosa')
def _(i, r): return sloz((0, svih(3, .6, -19, 0)), (.05, svih(1, .5, -13, -2)), (.1, kus('sword-knife-clash-09', None, .8, pul=-12, g=-9, t60=1.1)), (.12, kus('Wet Break 4', .05, .4, pul=-5, g=-4)), (.1, uder(78, 46, .3, -1, nab=.01)))
@sek('hreb')
def _(i, r): return sloz((0, kus('hammer-on-anvil/forger_0', .07, .6, pul=-10, g=-4)), (0, kus('wood_hammer_02', None, .3, pul=-6)), (0, kus('cannon_hit_wall_no_splash', None, .6, pul=-1, g=-2)), (0, uder(80, 42, .32, 0)), (.03, kus('steam hisses - Marker #3', None, .6, pul=-12, g=-8, lp=4000)))
@sek('cep')
def _(i, r): return sloz((0, kus('chain_03', None, .8, pul=-8, g=-5, lp=6500)), (0, kus('swish-5', None, .7, pul=-18, nab=.1)), (.1, svih(0, .6, -19, -2)), (.12, kus('gong_02', None, .8, pul=-9, g=-4, t60=1)), (.1, uder(76, 50, .32, -2, nab=.02)))
@sek('zvek', t=1)
def _(i, r): return sloz((0, kus('bell_ding4', None, 1.5, pul=-6, t60=2)), (0, kus('bell_ding2', None, 1.2, pul=-7.07, g=-2, t60=1.8)), (0, kus('gong_02', None, 1, pul=-5, g=-2, t60=1.4)), (0, uder(73, 55, .35, -1)), (0, kus('hammer_04', None, .08, pul=-8, g=-5)))
@sek('mozd')
def _(i, r): return sloz((0, kus('metal_07', None, .6, pul=-7)), (.08, kus('cannon_fire_1', None, 1, pul=0, t60=1.1)), (.08, uder(72, 36, .4, 0)), (.08, rana('K_22P', 0, .5, pul=-11, g=-2, t60=.6)))
@sek('luk')
def _(i, r): return sloz((0, kus('English Longbow Draw', 2.42, .25, pul=-4, g=-5)), *[(.14 + k * .02, kus('English Longbow Shoot', [.47, .8, 1.28, 2.11][k] - .03, .4, pul=-7 - k, g=-k)) for k in range(4)], (.14, kus('spring_05', None, .5, pul=0)), (.16, kus('Scythian Recurve Heavy Arrow Pass', .7, .7, pul=-4, g=-4, nab=.06)), (.14, uder(85, 55, .24, -2)))
@sek('lucr', t=1)
def _(i, r): return sloz((0, kus('ignition', .2, .9, pul=-6, lp=3600, g=-1)), (0, kus('ding.1', None, 1.1, pul=-15.15, g=-2, t60=1.6)), (0, kus('sfx100v2_glass_02', None, .3, pul=-9, g=-7)), (0, uder(84, 56, .26, -3)), (.05, kus('compressed_gas_leak_0', .3, .9, pul=-7, g=-8, lp=3000, nab=.08, vyr=0)))
@sek('flin', t=1)
def _(i, r): return sloz(*[(.012 * k, struna(p, 1.1, 1.4 + .5 * k, g)) for k, (p, g) in enumerate([(-12, -2), (-5, -3), (0, -1), (3, -2), (12, 0), (7, -2)])], (0, kus('winch - Marker #7', .04, .5, pul=0, g=-6)), (0, uder(84, 60, .25, -3)))
@sek('cibu')
def _(i, r): return sloz((0, kus('mud_03', None, .5, pul=-5)), (.05, kus('mud_18', None, .4, pul=-4)), (.08, kus('mud_19', None, .5, pul=-7, g=-2)), (.02, kus('plop_02', None, .2, pul=-12, g=-1)), (0, uder(86, 50, .26, -1)), (.1, kus('bfh1_rock_falling_02', None, .5, pul=-6, g=-7)))
@sek('mec')
def _(i, r): return sloz((0, svih(1, .5, -18, 0)), (.03, kus('cannon_hit_wall_no_splash', None, .6, pul=-3, g=-3)), (.03, kus('sword-knife-clash-09', None, 1.1, pul=-15, g=-6, t60=1.5)), (.03, kus('metal_sheet_06', None, .7, pul=-12, g=-7)), (.03, uder(80, 40, .36, 1, k=3)), (.05, kus('Wet Break 4', .05, .4, pul=-7, g=-4)))
@sek('palc')
def _(i, r): return sloz(*[(.1 + .11 * k, kus('cannon_hit_wall_no_splash', None, .5, pul=-3 - 2 * k, g=-1.5 * k)) for k in range(3)], (.1, kus('bfh1_rock_falling_02', .05, 1.1, pul=-5, g=-3)), (0, svih(1, .3, -22, -3, lp=1600)), (.1, uder(74, 34, .5, 1, k=3)))
@sek('srpy')
def _(i, r): return sloz(*[(.075 * k, svih(k, .2, -8 + k, -1.2 * k)) for k in range(6)], (0, kus('sword-thermos-scrape-04', .06, .6, pul=-6, g=-9, nab=.05)), (0, uder(96, 62, .22, -5)))
@sek('sekr')
def _(i, r):
    v = [(.06 * k, svih(k, .3, -10 - 2 * k, -k)) for k in range(4)]; return sloz(*v, (0, kus('blade_03', None, .3, pul=-9, g=-6)), (.05, kus('wood_slam_03', None, .3, pul=-4, g=-4)), (.05, uder(88, 56, .2, -2)), (.1, kus('sword-knife-clash-11', None, .6, pul=-11, g=-11, t60=.8)))
@sek('bic')
def _(i, r): return sloz((0, kus('swish-7', None, .35, pul=-11, nab=.1)), (.1, rana('R_35P', 0, .3, pul=-4, t60=.3)), (.1, kus('wood_cracking_03', None, .15, pul=-8, g=-2)), (.1, uder(95, 52, .24, 0)), (.1, kus('bell_ding4', None, .9, pul=-3, g=-10, t60=1.1)))
@sek('zalm')
def _(i, r):
    v = [(.045 * k, kus('book_flip.' + str([4, 6, 8, 5, 7, 10, 2, 3][k]), None, .4, pul=-6 - k % 3, g=-k * .6)) for k in range(8)]; return sloz(*v, (.0, kus('wooden_02', None, .2, pul=-8, g=-1)), (0, uder(88, 58, .2, -2)), (.05, kus('sfx100v2_air_01', .05, .7, pul=-9, g=-5, lp=2600, nab=.1)))
@sek('ladi', t=1)
def _(i, r): return sloz((0, kus('ding.2', None, 1.6, pul=-15.42, t60=2.2)), (0, kus('ding.3', None, 1.6, pul=-15.55, g=-3, t60=2)), (0, kus('gong_01', None, 1, pul=-6, g=-6, t60=1.2)), (0, uder(98, 73, .25, -2)), (0, kus('metal_hit_04', None, .08, pul=-8, g=-6)))
