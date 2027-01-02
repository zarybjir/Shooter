// Herci: pět lidských nepřátel se skenovaným tělem (šermíř, lovec, doktor, kajícník, zvoník). Pohyb berou z knihovny klipů (klipy.js), nohy stojí na zemi (kroky.js).
// Jak to jde za sebou: chůze a postoj podle rychlosti → útok podle stavu z pravidel (čas klipu se natáhne na e.t a e.nt, úder padne přesně s pravidlem) → přechod setrvačností → náklony, hlava, škubnutí rány → nohy inverzní kinematikou.
// Čte stav nepřítele, nic do něj nezapisuje. Volá ho bestiar.js místo přehrávače klipů.
import*as T from'./lib/three.module.min.js';
import{krokuj,noveKroky,natoc,dopady,uh,cl,hl}from'./kroky.js';
import{NOHY}from'./promena.js';import{KL,ZDROJ,IX,NKO,PAN,NOH,PN,poza,smichej,kost,ot,zlom,dojed,noveZbytky,pricti}from'./klipy.js';
const{sin,cos,abs,min,max,PI,hypot,exp,sqrt,atan2}=Math,E=x=>x<=0?0:x>=1?1:1-(1-x)**3,mix=(a,b,t)=>a+(b-a)*t;
const KR=(o={})=>({f:[0,.5],L:2.1,vb:3.2,S:[.62,.38],zd:.13,dos:.46,prah:.12,...o});
// Povaha druhu: klid, chůze, běh a plížení jsou jména klipů, kr krok, ot a tu otáčení těla, drz = jak moc drží pravá ruka zbraň i za chůze, na = stálý přídavek k držení těla [trup dopředu, hlava]
const POV={
 kostra:{klid:'garda',chuze:'chuze',beh:'beh',pliz:'plizi',krci:'krci',kr:KR(),ot:8,tu:15,drz:.9,os:.7,na:[-.03,-.02]},
 strel:{klid:'klid',chuze:'chuze',beh:'beh',pliz:'plizi',krci:'krci',kr:KR(),ot:6,tu:12,drz:0,na:[.1,-.06]},
 doktor:{klid:'klid',chuze:'kracej',beh:'beh',kr:KR({L:1.5,zd:.2,dos:.4,S:[.62,.44]}),ot:5,tu:10,drz:0,na:[.1,-.05]},
 mnich:{klid:'shrb',chuze:'zchuze',beh:'beh',kr:KR({L:1.5,zd:.05,dos:.38,S:[.7,.42]}),ot:5,tu:9,drz:0,na:[0,0]},
 zvonik:{klid:'klid',chuze:'nese',beh:'beh',kr:KR({L:1.4,zd:.16,dos:.4,S:[.68,.5]}),ot:3.6,tu:8,drz:0,na:[.14,0]}};
// Druhé podoby bossů (modely brez2, bvdo2, kat2, zvonik_boss, zvonik_boss2): kreslí je bestiar.js, když má nepřítel e.mdl. tez = jak ztěžka šlape, ryc = rychlost postoje.
Object.assign(POV,{
 brez2:{klid:'klid',chuze:'nese',beh:'beh',kr:KR({L:1.5,zd:.14,dos:.42,S:[.7,.5]}),ot:3.4,tu:8,drz:0,na:[.36,-.32]/* shrbený jako v první fázi, jinak by proměnou povyrostl */,tez:1,ryc:.6},
 bvdo2:{klid:'klid',chuze:'kracej',beh:'chuze',kr:KR({L:1.1,zd:.05,dos:.34,S:[.66,.5]}),ot:4.4,tu:9,drz:0,na:[.04,-.04],tez:0,ryc:.55},
 kat2:{klid:'shrb',chuze:'chuze',beh:'beh',kr:KR({L:1.8,zd:.12,dos:.46,S:[.66,.44]}),ot:4,tu:9,drz:0,na:[-.18,.02],tez:.6,ryc:.6},
 zvonik_boss:{klid:'klid',chuze:'nese',beh:'beh',kr:KR({L:1.1,zd:.13,dos:.36,S:[.72,.54]}),ot:3,tu:7,drz:0,na:[.06,0],tez:1.3,ryc:.5},
 zvonik_boss2:{klid:'klid',chuze:'chuze',beh:'beh',kr:KR({L:1.5,zd:.14,dos:.42,S:[.68,.5]}),ot:3.6,tu:8,drz:0,na:[.08,0],tez:.9,ryc:.55}});
// tři nápřahy každého bosse; podle jména útoku (e.ak nebo e.ut), jinak se střídají podle e.n
export const BOSS_U={brez2:{uder:'sekA',sek:'kos',hod:'hod',haky:'hak',hak:'hak',skus:'drap',skok2:'naraz',beh:'naraz',psi:'kouzlo',_:['sekA','hak','kos']},bvdo2:{jehly:'kouzlo',steh:'hak',prsten:'drap',plac:'drap',led:'kouzlo',bodani:'kouzlo',klec:'naraz',sevri:'drap',_:['drap','kouzlo','hak']},kat2:{komb:'sekN',sek:'sekA',hod:'hod',gil:'sekA',vypad:'bod',popr:'sekA',skok:'naraz',kruh:'hak',_:['sekN','sekA','sekC']},zvonik_boss:{uder:'kos',hod:'hod',slehy:'hod',stah:'hod',brich:'kos',lana:'drap',_:['kos','naraz','drap']},zvonik_boss2:{uder:'kos',hod:'hod',srdce:'naraz',hlava:'naraz',kyvadlo:'hak',slehy:'hod',stah:'hod',brich:'kos',_:['kos','hak','sekA']}};
export const HERCI=new Set(Object.keys(POV));
// Útoky: který klip patří ke kterému útoku. hned = úder padne na konci nápřahu (střela, kouzlo), jinak až v útoku za běhu.
const UTOK={
 // zlatý útok má meč vysoko za hlavou a tělo otevřené, červený je bod: levačka míří na hrdinu, čepel u tváře
 kostra:e=>e.ut==='klam'?{k:'bod'}:e.zl?{k:e.i>0?'sekC':'sekA'}:{k:e.i>0?'sekB':'bod'},
 strel:e=>({k:'luk',hned:1}),
 doktor:e=>({k:{lahve:'hod',kruh:'hod',vlny:'kos'}[e.ut]||'kouzlo',hned:1}),
 mnich:e=>({k:e.ut==='hvezda'?'klek':e.ut==='stit'?'kouzlo':'drap',hned:1}),
 zvonik:e=>({k:e.ut==='noty'?'naraz':'kos',hned:1})};
