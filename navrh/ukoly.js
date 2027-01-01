// Úkoly soubojů: jak skončí boj v místnosti nebo ve vlně. vycisti = pobít všechny, preziti = vydržet, lov = zabít označené, obrad = stát v putujícím světle, exhum = vykopat označené hroby.
import{sin,cos,atan2,hypot,min,max,R,los,D,floor}from'./pomoc.js';import{ruch}from'./zvuk.js';import{E}from'./nepratele.js';
export const UKOL={vycisti:['Clear the room','ukol_boj'],preziti:['Survive','ukol_cas'],lov:['Hunt the marked','ukol_lov'],obrad:['Follow the light','ukol_obrad'],exhum:['Dig at the white crosses','ukol_hrob']};
export function ukoly(C){
// oblast.misto(od) vrací volné místo aspoň od jednotek od hrdiny, oblast.t = těžší nepřátelé podle tématu
function zacni(typ,oblast,o={}){const G=C.G,U=G.ukol={typ,p:0,n:0,c:0,t:0,ob:oblast,...o};
 if(typ=='lov'){U.c=4+(G.vi>6);U.cile=[];for(let i=0;i<U.c;i++){const q=oblast.misto(6),k=los(Object.keys(oblast.t).filter(k=>!['varhanik','reznik'].includes(k)))||'kostra',e=C.nepr(k,q[0],q[1],1+i*.3);e.hp=e.max*=2;e.cil=1;U.cile.push(e)}}
 else if(typ=='obrad'){const q=oblast.misto(3);U.x=q[0];U.z=q[1];U.r=3.1;U.d=o.d||15;U.kam=oblast.misto(6)}
 else if(typ=='exhum'){U.c=4+(G.vi>6);for(let i=0,g=0;i<U.c&&g<60;g++){const q=oblast.misto(4),S=C.S;if(S.ob.some(b=>hypot(b.x-q[0],b.z-q[1])<b.r+2.2)||G.jamy.some(b=>hypot(b.x-q[0],b.z-q[1])<3.4))continue;S.rek({id:0},q[0],q[1],'hrob',{ukol:1});i++}C.S.ob=[...C.S.ob];C.S.hrobM=C.S.ob.filter(o=>o.typ=='hrob');U.c=C.S.ob.filter(o=>o.typ=='hrob'&&o.ukol).length||1}
 else if(typ=='preziti')U.d=o.d||26;return U}
function krok(dw){const G=C.G,h=G.h,U=G.ukol;if(!U)return false;U.t+=dw;
 if(U.typ=='preziti'){U.p=min(1,U.t/U.d);return U.p>=1}
 if(U.typ=='lov'){U.n=U.cile.filter(e=>e.dead).length;U.p=U.n/U.c;return U.n>=U.c}
 if(U.typ=='exhum'){U.p=U.n/U.c;return U.n>=U.c}
 if(U.typ=='obrad'){const a=atan2(U.kam[0]-U.x,U.kam[1]-U.z),d=hypot(U.kam[0]-U.x,U.kam[1]-U.z);U.uv=D(U,h)<U.r;const v=(U.uv?1.35:.75)*dw;if(d<.3||C.S.pev(U.x+sin(a)*1.2,U.z+cos(a)*1.2)){U.kam=U.ob.misto(4,U)}else{U.x+=sin(a)*v;U.z+=cos(a)*v}
  if(U.uv){const p=U.p;U.p=min(1,U.p+dw/U.d);if(floor(p*8)<floor(U.p*8)){ruch('mince');C.zar(4)}}return U.p>=1}
 return false}
const popis=()=>{const U=C.G.ukol;if(!U)return null;const n=UKOL[U.typ][0];return{n,ik:UKOL[U.typ][1],p:U.p,t:U.typ=='preziti'?String(Math.max(0,Math.ceil(U.d-U.t))):U.typ=='lov'||U.typ=='exhum'?`${U.n} / ${U.c}`:U.typ=='obrad'?Math.round(U.p*100)+' %':''}};
function kresli(X,sv,zare,S,t,na,ukaz){const G=C.G,U=G.ukol;if(!U||!G.boj)return;const Z='#cfe6ff';
 if(U.typ=='obrad'){if(!na(U.x,U.z,5)){ukaz(U.x,U.z,Z,.9);return}X.kruh.dej(U.x,.05,U.z,U.r,1,U.r,0,0,0,Z,U.uv?1:.6+.2*sin(t*4));X.disk.dej(U.x,.03,U.z,U.r*U.p,1,U.r*U.p,0,0,0,Z,.28);sv.dej(U.x,U.z,8,'#ffe2b0',U.uv?1.6:1.1);S.d.lucerna?.dej(U.x,1.5+.12*sin(t*2),U.z,1.2,0,t*.6,.06*sin(t*1.7));zare.dej(U.x,1.6,U.z,2.4,0,14,'#ffd9a0',.45,1);if(C.fp)X.papr.dej(U.x,0,U.z,1.2,22,1,0,atan2(G.h.x-U.x,G.h.z-U.z),0,Z,.35)}
 else if(U.typ=='lov')for(const e of U.cile){if(e.dead)continue;if(!na(e.x,e.z,1)){ukaz(e.x,e.z,Z,.9);continue}const q=1.25*e.s;X.kruh.dej(e.x,.06,e.z,q,1,q,0,0,0,Z,.9);X.hvez.dej(e.x,2.6*e.s,e.z,.45,1,.45,0,t*2,0,Z,1)}
 else if(U.typ=='exhum')for(const o of C.S.ob)if(o.typ=='hrob'&&o.ukol){if(!na(o.x,o.z,1)){ukaz(o.x,o.z,Z,.9);continue}const q=1.9+.15*sin(t*4);X.kruh.dej(o.x,.06,o.z,q,1,q,0,0,0,Z,.9);sv.dej(o.x,o.z,5,Z,.6);if(C.fp)X.papr.dej(o.x,0,o.z,1,18,1,0,atan2(G.h.x-o.x,G.h.z-o.z),0,Z,.3)}}
return{zacni,krok,popis,kresli}}
