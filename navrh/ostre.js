// Ostré tvary výstřelů: plamen u ústí, letící stopa, záblesk zásahu, kouř z hlavně, duše a stlačený vzduch.
// Všechno jde jedním kreslicím příkazem. Tvar má skutečnou hranu (krytí 0 až 1), ne rozmazaný kruh, proto je čitelný i na světlé dlažbě.
import{T,U,LIT}from'./jadro.js';import{vyska}from'./podzemi.js';
const{min,max,random:R}=Math,K=new T.Color;
// od 20 výš jde o plochu natočenou ke kameře kolem bodu A, směr k B jí dá jen otočení; ostatní se táhnou od A k B
export const O={jazyk:0,vejir:1,stopa:2,dym:3,duse:4,vzduch:5,rez:6,jiskra:7,paprsek:8,svetlo:9,ohen:10,hvezda:20,zasah:21,roj:22,puk:23,kriz:24};
const VS=`attribute vec4 iA,iB,iC,iD;varying vec3 q;varying vec4 c,d;varying vec2 e;varying vec3 vW;
void main(){vec3 a=(viewMatrix*vec4(iA.xyz,1.)).xyz,b=(viewMatrix*vec4(iB.xyz,1.)).xyz,s=b-a,m;c=vec4(iC.rgb*iC.rgb*(iC.rgb*.31+.69),iC.a);d=iD;float L=length(s);vW=mix(iA.xyz,iB.xyz,position.y*.5+.5);
 if(iD.x<19.5){s/=max(L,1e-4);float y=position.y*.5+.5,w=mix(iA.w,iB.w,y);m=mix(a,b,y);vec3 o=cross(s,normalize(m));o/=max(length(o),1e-4);m+=o*position.x*w;q=vec3(position.x*w,y,w);}
 else{vec2 o=s.xy;float l=length(o);o=l>1e-4?o/l:vec2(0.,1.);m=a+vec3(o*position.y-vec2(o.y,-o.x)*-position.x,0.)*iA.w;q=vec3(position.xy,1.);L=iA.w;}
 e=vec2(L,max(iA.w,iB.w));c.a*=smoothstep(.3,1.5,-m.z);gl_Position=projectionMatrix*vec4(m,1.);}`;
