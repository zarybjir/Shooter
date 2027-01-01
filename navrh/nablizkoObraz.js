// Obraz zbraní nablízko: tenká stopa ostří, otřes po dopadu palice, letící seky z duší a krev z otevřených ran. Pravidla jsou v nablizko.js, pohyb v nablizkoPohyb.js.
// Stopa je plocha natažená mezi kořenem a hrotem čepele, jak je ruka skutečně vedla. Svítí jen úzká hrana u hrotu, zbytek je náznak rozmazání, nic neosvětluje.
import{T,U}from'./jadro.js';import{vyska}from'./podzemi.js';import{D}from'./castice.js';import{HROT}from'./nablizkoModely.js';
const{sin,cos,atan2,hypot,min,max,PI,random:R,exp}=Math,K=new T.Color,V=new T.Vector3,uh=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;
const ZIV=.13,MAXV=2*420;// jak dlouho stopa žije (s), na kolik dílků se rozdělí pohyb mezi snímky
export function nablizkoObraz(C,sc){
const P=new Float32Array(MAXV*3),A=new Float32Array(MAXV*4),B=new Float32Array(MAXV*3),g=new T.BufferGeometry,I=[];
g.setAttribute('position',new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage));g.setAttribute('aU',new T.BufferAttribute(A,4).setUsage(T.DynamicDrawUsage));g.setAttribute('aC',new T.BufferAttribute(B,3).setUsage(T.DynamicDrawUsage));g.setIndex(new T.BufferAttribute(new Uint16Array(MAXV*3),1).setUsage(T.DynamicDrawUsage));
const me=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uAmb:U.uAmb,uKeyC:U.uKeyC},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor,
 vertexShader:'attribute vec4 aU;attribute vec3 aC;varying vec4 u;varying vec3 c;void main(){u=aU;c=aC*aC;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
 // u.x = napříč čepelí (1 hrot), u.y = stáří 0 až 1, u.z = síla
 fragmentShader:'varying vec4 u;varying vec3 c;uniform vec3 uAmb,uKeyC;void main(){float z=1.-u.y,w=mix(.038,.006,u.y),h=smoothstep(1.-w*2.2,1.-w,u.x)*smoothstep(1.,1.-w*.35,u.x),t=u.x*u.x*u.x;float a=(h*(1.*z*z+.08*z)+t*t*.34*z*z)*u.z;if(a<.004)discard;vec3 o=mix(c,vec3(1.),.3*h)*(.75+uKeyC*.35);gl_FragColor=vec4(o*a*1.35,min(.5,a*.55));}'}));
me.frustumCulled=false;me.renderOrder=7.1;me.visible=false;sc.add(me);
// stopy: seznam vzorků [kořen x,y,z, hrot x,y,z, stáří, síla]; každá zbraň (i každý nový úder) má vlastní
let st=[],vl=[],cas=0;const bod=(m,b)=>{V.set(b[0],b[1],b[2]).applyMatrix4(m);return[V.x,V.y-vyska(V.z)*0,V.z]};
const sila=m=>{/* stopa jen kolem dopadu, ne při nápřahu a dojezdu */const t=m.T,a=m.t;return a<t.od*.45?0:a<t.od+t.ak?1:max(0,1-(a-t.od-t.ak)/.05)};
function vzorek(kl,kdo,m,body,s,c){let q=st.find(q=>q.kl==kl&&q.kdo==kdo);if(!q){st.push(q={kl,kdo,c,l:[]});if(st.length>8)st.shift()}const a=bod(m,body[0]),b=bod(m,body[1]),h=C.G.h,x=h.x,z=h.z,pr=q.l.at(-1),uhl=p=>atan2(p[0]-x,p[2]-z);
 // mezi snímky se stopa vede po oblouku kolem hrdiny, ne po tětivě
 if(pr&&pr.s>0){const A0=pr.a.map((v,i)=>v+(i==0?x-pr.x:i==2?z-pr.z:0)),B0=pr.b.map((v,i)=>v+(i==0?x-pr.x:i==2?z-pr.z:0)),pol=(p,r,u)=>{const a1=uhl(p),d=uh(uhl(r)-a1),r1=hypot(p[0]-x,p[2]-z),r2=hypot(r[0]-x,r[2]-z),aa=a1+d*u,rr=r1+(r2-r1)*u;return[x+sin(aa)*rr,p[1]+(r[1]-p[1])*u,z+cos(aa)*rr]};
  const KUS=Math.max(2,Math.min(26,Math.ceil(Math.abs(uh(uhl(b)-uhl(B0)))/.09)));for(let i=1;i<KUS;i++){const u=i/KUS;q.l.push({a:pol(A0,a,u),b:pol(B0,b,u),t:pr.t*(1-u),s:pr.s+(s-pr.s)*u,x,z})}}
 q.l.push({a,b,t:0,s,x,z});if(q.l.length>120)q.l.splice(0,q.l.length-120)}
