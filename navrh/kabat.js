// Síť Hrobníka převedená z A-pózy do souřadnic kloubů hry.
// Data držíme mimo úvodní balík. Dokud nejsou připravena, kreslí se původní tělo.
import {T} from './jadro.js';
import sit from './sitHrobnika.js';
import barva from './barvaHrobnika.js';
import relief from './normalyHrobnika.js';

function mapa(data){
 return new Promise((ok,chyba)=>{
  const t=new T.TextureLoader().load('data:image/webp;base64,'+data,ok,undefined,chyba);
  t.flipY=false;t.anisotropy=4
 })
}
export async function nacti(O){
 const [albedo,normaly]=await Promise.all([mapa(barva),mapa(relief)]);
 const raw=atob(sit),buf=new ArrayBuffer(raw.length),bytes=new Uint8Array(buf);
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 const [n,pocet]=new Uint32Array(buf,0,2);
 if(8+16*n+2*pocet!==raw.length||n>65535)throw Error('Hrobník: poškozená síť');
 const p=new Int16Array(buf,8,n*3),uv=new Uint16Array(buf,8+6*n,2*n);
 const normal=new Int8Array(buf,8+10*n,3*n),k=new Uint8Array(buf,8+13*n,3*n);
 const xyz=new Float32Array(3*n),m=new Uint8Array(4*n),b=new Uint8Array(4*n),c=new Uint8Array(3*n).fill(255);
 for(let i=0;i<n;i++){
  const o=O[k[i*3]];
  for(let j=0;j<3;j++){xyz[3*i+j]=p[3*i+j]/15000-o[j];b[4*i+j]=k[3*i+j]}
  m[4*i]=10;m[4*i+3]=255
 }
 const g=new T.BufferGeometry();
 for(const [name,data,size,norm] of [['position',xyz,3],['normal',normal,3,true],['uv',uv,2,true],['color',c,3,true],['aK',b,4],['aM',m,4]])
  g.setAttribute(name,new T.BufferAttribute(data,size,!!norm));
 g.setIndex(new T.BufferAttribute(new Uint16Array(buf,8+16*n,pocet),1));
 return {g,albedo,normaly}
}
