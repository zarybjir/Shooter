// Katedrála: loď s pilíři, křížení, příčná loď, rajský dvůr s ambitem a krypta. Na podlahu křížení dopadá světlo rozety.
// Úkol patra: zhasnout čtyři zastavení křížové cesty. S každým potemní jeho křídlo, po posledním se otevře kněžiště.
import{Plan,rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math;
// témata: 0 mramor lodi, 1 parkety knihovny, 2 zahrada dvora, 3 krypta
export function chr(S){
 const P=new Plan(S,2),zr=rn()<.5,X=x=>zr?184-x:x,p=(x,z)=>[X(x),z],A=a=>zr?-a:a,z_=(t,n,x,z,o)=>P.zona(t,{n,x:X(x),z,...o}),ob=(x,z,w,h,c=0)=>(u,v)=>{const a=abs(u-X(x)),q=abs(v-z);return a<w&&q<h&&a+q<w+h-c};
 const st=z_('start','The West Door',92,122),lo=z_('boj','The Nave',92,92,{hlavni:1}),kz=z_('boj','The Crossing',92,54),tz=z_('boj','The Pilgrims’ Arm',46,54),tv=z_('boj','The Silent Arm',138,54,{hlavni:1}),dv=z_('boj','The Cloister',36,104,{hlavni:1}),kp=z_('boj','The Undercroft',150,100,{hlavni:1}),kn=z_('straz','The Chained Library',156,20),
  sa=z_(rn()<.5?'kram':'udalost','The Sacristy',46,24),zv=z_(sa.typ=='kram'?'udalost':'kram','The Bell Ringers’ Room',16,54),pk=z_('poklad','The Reliquary',174,54),bo=z_('boss','The High Altar',92,19);
 // ---- prostory ----
 P.pln(st,ob(92,122,12,7,3),0);P.pln(lo,ob(92,91,24,25),0);P.pln(kz,ob(92,54,24,12),0);P.pln(tz,ob(48,54,20,10),0);P.pln(tv,ob(136,54,20,10),0);P.pln(bo,ob(92,19,29,13,6),0);P.ulice(bo,[p(92,34),p(92,30)],2,0);P.ulice(kz,[p(92,44),p(92,36.5)],2,0);
 P.pln(dv,ob(36,98,25,22),2);P.ulice(dv,[p(40,62),p(40,78)],4,0);P.ulice(dv,[p(60,100),p(70,100)],4,0);
 P.pln(kp,ob(150,100,26,20,4),3);P.ulice(kp,[p(142,62),p(142,82)],4,3);P.ulice(kp,[p(114,104),p(126,104)],4,3);
 P.pln(kn,ob(156,20,21,12),1);P.ulice(kn,[p(146,30),p(146,46)],3.6,1);P.pln(sa,ob(46,24,11,7),1);P.ulice(sa,[p(46,30),p(46,46)],2.8,1);P.pln(zv,ob(16,54,7,7),0);P.ulice(zv,[p(22,54),p(30,54)],2.8,0);P.pln(pk,ob(172,54,6,6),0);P.ulice(pk,[p(155,54),p(167,54)],1.9,0);
 const br=P.brana(bo,CXX(92),35,'z');P.brana(pk,X(161),54,'x');
 P.volno([p(92,122),p(92,38)],5);P.volno([p(30,54),p(155,54)],3.4);P.volno([p(40,62),p(40,78)],2.6);P.volno([p(60,100),p(74,100),p(92,100),p(112,104),p(126,104)],2.8);P.volno([p(142,62),p(142,84)],2.6);P.volno([p(146,30),p(146,46)],2.4);P.volno([p(46,30),p(46,46)],2.2);
 // koberec středem lodi až k mříži, dlažba příčné lodi
 P.barva((u,v)=>abs(u-92)<3&&v>46&&v<118&&S.rm[P.i(u,v)]!=dv.id,0);
 const s=(n,x,z,o={})=>P.st(n,X(x),z,{...o,a:A(o.a||0)}),sv=(x,z,r=8,c='#ffae58',i=1.1,y=2.4,o={})=>{P.svetlo(X(x),z,r,c,i,y);Object.assign(P.sv[P.sv.length-1],o)},sve=(x,z,k)=>{s('chrSvicen',x,z,{r:.45});sv(x,z,8.5,'#ffae58',1.15,2.4,k==null?{}:{zas:k})};
 // ---- loď: dvě řady pilířů, lavice, lustry ----
 for(const z of[72,82,92,102,112])for(const q of[-1,1]){const x=92+q*13,k=P.i(X(x),z);s('chrPilir',x,z,{r:1.5});if(z<112)s('chrLustr',92+q*6.5,z+5,{y:0});sv(92+q*6.5,z+5,8,'#ffb868',.85,4)}for(const z of[76,80,86,90,96,107])for(const q of[-1,1])if(rn()<.84)s('chrLavice',92+q*8.2,z,{a:rs(-.06,.06),rr:[[-1.5,0,.55],[1.5,0,.55]]});
 for(const q of[-1,1])for(const z of[46,62])s('chrPilirV',92+q*16,z,{r:2});
 // světlo rozety na podlaze křížení: kruh barevných skvrn, okno samo by kamera neukázala
 {const B=['#e0402c','#3468e8','#e8a428','#8048e0','#2cb080','#e87428'];for(let i=0;i<12;i++){const a=(i+.5)*PI/6;P.svetlo(92+sin(a)*7.4,54+cos(a)*6.6,2.9,B[i%6],2.1,.6);if(i%2)P.svetlo(92+sin(a)*3.7,54+cos(a)*3.3,2.3,B[(i+3)%6],1.9,.6)}P.svetlo(92,54,2.4,'#ffe8c0',2.2,.6)}
 // příčné lodi: náhrobky rytířů, zpovědnice
 for(const[x,z]of[[36,48],[56,60],[126,48],[150,60]])s('chrTumba',x,z,{rr:[[-1.2,0,1],[1.2,0,1]]});for(const[x,z]of[[30,61],[60,46],[122,61],[150,46]])sve(x,z,x>92?3:null);s('chrZpoved',66,62,{r:1.6});
 // rajský dvůr: ambit dokola za nízkou zídkou s arkádou, uprostřed studna a strom
 P.barva((u,v)=>S.rm[P.i(u,v)]==dv.id&&!(abs(u-X(36))<15&&abs(v-98)<12.5),0);P.hraz([p(21,85.5),p(51,85.5),p(51,110.5),p(21,110.5),p(21,85.5)],{n:'chrArkada',l:2.6,t:9,sir:1.1,otv:[[X(36),85.5,2.8],[X(36),110.5,2.8],[X(51),100,2.8],[X(21),98,2.8]]});s('chrKasna',36,98,{r:2});s('chrStrom',27,92,{r:.9});s('chrStrom',46,105,{r:.9});for(const[x,z]of[[16,82],[56,82],[16,114],[56,114]])sve(x,z,1);sv(36,98,12,'#a8c0f0',1,4);
 // krypta: nízké pilíře a sarkofágy
 for(const x of[138,150,162])for(const z of[92,108])s('chrPilirK',x,z,{r:1.3});for(const[x,z]of[[144,92],[156,92],[144,109],[156,109],[168,100]])s('chrSarkofag',x,z,{r:1.5,a:rs(-.1,.1)});for(const[x,z]of[[132,100],[150,86],[150,115],[170,112]])sve(x,z,2);
 // knihovna: police s uličkami
 for(const z of[14,22])P.hraz([p(150,z),p(172,z)],{n:'chrPolice',l:2.4,t:6,sir:1,otv:[[X(161),z,2.4]]});for(const[x,z]of[[140,14],[172,28],[156,18]])sve(x,z);s('chrPult',142,22,{r:.9});
 for(const[x,z]of[[40,22],[16,50],[172,51]])sve(x,z);s('chrZvonP',16,59,{r:1.3});for(const q of[-1,1]){sve(92+q*20,14);sve(92+q*12,28);s('chrPilir',92+q*18,22,{r:1.5})}s('chrOltar',92,10,{r:2.2});sv(92,13,13,'#ffc070',1.6,3);sve(84,120);sve(100,120);
 // ---- zastavení ----
 const Z=[[72,96],[36,88],[150,100],[138,46.5]];P.zast=Z.map(([x,z],i)=>{s('chrZastav',x,z-1.3,{r:.9});sv(x,z,8,'#ffd080',1.5,2.6,{zas:i});return p(x,z+.9)});for(const[x,z]of[[72,80],[72,112]])sve(x,z,0);
 P.zhas=[0,0,0,0];for(const l of P.sv)if(l.zas!=null){const i0=l.i,q=l.zas;Object.defineProperty(l,'i',{get:()=>i0*(P.zhas[q]?.12:1)})}
 for(let g=0,n=0;g<800&&n<80;g++){const x=rs(4,180),z=rs(4,128);if(P.tile(x,z)!=1||P.holo.has(P.i(x,z)))continue;const tr=S.tem[P.i(x,z)]==2;P.stav.push({n:tr?'hrbTrava'+(n%2):'chrSut'+(n%2),x,z,a:rn()*6.3,s:rs(.7,1.3),sy:rs(.7,1.2)});n++}
 const g=(m,x,z,o={})=>P.skupina(m,X(x),z,{...o,cesta:o.cesta?.map(q=>p(...q))});
 g(lo,92,98,{rez:'modli',r:5,pod:1.3,k:p(92,40)});g(lo,74,84,{rez:'hlidka',cesta:[[74,74],[74,110]],r:2.4,pod:.7});g(kz,94,54,{r:5});g(tz,44,54,{rez:'stoji',r:4});g(tv,138,54,{rez:'modli',r:4,pod:1.2,k:p(138,45)});g(dv,36,105,{r:5,pod:.9});g(dv,18,98,{rez:'hlidka',cesta:[[16,86],[16,112]],r:2.4,pod:.8});g(kp,150,104,{rez:'spi',r:5,pod:1.4});g(kn,156,26,{r:4.5});
 const K=P.hotovo(st,{jm:'chr',boss:bo,brana:br,zkratka:null,zona0:kz,tt:T=>[T[0],{...T[1],vz:null},{...T[2],n:'Cloister garden',zem:'louka',cast:'list',key:'#9fb0d0',amb:'#2c3648',ob:['mech','listi','listi']},{...T[3],zem:'desky',key:'#a8b0c0',amb:'#30343e'}]});P.chyba=P.souvisla(st,[[br.x,br.z+4],...P.zast]);return K}
const CXX=x=>x;
