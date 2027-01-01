// Arzenál: zbraně, které hrdina nedrží, létají kolem něj a samy střílejí na nejbližší nepřátele. Zbraň v ruce má plnou sílu, létající jen část (DUCH).
import{sin,cos,atan2,hypot,PI,min,max,R,exp,uh,D}from'./pomoc.js';import{ruch}from'./zvuk.js';
export const DUCH=.36;
export function arzenal(C){
const um=k=>C.G.um[k]||0,letaji=()=>C.G.h.zbr.filter((_,i)=>i!=C.G.h.iz),
// podíl síly létající zbraně
sila=()=>DUCH*(1+C.stat('duch')/100)*(um('kl_sbo')?1.8:1)*(um('kl_zbr')?1.2:1)*(um('w_ruka')?.7:1)*(C.G.silD||1)*(um('w_duch')?1.4:1),dal=()=>um('a_dal')?1.5:1;
function krok(dt){const G=C.G,h=G.h,l=letaji(),n=l.length;if(!n)return;h.dT=(h.dT||0)+dt;const ryc=(1+.25*um('a_ryc'))*(h.seance>0?3:1)*(h.dRy>0?2:1)*(G.up.nitky?2.2:1);h.seance=max(0,(h.seance||0)-dt);h.dRy=max(0,(h.dRy||0)-dt);
 l.forEach((w,i)=>{const s=w.s;if(w.dx==null||hypot(w.dx-h.x,w.dz-h.z)>14){w.dx=h.x;w.dz=h.z;w.da=h.a;w.dk=.3+i*.12;w.dc=null;w.dt=0}
  w.dk-=dt;w.dt-=dt;w.dzp=(w.dzp||0)*exp(-12*dt);
  const dos=s.dos*dal(),bl=dos<5.4;if(w.dt<=0||w.dc?.dead){w.dt=.14+R()*.08;let c=null,q=bl?6.6:min(15,dos+2.5);if(G.boj||G.rez=='kobka')for(const e of G.foes){if(e.dead||e.sn>0||e.nehm>0||e.klam)continue;const d=D(e,h)-e.r+(e.k=='lihen'?4:0);if(d<q&&C.S.vidi(h.x,h.z,e.x,e.z)){q=d;c=e}}w.dc=c}
  const c=w.dc,u=h.a+PI+(i-(n-1)/2)*(n>2?.95:1.25)+.12*sin(h.dT*1.3+i),r=1.35+.12*sin(h.dT*1.7+i*2);let tx=h.x+sin(u)*r,tz=h.z+cos(u)*r;
  if(h.polter>0){const a=h.dT*8+i*2*PI/n;tx=h.x+sin(a)*2.3;tz=h.z+cos(a)*2.3}
  // zbraň na krátkou vzdálenost vyletí nepříteli naproti
  else if(c&&bl){const a=atan2(c.x-h.x,c.z-h.z)+(i-(n-1)/2)*.35,l2=max(1.1,min(4.4,D(c,h)-s.dos*.62));tx=h.x+sin(a)*l2;tz=h.z+cos(a)*l2}
  if(C.S.pev(tx,tz)){tx=h.x;tz=h.z}const k=1-exp(-dt*(h.polter>0?18:bl&&c?9:7));w.dx+=(tx-w.dx)*k;w.dz+=(tz-w.dz)*k;
  const a=h.polter>0?h.dT*14:c?atan2(c.x-w.dx,c.z-w.dz):h.a;w.da+=uh(a-w.da)*min(1,dt*14);
  if(h.polter>0){for(const e of[...G.foes])if(!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&hypot(e.x-w.dx,e.z-w.dz)<e.r+.75&&!((e.poT||0)>G.t)){e.poT=G.t+.24;C.zran(e,h.polS*s.ur,atan2(e.x-h.x,e.z-h.z),7)}return}
  if(!c||w.dk>0||w.pre>0||G.up.spreh||h.tichoZ>G.t||C.S.pev(w.dx,w.dz))return;const d=hypot(c.x-w.dx,c.z-w.dz)-c.r;if(d>dos||G.stav!='hra')return;
  if(w.nab<=0){w.pre=s.pre;return}w.nab--;w.dk=s.kad*1.15/ryc*C.zj.toc(w);w.tkS=G.t;w.dzp=1;C.salva(w,atan2(c.x-w.dx,c.z-w.dz),sila(),{x:w.dx,z:w.dz});if(!(G.duT>G.t)){G.duT=G.t+.07;ruch(w.id)}C.svetlo(w.dx,1.3,w.dz,2.6,s.bar,.1);if(w.nab<=0)w.pre=s.pre});
 h.polter=max(0,(h.polter||0)-dt);
 // létající zbraň zachytí střelu
 if(um('a_stit')&&!((h.aSt||0)>G.t))for(const w of l){const k=G.kul.find(k=>k.t>0&&!k.sekera&&hypot(k.x-w.dx,k.z-w.dz)<k.r+.5);if(k){k.t=0;h.aSt=G.t+5;ruch('cink');C.jiskry(w.dx,1.3,w.dz,8,'#bfe0ff',12);break}}}
// přepnutí zbraně v ruce: po vystříleném zásobníku dá štafetu, tedy rychlejší a silnější střelbu
function prepni(i){const G=C.G,h=G.h,st=h.zbr[h.iz];if(i==h.iz||!h.zbr[i])return false;const nova=h.zbr[i];st.dx=h.x+sin(h.a)*.6;st.dz=h.z+cos(h.a)*.6;st.da=h.a;st.dc=null;h.iz=i;h.kad=.08;
 if(st.nab<=st.s.nab*.25||st.pre>0){h.cer=1.8*(1+um('a_sta'));h.cerM=h.cer;if(um('a_sta')&&G.boj)C.zar(6);ruch('nabitoS');C.fx({k:'kruh',x:h.x,z:h.z,r0:.4,r1:2.2,t:.22,m:.22,c:'#bfe0ff'});G.staf=(G.staf||0)+1}ruch('vym');return nova}
function kresli(P,sv,X,t){const G=C.G,h=G.h;if(G.stav=='smrt')return;for(const w of letaji()){if(w.dx==null)continue;const g=P.hrob[w.id];if(!g)continue;const y=(C.fp?1.05:1.5)+.1*sin(t*2.1+w.dx*.7),z=w.dzp||0,pr=w.pre>0?.35*sin(t*22):0;
  g.dej(w.dx-sin(w.da)*z*.25,y,w.dz-cos(w.da)*z*.25,C.fp?.85:1.25,-PI/2-z*.35+pr,w.da,0);g.it?.setXYZW(g.i-1,.45,.75,1,.16+.2*z);sv.dej(w.dx,w.dz,2.4,w.evo?'#ffd9a0':'#8fc8ff',.35);X.kruh.dej(w.dx,.04,w.dz,.36,1,.36,0,0,0,w.evo?'#ffd9a0':'#8fc8ff',.35)}}
return{krok,kresli,prepni,sila,letaji}}