for(const k in BOSS_U)UTOK[k]=e=>{const u=BOSS_U[k];return{k:u[e.ak]||u[e.ut]||u._[(e.n||0)%3],hned:!(e.dos>0||e.ak==='vypad'||e.ak==='skus')}};
const KON={bod:1.25,sekA:1.2,sekB:1.25,sekC:1.6,sekN:1.1,hod:1.2,kos:.55,naraz:.9,hak:1,drap:1.5,kouzlo:1.3,luk:1.25};
const A_=new Float32Array(PN),B_=new Float32Array(PN),C_=new Float32Array(PN),N_=new Float32Array(PN);
const q1=new T.Quaternion,q2=new T.Quaternion,q3=new T.Quaternion,eu=new T.Euler(0,0,0,'YXZ'),A=new T.Vector3,B=new T.Vector3,D=new T.Vector3,Pn=new T.Vector3,X=new T.Vector3,Y=new T.Vector3,Z=new T.Vector3,M=new T.Matrix4,uchop=new T.Matrix4().makeRotationX(-PI/2);
const smer=(kost,d,pol,out)=>{Y.copy(d).normalize();Z.copy(pol).addScaledVector(Y,-pol.dot(Y)).normalize();X.crossVectors(Y,Z);M.makeBasis(X,Y,Z);return out.setFromRotationMatrix(M).multiply(kost.ri)};
const JM=Object.keys(IX);
function priprav(v,k){const b=v.mesh.skeleton.bones,g=POV[k].kr,kn=n=>b.find(x=>x.name===n),K=v.K={p:0,...noveKroky(2),g:{...g,m:[[0,0],[0,0]]},Z:noveZbytky(),x:new Float32Array(12),vp:new Float32Array(12),c:new Float32Array(12)};v.b=JM.map(kn);v.zem=-v.mesh.geometry.boundingBox.min.y;K.nav=b.filter(x=>/^(Provaz|Srdce|Pav)/.test(x.name)).map((x,i)=>({b:x,i,vis:!x.name.startsWith('Pav'),q:x.name.endsWith('R')?-1:1,rad:+x.name[4]||0,dru:x.name[3],z:0,x:0,vz:0,vx:0,p:null,n:0,u:0,vn:0,vu:0}));
 K.noh=['R','L'].map(s=>{const o={s:kn('Thigh'+s),h:kn('Knee'+s),f:kn('Foot'+s),t:kn('Toe'+s)};o.l1=o.h.position.length();o.l2=o.f.position.length();for(const[bo,d2]of[[o.s,o.h.position],[o.h,o.f.position]]){Y.copy(d2).normalize();Z.set(0,0,1).addScaledVector(Y,-Y.z).normalize();X.crossVectors(Y,Z);M.makeBasis(X,Y,Z);bo.ri=new T.Quaternion().setFromRotationMatrix(M).invert()}o.q=new T.Quaternion;o.C=new T.Vector3;return o});
 // míry: délka nohy proti zdroji, výška kotníku nad podrážkou a výška pánve v póze T
 const o=K.noh[1];K.mer=(o.l1+o.l2)/ZDROJ.noha;K.kot=v.kot;K.pan=K.kot+o.l1+o.l2-o.s.position.y;K.kx=abs(o.s.position.x+o.h.position.x+o.f.position.x);K.kz=o.s.position.z+o.h.position.z+o.f.position.z;K.hz=v.b[0].position.z;
 // kde stojí nohy v klidu
 poza(KL[POV[k].klid],0,A_);K.dom=[0,1].map(i=>nohaZ(K,A_,i,[0,0,0]));return K}
// kotník z pózy klipu v míře modelu
const nohaZ=(K,P,i,o)=>{const q=NOH+i*3,zn=i?1:-1,Z0=ZDROJ;o[0]=zn*K.kx+(P[q]-zn*Z0.kot[0])*K.mer;o[1]=K.kot+(P[q+1]-Z0.kot[1])*K.mer;o[2]=(P[q+2]-Z0.kot[2])*K.mer;return o};
// ---------- který pohyb právě platí ----------
// čas útoku: v nápřahu se zvedne v první polovině a dál se jen pomalu dotahuje, úder je prudký a dojezd dlouhý
function casUtoku(k,u,e,K){const np=k.nap,rn=k.rana;if(e.st==='nap'){const p=1-max(0,e.t)/e.nt;if(np==null)return k.T*min(1,p*1.1);if(u.hned){const sw=min(.17,e.nt*.28);if(e.t<sw){const q=1-max(0,e.t)/sw;return mix(np,rn,q*q)}return k.rov?np*min(1,p*1.25):np*E(p*1.5)}return np*E(p*1.7)+.012*p}
 if(e.st==='utok'){const q=K.ul;return e.zas?max(rn,mix(rn,k.doj,q)):q<.55?mix(np,rn,(q/.55)**1.4):mix(rn,k.doj,(q-.55)/.45)}return null}
const q_={nap:0,ut:0,odd:0,om:0};
// přídavky k držení těla nad klipem: 0–2 posun pánve, 3–5 pánev, 6–8 trup, 9–11 hlava
const st=(c,o)=>{for(const k in o)c[+k]+=o[k]};
function pridavky(k,e,K,c,t){const P=POV[k],s=K.sd;c[6]+=P.na[0];c[9]+=P.na[1];
 if(q_.om){st(c,{3:.05*sin(t*2.9),5:.09*sin(t*3.6),8:.16*sin(t*3.6+.8),10:.35*sin(t*3.1),11:.25*sin(t*3.6+1.2),0:.05*sin(t*3.6)});return[60,10]}
 if(k==='kostra'){if(e.st==='uhyb'){const b=Math.sign(sin((e.ua||0)-e.a)||1);st(c,{1:-.14,5:-.3*b,8:.22*b});return[420,30]}if(e.st==='ustup'){st(c,{1:-.1,3:-.14,6:.1});return[420,30]}if(q_.nap&&e.ut==='klam')st(c,{8:.07*sin(t*22)*q_.nap})}
 if(k==='zvonik'){const r=sin(t*19)*(e.kyv||0);if((e.kyv||0)>.3){st(c,{0:.04*r,5:.07*r,8:.12*r});return[320,20]}}
 if(k==='strel'&&K.ak&&K.ut?.dest)st(c,{6:-.4*min(1,q_.nap?q_.nap*1.6:1),3:-.12,9:-.15});
 if(k==='doktor'&&!q_.nap)st(c,{9:.14*sin(K.p*4*PI)*K.jde,11:.2*sin(t*.8+s)});
 if(K.ak&&K.ak.jm==='kos'&&k!=='doktor'){/* úder do země: celé tělo jde za kladivem */const z=hl(.05,.14,K.akt)*(1-hl(.32,.55,K.akt));st(c,{1:-.1*z,3:.16*z,6:.5*z,9:-.3*z})}
 if(P.tez){const f=K.p*2*PI,w=K.jde*P.tez;c[0]+=.055*sin(f-.5)*w;c[1]-=.06*w*max(0,cos(2*f-.5))**3;c[5]-=.085*sin(f-.5)*w;c[8]+=.06*sin(f-.5)*w}
 if(q_.nap){const n=q_.nap;c[1]-=.035*n*n;c[6]-=.05*n;if(n>.55)c[7]+=.014*sin(t*46)}return[130,18]}
