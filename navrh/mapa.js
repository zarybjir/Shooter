// Mapa v rohu a v pauze. Kobka: místnosti s ikonou toho, co v nich je; neprozkoumané jen obrysem. Vlny: celá krajina s místy zájmu.
import{MISTA}from'./vlny.js';import{ODM}from'./posily.js';import{cesta}from'./ikony.js';
const BZ={bridlice:'#4c535c',trava:'#404c36',dlazba:'#6c665f',prkna:'#5c4838',desky:'#4c554a',cihly:'#3f484e',jeskyne:'#4a4448',piskovec:'#7a6749',mramor:'#706661',parkety:'#684c32',zrcadlo:'#303a4c',krvava:'#5c3b38',dlazbaV:'#3f5250',bahno:'#4c5644',sul:'#a08a88',plechy:'#4a4642',snih:'#c8d4e4',louka:'#36452e',sterk:'#857c6c'};let pod=null,podS=null;
export const novaMapa=()=>podS=null;
const ikona=(x,k,X,Y,v,c)=>{x.save();x.translate(X-v/2,Y-v/2);x.scale(v/512,v/512);x.lineWidth=60;x.strokeStyle='#0a0807';x.lineJoin='round';x.stroke(cesta(k));x.fillStyle=c;x.fill(cesta(k),'evenodd');x.restore()};
// barvy druhů místností
const DRUH={start:['m_start','#bfb196'],poklad:['m_poklad','#e6b860'],kram:['m_kram','#e6b860'],udalost:['m_udalost','#c4a8ec'],oltar:['m_oltar','#e06a62'],studna:['m_studna','#8ec4e0'],tajna:['m_tajna','#8fd8c0'],boss:['m_boss','#ff7a5a'],straz:['m_straz','#ff9a5a'],ukol:['m_ukol','#cfe6ff']};
function kobka(A,cv,velka){const G=A.G,x=cv.getContext('2d'),W=cv.width,H=cv.height,h=G.h,s=velka?Math.min(W/92,H/66):Math.min(W/60,H/43),mx=velka?46:h.x/2,my=velka?33:h.z/2,ox=W/2-mx*s,oy=H/2-my*s,X=a=>a*s+ox,Y=a=>a*s+oy;x.clearRect(0,0,W,H);
 for(const e of G.hrany){if(!e.vid||e.tajna&&!e.vid)continue;const a=e.L,b=e.R;x.strokeStyle='#5a4d3e';x.lineWidth=2.4*s;x.beginPath();if(e.osa=='x'){x.moveTo(X(a.x1),Y(e.c+1));x.lineTo(X(b.x0+1),Y(e.c+1))}else{x.moveTo(X(e.c+1),Y(a.y1));x.lineTo(X(e.c+1),Y(b.y0+1))}x.stroke()}
 for(const m of G.mist){if(!m.zn&&!m.vid)continue;const a=X(m.x0),b=Y(m.y0),w=m.w*s,v=m.h*s,tu=m==G.m;x.fillStyle=m.vid?tu?'#6b5a45':m.stav=='nova'?'#4a2f2a':'#3d342b':'#1c1713';x.fillRect(a,b,w,v);x.lineWidth=velka?3:tu?4:2.5;x.strokeStyle=tu?'#ffdf9a':m.vid?'#8a7650':'#6a5a42';x.setLineDash(m.vid?[]:[s*1.2,s]);x.strokeRect(a,b,w,v);x.setLineDash([]);
  const vel=velka?s*6.4:s*7.6,cx=a+w/2,cy=b+v/2,D=DRUH[m.typ]||['hvezda','#a9ecc2'];
  if(m.typ=='vedl');else if(m.typ=='boj'){if(m.utop);else if(m.stav!='hotovo'){const o=ODM[m.odm];if(A.zv.skryto())ikona(x,'oko_p',cx,cy,vel*.72,'#b8b0d0');else ikona(x,o[2],cx,cy,vel*.82,o[3])}}
  else if(m.typ=='straz'||m.typ=='ukol'||m.typ=='boss'){if(m.stav!='hotovo')ikona(x,D[0],cx,cy,vel,D[1])}
  else if(m.typ=='start'){if(!tu)ikona(x,D[0],cx,cy,vel*.7,'#8a7a60')}
  else{const zb=G.body.some(q=>q.m==m);ikona(x,D[0],cx,cy,vel*.9,zb||m.typ=='kram'?D[1]:'#6a5d49')}
  if(m.vlastni&&m.stav!='hotovo'||m.vlastni&&A.S.ob.some(o=>o.vlastni))ikona(x,'ukol_hrob',a+w-s*2.2,b+s*2.2,s*4.6,'#ffffff');
  if(m.typ=='poklad'&&A.S.brany.some(g=>g.m==m&&g.zam))ikona(x,'zamek',a+w-s*2,b+s*2,s*4.4,'#ffdf9a')}
 A.zv.mapa(x,X,Y,s,ikona,velka);
 if(G.boj)for(const e of G.foes)if(!(e.sn>0)&&!e.klam){x.fillStyle=e.boss||e.elit||e.cil?'#ff9a4a':'#ff5a4a';const q=(e.boss||e.elit||e.cil?1.1:.55)*s;x.fillRect(X(e.x/2)-q,Y(e.z/2)-q,q*2,q*2)}
 if(G.m)for(const o of A.S.ob)if(o.typ=='hrob'&&!o.prazdny&&A.S.mist(o.x,o.z)>=0&&G.mist[A.S.mist(o.x,o.z)].vid)ikona(x,o.vlastni?'ukol_hrob':'lopata',X(o.x/2),Y(o.z/2),s*(velka?2.6:3.4),'#d8cbb0');
 sipka(A,x,X(h.x/2),Y(h.z/2),velka?s*.95:s*1.5)}
