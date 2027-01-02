// Dvůr mezi běhy: chodí se po něm stejným krokem hry (hra.js), jen bez nepřátel. Tady je rozmístění, kolize, terče, světlo, kamera a kreslení.
// Rozhovory a popisky dělá dvurUI.js, texty hlasy.js, modely dvurModely.js a dvurLide.js. Zapíná ho C.dvur() v hra.js, G.dvur říká, že běží.
import{T,U,Dil,kost,mTvar}from'./jadro.js';import{P}from'./postavy.js';import{hrdina,an}from'./pohyb.js';import{D}from'./castice.js';import{ruch}from'./zvuk.js';import{srovnej}from'./podzemi.js';import{ul}from'./ulozeni.js';import{abs,sin,cos,atan2,hypot,PI,min,max,R,exp,uh}from'./pomoc.js';
import{zem,vyskaD,volnoT,NEBE,HLAD,postavStavby,HROB,VODA,STUD,SVX}from'./dvurModely.js';import{postavLidi,POHYB}from'./dvurLide.js';import{postavyGlb}from'./dvurPrace.js';import{postavVeci}from'./dvurVeci.js';import{rubN}from'./dary.js';import{uroven,SVICE}from'./svice.js';import{postavSin}from'./trofejeModely.js';import{MISTA_T,SIN_S,lezi,zaberT,mistoT,deska}from'./trofeje.js';import{hrdinaTvar}from'./dvurSmrt.js';
const hl=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
export const X0=92,Z0=64; // střed dvora na mapě
// obyvatelé: x, z, a = natočení, st = kde se u nich stojí, r = dosah, kam a cil = záběr při rozhovoru (od postavy)
export const MISTA_D={
nell:{x:-7.2,z:-4.72,a:0,st:[-5.5,-3.7],r:2.5,kam:[1.75,2.25,-1.95],cil:[-.25,1.05,.7],f:42}, // zezadu přes opěradlo, tvář zblízka zatím nevydrží
smrt:{x:STUD[0],z:STUD[1],a:0,st:[.7,-3.85],r:2.1,kam:[-1.7,1.75,3.5],cil:[.45,1.15,0],f:36,k3:{kam:[-1.5,1.95,4.5],cil:[.25,1.85,.95]}},
/* kouká do kovárny: z dálky i v rozhovoru je vidět zezadu a z boku, zblízka zepředu ho kamera neukáže */kovar:{x:8.35,z:-4.75,a:-2.3,st:[6.15,-3.35],r:2.4,kam:[1.5,2.0,3.3],cil:[-.35,1.6,-.3],f:38},
jeptiska:{x:-4.5,z:-7.1,a:.3,st:[-3.1,-5.9],r:2.2,kam:[1.9,1.85,3.0],cil:[.05,1.28,.2],f:36},
obchodnik:{x:-4.5,z:1.1,a:.35,st:[-3.0,2.3],r:2.3,kam:[-1.5,2.5,3.45],cil:[.2,1.45,.3],f:36},
alchymista:{x:-6.4,z:5.0,a:.6,st:[-4.5,4.9],r:2.5,kam:[3.1,2.1,2.9],cil:[-.2,1.68,.3],f:38},
svickarka:{x:-9.35,z:.9,a:.25,st:[-7.9,2.9],r:2.5,kam:[1.5,1.85,3.4],cil:[.2,1.78,0],f:33},
prevoz:{x:4.35,z:5.5,a:-.95,st:[2.7,4.6],r:2.8,kam:[-3.1,1.7,2.6],cil:[.1,2.02,0],f:36},
nastenka:{x:4,z:-6.05,a:.1,st:[3.9,-4.6],r:1.7,kam:[-.5,1.75,2.6],cil:[0,1.45,0],f:36,vec:1}};
// kruhy, přes které se neprojde: [x, z, poloměr]
const PREK=[[-7.2,-4.8,.8],[-7.2,-3.55,.55],[-6.2,-4.6,.38],[STUD[0],STUD[1],1.1],[-.95,-6.0,.3],[9.85,-4.2,.42],[-9.35,1.7,.95],[-10.1,1.7,.7],[-8.6,1.7,.7],[-9.35,.9,.5],[-11.3,4.1,1.0],[-10.4,4.1,.7],[-12.2,4.1,.7],[4.35,5.5,.5],[11.4,-4.4,.6],[12.2,-4.4,.6],[10.6,-4.4,.5],[3.2,1.9,.2],[-3.6,4.6,.2],[-12.4,1.0,1.5],[-12.4,-.6,1.1],[3.6,-6.1,.35],[4.4,-6.0,.35]];
// obdélníky (stěny a díry): x0, x1, z0, z1 vyplněné kruhy
// překážky lidí, kteří se nastěhují až časem
const PREK_K={kovar:[[8.35,-4.75,.55],[7.45,-5.55,.6]],jeptiska:[[-4.5,-7.0,.5]],obchodnik:[[-4.5,1.1,.45],[-4.2,1.95,.5]],alchymista:[[-6.4,5,.45],[-5.88,5.76,.5],[-7.75,5.5,.6]]};
const HRAN=[[-13.4,-5.6,-9.6,-9.3],[6.5,10.8,-8.4,-5.7],[-7.7,-6.7,-2.4,-.6],[5.1,10.2,4.95,7.6]];
const TERC=[[12.5,-2.4],[12.9,-.1],[12.4,2.2]],RAN=[6.2,-2.6,14,3.6];
const LAMPY=[[3.2,1.9,.3],[-3.6,4.6,-2.6],[-4.9,-9,2.4]];
const POR=['brez','bvdo','kat','potap','novo','mernik','loutk','marg','sbor','zvoboss','opat','prvni'];
// stojí po obou stranách cesty k síni trofejí
export const kameny=()=>POR.map((k,i)=>({k,x:i<6?-1.05+(i%3)*1.18:i<8?5.1+(i-6)*1.2:5.1+(i-8)*1.2,z:i<3||i>7?-10.35:-8.85,ma:!!ul.vid.n[k=='novo'?'zenich':k]}));
export function dvur(o){const{C,sc,cam,post,sv,X,F,ef,zare,r,stn,hrub,oc,klid}=o;let q=null,zap=0,sn_=-1,den=0,t=0,kx=0,kz=0,zab=null,zabT=0,cuk=5,cukT=9,vel=0,uhel=0,blik=0;const hl_=v=>v;
const oko=new T.Vector3,cil=new T.Vector3,A1=new T.Vector3,A2=new T.Vector3,M=new T.Vector3(),uK=new T.Vector3,V=new T.Vector3,put0=(D0)=>(d,m)=>D0[d]&&D0[d].m4(m,0,0,0,0,0);
// stavba dvora po kouscích: běží na pozadí titulní obrazovky (predem), a když hráč vejde dřív, dokončí se najednou
function*stavba(){const Q={o:{},l:{},st:{}},hu=hrub?.5:.85,S=yield*postavStavby(hu),TR={...yield*postavSin(hu*.58),...yield*postavVeci(hu)},L=yield*postavLidi(hrub?.5:.75);yield;q=Q;/* sin se kreslí až po všem, co ji zakrývá */const poc={papir:3,kvet:80,trava:hrub?240:540,listi:hrub?20:46,lampa:4,plot:46,sloupek:12,terc:3,kamen0:4,kamen1:4,kamen2:4,slozeny:3,sviZ:44,sviN:36,stitek:12};Object.assign(S,TR);
 for(const n in S)q.o[n]=new Dil(sc,S[n],poc[n]||1,{stavba:0,bezStinu:/trava|listi|svi|kvet|stitek|lampaS|papir|jama|breh|plechovka/.test(n)?1:0});q.o.sin.m[0].renderOrder=1.2;/* rub kvádrů a žeber není nikdy vidět, počítat ho stálo desetinu snímku */q.o.sin.m[0].material=new T.ShaderMaterial({uniforms:mTvar.uniforms,vertexShader:mTvar.vertexShader,fragmentShader:mTvar.fragmentShader,side:T.FrontSide});for(const p in L){q.l[p]={};for(const d in L[p])q.l[p][d]=new Dil(sc,L[p][d],/^mince/.test(d)?12:/ram|pre|ruk|ruka|nad|paze|vicka|bota/.test(d)?2:1,{post:1,bezStinu:/^(vlasy|hlava|tvar|sal|ruk|ruka|bota|hrnek|knot|mince|hrst|jehla|ampule)$/.test(d)?1:0})}
 q.uM={value:new T.Vector3(-.92,.42,-1).normalize()};q.uDen={value:0};q.nebe=new T.Mesh(new T.SphereGeometry(110,40,24),new T.ShaderMaterial({uniforms:{uDet:U.uDet,uCas:U.uCas,uM:q.uM,uDen:q.uDen},side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}',fragmentShader:NEBE}));q.nebe.renderOrder=1.5;q.nebe.frustumCulled=false;sc.add(q.nebe);
 q.uL={value:new T.Vector2(X0+4,Z0+5.3)};q.hlad=new T.Mesh(new T.PlaneGeometry(6.6,3.7).rotateX(-PI/2),new T.ShaderMaterial({uniforms:{uDet:U.uDet,uCas:U.uCas,uDen:q.uDen,uL:q.uL},vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:HLAD}));q.hlad.position.set(X0+VODA[0],-.24,Z0+VODA[1]);sc.add(q.hlad);
 let sm=11;const rn=()=>(sm=(sm*16807)%2147483647)/2147483647;q.tr=[];for(let g=0;q.tr.length<poc.trava&&g<4000;g++){const a=rn(),b=rn(),x=(a*2-1)*17,z=-12.6+b*24;if(!volnoT(x,z)||z<-8.9&&x<-5.5)continue;q.tr.push([x,vyskaD(x,z)-.02,z,.8+rn()*1.1,rn()*6.28])}q.li=Array.from({length:poc.listi},()=>{const x=(rn()*2-1)*13,z=-9+rn()*18;return[x,vyskaD(x,z),z,.8+rn()*.6,rn()*6.28]});
 q.kv=Array.from({length:80},(_,i)=>{const K=kameny()[i%11],a=rn()*6.28,l=.35+rn()*.5;return[K.x+cos(a)*l,K.z+.35+abs(sin(a))*l*.8,.8+rn()*.5,rn()*6.28,i%11]});
 for(const j of['podstavec','podstavecX',...MISTA_T.flatMap(m=>lezi(m.k))]){C.ms.predem(['trofej_'+j]);yield}q.lid={};for(const k in MISTA_D){const m=MISTA_D[k];if(m.vec)continue;q.lid[k]={x:X0+m.x,z:Z0+m.z,a:m.a,f:m.x*1.7}}q.lid.prevoz.y=.2;q.vz=Array.from({length:hrub?26:60},()=>[R(),R(),R(),R()])}
// zem se staví znovu, když napadne sníh
function snihD(){return!ul.mat.konec2&&(ul.mat.konec0||ul.mat.konec1)?1:0}
const najednou=g=>{let r;do r=g.next();while(!r.done);return r.value};
let st_=null,zemP=null;const priprav=()=>{st_=st_||stavba();najednou(st_);st_=null};
// volá se opakovaně, vrátí pravdu, když je hotovo; ms = kolik času smí zabrat
function predem(ms){const t0=performance.now();if(!q){st_=st_||stavba()}else if(!st_&&!zemP){if(sn_>=0)return true;zemP={sn:snihD(),g:zem(hrub,snihD())}}while(performance.now()-t0<ms){if(st_){if(st_.next().done){st_=null;schovej();return false}}else{const r=zemP.g.next();if(r.done){const z=zemP;zemP=null;if(sn_<0)zemD(z.sn,r.value);schovej();return true}}}return false}
function zemD(sn,g){if(sn_==sn)return;sn_=sn;if(q.zem){sc.remove(q.zem.m[0]);q.zem.m[0].geometry.dispose()}q.zem=new Dil(sc,g||najednou(zemP&&zemP.sn==sn?zemP.g:zem(hrub,sn)),1,{hlina:1});q.zem.m[0].renderOrder=1.3;zemP=null}
const akt=()=>C.dv.akt?.()||1;
// ---------- vstup na dvůr a odchod ----------
function zapni(G,zb){if(!q)priprav();zap=1;srovnej(true);const S=C.S,h=G.h,s3=!!ul.mat.konec2,sn=!s3&&(ul.mat.konec0||ul.mat.konec1)?1:0;zemD(sn);q.uDen.value=den=s3?1:0;
 S.t.fill(0);for(let x=-7;x<7;x++)for(let z=-5;z<5;z++)S.t[(Z0/2+z)*92+X0/2+x]=1;for(let x=-1;x<4;x++)for(let z=-9;z<-5;z++)S.t[(Z0/2+z)*92+X0/2+x]=1;S.hroty=[];S.zar=[];S.brany=[];S.hrobM=[];const l=[],p=(x,z,r)=>l.push({x:X0+x,z:Z0+z,r,typ:'_',hp:1e9,s:1,ry:0});for(const a of PREK)p(...a);for(const k in PREK_K)if(!C.dv.pryc?.(k))for(const a of PREK_K[k])p(...a);for(const[a,b,c,d]of HRAN){const r=.45;for(let x=a+r;x<=b-r+.01;x+=.6)for(const z of[c+r*.4,d-r*.4])p(x,z,r);for(let z=c;z<=d;z+=.6)for(const x of[a+r*.4,b-r*.4])p(x,z,r)}for(const k of kameny())if(k.ma)p(k.x,k.z,.42);for(const m of MISTA_T)p(m.x,m.z,.45);for(const s of[-1,1])p(SIN_S[0]+s*4.6,SIN_S[1]+.15,.5);S.ob=l;
 h.x=X0+.2;h.z=Z0+1.6;h.a=PI;h.vx=h.vz=0;C.yaw=PI;C.pitch=-.04;h.bx=h.x;h.bz2=h.z;h.zbr=[zb];kx=h.x;kz=h.z;zab=null;zabT=0;C.skok=1;G.foes=TERC.map(([x,z])=>({k:'kostra',terc:1,x:X0+x,z:Z0+z,x0:X0+x,z0:Z0+z,y:0,a:-PI/2,s:1.2,r:.6,hp:1e7,max:1e7,st:'jde',t:1e9,sn:0,sn0:1,f:1,kx:0,kz:0,vx:0,vz:0,wx:0,wz:0,n:0,run:0,u:0,v:0,ux:0,uv:0,rany:0}));
 C.S.zem.visible=false;cam.near=.12;cam.updateProjectionMatrix();uK.copy(U.uKey.value);q.sm=null}
// Schová se vždycky, i když je dvůr už vypnutý: jediný opožděný snímek by jinak nechal louku ležet přes celé podzemí.
const schovej=()=>{if(!q)return;G3.schovej();q.nebe.visible=q.hlad.visible=false;for(const s of[q.o,...Object.values(q.l)])for(const d of Object.values(s)){d.i=0;d.konec()}if(q.zem){q.zem.i=0;q.zem.konec()}};
function vypni(){schovej();if(!zap)return;zap=0;C.S.zem.visible=true;srovnej(C.S.kb);U.uKey.value.copy(uK);U.uMl.value.set(0,0,0,0);post.u.uB.value=.205;cam.near=1;cam.fov=30;cam.updateProjectionMatrix()}
// ---------- krok: ovládání, terče ----------
const vRanu=h=>h.x-X0>RAN[0]&&h.z-Z0>RAN[1]&&h.z-Z0<RAN[3];
// kdo je na dosah: vrátí klíč postavy nebo náhrobku
function blizko(h){let b=null,m=1e9;for(const k in MISTA_D){if(C.dv.pryc?.(k))continue;const p=MISTA_D[k],d=min(hypot(h.x-X0-p.st[0],h.z-Z0-p.st[1])-1.4,hypot(h.x-X0-p.x,h.z-Z0-p.z)-p.r-.4);if(d<0&&d<m){m=d;b=k}}if(!b){let m=1.7;for(const q of MISTA_T){const d=hypot(h.x-X0-q.x,h.z-Z0-q.z);if(d<m){m=d;b='t:'+q.k}}}if(!b)for(const k of kameny())if(k.ma&&hypot(h.x-X0-k.x,h.z-Z0-k.z)<1.25)b='k:'+k.k;return b}
function vstup(I){const G=C.G,h=G.h,ui=C.dv.ui;if(C.dv.stoj?.()){for(const k of['mx','mz','skok','sek','spec','mag','mag2'])I[k]=0;I.str=false;if(!zab){I.ax=I.az=0}else I.ax=I.az=0;return I}
 if(I.mx||I.mz||I.skok||I.sek||I.str||I.spec||I.mag)klidT=0;const n=ui?.nab;if(n&&(I.mag||C.pad&&I.skok)){I.mag=I.skok=0;ui.akce(n)}const v=vRanu(h);if(!v){I.str=false;I.sek=I.sek&&0;I.spec=0;if(!C.fp&&(I.mx||I.mz)){I.ax=I.az=0}else if(!C.fp&&!C.pad)I.ax=I.az=0}I.vym=I.vyb=I.mag2=0;return I}
// po chvíli nečinnosti si hrobník sedne a čistí zbraň, jakýkoli pohyb ho hned zvedne
let klidT=0;const SEDNI=14;
function krok(dt){const G=C.G,h=G.h,v=vRanu(h);t+=dt;klidT=v||C.fp||C.dv.stoj?.()||abs(h.vx)+abs(h.vz)>.3?0:klidT+dt;h.sedi=klidT>SEDNI?1:0;if(h.sedi&&(klidT-SEDNI)%1.25<dt&&klidT>SEDNI+1.2)zni('latka',h.x,h.z,0,.7);if(!!G.boj!=v){G.boj=v?{t:0,dvur:1}:null;if(v){const w=C.zb();w.zar=100}}h.hp=h.mhp;h.inv=max(h.inv,0);if(v){const w=C.zb();if(w.zar<100&&(G.zarT=(G.zarT||0)+dt)>3){G.zarT=0;w.zar=100}}
 for(const e of G.foes){if(e.hp<1e7-.01){e.uv+=min(3,(1e7-e.hp)*.18+.5)*(e.kx>=0?1:-1);e.rany+=1e7-e.hp;e.rt=t;e.hp=1e7}e.kx=e.kz=0;e.x=e.x0;e.z=e.z0;e.st='jde';e.dead=0;e.zm=0;e.jam=null;e.uv+=(-e.ux*70-e.uv*4)*dt;e.ux+=e.uv*dt;e.ux=max(-.5,min(.5,e.ux))}
 if(zabT<1&&zab)zabT=min(1,zabT+dt*1.9);else if(!zab&&zabT>0)zabT=max(0,zabT-dt*2.4)}
// ---------- kreslení ----------
// stm = ztmavení kolem trofeje, na kterou se hráč dívá; vybr = její místo
let stm=0,vybr=null;
const svit_=(x,z,r_,c,s,y)=>sv.dej(X0+x,Z0+z,r_,c,s,y),svit=(x,z,r_,c,s,y)=>svit_(x,z,r_,c,s*(1-.82*stm),y),plam=(x,y,z,v,f,c='#ffa040')=>{const u=v*(.92+.14*sin(t*9+f*3)+.05*sin(t*23+f));X.plamen.dej(X0+x,y+u*.55,Z0+z,u*1.15,u*2,1,0,C.fp?C.yaw:0,.12*sin(t*7+f),c,1);zare.dej(X0+x,y+u*.6,Z0+z,u*2.4,0,14,c,.13,1)};
function kresli(dt){if(!zap){schovej();return}const G=C.G,h=G.h,S=C.S,O=q.o,d=S.d,Zb=q.z=C.dv.ui?.scena?.z||null,u0=Zb?min(1,C.dv.ui.scena.t/Zb.d):0,bl=.9+.1*sin(t*7.3)*sin(t*3.1),D0=(n,x,y,z,s=1,rx=0,ry=0,rz=0)=>O[n].dej(X0+x,y,Z0+z,s,rx,ry,rz);q.nebe.visible=q.hlad.visible=true;S.zem.visible=false;oc.nebe.visible=false;
 den=q.uDen.value=ul.mat.konec2&&!Zb||Zb?.den?1:0;if(Zb){const p=Zb.h;if(p=='jde'){h.x=X0-3.5;h.z=Z0-10.6-u0*3.4;h.a=PI}else if(p){h.x=X0+p[0];h.z=Z0+p[1];h.a=p[2]}if(h.an){h.an.kt=2;h.an.kl=1}}
 // světlo: nízké slunce od severozápadu, po posledním konci zimní ráno
 M.set(-.6,.40,-.78).normalize();U.uKey.value.copy(M);if(den){U.uKeyC.value.set('#ffd9ae').multiplyScalar(1.35);U.uAmb.value.set('#5d6a80');U.uRimC.value.set('#ffe2c0')}else{U.uKeyC.value.set('#ff9d6a').multiplyScalar(sn_?1:1.32);U.uAmb.value.set(sn_?'#50608a':'#4a5478');U.uRimC.value.set('#ffb890').multiplyScalar(1.05)}if(U.uLev.value&&!den){U.uAmb.value.multiplyScalar(1.3);U.uKeyC.value.multiplyScalar(1.12)}// levné kreslení nemá stíny ani odlesky, bez toho by dvůr splynul do tmy
 {const k=zab||zabP;vybr=k&&k[0]=='t'&&k[1]==':'?MISTA_T.find(m=>m.k==k.slice(2)):null;stm=vybr?hl(0,1,zabT):0;if(stm){U.uKeyC.value.multiplyScalar(1-.8*stm);U.uAmb.value.multiplyScalar(1-.62*stm);U.uRimC.value.multiplyScalar(1-.7*stm)}}
 U.uJamN.value=0;
 q.zem.dej(X0,0,Z0);D0('dum',-9.5,0,-9.75);D0('kreslo',-7.2,.0,-4.8,.94);D0('stolek',-6.15,0,-4.55,1,0,.3,0);D0('jejiKamen',-7.2,0,-3.56,1,0,PI,0);D0('jama',HROB[0],0,HROB[1]);D0('studna',STUD[0],0,STUD[1]);D0('kul',-.95,-.02,-6.0,1.1,0,-.36,0);D0('nastenka',4,0,-6.05,1,0,.1,0);{const n=C.dv.papiry?.()||0;for(let i=0;i<n;i++)D0('papir',4+(i-1)*.44,1.36+.06*sin(i*4),-6.0+(i-1)*-.044,1,0,.1,.05*sin(i*5+1))}D0('kovarna',8.6,0,-6.9,1.05);D0('kovadlina',9.85,0,-4.2,1,0,.5,0);D0('stojan',11.4,0,-4.6,1,0,-.25,0);D0('kostnice',-12.9,0,.3,1,0,PI/2-.15,0);D0('stupne',-11.3,0,4.3,1,0,.2,0);D0('stulS',-9.35,0,1.72,1,0,.12,0);D0('breh',VODA[0],0,VODA[1]);D0('molo',4.35,0,5.55,1,0,.1,0);D0('lod',7.0,-.42+.025*sin(t*1.1),5.9,1,.02*sin(t*.9),.12,.025*sin(t*1.3));
 for(const[x,z,a]of LAMPY){D0('lampa',x,0,z,1,0,a,0);const lx=x+cos(a)*.38,lz=z-sin(a)*.38;svit(lx,lz,6.4,'#ffc084',.72*bl,2.1);zare.dej(X0+lx,2.17,Z0+lz,1.25,0,14,'#ff9a48',.13,1)}
 for(let i=0;i<14;i++)if(i>5&&i<11)continue;else if(i==5)D0('brana',-3,vyskaD(-3,-11.9)-.05,-11.9);else D0('plot',-13+i*2,vyskaD(-13+i*2,-11.9)-.05,-11.9);for(const s of[-1,1])for(let i=0;i<9;i++)D0('plot',s*14.6,vyskaD(s*14.6,-10.9+i*2)-.05,-10.9+i*2,1,0,PI/2,0);for(const[x,z]of[[-14.6,-11.9],[14.6,-11.9],[-14.6,6.2],[14.6,6.2],[-4,-11.9],[-2,-11.9]])D0('sloupek',x,vyskaD(x,z)-.1,z);
 for(const a of q.tr)O.trava.dej(X0+a[0],a[1],Z0+a[2],a[3],.05*sin(t*1.7+a[0]),a[4],.07*sin(t*1.3+a[2]*2));if(!sn_&&!den)for(const a of q.li)O.listi.dej(X0+a[0],a[1],Z0+a[2],a[3],0,a[4],0);
 for(const[k,x,z,s,ry]of[['stromN',-13.6,-13.4,1.5,.4],['stromN',12.9,-12.9,1.35,2.2],['stromN',10.9,-16.2,1.6,4],['stromN',-4.6,-16.6,1.7,1.2],['stromN',15.6,-3.4,1.25,.7],['stromN',-16.2,3.2,1.4,3],['ker',13.4,5.4,1,1],['ker',-13.6,6.6,1.1,2],['ker',9.6,-11.1,1,.5]])d[k]?.dej(X0+x,vyskaD(x,z)-.1,Z0+z,s,0,ry,0);
 // náhrobky pohřbených bossů a květiny, přibývají s pohřbenými mrtvými
 const K=kameny(),kv=min(80,Math.floor((ul.st.pohr||0)/7));K.forEach((k,i)=>{if(k.ma)D0('kamen'+i%3,k.x,0,k.z,1,0,.1*sin(i*3),.03*sin(i*7))});for(let i=0;i<kv;i++){const a=q.kv[i];if(K[a[4]].ma)D0('kvet',a[0],vyskaD(a[0],a[1]),a[1],a[2],0,a[3],0)}if(akt()>2)for(let i=0;i<7;i++)D0('kvet',-7.75+i*.19,vyskaD(-7.2,-3.2),-3.28+.06*sin(i*5),1,0,i,0);
 // svíce: tolik zhasnutých, kolik jich zhaslo nejlepšímu povolání
 {const zh=Math.max(0,...Object.values(ul.sv||{}).map(v=>v||0)),c=cos(.2),s=sin(.2);let j=0;for(let i=0;i<20;i++){const[a,y,b]=SVX(i),x=-11.3+a*c+b*s,z=4.3-a*s+b*c,on=i>=zh,vh=on?.24:.09;O[on?'sviZ':'sviN'].dej(X0+x,y,Z0+z,1,0,i,0);if(on&&!Zb?.zhas){plam(x,y+vh+.01,z,.085,i,'#ffb050')}}if(zh<20)svit(-11.2,4.6,4.4*(1-.4*zh/20),'#ffa850',1.1*bl*(1-.75*zh/20),1.2)}
 // okna domu, lampa na stolku, výheň
 svit(-11.2,-8.7,4.6,'#ffb050',1.1,1.3);svit(-7.1,-8.7,3.6,'#ffb050',.8,1.3);svit(-6.05,-4.6,4.2,'#ffc070',1.05*bl,1.05);zare.dej(X0-6.03,.83,Z0-4.61,.8,0,14,'#ffa850',.15*bl,1);
 blik=max(0,blik-dt*3);svit(8.4,-7.1,4.6,'#ff7a2c',(1.5+.4*sin(t*2.4)+blik)*bl,1.2);for(let i=0;i<4;i++)plam(8.15+i*.17,1.05,-7.5+.06*sin(i*5),.2+.05*sin(t*3+i),i+20,'#ff8a34');if(R()<dt*(hrub?4:9))ef.p(D.uhlik,X0+8.4+(R()-.5)*.6,1.2,Z0-7.45,(R()-.5)*.3,1.2+R(),(R()-.5)*.2,1+R(),.035,.01,'#ff9a40',1.3,-.1,.3,.4);if(R()<dt*2.4)ef.p(D.kour,X0-11.9,5.4,Z0-11.2,.25,.7,.05,4+R()*2,.35,1.7,'#6d6470',.16,-.02,.2,.3,0,0,.2);
 for(const[x,y,z]of[[-10.1,.98,1.55],[-9.95,1.03,1.62],[-9.7,.99,1.5]])plam(x,y+.1,z,.075,x*9,'#ffb050');svit(-9.4,1.9,3.8,'#ffb060',1.0*bl,1.4);svit(-12.0,.3,3,'#ffae5a',.55*bl,.8);
 // zvonek a provázek do studny
 cuk-=dt;cukT+=dt;if(cuk<0){cuk=8+R()*6;cukT=0;vel+=5;if(!C.dv.stoj?.())ruch('zvonecek0')}if(C.dv.klep){C.dv.klep=0;cukT=0;vel+=6}{const n=max(3,Math.ceil(dt*120)),e=dt/n;for(let i=0;i<n;i++){vel+=(-uhel*62-vel*1.5)*e;uhel+=vel*e}uhel=min(1.1,max(-1.1,uhel))}
 const ka=-.36,zx=-.95+cos(ka)*.84*1.1,zz=-6.0-sin(ka)*.84*1.1,zy=2.21*1.1;D0('zvon',zx,zy,zz,1.3,0,ka,uhel);{const nap=exp(-cukT*3),a=[zx+sin(uhel)*.28,zy-.28,zz],ni=Zb?.nit,b=ni?[zx+.05+.05*sin(t*1.3),zy-1.02,zz+.12+.04*sin(t)]:[STUD[0]-.35,1.0,STUD[1]+.1],c=ni?[zx+.08+.08*sin(t*1.3-.4),zy-1.2,zz+.15]:[STUD[0]-.1,-1.4,STUD[1]];const P_=[a];for(let i=1;i<=9;i++){const u=i/9;P_.push([mix(a[0],b[0],u),mix(a[1],b[1],u)-(ni?0:sin(u*PI)*.32*(1-nap)),mix(a[2],b[2],u)+.05*sin(u*PI)])}P_.push(c);for(let i=1;i<P_.length;i++)X.jisk.usek(X0+P_[i-1][0],P_[i-1][1],Z0+P_[i-1][2],X0+P_[i][0],P_[i][1],Z0+P_[i][2],.014,'#d6c8a4',1)}
 sin_(dt);smrt(dt,h);lide(dt,h);
 for(const e of G.foes){O.terc.dej(e.x,0,e.z,1.12,0,-PI/2+.1*sin(e.z),e.ux);if(e.rt>t-.12)O.terc.it.setXYZW(O.terc.i-1,1,.8,.5,.35)}
 // předmět na okraji: první osoba i shora mají prach a listí ve vzduchu
 for(let i=0;i<q.vz.length;i++){const[a,b,c,g]=q.vz[i];if(sn_&&!den){const y=6-((c*6+t*(.35+g*.4))%6);zare.dej(X0+((a*30+t*.2)%30)-15,y,Z0-11+b*21,.022+g*.024,0,14,'#dfe8f6',.8,1)}else{const x=((a*30+t*.25*(g+.3))%30)-15,y=.4+c*2.6+.3*sin(t*.6+i);zare.dej(X0+x,y,Z0-9+b*16,.02+g*.018,0,14,'#ffcf9a',.35+.3*sin(t*1.1+i*2),1)}}
 if(R()<dt*(hrub?.7:1.4)){const x=(R()-.5)*26,z=-10+R()*18;ef.p(D.kour,X0+x,.3+R()*.2,Z0+z,.18,.015,.03,8+R()*4,1.2+R(),2.8+R()*1.4,den?'#c9ced8':'#6d6680',.07,0,0,.4,0,0,(R()-.5)*.1)}
 if(R()<dt*3)ef.p(D.kour,X0+VODA[0]+(R()-.5)*5,-.1,Z0+VODA[1]+(R()-.5)*2.4,.1,.03,0,6+R()*3,.7,1.8,'#7d8494',.08,0,0,.3,0,0,.05);q.zem.konec();for(const s of[q.o,...Object.values(q.l)])for(const d1 of Object.values(s))d1.konec();G3.konec()}
// síň trofejí: prázdná je chladná a svítí v ní jen visací lampa, každá trofej přidá svíce a teplé světlo
function sin_(dt){const O=q.o,Zb=q.z,[x0,z0]=SIN_S,D0=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>O[n].dej(X0+x,y,Z0+z,s,rx,ry,rz);D0('sin',x0,0,z0);const ky=.035*sin(t*.9);D0('lampaS',x0+4.2*ky*.4,4.05,z0-.95,1,t*.05,0,ky);zare.dej(X0+x0+.07*ky,4.06,Z0+z0-.95,1.15,0,14,'#ff9a48',.14,1);svit(x0,z0-1.2,5.2,'#ffb878',.34*(.94+.06*sin(t*7.3)),3.4);svit(x0,z0-.6,6.4,'#8ea6d8',.34,2.2);
 const poc_=[0,0,0];MISTA_T.forEach((m,i)=>{let l=lezi(m.k),c=cos(m.a),s=sin(m.a),od=(x,z)=>[m.x+x*c+z*s,m.z-x*s+z*c];C.ms.dej(m.k=='x'?'trofej_podstavecX':'trofej_podstavec',X0+m.x,.14,Z0+m.z,{a:m.a,sy:m.vy});if(m.k!='x'&&!C.ms.ma('trofej_podstavec'))O.stitek.dej(X0+m.x,.14,Z0+m.z,1.18,0,m.a,0,1.18*m.vy);
  // nová trofej se v ukázce objeví až po chvíli ve sloupu světla
  const nova=Zb?.trof&&mistoT(Zb.trof)==m?C.dv.ui.scena.t:-1,zj=nova<0?1:hl(.9,1.5,nova);if(nova>=0){const u=hl(.1,.9,nova)*(1-.75*hl(1.6,3.2,nova));X.papr.dej(X0+m.x,0,Z0+m.z,1.5,7,1,C.fp?0:-.1,uh(atan2(cam.position.x-X0-m.x,cam.position.z-Z0-m.z)),0,'#ffe2b0',.42*u);svit(m.x,m.z,3.4,'#ffe0b0',.95*u,2.4);if(!m.pr&&nova>.95&&nova<1.5){m.pr=1;ruch('tajna');for(let e=0;e<(hrub?14:34);e++){const a=R()*6.28,v=.35+R()*.7;ef.p(D.kour,X0+m.x+cos(a)*.3,deska(m)-.1+R()*.3,Z0+m.z+sin(a)*.3,cos(a)*v,.2+R()*.5,sin(a)*v,1.2+R()*1.2,.14,.7,'#b0a48e',.24,-.05,1.6,.3)}for(let e=0;e<(hrub?8:22);e++)ef.p(D.uhlik,X0+m.x+(R()-.5)*.7,deska(m)+.05+R()*.7,Z0+m.z+(R()-.5)*.7,(R()-.5)*.2,.25+R()*.4,(R()-.5)*.2,1.5+R()*1.5,.022,.008,'#ffdca0',1.1,-.03,.3,.4)}if(nova>1.6)m.pr=0;if(nova<.9)l=l.filter(k=>k!=Zb.trof)}
  const y=deska(m)-.01;l.forEach((k,j)=>{const dv=l.length>1,p=od(dv?(j?.17:-.17):0,dv?(j?.05:-.05):0),vz=k==Zb?.trof?zj:1,sk=(dv?.9:1)*(.9+.1*vz),yy=y+.25*(1-vz);C.ms.dej('trofej_'+k,X0+p[0],yy,Z0+p[1],{a:m.a,s:sk})});
  // svíce u paty: bez trofeje zhasnutá
  const on=l.length>0;for(const e of[i<6?1:-1]){const[x,z]=od(e*.46,.34+.04*e),f=i*3+e;O[on?'sviZ':'sviN'].dej(X0+x,.15,Z0+z,on?1:1.5,0,f,0);if(on)plam(x,.4,z,.075,f,'#ffb050')}
  if(on){const[x,z]=od(0,.7),vy=m==vybr?1+1.1*stm:1-.85*stm;svit_(x,z,2.1,'#ffb868',.62*vy*(.93+.07*sin(t*8+i*2)),y+.4);poc_[i>>2]++}else if(m.k!='x')svit(m.x,m.z,1.5,'#a8bce8',.3,1.6)});
 // společná záře za předměty: sílí s počtem trofejí a drží jejich obrysy i z dálky (jedna, dvanáct přes sebe zdržovalo)
 for(const e of[0,1,2])if(poc_[e]){const u=(e-1)*.95;zare.dej(X0+x0+sin(u)*4.3,1.75,Z0+z0-cos(u)*4.3,1.75,0,14,'#ff9c50',.03*poc_[e]*(1-stm)*(1-.5*hl(-9,-12.5,C.G.h.z-Z0)),1)}}
const tu=k=>!C.dv.pryc?.(k),G3=postavyGlb(sc,()=>C.telo?.stin,v=>{try{o.r.compile(v.mesh,cam,sc)}catch{}}),D1=(n,x,y,z,a=0,s=1)=>q.o[n].dej(x,y,z,s,0,a,0),O_=(n,x,y,z,a)=>q.l.obchodnik.mince.dej(x,y,z,1.25,0,a,0);let bl2=1;
// ruch práce a odkud zní
const PRACE_Z={brus:p=>['brus',p.x,p.z],foukni:p=>['foukni',p.x,p.z],nit:p=>['nit',p.x,p.z],latka:p=>['latka',p.x,p.z],mince1:p=>['mincka',p.x,p.z],shrabne:p=>['mince',p.x,p.z],puf:p=>['puf',p.x,p.z],bubla:p=>['bubla',p.x,p.z]};
// zvuk práce: slyšet je jen zblízka, při rozhovoru ztichne
const zni=(k,x,z,l,g=1)=>{const v=g*max(0,1-l/8.5)**1.3*(C.dv.stoj?.()?.35:1);if(v>.03&&!C.sim)ruch(k,{x,z,gain:v})};
function lide(dt,h){const Zb=q.z;G3.priprav();bl2=.92+.08*sin(t*6.7)*sin(t*2.9);if(Zb&&(Zb.nell=='brana'||Zb.nell=='jde')){const p=q.stoj??={f:3},u=min(1,C.dv.ui.scena.t/Zb.d),jd=Zb.nell=='jde',L=q.l.nell,x=X0-3.05,z=Z0-10.7-(jd?.5+u*3.3:0),kr=jd?t*3.1:0,w=sin(kr),y=vyskaD(-3.05,z-Z0),r=kost(null,x,y,z,0,jd?PI:.15,0,1.27),
  // unavená chůze: krátké kroky, váha z boku na bok, hlava skloněná, jednou se ohlédne
  b=kost(r,jd?.022*w:0,jd?.014*abs(cos(kr)):0,0,.055+.01*sin(t),.05*cos(kr)*jd,jd?.035*w:.02*sin(t*.7)),oh=jd?hl(.35,.5,u)*(1-hl(.62,.78,u)):0,H=kost(b,0,1.395,-.012,.16-.1*oh+.03*sin(t*.8),jd?.4*oh:.25+.1*sin(t*.5),.03*sin(t*.6)-(jd?.03*w:0));L.kabat.m4(b,0,0,0,0,0);L.hlava.m4(H,0,0,0,0,0);L.vlasy.m4(H,0,0,0,0,0);for(const q of[-1,1]){const f=kr+(q>0?PI:0),zd=jd?max(0,cos(f)):0;L.bota.m4(kost(r,q*.075,.095+.045*zd,jd?.13*sin(f):.02*q,jd?.28*zd*-1+.1*max(0,-sin(f)):0,q*.12,0),0,0,0,0,0)}sv.dej(x+.4,z+.8,3.4,'#ffcf9a',.7,1.7)}
 if(Zb?.dav)for(let i=0;i<16;i++){const x=-13+i*1.75+sin(i*7),D1=P.sbor?.[i%3==1?'cleb':'clen'];D1?.dej(X0+x,vyskaD(x,-13)-.1,Z0-12.5-abs(sin(i*3))*.8,1.75,.05*sin(t*.7+i),.2*sin(i*2.7+t*.2),.05*sin(t*.9+i*2))}
 for(const k of['nell','kovar','svickarka','prevoz','jeptiska','obchodnik','alchymista']){if(!tu(k))continue;const p=q.lid[k],m=MISTA_D[k],dx=h.x-p.x,dz=h.z-p.z,l=hypot(dx,dz),ml=C.dv.mluvi==k,bl_=l<4.6,cl_=zab==k?null:0;
  // v rozhovoru se dívají do kamery, jinak za hrdinou
  const u=zab==k&&zabT>.3?[uh(atan2(m.kam[0],m.kam[2])-p.a)*.62,-.05,1]:bl_?[uh(atan2(dx,dz)-p.a),k=='nell'?-.14:0,l]:null,L=q.l[k];if(k=='jeptiska')p.rub=rubN();V.set(p.x,1.1,p.z).project(cam);const mimo=V.z>1||abs(V.x)>1.3||abs(V.y)>1.5,glb=mimo||G3.kresli(k,p,dt,ml||u&&u[2]<2.6,ml),J=POHYB[k](p,t,dt,u,ml,(d,mm)=>{if(!glb)L[d]?.m4(mm,0,0,0,0,0)});
  const ud=p.uda;p.uda=null;if(ud&&PRACE_Z[ud])zni(...PRACE_Z[ud](p),l);
  if(mimo&&PREK_K[k])continue;
  if(k=='kovar'){const sx=sin(p.a),cz=cos(p.a),vb=glb?.84:1.2,bx=p.x+sx*vb,bz=p.z+cz*vb;q.brus={...q.brus,x:bx,z:bz,a:p.a+PI/2};if(!G3.kresli('brus',q.brus,dt,p.klid))C.ms.dej('dvur_brus',bx,0,bz,{a:p.a,cast:{kolo:[-(p.ko||0),0,0]}});
   if(p.tlak>.5){blik=max(blik,.5);const ix=p.x+sx*(vb-.28),iz=p.z+cz*(vb-.28),iy=glb?1.3:1.12;for(let i=ef.N(dt*(hrub?40:95));i--;){const v=2.2+R()*2.6,o=(R()-.5)*.5;ef.p(D.uhlik,ix,iy,iz,sx*v*.75+cz*o,.9+R()*1.3,cz*v*.75-sx*o,.3+R()*.4,.03,.012,'#ffb45a',1.5,10,1.2,0)}zare.dej(ix,iy,iz,.13+.05*R(),0,14,'#ffb050',.6,1);svit(ix-X0,iz-Z0,2.2,'#ffb060',.9+.5*R(),1.1)}
   if(ud=='foukni')for(let i=0;i<(hrub?5:12);i++)ef.p(D.kour,p.x+sx*.75,1.75,p.z+cz*.75,sx*(1+R())+(R()-.5)*.5,.1+R()*.2,cz*(1+R())+(R()-.5)*.5,.7+R()*.5,.06,.34,'#b8ab94',.28,0,2.6,.3)}
  if(k=='jeptiska'){/* hotové rubáše vedle ní přibývají po nocích */const r=sin(p.a),c=cos(p.a),sx=p.x+c*.95+r*.1,sz=p.z-r*.95+c*.1;D1('stolicka',sx,0,sz,p.a+.3);for(let i=0;i<(p.rub||0);i++)D1('slozeny',sx,.45+i*.075,sz,p.a+.3+.2*sin(i*5));sv.dej(p.x+.3,p.z+.6,2.6,'#ffc88a',.5*bl2,1.3);if(!glb&&p.nit&&p.jeh){const a=p.sev,b=p.jeh;X.jisk.usek(a[0],a[1],a[2],b[0],b[1],b[2],.0045,'#e8e0cc',1)}}
  if(k=='obchodnik'){const r=sin(p.a),c=cos(p.a);q.o.pokladna.dej(p.x+r*.86,0,p.z+c*.86,1.12,0,p.a,0,1.45);if(!glb&&p.slo)for(let i=0;i<min(8,Math.floor(((p.pt||0)%19)/1.55)+((p.pt||0)%1.55>.95?1:0))*(((p.pt||0)%19)<16?1:0);i++)O_('mince',p.slo[0],.695+i*.0115,p.slo[2],p.a+i);sv.dej(p.x+r*.7+c*.3,p.z+c*.7,2.3,'#ffc27a',.45*bl2,1.2)}
  if(k=='alchymista'){const r=sin(p.a),c=cos(p.a),lx=glb?.4:0,lz=glb?.56:.92,kx=p.x+r*lz+c*lx,kz=p.z+c*lz-r*lx;D1('kotel',kx,0,kz,p.a,glb?1:1.15);C.ms.dej('dvur_stul',p.x-1.35,0,p.z+.5,{a:1.0});for(let i=0;i<3;i++)plam(kx-X0+(i-1)*.1,.08,kz-Z0+.05*(i%2),.13,i+40,'#ff8a34');sv.dej(kx,kz,2.6,'#b6d468',.62*(.9+.1*sin(t*3.1)),1.25);sv.dej(kx,kz,1.9,'#ff8a3a',.5*bl2,.3);sv.dej(p.x-1.3,p.z+.9,2.2,'#ffc27a',.5*bl2,1.2);
   if(R()<dt*(hrub?4:8))ef.p(D.kour,kx+(R()-.5)*.3,.9,kz+(R()-.5)*.3,(R()-.5)*.1,.32+R()*.2,.04,1.6+R()*1.2,.09,.55,'#a9b88a',.15,-.02,.5,.3);
   if(ud=='puf')for(let i=0;i<(hrub?7:14);i++){const a=R()*6.28,v=.3+R()*.9;ef.p(D.kour,kx+cos(a)*.1,.95,kz+sin(a)*.1,cos(a)*v,.7+R()*1.1,sin(a)*v,1+R()*.9,.14,.8,['#8fa35a','#76839c','#a39a78'][i%3],.15,-.08,1.8,.4)}}
  if(k=='prevoz'){const[a,b,c]=J.lu;sv.dej(a,c,5.4,'#ffbe70',1.0*(.92+.08*sin(t*8)),b);zare.dej(a,b,c,1.2,0,14,'#ffa04c',.15,1);q.uL.value.set(a,c)}
  if(k=='svickarka'){sv.dej(p.x+.1,p.z+.35,3.2,'#ffc88a',.5,2.2);V.set(0,.42,0).applyMatrix4(J.h);zare.dej(V.x,V.y,V.z,1,0,14,'#ff9a44',.12,1)}
  if(k=='nell'){V.set(...J.hrnek).applyMatrix4(J.b);if(R()<dt*5)ef.p(D.kour,V.x,V.y+.07,V.z,0,.16,0,1.2,.015,.06,'#e8e0d8',.09,0,.3,.2)}
  J.h&&(p.hl=V.setFromMatrixPosition(J.h).clone())}}
// Smrt: v prvním jednání jen provázek a plechovka, ve druhém ruce na okraji, ve třetím sedí na studni s tváří hrobníka
function smrt(dt,h){if(C.dv.pryc?.('smrt'))return;const Zb=q.z,a=Zb?.smrt?3:ul.mat.konec2?3:akt(),l=q.l.smrt,[x,z]=STUD,ml=C.dv.mluvi=='smrt';const y=-.75+.12*sin(t*.7);q.o.plechovka.dej(X0+x+.62,1.03,Z0+z+.62,1.15,1.35,.5,.12*(ml?sin(t*31)*.4:0));X.jisk.usek(X0+x+.6,1.02,Z0+z+.56,X0+x-.1,.6,Z0+z,.011,'#d6c8a4',1);svit(x,z,2.4,a>2?'#cfe0ff':'#9fb8e0',.35+.1*sin(t*1.7),.4);
 if(a==2||ml&&a==1)for(const s of[-1,1]){const k=kost(null,X0+x+s*.36,a==1?.7:.985+.008*sin(t*1.1+s),Z0+z+.76,.12,s*-.12,0,1.45);l.ruka.m4(k,0,0,0,0,0)}
 if(a>2){const po=q.z?.smrt,uz=q.z?min(1,C.dv.ui.scena.t/q.z.d):0;q.sm??={h:{x:X0+x,z:Z0+z+.4,y:0,a:.1,hp:9,mhp:9,sk:0,zp:0,ss:1,ska:0,sek:9,vx:0,vz:0,run:0,f:0},A:an({})};const g=q.sm.h;if(po=='brana'||po=='jde'){g.x=X0-2.35;g.z=Z0-11-(po=='jde'?uz*3.6:0);g.a=po=='jde'?PI:-.5;g.y=0}else{g.x=X0+x;g.z=Z0+z+.95;g.a=.1;g.y=0}hrdinaTvar(C,q.sm,dt,ml,h,po!='brana'&&po!='jde',l);sv.dej(q.sm.h.x,q.sm.h.z+.4,3,'#c8d8ff',.5,1.6)}}
// ---------- kamera ----------
function kamera(dt){const h=C.G.h,vys=cam.aspect<1,k=1-exp(-dt*5);
 if(C.skok){C.skok=0;kx=h.x;kz=h.z}kx+=(X0+(h.x-X0)*.9-kx)*k;kz+=(Z0+(h.z-Z0)*.86-kz)*k;const ne=q.nebe;
 if(!C.fp){const d=vys?1.32:1;/* v síni trofejí se kamera podle polohy hrdiny plynule přiblíží */const si=hl(-8.6,-12.2,h.z-Z0)*hl(6.4,4.4,abs(h.x-X0-SIN_S[0])),sx=mix(kx,X0+SIN_S[0],si*.5);oko.set(sx,mix(6.4,4.5,si)*d,kz+mix(11.3,7.1,si)*d);cil.set(sx,mix(1.3,1.35,si),kz-mix(4.3,3.7,si));let f=vys?60:cam.aspect>1.9?36:42;
  if(zabT>0&&(zab||zabP)){const p0=misto_(zab||zabP),p=p0.k3&&(akt()>2||ul.mat.konec2)?{...p0,...p0.k3}:p0,e=hl(0,1,zabT),q1=vys?1.32:1;A1.set(X0+p.x+p.kam[0]*q1+.07*sin(t*.23),p.kam[1]+.03*sin(t*.31),Z0+p.z+p.kam[2]*q1);A2.set(X0+p.x+p.cil[0]*(vys?.3:1),p.cil[1]-(vys?.42:.3),Z0+p.z+p.cil[2]);oko.lerp(A1,e);cil.lerp(A2,e);f=mix(f,vys?p.f+8:p.f,e)}
  if(C.dv.scena){const s=C.dv.scena(dt,t,{oko,cil,mix,hl,X0,Z0});if(s)f=s}
  if(abs(cam.fov-f)>.01||cam.near!=.12){cam.fov=f;cam.near=.12;cam.updateProjectionMatrix()}cam.position.copy(oko);cam.up.set(0,1,0);cam.lookAt(cil);cam.updateMatrixWorld()}
 ne.position.copy(cam.position);ne.updateMatrixWorld()}
let zabP=null;const misto_=k=>k[1]==':'?zaberT(MISTA_T.find(m=>m.k==k.slice(2))):MISTA_D[k];
function ladeni(u){u.uStin.value.set(den?'#1a2030':'#0c0a1c');u.uSvt.value.set(den?'#fff6ea':'#ffeeda');u.uSlow.value=u.uKrev.value=u.uNeg.value=0;u.uTma.value+=((q.z?.tma||0)*2+stm*.7-u.uTma.value)*.05;u.uB.value=.14;const m=U.uMl.value;den?m.set(.34,.33,.36,.75):m.set(.072,.058,.088,.62)}
// promítne bod nad postavou na obrazovku (0–1), pro popisky
function bod(k){if(k[0]=='t'&&k[1]==':'){const m=misto_(k);V.set(X0+m.x,deska(MISTA_T.find(q=>q.k==k.slice(2)))+1.35,Z0+m.z).project(cam);return V.z>1?null:[V.x*.5+.5,.5-V.y*.5]}const n=k[1]==':'?kameny().find(e=>e.k==k.slice(2)):MISTA_D[k];const y=k[1]==':'?1.35:{nell:2.05,smrt:1.75,kovar:2.65,svickarka:2.75,prevoz:2.95,nastenka:2.4,jeptiska:1.95,obchodnik:1.95,alchymista:2.85}[k];V.set(X0+n.x,y,Z0+n.z).project(cam);return V.z>1?null:[V.x*.5+.5,.5-V.y*.5]}
return{predem,get q(){return q},zapni,vypni,vstup,krok,kresli,kamera,ladeni,blizko,bod,vRanu,stred:[X0,Z0],get zab(){return zab},vypni_:vypni,zaber(k){if(k)zabP=k;zab=k;if(k&&klid)zabT=1},
 // hrdina dojde na místo k rozhovoru
 postav(k){const h=C.G.h,p=MISTA_D[k];if(!p)return;h.x=X0+p.st[0];h.z=Z0+p.st[1];h.vx=h.vz=0;h.a=atan2(X0+p.x-h.x,Z0+p.z-h.z);C.yaw=h.a},get den(){return den},get skryt(){return zabT>.35||!!q?.z&&!q.z.h},smrtTed:()=>q?.sm}}