// ---------- celé tělo ----------
export function herec(v,e,k,s,d,ground,nova){const K=v.K||priprav(v,k),P=POV[k],Zb=K.Z;
 if(nova){K.nov=1;K.px=null;K.sd=e.sd??(e.x*7.3+e.z*3.1)%20;K.cas=K.sd;K.ul=0;K.st0='';K.klic='';K.ak=null;K.x.fill(0);K.vp.fill(0);Zb.n=0;Zb.x.fill(0);Zb.v.fill(0);K.pl=0;K.smrt=null;K.odk=K.zas=K.letT=K.vKl=K.vstan=0;K.kl0=0;K.konec=undefined;K.rN=e.rN||0;K.zkN=e.zkN||0;for(const n of K.n){n.zam=0;n.t=1}}
 K.cas+=d;const t=K.cas;K.skok=K.ox==null||nova||hypot(e.x-K.ox,e.z-K.oz)>2?1:0;K.dx=K.skok?0:e.x-K.ox;K.dz=K.skok?0:e.z-K.oz;K.ox=e.x;K.oz=e.z;q_.nap=e.st==='nap'?max(.001,1-max(0,e.t)/e.nt):0;q_.ut=e.st==='utok'?1:0;q_.odd=e.st==='odd'?1:0;q_.om=e.st==='omr'&&!(e.klek>0)?1:0;K.e=e;
 const st0=K.st0;if(st0!==e.st){K.st0=e.st;K.ut0=max(.05,e.t);K.ul=0;K.stT=0}else K.stT=(K.stT||0)+d;if(e.st==='nap'&&e.nt!==K.nt0){K.nt0=e.nt;K.novy=1}if(q_.ut||q_.odd)K.ul=1-max(0,e.t)/K.ut0;
 const pevne=q_.nap||q_.ut||e.st==='pres',a=natoc(K,e.a||0,d,pevne?14:P.ot,pevne?20:P.tu),Ca=cos(a),Sa=sin(a);K.lx=K.v>.05?(K.vx*Ca-K.vz*Sa)/s/K.v:0;K.lz=K.v>.05?(K.vx*Sa+K.vz*Ca)/s/K.v:1;
 K.pl+=((e.pli?1:0)-K.pl)*min(1,d*7);
 // 1) základ: klid, chůze, běh, plížení
 const vv=K.v||0,jd=K.jde||0,bh=hl(1.5,2.9,vv),faz=x=>(K.p+(KL[x].faz||0)+1)%1*KL[x].T,kl=KL[P.klid];poza(kl,t*(P.ryc||.9),A_);if(jd>.01){poza(KL[P.chuze],faz(P.chuze),B_);if(bh>0){poza(KL[P.beh],faz(P.beh),C_);smichej(B_,0,C_,0,bh,B_)}smichej(A_,0,B_,0,jd,N_);/* zbraň zůstává ve střehu i za chůze */if(P.drz)for(const q of[5,6,7,8])kost(N_,q,A_,P.drz*(1-bh*.45))}else N_.set(A_);
 if(P.pliz&&K.pl>.01){poza(KL[P.pliz],faz(P.pliz),B_);poza(KL[P.krci],t,C_);for(let i=NOH;i<PN;i++)A_[i]=mix(A_[i],C_[i],K.pl);smichej(C_,0,B_,0,jd,B_);smichej(N_,0,B_,0,K.pl,N_)}
 // 2) akce přes celé tělo nebo jen přes trup
 let ak=null,cas=0,dot=3,cele=1,tu=22,vz=0;
 if(e.sn>0){const spi=e.kl&&!e.vzb?0:cl(1-e.sn/max(.05,K.sn0||(K.sn0=e.vzb||!e.kl?e.sn:1)),0,1);if(e.kl){ak=KL.zkleku;cas=spi*ak.T;K.hl=1}else{ak=KL.vstava;cas=spi*ak.T;K.hl=E(min(1,spi*2.2))}}
 else{K.sn0=0;K.hl=1;const ut=e.ut==='povel'||e.ut==='budi'?{k:e.ut==='budi'?'naraz':'kouzlo',hned:1}:UTOK[k](e);
  if(e.klek>0){/* poražený boss klečí, ke konci lhůty se začne zvedat */const p=1-e.klek/(e.klekM||7);if(!K.vKl){K.vKl=1;K.klT=0}K.klT+=d;ak=KL.klek;cas=min(ak.T-.25,K.klT*1.4)+.1*sin(t*2.6)*min(1,K.klT)-.5*hl(.85,1,p);K.ak=null}
  else if(K.vKl){K.vKl=0;K.ak=ak=KL.zkleku;K.akt=cas=.1;K.konec=.95;K.ryc=1}
  else if(q_.nap){ut.dest=e.ut==='dest';K.ut=ut;ak=KL[ut.k];cas=casUtoku(ak,ut,e,K);K.ak=ak;K.akt=cas;K.zas=null}
  else if(q_.ut&&K.ak){ak=K.ak;cas=casUtoku(ak,K.ut,e,K);K.akt=cas;tu=34;vz=1}
  else if(e.le){ak=KL.odhoz;K.letT=(K.letT||0)+d;cas=min(.5,.06+K.letT*.8);vz=1;K.ak=null;tu=30}
  else if(K.letT){K.letT=0;K.ak=KL.vstava;K.akt=.75;K.konec=1.5;K.ryc=1.1;ak=K.ak;cas=K.akt}
  else if(e.st==='pres'||e.mdl&&(e.st==='let'||e.st==='skok')){ak=KL.skok;cas=min(.3,.06+.5*K.stT);vz=1;K.ak=KL.dopad;K.akt=.1;K.konec=.8;K.ryc=1.3}
  else if((e.zkN||0)!==K.zkN||q_.om&&st0!=='omr'){/* zakolísání: zásah do hrudi nebo hlavy se přičte k postoji, zezadu obráceně */K.zkN=e.zkN||0;K.ak=null;K.zas=KL[K.zkN%2||q_.om?'zasHlava':'zasHrud'];K.zt=0;K.sil=2.5*(cos((e.rA||0)-a)>.35?-.8:1);K.novy=1}
  else if(q_.om){ak=null}
  else if(e.st==='sviti'&&K.ak){/* kajícník zůstane klečet nebo se z drápnutí pomalu zvedá, dokud kouzlo svítí */if(st0!=='sviti'&&st0!=='nap'||!K.ak.rana)K.konec=undefined;ak=K.ak;K.ul=1-max(0,e.t)/K.ut0;cas=ak.rana?mix(ak.rana,ak.doj+.25,E(K.ul*3))+.35*hl(.5,1,K.ul):ak.T-.25-.2*(.5+.5*sin(t*2.2));K.akt=cas;K.konec=undefined;K.ryc=1;K.odk=0;if(!ak.rana)K.vstan=1}
  else if(K.vstan){K.vstan=0;K.ak=ak=KL.zkleku;K.akt=cas=.1;K.konec=.95;K.ryc=1}
  else if(K.ak){// dojezd útoku: v odkrytém postoji zůstane dole a teprve pak se narovná; kdo jde dál, dohraje ho jen trupem
   ak=K.ak;const kon=K.konec??KON[ak.jm]??ak.T;if(st0==='utok'||st0==='nap'){K.konec=undefined;K.ryc=1;if(st0==='utok'&&q_.odd)K.odk=1;else K.odk=0;if(st0==='nap'&&!K.ut?.hned){K.ak=null;ak=null}}
   if(ak){if(K.odk&&q_.odd)K.akt=max(K.akt,mix(ak.doj,kon,hl(.45,1,K.ul)*.9+.1*K.ul));else K.akt+=d*(K.ryc||1)*(1+.5*min(1,vv));cas=K.akt;if(cas>=kon){K.ak=null;ak=null}else cele=q_.odd?1:1-hl(.35,1.1,vv)}}}
 if(ak){dot=poza(ak,cas,B_);if(cele>=.999)N_.set(B_);else{/* nohy a pánev z chůze, trup a paže z akce; natočení trupu ve světě zůstane */const w=cele;q1.fromArray(N_,0);smichejNohy(N_,B_,w);q2.fromArray(N_,0).invert();q3.fromArray(B_,0);q2.multiply(q3).multiply(q1.fromArray(B_,4)).toArray(C_,4);kost(N_,1,C_,1);for(let i=2;i<13;i++)kost(N_,i,B_,1)}}
 // omráčený se zhroutí do sebe, zbraň mu visí u země
 K.om=(K.om||0)+(q_.om-(K.om||0))*min(1,d*(q_.om?9:6));if(K.om>.02){poza(KL.shrb,t*.8,B_);for(let i=0;i<13;i++)kost(N_,i,B_,K.om*.9);N_[PAN+1]=mix(N_[PAN+1],B_[PAN+1]-.05,K.om*.8);N_[PAN+2]=mix(N_[PAN+2],B_[PAN+2],K.om*.8)}
 if(K.zas&&!(e.klek>0)){K.zt+=d;if(K.zt>K.zas.T)K.zas=null;else{poza(K.zas,K.zt,B_);poza(K.zas,K.zas.T,C_);pricti(N_,B_,C_,K.sil*(1-hl(.6,1,K.zt/K.zas.T)));N_[PAN+1]-=.09*sin(PI*min(1,K.zt/K.zas.T))}}
 // 3) přechod setrvačností při každé změně klipu
 const klic=(ak?ak.jm+(K.novy?'*':''):'')+(cele<.5?'t':'');if(klic.replace('*','')!==K.klic||K.novy){if(Zb.n>0)zlom(Zb,N_);K.klic=klic.replace('*','')}K.novy=0;
 // škubnutí ranou: rychlost do páteře, hlavy a paží po směru rány
 if((e.rN||0)!==K.rN){K.rN=e.rN||0;const u=(e.rA||0)-a,q=min(2.6,(e.rS||.4)*3.1),x=cos(u)*q,z=-sin(u)*q,V=Zb.v,pr=(i,m)=>{V[i*3]+=x*m;V[i*3+2]+=z*m};pr(1,4);pr(2,7);pr(3,5);pr(4,7);V[2*3+1]+=(K.rN%2?1:-1)*q*4;V[6*3]+=x*6;V[10*3]+=x*6;V[NKO*3+1]-=q*.5}
 const k0=e.le||q_.ut?1:0;dojed(Zb,N_,d,e.sn>0?14:tu);
 {const c=ak&&!(e.sn>0)?ak.os||0:P.os||0;K.os=(K.os??c)+(c-(K.os??c))*min(1,d*12);const u=ak&&ak.rana&&!(e.sn>0)?1:0;K.sv=(K.sv??1)+((1-u)-(K.sv??1))*min(1,d*(u?14:7))}
 // 4) náklony nad klipem
 const c=K.c;c.fill(0);let[tv,tl]=pridavky(k,e,K,c,t);if(e.pr&&PROMENA[k]){const p=e.pr,q=promPoza(k,p,PO_),ch=.02*sin(t*41)*(p.t<p.uder?min(1,p.t*1.5):max(0,1-(p.t-p.uder)*1.2));c[6]+=q[0]+ch;c[9]+=q[1]-ch;c[1]+=q[2];c[7]+=ch*1.4;tv=340;tl=27;if(nova)K.x.set(c)/* výměna těla nesmí narovnat postoj */}else if(e.mdl&&e.st==='beh'){c[6]+=k==='zvonik_boss2'?.75:.45;c[9]+=k==='zvonik_boss2'?.35:-.3}else if(e.st==='kyv'){/* rozmach srdcem na řetězu jde z boků */const u=uh((e.kyU||0)-a);c[7]+=.55*u;c[4]+=.25*u;c[8]-=.14*u;tv=260;tl=24}else if(e.st==='boda'||e.st==='uvizla'){c[6]+=.34+(e.st==='uvizla'?.05*sin(t*31):0);c[9]-=.3;c[1]+=.05}else if(k==='zvonik_boss'){/* tah za provaz: při každém klepnutí níž, při úderu celou vahou */const z=e.st==='zvoni'?1:0;K.zvo=(K.zvo||0)+(z-(K.zvo||0))*min(1,d*9);if(K.zvo>.01){const q=max(0,1.35-(e.zt>3?0:e.zt)),n=min(3,q/.45),f=n%1,g=e.zt>3?1:(Math.floor(n)+hl(0,.5,f))/3.4*.75+.12*sin(PI*f),y=mix(.95,-.35,g);PV[0]=-.28;PV[1]=y;PV[2]=.55;PW[0]=.12;PW[1]=mix(.95,-.1,g*g);PW[2]=.5;c[6]+=(-.22+.75*g)*K.zvo;c[9]+=(-.45+.6*g)*K.zvo;c[1]-=.16*g*K.zvo;tv=420;tl=28}}
 if(!pevne&&!(e.sn>0)&&!e.le&&!(ak&&q_.odd)){const az=(K.ax*Sa+K.az*Ca)/s,ax=(K.ax*Ca-K.az*Sa)/s;c[3]+=cl(az*.014,-.2,.24)+min(vv,5)*.01*K.lz;c[5]-=cl(ax*.012,-.2,.2)+cl(vv*K.w*.035,-.22,.22);
  if(e.kl&&!e.vzb){const w=1-.6*jd,g1=sin(t*.6+K.sd),g2=sin(t*.37+K.sd*2);c[10]+=.75*w*g1*abs(g1);c[7]+=.28*w*g1*abs(g1);c[9]+=.1*g2*w}}
 if(!(e.sn>0)){const zb=cl(uh((e.a||0)-a),-1,1);c[7]+=zb*.5;c[10]+=zb*.4}
 if(d>0){const n=Math.ceil(d*130),h=d/n;for(let j=0;j<n;j++)for(let i=0;i<12;i++){K.vp[i]+=((c[i]-K.x[i])*tv-K.vp[i]*tl)*h;K.x[i]+=K.vp[i]*h}}
 const x=K.x;ot(N_,1,x[6]*.45,x[7]*.45,x[8]*.45);ot(N_,2,x[6]*.55,x[7]*.55,x[8]*.55);ot(N_,3,x[9]*.45,x[10]*.45,x[11]*.45);ot(N_,4,x[9]*.55,x[10]*.55,x[11]*.55);ot(N_,0,x[3],0,0);ot(N_,0,0,x[4],0);ot(N_,0,0,0,x[5]);if(e.pr&&PROMENA[k]){for(let i=0;i<2;i++)pazeNa(v,N_,i,PV,PW,PO_[3])}else if(K.zvo>.01)for(let i=0;i<2;i++)pazeNa(v,N_,i,PV,PW,K.zvo);
 // 5) nohy: při chůzi kroky, jinak podle klipu; stojící noha se drží země
 const klip=ak&&cele>=.5,vel=v.root.scale.x;for(let i=0;i<2;i++){const m=K.g.m[i],o=K.dom[i],r=klip?0:1;nohaZ(K,A_,i,o);m[0]=o[0];m[1]=o[2]*(1-.5*jd)}
 if(klip){const n=K.n;K.n=PR;krokuj(K,KG0,e.x,e.z,a,vel,d);K.n=n;nohyKlipu(K,N_,e,a,vel,d,dot,vz)}else{if(K.kl0){K.kl0=0;for(const n of K.n){n.X=n.x;n.Z=n.z;n.A=n.a;if(n.y>.02){n.t=0;n.T=.16}else n.t=1}}krokuj(K,K.g,e.x,e.z,a,vel,d);if(d>0)dopady(e,K)}
 // 6) zápis do kostí
 v.root.rotation.y=a;const b=v.b;for(let i=0;i<NKO;i++)b[i].quaternion.fromArray(N_,i*4);const hp=b[0];hp.position.set(N_[PAN]*K.mer+x[0],K.pan+(N_[PAN+1]-ZDROJ.pan[0])*K.mer+x[1]-v.zem,(N_[PAN+2]-ZDROJ.pan[1])*K.mer+K.hz+x[2]);
 if(!klip&&jd>0)hp.position.y-=.02*jd;
 noh(v,K,N_,e,a,vel,klip,d);K.mS=vel;K.zm=v.zem;if(K.nav.length)navic(K,e,t,d)}