function stopa(h,zb,zb2,dt){if(C.sim||!zb)return;const m=h.mel,w=C.zb(),c=w.s.bar;if(h.vir_){vzorek('v',h.vir_,zb,HROT.srpy,.8,c);if(zb2)vzorek('w',h.vir_,zb2,HROT.srpy,.8,c);return}if(!m||m.f=='nap')return;const s=sila(m)*(m.T.tez?1:.85)*(m.plny?1.15:1);if(s<=0)return;const b=HROT[m.id];if(!b)return;
 const le=m.id=='srpy'&&(m.T.zr||m.T.obe),pr=m.id!='srpy'||!m.T.zr;if(pr)vzorek('p',m.n,zb,b,s,c);if(le&&zb2)vzorek('l',m.n,zb2,b,s,c)}
function plocha(dt){let n=0,ni=0;const J=g.index.array;for(const q of st){for(const v of q.l)v.t+=dt;q.l=q.l.filter(v=>v.t<ZIV);if(q.l.length<2)continue;K.set(q.c);const n0=n;for(const v of q.l){if(n+2>MAXV)break;const o=[v.a,v.b];for(let i=0;i<2;i++){P.set(o[i],n*3);A[n*4]=i;A[n*4+1]=v.t/ZIV;A[n*4+2]=v.s;A[n*4+3]=0;B[n*3]=K.r;B[n*3+1]=K.g;B[n*3+2]=K.b;n++}}
  for(let i=n0;i+3<n;i+=2){J[ni++]=i;J[ni++]=i+1;J[ni++]=i+2;J[ni++]=i+1;J[ni++]=i+3;J[ni++]=i+2}}
 st=st.filter(q=>q.l.length);me.visible=ni>0;if(!ni)return;g.setDrawRange(0,ni);for(const k of['position','aU','aC'])g.attributes[k].needsUpdate=true;g.index.needsUpdate=true}
