// Duchové výstřely: hrdina nese jedinou zbraň a přízrak někdy zopakuje její výstřel. Šanci dává vlastnost Haunting (stat duch), jistotu kouzla, klíčové uzly a relikvie.
// Přízračné lopaty (Poltergeist, Dance of knives) krouží kolem hrdiny a sekají. Nic nestřílí samo od sebe, vždy jen s hráčem.
import{mira,sin,cos,atan2,hypot,PI,min,max,R,floor,D}from'./pomoc.js';import{ruch}from'./zvuk.js';
// síla přízračného výstřelu proti skutečnému
export const DUCH=.6;
export function duchove(C){
const um=k=>C.G.um[k]||0;
// kolik přízraků zopakuje tenhle výstřel; 100 % Haunting je jeden jistý
function pocet(){const G=C.G,h=G.h;let c=C.stat('duch')/100+(h.seance>0?2:0)+(h.dRy>0?1:0)+(um('kl_sbo')?2:0)+(G.up.nitky?1:0)+(G.jenD?1:0);if(um('a_ryc')&&(h.duN=(h.duN||0)+1)%5==0)c++;return min(6,floor(c)+(R()<c%1?1:0))}
// přízrak stojí vedle hrdiny a střílí jeho směrem; s břemenem Empty hands si cíl vybírá sám
function vypal(w,q,i,a0){const G=C.G,h=G.h,s=i%2?-1:1,a=a0??h.a;let x=h.x+cos(a)*s*.85,z=h.z-sin(a)*s*.85;if(C.S.pev(x,z)){x=h.x;z=h.z}let b=a;if(G.jenD){const c=C.cilOd(h.x,h.z,15);if(c)b=atan2(c.x-x,c.z-z)}
 C.salva(w,b,(G.jenD?1:DUCH)*q,{x,z,duch:1});if(!C.sim&&!((G.duF||0)>G.t)){G.duF=G.t+.12;C.fx({k:'duch',x,z,t:.16,m:.16,c:'#b9a2ff',a:b})}}
function vystrel(w,q){const G=C.G;for(let i=0,n=pocet();i<n;i++)G.casy.push({t:.06+i*.05,f:()=>vypal(w,q,i)})}
// kde právě krouží lopaty
const lopaty=()=>{const h=C.G.h,n=h.polter>0?4:um('kl_tan')?2:0,r=h.polter>0?2.3:1.9,v=h.polter>0?8:3.4,o=[];for(let i=0;i<n;i++){const a=(h.dT||0)*v+i*2*PI/n;o.push({x:h.x+sin(a)*r,z:h.z+cos(a)*r,a})}return o};
function krok(dt){const G=C.G,h=G.h;h.dT=(h.dT||0)+dt;h.seance=max(0,(h.seance||0)-dt);h.dRy=max(0,(h.dRy||0)-dt);
 const pt=h.polter>0,l=G.boj?lopaty():[];if(l.length){const d=pt?(h.polS||3)*C.zb().s.ur:4*mira('rel',G.vi)*(1+C.stat('sila')/200)*(1+C.stat('duch')/100);for(const e of[...G.foes])if(!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&!((e.poT||0)>G.t)&&l.some(q=>hypot(e.x-q.x,e.z-q.z)<e.r+.75)){e.poT=G.t+(pt?.24:.5);C.zran(e,d,atan2(e.x-h.x,e.z-h.z),pt?7:3)}}
 h.polter=max(0,(h.polter||0)-dt);
 // přízrak zachytí střelu mířící na hrdinu
 if(um('a_stit')&&!((h.aSt||0)>G.t)){const k=G.kul.find(k=>k.t>0&&!k.sekera&&D(k,h)<k.r+1.5);if(k){k.t=0;h.aSt=G.t+5;ruch('cink');C.jiskry(k.x,1.3,k.z,8,'#bfe0ff',12)}}}
function kresli(P,sv,X,t){const G=C.G,h=G.h,g=P.hrob.lopata;if(!g||G.stav=='smrt'||!(h.polter>0||um('kl_tan')&&G.boj))return;for(const q of lopaty()){g.dej(q.x,C.fp?1.05:1.3,q.z,C.fp?.85:1.15,-PI/2,q.a+PI/2,0);g.it?.setXYZW(g.i-1,.45,.75,1,.3);sv.dej(q.x,q.z,2.2,'#8fc8ff',.35)}}
return{krok,kresli,vystrel,vypal,pocet}}
