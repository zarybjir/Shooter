// Vlastnosti kusů farnosti: příliv v zatopené vsi, sůl v dole, odpich bronzu v huti. Pravidla i kreslení.
import{T,U,mZeme,Plocha}from'./jadro.js';import{Z}from'./efekty.js';import{mira,sin,cos,min,max,R,hypot,PI,D,floor}from'./pomoc.js';import{ruch}from'./zvuk.js';
const PLAVE=new Set(['plavec','rybar','potap','netopyr','lebka','duch','vdova','bvdo']),LETI=new Set(['netopyr','lebka','duch','vdova','bvdo','solna']);
export const PRILIV={cyklus:27,varuje:2.6,drzi:8.5};
export function zivly(C){const sc=C.sc;
// hladina: jedna plocha pod kamerou, tvar podle dlaždic; stoupá z louží až po kolena
const hl=new T.Mesh(new T.PlaneGeometry(120,120).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uCas:U.uCas,uDet:U.uDet,uMapa:mZeme.uniforms.uMapa,uMS:mZeme.uniforms.uMS,uSv:U.uSv,uSvR:U.uSvR,uV:{value:0},uObd:{value:new T.Vector4(-999,-999,999,999)},uMl:U.uMl,uKey:U.uKey,uKeyC:U.uKeyC,uKeyT:U.uKeyT,uAmb:U.uAmb},vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
fragmentShader:`uniform float uCas,uV;uniform sampler2D uDet,uMapa,uSv;uniform vec2 uMS;uniform vec4 uSvR,uMl,uObd;uniform vec3 uKey,uKeyC,uKeyT,uAmb;varying vec3 w;
 float dl(vec2 t){if(t.x<0.||t.y<0.||t.x>=uMS.x||t.y>=uMS.y)return 0.;vec4 m=texture2D(uMapa,(t+.5)/uMS);float k=floor(m.r*255.+.5);return m.g<.01||k<.5||k>5.5?0.:1.;}
 vec3 li(vec3 c){return c*c*(c*.31+.69);}
 void main(){vec2 p=w.xz;if(p.x<uObd.x||p.y<uObd.y||p.x>uObd.z||p.y>uObd.w||dl(floor(p/2.))<.5)discard;
  // tvar louží je pevný, příliv jen zvedá mez; k okraji voda mělčí a u břehu se láme tenká vlnka
  float dno=texture2D(uDet,p*.021+.2).r*.62+texture2D(uDet,p*.06+.6).r*.28+texture2D(uDet,p*.2).a*.1,mz=.62-uV*1.08+.006*sin(uCas*.8+p.x*.4),hlo=dno-mz;if(hlo<0.)discard;float m=smoothstep(0.,.035,hlo),hl=smoothstep(.02,.3,hlo);
  vec2 a=texture2D(uDet,p*.06+vec2(uCas*.012,uCas*.008)).rg-.5,b=texture2D(uDet,p*.17-vec2(uCas*.02,-uCas*.017)).rg-.5,c=texture2D(uDet,p*.41+vec2(-uCas*.03,uCas*.022)).rg-.5;vec2 g=a*.5+b*.42+c*.2;
  vec3 v=normalize(cameraPosition-w),n=normalize(vec3(g.x*.5,1.,g.y*.5));float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);
  vec3 l=texture2D(uSv,(p-uSvR.xy)/uSvR.zw+.5).rgb,od=texture2D(uSv,(p-v.xz*min(6.,2.4/max(.2,v.y))+g*4.-uSvR.xy)/uSvR.zw+.5).rgb,mes=li(uKeyC)*uKeyT;
  float kau=pow(max(0.,1.-abs(a.x-b.y)*6.),4.);
  vec3 o=vec3(.016,.045,.05)*(li(uAmb)*5.+mes*.28+l*l*1.5)*(.7+1.1*hl)+vec3(.05,.12,.11)*kau*(.12+l*.5)*(1.-hl*.6);
  vec2 dr=texture2D(uDet,p*.47+uCas*vec2(.035,-.02)).ar-.5;o+=mes*pow(max(dot(normalize(vec3(g.x*.45+dr.x*.75,1.,g.y*.45+dr.y*.75)),normalize(v+uKey)),0.),260.)*.5*smoothstep(.5,.72,texture2D(uDet,p*.05-uCas*.006).g)+od*od*(.03+f*1.4)+(li(uAmb)*1.3+mes*.06)*(f+.07*smoothstep(-.1,.35,g.x+g.y));
  float pen=smoothstep(.03,.012,abs(hlo-.02))*smoothstep(.42,.62,texture2D(uDet,p*.31+uCas*.012).r);o+=vec3(.16,.2,.19)*pen*(.35+l);
  float al=m*(.3+.42*hl+.12*uV)+pen*.25+f*.4;gl_FragColor=vec4(o,min(.93,al));
  if(uMl.a>0.){float q=1.-exp(-pow(distance(w,cameraPosition)*.032,1.6));gl_FragColor.rgb=mix(gl_FragColor.rgb,uMl.rgb,q);}}`}));
