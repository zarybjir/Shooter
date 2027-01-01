// Krypty: hřbitov, který se v prstencích svažuje k mauzoleu se zvonicí. Vnější prstenec má sedm částí kolem dokola, každá je jiné místo, vnitřní obklopuje hrobku.
// Úkol patra: rozeznít tři hrobní zvonky (úder lopatou), hrobka odpoví zvonem a otevře se. Obsah částí se losuje, tvar hřbitova zůstává.
import{Plan,rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math,D=PI/180;
// témata podlahy: 0 dlažba cest, 1 tráva, 2 dlaždice u hrobky, 3 prkna
const CX=92,CZ=62,A=80,B=61,N_=2.5,R1=.72;
// poloměr nadelipsy ve směru th (0 = jih, 90 = východ) a bod v násobku f
const pol=th=>1/((abs(sin(th))/A)**N_+(abs(cos(th))/B)**N_)**(1/N_);
const bod=(th,f)=>{const r=pol(th)*f;return[CX+sin(th)*r,CZ+cos(th)*r]},polar=(x,z)=>{const th=atan2(x-CX,z-CZ);return[th,hypot(x-CX,z-CZ)/pol(th)]};
const uh=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,mezi=(th,a,b)=>{const s=(a+b)/2;return abs(uh(th-s))<=(b-a)/2};
const oblouk=(a,b,f,k=40)=>Array.from({length:k+1},(_,i)=>bod(a+(b-a)*i/k,typeof f=='function'?f(i/k):f));
// budova hrobky: obdélník se zkosenými rohy
const MX=30,MZ=15,MC=7,vMauz=(x,z,o=0)=>{const a=abs(x-CX),b=abs(z-(CZ-2));return a<MX+o&&b<MZ+o&&a+b<MX+MZ-MC+o*1.4};
export function krypty(S){
 const P=new Plan(S,0),st=P.zona('start',{n:'The Gate',...xz(bod(0,.84))});
 // části vnějšího prstence proti směru hodin od brány
 const HR=[16,62,112,157,203,248,298,344].map(a=>(a+rs(-3,3))*D);HR[0]=16*D;HR[7]=344*D;
 const boj=['chudi','jamy','voda','tisy'],klid=mich(['dvorek','kaple']),sek=mich([0,1,2,4,5,6]),obs={};
 // klidná místa neleží vedle sebe ani hned u brány
 {let t=0;do{mich(sek)}while((abs(sek[0]-sek[1])<2||sek[0]==0&&sek[1]==6)&&t++<40);obs[sek[0]]=klid[0];obs[sek[1]]=klid[1];mich(boj).forEach((b,i)=>obs[sek[2+i]]=b);obs[3]='hrobky'}
 const JM={chudi:'The Paupers’ Field',jamy:'The Plague Pits',voda:'The Drowned Graves',tisy:'The Yew Maze',dvorek:'The Diggers’ Yard',kaple:'The Fallen Chapel',hrobky:'The Family Vaults'},TYP={dvorek:'kram',kaple:'udalost'};
 const ven=[];for(let i=0;i<7;i++){const d=obs[i],m=P.zona(TYP[d]||'boj',{n:JM[d],druh:d,a:HR[i],b:HR[i+1],...xz(bod((HR[i]+HR[i+1])/2,.86))});ven.push(m)}
 // vnitřní prstenec
 const vn={jih:P.zona('boj',{n:'The Forecourt',...xz([CX,CZ+27])}),vych:P.zona('boj',{n:'The Statue Walk',...xz([CX+44,CZ])}),zap:P.zona('boj',{n:'The Rose Beds',...xz([CX-44,CZ])}),sev:P.zona('straz',{n:'The Bone Court',...xz([CX,CZ-29])})};
 const uP=los([.3,.7]),pk=P.zona('poklad',{n:'The Sealed Vault',...xz(bod(HR[3]+(HR[4]-HR[3])*uP,.935))});
 const bo=P.zona('boss',{n:'The Mausoleum',...xz([CX,CZ-3])});
 // ---- podlaha ----
 P.pln(st,(x,z)=>{const[t,f]=polar(x,z);return f<1&&f>=R1&&mezi(t,-16*D,16*D)},1);
 for(const m of ven)P.pln(m,(x,z)=>{const[t,f]=polar(x,z);return f<1&&f>=R1&&!mezi(t,-16*D,16*D)&&mezi(uh(t),uh(m.a)>uh(m.b)?m.a:m.a,m.b)},1);
 const uhl=(x,z)=>atan2(x-CX,z-CZ),RO=atan2(MX-3,MZ-3);// směry rohů hrobky dělí vnitřní prstenec
 P.pln(vn.jih,(x,z)=>polar(x,z)[1]<R1&&!vMauz(x,z,2)&&abs(uhl(x,z))<RO,2);P.pln(vn.sev,(x,z)=>polar(x,z)[1]<R1&&!vMauz(x,z,2)&&abs(uhl(x,z))>PI-RO,2);
 P.pln(vn.vych,(x,z)=>polar(x,z)[1]<R1&&!vMauz(x,z,2)&&abs(uhl(x,z)-PI/2)<=PI/2-RO,1);P.pln(vn.zap,(x,z)=>polar(x,z)[1]<R1&&!vMauz(x,z,2)&&abs(uhl(x,z)+PI/2)<=PI/2-RO,1);
 P.pln(bo,(x,z)=>vMauz(x,z),2);
 // pokladna: ohrádka u severní zdi mezi rodinnými hrobkami
 pk.x=round(pk.x/2)*2;pk.z=round(pk.z/2)*2+1;P.pln(pk,(x,z)=>abs(x-pk.x)<6&&z<pk.z+4&&polar(x,z)[1]<1,2);
 // ---- cesty ----
 const okr=oblouk(-PI,PI,i=>.86+.022*sin(i*2*PI*5+1.3)+.014*sin(i*2*PI*9),90),gV=(84+rs(-9,9))*D,gZ=-(84+rs(-9,9))*D,otv=[[...bod(gV,R1),4.6],[...bod(gZ,R1),4.6]];
 const vnitr=hladce([[CX-34,CZ-16],[CX-43,CZ-3],[CX-38,CZ+15],[CX-22,CZ+26],[CX,CZ+28],[CX+22,CZ+26],[CX+38,CZ+15],[CX+43,CZ-3],[CX+34,CZ-16]],8),vst=[bod(0,.99),bod(0,.84)],kBr=[[CX,CZ+28],[CX,CZ+13]];
 const spV=[bod(gV,.84),bod(gV,R1),[CX+42,CZ+6]],spZ=[bod(gZ,.84),bod(gZ,R1),[CX-42,CZ+6]],kratka=[bod(0,.84),bod(0,R1-.06)];
 P.cesta(okr,2.9,0);P.cesta(vst,4.2,0);P.cesta(spV,2.7,0);P.cesta(spZ,2.7,0);P.cesta(kratka,2.6,0);P.cesta(vnitr,2.7,0,{jen:1});P.volno(kBr,5);
 // ---- hráze ----
 // obvodová zeď, terasa s plotem mezi prstenci a brány dvora kostí
 P.hraz(oblouk(-PI,PI,.985,150),{n:'hrbZed',l:2.5,t:6,sir:1.5,otv:[[...bod(0,.985),4.3]]});
 P.hraz(oblouk(-PI,PI,R1,120),{n:'hrbTeras',l:2.4,t:9,sir:1.25,otv:[...otv,[...bod(0,R1),2.1]],kon:'hrbSloup'});
 const zk=P.brana(vn.jih,...bod(0,R1),'z');zk.zkratka=1;
 const br=P.brana(bo,CX,CZ+13,'z');
 // dvůr kostí za hrobkou má dva vchody
 for(const s of[-1,1]){const a=[CX+s*(MX-3),CZ-2-MZ+2],b=bod(PI-s*RO,R1-.01),sx=(a[0]+b[0])/2,sz=(a[1]+b[1])/2;P.hraz([a,b],{n:'hrbTeras',l:2.4,t:6,sir:1.25,otv:[[sx,sz,2.2]],kon:'hrbSloup'});P.volno([[sx-3,sz],[sx+3,sz]],2)}
 {const zb=pk.z+4,zu=pk.z-5;P.hraz([[pk.x-6,zu],[pk.x-6,zb],[pk.x+6,zb],[pk.x+6,zu]],{n:'hrbTeras',l:2.4,t:9,sir:1.1,otv:[[pk.x,zb,2.2]],kon:'hrbSloup'});P.brana(pk,pk.x,zb-.5,'z')}
 // přepážky mezi částmi: živý plot nebo zídka od obou krajů, uprostřed průchod s cestou
 const pred=[];for(let i=0;i<8;i++){const a=HR[i],s=los(['tis','zidka','tis']),v=rs(.05,.075);if(i>0&&i<7&&rn()<.2)continue;for(const[f0,f1]of[[R1+.015,.86-v-.02],[.86+v+.02,.97]])if(f1-f0>.03)P.hraz(hladce([bod(a,f0),bod(a+rs(-.02,.02),(f0+f1)/2),bod(a,f1)],4),{n:s=='tis'?'zivyPlot':'hrbZidka',l:s=='tis'?2:2.2,t:s=='tis'?6:9,sir:1.15});pred.push(a)}
 const m=Object.fromEntries(ven.map(q=>[q.druh,q])),L=q=>(u,v)=>bod(q.a+(q.b-q.a)*u,R1+(1-R1)*v);
 OBSAH.brana(P,st,L({a:-16*D,b:16*D}));for(const q of ven)OBSAH[q.druh](P,q,L(q));OBSAH.hrobka(P,bo);OBSAH.jih(P,vn.jih);OBSAH.vych(P,vn.vych);OBSAH.zap(P,vn.zap);OBSAH.sev(P,vn.sev);
 // ---- zvonky: dva venku, jeden uvnitř ----
 const kandV=mich(ven.filter(q=>q.typ=='boj'&&q.druh!='hrobky'&&q.zv)),zv=[];for(const q of kandV){if(zv.length>1)break;if(zv.length&&abs(ven.indexOf(q)-ven.indexOf(zv[0]))<2&&kandV.length>2&&rn()<.8)continue;zv.push(q)}while(zv.length<2)zv.push(kandV.find(q=>!zv.includes(q)));zv.push(rn()<.5?vn.vych:vn.zap);
 vn.jih.hlavni=1;P.zvonky=zv.map(q=>{q.zvonek=q.hlavni=1;const[x,z]=q.zv,v=S.zariz(S.m[0],'zvon',x,z,{pl:1,zona:q.id});return v});
 // obrubníky podél cest, lampy střídavě po stranách, trsy trávy a řady náhrobků u zdí
 const kriz=(x,z)=>[vst,spV,spZ,kratka].some(c=>odCary(x,z,c)[0]<3.4)||S.tem[P.i(x,z)]>1;P.lemy(okr,3.1,'hrbObruba',2.4,kriz);for(const c of[spV,spZ])P.lemy(c,2.9,'hrbObruba',2.4,(x,z)=>S.tem[P.i(x,z)]>1||odCary(x,z,okr)[0]<3.3);
 {let i=0;for(const[x,z,a]of kroky(okr,15)){const s=i++%2?1:-1,X=x+cos(a)*3.9*s,Z=z-sin(a)*3.9*s;if(!P.volne(X,Z,.6)||kriz(X,Z)||P.zvonky.some(v=>hypot(v.x-X,v.z-Z)<4))continue;P.st('hrbLampa',X,Z,{r:.35,a:a+(s>0?PI:0)});P.svetlo(X,Z,8.5,'#ffa048',1.25,3)}}
 for(let g=0,n=0;g<900&&n<230;g++){const x=rs(4,180),z=rs(4,128),k=P.i(x,z);if(S.t[k]!=1||S.tem[k]!=1||P.holo.has(k))continue;n++;P.stav.push({n:'hrbTrava'+(n%2),x,z,a:rn()*6.3,s:rs(.8,1.35),sy:rs(.8,1.3)})}
 for(const q of ven){if(q.druh=='hrobky'||q.druh=='chudi'||q.druh=='kaple')continue;for(const v of[.9,.1])for(let u=.08;u<.95;u+=.07){if(rn()<.42)continue;const[x,z]=bod(q.a+(q.b-q.a)*u,R1+(1-R1)*(v+rs(-.02,.02)));if(P.volne(x,z,1.1)&&!P.holo.has(P.i(x,z))&&!P.stav.some(s=>s.n.startsWith('hrbNahrob')&&hypot(s.x-x,s.z-z)<2.6)&&!P.zvonky.some(s=>hypot(s.x-x,s.z-z)<3.6))P.st('hrbNahrob'+ri(0,3),x,z,{r:.45,a:rs(-.25,.25),s:rs(.95,1.25)})}}
 P.zvonice={n:'mauzZvon',x:0,y:17.8,z:13};P.strZ=(x,z)=>abs(x-CX)<34&&z<CZ-16&&z>CZ-30;const K=P.hotovo(st,{jm:'krypty',tt:T=>[{...T[0],zem:'sterk'},{...T[1],zem:'louka',cast:'list'},T[2],T[3]],boss:bo,brana:br,zkratka:zk,zona0:vn.jih});P.chyba=P.souvisla(st,[...P.zvonky.map(v=>[v.x+1.9,v.z]),[br.x,br.z+3],[zk.x,zk.z+3],[zk.x,zk.z-3]]);return K}
const xz=([x,z])=>({x,z});
// ---------- obsah jednotlivých míst; L(u,v) = poloha v části: u po obvodu, v od vnitřního okraje ven ----------
const OBSAH={
brana(P,m,L){const[x,z]=L(.5,.93);P.st('hrbBrana',x,z,{rr:[[-4.6,0,1.3],[4.6,0,1.3]]});for(const s of[.12,.88]){const q=L(s,.72);P.st('hrbTisN',q[0],q[1],{r:.8,s:rs(.95,1.15)})}P.svetlo(x-4.4,z-1,7,'#ffb060',1,3);P.svetlo(x+4.4,z-1,7,'#ffb060',1,3)},
// pole chudých: řady nízkých mohyl, uprostřed vysoký kříž
chudi(P,m,L){const[x,z]=L(.52,.24);P.st('hrbKriz',x,z,{r:1.2});m.zv=L(.5,.72);for(const v of[.16,.38,.8,.94])for(let u=.1;u<.93;u+=.085){if(rn()<.16)continue;const q=L(u+rs(-.008,.008),v+rs(-.015,.015));if(P.tile(...q)==1&&!P.holo.has(P.i(...q))&&hypot(q[0]-x,q[1]-z)>3.4&&hypot(q[0]-m.zv[0],q[1]-m.zv[1])>3.5)P.st('mohyla'+ri(0,2),q[0],q[1],{a:rs(-.15,.15),s:rs(.9,1.1)})}P.skupina(m,...L(.5,.5),{rez:'spi',r:7,pod:1})},
// morové jámy: otevřené hroby pro desítky lidí, vápno a káry
jamy(P,m,L){const J=[[.24,.26,5.2,3],[.72,.2,4.4,2.6],[.5,.86,7,2.6]];for(const[u,v,a,b]of J){const[x,z]=L(u,v),n=rn()*9;P.vloz((X,Z)=>hypot((X-x)/a,(Z-z)/b)<1+.14*sin(atan2(X-x,Z-z)*3+n),8)}const k=L(.5,.24);P.st('hrbKara',k[0],k[1],{a:rs(-.5,.5),r:1.3});m.zv=L(.14,.78);P.rek('sud',...L(.9,.7));P.skupina(m,...L(.3,.55),{r:4});P.skupina(m,...L(.78,.55),{rez:'hlidka',cesta:[L(.86,.5),L(.14,.5)],r:2.6,pod:.7})},
// zatopené hroby: mělká voda s nakloněnými kameny, přes ni lávka
voda(P,m,L){const[x,z]=L(.5,.16),n=rn()*9;P.vloz((X,Z)=>{const[q,,u]=odCary(X,Z,[L(.16,.14),L(.42,.28),L(.64,.12),L(.86,.24)]);return q<4.2+1.3*sin(u*.35+n)},3);P.vloz((X,Z)=>hypot((X-L(.3,.9)[0])/7,(Z-L(.3,.9)[1])/3.4)<1,3);for(const[u,v]of[[.3,.2],[.52,.18],[.7,.16],[.3,.88]]){const q=L(u,v);P.st('hrbNahnuty',q[0],q[1],{a:rs(-.6,.6),s:rs(.9,1.2)})}const w=L(.8,.84);P.st('hrbVrba',w[0],w[1],{r:.9});m.zv=L(.56,.82);P.skupina(m,...L(.45,.52),{r:5,rez:'spi'});P.skupina(m,...L(.82,.55),{r:3})},
// tisové bludiště: dva zahnuté ploty kolem kašny
tisy(P,m,L){const[x,z]=L(.5,.52);P.holo.delete(0);const c=L(.5,.2);P.st('hrbAndel',c[0],c[1],{r:1.1});for(const[u0,v0,u1,v1]of[[.2,.16,.34,.32],[.66,.32,.82,.16],[.2,.9,.36,.74],[.64,.74,.8,.9]])P.hraz(hladce([L(u0,v0),L((u0+u1)/2,(v0+v1)/2+.05),L(u1,v1)],5),{n:'zivyPlot',l:2,t:6,sir:1.1});m.zv=L(.5,.86);P.skupina(m,x,z,{rez:'hlidka',cesta:[L(.1,.5),L(.9,.5)],r:3,pod:.8});P.skupina(m,...L(.5,.68),{r:3.4,pod:.9})},
// dvorek hrobníků: kůlna, rakve na sobě, čerstvě vykopané hroby; stojí tu kramář
dvorek(P,m,L){P.barva((X,Z)=>{const q=L(.5,.5);return hypot((X-q[0])/9,(Z-q[1])/6.5)<1&&P.S.rm[P.i(X,Z)]==m.id},3);const a=L(.5,.9),b=Math.atan2(CX-a[0],CZ-a[1]);P.st('hrbKulna',a[0],a[1],{a:b,rr:[[-2.6,0,2],[0,0,2.2],[2.6,0,2]]});const c=L(.2,.3);P.st('hrbRakve',c[0],c[1],{a:rs(-.4,.4),r:1.5});const k=L(.8,.28);P.st('hrbKara',k[0],k[1],{a:2.2+rs(-.3,.3),r:1.3});for(const[u,v]of[[.15,.75],[.86,.76]])P.rek('hrob',...L(u,v),{},1.6);P.svetlo(...L(.5,.72),8,'#ffae58',1.2,2.2)},
// zřícená kaple: obvodové zdi s dírami, uvnitř událost
kaple(P,m,L){const[x,z]=L(.5,.52),w=9,h=6,r=(a,b,o)=>P.hraz([a,b],{n:'hrbRuina',l:2.4,t:6,sir:1.1,otv:o});P.barva((X,Z)=>abs(X-x)<w&&abs(Z-z)<h,2);r([x-w,z-h],[x+w,z-h],[]);r([x-w,z-h],[x-w,z+h],[[x-w,z+1,3.4]]);r([x+w,z-h],[x+w,z+h],[[x+w,z+1,3.4]]);r([x-w,z+h],[x+w,z+h],[[x+1,z+h,5]]);m.x=x;m.z=z+.5;for(const s of[-1,1])P.rek('lavice',x+s*4.4,z+3,{ry:s*.2})},
// rodinné hrobky: průčelí v řadě u severní zdi, za mříží pokladna
hrobky(P,m,L){for(const u of[.12,.3,.5,.7,.88]){const[x,z]=L(u,.9);if(P.tile(x,z+2)==1&&abs(x-P.M.find(q=>q.typ=='poklad').x)>9)P.st('hrobkaF'+(u==.5?2:ri(0,1)),x,z-.6,{rr:[[-1.8,0,1.3],[0,0,1.3],[1.8,0,1.3]]})}m.zv=null;m.hlavni=1;P.skupina(m,...L(.5,.5),{rez:'hlidka',cesta:[L(.12,.5),L(.88,.5)],r:2.8,pod:.9});P.skupina(m,...L(.25,.55),{r:3,pod:.8})},
jih(P,m){for(const s of[-1,1]){P.st('hrbOhen',CX+s*9,CZ+17.5,{r:.9});P.svetlo(CX+s*9,CZ+17.5,8.5,'#ff9a48',1.5,2);P.st('hrbAndel',CX+s*21,CZ+30,{r:1.1,a:-s*.5})}P.skupina(m,CX,CZ+25,{rez:'modli',r:6.5,pod:1.5,k:[CX,CZ+10]})},
vych(P,m){for(const[x,z]of[[36,-9],[50,-10],[36,9],[51,10]])P.st('hrbSocha',CX+x,CZ+z,{r:.9,a:x>40?-PI/2:PI/2});m.zv=[CX+51,CZ+1];P.skupina(m,CX+44,CZ+2,{rez:'hlidka',cesta:[[CX+43,CZ-9],[CX+43,CZ+11]],r:3,pod:1})},
zap(P,m){for(const[x,z]of[[-37,-8],[-51,-8],[-37,9],[-51,9]])P.hraz([[CX+x-2.4,CZ+z],[CX+x+2.4,CZ+z]],{n:'hrbRuze',l:2.4,t:9,sir:1.05});m.zv=[CX-52,CZ+1];P.skupina(m,CX-44,CZ+2,{r:4,rez:'spi',pod:1})},
sev(P,m){for(const s of[-1,1])P.st('hrbKosti',CX+s*13,CZ-37,{r:1.5});},
hrobka(P,m){const{S}=P;for(const[a,b]of[[-16,-6],[16,-6],[-16,4],[16,4]]){const k=P.i(CX+a,CZ-2+b);S.t[k]=6;S.pilire.add(k)}P.st('hrbSarkofag',CX,CZ-13,{r:1.6});m.z=CZ-2;
 P.st('mauzoleum',CX,CZ-2,{strecha:m.id,dal:34})}};
