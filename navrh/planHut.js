// Zvonařská huť: vysoká pec, licí hala s kanály kovu, modelárna, ladírna a dvůr se zvony.
// Úkol patra: v peci otevřít výpusť, počkat, až v licí hale vychladne srdce zvonu, a donést ho velkému zvonu na dvoře. Ten zazvoní a zvonová šachta se otevře.
import{Plan,rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math;
// témata: 0 litinové pláty, 1 prkna modelárny, 2 škvára venku, 3 pláty ladírny
export function hut(S){
 const P=new Plan(S,5),zr=rn()<.5,X=x=>zr?184-x:x,p=(x,z)=>[X(x),z],b=l=>hladce(l.map(q=>p(...q)),6),A=a=>zr?-a:a,z_=(t,n,x,z,o)=>P.zona(t,{n,x:X(x),z,...o});
 const ob=(x,z,w,h,c=0)=>(u,v)=>{const a=abs(u-X(x)),q=abs(v-z);return a<w&&q<h&&a/2+q/2<(w+h-c)/2},je=(x,z,a,c,v=.1)=>{const f=rn()*6,g=rn()*6;return(u,w)=>{const q=atan2(u-X(x),w-z);return hypot((u-X(x))/a,(w-z)/c)<1+v*sin(q*3+f)+v*.6*sin(q*5+g)}};
 const st=z_('start','The Goods Yard',14,86),na=z_('boj','The Charging Floor',36,58),pe=z_('boj','The Furnace Hall',92,54,{hlavni:1}),li=z_('boj','The Casting Hall',92,98,{hlavni:1}),mo=z_('boj','The Pattern Shop',40,102,{hlavni:1}),dv=z_('boj','The Bell Yard',152,100,{hlavni:1}),la=z_('boj','The Tuning Room',150,56),ko=z_('straz','The Boiler House',154,20),
  kn=z_(rn()<.5?'kram':'udalost','The Night Canteen',30,24),sk=z_(kn.typ=='kram'?'udalost':'kram','The Rope Loft',68,122),pk=z_('poklad','The Strongroom',118,122),bo=z_('boss','The Bell Pit',92,19);
 // ---- haly a průchody ----
 P.pln(st,je(14,86,11,13),2);P.ulice(na,b([[18,80],[20,70],[28,62]]),5,2);P.pln(na,ob(36,56,17,11),0);P.pln(pe,ob(92,54,30,17,9),0);P.ulice(pe,[p(50,58),p(66,58)],6.5,0);
 P.pln(li,ob(92,98,28,14),0);P.ulice(li,[p(74,68),p(74,88)],5.5,0);P.ulice(li,[p(110,68),p(110,88)],5,0);P.ulice(li,[p(92,70),p(92,86)],2.2,0);
 P.pln(mo,ob(40,102,18,12),1);P.ulice(mo,b([[18,94],[22,100],[28,102]]),4.5,1);P.ulice(mo,[p(56,104),p(68,104)],5,1);P.ulice(mo,[p(38,66),p(38,92)],3.4,1);
 P.pln(dv,je(152,100,25,18),2);P.ulice(dv,[p(116,100),p(132,100)],6,2);P.pln(la,(u,v)=>hypot((u-X(150))/17,(v-56)/15)<1,3);P.ulice(la,[p(118,56),p(136,56)],6,3);P.ulice(la,[p(152,68),p(152,86)],5,3);
 P.pln(ko,ob(154,20,18,10),0);P.ulice(ko,[p(152,28),p(152,44)],4,0);P.pln(kn,ob(30,24,10,7),1);P.ulice(kn,[p(32,30),p(32,48)],2.8,1);P.pln(sk,ob(68,122,9,5),1);P.ulice(sk,[p(72,110),p(72,118)],2.8,1);P.pln(pk,ob(118,122,6,5),1);P.ulice(pk,[p(114,110),p(114,118)],1.9,1);P.pln(bo,ob(92,19,30,13,6),0);P.ulice(bo,[p(112,34),p(112,30)],2,0);P.ulice(pe,[p(112,42),p(112,36)],2,0);
 // ---- kov: od pece žlabem do licí haly a mezi formy ----
 const zlab=[p(92,57),p(92,88)],roz=[[p(92,88),p(76,94),p(70,104)],[p(92,88),p(92,106)],[p(92,88),p(108,94),p(114,104)]],ZL=[zlab,...roz],FO=[p(70,107),p(92,109),p(114,106)];
 P.volno([p(50,58),p(74,62),p(74,92)],3);P.volno([p(74,62),p(110,64),p(110,90)],2.6);P.volno([p(110,60),p(150,56),p(152,90)],3);P.volno([p(66,104),p(80,100),p(104,100),p(140,100)],2.4);P.volno(b([[18,80],[20,70],[28,62]]),3);P.volno([p(110,64),p(112,30)],2.6);P.volno(b([[18,94],[22,100],[40,102],[68,104]]),2.6);P.volno([p(38,66),p(38,92)],2.4);
 const br=P.brana(bo,X(112),35,'z');P.brana(pk,X(114),115,'z');
 // ---- okraj dvorů ----
 P.okraj('hutHalda',2,(u,v)=>{const x=zr?184-u:u;return x<27&&v>66&&v<104||x>124&&v>80});
 const s=(n,x,z,o={})=>P.st(n,X(x),z,{...o,a:A(o.a||0)}),sv=(x,z,r=8,c='#ffa050',i=1.1,y=2.4)=>P.svetlo(X(x),z,r,c,i,y),lam=(x,z)=>{s('hutLampa',x,z,{r:.3});sv(x,z,8.5,'#ffb870',1)};
 // pec u severní zdi haly, před ní výpusť
 s('hutPec',92,46,{r:5.6,dal:20});sv(92,54,14,'#ff7a28',1.9,2.4);sv(83,50,8,'#ff8a38',1.1,3);sv(101,50,8,'#ff8a38',1.1,3);s('hutJerab',70,46,{r:1,a:.5});for(const[x,z]of[[66,64],[118,64],[120,46]])lam(x,z);P.hraz([p(72,40),p(82,40)],{n:'hutPas',l:2.5,t:9,sir:1.1});
 s('hutKotlik',30,52,{r:1.2});s('hutVoz',44,60,{r:1.5,a:.4});for(const[x,z]of[[22,50],[50,50],[36,64]])lam(x,z);s('hutKoks',24,62,{r:1.8});
 for(const[i,[x,z]]of FO.entries())P.st('hutForma',x,z,{r:1.5,a:0});for(const[x,z]of[[68,90],[116,90],[84,110],[102,110]])lam(x,z);s('hutJerab',82,92,{r:.9,a:-.4});
 // modelárna: regály a dřevěné zvony
 for(const z of[96,108])for(const x of[30,46])P.hraz([p(x-4.5,z),p(x+4.5,z)],{n:'hutRegal',l:2.4,t:6,sir:1});for(const[x,z]of[[25,102],[54,98],[36,112]])s('hutModel',x,z,{r:.9});for(const[x,z]of[[24,93],[40,101.9],[56,110]])lam(x,z);
 // ladírna: zvony v kruhu podle velikosti
 for(let i=0;i<7;i++){const a=PI*.62+i*PI*.255,x=150+sin(a)*12.4,z=56+cos(a)*10.6;if(P.volne(X(x),z,1.6))s('hutZvon',x,z,{r:1.1*(.75+i*.09),s:.7+i*.1,a:a+PI})}sv(150,54,12,'#ffcc88',1.3,3.4);lam(138,48);lam(163,60);
 // dvůr: velký zvon bez srdce, kolem odlité zvony a haldy
 s('hutVelky',154,96,{rr:[[-2.6,0,.7],[2.6,0,.7]],dal:10});sv(154,100,11,'#ffb060',1.5,3);for(const[x,z]of[[138,110],[168,108],[170,92],[140,90]])if(P.volne(X(x),z,1.8))s('hutZvon',x,z,{r:1.4,s:1.25,a:rn()*6});s('hutKoks',146,114,{r:1.8});for(const[x,z]of[[134,104],[164,112],[160,86]])lam(x,z);
 for(const x of[144,154,164])s('hutKotel',x,14,{r:1.9});for(const[x,z]of[[140,24],[168,24]])lam(x,z);sv(154,18,12,'#ff7a30',1.4,1.8);
 s('hutVoz',12,92,{r:1.5,a:1.2});lam(20,90);lam(10,78);lam(24,22);s('hutKotlik',38,20,{r:1.2});lam(66,121);lam(117,120);for(const[x,z]of[[70,12],[114,12],[70,27],[92,10]])lam(x,z);
 for(let g=0,n=0;g<700&&n<90;g++){const x=rs(6,178),z=rs(6,126);if(P.tile(x,z)!=1||P.holo.has(P.i(x,z)))continue;P.stav.push({n:'hutSkvara'+(n%2),x,z,a:rn()*6.3,s:rs(.7,1.3),sy:rs(.7,1.2)});n++}
 // žlaby až nakonec, ať do nich nic nepadne; přes ně vedou plechové lávky
 const LA=[p(92,66),p(92,79),p(83,91.5),p(101,91.5),p(74,98),p(92,99),p(110,98)];for(const c of ZL)for(const[x,z,k,d]of P.pruh(c,1.25))if(S.t[k]==1&&!LA.some(q=>hypot(q[0]-x,q[1]-z)<2.1))S.t[k]=3;for(const[x,z]of LA)P.stav.push({n:'hutLavka',x,z,a:0,s:1,sy:1});for(const c of roz)for(const[x,z]of kroky(c,7))P.svetlo(x,z,5,'#ff7a20',.9,.6);for(const[x,z]of kroky(zlab,7))P.svetlo(x,z,5.5,'#ff7a20',1,.6);
 const g=(m,x,z,o={})=>P.skupina(m,X(x),z,{...o,cesta:o.cesta?.map(q=>p(...q))});
 g(na,36,56,{r:4.5});g(pe,78,60,{rez:'hlidka',cesta:[[66,58],[86,62]],r:3});g(pe,108,54,{r:4.5});g(li,100,104,{r:4});g(li,78,104,{rez:'hlidka',cesta:[[74,88],[80,104]],r:2.6,pod:.7});g(mo,38,102,{r:4,rez:'spi'});g(dv,152,103,{rez:'modli',r:5,pod:1.5,k:p(154,96)});g(la,150,57,{rez:'modli',r:4,k:p(150,50)});g(ko,154,23,{r:5});
 P.vypust=p(99,57);P.srdce=FO[1];P.zvon=p(154,99.5);P.mody=['hutSrdce'];
 P.kresli=(S,sv,spr,t,nb0,vi)=>{const U=S.C.G.plU;if(!U)return;if(U.n==1||U.n==2){const q=P.srdce;sv.dej(q[0],q[1]-1,7,'#ff7020',U.n==1?1.8:.9,1)}if(U.n==3){const h=S.C.G.h;S.d.hutSrdce.dej(h.x-sin(h.a)*.55,1.15,h.z-cos(h.a)*.55,.62,.5,h.a,0)}};
 const K=P.hotovo(st,{jm:'hut',boss:bo,brana:br,zkratka:null,zona0:pe,tt:T=>[{...T[0]},{...T[1],vz:null},{...T[2],vz:null},T[3]]});P.chyba=P.souvisla(st,[[br.x,br.z+4],P.vypust,[P.srdce[0],P.srdce[1]-2],P.zvon]);return K}
