// Živá ukázka zbraně na kartě: malé plátno shora, hrdina vlevo, terče vpravo. Základní útok počítá ze skutečných hodnot zbraně (w.s),
// takže je na něm vidět i úroveň a duše. Sekundární útok je zjednodušený nákres po stupních.
import{R,sin,cos,atan2,hypot,PI,min,max,uh}from'./pomoc.js';import{nova,spocti,ZB}from'./zbrane.js';
const T1=2.5,T2=3.1,T3=5.6,HX=2.4,W0=15,DT=1/40;
const TER=[[6.2,-1.1],[7,1],[8.6,-.2],[9.8,1.7],[10.4,-1.8],[12.2,.4]];
class Ukazka{constructor(cv,w,rez,D){this.cv=cv;this.rez=rez;this.w=w;spocti(w,{},D||{},{});this.t=rez=='u2'?T1:0;this.nuluj()}
 nuluj(){this.b=[];this.f=[];this.po=[];this.ter=TER.map(([x,y])=>({x,y,x0:x,y0:y,b:0}));this.kad=.1;this.a=0;this.hx=HX;this.hy=0;this.sek=0;this.vez=null;this.klon=null;this.toc=0;this.nb_=0;this.zved=0}
 dej(a,o={}){const s=this.w.s,v=o.v||s.v;this.b.push({x:this.hx+cos(a)*.6,y:this.hy+sin(a)*.6,vx:cos(a)*v,vy:sin(a)*v,t:s.t,m:s.t,r:s.r,typ:s.typ||'',od:s.od||0,ret:s.ret||0,nav:s.nav||0,pr:s.pr||0,bum:s.bum||0,mrak:s.mrak||0,rust:s.rust,h:new Set,...o});const b=this.b.at(-1);b.m=b.t}
 kruh(x,y,r,m=.35,pl=0){this.f.push({k:'k',x,y,r,t:m,m,pl})}
 cara(x,y,x2,y2,w=2,m=.2,kl=0){this.f.push({k:'c',x,y,x2,y2,w,t:m,m,kl})}
 vyb(x,y,r){this.kruh(x,y,r,.4,1);for(const e of this.ter)if(hypot(e.x-x,e.y-y)<r+.4)this.zas(e,atan2(e.y-y,e.x-x),.5)}
 zas(e,a=0,k=.12,bez){if(e.pad>0)return;e.b=1;e.x+=cos(a)*k;e.y+=sin(a)*k;const s=this.w.s,ted=this.cas_||0;/* dávka jednoho výstřelu platí jako jedna rána */if(bez||this.t>T1||ted-(e.nT??-9)<.06)return;e.nT=ted;if((e.nz=(e.nz||0)+1)<max(2,Math.round(.9/max(.06,s.kad))))return;e.nz=0;this.padl(e,a)}
 // co udělá zabití: základ brokovnice, mezistupně vlastních řad a společné podle duše (rady.js), jen nákresem
 padl(e,a){const s=this.w.s,id=this.w.id,n=s.zab||0,du=ZB[id].e;if(!n&&!['brok','kosa','lucr'].includes(id))return;e.pad=.8;const bl=k=>this.ter.filter(f=>f!=e&&!(f.pad>0)).sort((p,q)=>hypot(p.x-e.x,p.y-e.y)-hypot(q.x-e.x,q.y-e.y)).slice(0,k),kost=(u,o={})=>this.b.push({x:e.x,y:e.y,vx:cos(u)*16,vy:sin(u)*16,t:.26,m:.26,r:.22,typ:'zebro',od:0,ret:0,nav:0,pr:0,bum:0,h:new Set([e]),u_:1,...o});
  if(id=='brok'){for(let i=0;i<6;i++)kost(a+(i-2.5)*.28,s.qvr?{ret:1}:{});if(s.qps)this.za(.15,()=>{for(let i=0;i<7;i++)kost(a+(i-3)*.1,{typ:'',vx:cos(a+(i-3)*.1)*26,vy:sin(a+(i-3)*.1)*26,r:.15})});return}
  if(id=='lucr'){if(s.qoh)this.vyb(e.x,e.y,1.5);if(s.qpl)for(const f of bl(1))this.cara(e.x,e.y,f.x,f.y,2,.25,1);return}
  if(id=='kosa'){if(s.qsm)this.kruh(e.x,e.y,1.5,.3,1);return}
  if(du=='vyb')this.za(.13,()=>this.vyb(e.x,e.y,1+.3*n));else if(du=='vel')this.prsten(e.x,e.y,1.8+.5*n);else if(du=='ohen'||du=='mor')this.f.push({k:'m',x:e.x,y:e.y,r:.8+.4*n,t:1.4,m:1.4});
  else if(du=='blesk')this.blesk(e.x,e.y,2*n,new Set([e]));else if(du=='mraz'){this.kruh(e.x,e.y,1.6,.3);for(const f of bl(1+n))f.led=.5+.3*n}else if(du=='hak'){for(const f of bl(2*n)){this.cara(e.x,e.y,f.x,f.y,1.4,.25);f.x+=(e.x-f.x)*.5;f.y+=(e.y-f.y)*.5}}
  else if(du=='prur'){for(const f of bl(n)){this.cara(f.x+.2,f.y-1.5,f.x,f.y,3,.3);f.led=.6}}else if(du=='upir'){for(const f of bl(2))f.krv=3*n}else if(du=='sila')for(let i=0;i<3*n;i++)kost(a+(i-(3*n-1)/2)*.22);
  else if(du=='nav')for(let i=0;i<2*n;i++)kost(a+i*1.3,{typ:'moucha',nav:9,t:1.4,m:1.4,vx:cos(i)*9,vy:sin(i)*9});else if(du=='lebka')kost(a,{typ:'lebka',nav:8,t:1,m:1,r:.4,bum:1.2,vx:cos(a)*10,vy:sin(a)*10});
  else if(du=='kad'){this.dvoj_=4*n}else if(du=='zpet'){for(const f of bl(n)){const u=atan2(f.y-this.hy,f.x-this.hx);this.dej(u,{typ:'',v:30,t:.4,pr:0,od:0,ret:0,bum:0})}}else kost(a+1,{nav:12,t:.8,m:.8,pr:2*n-1,r:.34,typ:du=='krit'?'sip':'zebro'})}
 blesk(x,y,n,u=new Set){for(let i=0;i<n;i++){const c=this.ter.filter(e=>!u.has(e)&&hypot(e.x-x,e.y-y)<9).sort((a,b)=>hypot(a.x-x,a.y-y)-hypot(b.x-x,b.y-y))[0];if(!c)return;u.add(c);this.cara(x,y,c.x,c.y,2,.16,1);this.zas(c);x=c.x;y=c.y}}
 pal(){const s=this.w.s,sm=[0],id=this.w.id,n0=this.b.length;for(let i=0;i<s.e_zpet;i++){const e=this.ter[(this.dv_=(this.dv_||0)+1)%2+1];sm.push(atan2(e.y-this.hy,e.x-this.hx)-this.a)}if(this.nove(s))return;if(s.typ=='blesk'){for(let i=0;i<s.ks;i++)this.blesk(this.hx,this.hy,1+s.skok,new Set(i?[this.ter[0]]:[]));return}
  for(const u of sm)for(let i=0;i<s.ks;i++)this.dej(this.a+u+(s.ks>1?((i+.5)/s.ks-.5)*s.roz:0)+(R()-.5)*(s.ks>1?.05:s.roz));
  // samopal: poslední třetina zásobníku je silnější
  if(id=='samo'&&(this.sm_=((this.sm_||0)+1)%s.nab)>s.nab*.67)for(const b of this.b.slice(n0))b.r*=1.8}
 // základní útok zbraní se zvláštní střelbou
 nove(s){if(s.typ=='cepel'){this.sek_(s);return 1}const H=this,x=this.hx,y=this.hy,z=(i=0)=>this.ter[(i+(R()*3|0))%6],n=this.nb_=(this.nb_||0)+1;switch(s.typ){
  case'cep':for(let i=0;i<s.ks;i++)this.dej(0,{typ:'cep',orb:-1+i*2*PI/s.ks,R:min(s.dos,3.8),t:s.t,pr:99,od:0,ret:0,nav:0});return 1;
  case'kruh':for(let i=0;i<s.ks;i++)this.za(i*.13,()=>H.prsten(x,y,min(5.2,s.dos)*(n%s.nab?1:1.3)));return 1;
  case'mina':for(let i=0;i<s.ks;i++)this.hod(z(i),s.bum);return 1;
  case'svit':for(let i=0;i<s.ks;i++){let e=this.ter[(i+(this.sv_||0))%3];if(e.pad>0){this.sv_=(this.sv_||0)+1;e=this.ter[(i+this.sv_)%3]}const a=s.ks>1?((i+.5)/s.ks-.5)*s.roz:atan2(e.y-y,e.x-x),l=min(W0,s.dos);this.cara(x+.8,y,x+cos(a)*l,y+sin(a)*l,2.6+s.r*4,.12);for(const q of this.ter)if(hypot(q.x-x,q.y-y)<l&&Math.abs((q.x-x)*sin(a)-(q.y-y)*cos(a))<s.r+.3)this.zas(q,a,.02)}return 1;
  case'cibule':for(let i=0;i<s.ks;i++)this.dej(0,{typ:'cibule',x:0,cx:x+2+R()*3.6,cy:(R()-.5)*3.4,od:0,ret:0,nav:0,pr:0,t:1.1+R()*.5,bum:s.bum});return 1;
  case'list':for(let i=0;i<s.ks;i++)this.dej(n*2.4,{typ:'list',cek:.35,orb:n*2.4,od:0,ret:0,bum:0,t:2.2});return 1;
  case'bic':for(let i=0;i<s.ks;i++){const a=(s.ks>1?((i+.5)/s.ks-.5)*s.roz:(R()-.5)*.5),l=min(7,s.dos);this.cara(x+.6,y,x+cos(a)*l,y+sin(a)*l,2.2,.18);this.kruh(x+cos(a)*l,y+sin(a)*l,.6,.2,1);for(const q of this.ter)if(hypot(q.x-x,q.y-y)<l+.4&&Math.abs((q.x-x)*sin(a)-(q.y-y)*cos(a))<s.r+.5){const ko=hypot(q.x-x,q.y-y)>l-1.7;this.zas(q,a,ko?0:.3);if(ko){q.x+=(x+1.9-q.x)*.8;q.y*=.5;q.led=.5}}}return 1}return 0}
 // zbraně nablízko: hrdina přiskočí k terči a sekne, po závěru řady se vrátí na místo
 oblouk(x,y,a,sir,r,q=1,m=.2,w=.14){this.f.push({k:'o',x,y,a,sir,r,q,t:m,m,w})}
 sekni(e,r,sir,q,k,o={}){const a=atan2(e.y-this.hy,e.x-this.hx),l=max(0,hypot(e.x-this.hx,e.y-this.hy)-r*.62);this.hx+=cos(a)*l;this.hy+=sin(a)*l;this.oblouk(this.hx,this.hy,a,sir,r,q,o.m||.2,o.w||.14);for(const t of this.ter){const d=hypot(t.x-this.hx,t.y-this.hy);if(d<r+.4&&(sir>3||Math.abs(uh(atan2(t.y-this.hy,t.x-this.hx)-a))<sir+.25)){this.zas(t,a,k);if(o.krv)t.krv=min(6,(t.krv||0)+o.krv)}}return a}
 dopad_(x,y,r,k=.6){this.f.push({k:'p',x,y,r,t:.45,m:.45});for(const t of this.ter)if(hypot(t.x-x,t.y-y)<r+.35)this.zas(t,atan2(t.y-y,t.x-x),k)}
 sek_(s){const n=this.nb_=(this.nb_||0)+1,i=(n-1)%s.nab,zav=i==s.nab-1,id=this.w.id,c=this.ter[(n/s.nab|0)%3],r=min(3.6,s.dos)*.62;if(!i){this.hx=HX;this.hy=0}
  if(id=='palc'){const a=atan2(c.y-this.hy,c.x-this.hx),l=max(0,hypot(c.x-this.hx,c.y-this.hy)-2);this.hx+=cos(a)*l;this.hy+=sin(a)*l;this.zved=.5;const X=this.hx+cos(a)*1.5,Y=this.hy+sin(a)*1.5,R0=2.2*(s.vln||1);this.za(.45,()=>{this.zved=0;this.dopad_(X,Y,R0);for(let i=1;i<=(s.otr||0);i++)this.za(.16*i,()=>this.dopad_(X,Y,R0*(1+.25*i),.25))});return}
  if(id=='mec'){this.sekni(c,zav?r*1.25:r,zav?(s.kruh?3.1:1.6):1.1+(s.sirP||0),i%2?-1:1,zav?.9:.25,{m:zav?.28:.18,w:zav?.24:.13});if(zav&&s.rezN)this.dej(atan2(c.y-this.hy,c.x-this.hx),{typ:'kosa',r:.9,v:24,t:.34,pr:99,od:0,ret:0,nav:0});return}
  const e=this.ter[(i+(n/s.nab|0))%3];this.sekni(e,zav?r*1.2:r,1.1,i%2?-1:1,zav?.5:.1,{m:.15,krv:1});if(zav||s.dvoj)this.oblouk(this.hx,this.hy,atan2(e.y-this.hy,e.x-this.hx),1.1,r,i%2?1:-1,.15)}
 prsten(x,y,r){this.kruh(x,y,r,.35);for(const e of this.ter){const d=hypot(e.x-x,e.y-y);if(d<r)this.za(d*.05,()=>this.zas(e,atan2(e.y-y,e.x-x),.5))}}
 hod(e,r,o={}){const x0=this.hx,y0=this.hy,tx=e.x+(R()-.5)*.8,ty=e.y+(R()-.5)*.8,T=.55;this.b.push({x:x0,y:y0,vx:(tx-x0)/T,vy:(ty-y0)/T,t:T,m:T,r:.3,typ:'mina',od:0,ret:0,nav:0,pr:0,bum:r,let:1,h:new Set,...o})}
 za(t,f){this.po.push({t,f})}
 druhy(){const w=this.w,L=min(5,w.u2),s=w.s,H=this,x=this.hx,y=this.hy,ob={od:0,ret:0,nav:0,bum:0,mrak:0};this.kruh(x,y,1.6,.3);
  ({brok(){const n=L>1?3:2;for(let i=0;i<n;i++)H.za(i*.17,()=>{H.kruh(x,y,2.4,.25);for(let j=0;j<16;j++)H.dej(j/16*6.283+i*.196,{...ob,t:.34});if(L>4&&i==n-1)for(let j=0;j<6;j++)H.vyb(x+cos(j*1.047)*3.4,y+sin(j*1.047)*3.4,1.4)})},
  revo(){const n=[0,4,6,6,6,10][L];for(let i=0;i<n;i++)H.za(.1+i*.12,()=>{const e=H.ter[i%6],q=H.ter[(i+2)%6];H.cara(x,y,e.x,e.y,2.5,.25);H.zas(e);H.kruh(e.x,e.y,.7,.2);if(L>3){H.cara(e.x,e.y,q.x,q.y,1.5,.25);H.zas(q)}})},
  samo(){H.vez={x:x+1.4,y:0,t:2.2,k:0}},
  kuse(){const n=L>3?5:3;for(let v=0;v<(L>1?2:1);v++)H.za(v*.3,()=>{for(let i=-n;i<=n;i++)H.b.push({x:x+.4,y:i*.5,vx:38,vy:0,t:.36,m:.36,r:.2,typ:'sip',...ob,pr:9,h:new Set})})},
  kadi(){const n=L>1?7:5;for(const o of L>4?[0,-.34,.34]:[0])for(let i=0;i<n;i++)H.za(.05+i*.1,()=>H.vyb(x+cos(o)*(2.4+i*1.6),sin(o)*(2.4+i*1.6),L>3?1.7:1.3))},
  puska(){const f=()=>{H.cara(x,0,W0,0,L>1?22:11,.5);for(const e of H.ter)if(Math.abs(e.y)<(L>1?2.2:1.2))H.zas(e,0,.6);if(L>3)H.blesk(8,0,4)};f();if(L>4)H.za(.6,f)},
  svice(){const n=L>1?7:5,f=()=>{for(let r=1;r<=n;r++)H.za(r*.08,()=>{H.kruh(x,y,r*1.25,.5,2);for(const e of H.ter)if(Math.abs(hypot(e.x-x,e.y-y)-r*1.25)<.9)H.zas(e,atan2(e.y,e.x-x),.4)})};f();if(L>4)H.za(.8,f)},
  hromn(){const n=[0,8,12,12,18,18][L];for(let i=0;i<n;i++)H.za(i*.09,()=>{const e=H.ter[R()*6|0];H.cara(e.x+.5,e.y-3.4,e.x,e.y,3,.18,1);H.kruh(e.x,e.y,.8,.25,1);H.zas(e);if(L>4)H.blesk(e.x,e.y,3,new Set([e]))})},
  zebro(){H.klec={t:2.1,n:L>2?12:8}},
  roj(){for(let i=0;i<(L>1?28:18);i++)H.za(i*.02,()=>H.dej(i*2.4,{...ob,t:1.8,nav:9,typ:'moucha',v:9}))},
  pila(){const n=[0,2,3,3,3,5][L];for(let i=0;i<n;i++)H.dej((i-(n-1)/2)*.42,{...ob,typ:'pila',r:.9,t:2.2,od:9,pr:99,v:13})},
  pist(){const f=()=>{for(let i=0;i<4;i++)H.za(i*.09,()=>H.kruh(x,y,4+i*2.4,.45));for(const e of H.ter)H.zas(e,atan2(e.y,e.x-x),1)};f();if(L>4)H.za(.8,f)},
  lebk(){for(let i=0;i<(L>4?2:1);i++)H.dej((i-.5)*(L>4?.5:0),{...ob,typ:'lebka',r:1,t:.62,v:11,bum:L>1?3:2.4,obr:L>2})},
  slzy(){const r=L>1?11:8,f=()=>{H.kruh(x,y,r,.5);for(const e of H.ter)if(hypot(e.x-x,e.y-y)<r){H.zas(e,0,0);e.led=1.1}if(L>3)for(let i=0;i<14;i++)H.dej(i/14*6.283,{...ob,typ:'led',v:16,t:.4})};f();if(L>4)H.za(1.2,f)},
  dvoj(){H.klon={t:2.2,k:0}},
  harp(){const cx=9,cy=0;H.vir={x:cx,y:cy,t:.95,r:L>1?2.8:2.1}},
  flas(){const n=L>1?7:4;for(let i=0;i<n;i++){const a=i*6.283/(n-1),l=i?2.6:0;H.f.push({k:'m',x:x+1+cos(a)*l,y:sin(a)*l,r:1.4,t:2,m:2})}for(const e of H.ter){H.cara(x,y,e.x,e.y,1.5,.3,1);e.jed=2;H.zas(e)}},
  kosa(){const n=[0,2,3,3,3,5][L];for(let i=0;i<n;i++)H.za(i*.24,()=>{const e=H.ter[(i*2+(i>2))%6],a=atan2(e.y-H.hy,e.x-H.hx),l=hypot(e.x-H.hx,e.y-H.hy)+.8,x0=H.hx,y0=H.hy;H.hx+=cos(a)*l;H.hy+=sin(a)*l;H.cara(x0,y0,H.hx,H.hy,9,.4);H.zas(e,a,.3)})},
  hreb(){H.kruh(x,y,9,.4);for(const e of H.ter){H.cara(e.x+.2,e.y-1.6,e.x,e.y,4,.35);H.zas(e,0,0);e.led=L>1?1.6:1.1;if(L>4)H.za(1.4,()=>H.vyb(e.x,e.y,.9))}},
  cep(){for(let i=0;i<(L>4?2:1);i++)H.dej(0,{typ:'cep',orb:i*PI,R:L>2?5:3.9,ob:3.6,t:2.2,r:1,pr:99,od:0,ret:0,nav:0,op:.35})},
  zvek(){for(let i=0;i<(L>1?8:6);i++)H.za(i*.2,()=>H.prsten(x,y,3+i*1.2))},
  mozd(){for(let i=0;i<[0,8,12,12,12,18][L];i++)H.za(i*.08,()=>H.hod(H.ter[i%6],L>2?1.7:1.35))},
  luk(){for(let i=0;i<(L>1?46:32);i++)H.za(i*.045,()=>{const e=H.ter[R()*6|0],q=L>4&&i%2?2.4:0,X=8.4+(R()-.5)*5,Y=(R()-.5)*3.4+q*(R()-.5);H.cara(X+.5,Y-2,X,Y,2,.16);H.kruh(X,Y,.5,.2);if(R()<.4)H.zas(e,0,0)})},
  lucr(){for(let i=0;i<22*(L>4?2:1);i++)H.za(i*.04,()=>{for(let k=0;k<(L>3?2:1);k++){const a=-.6+i/22*6.8+k*PI;H.cara(x,y,x+cos(a)*(L>1?13:10),y+sin(a)*(L>1?13:10),9,.08);for(const e of H.ter)if(Math.abs(uh(atan2(e.y-y,e.x-x)-a))<.16)H.zas(e,a,.3)}})},
  flin(){for(let i=0;i<34;i++)H.za(i*.06,()=>{H.dej((R()-.5)*.16,{nav:L>2?6:0});if(L>4&&i%2)for(const o of[-1.4,1.4])H.dej(o,{nav:5})})},
  cibu(){const n=L>1?14:10;for(let k=0;k<(L>4?2:1);k++)for(let i=0;i<n;i++){const a=i/n*6.283,r=k?4.6:2.9;H.dej(0,{typ:'cibule',cx:x+cos(a)*r,cy:y+sin(a)*r,od:0,ret:0,nav:0,pr:0,t:.9+i*.07,bum:1.4})}},
  sekr(){const n=L>1?14:10;for(let v=0;v<(L>4?2:1);v++)H.za(v*.6,()=>{for(let i=0;i<n;i++)H.dej(i/n*6.283+v*.2,{t:.34,ret:1,pr:99,od:0,nav:0})})},
  bic(){for(const e of H.ter){H.cara(x,y,e.x,e.y,1.6,.3);H.zas(e,PI,0);e.x+=(x+1.8-e.x)*.7;e.y*=.6;e.led=.6}H.kruh(x,y,6,.35);if(L>4)H.za(.5,()=>H.vyb(x,y,2.8))},
  zalm(){for(let i=0;i<(L>1?30:20);i++)H.dej(i,{typ:'list',cek:.7+i*.03,orb:i*.6,od:0,ret:0,bum:0,t:2.6})},
  ladi(){const f=()=>{H.kruh(x,y,11,.4);for(const e of H.ter){H.vyb(e.x,e.y,.8);if(L>4)e.led=.8}};for(const e of H.ter)H.cara(x,y,e.x,e.y,1.5,.4,1);H.za(.5,f);if(L>1)H.za(.95,f)},
  mec(){const f=i=>{const e=H.ter[i],x0=H.hx,y0=H.hy,a=atan2(e.y-y0,e.x-x0),l=hypot(e.x-x0,e.y-y0)-.8;H.hx+=cos(a)*l;H.hy+=sin(a)*l;H.cara(x0,y0,H.hx,H.hy,2,.3);H.za(.16,()=>{H.dopad_(e.x,e.y,L>1?2:1.5,.8);H.oblouk(H.hx,H.hy,a,1.3,2,1,.3,.3)})};f(1);if(L>4)H.za(.75,()=>f(4))},
  palc(){const n=L>1?5:3;for(const o of L>4?[0,-.5,.5]:[0])for(let i=0;i<n;i++)H.za(.1+i*.12,()=>H.dopad_(x+cos(o)*(1.7+i*1.9),y+sin(o)*(1.7+i*1.9),L>3?1.8:1.4,.7))},
  srpy(){H.hx=7.6;H.hy=0;const n=L>1?13:10;for(let i=0;i<n;i++)H.za(i*.15,()=>{H.oblouk(H.hx,H.hy,i*2.1,2.2,2.3,1,.2,.12);for(const e of H.ter)if(hypot(e.x-H.hx,e.y-H.hy)<3.2){H.zas(e,atan2(e.y-H.hy,e.x-H.hx),.08);e.krv=min(6,(e.krv||0)+(L>2?2:1))}});if(L>4)H.za(n*.15+.1,()=>{for(const e of H.ter)if(e.krv){H.vyb(e.x,e.y,.9);e.krv=0}})}})[w.id]()}
 krok(dt){const w=this.w,s=w.s;this.t+=dt;if(this.t>T3||this.rez=='ur'&&this.t>T1){this.t=this.rez=='u2'?T1:0;this.nuluj()}const F=this.t<T1?1:this.t<T2?2:3;
  if(F==1&&s.toc)this.toc=min(1,this.toc+dt/2);if(F==1&&(this.kad-=dt)<=0){this.kad=max(s.kad*(s.toc?1-.7*this.toc:1),.05);const n0=this.b.length;if(w.id=='revo'){/* rychlá, rychlá, klidná */const k=this.rv_=((this.rv_??-1)+1)%3;this.kad=k==1?.62:s.kad;this.a=k==2?atan2(this.ter[0].y-this.hy,this.ter[0].x-this.hx):(R()-.5)*.4;this.pal();if(k==2)for(const b of this.b.slice(n0)){b.ust=1;b.od+=s.qod||0}this.a=0}else{this.pal();if(this.dvoj_>0){this.dvoj_--;this.za(.05,()=>this.pal())}}}if(F==3&&!this.sek){this.sek=1;this.druhy()}
  for(const q of this.po){q.t-=dt;if(q.t<=0&&!q.h){q.h=1;q.f()}}this.po=this.po.filter(q=>!q.h);
  this.cas_=(this.cas_||0)+dt;for(const e of this.ter){e.pad=max(0,(e.pad||0)-dt);e.b=max(0,e.b-dt*6);e.led=max(0,(e.led||0)-dt);e.jed=max(0,(e.jed||0)-dt);if(e.krv>0)e.krv=max(0,e.krv-dt*1.2);e.x+=(e.x0-e.x)*dt*1.6;e.y+=(e.y0-e.y)*dt*1.6}
  const V=this.vez;if(V){V.t-=dt;V.k-=dt;if(V.k<=0){V.k=.09;const e=this.ter[R()*6|0],a=atan2(e.y-V.y,e.x-V.x);this.b.push({x:V.x,y:V.y,vx:cos(a)*30,vy:sin(a)*30,t:.4,m:.4,r:.2,typ:'',od:0,ret:0,nav:0,pr:w.u2>2?2:0,bum:0,h:new Set})}if(V.t<=0){if(w.u2>4)this.vyb(V.x,V.y,2.4);this.vez=null}}
  const Q=this.klon;if(Q){Q.t-=dt;Q.k-=dt;if(Q.k<=0){Q.k=w.u2>2?.1:.14;const y0=this.hy;for(const y of[1.7,0]){this.hy=y;this.dej((R()-.5)*.06)}this.hy=y0}if(Q.t<=0){if(w.u2>4)this.vyb(this.hx,1.7,2.4);this.klon=null}}
  const G=this.vir;if(G){G.t-=dt;for(const e of this.ter){e.x+=(G.x-e.x)*dt*5;e.y+=(G.y-e.y)*dt*5}if(G.t<=0){this.vyb(G.x,G.y,G.r);this.vir=null}}
  const Z=this.klec;if(Z){Z.t-=dt;if(Z.t<=0){if(w.u2>3)for(let i=0;i<Z.n;i++)this.dej(i/Z.n*6.283,{ret:0,od:0});this.klec=null}}
  for(const b of this.b){b.t-=dt;if(b.typ=='cep'){b.orb+=dt*2*PI/s.t*(b.ob?.55:1);const q=b.R*min(1,.35+(b.m-b.t)*6);b.x=this.hx+cos(b.orb)*q;b.y=this.hy+sin(b.orb)*q;b.vx=-sin(b.orb);b.vy=cos(b.orb);if(b.op&&(b.ot=(b.ot||0)+dt)>b.op){b.ot=0;b.h.clear()}}else if(b.typ=='cibule'){b.x+=(b.cx-b.x)*min(1,dt*9);b.y+=(b.cy-b.y)*min(1,dt*9);b.vx=.01;b.vy=0}else if(b.cek>0){b.cek-=dt;b.orb+=dt*5;b.x=this.hx+cos(b.orb)*1.5;b.y=this.hy+sin(b.orb)*1.5;if(b.cek<=0){const e=this.ter[R()*6|0],a=atan2(e.y-b.y,e.x-b.x);b.vx=cos(a)*18;b.vy=sin(a)*18;b.t=1}else{b.vx=b.vy=.001;b.h.clear()}}if(b.zp){const a=atan2(this.hy-b.y,this.hx-b.x);b.vx=cos(a)*26;b.vy=sin(a)*26;if(hypot(b.x-this.hx,b.y-this.hy)<.7){b.t=0;b.ret=0;b.bum=0}}else if(b.nav){let c=null,q=99;for(const e of this.ter)if(!b.h.has(e)){const d=hypot(e.x-b.x,e.y-b.y);if(d<q){q=d;c=e}}if(c){const v=hypot(b.vx,b.vy),a=atan2(b.vy,b.vx),u=max(-b.nav*dt,min(b.nav*dt,uh(atan2(c.y-b.y,c.x-b.x)-a)));b.vx=cos(a+u)*v;b.vy=sin(a+u)*v}}
   if(b.rust)b.r=w.s.r*(1+(b.rust-1)*(1-b.t/b.m));b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.od>0&&!b.zp){if(Math.abs(b.y)>this.vy){b.y=Math.sign(b.y)*this.vy;b.vy*=-1;b.od--;b.h.clear()}if(b.x>W0-.3){b.x=W0-.3;b.vx*=-1;b.od--;b.h.clear()}if(b.x<.3){b.x=.3;b.vx*=-1;b.od--}}
   for(const e of this.ter)if(b.t>0&&!(e.pad>0)&&!b.let&&!(b.cek>0)&&!(b.typ=='cibule'&&b.t>b.m-.5)&&!b.h.has(e)&&hypot(e.x-b.x,e.y-b.y)<b.r+.45+hypot(b.vx,b.vy)*dt*.5){const a=atan2(b.vy,b.vx);b.h.add(e);this.zas(e,a,b.typ=='vlna'?.7:b.typ=='harp'?-1.2:.12,b.u_||b.typ=='kosa');
   /* mezistupně: brok se za cílem rozpadne, klidná rána se odrazí, kosa žne o chvíli později */if(s.qtr&&b.pr>0&&!b.u_&&!b.tr_){b.tr_=1;for(let i=0;i<s.qtr;i++)this.b.push({x:e.x,y:e.y,vx:cos(a+i-.5)*15,vy:sin(a+i-.5)*15,t:.2,m:.2,r:.18,typ:'zebro',od:0,ret:s.qvr?1:0,nav:0,pr:0,bum:0,h:new Set([e]),u_:1})}
   if(b.typ=='kosa'&&!b.u_)this.za(.42,()=>{this.zas(e,a,.35);this.cara(e.x-sin(a)*.8,e.y+cos(a)*.8,e.x+sin(a)*.8,e.y-cos(a)*.8,3,.2)});if(b.ust&&b.od>0){const c=this.ter.filter(f=>!b.h.has(f)&&!(f.pad>0)).sort((p,q)=>hypot(p.x-e.x,p.y-e.y)-hypot(q.x-e.x,q.y-e.y))[0];if(c){b.od--;const u=atan2(c.y-b.y,c.x-b.x);b.vx=cos(u)*40;b.vy=sin(u)*40;b.t=.3;continue}}
   if(b.pr>0)b.pr--;else b.t=0}
   if(b.t<=0){if(b.bum&&!b.zp){this.vyb(b.x,b.y,b.bum);if(b.obr)for(let i=0;i<4;i++)this.za(.02,()=>this.vyb(b.x+cos(i*1.57+.6)*3,b.y+sin(i*1.57+.6)*2,1.1))}if(b.mrak)this.f.push({k:'m',x:b.x,y:b.y,r:b.mrak,t:1,m:1});if(b.ret>0){b.ret--;b.zp=1;b.t=1;b.pr=99;b.h.clear()}}}
  this.b=this.b.filter(b=>b.t>0);for(const f of this.f)f.t-=dt;this.f=this.f.filter(f=>f.t>0)}
 kresli(){const cv=this.cv,dp=min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!=w*dp|0){cv.width=w*dp;cv.height=h*dp}const c=cv.getContext('2d'),q=cv.width/W0,F=this.t<T1?1:this.t<T2?2:3,s=this.w.s,ba=s.bar;this.vy=h/w*W0/2-.3;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(q,0,0,q,0,cv.height/2);c.lineCap='round';
  c.strokeStyle='#ffffff12';c.lineWidth=.03;c.beginPath();for(let x=.5;x<W0;x+=1.5){c.moveTo(x,-5);c.lineTo(x,5)}for(let y=-4.5;y<5;y+=1.5){c.moveTo(0,y);c.lineTo(W0,y)}c.stroke();
  for(const f of this.f)if(f.k=='m'){c.globalAlpha=.3*min(1,f.t*2);c.fillStyle=ba;c.beginPath();c.arc(f.x,f.y,f.r,0,7);c.fill()}c.globalAlpha=1;
  // terče: papírové hlavy s rameny
  for(const e of this.ter){if(e.pad>0){c.globalAlpha=.25*min(1,e.pad*2);c.fillStyle='#cfc2a4';c.beginPath();c.ellipse(e.x,e.y,.55,.25,.5,0,7);c.fill();c.globalAlpha=1;continue}c.fillStyle=e.b>.3?'#fff':e.led>0?'#9fe4ff':e.jed>0?'#b9e86a':e.krv>.5?'#a86a5c':'#cfc2a4';c.beginPath();c.ellipse(e.x+.12,e.y,.24,.5,0,0,7);c.fill();c.fillStyle=e.b>.3?'#fff':'#f2e8d0';c.beginPath();c.arc(e.x,e.y,.26,0,7);c.fill()}
  c.globalCompositeOperation='lighter';c.strokeStyle=c.fillStyle=ba;
  for(const f of this.f){const p=1-f.t/f.m;if(f.k=='k'){c.globalAlpha=(1-p)*(1-p);const r=f.r*(1-(1-p)**2.4);if(f.pl){c.globalAlpha*=.5;c.beginPath();c.arc(f.x,f.y,r,0,7);c.fill();c.globalAlpha*=2}c.lineWidth=f.pl==2?.5:.16;c.beginPath();c.arc(f.x,f.y,max(.05,r),0,7);c.stroke()}
   else if(f.k=='o'){/* stopa ostří: tenká čára, která dojíždí za hrotem */const u=min(1,p*2.2),a0=f.a+f.q*(-f.sir+2*f.sir*max(0,u-.75)),a1=f.a+f.q*(-f.sir+2*f.sir*u);c.globalAlpha=min(1,(1-p)*1.6);c.lineWidth=f.w;c.beginPath();c.arc(f.x,f.y,f.r,a0,a1,f.q<0);c.stroke();c.globalAlpha*=.18;c.lineWidth=f.r*.5;c.beginPath();c.arc(f.x,f.y,f.r*.75,a0,a1,f.q<0);c.stroke()}
   else if(f.k=='p'){/* dopad palice: prach a otřes, ne kruh */const r=f.r*(1-(1-p)**2.4);for(let i=0;i<12;i++){const q=i*.5236+f.x;c.globalAlpha=.3*(1-p);c.beginPath();c.arc(f.x+cos(q)*r,f.y+sin(q)*r,.16+.34*p,0,7);c.fill()}c.globalAlpha=.25*(1-p);c.beginPath();c.arc(f.x,f.y,r*.8,0,7);c.fill()}
   else if(f.k=='c'){c.globalAlpha=1-p;const u=()=>{c.beginPath();c.moveTo(f.x,f.y);if(f.kl)for(let i=1;i<5;i++)c.lineTo(f.x+(f.x2-f.x)*i/5+(R()-.5)*.7,f.y+(f.y2-f.y)*i/5+(R()-.5)*.7);c.lineTo(f.x2,f.y2);c.stroke()};c.lineWidth=f.w*.07*(1-p*.6);u();if(!f.kl&&f.w>6){c.strokeStyle='#fff';c.lineWidth*=.35;u();c.strokeStyle=ba}}}
  for(const b of this.b){const v=hypot(b.vx,b.vy)||1,ux=b.vx/v,uy=b.vy/v,a=atan2(uy,ux),l=min(v*(b.m-b.t),{'':this.w.id=='revo'?3.4:1.1,sip:1.7,harp:1.4,hreb:.9,led:.8,paprsek:5}[b.typ]??.6);c.globalAlpha=1;
   if(b.typ=='vlna'||b.typ=='kosa'){c.lineWidth=.22;c.beginPath();c.arc(b.x-ux*b.r*.7,b.y-uy*b.r*.7,b.r*1.15,a-.95,a+.95);c.stroke();c.globalAlpha=.4;c.lineWidth=.6;c.stroke()}
   else if(b.typ=='plamen'){const p=1-b.t/b.m;c.globalAlpha=.34*(1-p);c.beginPath();c.arc(b.x,b.y,.2+p*b.r*1.3,0,7);c.fill()}
   else if(b.typ=='pila'){c.save();c.translate(b.x,b.y);c.rotate(this.t*22);c.beginPath();for(let i=0;i<16;i++){const r=b.r*(i%2?.72:1.05);c.lineTo(cos(i*.3927)*r,sin(i*.3927)*r)}c.closePath();c.globalAlpha=.75;c.fill();c.restore()}
   else if(b.typ=='cep'){c.lineWidth=.09;c.setLineDash([.18,.12]);c.beginPath();c.moveTo(this.hx,this.hy);c.lineTo(b.x,b.y);c.stroke();c.setLineDash([]);c.lineWidth=.22;c.globalAlpha=.4;c.beginPath();c.arc(this.hx,this.hy,hypot(b.x-this.hx,b.y-this.hy),b.orb-1,b.orb);c.stroke();c.globalAlpha=1;c.beginPath();c.arc(b.x,b.y,b.r*.7,0,7);c.fill()}
   else if(b.typ=='mina'){const p=1-b.t/b.m,h=2.2*4*p*(1-p);c.globalAlpha=.35;c.lineWidth=.08;c.beginPath();c.arc(b.x+b.vx*b.t,b.y+b.vy*b.t,b.bum*.8,0,7);c.stroke();c.globalAlpha=1;c.beginPath();c.arc(b.x,b.y-h*.5,.26+h*.06,0,7);c.fill()}
   else if(b.typ=='cibule'){const q=.34+.04*sin(this.t*9+b.cx);for(let i=0;i<5;i++){const u=i*1.257+b.cx;c.globalAlpha=.5;c.beginPath();c.ellipse(b.x+cos(u)*q*.7,b.y+sin(u)*q*.7,q*.6,q*.32,u,0,7);c.fill()}c.globalAlpha=1;c.beginPath();c.arc(b.x,b.y,q*.45,0,7);c.fill()}
   else if(b.typ=='list'){c.save();c.translate(b.x,b.y);c.rotate(b.cek>0?b.orb+1.57:a);c.globalAlpha=.9;c.fillRect(-.28,-.2,.56,.4);c.restore()}
   else if(b.typ=='sekr'||b.typ=='ton'){c.lineWidth=.17;c.beginPath();const u=b.typ=='ton'?a:this.t*24;c.arc(b.x-(b.typ=='ton'?ux*.4:0),b.y-(b.typ=='ton'?uy*.4:0),.42,u-1.1,u+1.1);c.stroke();if(b.typ=='sekr'){c.beginPath();c.moveTo(b.x-cos(u)*.35,b.y-sin(u)*.35);c.lineTo(b.x+cos(u)*.4,b.y+sin(u)*.4);c.stroke()}}
   else if(b.typ=='zebro'){c.lineWidth=.16;c.beginPath();c.arc(b.x,b.y,b.r*.8,this.t*24,this.t*24+2.4);c.stroke()}
   else if(['koule','lebka','flaska','moucha'].includes(b.typ)){const r=b.typ=='moucha'?.13:max(.24,b.r*.8);c.globalAlpha=.3;c.beginPath();c.arc(b.x-ux*.25,b.y-uy*.25,r*1.9,0,7);c.fill();c.globalAlpha=1;c.beginPath();c.arc(b.x,b.y,r,0,7);c.fill()}
   else{c.lineWidth=b.typ=='paprsek'?.4:b.typ=='sip'||b.typ=='harp'?.17:.13;c.globalAlpha=.55;c.beginPath();c.moveTo(b.x-ux*l,b.y-uy*l);c.lineTo(b.x,b.y);c.stroke();c.globalAlpha=1;c.beginPath();c.moveTo(b.x-ux*l*.4,b.y-uy*l*.4);c.lineTo(b.x,b.y);c.stroke();if(b.typ=='harp'){c.lineWidth=.05;c.beginPath();c.moveTo(this.hx,this.hy);c.lineTo(b.x,b.y);c.stroke()}}}
  const Z=this.klec;if(Z){c.lineWidth=.17;for(let i=0;i<Z.n;i++){const a=this.t*6+i/Z.n*6.283;c.beginPath();c.arc(this.hx+cos(a)*2,this.hy+sin(a)*2,.34,a,a+2.6);c.stroke()}}
  const G=this.vir;if(G)for(let i=0;i<5;i++){c.globalAlpha=.8;c.lineWidth=.12;c.beginPath();const a=this.t*9+i*1.257;c.arc(G.x,G.y,.5+i*.42,a,a+1.8);c.stroke()}
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
  // hrdina: klobouk, zbraň a nabití sekundárního útoku
  const hl=(x,y,al)=>{c.globalAlpha=al;c.strokeStyle='#f2e8d0';c.lineWidth=.17;c.beginPath();c.moveTo(x+.2,y+.24);if(this.zved)c.lineTo(x-.6,y+.5);else c.lineTo(x+1,y+.12);if(this.w.id=='srpy'){c.moveTo(x+.2,y-.24);c.lineTo(x+.8,y-.3)}c.stroke();c.fillStyle='#0b0908';c.beginPath();c.arc(x,y,.62,0,7);c.fill();c.strokeStyle='#f2e8d0';c.lineWidth=.08;c.stroke();c.fillStyle='#3a2f28';c.beginPath();c.arc(x,y,.33,0,7);c.fill();c.globalAlpha=1};
  if(this.klon)hl(this.hx,this.hy+1.7,.55);if(this.vez){c.fillStyle=ba;c.beginPath();c.moveTo(this.vez.x+.6,0);c.lineTo(this.vez.x-.4,-.45);c.lineTo(this.vez.x-.4,.45);c.fill()}hl(this.hx,this.hy,1);
  const nb=F==1?this.t/T1*.8:F==2?.8+(this.t-T1)/(T2-T1)*.2:max(0,1-(this.t-T2)*5);if(this.rez!='ur'){c.strokeStyle=ba;c.lineWidth=.13;c.beginPath();c.arc(this.hx,this.hy,.95,-PI/2,-PI/2+nb*6.283);c.stroke()}
  const k=F<3?1:2;if(this.k!=k){this.k=k;const n=cv.closest('.nah');n?.classList.toggle('u1',k==1&&this.rez!='u2');n?.classList.toggle('u2',k==2||this.rez=='u2')}}}
