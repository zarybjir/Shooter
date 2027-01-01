// Mapa v rohu, přes obraz (Tab) a v pauze. Kreslí se jako rytina: jen zdi, voda a jámy náznakem a značky věcí, země zůstává prázdná.
// Obrys počítá `hrany` z dlaždic, které hráč viděl, hráze souvislých pater jdou podle vlastních čar. Nehybná část se drží v mezipaměti.
import{MISTA}from'./vlny.js';import{ODM}from'./posily.js';import{cesta}from'./ikony.js';
const{min,max,hypot,sin,cos,PI,round,floor}=Math;
export const novaMapa=()=>{for(const q of PAM)q.klic=null};
const KOST='#efe0bb',KOV='#a98f63',TMA='#080607',VODA='#7fb6d2',KREV='#c8685c';
// barvy druhů míst
const DRUH={start:['m_start','#bfb196'],poklad:['m_poklad','#ecc46c'],kram:['m_kram','#ecc46c'],udalost:['m_udalost','#c9b2ee'],oltar:['m_oltar','#ea7a70'],studna:['m_studna','#9ccfe8'],tajna:['m_tajna','#9adfc9'],boss:['m_boss','#ff8a66'],straz:['m_straz','#ffa872'],ukol:['m_ukol','#cfe6ff']};
const nah=k=>{const q=sin(k*127.1+311.7)*43758.5453;return q-floor(q)};
const znak=(x,k,X,Y,v,c)=>{x.save();x.translate(X-v/2,Y-v/2);x.scale(v/512,v/512);x.fillStyle=c;x.fill(cesta(k),'evenodd');x.restore()};

// ---- obrys: dlaždice splňující f jsou uvnitř, vrací lomené čáry v dlaždicích ----
// Schody po jedné dlaždici se změní v šikmou čáru, rohy delších stěn zůstanou ostré.
function hrany(W,H,f,kde){
 const F=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&f(y*W+x),dal=new Map,V=W+1,pr=(ax,ay,bx,by)=>{const k=ay*V+ax;let l=dal.get(k);if(!l)dal.set(k,l=[]);l.push(by*V+bx)};
 // vnitřek je vždy po pravé ruce
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(!f(k))continue;const z=(a,b)=>!F(a,b)&&kde(k,b*W+a,a<0||b<0||a>=W||b>=H);if(z(x,y-1))pr(x,y,x+1,y);if(z(x+1,y))pr(x+1,y,x+1,y+1);if(z(x,y+1))pr(x+1,y+1,x,y+1);if(z(x-1,y))pr(x,y+1,x,y)}
 const cil=new Map;for(const l of dal.values())for(const b of l)cil.set(b,(cil.get(b)||0)+1);
 const ven=[],jdi=z=>{const c=[z];let k=z,d=null;for(;;){const l=dal.get(k);if(!l?.length)break;let i=0;if(l.length>1&&d!=null)i=max(0,l.findIndex(b=>b-k!=d&&b-k!=-d));const b=l.splice(i,1)[0];d=b-k;k=b;c.push(k);if(k==z)break}return c};
 for(const k of[...dal.keys()])while((dal.get(k)?.length||0)>(cil.get(k)||0))ven.push(jdi(k));
 for(const k of[...dal.keys()])while(dal.get(k)?.length)ven.push(jdi(k));
 return ven.map(c=>{const P=c.map(k=>[k%V,k/V|0]),uz=c.length>3&&c[0]==c.at(-1),R=[P[0]];for(let i=1;i<P.length;i++){const a=R.at(-1),z=R.at(-2),b=P[i];if(z&&(a[0]-z[0])*(b[1]-a[1])==(a[1]-z[1])*(b[0]-a[0]))R[R.length-1]=b;else R.push(b)}
  const o=[],n=R.length-1;if(n<1)return null;const dl=i=>hypot(R[i+1][0]-R[i][0],R[i+1][1]-R[i][1]);if(!uz)o.push(R[0]);
  for(let i=0;i<n;i++){const L=dl(i),a=R[i],b=R[i+1],u=[(b[0]-a[0])/L,(b[1]-a[1])/L],pd=i?dl(i-1):uz?dl(n-1):9,po=i<n-1?dl(i+1):uz?dl(0):9;if(L<=2){if(n>2)o.push([(a[0]+b[0])/2,(a[1]+b[1])/2]);else o.push(a,b)}else{const q=pd<=2?min(1,L/3):0,r=po<=2?min(1,L/3):0;if(i||uz)o.push([a[0]+u[0]*q,a[1]+u[1]*q]);if(r)o.push([b[0]-u[0]*r,b[1]-u[1]*r])}}
  if(uz){let b=0,m=0;for(let i=0;i<o.length;i++){const q=o[(i+1)%o.length],d=hypot(q[0]-o[i][0],q[1]-o[i][1]);if(d>m){m=d;b=i}}const q=o[(b+1)%o.length],s=[(o[b][0]+q[0])/2,(o[b][1]+q[1])/2];return[s,...o.slice(b+1),...o.slice(0,b+1),s]}o.push(R[n]);return o}).filter(Boolean)}
