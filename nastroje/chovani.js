// Měření chování nepřátel, část turnaje (turnaj.js chov=1). Každou desetinu vteřiny zařadí každého probuzeného nepřítele do 14 jednotek od hrdiny:
// u útočí nebo napřahuje, j jde k hrdinovi, k krouží či couvá (za 1,5 s bez útoku se hrdinovi nepřiblížil), s za 2 s se nepohnul o 0,5 (kromě těch, kdo na místě stát mají),
// o zotavení po ráně nebo útoku, p krátký přesun, b posledních 4 s v dosahu 9 jednotek neútočil, zvlášť x = střed ve zdi nebo v překážce, t = tělo blíž zdi, než je jeho vykreslená šířka, n = prolíná se s jiným.
// Souhrn: node nastroje/turnaj.js chov=soubor.jsonl [proti=starsi.jsonl]
window.CHOV=(()=>{const H=Math.hypot,STOJI=new Set(['plivac','varhanik','lihen']),VEN=new Set(['let','skok','drz','pres','pod']),KL=new Set(['jde']),ZO=new Set(['odd','omr','kleci']);let T=0,V={},hi=new WeakMap,F=null,tF=0,S0=null,uk=[];
// šířka těla, jak ji vidí hráč: postavy jsou shora o třetinu větší než mapa
const sir=e=>e.r*1.3;
const zed=(x,z,q)=>{const S=A.S;for(let y=Math.floor((z-q)/2);y<=Math.floor((z+q)/2);y++)for(let X=Math.floor((x-q)/2);X<=Math.floor((x+q)/2);X++)if(S.plna(X,y)){const a=Math.max(X*2,Math.min(X*2+2,x)),b=Math.max(y*2,Math.min(y*2+2,z));if(H(a-x,b-z)<q)return true}return false};
function krok(){const G=A.G,S=A.S;if(!G||G.stav!='hra'||!G.boj||G.boj.kon||G.mz)return;if((T+=1/90)<.1)return;T=0;const h=G.h,t=G.t;if((tF-=.1)<=0){tF=.3;F=S.pole(h.x,h.z,1,F||new Int16Array(S.t.length))}
 for(const e of G.foes){if(e.dead||e.sn>0||e.boss||e.jam||e.mir||e.klam||e.le)continue;let q=hi.get(e);if(!q)hi.set(e,q={p:[],bez:0});const d=H(e.x-h.x,e.z-h.z);if(d>14){q.p.length=0;q.bez=0;continue}
  const v=V[e.k]||(V[e.k]={c:0,u:0,j:0,k:0,s:0,o:0,p:0,x:0,t:0,n:0,b:0});v.c++;if(d<9&&!STOJI.has(e.k)){if((q.bez+=.1)>4&&KL.has(e.st))v.b++}else q.bez=0;q.p.push([e.x,e.z]);if(q.p.length>21)q.p.shift();
  // tělo proti zdem a překážkám
  if(!VEN.has(e.st)&&!(e.y>1.6&&e.k!='netopyr'&&e.k!='lebka')){const w=sir(e);if(S.plna(Math.floor(e.x/2),Math.floor(e.z/2))||S.blizko(e.x,e.z).some(o=>!o.plo&&H(o.x-e.x,o.z-e.z)<o.r)){v.x++;if(uk.length<40)uk.push(['x',e.k,e.st,+e.x.toFixed(1),+e.z.toFixed(1),G.kde])}else if(zed(e.x,e.z,w-.06)||S.blizko(e.x,e.z).some(o=>!o.plo&&H(o.x-e.x,o.z-e.z)<o.r+e.r-.06))v.t++;
   if(!e.mala&&G.foes.some(f=>f!=e&&!f.dead&&!(f.sn>0)&&!f.klam&&!f.mala&&!f.boss&&!VEN.has(f.st)&&H(f.x-e.x,f.z-e.z)<(e.r+f.r)*.9))v.n++}
  const st=e.st;/* rána, která ho právě žene zpátky, není jeho pohyb */if(ZO.has(st)||e.zm>0||H(e.kx,e.kz)>2){v.o++;q.p.length=1;q.p[0]=[e.x,e.z];continue}if(!KL.has(st)&&!(st=='uhyb'||st=='ustup'||st=='pres')){v.u++;q.bez=0;q.p.length=1;q.p[0]=[e.x,e.z];continue}
  if(STOJI.has(e.k)||e.k=='solna'&&e.vid){/* solná žena stojí, když se na ni hrdina dívá */v.p++;continue}
  const P=q.p,n=P.length,a=P[Math.max(0,n-7)],m=H(e.x-a[0],e.z-a[1]);/* jde k hrdinovi: za 0,6 s se přiblížil k jeho nynějšímu místu aspoň o třetinu ujeté dráhy, za rohem po cestě */
  let bl=false;if(m>.25){if(S.vidi(e.x,e.z,h.x,h.z)&&S.suse(e.x,e.z,h.x,h.z))bl=H(a[0]-h.x,a[1]-h.z)-d>m*.35;if(!bl){const i=(p)=>F[S.i(p[0]/2|0,p[1]/2|0)],o=P[Math.max(0,n-13)];bl=i([e.x,e.z])>=0&&(i([e.x,e.z])<i(a)||i([e.x,e.z])<i(o))&&!(S.vidi(e.x,e.z,h.x,h.z)&&S.suse(e.x,e.z,h.x,h.z))}}
  if(n>20&&H(e.x-P[0][0],e.z-P[0][1])<.5&&P.every(p=>H(p[0]-e.x,p[1]-e.z)<.6)){v.s++;if(uk.length<40)uk.push(['s',e.k,e.nz===1?'zed':e.nz?'vec':'',+e.x.toFixed(1),+e.z.toFixed(1),G.kde,+d.toFixed(1)]);continue}
  /* krouží: poslední 1,5 s neútočil a k nynějšímu místu hrdiny se za tu dobu nedostal blíž aspoň o 0,75 */
  if(n>15){const o=P[n-16],vi=S.vidi(e.x,e.z,h.x,h.z)&&S.suse(e.x,e.z,h.x,h.z),i=p=>F[S.i(p[0]/2|0,p[1]/2|0)];if(vi?H(o[0]-h.x,o[1]-h.z)-d<.75:!(i([e.x,e.z])>=0&&i([e.x,e.z])<i(o))){v.k++;if(uk.length<160&&Math.random()<.06)uk.push(['k',e.k,+e.x.toFixed(1),+e.z.toFixed(1),G.kde,'d'+d.toFixed(1),vi?'vidí':'cesta'+i([e.x,e.z])+'/'+i(o),'posun'+H(e.x-o[0],e.z-o[1]).toFixed(1),'rychl'+H(e.wx,e.wz).toFixed(1),e.pli?'plíží':'',e.rl?'obch':'',e.obj>t?'rozuz':'',e.gx!=null?'post':'','t'+e.t.toFixed(1),'mr'+(e.mr||0).toFixed(1),e.nz===1?'zed':e.nz?'vec':'',e.str>t?'rozh':'']);continue}}
  if(bl)v.j++;else v.p++}}
// hlídky a houfy, které o hrdinovi nevědí: z čeho má hráč dojem, že chodí proti zdi (s), a kdo stojí tělem ve zdi (x, t)
let T2=0;const hi2=new WeakMap;function klid(){const G=A.G,S=A.S;if(!G?.spi||G.stav!='hra'||(T2+=1/90)<.1)return;T2=0;const h=G.h;for(const e of G.spi){if(H(e.x-h.x,e.z-h.z)>18)continue;const v=V['(klid)']||(V['(klid)']={c:0,u:0,j:0,k:0,s:0,o:0,p:0,x:0,t:0,n:0,b:0});v.c++;let q=hi2.get(e);if(!q)hi2.set(e,q=[]);q.push([e.x,e.z,e.run]);if(q.length>12)q.shift();if(q.length>11&&q.every(p=>p[2]>.25)&&H(q[0][0]-e.x,q[0][1]-e.z)<.35)v.s++;else v.p++;
 if(S.plna(Math.floor(e.x/2),Math.floor(e.z/2))||S.blizko(e.x,e.z).some(o=>!o.plo&&H(o.x-e.x,o.z-e.z)<o.r)){v.x++;if(uk.length<160&&Math.random()<.05)uk.push(['x','klid',e.k,+e.x.toFixed(1),+e.z.toFixed(1),G.kde,S.dl(e.x/2|0,e.z/2|0),S.blizko(e.x,e.z).filter(o=>!o.plo&&H(o.x-e.x,o.z-e.z)<o.r).map(o=>o.typ+o.r).join()])}else if(zed(e.x,e.z,sir(e)-.06))v.t++}}
return{krok,klid,zacni(){V={};uk=[];hi=new WeakMap},konec:()=>({V,uk,pr:A.G.presN||0,prD:(A.G.presD||[]).slice(0,80)})}})();
{const k=A.krok;A.krok=(...a)=>{const r=k.apply(A,a);window.CHOV.krok();window.CHOV.klid();return r}}
