// Krajina kolem nadzemních místností (hřbitov, zatopená ves): cesty mezi budovami, lampy podél nich, stromy, kříže a ploty.
// Barevné světlo na podlaze se počítá paprskem od nejbližší lampy přes tvar okna a jeho sklíčka. Pod zemí se nic z toho nekreslí.
import{T,U}from'./jadro.js';
const {abs,min,max,sin,hypot,PI,round}=Math,random=()=>Math.random(),TS=2,DX=46,DZ=44;// cesty leží na hranicích buněk kobky (kobka.js, BW a BH), stejné míry má mZeme v jadro.js
export const NADZEMI=[0,3];
const CO={0:['strom','nahrob','krizek','ker','strom','nahrob','ker'],3:['strom','plotek','bedna','strom','plotek']};
const NO=24;
export class Venku{
constructor(sc){const g=new T.PlaneGeometry(1,1).rotateX(-PI/2);this.iL=new T.InstancedBufferAttribute(new Float32Array(NO*4),4);g.setAttribute('iL',this.iL);
 this.m=new T.InstancedMesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:'attribute vec4 iL;varying vec4 L4;varying vec2 P;void main(){L4=iL;P=vec2(position.x*12.,position.z*10.+5.9);gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec4 L4;varying vec2 P;vec3 sk(float i){return i<.5?vec3(.16,.32,.62):i<1.5?vec3(.95,.58,.16):i<2.5?vec3(.78,.10,.12):i<3.5?vec3(.34,.20,.62):vec3(.18,.52,.24);}
 void main(){vec3 L=L4.xyz;float s=(.74-L.z)/(P.y-L.z),y=L.y*(1.-s),x=L.x+(P.x-L.x)*s,me=.012+.05*(1.-s)/s;
  float ob=.46-max(0.,y-1.55)*max(0.,y-1.55)*.62,v=smoothstep(ob+me,ob-me,abs(x))*smoothstep(.72-me,.72+me,y)*smoothstep(2.42+me,2.42-me,y);if(v<.004)discard;
  vec2 c=vec2((x+.46)/.23,(y-.745)/.23),i=floor(c),f=abs(fract(c)-.5);float ol=smoothstep(.44-me*2.,.49,max(f.x,f.y))*.9,pr=smoothstep(.03+me,.02,abs(abs(x)-.155));
  vec3 d=vec3(P.x,0.,P.y)-L;float r2=dot(d,d);gl_FragColor=vec4(sk(mod(i.x*2.+i.y*3.,5.))*v*(1.-ol)*(1.-pr)*(L.y/sqrt(r2))*L4.w/r2,0.);}`}),NO);
 this.m.frustumCulled=false;this.m.renderOrder=3;this.m.visible=false;sc.add(this.m);this.lampy=[];this.veci=[]}
// rozmístění po vygenerování patra
postav(S,P,MW,MH){this.lampy=[];this.veci=[];this.je=S.kb&&NADZEMI.includes(P);if(!this.je)return;const vol=(x,z,r=1)=>{const X=Math.floor(x/TS),Y=Math.floor(z/TS);for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(S.dl(X+a,Y+b))return false;return true};
 const L=(x,z)=>{if(vol(x,z)&&!this.lampy.some(l=>hypot(l.x-x,l.z-z)<11))this.lampy.push({x,z,h:3.7})};
 // lampy stojí po jedné straně cesty v pravidelných rozestupech
 for(let z=0;z<=MH*TS;z+=DZ)for(let x=9;x<MW*TS;x+=14)L(x,min(MH*TS-2,max(1.6,z-1.9)));
 for(let x=DX;x<MW*TS;x+=DX)for(let z=15;z<MH*TS;z+=16)L(x+1.7,z);
 const ce=(x,z)=>min(abs((x+DX/2)%DX-DX/2),abs((z+DZ/2)%DZ-DZ/2));
 for(let g=0;g<1400&&this.veci.length<230;g++){const x=random()*(MW*TS+22)-11,z=random()*(MH*TS+22)-11,n=CO[P][random()*CO[P].length|0],c=ce(x,z);if(c<2.6||!vol(x,z,n=='strom'?2:1)||this.lampy.some(l=>hypot(l.x-x,l.z-z)<2.4)||this.veci.some(v=>hypot(v.x-x,v.z-z)<(n=='strom'?4:2)))continue;this.veci.push({n,x,z,s:n=='strom'?.9+random()*.5:.85+random()*.3,a:n=='plotek'?0:random()*6.28})}}
// nejbližší lampa, která svítí do okna ve zdi se středem dlaždice X, Z
lampa(X,Z){let b=null,q=1e9;for(const l of this.lampy){const dx=l.x-X,dz=l.z-Z;if(dz>-1.6||dz<-13||abs(dx)>9)continue;const d=hypot(dx,dz);if(d<q){q=d;b=l}}return b}
// viditelnost okolí odkryté místnosti slábne do dálky
odkryj(S,x0,y0,x1,y1,MW,MH){if(!this.je)return;const D=8;for(let y=max(0,y0-D);y<=min(MH-1,y1+D);y++)for(let x=max(0,x0-D);x<=min(MW-1,x1+D);x++){const k=S.i(x,y);if(S.t[k])continue;const d=hypot(max(0,x0-x,x-x1),max(0,y0-y,y-y1));S.data[k*4+1]=max(S.data[k*4+1],255*max(0,1-d/D)|0)}}
kresli(S,naF,nb0,sv,spr,t,P){this.m.visible=false;if(!this.je)return;const vi=(x,z)=>{const X=x/TS,Y=z/TS,a=min(91,max(0,Math.floor(X))),b=min(65,max(0,Math.floor(Y))),k=S.i(a,b);return S.t[k]?0:S.data[k*4+1]/255*max(0,1-hypot(X-a>1||X<a?X-a:0,Y-b>1||Y<b?Y-b:0)/7)},la=S.d[P==3?'lucV':'lampa'];
 for(const l of this.lampy){if(!nb0(l.x,l.z,9))continue;const v=vi(l.x,l.z);if(v<.12)continue;const q=min(1,v*2.2)*(1+.05*sin(t*8+l.x)+.04*sin(t*13.7+l.z));la.dej(l.x,0,l.z,1.72);sv.dej(l.x,l.z,8.5,'#ff9a48',1.5*q,3.4);spr.dej(l.x,l.h,l.z+.05,2.6,0,14,'#ff9a4a',.5*q,1)}
 for(const o of this.veci)if(nb0(o.x,o.z,4)&&vi(o.x,o.z)>.1)S.d[o.n]?.dej(o.x,0,o.z,o.s,0,o.a);
 let n=0;for(const o of S.okna){if(n>=NO||!nb0(o.x,o.z,8)||!S.vid[S.i(o.x/TS|0,(o.z+2)/TS|0)])continue;const l=o.l;M.makeScale(12,1,10);M.setPosition(o.x,.03,o.z+5.9);this.m.setMatrixAt(n,M);this.iL.setXYZW(n++,l.x-o.x,l.h,l.z-o.z,150*(1+.05*sin(t*8+l.x)+.04*sin(t*13.7+l.z)))}
 this.m.count=n;this.m.visible=n>0;this.m.instanceMatrix.needsUpdate=this.iL.needsUpdate=true}}
const M=new T.Matrix4;
