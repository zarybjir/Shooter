import{kouzla,varianty,st,NV}from'./talenty.js';
import{ruch}from'./zvuk.js';import{Z}from'./efekty.js';
const {sin,cos,hypot,min,max,PI,atan2,random:R}=Math;
export function trosky(C,x,z,n=10){
 if(C.sim)return;
 const a=C.G.sut;
 for(let i=0;i<n;i++){
  const u=i*2.4+x+z,v=1+(i*7%11)*.45;
  a.push({x,z,u,v,t:0,r:.06+(i%5)*.043});
 }
 if(a.length>240)a.splice(0,a.length-240);
}
// Kouzla: dvě nasazená (E a R), na dotyku a ovladači se sesílají sama. Varianta z talenty.js mění průběh nebo přidá účinek na vše zasažené.
export function magie(C,I,dt,mraz){
 const G=C.G,h=G.h;
 for(const o of G.sut)o.t+=dt;
 if(G.sut.length&&G.sut[0].t>14)G.sut=G.sut.filter(o=>o.t<14);
 for(let i=0;i<3;i++)h.mg[i]=max(0,(h.mg[i]||0)-dt);
 if(!G.boj||G.boj.kon)return;
 kouzla(G).forEach((V,i)=>{const chci=i?I.mag2:I.mag;if(h.mg[V.b]>0||!(chci||C.dotyk)||G.up.namesic||G.up.inkoust&&(h.hp<4||!chci&&h.hp<h.mhp*.5))return;
  if(G.mn.tich){if(chci)C.ui.vzal('Spells are silenced');return}
  if(sesli(C,V,chci,mraz,1)){h.mg[V.b]=max(3,(V.cd-(st(G,V.b*NV+7)?2:0)-(varianty(G,V.b).includes('ryc')?4:0))*G.mn.kouz*(G.um.m_rych?.8:1)*C.sy.cd());if(G.up.inkoust)h.mg[V.b]=.9;if(G.um.g_l)for(let q=0;q<3;q++)if(q!=V.b)h.mg[q]=max(0,(h.mg[q]||0)-3);if(G.um.m_dvoj&&(h.uKz=(h.uKz||0)+1)%4==0)h.mg[V.b]=.6;(h.mgM||(h.mgM=[]))[V.b]=h.mg[V.b]}})
}
// kouzlo bez čekání a bez klávesy (relikvie, břemena); i = pozice nasazeného kouzla
export function kouzli(C,i=0){const l=kouzla(C.G),V=l[i%max(1,l.length)];return V&&C.G.boj&&!C.G.boj.kon?sesli(C,V,0,C.mraz,1):false}
function sesli(C,V,chci,mraz,k){
 const G=C.G,h=G.h,S=C.S,{id,c,b}=V,M=st(G,b*NV+7),X=new Set(varianty(G,b)),sir=X.has('sir'),d=e=>hypot(e.x-h.x,e.z-h.z),R0=16;
 const vidim=()=>G.foes.filter(e=>!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&!e.klam&&d(e)<R0&&S.vidi(h.x,h.z,e.x,e.z)).sort((a,b)=>(a==C.zm?.cil?-99:d(a))-(b==C.zm?.cil?-99:d(b)));
 const cil=vidim(),r=(({otres:M?8.1:5.4,led:7.5,puls:8,dluh:9,mor:10,polter:6,seance:12,stin:12})[id]||16)*(sir?1.4:1),blizko=cil.filter(e=>d(e)<r),n=q=>q+(sir?2:0);
 if(k==1&&!blizko.length&&(!chci||['hrob','blesk','zaval','ohen','mor','dluh','zlato'].includes(id))){if(chci)C.ui.vzal('No target in range');return false}
 const sila=(1+G.vi*.15)*k*(G.um.m_sil?1.3:1)*(G.kouzS||1)*(C.Q.kouzS()||1),{x,z,a}=h,tref=new Set;
 const znak=(x,z,r,m=.75,i=0)=>C.fx({k:'runa',x,z,r,c,i,t:m,m});
 const zasah=(e,q,o=3)=>{tref.add(e);C.zran(e,q*sila,atan2(e.x-x,e.z-z),o);C.jiskry(e.x,1,e.z,12,c,11);C.svetlo(e.x,1,e.z,4,c,.3)};
 const blesk=e=>C.fx({k:'blesk',x,z,x2:e.x,z2:e.z,c,t:.26,m:.26});
 const nabij=()=>{for(const w of h.zbr){w.nab=w.s.nab;w.pre=0}};
 const smaz=r=>G.kul=G.kul.filter(b=>d(b)>r);
 C.svetlo(x,1,z,6,c,.5);C.otres(.32);znak(x,z,1.8);ruch(id=='led'?'led':id=='blesk'?'blesk':'tajna');
 if(k==1){C.U.kouzlo();G.kouz=(G.kouz||0)+1}
 if(X.has('hak'))for(const e of blizko)if(!e.boss){const q=atan2(x-e.x,z-e.z),v=min(20,4+d(e)*2.6);e.kx+=sin(q)*v;e.kz+=cos(q)*v}
 // výbuch kouzla: zapamatuje si zasažené
 const vyb=(x,z,r,q)=>{for(const e of G.foes)if(!e.dead&&!(e.sn>0)&&hypot(e.x-x,e.z-z)<r+e.r)tref.add(e);C.vybuch(x,z,r,q)};
 switch(id){
 case 'hrob':for(const e of cil.slice(0,n(4))){blesk(e);zasah(e,5);if(k==1)C.lec(M?2:1,1)}break;
 case 'rubas':h.inv=max(h.inv,M?3:2);smaz(6);for(const e of blizko)if(d(e)<6)tref.add(e);break;
 case 'exhum':for(let i=0;i<(M?5:3);i++){const X=x+sin(a)*(2+i*2.35),Z=z+cos(a)*(2+i*2.35);znak(X,Z,1.9,.45+i*.14);G.casy.push({t:.12+i*.14,f:()=>{vyb(X,Z,2,5*sila);if(tref.size)po()}})}break;
 case 'otres':vyb(x,z,r,6*sila*(1+C.stat('lopata')/100));for(const e of blizko)if(!e.dead)zasah(e,1,16);break;
 case 'kov':h.stit=max(h.stit||0,M?3:2);break;
 case 'zaval':case 'ohen':cil.slice(0,n(M?5:3)).forEach(({x,z},i)=>{const t=.28+i*.19;znak(x,z,2.7,t+.38,id=='ohen'?2:0);G.casy.push({t,f:()=>{vyb(x,z,2.7,7*sila);if(id=='zaval')trosky(C,x,z,18);else G.ohne.push({x,z,t:2,d:8});po()}})});break;
 case 'cas':G.zl=max(G.zl,M?3:2);G.zlC=G.zl;break;
 case 'stih':h.krit=max(h.krit,M?3:2);break;
 case 'vitr':C.vy.vrat(999);nabij();h.vitr=M?5:3;break;
 case 'blesk':for(const e of cil.slice(0,n(M?8:5))){C.fx({k:'hrom',x:e.x,z:e.z,t:.39,m:.39,c});blesk(e);znak(e.x,e.z,1.3,.55);zasah(e,8)}break;
 case 'rez':C.zar(M?50:30);for(const b of G.kul)if(d(b)<6)C.odrazMoje(b,1);smaz(6);break;
 case 'puls':for(let i=0;i<(M?5:3);i++)G.casy.push({t:i*.32,f:()=>{C.fx({k:'kruh',x,z,r0:.7,r1:r,c,t:.42,m:.42});ruch('pist');for(const e of[...G.foes])if(!e.dead&&hypot(e.x-x,e.z-z)<r&&S.vidi(x,z,e.x,e.z))zasah(e,3,11);if(!i)po()}});break;
 case 'led':znak(x,z,r,.85,1);smaz(r);for(const e of blizko){mraz(e,(e.boss?.8:2.1)*k,M?3:1.5);zasah(e,3,12)}break;
 case 'mor':for(const e of blizko){tref.add(e);C.stavy(e,{e_mor:4,ur:sila,zv:1+C.stat('zivly')/100},M?4:2);znak(e.x,e.z,1,.65)}break;
 case 'zlato':for(const m of G.minc)m.sber=1;for(const e of cil.slice(0,n(5))){blesk(e);zasah(e,M?8:5)}break;
 case 'dluh':for(const e of blizko){blesk(e);zasah(e,4+min(M?16:8,Math.floor(G.mince/10)))}break;
 case 'sklad':nabij();h.kru=max(h.kru||0,M?3:2);break;
 case 'seance':h.seance=M?6:4;nabij();break;
 case 'polter':h.polter=M?6:4;h.polS=3.4*sila;break;
 case 'stin':G.klon={t:M?9:6,w:C.zb(),x,z,kad:0,a};C.kour(x,1,z,10,.8,['#ff9ad0','#8a2a70'],5);break;
 }
 // účinek varianty na zasažené
 function po(){for(const e of tref){if(e.dead)continue;if(X.has('ohen')){e.oh=max(e.oh||0,6);e.ohS=max(e.ohS||1,sila);e.oht=3}if(X.has('led'))C.stavy(e,{e_mraz:4},1);if(X.has('omr')&&!e.boss&&!['lihen','varhanik'].includes(e.k)){e.st='omr';e.t=1;if(!['lebka','netopyr'].includes(e.k))e.y=0}}if(X.has('min')&&k==1)for(const e of tref)C.hodM(e.x,e.z,1);C.sy.kouzlem(id,tref);tref.clear()}
 if(id=='rubas'||id=='seance'||id=='polter')for(const e of blizko)tref.add(e);po();
 if(k==1){if(X.has('nab'))nabij();if(X.has('zar'))C.zar(20);if(X.has('usk'))C.vy.vrat(999);if(X.has('stit'))h.stit=max(h.stit||0,1);if(X.has('lec'))C.lec(2);if(X.has('cas')){G.zl=max(G.zl,1);G.zlC=max(G.zlC,G.zl)}if(X.has('duch'))h.dRy=4;
  if(X.has('leb'))for(let i=0;i<3;i++){const q=R()*6.283;G.moje.push({typ:'lebka',x,z,y:1.2,vx:sin(q)*13,vz:cos(q)*13,d:4*sila,r:.45,t:2.4,m:2.4,k:4,pr:0,od:0,nav:8,ret:0,bum:1.6,hit:new Map})}
  if(X.has('ozv'))G.casy.push({t:.8,f:()=>{if(G.boj)sesli(C,V,0,mraz,.5)}})}
 return true}
