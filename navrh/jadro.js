import{vyska}from'./podzemi.js';
// Vykreslovací jádro: skládání modelů, materiály se skutečným leskem, stínová mapa měsíce a hromadné kreslení.
// Barvy v kódu jsou zadané jako na obrazovce, světlo se počítá lineárně a zpátky je převede až post.js.
import * as T from './lib/three.module.min.js';
T.ColorManagement.enabled=false;export{T};
const V=(x,y,z)=>new T.Vector3(x,y,z),M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,HC=new T.Color,H={h:0,s:0,l:0};
// materiály: 0 kámen, 1 kost, 2 kov, 3 látka, 4 dřevo, 5 kůže, 6 rostlina, 7 sklo a led. Neurčený se pozná podle barvy a lesku.
const MATY={kamen:0,kost:1,kov:2,latka:3,drevo:4,kuze:5,rostl:6,sklo:7,zdivo:8,strecha:9,srst:10,hlina:11},cc=new Map;
const barva=(c,k,z,m,v)=>{const kl=c+'|'+(k||0)+'|'+(z||0)+'|'+m+'|'+v;let o=cc.get(kl);if(o)return o;HC.set(c).getHSL(H);let{h,s,l}=H;const hd=h*360;if(m==null)m=k>=.6?2:l>.66&&s<.75&&hd>25&&hd<62?1:s>.2&&l<.5&&hd>8&&hd<38?4:s>.25&&hd>75&&hd<175&&v!=0?6:v;
 // ponurá gotika: běžné povrchy ztratí sytost, svítící si barvu nechají
 if(!(z>.45)){s*=[.3,.42,hd>24&&hd<58?.62:.3,.6,.62,.62,.62,.6,.3,.3,.62,.62][m];l=m==1?.2+l*.52:m==2?.1+l*.6:m==0||m==8||m==9?.06+l*.62:l*.74+.02}else{s*=.92}HC.setHSL(h,Math.min(1,s),Math.min(1,l));o={r:Math.round(HC.r*255),g:Math.round(HC.g*255),b:Math.round(HC.b*255),k:Math.round(Math.min(1,k||0)*255),z:Math.round(Math.min(1,z||0)*255),m};cc.set(kl,o);return o};
const AM=[.022,.007,.002,.012,.006,.008,.02,.004,0,.01,.012,.006];
const hs=(x,y,z)=>{let n=x*374761393+y*668265263+z*2147483647|0;n=(n^n>>>13)*1274126177|0;return((n^n>>>16)>>>0)/4294967295},sum3=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);x-=X;y-=Y;z-=Z;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);const l=(a,b,t)=>a+(b-a)*t;return l(l(l(hs(X,Y,Z),hs(X+1,Y,Z),x),l(hs(X,Y+1,Z),hs(X+1,Y+1,Z),x),y),l(l(hs(X,Y,Z+1),hs(X+1,Y,Z+1),x),l(hs(X,Y+1,Z+1),hs(X+1,Y+1,Z+1),x),y),z)-.5};
// zkosený kvádr: velké plochy zůstanou rovné, hrany chytají světlo
const zkos=(x,y,z,t,tz)=>{const r=Math.min(.035,Math.min(x,y,z)*.32),f=[],b=[];for(const s of[-1,1])for(const u of[-1,1])for(const w of[-1,1]){const k=[s*x,u*y,w*z],i=[s*(x-r),u*(y-r),w*(z-r)],sc=p=>u>0?[p[0]*t,p[1],p[2]*tz]:p;b.push([sc([k[0],i[1],i[2]]),sc([i[0],k[1],i[2]]),sc([i[0],i[1],k[2]])])}
 const I=(s,u,w)=>(s>0?4:0)+(u>0?2:0)+(w>0?1:0),q=(a,b,c,d)=>f.push(a,b,c,a,c,d),S=[[-1,-1],[1,-1],[1,1],[-1,1]];
 for(const s of[-1,1]){const o=s>0?S:[...S].reverse();q(...o.map(([a,c])=>b[I(s,a,c)][0]));q(...[...o].reverse().map(([a,c])=>b[I(a,s,c)][1]));q(...o.map(([a,c])=>b[I(a,c,s)][2]))}
 for(const a of[-1,1])for(const c of[-1,1]){const hr=(A,B,n1,n2,ot)=>{const l=[b[A][n1],b[B][n1],b[B][n2],b[A][n2]];q(...(ot>0?l:l.reverse()))};hr(I(-1,a,c),I(1,a,c),1,2,a*c);hr(I(a,-1,c),I(a,1,c),2,0,a*c);hr(I(a,c,-1),I(a,c,1),0,1,a*c)}
 for(const s of[-1,1])for(const u of[-1,1])for(const w of[-1,1]){const p=b[I(s,u,w)];s*u*w>0?f.push(p[0],p[1],p[2]):f.push(p[0],p[2],p[1])}
 return new Float32Array(f.flat())};
