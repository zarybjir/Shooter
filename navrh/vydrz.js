// Výdrž: úskok, máchnutí lopatou a sekundární útok berou z jedné zásoby vždy, i mimo souboj. Střelba je zadarmo. Bez akce se po chvíli vrací, mimo souboj rychleji.
// Akci dovolí i poslední zbytek, ale kdo se vyčerpá do dna, musí počkat, než se zásoba z třetiny doplní.
// Povolání se slevou má u své akce i kratší pauzu před doplňováním. Část vrací dobrá hra: odražený útok, úskok na poslední chvíli a pohřbení mrtvého. Ukazují ji rozhrani.js a obraz.js.
import{min,max,floor,TEMPO}from'./pomoc.js';import{ruch}from'./zvuk.js';
export const CENA={uskok:28,lopata:18,spec:34},VRAT={odraz:22,strela:10,uskok:26,pohreb:20,jama:8,zasah:4};
const LEV={kopac:['lopata',.3],posel:['uskok',.75],zvonik:['spec',.6]},ZPET=30,KLID=62,PAUZA=.8;
export function vydrz(C){
const plna=()=>100+26*((C.smax()||1)-2),cena=k=>{const l=LEV[C.G.rem];return CENA[k]*(l&&l[0]==k?l[1]:1)*(k=='uskok'&&C.G.volnyU||k=='lopata'&&C.G.volnaL?0:k=='lopata'&&C.G.zakV=='zada'?3:1)*(C.G.um.h_dech?.8:1)*(k=='uskok'&&C.G.um.kl_duch?1.5:1)*(C.U.cenaV?.(k)??1)};
// h.sn = na kolik úskoků teď zásoba stačí
const pocet=h=>{h.sn=!C.smax()||h.zad||h.vyd<=0?0:max(1,floor(h.vyd/cena('uskok')))};
return{plna,cena,
smi(k){const G=C.G,h=G.h;if(G.up.plice)return h.hp>1;if(G.dvur||!h.zad&&h.vyd>0)return true;if(!(h.odmT>G.t)){h.odmT=G.t+.5;if(!C.sim){ruch('prazdno');C.ui.unaven?.()}}return false},
utrat(k){const G=C.G,h=G.h;if(G.dvur)return;if(G.up.plice&&!G.boj)return;if(G.up.plice){h.hp=max(1,h.hp-1);C.Q.ztrata(1);C.ui.zdravi(G);return}const c=cena(k);h.vyd-=c;if(c)h.vyP=max(h.vyP||0,PAUZA*c/CENA[k]);if(h.vyd<=0){h.vyd=0;h.zad=1;h.vyP=PAUZA+.4;if(!C.sim)C.ui.unaven?.()}pocet(h)},
vrat(n){const h=C.G.h;h.vyd=min(plna(),(h.vyd||0)+n);if(h.zad&&h.vyd>=plna()*.33)h.zad=0;pocet(h)},
krok(dt){const G=C.G,h=G.h,m=plna();if(h.vyd==null)h.vyd=m;if(h.vyd>m)h.vyd=m;h.vyP=(h.vyP||0)-dt;
 if(h.vyP<=0&&h.vyd<m)h.vyd=min(m,h.vyd+(G.boj?ZPET:KLID)*(h.pevne?TEMPO.postoj.vydrz:1)*G.mn.usk*(G.um.kl_beh?2:1)*dt);
 if(h.zad&&h.vyd>=m*.33)h.zad=0;pocet(h)}}}
