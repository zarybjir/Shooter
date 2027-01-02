// Modely světa ze souborů GLB (sochy, oltáře, trofeje, zbraně): načítání, náhradní tvary z kódu a hromadné kreslení s herním světlem.
// Použití (C.ms, vzniká v obraz.js):
//  C.ms.dej(jmeno,x,y,z,{a,s,rx,rz,sy,cast,c,pr}) každý snímek jako ostatní dej: a natočení, s zvětšení proti velikosti z modelyMiry.js (číslo nebo [x,y,z]),
//    cast:{head:[rx,ry,rz]} otočí pojmenovanou část, c:[r,g,b] násobek barvy (sůl, rez), pr 0 až 1 průhlednost děrováním (1 = celý), zab:[r,g,b,a] nádech. Vrátí nepravdu, když není co kreslit.
//  C.ms.m4(jmeno,matice,{...}) totéž s hotovou maticí (věc v ruce), C.ms.ma(jmeno) je opravdový model ze souboru, C.ms.predem([jmena]) načte dopředu (slib), C.ms.rozmer(jmeno) {v,r,px,pz} pro kolize,
//  C.ms.nahrada(jmeno,f) zapíše náhradní tvar, C.ms.nacti(jmeno) vrátí slib s díly {cast,geom,mat} nebo null.
// Soubor chybí: nakreslí se tvar z NAHRADY. Co je v modely/seznam.json, na to se chvíli počká; co v něm není, zkusí se stáhnout jednou za spuštění a výsledek si hra pamatuje.
import*as T from'./lib/three.module.min.js';
import{U,LIT,Kus,Dil,mStavba,hrube,shluk}from'./jadro.js';import{MIRY_SV}from'./modelyMiry.js';import{NAHRADY}from'./modelyNahrady.js';
export{MIRY_SV};
// ---------- materiál ----------
// iT.a: kladná = nádech barvou, -1 = násobek barvy, pod -1 navíc průhlednost (o kolik chybí do -2, tolik je vidět)
const DIRY='if(vT.a<-1.&&sum(gl_FragCoord.xy)<-1.-vT.a)discard;';
const VS=`attribute vec4 iT;centroid varying vec3 vN,vW;varying vec2 vU;varying vec4 vT;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(instanceMatrix)*normal;vW=w.xyz;vU=uv;vT=iT;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=LIT+`uniform sampler2D uBarva,uNormaly,uOrm,uSvit;uniform vec4 uMat;uniform float uZar,uAl,uJas,uKam;centroid varying vec3 vN,vW;varying vec2 vU;varying vec4 vT;
void main(){//DIRY
 if(tmave(vW)){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 vec3 v=normalize(cameraPosition-vW),n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 gn=n,tx=texture2D(uBarva,vU).rgb,al=li(tx)*uJas;if(vT.a<0.)al*=vT.rgb;
 float nl=1.-max(dot(n,v),0.),ma=max(tx.r,max(tx.g,tx.b)),sy=ma-min(tx.r,min(tx.g,tx.b));vec3 zar=li(tx)*smoothstep(.3,.62,sy)*smoothstep(.25,.6,ma)*uZar;
 // jednobarevný kámen: kresba dlažby, skvrny, mech a špína v patě
 if(uKam>0.){vec3 g=abs(n);vec2 u=g.y>g.x&&g.y>g.z?vW.xz:g.x>g.z?vW.zy:vW.xy;float f1=texture2D(uDet,u*.19+vW.y*.03).r,f2=texture2D(uDet,u*1.3).r,f=f1*.6+f2*.4;if(uLev<.5){vec3 k=povrch(u*vec2(.55,-.55),vec2(0.));al*=mix(vec3(1.),k*k*3.3,.8);}al*=mix(vec3(1.25,1.18,1.06),vec3(.5,.46,.4),smoothstep(.34,.66,f));al=mix(al,al*vec3(.6,.86,.42),smoothstep(.5,.72,f1)*(.35+.4*max(n.y,0.)));al*=mix(.45,1.,smoothstep(0.,1.3,vW.y+f2*.5));}
 // pata stavby tmavne jako u zdí
 al*=mix(.55,1.,smoothstep(-.1,.9,vW.y));
 if(uLev>.5){vec3 o=lacine(al,vW,n)+al*.04+zar*1.4+li(texture2D(uSvit,vU).rgb)*uMat.w;if(vT.a>0.){vec3 t=li(vT.rgb);o=mix(o,t*(.3+.5*nl),vT.a*.45)+t*pow(nl,2.2)*vT.a*1.6;}if(uAl<.9&&uPosv.x>0.)o+=scena(al,n,nl*.85,.2);gl_FragColor=vec4(dalkaL(min(o,vec3(3.)),vW),uAl);return;}
 vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 tu=dx*uy.y-dy*ux.y,tv=dy*ux.x-dx*uy.x;float q=inversesqrt(max(max(dot(tu,tu),dot(tv,tv)),1e-12));vec2 h=texture2D(uNormaly,vU).rg*2.-1.;n=normalize(n+(tu*h.x+tv*h.y)*q*uMat.z);
 vec3 orm=texture2D(uOrm,vU).rgb;float met=orm.b*uMat.x*.86,ro=clamp(orm.g*uMat.y+min(.3,length(fwidth(n))*.5),.2,1.);
 float s=dot(gn,uKey)>0.?stin(vW,gn)*mesic(vW):0.;
 vec3 o=okoli(al,met,ro,n,v)*1.1+brdf(al,met,ro,n,v,uKey,li(uKeyC)*uKeyT*1.12*s)+lampy(al,met,ro,vec3(vW.x,min(vW.y,1.6+vW.y*.22),vW.z),n,v,.5)*mix(1.25,.9,smoothstep(1.2,7.,vW.y));
 // studená hrana proti obloze, ať vysoká socha drží obrys
 o+=al*li(uAmb)*(.5+2.4*smoothstep(3.,8.,vW.y)*max(n.y,0.));o+=li(uRimC)*pow(nl,3.)*max(dot(n,normalize(vec3(.3,.75,-.6))),0.)*.5*(al+.03)*6.;
 o+=zar*2.2+li(texture2D(uSvit,vU).rgb)*uMat.w*2.;
 if(vT.a>0.){vec3 t=li(vT.rgb);o=mix(o,t*(.25+.5*nl),vT.a*.45)+t*pow(nl,3.)*vT.a*1.6;}if(uAl<.9&&uPosv.x>0.){vec3 lp=sv(vW.xz);o+=scena(al,n,nl*.85,dot(lp*lp*1.6+li(uKeyC)*uKeyT*s*.6,vec3(.3,.5,.2)));}
 float jm=max(o.r,max(o.g,o.b));o*=min(1.,3./max(jm,1e-4));gl_FragColor=vec4(dalka(o,vW),uAl);}`;
const T1=(r,g,b)=>{const t=new T.DataTexture(new Uint8Array([r,g,b,255]),1,1);t.needsUpdate=true;return t};let bila,rovna,drsna,cerna;
const mat=(m,diry)=>new T.ShaderMaterial({uniforms:m,vertexShader:VS,fragmentShader:diry?FS.replace('//DIRY',DIRY):FS,side:T.DoubleSide});
// náhradní tvary kreslí materiál staveb. Vysoká věc ale nesmí nahoře zhasnout jako zeď: světlo lamp na ni dosáhne výš a obloha jí obkreslí hranu, jinak by sochy shora byly jen černé tvary.
const VYSOKO=s=>{const n=(a,b)=>{if(!s.includes(a))console.warn('modelySveta: shader stavby se změnil',a);s=s.replace(a,b)};n("lampy(al,met,ro,vW,n,v,.55)*mix(1.,.45,smoothstep(1.2,3.6,vW.y))","lampy(al,met,ro,vec3(vW.x,min(vW.y,1.6+vW.y*.22),vW.z),n,v,.55)*mix(1.25,.9,smoothstep(1.2,7.,vW.y))");n("lacine(al*(m==2?.75:.95),vW,n)","lacine(al*(m==0||m==8?.42:m==2?.6:.7)*(.55+.45*max(0.,n.y*.6+.4)),vW,n)");n("float nv=1.-max(dot(n,v),0.),hr=1.-smoothstep(.8,.98,nv);","float nv=1.-max(dot(n,v),0.),hr=1.-smoothstep(.8,.98,nv);{float hy=clamp((vW.y-3.)*.2,0.,1.);o+=al*li(uAmb)*(.9+3.2*hy*max(n.y,0.))+(al+.02)*(li(uRimC)*.5+vec3(.10,.14,.22))*nv*nv*max(n.y*.81-n.z*.56,0.)*2.4;}");return s};
let mNah=null,mDiry=null;const nahS=()=>mNah||(mNah=new T.ShaderMaterial({uniforms:mStavba.uniforms,vertexShader:mStavba.vertexShader,fragmentShader:VYSOKO(mStavba.fragmentShader),side:T.DoubleSide})),diryStavby=()=>mDiry||(mDiry=new T.ShaderMaterial({uniforms:mStavba.uniforms,vertexShader:mStavba.vertexShader,fragmentShader:nahS().fragmentShader.replace('void main(){','void main(){'+DIRY),side:T.DoubleSide}));
// ---------- čtení GLB ----------
const PO={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16},TY={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},NO={5120:127,5121:255,5122:32767,5123:65535};
// přečte soubor a vrátí díly podle částí a materiálů, vrcholy v souřadnicích modelu. max = největší hrana textury.
async function cti(url,casti,max){const res=await fetch(url);if(!res.ok)return null;const buf=await res.arrayBuffer(),dv=new DataView(buf);if(buf.byteLength<20||dv.getUint32(0,true)!==0x46546C67)return null;
 const jl=dv.getUint32(12,true),d=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,jl))),off=28+jl;if(d.extensionsRequired?.some(e=>/draco|meshopt|basisu/i.test(e)))throw Error('komprese '+d.extensionsRequired.join());
 const data=(i,cisla)=>{const a=d.accessors[i],n=PO[a.type],C=TY[a.componentType],out=cisla?new Uint32Array(a.count*n):new Float32Array(a.count*n);if(a.bufferView==null)return out;const b=d.bufferViews[a.bufferView],st=b.byteStride||n*C.BYTES_PER_ELEMENT,o0=off+(b.byteOffset||0)+(a.byteOffset||0),k=a.normalized?1/NO[a.componentType]:1,cte={5120:'getInt8',5121:'getUint8',5122:'getInt16',5123:'getUint16',5125:'getUint32',5126:'getFloat32'}[a.componentType];for(let j=0;j<a.count;j++)for(let q=0;q<n;q++)out[j*n+q]=dv[cte](o0+j*st+q*C.BYTES_PER_ELEMENT,true)*k;return out};
 const img=new Map,tex=ti=>{if(ti==null)return null;const si=d.textures[ti.index].source??d.textures[ti.index].extensions?.EXT_texture_webp?.source;if(si==null)return null;if(!img.has(si))img.set(si,(async()=>{const i=d.images[si],b=d.bufferViews[i.bufferView];let m=await createImageBitmap(new Blob([new Uint8Array(buf,off+(b.byteOffset||0),b.byteLength)],{type:i.mimeType}));const v=Math.max(m.width,m.height);if(v>max){const w=Math.round(m.width*max/v),h=Math.round(m.height*max/v);m=await createImageBitmap(m,{resizeWidth:w,resizeHeight:h,resizeQuality:'high'})}const t=new T.Texture(m);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;t.needsUpdate=true;return t})());return img.get(si)};
 // uzly: světová matice a nejbližší pojmenovaná část
 const G=new Map,M0=new T.Matrix4,piv={};const jdi=(i,mm,cast)=>{const n=d.nodes[i],m=new T.Matrix4;if(n.matrix)m.fromArray(n.matrix);else m.compose(new T.Vector3(...(n.translation||[0,0,0])),new T.Quaternion(...(n.rotation||[0,0,0,1])),new T.Vector3(...(n.scale||[1,1,1])));m.premultiply(mm);const c=casti?.find(c=>(n.name||'').toLowerCase().split('.')[0]===c)||casti?.find(c=>(d.meshes?.[n.mesh]?.name||'').toLowerCase().split('.')[0]===c);if(c){cast=c;piv[c]=piv[c]||[m.elements[12],m.elements[13],m.elements[14]]}
  if(n.mesh!=null)for(const p of d.meshes[n.mesh].primitives)if((p.mode??4)===4){const k=cast+'|'+(p.material??-1);if(!G.has(k))G.set(k,{cast,m:p.material,l:[]});G.get(k).l.push([p,m.clone()])}for(const j of n.children||[])jdi(j,m,cast)};
 for(const i of d.scenes[d.scene||0].nodes)jdi(i,M0,'telo');
 const ven=[],v=new T.Vector3,N=new T.Matrix3;for(const g of G.values()){let nv=0,ni=0;const c=g.l.map(([p,m])=>{const P=data(p.attributes.POSITION),I=p.indices!=null?data(p.indices,1):Uint32Array.from({length:P.length/3},(_,i)=>i),q={P,I,m,N:p.attributes.NORMAL!=null?data(p.attributes.NORMAL):null,U:p.attributes.TEXCOORD_0!=null?data(p.attributes.TEXCOORD_0):null};nv+=P.length/3;ni+=I.length;return q}),P=new Float32Array(nv*3),Q=new Float32Array(nv*3),W=new Float32Array(nv*2),I=nv<65536?new Uint16Array(ni):new Uint32Array(ni);let a=0,b=0,bez=0;
  for(const q of c){const n=q.P.length/3;N.getNormalMatrix(q.m);if(!q.N)bez=1;for(let i=0;i<n;i++){v.fromArray(q.P,i*3).applyMatrix4(q.m).toArray(P,(a+i)*3);if(q.N)v.fromArray(q.N,i*3).applyMatrix3(N).normalize().toArray(Q,(a+i)*3)}if(q.U)W.set(q.U,a*2);for(let i=0;i<q.I.length;i++)I[b+i]=q.I[i]+a;a+=n;b+=q.I.length}
  const ge=new T.BufferGeometry;ge.setAttribute('position',new T.BufferAttribute(P,3));ge.setAttribute('normal',new T.BufferAttribute(Q,3));ge.setAttribute('uv',new T.BufferAttribute(W,2));ge.setIndex(new T.BufferAttribute(I,1));if(bez)ge.computeVertexNormals();
  const m=d.materials?.[g.m]||{},r=m.pbrMetallicRoughness||{};ven.push({cast:g.cast,geom:ge,barva:await tex(r.baseColorTexture),f:r.baseColorFactor||[1,1,1,1],nor:await tex(m.normalTexture),orm:await tex(r.metallicRoughnessTexture),lod:g.l.length==1&&g.l[0][0].extras?.lod?.map(i=>data(i,1)),met:r.metallicFactor??1,dr:r.roughnessFactor??1,sv:await tex(m.emissiveTexture),piv:piv[g.cast]})}
 return ven}
const Q_=new T.Quaternion,E_=new T.Euler,V_=new T.Vector3,S_=new T.Vector3,M_=new T.Matrix4,B_=new T.Matrix4,K_=new T.Matrix4;
// ---------- zásobník modelů ----------
export function modelySveta(C,sc,prog){
 const Z=new Map,lev=C.hrub??(matchMedia('(pointer:coarse)').matches&&!window.aplikace),JM=(()=>{const f=new URL('./modely/',import.meta.url);return jm=>{const m=MIRY_SV[jm],s=(m?.sl||'svet');return new URL((s?s+'/':'')+jm+'.glb',f)}})(),bez=new URLSearchParams(location.search).get('modely')==='classic';
 const seznam=fetch(new URL('./modely/seznam.json',import.meta.url)).then(r=>r.ok?r.json():null).then(q=>new Set((q?.soubory||[]).map(s=>s.split('/').pop().replace(/\.glb$/,'')))).catch(()=>new Set);let SEZ=null;seznam.then(s=>SEZ=s);
 const MI=jm=>MIRY_SV[jm]||{sl:'svet',v:0,r:1,px:1,pz:1,n:16};
 // rozměr sjednotí podle tabulky a postaví model na zem; vrátí měřítko, natočení a posun
 function srovnej(l,m,zGlb){if(m.kod)return new T.Matrix4;if(zGlb&&m.vg)m={...m,v:m.vg};const b=new T.Box3;for(const q of l){if(q.pouzite){b.union(q.pouzite);continue}q.geom.computeBoundingBox();b.union(q.geom.boundingBox)}const X=b.max.x-b.min.x,Y=b.max.y-b.min.y,Z=b.max.z-b.min.z,oto=m.dl&&(m.dl=='x'?Z>X*1.15:X>Z*1.15)?1:0,w=oto?Z:X,d=oto?X:Z,s0=m.w?m.w/w:m.d?m.d/d:m.v?m.v/Y:1,s=m.mw?Math.min(s0,m.mw/Math.max(w,d)):s0,pu=zGlb&&m.uz||1,mm=new T.Matrix4().makeScale(s*pu,s,s*pu);if(oto)mm.multiply(new T.Matrix4().makeRotationY(Math.PI/2));
  // zbraň a výstroj si počátek drží ze souboru, stavby stojí uprostřed podstavy
  if(m.sl!='zbrane')mm.multiply(new T.Matrix4().makeTranslation(-(b.max.x+b.min.x)/2,-b.min.y,-(b.max.z+b.min.z)/2));return mm}
 function dily(o,l,zGlb){const m=o.m;/* ořez: z modelu zůstanou jen trojúhelníky uvnitř kruhu */if(zGlb&&m.orez)for(const q of l){const[x0,y0,r]=m.orez,P=q.geom.attributes.position,je=i=>Math.hypot(P.getX(i)-x0,P.getY(i)-y0)<r,f=a=>{const v=[];for(let i=0;i<a.length;i+=3)if(je(a[i])&&je(a[i+1])&&je(a[i+2]))v.push(a[i],a[i+1],a[i+2]);return new a.constructor(v)};q.geom.setIndex(new T.BufferAttribute(f(q.geom.index.array),1));if(q.lod)q.lod=q.lod.map(f);const b=q.pouzite=new T.Box3,v=new T.Vector3;for(const i of q.geom.index.array)b.expandByPoint(v.fromBufferAttribute(P,i))}
  const mm=srovnej(l,m,zGlb);o.casti={};for(const q of l){q.geom.applyMatrix4(mm);q.geom.computeBoundingBox();if(q.cast!='telo'&&!o.casti[q.cast]){const b=q.geom.boundingBox,p=new T.Vector3;if(q.piv&&Math.hypot(...q.piv)>1e-4)p.fromArray(q.piv).applyMatrix4(mm);else p.set((b.min.x+b.max.x)/2,b.min.y+(b.max.y-b.min.y)*.15,(b.min.z+b.max.z)/2);o.casti[q.cast]=p}
   let M1=nahS();if(zGlb){bila=bila||T1(255,255,255);rovna=rovna||T1(128,128,255);drsna=drsna||T1(255,205,0);cerna=cerna||T1(0,0,0);const f=q.f,jas=Math.max(f[0],f[1],f[2])||1,bar=q.barva||T1(f[0]*255/jas|0,f[1]*255/jas|0,f[2]*255/jas|0);M1=mat(q.u={...U,uBarva:{value:bar},uNormaly:{value:q.nor||rovna},uOrm:{value:q.orm||drsna},uSvit:{value:q.sv||cerna},uMat:{value:new T.Vector4(q.orm?q.met:q.met<1?q.met:0,q.dr,q.nor?.9:0,q.sv?1:0)},uZar:{value:m.zare||0},uAl:{value:m.al||1},uKam:{value:m.kam||0},uJas:{value:(m.jas||1.35)*(q.barva?1:jas)}})}
   const g=q.geom;/* vysoké modely mají pro levné kreslení vlastní, hrubší síť: kreslí se i do stínů */const sit=a=>new T.BufferAttribute(g.index.array instanceof Uint16Array?new Uint16Array(a):a,1);if(g.index.count>6000&&!m.kod){g.userData.i0=g.index;g.userData.i1=q.lod?sit(q.lod[0]):shluk(g,zGlb?80:70)}const d=new Dil(sc,g,m.n,{stavba:1,bezStinu:m.bezStinu});d.m[0].material=M1;d.m[0].name='ms_'+o.jm;d.cast=q.cast;
   // do stínové mapy jde hrubá síť se stejnými maticemi: obrys stínu stačí, trojúhelníků je třetina
   if(!m.bezStinu&&g.index.count>4500){const g3=new T.BufferGeometry;g3.setAttribute('position',g.attributes.position);g3.setIndex(q.lod?sit(q.lod[1]):shluk(g,44));const sh=new T.InstancedMesh(g3,mStavba,m.n);sh.instanceMatrix=d.m[0].instanceMatrix;sh.frustumCulled=false;sh.layers.set(1);sh.visible=false;sh.name='ms_stin';d.m[0].layers.disable(1);sc.add(sh);d.stin=sh}
   // druhá dávka pro zprůhledněné kusy: sdílí síť, děruje jen ona, takže ostatní nezdržuje
   const g2=new T.BufferGeometry;for(const k in g.attributes)if(k!='iT')g2.setAttribute(k,g.attributes[k]);g2.setIndex(g.index);g2.boundingBox=g.boundingBox;g2.userData=g.userData;const d2=new Dil(sc,g2,Math.min(m.n,12),{stavba:1,bezStinu:m.bezStinu});d2.m[0].material=zGlb?mat(q.u,1):diryStavby();d2.m[0].name='ms_'+o.jm+'_';d.diry=d2;
   if(U.uLev.value)hrube({traverse:f=>{f(d.m[0]);f(d2.m[0])}},U.uLev.value);o.l.push(d);prog?.(d.m[0])}
  o.st=zGlb?'glb':'nahrada'}
 function postavNahradu(o){const f=NAHRADY[o.jm];if(!f){o.st='nic';return}const l=[];for(const[cast,g]of Object.entries(typeof f=='function'?{telo:f}:f)){if(cast=='piv')continue;const k=new Kus({v:0,hu:lev?.5:.6});g(k);l.push({cast,geom:k.hotovo(),piv:f.piv?.[cast]})}dily(o,l,0)}
 function pol(jm){let o=Z.get(jm);if(!o){o={jm,m:MI(jm),l:[],st:'nova',t:0};Z.set(jm,o)}return o}
 // stáhne soubor nejvýš jednou; slib se splní, až je jasné, čím se bude kreslit
 function priprav(jm){const o=pol(jm);if(o.slib)return o.slib;o.st='ceka';o.t=performance.now();return o.slib=(async()=>{if(!bez&&!o.m.kod&&!o.m.neber&&!o.m.tvar){await seznam;try{const l=await cti(JM(jm),o.m.casti,lev?512:1024);if(l?.length){if(o.l.length)zahod(o);dily(o,l,1);return true}}catch(e){console.warn('Model',jm,e.message||e)}}if(o.st=='ceka')postavNahradu(o);o.chybi=1;return false})()}
 function zahod(o){for(const d of o.l){for(const q of[d,d.diry]){sc.remove(q.m[0]);q.m[0].geometry.dispose()}if(d.stin){sc.remove(d.stin);d.stin.geometry.dispose()}}o.l=[]}
 // čím kreslit teď: dokud se soubor ze seznamu stahuje, vteřinu až dvě nic, jinak hned náhrada
 function hotov(jm){const o=pol(jm);if(!o.slib)priprav(jm);if(o.st=='ceka'&&(bez||o.m.kod||o.m.neber||o.m.tvar||SEZ&&!SEZ.has(jm)||performance.now()-o.t>6000))postavNahradu(o);return o}
 function posli(o,A,p){if(!o.l.length)return o.st=='ceka';const pr=p?.pr??1;if(pr<=.02)return true;const c=p?.c,z=p?.zab,f=pr<.98;for(const d of o.l){let m=A;const r=p?.cast?.[d.cast],v=o.casti[d.cast];if(r&&v){K_.makeRotationFromEuler(E_.set(r[0]||0,r[1]||0,r[2]||0,'YXZ')).setPosition(v);B_.makeTranslation(-v.x,-v.y,-v.z);m=K_.multiply(B_).premultiply(A)}const D=f?d.diry:d;if(f)D.m4(m,c?c[0]:1,c?c[1]:1,c?c[2]:1,-2+pr,A.elements[14]);else if(z)D.m4(m,z[0],z[1],z[2],z[3],A.elements[14]);else D.m4(m,c?c[0]:1,c?c[1]:1,c?c[2]:1,-1,A.elements[14])}return true}
 return{MIRY:MIRY_SV,
  dej(jm,x,y,z,p){const o=hotov(jm),s=p?.s??1;let a=p?.a||0;/* model ze souboru může koukat šikmo: nat ho srovná, rov nechá podstavec rovně s dlažbou */if(o.st=='glb'&&o.m.nat!=null){a+=o.m.nat;if(o.m.rov)a=Math.round(a/(Math.PI/2))*Math.PI/2}Q_.setFromEuler(E_.set(p?.rx||0,a,p?.rz||0,'YXZ'));typeof s=='number'?S_.set(s,s*(p?.sy??1),s):S_.fromArray(s);return posli(o,M_.compose(V_.set(x,y,z),Q_,S_),p)},
  m4(jm,m,p){return posli(hotov(jm),m,p)},
  ma:jm=>pol(jm).st=='glb',stav:jm=>pol(jm).st,
  predem:l=>Promise.all(l.map(priprav)),nacti:async jm=>await priprav(jm)?pol(jm).l.map(d=>({cast:d.cast,geom:d.m[0].geometry,mat:d.m[0].material})):null,
  rozmer(jm){const m=MI(jm);return{v:m.v||m.v_||1,r:m.r,px:m.px,pz:m.pz}},
  nahrada(jm,f){NAHRADY[jm]=f},
  dil:jm=>pol(jm).l,
  // zástupce pro místa, která kreslí přes S.d[jméno].dej(x,y,z,s,rx,ry,rz,sy)
  zastup(jm,p){const t=this;return{zast:jm,it:{setXYZW(){}},i:1,dej(x,y,z,s=1,rx=0,ry=0,rz=0,sy=s){t.dej(jm,x,y,z,{a:ry,rx,rz,s:sy==s?s:[s,sy,s],...p})},dejB(x,y,z,s,ry,sy,c){t.dej(jm,x,y,z,{a:ry,s:[s,sy,s],c,...p})},konec(){}}},
  konec(){for(const o of Z.values())for(const d of o.l){if(d.stin){d.stin.count=d.i;d.stin.visible=d.i>0}d.konec();d.diry.konec()}}}}
