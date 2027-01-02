// Nikdo nezůstane mrtvý, dokud ho nepohřbí. Těžší nepřítel zůstane po smrti ležet, za chvíli z něj vyjde nit a vstane s polovinou sil.
// Pohřbít jde čtyřmi způsoby a každý dá něco jiného (epitafy jsou v epitafy.js):
// úder do ležícího = epitaf a náhrobek jako kryt; poprava omráčeného = epitaf hned, bez čekání a bez náhrobku; zaživa do jámy (jamy.js) = epitaf stupně II;
// zabití prostředím = nevstane, epitaf nedá, ale vrátí výdrž a trochu nabití.
import{sin,cos,atan2,PI,min,max,R,D,hypot}from'./pomoc.js';import{ruch}from'./zvuk.js';import{pohreb}from'./pohreb.js';
const DOBA=8,NE=new Set(['lebka','nafouk','lihen','odlitek','predek','netopyr']),ZEL='#a9ecc2',HL=['#4a3c2e','#3a3028','#54463a'];
export function mrtvi(C){let tK=null;
const PO=C.pohreb=pohreb(C),bezi=()=>C.G.boj&&!C.G.boj.kon;
// volá se ze smrti nepřítele; o.past a o.hrob znamená, že ho zavalilo prostředí
function padl(e,o={}){const G=C.G;if(!bezi()||e.boss||e.klam)return;if(e.mala){/* malí zůstanou ležet, jen když je má kdo vzbudit, a sami nevstanou */if((e.k=='drobek'||e.k=='krysa')&&!e.vst&&!e.jam&&!o.past&&!o.pad&&!o.hrob&&(G.mrt||[]).filter(m=>m.mala&&!m.pryc).length<8&&C.dr.zvoni(e)){e.lezM=1;(G.mrt||(G.mrt=[])).push({k:e.k,x:e.x,z:e.z,s:e.s,el:0,mala:1,t:9,m:9})}return}if(o.popr||e.k=='odlitek'&&o.lop){if(!e.vst&&!e.muz){C.ep.dej(e.k,e.elit);G.pohr=(G.pohr||0)+1;C.Q.pohrbeno(1,e);C.vy.vrat(12)}return}if(o.past&&!o.hrob&&!o.pad){C.vy.vrat(10);C.zar(8);return}/* koho vzbudil zvoník, ten vstane ještě jednou, dokud zvoník žije */if(e.vst&&!e.muz&&!(e.mistr&&!e.mistr.dead&&(e.vstN||0)<2)||e.cil||e.jam||o.past||o.hrob||o.pad||NE.has(e.k))return;const t=DOBA*(G.mn.vstan3?.35:G.mn.vstan?.62:1)+(e.elit?2:0);(G.mrt||(G.mrt=[])).push({k:e.k,x:e.x,z:e.z,s:e.s,el:e.elit?1:0,vst:e.vst,muz:e.muz,lout:e.lout,os:e.os,vstN:e.vstN,t,m:t})}
function pohrbi(c){const G=C.G,S=C.S;c.pryc=1;if(c.mala){/* malého zahrne jedna lopata, bez náhrobku a epitafu */if(c.q)c.q.t=1e9;ruch('udus',c);C.kour(c.x,.3,c.z,6,.6,HL,4);C.vy.vrat(3);return}G.pohr=(G.pohr||0)+1;C.Q.pohrbeno(1,c);if(c.el||c.k!='novic'||!c.sb||R()<.5)C.ep.dej(c.k,c.el);const B=G.boss;if(B&&!B.dead){if(c.sb)C.zran(B,B.max*.025,0,0,{past:1});if(c.lout){for(const q of[B,B.leva])if(q){q.st='lezi';q.t=2.8;q.y=0}C.zran(B,B.max*.03,0,0,{past:1});ruch('nit');C.ui.vzal('A string snaps',true)}}
 // zem kolem hrobu odhodí hordu, ať je po pohřbu kam ustoupit
 for(const e of G.foes)if(!e.dead&&!(e.sn>0)&&e.mala&&e.st!='drz'&&D(e,c)<3.2){const a=atan2(e.x-c.x,e.z-c.z);e.kx+=sin(a)*11;e.kz+=cos(a)*11;if(e.st=='nap'){e.st='odd';e.t=.4}}
 S.rek({id:0},c.x,c.z,'nahrob',{hp:14,plo:S.uzko(c.x,c.z,.55)?1:0,ry:(R()-.5)*.5});PO.dej(c.x,c.z,{s:c.s,kam:S.ob.at(-1),q:c.q});S.ob=[...S.ob];C.zar(c.el?45:18);C.vy.vrat(20);C.lec(c.el?5:1);C.hodM(c.x,c.z,c.el?5:1);ruch('pohreb',c);C.stopni(.035);C.otres(.35);C.kour(c.x,.4,c.z,12,1,HL,6);C.skvrna(c.x,c.z,1.2,'#0c0808');C.svetlo(c.x,1.2,c.z,5,ZEL,.3);C.fx({k:'duse',x:c.x,z:c.z,y:.2,t:.8,m:.8,s:c.s});C.G.h.scd=min(C.G.h.scd,.26);}
function lopata(h,uv,ds,sh){let n=0;for(const c of C.G.mrt||[]){if(c.pryc||sh.has(c)||!uv(c,D(c,h)-.9,ds+.3))continue;sh.add(c);pohrbi(c);n++}return n}
// lopata si vybere mrtvého dřív než hrob
const nablizku=h=>(C.G.mrt||[]).some(c=>!c.pryc&&D(c,h)<3.2);
function krok(dw){const G=C.G;if(!G.mrt?.length)return;if(!bezi()){G.mrt=[];return}/* jeden zapomenutý má svých osm vteřin, čím víc jich leží, tím rychleji je nitě táhnou */const sp=1+.3*min(4,G.mrt.reduce((n,c)=>n+(c.pryc||c.sb||c.mala?0:1),0)-1);for(const c of G.mrt){if(c.pryc)continue;if(!c.q&&!C.sim&&c.m-c.t<.4){const q=(G.tela||[]).find(q=>!q.mr&&q.e.k==c.k&&hypot(q.x-c.x,q.z-c.z)<1.6);if(q){c.q=q;q.mr=1;q.m=max(q.m,c.t+3)}}if(c.q){c.x=c.q.x;c.z=c.q.z}c.t-=dw*max(1,sp);if(c.t>0)continue;c.pryc=1;if(c.mala&&!c.mistr)continue;if(c.q)c.q.t=1e9;if(c.sb){const B=G.boss;if(B&&!B.dead&&!B.klek){B.hp=min(B.max*.5,B.hp+B.max*.015);C.fx({k:'blesk',x:c.x,z:c.z,x2:B.x,z2:B.z,t:.3,m:.3,c:ZEL});C.ui.vzal('One of them went back')}ruch('hrob');continue}if(C.Q.vstane(c))continue;const e=C.nepr(c.k,c.x,c.z,.75,{vst:1,...(c.muz?{muz:1}:{}),...(c.el?{elit:1}:{}),...(c.mistr?{mistr:c.mistr,vstN:(c.vstN||0)+1}:{})});e.hp=e.max*=c.sil||.5;ruch('hrob');C.kour(c.x,.4,c.z,10,.9,HL,5);G.vstali=(G.vstali||0)+1}G.mrt=G.mrt.filter(c=>!c.pryc)}
function kresli(sv,X,na,t){const dtK=min(.05,max(0,t-(tK??t)));tK=t;PO.kresli(sv,X,na,dtK,t);C.dr.niti(X,na,t,dtK);
 // vstávajícího táhne nit za hruď, potom mu zůstane jen tenká
 for(const e of C.G.foes)if(e.vst&&!e.dead&&!e.jam&&na(e.x,e.z,2)){const p=e.sn>0?1-e.sn/e.sn0:1,y=1.05*e.s*(.35+.65*min(1,p*1.6)),w=e.sn>0?.05*sin(t*60):.05*sin(t*2+e.x);X.jisk.usek(e.x,y,e.z,e.x+w,y+(e.sn>0?9:3.4),e.z,e.sn>0?.036:.014,'#e8dfc4',e.sn>0?1:.4);if(e.sn>0)sv.dej(e.x,e.z,3.4,ZEL,.7*(1-p))}
 for(const c of C.G.mrt||[]){if(c.mala||!na(c.x,c.z,3))continue;const p=max(0,c.t/c.m),k=c.t<2.2?.6+.4*sin(t*16):.8;
  
  // nit, za kterou je mrtvý tažen vzhůru
  let ax=c.x,ay=.35,az=c.z;for(let i=1;i<7;i++){const y=.35+i*1.1,x=c.x+sin(t*1.7+i*.9+c.m)*.1*i*p,z=c.z+cos(t*1.3+i)*.07*i*p;X.jisk.usek(ax,ay,az,x,y,z,.02+.02*(1-p),'#e8dfc4',.85-i*.11);ax=x;ay=y;az=z}
  /* nit sílí a světlo bliká, čím blíž je vstávání */sv.dej(c.x,c.z,2.8,C.G.rem=='medium'?'#cbbd9c':ZEL,(.4+.35*(1-p))*k)}}
return{padl,pohrbi,lopata,krok,kresli,nablizku}}
