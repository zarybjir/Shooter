// Smrt na okraji studny ve třetím jednání: má tělo i tvář hrobníka, jen bledou. Skládá se z jeho starších dílů (P.hrob), aby nerušila hlavní síť hrdiny v telo.js.
import{P}from'./postavy.js';import{hrdina}from'./pohyb.js';import{sin}from'./pomoc.js';
const W={id:'brok',ur:1,u2:1,s:{ot:.2,pre:1},pre:0,zar:0,nab:1};
// sedí na okraji studny, lokty na kolenou, jedna noha natažená
const SED={po:{pan:[0,-.13,0],n:[.06,.05,.03],t:[.3,.04,0],h:[-.12,.1,.05],p:[-.62,.1,-.1,-.95],l:[-.5,-.1,.12,-1.15],np:[-.06,0,.4],nl:[.07,0,.22]},O:{krok:0,tv:90,tl:15}};
// L = díly vlastní tváře (lice.js), mim = mimika téhle chvíle
export function hrdinaTvar(C,o,dt,ml,h,sed,L,mim){o.t=(o.t||0)+dt;const G=C.G,b=G.boj;G.boj=null;hrdina(C,o.h,o.A,{w:W,klon:1,sk:false,se:9,poza:sed?(SED.po.h=[-.1+(ml?.07*sin(o.t*4)*sin(o.t*1.3):.02),-.2+.16*sin(o.t*.4),.05],SED):null,klid:{h:[ml?.05*sin(o.t*4)*sin(o.t*1.3):.02,.12*sin(o.t*.4),0]}},dt,(d,m)=>{if(d=='hlava'&&L){const g=L.tvar.m[0].geometry;g.mimika(mim);g.pohled(mim.px,mim.py);L.tvar.m4(m,0,0,0,0,0);L.vlasy.m4(m,0,0,0,0,0);return}if(d=='vlas'&&L)return;if(!P.hrob[d]||d=='brok'||d=='lop'||d=='lopata')return;P.hrob[d].m4(m,.3,.34,.46,.5,0)});G.boj=b}