export class Kus{ // skládá díl; k = lesk kovu, z = záře. mat() určí materiál dalších částí, dokud se nezmění
 constructor(o={}){this.s=[];this.mt=null;this.v=o.v??3;this.hu=o.hu??1}
 mat(m){this.mt=typeof m=='string'?MATY[m]:m;return this}
 add(g,c,p,r,s=1,k=0,z=0){p=p||[0,0,0];r=r||[0,0,0];if(typeof s=='number')s=[s,s,s];let P;if(g instanceof Float32Array)P=g;else{g=g.index?g.toNonIndexed():g;P=g.attributes.position.array}M.compose(V(...p),Q.setFromEuler(E.set(...r)),V(...s));const a=M.elements,n=P.length/3,O=new Float32Array(n*3);for(let i=0;i<n;i++){const x=P[i*3],y=P[i*3+1],q=P[i*3+2];O[i*3]=a[0]*x+a[4]*y+a[8]*q+a[12];O[i*3+1]=a[1]*x+a[5]*y+a[9]*q+a[13];O[i*3+2]=a[2]*x+a[6]*y+a[10]*q+a[14]}
  if(typeof c=='function')c=c.bod?'#9c7d63':c(p[0],p[1],p[2]);this.s.push([O,barva(c,k,z,this.mt,this.v),this.znak||0]);return this}
 b(c,p,s,r,k,z,d=7){const q=this.hu;return this.add(new T.SphereGeometry(1,Math.max(5,Math.round((d+3)*1.5*q)),Math.max(3,Math.round((d+1)*1.25*q))),c,p,r,s,k,z)}
 c(c,a,b,h,p,r,k,z,d=8){return this.add(new T.CylinderGeometry(a,b,h,d<=4&&Math.max(a,b)>.12?d:Math.max(7,Math.round(d*1.7*this.hu)),1),c,p,r,1,k,z)}
 q(c,p,s,r,k,z,t=1,tz=t){return this.add(zkos(s[0]??s,s[1]??s,s[2]??s,t,tz),c,p,r,1,k,z)} // hranol, t = zúžení nahoře
 t(c,R,r,p,rr,a=6.2832,k,z,d=10){return this.add(new T.TorusGeometry(R,r,Math.max(5,Math.round(7*this.hu)),Math.max(10,Math.round(d*1.5*this.hu)),a),c,p,rr,1,k,z)}
 e(c,b,h,p,r,s,k,z){const sh=new T.Shape;b.forEach((q,i)=>sh[i?'lineTo':'moveTo'](...q));sh.closePath();const w=Math.min(.014,h*.28);return this.add(new T.ExtrudeGeometry(sh,{depth:h-2*w,bevelEnabled:true,bevelThickness:w,bevelSize:w*.8,bevelOffset:-w*.8,bevelSegments:1}).translate(0,0,w),c,p,r,s,k,z)}
 h(c,pts,r0,r1,k,z,n=8,d=5){n=Math.round(n*(this.hu>.8?1.3:1));d=Math.max(6,Math.round(d*1.6*this.hu));const cu=new T.CatmullRomCurve3(pts.map(a=>V(...a))),f=cu.computeFrenetFrames(n),P=[],I=[];for(let i=0;i<=n;i++){const o=cu.getPointAt(i/n),R=r0+(r1-r0)*i/n;for(let j=0;j<=d;j++){const a=j/d*6.2832,x=f.normals[i],y=f.binormals[i];P.push(o.x+(x.x*Math.cos(a)+y.x*Math.sin(a))*R,o.y+(x.y*Math.cos(a)+y.y*Math.sin(a))*R,o.z+(x.z*Math.cos(a)+y.z*Math.sin(a))*R);if(i<n&&j<d){const q=i*(d+1)+j;I.push(q,q+1,q+d+1,q+1,q+d+2,q+d+1)}}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);return this.add(g,c,0,0,1,k,z)}
 // plynulé otáčené těleso z profilu [[r,y],…]: kápě, sukně, lebky
 o(c,pr,p,r,s,k,z,d=16,a0=0,a1=6.2832){return this.add(new T.LatheGeometry(new T.CatmullRomCurve3(pr.map(([x,y])=>V(x,y,0))).getPoints(Math.max(6,Math.round(pr.length*2.6*this.hu))).map(q=>new T.Vector2(Math.max(0,q.x),q.y)),Math.max(8,Math.round(d*this.hu)),a0,a1-a0),c,p,r,s,k,z)}
 // nepravidelný kámen nebo hrouda
 r(c,p,s,r,k,z,d=1,am=.34){const g=new T.IcosahedronGeometry(1,d),a=g.attributes.position.array,q=(p?p[0]*7.3+p[2]*3.1+p[1]*5.7:0)+this.s.length;for(let i=0;i<a.length;i+=3){const f=1+am*2*sum3(a[i]*1.3+q,a[i+1]*1.3,a[i+2]*1.3+q*.7);a[i]*=f;a[i+1]*=f;a[i+2]*=f}return this.add(a,c,p,r,s,k,z)}
 // chomáč listů: n lístků na místech, která vrací f()
 l(C,n,f,v=.09){for(let i=0;i<n;i++){const[x,y,z,s=1]=f(i),a=Math.random()*6.28,b=Math.random()*1.4-.3,w=v*s*(.7+Math.random()*.6);this.add(new Float32Array([-w*.55,0,0,0,0,w,w*.55,0,0,-w*.55,0,0,w*.55,0,0,0,-.2*w,-w]),C[i%C.length],[x,y,z],[b,a,Math.random()-.5])}return this}
 // plocha z funkce f(u,v), 0–1: látka, kápě, křídla
 pl(c,f,nu,nv,k,z){const P=[],b=[];nu=Math.max(2,Math.round(nu*this.hu));nv=Math.max(1,Math.round(nv*this.hu));for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)b.push(f(i/nu,j/nv));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=b[i*(nv+1)+j],q=b[i*(nv+1)+j+1],w=b[(i+1)*(nv+1)+j],e=b[(i+1)*(nv+1)+j+1];P.push(...a,...q,...e,...a,...e,...w)}return this.add(new Float32Array(P),c,0,0,1,k,z)}
 // hladký kvádr bez zkosení, na sebe navazující stěny
 kv(c,p,s,r,k,z){return this.add(new T.BoxGeometry(2*s[0],2*s[1],2*s[2]),c,p,r,1,k,z)}
 hotovo(){let n=0;for(const a of this.s)n+=a[0].length/3;const P=new Float32Array(n*3),pt=new Uint16Array(n),id=new Uint32Array(n),mp=new Map,X=[];let o=0;
  this.s.forEach(([a],j)=>{P.set(a,o*3);pt.fill(j,o,o+a.length/3);o+=a.length/3});let np=0;for(let i=0;i<n;i++){const x=Math.round(P[i*3]*500)+32768,y=Math.round(P[i*3+1]*500)+32768,z=Math.round(P[i*3+2]*500)+32768,k=(x*65536+y)*65536+z;let q=mp.get(k);if(q===undefined){mp.set(k,q=np++);X.push(P[i*3],P[i*3+1],P[i*3+2])}id[i]=q}
  // drobná nerovnost povrchu podle materiálu a velikosti části
  const am=this.s.map(([a,b])=>{let mi=[1e9,1e9,1e9],ma=[-1e9,-1e9,-1e9];for(let i=0;i<a.length;i++){const q=i%3;mi[q]=Math.min(mi[q],a[i]);ma[q]=Math.max(ma[q],a[i])}return Math.min(AM[b.m],.09*Math.min(ma[0]-mi[0],ma[1]-mi[1],ma[2]-mi[2]))}),pd=new Float32Array(np);for(let i=0;i<n;i++)pd[id[i]]=Math.max(pd[id[i]],am[pt[i]]);
  for(let i=0;i<np;i++){const a=pd[i],f=a>.015?3.1:9;if(a<.0008)continue;const x=X[i*3],y=X[i*3+1],z=X[i*3+2];X[i*3]+=sum3(x*f,y*f,z*f+7)*a*2;X[i*3+1]+=sum3(x*f+31,y*f,z*f)*a*1.6;X[i*3+2]+=sum3(x*f,y*f+17,z*f)*a*2}
  // normály: hladké přes tupé hrany, ostré přes hrany nad 48°
  const nt=n/3,F=new Float32Array(nt*3),poc=new Uint32Array(np+1);for(let t=0;t<nt;t++){const a=id[t*3]*3,b=id[t*3+1]*3,c=id[t*3+2]*3,ux=X[b]-X[a],uy=X[b+1]-X[a+1],uz=X[b+2]-X[a+2],vx=X[c]-X[a],vy=X[c+1]-X[a+1],vz=X[c+2]-X[a+2];F[t*3]=uy*vz-uz*vy;F[t*3+1]=uz*vx-ux*vz;F[t*3+2]=ux*vy-uy*vx;for(let j=0;j<3;j++)poc[id[t*3+j]+1]++}for(let i=0;i<np;i++)poc[i+1]+=poc[i];const sez=new Uint32Array(n),uk=poc.slice();for(let i=0;i<n;i++)sez[uk[id[i]]++]=i/3|0;
  const I=new Uint32Array(n),vm=new Map,oP=[],oN=[],oC=[],oA=[];let nv=0,ni=0;for(let t=0;t<nt;t++){const fx=F[t*3],fy=F[t*3+1],fz=F[t*3+2],l=Math.hypot(fx,fy,fz);if(l<1e-9)continue;for(let j=0;j<3;j++){const i=t*3+j,q=id[i];let x=0,y=0,z=0;for(let e=poc[q];e<poc[q+1];e++){const g=sez[e]*3,gl=Math.hypot(F[g],F[g+1],F[g+2]);if(gl>1e-9&&(F[g]*fx+F[g+1]*fy+F[g+2]*fz)>.67*l*gl){x+=F[g];y+=F[g+1];z+=F[g+2]}}const m=Math.hypot(x,y,z)||1;x=Math.round(x/m*126);y=Math.round(y/m*126);z=Math.round(z/m*126);const k=(q*4096+pt[i])*262144+((x+128>>2)*4096+(y+128>>2)*64+(z+128>>2));let w=vm.get(k);if(w===undefined){vm.set(k,w=nv++);const b=this.s[pt[i]][1];oP.push(X[q*3],X[q*3+1],X[q*3+2]);oN.push(x,y,z,0);oC.push(b.r,b.g,b.b,255);oA.push(b.k,b.z,b.m*16,this.s[pt[i]][2])}I[ni++]=w}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(oP),3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(oN),4,true));g.setAttribute('color',new T.BufferAttribute(new Uint8Array(oC),4,true));g.setAttribute('ae',new T.BufferAttribute(new Uint8Array(oA),4,true));g.setIndex(new T.BufferAttribute(nv<65536?new Uint16Array(I.subarray(0,ni)):I.slice(0,ni),1));this.s=null;return g}
}
// ---------- světlo a materiály ----------
// uSv = světelná mapa okolí kamery (viz Svetla), díky ní může svítit každá střela a každá svíčka
import {hmota,vzor} from './atlas.js';
// Osy textury od levého horního rohu. Zbytek hry může startovat během dekódování.
function obrazek(url){
 const t=new T.TextureLoader().load(url);t.flipY=false;t.anisotropy=4;return t;
}
export const U={uPrizemi:{value:0},uHmota:{value:obrazek(hmota)},uVzor:{value:obrazek(vzor)},uKey:{value:V(-.46,.48,-.77).normalize()},uKeyC:{value:new T.Color('#fff')},uAmb:{value:new T.Color('#334')},uInk:{value:new T.Color('#07071c')},uRimC:{value:new T.Color('#f43')},uSv:{value:null},uSvR:{value:new T.Vector4(0,0,1,1)},uDet:{value:null},uD:{value:null},uSt:{value:null},uStM:{value:new T.Matrix4},uStP:{value:1/2048},uPx:{value:1},uCas:{value:0},uMl:{value:new T.Vector4(0,0,0,0)},uHl:{value:null},uJam:{value:Array.from({length:8},()=>new T.Vector2)},uJamN:{value:0}};
export const LIT=`precision highp sampler2DShadow;uniform sampler2D uSv,uDet,uHmota,uVzor;
 vec3 povrch(vec2 p,vec2 roh){
  vec2 du=dFdx(p),dv=dFdy(p);
  return textureGrad(uHmota,roh+.004+.492*fract(p),du*.492,dv*.492).rgb;
 }
 vec3 motiv(vec2 p,vec2 roh){return texture2D(uVzor,roh+.003+.494*clamp(p,0.,1.)).rgb;}
 uniform float uPrizemi;uniform sampler2DArray uD,uHl;uniform vec2 uJam[8];uniform int uJamN;uniform sampler2DShadow uSt;
 // Otevřená jáma: podlaha a kresby na ní se v jejím obrysu nekreslí. Stejný obrys počítá hlina.js.
 bool vJame(vec2 p){for(int i=0;i<uJamN;i++){vec2 q=(p-uJam[i])/vec2(.92,1.4);q*=q;if(dot(q,q)<1.)return true;}return false;}uniform mat4 uStM;uniform vec4 uSvR,uMl;uniform vec3 uKey,uKeyC,uAmb,uInk,uRimC;uniform float uPx,uCas,uStP;
 // nad kolenem se světlo zploští, aby stěna těsně u několika lamp nevypálila do bíla
 vec3 sv(vec2 p){vec3 c=texture2D(uSv,(p-uSvR.xy)/uSvR.zw+.5).rgb;float m=max(c.r,max(c.g,c.b))-1.9;return m>0.?c*(1.9+m/(1.+m*.55))/(m+1.9):c;}
 vec3 li(vec3 c){return c*c*(c*.31+.69);}
 float sum(vec2 p){return fract(52.98*fract(dot(p,vec2(.0671,.00584))));}
 float stin(vec3 w,vec3 n){vec4 q=uStM*vec4(w+n*.05,1.);vec3 s=q.xyz*.5+.5;vec2 k=abs(q.xy);if(max(k.x,k.y)>.985||s.z>1.)return 1.;float a=sum(gl_FragCoord.xy)*6.283,r=uStP*1.7,o=0.;for(int i=0;i<5;i++){float b=a+float(i)*2.4,l=r*sqrt((float(i)+.5)/5.)*1.7;o+=texture(uSt,vec3(s.xy+vec2(cos(b),sin(b))*l,s.z-.0011));}return mix(o/5.,1.,smoothstep(.85,.985,max(k.x,k.y)));}
 // odraz od nerovného povrchu (GGX), met = kov, ro = hrubost
 vec3 brdf(vec3 al,float met,float ro,vec3 n,vec3 v,vec3 l,vec3 c){float nl=max(dot(n,l),0.);vec3 h=normalize(v+l);float nh=max(dot(n,h),0.),lh=max(dot(l,h),.05),a=ro*ro,d=nh*nh*(a*a-1.)+1.,D=a*a/(d*d);vec3 f0=mix(vec3(.04),al,met),F=f0+(1.-f0)*pow(1.-lh,5.);return(al*(1.-met)+min(D*.25/(lh*lh*(ro+.5)),24.)*F)*nl*c;}
 // Průsvity mezi mraky. Stejná souřadnice na dlažbě i na stěně podél paprsku.
 float mesic(vec3 w){
  vec2 p=w.xz-uKey.xz*w.y/uKey.y;
  vec2 q=vec2(dot(p,vec2(.83,-.55)),dot(p,vec2(.55,.83)));
  float a=texture2D(uDet,q*vec2(.036,.012)+uCas*vec2(.003,.001)).r;
  // Pruhy měsíčního světla ve stínu vysokých oken.
  float okno=smoothstep(.22,.62,abs(sin(q.x*.74+.17*sin(q.y*.81))));
  return .16+1.36*smoothstep(.33,.67,a)*mix(.53,1.,okno);
 }
 // světlo svíček a střel: směr se odhadne ze sklonu světelné mapy
 vec3 lampy(vec3 al,float met,float ro,vec3 w,vec3 n,vec3 v,float vy){vec2 p=w.xz+n.xz*.35;vec4 lm=texture2D(uSv,(p-uSvR.xy)/uSvR.zw+.5);vec3 a=sv(p);const vec3 k=vec3(.35,.5,.15);const float e=.9;vec2 g=vec2(dot(sv(p+vec2(e,0.))-sv(p-vec2(e,0.)),k),dot(sv(p+vec2(0.,e))-sv(p-vec2(0.,e)),k));float m=dot(lm.rgb,k)+1e-4;float dy=clamp(lm.a/m,.05,6.)-w.y;
 vec3 l=normalize(vec3(g.x/m*1.35,dy*vy+(dy<0.?-.045:.045),g.y/m*1.35));
 float utlum=1./(1.+.45*pow(max(0.,-dy),2.));{float x=max(max(a.r,a.g),a.b),y=x/(1.+x*.24);y/=pow(1.+pow(y/1.9,4.),.25);a*=y/max(x,1e-4);}vec3 c=(a*a*2.15+a*.42)*utlum;return brdf(al,met,ro,n,v,l,c*1.65)+al*(1.-met*.7)*c*.18;}
 vec3 okoli(vec3 al,float met,float ro,vec3 n,vec3 v){vec3 s=li(uAmb)*vec3(.69,.94,1.35),z=s*vec3(.5,.42,.4);vec3 a=mix(z,s,n.y*.5+.5);float f=1.-max(dot(n,v),0.);f=pow(f,4.)*(1.-ro*.75)*(1.-smoothstep(.82,1.,f)*.8);return a*(al*(1.-met)+mix(vec3(.04),al,met)*(1.1-ro)+f*.6);}
 vec3 dalka(vec3 o,vec3 w){if(uMl.a<=0.)return o;float d=distance(w,cameraPosition);float ml=texture2D(uDet,w.xz*.032+vec2(.005,-.003)*uCas).r;
 // Mlha sleduje podlahu i po schodech. Blízké cíle si podrží kontrast.
 float y=w.y-uPrizemi*sign(w.z-66.)*clamp((abs(w.z-66.)-10.)*.4,0.,3.2);
 float b=max(0.,d-2.);
 float f=1.-exp(-b*(.008+.044*smoothstep(.29,.7,ml)*exp(-max(0.,y)*1.12))-b*b*.00083);
 return mix(o,uMl.rgb*vec3(.64,.94,1.04),f*uMl.a);}`;
