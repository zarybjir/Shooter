import * as T from './lib/three.module.min.js';
import * as brok from './brokData.js';
import * as svice from './sviceData.js';
import * as puska from './puskaData.js';
import * as hromn from './hromnData.js';
import {obrazek,barvy,pripoj} from './zbranModel.js';
const data={brok,svice,puska,hromn},tex={},obr=Object.fromEntries(Object.entries(data).map(([k,d])=>[k,obrazek(d.mapa)]));
const pole=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer;
export function kovani(id,prid){
 const {vrcholy,indexy}=data[id],[a,ix]=pripoj(obr[id],new Float32Array(pole(vrcholy)),new Uint16Array(pole(indexy)),8,prid),n=a.length/8,g=new T.BufferGeometry();
 for(const [name,size,off] of [['position',3,0],['normal',3,3],['uv',2,6]]){
  const b=new Float32Array(n*size);
  for(let i=0;i<n;i++)for(let j=0;j<size;j++)b[i*size+j]=a[i*8+off+j];
  g.setAttribute(name,new T.BufferAttribute(b,size))
 }
 g.setIndex(new T.BufferAttribute(ix,1));
 g.setAttribute('color',new T.BufferAttribute(barvy(obr[id],a,8),4,true));
 const ae=new Uint8Array(n*4);
 for(let i=0;i<n;i++){ae[4*i]=50;ae[4*i+2]=a[8*i+1]<-.1?16:64}
 g.setAttribute('ae',new T.BufferAttribute(ae,4,true));g.computeBoundingBox();return g
}
export function povrch(m,id){
 if(!tex[id]){tex[id]=new T.TextureLoader().load(data[id].mapa);tex[id].flipY=false;tex[id].anisotropy=4}
 return new T.ShaderMaterial({side:m.side,uniforms:{...m.uniforms,uKov:{value:tex[id]}},
 vertexShader:'varying vec2 vKov;'+m.vertexShader.replace('void main(){vec4 w=', 'void main(){vKov=uv;vec4 w='),
 fragmentShader:'#define KOVANI_ZBRANE\nvarying vec2 vKov;uniform sampler2D uKov;'+m.fragmentShader.replace('vec3 al=li(vC);','vec3 pigment=texture2D(uKov,vKov).rgb;vec3 al=li(pigment)*1.32;').replaceAll('li(vC)','li(pigment)')})
}
