import{vybrane}from'./talenty.js';
import{ruch}from'./zvuk.js';
const {sin,cos,hypot,min,max,PI,atan2}=Math;
export function trosky(C,x,z,n=10){
 if(C.sim)return;
 const a=C.G.sut;
 for(let i=0;i<n;i++){
  const u=i*2.4+x+z,v=1+(i*7%11)*.45;
  a.push({x,z,u,v,t:0,r:.06+(i%5)*.043});
 }
 if(a.length>240)a.splice(0,a.length-240);
}
export function magie(C,I,dt,mraz){
 const G=C.G,h=G.h,S=C.S;
 for(const o of G.sut)o.t+=dt;
 if(G.sut.length&&G.sut[0].t>14)G.sut=G.sut.filter(o=>o.t<14);
 h.mag=max(0,(h.mag||0)-dt);
 const v=vybrane(G);
 if(!v||h.mag>0||!G.boj||G.boj.kon||!(I.mag||C.dotyk||C.pad))return;
 const {id,c,cd}=v,M=G.tal.uzly.includes(G.tal.aktivni*4+3),d=e=>hypot(e.x-h.x,e.z-h.z);
 const cil=G.foes.filter(e=>!e.dead&&!(e.sn>0)&&!(e.nehm>0)&&d(e)<16&&S.vidi(h.x,h.z,e.x,e.z)).sort((a,b)=>d(a)-d(b));
 const r=({otres:M?8.1:5.4,led:7.5,puls:8,dluh:9,mor:10})[id]||16;
 const blizko=cil.filter(e=>d(e)<r);
 if(!blizko.length&&(!I.mag||['hrob','blesk','zaval','ohen','mor','dluh','zlato'].includes(id))){
  if(I.mag)C.ui.vzal('No target in range');return;
 }
 const sila=1+G.vi*.15,{x,z,a}=h;
 const znak=(x,z,r,m=.75,i=0)=>C.fx({k:'runa',x,z,r,c,i,t:m,m});
 const zasah=(e,n,k=3)=>{C.zran(e,n*sila,atan2(e.x-x,e.z-z),k);C.jiskry(e.x,1,e.z,12,c,11);C.svetlo(e.x,1,e.z,4,c,.3)};
 const blesk=e=>C.fx({k:'blesk',x,z,x2:e.x,z2:e.z,c,t:.26,m:.26});
 const nabij=()=>{for(const w of h.zbr){w.nab=w.s.nab;w.pre=0}};
 const smaz=r=>G.kul=G.kul.filter(b=>d(b)>r);
 h.mag=cd-(M?2:0);C.svetlo(x,1,z,6,c,.5);C.otres(.32);znak(x,z,1.8);
 ruch(id=='led'?'led':id=='blesk'?'blesk':'tajna');
 switch(id){
 case 'hrob':for(const e of cil.slice(0,4)){blesk(e);zasah(e,5);C.lec(M?2:1,1)}break;
 case 'rubas':h.inv=max(h.inv,M?3:2);smaz(6);break;
 case 'exhum':for(let i=0;i<(M?5:3);i++){
  const X=x+sin(a)*(2+i*2.35),Z=z+cos(a)*(2+i*2.35);
  znak(X,Z,1.9,.45+i*.14);G.casy.push({t:.12+i*.14,f:()=>C.vybuch(X,Z,2,5*sila)});
 }break;
 case 'otres':C.vybuch(x,z,r,6*sila*(1+C.stat('lopata')/100));for(const e of blizko)if(!e.dead)zasah(e,1,16);break;
 case 'kov':h.stit=max(h.stit||0,M?3:2);break;
 case 'zaval':case 'ohen':cil.slice(0,M?5:3).forEach(({x,z},i)=>{
  const t=.28+i*.19;znak(x,z,2.7,t+.38,id=='ohen'?2:0);
  G.casy.push({t,f:()=>{C.vybuch(x,z,2.7,7*sila);if(id=='zaval')trosky(C,x,z,18);else G.ohne.push({x,z,t:2,d:8})}});
 });break;
 case 'cas':G.zl=max(G.zl,M?3:2);G.zlC=G.zl;break;
 case 'stih':h.krit=max(h.krit,M?3:2);break;
 case 'vitr':h.sn=C.smax();nabij();h.vitr=M?5:3;break;
 case 'blesk':for(const e of cil.slice(0,M?8:5)){C.fx({k:'hrom',x:e.x,z:e.z,t:.39,m:.39,c});blesk(e);znak(e.x,e.z,1.3,.55);zasah(e,8)}break;
 case 'rez':C.zar(M?50:30);for(const b of G.kul)if(d(b)<6)C.odrazMoje(b,1);smaz(6);break;
 case 'puls':for(let i=0;i<(M?5:3);i++)G.casy.push({t:i*.32,f:()=>{
  C.fx({k:'kruh',x,z,r0:.7,r1:r,c,t:.42,m:.42});ruch('pist');
  for(const e of [...G.foes])if(!e.dead&&hypot(e.x-x,e.z-z)<r&&S.vidi(x,z,e.x,e.z))zasah(e,3,11)
 }});break;
 case 'led':znak(x,z,r,.85,1);smaz(r);for(const e of blizko){mraz(e,e.boss?.8:2.1,M?3:1.5);zasah(e,3,12)}break;
 case 'mor':for(const e of blizko){C.stavy(e,{e_mor:4,ur:sila,zv:1+C.stat('zivly')/100},M?4:2);znak(e.x,e.z,1,.65)}break;
 case 'zlato':for(const m of G.minc)m.sber=1;for(const e of cil.slice(0,5)){blesk(e);zasah(e,M?8:5)}break;
 case 'dluh':for(const e of blizko){blesk(e);zasah(e,4+min(M?16:8,Math.floor(G.mince/10)))}break;
 case 'sklad':nabij();h.kru=max(h.kru||0,M?3:2);break;
 }
}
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
  X.kruh.dej(x,.12,z,q,1,q,0,0,0,c,.76*a);
  X.cocka.dej(x,.14,z,q*.76,1,q*.76,0,0,0,c,a);
  sv.dej(x,z,q+2,c,.7*a);
  for(let j=0;j<12;j+=i==0?2:1){
   const b=j*PI/6+p*.85,u=x+q*sin(b),v=z+q*cos(b),w=b+PI*5/6;
   X.usk.usek(u,.17,v,x+q*sin(w),.17,z+q*cos(w),.038,c,.49*a);
   zare.dej(u,.23,v,.41,b,9,c,.7*a,1);
   if(i==1)F.led.dej(u,.3,v,a*2.5,-1.23,b,t);
   else if(i!=0||r<2)X.usk.usek(u,.2,v,u+.23*sin(b),.4+(1-p)*(j%3+1),v+.23*cos(b),.067,c,.6*a);
  }
  if(i==2&&r>2){const y=max(.2,8*(f.t-.38)/(f.m-.38));zare.dej(x,y,z,1.7,t,0,c,.78*a,1);X.usk.usek(x,y,z,x,9,z,.31,c,.42*a)}
 }
}