// kosti navíc: srdce a provazy visí k zemi a houpou se podle toho, jak se hýbe jejich závěs; nohy Vdovy se v nápřahu rozevřou nad hlavou a v úderu bodnou dopředu
const QP=new T.Quaternion,QS=new T.Quaternion,VP=new T.Vector3,VQ=new T.Vector3;
function navic(K,e,t,d){const nap=q_.nap?E(q_.nap*1.5):0,ut=q_.ut?min(1,K.ul*3):q_.nap&&K.ut?.hned?hl(.86,1,q_.nap):0,mr=e.dead||e.klek>0?1:0;for(const o of K.nav){const b=o.b;
 if(o.vis){/* závěs v soustavě postavy */QP.identity();VP.copy(b.position);for(let r=b.parent;r&&r.isBone;r=r.parent){VP.applyQuaternion(r.quaternion).add(r.position);QP.premultiply(r.quaternion)}if(o.p&&d>0){const ax=(VP.x-o.p[0])/d,az=(VP.z-o.p[2])/d;o.vx+=(ax-(o.lx||0))*-1.5;o.vz+=(az-(o.lz||0))*1.5;o.lx=ax;o.lz=az}o.p=[VP.x,VP.y,VP.z];const w=K.v*.05*K.lz;if(d>0){const n=Math.ceil(d*120),h=d/n;for(let i=0;i<n;i++){o.vx+=(-o.x*46-o.vx*3.2)*h;o.vz+=((w-o.z)*46-o.vz*3.2)*h;o.x=cl(o.x+o.vx*h,-1.1,1.1);o.z=cl(o.z+o.vz*h,-1.1,1.1)}}
  QS.setFromEuler(eu.set(o.z-(o.b.name==='Srdce'?.16:0),0,o.x));b.quaternion.copy(QP.invert()).multiply(QS);continue}
  const no_=(o.dru==='A'?0:2)+(o.q>0?0:1);if(o.rad===1){const p=e.pr,z=e.noz>>no_&1?0:p?cl((p.t-NOHY[no_])/.2,0,1):1,zo=p&&z>0&&z<=1?1+.32*sin(PI*min(1,(p.t-NOHY[no_])/.38)):1;o.sc=(o.sc??z)+(z-(o.sc??z))*min(1,d*(z?22:60)+(p?.5:0));b.scale.setScalar(max(.001,o.sc*zo*1.22))/* o pětinu větší než v modelu, aby byly čitelné shora */}
 const tn=mr?-.55:e.pr&&e.pr.t>e.pr.uder?.72:/* při proměně se nohy rozevřou naplno */nap*(1-ut)+.06*sin(t*1.4+o.i*1.9),tu=ut;if(d>0){const n=Math.ceil(d*120),h=d/n;for(let i=0;i<n;i++){o.vn+=((tn-o.n)*190-o.vn*20)*h;o.n+=o.vn*h;o.vu+=((tu-o.u)*420-o.vu*32)*h;o.u+=o.vu*h}}
 if(nohaDo(K,e,o,no_,d))continue;
 const r=o.rad,q=o.q,f=o.dru==='A'?1:.7,k=K.jde*.07*sin(K.p*2*PI+(o.dru==='A'?0:PI)+(q>0?0:PI));/* články: kořen zvedá a otáčí dopředu, další se rozevírají */
 if(r===1)b.quaternion.setFromEuler(eu.set(.1*o.n-.25*o.u,-q*(.95*o.u*f-.2*o.n)+k,q*(.38*o.n*f-.3*o.u)));else if(r===2)b.quaternion.setFromEuler(eu.set(-.35*o.u,-q*.35*o.u,q*(.5*o.n-.25*o.u)+k));else if(r===3)b.quaternion.setFromEuler(eu.set(-.5*o.u,0,q*(.45*o.n-.1*o.u)));else b.quaternion.setFromEuler(eu.set(-.35*o.u,0,q*(.3*o.n)))}}
