// Fyzika světa: odhození nepřátel (pravidla), kusy rozbitých věcí, prach z boření a tlaková vlna, na kterou reaguje okolí (jen obraz).
// Jednoduché těleso: rychlost, výška, tření, odraz. Pravidla jsou v odhod a let, zbytek se v C.sim nepočítá a má vlastní náhodu, světem nehýbe.
import{Kus,Dil,U}from'./jadro.js';import{D as C_}from'./castice.js';import{ruch}from'./zvuk.js';import{abs,sin,cos,atan2,hypot,PI,min,max,exp,uh,D,mira}from'./pomoc.js';
const G0=22;
let sem=7;const R=()=>(sem=(sem*16807+11)%2147483647)/2147483647;
// kdo se neodhazuje: pevně stojící a obři. Kdo váží víc, letí kratší kus.
const STOJI=new Set(['lihen','plivac','varhanik','loutk','loutl','sbor','odlitek','solna','brez','bvdo','kat','zvoboss','prvni']),TEZKY=new Set(['reznik','rakvar','zvonik','mimik','bezhl','jezdec']),VZDUCH=new Set(['lebka','duch','vdova','netopyr']);
// ---------- modely kusů ----------
export function modelyFyziky(sc,d){const m=(n,f,p,o)=>{const k=new Kus({v:0,hu:.7});f(k);d[n]=new Dil(sc,k.hotovo(),p,o)};
 m('kuKamen',k=>{k.mat('kamen');k.r('#b0a899',[0,0,0],[1,.72,.84],[.3,.5,.1],0,0,0,.4)},120);
 // kámen, který ze země zvedne tlaková vlna nepřítele
 m('vlnaK',k=>{k.mat('kamen');k.q('#a89c8a',[0,-.25,0],[1.15,1.15,.62],[.12,0,.1],0,0,.8);k.r('#b6aa98',[.38,.18,.1],[.34,.5,.3],[.2,0,.3],0,0,0,.5)},520);
 m('kuCihla',k=>{k.mat('kamen');k.q('#b8ad9c',[0,0,0],[1.7,.7,.95],[.05,0,.04],0,0,.93);k.r('#9c9284',[.62,.12,.1],[.34,.3,.42],0,0,0,0,.5)},90);
 m('kuPrkno',k=>{k.mat('drevo');k.q('#93673f',[0,0,0],[.5,.16,2.5],[0,.05,0],0,0,.96);k.q('#b08a5c',[.08,.02,1.28],[.2,.1,.36],[.1,.3,0],0,0,.5)},90);
 m('kuStrep',k=>{k.mat('kamen');k.o('#cbb391',[[.72,-.5],[.95,-.1],[.9,.3],[.6,.62]],[-.6,0,0],0,1,0,0,7,-.55,.62)},80);
 m('kuList',k=>{k.mat('latka');k.l(['#7a5228','#63401f'],2,()=>[0,0,0,1],1)},60,{bezStinu:1});
 // střep zvonu, který Zvoník rozlomí zevnitř, a žok vlny, za kterým není slyšet zvon
 m('kuZvon',k=>{k.mat('kov');k.o('#8a6838',[[.31,-.05],[.33,-.3],[.38,-.56],[.47,-.76],[.6,-.9],[.67,-.96],[.62,-.99],[.52,-.9],[.42,-.72],[.33,-.5],[.28,-.28],[.26,-.05]],[-.42,.5,0],0,1,.92,0,9,.85,2.25);for(const y of[-.18,-.66])k.o('#b08a4c',[[.335-.12*y,y+.02],[.35-.13*y,y],[.335-.12*y,y-.02]],[-.42,.5,0],0,1,.95,0,9,.85,2.25)},12);
 m('zok',k=>{k.mat('latka');const c='#b9a883';k.pl(c,(u,v)=>{const a=v*6.2832,y=u,b=.86+.1*sin(y*PI)-.07*abs(sin(y*PI*3)),w=1+.035*sin(a*7+y*9)+.03*sin(a*3-y*5);return[sin(a)*b*w,y*1.55,cos(a)*b*w*.92]},14,26,0);k.b('#c6b692',[0,1.5,0],[.84,.2,.78],0,0,0,9);for(let i=0;i<9;i++){const a=i*.7+.3*sin(i*5);k.b('#e2d8c0',[sin(a)*(.25+.5*(i%3)/2),1.62+.05*(i%2),cos(a)*(.25+.45*(i%3)/2)],[.2,.13,.18],[0,a,0],0,0,5)}k.mat('kuze');for(const y of[.36,.8,1.22])k.t('#7a6238',.95,.035,[0,y,0],[PI/2,0,0],6.283,0,0,24);for(const s of[-1,1])k.h('#7a6238',[[s*.3,.0,.84],[s*.32,.8,.93],[s*.3,1.5,.78],[s*.2,1.68,0]],.03,.03,0,0,9,5)},10);
 // cár Vdovina závoje
 m('kuCar',k=>{k.mat('latka');k.pl('#575064',(u,v)=>{const w=1-.55*v+.12*sin(v*17);return[(u-.5)*1.5*w,.16*sin(u*5+v*4),(v-.5)*2.6+.14*sin(u*9)]},6,7)},40,{bezStinu:1});
 m('kuPapir',k=>{k.mat('latka');k.q('#d9cba6',[0,0,0],[1.3,.03,1.7],[0,0,.12])},60,{bezStinu:1})}
