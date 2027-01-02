// Proměna obra v polovině souboje a jeho druhá fáze: časy, pravidla a útoky. Obraz kusů, tlakových vln a řezů kreslí promenaObraz.js, pózy herci.js.
// Během proměny je hrdina v bezpečí a smí se přesunout, mrtví kolem stojí. Kdo ji už viděl, přeskočí ji úskokem.
// Každý obr má ve druhé fázi jedno pravidlo: Řezník se nažere mrtvých, ale odpadlou masku mu jde lopatou vrátit na tvář; Vdova bodá nohama, zabodnutou jde useknout; Katovy seky zůstávají v podlaze a otevřou se, až udeří do země.
import{abs,sin,cos,atan2,hypot,PI,min,max,R,cl,uh,los,D}from'./pomoc.js';import{ruch}from'./zvuk.js';import{ul,uloz}from'./ulozeni.js';
// druhá podoba (soubor modely/<jméno>.glb), délka a okamžik úderu, na který se při přeskočení skočí
export const MDL={brez:'brez2',bvdo:'bvdo2',kat:'kat2',zvoboss:'zvonik_boss2'},
 CAS={brez:{m:2.35,uder:1.1},bvdo:{m:2.45,uder:1.0},kat:{m:2.5,uder:1.5},zvoboss:{m:2.75,uder:1.75}};