const FS=LIT+`varying vec3 q;varying vec4 c,d;varying vec2 e;varying vec3 vW;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float hr(float x){return clamp(x/max(fwidth(x),1e-4)+.5,0.,1.);}
// žár plamene: tenký lem v barvě zbraně, teplé tělo, bílé jádro
vec3 zar(float t){vec3 o=mix(vec3(.95,.42,.16),c.rgb*.9,.3)*1.1;o=mix(o,vec3(1.,.7,.36)*2.7,smoothstep(.06,.3,t));return mix(o,vec3(1.,.91,.73)*4.2,smoothstep(.3,.62,t));}
void main(){float ty=d.x,p=d.y,s=d.z*37.,k=d.w,x=q.x/max(q.z,1e-4),y=q.y,A=0.;vec3 o=vec3(0.);
 if(ty<.5){// jazyk plamene: u hlavně úzký, špička roztřepená, odzadu se odtrhává
  float z=n(vec2(x*2.2+s,y*4.-p*5.)),W=(.22+1.9*y*(1.-y)*(1.3-y*.55))*(.62+.76*z);W*=1.-p*.45;W*=1.-smoothstep(.68,1.,y+.19*(z-.5));float D=min(W-abs(x),(y-p*p*.9+.3*(z-.5)*p)*3.);A=hr(D)*smoothstep(-.02,.16,D)*(1.-smoothstep(.18,1.,p))*(1.-smoothstep(.78,1.,y));float t=clamp(D*1.15+.25*(1.-y)-p*.2,0.,1.);o=zar(t);}
 else if(ty<1.5){// vějíř: paprsky nestejné délky z jednoho bodu
  float u=x*k,i=floor(u+s),f=fract(u+s)-.5,l=mix(h(vec2(i,s)),n(vec2(u*1.7+s,3.)),.5),L=(.42+.62*l)*(1.-.45*x*x)*(1.-.35*p),z=n(vec2(u*2.+s,y*7.-p*6.)),W=.56*(1.-y/L)+.1*(z-.5);float D=min(W-abs(f)*mix(.12,1.,smoothstep(.0,.55,y)),(1.-abs(x))*1.5);D=min(D,(y-p*.75+.25*(z-.5))*2.5);A=hr(D)*smoothstep(-.015,.15,D)*(1.-smoothstep(.19,1.,p))*(1.-smoothstep(.74,1.,y));o=zar(clamp(D*1.6+.34*(1.-y)-p*.3,0.,1.));}
 else if(ty<2.5){// stopa střely: ostrá hlava, konec mizí
  float W=mix(.1,1.,y*y)*(1.-smoothstep(1.-.16/max(1.,e.x/e.y*.18),1.,y)),D=W-abs(x);float f=y*y*y*(.75+.5*n(vec2(y*e.x*3.+s,s)));A=hr(D)*clamp(f*1.3,0.,1.);o=mix(c.rgb*1.5,mix(c.rgb,vec3(1.,.97,.9),.86)*5.,smoothstep(.12,.5,D/max(W,.02)*y));}
 else if(ty<3.5){// kouř: tenká zvlněná stuha, osvětlují ji lampy; p krytí u A, k krytí u B
  float z=n(vec2(x*1.4+s,y*2.+s)),a=(1.-x*x);a*=a*(.45+.9*z);A=a*mix(p,k,y)*c.a;o=c.rgb*(li(uAmb)*2.4+li(uKeyC)*.7+sv(vW.xz)*1.3);gl_FragColor=vec4(o*A,A*.999);return;}
 else if(ty<4.5){// duše: dva prameny, které se kroutí a trhají směrem k ocasu
  float v=sin(y*9.-uCas*16.+s)*.34*(1.-y),z=n(vec2(x*2.4+s,y*5.-uCas*9.)),z2=n(vec2(x*5.-s,y*11.-uCas*14.)),W=mix(.04,.95,pow(y,.9))*(.5+.75*z),D=W-abs(x-v);float r=y*1.6-(1.-z*.6-z2*.5)*.75-p*1.3;A=hr(min(D,r*.7));float j=smoothstep(.3,.9,D/max(W,.05)),f=.25+.75*smoothstep(.35,.7,z2);A*=mix(.38,.9,j*f)*(1.-p*p);o=c.rgb*mix(.16,.75,z2)+mix(c.rgb,vec3(1.),.5)*pow(j*f,2.)*y*1.7;}
 else if(ty<5.5){// vzduch: pár tenkých bělavých vláken, mezi nimi nic
  float u=x*2.6+s,f=fract(u)-.5,l=h(vec2(floor(u),s)),a=smoothstep(.16,.03,abs(f+.14*sin(y*7.+l*9.)))*smoothstep(l*.5,l*.5+.25,y)*smoothstep(1.,.75,y+l*.15)*(1.-abs(x));A=a*.55*(1.-p);o=mix(c.rgb,vec3(1.),.75)*1.25;}
 else if(ty<6.5){// řez: srpek se zašpičatělými konci
  float W=pow(max(0.,sin(3.14159*y)),.75)*(1.-p),D=W-abs(x);A=hr(D);o=mix(c.rgb*1.6,vec3(1.,.98,.94)*5.,smoothstep(.25,.7,D/max(W,.02)));}
 else if(ty<7.5){/* jiskra */float W=mix(.15,1.,y),D=W-abs(x);A=hr(D)*y;o=mix(c.rgb,vec3(1.),.5)*4.5*(1.-p*p);}
 else if(ty<8.5){// průstřel: bílé jádro s roztřepeným lemem, dohasíná do vláken
  float z=n(vec2(x*2.+s,y*e.x*.9-uCas*9.)),z2=n(vec2(x*5.+s,y*e.x*2.3)),W=pow(1.-p,.8)*(.55+.5*z),D=W-abs(x);D=min(D,(z2-p*1.05+.12)*1.5);A=hr(min(D,min(y*e.x/e.y,(1.-y)*e.x/e.y)*.8+.02));o=mix(c.rgb*1.5,vec3(1.,.97,.92)*6.,smoothstep(.16,.42,D*(1.1-p*.7)));}
 else if(ty<9.5){// Lucerna: jantarové jádro se zahřívá, okraje zůstávají průhledné.
  float teplo=clamp(k,0.,1.),r=max(0.,1.-x*x),okraj=r*r;
  float t=p>.5?0.:uCas;
  float vzduch=n(vec2(x*2.+s,y*e.x*.67-t*.32));
  float prach=smoothstep(.86,.99,n(vec2(x*14.+t*.33,y*e.x*9.-t*.48)));
  float jas=c.a*okraj*smoothstep(0.,.09,y)*(1.-smoothstep(.78,1.,y));
  float stred=okraj*okraj*(.18+.48*teplo)*smoothstep(.12,.72,y);
  o=c.rgb*(.32+.29*vzduch+.68*prach)+mix(vec3(1.,.79,.42),vec3(1.,.94,.76),teplo)*stred;
  gl_FragColor=vec4(o*jas,.055*jas);return;}
 else if(ty<10.5){// proud ohně: valící se jazyky, u zbraně bílé, dál oranžové, na konci dohasínají do kouře
  float t0=uCas*7.,a=n(vec2(x*1.5+s,y*2.3-t0)),b=n(vec2(x*3.4-s,y*5.2-t0*1.7)),m=a*.62+b*.38,W=mix(.45,1.,smoothstep(0.,.5,y))*smoothstep(1.02,.7,y+.25*(m-.5))*(.5+.85*m),D=W-abs(x+.3*(a-.5)*y);D=min(D,(y-.1*m)*3.);float f=clamp(D*1.25+.5*(m-.45)+.42-p*.95,0.,1.);A=smoothstep(.02,.2,D)*smoothstep(.0,.16,f)*(1.-smoothstep(.72,1.,p));o=mix(c.rgb*.5,mix(c.rgb,vec3(1.,.62,.24),.5)*2.1,smoothstep(.1,.42,f));o=mix(o,vec3(1.,.9,.66)*5.,smoothstep(.5,.85,f));A*=mix(.8,.95,f);}
 else if(ty<20.5){// hvězdice u ústí: nestejné hroty, nejdelší dopředu
  float r=length(q.xy),an=atan(x,q.y),D=.17*(1.-p)-r,t=0.;for(int i=0;i<7;i++){if(float(i)>=k)break;float a0=(float(i)+.34*(h(vec2(float(i),s))-.5))/k*6.2832,l=(.4+.45*h(vec2(float(i)+7.,s)))*(.72+.5*cos(a0))*(i==0?1.25:1.),w=.13+.12*h(vec2(float(i)+3.,s)),u=abs(mod(an-a0+3.14159,6.2832)-3.14159);D=max(D,(l*pow(max(0.,1.-u/(w*3.2)),2.6)-r)*.8);}
  A=hr(D)*smoothstep(-.01,.095,D)*(1.-smoothstep(.04,.96,p))*(1.-smoothstep(.65,1.,r));o=zar(clamp(D*3.2+.5-r*.85-p*.3,0.,1.));}
 else if(ty<21.5){// záblesk zásahu: hroty se sevřou podél směru rány
  float r=length(q.xy),an=atan(x,q.y),D=.15*(1.-p)-r;for(int i=0;i<9;i++){if(float(i)>=k)break;float g=h(vec2(float(i),s)),a0=(g-.5)*2.1+(mod(float(i),3.)<.5?3.14159:0.),l=(.35+.65*h(vec2(float(i)+7.,s)))*(abs(a0)>2.?.6:1.),u=abs(mod(an-a0+3.14159,6.2832)-3.14159);D=max(D,(l*pow(max(0.,1.-u/.34),3.4)-r)*.8);}
  D=min(D,(r-p*p*.5)*2.);A=hr(D);o=mix(mix(c.rgb,vec3(1.,.85,.6),.35)*2.2,vec3(1.,.97,.9)*6.,smoothstep(.0,.16,D));}
 else if(ty>23.5){// krátká čtyřcípá jiskra: dva úzké paprsky přes sebe, delší po směru rány
  vec2 v=abs(q.xy);float l=1.-p*.5,D=max(.15*pow(max(0.,1.-v.y/l),1.6)-v.x,.13*pow(max(0.,1.-v.x/(l*.66)),1.6)-v.y);D=max(D,.17*(1.-p)-length(q.xy));A=hr(D*2.);o=mix(mix(c.rgb,vec3(1.,.85,.6),.3)*2.4,vec3(1.,.97,.9)*6.,smoothstep(.0,.07,D));}
 else if(ty>22.5){// prasknutí výbuchu: krátké nestejné hroty do všech stran a žhavý střed
  float r=length(q.xy),an=atan(x,q.y),D=.34*(1.-p)*(.8+.5*n(vec2(an*2.+s,s)))-r;for(int i=0;i<11;i++){if(float(i)>=k)break;float a0=(float(i)+.7*(h(vec2(float(i),s))-.5))/k*6.2832,l=.34+.64*h(vec2(float(i)+7.,s)),u=abs(mod(an-a0+3.14159,6.2832)-3.14159);D=max(D,(l*pow(max(0.,1.-u/.42),2.4)-r)*.8);}
  D=min(D,(r-p*p*p*.6)*2.);A=hr(D);o=mix(mix(c.rgb,vec3(1.,.8,.5),.4)*2.,vec3(1.,.95,.86)*6.,smoothstep(.0,.17,D-p*.06));}
 else{// roj: shluk drobných těl, každé letí po svém
  float D=-1.;for(int i=0;i<9;i++){float g=h(vec2(float(i),s)),t=uCas*(9.+g*7.)+g*40.;vec2 b=vec2(sin(t),cos(t*1.37+g*6.))*(.2+.65*g);vec2 u=q.xy-b;D=max(D,.085-length(u*vec2(1.5,.85)));}A=hr(D);o=mix(c.rgb*.55,vec3(.02,.018,.012),smoothstep(.0,.022,D));}
 A*=c.a;if(A<.004)discard;gl_FragColor=vec4(min(o,vec3(12.))*A,min(1.,A));}`;