// měkký tvar pro vodu a jámy
const obla=(L,n=2)=>L.map(l=>{for(let i=0;i<n;i++){const o=[];for(let j=1;j<l.length;j++){const a=l[j-1],b=l[j];o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}o.push(o[0]);l=o}return l});

// ---- nehybná část: zdi se šrafou, voda, jámy, drobnosti ----
const PAM=[{},{},{}];
function rytina(A,s,velka,r){const S=A.S,P=S.plan,W=S.mapT.image.width,H=S.mapT.image.height,N=W*H,kob=A.G.rez=='kobka',vz=P?k=>S.vis[k]>.9&&S.rm[k]>=0:kob?k=>!!S.vid?.[k]:()=>true;
 let h=round(s*64);for(let k=0;k<N;k++)if(vz(k))h=(h*31+k*7+S.t[k])|0;const M=PAM[velka?0:1];if(M.klic===h&&M.K==S.K&&M.r==r)return M.c;M.klic=h;M.K=S.K;M.r=r;const c=M.c||(M.c=document.createElement('canvas'));c.width=round(W*s)+2*r;c.height=round(H*s)+2*r;
 const x=c.getContext('2d');x.translate(r,r);x.lineJoin=x.lineCap='round';
 const bl=new Set;if(P)for(const{b,t}of P.cary)if(t!=9)for(const[u,v]of b){const X=u/2,Y=v/2;for(let j=floor(Y-.95);j<=Y+.95;j++)for(let i=floor(X-.95);i<=X+.95;i++)bl.add(j*W+i)}
 // kde místo stoji hráz, kreslí ji její čára, jinak zeď z dlaždic
 const zed=k=>{const t=S.t[k];return P?!t&&!(P.bezZdi.has(k)&&bl.has(k))||t==7:!t||t==6||t==7},pod=k=>vz(k)&&!zed(k)&&S.t[k],vid=(a,b)=>{const i=floor(a),j=floor(b);return i>=0&&j>=0&&i<W&&j<H&&pod(j*W+i)};
 // silné čáry: okraje a plné hráze, slabé: nízké zídky uvnitř
 const sil=hrany(W,H,k=>!!pod(k),(k,q,ven)=>ven||zed(q)),sla=[];
 if(P)for(const{b,otv,t}of P.cary){let l=[];const kam=t==9?sla:sil;for(const[u,v]of b){const X=u/2,Y=v/2,j=S.vis[floor(Y)*W+floor(X)]>.5&&!otv.some(q=>hypot(q[0]-u,q[1]-v)<q[2]);if(j)l.push([X,Y]);else{if(l.length>1)kam.push(l);l=[]}}if(l.length>1)kam.push(l)}
 const tv=q=>obla(hrany(W,H,k=>pod(k)&&S.t[k]==q,()=>1)),vod=tv(3),krv=tv(4),jam=tv(8),DO=P?1.7:.8;
 const tah=(L,w,cl,al=1)=>{x.globalAlpha=al;x.strokeStyle=cl;x.lineWidth=w;x.beginPath();for(const l of L){x.moveTo(l[0][0]*s,l[0][1]*s);for(let i=1;i<l.length-1;i++){const a=l[i],b=l[i+1];if(hypot(b[0]-a[0],b[1]-a[1])<1.3&&i<l.length-2)x.quadraticCurveTo(a[0]*s,a[1]*s,(a[0]+b[0])/2*s,(a[1]+b[1])/2*s);else x.lineTo(a[0]*s,a[1]*s)}const z=l.at(-1);x.lineTo(z[0]*s,z[1]*s)}x.stroke();x.globalAlpha=1},
 // kroky po čáře: bod, normála, pořadí
 po=(L,kr,f)=>{let n=0;for(const l of L){let zb=kr/2;for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],d=hypot(b[0]-a[0],b[1]-a[1]);if(!d)continue;const u=(b[0]-a[0])/d,v=(b[1]-a[1])/d;while(zb<d){f(a[0]+u*zb,a[1]+v*zb,v,-u,n++);zb+=kr}zb-=d}}};
 const u=velka?1:.9,z=max(1,s/11);
 // stín pod čarami, ať jsou čitelné i přes světlou podlahu
 x.save();x.shadowColor='#000';x.shadowBlur=s*1.1;tah(sil,5*z*u,TMA,.85);x.restore();tah(sla,3.4*z*u,TMA,.5);
 // šrafa na straně, kde nic není
 x.lineCap='butt';const ven=(a,b,p,q)=>{const e=vid(a+p*DO,b+q*DO),g=vid(a-p*DO,b-q*DO);return e==g?0:e?-1:1},kr=velka?.3:.46;
 for(const[od,del,al,w]of[[0,1,.5,1],[.5,.5,.42,.9]]){x.globalAlpha=al;x.strokeStyle=KOV;x.lineWidth=w*z;x.beginPath();po(sil,kr,(a,b,p,q,n)=>{const k=ven(a,b,p,q);if(!k)return;/* délka se vlní pomalu, čárky jsou skoro rovnoběžné */const d=del*(velka?.95:.8)*(.62+.3*sin(a*.9+b*.7)+.18*sin(a*2.3-b*1.9)+.14*nah(n+od*7)),sk=.28;a-=q*od*kr;b+=p*od*kr;x.moveTo((a+p*k*.17)*s,(b+q*k*.17)*s);x.lineTo((a+(p*k-q*sk)*d)*s,(b+(q*k+p*sk)*d)*s)});x.stroke()}x.globalAlpha=1;
 // jámy: okraj a krátké čárky dovnitř
 tah(jam,1.5*z,'#b59a72',.8);x.globalAlpha=.55;x.strokeStyle='#b59a72';x.lineWidth=z;x.beginPath();po(jam,.5,(a,b,p,q,n)=>{const d=.35+.55*nah(n);x.moveTo(a*s,b*s);x.lineTo((a-p*d)*s,(b-q*d)*s)});x.stroke();x.globalAlpha=1;
 // voda: břeh a vlnky
 for(const[L,t,cl]of[[vod,3,VODA],[krv,4,KREV]])if(L.length){tah(L,1.3*z,cl,.6);x.globalAlpha=.5;x.strokeStyle=cl;x.lineWidth=z;x.beginPath();for(let k=0;k<N;k++)if(S.t[k]==t&&pod(k)&&nah(k)<.2&&S.t[k+1]==t&&S.t[k-1]==t){const a=(k%W+.1)*s,b=((k/W|0)+.3+.5*nah(k+9))*s,d=s*.42;x.moveTo(a-d,b);x.quadraticCurveTo(a-d/2,b-d*.5,a,b);x.quadraticCurveTo(a+d/2,b+d*.5,a+d,b)}x.stroke();x.globalAlpha=1}
 x.lineCap='round';tah(sla,1.3*z*u,'#cbb688',.62);tah(sil,2.5*z*u,KOST,.96);
 // vnitřní tenká linka dělá ze zdi zeď, ne jen čáru
 if(velka){x.globalAlpha=.3;x.strokeStyle=KOST;x.lineWidth=.8*z;x.beginPath();po(sil,.25,(a,b,p,q,n)=>{const k=-ven(a,b,p,q);if(!k||n%9==8)return;x.moveTo((a+p*k*.34-q*.13)*s,(b+q*k*.34+p*.13)*s);x.lineTo((a+p*k*.34+q*.13)*s,(b+q*k*.34-p*.13)*s)});x.stroke();x.globalAlpha=1}
 // pilíře a velké překážky
 x.fillStyle=KOV;x.globalAlpha=.75;if(P)for(const k of S.pilire||[])if(vz(k)&&S.t[k]==6&&[1,-1,W,-W].every(d=>S.t[k+d]&&S.t[k+d]!=6)){x.beginPath();x.arc((k%W+.5)*s,((k/W|0)+.5)*s,s*.5,0,7);x.fill()}x.globalAlpha=1;
 return c}

