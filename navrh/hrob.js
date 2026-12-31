// Vlastní hrob: kde hrdina zemře, tam v dalším běhu leží. Kdo hrob vykope, potká svého předchůdce i s jeho zbraní a smí si jednu věc nechat.
import{ul,uloz}from'./ulozeni.js';import{RE}from'./relikvie.js';import{los,mich,hypot,R}from'./pomoc.js';import{ruch}from'./zvuk.js';import{nova}from'./zbrane.js';
export function pohrbi(G){if(G.zkus||G.den||G.rez!='kobka'||G.stav!='smrt')return;const rel=[...new Set(G.rel)].sort((a,b)=>(RE[b][2]%3)-(RE[a][2]%3)).slice(0,3);ul.hrob={hl:Math.min(2,G.patro%3),rem:G.rem,zbr:[...G.h.zbr].sort((a,b)=>(b.evo?9:0)+b.ur-(a.evo?9:0)-a.ur).slice(0,2).map(w=>({id:w.id,ur:w.ur,u2:w.u2,evo:w.evo?1:0})),rel,zab:G.zab}}
export function vlastni(C){
const data=G=>G.hrobD||(G.zkus||G.den?null:ul.hrob);
// hrob se objeví ve stejné hloubce, v síni daleko od vchodu
function osad(misto){const G=C.G,d=data(G);if(!d||G.patro>2||d.hl!=G.patro||G.hrobH)return;const l=mich(G.mist.filter(m=>m.typ=='boj'&&m.dal>1&&m.sir==1));for(const m of l)for(let i=0;i<6;i++){const q=misto(m,0,null,2.3);if(!q)continue;C.S.rek({id:0},q[0],q[1],'hrob',{vlastni:1});m.vlastni=1;m.zn=1;G.hrobH=1;G.casy.push({t:3.5,f:()=>C.ui.oznam?.('ukol_hrob','Your own grave','It is on this floor, marked on the map.')});return}}
// vykopání: předchůdce vstane
function otevri(o){const G=C.G,d=data(G)||{zbr:[{id:'brok',ur:1}],rel:[]};if(!G.zkus&&!G.den){ul.hrob=null;uloz()}ruch('umir');C.otres(1);const e=C.nepr('predek',o.x,o.z,1.1);e.zbr=d.zbr[0].id;e.ded=d;e.hp=e.max*=1+.12*(d.zbr[0].ur-1);C.ui.vzal('You, last time',true);G.predek=(G.predek||0)+1}
// porážka: na výběr jeho zbraně a relikvie
function padl(e){const G=C.G,d=e.ded;if(!d)return;(G.fronta||(G.fronta=[])).push({typ:'dedictvi',d})}
const vyber=d=>[...d.zbr.slice(0,1).map(z=>{const w=nova(z.id,z.ur,{},z.u2||Math.max(1,z.ur-1));if(z.evo)w.evo=1;return{typ:'zbran',w}}),...d.rel.filter(k=>RE[k]&&!C.G.up[k]).slice(0,2).map(k=>({typ:'relikv',k}))];
return{osad,otevri,padl,vyber}}