// Držení těla v proměně bosse: [čas, trup dopředu, hlava, pánev výš, nadloktí, předloktí]; paže jsou směry v soustavě hrudi pro pravou ruku, levá je zrcadlo. chv = čím se v té chvíli třese
const PROMENA={
 brez2:[[0,.32,-.1,-.08,[-.7,-.62,.3],[-.35,-.7,.6]],[.3,.5,.5,-.12,[-.45,-.12,.88],[.72,.62,-.3]],[1.0,.62,.62,-.16,[-.42,-.05,.9],[.74,.64,-.22]],[1.16,-.42,-.55,.02,[-.9,.25,-.35],[-.75,.45,.5]],[1.5,.22,-.5,-.06,[-.86,-.42,.3],[-.35,-.15,.92]],[2.0,.26,-.42,-.06,[-.84,-.48,.25],[-.3,-.3,.9]],[2.35,.1,0,0,[-.6,-.8,.1],[-.2,-.8,.5]]],
 bvdo2:[[0,-.2,-.2,0,[-.7,-.6,.3],[-.2,-.2,.9]],[.3,.6,.55,-.1,[-.35,.05,.93],[.5,.78,-.35]],[.94,.72,.62,-.14,[-.32,.12,.93],[.52,.8,-.3]],[1.1,-.35,-.5,.05,[-.85,.5,-.1],[-.5,.8,.3]],[1.5,-.28,-.35,.08,[-.9,.3,-.25],[-.75,.5,.4]],[1.85,.3,-.55,.02,[-.88,-.1,.45],[-.4,.1,.9]],[2.45,.08,-.1,0,[-.6,-.78,.15],[-.2,-.7,.68]]],
 kat2:[[0,.1,.1,0,[-.6,-.75,.2],[-.2,-.9,.35]],[.3,.14,.25,-.04,[-.34,-.93,.1],[-.1,-.98,.12]],[1.2,.24,.42,-.08,[-.26,-.96,.06],[-.06,-.99,.08]],[1.46,.26,.46,-.09,[-.24,-.97,.05],[-.05,-.99,.06]],[1.62,-.42,-.62,.03,[-.8,-.42,-.42],[-.62,-.3,.72]],[2.1,-.3,-.45,.02,[-.78,-.5,-.35],[-.55,-.35,.76]],[2.5,.02,0,0,[-.55,-.82,.1],[-.2,-.8,.55]]],
 zvonik_boss:[[0,-.2,-.25,0,[-.5,.3,.8],[.1,.9,.4]],[.25,-.28,-.5,.02,[-.3,.85,.42],[.15,.95,.2]],[.45,-.1,-.7,0,[-.5,-.5,.7],[.1,.55,.8]],[.68,.2,-.35,-.2,[-.28,-.85,.42],[.42,.35,.8]],[.95,.3,-.2,-.24,[-.24,-.9,.36],[.5,.3,.78]]],
 zvonik_boss2:[[0,.5,.4,-.3,[-.3,-.3,.9],[.3,.5,.8]],[1.74,.55,.4,-.34,[-.3,-.2,.93],[.3,.6,.72]],[1.9,-.36,-.3,.02,[-.92,.15,-.3],[-.75,.4,.5]],[2.35,-.22,-.1,0,[-.88,-.2,-.25],[-.6,-.1,.78]],[2.75,.04,0,0,[-.6,-.78,.1],[-.2,-.78,.58]]]};