// ---- značky: jednotné medailony, které si nelezou do sebe ----
class Znacky{constructor(x,s,velka){this.x=x;this.s=s;this.v=velka;this.l=[];this.r=s*(velka?1.45:1.75)}
 dej(k,X,Y,v,c,o={}){const r=this.r*v;const q=this.l.find(q=>q.k==k&&hypot(q.X-X,q.Y-Y)<r);if(q)return;this.l.push({k,X,Y,x0:X,y0:Y,r,c,...o})}
 kresli(){const{x,l}=this;for(let n=0;n<14;n++)for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const a=l[i],b=l[j],m=a.r+b.r+1.5;let dx=b.X-a.X,dy=b.Y-a.Y,d=hypot(dx,dy);if(d>=m)continue;if(d<.01){dx=1;dy=.3;d=1}const p=(m-d)/d*.5,qa=a.pev?0:b.pev?2:1,qb=b.pev?0:a.pev?2:1;a.X-=dx*p*qa;a.Y-=dy*p*qa;b.X+=dx*p*qb;b.Y+=dy*p*qb}
  for(const q of l){const{X,Y,r,c}=q;x.save();x.globalAlpha=q.al??1;if(hypot(X-q.x0,Y-q.y0)>r*.9){x.strokeStyle=c;x.globalAlpha*=.5;x.lineWidth=1;x.beginPath();x.moveTo(q.x0,q.y0);x.lineTo(X,Y);x.stroke();x.globalAlpha=q.al??1}
   x.shadowColor='#000c';x.shadowBlur=r*.5;const g=x.createRadialGradient(X,Y-r*.4,r*.1,X,Y,r);g.addColorStop(0,'#2b2320');g.addColorStop(1,'#0d0a0a');x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.shadowBlur=0;
   x.strokeStyle=c;x.lineWidth=max(1,r*.085);x.globalAlpha*=.9;x.beginPath();x.arc(X,Y,r,0,7);x.stroke();if(q.hl){x.lineWidth=max(.8,r*.05);x.beginPath();x.arc(X,Y,r*1.2,0,7);x.stroke();x.fillStyle=c;for(let i=0;i<8;i++){const a=i*PI/4;x.beginPath();x.arc(X+sin(a)*r*1.2,Y+cos(a)*r*1.2,r*.075,0,7);x.fill()}}x.globalAlpha=q.al??1;
   znak(x,q.k,X,Y,r*1.3,c);if(q.zam){const zr=r*.46,a=X+r*.74,b=Y-r*.74;x.fillStyle='#0d0a0a';x.beginPath();x.arc(a,b,zr,0,7);x.fill();x.strokeStyle='#ffdf9a';x.lineWidth=max(.8,r*.05);x.stroke();znak(x,'zamek',a,b,zr*1.25,'#ffdf9a')}x.restore()}}
 // jméno místa na volném kousku pod středem
 jmeno(t,X,Y,c,al=.8){const{x,s,l}=this,v=max(11,s*1.25);x.font=`600 ${v}px Alegreya,Georgia,serif`;x.letterSpacing=v*.05+'px';const w=x.measureText(t).width/2+3,ob=this.jm||(this.jm=[]);for(const[a,b]of[[0,0],[0,2.6],[0,-2.6],[0,4.4],[0,-4.4],[3,1.5],[-3,1.5]]){const A=X+a*s,B=Y+b*s;if(l.some(q=>Math.abs(q.X-A)<w+q.r&&Math.abs(q.Y-B)<v*.6+q.r)||ob.some(q=>Math.abs(q[0]-A)<w+q[2]&&Math.abs(q[1]-B)<v*1.2))continue;ob.push([A,B,w]);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=v*.3;x.strokeStyle='#060405';x.globalAlpha=.75;x.strokeText(t,A,B);x.globalAlpha=al;x.fillStyle=c;x.fillText(t,A,B);break}x.globalAlpha=1;x.letterSpacing='0px'}}