hl.frustumCulled=false;hl.renderOrder=3.6;hl.visible=false;sc.add(hl);
// roztavený bronz: žhavý proud s tmavou kůrou na okrajích, teče podél rýhy
const br=new Plocha(sc,new T.PlaneGeometry(1,1).rotateX(-PI/2),6,{ro:3.2,jas:1.5,h:'float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}',f:'vec2 q=vec2(vU.x*3.,vU.y*vT.r*14.);float y=q.y+uCas*2.4,a=n(vec2(q.x*1.6,y*.9))*.6+n(vec2(q.x*4.,y*2.6+a_))*.4;float o=abs(vU.x-.5)*2.+(a-.5)*.5,e=smoothstep(1.,.86,o),k=smoothstep(.95,.35,o);vec3 c=mix(vec3(.09,.03,.02),vec3(.95,.2,.02),smoothstep(.3,.75,k*(.45+a)));c=mix(c,vec3(1.35,.68,.2),smoothstep(.72,1.15,k*(.35+a)));gl_FragColor=vec4(c,e*vT.a);'.replace('a_','uCas*.4')});
const sila=()=>mira('lop',C.G.vi);
// rozbitý krystal: střepy zraní okolí a zůstane po nich sůl, kterou mrtví neradi překračují
function krystal(o){const G=C.G,v=o.typ=='krystalV'?1:0,r=v?2.7:1.9;(G.sul||(G.sul=[])).push({x:o.x,z:o.z,r,t:v?16:11});if(G.sul.length>14)G.sul.shift();ruch('krystal');C.ef?.kresba?.(Z.mraz,o.x,o.z,r*1.25,v?16:11,'#ffd8d0',.9);C.jiskry(o.x,1,o.z,18,'#ffe4de',14);
 for(const e of[...G.foes])if(!e.dead&&!(e.sn>0)&&hypot(e.x-o.x,e.z-o.z)<r+1+e.r)C.zran(e,(v?9:6)*sila(),Math.atan2(e.x-o.x,e.z-o.z),7,{past:1})}