const PV=[0,0,0],PW=[0,0,0];
function pazeNa(v,N,s,up,fo,w){const i=s?9:5,b=v.b,z=s?-1:1;q1.fromArray(N,i*4);A.copy(b[i+2].position).normalize();q2.setFromUnitVectors(A,B.set(up[0]*z,up[1],up[2]).normalize());q3.copy(q1).invert().multiply(q2);q1.fromArray(N,(i+1)*4).slerp(q3,w).toArray(N,(i+1)*4);A.copy(b[i+3].position).normalize();q3.setFromUnitVectors(A,B.set(fo[0]*z,fo[1],fo[2]).normalize());q2.invert().multiply(q3);q1.fromArray(N,(i+2)*4).slerp(q2,w).toArray(N,(i+2)*4)}
function promPoza(k,p,o){const L=PROMENA[k];let i=0;while(i<L.length-1&&L[i+1][0]<=p.t)i++;const a=L[i],b=L[min(i+1,L.length-1)],u=b===a?1:hl(a[0],b[0],p.t);for(let j=0;j<3;j++){PV[j]=mix(a[4][j],b[4][j],u);PW[j]=mix(a[5][j],b[5][j],u)}o[0]=mix(a[1],b[1],u);o[1]=mix(a[2],b[2],u);o[2]=mix(a[3],b[3],u);o[3]=min(1,p.t*6)*min(1,max(0,(p.m-p.t)*4));return o}
const PO_=[0,0,0,0];
// noha Vdovy, která bodá do místa v podlaze: zvedne se nad ně a udeří; kdo ji nechá zabodnutou, tomu v zemi zůstane
const KN=new T.Vector3,CI=new T.Vector3,SM=new T.Vector3,Q0=new T.Quaternion,Q4=new T.Quaternion;
function nohaDo(K,e,o,i,d){let g=e.uv&&e.uv.i===i&&e.st==='uvizla'?{x:e.uv.x,z:e.uv.z,t:9,m:1}:null;if(!g&&e.bod&&(e.st==='boda'||e.st==='uvizla'))for(const q of e.bod)if(q.i===i&&q.t<q.m+.22)g=q;
 const c=K.noh4||(K.noh4=[{w:0},{w:0},{w:0},{w:0}]),s=c[i];if(o.rad===1){s.w+=((g?1:0)-s.w)*min(1,d*(g?16:7));if(g)s.g={x:g.x,z:g.z,u:min(1,g.t/g.m)};s.q=null}if(s.w<.02||!s.g)return 0;const b=o.b;
 if(o.rad===1){const S=K.mS,a=K.sa,u=s.g.u,y=u<.62?mix(1.1,2.3,u/.62):mix(2.3,0,((u-.62)/.38)**2)-.05;
  QP.identity();VP.copy(b.position);for(let r=b.parent;r&&r.isBone;r=r.parent){VP.applyQuaternion(r.quaternion).add(r.position);QP.premultiply(r.quaternion)}
  const dx=(s.g.x-e.x)/S,dz=(s.g.z-e.z)/S;CI.set(dx*cos(a)-dz*sin(a),y-K.zm,dx*sin(a)+dz*cos(a));const k=[b,b.children[0],b.children[0]?.children[0],b.children[0]?.children[0]?.children[0]].filter(Boolean),l=k.slice(1).map(x=>x.position.length()*1.22);l.push(l[l.length-1]*1.15);const L1=l[0]+(l[1]||0),L2=(l[2]||0)+(l[3]||0);
  SM.copy(CI).sub(VP);let D0=SM.length();SM.divideScalar(D0);D0=min(D0,(L1+L2)*.995);const h=(L1*L1-L2*L2+D0*D0)/(2*D0),v=sqrt(max(0,L1*L1-h*h));KN.set(0,1,0).addScaledVector(SM,-SM.y).normalize().multiplyScalar(v).addScaledVector(SM,h);s.d1=KN.clone().normalize();s.d2=SM.multiplyScalar(D0).sub(KN).clone().normalize();s.qp=QP.clone()}
 const dir=o.rad<3?s.d1:s.d2,ch=b.children.find(x=>x.isBone);VQ.copy(ch?ch.position:b.position).normalize();QS.setFromUnitVectors(VQ,dir);Q4.copy(s.qp).invert().multiply(QS);/* s vahou, ať se noha ze země vrací plynule */b.quaternion.slerp(Q4,o.rad===1?1:1);if(s.w<.98&&!g)b.quaternion.slerp(Q0.identity(),1-s.w);s.qp=QS.clone();return 1}