function sipka(A,x,px,py,r){const h=A.G.h;x.save();x.translate(px,py);const g=x.createRadialGradient(0,0,0,0,0,r*3.4);g.addColorStop(0,'#ffe9b855');g.addColorStop(1,'#ffe9b800');x.fillStyle=g;x.beginPath();x.arc(0,0,r*3.4,0,7);x.fill();x.rotate(-(A.fp?A.yaw:h.a)+PI);x.lineJoin='round';x.beginPath();x.moveTo(0,-r*1.5);x.lineTo(r,r*1.15);x.lineTo(0,r*.55);x.lineTo(-r,r*1.15);x.closePath();x.strokeStyle=TMA;x.lineWidth=r*.7;x.stroke();x.fillStyle='#fffaf0';x.fill();x.restore()}
const krizek=(x,X,Y,r,c)=>{x.lineCap='round';for(const[w,q]of[[r*.95,TMA],[r*.42,c]]){x.strokeStyle=q;x.lineWidth=w;x.beginPath();x.moveTo(X-r,Y-r);x.lineTo(X+r,Y+r);x.moveTo(X+r,Y-r);x.lineTo(X-r,Y+r);x.stroke()}};
const tecka=(x,X,Y,r,c)=>{x.fillStyle=TMA;x.beginPath();x.arc(X,Y,r*1.55,0,7);x.fill();x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};

