// Výpočet úchopů. V prohlížeči modelů: (await import('/nastroje/uchopy.js')).spocti(P) vrátí text souboru navrh/uchopy_data.js. Spusť po změně modelu zbraně, ruky nebo DRZ.
import{T,Kus,novySnimek}from'../navrh/jadro.js';import{rukojet}from'../navrh/postavy.js';import{uchop}from'../navrh/kostra.js';import{UCHY}from'../navrh/pohyb.js';import{klouby,palec,KOR,CL,VR}from'../navrh/uchopy.js';
const{hypot,max,min,abs}=Math,V=(x,y,z)=>new T.Vector3(x,y,z);
const RP=[.0125,.0108,.0098].map(r=>r*VR*1.14),XD=-.0075*VR;// poloměry článků i s rukavicí, vnitřní plocha dlaně
function blizko(p,A,o){// vzdálenost bodu od trojúhelníku
 const[ax,ay,az,bx,by,bz,cx,cy,cz]=[A[o],A[o+1],A[o+2],A[o+3],A[o+4],A[o+5],A[o+6],A[o+7],A[o+8]],abx=bx-ax,aby=by-ay,abz=bz-az,acx=cx-ax,acy=cy-ay,acz=cz-az,px=p[0],py=p[1],pz=p[2],D=(x,y,z,u,v,w)=>x*u+y*v+z*w,di=(x,y,z)=>hypot(px-x,py-y,pz-z);
 const d1=D(abx,aby,abz,px-ax,py-ay,pz-az),d2=D(acx,acy,acz,px-ax,py-ay,pz-az);if(d1<=0&&d2<=0)return di(ax,ay,az);
 const d3=D(abx,aby,abz,px-bx,py-by,pz-bz),d4=D(acx,acy,acz,px-bx,py-by,pz-bz);if(d3>=0&&d4<=d3)return di(bx,by,bz);
 const vc=d1*d4-d3*d2;if(vc<=0&&d1>=0&&d3<=0){const v=d1/(d1-d3);return di(ax+abx*v,ay+aby*v,az+abz*v)}
 const d5=D(abx,aby,abz,px-cx,py-cy,pz-cz),d6=D(acx,acy,acz,px-cx,py-cy,pz-cz);if(d6>=0&&d5<=d6)return di(cx,cy,cz);
 const vb=d5*d2-d1*d6;if(vb<=0&&d2>=0&&d6<=0){const w=d2/(d2-d6);return di(ax+acx*w,ay+acy*w,az+acz*w)}
 const va=d3*d6-d5*d4;if(va<=0&&d4-d3>=0&&d5-d6>=0){const w=(d4-d3)/(d4-d3+d5-d6);return di(bx+(cx-bx)*w,by+(cy-by)*w,bz+(cz-bz)*w)}
 const n=1/(va+vb+vc),v=vb*n,w=vc*n;return di(ax+abx*v+acx*w,ay+aby*v+acy*w,az+abz*v+acz*w)}
