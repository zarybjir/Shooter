// Nikdo nezůstane mrtvý, dokud ho nepohřbí. Těžší nepřítel zůstane po smrti ležet, za chvíli z něj vyjde nit a vstane s polovinou sil.
// Jeden úder lopatou ho pohřbí a zůstane po něm náhrobek, za kterým se dá krýt. Koho zabilo prostředí, ten už nevstane.
import{sin,cos,atan2,PI,min,max,R,D,hypot}from'./pomoc.js';import{ruch}from'./zvuk.js';
const DOBA=8,NE=new Set(['lebka','nafouk','lihen','duch','odlitek','predek','netopyr']),ZEL='#a9ecc2',HL=['#4a3c2e','#3a3028','#54463a'];
export function mrtvi(C){
const bezi=()=>C.G.boj&&!C.G.boj.kon;
// volá se ze smrti nepřítele; o.past a o.hrob znamená, že ho zavalilo prostředí
function padl(e,o={}){const G=C.G;if(!bezi()||e.mala||e.boss||e.klam||e.vst||e.cil||e.jam||o.past||o.hrob||o.pad||NE.has(e.k))return;const t=DOBA*(G.mn.vstan3?.35:G.mn.vstan?.62:1)+(e.elit?2:0);(G.mrt||(G.mrt=[])).push({k:e.k,x:e.x,z:e.z,s:e.s,el:e.elit?1:0,os:e.os,t,m:t})}
function pohrbi(c){const G=C.G,S=C.S;c.pryc=1;if(c.q)c.q.t=1e9;G.pohr=(G.pohr||0)+1;C.Q.pohrbeno(1,c);S.rek({id:0},c.x,c.z,'nahrob',{hp:14,ry:(R()-.5)*.5});S.ob=[...S.ob];C.zar(c.el?45:18);C.vy.vrat(20);C.lec(c.el?5:1);C.hodM(c.x,c.z,c.el?5:1);ruch('udus');ruch('rakev');C.stopni(.035);C.otres(.35);C.kour(c.x,.4,c.z,12,1,HL,6);C.skvrna(c.x,c.z,1.2,'#0c0808');C.svetlo(c.x,1.2,c.z,5,ZEL,.3);C.fx({k:'duse',x:c.x,z:c.z,y:.2,t:.8,m:.8,s:c.s});C.G.h.scd=min(C.G.h.scd,.26);if(!C.sim&&(G.pohr<4||c.el))C.ui.vzal('Buried')}
function lopata(h,uv,ds,sh){let n=0;for(const c of C.G.mrt||[]){if(c.pryc||sh.has(c)||!uv(c,D(c,h)-.9,ds+.3))continue;sh.add(c);pohrbi(c);n++}return n}
// lopata si vybere mrtvého dřív než hrob
const nablizku=h=>(C.G.mrt||[]).some(c=>!c.pryc&&D(c,h)<3.2);
function krok(dw){const G=C.G;if(!G.mrt?.length)return;if(!bezi()){G.mrt=[];return}for(const c of G.mrt){if(c.pryc)continue;if(!c.q&&!C.sim&&c.m-c.t<.4){const q=(G.tela||[]).find(q=>!q.mr&&q.e.k==c.k&&hypot(q.x-c.x,q.z-c.z)<1.6);if(q){c.q=q;q.mr=1;q.m=max(q.m,c.t+3)}}if(c.q){c.x=c.q.x;c.z=c.q.z}c.t-=dw;if(c.t>0)continue;c.pryc=1;if(c.q)c.q.t=1e9;if(C.Q.vstane(c))continue;const e=C.nepr(c.k,c.x,c.z,.75,{vst:1,...(c.el?{elit:1}:{})});e.hp=e.max*=.5;ruch('hrob');C.kour(c.x,.4,c.z,10,.9,HL,5);G.vstali=(G.vstali||0)+1}G.mrt=G.mrt.filter(c=>!c.pryc)}
function kresli(sv,X,na,t){for(const c of C.G.mrt||[]){if(!na(c.x,c.z,3))continue;const p=max(0,c.t/c.m),k=c.t<2.2?.6+.4*sin(t*16):.8;
  X.kruh.dej(c.x,.05,c.z,1.15,1,1.15,0,0,0,ZEL,.28*k);for(let i=0;i<12;i++)if(i/12<p){const a=i/12*2*PI;X.pip.dej(c.x+sin(a)*1.15,.055,c.z+cos(a)*1.15,.2,1,.2,0,a,0,ZEL,.95*k)}
  // nit, za kterou je mrtvý tažen vzhůru
  let ax=c.x,ay=.35,az=c.z;for(let i=1;i<7;i++){const y=.35+i*1.1,x=c.x+sin(t*1.7+i*.9+c.m)*.1*i*p,z=c.z+cos(t*1.3+i)*.07*i*p;X.jisk.usek(ax,ay,az,x,y,z,.02+.02*(1-p),'#e8dfc4',.85-i*.11);ax=x;ay=y;az=z}
  sv.dej(c.x,c.z,2.6,ZEL,.35*k)}}
return{padl,pohrbi,lopata,krok,kresli,nablizku}}
