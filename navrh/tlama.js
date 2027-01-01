import * as T from './lib/three.module.min.js';
import {vrcholy,indexy,mapa} from './tlamaData.js';
const pole=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer;
const stav={value:new T.Vector3()};
let tex;
// textura se načte předem: shader ji má hned a obrázky zbraní, které čtou jen barvy vrcholů, dostanou barvu z ní
const obr=typeof Image=='undefined'?null:new Image;if(obr)obr.src=mapa;
export const tlamaHotova=obr?obr.decode().catch(()=>{}):Promise.resolve();
function barvy(a,n){
 const c=new Uint8Array(4*n).fill(165);if(!obr?.complete||!obr.naturalWidth)return c;
 const N=256,p=document.createElement('canvas');p.width=p.height=N;const x=p.getContext('2d',{willReadFrequently:true});x.drawImage(obr,0,0,N,N);const d=x.getImageData(0,0,N,N).data,w=q=>Math.min(N-1,Math.max(0,Math.floor((q-Math.floor(q))*N)));
 for(let i=0;i<n;i++){const k=(w(a[i*9+7])*N+w(a[i*9+6]))*4;for(let j=0;j<3;j++)c[4*i+j]=Math.min(255,d[k+j]*1.12);c[4*i+3]=255}return c
}
// prid: rukojeť s lučíkem z postavy.js, obarví se tmavým místem textury
export function tlama(prid){
 let a=new Float32Array(pole(vrcholy)),ix=new Uint16Array(pole(indexy));const g=new T.BufferGeometry();
 if(prid?.attributes?.position?.count){const P=prid.attributes.position,N=prid.attributes.normal,m=P.count,n0=a.length/9,c=barvy(a,n0),I=prid.index;let t=0,b=1e9;for(let i=0;i<n0;i++){const d=Math.abs(c[4*i]-62)+Math.abs(c[4*i+1]-46)+Math.abs(c[4*i+2]-38);if(d<b){b=d;t=i}}
  const q=new Float32Array((n0+m)*9);q.set(a);for(let i=0;i<m;i++)q.set([P.getX(i),P.getY(i),P.getZ(i),N.getX(i),N.getY(i),N.getZ(i),a[t*9+6],a[t*9+7],0],(n0+i)*9);const j=new Uint16Array(ix.length+(I?I.count:m));j.set(ix);for(let i=0;i<(I?I.count:m);i++)j[ix.length+i]=n0+(I?I.getX(i):i);a=q;ix=j}
 const n=a.length/9;
 for(const [name,size,off] of [['position',3,0],['normal',3,3],['uv',2,6],['vaha',1,8]]){
  const b=new Float32Array(n*size);
  for(let i=0;i<n;i++)for(let j=0;j<size;j++)b[i*size+j]=a[i*9+off+j];
  g.setAttribute(name,new T.BufferAttribute(b,size))
 }
 g.setIndex(new T.BufferAttribute(ix,1));
 g.setAttribute('color',new T.BufferAttribute(barvy(a,n),4,true));
 const ae=new Uint8Array(n*4);
 for(let i=0;i<n;i++){ae[4*i]=42;ae[4*i+2]=a[9*i+1]<-.1?16:64}
 g.setAttribute('ae',new T.BufferAttribute(ae,4,true));g.computeBoundingBox();return g
}
export function skus(w,t,klid){
 const dt=t-(w.tkS??-50),p=w.pre>0?1-w.pre/w.s.pre:0;
 const cvak=dt>=0?Math.exp(-((dt-.072)**2)/.0038):0;
 const dech=Math.sin(t*2.35),hlad=(w.hlt||0)/3;
 stav.value.set((klid?.32:1)*(.024*dech-.157*cvak+.18*Math.sin(Math.PI*p)),hlad,cvak)
}
// zar: síla záře nasycené čelisti, z první osoby slabá
export function kuze(m,zar=1){
 if(!tex){tex=new T.TextureLoader().load(mapa);tex.flipY=false}
 const vs=m.vertexShader.replace('vec4(position,1.)','vec4(bod,1.)').replace('normal.xyz','smer').replace('vL=normal.xyz;vP=position;','vL=smer;vP=bod;').replace('void main(){vec4 w=',`void main(){
 vTlama=uv;
 vec3 bod=position,smer=normal.xyz;
 float a=uHlt.x*vaha;
 mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
 vec2 cep=vec2(-.18,.025);
 bod.yz=cep+rot*(bod.yz-cep);smer.yz=rot*smer.yz;
 float krk=1.-smoothstep(.0,.11,abs(position.y+.21));
 bod.x*=1.+krk*(.09*uHlt.z+.036*uHlt.y);
 vec4 w=`);
 const fs=m.fragmentShader.replace('vec3 al=li(vC);',`vec3 pigment=texture2D(uKost,vTlama).rgb;
 float oko=smoothstep(.04,.28,pigment.g-pigment.r)*smoothstep(.05,.4,pigment.g);
 vec3 al=li(pigment)*1.32;`).replaceAll('li(vC)','li(pigment)');
 const end=fs.lastIndexOf('}');
 return new T.ShaderMaterial({side:m.side,uniforms:{...m.uniforms,uKost:{value:tex},uHlt:stav},
 vertexShader:'attribute float vaha;varying vec2 vTlama;uniform vec3 uHlt;'+vs,
 fragmentShader:'varying vec2 vTlama;uniform sampler2D uKost;uniform vec3 uHlt;'+fs.slice(0,end)+'gl_FragColor.rgb+=oko*vec3(.02,1.,.51)*(.5+2.*uHlt.y+uHlt.z);/* nasycená čelist svítí celá, aby to šlo poznat i shora */gl_FragColor.rgb+=step(.99,uHlt.y)*vec3(.03,.62,.3)*'+zar.toFixed(2)+'*(.3+.7*smoothstep(.1,.5,max(pigment.r,pigment.g)))*(.8+7.*uHlt.x);'+fs.slice(end)})
}