// první průsečík paprsku ve směru +X s trojúhelníky
function paprsek(y,z,A){let b=9;for(let o=0;o<A.length;o+=9){const y0=A[o+1]-y,z0=A[o+2]-z,y1=A[o+4]-y,z1=A[o+5]-z,y2=A[o+7]-y,z2=A[o+8]-z,a=y1*z2-y2*z1,c=y2*z0-y0*z2,d=y0*z1-y1*z0;if((a<0||c<0||d<0)&&(a>0||c>0||d>0))continue;const s=a+c+d;if(abs(s)<1e-12)continue;b=min(b,(A[o]*a+A[o+3]*c+A[o+6]*d)/s)}return b}
export function ruka(g,u,q,d){novySnimek();
 const zb=new T.Matrix4,o={...u,k:null},H=uchop(zb,d,q,o,u.typ?V(-.0,-d,.3):null).m.clone(),I=H.invert(),P=g.attributes.position,X=g.index,A=[],p=V(),n=X?X.count:P.count,z=q<0?1:-1;
 for(let i=0;i<n;i+=3){const t=[];let bl=0;for(let k=0;k<3;k++){p.fromBufferAttribute(P,X?X.getX(i+k):i+k).applyMatrix4(I);t.push(p.x*z,p.y,p.z);if(hypot(p.x*z-.01,p.y+.045,p.z-.02)<.19)bl=1}if(bl)A.push(...t)}
 if(!A.length)return null;
 // dlaň se přisune, až se prostřední část dotkne
 let nej=9;for(let y=u.sp&&q<0?-.082:-.078;y<=(u.sp&&q<0?-.036:-.012);y+=.0055)for(let zz=-.045;zz<=(u.sp&&q<0?.045:.02);zz+=.0065)nej=min(nej,paprsek(y,zz,A));if(nej>.2)return null;const dx=max(-.1,min(.06,nej-XD));for(let i=0;i<A.length;i+=3)A[i]-=dx;
 const ko=new Float32Array(A.length/9*4);for(let o=0,j=0;o<A.length;o+=9,j+=4){const x=(A[o]+A[o+3]+A[o+6])/3,y=(A[o+1]+A[o+4]+A[o+7])/3,w=(A[o+2]+A[o+5]+A[o+8])/3;ko[j]=x;ko[j+1]=y;ko[j+2]=w;ko[j+3]=max(hypot(A[o]-x,A[o+1]-y,A[o+2]-w),hypot(A[o+3]-x,A[o+4]-y,A[o+5]-w),hypot(A[o+6]-x,A[o+7]-y,A[o+8]-w))}
 const vz=c=>{let b=.05;for(let o=0,j=0;o<A.length;o+=9,j+=4){const x=ko[j]-c[0],y=ko[j+1]-c[1],w=ko[j+2]-c[2],m=b+ko[j+3];if(x*x+y*y+w*w>m*m)continue;const v=blizko(c,A,o);if(v<b)b=v}return b},
  // nejmenší mezera mezi kůží článku j a zbraní
  mez=(J,j,r,od=0)=>{let b=9;const a=J[j],e=J[j+1];for(const t of j==0&&od?[.55,.75,1]:[.25,.5,.75,1])b=min(b,vz([a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t,a[2]+(e[2]-a[2])*t])-r*(j==2&&t==1?.6:1));return b};
 const f=[];for(let i=0;i<4;i++){const sp=!!(u.sp&&q<0&&i==0),a=[-8,4,3];// když je natažený prst ve zbrani, nejdřív se odkloní ven
  while(a[0]>-34){const J=klouby(i,a,sp);let m=9;for(let l=0;l<3;l++)m=min(m,mez(J,l,RP[l],l==0));if(m>=.0004)break;a[0]-=2}
  // klouby se zavírají naráz jako u živé ruky, po dotyku se ohýbá dál jen to, co je za ním; špička nikdy víc než střední kloub dovolí
  const mx=sp?[24,36,30]:[78,98,62],kr=sp?[1,1.5,1.2]:[1.1,1.5,.9],R=RP.map(r=>r*(i==3?.9:1)),hot=[0,0,0];let dot=0;
  for(let n=0;n<140&&hot.some(h=>!h);n++)for(let j=0;j<3;j++){if(hot[j])continue;const str=j==2?min(mx[2],a[1]*.66+12):mx[j];if(a[j]+kr[j]>str){if(j<2||hot[1])hot[j]=1;continue}a[j]+=kr[j];const J=klouby(i,a,sp);let m=9;for(let l=j;l<3;l++)m=min(m,mez(J,l,R[l],l==0));if(m<.0004){a[j]-=kr[j];dot=1;for(let l=0;l<=j;l++)hot[l]=1}}
  a.dot=dot;f.push(a)}
 // prst, který nic neobjal, jde se sousedy; sousední prsty se nesmějí rozcházet jako vidlička
 for(let n=0;n<3;n++)for(let i=0;i<4;i++){const s=[f[i-1],f[i+1]].filter((v,k)=>v&&!(u.sp&&q<0&&i==1&&k==0));if(u.sp&&q<0&&i==0||!s.length)continue;for(let j=0;j<3;j++){const p=s.reduce((a,b)=>a+b[j],0)/s.length;if(!f[i].dot)f[i][j]=p+4*(i-1.5);else if(f[i][j]>p+20)f[i][j]=p+20}}
 const dotyku=f.filter(a=>a.dot).length;for(let i=0;i<4;i++)f[i]=f[i].map(x=>Math.round(x));
 // palec: z otevřené polohy za zbraní dopředu k jejímu druhému boku
 const bok=u.sp&&q<0&&u.palecBok,a=bok?[-30,-30]:[118,112],kr=bok?1.5:-1.5,kon=bok?[28,34]:[8,-10],mzP=l0=>{const J=palec(a,q>0,bok);let m=9;for(let l=l0;l<2;l++)m=min(m,mez(J,l+1,l?.0143:.0155));return m};
 while(!bok&&a[0]>40&&mzP(0)<.0004){a[0]-=1.5;a[1]=min(a[1],a[0])}// začátek nesmí být ve zbrani
 for(let j=0;j<2;j++)while(kr>0?a[j]<kon[j]:a[j]>kon[j]){a[j]+=kr;if(!j)a[1]=bok?max(a[1],a[0]):min(a[1],a[0]);if(mzP(j)<.0004){a[j]-=kr;break}}
 return{o:[+dx.toFixed(4),0],f,dotyku,p:a.map(x=>Math.round(x)),...(u.sp&&q<0?{u:1,...(u.palecBok?{}:{t:1})}:{})}}