export function kresliMapu(A,cv,velka){const G=A.G,S=A.S,kob=G.rez=='kobka';if(!S.mapT||kob&&!G.mist)return;
 const x=cv.getContext('2d'),W=cv.width,H=cv.height,h=G.h,mw=S.mapT.image.width,mh=S.mapT.image.height,P=kob&&S.plan,s=velka||!kob?min(W/(mw+1),H/(mh+1)):P?min(W/46,H/33):min(W/56,H/40),cel=velka||!kob,ox=W/2-(cel?mw/2:h.x/2)*s,oy=H/2-(cel?mh/2:h.z/2)*s,X=a=>a*s+ox,Y=a=>a*s+oy,zx=a=>X(a/2),zy=a=>Y(a/2),r=round(s*2);
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.drawImage(rytina(A,s,velka,r),ox-r,oy-r);
 const Z=new Znacky(x,s,velka),zn=(k,a,b,v,c,o)=>Z.dej(k,zx(a),zy(b),v,c,o);
 if(kob){
  // místnost, o které hráč jen ví: čárkovaný obrys
  if(!P)for(const m of G.mist){if(!m.zn||m.vid)continue;x.strokeStyle=KOV;x.globalAlpha=.6;x.lineWidth=max(1,s*.13);x.setLineDash([s*.9,s*.7]);x.strokeRect(X(m.x0),Y(m.y0),m.w*s,m.h*s);x.setLineDash([]);x.globalAlpha=1}
  // zavřené průchody
  for(const g of S.brany||[])if((g.zam||g.zav)&&(S.vid?.[g.k[0]]||S.vid?.[g.k[1]])){const a=zx(g.x),b=zy(g.z),q=s*1.5;for(const[w,c]of[[s*.75,TMA],[s*.36,g.zam?'#ffcf70':'#d8c9a4']]){x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.beginPath();if(g.osa=='x'){x.moveTo(a,b-q);x.lineTo(a,b+q)}else{x.moveTo(a-q,b);x.lineTo(a+q,b)}x.stroke()}}
  const zamc=m=>S.brany?.some(g=>g.m==m&&g.zam),vid=(a,b)=>!S.vid||S.vid[S.i(a/2|0,b/2|0)];
  for(const m of G.mist){if(!m.zn&&!m.vid||m.typ=='vedl')continue;const D=DRUH[m.typ],hot=m.stav=='hotovo';
   if(m.typ=='boss'){if(!hot)zn(D[0],m.x,m.z,1.75,D[1],{pev:1,hl:1,zam:zamc(m)})}
   else if(m.typ=='start'){if(m!=G.m&&!P)zn(D[0],m.x,m.z,.85,D[1],{al:.6})}
   else if(m.typ=='boj'||m.typ=='straz'&&P||m.typ=='ukol'&&P){if(!P&&!m.utop&&!hot){const o=ODM[m.odm];if(A.zv.skryto())zn('oko_p',m.x,m.z,1.1,'#b8b0d0');else if(o)zn(o[2],m.x,m.z,1.25,o[3])}}
   else if(D){const ziv=m.typ=='kram'||!hot&&(m.stav=='nova'||m.stav=='boj')||G.body.some(q=>q.m==m&&!q.pryc);if((m.typ=='straz'||m.typ=='ukol')&&hot)continue;zn(D[0],m.x,m.z,1.3,D[1],{al:ziv?1:.4,zam:zamc(m)})}
   if(!P&&m.vlastni&&(!hot||S.ob.some(o=>o.vlastni)))zn('ukol_hrob',m.x+m.w-5,m.z-m.h+5,.9,'#ffffff')}
  if(P)for(const b of G.body){if(b.pryc||!vid(b.x,b.z))continue;if(b.typ=='odmena')zn(ODM[b.odm][2],b.x,b.z,1,ODM[b.odm][3]);else if(b.typ=='truhla')zn('m_poklad',b.x,b.z,.95,'#ecc46c');else if(b.typ=='studna'||b.typ=='oltar')zn(DRUH[b.typ][0],b.x,b.z,1.1,DRUH[b.typ][1])}
  for(const b of G.body)if(b.typ=='sestup'&&!b.pryc&&vid(b.x,b.z))zn('schody',b.x,b.z,1.35,'#a9ecc2',{hl:1});
  if(P){for(const q of A.pl.cile())if(q.m?.zn||q.m?.vid||q.vzdy)zn(q.ik,q.x,q.z,1.2,'#ffe9b8',{hl:1});for(const b of G.body)if(b.ik&&!b.pryc&&(b.m?.zn||b.m?.vid))zn(b.ik,b.x,b.z,1.1,b.c||'#a9ecc2')}
  else A.zv.mapa(x,X,Y,s,(_,k,a,b,v,c)=>Z.dej(k,a,b,min(1.15,v/s/4),c),velka);
  for(const o of S.ob)if(o.typ=='hrob'&&!o.prazdny&&vid(o.x,o.z)){if(o.vlastni)zn('ukol_hrob',o.x,o.z,1,'#ffffff');else krizek(x,zx(o.x),zy(o.z),s*(velka?.42:.55),o.ukol?'#cfe6ff':'#d9c9a2')}
  Z.kresli();Z.l.push({X:zx(h.x),Y:zy(h.z),r:s*1.6});
  if(velka)for(const m of G.mist)if(m.vid&&m.n&&P)Z.jmeno(m.n,zx(m.x),zy(m.z)+(m.typ=='boss'?s*3.6:0),m==G.m?'#fff3d4':'#d3c19a',m==G.m?1:.72);
  if(G.boj)for(const e of G.foes)if(!(e.sn>0)&&!e.klam&&!e.dead)tecka(x,zx(e.x),zy(e.z),s*(e.boss||e.elit||e.cil?.62:.34),e.boss||e.elit||e.cil?'#ff9a4a':'#ff6a58')
 }else{
  if(A.fp){const a=A.yaw,q=velka?s*7:s*11;x.fillStyle='#e2d6bd33';x.beginPath();x.moveTo(zx(h.x),zy(h.z));x.lineTo(zx(h.x)+sin(a-.6)*q,zy(h.z)+cos(a-.6)*q);x.lineTo(zx(h.x)+sin(a+.6)*q,zy(h.z)+cos(a+.6)*q);x.fill()}
  const IK={truhla:'truhla',oltar:'m_oltar',hrobka:'m_straz',kruh:'ukol_obrad',studna:'m_studna'};for(const b of G.body)if(MISTA[b.typ])zn(IK[b.typ]||'hvezda',b.x,b.z,velka?1.3:1.6,MISTA[b.typ][3],{n:velka&&MISTA[b.typ][0]});if(G.ukol?.typ=='obrad')zn('ukol_obrad',G.ukol.x,G.ukol.z,1.5,'#cfe6ff',{hl:1});
  for(const o of S.ob)if(o.typ=='hrob'&&!o.prazdny){if(o.vlastni)zn('ukol_hrob',o.x,o.z,1,'#ffffff');else krizek(x,zx(o.x),zy(o.z),s*(velka?.45:.7),o.ukol?'#cfe6ff':'#d9c9a2')}
  for(const j of G.jamy)tecka(x,zx(j.x),zy(j.z),s*.5,j.p.length?'#a9ecc2':'#8a7656');Z.kresli();for(const q of Z.l)if(q.n)Z.jmeno(q.n,q.X,q.Y+q.r+s*1.1,q.c,.95);
  for(const e of G.foes)if(e.k=='lihen'||e.boss||e.elit||e.cil)tecka(x,zx(e.x),zy(e.z),s*.8,e.cil?'#cfe6ff':e.k=='lihen'?'#ff3a5a':'#ff8a4a');else if(!velka&&e.sn<=0)tecka(x,zx(e.x),zy(e.z),s*.35,'#ff6a5a')}
 sipka(A,x,zx(h.x),zy(h.z),velka?s*.85:s*1.1);
 // mapa v rohu se do okrajů vytrácí, nemá rám
 if(!velka){x.globalCompositeOperation='destination-in';const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#000');g.addColorStop(.72,'#000');g.addColorStop(1,'#0000');x.fillStyle=g;x.setTransform(W/2,0,0,H/2,W/2,H/2);x.fillRect(-1,-1,2,2);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over'}}
