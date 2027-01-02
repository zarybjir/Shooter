// Obraz vlastních střel: každá je skutečný předmět nebo tenká ostrá stopa a vyletí z ústí zbraně. Pravidla (poloha b.x, b.z a zásah) se tu jen čtou.
// Střela podle pravidel vzniká u středu hrdiny. Obraz ji proto začne kreslit přesně v ústí (C.usti) a posun během DOB vteřiny plynule zmizí.
// Patří sem i lano provazu a řetěz harpuny: obojí má váhu, prohne se a stáhne se zpátky.
import{sin,cos,atan2,hypot,PI,min,max,R,abs,exp}from'./pomoc.js';import{T,kost}from'./jadro.js';import{D}from'./castice.js';import{O}from'./ostre.js';
const DOB=.13,BILA='#fff4e2';
// obyčejné kulky: délka stopy, šířka, podíl bílé
const KULKA={brok:[1.25,.055],revo:[3,.062],samo:[1.9,.045],dvoj:[1.9,.05],flin:[1.3,.055]};
export function strely(C,{X,F,P,sv,zare,S}){
const E=()=>C.ef,os=(...a)=>C.ef.os.dej(...a),p=(...a)=>C.ef.p(...a),N=n=>C.ef.N(n);let hus=1,dt=.016,zk=null;
// kde se střela kreslí: {x,y,z}; první snímek je přesně ústí
const Q={x:0,y:0,z:0,s:0};
function misto(b,t,y0){const fp=C.fp,y=y0??b.y+(fp?0:.25);if(b.oT==null){b.oT=t;b.ox=b.oy=b.oz=0;const u=C.usti,h=C.G.h,st=(b.m??b.t)-b.t,z_=b.pohyb?0:st,x0=b.x-b.vx*z_,z0=b.z-b.vz*z_;
  if(u&&u.fp==fp&&(b.w?b.w.id==u.id:b.ne)&&!b.du&&!b.dite&&!b.mimo&&!b.zp&&!b.kosti&&st<.12&&!b.hit?.size&&hypot(u.x-h.x,u.z-h.z)<3.4&&hypot(x0-h.x,z0-h.z)<4.2){b.ox=u.x-b.x;b.oy=u.y-y;b.oz=u.z-b.z;b.od_=1}}
 const q=b.od_?max(0,1-(t-b.oT)/DOB):0;Q.s=t-b.oT;Q.x=b.x+b.ox*q;Q.y=y+b.oy*q;Q.z=b.z+b.oz*q;zk?.(b,Q);return Q}
// světelná nebo bílá stopa za střelou; do = odkud nejdál (neprotáhne se za ústí)
const ocas=(q,a,l,w,c,k=1,ty=O.stopa)=>{l=max(.22,min(l,q.s*q.v+.22));os(ty,q.x-sin(a)*l,q.y,q.z-cos(a)*l,w,q.x+sin(a)*w,q.y,q.z+cos(a)*w,w,c,k,0,.3)};
// částice z letící střely, n za vteřinu
const pada=(n,f)=>{if(R()<n*dt*C.ef.kv)f()};
const stin=(x,z,r,k=.4)=>{if(!C.fp&&S.dl(x/2|0,z/2|0)!=8)S.ob_.dej(x,.015,z,r,0,14,'#ffffff',k*hus,1)};
// roztočená věc: dva slabé srpky naznačí pohyb
const vir=(q,r,u,c,k=.5)=>{for(const o of[0,PI]){const a=u+o;let x=q.x+sin(a)*r,z=q.z+cos(a)*r;for(let i=1;i<4;i++){const b=a-i*.42,x2=q.x+sin(b)*r,z2=q.z+cos(b)*r;os(O.dym,x2,q.y,z2,.05*(1-i/3)+.004,x,q.y,z,.05*(1-(i-1)/3),c,1,k*(1-i/3),.2,k*(1-(i-1)/3));x=x2;z=z2}}};
// řetěz z článků mezi dvěma body; pr = průvěs
function retez(ax,ay,az,bx,by,bz,pr,r=1,vl=0){const l=hypot(bx-ax,by-ay,bz-az),n=min(70,Math.ceil(l/(.3*r)));let x=ax,y=ay,z=az;const t=C.cas0;for(let i=1;i<=n;i++){const u=i/n,s=sin(u*PI),w=vl*s*sin(u*11-t*34),x2=ax+(bx-ax)*u+w*(bz-az)/max(.01,l),y2=max(.06,ay+(by-ay)*u-pr*s),z2=az+(bz-az)*u-w*(bx-ax)/max(.01,l);F.clanek.usek(x,y,z,x2,y2,z2,r);x=x2;y=y2;z=z2}}
const LED=(q,a,r,t)=>{F.led.dej(q.x,q.y,q.z,r,0,a,t*9)};
const KR={
sip(b,t,q,a,c){const l=b.w?.id=='luk';const k=C.fp?.7:1,g=(l?1.7:2.3)*k;F.mujsip.dej(q.x,q.y,q.z,g,0,a,t*9,g,(l?1.35:.95)*k);const x=q.x,z=q.z;q.x-=sin(a)*(l?.8:.55);q.z-=cos(a)*(l?.8:.55);ocas(q,a,l?3.6:2.4,C.fp?.016:.034,BILA,.5*hus);q.x=x;q.z=z},
harp(b,t,q,a){const u=C.usti?.id=='harp'&&C.usti.fp==C.fp?C.usti:{x:C.G.h.x,y:1.3,z:C.G.h.z};F.harpuna.dej(q.x,q.y,q.z,C.fp?.9:1.35,0,a,0);if(!b.du){retez(u.x,u.y,u.z,q.x-sin(a)*.7,q.y,q.z-cos(a)*.7,.18,C.fp?.55:1,.16);har.push({x:q.x,y:q.y,z:q.z,t:.2,b,a})}},
koule(b,t,q,a){F.kadi2.dej(q.x,q.y,q.z,b.r*.95,t*11,a,t*4);pada(60,()=>p(D.kour,q.x-sin(a)*.25,q.y+.1,q.z-cos(a)*.25,(R()-.5)*.8,.5,(R()-.5)*.8,.5+R()*.35,.1,.42,'#8f8496',C.fp?.2:.42*hus,-.3,1,.2,0,0,(R()-.5)*2,.5));pada(40,()=>p(D.uhlik,q.x,q.y,q.z,b.vx*.2+(R()-.5)*2,R()*2,b.vz*.2+(R()-.5)*2,.4+R()*.3,.035,.01,'#ffdcb8',1,5,1,.2));stin(q.x,q.z,.5)},
paprsek(b,t,q,a,c){ocas(q,a,6.5,C.fp?.04:.085,c);if(b.lx!=null){/* za střelou zůstane zvlněná nit páry */const l=hypot(q.x-b.lx,q.z-b.lz);if(l>.3){E().os.pust(O.dym,b.lx,b.ly,b.lz,.03,q.x,q.y,q.z,.03,'#a9b4ba',.3,{a:.34,k:1});if(!C.fp)pada(50,()=>p(D.kour,q.x-sin(a)*R()*l,.14,q.z-cos(a)*R()*l,(R()-.5)*3,.3,(R()-.5)*3,.5+R()*.3,.12,.6,'#9a8f80',.3,0,2,.1,0,0,1))}}b.lx=q.x;b.ly=q.y;b.lz=q.z},
plamen(b,t,q,a,c,pr){if((b.n??(b.n=R()*3|0))==0)sv.dej(b.x,b.z,3.2,c,.3*hus);const e=s=>s.e_mor>s.e_ohen?'#9adf3a':s.e_mraz>s.e_ohen?'#8fdcff':'#ff8a2e',k=C.fp?.45:1,cc=e(b.s),l=min(1.7,q.s*q.v+.35)*k*(.8+.4*pr),r=(.16+.5*pr)*k*b.r/.5;os(O.ohen,q.x-sin(a)*l*.7,q.y,q.z-cos(a)*l*.7,r*.55,q.x+sin(a)*l*.5,q.y+.25*pr,q.z+cos(a)*l*.5,r,cc,hus<.45?.75:1,pr,b.ro_??(b.ro_=R()));if(b.n==0)pada(24,()=>p(D.jiskra,q.x,q.y,q.z,b.vx*.5+(R()-.5)*3,1.5+R()*2,b.vz*.5+(R()-.5)*3,.32,.026*(C.fp?.6:1),.008,'#ffd9a8',1,5,1.4,0,0,.03));if(b.n==1&&pr>.5)pada(14,()=>p(D.kour,q.x,q.y+.3,q.z,b.vx*.15,1.3,b.vz*.15,.7,.2,.8,'#3e3835',C.fp?.14:.3,0,1.6,.2,0,0,1,.3));if(b.n==2)C.ef.ch.dej(0,q.x,q.y+.4,q.z,r*1.6,.5,t*3)},
zebro(b,t,q,a,c){const r=1.9*b.r/.55;P.hrob.zebro.dej(q.x,q.y,q.z,r*(C.fp?.7:1),PI/2,t*26,0);vir(q,.5*r,t*26,'#e8dcc0',.55*hus);stin(q.x,q.z,.55)},
moucha(b,t,q,a,c){const r=min(1.7,b.r/.24),y=q.y+sin(t*30+b.x*4)*.1;os(O.roj,q.x,y,q.z,.62*r*(C.fp?.6:1),q.x+sin(a),y,q.z+cos(a),1,c,hus<.5?.8:1,0,((b.ro_??(b.ro_=R()))));F.moucha.dej(q.x,y,q.z,.62*r,0,a,sin(t*60)*.3)},
pila(b,t,q,a){const y=q.s<DOB?q.y+(.45-q.y)*min(1,q.s/DOB):.45,r=b.r*(b.od_?min(1,.55+q.s*5):1);F.pila.dej(q.x,y,q.z,r,0,t*34,0);q.y=y+.03;vir(q,r*1.04,t*34,'#cfd6dc',.5*hus);stin(q.x,q.z,r*1.1,.7);
 pada(150,()=>{const o=a+PI+(R()-.5)*.9,v=7+R()*9;p(D.jiskra,q.x-cos(a)*r*.6,.14,q.z+sin(a)*r*.6,sin(o)*v,2+R()*4,cos(o)*v,.22+R()*.2,.03,.008,BILA,1,20,1,0,0,.036)});
 if(!(b.rT>t)){b.rT=t+.05;if(b.rx!=null&&hypot(q.x-b.rx,q.z-b.rz)<3)E().kresba(6,(q.x+b.rx)/2,(q.z+b.rz)/2,max(.5,hypot(q.x-b.rx,q.z-b.rz)*.75),3.2,'#ffd9b0',.9,0,PI-a);b.rx=q.x;b.rz=q.z}},
vlna(b,t,q,a){/* varhany: zhuštěný vzduch, vidět je jen ohyb obrazu, tenká hrana a prach pod ní */const r=b.r,k=max(0,1-(1-b.t/b.m)**2),n=7;E().ch.dej(1,q.x-sin(a)*r*.55,q.y,q.z-cos(a)*r*.55,r*1.5,.75*k,0,.9);X.oblouk.dej(q.x-sin(a)*r*.9,q.y,q.z-cos(a)*r*.9,r*1.3,1,r*1.3,0,a-PI/2,0,'#e9e6f2',.17*k*hus);X.oblouk.dej(q.x-sin(a)*r*1.5,q.y-.2,q.z-cos(a)*r*1.5,r*1.1,1,r*1.1,0,a-PI/2,0,'#d8d4e4',.07*k*hus);
 if(!C.fp)for(let i=0;i<n;i++)pada(16,()=>{const o=(i/(n-1)-.5)*2.1,x=q.x-sin(a)*r*.9+sin(a+o)*r*1.3,z=q.z-cos(a)*r*.9+cos(a+o)*r*1.3;if(S.dl(x/2|0,z/2|0)!=8)p(D.kour,x,.16,z,sin(a+o)*4,.5,cos(a+o)*4,.45+R()*.35,.14,.7,'#a59b8a',.34,0,2.4,.12,0,0,(R()-.5)*2)})},
kosa(b,t,q,a,c){const r=b.r*1.3,k=min(1,b.t/b.m*1.6),x=b.x-sin(a)*(r*.75-.6),z=b.z-cos(a)*(r*.75-.6),y=C.fp?1.15:1.35;/* čepel se protočí zprava doleva, za ostřím zůstává jen roztřepený vzduch */const u=min(1,q.s/.07),o=1.25*(1-u);X.oblouk.dej(x,y,z,r,1,r,0,a-PI/2-o,0,'#f0b4e0',k);if(u<1)X.oblouk.dej(x,y-.1,z,r*.97,1,r*.97,0,a-PI/2-o-.7,0,c,.4*k)},
led(b,t,q,a){if(b.kosti){/* úlomek ze zmrzlého těla: převrací se a padá na zem */const u=1-b.t/b.m,y=max(.06,1.3+u*.9-2.4*u*u);F.led.dej(b.x,y,b.z,.62,t*17+b.vx,a,t*9);return}
 const r=1.02*min(2.2,b.r/.24)*(C.fp?.6:1);LED(q,a,r,t*.4+b.vz);ocas(q,a,1.5,C.fp?.02:.04,'#bfeaff',.8*hus);pada(26,()=>p(D.uhlik,q.x,q.y,q.z,b.vx*.1,.2,b.vz*.1,.35+R()*.25,.028,.008,'#d8f6ff',.9,3,1,.3))},
flaska(b,t,q,a,c,pr){q.y+=sin(pr*PI)*1.2;F.bana.dej(q.x,q.y,q.z,1.45*(C.fp?.7:1),t*14,0,t*9);pada(40,()=>p(D.kapka,q.x,q.y,q.z,b.vx*.25+(R()-.5),1,b.vz*.25+(R()-.5),.5,.03,.025,'#86a83a',1,18,.6,0,0,.03));stin(q.x,q.z,.35)},
lebka(b,t,q,a,c){const ob=b.obr,gr=b.od_?min(1,.5+q.s*5):1,r=gr*(ob?3.2:(b.w===undefined?1.3:.95+b.r*.5)*(C.fp?.7:1)),y=ob?1.6:q.y+.07*sin(t*13+(b.f_??(b.f_=R()*9))),kv=.16+.2*abs(sin(t*(ob?9:17)+(b.f_||0))),m=kost(null,q.x,y,q.z,-.12+.14*sin(t*11+(b.f_||0)),a,.16*sin(t*7),r);
 P.lebka.telo.m4(m);P.lebka.cel.m4(kost(m,0,-.2,.0,kv*1.6,0,0));const l=min(r*1.55,q.s*hypot(b.vx,b.vz)+.3),w=.3*r;if(!ob||1)for(const[o,d,s]of[[0,1,.1],[.24,.72,.5],[-.24,.64,.8]])os(O.duse,q.x-sin(a+o)*l*d,y-.02,q.z-cos(a+o)*l*d,.03*r,q.x-sin(a)*.05*r,y+.02*r,q.z-cos(a)*.05*r,w*(o?.55:1),b.hori?'#ff8a1a':c,hus<.5?.7:1,0,s);
 sv.dej(q.x,q.z,ob?6:2.4,c,(ob?.5:.14)*hus);stin(q.x,q.z,.42*r);pada(ob?40:14,()=>p(D.uhlik,q.x-sin(a)*.3*r,y,q.z-cos(a)*.3*r,(R()-.5),1+R(),(R()-.5),.5+R()*.4,.04,.01,c,1,-.3,1,.4))},
delo(b,t,q,a){F.kul.dej(q.x,q.y,q.z,.5,t*12,a,0);C.kour(b.x,1,b.z,1,.45,'#8a8478',1);sv.dej(b.x,b.z,3,'#ffcf9a',.5);stin(q.x,q.z,.6)},
sud(b,t,q,a){S.d[S.S.vyb].dej(b.x,.3,b.z,.9,t*16,a,0)},
hreb(b,t,q,a){F.hrebik.dej(q.x,q.y,q.z,1.9*(C.fp?.7:1),0,a,t*20);ocas(q,a,1.6,C.fp?.016:.036,'#e6ecf0',.9*hus)},
cep(b,t,q,a){const m=b.vl?.dx!=null?{x:b.vl.dx,z:b.vl.dz}:null,u=m||C.usti?.id!='cep'||C.usti.fp!=C.fp?{x:(m||C.G.h).x,y:1.4,z:(m||C.G.h).z}:C.usti,g=b.obr?1:.42,f=C.fp?.8:1;q.y=b.obr?1.1:q.y-.1;F.kadi2.dej(q.x,q.y,q.z,g*f,t*5,b.orb,.3);retez(u.x,u.y,u.z,q.x,q.y+g*.7*f,q.z,.12,b.obr?1.5:1);
 const c0=m||C.G.h,r=hypot(q.x-c0.x,q.z-c0.z);let x=q.x,z=q.z;for(let i=1;i<6;i++){const o=b.orb-i*.16,x2=c0.x+sin(o)*r,z2=c0.z+cos(o)*r,w=j=>g*.55*(1-j/5);os(O.dym,x2,q.y,z2,w(i)+.01,x,q.y,z,w(i-1),'#cfc4b8',1,.34*(1-i/5),.4,.34*(1-(i-1)/5));x=x2;z=z2}
 pada(70,()=>p(D.kour,q.x,q.y,q.z,b.vx*.06,.5,b.vz*.06,.55+R()*.4,.12*(1+g),.5*(1+g),'#b8a8a0',C.fp?.16:.3*hus,-.3,1,.2,0,0,1,.5));pada(50,()=>p(D.uhlik,q.x,q.y,q.z,b.vx*.1+(R()-.5)*2,1,b.vz*.1+(R()-.5)*2,.5+R()*.3,.04,.012,'#ffdcb8',1,3,.8,.3));stin(q.x,q.z,g*1.5)},
mina(b,t,q,a,c,pr){const y=q.y;if(!C.fp||hypot(b.x-C.G.h.x,b.z-C.G.h.z)>1.5)F.bomba.dej(q.x,y,q.z,C.fp?.7:.95,t*9,a,t*3);pada(70,()=>p(D.kour,q.x,y+.25,q.z,(R()-.5)*.6,.4,(R()-.5)*.6,.6+R()*.5,.08,.42,'#9a938c',C.fp?.2:.4*hus,-.2,1,.2,0,0,1,.6));pada(60,()=>p(D.jiskra,q.x,y+.3,q.z,(R()-.5)*4,2,(R()-.5)*4,.18,.02,.008,BILA,1,10,1,0,0,.03));stin(q.x,q.z,.3+.5*pr,.35+.45*pr);stin(b.x+b.vx*b.t,b.z+b.vz*b.t,.9*pr*pr,.6*pr)},
cibule(b,t,q){const l=b.leti>0?1-b.leti/.3:1,g=b.leti>0?.85:.75+.25*min(1,(b.m-b.t-.3)*4)+.04*sin(t*5+b.x*3),y=b.leti>0?q.y:0;F.cibule.dej(q.x,y,q.z,g,b.leti>0?t*11:0,b.x*3+b.z,0);stin(q.x,q.z,g*.9,.6);if(!(b.leti>0))sv.dej(b.x,b.z,1.7,C.zb().id=='cibu'?b.s.bar:'#c8a0dc',.24)},
list(b,t,q,a,c){F.list.dej(q.x,q.y+.12*sin(t*6+b.orb*3),q.z,1.15*b.r/.3*(C.fp?.7:1),b.cek?.35*sin(t*9+b.orb):1.2,b.cek?b.orb+1.57:a,b.cek?.5:t*14);F.list.it?.setXYZW(F.list.i-1,.95,.9,.76,.34);if(!b.cek){q.s=9;ocas(q,a,1.5,.035,'#f2ecd8',.55*hus)}},
sekr(b,t,q,a,c){const r=min(2.4,1.75*b.r/.42),u=t*24*(b.zp?-1:1);P.hrob.sekr.dej(q.x,q.y,q.z,r*(C.fp?.7:1),PI/2,u,0);P.hrob.sekr.it?.setXYZW(P.hrob.sekr.i-1,.75,.85,.95,.22);vir(q,.5*r,u,'#dfe8ee',.6*hus);stin(q.x,q.z,.5)},
ton(b,t,q,a,c,pr){const r=.45+pr*.5;E().ch.dej(1,q.x,q.y,q.z,r*1.5,.6,0,.9);for(const o of[0,.42])X.oblouk.dej(q.x-sin(a)*(r+o),q.y,q.z-cos(a)*(r+o),r*(1-o*.5)*1.1,1,r*(1-o*.5)*1.1,0,a-PI/2,0,o?c:'#eafaf6',(.55-o*.7)*hus)},
odr(b,t,q,a){ocas(q,a,2.2,C.fp?.035:.075,'#ffd78a')},
// kámen vyražený palicí ze země
kamen_(b,t,q,a){F.bomba.dej(q.x,q.y,q.z,.5,t*13,a,t*7);F.bomba.it?.setXYZW(F.bomba.i-1,1.5,1.3,1.1,.2);stin(q.x,q.z,.3)},
// letící sek zbraní nablízko (duše a proměněný meč)
rez(b){C.nabO.rez(b,sv)}};
function strela(b,t){const a=atan2(b.vx,b.vz),s=b.s,ty=b.typ,pr=1-b.t/(b.m||1),q=misto(b,t,ty=='mina'?1.3*(1-pr)+4*b.lh*pr*(1-pr):ty=='cibule'&&b.leti>0?1.3*b.leti/.3+sin((1-b.leti/.3)*PI)*.9:undefined);q.v=hypot(b.vx,b.vz);const c=b.duch&&b.duch!==1?b.duch:b.hori?'#ff9a4a':s?(b.w?.id=='dvoj'&&b.odpal===false?s.bar2:s.bar):'#ffd8a8';if(b.hori&&R()<.4)C.kour(q.x,q.y,q.z,1,.2,'#ff8a1a',1);
 /* poslední rána a dokonale přebitý zásobník: žhavější střela s jiskrami */if(b.jas){const o=b.jas>1?1:.6;pada(70*o,()=>p(D.jiskra,q.x-sin(a)*R()*.8,q.y,q.z-cos(a)*R()*.8,b.vx*.25+(R()-.5)*5,1+R()*2,b.vz*.25+(R()-.5)*5,.25,.028*(C.fp?.6:1),.008,BILA,1,10,1,0,0,.032));if(KR[ty])ocas(q,a,2.2+o,(C.fp?.022:.05)*(1+o*.5),BILA,.7*hus)}
 const f=KR[ty];if(f)return f(b,t,q,a,c,pr);
 const k=KULKA[b.w?.id]||[1.5,.05],j=b.jas?1+.28*b.jas:1,g=(C.fp?.5:1)*max(1,b.r/.24)**.5*j;ocas(q,a,k[0]*j,k[1]*g,b.jas?BILA:c,hus<.45?.8:1)}
// ---------- řetěz harpuny se po doletu stáhne zpátky do hlavně ----------
let har=[],zpet=[];function harpuny(dt){const G=C.G;for(const h of har)if(!G.moje.includes(h.b))zpet.push(h);har=[];for(const h of zpet){h.t-=dt;const u=C.usti?.id=='harp'&&C.usti.fp==C.fp?C.usti:null;if(!u){h.t=0;continue}const k=max(0,h.t/.2),x=u.x+(h.x-u.x)*k,y=u.y+(h.y-u.y)*k,z=u.z+(h.z-u.z)*k;F.harpuna.dej(x,y,z,C.fp?.9:1.35,0,h.a,0);retez(u.x,u.y,u.z,x-sin(h.a)*.7*k,y,z-cos(h.a)*.7*k,.5*k,C.fp?.55:1,.3)}zpet=zpet.filter(h=>h.t>0)}
// ---------- lano: rozvine se od ruky, špička práskne, pak se pod vlastní vahou stáhne zpátky ----------
const UZ=17;let lana=[];const ROZ=.075;
// a = směr, l = délka, cil = nepřítel, kterého lano ovine a táhne (nepovinné), str = na kterou stranu se vlní
function lano(a,l,cil,str=R()<.5?-1:1){if(C.sim)return;lana.push({a,l,cil,s:str,t:0,T:cil?.44:.37,n:null});if(lana.length>14)lana.shift()}
const ruka=()=>{const h=C.G.h,u=C.usti?.id=='bic'&&C.usti.fp==C.fp?C.usti:null;return u||{x:h.x+sin(h.a)*.5,y:1.35,z:h.z+cos(h.a)*.5}};
function kresliLana(dt){if(!lana.length)return;const r=ruka(),f=C.fp?.55:1;for(const q of lana){q.t+=dt;const h=C.G.h;let P_=q.n;
  if(!P_){/* rozvinutí: vlna běží od ruky ke špičce, zbytek lana zaostává vzadu */const u=min(1,(q.t+.008)/ROZ),kx=cos(q.a)*q.s,kz=-sin(q.a)*q.s,ex=q.cil?q.cil.x:h.x+sin(q.a)*q.l,ez=q.cil?q.cil.z:h.z+cos(q.a)*q.l,dx=ex-r.x,dz=ez-r.z;P_=[];for(let i=0;i<UZ;i++){const v=i/(UZ-1),c=v<u?v:u-(v-u)*.55,b=v<u?.48*sin(v/u*PI)*(1-u):.85*sin((v-u)*PI)*(1-u);P_.push({x:r.x+dx*c+kx*b,y:max(.1,r.y+((q.cil?1.1:1.25)-r.y)*c+(v<u?.35*sin(v/u*PI)*(1-u):.75*(v-u)*(1-u))),z:r.z+dz*c+kz*b})}
   if(u>=1){q.n=P_;for(let i=0;i<UZ;i++){const v=i/(UZ-1),w=.085*sin(v*8.5)*(.4+v);P_[i].px=P_[i].x+sin(q.a)*.07*v-kx*w;P_[i].py=P_[i].y-.05*sin(v*PI);P_[i].pz=P_[i].z+cos(q.a)*.07*v-kz*w}praskni(ex,ez,q)}}
  else{/* váha: uzly padají, lano se zkracuje směrem k ruce */const u=min(1,(q.t-ROZ)/(q.T-ROZ)),L=max(.02,q.l/(UZ-1)*(1-u**1.45*.97),q.cil&&!q.cil.dead&&u<.8?hypot(q.cil.x-r.x,1.1-r.y,q.cil.z-r.z)/(UZ-1):0),g=min(.034,dt);for(let i=1;i<UZ;i++){const n=P_[i],vx=(n.x-n.px)*.965,vy=(n.y-n.py)*.965,vz=(n.z-n.pz)*.965;n.px=n.x;n.py=n.y;n.pz=n.z;n.x+=vx;n.y+=vy-36*g*g;n.z+=vz;if(n.y<.07){n.y=.07;n.px=n.x-(n.x-n.px)*.6;n.pz=n.z-(n.z-n.pz)*.6}}
   const K=P_[UZ-1];const drzi=q.cil&&!q.cil.dead&&u<.8;if(drzi){K.x=q.cil.x;K.y=1.1;K.z=q.cil.z}for(let j=0;j<9;j++){P_[0].x=r.x;P_[0].y=r.y;P_[0].z=r.z;for(let i=1;i<UZ;i++){const A=P_[i-1],B=P_[i],dx=B.x-A.x,dy=B.y-A.y,dz=B.z-A.z,d=hypot(dx,dy,dz)||.001;if(d<=L)continue;if(drzi&&i==UZ-1){const posun=(d-L)/d;A.x+=dx*posun;A.y+=dy*posun;A.z+=dz*posun;continue}const k=(d-L)/d*(i==1?1:.5);B.x-=dx*k;B.y-=dy*k;B.z-=dz*k;if(i>1){A.x+=dx*k;A.y+=dy*k;A.z+=dz*k}}}}
  for(let i=1;i<UZ;i++){const A=P_[i-1],B=P_[i];if(hypot(A.x-B.x,A.y-B.y,A.z-B.z)>.02)F.lano.usek(A.x,A.y,A.z,B.x,B.y,B.z,(1-.45*i/UZ)*f)}const Z=P_[UZ-1],Y=P_[UZ-2];F.uzel.dej(Z.x,Z.y,Z.z,f,0,atan2(Z.x-Y.x,Z.z-Y.z),0)}lana=lana.filter(q=>q.t<q.T)}
function praskni(x,z,q){const y=q.cil?1.1:1.25,f=C.fp;if(C.klidE||C.klid)return;
 // Krátké zvíření vzduchu u špičky. Úlomky podle materiálu řeší zásah v rukopis.js.
 C.ef.ohyb(x,y,z,f?.32:.64,.54,.07);
 C.ruk.puf({x,y,z},q.a,2,3,.24,'#c8af88',f?.48:1,.24,1.1,0)}
return{misto,lano,strela,retez,
 zacni(h,d){hus=h;dt=d},konec(d){harpuny(d);kresliLana(d)},vymaz(){lana=[];har=[];zpet=[]},
 // pro zkoušky: lana a funkce, která dostane každé vykreslené místo střely
 get lana(){return lana},set zkus(f){zk=f}}}
