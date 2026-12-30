// Pohyb při kopání a zasypávání. Čas k.t běží v pravidlech (jamy.js), tady je jen póza: rýč v obou rukou, shora i z první osoby.
import{min,max,sin}from'./pomoc.js';import{kost}from'./jadro.js';import{vyska}from'./podzemi.js';
// okamžiky, kdy se rýč zabodne nebo hlína dopadne (a), odhoz nebo udusání (b) a konec pohybu
export const CASY={1:{a:.17,b:.36,k:.6},2:{a:.2,b:.42,k:.6}};
// klíčové pózy: čas, rýč v rukou [x,y,z,sklon,stočení,náklon], trup [předklon,stočení], pánev [y,z,předklon], hlava, pravá noha [y,z]. q = strana odhozu
const TELO={
1:q=>[
 [0,   0,.34,.36,-.62,0,0,     .02,0,    -.03,0,.02,   .25,  0,0],
 [.08, 0,.52,.34,-.42,0,0,    -.1,-.1*q, .02,-.04,-.02, .3,  .3,.22],
 [.17, 0,.02,.4,-.34,0,0,      .52,0,    -.15,.12,.2,   .05, .12,.3],
 [.21, 0,-.02,.4,-.4,0,0,      .56,0,    -.18,.12,.22,  .0,  .05,.3],
 [.32, 0,.02,.34,-1.22,.05*q,0,.36,.1*q, -.2,.0,.14,    .1,  0,.12],
 [.41, .1*q,.34,.36,-1.7,.55*q,.5*q, -.02,.85*q, -.06,-.02,.0, .05, 0,.1],
 [.6,  0,.3,.34,-.9,.1*q,0,    .06,.1*q, -.04,0,.02,   .1,  0,0]],
2:q=>[
 [0,   0,.2,.36,-.9,.2*q,0,    .2,.3*q,  -.08,0,.05,   .15, 0,0],
 [.1,  .06*q,.0,.38,-1.0,.35*q,0,.5,.85*q,-.2,.04,.16, .1,  0,.1],
 [.2,  0,.26,.46,-1.3,-.1*q,-.5*q,.28,-.15*q,-.1,.1,.1, .2, 0,.12],
 [.33, 0,.5,.34,-2.15,0,0,    -.14,0,    .0,-.04,-.04,  .3,  0,.1],
 [.42, 0,.06,.42,-1.08,0,0,    .52,0,    -.16,.1,.2,    .05, 0,.16],
 [.48, 0,.1,.42,-1.12,0,0,     .48,0,    -.15,.1,.18,   .05, 0,.16],
 [.6,  0,.3,.34,-.9,0,0,       .06,0,    -.04,0,.02,    .1,  0,0]]};
// z první osoby: rýč v soustavě kamery
const OCI={
1:q=>[
 [0,   -.32,-.45,.25,-1.1,.2,0],
 [.08, -.3,-.03,.2,-1.32,.2,0],
 [.17, -.25,-.2,.58,-1.0,.17,0],
 [.21, -.25,-.23,.59,-1.02,.17,0],
 [.32, -.25,-.27,.36,-1.47,.17,0],
 [.41, -.2,-.1,.32,-1.62,.17+.85*q,.55*q],
 [.6,  -.36,-.85,.2,-1.2,.1,0]],
2:q=>[
 [0,   -.32,-.5,.3,-1.2,.2+.3*q,0],
 [.1,  -.28,-.3,.36,-1.38,.2+.55*q,0],
 [.2,  -.22,-.04,.42,-1.5,.2-.2*q,-.6*q],
 [.33, -.25,.1,.24,-1.86,.18,0],
 [.42, -.24,-.24,.55,-1.12,.17,0],
 [.48, -.24,-.22,.55,-1.14,.17,0],
 [.6,  -.36,-.85,.2,-1.1,.1,0]]};
const V=new Float32Array(16),mezi=(K,t)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],u=max(0,min(1,(t-a[0])/(b[0]-a[0]))),w=u*u*(3-2*u);for(let j=1;j<a.length;j++)V[j-1]=a[j]+(b[j]-a[j])*w;return V};
// póza těla pro postava() a místa rukou na násadě
export function pozaKopani(k){const v=mezi(TELO[k.typ](k.q),k.t);return{po:{z:[v[0],v[1],v[2],v[3],v[4],v[5]],t:[v[6],v[7],0],pan:[0,v[8],v[9]],n:[v[10],0,0],h:[v[11],-.2*v[7],0],np:[-.05,v[12],v[13]],nl:[.06,0,-.1]},O:{zb:1,uP:.34,uL:-.37,zakl:null,tv:640,tl:42,krok:.35}}}
export const pozaOci=k=>mezi(OCI[k.typ](k.q),k.t);
// hrouda ležící na listu rýče od zabrání do odhozu; m = matice rýče, fp = výška terénu už je v ní
export function naLzici(C,m,k,fp){const c=CASY[k.typ],od=k.typ==1?c.a+.03:.07,to=k.typ==1?c.b:c.a;if(k.t<od||k.t>to||!C.S.d.kus0)return;for(let i=0;i<6;i++){const p=kost(m,(i%3-1)*.055,-.97-.05*i%.2-.03*i,.035+.012*(i%2)).elements,s=Math.hypot(p[0],p[1],p[2]);C.S.d['kus'+i%3].dej(p[12],p[13]-(fp?vyska(p[14]):0),p[14],s*(.062+.018*sin(i*3)),i,i*2,0)}}