const PR=[],KG0={m:[],f:[],L:2,vb:3,S:[.6,.4],zd:0,dos:1,prah:9};
function smichejNohy(o,B,w){for(const i of[0,13,14,15,16,17,18,19,20])kost(o,i,B,w);for(let i=PAN;i<PN;i++)o[i]=mix(o[i],B[i],w)}
const NZ=[0,0,0];
// nohy vedené klipem: noha s dotykem zůstane, kde je, a přešlápne, až když je klip moc daleko; ve vzduchu a při výpadu letí s tělem
function nohyKlipu(K,P,e,a,S,d,dot,vz){const Ca=cos(a),Sa=sin(a);if(!K.kl0){K.kl0=1;for(const n of K.n){n.zam=n.y<.03;n.t=1}}
 for(let i=0;i<2;i++){const n=K.n[i];nohaZ(K,P,i,NZ);const fx=e.x+(NZ[0]*Ca+NZ[2]*Sa)*S,fz=e.z+(-NZ[0]*Sa+NZ[2]*Ca)*S,fy=max(0,NZ[1]-K.kot),dt_=dot>>i&1&&!vz,l=hypot(n.x-fx,n.z-fz)/S;if(K.skok||!(l<3)){n.x=n.X=fx;n.z=n.Z=fz;n.y=fy;n.a=n.A=a;n.t=1;n.zam=dt_;continue}
  if(n.t<1){n.t=min(1,n.t+d/n.T);const u=n.t*n.t*(3-2*n.t);n.x=mix(n.X,fx,u);n.z=mix(n.Z,fz,u);n.y=max(fy,.07*sin(PI*n.t));n.a=n.A+uh(a-n.A)*u;if(n.t>=1)n.zam=dt_;continue}
  if(dt_&&n.zam){if(l>.13&&!(K.n[1-i].t<1)||l>.4){n.t=0;n.T=.15;n.X=n.x;n.Z=n.z;n.A=n.a}else{n.y*=exp(-d*30);continue}}
  else if(dt_){n.zam=1;if(l>.05){n.t=0;n.T=.1;n.X=n.x;n.Z=n.z;n.A=n.a;continue}}else n.zam=0;
  const q=1-exp(-d*(vz?45:32));n.x+=K.dx;n.z+=K.dz;n.x+=(fx-n.x)*q;n.z+=(fz-n.z)*q;n.y+=(fy-n.y)*q;n.a+=uh(a-n.a)*q}}
