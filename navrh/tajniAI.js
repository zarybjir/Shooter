// Pravidla skrytých protivníků (Provazník, Funebrák) a kresby kolem nich. Modely a postoje jsou v tajniBossi.js.
import{abs,sin,cos,atan2,hypot,PI,min,max,R,cl,uh,los,D}from'./pomoc.js';import{ruch}from'./zvuk.js';
const SV=[-1,1];
export const ET={provaz:{hp:520,r:.9,v:4.4,s:1.8,boss:1,u:4,n:'Ropemaker'},hrobar:{hp:360,r:1.25,v:3.0,s:1.9,boss:1,u:5,arm:.05,n:'Undertaker'}};
// ---------- chování ----------
export function tajniAI(C,F){const{toc,jdi,vol,nap,odd,lah,pruh,kul,faze,cara,mist,volno}=F,b2=(o,q)=>[cl(o[0],q.x0+1.2,q.x1-1.2),cl(o[1],q.z0+1.2,q.z1-1.2)];
// provazy drží v e.lin; přeseknutý ustřelí zpátky a Provazníka omráčí
const pridej=(e,ax,az,bx,bz,za,dr)=>(e.lin||(e.lin=[])).push({ax,az,bx,bz,nab:za,t:za+dr,id:e.li=(e.li||50)+1});
const volneJ=G=>G.jamy.filter(q=>!q.p.length&&!q.pryc);
// Funebrák: rána lopatou ve chvíli, kdy se vzpamatovává nebo je omráčený, ho pošle dozadu; stojí-li za ním jáma, spadne do ní
C.sraz=h=>{const G=C.G,e=G.boss;if(!e||e.k!='hrobar'||e.dead||e.klek>0||!h.sh.has(e)||h.sh.has('sraz')||!['odd','omr','utok'].includes(e.st))return;h.sh.add('sraz');const s=h.ska,q=volneJ(G).find(q=>{const x=q.x-e.x,z=q.z-e.z,l=hypot(x,z)||1;return l<4.6&&(x*sin(s)+z*cos(s))/l>.45});if(q){e.st='pada';e.t=.5;e.jm=q;ruch('duh');C.otres(.6)}else{e.kx+=sin(s)*6;e.kz+=cos(s)*6}};
C.presekni=(h,uv)=>{const e=C.G.boss;if(!e||e.k!='provaz'||e.dead)return 0;const x=h.x+sin(h.ska)*1.1,z=h.z+cos(h.ska)*1.1;let n=0;e.lin=(e.lin||[]).filter(q=>{const dx=q.bx-q.ax,dz=q.bz-q.az,l=dx*dx+dz*dz||1,u=cl(((x-q.ax)*dx+(z-q.az)*dz)/l,0,1),d=hypot(q.ax+dx*u-x,q.az+dz*u-z);if(d>1.75)return true;n++;C.jiskry(q.ax+dx*u,1,q.az+dz*u,12,'#f0e0b8',16);C.fx({k:'kruh',x:q.ax+dx*u,z:q.az+dz*u,r0:.3,r1:2.4,t:.25,m:.25,c:'#f0e0b8'});return false});if(e.uva>0&&D(e,h)>1.6){e.uva=0;n++;C.ui.vzal('Cut loose')}
 if(n){h.nez=max(h.nez,.3);ruch('nit');C.otres(.4);e.pre=(e.pre||0)+n;C.zran(e,e.max*.012*n,0,0,{past:1});if(e.pre>=(e.f2?4:3)){e.pre=0;e.lin=[];if(!(e.klek>0)){e.st='omr';e.t=2.4;e.uva=0;ruch('zlomek');C.ui.vzal('It loses its thread',true)}}}return n};
return{
provaz(e,dt,d,a,c){const G=C.G,h=G.h,o=mist(),f2=e.hp<e.max*(e.pf||.5);if(f2&&!e.f2){faze(e);e.lin=[];C.ui.vzal('It ties the other end to you',true);e.t=.5;e.ak='';e.pris='uvaz'}
 e.lin=(e.lin||[]).filter(q=>{q.nab-=dt;q.t-=dt;if(q.t>0)cara(e,q.id,{typ:'snura',ax:q.ax,az:q.az,bx:q.bx,bz:q.bz,w:.2,u:3,nab:q.nab>0?1:0});return q.t>0});
 // uvázaný hrdina nemůže dál než na délku provazu, který se pomalu zkracuje
 if(e.uva>0){e.uva-=dt;e.del=max(4.2,e.del-dt*.55);if(d>e.del){const f=(d-e.del);h.vx-=sin(a)*min(60,f*55)*dt*3;h.vz-=cos(a)*min(60,f*55)*dt*3;if(f>1.4){h.x-=sin(a)*(f-1.4);h.z-=cos(a)*(f-1.4)}}}
 if(e.st=='jde'){e.a+=uh(a-e.a)*min(1,dt*6);// couvá, jak provazníci chodili
  const u=d<7?a+PI:d>11?c.sm:a+PI/2*e.sm;jdi(e,u,e.v*(d<7?1.05:.8));if(e.nz)e.sm*=-1;if(e.t<0){const l=['sit','jehly',...(f2?['uvaz','koridor']:['koridor'])].filter(q=>q!=e.ak&&q!=e.nez&&!(q=='uvaz'&&e.uva>0));e.ak=e.pris||(d<4.4&&e.ak!='hak'?'hak':los(l));e.pris=0;if(e.ak=='hak')nap(e,.56,3.4,true,'hak');else{nap(e,e.ak=='uvaz'?.75:.66,0,false,e.ak);if(e.ak=='uvaz')pruh(e.x,e.z,a,14,1.4,.75,{od:e,nic:1})}ruch('nit')}return}
 if(e.st=='nap'){if(e.ak!='uvaz')toc(e,a,dt,e.t>.15?9:0);else e.a=a;if(e.t>0)return;
  if(e.ak=='hak'){e.st='utok';e.t=.18;e.zas=0;ruch('sek');return}
  if(e.ak=='sit'){// mříž z provazů napříč sálem, mezery jsou široké
   const n=f2?4:3,sv=R()<.5;for(let i=0;i<n;i++){const u=(i+.5)/n+(R()-.5)*.1,k=(R()-.5)*3.4;if(sv){const x=cl(h.x+(u-.5)*17,o.x0+1,o.x1-1);pridej(e,cl(x-k,o.x0+.5,o.x1-.5),o.z0+.3,cl(x+k,o.x0+.5,o.x1-.5),o.z1-.3,1.15+i*.12,3.4)}else{const z=o.z0+(o.z1-o.z0)*u;pridej(e,max(o.x0+.3,h.x-15),z-k*.5,min(o.x1-.3,h.x+15),z+k*.5,1.15+i*.12,3.4)}}e.st='drzi';e.t=1.5;ruch('retez');return}
  if(e.ak=='koridor'){// dva provazy kolem hrdiny a třetí mezi nimi přijde později
   const b=a+PI/2,L=13;for(const s of SV){const x=h.x+sin(b)*s*2.3,z=h.z+cos(b)*s*2.3,p=b2([x+sin(a)*L,z+cos(a)*L],o),q=b2([x-sin(a)*L,z-cos(a)*L],o);pridej(e,p[0],p[1],q[0],q[1],.85,2.8)}pruh(e.x,e.z,a,min(22,d+7),2.5,1.45,{od:e});e.st='drzi';e.t=1.9;ruch('nit');return}
  if(e.ak=='jehly'){for(let i=0;i<(f2?9:6);i++)kul('jehla',e,a+(i-(f2?4:2.5))*.42,5.5,{cek:.55+i*.13,v2:19,t:3.4});ruch('jehla');vol(e,1.5);return}
  const p=(h.x-e.x)*sin(e.a)+(h.z-e.z)*cos(e.a),q=abs((h.x-e.x)*cos(e.a)-(h.z-e.z)*sin(e.a));if(p>0&&p<14.5&&q<1&&h.sk<=0){e.uva=7.5;e.del=max(6,d);C.ui.vzal('Tied. Cut it with the shovel',true);ruch('retez')}vol(e,.9);return}
 if(e.st=='drzi'){toc(e,a,dt,3);if(e.t<=0)vol(e,f2?.7:1)}
 else if(e.st=='utok'){e.wx=sin(e.a)*13;e.wz=cos(e.a)*13;if(!e.zas&&d<e.r+1.4){e.zas=1;if(C.uder(e)=='par'){e.lin=[];e.uva=0;return}}if(e.t<=0)odd(e,.85)}},
hrobar(e,dt,d,a,c){const G=C.G,h=G.h,o=mist(),f2=e.hp<e.max*(e.pf||.5);if(f2&&!e.f2){faze(e);C.ui.vzal('It knows every grave here',true);e.pris='propad'}
 const volne=()=>volneJ(G);
 if(e.st=='pada'){const q=e.jm,k=min(1,dt*9);e.x+=(q.x-e.x)*k;e.z+=(q.z-e.z)*k;e.vx=e.vz=0;if(e.t<=0){e.st='vjame';e.t=3.4;e.x=q.x;e.z=q.z;ruch('rakev');ruch('hrob');C.otres(1.2);C.kour(e.x,.3,e.z,18,1.2,['#4a3c2e','#3a3028'],6);C.zran(e,e.max*.13,0,0,{past:1});C.ui.vzal('Into its own grave',true);C.vy.vrat(50)}return}
 if(e.st=='vjame'){e.vx=e.vz=e.kx=e.kz=0;if(e.t<=0){const q=e.jm;G.jamy=G.jamy.filter(p=>p!=q);C.S.rek({id:0},q.x,q.z,'hrob',{prazdny:1,hp:3});C.S.ob=[...C.S.ob];e.z+=2;G.vlny.push({x:e.x,z:e.z,r:1,v:7,m:13,h:0,mez:a+(R()-.5)*2,ms:.6});ruch('boss');vol(e,.9)}return}
 if(e.st=='hloub'){e.nehm=.1;e.vx=e.vz=0;if(!e.vyl){const l=volne().filter(q=>q!=e.jm&&D(q,h)>1).sort((p,q)=>D(p,h)-D(q,h)),q=l[0]||e.jm;if(e.t<.95){e.vyl=q;e.x=q.x;e.z=q.z;lah('dlan',q.x,q.z,1,{r:2.9},.95);ruch('hrob')}}else if(e.t<=0){const q=e.vyl;e.vyl=0;e.nehm=0;e.st='odd';e.t=1.5;e.x=q.x;e.z=q.z;e.z+=.01;const b=atan2(h.x-q.x,h.z-q.z);e.x+=sin(b)*2;e.z+=cos(b)*2;C.S.srazka(e,1);C.kour(q.x,.5,q.z,20,1.3,['#4a3c2e','#3a3028'],7);C.otres(1.1);for(let i=0;i<8;i++)kul('kost',e,b+i*.785,8.5,{w:i%2?.4:-.4})}return}
 if(e.st=='kope'){e.vx=e.vz=0;if(e.t<=0){const[x,z]=e.mi;C.dopad(x,z,4);if(volno(x,z,1.2)&&!G.jamy.some(q=>hypot(q.x-x,q.z-z)<3.2)&&D({x,z},h)>1.2){if(volne().length>5){const s=volne().sort((p,q)=>D(q,h)-D(p,h))[0];G.jamy=G.jamy.filter(q=>q!=s)}C.jam.otevri({x,z}).hrob=1}e.kn=(e.kn||0)+1;if(f2&&e.kn<2||e.kn<1){e.mi=b2([h.x+h.vx*.35,h.z+h.vz*.35],o);lah('dlan',e.mi[0],e.mi[1],1,{r:2},.8);e.t=.8}else{e.kn=0;odd(e,1.2)}}return}
 if(e.st=='jde'){toc(e,a,dt,5);if(d>3.4)jdi(e,c.sm);if(e.t<0){const l=['kop','rakev','mach',...(f2&&volne().length>1?['propad','propad']:[])].filter(q=>q!=e.ak&&q!=e.nez);e.ak=e.pris&&volne().length>1?e.pris:d<4.2&&e.ak!='mach'?'mach':los(l);e.pris=0;if(e.ak=='mach')nap(e,.62,4.1,true,'mach');else{nap(e,e.ak=='rakev'?.75:.6,0,false,e.ak);if(e.ak=='rakev')for(let i=0;i<(f2?3:1);i++)pruh(e.x,e.z,a+(i?(i==1?.5:-.5):0),17,2,.75,{od:e})}}return}
 if(e.st=='nap'){if(e.ak=='mach')toc(e,a,dt,e.t>.16?8:0);else if(e.ak!='rakev')toc(e,a,dt,5);if(e.t>0)return;
  if(e.ak=='mach'){e.st='utok';e.t=.2;e.zas=0;ruch('kosa');C.otres(.5,e.a);return}
  if(e.ak=='kop'){e.mi=b2([h.x+h.vx*.3,h.z+h.vz*.3],o);e.st='kope';e.t=.95;e.kn=0;lah('dlan',e.mi[0],e.mi[1],1,{r:2},.95);ruch('zabod');return}
  if(e.ak=='rakev'){const n=f2?3:1;e.rak=[];for(let i=0;i<n;i++){const b=e.a+(i?(i==1?.5:-.5):0);e.rak.push({x:e.x,z:e.z,a:b,t:.5})}ruch('rakev');C.otres(.7);e.st='odd';e.t=1.3;const q=b2([e.x+sin(e.a)*15,e.z+cos(e.a)*15],o);G.casy.push({t:.5,f:()=>{if(e.dead)return;for(let i=0;i<(f2?2:1);i++)C.nepr(R()<.2?'kostra':'drobek',q[0]+R()-.5,q[1]+R()-.5,.6);C.kour(q[0],.6,q[1],14,1,['#5a4630','#3a3028'],5);ruch('pad')}});return}
  const q=volne().sort((p,q)=>D(p,e)-D(q,e))[0];if(!q){vol(e,.4);return}C.kour(e.x,.6,e.z,16,1.2,['#4a3c2e','#3a3028'],6);e.jm=q;e.x=q.x;e.z=q.z;e.st='hloub';e.t=1.9;e.vyl=0;ruch('hrob');return}
 if(e.st=='utok'){e.wx=sin(e.a)*9;e.wz=cos(e.a)*9;if(!e.zas&&d<3.7&&abs(uh(a-e.a))<1.2){e.zas=1;if(C.uder(e)=='par'){e.st='omr';e.t=1.9;return}}if(e.t<=0)odd(e,1.15)}}}}
