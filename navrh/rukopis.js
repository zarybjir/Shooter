// Rukopis zbraní: plamen u ústí, nábojnice, kouř z hlavně, kop kamery, dopad podle materiálu cíle a stopa na zemi i na zdi. Pravidla se tu nemění, jen se kreslí.
// Tvary mají hranu a směr (ostre.js). Plamen trvá dva až tři snímky a je bělavě teplý, barva zbraně je jen v jeho lemu. Červená a zlatá patří útokům nepřátel.
import{R,sin,cos,atan2,hypot,min,max,abs,exp,PI,floor}from'./pomoc.js';import{D}from'./castice.js';import{Z}from'./efekty.js';import{O}from'./ostre.js';import{ruch}from'./zvuk.js';
// kop: z = ráz zbraně dozadu, n = zdvih hlavně, b = škubnutí do strany, t = zapření trupu, k = posun kamery (jednotky světa)
export const KOP={brok:{z:1.5,n:1.5,b:.7,t:1.5,k:.24},revo:{z:.9,n:2,b:.5,t:.7,k:.11},samo:{z:.4,n:.16,b:1.1,t:.22,k:.026},kuse:{z:1.2,n:.3,b:.3,t:.8,k:.1},kadi:{z:1.2,n:1,b:.6,t:1.2,k:.16},puska:{z:2.1,n:1.7,b:.8,t:2.1,k:.36},svice:{z:.05,n:0,b:.2,t:.05,k:0},hromn:{z:.7,n:.9,b:.8,t:.6,k:.07},
zebro:{z:.5,n:.6,b:.3,t:.6,k:.05},roj:{z:.2,n:.2,b:.9,t:.15,k:.012},pila:{z:1.3,n:.4,b:1.2,t:1.1,k:.13},pist:{z:1.7,n:.5,b:.3,t:1.5,k:.2},lebk:{z:1.3,n:1,b:.6,t:1.2,k:.15},slzy:{z:.5,n:.7,b:.5,t:.45,k:.05},dvoj:{z:.55,n:.9,b:1,t:.35,k:.045},harp:{z:1.5,n:.6,b:.4,t:1.2,k:.15},flas:{z:.5,n:.5,b:.3,t:.6,k:.03},kosa:{z:0,n:0,b:0,t:0,k:.05},
hreb:{z:.75,n:.2,b:.5,t:.4,k:.05},cep:{z:.2,n:.2,b:.4,t:.4,k:.04},zvek:{z:.3,n:.5,b:.4,t:.4,k:0},mozd:{z:1.5,n:2,b:.4,t:1.9,k:.22},luk:{z:.9,n:.15,b:.3,t:.7,k:.08},lucr:{z:.04,n:0,b:.1,t:0,k:0},flin:{z:.3,n:.15,b:.9,t:.2,k:.02},cibu:{z:.5,n:.5,b:.3,t:.5,k:.03},sekr:{z:.5,n:.6,b:.4,t:.8,k:.06},bic:{z:.4,n:.3,b:.5,t:.7,k:.05},zalm:{z:.1,n:.2,b:.3,t:.1,k:0},ladi:{z:.5,n:.8,b:.6,t:.4,k:.05}};
// z čeho je cíl: podle toho z něj při zásahu odlétají úlomky, cákance, jiskry nebo cáry mlhy
const MAT={kostra:'kost',strel:'kost',drobek:'kost',lebka:'kost',pes:'kost',hrac:'kost',duch:'duch',vdova:'duch',bvdo:'duch',sbor:'duch',odlitek:'kov',potap:'kov',zvonik:'kov',zvoboss:'kov',marg:'kov',kat:'kov',solna:'kamen',lihen:'hniloba',plivac:'hniloba',nafouk:'hniloba'};
export const latka=e=>MAT[e.k]||'maso';
// zbraně, které jen narazí: jejich zásah nesvítí
const NESVITI=new Set(['kuse','luk','bic','zebro','sekr','zalm','cibu','mec','palc','srpy']);
const TEP='#ffe3c0',BILA='#fff4e2';
export function rukopis(C){let tD=0;const E=()=>C.ef,F1=()=>C.fp,p=(...a)=>C.ef.p(...a),N=n=>C.ef.N(n),os=(...a)=>C.ef.os.pust(...a),ohyb=(...a)=>C.ef.ohyb(...a);
// částice do výseče: a směr, sir šířka, v rychlost
const rozstrik=(ty,x,y,z,a,sir,n,v,c,s0,s1,g=14,L=.35,o=1,st=.034)=>{for(let i=N(n);i--;){const b=a+(R()-.5)*sir,q=v*(.35+R()*.85);p(ty,x,y,z,sin(b)*q,R()*v*.34,cos(b)*q,L*(.6+R()*.8),s0*(.6+R()*.7),s1,c,o,g,1.3,0,0,st,(R()-.5)*16)}};
// ---------- ústí ----------
// jazyk plamene od ústí: l délka, w šířka, m trvání, o odklon od směru
const jazyk=(u,a,l,w,c,m,k,o=0,zd=0)=>{const b=a+o;l*=k*(.85+R()*.3);os(O.jazyk,u.x-sin(b)*.05*k,u.y,u.z-cos(b)*.05*k,w*k,u.x+sin(b)*l,u.y+zd*l,u.z+cos(b)*l,w*k,c,m,{v:2.2})};
const hvezda=(u,a,r,n,c,m,k,ty=O.hvezda,f=.12)=>os(ty,u.x+sin(a)*f*k,u.y,u.z+cos(a)*f*k,r*k,u.x+sin(a)*(f+1)*k,u.y,u.z+cos(a)*(f+1)*k,r*k,c,m,{k:n});
// krátký chomáč kouře vyfouknutý dopředu, zbytek táhne z hlavně nit (dym)
const puf=(u,a,n,v,s,c,k,kr=.34,sir=.5,te=0)=>{/* při husté palbě se kouř sám ubere, jinak se vrství a zdržuje */for(let i=N(n/(1+Math.max(0,C.ef.cs.zt-7)*.14));i--;){const b=a+(R()-.5)*sir,q=v*(.35+R()*.8);p(D.kour,u.x+sin(a)*.25*k,u.y,u.z+cos(a)*.25*k,sin(b)*q,.3+R()*.6,cos(b)*q,.45+R()*.45,s*.3*k,s*(.8+R()*.5)*k,c,kr*(F1()?.45:1),-.35,3.6,.12,i*.008,0,(R()-.5)*3,te)}};
// studený výdech: pár vláken stlačeného vzduchu a ohnutý obraz před ústím
const dech=(u,a,l,w,c,m,k,sil=1)=>{os(O.vzduch,u.x,u.y,u.z,w*.25*k,u.x+sin(a)*l*k,u.y,u.z+cos(a)*l*k,w*k,c,m,{v:1.6});if(sil)ohyb(u.x+sin(a)*.5*k,u.y,u.z+cos(a)*.5*k,l*.55*k,sil,m*1.4)};
// prach od nohou, který zvedne silný výstřel
const prachP=(x,z,a,sir,n,v)=>{if(!F1())for(let i=N(n);i--;){const b=a+(R()-.5)*sir,q=v*(.6+R()*.8);p(D.kour,x+sin(b)*.5,.14,z+cos(b)*.5,sin(b)*q,.2,cos(b)*q,.55+R()*.45,.14,.75,'#9a8f80',.3,0,3,.1,0,0,(R()-.5)*2)}};
const USTI={
brok(u,a,c,k){const l=C.zb().s.roz*1.25;os(O.vejir,u.x,u.y,u.z,.05*k,u.x+sin(a)*2.5*k,u.y,u.z+cos(a)*2.5*k,(.55+l)*k,c,.06,{k:3.2,v:1.6});hvezda(u,a,.32,5,c,.036,k);puf(u,a,5,9,.64,'#9d938a',k,.42,.8);rozstrik(D.jiskra,u.x,u.y,u.z,a,.88,6,19,BILA,.026,.008,9,.2)},
revo(u,a,c,k){hvezda(u,a,.45,5,c,.042,k);jazyk(u,a,1.25,.18,c,.048,k);puf(u,a,2,6,.4,'#b0a9a4',k,.3,.3)},
samo(u,a,c,k){const n=C.zb().nab;jazyk(u,a,.78+.19*(n%3),.105,c,.034,k,(n%2?1:-1)*.16);if(R()<.3)rozstrik(D.jiskra,u.x,u.y,u.z,a,.5,1,17,BILA,.02,.008,8,.16)},
dvoj(u,a,c,k,c2){const s=C.zb().nab%2?1:-1;hvezda(u,a,.25,4,s>0?c:c2,.032,k);jazyk(u,a,.95,.12,s>0?c:c2,.036,k,s*.1)},
puska(u,a,c,k){jazyk(u,a,2.65,.21,c,.058,k);for(const s of[-1,1]){jazyk(u,a,.72,.105,c,.038,k,s*1.15);puf(u,a+s*1.25,2,7,.48,'#a5a9ac',k,.36,.3)}puf(u,a,3,11,.56,'#a5a9ac',k,.36,.3);prachP(u.x,u.z,a,5.4,9,5)},
flin(u,a,c,k){const n=C.zb().nab;hvezda(u,a,.34,n%2?4:3,c,.034,k,O.zasah);dech(u,a,1.1,.26,c,.09,k,n%3?0:.5)},
hreb(u,a,c,k){dech(u,a,.9,.3,'#dfe6ea',.07,k,.5);hvezda(u,a,.3,4,c,.034,k,O.zasah);puf(u,a+1.9,2,4,.3,'#cfd3d6',k,.34,.5,0)},
// tětiva: nic nehoří, jen třísky, prach z tětivy a pohnutý vzduch
kuse(u,a,c,k){dech(u,a,1.5,.3,'#e8efe9',.11,k,.7);rozstrik(D.ulomek,u.x,u.y,u.z,a+PI,2.2,3,4,'#8a6a48',.045,.03,18,.45);},
luk(u,a,c,k){dech(u,a,1.9,.34,'#eef2dc',.14,k,.8);},
harp(u,a,c,k){dech(u,a,1.6,.4,c,.12,k,1);puf(u,a,4,8,.5,'#b9c4cc',k,.34,.6,0);rozstrik(D.kapka,u.x,u.y,u.z,a,.9,7,9,'#9fc4d8',.04,.03,18,.45)},
kadi(u,a,c,k){jazyk(u,a,.9,.3,c,.06,k);puf(u,a,8,8,.75,'#8f8496',k,.46,.7);rozstrik(D.uhlik,u.x,u.y,u.z,a,.9,7,8,'#ffdcb8',.04,.015,2,.5)},
mozd(u,a,c,k){jazyk(u,a,1.25,.34,c,.07,k,0,1);hvezda(u,a,.7,6,c,.05,k);puf(u,a,9,6,.95,'#948b82',k,.46,1.1);prachP(C.G.h.x,C.G.h.z,a,6.3,10,5)},
// lebky z čelisti: vyplivnuté duše a kostní prach
lebk(u,a,c,k){for(const o of[-.45,0,.4])os(O.duse,u.x+sin(a+o)*(1.2+R()*.5)*k,u.y,u.z+cos(a+o)*(1.2+R()*.5)*k,.03*k,u.x,u.y,u.z,.2*k,c,.1,{v:-2.5});hvezda(u,a,.5,6,c,.05,k,O.zasah);puf(u,a,5,8,.6,'#cfc4a8',k,.4,.8,0);rozstrik(D.ulomek,u.x,u.y,u.z,a,1.1,5,9,'#e6dac0',.05,.04,18,.5)},
slzy(u,a,c,k){hvezda(u,a,.5,7,'#d8f2ff',.05,k,O.zasah);puf(u,a,4,7,.5,'#d4e4ec',k,.34,.4,0);rozstrik(D.uhlik,u.x,u.y,u.z,a,.5,4,8,'#d8f6ff',.03,.01,4,.35)},
roj(u,a,c,k){if(R()<.4)puf(u,a,1,3,.3,'#8f8a5a',k,.3,.8,0);rozstrik(D.kapka,u.x,u.y,u.z,a,1.4,1.4,6,'#b9a24a',.022,.02,14,.35)},
pila(u,a,c,k){rozstrik(D.jiskra,u.x,u.y-.2,u.z,a+PI*.8,1.1,16,16,BILA,.028,.008,16,.28);hvezda(u,a,.4,5,c,.045,k,O.zasah);puf(u,a+PI*.7,3,5,.4,'#8d8c8a',k,.34,.6,0)},
pist(u,a,c,k){for(const o of[-.32,0,.32])dech(u,a+o,2.3,.5,'#efeaff',.16,k,o?0:1.6);puf(u,a,7,13,.5,'#d9d4dc',k,.26,.9,0);prachP(u.x,u.z,a,1.4,9,10)},
ladi(u,a,c,k){for(let i=0;i<2;i++)dech(u,a,1+i*.5,.34+i*.14,c,.1+i*.04,k,i?0:.9);hvezda(u,a,.3,4,c,.04,k,O.zasah)},
hromn(u,a,c,k){hvezda(u,a,.62,8,'#cfe0ff',.05,k,O.zasah);rozstrik(D.jiskra,u.x,u.y,u.z,a,2,5,15,'#dfe9ff',.026,.008,4,.18)},
zebro(u,a,c,k){dech(u,a,1,.3,'#efe6d2',.09,k,0);rozstrik(D.ulomek,u.x,u.y,u.z,a,1.2,2,4,'#d8ccb4',.035,.03,16,.4)},
sekr(u,a,c,k){dech(u,a,1.1,.3,'#dfe8ee',.09,k,0)},
flas(u,a){rozstrik(D.kapka,u.x,u.y,u.z,a,1.2,4,5,'#86a83a',.035,.03,18,.45)},cibu(u,a){rozstrik(D.ulomek,u.x,u.y,u.z,a,1.2,4,4,'#5a4634',.05,.04,18,.45)},
zalm(u,a,c,k){dech(u,a,.7,.25,c,.08,k,0)},lucr(){},cep(){},bic(){},zvek(){},kosa(){},svice(){},mec(){},palc(){},srpy(){}};
// sil 1 = zásobník po dokonalém přebití, 2 = poslední rána zásobníku: plamen je větší, delší a letí z něj jiskry
function usti(w,u,a,sil=0){if(C.sim)return;const k=F1()?.3:1,c=w.s.bar;USTI[w.id](u,a,c,k*(1+.26*sil),w.s.bar2);if(sil){rozstrik(D.jiskra,u.x,u.y,u.z,a,sil>1?1.5:.8,sil>1?14:5,sil>1?26:20,BILA,.03*(k<1?.6:1),.008,8,.26);if(sil>1){jazyk(u,a,DYM[w.id]?2.2:1.2,.24,c,.075,k);hvezda(u,a,1.05,8,BILA,.055,k,O.zasah);ohyb(u.x+sin(a)*.6*k,u.y,u.z+cos(a)*.6*k,1.5*k,.9,.16)}}const d=DYM[w.id];if(d){ka.t=d;ka.id=w.id}}
// ---------- kouř z hlavně: nit, která stoupá tam, kde hlaveň před chvílí byla ----------
const DYM={brok:.75,revo:.6,samo:.55,dvoj:.45,puska:1.1,mozd:.9,kadi:.9,hreb:.25},ka={t:0,id:'',n:[],d:0};
function kresliDym(dt){const n=ka.n;ka.t-=dt;ka.d-=dt;const u=C.usti;if(ka.t>0&&u&&C.zb().id==ka.id&&u.id==ka.id&&u.fp==C.fp&&ka.d<0&&C.G.h.sk<=0){ka.d=.035;const k=C.fp?.3:1;n.push({x:u.x,y:u.y,z:u.z,t:0,a:min(1,ka.t*2.4),f:C.cas0*13,k});if(n.length>26)n.shift()}
 for(const q of n){q.t+=dt;q.y+=(1.5-q.t*.5)*q.k*dt;const v=(.25+2.2*q.t)*q.k;q.x+=(sin(q.f+q.t*3)*v+.25*q.k)*dt;q.z+=cos(q.f*.8+q.t*2.6)*v*dt}while(n.length&&n[0].t>.85)n.shift();
 const f=q=>q.a*(1-q.t/.85)*min(1,q.t*14+.25)*.6,s=q=>(.02+.11*q.t)*q.k;if(n.length)n[0].a=0;for(let i=1;i<n.length;i++){const a=n[i-1],b=n[i];if(hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.9)C.ef.os.dej(O.dym,a.x,a.y,a.z,s(a),b.x,b.y,b.z,s(b),'#d8d2ca',1,f(a),.3,f(b))}}
// ---------- nábojnice: vyletí, cinknou a zůstanou chvíli ležet ----------
let nab=[],cinkT=0,zasT=0;const NAB={brok:['nabojnice',1.15],samo:['mosaz',.8],dvoj:['mosaz',.9],puska:['mosaz',1.7]};
function vyhod(id,x,y,z,a,q=1){const d=NAB[id],k=F1()?.6:1;if(nab.length>44)nab.shift();nab.push({d:d[0],s:d[1]*k,x,y,z,vx:-cos(a)*(2.6+R()*1.6)*q-sin(a)*(.6+R()),vz:sin(a)*(2.6+R()*1.6)*q-cos(a)*(.6+R()),vy:(3.6+R()*1.6)*q,u:R()*6,w:(R()<.5?-1:1)*(16+R()*14),a:R()*6.28,t:6+R()*2,n:0})}
function kresliNab(dt){if(!nab.length)return;const S=C.S;for(const n of nab){n.t-=dt;if(!n.lez){n.vy-=20*dt;const px=n.x,pz=n.z;n.x+=n.vx*dt;n.y+=n.vy*dt;n.z+=n.vz*dt;n.u+=n.w*dt;if(S.pev(n.x,n.z)){n.x=px;n.z=pz;n.vx*=-.4;n.vz*=-.4}
   if(n.y<.045){if(S.dl(n.x/2|0,n.z/2|0)==8){if(n.y<-4)n.t=0;continue}n.y=.045;const t=C.cas0;if(n.n<2&&n.vy<-1.6&&abs(t-cinkT)>.15){cinkT=t;ruch('nabojnice',{x:n.x,z:n.z})}n.n++;n.vy*=-.4;n.vx*=.55;n.vz*=.55;n.w*=.6;if(n.vy<.7){n.lez=1;n.u=PI/2}}}
  C.F[n.d].dej(n.x,n.y,n.z,n.s*min(1,n.t*2),n.u,n.a,0)}nab=nab.filter(n=>n.t>0)}
// ---------- výstřel: nábojnice (kop kamery je v pocit.js); volá ho strel v hra.js ----------
function vystrel(w,h){if(C.sim)return;if(!NAB[w.id])return;const ven=()=>{const a=h.a,u=C.usti&&C.usti.id==w.id&&C.usti.fp==C.fp?C.usti:null,k=F1()?.35:.95;vyhod(w.id,u?u.x-sin(a)*k:h.x,u?u.y-.05:1.3,u?u.z-cos(a)*k:h.z,a)};w.id=='puska'?C.G.casy.push({t:.34,f:ven}):ven()}
// ---------- dopad ----------
// co odletí z těla po směru rány; d = síla rány
function zasazen(e,a,d,k,o={}){if(C.sim)return;const t=C.ef.cs.t,tik=o.tik||d<.25;if(t<(e.zsT||0))e.zsT=0;if(tik&&t-(e.zsT||-9)<.25)return;if(t-(e.zsT||-9)<.03&&!o.krit)return;e.zsT=t;const s=e.s||1,x=e.x-sin(a||0)*e.r*.3,z=e.z-cos(a||0)*e.r*.3,y=(e.mala?.55:1.3)*(F1()?.95:1.1)*s+(e.y||0)*.5,f=F1()?.6:1,q=min(1,.3+d*.13)*(o.krit?1.9:1)*(tik?.35:1),b=Number.isFinite(a)?a:R()*6.28,m=latka(e),v=7+min(10,k*.9)+(o.krit?5:0);
 if(!tik)C.best?.rana(e,b,.045+.05*min(1,q),m=='kost'||m=='kov'||m=='kamen');
 if(m=='kost'){/* skutečné střepy, které zůstanou ležet a dají se odkopnout */if(!tik&&q>.55)for(let i=0;i<1+q*1.3;i++){const c=b+(R()-.5)*1.1,w=(3+R()*6)*(.7+.3*q);C.fy.kus('kuStrep',x,y+(R()-.5)*.4,z,sin(c)*w,2+R()*3.5,cos(c)*w,(.06+R()*.07)*(e.mala?.7:1),7)}rozstrik(D.ulomek,x,y,z,b,1.3,5+9*q,v*1.1,R()<.5?'#f0e4ca':'#d6c59c',.1*f,.07,20,.8);if(!tik)puf({x,y,z},b,2+2*q,7,.42*f,'#9c8f76',1,.38,.9,0)}
 else if(m=='kov'){rozstrik(D.jiskra,x,y,z,b+PI,1.9,4+8*q,15,BILA,.03*f,.008,22,.34);if(!tik)puf({x,y,z},b,1,3,.3*f,'#8d8c8a',1,.24,1,0)}
 else if(m=='kamen'){rozstrik(D.ulomek,x,y,z,b+PI,2,4+6*q,8,'#cfc8c4',.08*f,.05,22,.7);puf({x,y,z},b+PI,2+q*2,4,.5*f,'#c8c2bc',1,.38,1.6,0)}
 else if(m=='duch'){if(!tik)for(let i=0;i<2;i++){const c=b+(R()-.5)*1.2,l=.8+R()*.7;os(O.duse,x+sin(c)*l,y+.2,z+cos(c)*l,.05,x,y,z,.17*f,'#a8d4ee',.2+R()*.1,{v:-.8})}rozstrik(D.uhlik,x,y,z,b,1.6,2+4*q,6,'#cfe8f8',.035*f,.01,-1,.6)}
 else{const h=m=='hniloba';rozstrik(D.kapka,x,y,z,b,1.1,4+8*q,v*.95,h?'#5c6418':'#2c0608',.05*f,.045,24,.7,1,.05);if(!tik){puf({x,y,z},b,1.4*q,5,.4*f,h?'#4a4c1c':'#24090b',1,.4,.7,0);if(q>.55&&R()<.5)stopaZ(Z.cakanec,e.x+sin(b)*(1+R()*.6),e.z+cos(b)*(1+R()*.6),.5+.35*q,b,7,h?'#4a5014':'#26060a',.9)}}
 if(o.krit)krit(e,x,y,z,b,f)}
// smrt: všechno, co z těla zbylo, vyletí po směru poslední rány a na zemi po něm zůstane protažená skvrna
let padT=-9;function padl(e,a){if(C.sim||!Number.isFinite(a))return;const m=latka(e),f=F1()?.6:1,s=(e.s||1)*(e.mala?.6:1),q=min(1.6,.6+(e.rD||0)*1.4),x=e.x,z=e.z,y=1.2*s,kost=m=='kost';/* víc mrtvých naráz má jen jeden velký záblesk */const t=C.ef.cs.t,prv=abs(t-padT)>.07;if(prv)padT=t;if(!C.klid&&!C.klidE&&!NESVITI.has(C.strz?.w?.id))hvezda({x,y:y+.2,z},a,(prv?.9:.45)*s,11,BILA,prv?.052:.04,F1()?.34:1,O.puk,0);if(prv&&!C.klid&&!C.klidE)ohyb(x,y,z,1.55*s*f,.56,.14);
 // Směr poslední rány je patrný i při zásahu celé skupiny.
 if(m=='duch'){
  for(let i=0;i<5;i++){
   const b=a+(i-2)*.24,v=(2.6+.6*i)*q;
   p(D.duch,x,y+.08*i,z,sin(b)*v,1.1+.36*i,cos(b)*v,.35+.055*i,.14*s*f,.035,'#b4d7ed',.65,0,2,.15)
  }
  return
 }
 if(m=='kov')rozstrik(D.jiskra,x,y,z,a,.76,6,16*q,'#ffb96a',.038*f,.008,14,.32);
 if(kost)for(let i=0;i<3+5*q*s;i++){const c=a+(R()-.5)*1.5,w=(3+R()*8)*q;C.fy.kus('kuStrep',x+(R()-.5)*.4,y*(.5+R()*.8),z+(R()-.5)*.4,sin(c)*w,2.5+R()*4,cos(c)*w,(.07+R()*.1)*s,10)}
 if(m=='maso'||m=='hniloba'){const c=m=='maso'?'#2c0608':'#5c6418';rozstrik(D.kapka,x,y,z,a,1.5,20*q*s,15*q,c,.06*f,.05,22,.9,1,.05);rozstrik(D.ulomek,x,y,z,a,1.6,6*q,8,c,.09*f,.07,22,.8);for(let i=0;i<2;i++)stopaZ(Z.cakanec,x+sin(a)*(1.1+i*1.3)*q,z+cos(a)*(1.1+i*1.3)*q,(1.15-.3*i)*s,a+(R()-.5)*.5,11,m=='maso'?'#26060a':'#4a5014',.95)}
 else rozstrik(kost?D.ulomek:m=='kov'?D.jiskra:D.ulomek,x,y,z,a,1.25,(m=='kov'?11:18)*q*s,14,kost?'#efe3c8':m=='kov'?BILA:'#cfc8c4',.1*f,.06,20,.9);
 puf({x,y,z},a,7*s,10*q,.85*f*s,m=='maso'?'#4a1a1c':m=='hniloba'?'#5a5c24':'#a2967e',1,.5,1.1,0)}
// kritický zásah: dlouhý bílý průstřel, hvězdice přes celou postavu a ohnutý vzduch
function krit(e,x,y,z,b,f){const t=C.ef.cs.t;if(abs(t-(e.krO||-9))<.09)return;e.krO=t;const id=C.strz?.w?.id;if(NESVITI.has(id)){/* bez světla: víc třísek a prachu */rozstrik(D.ulomek,x,y,z,b,1,14,16,'#e6dac0',.1*f,.05,20,.8);puf({x,y,z},b,5,11,.6*f,'#a2967e',1,.45,.8,0);ohyb(x,y,z,1.3*f,.6,.14);return}if(id=='revo'){hvezda({x,y,z},b,1.15,4,BILA,.075,F1()?.35:1,O.kriz,0);rozstrik(D.jiskra,x,y,z,b,.7,10,24,BILA,.034*f,.008,14,.28);ohyb(x,y,z,1.5*f,.6,.14);return}if(id=='brok'||id=='puska'){rozstrik(D.jiskra,x,y,z,b,1,12,24,BILA,.034*f,.008,14,.28);ohyb(x,y,z,1.5*f,.6,.14);if(id=='brok')return}const l=F1()?.8:1.25;os(O.rez,x-sin(b)*l*.7,y,z-cos(b)*l*.7,.12*f,x+sin(b)*l*1.3,y+.1,z+cos(b)*l*1.3,.12*f,BILA,.075);hvezda({x,y,z},b,1.25,9,BILA,.09,F1()?.35:1,O.zasah,0);rozstrik(D.jiskra,x,y,z,b,.7,10,24,BILA,.034*f,.008,14,.28);ohyb(x,y,z,1.5*f,.6,.14)}
// stopa na zemi po směru rány, sama vybledne
const stopaZ=(ty,x,z,r,a,m,c,k=1)=>{if(C.sim||C.S.dl(x/2|0,z/2|0)==8)return;E().kresba(ty,x,z,r,m,c,k,0,PI-a)};
// záblesk zbraně na cíli: krátký, ostrý, otočený po směru rány
const bod=(x,y,z,a,r,n,c,m=.06)=>hvezda({x,y:y+(F1()?0:.28),z},a,r,n,c,m,F1()?.34:1,O.zasah,0);
// řez přes cíl: b = směr čepele, l = půl délky
const rez=(x,y,z,b,l,w,c,m)=>{const q=F1()?.5:1;y+=.25*q;l*=q;w*=q;os(O.rez,x-sin(b)*l,y,z-cos(b)*l,w,x+sin(b)*l,y,z+cos(b)*l,w,c,m)};
let rezT=-9;const DOPAD={
/* každá zbraň má jiný záblesk: brok drobný bod za každý broček, revolver čtyřcípou jiskru, puška průstřel skrz tělo, kuše a luk nesvítí vůbec */
brok(x,y,z,a){const q=F1()?.4:1;bod(x+(R()-.5)*.35*q,y+(R()-.5)*.7*q,z+(R()-.5)*.35*q,a,.2,3,TEP,.045);rozstrik(D.jiskra,x,y+.2,z,a+PI,1.8,1.5,10,BILA,.02,.008,16,.18)},
revo(x,y,z,a){hvezda({x,y:y+(F1()?0:.28),z},a,.62,4,TEP,.05,F1()?.34:1,O.kriz,0);rozstrik(D.jiskra,x,y+.2,z,a+PI,1.6,4,13,BILA,.024,.008,16,.24)},
samo(x,y,z,a,c){bod(x,y,z,a,.34,4,c,.04)},dvoj(x,y,z,a,c,kr,c2){bod(x,y,z,a,.4,5,R()<.5?c:c2,.045)},flin(x,y,z,a,c){bod(x,y,z,a,.36,5,c,.045)},
kuse(x,y,z,a,c){/* náraz dřeva a železa: třísky, prach a zabodnutý šíp */const q=F1()?.5:1;rozstrik(D.ulomek,x,y+.2,z,a+PI,1.5,6,8,'#9a7850',.07*q,.04,20,.6);rozstrik(D.ulomek,x,y+.2,z,a,.6,5,12,'#8a6a48',.06*q,.04,20,.55);puf({x,y:y+.2*q,z},a,3,7,.42,'#8f8370',q,.4,.7,0)},
luk(x,y,z,a,c){DOPAD.kuse(x,y,z,a,c)},
puska(x,y,z,a,c){/* průstřel: úzký hrot před tělem, za ním dlouhý kužel vyražený druhou stranou */const q=F1()?.4:1,Y=y+.25*q;rez(x+sin(a)*.5,y,z+cos(a)*.5,a,1.9,.1,BILA,.075);os(O.vejir,x-sin(a)*.1,Y,z-cos(a)*.1,.05*q,x+sin(a)*2.3*q,Y,z+cos(a)*2.3*q,.5*q,c,.07,{k:2.2,v:1.8});rozstrik(D.jiskra,x,y,z,a,.7,14,25,BILA,.036,.008,14,.32);ohyb(x,y,z,1.6*q,.6,.16);puf({x,y,z},a,4,9,.6,'#a5a9ac',q,.34,.5)},
hreb(x,y,z,a){bod(x,y,z,a,.45,5,TEP,.05);rozstrik(D.jiskra,x,y+.2,z,a+PI,1.4,2,11,BILA,.022,.008,16,.2)},
harp(x,y,z,a,c){bod(x,y,z,a,.6,6,c,.06);rozstrik(D.kapka,x,y,z,a+PI,1.4,7,9,'#9fc4d8',.045,.04,20,.5)},
slzy(x,y,z,a,c){bod(x,y,z,a,.46,8,'#d8f2ff',.055);trist(x,y,z,a,3);if(R()<.35)E().kresba(Z.mraz,x+sin(a)*.4,z+cos(a)*.4,.8,1.6,c,.6)},
zebro(x,y,z,a){bod(x,y,z,a,.42,5,TEP,.05);rozstrik(D.ulomek,x,y,z,a,2,4,7,'#f0e2c4',.07,.05,20,.55)},
sekr(x,y,z,a,c){rez(x,y,z,a+(R()-.5)+PI/2,.75,.1,'#eef6fa',.06);rozstrik(D.jiskra,x,y+.2,z,a+PI,1.4,4,13,BILA,.028,.008,14,.28)},
roj(x,y,z,a){rozstrik(D.kapka,x,y,z,a,4,2,4,'#b9a24a',.03,.03,16,.45)},
pila(x,y,z,a){rozstrik(D.jiskra,x,.8,z,a+PI*.75,.9,8,18,BILA,.03,.008,18,.36);if(R()<.4)bod(x,.6,z,a,.45,6,TEP,.05)},
pist(x,y,z,a){ohyb(x,y,z,1.3*(F1()?.4:1),1.3,.2);os(O.vzduch,x,y+.2,z,.3,x+sin(a)*1.6,y+.2,z+cos(a)*1.6,.6,'#efeaff',.16,{v:1.5})},
lebk(x,y,z,a,c){bod(x,y,z,a,.5,6,c,.06)},kadi(x,y,z,a){bod(x,y,z,a,.5,6,TEP,.05)},
cep(x,y,z,a){bod(x,y,z,a,.85,7,TEP,.07);rozstrik(D.jiskra,x,y+.2,z,a,1.2,7,14,BILA,.03,.008,16,.32);rozstrik(D.uhlik,x,y+.2,z,a,1.6,4,6,'#ffdcb8',.04,.015,3,.6)},
ladi(x,y,z,a,c){bod(x,y,z,a,.42,8,c,.06);ohyb(x,y,z,1.1*(F1()?.4:1),1.1,.18)},
lucr(x,y,z,a){if(R()<.4)rozstrik(D.uhlik,x,y+.2,z,a+PI,1.6,1.4,4,'#ffe6c4',.032,.01,-.5,.5);if(R()<.25)puf({x,y,z},a,1,2,.3,'#8a8480',1,.2,1,.6)},
bic(x,y,z,a){rozstrik(D.ulomek,x,y+.2,z,a,1.4,4,8,'#b39c74',.05,.03,18,.5);puf({x,y:y+.2,z},a,3,6,.4,'#a89c8a',F1()?.5:1,.4,1.2,0)},
zalm(x,y,z,a,c){bod(x,y,z,a,.34,5,c,.05);rozstrik(D.ulomek,x,y,z,a,2.4,3,5,'#f2ecd8',.07,.05,5,.7)},
kosa(x,y,z,a,c){const t=C.ef.cs.t;if(abs(t-rezT)>.09){rezT=t;rez(x,y,z,a+PI/2+(R()-.5)*.7,.95,.085,'#ffe2f6',.06)}rozstrik(D.jiskra,x,y+.2,z,a+PI/2,.5,4,13,BILA,.026,.008,14,.24)},
// nablízko: krátký řez přes tělo ve směru seku a pár jisker podél čepele, palice nesvítí, jen tupě rozhodí prach (krev a střepy přidá zasazen, řez na těle nablizkoObraz.js)
mec(x,y,z,a,c,kr){rez(x,y,z,a+(R()-.5)*.6,kr?1.15:.8,kr?.1:.07,'#eef4fa',kr?.075:.055);rozstrik(D.jiskra,x,y+.2,z,a,.6,kr?7:2,15,BILA,.024,.008,14,.22)},
srpy(x,y,z,a,c,kr){rez(x,y,z,a+(R()<.5?.8:-.8),kr?.75:.5,.055,'#eafaf2',.05);if(kr)rozstrik(D.jiskra,x,y+.2,z,a,1,4,13,BILA,.022,.008,14,.2)},
palc(x,y,z,a,c,kr){const q=F1()?.5:1;puf({x,y,z},a,kr?6:4,7,.5,'#9a9286',q,.38,1.1,0);ohyb(x,y,z,(kr?1.5:1.1)*q,.8,.13)},
zvek(){},flas(){},mozd(){},cibu(){},svice(){},hromn(){}};
function dopad(w,x,y,z,a,kr){if(C.sim||w.id!='brok'&&C.ef.cs.t-tD<.012&&C.ef.cs.t>=tD)return;tD=C.ef.cs.t;DOPAD[w.id](x,y,z,a,w.s.bar,kr,w.s.bar2)}
// led: krátké ostré úlomky po směru rány, dopadnou o kousek dál a roztají na zemi
function trist(x,y,z,a,n,sir=.9,v=8){if(C.sim)return;const k=F1()?.6:1;for(let i=N(n);i--;){const b=a+(R()-.5)*sir,q=v*(.4+R()*.8);p(D.led,x,y,z,sin(b)*q,1+R()*2.6,cos(b)*q,1.1+R()*.9,(.07+R()*.09)*k,.05*k,'#cfeefb',.95,20,1.4,0,0,0,(R()-.5)*14)}}
// ---------- náraz do zdi nebo předmětu: odštěpek, jiskry zpátky, prach a díra, která zůstane ----------
let diry=[],zab=[];const ZABOD={kuse:['mujsip',2.1,.42],luk:['mujsip',1.6,.8],hreb:['hrebik',1.5,1]};
function naraz(b,x,z,zd,o){if(C.sim)return;const t=C.ef.cs.t,id=b.w?.id,a=atan2(b.vx,b.vz),ty=b.typ;if(ty=='plamen'||ty=='moucha')return;
 const S=C.S,y=b.y+(F1()?0:.25),f=F1()?.55:1,tez=id=='puska'||id=='harp'?2:id=='revo'||id=='kuse'||id=='luk'||ty=='pila'||ty=='sekr'?1.35:id=='brok'||id=='samo'||id=='flin'?.75:1;
 let nx=-sin(a),nz=-cos(a),px=x,pz=z;if(zd){const sx=Math.sign(b.vx),sz=Math.sign(b.vz),zx=S.pev(x+sx*.45,z),zz=S.pev(x,z+sz*.45);if(zx&&(!zz||abs(b.vx)>abs(b.vz))){nx=-sx;nz=0;px=sx>0?floor((x+.45)/2)*2:floor((x-.45)/2)*2+2}else{nx=0;nz=-sz;pz=sz>0?floor((z+.45)/2)*2:floor((z-.45)/2)*2+2}}
 const nA=atan2(nx,nz),led=ty=='led',drevo=o&&/bed|sud|lav|stol|plot|kn|klec|clun/.test(o.typ||'');
 if(zd&&ZABOD[id])zabodni(ZABOD[id][0],px-sin(a)*.5,b.y,pz-cos(a)*.5,a,ZABOD[id][1]*f,null,0,ZABOD[id][2]);
 if(abs(t-zasT)<.008)return;zasT=t;
 if(ty=='vlna'){puf({x,y:.6,z},nA,6,6,.7,'#a59b8a',1,.36,2,0);return}
 hvezda({x:px,y,z:pz},nA,.42*tez,6,led?'#d8f2ff':TEP,.05,f,O.zasah,0);
 rozstrik(D.jiskra,px,y,pz,nA,1.9,drevo?1:5*tez,13,led?'#dff4ff':BILA,.026*f,.008,18,.3);
 if(led)trist(px,y,pz,nA,4,1.6,4);else rozstrik(D.ulomek,px,y,pz,nA,1.7,4*tez,6,drevo?'#8a6540':'#b0a899',.075*f,.05,22,.8);
 puf({x:px,y,z:pz},nA,2*tez,4,.45*f,drevo?'#8f7a60':'#aaa093',1,.36,1.4,0);
 if(zd&&!led&&ty!='kosa'&&ty!='list'){if(diry.length>50)diry.shift();diry.push({x:px+nx*.05,y:b.y,z:pz+nz*.05,a:nA,r:(.17+.05*R())*tez,t:9,f:R()*9})}}
// šíp nebo hřeb, který zůstal trčet ve zdi nebo v těle (e)
// dl = podíl délky proti tloušťce
function zabodni(d,x,y,z,a,s,e,rx=0,dl=1){if(C.sim)return;if(zab.length>26)zab.shift();zab.push({d,x:e?(x-e.x)*.5:x,y,z:e?(z-e.z)*.5:z,a,s,e,rx,dl,t:e?2.6:5,k:1})}
function kresliStopy(dt,na){const X=C.X;for(const q of diry){q.t-=dt;if(na(q.x,q.z,1))X.dira.dej(q.x,q.y,q.z,q.r,q.r,1,0,q.a,q.f,'#15110e',min(.95,q.t*.5))}if(diry.length&&diry[0].t<=0)diry=diry.filter(q=>q.t>0);
 for(const q of zab){q.t-=dt;q.k*=exp(-9*dt);if(q.e&&(q.e.dead||q.e.jam)){q.t=0;continue}const x=q.e?q.e.x+q.x:q.x,z=q.e?q.e.z+q.z:q.z;if(na(x,z,1))C.F[q.d].dej(x,q.y+(q.e?.y||0),z,q.s*max(0,min(1,q.t*3)),q.rx+sin(C.cas0*70)*.12*q.k,q.a+sin(C.cas0*83)*.1*q.k,0,q.s,q.s*q.dl*max(0,min(1,q.t*3)))}if(zab.some(q=>q.t<=0))zab=zab.filter(q=>q.t>0)}
// ---------- nástup sekundárního útoku: nádech dovnitř, krátký bílý záblesk, prach od nohou ----------
function nastup(w,x,z){if(C.sim)return;if(w.s.mel){/* nablízko: odlesk po čepeli a prach stažený k nohám místo nádechu a záblesku */C.nabO.lesk(C.G.h,w,16);for(let i=N(10);i--;){const a=R()*6.283;p(D.kour,x+sin(a)*1.3,.15,z+cos(a)*1.3,-sin(a)*3,.5+R(),-cos(a)*3,.35+R()*.3,.12,.42,'#a59b8a',.28,0,2,.1,0,0,2)}ohyb(x,.8,z,1.5,.6,.16);return}const c=w.s.bar,f=F1(),k=f?.35:1,a=C.G.h.a;hvezda({x,y:1.5,z},a,.95,9,c,.06,k,O.zasah,0);for(let i=0;i<7;i++){const b=i*.9+R()*.5,l=(1.9+R()*.7)*(f?.7:1);os(O.jiskra,x+sin(b)*l,.5+R()*1.6,z+cos(b)*l,.012,x+sin(b)*l*.45,1.3,z+cos(b)*l*.45,.035*(f?.5:1),c,.11,{v:1.1})}
 ohyb(x,1.1,z,2.2*k,1.3,.2);prachP(x,z,a,6.3,12,6)}
// každý snímek: kouř, nábojnice, stopy; přebití revolveru vysype vystřílené nábojnice najednou
let pre0=0;function kresli(dt,na=()=>true){if(C.sim)return;const w=C.zb();if(w.id=='revo'){const q=w.pre>0?1-w.pre/w.s.pre:0;if(q>.2&&pre0<=.2){const h=C.G.h,u=C.usti?.id=='revo'&&C.usti.fp==C.fp?C.usti:{x:h.x,y:1.3,z:h.z};for(let i=0;i<min(8,w.s.nab);i++)vyhod('dvoj',u.x-sin(h.a)*.3+(R()-.5)*.1,u.y-.1,u.z-cos(h.a)*.3+(R()-.5)*.1,h.a+(R()-.5)*3,.45)}pre0=q}kresliDym(dt);kresliNab(dt);kresliStopy(dt,na)}
return{usti,dopad,padl,nastup,rozstrik,vystrel,zasazen,naraz,zabodni,stopaZ,kresli,os,puf,dech,bod,hvezda,trist,prachP,KOP,vymaz(){nab=[];diry=[];zab=[];ka.n=[];ka.t=0}}}