function sipka(A,x,px,py,r){const h=A.G.h;x.save();x.translate(px,py);x.rotate(-(A.fp?A.yaw:h.a)+Math.PI);x.fillStyle='#0a0807';x.beginPath();x.moveTo(0,-r*1.7);x.lineTo(r*1.25,r*1.35);x.lineTo(-r*1.25,r*1.35);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(0,-r*1.15);x.lineTo(r*.8,r*.95);x.lineTo(-r*.8,r*.95);x.fill();x.restore()}
function podklad(A){const S=A.S;if(podS==S.K&&pod?.pocet===S.bourano.size)return pod;podS=S.K;const W=S.mapT.image.width,H=S.mapT.image.height,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');for(let y=0;y<H;y++)for(let i=0;i<W;i++){const k=y*W+i,q=S.t[k];if(!q)continue;x.fillStyle=q==6&&S.schranky.has(k)?'#ffbb50':q==6?'#141012':q==8?'#070506':q==3?'#44687a':q==4?'#8a3e36':BZ[S.TT[S.tem[k]].zem];x.fillRect(i,y,1,1)}c.pocet=S.bourano.size;return pod=c}
function krajina(A,cv,velka){const G=A.G,S=A.S,x=cv.getContext('2d'),W=cv.width,H=cv.height,p=podklad(A),s=Math.min(W/p.width,H/p.height),ox=(W-p.width*s)/2,oy=(H-p.height*s)/2,X=a=>a/2*s+ox,Y=a=>a/2*s+oy;x.clearRect(0,0,W,H);x.imageSmoothingEnabled=false;x.shadowColor='#0b090a';x.shadowBlur=s;x.drawImage(p,ox,oy,p.width*s,p.height*s);x.shadowBlur=0;const h=G.h;
 if(A.fp){const a=A.yaw,q=velka?s*7:s*11;x.fillStyle='#e2d6bd55';x.beginPath();x.moveTo(X(h.x),Y(h.z));x.lineTo(X(h.x)+Math.sin(a-.6)*q,Y(h.z)+Math.cos(a-.6)*q);x.lineTo(X(h.x)+Math.sin(a+.6)*q,Y(h.z)+Math.cos(a+.6)*q);x.fill()}else if(!velka){const o=A.po;x.strokeStyle='#e2d6bd55';x.lineWidth=2;x.strokeRect(X(h.x-o.hw),Y(h.z-o.hh),o.hw*s,o.hh*s)}
 const r=velka?s*1.1:s*1.7,tec=(a,b,q,c)=>{x.fillStyle='#0b090a';x.beginPath();x.arc(X(a),Y(b),q+2.5,0,7);x.fill();x.fillStyle=c;x.beginPath();x.arc(X(a),Y(b),q,0,7);x.fill()};
 for(const e of G.foes)if(e.k=='lihen')tec(e.x,e.z,r,'#ff3a5a');else if(e.boss||e.elit||e.cil)tec(e.x,e.z,r*1.2,e.cil?'#cfe6ff':'#ff5a2a');else if(!velka&&e.sn<=0){x.fillStyle='#ff6a5a';x.fillRect(X(e.x)-1.5,Y(e.z)-1.5,3,3)}
 for(const o of S.ob)if(o.typ=='hrob'&&!o.prazdny)ikona(x,o.vlastni?'ukol_hrob':'lopata',X(o.x),Y(o.z),s*(velka?2.8:4),o.ukol?'#cfe6ff':'#e2d6bd');for(const j of G.jamy)tec(j.x,j.z,r*.8,j.p.length?'#a9ecc2':'#5a4a3a');
 if(G.ukol?.typ=='obrad')tec(G.ukol.x,G.ukol.z,r*1.6,'#cfe6ff');
 const IK={truhla:'truhla',oltar:'m_oltar',hrobka:'m_straz',kruh:'ukol_obrad',studna:'m_studna'};
 for(const b of G.body){const c=MISTA[b.typ][3];ikona(x,IK[b.typ]||'hvezda',X(b.x),Y(b.z),s*(velka?3.6:5.4),c);if(velka){x.font=`800 ${Math.round(s*1.8)}px Alegreya,serif`;x.textAlign='center';x.lineWidth=5;x.strokeStyle='#0b090a';x.strokeText(MISTA[b.typ][0],X(b.x),Y(b.z)-s*2.4);x.fillStyle=c;x.fillText(MISTA[b.typ][0],X(b.x),Y(b.z)-s*2.4)}}
 tec(h.x,h.z,velka?s*.9:s*1.3,'#fff')}
// souvislé patro: skutečný půdorys s hrázemi podle čar, neznámé chybí
const Q=8;let plC=null,plK=null,plN=-1;
function pudorys(A){const S=A.S,P=S.plan,n=(S.visN||0)+S.bourano.size*1e3;if(plC&&plK==S.K&&plN==n)return plC;plK=S.K;plN=n;const c=plC||(plC=document.createElement('canvas'));c.width=92*Q;c.height=66*Q;const x=c.getContext('2d'),vz=k=>S.vis[k]>.9&&S.rm[k]>=0;
 for(let k=0;k<92*66;k++){if(!vz(k))continue;const q=S.t[k],X=k%92*Q,Y=(k/92|0)*Q;if(!q)continue;x.fillStyle=q==8?'#0a0809':q==3?'#31566b':q==6&&!P.bezZdi.has(k)?'#171316':BZ[S.TT[S.tem[k]].zem]||'#5a5148';x.fillRect(X-.5,Y-.5,Q+1,Q+1)}
 // zdi budov na rozhraní podlahy a ničeho
 x.strokeStyle='#d8c39a';x.lineWidth=2.4;x.lineCap='round';x.beginPath();for(let k=93;k<91*66;k++){if(!vz(k)||S.t[k]==6)continue;const X=k%92*Q,Y=(k/92|0)*Q,z=q=>!S.t[q]&&!P.bezZdi.has(q);if(z(k-1)){x.moveTo(X,Y);x.lineTo(X,Y+Q)}if(z(k+1)){x.moveTo(X+Q,Y);x.lineTo(X+Q,Y+Q)}if(z(k-92)){x.moveTo(X,Y);x.lineTo(X+Q,Y)}if(z(k+92)){x.moveTo(X,Y+Q);x.lineTo(X+Q,Y+Q)}}x.stroke();
 for(const{b,otv,t}of P.cary)for(const[w,cl]of[[t==9?4:6,'#120f11'],[t==9?1.6:3,t==9?'#8f8776':'#cdb98e']]){x.lineWidth=w;x.strokeStyle=cl;x.beginPath();let d=0;for(const[u,v]of b){const X=Math.floor(u/2),Y=Math.floor(v/2);let j=S.vis[Y*92+X]>.5&&!otv.some(q=>Math.hypot(q[0]-u,q[1]-v)<q[2]);j&&d?x.lineTo(u/2*Q,v/2*Q):x.moveTo(u/2*Q,v/2*Q);d=j}x.stroke()}
 return c}
function patro(A,cv,velka){const G=A.G,S=A.S,x=cv.getContext('2d'),W=cv.width,H=cv.height,h=G.h,s=velka?Math.min(W/92,H/66):Math.min(W/50,H/36),ox=W/2-(velka?46:h.x/2)*s,oy=H/2-(velka?33:h.z/2)*s,X=a=>a*s+ox,Y=a=>a*s+oy;x.clearRect(0,0,W,H);x.imageSmoothingEnabled=true;x.drawImage(pudorys(A),ox,oy,92*s,66*s);
 const I=(k,a,b,v,c)=>ikona(x,k,X(a/2),Y(b/2),s*v*(velka?1:1.15),c);
 for(const m of G.mist){if(!m.zn&&!m.vid)continue;const D=DRUH[m.typ];if(m.typ=='start'||!D||m.stav=='hotovo'||m.typ=='straz')continue;{const zb=G.body.some(q=>q.m==m);I(D[0],m.x,m.z,5,m.stav=='nova'||m.stav=='boj'||zb||m.typ=='kram'?D[1]:'#6a5d49');if(S.brany.some(g=>g.m==m&&g.zam))I('zamek',m.x+5,m.z-4,3,'#ffdf9a')}}
 for(const b of G.body){if(b.pryc||!S.vid[S.i(b.x/2|0,b.z/2|0)])continue;if(b.typ=='odmena')I(ODM[b.odm][2],b.x,b.z,3.8,ODM[b.odm][3]);else if(b.typ=='truhla')I('m_poklad',b.x,b.z,3.4,'#e6b860');else if(b.typ=='studna'||b.typ=='oltar')I(DRUH[b.typ][0],b.x,b.z,3.8,DRUH[b.typ][1]);else if(b.typ=='sestup')I('schody',b.x,b.z,4.6,'#a9ecc2')}
 for(const q of A.pl.cile())if(q.m?.zn||q.m?.vid||q.vzdy)I(q.ik,q.x,q.z,4.6,'#ffe9b8');for(const b of G.body)if(b.ik&&(b.m.zn||b.m.vid))I(b.ik,b.x,b.z,4,b.c||'#a9ecc2');
 if(G.boj)for(const e of G.foes)if(!(e.sn>0)&&!e.klam){x.fillStyle=e.boss||e.elit?'#ff9a4a':'#ff5a4a';const q=(e.boss||e.elit?1:.5)*s;x.fillRect(X(e.x/2)-q,Y(e.z/2)-q,q*2,q*2)}
 for(const o of S.ob)if(o.typ=='hrob'&&!o.prazdny&&S.vid[S.i(o.x/2|0,o.z/2|0)])I(o.vlastni?'ukol_hrob':'lopata',o.x,o.z,2.6,'#d8cbb0');
 sipka(A,x,X(h.x/2),Y(h.z/2),velka?s*.95:s*1.3)}
export const kresliMapu=(A,cv,velka)=>A.G.rez=='kobka'&&A.S.plan?A.G.mist&&patro(A,cv,velka):A.G.rez=='kobka'?A.G.mist&&kobka(A,cv,velka):A.S.K&&krajina(A,cv,velka);