// odpich: rýhou přes místnost po předzvěsti proteče bronz
function odpich(){const G=C.G,h=G.h,o=C.obdel(),sv=R()<.5,n=1+(G.vi>13);for(let i=0;i<n;i++){const q=(i?(R()<.5?-1:1)*(4+R()*3):(R()-.5)*3),x=sv?h.x+q:o.x0,z=sv?o.z0:h.z+q,l=sv?o.z1-o.z0:o.x1-o.x0,a=sv?0:PI/2,p={x,z,a,l,w:1.7,t:2.3,m:2.3,nab:0,bronz:1};G.pruhy.push(p);(G.tav_||(G.tav_=[])).push({p,x,z,a,l,t:2.3+3.4,te:0})}ruch('nabitoS');ruch('retez')}
function krok(dw){const G=C.G,S=C.S,P=S.P,h=G.h,boj=G.boj&&!G.boj.kon;
 if(P==3){const T0=PRILIV,p=G.pril||(G.pril={t:T0.cyklus*.45,v:0});if(boj||p.v>.02){p.t+=dw;const f=p.t%T0.cyklus,z=T0.cyklus-T0.drzi;if(f>z-T0.varuje&&!p.va){p.va=1;ruch('voda');C.ui.vzal('The water is rising')}if(f<z-T0.varuje)p.va=0;const c=S.plan?.sucho?-.16:boj&&f>z?1:f>z-T0.varuje&&boj?.22:0;p.v+=(c-p.v)*min(1,dw*(c>p.v?1.1:.8))}G.voda=p.v;
  if(p.v>.6){h.oh=0;for(const o of G.zle)o.t-=dw*4;for(const o of G.ohne)o.t-=dw*3;for(const e of G.foes)if(e.oh>0)e.oh=max(0,e.oh-dw*6);if(R()<dw*8)C.ef.bublina?.(h.x+(R()-.5)*16,h.z+(R()-.5)*11)}
  for(const e of G.foes)e.brod=p.v>.6&&!PLAVE.has(e.k)&&!e.boss?.68:1;h.brod=p.v>.6?.84:1}
 else{G.voda=0;h.brod=G.m?.utop||G.hlad>.5?.84:1;if(P!=4)for(const e of G.foes)e.brod=1}
 if(G.sul?.length||P==4){const l=G.sul||[];for(const s of l)s.t-=dw;if(l.length)G.sul=l.filter(s=>s.t>0);for(const e of G.foes){e.brod=1;if(e.dead||e.sn>0||LETI.has(e.k)||e.boss)continue;const s=l.find(s=>hypot(e.x-s.x,e.z-s.z)<s.r);if(s){e.brod=.42;if(!(e.sulT>G.t)){e.sulT=G.t+.5;C.zran(e,.9*sila(),0,0,{past:1,tik:1})}}}}
 if(P==5){if(boj&&G.mb?.typ!='boss'||boj&&G.rez!='kobka'&&!G.boss){G.odT=(G.odT??9)-dw;if(G.odT<=0){G.odT=max(9,17-G.vi*.25)+R()*4;odpich()}}}
 if(G.tav_?.length){for(const v of G.tav_){v.t-=dw;if(!v.te&&v.p.ho){v.te=1;ruch('plamen');v.t=3.4}if(v.te&&boj){for(const e of G.foes)if(!e.dead&&!(e.sn>0)&&!['topic','odlitek','lebka','netopyr'].includes(e.k)&&vRyze(v,e,v.sw||.8)){e.oh=min(8,(e.oh||0)+dw*14);e.ohS=max(e.ohS||1,sila());e.oht=1.4}if(!v.hr&&vRyze(v,h,.72)&&h.sk<=0)C.rana(h.x-h.vx,h.z-h.vz,3)}}G.tav_=G.tav_.filter(v=>v.t>0&&(boj||v.te))}}
const vRyze=(v,e,w)=>{const dx=e.x-v.x,dz=e.z-v.z,u=dx*sin(v.a)+dz*cos(v.a);return u>0&&u<v.l&&Math.abs(dx*cos(v.a)-dz*sin(v.a))<w};
function kresli(cx,cz,sv,X,zare,na){const G=C.G,S=C.S,t=C.cas0,ut=G.m?.utop?G.m:null,vo=ut?.72:min(1,max(G.voda||0,G.hlad||0)),v=S.P==3||ut||G.hlad>0?(S.plan?.03:.14)+.86*vo:0;
 // hladina je v zatopené vsi, v síni, kterou vzala voda (jen v ní), a všude, kde ji zvedne G.hlad
 hl.visible=v>0;if(hl.visible){hl.position.set(cx,.035+.62*vo,cz);const u=hl.material.uniforms;u.uV.value=v;if(ut&&S.P!=3)u.uObd.value.set(ut.x0*2,ut.y0*2,ut.x1*2+2,ut.y1*2+2);else u.uObd.value.set(-999,-999,999,999)}
 for(const s of G.sul||[])if(na(s.x,s.z,3)){const q=min(1,s.t);X.disk.dej(s.x,.03,s.z,s.r,1,s.r,0,0,0,'#ffd8d0',.16*q);X.kruh.dej(s.x,.04,s.z,s.r,1,s.r,0,0,0,'#fff0ea',.5*q)}
 for(const r of G.tav_||[]){if(!r.te)continue;const q=min(1,r.t*1.2),n=min(1,((r.hr?6.5:3.4)-r.t)*3);br.dej(r.x+sin(r.a)*r.l/2,.05,r.z+cos(r.a)*r.l/2,(v_=>v_?v_*2.1:1.7)(r.sw)*(.4+.6*n),1,r.l,0,r.a,0,'#ffffff',q);for(let u=1;u<r.l;u+=2.6){const x=r.x+sin(r.a)*u,z=r.z+cos(r.a)*u;if(na(x,z,2)&&!S.pev(x,z)){sv.dej(x,z,4.6,'#ff7a20',1.15*q);if(R()<.02)C.ef.kour(x,.3,z,1,.5,'#5a4a44',1)}}}br.konec()}
return{krok,kresli,krystal}}