export class Ostre{constructor(sc,n=900){this.n=n;this.i=0;const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);
  this.a=['iA','iB','iC','iD'].map(k=>{const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b});
  this.m=new T.Mesh(g,new T.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor}));this.m.frustumCulled=false;this.m.renderOrder=7.55;this.m.visible=false;sc.add(this.m);this.z=[]}
 // druh, bod A a šířka tam, bod B a šířka tam, barva, krytí, stáří 0 až 1, semínko 0 až 1, parametr tvaru
 dej(ty,ax,ay,az,wa,bx,by,bz,wb,c,a=1,p=0,s=0,k=0){if(this.i>=this.n)return;const i=this.i++,[A,B,C_,E]=this.a;K.set(c);A.setXYZW(i,ax,ay+vyska(az),az,wa);B.setXYZW(i,bx,by+vyska(bz),bz,wb);C_.setXYZW(i,K.r,K.g,K.b,a);E.setXYZW(i,ty,p,s,k)}
 // tvar, který sám dožije za m vteřin; v = posun za vteřinu ve směru od A k B, zp = zpoždění
 pust(ty,ax,ay,az,wa,bx,by,bz,wb,c,m,o={}){if(this.z.length>260)this.z.shift();this.z.push({ty,ax,ay,az,wa,bx,by,bz,wb,c,m,t:-(o.zp||0),a:o.a??1,k:o.k||0,s:R(),v:o.v||0,x:o.x})}
 // snímky se počítají po svém: tvar je vidět aspoň jeden snímek, i když je kratší než mezera mezi nimi
 krok(dt,na){const z=this.z;if(!z.length)return;let j=0;for(const q of z){if(q.t>=0&&(!na||na(q.ax,q.az,3))){const u=q.t/q.m,v=q.v*q.t;if(q.ty==3){const a=q.a*(1-u)**1.5,g=1+u*2;this.dej(3,q.ax,q.ay+u*.2,q.az,q.wa*g,q.bx,q.by+u*.2,q.bz,q.wb*g,q.c,1,a,q.s,a)}else this.dej(q.ty,q.ax+(q.bx-q.ax)*v,q.ay+(q.by-q.ay)*v,q.az+(q.bz-q.az)*v,q.wa,q.bx+(q.bx-q.ax)*v,q.by+(q.by-q.ay)*v,q.bz+(q.bz-q.az)*v,q.wb,q.c,q.a,u,q.s,q.k)}q.t+=q.t<0?min(dt,-q.t+1e-4):dt;if(q.t<q.m)z[j++]=q}z.length=j}
 vymaz(){this.z.length=0}
 konec(){this.m.geometry.instanceCount=this.i;this.m.visible=this.i>0;if(this.i)for(const b of this.a){b.clearUpdateRanges();b.addUpdateRange(0,this.i*4);b.needsUpdate=true}this.i=0}}