// čím menší, tím lépe zbraň v ruce sedí: dlaň blízko, prsty zavřené kolem, žádný odkloněný ven nebo zavřený naprázdno
export const znamka=(t,o)=>abs(t.o[0])*20+o*5+(4-t.dotyku)*.3+t.f.reduce((s,f,i)=>{const n=f[0]+f[1]+f[2],sp=t.u&&i==0,d=t.f[i+1];return s+(f[0]<-10&&!sp?.3:0)+(!sp&&n<80?.9*(1-n/80):0)+(d&&!(t.u&&i==0)?(abs(f[0]-d[0])+abs(f[1]-d[1]))/110:0)},0);
const spoj=(a,b)=>{const p=[...a.attributes.position.array],q=[...(a.index?a.index.array:Array.from({length:p.length/3},(_,i)=>i))],n=p.length/3;p.push(...b.attributes.position.array);q.push(...(b.index?Array.from(b.index.array):Array.from({length:b.attributes.position.count},(_,i)=>i)).map(i=>i+n));const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.setIndex(q);return g};
// uf = jiné držení z první osoby, má vlastní záznam s příponou F
export function spocti(P,jen){const out={};for(const id0 in UCHY)for(const fp of[0,1]){const id=id0;if(jen&&!jen.includes(id)||fp&&!UCHY[id].uf)continue;const{j,gL}=UCHY[id],uc0=fp?UCHY[id].uf:UCHY[id].uch,uch=uc0?.g0?{...uc0,g:uc0.g0}:uc0,uP=UCHY[id].uP0??UCHY[id].uP??0,uL=UCHY[id].uL0??UCHY[id].uL??0,d=P.hrob[id];if(!d||!uch||gL)continue;const g=d.m[0].geometry,r={P:null,L:null},ruk=uch.sp&&!['revo','brok','puska','lebk'].includes(id);// tyhle mají rukojeť ve vlastním modelu
  // pistolová rukojeť smí sjet i níž (dz), aby se ukazovák vešel pod zbraň
  const hledej=(q,d0,L)=>{let b=9,v=null;for(const dz of ruk&&q<0?[0,-.012,-.024,-.036,-.05,-.065]:[0])for(const o of L){const dd=d0+o;let G=g,uc=uch;if(ruk&&q<0){uc={...uch,g:[[uch.g[0][0],uch.g[0][1]+dz],uch.g[1]]};const k=new Kus({hu:1});rukojet(k,{uch:uc,uP:dd});G=spoj(g,k.hotovo())}const t=ruka(G,uc,q,dd);if(!t)continue;const s=znamka(t,abs(o)+abs(dz)*1.5);if(s<b-1e-6){b=s;v={...t,d:+dd.toFixed(3),...(dz?{dz}:{})}}}if(v)v.z=+b.toFixed(2);return v};
  r.P=hledej(-1,uP,id=='lopata'||uch.oba||uch.pev?[0]:ruk?[0,.02,.04,-.02,-.04,-.055,-.075,-.1]:[0,.015,-.015,.03,-.03,.045,-.045,.06,-.06,.08,-.08,.1,-.1,.13,-.13]);
  if(UCHY[id].dva&&r.P)r.L={...r.P};/* srp v každé ruce: levá drží stejně */else if(!j)r.L=hledej(1,uL,id=='lopata'||uch.oba||uch.typ?[0]:[0,.02,-.02,.04,-.04,.06,-.06,.08,-.08,.11,.14]);for(const q of[r.P,r.L])if(q)delete q.dotyku;out[id+(fp?'F':'')]=r}
 return'// vytváří nastroje/uchopy.js (d = místo podél zbraně, z = známka, menší je lepší)\nexport const UCHOPY={\n'+Object.entries(out).map(([k,v])=>` ${k}:${JSON.stringify(v).replace(/"/g,'')}`).join(',\n')+'};\n'}