// z čeho je předmět: druh kusu, počet, velikost
const Z_=(t,n,r)=>({t,n,r}),DREVO=Z_('kuPrkno',8,.25),HLINA=Z_('kuStrep',9,.26);
const LATKA={urna:HLINA,sud:DREVO,bedna:DREVO,lavice:Z_('kuPrkno',10,.28),stolek:DREVO,plotek:DREVO,knihy:Z_('kuPapir',12,.2),klec:DREVO,chrLavice:Z_('kuPrkno',9,.28),vesLavice:Z_('kuPrkno',13,.28),chrZpoved:Z_('kuPrkno',26,.33),hrbRakve:Z_('kuPrkno',17,.31),katRakve:Z_('kuPrkno',15,.28),rakevO:Z_('kuPrkno',10,.26),clun:DREVO,lahve:Z_('kuStrep',8,.16),sarkofag:Z_('kuCihla',12,.21),sarkofagV:Z_('kuKamen',16,.3),nahrob:Z_('kuCihla',9,.19),krizek:Z_('kuCihla',7,.17),socha:Z_('kuKamen',11,.26),zok:Z_('kuPapir',16,.24),sloupBu:Z_('kuKamen',13,.3)};
export function fyzika(C){
let kusy=[],vlny=[];const q0=()=>U.uLev.value>.5,strop=()=>C.hrub?60:q0()?70:150,cas=()=>U.uCas.value;
// ---------- pravidla: odhození ----------
const vaha=e=>e.boss||STOJI.has(e.k)||e.tel||e.leva?0:e.elit||TEZKY.has(e.k)?.5:e.mala?1.2:.88;
// silná rána. s = síla (úder lopatou 13), vrátí pravdu, když nepřítele zvedla; jinak platí obyčejné cuknutí.
function odhod(e,a,s,dom=0){const G=C.G;if(e.dead||e.jam||e.sn>0||e.klek>0||e.zm>0||e.st=='drz'||e.st=='skok'||e.st=='kleci'||e.odC>G.t)return false;const w=vaha(e);if(!w){if(s>=9){e.kymN=(e.kymN||0)+1;e.kymA=a}return false}
 e.odC=G.t+(dom?.5:.8);const v=min(14.5,5.6+s*.42)*w,let_=VZDUCH.has(e.k);e.kx=sin(a)*v;e.kz=cos(a)*v;e.vx=e.vz=0;e.le=1;e.leT=0;e.dom=dom;e.vzl=e.vzl||0;e.vy=let_?0:min(6,2.4+s*.16)*min(1,w+.15);e.odr=0;e.naraz=0;return true}
// náraz do zdi nebo předmětu
function naraz(e,z,od,a){const G=C.G;ruch('kamen',e);C.otres(.22,a);if(!C.sim){C.ef.p(C_.zasah,e.x,1,e.z,0,0,0,.12,.3,.7,'#d8cbb8',.5);if(z===1)oklep(e.x+sin(a)*.5,e.z+cos(a)*.5,a)}C.U.zed(e);C.zran(e,(1.4+od*.13)*mira('hp',G.vi),a)}
// krok letícího: sám se posouvá a sráží, umělá inteligence mezitím stojí. Vrátí pravdu, dokud to platí.
function let_(e,dt,hranice){const S=C.S,G=C.G;if(!e.le)return false;e.leT+=dt;e.run=0;e.wx=e.wz=0;const vz=VZDUCH.has(e.k);
 e.vy-=G0*dt;e.vzl+=e.vy*dt;let zem=vz;if(e.vzl<=0){e.vzl=0;zem=true;if(e.vy<-3.2&&!e.odr&&!vz){e.odr=1;e.vy*=-.3;if(!C.sim)dopadP(e)}else e.vy=0}
 const f=exp(-(zem?vz?4:6:.9)*dt);e.kx*=f;e.kz*=f;let v=hypot(e.kx,e.kz);const n=Math.ceil(v*dt/.4)||1,r=e.rt||min(1.2,max(.45,e.r*1.3));
 for(let i=0;i<n&&!e.dead;i++){const px=e.x,pz=e.z;e.x+=e.kx*dt/n;e.z+=e.kz*dt/n;
  if(!vz&&C.jam.chytni(e,dt/n,v)){e.le=0;e.vzl=0;return true}
  if(!vz&&!e.elit&&e.vzl<.5&&S.dl(e.x/2|0,e.z/2|0)==8){e.pad=1;e.le=0;C.smrt(e,atan2(e.kx,e.kz),{pad:1});return true}
  const a=atan2(e.kx,e.kz);let z=S.srazka(e,r,vz?2:0);if(e.lod&&hranice(e,e.r))z=z||1;if(S.pev(e.x,e.z)){e.x=px;e.z=pz;z=z||1}
  if(z){if(v>6.5){if(z!==1&&z.hp<1e6&&!z.pryc){C.rozbij(z,5,a);e.kx*=.55;e.kz*=.55;if(e.naz)break;e.naz=1;naraz(e,z,v,a);e.naz=0}else{e.kx*=-.22;e.kz*=-.22;naraz(e,z===1||!z.typ?1:z,v,a)}}else if(z===1){e.kx*=.4;e.kz*=.4}v=hypot(e.kx,e.kz);if(e.dead)return true}
  // kuželky: koho trefí, toho srazí taky, nejvýš dva další po sobě
  if(v>6&&e.dom<2)for(const o of G.foes){if(o==e||o.dead||o.jam||o.sn>0||o.nehm>0||o.le||o.mir||o.klam||abs(o.x-e.x)>2.4||D(o,e)>o.r+e.r+.1)continue;const b=atan2(o.x-e.x,o.z-e.z);if(cos(uh(b-a))<.1)continue;ruch('kosti',o);const q=v;e.kx*=.5;e.kz*=.5;v*=.5;if(odhod(o,a+uh(b-a)*.5,max(5,(q-4)*1.1),e.dom+1)||vaha(o)>0)C.zran(o,(.7+q*.06)*mira('hp',G.vi),b,0,{past:1});break}}
 if(!e.dead&&(zem&&v<2||e.leT>1.5)){e.le=0;e.vzl=0;e.kx*=.3;e.kz*=.3;e.t=max(e.t,.3)}return true}
// ---------- kusy: letí, kutálejí se a zůstanou ležet ----------
function kus(t,x,y,z,vx,vy,vz,r,m=40){if(C.sim)return;const l=strop();if(kusy.length>=l)kusy.splice(0,kusy.length-l+1);kusy.push({t,x,y,z,vx,vy,vz,r,u:R()*6.28,w:(R()-.5)*16,ry:R()*6.28,m:m*(.8+R()*.4),lez:0})}
const lehky=t=>t=='kuList'||t=='kuPapir'||t=='kuCar';
function krokKusu(dt){const S=C.S,G=C.G,h=G.h,hv=hypot(h.vx||0,h.vz||0);for(const k of kusy){k.m-=dt;if(k.lez){if(hv>2&&abs(k.x-h.x)<.55&&abs(k.z-h.z)<.55){const a=atan2(k.x-h.x,k.z-h.z);k.lez=0;k.vx=sin(a)*hv*.35+h.vx*.25;k.vz=cos(a)*hv*.35+h.vz*.25;k.vy=lehky(k.t)?1.4:.9+R();k.w=(R()-.5)*12}continue}
  const leh=lehky(k.t),px=k.x,pz=k.z;k.vy-=(leh?3.4:G0)*dt;if(leh){const f=exp(-2.2*dt);k.vx*=f;k.vz*=f;k.vy=max(k.vy,-1.1);k.x+=sin(k.m*5+k.ry)*.5*dt}k.x+=k.vx*dt;k.z+=k.vz*dt;k.y+=k.vy*dt;k.u+=k.w*dt;
  if(S.pev(k.x,k.z)&&!S.pev(px,pz)){k.x=px;k.z=pz;k.vx*=-.35;k.vz*=-.35;k.w*=-.6}const q=S.dl(k.x/2|0,k.z/2|0),dno=k.r*(leh?.12:.42);if(q==8){if(k.y<-5)k.m=0;continue}
  if(k.y<dno){if(q==3){if(!leh)caka(k.x,k.z,.5);k.m=0;continue}k.y=dno;if(k.vy>-1.6||leh){k.vy=0;const f=exp(-(k.t=='kuKamen'?3:7)*dt);k.vx*=f;k.vz*=f;k.w=hypot(k.vx,k.vz)/max(.12,k.r)*.7*Math.sign(k.w||1);if(hypot(k.vx,k.vz)<.25){k.lez=1;k.w=0;k.u=leh?0:Math.round(k.u/(PI/2))*PI/2}}else{k.vy*=-.32;k.vx*=.62;k.vz*=.62;k.w*=.7}}}
 if(kusy.length&&kusy.some(k=>k.m<=0))kusy=kusy.filter(k=>k.m>0)}
// rozpad předmětu ve směru rány
function rozpad(o,a){if(C.sim)return;const L=LATKA[o.st?o.st.n:o.typ]||Z_('kuKamen',8,.2),s=o.s||1,n=Math.ceil(L.n*(q0()?.5:1)),le=lehky(L.t);for(let i=0;i<n;i++){const b=a+(R()-.5)*1.9,v=(2.2+R()*5.5)*(le?.8:1),c=R()*6.28,q=R()*(o.r||.5)*.8;kus(L.t,o.x+sin(c)*q,.25+R()*.9*s,o.z+cos(c)*q,sin(b)*v,2+R()*4,cos(b)*v,L.r*(.6+R()*.75)*s)}prach(o.x,o.z,.5,a)}
// zřícená zeď: kusy zdiva do obou stran a valící se prach
function zrit(x,z){if(C.sim)return;const n=q0()?9:18;for(let i=0;i<n;i++){const b=R()*6.28,v=1.5+R()*4.6;kus(i%3?'kuCihla':'kuKamen',x+(R()-.5)*1.5,.4+R()*2.6,z+(R()-.5)*1.5,sin(b)*v,1+R()*3,cos(b)*v,.14+R()*R()*.27,60)}prach(x,z,3.4);vlna(x,z,6,.7)}
// prach: nízký kotouč, který se rozvalí a pomalu sedá, a u velkých věcí sloupec nad ním
// plochu kouře hlídá rozpočet: kdo rozbije deset věcí naráz, neuvidí deset mraků
let praB=0,praT=0;function prach(x,z,r,a=null){if(C.sim)return;{const t=cas();praB=max(0,praB-max(0,t-praT)*34);praT=t;if(praB>(q0()?22:44))return;praB+=6+r*9}const E=C.ef,c=['#a3978a','#b3a694','#8f857a'];for(let i=E.N(7+r*9);i--;){const b=a==null?R()*6.28:a+(R()-.5)*2.4,v=(1.1+R()*1.7)*(.7+r*.75),q=R()*.5*r;E.p(C_.kour,x+sin(b)*q*.6,.25+R()*.3,z+cos(b)*q*.6,sin(b)*v,.15+R()*.35,cos(b)*v,1.1+r*.5+R()*1.1,.28+r*.12,.75+r*.38,c[i%3],.26,.12,1.7,.16,R()*.08,0,(R()-.5)*1.2)}
 if(r>2)for(let i=E.N(13);i--;){const b=R()*6.28,q=R()*1.1;E.p(C_.kour,x+sin(b)*q,.6+R()*2,z+cos(b)*q,sin(b)*.7,.5+R()*.9,cos(b)*.7,2.2+R()*1.8,.7,1.9+R()*.8,c[i%3],.3,.3,.9,.2,R()*.25,0,(R()-.5)*.8)}}
const oklep=(x,z,a)=>{prach(x,z,.9,a+PI);for(let i=0;i<4;i++){const b=a+PI+(R()-.5)*1.6,v=1+R()*2;kus('kuKamen',x-sin(a)*.35,1+R()*1.2,z-cos(a)*.35,sin(b)*v,1+R(),cos(b)*v,.05+R()*.06,9)}};
const dopadP=e=>{if(e.mala&&R()<.5)return;prach(e.x,e.z,.45)};
// voda: kapky od nohou, střel a kusů
function caka(x,z,s=1){if(C.sim)return;const E=C.ef;for(let i=E.N(3+s*7);i--;){const a=R()*6.28,v=(.7+R()*1.6)*s;E.p(C_.kapka,x+sin(a)*.15,.08,z+cos(a)*.15,sin(a)*v,1.4*s+R()*2*s,cos(a)*v,.35+R()*.25,.035,.03,'#a9c8d4',.8,14,.6,0,0,.03)}}
const mokro=(x,z)=>{const S=C.S,G=C.G;return S.dl(x/2|0,z/2|0)==3||max(G.voda||0,G.hlad||0)>.12};
// tlaková vlna: kusy a listí odletí, těla se pohnou, zvony a lampy se rozhoupou, svíčky na chvíli pohasnou
function vlna(x,z,r,s=1){if(C.sim)return;C.zs?.vlna(x,z,r,s);vlny.push({x,z,r,s,t:cas()});if(vlny.length>6)vlny.shift();const G=C.G;
 for(const k of kusy){const d=hypot(k.x-x,k.z-z);if(d>r)continue;const a=atan2(k.x-x,k.z-z),v=(1-d/r)*7*s;if(v<.8)continue;k.lez=0;k.vx+=sin(a)*v*.7;k.vz+=cos(a)*v*.7;k.vy=max(k.vy,0)+v*.55;k.w=(R()-.5)*16}
 for(const q of G.tela||[]){const d=hypot(q.x-x,q.z-z);if(d>r||q.pohr>0||q.klek||q.e.boss)continue;const a=atan2(q.x-x,q.z-z),v=(1-d/r*.7)*8.5*s;q.vx+=sin(a)*v;q.vz+=cos(a)*v;q.vvy=max(q.vvy||0,v*.42)}
 for(const k of G.kosti||[]){const d=hypot(k.x-x,k.z-z);if(d>r)continue;const a=atan2(k.x-x,k.z-z),v=(1-d/r)*6*s;if(v<1)continue;k.kl=0;k.vx+=sin(a)*v;k.vz+=cos(a)*v;k.vy=max(k.vy,0)+v*.5;k.w=(R()-.5)*12}
 for(const v of C.S.zar)if(v.typ=='zvon'&&v.x!=null&&hypot(v.x-x,v.z-z)<r+2)v.kyv=max(v.kyv||0,.3*s);rozlet(x,z,min(8,r*1.4*s),null)}
// listí a papír leží jen tam, kde je místo má; jinde se zvedne prach
function rozlet(x,z,n,a){if(C.sim||mokro(x,z))return;const S=C.S,c=(S.TT[S.tem[S.i(x/2|0,z/2|0)]]||S.T).cast,t=c=='list'?'kuList':c=='stranky'?'kuPapir':0;if(!t||q0())return;for(let i=0;i<n;i++){const b=a==null?R()*6.28:a+PI+(R()-.5)*1.8,v=1.5+R()*3;kus(t,x+(R()-.5)*1.2,.1,z+(R()-.5)*1.2,sin(b)*v,1.4+R()*1.8,cos(b)*v,t=='kuList'?.16+R()*.08:.11+R()*.05,7)}}
const uskok=(h,a)=>{if(C.sim)return;if(mokro(h.x,h.z))caka(h.x,h.z,1.1);else{rozlet(h.x,h.z,4,a);prach(h.x-sin(a)*.3,h.z-cos(a)*.3,.5,a+PI)}};
// rozhoupání a pohasnutí světel podle posledních vln; bez vlny je to nula a jednička
function kyv(x,z){let o=0;for(const v of vlny){const d=hypot(v.x-x,v.z-z);if(d>v.r+1.5)continue;const t=cas()-v.t-d*.03;if(t>0&&t<2.2)o+=sin(t*10)*exp(-t*2)*.13*v.s*(1-d/(v.r+1.5))}return o}
function jas(x,z){let o=1;for(const v of vlny){const d=hypot(v.x-x,v.z-z);if(v.s<.6||d>v.r)continue;const t=cas()-v.t-d*.04;if(t>0&&t<1.3)o=min(o,t<.12?1-t*7:t<.45?.16:.16+.84*(t-.45)/.85*(.82+.18*sin(t*40)))}return o}
// ---------- obraz ----------
let krk=0;
function kresli(dt,na){const S=C.S,G=C.G,h=G.h;if(C.sim)return;dt=min(.05,dt);if(vlny.length&&cas()-vlny[0].t>2.4)vlny.shift();if(G.stav!='mezi')krokKusu(dt*(G.zl>0?.35:1));const v=hypot(h.vx||0,h.vz||0);if(v>1.5&&(krk-=dt*v)<0){krk=1.5;if(mokro(h.x,h.z))caka(h.x,h.z,.55)}
 for(const k of kusy)if(na(k.x,k.z,1)){const r=k.r*min(1,k.m*1.4);S.d[k.t]?.dej(k.x,k.y,k.z,r,k.u,k.ry,lehky(k.t)?k.u*.5:k.u*.35)}}
return C.fy={kus,odhod,let_,kus,rozpad,kus,zrit,prach,vlna,caka,mokro,uskok,kyv,jas,kresli,smaz(){kusy=[];vlny=[];praB=praT=0},get kusu(){return kusy.length}}}
