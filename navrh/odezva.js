// Odezva rány: jak nepřítel a obraz odpoví na zásah podle jeho síly.
// Tři stupně: škubnutí (jen obraz, každá rána), zakolísání (pravidlo: přeruší nápřah a na chvíli nepřítele zastaví), pád (odhod ve fyzika.js).
// Síla se měří podílem ze zdraví cíle a sčítá se za krátkou chvíli, takže broky jednoho výstřelu platí jako jedna rána a lehká palba se musí nastřádat.
import{ruch}from'./zvuk.js';import{sin,cos,atan2,hypot,min,max,exp,uh,PI,mira}from'./pomoc.js';
const TUHY=new Set(['reznik','rakvar','mimik','bezhl','jezdec','zvonik']),NEUTNE=new Set(['utok','beh','let','skok','drz','uhyb','ustup','pres','omr','odd','kleci','tuhne']);
// práh zakolísání (podíl zdraví), jak dlouho trvá a za jak dlouho smí přijít další
const PRAH=e=>e.boss?9:e.elit?.3:TUHY.has(e.k)?.28:e.mala?.18:.2,OKNO=.07;
export function odezva(C){
// konec rány, kterou nepřítel přežil. d je skutečně ubrané zdraví, k odhoz, o.tik jsou účinky bez rány.
function rana(e,d,a,k,o){const G=C.G;if(o.tik||e.dead)return;const q=d/e.max,t=G.t;
 // obraz: pružina v kresliPosun
 e.rN=(e.rN||0)+1;e.rA=a;
 // součet jedné rány (broky, víc střel naráz)
 if(!(e.rT>t)){e.rT=t+OKNO;e.rD=0;e.rV=0}e.rD+=q;
 // U broků rozhoduje celá salva. Kritický zásah zvýrazní pohyb těla bez změny prahu omráčení.
 const sila=min(1,.16+q*2.4+k*.03+min(.32,(e.rD-q)*1.6)+(o.krit?.16:0));
 e.rS=sila*(e.boss?.12:e.elit||TUHY.has(e.k)?.6:1);
 C.po.zasah(e,q,a,o.krit,o);
 const tezka=e.rD>=.24||k>=8&&q>.05;
 // krátké zastavení jen u opravdu těžké rány a nejvýš čtyřikrát za vteřinu
 if(tezka&&!e.rV){e.rV=1;if(!o.past&&!(G.rzT>t)){G.rzT=t+.24;C.stopni(.02+min(.022,e.rD*.05))}}
 if(e.boss||e.klam||e.le||e.sn>0||e.zm>0)return;
 // zakolísání: nastřádaná síla pomalu vyprchá
 e.poi=max(0,(e.poi||0)-(t-(e.poT??t))*.28)+q*(o.lop?1.5:1)+(o.krit?.07:0);e.poT=t;if(e.poi<PRAH(e)||e.zkC>t)return;
 if(NEUTNE.has(e.st)||e.st=='nap'&&e.zl&&e.k!='strel')return;
 e.poi=0;e.zkC=t+(e.elit?2.4:.9);zakolis(e,a);C.kr?.otevri(e,.7)}
function zakolis(e,a){const G=C.G,nap=e.st=='nap',ut=e.ut;e.st='odd';e.t=e.elit||TUHY.has(e.k)?.26:.36;e.zkN=(e.zkN||0)+1;e.rS=1;e.rA=a;
 if(!e.le){const v=e.elit?3:5;e.kx+=sin(a)*v;e.kz+=cos(a)*v}
 if(nap){// přerušený útok: zmizí i jeho předzvěsti
  for(const p of G.pruhy||[])if(p.od==e&&!p.ho){p.ho=1;p.t=-9}for(const p of G.pap||[])if(p.od==e&&p.nab>0)p.t=0;
  G.utn=(G.utn||0)+1;ruch('cink',e)}else ruch('kosti',e);C.dr?.zakolis(e,a,nap,ut)}
// kam tělo po smrti odletí: po směru rány, dál po silnější; zastaví ho zeď i okraj propasti. Cíl je předem daný, obraz k němu jen dojede.
function pad(e,a){const S=C.S,sil=min(1,(e.rD||0)*1.15+hypot(e.kx,e.kz)*.03),w=e.elit||TUHY.has(e.k)?.55:1,L=(.5+2.3*sil)*w,X=sin(a),Z=cos(a);let l=0;
 while(l<L){const q=l+.2,x=e.x+X*(q+.5),z=e.z+Z*(q+.5);if(S.pev(x,z)||S.dl(x/2|0,z/2|0)==8||S.blizko(x,z).some(o=>!o.plo&&hypot(o.x-x,o.z-z)<o.r))break;l=q}
 const u=uh(a+PI-e.a);return{dx:X*l,dz:Z*l,da:max(-1.7,min(1.7,u)),v:sil>.45?(sil-.25)*.9*w:0,x:e.x+X*l,z:e.z+Z*l}}
// obraz: posun a natočení těla po ráně. Vrací [dx,dz,da]; pravidla o něm neví.
const M=new WeakMap,O=[0,0,0,0,0];
function posun(e,dt){let m=M.get(e);if(!m){if(!e.rN&&e.st!='nap'&&e.st!='omr')return null;M.set(e,m={n:0,z:0,x:0,y:0,a:0,vx:0,vy:0,va:0,nx:0,nz:0,ux:0,uz:0,st:'',q:0,t:0})}
 // útok: tělo se během nápřahu stáhne dozadu a v okamžiku rány vyrazí; omráčený se potácí
 if(m.st!=e.st){if(m.st=='nap'&&e.st!='omr'&&e.st!='odd'){m.vx+=sin(e.a)*6;m.vy+=cos(e.a)*6}m.st=e.st}m.t+=dt;const np=e.st=='nap'&&e.nt>0?min(1,(1-max(0,e.t)/e.nt)*1.5):0;m.q+=(np-m.q)*min(1,dt*(np>m.q?9:26));
 if(m.n!=(e.rN||0)){m.n=e.rN;const s=e.rS,zk=m.z!=(e.zkN||0),v=s*(zk?15:9.5),u=uh(e.rA-e.a);/* celé tělo se zlomí od nohou po směru rány */m.ux=m.ux*.55+sin(e.rA)*s*(zk?17:11.5);m.uz=m.uz*.55+cos(e.rA)*s*(zk?17:11.5);m.z=e.zkN||0;
  // opakovaná lehká palba tělo drží vychýlené, ale nesčítá se donekonečna
  m.vx=m.vx*.5+sin(e.rA)*v;m.vy=m.vy*.5+cos(e.rA)*v;m.va=m.va*.5+(sin(u)>.25?1:sin(u)<-.25?-1:m.n%2?1:-1)*s*9}
 dt=min(.05,dt);for(let i=0;i<2;i++){const d=dt/2,K=230,B=19;m.vx+=(-K*m.x-B*m.vx)*d;m.vy+=(-K*m.y-B*m.vy)*d;m.va+=(-K*m.a-B*m.va)*d;m.x+=m.vx*d;m.y+=m.vy*d;m.a+=m.va*d;m.ux+=(-170*m.nx-17*m.ux)*d;m.uz+=(-170*m.nz-17*m.uz)*d;m.nx+=m.ux*d;m.nz+=m.uz*d}
 O[0]=m.x-sin(e.a)*.34*m.q;O[1]=m.y-cos(e.a)*.34*m.q;O[2]=m.a;{const l=hypot(m.nx,m.nz),k=l>.55?.55/l:1;O[3]=m.nx*k;O[4]=m.nz*k}if(e.st=='omr'&&!e.jam){const k=min(1,max(0,e.t)*3),f=m.t;O[0]+=.13*sin(f*4.1)*k;O[1]+=.09*sin(f*5.3+1)*k;O[2]+=.34*sin(f*3.3)*k}return O}
return{rana,zakolis,posun,pad}}
