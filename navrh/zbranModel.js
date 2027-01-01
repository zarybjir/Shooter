// Společné věci zbraní s vlastním modelem a texturou (tlama.js, kovani.js): textura načtená předem, barvy vrcholů pro ikony a připojení rukojeti.
const cekat=[];
// textura zbraně: obrázek se rozbalí hned, ikony čtou jen barvy vrcholů a dostanou je z něj
export function obrazek(mapa){const o=typeof Image=='undefined'?null:new Image;if(o){o.src=mapa;cekat.push(o.decode().catch(()=>{}))}return o}
export const zbraneHotovy=()=>Promise.all(cekat);
// a: vrcholy po kr číslech, souřadnice textury na místě 6 a 7
export function barvy(o,a,kr){const n=a.length/kr,c=new Uint8Array(4*n).fill(165);if(!o?.complete||!o.naturalWidth)return c;
 const N=256,p=document.createElement('canvas');p.width=p.height=N;const x=p.getContext('2d',{willReadFrequently:true});x.drawImage(o,0,0,N,N);const d=x.getImageData(0,0,N,N).data,w=q=>Math.min(N-1,Math.max(0,Math.floor((q-Math.floor(q))*N)));
 for(let i=0;i<n;i++){const k=(w(a[i*kr+7])*N+w(a[i*kr+6]))*4;for(let j=0;j<3;j++)c[4*i+j]=Math.min(255,d[k+j]*1.12);c[4*i+3]=255}return c}
// prid: díl z postavy.js (rukojeť s lučíkem), obarví se místem textury nejblíž tmavé kůži
export function pripoj(o,a,ix,kr,prid){const P=prid?.attributes?.position;if(!P?.count)return[a,ix];const N=prid.attributes.normal,m=P.count,n=a.length/kr,c=barvy(o,a,kr),I=prid.index,k=I?I.count:m;let t=0,b=1e9;
 for(let i=0;i<n;i++){const d=Math.abs(c[4*i]-62)+Math.abs(c[4*i+1]-46)+Math.abs(c[4*i+2]-38);if(d<b){b=d;t=i}}
 const q=new Float32Array((n+m)*kr);q.set(a);for(let i=0;i<m;i++)q.set([P.getX(i),P.getY(i),P.getZ(i),N.getX(i),N.getY(i),N.getZ(i),a[t*kr+6],a[t*kr+7]],(n+i)*kr);
 const j=new Uint32Array(ix.length+k);j.set(ix);for(let i=0;i<k;i++)j[ix.length+i]=n+(I?I.getX(i):i);return[q,n+m>65535?j:new Uint16Array(j)]}