let ziv=[],bezi=0,cas=0;const klid=matchMedia('(prefers-reduced-motion:reduce)');
function smyc(t){const dt=min(.05,(t-cas)/1000);cas=t;ziv=ziv.filter(u=>u.cv.isConnected&&!u.cv.closest('[hidden]'));for(const u of ziv){const r=u.cv.getBoundingClientRect();if(r.right<0||r.left>innerWidth||r.bottom<0||r.top>innerHeight)continue;u.ak=(u.ak||0)+dt;while(u.ak>=DT){u.ak-=DT;u.krok(DT)}u.kresli()}if(ziv.length&&!klid.matches)requestAnimationFrame(smyc);else bezi=0}
// najde plátna s data-z="id:ur:u2:evo:režim" a rozběhne je; při omezeném pohybu zůstane jeden nehybný snímek
export function ukazky(koren,D){ziv=[];for(const cv of koren.querySelectorAll('canvas[data-z]')){const[id,ur,u2,evo,rez]=cv.dataset.z.split(':'),w=nova(id,+ur,{},+u2);if(+evo)w.evo=1;const u=new Ukazka(cv,w,rez||'',cv.dataset.d?D:null);u.vy=3;ziv.push(u);if(klid.matches){for(let i=0;i<26;i++)u.krok(DT)}}if(!ziv.length)return;if(!bezi){bezi=1;cas=performance.now();requestAnimationFrame(smyc)}}