const Mv=`attribute vec4 ae;varying float vZnak;attribute vec4 iT;attribute vec4 color;varying vec3 vN,vW,vC,vP,vL;varying vec3 vA;varying vec4 vT;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(instanceMatrix)*normal.xyz;vZnak=ae.w*255.;vL=normal.xyz;vP=position;vW=w.xyz;vC=color.rgb;vA=vec3(ae.xy,ae.z*255./16.);vT=iT;gl_Position=projectionMatrix*viewMatrix*w;}`;
const ROZPAD=`float rh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float rn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+1.),f.x),f.y),f.z);}`;
const Mf=st=>LIT+(st?'':ROZPAD)+`varying float vZnak;varying vec3 vN,vW,vC,vP,vL,vA;varying vec4 vT;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);if(!gl_FrontFacing)n=-n;vec3 al=li(vC);${st?'if(vT.a<0.)al*=vT.rgb;':'float rz=9.;if(vT.a<0.){rz=rn(vP*7.)*.62+rn(vP*19.)*.38+vT.a*1.12+.06;if(rz<0.)discard;al*=smoothstep(.0,.3,rz);}'}int m=int(vA.z+.5);
 // jemný povrch z pole detailů: u postav drží na dílu, u staveb na světě
 vec3 ${st?'q=vW,g=abs(n)':'q=vP,g=abs(normalize(vL))'};float me=m==0?.62:m==4?.8:m==3?${st?'2.6':'6.2'}:m==1?1.5:m==10?${st?'2.2':'4.5'}:m==5?${st?'2.8':'5.2'}:m>7?.5:1.7;vec2 u=g.y>g.x&&g.y>g.z?q.xz:g.x>g.z?q.zy:q.xy;vec4 d=texture(uD,vec3(u*me,float(m)));vec2 dn=(d.xy-.5)*(m==0?2.6:m==3?1.1:m==1?1.5:m==2?.8:m==10?1.8:m>7?3.2:1.7);
 vec3 tx=normalize(abs(n.y)>.9?cross(n,vec3(0.,0.,1.)):cross(vec3(0.,1.,0.),n)),ty=cross(n,tx);n=normalize(n+tx*dn.x+ty*dn.y);
 al*=.42+1.16*d.z;float met=m==2?.86:0.,ro=clamp((m==2?.42:m==1?.62:m==3?.9:m==5?.64:m==10?.88:m==7?.16:m==4?.72:.78)+(d.w-.5)*.5,.12,1.);
 ${st?'float sp=smoothstep(1.1,.0,vW.y);al*=mix(1.,.55,sp*(.5+d.z*.5));al=mix(al,al*vec3(.62,.8,.5),smoothstep(.55,.8,texture2D(uDet,vW.xz*.09+vW.y*.05).r)*.55);if(m==0||m>7)ro=mix(ro,.38,smoothstep(.5,.75,texture2D(uDet,vW.zx*.06).r)*.7);':''}
 // Projekce na lokální souřadnice konkrétního dílu zůstává na kostře i při pohybu.
 int znak=int(vZnak+.5);
 vec3 sklo=vec3(0.);
 if(znak==1||(znak>=5&&znak<=7)){
  vec3 l=znak==5?vP/.91:znak==6?(vP+vec3(0.,.2,0.))/1.75:znak==7?(vP-vec3(0.,.6,.02))/.98:vP/1.04;
  vec3 kost=motiv(vec2(.5+l.x/.257,1.-l.y/.302),vec2(0.));
  al=mix(al,li(kost)*vec3(1.09,1.01,.92),smoothstep(.018,.085,l.z));ro=.65;
 }else if(znak==2){
  vec3 reli=motiv(vec2(.5+vP.x/1.03,.5-(vP.y-1.577)/1.84),vec2(.5,0.));
  al=li(reli)*1.3;
 }else if(znak==3){
  sklo=motiv(vec2(.5+vP.x*.49,.5-(vP.y-6.85)*.49),vec2(0.,.5));
 }else if(znak==4){
  al=li(motiv(vec2(.5+vP.x/1.22,(5.79-vP.y)/2.86),vec2(.5)))*1.6;
${st?'':` }else if(znak==9){// pleť: hladká, jen jemné skvrny, bez rýh kůže
  n=normalize(mix(normalize(vN),n,.16));al=li(vC)*(.74+.5*rn(vP*31.))*vec3(1.04,.97,.93);ro=.52;`}
 }else if(m==0||m==8){
  vec3 kamen=povrch(u*vec2(.34,-.34),vec2(0.));
  al*=mix(vec3(1.),kamen*kamen*3.1,m==8?.92:.62);
 }else if(m==2){
  vec3 kov=povrch(u*${st?'1.35':'3.8'},vec2(.5,0.));
  ${st?'al=al*(.43+kov*1.12)+li(kov)*.46;ro=clamp(ro+.18-.52*kov.g,.21,.76);':'al=al*(.62+kov*.72)+li(kov)*.13;ro=clamp(ro+.06-.3*kov.g,.24,.7);'}
 }else if(m==11){
  vec4 zr=texture(uHl,vec3(u/1.7*2.,0.)),zn=texture(uHl,vec3(u/1.7*2.,1.));
  al=zr.rgb*zr.rgb*.72*mix(.45,1.,zn.w);n=normalize(vN);n=normalize(n+(tx*(zn.x-.5)+ty*(zn.y-.5))*1.5);ro=1.;
 }else if(m==3){
  vec3 nit=povrch(u*${st?'1.5':'3.4'},vec2(0.,.5));
  al*=.54+nit.rrr*1.9;al+=li(nit)*.22*smoothstep(.04,.19,vC.r-vC.g);
 }
 // Vrstva sazí a rzi drží na povrchu při chůzi i otočení.
 if(vA.y<.01&&znak!=3&&m!=7&&m!=11){
  // jedno čtení textury na bod, druhé stálo na Legionu znatelný čas
  float duk=texture2D(uDet,u*vec2(1.12,.16)+d.xy*.04).r;
  float jama=smoothstep(.35,.68,duk*.64+(1.-d.z)*.36);
  if(m==2){
   float rez=smoothstep(.44,.8,jama)*smoothstep(.24,.57,d.w);
   met*=1.-rez*.88;ro=mix(ro,.84,rez);
   al=mix(al,al*vec3(.69,.24,.085)+vec3(.038,.009,.002),rez*.83);
  }
  ${st?`if(m==0||m==8||m==4||m==9){
   float struzky=duk;
   float umouneni=smoothstep(.36,.78,struzky*.58+jama*.42);
   al*=1.08-.42*umouneni;
   al*=mix(vec3(1.),vec3(.77,.71,.62),jama*.48);
   ro=mix(ro,.78,umouneni*.62);
  }`:`if(m==1||m==3||m==5||m==10){
   float srazenina=smoothstep(.37,.84,jama*.58+d.w*.42);
   al*=mix(vec3(1.04),vec3(.65,.46,.39),srazenina*.79);
   if(m==1)ro=mix(ro,.42,srazenina*.55);
  }`}
 }
 if(znak==8){
  vec2 uv=vP.xy;
  float noise=texture2D(uDet,uv*.87).r,drip=texture2D(uDet,uv*vec2(2.6,.29)).r;
  float blood=smoothstep(.48,.69,.52*drip+.48*noise+.08*sin(uv.y*8.+uv.x*13.));
  al*=mix(vec3(1.),vec3(.39,.058,.044),blood)*(.31+1.24*noise);
  ro=mix(.81,.29,blood);
 }
 float s=stin(vW,normalize(vN));vec3 o=okoli(al,met,ro,n,v)+brdf(al,met,ro,n,v,uKey,li(uKeyC)*vec3(.89,1.45,2.1)*s*mesic(vW))+lampy(al,met,ro,vW,n,v,${st?'.55':'.42'})*mix(1.,${st?'.45':'.8'},smoothstep(1.2,3.6,vW.y));
 // Studená obloha se zrcadlí v oceli, na látce zůstane jemný lem.
 vec3 od=reflect(-v,n);
 o+=met*(.035+al)*vec3(.27,.44,.69)*(.09+smoothstep(.15,.55,od.y)*.7+1.3*pow(max(0.,dot(od,uKey)),12.));
 float nv=1.-max(dot(n,v),0.),hr=1.-smoothstep(.8,.98,nv);if(m==11)nv=0.;${st?'':'o+=al*vec3(.14,.17,.22)+li(uRimC)*pow(nv,2.2)*hr*max(dot(n,normalize(vec3(.55,.6,-.78))),0.)*2.35*(1.-.8*smoothstep(.5,.95,n.y));if(m==5||m==3||m==10)o+=al*li(uKeyC)*pow(nv,3.)*hr*(m==10?1.1:.4)*s;'}
 o=mix(o,li(vC)*(1.6+vA.y*2.6),vA.y);if(vT.a>0.){vec3 t=li(vT.rgb);o=mix(o,t*(.3+.5*nv),vT.a*.45)+t*pow(nv,2.2)*vT.a*2.6;}${st?'':'if(rz<.2){float q=1.-rz/.2;o+=li(vT.rgb)*q*q*3.2+vec3(1.)*pow(q,6.)*2.5;}'}
 if(znak==3)o=li(sklo.bgr)*vec3(1.7,3.8,4.6)*(1.+.095*sin(uCas*1.72));
 if(znak==4)o+=al*vec3(.24,.18,.12);
 if(znak==2)o+=al*vec3(.025,.038,.052);gl_FragColor=vec4(dalka(o,vW),1.);}`;
// postavy zapisují do průhlednosti .5, závěr obrazu je podle toho ladí jinak než prostředí
export const mTvar=new T.ShaderMaterial({uniforms:U,vertexShader:Mv,fragmentShader:Mf(0),side:T.DoubleSide}),mPostava=new T.ShaderMaterial({uniforms:U,vertexShader:Mv,fragmentShader:Mf(0).replace('vec4(dalka(o,vW),1.)','vec4(dalka(o,vW),.5)'),side:T.DoubleSide}),mStavba=new T.ShaderMaterial({uniforms:U,vertexShader:Mv,fragmentShader:Mf(1),side:T.DoubleSide}),
// horní patro zdí: tak vysoko žádný stín nesahá, jeho počítání se vynechá
mVrch=new T.ShaderMaterial({uniforms:U,vertexShader:Mv,fragmentShader:Mf(1).replace('if(vA.y<.01&&znak!=3&&m!=7&&m!=11){','if(false){').replace('float s=stin(vW,normalize(vN));','float s=.85;').replace('lampy(al,met,ro,vW,','lampy(al,met,ro,vW*vec3(1.,.62,1.),'),side:T.DoubleSide}),
// strop: světlo lamp na něj dosáhne, měsíc ne
mStrop=new T.ShaderMaterial({uniforms:U,vertexShader:Mv,fragmentShader:Mf(1).replace('if(vA.y<.01&&znak!=3&&m!=7&&m!=11){','if(false){').replace('float s=stin(vW,normalize(vN));','float s=0.;').replace('lampy(al,met,ro,vW,','lampy(al,met,ro,vec3(vW.x,2.3,vW.z),'),side:T.DoubleSide}),
 mHloubka=new T.ShaderMaterial({vertexShader:'void main(){gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(1.);}',side:T.DoubleSide,colorWrite:false});
// Hlína: jeden průmět zrnité textury podle sklonu plochy, žádné další výpočty na bod. Barva vrcholu tónuje, ae = vlhkost, kámen, zastínění.
export const mHlina=new T.ShaderMaterial({uniforms:U,vertexShader:`attribute vec4 ae,iT,color;varying vec3 vN,vW,vC,vP,vL;varying vec4 vA;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(instanceMatrix)*normal;vL=normal;vP=position*length(instanceMatrix[0].xyz);vW=w.xyz;vC=color.rgb;vA=ae;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:LIT+`varying vec3 vN,vW,vC,vP,vL;varying vec4 vA;
 void main(){vec3 v=normalize(cameraPosition-vW),g=abs(vL),n=normalize(vN);if(!gl_FrontFacing)n=-n;
  vec2 q=g.y>g.x&&g.y>g.z?vP.xz:g.x>g.z?vP.zy:vP.xy;vec4 a=texture(uHl,vec3(q*2.,0.)),b=texture(uHl,vec3(q*2.,1.));
  vec3 tx=normalize(abs(n.y)>.9?cross(n,vec3(0.,0.,1.)):cross(vec3(0.,1.,0.),n)),ty=cross(n,tx);n=normalize(n+(tx*(b.x-.5)+ty*(b.y-.5))*mix(1.9,.5,vA.y));
  vec3 c=a.rgb*a.rgb,al=mix(c*li(vC)*4.7,li(vC)*(.38+dot(c,vec3(2.))),vA.y)*mix(1.12,.45,vA.x);float ro=mix(b.z,.42,vA.x*.5),ao=mix(b.w,1.,.12)*vA.z;
  vec3 o=okoli(al,0.,ro,n,v)*ao*1.15+brdf(al,0.,ro,n,v,uKey,li(uKeyC)*vec3(.89,1.4,2.05)*stin(vW,normalize(vN))*mesic(vW))*mix(ao,1.,.35)+lampy(al,0.,ro,vW,n,v,.55)*ao;
  gl_FragColor=vec4(dalka(o,vW),1.);}`,side:T.DoubleSide});
// ---------- stínová mapa měsíce ----------
export class Stiny{constructor(n=2048,dal){this.n=n;this.dal=dal;const d=new T.DepthTexture(n,n,T.UnsignedIntType);d.compareFunction=T.LessEqualCompare;d.magFilter=d.minFilter=T.LinearFilter;this.rt=new T.WebGLRenderTarget(n,n,{depthTexture:d,depthBuffer:true,minFilter:T.NearestFilter,magFilter:T.NearestFilter});this.cam=new T.OrthographicCamera(-1,1,1,-1,1,90);this.cam.layers.set(1);U.uSt.value=d;U.uStP.value=1/n}
 // cx,cz střed, r poloměr pokryté oblasti
 kresli(r,sc,cx,cz,R){const c=this.cam,k=U.uKey.value,px=2*R/this.n;cx=Math.round(cx/px)*px;cz=Math.round(cz/px)*px;c.left=c.bottom=-R;c.right=c.top=R;c.position.set(cx+k.x*45,k.y*45,cz+k.z*45);c.lookAt(cx,0,cz);c.updateMatrixWorld();c.updateProjectionMatrix();U.uStM.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);const t=r.getRenderTarget(),st=U.uSt.value;U.uSt.value=null;sc.overrideMaterial=mHloubka;r.setRenderTarget(this.rt);r.clear();r.render(sc,c);sc.overrideMaterial=null;this.dal?.(r,c);U.uSt.value=st;r.setRenderTarget(t)}}
// Země: jedna plocha pod kamerou, tvar patra čte z datové textury (r = druh dlaždice, b = téma). Povrchy jsou ve dvou polích textur.
export const mZeme=new T.ShaderMaterial({uniforms:{...U,uStred:{value:new T.Vector2},uPa:{value:null},uPn:{value:null},uMapa:{value:null},uMS:{value:new T.Vector2(1,1)},uDal:{value:new T.Color},uDal2:{value:new T.Color},uTox:{value:new T.Color},uTox2:{value:new T.Color},uTma:{value:0},uVen:{value:0}},vertexShader:`varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:LIT+`uniform sampler2DArray uPa,uPn;uniform sampler2D uMapa;uniform vec2 uMS,uStred;uniform vec3 uDal,uDal2,uTox,uTox2;uniform float uTma,uVen;varying vec3 vW;
 vec2 dl(vec2 t){if(t.x<0.||t.y<0.||t.x>=uMS.x||t.y>=uMS.y){if(uVen<.5)return vec2(0.);// za krajem mapy krajina pokračuje a ztrácí se v mlze
  vec2 c=clamp(t,vec2(0.),uMS-1.);vec4 e=texture2D(uMapa,(c+.5)/uMS);return vec2(0.,e.r<.002?e.g*max(0.,1.-distance(t,c)/7.):0.);}vec4 m=texture2D(uMapa,(t+.5)/uMS);return vec2(floor(m.r*255.+.5),m.g);}
 float pev(float a){return a<.5||a>5.5&&a<7.5?1.:0.;}
 float te(vec2 p){vec2 t=clamp(floor(p/2.),vec2(0.),uMS-1.);return floor(texture2D(uMapa,(t+.5)/uMS).b*4.25+.5);}
 vec3 mlha(vec2 p){float a=texture2D(uDet,p*.013+vec2(uCas*.005,-uCas*.003)).r*.6+texture2D(uDet,p*.037-vec2(uCas*.007,0.)).r*.4;return li(uDal)*.5+li(uDal2)*smoothstep(.42,.75,a)*.35;}
 // povrch s výškou: na hranici čtvrtí vyhraje vyšší kámen
 void pov(vec2 p,out vec4 a,out vec4 n){vec2 q=p/12.;float n1=texture2D(uDet,p*.05).r-.5,n2=texture2D(uDet,p*.05+.37).r-.5,n3=texture2D(uDet,p*.21).r-.5;vec2 w=vec2(n1,n2)*8.+n3*2.;float x=te(p+w),y=te(p+w*1.4);vec2 qd=dFdx(q),qe=dFdy(q);a=textureGrad(uPa,vec3(q,x),qd,qe);n=textureGrad(uPn,vec3(q,x),qd,qe);if(y!=x){vec4 b=textureGrad(uPa,vec3(q,y),qd,qe),m=textureGrad(uPn,vec3(q,y),qd,qe);float k=smoothstep(-.12,.12,b.a-a.a+n3*.3);a=mix(a,b,k);n=mix(n,m,k);}}
 // Kamenná rozeta s olověnými spárami, mosaznou intarzií a vyštípanými okraji
 float rozeta(vec2 p){
  float r=length(p),a=atan(p.y,p.x+.00001),b=mod(a+.2617994,.5235988)-.2617994;
  vec2 q=r*vec2(cos(b),abs(sin(b)));
  float kruh=min(abs(r-1.42),min(abs(r-5.48),abs(r-6.15)));
  float list=abs(length(vec2(q.x-3.17,q.y+1.27))-2.13);
  float oko=abs(length(q-vec2(4.84,0.))-.54);
  float kvet=abs(length(q-vec2(1.05,0.))-.25);
  float hrot=abs(abs(r-5.82)+abs(sin(a*24.))*.27-.25);
  return min(kruh,min(kvet,min(oko,min(list,hrot))));
 }
 void hl(){vec2 p=vW.xz,t=floor(p/2.),f=fract(p/2.)*2.;vec2 m=dl(t);bool ven=uVen>.5&&m.x<.5;if(!ven&&pev(m.x)>.5||m.y<.01){vec3 tm=mlha(p)*.6;
  // neobjevená budova má zvenku břidlicovou střechu
  if(uVen>.5&&m.x>.5&&m.x<6.5){vec2 q=vec2(p.x*1.3,p.y*1.9);float r=floor(q.y);q.x+=mod(r,2.)*.5+.2*fract(sin(r*7.3)*91.);float id=fract(sin(dot(vec2(floor(q.x),r),vec2(12.98,78.23)))*43758.5),l=smoothstep(.0,.16,fract(q.y))*smoothstep(0.,.07,abs(fract(q.x)-.5)*-1.+.5);vec3 al=vec3(.075,.082,.105)*(.45+.6*id)*(.25+.75*l);vec3 n=normalize(vec3((id-.5)*.3,1.,-.35));tm=okoli(al,0.,.8,n,normalize(cameraPosition-vW))+al*li(uKeyC)*vec3(.71,1.24,2.03)*mesic(vW)*.42+al*sv(p)*.5;}
  gl_FragColor=vec4(tm,1.);return;}
 vec3 v=normalize(cameraPosition-vW);vec4 s=vec4(dl(t+vec2(-1,0)).x,dl(t+vec2(1,0)).x,dl(t+vec2(0,-1)).x,dl(t+vec2(0,1)).x);vec4 r=vec4(f.x,2.-f.x,f.y,2.-f.y);
 float la=0.;if(m.x>7.5){vec2 kr=vec2(1.5);if(abs(s.x-8.)>.5)kr.x=min(kr.x,r.x);if(abs(s.y-8.)>.5)kr.x=min(kr.x,r.y);if(abs(s.z-8.)>.5)kr.y=min(kr.y,r.z);if(abs(s.w-8.)>.5)kr.y=min(kr.y,r.w);float e=1.5-length(1.5-kr),nz=(texture(uD,vec3(p*.42,0.)).w-.5)*.55+(texture2D(uDet,p*.21).r-.5)*.7;la=e+nz+.1;
  if(la>.22){float hv=abs(s.z-8.)>.5?f.y:abs(dl(t+vec2(0,-2)).x-8.)>.5?f.y+2.:9.,de8=clamp((hv-.25)/3.1,0.,1.);vec3 dn=vec3(.0012,.0016,.0024)+(li(uDal2)*.05+vec3(.0015,.003,.005))*smoothstep(.3,.85,texture2D(uDet,p*.03+uCas*.008).r*.6+texture2D(uDet,p*.09-uCas*.013).r*.4);if(hv<8.){vec2 q=vec2(p.x,(hv+nz)*1.1);vec4 z1=texture(uD,vec3(q*.55,0.)),z2=texture(uD,vec3(q*.5+.3,8.));vec3 nn=normalize(vec3((z1.x-.5)*2.6+(z2.x-.5)*1.2,.35,1.+(z1.y-.5)*1.5));vec3 ka=vec3(.13,.125,.12)*(.35+z1.z*1.3)*(.6+.7*z2.z);vec3 o=okoli(ka,0.,.9,nn,v)+brdf(ka,0.,.85,nn,v,uKey,li(uKeyC)*.7)+lampy(ka,0.,.8,vW,nn,v,.4);vec2 ci=vec2(p.x*.95,(hv+nz*.4)*1.5);ci.x+=mod(floor(ci.y),2.)*.5;vec2 cf=abs(fract(ci)-.5);float sp=smoothstep(.5,.42,cf.y)*smoothstep(.5,.46,cf.x),ci2=fract(sin(dot(floor(ci),vec2(12.98,78.23)))*43758.5);dn=mix((o*1.8+ka*.12)*(.25+.9*sp)*(.7+.6*ci2),dn,smoothstep(.04,.82,de8));}else dn=mix(vec3(.030,.028,.026)*(.6+nz),dn,smoothstep(.22,.62,la));gl_FragColor=vec4(dn*smoothstep(.22,.34,la)+dn*.35,1.);return;}}
 // Posun vzorku podle úhlu pohledu vytváří hloubku spár bez posunu značek útoků.
 vec4 a,nr;pov(p,a,nr);
 vec2 ods=v.xz*.066/max(.24,v.y);
 if(uMl.a>.5 && distance(cameraPosition,vW)<15.){
  vec2 q=p-ods*(1.-a.a);
  pov(q,a,nr);
 }
 vec3 al=a.rgb*a.rgb;float vys=a.a,ro=nr.z,ao=nr.w;vec2 nx=(nr.xy-.5)*2.;
 // zblízka dodá ostrost jemný detail, zdálky velké skvrny rozbijí opakování
 vec4 de=texture(uD,vec3(p*.9,0.));nx+=(de.xy-.5)*.9;al*=.7+.6*de.z;float mk=texture2D(uDet,p*.028).r*.6+texture2D(uDet,p*.071+.4).r*.4;al*=.34+.95*mk;
 vec2 dp=p-uStred;float rad=length(dp),kov=0.,sirka=clamp(fwidth(rad),.02,.16);
 if(rad<6.35){
  float vz=rozeta(dp)+.09*(de.z-.5),f=sirka;
  float linka=1.-smoothstep(.025,.025+f,abs(vz));
  float lem=1.-smoothstep(.08,.08+f,abs(vz));
  float dr=abs(fract(rad*1.35)-.5);
  float rez=min(dr,abs(sin(atan(dp.y,dp.x+.001)*12.))*rad*.11);
  vec3 kamen=vec3(.073,.09,.112)*(.37+de.z*1.1)*(.4+mk)*(.5+vys*.83);
  kamen*=.48+.52*smoothstep(0.,.04,rez);
  kamen=mix(kamen*.9,kamen*.16,lem);
  kov=linka*smoothstep(.14,.55,de.z)*mix(.24,1.,smoothstep(1.4,3.6,rad));
  al=mix(al,mix(kamen,vec3(.46,.29,.12),kov),1.-smoothstep(6.18,6.35,rad));
  nx*=.55;ro=mix(.56,.29,kov);
 }
 vec2 uvK=p*.184-ods*(1.-vys)*.19;
 vec3 dla=povrch(uvK,vec2(.5));
 float kamen=(1.-smoothstep(6.1,6.6,rad))*.43+smoothstep(6.1,6.6,rad)*(te(p)<.5?.92:.24);
 float ster=dot(dla,vec3(.27,.58,.15));
 al*=mix(vec3(1.),vec3(.21)+dla*dla*6.2,kamen);
 ao*=mix(1.,.51+.49*smoothstep(.07,.28,ster),kamen);
 nx+=kamen*vec2(ster-povrch(uvK+vec2(.002,0.),vec2(.5)).g,ster-povrch(uvK+vec2(0.,.002),vec2(.5)).g)*1.12;
 float vl=smoothstep(.44,.67,texture2D(uDet,p*.043+.7).r+.09*(de.z-.5))*(1.-smoothstep(.32,.93,vys));ro=mix(max(ro,.55),.3,vl*.6);al*=1.-vl*.35;nx*=.8*(1.-vl*.8);
 vec3 n=normalize(vec3(nx.x,1.,nx.y));
 // kde je povrch drobnější než obrazový bod, odlesk se rozptýlí místo třpytu
 ro=min(1.,ro+min(.4,length(fwidth(n))*1.1));float st=stin(vW,vec3(0.,1.,0.));
 if(m.x>2.5&&m.x<3.5){vec2 kr=vec2(1.4);if(abs(s.x-3.)>.5)kr.x=min(kr.x,r.x);if(abs(s.y-3.)>.5)kr.x=min(kr.x,r.y);if(abs(s.z-3.)>.5)kr.y=min(kr.y,r.z);if(abs(s.w-3.)>.5)kr.y=min(kr.y,r.w);float b=1.4-length(1.4-kr)+(mk-.5)*.9+(texture2D(uDet,p*.35).a-.5)*.4;if(b>.2){vec2 w1=texture2D(uDet,p*.11+vec2(uCas*.021,uCas*.013)).rg-.5,w2=texture2D(uDet,p*.27-vec2(uCas*.03,uCas*.022)).rg-.5;n=normalize(vec3((w1.x+w2.x)*.5,1.,(w1.y+w2.y)*.5));float hl=smoothstep(.2,1.1,b);al=mix(al*.35,li(uTox2)*.1,hl);ro=.09;vec3 o=okoli(al,0.,ro,n,v)*1.6+brdf(al,0.,ro,n,v,uKey,li(uKeyC)*1.7*st)+lampy(al,0.,ro,vW,n,v,.4)+li(uTox)*hl*smoothstep(.5,.8,texture2D(uDet,p*.15+uCas*.02).r)*.16;gl_FragColor=vec4(o,1.);return;}al*=mix(.3,1.,smoothstep(.2,-.5,b));ro=mix(.2,ro,smoothstep(.2,-.4,b));ao*=mix(.6,1.,smoothstep(.2,-.3,b));}
 if(m.x>3.5&&m.x<4.5){vec2 g=fract(p*1.5)-.5;float l=length(g);al=mix(al,vec3(.055,.055,.062),.85);ro=.42;ao*=smoothstep(.13,.2,l);al*=mix(.1,1.,smoothstep(.15,.2,l));if(l<.27&&l>.17)n=normalize(vec3(-g.x*2.,1.,-g.y*2.));}
 float d=9.;if(!ven){if(pev(s.x)>.5)d=min(d,r.x);if(pev(s.y)>.5)d=min(d,r.y);if(pev(s.z)>.5)d=min(d,r.z*.8);if(pev(s.w)>.5)d=min(d,r.w*1.1);}else{// venku: vyšlapaná cesta mezi budovami, míry má i venku.js
  vec2 ce=abs(mod(p+vec2(23.,22.),vec2(46.,44.))-vec2(23.,22.));float cx=min(ce.x,ce.y)+(mk-.5)*1.8+(de.z-.5)*.5,cs=smoothstep(1.9,1.2,cx);al=mix(al,vec3(.20,.165,.12)*(.35+de.z*.9),cs*.85);ro=mix(ro,.9,cs);}
 if(m.x>7.5){al*=mix(1.05,.35,smoothstep(-.35,.22,la));ao*=smoothstep(.3,.0,la);
  // vyštípaný světlý okraj propasti
  float ok=smoothstep(-.2,.02,la)*(1.-smoothstep(.12,.21,la));al=mix(al,vec3(.5,.48,.43)*(.5+de.z),ok*.9);ao=mix(ao,1.,ok);}
 ao*=mix(.32,1.,smoothstep(.0,1.25,d));if(d<1.)ro=mix(ro,.9,.5);
 float luna=mesic(vW);
 // Vydrolené spáry a popel u paty zdí. Rytiny a okraje jam zůstanou čitelné.
 float usady=(1.-smoothstep(.02,1.36,d))*(1.-smoothstep(.24,.72,de.z));
 al*=vec3(.76,.79,.84)*(.54+.83*de.z);
 al*=mix(vec3(1.),vec3(.69,.61,.53),usady*(1.-kov));
 ro=mix(ro,.93,usady*.68);
 vec3 o=okoli(al,0.,ro,n,v)*ao+brdf(al,0.,ro,n,v,uKey,li(uKeyC)*vec3(.71,1.24,2.03)*luna*st*(1.-uTma*.5)*mix(1.,ao,.6))+lampy(al,0.,ro,vW,n,v,.5)*mix(1.,ao,.7);
 float fres=pow(1.-clamp(dot(n,v),0.,1.),3.);
 vec3 lesk=sv(p-v.xz*min(5.,1.65/max(.2,v.y)));
 o+=vl*ao*(vec3(.06,.13,.22)*(.1+fres)*st*luna+lesk*lesk*(.09+.35*fres))*(.2+de.z);
 o+=kov*vec3(.058,.034,.012)*(.3+luna*st);
 // Světlo prosakující přes rytinu rozety.
 float pruh=sin(rad*2.15-uCas*.64+mk*3.);
 o+=kov*vec3(.026,.26,.31)*smoothstep(.2,.99,pruh)*smoothstep(1.75,4.8,rad);
 if(ven){vec2 g=p/2.-.5,i=floor(g),q=fract(g);float vi=mix(mix(dl(i).y,dl(i+vec2(1,0)).y,q.x),mix(dl(i+vec2(0,1)).y,dl(i+1.).y,q.x),q.y);o=mix(mlha(p)*.6,o,smoothstep(.02,.55,vi));}
 gl_FragColor=vec4(o,1.);}
 void main(){if(uJamN>0&&vJame(vW.xz))discard;hl();gl_FragColor.rgb=dalka(gl_FragColor.rgb,vW);}`});
// ---------- hromadné kreslení ----------
const W=new T.Vector3,X=new T.Vector3,B=new T.Vector3(0,1,0),K=new T.Color;
export class Dil{ // jeden druh dílu, libovolně mnoho kusů
 constructor(sc,g,n=40,o={}){this.rucni=!!o.mat;this.n=n;this.i=0;const it=this.it=new T.InstancedBufferAttribute(new Float32Array(n*4),4);it.setUsage(T.DynamicDrawUsage);g.setAttribute('iT',it);const q=new T.InstancedMesh(g,o.mat||(o.vrch?mVrch:o.strop?mStrop:o.hlina?mHlina:o.stavba?mStavba:o.post?mPostava:mTvar),n);q.frustumCulled=false;q.renderOrder=o.mat?8.5:o.ro||1;q.count=0;q.visible=false;q.instanceMatrix.setUsage(T.DynamicDrawUsage);if(!o.bezStinu&&!o.mat)q.layers.enable(1);sc.add(q);this.m=[q]}
 m4(m,r=0,g=0,b=0,a=0,z=m.elements[14]){if(this.i>=this.n)return;this.m[0].setMatrixAt(this.i,m);if(!this.rucni)this.m[0].instanceMatrix.array[this.i*16+13]+=vyska(z);this.it.setXYZW(this.i++,r,g,b,a)}
 dej(x,y,z,s=1,rx=0,ry=0,rz=0,sy=s,sz=s){M.compose(W.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),X.set(s,sy,sz));this.m4(M)}
 // stavba s násobkem barvy podle čtvrti
 dejB(x,y,z,s,ry,sy,c){M.compose(W.set(x,y,z),Q.setFromEuler(E.set(0,ry,0,'YXZ')),X.set(s,sy,s));this.m4(M,c[0],c[1],c[2],-1)}
 konec(){const v=this.i>0,q=this.m[0];q.count=this.i;q.visible=v;if(v){const a=q.instanceMatrix;a.clearUpdateRanges();a.addUpdateRange(0,this.i*16);a.needsUpdate=true;this.it.clearUpdateRanges();this.it.addUpdateRange(0,this.i*4);this.it.needsUpdate=true}this.i=0}}