// válec mezi dvěma body pro díl postavený podél osy Y v délce 1
const V0=new T.Vector3(0,1,0),V1=new T.Vector3,M=new T.Matrix4,Qt=new T.Quaternion,V2=new T.Vector3,V3=new T.Vector3;
export const usekDilu=(d,l0=1)=>{d.usek=function(ax,ay,az,bx,by,bz,r=1){V1.set(bx-ax,by-ay,bz-az);const l=V1.length()||.001;Qt.setFromUnitVectors(V0,V1.divideScalar(l));M.compose(V2.set((ax+bx)/2,(ay+by)/2,(az+bz)/2),Qt,V3.set(r,l/l0,r));this.m4(M)}};
// modely střel, které ostatní soubory nemají
export const MODELY={
// tři prameny zkroucené kolem sebe, délka 1
lano(k){k.hu=.7;k.mat('latka');for(let j=0;j<3;j++){const P=[];for(let i=0;i<=6;i++){const a=i/6*PI*1.34+j*2.094;P.push([cos(a)*.03,-.52+i/6*1.04,sin(a)*.03])}k.h(['#b39c74','#8f7a54','#a68f66'][j],P,.036,.036,0,0,6,4)}},
uzel(k){k.hu=.7;k.mat('latka');k.r('#9c8560',[0,0,.02],[.085,.085,.1],0,0,0,1,.16);for(let i=0;i<5;i++)k.h('#b39c74',[[0,0,.08],[sin(i*1.26)*.03,cos(i*1.26)*.03,.18],[sin(i*1.26)*.07,cos(i*1.26)*.07,.27]],.014,.004,0,0,3,3)},
// dva články řetězu, délka .3
clanek(k){k.hu=.5;k.mat('kov');const c='#8d939b';for(const[y,r]of[[-.075,0],[.075,PI/2]])k.add(new T.TorusGeometry(.05,.017,4,9).scale(1,1.9,1),c,[0,y,0],[0,r,0],1,.9,.1)},
harpuna(k){k.hu=.6;k.mat('kov');k.c('#8b9098',.03,.036,1.3,[0,0,-.1],[PI/2,0,0],.9,.05,6);k.c('#c6ccd2',0,.075,.42,[0,0,.72],[PI/2,0,0],1,.12,4);for(const s of[-1,1])k.e('#b4bac0',[[0,.16],[.17,-.16],[.13,-.2],[0,-.03]],.03,[0,-.015,.62],[PI/2,0,s>0?0:PI],1,.95,.08);k.t('#7a7f87',.07,.02,[0,0,-.8],[0,PI/2,0],6.283,.9,0,8);k.mat('latka');k.c('#4a6a80',.045,.045,.2,[0,0,-.3],[PI/2,0,0],0,0,6)},
bomba(k){k.hu=.6;k.mat('kov');k.b('#3e4044',0,.24,0,.8,.05,6);k.t('#5c5f64',.243,.022,0,[PI/2,0,0],6.283,.9,0,14);k.t('#5c5f64',.243,.022,0,[0,0,0],6.283,.9,0,14);k.c('#6a6c70',.06,.075,.09,[0,.25,0],0,.9,0,8);k.mat('latka');k.h('#b39c74',[[0,.28,0],[.03,.36,.01],[.01,.43,.05]],.018,.014,0,0,4,4)},
mosaz(k){k.hu=.6;k.mat('kov');k.c('#b98d4a',.026,.03,.15,0,0,.95,.06,7);k.c('#8a6430',.033,.033,.018,[0,-.075,0],0,.95,0,7)}};
