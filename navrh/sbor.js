// Shromáždění duchů (Medium): padlí poblízku vstanou jako duchové a bijí toho, koho bije hrdina. Pravidla jsou tady, obraz ve stylyObraz.js, napojení ve styly.js.
// Duch v G.sbor má stejné údaje jako nepřítel (k, st, t, nt, ut, a, s…), aby ho uměl rozhýbat bestiář, ale pravidla nepřátel se ho netýkají a nikdo na něj neútočí.
// Druhy: kostra seká, strel střílí, pes skáče, zvonik (těžký) stojí před hrdinou, polyká střely a láká hordu. Ostatní nepřátelé se převádějí tabulkou DRUH.
import{sin,cos,atan2,hypot,min,max,R,D,uh,PI,floor}from'./pomoc.js';import{ruch}from'./zvuk.js';
const DRUH={kostra:'kostra',novic:'kostra',vazac:'kostra',havir:'kostra',plavec:'kostra',mimik:'kostra',duch:'kostra',strel:'strel',doktor:'strel',vdova:'strel',rybar:'strel',topic:'strel',solna:'strel',plivac:'strel',svicnik:'strel',lebka:'strel',pes:'pes',pavouk:'pes'};
// v rychlost, r poloměr (velikost je o pětinu větší než u nepřítele téhož druhu), s velikost, d rána, cd mezi ranami, od na jakou vzdálenost útočí, np nápřah
export const SBOR={kostra:{v:8.6,r:.42,s:1.32,d:6.6,cd:.95,od:1.55,np:.26,ut:'bod'},strel:{v:6.6,r:.42,s:1.32,d:7,cd:1.35,od:8.5,np:.34,ut:'sip'},pes:{v:10,r:.45,s:1.44,d:5.2,cd:1.05,od:3.6,np:.2,ut:'skok'},zvonik:{v:6,r:.6,s:1.44,d:5,cd:1.5,od:2.1,np:.36,ut:'vlna'}};
export const ZIV=15;
// vstání: první třetinu je ticho, pak se duch vytrhne z těla vzhůru a otočí se k hrdinovi; rozpuštění trvá PUK
export const VST=1,VYT=.34,PUK=.26;
export function sbor(C,{vlastni,u,sl,boj,ziva,kol,umi,hot,omr}){
const S=()=>C.G.h.sy||(C.G.h.sy={}),L=()=>C.G.sbor||(C.G.sbor=[]),NEJ=()=>3+u('md_vic')+u('md_dva'),DOBA=()=>ZIV*(u('md_dlo')?1.5:1);
const jde=e=>e&&ziva(e)&&!e.mir;
let obet=0;
// nový duch; když je plno, obnoví se nejstarší a přejde do nové podoby
function vstan(k,x,z,o={}){const G=C.G,l=L(),t=(DRUH[k]||(o.mala?'pes':'zvonik')),B=SBOR[t],zp=u('md_dva')?.7:VST;let q=null;if(l.length>=NEJ()){q=l.reduce((a,b)=>b.T<a.T?b:a);if(!o.sil&&q.T>DOBA()*.6)return null;odejdi(q)}
 const d={k:t,x,z,y:0,a:G.h.a,vx:0,vz:0,kx:0,kz:0,r:B.r,s:B.s*(o.mala?.78:1)*(o.sil?1.12:1),sil:(o.mala?.6:1)*(o.sil?1.35:1),T:DOBA()*(o.mala?.7:1)*(o.sil?1.4:1),st:'jde',t:zp,zr:zp,zr0:zp,nt:.3,ut:B.ut,f:R()*9,n:0,hp:1,max:1,sm:R()<.5?-1:1,cd:.2+R()*.3,duch_:1,id:G.sbI=(G.sbI||0)+1,pol:0};l.push(d);umi();S().poT=G.t;return d}
function odejdi(q){q.pryc=1;if(!C.sim)C.syO?.odchod(q)}
// koho: poslaní míří na vybraný cíl, jinak na toho, koho hrdina míří nebo naposledy zasáhl; bez něj jen na toho, kdo je u hrdiny
function cil(q){const G=C.G,h=G.h,s=S();if(s.roz>0){if(jde(s.cil))return s.cil;s.cil=jde(C.zm?.cil)?C.zm.cil:nej(q,9);if(s.cil)return s.cil}
 if(s.zaT>G.t&&jde(s.za))return s.za;const c=C.zm?.cil;if(jde(c)&&c.hp<c.max)return c;return nej(h,4.6)}
const nej=(o,r)=>{let b=null,m=r;for(const e of C.G.foes)if(jde(e)){const d=D(e,o)-e.r;if(d<m){m=d;b=e}}return b};
const ran=(q,e,d,a,k)=>{if(!C.sim)C.syO?.zasah(q,e,a);const o=C.strz;C.strz={typ:'sbor'};C.zran(e,d*q.sil*sl()*(S().roz>0?1.5:1),a,k,{duch:1});C.strz=o};
function utok(q,e){const G=C.G,B=SBOR[q.k],a=atan2(e.x-q.x,e.z-q.z);
 if(q.k=='strel'){const b=atan2(e.x+e.vx*.12-q.x,e.z+e.vz*.12-q.z);G.moje.push({typ:'',w:null,s:null,duch:'#8ff0d0',sbor:q,x:q.x+sin(b)*.7,z:q.z+cos(b)*.7,y:1.25,vx:sin(b)*26,vz:cos(b)*26,d:B.d*q.sil*sl()*(S().roz>0?1.5:1),r:.3,t:.5,m:.5,k:3,pr:0,od:0,nav:2,ret:0,hit:new Map});ruch('jehla',q);return}
 if(q.k=='zvonik'){ruch('zvonek',q);for(const f of kol(q,2.4)){ran(q,f,B.d,atan2(f.x-q.x,f.z-q.z),f.boss?0:f.mala?9:5)}return}
 if(D(q,e)<B.od+e.r+.7){ran(q,e,B.d,a,q.k=='pes'?4:3);ruch('sek',e);if(S().roz>0&&u('md_omr')&&!q.om){q.om=1;omr(e,.8)}}}
// povel: poprvé je pošle na cíl, podruhé je rozpustí ve výbuchu
function povel(){const G=C.G,h=G.h,s=S(),l=L();if(!boj())return false;if(!l.length){if(!C.ha.ma())ruch('prazdno');return false}
 if(l.some(q=>q.puk))return false;if(s.roz>0){s.roz=0;const n=l.length;/* nejdřív se stáhnou do bodu, pak se roztrhnou */l.forEach((q,i)=>{q.puk=1;q.pkT=PUK+i*.07;q.st='jde';q.vx=q.vz=0;q.pkF=()=>{const x=q.x,z=q.z,r=2.3+.15*n;if(u('md_tah'))for(const e of kol(q,4.6))if(!e.boss){const a=atan2(x-e.x,z-e.z);e.kx+=sin(a)*11;e.kz+=cos(a)*11}
   const f=()=>{obet=u('md_obe')?2:1;const o=C.strz;C.strz={typ:'obet'};C.vybuch(x,z,r,(9+1.6*n)*q.sil*sl(),{c:'#3fe0bc',tise:1,zv:'md_roz'});C.strz=o;obet=0;if(!C.sim)C.syO?.obet(x,z)};if(u('md_tah'))G.casy.push({t:.12,f});else f()}});
  hot('md_sta',1.6);s.poT=G.t;if(u('md_nab')&&!C.zb().s.mel){const w=C.zb();w.nab=min(max(w.nab,w.s.nab),w.nab+Math.ceil(w.s.nab*.25*n));w.pre=0;C.zar(8*n,w)}return true}
 const c=jde(C.zm?.cil)?C.zm.cil:s.zaT>G.t&&jde(s.za)?s.za:C.cilOd(h.x,h.z,15);if(!c){C.ui.vzal?.('No target in range');return false}s.cil=c;s.roz=s.rozM=5;s.vyr=.5;if(!C.sim)C.syO?.poslat(h,c);s.posN=(s.posN||0)+1;for(const q of l){q.cd=0;q.om=0;if(q.st!='utok')q.st='jde'}hot('md_pov',.9);return true}
const haky={
// kdo jde do boje sám, tomu se připojí jeden slabší duch
boj(){const h=C.G.h;if(!L().length)vstan('kostra',h.x-sin(h.a)*1.6,h.z-cos(h.a)*1.6,{mala:1})},
konec(){S().roz=0},
zasah(e,b,kr,w){if(!w||!boj())return;const s=S();s.za=e;s.zaT=C.G.t+2.5},
hitLop(e){const s=S();s.za=e;s.zaT=C.G.t+2.5},
zabiti(e,a,o){const G=C.G,h=G.h,s=S();if(!boj()||e.boss||e.k=='lihen'||e.klam||D(e,h)>13)return;if(o.duch&&!obet||C.strz?.sbor||obet==1)return;if(e.mala||e.k=='lebka'){if((s.m_=(s.m_||0)+1)>=(u('md_hor')?2:4)/(vlastni(C.zb())?2:1)){s.m_=0;vstan(e.k,e.x,e.z,{mala:1})}return}vstan(e.k,e.x,e.z,{sil:e.elit?1:0})},
// pohřbený se vrátí silnější a déle vydrží
pohrbeno(n,c){if(!c||!boj())return;const l=L().filter(q=>!q.b);const q=l.sort((a,b)=>D(a,c)-D(b,c))[0];if(L().length>=NEJ()&&q){q.b=1;q.sil*=1.35;q.s*=1.1;q.T=max(q.T,DOBA()*1.3);C.fx({k:'duse',x:q.x,z:q.z,y:.3,t:.6,m:.6,s:1});hot('nabito')}else{const d=vstan(c.k||'kostra',c.x,c.z,{sil:1});if(d)d.b=1}},
vabi(e){if(!e.mala||e.boss)return undefined;let b=null,m=5.5;for(const q of L())if(q.k=='zvonik'&&!(q.zr>0)){const d=D(q,e);if(d<m){m=d;b=q}}return b||undefined},
krok(dt,dw){const G=C.G,h=G.h,s=S(),l=L();if(!l.length&&!G.boss||G.dvur)return;const bj=boj()&&!G.prom;
 // boss a strážce nemají koho vzbudit: duch se z nich odtrhne za každou čtrnáctinu zdraví
 const B=G.boss;if(bj&&B&&!B.dead&&!(B.klek>0)){const q=B.hp/B.max;if(s.bB!==B){s.bB=B;s.bH=q}if(s.bH-q>.075){s.bH=q;const a=R()*6.283;vstan(['kostra','strel','pes'][(s.bN=(s.bN||0)+1)%3],B.x+sin(a)*(B.r+.8),B.z+cos(a)*(B.r+.8))}else if(q>s.bH)s.bH=q}
 if(!G.prom)s.roz=max(0,(s.roz||0)-dt);s.vyr=max(0,(s.vyr||0)-dt);const n=l.length;
 l.forEach((q,i)=>{const T=SBOR[q.k],rych=s.vyr>0?3.2:s.roz>0?1.75:1;if(q.puk){if((q.pkT-=dt)<=0&&!q.pryc){q.pryc=1;q.pkF()}return}if(!G.prom)q.T-=dt;q.cd-=dt;q.f+=dt*13*min(1,hypot(q.vx,q.vz)/T.v);if(q.zr>0){q.zr-=dt;const p=1-q.zr/q.zr0;if(p>=VYT&&!q.vyt){q.vyt=1;hot('md_vst',1.2,{x:q.x,z:q.z});if(!C.sim)C.syO?.vytrhni(q)}if(p>VYT)q.a+=uh(atan2(h.x-q.x,h.z-q.z)-q.a)*min(1,dt*9);return}if(q.T<=0){odejdi(q);return}
  const c=bj?cil(q):null;let wx=0,wz=0;if(D(q,h)>17){const a=h.a+PI+(i-(n-1)/2)*.7;q.x=h.x+sin(a)*1.6;q.z=h.z+cos(a)*1.6;q.vx=q.vz=0;q.zr=.3;q.zr0=.3/(1-VYT-.05);q.vyt=1;q.st='jde';return}
  if(q.st=='nap'){q.t-=dt*rych;if(!jde(c)){q.st='jde'}else{q.a=atan2(c.x-q.x,c.z-q.z);if(q.t<=0){q.st='utok';q.t=q.nt=q.k=='pes'?.2:.14;q.c=c;q.ud=0;q.ax=q.a;if(!C.sim)C.syO?.svih(q,c);if(q.k!='pes'&&q.k!='kostra'){utok(q,c);q.ud=1}}}}
  else if(q.st=='utok'){q.t-=dt;const v=q.k=='pes'?17:q.k=='kostra'?9:0;wx=sin(q.ax)*v;wz=cos(q.ax)*v;if(q.k=='pes')q.y=sin((1-max(0,q.t)/.2)*PI)*.7;if(!q.ud&&jde(q.c)&&D(q,q.c)<1.3+q.c.r){q.ud=1;utok(q,q.c)}if(q.t<=0){if(!q.ud&&jde(q.c))utok(q,q.c);q.y=0;q.st='jde';q.n++;q.cd=T.cd*(.85+R()*.3)/(s.roz>0?1.5:1)}}
  else{let tx,tz,od=.25;
   if(c&&q.k!='zvonik'){const d=D(c,q)-c.r;if(q.k=='strel'){const a=atan2(q.x-c.x,q.z-c.z)+.25*q.sm;const l=d<4.5?6:d>T.od?T.od-1:d;tx=c.x+sin(a)*(l+c.r);tz=c.z+cos(a)*(l+c.r)}else{/* rozestoupí se kolem cíle, ať nestojí v jednom */const a=atan2(h.x-c.x,h.z-c.z)+(i-(n-1)/2)*.95;tx=c.x+sin(a)*(c.r+.95);tz=c.z+cos(a)*(c.r+.95)}
    q.a+=uh(atan2(c.x-q.x,c.z-q.z)-q.a)*min(1,dt*12);if(q.cd<=0&&d<T.od&&(q.k!='strel'||C.S.vidi(q.x,q.z,c.x,c.z))){q.st='nap';q.t=q.nt=T.np;return}}
   else if(c){/* těžký stojí mezi hrdinou a cílem, na povel jde k němu */const a=atan2(c.x-h.x,c.z-h.z),l=s.roz>0?max(1.2,D(c,h)-c.r-1):min(2.6,D(c,h)*.6);tx=h.x+sin(a)*l;tz=h.z+cos(a)*l;q.a+=uh(a-q.a)*min(1,dt*9);if(q.cd<=0&&nej(q,T.od+.4)){q.st='nap';q.t=q.nt=T.np;return}}
   else{const a=h.a+PI+(i-(n-1)/2)*.85;tx=h.x+sin(a)*2;tz=h.z+cos(a)*2;od=.7}
   const dx=tx-q.x,dz=tz-q.z,d=hypot(dx,dz);if(d>od){const v=min(T.v*rych,d*(s.vyr>0?16:6));wx=dx/d*v;wz=dz/d*v;if(!c)q.a+=uh(atan2(dx,dz)-q.a)*min(1,dt*9)}}
  const k=min(1,dt*(q.st=='utok'||s.vyr>0?40:11));q.vx+=(wx-q.vx)*k;q.vz+=(wz-q.vz)*k;for(const p of l)if(p!=q){const x=q.x-p.x,z=q.z-p.z,d=hypot(x,z)||.1;if(d<.95){q.x+=x/d*dt*2.5;q.z+=z/d*dt*2.5}}
  q.x+=q.vx*dt;q.z+=q.vz*dt;C.S.srazka(q,.4,1);
  // střely: těžký je polyká celou dobu, ostatní jen s dovedností a jednou
  if(q.k=='zvonik'||u('md_str')&&!q.pol)for(const k of G.kul)if(k.t>0&&!k.sekera&&k.cek==null&&D(k,q)<k.r+.95){k.t=0;ruch('cink');if(!C.sim)C.jiskry(k.x,1.2,k.z,7,'#a8ffe0',11);if(q.k=='zvonik')q.T-=1.4;else q.pol=1;break}});
 G.sbor=l.filter(q=>!q.pryc)}};
return{haky,povel,vstan,nej:NEJ,doba:DOBA}}