// Neprůsvitnost se u nich sčítá nad jedničku, závěr obrazu podle toho pozná značky útoků a nechá jim barvu.
export class Plocha{ // jednobarevné efekty: záblesky, stopy, značky. Barvy převádí na světlo, f může tvar rozostřit
 constructor(sc,g,n,o={}){this.n=n;this.i=0;const m=this.mt=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:o.svit?T.AdditiveBlending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor,depthTest:!o.vzdy,uniforms:{uCas:U.uCas},vertexShader:`attribute vec4 iT;varying vec4 vT;varying vec2 vU;varying vec3 vP;varying float vN,vS_;void main(){vS_=fract(instanceMatrix[3].x*.37+instanceMatrix[3].z*.23)*40.;vT=iT;vT.rgb=iT.rgb*iT.rgb*(iT.rgb*.31+.69);vU=uv;vP=position;gl_Position=viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);vN=length(gl_Position.xyz);gl_Position=projectionMatrix*gl_Position;}`,fragmentShader:`uniform float uCas;varying vec4 vT;varying vec2 vU;varying vec3 vP;varying float vN,vS_;${o.h||''}void main(){${o.f||'gl_FragColor=vT;'}gl_FragColor.rgb*=${(o.jas||1.4).toFixed(2)};gl_FragColor.a*=smoothstep(.3,2.2,vN);}`});
  this.it=new T.InstancedBufferAttribute(new Float32Array(n*4),4);this.it.setUsage(T.DynamicDrawUsage);g.setAttribute('iT',this.it);this.m=new T.InstancedMesh(g,m,n);this.m.frustumCulled=false;this.m.renderOrder=o.ro||6;this.m.visible=false;sc.add(this.m)}
 dej(x,y,z,sx,sy,sz,rx,ry,rz,c,a=1){if(this.i>=this.n)return;M.compose(W.set(x,y+vyska(z),z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),X.set(sx,sy,sz));this.m.setMatrixAt(this.i,M);K.set(c);this.it.setXYZW(this.i++,K.r,K.g,K.b,a)}
 usek(ax,ay,az,bx,by,bz,r,c,a=1){if(this.i>=this.n)return;ay+=vyska(az);by+=vyska(bz);W.set(bx-ax,by-ay,bz-az);const l=W.length();if(l<.001)return;Q.setFromUnitVectors(B,W.divideScalar(l));M.compose(W.set((ax+bx)/2,(ay+by)/2,(az+bz)/2),Q,X.set(r,l,r));this.m.setMatrixAt(this.i,M);K.set(c);this.it.setXYZW(this.i++,K.r,K.g,K.b,a)}
 konec(){this.m.count=this.i;this.m.visible=this.i>0;if(this.i){this.m.instanceMatrix.needsUpdate=true;this.it.needsUpdate=true}this.i=0}}
