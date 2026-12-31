// Smrt na okraji studny ve třetím jednání: má tělo i tvář hrobníka, jen bledou. Skládá se z jeho starších dílů (P.hrob), aby nerušila hlavní síť hrdiny v telo.js.
import{P}from'./postavy.js';import{hrdina}from'./pohyb.js';import{sin}from'./pomoc.js';
const W={id:'brok',ur:1,u2:1,s:{ot:.2,pre:1},pre:0,zar:0,nab:1};
export function hrdinaTvar(C,o,dt,ml,h){o.t=(o.t||0)+dt;const G=C.G,b=G.boj;G.boj=null;hrdina(C,o.h,o.A,{w:W,klon:1,sk:false,se:9,klid:{h:[ml?.05*sin(o.t*4)*sin(o.t*1.3):.02,.12*sin(o.t*.4),0]}},dt,(d,m)=>{if(!P.hrob[d]||d=='brok'||d=='lop')return;P.hrob[d].m4(m,.62,.7,.86,.5,0)});G.boj=b}