// kdy odpadne který kus (čísla kusů jsou v promenaObraz.js) a kdy vyroste která noha
export const PLATY=[.36,.58,.76,.9,1.0,1.08,1.14,1.2],NOHY=[1.04,1.2,1.34,1.46];
const VETA={brez:'His mask is on the floor. Strike it back at him',bvdo:'Her legs stick in the floor. Cut them off',kat:'His cuts stay in the floor until he strikes the ground',zvoboss:'The bell is in him now. Ring it back three times'};
export function promena(C,F){const{toc,jdi,vol,nap,odd,lah,pruh,kul,zmiz,misto,trhliny}=F;
const zvuky=(l,t0,t)=>{for(const[q,k]of l)if(t0<q&&t>=q)ruch(k)},
 // rozlet: čím boss při proměně zaplní okolí (kusy, krev, cáry, kosti); kupole vzduchu patří jen Zvoníkovi
 rozlet=(e,y,n,f)=>{if(C.sim)return;for(let i=0;i<n;i++){const a=i/n*6.283+R()*.7;f(a,sin(a),cos(a),e.x+sin(a)*.8,y*(.7+R()*.5),e.z+cos(a)*.8)}},
 kus=(k,r0,v,m=30)=>(a,s,c,x,y,z)=>C.fy.kus(k,x,y,z,s*v*(.6+R()*.7),2+R()*4,c*v*(.6+R()*.7),r0*(.7+R()*.6),m),
 zem=(e,r)=>{if(!C.sim){C.fy.prach(e.x,e.z,r);C.fy.vlna(e.x,e.z,r*3,1)}},
 // vzduch: viditelná tlaková vlna bez účinku na hrdinu
 vzduch=C.vzduch=(x,z,r,s=1,v=15)=>{if(C.sim)return;(C.G.vzd||(C.G.vzd=[])).push({x,z,r:.5,m:r,v,s});C.fy.vlna(x,z,r,.5+.5*s);C.tlak(x,1.4,z,.9*s);C.otres(.9*s)};
// ---------- průběh ----------
function zacni(e){const G=C.G,K=CAS[e.k];e.f2=1;if(e.k!='zvoboss')e.mdl=MDL[e.k];/* Zvoník se změní až uvnitř zvonu */e.pr={t:0,m:K.m,uder:K.uder,a:e.a,v:ul.prom?.[e.k]||0};e.st='prom';e.t=9;e.y=0;e.bezZ=0;e.cep=null;e.jidlo=null;e.nehm=.1;e.oh=e.mo=e.mr=e.zm=0;e.kx=e.kz=e.vx=e.vz=0;e.hp=max(e.hp,e.max*(e.pf||.5)*.9);
 G.prom=e;G.kul=[];G.pap=[];G.lah=[];G.pruhy=[];G.vlny=[];G.cary=[];G.zle=[];G.casy=G.casy.filter(q=>!q.boss);G.stop=max(G.stop,.13);ruch('zlomek');ruch('rana');C.otres(.9);
 if(!C.sim){C.ef.p(9,e.x,2.4*e.s*.5,e.z,0,0,0,.2,1.2,3.6,'#fff2dc',.8);C.kour(e.x,1,e.z,16,1.1,['#3a3430','#6a6258','#8a8176'],6)}
 if(!C.sim&&!G.zkus){(ul.prom||(ul.prom={}))[e.k]=(ul.prom[e.k]||0)+1;uloz();if(e.pr.v==1)C.ui.vzal('Dodge to skip')}}
// co se v kterém okamžiku stane (t0 minulý krok, t tento)
const DEJ={
brez(e,p,t0,t){zvuky([[.4,'retez'],[.62,'retez'],[.84,'retez']],t0,t);if(t>.35&&t<1.05&&R()<.3)C.otres(.1);
 if(t0<p.uder&&t>=p.uder){ruch('lustr');ruch('boss');C.stopni(.09);C.otres(1.5);zem(e,2.6);C.jiskry(e.x+sin(e.a),5,e.z+cos(e.a),18,'#ffdfae',15);
  // krev z řemínků, které držely v kůži, a střepy klece
  C.jiskry(e.x+sin(e.a)*.8,4.8,e.z+cos(e.a)*.8,34,C.S.S.krev,13,e.a,1.5);for(let i=0;i<5;i++)C.skvrna(e.x+sin(e.a)*(1+i*.8)+(R()-.5)*2,e.z+cos(e.a)*(1+i*.8)+(R()-.5)*2,.5+R()*.8,'#4a0a10');C.kour(e.x+sin(e.a),4.6,e.z+cos(e.a),12,.9,['#6a1016','#3e0a0e'],5);rozlet(e,5,9,kus('kuStrep',.13,5));
  // maska dopadne před něj a zůstane tam po celý souboj
  const b=e.a+.5*e.sm,q=C.vArene(e.x+sin(b)*4.6,e.z+cos(b)*4.6);e.msk={st:'zem',x:q[0],z:q[1],t:0}}
 if(t0<1.5&&t>=1.5){ruch('vrceni');ruch('boss');C.otres(1.2);zem(e,1.8)}if(t>1.5&&t<2&&R()<.35)C.otres(.35)},
bvdo(e,p,t0,t){zvuky([[.36,'nit'],[.58,'nit'],[.74,'nit'],[.86,'nit']],t0,t);
 if(t0<p.uder&&t>=p.uder){ruch('sykot');ruch('sek');C.stopni(.07);C.otres(.9);/* cáry závoje se snášejí kolem ní */rozlet(e,5,16,kus('kuCar',.52,4.6,24))}
 NOHY.forEach((q,i)=>{if(t0<q&&t>=q){ruch('kosti');ruch('zabod');C.otres(.55);const b=e.a+(i%2?-1:1)*(1.2+.5*(i>>1));C.jiskry(e.x+sin(b)*1.6,4.6,e.z+cos(b)*1.6,9,'#efe6d0',13,b);if(!C.sim)for(let j=0;j<4;j++)kus('kuStrep',.16,5)(b,sin(b+(R()-.5)),cos(b+(R()-.5)),e.x,4.4,e.z)}});
 if(t0<1.8&&t>=1.8){ruch('umir');ruch('sykot');C.otres(1);zem(e,2)}},
kat(e,p,t0,t){PLATY.forEach((q,i)=>{if(t0<q&&t>=q){ruch(i%2?'cink':'lustr');C.otres(.32);const b=i*2.1;C.jiskry(e.x+sin(b)*.9,2+i%4,e.z+cos(b)*.9,8,'#ffd9a0',11,b)}});
 // ticho, pak se rozhoří
 if(t0<p.uder&&t>=p.uder){ruch('vybuch');ruch('plamen');C.stopni(.08);C.otres(1.5);zem(e,2.4);C.svetlo(e.x,3.5,e.z,16,'#ff8a3a',.55);if(!C.sim){C.ef.p(1,e.x,3.4,e.z,0,2.4,0,.7,1.6,3.6,'#ff6a2a',1,0,2);for(let i=0;i<54;i++){const a=R()*6.283,v=2+R()*8;C.ef.p(3,e.x+sin(a)*.6,2+R()*3,e.z+cos(a)*.6,sin(a)*v,2+R()*4,cos(a)*v,1+R()*1.4,.07,.02,'#ff8a3a',1,-.6,1.4,.6,R()*.2)}}}
 if(t>p.uder&&!C.sim&&R()<.5)C.ef.p(3,e.x+(R()-.5)*1.6,1+R()*4,e.z+(R()-.5)*1.2,0,1.6,0,1.1,.05,.02,'#ff9a4a',1,-.5,.8,.6)},
zvoboss(e,p,t0,t){if(t0<.3&&t>=.3){ruch('sek');ruch('nit')}
 if(t0<.95&&t>=.95){ruch('zvon');ruch('vybuch');C.stopni(.12);C.otres(1.9);vzduch(e.x,e.z,15,1);C.kour(e.x,.3,e.z,26,1.3,['#a3978a','#8f857a'],11);e.skr=1}
 // tři klepnutí zevnitř
 for(const q of[1.24,1.42,1.6])if(t0<q&&t>=q){ruch('klep');ruch('cink');C.otres(.4)}
 if(t0<p.uder&&t>=p.uder){e.skr=0;e.mdl=MDL.zvoboss;ruch('lustr');ruch('zvon');ruch('boss');C.stopni(.1);C.otres(1.8);vzduch(e.x,e.z,16,1);C.jiskry(e.x,3,e.z,34,'#ffd98a',18)}}};
function krok(e,dt){const G=C.G,h=G.h,p=e.pr;if(!p){e.st='jde';return}e.nehm=.1;e.wx=e.wz=e.vx=e.vz=e.kx=e.kz=0;e.run=0;const t0=p.t;p.t+=dt;
 // kdo ji už viděl, skočí úskokem rovnou k úderu a hned potom na konec
 if(p.v&&h.sk>0&&p.t>.3&&!p.pr){p.pr=1;p.t=max(p.t,p.uder-.06);p.m=min(p.m,p.uder+.75)}
 DEJ[e.k](e,p,t0,p.t);if(p.t>=p.m)konec(e)}
function konec(e){const G=C.G;e.skr=0;e.mdl=MDL[e.k];G.prom=null;e.pr=null;e.nehm=0;e.novy2=1;e.ak='';vol(e,.35);C.ui.vzal(VETA[e.k],true)}
// obr, který má proměnu před sebou, před ní na kolena nepadne
const zadrz=e=>{if(!MDL[e.k]||e.f2||e.dead)return false;e.hp=max(1,e.max*(e.pf||.5)*.85);return true};
// maska letí k Řezníkovi, i když je omráčený a jeho chování stojí
function vzdy(dt){const e=C.G.boss,m=e?.msk;if(!m||e.dead||C.G.prom)return;m.t+=dt;if(m.st=='let'){const b=atan2(e.x-m.x,e.z-m.z);m.x+=sin(b)*26*dt;m.z+=cos(b)*26*dt;if(hypot(e.x-m.x,e.z-m.z)<1.6){m.st='nas';m.t=0;e.st='omr';e.t=2.6;e.y=0;e.jidlo=null;ruch('lustr');ruch('retez');C.stopni(.08);C.otres(1.1);C.jiskry(e.x,4.6,e.z,22,'#ffe0b0',15);C.ui.vzal('Muzzled')}}}
// ---------- druhá fáze ----------
const F2={
// Řezník: skok s dopadem (červený) a kousnutí (zlaté). Zásah kousnutím ho nasytí. S maskou na tváři nekouše ani nežere.
brez(e,dt,d,a,c){const G=C.G,h=G.h,m=e.msk,nas=m?.st=='nas';
 if(m){if(nas&&e.st=='jde'&&m.t>7.5){/* strhne ji a odhodí */const b=a+PI/2*e.sm,q=C.vArene(e.x+sin(b)*5,e.z+cos(b)*5);m.st='zem';m.x=q[0];m.z=q[1];m.t=0;m.od=1;ruch('lustr');ruch('vrceni');C.otres(.7);nap(e,.6,0,false,e.ak='skok2');return true}}
 if(e.st=='jde'&&e.t<0&&!nas){const s=e.novy2?1:R();if(e.novy2||s<.5){e.novy2=0;e.i=0;e.ak=e.ak=='skok2'||d<4.5&&R()<.6?'skus':'skok2';nap(e,e.ak=='skus'?.62:.55,e.ak=='skus'?6:0,e.ak=='skus',e.ak);return true}}
 if(e.ak=='skus'){if(e.st=='nap'){toc(e,a,dt,e.t>.16?11:0);if(e.t<=0){e.st='utok';e.t=.3;ruch('vrceni')}return true}
  if(e.st=='utok'){e.wx=sin(e.a)*19;e.wz=cos(e.a)*19;if(!e.zas&&d<e.r+1.3){e.zas=1;const v=C.uder(e);if(v=='par')return true;if(v=='zas'){e.hp=min(e.max*.6,e.hp+e.max*.04);ruch('leci');C.ui.vzal('He has eaten')}e.t=min(e.t,.08)}if(e.t<=0){if(++e.i<2)nap(e,.42,6,true,'skus');else odd(e,1)}return true}}
 if(e.ak=='skok2'){if(e.st=='nap'){toc(e,a,dt,12);if(e.t<=0){e.st='let';e.t=e.nt=.82;e.x0=e.x;e.z0=e.z;[e.tx,e.tz]=C.vArene(h.x+h.vx*.3,h.z+h.vz*.3,1.6);if(e.lod)e.lod=1;lah('skok',e.tx,e.tz,.82/1.6,{r:3.1,nic:1});ruch('uskok')}return true}
  if(e.st=='let'){const p=1-max(0,e.t)/e.nt;e.x=e.x0+(e.tx-e.x0)*p;e.z=e.z0+(e.tz-e.z0)*p;e.y=sin(p*PI)*4.6;e.nehm=.05;if(e.t<=0){e.y=0;e.nehm=0;C.otres(1.5);C.stopni(.05);ruch('vybuch');C.kour(e.x,.2,e.z,18,1.2,'#b8b0a4',10);if(D(e,h)<3.1)C.rana(e.x,e.z,e.u);trhliny(e,e.x,e.z,R()*6,5,4);C.fy.vlna(e.x,e.z,7,1);if(++e.i<3)nap(e,.42,0,false,'skok2');else odd(e,1.15)}return true}}
 return false},
// Vdova: nohy bodají po hrdinovi, poslední uvízne a jde useknout. Skok s rozevřenýma nohama (červený) končí zlatým sevřením.
bvdo(e,dt,d,a,c){const G=C.G,h=G.h,n=4-pocet(e.noz||0);
 if(e.st=='jde'&&e.t<0&&(e.novy2||R()<.5)){e.i=0;e.ak=e.novy2||e.ak!='bodani'&&R()<.6?'bodani':'klec';if(e.ak=='bodani'&&n<1)e.ak='klec';e.novy2=0;nap(e,e.ak=='klec'?.6:.5,0,false,e.ak);return true}
 if(e.ak=='bodani'){if(e.st=='nap'){toc(e,a,dt,6);if(d>6.5)jdi(e,a,7);if(e.t<=0){e.st='boda';e.t=9;e.vk=0;e.bod=[]}return true}
  if(e.st=='boda'){toc(e,a,dt,4);if(d>6)jdi(e,a,6);else if(d<2.5)jdi(e,a+PI,4);e.vk-=dt;const l=volne(e.noz||0);if(e.vk<=0&&e.bod.length<n+1){e.vk=.42;const i=l[e.bod.length%l.length],k=.44,q=[h.x+h.vx*k*.8,h.z+h.vz*k*.8],b=atan2(q[0]-e.x,q[1]-e.z),v=min(7.2,hypot(q[0]-e.x,q[1]-e.z)),x=e.x+sin(b)*v,z=e.z+cos(b)*v;lah('bodn',x,z,.44,{r:1.6});e.bod.push({i,x,z,t:0,m:.44*1.6});ruch('nap',e)}
   for(const q of e.bod)q.t+=dt;const q=e.bod.at(-1);if(e.bod.length>n&&q.t>q.m){e.st='uvizla';e.t=2.1;e.uv={i:q.i,x:q.x,z:q.z,hp:e.hp};ruch('sykot')}return true}
  if(e.st=='uvizla'){/* zabodnutá noha drží: úder lopatou nebo souvislá palba ji odsekne */const u=e.uv;if(u&&u.hp-e.hp>e.max*.055)usekni(e);else if(e.t<=0){e.uv=null;odd(e,.5)}return true}}
 if(e.ak=='klec'){if(e.st=='nap'&&!e.sev){toc(e,a,dt,8);if(e.t<=0){e.st='let';e.t=e.nt=.9;e.x0=e.x;e.z0=e.z;[e.tx,e.tz]=C.vArene(h.x+h.vx*.25,h.z+h.vz*.25,1.4);lah('skok',e.tx,e.tz,.9/1.6,{r:2.7,nic:1});ruch('uskok')}return true}
  if(e.st=='let'){const p=1-max(0,e.t)/e.nt;e.x=e.x0+(e.tx-e.x0)*p;e.z=e.z0+(e.tz-e.z0)*p;e.y=sin(p*PI)*3.4;e.nehm=.05;if(e.t<=0){e.y=0;e.nehm=0;C.otres(1.1);ruch('kosti');ruch('zabod');C.kour(e.x,.2,e.z,12,1,'#b8b0a4',8);if(D(e,h)<2.7)C.rana(e.x,e.z,e.u);e.sev=1;nap(e,.5,4.4,true,'sevri')}return true}
  if(e.st=='nap'){toc(e,a,dt,e.t>.15?10:0);if(e.t<=0){e.sev=0;e.st='utok';e.t=.2;ruch('sek')}return true}
  if(e.st=='utok'){e.wx=sin(e.a)*12;e.wz=cos(e.a)*12;if(!e.zas&&d<e.r+1.7){e.zas=1;if(C.uder(e)=='par')return true}if(e.t<=0)odd(e,1)}
  if(e.st=='utok')return true}
 return false},
// Kat: každý sek nechá v podlaze řez. Výpad (červený) a poprava (zlatá); úder do země všechny řezy otevře, odražená poprava je zhasí.
kat(e,dt,d,a,c){const G=C.G,h=G.h;if(e.seky)for(const r of e.seky)r.t+=dt;
 if(e.st=='jde'&&e.t<0&&(e.novy2||R()<.5)){e.i=0;const pl=(e.seky||[]).length>=4;e.ak=e.novy2?'vypad':pl||e.ak=='vypad'?'popr':'vypad';e.novy2=0;nap(e,e.ak=='popr'?.85:.5,e.ak=='popr'?6.4:0,e.ak=='popr',e.ak);if(e.ak=='vypad'){e.a=a;pruh(e.x,e.z,a,11,2.2,.5*1.3/1.6,{od:e})}return true}
 if(e.ak=='vypad'){if(e.st=='nap'){if(e.t<=0){e.st='utok';e.t=.34;e.x0=e.x;e.z0=e.z;ruch('sek')}return true}
  if(e.st=='utok'){e.wx=sin(e.a)*30;e.wz=cos(e.a)*30;if(e.t<=0||e.nz==1&&e.t<.25){rez(e,e.x0,e.z0,e.a,max(3,hypot(e.x-e.x0,e.z-e.z0)+2.4));e.vx*=.2;e.vz*=.2;if(++e.i<3){e.st='nap';nap(e,.42,0,false,'vypad');e.a=atan2(h.x-e.x,h.z-e.z);pruh(e.x,e.z,e.a,11,2.2,max(.5,.42*1.3)/1.6,{od:e})}else odd(e,.9)}return true}}
 if(e.ak=='popr'){if(e.st=='nap'){toc(e,a,dt,e.t>.16?8:0);if(d>4.4)jdi(e,a,4.6);if(e.t<=0){e.st='utok';e.t=.17;ruch('sek')}return true}
  if(e.st=='utok'){if(d>2.6){e.wx=sin(e.a)*15;e.wz=cos(e.a)*15}if(!e.zas&&d<5.2&&abs(uh(a-e.a))<1.1){e.zas=1;if(C.uder(e)=='par'){zhas(e);return true}}if(e.t<=0){const x=e.x+sin(e.a)*2.6,z=e.z+cos(e.a)*2.6;C.dopad(x,z,6);trhliny(e,x,z,e.a,3,5);otevri(e);odd(e,1.2)}return true}}
 // řezy nechává i obyčejná série; dopad skoku je úder do země
 if(e.st=='utok'&&e.ak=='komb'&&e.t<=dt&&!e.rzT){e.rzT=1;const b=e.a+(e.i%2?.5:-.5);rez(e,e.x-sin(b)*1.5+sin(e.a)*1.5,e.z-cos(b)*1.5+cos(e.a)*1.5,b,6.5)}if(e.st!='utok')e.rzT=0;
 if(e.st=='skok'&&e.t<=dt*1.5&&!e.skO){e.skO=1;otevri(e)}if(e.st!='skok')e.skO=0;
 return false}};
const pocet=b=>{let n=0;for(let i=0;i<4;i++)if(b>>i&1)n++;return n},volne=b=>[0,1,2,3].filter(i=>!(b>>i&1));
function usekni(e){const u=e.uv;if(!u)return;e.uv=null;e.noz=(e.noz||0)|1<<u.i;e.st='omr';e.t=2.3;ruch('lustr');ruch('kosti');ruch('sykot');C.stopni(.07);C.otres(1.1);C.zran(e,e.max*.03,0,0,{past:1});
 if(!C.sim){C.jiskry(u.x,1,u.z,20,'#efe6d0',15);for(let i=0;i<7;i++)C.fy.kus('kuStrep',u.x+(R()-.5),.6+R()*1.6,u.z+(R()-.5),(R()-.5)*7,2+R()*4,(R()-.5)*7,.2+R()*.16,26)}
 if(pocet(e.noz)>3){e.t=4.2;C.ui.vzal('She has no legs left',true);C.G.casy.push({boss:1,t:12,f:()=>{if(!e.dead&&!e.klek){e.noz=0;ruch('kosti')}}})}else C.ui.vzal(['One leg down','Two legs down','Three legs down'][pocet(e.noz)-1])}
// řez v podlaze: neškodí, dokud ho úder do země neotevře; víc než sedm jich nezůstane
function rez(e,x,z,a,l){const L=e.seky||(e.seky=[]);L.push({x,z,a,l,t:0});if(L.length>7)L.shift();ruch('kamen')}
function otevri(e){const L=e.seky;if(!L?.length)return;L.forEach((r,i)=>pruh(r.x,r.z,r.a,r.l,1.7,.62+i*.07,{od:e,rz:1}));e.seky=[];ruch('plamen');C.otres(.6)}
function zhas(e){const L=e.seky;if(!L?.length)return;if(!C.sim)for(const r of L)for(let i=0;i<r.l;i+=1.2)C.kour(r.x+sin(r.a)*i,.2,r.z+cos(r.a)*i,1,.6,'#8a8f96',2);e.seky=[];ruch('led');C.ui.vzal('The floor goes cold')}
// lopata: maska na zemi a zabodnutá noha
function lopata(h,uv,ds,sh){const e=C.G.boss;if(!e||e.dead)return;const m=e.msk;if(m?.st=='zem'&&m.t>.6&&!sh.has(m)&&uv(m,D(m,h)-.9,ds+.3)){sh.add(m);m.st='let';m.t=0;ruch('parir');ruch('lustr');C.stopni(.06);C.otres(.7,h.a);C.vy.vrat(15)}
 const u=e.uv;if(u&&!sh.has(u)&&uv(u,D(u,h)-1.1,ds+.4)){sh.add(u);usekni(e)}}
return{zacni,krok,vzdy,konec,zadrz,F2,lopata,vzduch,usekni,je:e=>!!MDL[e.k]}}