// zásobník matic pro kosti
const PO=Array.from({length:16000},()=>new T.Matrix4);let pi=0;export const novySnimek=()=>pi=0,matice=()=>PO[pi++%16000];
export function kost(r,x,y,z,rx=0,ry=0,rz=0,s=1){const m=PO[pi++%16000];M.compose(W.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),X.set(s,s,s));return r?m.multiplyMatrices(r,M):m.copy(M)}
// Světelná mapa: malý obraz okolí kamery, do kterého se sčítají všechna světla snímku.
export class Svetla{constructor(n=760){this.n=n;this.i=0;this.rt=new T.WebGLRenderTarget(384,320,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});U.uSv.value=this.rt.texture;const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);this.p=new T.InstancedBufferAttribute(new Float32Array(n*4),4);this.c=new T.InstancedBufferAttribute(new Float32Array(n*3),3);this.p.setUsage(T.DynamicDrawUsage);this.c.setUsage(T.DynamicDrawUsage);g.setAttribute('iP',this.p);g.setAttribute('iC',this.c);this.m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uSvR:U.uSvR},transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:'attribute vec4 iP;attribute vec3 iC;uniform vec4 uSvR;varying vec2 u;varying vec4 c;void main(){u=position.xy;c=vec4(iC,dot(iC,vec3(.35,.5,.15))*iP.w);gl_Position=vec4((iP.xy+position.xy*iP.z-uSvR.xy)/uSvR.zw*2.,0.,1.);}',fragmentShader:'varying vec2 u;varying vec4 c;void main(){float d=dot(u,u);float a=max(0.,1.-d);gl_FragColor=c*a*a*(.3+.7*a)/(1.+d*1.5);}'}));this.m.frustumCulled=false;this.sc=new T.Scene;this.sc.add(this.m);this.cam=new T.Camera;this.k=new T.Color}
 stred(x,z,w,h){const a=w/384,b=h/320;U.uSvR.value.set(Math.round(x/a)*a,Math.round(z/b)*b,w,h)}
 dej(x,z,r,c,s=1,y=1.15){if(this.i>=this.n)return;const q=U.uSvR.value;if(Math.abs(x-q.x)>q.z/2+r||Math.abs(z-q.y)>q.w/2+r)return;this.k.set(c);this.p.setXYZW(this.i,x,z,r*1.12,y);this.c.setXYZ(this.i++,this.k.r*s,this.k.g*s,this.k.b*s)}
 konec(r){const g=this.m.geometry;g.instanceCount=this.i;this.p.needsUpdate=this.c.needsUpdate=true;this.i=0;const t=r.getRenderTarget(),q=U.uSv.value;U.uSv.value=null;r.setRenderTarget(this.rt);r.setClearColor(0,0);r.clear();r.render(this.sc,this.cam);r.setClearColor(0,1);r.setRenderTarget(t);U.uSv.value=q}}
