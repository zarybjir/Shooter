// Utopená ves: ulice, náměstí, kanál a kostel v laguně. Některé domy se dají projít a zkracují cestu, střechy domů, za kterými hrdina stojí, klesnou (plan.domy).
// Úkol patra: ve školním dvoře leží klika od stavidla, u mlýna se jí stavidlo zvedne, voda opadne a dveře kostela povolí.
import{Plan,rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math;
// témata: 0 dlážděná ulice, 1 bláto, 2 dlaždice kostela, 3 prkna (domy a mola)
export function ves(S){
 const P=new Plan(S,3),zr=rn()<.5,X=x=>zr?184-x:x,p=(x,z)=>[X(x),z],b=l=>hladce(l.map(q=>p(...q)),6),A=a=>zr?-a:a,z_=(t,n,x,z,o)=>P.zona(t,{n,x:X(x),z,...o});
 const el=(x,z,a,c,f=rn()*6)=>(u,v)=>{const q=atan2(u-X(x),v-z);return hypot((u-X(x))/a,(v-z)/c)<1+.06*sin(q*3+f)+.04*sin(q*7+f)},ob=(x,z,w,h)=>(u,v)=>abs(u-X(x))<w&&abs(v-z)<h;
 const st=z_('start','The Ferry Steps',14,102),hi=z_('boj','High Street',48,98),tr=z_('boj','Market Square',98,90,{hlavni:1}),ry=z_('boj','Fishers’ Row',146,104),ml=z_('boj','The Mill Race',156,52,{hlavni:1}),sk=z_('boj','The Schoolyard',32,46,{hlavni:1}),ka=z_('boj','The Stepping Stones',62,62),hb=z_('straz','The Churchyard',38,16,{arena:1}),
  ho=z_(rn()<.5?'kram':'udalost','The Lamplighter Inn',52,80),si=z_(ho.typ=='kram'?'udalost':'kram','The Net Loft',130,76),po=z_('poklad','The Bell Cellar',174,82),bo=z_('boss','The Drowned Church',100,33);
 // ---- podlaha: ulice širší než devět jednotek, za nimi domy ----
 const hl=b([[14,102],[30,99],[50,98],[72,101],[92,97],[112,99],[134,100],[150,97],[172,101]]),sev=b([[32,98],[22,82],[22,66],[30,52]]),mly=b([[150,97],[160,82],[158,66],[156,54]]),kam=b([[48,50],[60,58],[70,68],[82,80],[92,88]]);
 P.ulice(hi,sev,4.6,0);P.pln(sk,el(32,46,20,15),1);P.ulice(ka,kam,7.5,1);P.pln(tr,el(98,92,24,13),0);P.ulice(ry,hl.filter(q=>abs(q[0]-X(0))>118),6,0);P.ulice(tr,hl.filter(q=>{const u=abs(q[0]-X(0));return u>74&&u<121}),6,0);P.ulice(hi,hl.filter(q=>{const u=abs(q[0]-X(0));return u>24&&u<77}),5.6,0);P.pln(st,el(14,102,11,9),0);
 P.pln(ry,(u,v)=>{const q=zr?184-u:u;return q>118&&q<178&&v>100&&v<126},3);P.ulice(ml,mly,4.8,0);P.pln(ml,el(156,50,19,15),1);
 // laguna s kostelem, hráz k jeho dveřím vede z náměstí
 const lag=(u,v)=>{const q=max(abs(u-X(100))-29,abs(v-33)-14);return q<8+2*sin(u*.21)+1.5*cos(v*.33)&&q>=0};P.pln(tr,(u,v)=>lag(u,v)&&!S.t[P.i(u,v)],0);P.ulice(tr,[p(100,92),p(100,48)],5,0);P.pln(bo,ob(100,33,28,14),2);
 P.pln(hb,el(38,16,19,9.5),1);P.ulice(hb,[p(34,22),p(34,28)],2.6,1);P.ulice(sk,[p(34,30),p(34,36)],2.6,1);
 // domy s průchodem: prkenná podlaha, dveře do dvou ulic
 P.pln(ho,ob(52,80,9,6),3);P.ulice(ho,[p(52,84),p(52,90)],1.9,3);P.ulice(hi,[p(52,90),p(52,96)],2.4,0);P.ulice(ho,[p(58,76),p(66,70)],1.9,3);
 P.pln(si,ob(130,76,9,6),3);P.ulice(si,[p(128,80),p(128,88)],1.9,3);P.ulice(ry,[p(128,88),p(128,98)],2.4,0);P.ulice(si,[p(137,74),p(150,72)],1.9,3);P.ulice(ml,[p(150,72),p(157,72)],2.4,0);
 P.pln(po,ob(174,82,5,5),3);P.ulice(po,[p(170,83),p(165,83)],1.9,3);P.ulice(ml,[p(166,83),p(159,83)],2.4,0);
 // ---- voda: laguna, kanál přes náměstí do přístavu, moře u mol ----
 P.volno(hl,3.4);P.volno([p(100,92),p(100,48)],3.4);P.volno(mly,2.8);P.volno(sev,2.8);P.volno(kam,2.6);P.vloz((u,v)=>lag(u,v)&&S.rm[P.i(u,v)]!=bo.id,3);
 const kan=b([[72,46],[78,62],[82,78],[80,92],[84,108]]);for(const[,,k]of P.pruh(kan,3.6))if(S.t[k]==1&&!P.holo.has(k))S.t[k]=3;
 const nah=b([[176,38],[168,48],[150,40],[138,44],[130,40]]);for(const[,,k]of P.pruh(nah,3.4))if(S.t[k]==1&&!P.holo.has(k))S.t[k]=3;
 const MOL=[126,143,160,173].map(x=>x+rs(-2,2));P.vloz((u,v)=>v>110&&!MOL.some(x=>abs(u-X(x))<2.8)&&S.rm[P.i(u,v)]==ry.id,3);P.barva((u,v)=>v>108&&S.rm[P.i(u,v)]==ry.id,3);
 // ---- brány ----
 const br=P.brana(bo,X(100),48,'z');P.hraz([p(72,19),p(72,47),p(128,47),p(128,19),p(72,19)],{n:'vesKostelZ',l:2.5,t:6,sir:1.2,otv:[[X(100),47,2.4]]});P.brana(hb,X(34),29,'z');P.brana(po,X(167),83,'x');
 // most přes kanál, zábradlí mol, ploty školy
 for(const s of[-1,1])P.hraz(hl.filter(q=>abs(q[0]-X(81))<6).map(q=>[q[0],q[1]+s*4.4]),{n:'vesZabr',l:2,t:9,sir:.9});
 P.hraz(b([[16,56],[24,59],[30,60]]),{n:'vesPlot',l:2,t:9,sir:1});P.hraz(b([[40,59],[46,57],[50,53]]),{n:'vesPlot',l:2,t:9,sir:1});
 // ---- obsah ----
 const s=(n,x,z,o={})=>P.st(n,X(x),z,{...o,a:A(o.a||0)}),sv=(x,z,r=8,c='#ffb060',i=1.2,y=2.6)=>P.svetlo(X(x),z,r,c,i,y);
 s('vesLod',9,109,{a:.5,r:1.6});sv(20,97);s('vesLampa',20,96.4,{r:.35});
 s('pumpaV',98,90,{r:1.1});tr.z=94;tr.x=X(106);s('vesStan',84,86,{a:.3,r:1.6});s('vesStan',112,86,{a:-.35,r:1.6});s('vesStrom',115,97,{r:.9});for(const[x,z]of[[91,104],[74,95],[108,105]]){s('vesLampa',x,z,{r:.35,a:rs(-.5,.5)});sv(x,z-.6)}
 s('kolotocV',28,42,{r:1.9});s('vesHoup',40,44,{a:.5,r:.9});s('vesStrom',18,48,{r:.9});for(const[x,z]of[[44,38],[24,56]]){s('vesLampa',x,z,{r:.35});sv(x,z)}
 s('vesMlyn',172,44,{r:3.2,a:-PI/2});s('vesStavidlo',154,40,{rr:[[-2,0,.8],[2,0,.8]]});sv(154,43,9,'#ffb060',1.3);s('vesLampa',146,58,{r:.35});sv(146,58);
 for(const x of[130,152]){s('vesSite',x+rs(-3,3),106.5,{a:rs(-.3,.3),r:.9});}for(const[i,x]of[134,151,167].entries()){const k=P.i(X(x),118);if(S.t[k]==3)P.stav.push({n:'vesLodka',x:X(x),z:117+i*2-2,a:A(rs(-.5,.5)),s:1,sy:1,dal:4})}for(const x of MOL){s('vesKul',x-2.2,123,{r:.3});sv(x,121,6.5,'#ffc070',.9,1.6);s('vesLampa',x+1.8,122,{r:.3,s:.8})}
 s('vesKriz',30,12,{r:.8});s('vesKriz',48,14,{r:.8,a:.3});for(let i=0;i<9;i++){const q=p(rs(24,54),rs(9,22));if(P.volne(...q,1)&&abs(q[0]-X(34))>4)P.st('hrbNahrob'+ri(0,3),q[0],q[1],{r:.45,a:rs(-.3,.3)})}sv(38,10,8,'#a8e0d0',.9);
 for(const[x,z]of[[50,98],[156,70],[62,66],[24,78]]){s('vesLampa',x+4.2,z-4,{r:.35,a:rs(-.6,.6)});if(P.tile(X(x+4.2),z-4)!=1){P.stav.pop();S.ob.pop()}else sv(x+4.2,z-3.4)}
 sv(52,78,8,'#ffb060',1.3,2);sv(130,74,8,'#ffb060',1.3,2);s('vesStul',46,77,{r:1,a:.3});s('vesStul',124,73,{r:1,a:-.2});
 for(const[x,z]of[[82,38],[82,28],[118,38],[118,28]])s('vesLavice',x,z,{a:(x<100?1:-1)*.12,rr:[[-1.3,0,.7],[1.3,0,.7]]});s('vesOltar',100,23,{r:1.6});sv(100,25,10,'#b8f0e0',1.2,2);sv(76,42,7,'#ffb060',.9,1.6);sv(124,42,7,'#ffb060',.9,1.6);
 for(const q of[-1,1]){s('vesLampa',100+q*4.4,55,{r:.35});sv(100+q*4.4,53,9,'#ffb060',1.4,2.4)}for(const[x,z]of[[62,93],[38,94],[126,95],[142,96],[168,97],[88,82],[108,82]])sv(x,z,7.5,'#ffb868',1,2);
 // vraky a chaluhy ve vodě, trosky kostela v laguně
 for(let g=0,n=0;g<300&&n<46;g++){const x=rs(6,178),z=rs(6,126);if(S.t[P.i(x,z)]!=3)continue;P.stav.push({n:'vesRakos'+(n%2),x,z,a:rn()*6.3,s:rs(.8,1.3),sy:rs(.8,1.3)});n++}
 // ---- nepřátelé ----
 const g=(m,x,z,o={})=>P.skupina(m,X(x),z,{...o,cesta:o.cesta?.map(q=>p(...q))});
 g(hi,46,98,{rez:'hlidka',cesta:[[36,98],[66,100]],r:3});g(hi,23,74,{rez:'spi',r:3.4,pod:.8});g(tr,106,94,{r:5,pod:1.1});g(tr,100,68,{rez:'hlidka',cesta:[[100,60],[100,80]],r:2.6,pod:.7});g(ry,140,102,{r:4});g(ry,160,104,{rez:'spi',r:4,pod:.8});g(sk,33,46,{r:5,pod:1.5});g(ka,64,62,{rez:'spi',r:3.5,pod:.9});g(ml,154,50,{rez:'stoji',r:5,pod:1.4});
 P.domy();P.zvonice=null;P.strZ=(x,z)=>abs(x-X(100))<31&&z<22&&z>8;P.kostel={x:X(100),z:33};
 P.st('vesKostel',X(100),33,{strecha:bo.id,dal:34});
 P.mody=['vesKlika'];P.skola=sk;P.klika=[X(36),49];P.stav_=[X(154),45];
 const K=P.hotovo(st,{jm:'ves',tt:T=>[T[0],{...T[1],zem:'louka'},T[2],{...T[3],zem:'prkna',vz:null}],boss:bo,brana:br,zkratka:null,zona0:tr});P.chyba=P.souvisla(st,[P.klika,P.stav_,[br.x,br.z+3]]);return K}
