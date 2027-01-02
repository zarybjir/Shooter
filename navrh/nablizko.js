// Zbraně nablízko (mec, palc, srpy): údery za sebou, vyrovnávací paměť stisku, výpad k cíli, nápřah palice, série, odražení a krvácení. Jen pravidla, obraz je v nablizkoObraz.js.
// Místo zásobníku mají úderovou řadu: w.rn je, kolik ran zbývá do závěru (poslední je těžká), w.nab ji jen zrcadlí pro relikvie a schopnosti. Kdo by náboj vrátil nebo přebil, přidá místo toho sérii.
// Série h.ryt (0 až RYT) patří hrdinovi, ne zbrani: roste zásahy, po chvíli bez zásahu a po zranění klesá. Ostatní ji čtou a plní přes C.nab.serie.
// Každý úder jde přes C.salva, takže duše, spojení, duchové a relikvie platí stejně jako u střelby. Co je u střely střela navíc, je tady letící sek (typ rez).
import{sin,cos,atan2,hypot,PI,min,max,R,D,uh,abs,RUKA,TEMPO}from'./pomoc.js';import{ruch}from'./zvuk.js';import{ZB}from'./zbrane.js';
export const RYT=10;
// Jeden úder: od = kdy čepel dojede k cíli, ak = jak dlouho seká, dal = odkdy smí začít další, kon = konec pohybu (s). sir = polovina oblouku (rad), dd = dosah navíc, d = násobek rány, k = odhoz,
// lun = nejdelší výpad k cíli, poi = kolik přidá k zakolísání, q = strana švihu (1 zprava doleva). kl = klip a jestli zrcadlově.
const rana=(kl,zr,q,od,ak,dal,kon,sir,dd,d,k,lun,poi,o={})=>({kl,zr,q,od,ak,dal,kon,sir,dd,d,k,lun,poi,...o});
export const TAHY={
mec:{rada:[rana('sekN',0,1,.08,.07,.24,.48,1.2,0,1,4,1.7,.12,{sm:.95,sk:.25}),rana('sekB',0,-1,.08,.07,.25,.48,1.25,0,1.1,5,1.7,.14,{sm:-.95,sk:-.3,zv:'_b'})],/* první zprava, druhá zleva, třetí shora dolů; sm = kam se nepřítel zlomí proti směru úderu, sk = sklon řezu na těle */zaver:rana('sekA',0,1,.16,.09,.5,.72,1.15,.55,2.5,13,2.3,.4,{tez:1,sm:0,sk:1.45}),skok:rana('vyp',0,1,.1,.09,.34,.56,.7,1,1.5,7,3.2,.2)},
srpy:{rada:[rana('sekN',0,1,.05,.055,.15,.34,1.15,0,1,2,2.6,.05),rana('sekN',1,-1,.05,.055,.15,.34,1.15,0,1,2,2.6,.05)],zaver:rana('hak',0,1,.08,.08,.31,.5,1.5,.35,2.3,8,2.8,.24,{tez:1,obe:1}),skok:rana('vyp',0,1,.09,.08,.26,.46,1.25,.3,2.1,3,3.8,.2,{zad:1,obe:1})},
// palice: krátký stisk je rozmach do strany, držení nápřah nad hlavu a dopad do země
palc:{rada:[rana('kos',0,-1,.13,.1,.46,.72,1.35,.1,.62,9,1.1,.2),rana('kos',1,1,.13,.1,.46,.72,1.35,.1,.62,9,1.1,.2)],zaver:rana('sekA',0,1,.11,.06,.5,.8,1.35,.2,1,16,1.5,.5,{tez:1,zem:1})}};
const PAM=.26,TUK=.2;/* jak dlouho si stisk počká; do kdy je držení palice jen ťuknutí */
export const nabl=w=>!!w&&!!ZB[w.id]?.mel;
export function nablizko(C){
const ziva=e=>!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&!e.jam,um=k=>C.G.um?.[k]||0,je=()=>nabl(C.zb());
let ted=null;// úder, který právě volá C.salva
// rychlost úderů: tempo zbraně (duše, vlastnosti, stupně) a hrdiny
const rych=w=>ZB[w.id].kad/w.s.kad/C.rychl(C.G.h)*(1+.02*(C.G.h.ryt||0));
const pridej=n=>{const h=C.G.h,b=h.ryt||0;h.ryt=max(0,min(RYT,b+n));if(n>0)h.rytT=C.G.t+2.6*(C.zb().s.sp?.bludny?1.4:1);if(h.ryt>=RYT&&b<RYT){ruch(C.G.rem=='kopac'?'kp_plny':'nabitoS');C.chvej?.(.2,.5,70)}};
// společný stav pro povolání a schopnosti: n = 0 až max, plna, pridej(n), vybij(zbyde)
const serie={max:RYT,get n(){return C.G.h.ryt||0},get plna(){return(C.G.h.ryt||0)>=RYT},pridej,vybij(z=0){const h=C.G.h;h.ryt=min(h.ryt||0,z);h.rytT=C.G.t+2.6}};
// ---------- cíl a výpad ----------
// zaměřený nepřítel má přednost, jinak nejbližší před hrdinou; stačí, aby na něj dosáhl výpad
function cil(h,a,dos){const z=C.zm?.cil;if(z&&ziva(z)&&D(z,h)-z.r<dos&&abs(uh(atan2(z.x-h.x,z.z-h.z)-a))<1.3)return z;let b=null,q=1e9;for(const e of C.G.foes){if(!ziva(e)||e.mir)continue;const d=D(e,h)-e.r;if(d>dos)continue;const o=abs(uh(atan2(e.x-h.x,e.z-h.z)-a));if(o>(d<1?1.6:1.05))continue;const s=d+o*2.2;if(s<q&&C.S.vidi(h.x,h.z,e.x,e.z)){q=s;b=e}}return b}
const volno=(x,z)=>!C.S.pev(x,z)&&C.S.dl(x/2|0,z/2|0)!=8&&!C.S.blizko(x,z).some(o=>!o.plo&&hypot(o.x-x,o.z-z)<o.r+.35);
function zacni(h,w,T,o={}){const s=w.s,G=C.G,ma=s.dos+(T.dd||0),vyp=T.lun+(s.lun||0)+.45*(s.nav||0)/2.2+(w.lovT>G.t?3.5:0),a0=h.a,e=cil(h,a0,ma+vyp);let a=e?atan2(e.x-h.x,e.z-h.z):a0,x=h.x,z=h.z,l=0;
 const m=h.mel={id:w.id,w,T,t:0,f:'uder',a,c:1,q:T.q,cil:e,hit:new Set,n:(h.melN=(h.melN||0)+1),rych:rych(w),...o};
 // po úskoku srpy proběhnou za záda: bod na druhé straně nepřítele, kam se dá dojít
 if(T.zad&&e&&!e.boss){const d=D(e,h)||1,b=e.r+.95,X=e.x+(e.x-h.x)/d*b,Z=e.z+(e.z-h.z)/d*b;if(volno(X,Z)&&C.S.suse(h.x,h.z,X,Z)){m.zad=1;m.a=atan2(e.x-X,e.z-Z);x=X;z=Z;l=hypot(X-h.x,Z-h.z);m.sa=atan2(X-h.x,Z-h.z);h.nez=max(h.nez,T.od/m.rych+.04)}}
 if(!m.zad){const d=e?D(e,h)-e.r-(w.id=='srpy'?.8:1.05):99;l=e?max(0,min(vyp,d)):min(.55,T.lun*.3);if(e&&d>0&&l<.25)l=min(d,.25);m.sa=a}
 m.l=l;m.uj=0;h.a=m.a;h.klid=0;ruch(w.id+(T.tez?'_t':T.zv||''));return m}
// další úder řady; palice začíná nápřahem
function dalsi(h,w){const t=TAHY[w.id],G=C.G;h.melB=0;if(!(w.rn>0))w.rn=w.s.nab;const posl=w.rn==1||w.siln,sk=(h.poUs??9)<.34&&!w.siln;
 if(w.id=='palc'){const c0=sk||w.siln?.5:w.zbC>G.t?w.zbN:0;w.zbC=0;h.mel={id:w.id,w,T:t.zaver,t:0,f:'nap',a:h.a,c:c0,c0,plT:0,q:1,hit:new Set,n:(h.melN=(h.melN||0)+1),rych:rych(w),l:0,uj:0,posl,kry:1};h.klid=0;ruch('palc_n');return}
 h.poUs=9;const T=sk&&t.skok?t.skok:posl?(w.s.kruh?{...t.zaver,kl:'sekC',sm:.9,sk:.3}:t.zaver):t.rada[(w.s.nab-w.rn)%t.rada.length];zacni(h,w,T,{posl:posl&&!!T.tez})}
// ---------- zásahy ----------
// vše, co je v oblouku a ještě nedostalo; volá se po celou dobu, kdy čepel seká
const voblouku=(x,z,a,dos,sir)=>(o,r)=>{const d=hypot(o.x-x,o.z-z)-r;if(d>dos)return false;return d<.3||abs(uh(atan2(o.x-x,o.z-z)-a))<sir+min(.5,r/(d+r+.2))};
function bij(e,w,s,d,a,k,o={}){const G=C.G,mec=w.id=='mec',kn=w.prvK||o.krit||R()<s.krit||G.h.krit>0,zm=e.zm>0,omr=e.st=='omr',ko=e.krv||0;w.zasT=G.t;
 // palice láme krunýře a kryty natrvalo, rána pak projde celá
 if(o.lom){if(e.kryt>G.t||e.arm>0||e.stit>0){ruch('palc_k',e);C.jiskry(e.x,1.3,e.z,10,'#cfd6de',14,a,1.1);C.stopni(.05)}e.kryt=0;if(e.arm)e.arm*=.35;if(e.stit>0)e.stit=min(e.stit,.01)}
 if(o.poi&&!e.boss){/* zakolísání nablízko: k podílu zdraví, který počítá odezva.js */const p=max(0,(e.poi||0)-(G.t-(e.poT??G.t))*.42);e.poi=p+o.poi;e.poT=G.t}
 // dokončení: meč závěrem popraví omráčeného a dorazí zraněného
 let op={krit:kn,sp:s.sp,mel:1};if(o.zaver&&mec&&omr){d*=2.6;op={...op,past:1,popr:1};ruch('parir');C.stopni(.07);C.otres(.7,a)}
 const st0=C.strz;C.strz={w,du:0,pro:o.zaver||o.lom?1:0/* závěr a náraz palice projdou krytem */};const b={vx:sin(a),vz:cos(a)},as=a+(o.sm||0);/* jen závěr smí zastavit obraz */if(!o.zaver&&!o.lom)G.rzT=max(G.rzT||0,G.t+.012);
 if(o.zad)d*=1.25;C.zran(e,d*(kn?C.kritS(s):1)*C.Q.nasobek(e,b)*C.nasS(e,s),as,k,op);
 if(mec&&o.zaver&&!e.dead&&!e.boss&&!e.elit&&!e.klam&&e.hp<e.max*(w.ur>2?.25:.2)){C.zran(e,e.max*9,a,13,{past:1,sp:s.sp,mel:1})}
 C.strz=st0;if(op.popr&&!e.klam)C.Q.poprava(e);C.poZasahu(e,s,w,kn,zm);if(!C.sim){C.ruk.dopad(w,e.x,e.mala?.7:1.25,e.z,as,kn);C.nabO.rana(e,w,as,o.sk||0,o.zaver,a)}if(!(G.mzT>G.t)){G.mzT=G.t+.045;ruch(w.id+(o.zaver&&mec?'_y':'_z'),e)}
 if(!e.dead){C.ucinky(e,w,s.e_hak?{...s,e_hak:D(e,G.h)>2.6?s.e_hak:0}:s,s.pc*(o.pc||1),a);if(s.sp.rampouch&&o.n>1)C.mraz(e,.35);if(s.krv)krvacej(e,w,s,o.krv||1)}
 else{if(s.sp.lovec)w.lovT=G.t+1.4;if(ko>2&&s.krv)C.zar(1,w)}return kn}
// krvácení: každý sek přidá jeden stupeň (nejvýš 8), ubývá z něj jako z rány, ne jako z jedu
function krvacej(e,w,s,n){if(e.dead||e.klam||['lihen','varhanik'].includes(e.k))return;e.krv=min(8,(e.krv||0)+n);e.krvT=C.G.t+(s.krvT||3);e.krvD=max(e.krvD||0,s.d*.17*(s.zv||1)*RUKA(C.G.vi));e.krvW=w}
// rozletí se sek k místu (a): typ rez, letí krátce a projde třemi
const rez=(w,s,x,z,a,d,o={})=>C.kulka(w,s,x,z,a,{typ:'rez',vx:sin(a)*30,vz:cos(a)*30,d,r:.7,t:.26,m:.26,pr:3,od:0,ret:0,nav:0,bum:0,mrak:0,k:3,...o});
// zpráva od C.salva: vlastní úder, duch, nebo sek navíc
function salva(w,s,a,x,z,m,od,zad){if(ted&&!od&&!zad){ted.sil=m;ted.krit=w.prvK;return}if(od&&!zad){const v=voblouku(x,z,a,s.dos+.5,1.1);let n=0;for(const e of[...C.G.foes])if(ziva(e)&&v(e,e.r)&&C.S.vidi(x,z,e.x,e.z)&&n++<6)bij(e,w,s,s.d*m,a,2,{pc:.5});if(!C.sim)C.nabO.svih(x,z,a,s.dos+.3,.45,s.bar);if(n)return}rez(w,s,x,z,a,s.d*m*(zad?.6:.75),{du:od?1:0})}
function sekej(h,m){const G=C.G,w=m.w,s=w.s,T=m.T,S=C.S,dos=(s.dos+(T.dd||0))*(m.plny?1.15:1),kol=m.posl&&s.kruh?PI:T.sir+(s.sirP||0)+(m.plny?.35:0),v=voblouku(h.x,h.z,m.a,dos,kol);let n=m.hit.size,nov=0;
 for(const e of[...G.foes]){if(!ziva(e)||m.hit.has(e)||!v(e,e.r)||!S.vidi(h.x,h.z,e.x,e.z))continue;m.hit.add(e);n++;nov++;const a=m.zad?m.a:atan2(e.x-h.x,e.z-h.z),omr=e.st=='omr';
  // spojení Stake: každý další nepřítel v jednom seku dostane víc
  const d=s.d*m.sil*(s.sp.kul?1+.15*min(5,n-1):1);bij(e,w,s,d,a,T.k,{zaver:m.posl,zad:m.zad,krit:m.krit,poi:T.poi*(omr?0:1),lom:m.lom,n,krv:m.posl||m.zad?3:1,sm:T.sm??T.q*.7,sk:T.sk??T.q*.6});if(s.dvoj&&!e.dead)m.po2=(m.po2||[]).concat(e)}
 if(nov&&!m.zas){m.zas=1;zasah(h,m,n)}else if(nov&&m.posl)pridej(1);
 // zlaté střely se od čepele odrazí
 for(const k of G.kul){if(k.t<=0||m.hit.has(k)||!v(k,k.r+.3))continue;m.hit.add(k);if(k.typ=='oko'){k.t=0;C.jiskry(k.x,1.2,k.z,8,'#ff5a5a',12);continue}if(!k.zl)continue;k.t=0;C.odrazMoje(k,0);if(k.sekera||k.typ=='lebka')k.od&&(k.od.bezZ=0);G.odr++;C.zar(9);C.vy.vrat(10);pridej(2);C.stopni(.045)}
 if(!m.okoli){m.okoli=1;okoli(h,m,v,dos)}}
// věci kolem: zařízení, mechanismy, lana a smyčky, předměty; palice boří i zdi
function okoli(h,m,v,dos){const G=C.G,S=C.S,s=m.w.s,uv=(o,d,q)=>v(o,max(0,hypot(o.x-h.x,o.z-h.z)-d)),a0=h.ska;h.ska=m.a;C.pasti.lopata(h,uv,dos+.2,m.hit);C.me.lopata(h,uv,dos+.3,m.hit);if(G.boss?.k=='provaz')C.presekni(h);h.ska=a0;h.rezT=G.t;
 for(const o of[...S.ob])if(!m.hit.has(o)&&o.typ!='hrob'&&!o.zar&&v(o,o.r)){m.hit.add(o);if(o.vyb){/* výbušná věc odletí dřív, než bouchne */S.ob=S.ob.filter(q=>q!=o);G.moje.push({typ:'sud',x:o.x,z:o.z,y:.8,vx:sin(m.a)*20,vz:cos(m.a)*20,d:4,r:.6,t:.6,m:.6,k:8,pr:0,od:0,nav:0,ret:0,bum:2.7,zly:1,hit:new Map});ruch('cink')}else C.rozbij(o,m.lom?9:3,m.a)}
 const sil=m.id=='palc'?s.d*m.sil*(m.lom?1.4:.7):max(.8,s.d*m.sil*.35);for(let q=.5;q<=dos;q+=.4){const x=h.x+sin(m.a)*q,z=h.z+cos(m.a)*q;if(S.pev(x,z)){C.bourat(x,z,sil,m.hit);if(!m.zas){ruch('d_kamen',{x,z});C.jiskry(x-sin(m.a)*.3,1.2,z-cos(m.a)*.3,7,'#e8e2d6',12,m.a+PI,.9)}break}}}
// první zásah úderu: série, výdrž, dozvuk do ruky
function zasah(h,m,n){const w=m.w,s=w.s,G=C.G;pridej((m.posl?2:1)+(n>2?1:0)+(m.zad?1:0));if(m.posl)C.vy.vrat(5+min(4,n));/* kop kamery jde za úderem, ne proti němu */C.po.vystrel(w,m.a+(m.T.sm||0)*.6+PI,m.posl||m.plny?m.id=='palc'?1.2:2.4:m.tuk?.5:1);if(m.posl&&m.id!='palc')C.stopni(m.plny?.065:.05);
 // plná série se závěrem vybije: velký úder, dech a jednou za čas štít
 if(m.plny){C.vy.vrat(18);if(!((w.stT||0)>G.t)){w.stT=G.t+16;h.stit=max(h.stit||0,1)}}
 // duše bounce: sek přeskočí na dalšího nepřítele
 let od=min(4,Math.round(s.od||0)),z=[...m.hit].find(e=>e.max),vz=new Set(m.hit),d=s.d*m.sil*.45;while(od-->0&&z){const c=G.foes.filter(e=>ziva(e)&&!vz.has(e)&&D(e,z)<5.5&&S_vidi(z,e)).sort((a,b)=>D(a,z)-D(b,z))[0];if(!c)break;vz.add(c);const a=atan2(c.x-z.x,c.z-z.z);if(!C.sim)C.nabO.carka(z.x,z.z,c.x,c.z,s.bar);if(s.sp.lavina)d*=1.25;bij(c,w,s,d,a,3,{pc:.5});if(s.sp.jiskra&&!m.js){m.js=1;C.retez(c,1+s.e_blesk,(1+.5*s.e_blesk)*s.ur,s,{x:z.x,z:z.z})}z=c}
 // duše return: čepel se vrátí druhým, slabším sekem
 if(s.ret>0)for(let i=0;i<min(2,s.ret);i++)G.casy.push({t:.12+.1*i,f:()=>zpet(h,m,i)})}
const S_vidi=(a,b)=>C.S.vidi(a.x,a.z,b.x,b.z);
function zpet(h,m){const G=C.G,w=m.w,s=w.s;if(C.zb()!=w)return;const v=voblouku(h.x,h.z,m.a,s.dos+.3,m.T.sir),q=min(1,.35+.12*(G.D.navrat||0))*(s.sp.pilka?2:1);let n=0;for(const e of[...G.foes])if(ziva(e)&&v(e,e.r)&&S_vidi(h,e)){const a=atan2(e.x-h.x,e.z-h.z);bij(e,w,s,s.d*m.sil*q*.6,s.sp.rybar?a+PI:a,s.sp.rybar?6:2,{pc:.4});if(s.sp.bumer&&!n)C.vybuch(e.x,e.z,1.7,(2+s.e_vyb*.8)*s.ur,{s});if(s.sp.kometa)G.ohne.push({x:e.x,z:e.z,t:1.1,d:2+s.e_ohen});n++}if(!C.sim)C.nabO.svih(h.x,h.z,m.a,s.dos,.35,s.bar,-m.q)}
// okamžik úderu: teprve teď platí jako výstřel (háčky, duchové, řada)
function uder(h,m){const G=C.G,w=m.w,s=w.s,T=m.T;m.ud=1;w.siln=0;w.rn=m.posl?0:max(T.kl=='vyp'?1:0,w.rn-1);w.nab=w.rn;if(!w.rn)G.prebN=(G.prebN||0)+1;w.tkS=G.t;h.kad=.05;
 if(m.posl&&serie.plna){m.plny=1;serie.vybij(3)}
 let d=T.d*(1+.03*(m.plny?RYT:h.ryt||0))*(m.posl?1+.2*max(0,s.nab-ZB[w.id].nab):1)*(m.plny?1.5:1);if(m.id=='palc')d*=m.tuk?1:.55+1.25*m.c;
 /* věci, které násobí poslední náboj, tu platí zpoloviny: závěr je každá třetí rána, ne jednou za zásobník */let vq=C.Q.vystrel(w);if(m.posl&&vq>2)vq=1+(vq-1)*.5;const q=vq*RUKA(G.vi)*d*(h.pevne?TEMPO.postoj.sila:1);m.sil=q;if(!G.jenD){ted=m;C.salva(w,m.a,q);ted=null}else m.sil=0;C.duc.vystrel(w,q*.9);
 if(G.up.ozvena&&(h.ozv=(h.ozv||0)+1)%max(2,6-G.up.ozvena)==0)G.casy.push({t:.09,f:()=>C.salva(w,h.a,q*.8)});
 if(s.rezN&&m.posl)for(let i=0;i<s.rezN;i++)rez(w,s,h.x+sin(m.a),h.z+cos(m.a),m.a+(i-(s.rezN-1)/2)*.35,s.d*q*.5,{t:.42,m:.42,r:1.1,pr:99,k:6});
 if(m.id=='palc'){m.lom=m.tuk?0:m.c>.6?1:0;if(!m.tuk)dopad(h,m)}
 if(!C.sim)C.nabO.uder(h,m)}
// palice dopadne: kdo je pod ní, dostane celou ránu, okolo jde tlaková vlna vzduchu a zvedá ostatní
function dopad(h,m){const G=C.G,w=m.w,s=w.s,l=min(1.9,s.dos*.68);let x=h.x+sin(m.a)*l,z=h.z+cos(m.a)*l;if(C.S.pev(x,z)){x=h.x+sin(m.a)*.7;z=h.z+cos(m.a)*.7}const r=(1.9+2.1*m.c)*(s.vln||1)*(1+.08*s.e_vel)*(m.plny?1.35:1);m.px=x;m.pz=z;m.pr=r;
 const vlna=(q,r,po)=>{let n=0;for(const e of[...G.foes]){if(!ziva(e)||!po&&m.hit.has(e)||D(e,{x,z})>r+e.r||!C.S.vidi(x,z,e.x,e.z))continue;const a=atan2(e.x-x,e.z-z),bl=D(e,{x,z})<1.25+e.r;if(!po)m.hit.add(e);n++;bij(e,w,s,s.d*m.sil*(bl?1:.5)*q,bl?m.a:a,po?8:bl?16:11,{poi:bl?.5:.3,lom:m.lom&&!po,zaver:0,krit:m.krit,pc:po?.5:1,n})}return n};
 for(const k of G.kul)if(k.zl&&k.t>0&&k.typ!='oko'&&D(k,{x,z})<r+k.r&&!m.hit.has(k)){m.hit.add(k);k.t=0;C.odrazMoje(k,0);if(k.sekera||k.typ=='lebka')k.od&&(k.od.bezZ=0);G.odr++;C.vy.vrat(10);pridej(2)}
 const n=vlna(1,r);if(n){m.zas=1;zasah(h,m,n)}C.fy.vlna(x,z,r+1.2,.35+.5*m.c);C.otres(.35+.5*m.c,m.a);ruch('palc_d',{x,z});if(!n)C.po.vystrel(w,m.a+PI,.6+.5*m.c);C.stopni(.03+.025*m.c);C.tlak(x,.6,z,.35+.5*m.c);
 C.ra.palice(m,x,z,r);if(!C.sim)C.nabO.dopad(x,z,r,m.c,m.plny);
 const opak=(s.otr||0)+(m.plny?1:0);for(let i=1;i<=opak;i++)G.casy.push({t:.2*i,f:()=>{vlna(.45,r*(1+.25*i),1);if(!C.sim)C.nabO.dopad(x,z,r*(1+.25*i),.45,0);C.otres(.3);C.fy.vlna(x,z,r*(1+.25*i),.3)}})}
// ---------- krok ----------
// stisk se zapisuje ještě před zastavením obrazu, aby se za něj neztratil; čerstvý stisk odráží zlaté útoky
function stisk(I,dt){const h=C.G.h;h.melT=(h.melT??9)+dt;if(I.str&&!h.melD){h.melB=PAM;if(h.melT>.36)h.melK=.17;h.melT=0}else if(h.melB>0&&!(C.G.stop>0))h.melB-=dt;h.melK=(h.melK||0)-dt;h.melD=!!I.str}
const smi=h=>!C.G.bezPal&&!(h.vym>0)&&h.sk<=0&&h.sek>.12&&!(h.kop&&h.kop.t<.22)&&!(h.zen>0)&&!(C.zb().pre>0);
function zrus(h){const m=h.mel;if(!m)return;if(m.f=='nap'&&m.c>.15){/* úskok s palicí nad hlavou nápřah nezahodí celý */m.w.zbC=C.G.t+.9;m.w.zbN=m.c*.7}if(m.ud&&m.w.rn<=0)dokonci(m.w);h.mel=null}
const dokonci=w=>{w.rn=w.nab=w.s.nab;C.Q.prebito(w)};
function krok(dt,I){const G=C.G,h=G.h,w=C.zb();h.poUs=h.sk>0?0:(h.poUs??9)+dt;
 for(const q of h.zbr)if(q!=w&&nabl(q))q.rn=q.nab=q.s.nab;if(h.ryt>0&&!(h.rytT>G.t))h.ryt=max(0,h.ryt-dt*4);
 if(!nabl(w)){h.mel=null;return}
 // vrácený náboj nebo přebití odjinud: u zbraně nablízko posílí sérii
 w.rn??=w.s.nab;if(w.nab>w.rn){if(w.rn<w.s.nab&&G.boj)pridej(min(3,w.nab-w.rn));w.nab=w.rn}else if(w.nab<w.rn)w.rn=w.nab>0?w.nab:w.s.nab;let m=h.mel;if(m&&(m.w!=w||h.sk>0||h.vym>0||h.sek<.1||h.kop&&h.kop.t<.2)){zrus(h);m=null}
 if(h.klid>.75&&!m&&w.rn<w.s.nab)w.rn=w.nab=w.s.nab;
 if(!m){if((I.str||h.melB>0)&&smi(h)){C.jam.kopUtni(h);dalsi(h,w)}return}
 h.klid=0;const T=m.T,pr=dt*m.rych;
 if(m.f=='nap'){m.t+=pr;m.a=h.a;const nat=w.s.nat||.55;if(m.c<1){m.c=min(1,m.c+pr/nat*(h.pevne?1.25:1));if(m.c>=1){ruch('palc_p');C.chvej?.(.35,.2,70);m.plna=1}}else m.plT+=dt;
  // pustí ji hráč, nebo po chvíli sama spadne; kdo jen ťukl, máchne do strany
  if(!I.str&&m.t>.1||m.plT>.6){const tuk=m.t<TUK&&!m.c0&&!m.posl,t=TAHY.palc,c=m.c;h.mel=null;if(tuk){h.melB=0;zacni(h,w,t.rada[(w.s.nab-w.rn)%2],{tuk:1,posl:0})}else zacni(h,w,t.zaver,{c:max(.25,c),posl:m.posl})}return}
 m.t+=pr;if(!m.ud&&m.cil&&!m.zad&&ziva(m.cil)){/* do dopadu se úder dotáčí za cílem */const a=atan2(m.cil.x-h.x,m.cil.z-h.z),o=uh(a-m.a);if(abs(o)<1.2){m.a+=max(-9*dt,min(9*dt,o));m.sa=m.a}}
 if(m.t>=T.od){if(!m.ud)uder(h,m);if(h.mel!=m)return;if(m.sec);else if(m.t<T.od+T.ak&&!(m.id=='palc'&&!m.tuk))sekej(h,m);else if(m.po2){/* sestry: každý sek dopadne dvakrát */const l=m.po2,s=w.s;m.po2=null;G.casy.push({t:.07,f:()=>{for(const e of l)if(ziva(e))bij(e,w,s,s.d*m.sil*.55,m.a,1,{pc:.5})}})}else if(m.id=='palc'&&!m.okoli&&!m.tuk){m.okoli=1;const X=m.px,Z=m.pz;okoli(h,m,voblouku(X,Z,m.a,m.pr*.8,9),m.pr*.8)}}
 if(m.t>=T.dal){if(w.rn<=0)dokonci(w);if((I.str||h.melB>0)&&smi(h)){h.mel=null;dalsi(h,w);return}}if(m.t>=T.kon)h.mel=null}
// rychlost chůze během úderu a vlastní výpad; C.srazka ho zastaví o zeď i o okraj propasti
const brzda=h=>{const m=h.mel;if(!m)return 1;const T=m.T;return m.f=='nap'?.5:m.t<T.od+T.ak?.12:m.t<T.dal?.45:.85};
function pohyb(h,dt){const m=h.mel;if(!m||m.f=='nap'||h.sk>0)return;const T=m.T,kon=T.od+T.ak*.4;if(!m.brz&&dt>0){/* dráha je daná předem: rychlý rozběh, před cílem zpomalí a nepřejede */const p=min(1,(m.t+dt*m.rych)/kon),s=m.l*(1-(1-p)**1.8),v=(s-m.uj)/dt;m.uj=s;h.vx=sin(m.sa)*v;h.vz=cos(m.sa)*v;if(p>=1)m.brz=1}else if(m.brz==1){m.brz=2;h.vx*=.1;h.vz*=.1}}
// kam postava kouká: od stisku do konce seku drží směr úderu
const smer=h=>{const m=h.mel;if(!m||m.f=='nap')return null;const T=m.T;return m.t<T.od+T.ak+.04?m.a:null};
// zlatý útok odrazí jen čerstvý stisk mířený proti němu
const kryje=a=>{const h=C.G.h,m=h.mel;return!!m&&h.melK>0&&abs(uh(a-(m.f=='nap'?h.a:m.a)))<1.3};
function odraz(){const w=C.zb(),h=C.G.h;if(!nabl(w))return;h.melK=0;pridej(4);w.siln=1;w.rn=w.nab=1;if(h.mel)h.mel.T={...h.mel.T,dal:min(h.mel.T.dal,h.mel.t+.06)}}
// ---------- krvácení ----------
let kT=0;function krvaceni(dw){const G=C.G;if((kT-=dw)>0)return;kT=.25;for(const e of G.foes){if(!(e.krv>0)||e.dead)continue;if(!(e.krvT>G.t)){e.krv=e.krvD=0;continue}if(e.sn>0||e.nehm>0)continue;const st=C.strz;C.strz={w:e.krvW,du:0};C.zran(e,e.krvD*e.krv*.25,0,0,{tik:1,past:1,mel:1});C.strz=st;if(!C.sim&&!e.dead)C.nabO.krev(e)}}
// roztrhne otevřené rány naráz (závěr sekundárního útoku srpů)
const roztrhni=(e,w,s,q=1)=>{const n=e.krv||0;if(!n)return 0;e.krv=0;C.zran(e,(e.krvD||s.d*.3)*n*3*q,R()*6.28,5,{krit:1,sp:s.sp,mel:1});if(!C.sim)C.nabO.krev(e,8);return n};
// háčky do C.Q
const haky={zraneni(d=1){const h=C.G.h,m=h.mel;if(h.ryt>0)h.ryt=max(0,h.ryt-(nabl(C.zb())?2:3));if(m?.f=='nap'){/* zvednutá palice ustojí jednu lehkou ránu, další nebo těžká ji srazí */if(m.kry&&d<h.mhp*.16){m.kry=0;ruch('palc_p');C.chvej?.(.4,.3,70)}else{h.mel=null;h.melB=0}}},
 // kdo bojuje na dosah ruky, snese víc: se sérií až o třetinu
 obrana(){const w=C.zb();if(!nabl(w))return 1;const h=C.G.h,m=h.mel,T=m?.T,sek=m&&(m.f=='nap'?m.kry:m.t<T.od+T.ak+.03);/* během úderu tělo částečně kryje zbraň */return(.86-.02*(h.ryt||0))*(sek?m.id=='srpy'?.8:.6:1)},
 krok(dt,dw){krvaceni(dw)}};
// ---------- sekundární útoky ----------
const druhe=({zive,po,omr})=>({
// meč: skok k cíli a popravčí úder
mec(w,s,h,L,c){const r=2.6*(L>1?1.3:1);let hot=new Set;const skok=()=>{const k=zive().filter(e=>!hot.has(e)&&D(e,h)<9&&S_vidi(h,e)).sort((a,b)=>(a==C.zm?.cil?-9:0)+D(a,h)+(a.hp/a.max)*3-((b==C.zm?.cil?-9:0)+D(b,h)+(b.hp/b.max)*3))[0],a=k?atan2(k.x-h.x,k.z-h.z):h.a;h.a=a;const l=k?max(0,D(k,h)-k.r-.7):3,t=.2;h.mel=null;h.sk=t;h.sa=a;h.skV=l/t;h.nez=max(h.nez,t+.12);h.inv=max(h.inv,.45);h.skM=1;h.skT=t;po(t,()=>{h.mel={id:'mec',w,T:{...TAHY.mec.zaver,od:.001,dal:.42,kon:.7},t:.02,f:'uder',a:h.a,c:1,q:1,ud:1,hit:new Set,n:(h.melN=(h.melN||0)+1),rych:1,sa:h.a,l:0,uj:0,brz:2,okoli:1,zas:1,sec:1};const x=h.x+sin(h.a)*1.4,z=h.z+cos(h.a)*1.4;ruch('s_mec');ruch('palc_d');C.otres(1,h.a);C.tlak(x,.8,z,.8);C.stopni(.06);if(!C.sim)C.nabO.dopad(x,z,r,.55);for(const e of zive())if(D(e,{x,z})<r+e.r){const b=atan2(e.x-h.x,e.z-h.z),pod=!e.boss&&!e.elit&&!e.klam&&e.hp<e.max*.45,om=e.st=='omr';hot.add(e);C.zran(e,pod?e.max*9:30*s.ur,b,15,{krit:1,sp:s.sp,past:pod||om?1:0,popr:om?1:0,mel:1});if(om)C.Q.poprava(e);if(e.dead){if(L>2)C.zar(25,w)}else C.ucinky(e,w,s,1.6,b)}})};skok();if(L>4)po(.62,()=>{if(C.zb()==w)skok()})},
// palice: otřesy běží po zemi před hrdinou
palc(w,s,h,L,c){const n=L>1?5:3,r=2.1*(L>3?1.3:1),a0=h.a;h.mel={id:'palc',w,T:{...TAHY.palc.zaver,od:.12,dal:.6,kon:.85},t:.02,f:'uder',a:a0,c:1,q:1,ud:1,hit:new Set,n:(h.melN=(h.melN||0)+1),rych:1,sa:a0,l:0,uj:0,brz:2,okoli:1,zas:1,sec:1};for(const o of L>4?[0,-.7,.7]:[0])for(let i=0;i<n;i++)po(.1+i*.11,()=>{const a=a0+o,l=1.9+i*1.9,x=h.x+sin(a)*l*(1)+0,z=h.z+cos(a)*l;if(i&&!C.S.vidi(h.x,h.z,x,z))return;if(!o){ruch('palc_d',{x,z});C.otres(.7-.1*i,a)}C.fy.vlna(x,z,r+1,.7);if(!C.sim)C.nabO.dopad(x,z,r,.8);C.bourat(x,z,12*s.ur,null);for(const q of[...C.S.ob])if(hypot(q.x-x,q.z-z)<r+q.r&&!q.vyb&&q.typ!='hrob'&&!q.zar)C.rozbij(q,9,a);for(const e of zive())if(D(e,{x,z})<r+e.r){e.kryt=0;if(e.arm)e.arm*=.35;C.zran(e,(o?11:17)*s.ur,atan2(e.x-x,e.z-z),15,{sp:s.sp,mel:1});if(!e.dead){if(L>2)omr(e,1);C.ucinky(e,w,s,.8,a)}}})},
// srpy: točí se, hrdina se přitom volně hýbe a střely ho míjejí
srpy(w,s,h,L,c){h.vir_={t:L>1?2:1.5,m:L>1?2:1.5,k:0,w,s,L}}});
// točení srpů běží jako trvalý účinek
function viri(dt){const h=C.G.h,v=h.vir_;if(!v)return;v.t-=dt;v.k-=dt;h.nez=max(h.nez,.06);h.mel=null;const r=v.w.s.dos+1;if(C.zb()!=v.w){h.vir_=null;return}if(v.k<=0){v.k=.15;ruch('srpy');for(const e of[...C.G.foes])if(ziva(e)&&D(e,h)<r+e.r&&S_vidi(h,e)){const a=atan2(e.x-h.x,e.z-h.z);C.zran(e,3.5*v.s.ur,a,3,{sp:v.s.sp,mel:1});if(!C.sim)C.ruk.dopad(v.w,e.x,1.1,e.z,a+1.3);if(!e.dead){C.ucinky(e,v.w,v.s,.25,a);krvacej(e,v.w,v.s,v.L>2?2:1)}}}
 if(v.t<=0){h.vir_=null;if(v.L>4){ruch('srpy_t');C.stopni(.05);for(const e of[...C.G.foes])if(ziva(e)&&D(e,h)<9)roztrhni(e,v.w,v.s)}}}
// plné nabití sekundárního útoku: po čepeli přejede světlo, žádný kruh na zemi
const nabito=w=>{const h=C.G.h;C.svetlo(h.x+sin(h.a)*.6,1.3,h.z+cos(h.a)*.6,5,w.s.bar,.35);if(!C.sim)C.nabO.lesk(h,w)};
return{serie,nabito,je,stisk,krok,brzda,pohyb,smer,kryje,odraz,salva,haky,druhe,viri,roztrhni,krvacej,RYT}}