// inverzní kinematika nohou v soustavě modelu, pánev klesne, aby stojící noha dosáhla
function noh(v,K,P,e,a,S,klip,d){const Ca=cos(a),Sa=sin(a),hp=v.b[0],z0=v.zem;let kl=0;
 for(let i=0;i<2;i++){const n=K.n[i],o=K.noh[i],dx=(n.x-e.x)/S,dz=(n.z-e.z)/S;
  // natočení chodidla: z klipu, za chůze z kroku
  q1.fromArray(P,0);const th=i?17:13;q1.multiply(q2.fromArray(P,th*4)).multiply(q2.fromArray(P,(th+1)*4));o.pq=(o.pq||new T.Quaternion).copy(q1);q1.multiply(q2.fromArray(P,(th+2)*4));
  if(klip){if(n.zam&&n.t>=1){/* stojí: ve světě se neotáčí */q3.setFromAxisAngle(Y.set(0,1,0),uh(n.a-a));o.q.slerp(q2.copy(q3).multiply(n.qz||(n.qz=new T.Quaternion).copy(q1)),1-exp(-d*30))}else{n.qz=null;o.q.slerp(q1,1-exp(-d*30))}o.sp=null}
  else{n.qz=null;const ka=uh(n.a-a),yv=n.vyt??(i?.16:-.16);o.q.setFromEuler(eu.set(n.k,ka+yv,0));o.sp=max(0,n.k)}
  o.cx=dx*Ca-dz*Sa;o.cz=dx*Sa+dz*Ca;o.cy=K.kot-z0+n.y+(!klip&&n.k>0?.1*sin(n.k):0)}
 for(let j=0;j<1;j++)for(let i=0;i<2;i++){const o=K.noh[i],n=K.n[i];A.copy(o.s.position).applyQuaternion(hp.quaternion).add(hp.position);const h=hypot(o.cx-A.x,o.cz-A.z),L=(o.l1+o.l2)*.995,m=A.y-o.cy-sqrt(max(.02,L*L-min(h*h,L*L*.9)));if(m>0&&(n.t>=1||n.t>.8))kl=max(kl,m)}
 K.kl=(K.kl||0)+(min(kl,.35)-(K.kl||0))*(d>0?1-exp(-d*26):0);hp.position.y-=K.kl;
 for(let i=0;i<2;i++){const o=K.noh[i],n=K.n[i],th=i?17:13;A.copy(o.s.position).applyQuaternion(hp.quaternion).add(hp.position);
  // pól kolena: kam ho ohýbá klip, za chůze stranou a dozadu spíš dopředu
  q1.copy(hp.quaternion).multiply(q2.fromArray(P,th*4));B.copy(o.h.position).applyQuaternion(q1);q1.multiply(q2.fromArray(P,(th+1)*4));X.copy(o.f.position).applyQuaternion(q1).add(B);/* koleno a kotník podle klipu */Y.copy(X).normalize();Pn.copy(B).addScaledVector(Y,-B.dot(Y));const ohyb=Pn.length();Z.set(0,0,1).applyQuaternion(q1);if(ohyb>1e-4)Pn.divideScalar(ohyb);Pn.multiplyScalar(min(1,ohyb*12)).addScaledVector(Z,1-min(1,ohyb*12)*.6);
  if(!klip){const ka=uh(n.a-a)*.55;Z.set(sin(ka)+(i?.14:-.14),0,cos(ka));Pn.lerp(Z,.65)}
  D.set(o.cx-A.x,o.cy-A.y,o.cz-A.z);let l=D.length();const L=(o.l1+o.l2)*.998;D.divideScalar(l||1);l=min(L,max(abs(o.l1-o.l2)+.03,l));const u=(o.l1*o.l1-o.l2*o.l2+l*l)/(2*l),h=sqrt(max(0,o.l1*o.l1-u*u));
  B.copy(Pn).addScaledVector(D,-Pn.dot(D)).normalize();const kx=D.x*u+B.x*h,ky=D.y*u+B.y*h,kz=D.z*u+B.z*h,ex=D.x*l-kx,ey=D.y*l-ky,ez=D.z*l-kz;Pn.copy(B);
  smer(o.s,B.set(kx,ky,kz),Pn,q1);o.s.quaternion.copy(hp.quaternion).invert().multiply(q1);smer(o.h,B.set(ex,ey,ez),Pn,q2);o.h.quaternion.copy(q1).invert().multiply(q2);o.f.quaternion.copy(q2).invert().multiply(o.q);if(o.sp!=null)o.t.quaternion.setFromAxisAngle(Y.set(1,0,0),-o.sp);}}
// matice zbraně v ruce: čepel jde z pěsti palcem dopředu. Hůl doktora stojí svisle a švihne jen s útokem, kladivo zvoníka táhne mimo útok k zemi.
const uchopL=new T.Matrix4().makeRotationZ(PI/2),W1=new T.Vector3,W2=new T.Vector3,W3=new T.Vector3,MV=new T.Matrix4,MO=new T.Matrix4,QW=new T.Quaternion,QV=new T.Quaternion;
export function zbran(v,out,k){const leva=k==='strel',h=v.b[leva?12:8],K=v.K;out.copy(h.matrixWorld).multiply(MV.makeTranslation(leva?.075:-.075,-.01,.015));if(leva)return out.multiply(uchopL);/* luk: šíp míří po paži, ramena luku napříč */if(k!=='doktor'&&k!=='zvonik')return out.multiply(MO.makeRotationY(-(K.os||0))).multiply(uchop);/* rapír leží v pěsti šikmo k prstům, při bodnutí tak pokračuje za předloktím */
 const z=K.sv??1,hul=k==='doktor';if(hul)out.multiply(MV.makeRotationX(PI/2));else out.multiply(uchop);out.decompose(W1,QW,W2);/* osa zbraně (+Y hole, -Y kladiva) se přikloní ke svislici */W3.set(0,1,0).applyQuaternion(QW);QV.setFromUnitVectors(W3,MV_Y);QV.slerp(QI,1-(hul?.92:.45)*z);return out.compose(W1,QV.multiply(QW),W2)}
const MV_Y=new T.Vector3(0,1,0),QI=new T.Quaternion;
// ---------- smrt ----------
export function umri(v,e,sila){const K=v.K;K.smrt={k:sila>1?KL.odhoz:KL.smrt,t:sila>1?.08:.55,r:sila>1?1:1.35};K.ak=null;
 // póza, ze které padá
 K.novaS=1}
export function pad(v,d){const K=v.K,m=K.smrt;if(!m)return;for(const o of K.nav){if(o.vis){QP.identity();for(let r=o.b.parent;r&&r.isBone;r=r.parent)QP.premultiply(r.quaternion);o.b.quaternion.slerp(QP.invert().multiply(QS.setFromEuler(eu.set(-1.5,o.i*.4-.3,0))),min(1,d*9))}else o.b.quaternion.slerp(QI,min(1,d*7))}/* provazy a nohy Vdovy lehnou s tělem */m.t+=d*m.r;poza(m.k,m.t,N_);if(K.novaS){K.novaS=0;zlom(K.Z,N_)}dojed(K.Z,N_,d,16);const b=v.b;for(let i=0;i<NKO;i++)b[i].quaternion.fromArray(N_,i*4);b[0].position.set(N_[PAN]*K.mer,K.pan+(N_[PAN+1]-ZDROJ.pan[0])*K.mer-v.zem,(N_[PAN+2]-ZDROJ.pan[1])*K.mer+K.hz)}
