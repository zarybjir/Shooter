import * as T from './lib/three.module.min.js';
import {obrazek,barvy,pripoj} from './zbranModel.js';
import {vrcholy,indexy,mapa} from './tlamaData.js';
const pole=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer;
const stav={value:new T.Vector3()};
let tex;
const obr=obrazek(mapa);
// prid: rukojeť s lučíkem z postavy.js, obarví se tmavým místem textury
export function tlama(prid){
 const g=new T.BufferGeometry(),[a,ix]=pripoj(obr,new Float32Array(pole(vrcholy)),new Uint16Array(pole(indexy)),9,prid);
 const n=a.length/9;
 for(const [name,size,off] of [['position',3,0],['normal',3,3],['uv',2,6],['vaha',1,8]]){
  const b=new Float32Array(n*size);
  for(let i=0;i<n;i++)for(let j=0;j<size;j++)b[i*size+j]=a[i*9+off+j];
  g.setAttribute(name,new T.BufferAttribute(b,size))
 }
 g.setIndex(new T.BufferAttribute(ix,1));
 g.setAttribute('color',new T.BufferAttribute(barvy(obr,a,9),4,true));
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