export function kresliMagii(C,sv,X,zare,F,t,na){
 const {G,S}=C,h=G.h;
 for(const o of G.sut){
  const u=min(o.t,.84),x=o.x+sin(o.u)*o.v*u*.57,z=o.z+cos(o.u)*o.v*u*.57;
  if(!na(x,z))continue;
  const r=o.r*min(1,14-o.t),y=r*.4+max(0,(1-u/.84)*(1+u*o.v*2));
  S.d.ulomek.dej(x,y,z,r,u*11,o.u+u*5,u*4);
 }
 for(const f of G.fx)if(f.k=='runa'){
  const {x,z,r,c,i}=f,p=1-f.t/f.m,q=r*(1-(1-p)**4),a=min(1,(1-p)*3);
  C.ef.zem.dej(Z.runa,x,z,r*1.12,p,c,1.1,x*3.1+z*1.7);if(i==1)C.ef.zem.dej(Z.mraz,x,z,r*1.1,p*.8,c,.9,x*2.3+z,z);
  sv.dej(x,z,q+2,c,.75*a);
  if(!f.ef){f.ef=1;C.ef.runa(x,z,r,c,i,f.m)}
  if(i==2&&r>2){const v=(f.t-.38)/(f.m-.38),y=max(.2,11*v);if(v>0)C.ef.meteor(x,y,z,c)}
 }
}
