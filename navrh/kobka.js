// Kobka: patro z místností spojených chodbami. Vyplní S.t, S.tem a S.rm a vrátí seznam místností a hran. Pravidla (souboje, mříže, odměny) jsou v sestup.js.
import{TS}from'./svet.js';import{TEMATA,CELKY,vyrez}from'./krajina.js';import{SINE,vyberSine}from'./sine.js';import{OBST,VOLNO,zrcadli}from'./sine2.js';import{PLANY}from'./plany.js';
const rn=()=>Math.random(),ri=(a,b)=>a+(rn()*(b-a+1)|0),los=a=>a[rn()*a.length|0],mich=a=>{for(let i=a.length-1;i>0;i--){const j=rn()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// mřížka buněk; místnost zabírá jednu nebo dvě vedle sebe
const BX=4,BY=3,BW=23,BH=22,SM=[[1,0],[-1,0],[0,1],[0,-1]];
// rozměry v dlaždicích podle druhu místnosti: [šířka od, do, výška od, do]
const ROZ={start:[12,13,9,10],boj:[17,21,13,17],straz:[18,21,14,17],ukol:[18,20,15,16],poklad:[9,10,7,8],kram:[11,12,8,9],udalost:[11,12,9,10],oltar:[10,11,9,10],studna:[10,11,9,10],tajna:[7,8,6,7],boss:[31,34,15,16]};
// pole na konci: jedna cesta nahoru a jeden hrob
function pole(){const s={id:0,bx:1,by:2,sir:1,typ:'start',dv:[],dal:0},b={id:1,bx:1,by:1,sir:2,typ:'boss',dv:[],dal:1},h={id:0,a:s,b,ax:1,ay:2,bx:1,by:1};s.dv.push(h);b.dv.push(h);return{M:[s,b],H:[h]}}
export const BOJ=['boj','straz','ukol','boss'];
// rozvržení: roste ze startu, boss je daleko, slepé konce dostanou zvláštní místnosti
function osnova(n){
 for(let pokus=0;pokus<400;pokus++){
  const g={},M=[],H=[],k=(x,y)=>x+','+y,vol=(x,y)=>x>=0&&y>=0&&x<BX&&y<BY&&!g[k(x,y)];
  const pridej=(x,y,sir=1)=>{const m={id:M.length,bx:x,by:y,sir,typ:'boj',dv:[]};for(let i=0;i<sir;i++)g[k(x+i,y)]=m;M.push(m);return m};
  const spoj=(a,b,ax,ay,bx,by)=>{const h={id:H.length,a,b,ax,ay,bx,by};H.push(h);a.dv.push(h);b.dv.push(h);return h};
  pridej(rn()<.5?0:BX-1,ri(0,BY-1)).typ='start';
  for(let p=0;p<300&&M.length<n;p++){
   const m=rn()<.55?M[M.length-1]:los(M);if(m.typ=='start'&&m.dv.length>1||m.dv.length>3)continue;
   const x=m.bx+ri(0,m.sir-1),[a,b]=los(SM),X=x+a,Y=m.by+b;if(!vol(X,Y))continue;
   const s=M.length>2&&rn()<.17&&M.filter(q=>q.sir>1).length<2&&(a>=0&&vol(X+1,Y)?1:0);spoj(m,pridej(X,Y,s?2:1),x,m.by,X,Y)}
  if(M.length<n)continue;
  const vz=()=>{const d=new Map([[M[0],0]]),f=[M[0]];for(const m of f)for(const h of m.dv){const o=h.a==m?h.b:h.a;if(!d.has(o)){d.set(o,d.get(m)+1);f.push(o)}}return d};
  let d=vz();const kam=[];for(const m of M)if(d.get(m)>=3&&m.sir==1)for(const[a,b]of SM){const X=m.bx+a,Y=m.by+b;for(const o of[0,-1])if(vol(X+o,Y)&&vol(X+o+1,Y))kam.push([d.get(m),m,X,Y,X+o])}
  if(!kam.length)continue;kam.sort((a,b)=>b[0]-a[0]+(rn()-.5));const[,m,X,Y,X0]=kam[0],bo=pridej(X0,Y,2);bo.typ='boss';spoj(m,bo,m.bx,m.by,X,Y);
  // okruhy, ať není nutné se pořád vracet
  for(const m of M)for(const[a,b]of[[1,0],[0,1]])for(let i=0;i<m.sir;i++){const o=g[k(m.bx+i+a,m.by+b)];if(!o||o==m||o==bo||m==bo||m.dv.some(h=>h.a==o||h.b==o)||rn()>.5)continue;spoj(m,o,m.bx+i,m.by,m.bx+i+a,m.by+b)}
  d=vz();const konce=mich(M.filter(m=>m.dv.length==1&&m.typ=='boj'&&m.sir==1)),ost=mich(M.filter(m=>m.dv.length>1&&m.typ=='boj'&&m.sir==1&&!m.dv.some(h=>h.a==bo||h.b==bo))),vez=f=>{const l=f&&konce.length?konce:ost.length?ost:konce;return l.pop()};
  for(const[t,f]of[['poklad',1],['kram',1],['udalost',0]]){const m=vez(f);if(m)m.typ=t}
  if(rn()<.5&&M.filter(q=>q.typ=='boj').length>4){const m=vez(1);if(m)m.typ=rn()<.5?'studna':'oltar'}
  // zamčená pokladna nesmí stát v cestě k ničemu jinému
  {const V=new Set([M[0]]),f=[M[0]];for(const m of f)for(const h of m.dv){const o=h.a==m?h.b:h.a;if(!V.has(o)&&o.typ!='poklad'&&o.typ!='boss'){V.add(o);f.push(o)}}if(M.some(m=>m.typ!='poklad'&&m.typ!='boss'&&!V.has(m))||!bo.dv.some(h=>V.has(h.a==bo?h.b:h.a)))continue}
  const boje=M.filter(m=>m.typ=='boj');if(boje.length<4||!M.some(m=>m.typ=='kram')||!M.some(m=>m.typ=='poklad'))continue;
  boje.sort((a,b)=>d.get(b)-d.get(a));const st=boje.find(m=>m.sir==1);if(st)st.typ='straz';const uk=los(M.filter(m=>m.typ=='boj'&&d.get(m)>1));if(uk)uk.typ='ukol';
  // tajná místnost za prasklou zdí
  const taj=[];for(const m of M)if(m!=bo&&m.typ!='start')for(let i=0;i<m.sir;i++)for(const[a,b]of SM)if(vol(m.bx+i+a,m.by+b))taj.push([m,m.bx+i,m.by,m.bx+i+a,m.by+b]);
  if(taj.length){const[m,ax,ay,bx,by]=los(taj),t=pridej(bx,by);t.typ='tajna';spoj(m,t,ax,ay,bx,by).tajna=1}
  for(const m of M)m.dal=d.get(m)??9;return{M,H}}
 return null}
// dojde hrdina do každé místnosti? (jemná mřížka po metru, prasklá zeď a mříže se počítají jako průchod)
function souvisla(S,MW,MH,M){const W=MW*2,H=MH*2,V=new Uint8Array(W*H),ob=S.ob.filter(o=>!o.plo&&o.hp>1e6),B=new Uint8Array(W*H);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const q=S.t[y*MW+x];if(q==0||q==6||q==8)for(const k of[0,1,W,W+1])B[y*2*W+x*2+k]=1}for(const o of ob){const r=o.r+.4;for(let z=Math.ceil(o.z-r-.5);z<=o.z+r-.5;z++)for(let x=Math.ceil(o.x-r-.5);x<=o.x+r-.5;x++)if(x>=0&&z>=0&&x<W&&z<H&&Math.hypot(x+.5-o.x,z+.5-o.z)<r)B[z*W+x]=1}
 const s=M[0],f=[Math.floor(s.z)*W+Math.floor(s.x)];V[f[0]]=1;while(f.length){const k=f.pop();for(const q of[k-1,k+1,k-W,k+W])if(q>=0&&q<W*H&&!V[q]&&!B[q]){V[q]=1;f.push(q)}}
 // každé dveře musí vést až do středu síně, jinak by mechanismus stál hned za nimi
 for(const m of M){if(!m.si)continue;const U=new Uint8Array(W*H),in_=k=>S.rm[(k/W>>1)*MW+(k%W>>1)]==m.id,g=[];for(let a=-3;a<4&&!g.length;a++)for(let b=-3;b<4;b++){const k=(Math.floor(m.z)+b)*W+Math.floor(m.x)+a;if(!B[k]&&in_(k)){g.push(k);U[k]=1;break}}while(g.length){const k=g.pop();for(const q of[k-1,k+1,k-W,k+W])if(q>=0&&q<W*H&&!U[q]&&!B[q]&&in_(q)){U[q]=1;g.push(q)}}
  for(const h of m.dv){if(h.tajna)continue;const q=m==h.L?h.od-1:h.po+1;let ok=0;for(let s=0;s<2&&!ok;s++){const[x,y]=h.osa=='x'?[q,h.c+s]:[h.c+s,q];for(const k of[0,1,W,W+1])if(U[y*2*W+x*2+k])ok=1}if(!ok)return false}}
 return M.every(m=>{for(let a=-2;a<3;a++)for(let b=-2;b<3;b++)if(V[(Math.floor(m.z)+b)*W+Math.floor(m.x)+a])return true;return false})}
// rozvržení, kterým se nedá projít, se zahodí a udělá znovu
export function kobka(S,MW,MH,patro,kde,O){
 // souvislé patro podle plánu; hlubiny a vedlejší patra zatím staví kobka
 if(!O&&PLANY[kde]&&!S.C.G?.hlub&&!globalThis.BEZ_PLANU){let K;for(let n=0;n<400;n++){S.ob=[];S.hroty=[];S.zar=[];S.tajne=[];K=PLANY[kde](S);if(!K.plan.chyba)return K}console.warn('plán patra nejde projít',K.plan.chyba)}
 if(O){S.ob=[];S.hroty=[];S.zar=[];S.tajne=[];return jedna(S,MW,MH,patro,kde,O)}let K;for(let n=0;n<60;n++){S.ob=[];S.hroty=[];S.zar=[];S.tajne=[];K=jedna(S,MW,MH,patro,kde);if(kde==6||souvisla(S,MW,MH,K.mist))break}return K}
// O = hotová osnova {M,H} vedlejšího patra (vedlejsi.js). Místnost si pak nese míry m.roz, téma m.temN a tvar m.tvar.
function jedna(S,MW,MH,patro,kde,O0){
 const t=S.t.fill(0),tem=S.tem.fill(0),rm=S.rm.fill(-1),P=kde,TT=TEMATA[P],i=(x,y)=>y*MW+x;S.pilire=new Set;S.opory=new Set;S.schranky=new Set;S.ob_t=[];S.port=null;S.m=[{id:0,x0:0,y0:0,x1:MW-1,y1:MH-1,typ:'boj'}];
 let O=O0||(kde==6?pole():null);while(!O)O=osnova(8+(rn()<.5?1:0));const{M,H}=O;let tm=mich([0,1,2,3]);
 // velké síně: na patře se půdorys neopakuje, zkouška se světlem nesmí mít díry v podlaze. Velký mechanismus mají jen dvě (na malém patře jedna), ostatní jsou volné arény na souboj.
 S.jamy0=[];{const l=M.filter(m=>BOJ.includes(m.typ)&&m.typ!='boss'),v=vyberSine(kde,l.length,mich,S.C.G&&(S.C.G.siB||(S.C.G.siB=[])));if(kde!=6&&!O0)for(const m of mich(l.slice()).slice(0,l.length>3?2:1)){let i=m.typ=='ukol'?v.findIndex(q=>!SINE[q].vod):0;if(i<0){i=0;v[0]='hrbitov'}m.si=v.splice(i,1)[0];m.zx=rn()<.5;m.zz=!SINE[m.si].zz0&&rn()<.5}}
 for(const m of M){
  const[a,b,c,d]=ROZ[m.typ]||ROZ.boj,w=m.roz?m.roz[0]:m.sir>1&&m.typ!='boss'?ri(35,40):ri(a,b),h=m.roz?m.roz[1]:m.sir>1&&m.typ!='boss'?15:ri(c,d),X=BW*m.bx+(BW*m.sir-w)/2,Y=BH*m.by+(BH-h)/2,vx=Math.max(0,(BW*m.sir-w)/2-2),vy=Math.max(0,(BH-h)/2-2);
  m.x0=Math.min(MW-w-1,Math.max(1,Math.round(X+(rn()-.5)*2*Math.min(1.4,vx))));m.y0=Math.min(MH-h-1,Math.max(1,Math.round(Y+(rn()-.5)*2*Math.min(1.2,vy))));m.x1=m.x0+w-1;m.y1=m.y0+h-1;m.w=w;m.h=h;if(!tm.length)tm=mich([0,1,2,3]);m.tem=m.temN??(kde==6?1:tm.pop());
  m.x=(m.x0+w/2)*TS;m.z=(m.y0+h/2)*TS;
  // tvar: obdélník, zkosené rohy, výklenky, nebo hrubý ovál u jeskyní
  const T=TT[m.tem],si=m.si&&SINE[m.si],tv=si||m.tvar?4:T.vz=='skala'?3:m.typ=='boss'?1:ri(0,2),c0=tv==1?2:tv==2?1:0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=Math.min(x,w-1-x),v=Math.min(y,h-1-y);if(m.tvar&&!m.tvar((x+.5)/w,(y+.5)/h,x,y)||si&&!si.tvar(m.zx?1-(x+.5)/w:(x+.5)/w,m.zz?1-(y+.5)/h:(y+.5)/h)||tv==1&&u+v<c0||tv==2&&u<1&&v<2||tv==3&&(Math.abs((x+.5)/w*2-1)**3.4+Math.abs((y+.5)/h*2-1)**3.4>1.03+(rn()-.5)*.1))continue;const k=i(m.x0+x,m.y0+y);t[k]=1;rm[k]=m.id;tem[k]=m.tem}}
 // ostrůvky, které s místností nesouvisejí, zmizí, jinak by v nich zůstali nepřátelé
 for(const m of M){const f=[i((m.x0+m.x1)>>1,(m.y0+m.y1)>>1)],V=new Set(f);if(t[f[0]]!=1)continue;while(f.length){const k=f.pop();for(const q of[k-1,k+1,k-MW,k+MW])if(!V.has(q)&&rm[q]==m.id&&t[q]==1){V.add(q);f.push(q)}}for(let y=m.y0;y<=m.y1;y++)for(let x=m.x0;x<=m.x1;x++){const k=i(x,y);if(rm[k]==m.id&&!V.has(k)){t[k]=0;rm[k]=-1}}}
 // chodby: dvě dlaždice široké, na obou koncích místo pro mříž
 for(const h of H){const{a,b}=h,vod=h.ay==h.by,r=[0,0];h.osa=vod?'x':'z';
  if(vod){const L=h.ax<h.bx?a:b,R=L==a?b:a,y0=Math.max(L.y0,R.y0)+1,y1=Math.min(L.y1,R.y1)-2;h.c=Math.round((y0+y1)/2+(rn()-.5)*Math.max(0,y1-y0)*.7);h.L=L;h.R=R;h.od=L.x1+1;h.po=R.x0-1}
  else{const L=h.ay<h.by?a:b,R=L==a?b:a,bx=h.ax,p0=BW*bx+3,p1=BW*(bx+1)-4,x0=Math.max(L.x0+1,R.x0+1,p0),x1=Math.min(L.x1-2,R.x1-2,p1);h.c=Math.round((x0+x1)/2+(rn()-.5)*Math.max(0,x1-x0)*.6);h.L=L;h.R=R;h.od=L.y1+1;h.po=R.y0-1}
  const D=(q,s)=>vod?i(q,h.c+s):i(h.c+s,q);h.k=[];
  for(let q=h.od;q<=h.po;q++)for(const s of r.keys()){const k=D(q,s);t[k]=2;rm[k]=-2;tem[k]=(q-h.od<(h.po-h.od)/2?h.L:h.R).tem;h.k.push(k)}
  for(const[m,q0,sm]of[[h.L,h.od-1,-1],[h.R,h.po+1,1]])for(const s of r.keys())for(let q=q0,n=0;n<9&&t[D(q,s)]!=1;q+=sm,n++){const k=D(q,s);t[k]=1;rm[k]=m.id;tem[k]=m.tem}
  // mříž u místnosti L a u místnosti R
  h.br=[[h.L,h.od],[h.R,h.po]].map(([m,q])=>({m,h,k:[D(q,0),D(q,1)],x:vod?(q+.5)*TS:(h.c+1)*TS,z:vod?(h.c+1)*TS:(q+.5)*TS,ry:vod?Math.PI/2:0,y:0,zav:0,zam:0}));
  if(h.tajna){const T=h.a.typ=='tajna'?h.a:h.b,g=h.br.find(g=>g.m!=T);h.zed=g.k;h.zedM=g.m;for(const k of g.k)t[k]=7;h.br=[]}
  h.lane=(m)=>{const q=m==h.L?h.od-1:h.po+1,s=m==h.L?-1:1,o=[];for(let n=0;n<4;n++)for(let u=-1;u<3;u++)o.push(vod?[q+s*n,h.c+u]:[h.c+u,q+s*n]);return o}}
 S.brany=H.flatMap(h=>h.br);
 // výzdoba a zařízení místností
 const r=S.m[0],zvM=O0||kde==6?null:mich(M.filter(m=>m.typ=='boj'&&!m.si))[0];
 for(const m of M){const T=TT[m.tem],vol=new Set,in_=(x,y)=>rm[i(x,y)]==m.id&&t[i(x,y)]==1;
  for(let y=m.y0+1;y<m.y1;y++)for(let x=m.x0+1;x<m.x1;x++)if([-1,0,1].every(a=>[-1,0,1].every(b=>in_(x+a,y+b))))vol.add(i(x,y));
  for(const h of m.dv)if(!h.tajna||m.typ=='tajna'||1)for(const[x,y]of h.lane(m))vol.delete(i(x,y));
  const sx=(m.x0+m.x1)>>1,sy=(m.y0+m.y1)>>1,vr=BOJ.includes(m.typ)?(m.typ=='boss'?99:m.typ=='ukol'?3:1):3;
  for(let y=-vr;y<=vr;y++)for(let x=-vr;x<=vr;x++)vol.delete(i(sx+x,sy+y));
  // je z průchodů všude dojít?
  const cely=()=>{const V=new Set,f=[i(sx,sy)];V.add(f[0]);while(f.length){const k=f.pop();for(const q of[k-1,k+1,k-MW,k+MW])if(!V.has(q)&&rm[q]==m.id&&t[q]==1){V.add(q);f.push(q)}}return m.dv.every(h=>{const q=m==h.L?h.od-1:h.po+1;return V.has(h.osa=='x'?i(q,h.c):i(h.c,q))})&&V.size>m.w*m.h*.3};
  if(m.si){const pred=S.ob.length,pz=S.zar.length,M_=vyrez(S,{x:m.x0,y:m.y0},m.w,m.h,T,[],r);M_.kde=kde;zrcadli(M_,m.zx,m.zz);for(const h of m.dv)for(const[x,y]of h.lane(m))if(t[i(x,y)]==1)t[i(x,y)]=9;SINE[m.si].f(M_);for(const h of m.dv)for(const[x,y]of h.lane(m))if(t[i(x,y)]==9)t[i(x,y)]=1;
   // regál stojí na řadě překážek
   for(const v of S.zar.slice(pz)){if(v.typ=='regal')for(let q=-v.dl/2+.7;q<=v.dl/2-.6;q+=1.3)S.ob.push({m:r.id,x:v.x+q,z:v.z,typ:'_',r:.72,hp:1e9,ry:0,s:1,zar:v});if(v.typ=='strop'||v.typ=='panev')S.ob.push({m:r.id,x:v.x,z:v.z,typ:'_',r:v.typ=='panev'?1.8:.8,hp:1e9,ry:0,s:1,zar:v});if(v.typ=='proud')S.ob.push({m:r.id,x:v.kx,z:v.kz,typ:'_',r:.5,hp:1e9,ry:0,s:1,zar:v});for(const[x,z,q]of OBST[v.typ]?.(v)||[])S.ob.push({m:r.id,x,z,typ:'_',r:q,hp:1e9,ry:0,s:1,zar:v})}
   for(const k of[...vol]){const x=k%MW,y=k/MW|0;if(t[k]!=1||[-1,0,1].some(a=>[-1,0,1].some(b=>t[i(x+a,y+b)]!=1))||S.ob.slice(pred).some(o=>Math.hypot(o.x-(x+.5)*TS,o.z-(y+.5)*TS)<o.r+2.4)||S.zar.slice(pz).some(v=>v.typ=='kyvadlo'&&Math.abs(v.z-(y+.5)*TS)<5||v.typ=='regal'&&Math.abs(v.x-(x+.5)*TS)<v.dl/2+1&&Math.abs(v.z-(y+.5)*TS)<5.5||v.typ=='panev'&&v.seg.some(([a,b,g,l])=>{const u=((x+.5)*TS-a)*Math.sin(g)+((y+.5)*TS-b)*Math.cos(g);return u>-2&&u<l+2&&Math.abs(((x+.5)*TS-a)*Math.cos(g)-((y+.5)*TS-b)*Math.sin(g))<2.6})||VOLNO[v.typ]?.(v,(x+.5)*TS,(y+.5)*TS)||v.typ=='strop'&&Math.hypot(v.x-(x+.5)*TS,v.z-(y+.5)*TS)<4.5)||S.jamy0.some(q=>Math.hypot(q[0]-(x+.5)*TS,q[1]-(y+.5)*TS)<3))vol.delete(k)}}
  if(BOJ.includes(m.typ)&&m.typ!='boss'&&!O0){/* zvon: na každém patře visí v jedné volné aréně, úder lopatou omráčí a odhodí všechny kolem (pasti.js) */if(m==zvM){const v=vyrez(S,{x:m.x0+(rn()<.5?Math.round(m.w*.24):Math.round(m.w*.7)),y:m.y0+Math.round(m.h*.36)},3,3,T,[],r);v.zar('zvon',.5,.5);const z=S.zar.at(-1);S.ob.push({m:r.id,x:z.x,z:z.z,typ:'_',r:.5,hp:1e9,ry:0,s:1,zar:z});for(const k of[...vol])if(Math.hypot((k%MW+.5)*TS-z.x,((k/MW|0)+.5)*TS-z.z)<5)vol.delete(k)}/* v aréně stojí nejvýš dva celky (v dlouhé tři), u mechanismu žádný: hlavní je místo na souboj */const cil=m.w*m.h*.06,nej=m.si?0:m.sir>1?3:2;let pl=0,kusu=0;const poc={};
   for(let p=0;p<44&&pl<cil&&kusu<nej;p++){const kl=Object.keys(T.cel).filter(q=>q!='portaly'&&q!='kobka'&&q!='uly'&&q!='plyny'&&!['lustry','zvonice','delo','propast','kanal','jezero'].includes(q)&&!(poc[q]&&CELKY[q].jen==1)&&!(m.typ=='ukol'&&['propast','jezero','kanal'].includes(q)));let z=rn()*kl.reduce((a,q)=>a+T.cel[q]/(1+2*(poc[q]||0)),0),n=kl[0];for(const q of kl)if((z-=T.cel[q]/(1+2*(poc[q]||0)))<0){n=q;break}
    const C=CELKY[n],a=Math.min(ri(...C.w),m.w-3),b=Math.min(ri(...C.h),5,m.h-3);if(a<C.w[0]||b<C.h[0])continue;const x=ri(m.x0+1,m.x1-a),y=ri(m.y0+1,m.y1-b);let ok=1;for(let q=0;q<b&&ok;q++)for(let c=0;c<a;c++)if(!vol.has(i(x+c,y+q))){ok=0;break}if(!ok)continue;
    const po=S.ob.length,pz=S.zar.length,pt=[],pr=S.ob_t.length,v=vyrez(S,{x,y},a,b,T,pt,r);C.f(v);
    if(!cely()){for(const k of pt)t[k]=1;S.ob=S.ob.slice(0,po);S.zar.length=pz;S.ob_t.length=pr;continue}
    poc[n]=(poc[n]||0)+1;kusu++;pl+=(a+1)*(b+1);for(let q=-1;q<=b;q++)for(let c=-1;c<=a;c++)vol.delete(i(x+c,y+q))}}
  // světla v rozích, drobnosti podél stěn
  const roh=[];for(let y=m.y0;y<=m.y1;y++)for(let x=m.x0;x<=m.x1;x++){if(!in_(x,y))continue;const l=!t[i(x-1,y)]||!t[i(x+1,y)],q=!t[i(x,y-1)]||!t[i(x,y+1)];if(l&&q)roh.push([x,y])}
  if(m.holo)continue;const lane=new Set(m.dv.flatMap(h=>h.lane(m).map(([x,y])=>i(x,y)))),rek=(x,y,typ,o)=>{if(!lane.has(i(x,y))&&S.volno(r,x,y))S.rek(r,(x+.5)*TS,(y+.5)*TS,typ,o)};
  {const sv=[];for(const[x,y]of mich(roh))if(sv.length<(m.typ=='boss'?6:BOJ.includes(m.typ)?3:4)&&sv.every(q=>Math.hypot(q[0]-x,q[1]-y)>5)){sv.push([x,y]);rek(x,y,S.S.vyb)}}/* lampy nestojí vedle sebe */
  if(m.typ=='boss')for(const f of[.3,.5,.7]){rek(Math.round(m.x0+m.w*f),m.y0,S.S.vyb);rek(Math.round(m.x0+m.w*f),m.y1,S.S.vyb)}
  for(let y=m.y0;y<=m.y1;y++)for(let x=m.x0;x<=m.x1;x++){if(!in_(x,y)||lane.has(i(x,y)))continue;const u=!t[i(x-1,y)]||!t[i(x+1,y)]||!t[i(x,y-1)];if(u&&rn()<(BOJ.includes(m.typ)?.04:.3))rek(x,y,rn()<.35?'urna':los(T.roz))}
  // volná aréna: nejvýš pět předmětů, ubírá se od středu, aby bylo kde bojovat (lampy a díly mechanismů zůstanou)
  if(BOJ.includes(m.typ)&&m.typ!='boss'&&!O0&&!m.si){const l=S.ob.filter(o=>o.typ!='_'&&!o.vyb&&!o.zar&&o.typ!='_'&&rm[i(o.x/TS|0,o.z/TS|0)]==m.id).sort((a,b)=>Math.hypot(b.x-m.x,b.z-m.z)-Math.hypot(a.x-m.x,a.z-m.z)).slice(m.sir>1?8:5);if(l.length){const z=new Set(l);S.ob=S.ob.filter(o=>!z.has(o))}}}
 const s=M[0];return{cx:s.x,cz:s.z,mista:[],mist:M,hrany:H,kobka:1}}