// ---------- kresby ----------
export function tajniObraz(e,nap,kon,cr,t,dt,{C,X,sv,lano,S1,K}){const G=C.G,h=G.h,m=e.s*1.33;if(e.sn>0)return;
 if(e.k=='provaz'){sv.dej(e.x,e.z,5,'#ffe0a8',.55);if(nap){if(e.ak=='hak')K(1.5,2.6);else if(e.ak!='uvaz')X.kruh.dej(e.x,.05,e.z,4-nap*2.4,1,4-nap*2.4,0,0,0,cr,.9)}const sa=sin(e.a),ca=cos(e.a),hx=e.x+sa*.5*m,hz=e.z+ca*.5*m;if(e.uva>0){const d=D(e,h),nap_=d>e.del-.6;lano(hx,1.25*m,hz,h.x,1.05,h.z,.034,nap_?'#fff0d0':'#d8c08a',nap_?.06:1.1,9);for(let i=0;i<8;i++){const a=i*.785,b=a+.785;X.jisk.usek(h.x+sin(a)*.36,1.0,h.z+cos(a)*.36,h.x+sin(b)*.36,1.0,h.z+cos(b)*.36,.03,'#d8c08a',1)}X.kruh.dej(h.x,.05,h.z,1,1,1,0,0,0,'#cfe6ff',.55)}
  for(const q of e.lin||[])for(const[x,z]of[[q.ax,q.az],[q.bx,q.bz]])C.S.d.kulik?.dej(x,0,z,1,0,0,0);if(e.st=='jde'||e.st=='drzi')lano(hx,1.15*m,hz,e.x-sa*1.2,.06,e.z-ca*1.2,.02,'#e0c890',.3,5)}
 else{sv.dej(e.x,e.z,5.5,'#c8c0e8',.5);if(nap){if(e.ak=='mach')K(1.8,3.3);else X.kruh.dej(e.x,.05,e.z,4.4-nap*2.4,1,4.4-nap*2.4,0,0,0,cr,.9)}if(e.rak)for(const q of e.rak){q.t-=dt;if(q.t>0){const l=(1-q.t/.5)*16;C.S.d.rakevO.dej(q.x+sin(q.a)*l,.5+.5*sin(l*.2),q.z+cos(q.a)*l,1.5,0,q.a,l*.25)}}if(e.st=='vjame'){const p=e.t/3.4;X.kruh.dej(e.x,.06,e.z,1.3+1.4*p,1,1.3+1.4*p,0,0,0,'#a9ecc2',.9)}
  // jáma, do které ho teď jde srazit, svítí
  if(['odd','omr','utok'].includes(e.st))for(const q of G.jamy)if(hypot(q.x-e.x,q.z-e.z)<4.6){X.kruh.dej(q.x,.06,q.z,1.7,1,1.7,0,0,0,'#a9ecc2',.8);X.cara.dej((q.x+e.x)/2,.05,(q.z+e.z)/2,.1,1,hypot(q.x-e.x,q.z-e.z),0,atan2(q.x-e.x,q.z-e.z),0,'#a9ecc2',.5)}}}
