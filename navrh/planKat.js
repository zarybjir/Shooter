// Katakomby: ochozy kolem bezedné šachty. Uprostřed visí ostrov s kostěným sloupem, čtyři komory v rozích drží s ochozem lávky nad propastí.
// Úkol patra: ve třech komorách povolit rumpál, tím se ze tří stran spustí most na ostrov.
import{Plan,rn,rs,ri,los,mich,hladce,kroky,odCary}from'./plan.js';
const{PI,abs,min,max,hypot,sin,cos,atan2,round}=Math;
// témata: 0 desky ochozů, 1 mokré cihly cisterny, 2 jeskynní skála, 3 pískovec kaple
export function kat(S){
 const P=new Plan(S,1),zr=rn()<.5,X=x=>zr?184-x:x,p=(x,z)=>[X(x),z],b=l=>hladce(l.map(q=>p(...q)),6),A=a=>zr?-a:a,z_=(t,n,x,z,o)=>P.zona(t,{n,x:X(x),z,...o});
 const CX=92,CZ=64,F=rn()*6,el=(u,v,a,c,w=.035)=>{const q=atan2((u-CX)/a,(v-CZ)/c);return hypot((u-CX)/a,(v-CZ)/c)/(1+w*sin(q*5+F)+w*.6*sin(q*9+F*2))},bod=(a,f,g)=>[CX+sin(a)*f,CZ+cos(a)*g],ob=(x,z,w,h,c=0)=>(u,v)=>{const a=abs(u-X(x)),q=abs(v-z);return a<w&&q<h&&a+q<w+h-c},mezi=(u,v,a,c)=>{const q=((atan2((zr?184-u:u)-CX,v-CZ)-a)%(2*PI)+2*PI)%(2*PI);return q<c-a};
 const st=z_('start','The Stair Foot',13,64),zap=z_('boj','The Lower Gallery',38,80),sev=z_('boj','The Long Shelf',92,22),vych=z_('boj','The Far Gallery',148,64),jih=z_('boj','The Broken Gallery',98,105,{hlavni:1}),
  ko=z_('boj','The Skull House',24,18,{hlavni:1}),kap=z_('boj','The Charnel Chapel',160,18,{hlavni:1}),ci=z_('boj','The Cistern',160,112,{hlavni:1}),mor=z_('straz','The Plague Ward',24,112),
  kr=z_(rn()<.5?'kram':'udalost','The Candle Seller’s Cell',176,66),ud=z_(kr.typ=='kram'?'udalost':'kram','The Bricked Cell',60,8),pk=z_('poklad','The Bishop’s Niche',122,8),bo=z_('boss','The Hanging Ossuary',CX,CZ);
 // ---- šachta a ochoz ----
 const E1=[50,34],E2=[64,47],pr=(u,v)=>el(u,v,...E2)<1&&el(u,v,...E1)>=1;
 P.pln(sev,(u,v)=>pr(u,v)&&mezi(u,v,2.45,3.84),0);P.pln(vych,(u,v)=>pr(u,v)&&mezi(u,v,.72,2.45),2);P.pln(jih,(u,v)=>pr(u,v)&&(mezi(u,v,-.72,.72)),0);P.pln(zap,(u,v)=>pr(u,v)&&mezi(u,v,3.84,5.57),2);
 const sach=[];for(const[x,z,k]of P.dlazd())if(el(x,z,...E1)<1){S.t[k]=8;const a=[[sev,2.45,3.84],[vych,.72,2.45],[jih,-.72,.72]].find(q=>mezi(x,z,q[1],q[2]));S.rm[k]=(a?a[0]:zap).id;S.tem[k]=0;sach.push(k)}
 P.pln(bo,(u,v)=>el(u,v,29,14.5,.02)<1,0);
 // komory v rozích, mezi nimi a ochozem rozsedliny s lávkou
 P.pln(st,ob(13,64,9,11,4),0);P.ulice(st,[p(18,64),p(36,64)],4.5,0);
 const KO=[[ko,24,18,0],[kap,160,18,3],[ci,160,112,1],[mor,24,112,0]],lav=[];for(const[m,x,z,tem]of KO){P.pln(m,ob(x,z,18,11.5,5),tem);const s=x<92?1:-1,q=z<64?1:-1,a=p(x+s*12,z+q*7),c=p(x+s*27,z+q*(z<64?16:19)),me=los([0,1]);P.ulice(m,[a,c],6.5,2);P.volno([a,c],2.5);for(const[X_,Z_,k,d]of P.pruh([p(x+s*15,z+q*9),p(x+s*23,z+q*(z<64?13.4:15))],6.6))if(S.t[k]==1&&d<6.6&&!P.holo.has(k)&&S.rm[k]==m.id&&S.tem[k]==2)S.t[k]=8;lav.push([a,c])}
 P.pln(kr,ob(173,66,8,7,2),3);P.ulice(kr,[p(154,65),p(168,65)],2.8,3);P.pln(ud,ob(60,8,9,5),0);P.ulice(ud,[p(62,10),p(66,26)],2.6,0);P.pln(pk,ob(122,8,6,5),3);P.ulice(pk,[p(120,11),p(120,26)],1.9,3);
 // most na ostrov: dlaždice se při stavbě počítají jako podlaha, v jámě jsou, dokud most visí
 const MOST=[];for(const[x,z,k]of P.pruh([p(92,76),p(92,102)],2.05))if(S.t[k]==8){S.t[k]=1;S.tem[k]=0;if(z<96){S.rm[k]=bo.id;MOST.push(k)}else S.rm[k]=jih.id}const br=P.brana(bo,CX,97,'z');P.brana(pk,X(120),15,'z');
 const ochoz=Array.from({length:61},(_,i)=>bod(i*PI/30,57,40.5));P.volno(ochoz,2.6);
 // ---- skála kolem ochozu, zábradlí z kostí podél šachty ----
 P.okraj('katSkala',3,(u,v)=>{const e=hypot((u-CX)/E2[0],(v-CZ)/E2[1]);return e<1.12&&!(abs(u-X(60))<12&&v<15)&&!(abs(u-X(122))<9&&v<15)&&!((zr?184-u:u)>163)&&!((zr?184-u:u)<25)});
 const s=(n,x,z,o={})=>P.st(n,X(x),z,{...o,a:A(o.a||0)}),sv=(x,z,r=8,c='#ffb060',i=1.1,y=2.2)=>P.svetlo(X(x),z,r,c,i,y),lam=(x,z)=>{s('katLampa',x,z,{r:.3,a:rs(-3,3)});sv(x,z,8.5,'#ffb860',.95)};
 for(const[x,z,a]of kroky(Array.from({length:91},(_,i)=>{const q=i*PI/45;let f=.9;while(el(CX+sin(q)*E1[0]*f,CZ+cos(q)*E1[1]*f,...E1)<1&&f<1.2)f+=.01;return[CX+sin(q)*E1[0]*(f+.022),CZ+cos(q)*E1[1]*(f+.03)]}),2.3)){if(abs(x-CX)<4&&z>CZ)continue;if(P.tile(x,z)==1&&rn()<.86)P.stav.push({n:'katZabr',x,z,a:a-PI/2,s:1,sy:1})}
 for(const[a,c]of lav)for(const[x,z,g]of kroky([a,c],2.2))if([[1.9,0],[-1.9,0],[0,1.9],[0,-1.9],[3.8,0],[-3.8,0]].some(([q,w])=>P.tile(x+q*1.6,z+w*1.6)==8))P.stav.push({n:'katLavka',x,z,a:g,s:1,sy:1});
 // ostrov: sloup z kostí, kolem lebky a svíce
 s('katSloup',CX,55,{r:3.4,dal:20});sv(CX,60,13,'#ffc070',1.7,3);for(const q of[-1,1]){sv(CX+q*16,CZ+3,10,'#a8d8b0',1,2.4);s('katHromada',CX+q*23,CZ-3,{r:1.6,a:q})}
 // ochoz: lampy po obvodu, rakve, výklenky
 for(let i=0;i<14;i++){const a=i*PI/7+.2,[x,z]=bod(a,61.5,44.6);if(P.volne(x,z,.7)){P.st('katLampa',x,z,{r:.3,a:rn()*6});P.svetlo(x,z,9,'#ffb860',1.15,2.2)}}for(let i=0;i<9;i++){const a=rs(0,6.28),[x,z]=bod(a,60.5,43.6);if(P.volne(x,z,1.5)&&!P.holo.has(P.i(x,z)))P.st(los(['katRakve','katHromada']),x,z,{r:1.4,a:rn()*6})}
 // kostnice: stěny z lebek v řadách
 for(const z of[12,24])P.hraz([p(12,z),p(20,z)],{n:'katLebky',l:2.2,t:6,sir:.95});P.hraz([p(28,13),p(28,19)],{n:'katLebky',l:2.2,t:6,sir:.95});lam(10,17);lam(33,10);lam(22,18);
 // kaple: oltář a náhrobky králů
 s('katOltar',164,10,{r:1.8});sv(164,13,10,'#ffc878',1,2.4);for(const[x,z]of[[152,14],[170,20],[154,24]])s('katHrobka',x,z,{rr:[[-1,0,1],[1,0,1]]});lam(148,20);lam(173,12);
 // cisterna: voda s ostrůvky a mříž
 P.volno([p(150,106),p(160,112),p(170,116)],2.6);for(const[x,z,a,c]of[[168,106,6,4.5],[152,118,7,4.2],[164,120,5,3]])P.vloz((u,v)=>S.rm[P.i(u,v)]==ci.id&&hypot((u-X(x))/a,(v-z)/c)<1+.1*sin(atan2(u-X(x),v-z)*3+F),3);P.zatop(st);s('katRoura',172,104,{r:1.2});lam(148,112);lam(170,112);sv(166,107,8,'#90d8c0',.9,1);
 // špitál: lůžka v řadě, kotel
 for(const[x,z]of[[12,106],[19,106],[26,106],[12,118],[19,118],[30,118]])s('katLuzko',x,z,{r:1.1,a:z>110?PI:0});s('katKotel',33,112,{r:1.1});sv(33,112,7,'#b0e090',1.1,1.4);lam(15,112);lam(8,64);lam(18,72);lam(172,62);lam(60,7);lam(121,7);
 // rumpály: v kostnici, kapli a cisterně
 P.rumpaly=[[16,18],[164,22],[162,112]].map(([x,z])=>{s('katRumpal',x,z-1.6,{r:1.1});sv(x,z,6.5,'#ffd090',.8,1.8);return p(x,z+.6)});
 for(let g=0,n=0;g<800&&n<90;g++){const x=rs(4,180),z=rs(4,128);if(P.tile(x,z)!=1||P.holo.has(P.i(x,z)))continue;P.stav.push({n:'katSut'+(n%2),x,z,a:rn()*6.3,s:rs(.7,1.3),sy:rs(.7,1.2)});n++}
 const g=(m,x,z,o={})=>P.skupina(m,X(x),z,{...o,cesta:o.cesta?.map(q=>p(...q))}),bo_=a=>bod(a,57,40.5);
 g(zap,...bo_(5),{rez:'hlidka',cesta:[bo_(5.3),bo_(4.2)],r:3});g(sev,...bo_(PI),{r:4});g(sev,...bo_(2.7),{rez:'spi',r:3.5,pod:.8});g(vych,...bo_(1.5),{rez:'hlidka',cesta:[bo_(2.2),bo_(1)],r:3});g(jih,...bo_(.3),{r:4,pod:1.2});g(ko,23,18,{r:5,pod:1.1});g(kap,160,17,{rez:'modli',r:4.5,pod:1.1,k:p(164,8)});g(ci,160,111,{rez:'spi',r:5,pod:1.1});g(mor,24,112,{r:5});
 P.mody=['katMost'];P.ostrov=1;P.most={k:MOST,x:CX,d:[0,0,0]};
 // tři díly mostu visí na řetězech nad propastí, každý rumpál spustí jeden
 P.kresli=(S,sv,spr,t,nb0)=>{const U=S.C.G.plU,M=P.most;if(!U||!nb0(M.x,86,14))return;const dt=max(0,min(.1,t-(M.t||t)));M.t=t;for(let i=0;i<3;i++){M.d[i]+=((U.n>i?1:0)-M.d[i])*min(1,dt*1.5);const v=1-M.d[i];S.d.katMost.dej(M.x+sin(t*.6+i*2)*.12*v,.04+v*(5+i*1.2),92.7-i*6.1,1,0,sin(t*.43+i)*.05*v,sin(t*.5+i)*.03*v)}};
 const K=P.hotovo(st,{jm:'kat',boss:bo,brana:br,zkratka:null,zona0:jih,tt:T=>[T[0],T[1],{...T[2],vz:null},T[3]]});P.chyba=P.souvisla(st,[[br.x,br.z+4],[br.x,br.z-6],...P.rumpaly]);for(const k of MOST)if(S.t[k]==1)S.t[k]=8;return K}