const ctyr=()=>{const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);return g};
// Kresby z atlasu 4×4: na zemi (obtisky) nebo čelem ke kameře (spraje)
export class Kresby{constructor(sc,tex,n,o={}){this.n=n;this.i=0;const g=ctyr();this.a=['iP','iR','iT'].map(k=>{const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b});this.k=new T.Color;
  this.m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{...U,tA:{value:tex}},transparent:true,depthWrite:false,depthTest:!o.vzdy,side:T.DoubleSide,blending:o.svit?T.AdditiveBlending:T.NormalBlending,vertexShader:`attribute vec4 iP,iR,iT;varying vec2 vU,vR;varying vec4 vT;varying vec3 vW;varying float vS;void main(){float c=cos(iR.x),s=sin(iR.x);vec2 q=position.xy*vec2(iR.y,1.)*iP.w;q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);vR=vec2(c,s);vU=(vec2(mod(iR.z,4.),floor(iR.z/4.))+vec2(position.x*.494+.5,.5-position.y*.494))/4.;vU.y=1.-vU.y;vT=iT;vS=iR.w;${o.zem?'vW=vec3(iP.x+q.x,iP.y,iP.z-q.y);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);':'vW=iP.xyz;vec4 v=viewMatrix*vec4(iP.xyz,1.);v.xy+=q;gl_Position=projectionMatrix*v;'}}`,
   fragmentShader:LIT+`uniform sampler2D tA;varying vec2 vU,vR;varying vec4 vT;varying vec3 vW;varying float vS;void main(){${o.zem?'if(uJamN>0&&vJame(vW.xz))discard;':''}vec4 t=texture2D(tA,vU);if(t.a<.01)discard;t.a*=smoothstep(.5,3.4,distance(vW,cameraPosition));vec3 b=li(vT.rgb);${o.barva?'vec3 al=li(t.rgb)*b;vec2 h=vec2(dFdx(t.g),dFdy(t.g))*3.;vec3 v=normalize(cameraPosition-vW),n=normalize(vec3(-h.x,1.,h.y));float st=stin(vW,vec3(0.,1.,0.)),ro=t.r<.35&&t.r>t.g*1.9?.2:.8;vec3 c=okoli(al,0.,ro,n,v)+brdf(al,0.,ro,n,v,uKey,li(uKeyC)*1.9*st)+lampy(al,0.,ro,vW,n,v,.5);c=mix(c,al*2.2,vS);gl_FragColor=vec4(c,t.a*vT.a);':'float g=t.r;vec3 c=b*(.35+g*1.3);vec3 l=li(uAmb)*1.5+li(uKeyC)*.7+sv(vW.xz)*sv(vW.xz)*1.6;c=mix(c*l,b*(.5+g*g*3.4),min(1.,vS));gl_FragColor=vec4(c,t.a*vT.a);'}${o.svit?'':'if(uMl.a>0.){float f=1.-exp(-pow(distance(vW,cameraPosition)*.032,1.6));'+(o.zem?'gl_FragColor.a*=1.-f;':'gl_FragColor.rgb=mix(gl_FragColor.rgb,uMl.rgb,f*uMl.a);')+'}'}}`}));this.m.frustumCulled=false;this.m.renderOrder=o.ro||7;sc.add(this.m)}
 // s = svítivost 0..1, pom = poměr šířky k výšce
 dej(x,y,z,v,uh,bu,c,a=1,s=0,pom=1){if(this.i>=this.n||v<=0||a<=0)return;const i=this.i++;this.k.set(c);this.a[0].setXYZW(i,x,y+vyska(z),z,v);this.a[1].setXYZW(i,uh,pom,bu,s);this.a[2].setXYZW(i,this.k.r,this.k.g,this.k.b,a)}
 konec(){this.m.geometry.instanceCount=this.i;this.m.visible=this.i>0;if(this.i)for(const b of this.a){b.clearUpdateRanges();b.addUpdateRange(0,this.i*4);b.needsUpdate=true}this.i=0}}