// ---------- dopady ----------
const N=x=>C.ef.N(x),p=(...a)=>C.ef.p(...a);
const prach=(x,z,r,n,v,al=.3)=>{for(let i=N(n);i--;){const a=i*2.4+R(),q=v*(.6+R()*.7);p(D.kour,x+sin(a)*r*.25,.16,z+cos(a)*r*.25,sin(a)*q,.3+R()*.5,cos(a)*q,.5+R()*.5,.14+r*.03,.45+r*.16,i%3?'#a59b8a':'#857c6e',al,0,3,.12,0,0,(R()-.5)*2)}};
function kameni(x,z,r,n){const c=C.S.S.P==4?'#c9c4b8':'#6f6a62';for(let i=N(n);i--;){const a=R()*6.283,l=R()*r*.5,v=1.5+R()*3.2;p(D.ulomek,x+sin(a)*l,.15,z+cos(a)*l,sin(a)*v,3.5+R()*5,cos(a)*v,.5+R()*.45,.035+R()*.075,.03,i%3?c:'#4a443c',1,22,.6,0,0,0,(R()-.5)*16)}}
const E={
// tlaková vlna palice: vzduch se ohne, po zemi jde prach a vyskočí kamení; žádný svítící kruh
dopad(x,z,r,c,plny){const t=.26+r*.045;vl.push({x,z,r,t:0,m:t,c:min(1,.45+c*.55)*(plny?1.2:1)});if(vl.length>12)vl.shift();prach(x,z,r,9+r*5+c*8,r*3.4);kameni(x,z,r,6+c*16);if(!C.fp||hypot(x-C.G.h.x,z-C.G.h.z)>1.6)p(D.kour,x,.3,z,0,.9,0,.7,r*.25,r*.55,'#8f877a',.3,0,1,.2,0,0,1);if(c>.5)C.skvrna?.(x,z,.55+r*.18,'#0c0808')},
// začátek seku: prach od výkroku
uder(h,m){if(m.l>.8)for(let i=N(3);i--;)p(D.kour,h.x,.12,h.z,-sin(m.sa)*2+(R()-.5),.3,-cos(m.sa)*2+(R()-.5),.4,.12,.45,'#8f877a',.2,0,2.6,.1,0,0,1);if(m.T.tez&&m.id!='palc'){const d=m.w.s.dos*.7;C.ef.ch.dej(1,h.x+sin(m.a)*d,1,h.z+cos(m.a)*d,.9,m.plny?1.1:.55)}},
// sek bez těla (duch, návrat čepele): jen tenký oblouk
svih(x,z,a,dos,al,c,q=1){const kl='s'+cas+R(),l=[];for(let i=0;i<=16;i++){const u=i/16,b=a+q*(-1.05+2.1*u);l.push({a:[x+sin(b)*dos*.5,1.1+vyska(z),z+cos(b)*dos*.5],b:[x+sin(b)*dos,1.1+vyska(z),z+cos(b)*dos],t:ZIV*.55*(1-u),s:al,x,z})}st.push({kl,c,l});if(st.length>10)st.shift()},
carka(x,z,x2,z2,c){C.fx({k:'sek_',x,z,x2,z2,y:1.1,t:.13,m:.13,c,w:.07})},
krev(e,n=1){const c=C.S.S.krev||'#7a1014',y=(e.mala?.55:1.15)*(e.s||1);for(let i=N(n);i--;)p(D.kapka,e.x+(R()-.5)*e.r,y,e.z+(R()-.5)*e.r,(R()-.5)*(n>3?5:1.6),n>3?2+R()*3:.6,(R()-.5)*(n>3?5:1.6),.55,.035,.03,c,1,16,.4,0,0,.02);if(R()<.3)C.skvrna(e.x+(R()-.5)*.5,e.z+(R()-.5)*.5,.14+.02*(e.krv||0))},
// letící sek z duší a z proměněného meče: úzký srpek vzduchu s ostrou hranou
rez(b,sv){const a=atan2(b.vx,b.vz),p_=1-b.t/b.m,al=(b.r>.9?.9:.6)*min(1,b.t/b.m*2.2)*(b.du?.7:1),c=b.s?.bar||'#dfe6ee',l=[],kl=b,x=b.x-sin(a)*b.r*.9,z=b.z-cos(a)*b.r*.9,y=b.y-.1+vyska(b.z);for(let i=0;i<=12;i++){const u=i/12*2-1,q=a+u*1.05,r=b.r*1.15,k=.34*(1-u*u);l.push({a:[x+sin(q)*(r-k),y,z+cos(q)*(r-k)],b:[x+sin(q)*r,y,z+cos(q)*r],t:ZIV*(.15+.75*u*u),s:al,x,z})}const i=st.findIndex(q=>q.kl==kl);if(i>=0)st[i].l=l;else{st.push({kl,c,l});if(st.length>10)st.shift()}return true},
stopa,
// každý snímek: stárnutí stop a vlny vzduchu
kresli(dt,sv){cas+=dt;plocha(dt);for(const q of vl){q.t+=dt;const u=min(1,q.t/q.m),r=.35+(q.r-.35)*(1-(1-u)**2.3),a=(1-u)**1.5*q.c;if(a<.01)continue;C.ef.vz.dej(q.x,.04,q.z,r,'#d9ddd4',a*.42);C.ef.ch.dej(1,q.x,.3,q.z,r/.72,a*1.15,0,.92)}vl=vl.filter(q=>q.t<q.m)}};
return E}
