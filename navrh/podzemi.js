import{chram}from'./katedrala.js';
// Jedna souvislá mapa. Souřadnice z rostou k jižní terase.
const {abs,sign,min,max,floor,cos,sin,PI}=Math;
export const stred=66;
// kobka je rovná, schodiště má jen otevřená mapa
let rovne=false;export const srovnej=v=>rovne=v;
export function vyska(z,plynule=false){
 if(rovne)return 0;
 const d=z-stred,n=min(16,max(0,(abs(d)-10)*2));
 return sign(d)*.2*(plynule?n:Math.min(16,floor(n+.5)));
}
export function stupne(T){
 const g=new T.BufferGeometry,a=[];
 let z=-80,y=-3.2;
 function pas(v,w){
  a.push(-84,y,z,-84,w,v,84,y,z,84,y,z,-84,w,v,84,w,v);
  z=v;y=w;
 }
 for(const s of [-1,1])for(let i=0;i<16;i++){
  const p=stred+s*(10.25+(s<0?15-i:i)*.5);
  pas(p,y);pas(p,Math.round((y+.2)*10)/10);
 }
 pas(215,y);g.setAttribute('position',new T.Float32BufferAttribute(a,3));return g;
}
export function vybava(d,pridej){
 pridej('trezor',k=>{
  k.mat('zdivo');
  for(let i=0;i<6;i++)for(let j=0;j<2;j++)
   k.q(i%2?'#76696a':'#938585',[0,.2+i*.4,j-.5],[.985,.195,.49],[0,(i%3-1)*.018,0]);
  for(const y of [.12,2.38])k.mat('kov').q('#b09150',[0,y,0],[1.04,.08,1.04],0,.88);
  for(let i=0;i<4;i++){
   const a=PI*.5*i,x=sin(a)*1.023,z=cos(a)*1.023;
   k.mat('kov').t('#ffbb48',.43,.04,[x,1.27,z],[0,a,0],6.283,.65,.68,16);
   k.mat('sklo').q('#ffc05a',[x,1.27,z],[.16,.16,.07],[0,a,.785],0,.99);
   k.h('#ffab33',[[x,2.4,z],[x+.17*cos(a),1.96,z-.17*sin(a)],[x-.2*cos(a),1.66,z+.2*sin(a)],[x,1.27,z]],.02,.038,0,.94,6,4);
  }
  k.mat('kov').t('#ffb338',.5,.047,[0,2.49,0],[PI/2,0,0],6.283,.7,.74,12);
 },6);
 pridej('podpera',k=>{
  k.mat('zdivo').q('#716761',[0,2,0],[.68,2,.68]);
  for(const s of [-1,1])for(const j of [-1,1])k.mat('kamen').c('#918273',.23,.26,3.8,[s*.62,1.9,j*.62],0,0,0,8);
  for(const y of [.18,.52,3.32,3.66,4])k.q('#958477',[0,y,0],[y==4?1.32:.98,.15,y==4?1.32:.98]);
  for(const y of [.38,3.51])k.mat('kov').q('#b48b55',[0,y,0],[1,.04,1],0,1);
 },110);
 chram(pridej);
 pridej('hrana',k=>{
  k.mat('kamen');
  for(let i=0;i<4;i++){
   const x=(i-1.5)*1.5;
   k.q(i%2?'#948774':'#786d64',[x,-.11,0],[.746,.11,.053]);
   k.mat('kov').q('#b79554',[x,-.014,-.055],[.737,.015,.017],0,.8,.13);
   k.mat('kamen');
  }
 },480);
 pridej('ulomek',k=>k.mat('kamen').q('#ad9985',[0,0,0],[.82,.58,1],0,0,0,.54),260);
}
export function podzemi(S,fp,nb,sv,cx){
 const d=S.d;
 if(nb(93,31,14))d.kruhObru.dej(93,0,31);
 if(fp){
  if(nb(93,7,30)){d.chor.dej(93,0,3.36);d.rozeta.dej(93,-13.1,5.18,5.25)}
  for(const s of [-1,1]){
   for(const z of [15,23,31,39,47])if(nb(93+16*s,z,13))d.prapor.dej(93+16*s,-4,z,3.8,0,-s*PI/2);
   d.prapor.dej(93+6.8*s,-1,5.68,2.95);
  }
 }
 for(const s of [-1,1])for(let i=0;i<16;i++){
  const z=stred+s*(10.25+i*.5)+.008;
  for(let x=5;x<184;x+=6)if(nb(x,z,4)&&!S.pev(x,z))d.hrana.dej(x,0,z);
 }
 for(const k of S.opory)if(S.t[k]==6){
  const x=k%92*2+1,z=(k/92|0)*2+1;
  if(fp&&nb(x,z,19))d.drik.dej(x,0,z,1,0,0,0,x==75||x==111?1.42:1,1);
  if(nb(x,z,5))d.podpera.dej(x,0,z,1,0,0,0,fp?1:.56,1);
 }
 if(fp)for(let z=43;z>=3;z-=8)for(let x=9;x<184;x+=12){
  if(x==81||x==105||!nb(x,z,x==93?26:10))continue;
  if(x==93){
   d.klenba.dej(x,0,z,3,0,0,0,1.42,1);

   if(z==19||z==35)d.lustrVelky.dej(x,11.8,z,1.65,0,0,0,1.01,1.65);
   sv.dej(x,z,12,z==35?'#fda860':'#708bca',.33,15);
   continue;
  }
  d.klenba.dej(x,0,z);
  if(z==11)d.rozeta.dej(x,-7.2,7,3.2);
  if(z%16==3){d.lustrVelky.dej(x,0,z);sv.dej(x,z,9,'#ff9944',.52,7.8)}
  else sv.dej(x,z,8,'#67b0ec',.35,11);
 }
}
