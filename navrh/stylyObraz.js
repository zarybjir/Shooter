// Obraz stylů povolání: ukazatel mechaniky přímo na hrdinovi, značky živlů nad nepřáteli a duchové média. Pravidla jsou ve styly.js a sbor.js, tady se z nich jen čte.
// Žádné kroužky na zemi a nic červeného ani zlatého. Duchy kreslí bestiar.js průsvitným materiálem (e.duch_).
import{D}from'./castice.js';import{T,Kus,Dil,Kresby,Plocha}from'./jadro.js';import{STYL,PRVKY,DOBA_Z}from'./styly.js';import{vyska}from'./podzemi.js';
const{sin,cos,PI,hypot,min,max,abs,ceil,floor,random:R}=Math,ZV=1.3;
export function stylyObraz(C,{sc,FXT,X,S,zare,sv,ef,best,P}){
const g1=f=>{const k=new Kus;f(k);return k.hotovo()};
// kus hlíny na kabátě: nepravidelná hrouda s kamínky a kořínkem
const hlina=new Dil(sc,g1(k=>{k.mat('hlina');const r=i=>{const s=sin(i*127.1+3)*43758.5;return s-floor(s)};k.r('#b8875a',0,[.23,.19,.19],[.2,0,.1],0,.12,1,.2);k.r('#c99a6c',[.15,.08,.06],[.12,.11,.11],[.5,.3,0],0,.14,1,.22);k.r('#9a6c46',[-.13,-.07,.05],[.13,.12,.12],[0,.6,.4],0,.1,1,.22);k.mat('kamen');for(let i=0;i<5;i++)k.r('#a89a86',[(r(i)-.5)*.42,(r(i+9)-.5)*.34,.1],.035+.03*r(i+4),[i,i*2,0],0,0,1,.2)}),16);
// malý zvon nad hlavou zvoníka
const zvon=new Dil(sc,g1(k=>{k.mat('kov');k.o('#b08a5a',[[.27,-.3],[.25,-.24],[.185,-.1],[.155,.06],[.12,.17],[.05,.22],[.0,.225]],0,0,1,0,0,14);k.o('#8a683e',[[.235,-.31],[.275,-.3],[.262,-.26]],0,0,1,0,0,14);k.t('#8a683e',.06,.018,[0,.27,0],[0,0,0],6.283,0,0,10);k.b('#4a3a2a',[0,-.3,0],.055,0,0,0,5)}),3);
// vlastní záře a čáry nezapisují průhlednost: přes tmavého hrdinu by ji závěr obrazu četl jako kód obrysu a kreslil po něm čáry
const ZR=new Kresby(sc,FXT,160,{ro:8,svit:1}),CR=new Plocha(sc,new T.BoxGeometry(1,1,1),160,{ro:7.2,zem:1,f:'gl_FragColor=vec4(vT.rgb*1.7,vT.a);'});Object.assign(ZR.m.material,{blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
const zar=(x,y,z,v,c,a=.8)=>ZR.dej(x,y,z,v,0,14,c,a*.5,1),cara=(a,b,w,c,o)=>CR.usek(a[0],a[1],a[2],b[0],b[1],b[2],w,c,o);
// místo vůči hrdinovi: s do strany (+ vpravo), y výška, d dopředu
const u=(h,s,y,d)=>[h.x-cos(h.a)*s*ZV+sin(h.a)*d*ZV,(h.y||0)+y*ZV,h.z+sin(h.a)*s*ZV+cos(h.a)*d*ZV];
let c0=0,dt=0,kl=0;const u3=(t,T)=>max(0,1-(t||0)/T);
const ST={
// požehnané rány jsou plamínky za ramenem, ostří lopaty svítí na zádech
hrobnik(G,h,s,t){const n=(s.n||0)*5,m=ceil(n-.01);for(let i=0;i<m;i++){const q=min(1,n-i),a=(i-2)*.34,p=u(h,sin(a)*.62,1.72+.1*cos(a*2)+.03*sin(c0*3+i),-.3-.12*cos(a));S.plam(zare,...p,.2+.16*q,i*2.7,'#a9ecc2');sv.dej(p[0],p[2],1.5,'#a9ecc2',.16*q)}
 const o=s.o||0;if(o>.04&&!(h.sek<.25)){const a=u(h,.1,.5,-.26),b=u(h,-.16,1.62,-.3),pl=o>=1;cara(a,b,.018+.022*o,pl?'#f4f8ff':'#c4d2ea',.25+.6*o);if(pl){const k=.5+.5*sin(c0*9);zar(b[0],b[1],b[2],.42+.2*k,'#e6efff',.8);zar(a[0],a[1],a[2],.3,'#e6efff',.5)}}
 if(s.v>0){const k=min(1,s.v);if(R()<dt*26)ef.p(D.duch,h.x+(R()-.5)*.8,.2+R()*.5,h.z+(R()-.5)*.8,0,1.6+R(),0,.7,.1,.05,'#a9ecc2',.7*k,0,.6,0,0,.3);sv.dej(h.x,h.z,3.6,'#a9ecc2',.45*k)}},
// kusy hlíny na ramenou, zádech a hrudi; před drtivou ranou se z nich sype a ruka se rozsvítí
kopac(G,h,s,t){const M=[[.36,1.55,-.02,.35],[-.36,1.55,-.02,-.35],[0,1.42,-.3,PI],[.2,1.28,.27,0],[-.2,1.28,.27,0],[.26,1.0,-.26,PI],[-.26,1.0,-.26,PI]],n=floor(s.k||0),bo=.04*sin(h.f||0)*(h.run||0),no=t-(s.kT??-9);for(let i=0;i<n;i++){const[a,y,d,r]=M[i],p=u(h,a,y+bo,d),z=i==n-1&&no<.25?1+.9*sin(no/.25*PI):1;hlina.dej(p[0],p[1],p[2],1.3*z*(i<2?1.12:1),0,h.a+r,i*.7);if(hlina.i)hlina.it.setXYZW(hlina.i-1,.86,.62,.42,.3+(z>1?.4:0))}
 const pr=n>=1&&s.rt>t&&s.r==(C.G.um.kp_dva?1:2);if(pr){const p=u(h,.34,1.15,.3),k=.6+.4*sin(c0*14);zar(...p,.5+.3*k+.06*n,'#ffe2c0',.75);sv.dej(h.x,h.z,2.6+.3*n,'#ffd9b0',.4*k);if(R()<dt*(8+5*n))ef.p(D.ulomek,h.x+(R()-.5)*.8,1.4+R()*.6,h.z+(R()-.5)*.8,(R()-.5)*1.5,.6,(R()-.5)*1.5,.6,.05+R()*.05,.04,R()<.5?'#7a5236':'#a07a58',1,7,.6,0,0,.05,5)}
 const q=t-(s.drT??-9);if(q<.3)for(let i=0;i<2;i++)X.sek.dej(h.x+sin(h.ska)*(.3+i*.5),1.1-.3*i,h.z+cos(h.ska)*(.3+i*.5),3.3+i*.5,1,(3.3+i*.5)*h.ss,0,h.ska-PI/2,0,i?'#a87850':'#f2dcc0',min(1.7,q*6))},
// převody jsou pera světla na zádech: čím rychlejší, tím širší křídla
posel(G,h,s,t){const g=s.g||0,no=t-(s.gT??-9);for(let i=0;i<g;i++){const k=i%2?-1:1,j=(i>>1),b=h.run||0,p=i==4?u(h,0,1.62,-.24):u(h,k*.16,1.5+.05*j,-.24),q=i==4?u(h,0,2.02,-.72-.2*b):u(h,k*(.62+.24*j),1.62+.24*j+.05*sin(c0*5+i),-.5-.16*j-.28*b),z=i==g-1&&s.gS>0&&no<.3?1+1.6*(1-no/.3):1;cara(p,q,.045*z,'#6eeaff',.85);cara([(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2],q,.055*z,'#c8f8ff',.5);if(z>1)zar(...q,.5*z,'#6eeaff',.7)}
 if(g>0)sv.dej(h.x,h.z,2+.4*g,'#6eeaff',.1+.06*g);if(g>2&&h.run>.6&&R()<dt*g*9)ef.p(D.duch,h.x+(R()-.5)*.6,.4+R()*1.4,h.z+(R()-.5)*.6,-h.vx*.12,0,-h.vz*.12,.34,.06,.03,'#9defff',.55,0,1,0,0,.3);
 if(g>=5){const p=u(h,0,1.5,-.3);zar(...p,.9+.2*sin(c0*8),'#6eeaff',.45)}},
// zvon nad hlavou se houpe do rytmu; jiskry se k němu stahují a v době se rozsvítí
zvonik(G,h,s,t){for(const e of G.foes)if(e.rez>t&&!e.dead&&!(e.sn>0)){const y=1.1*(e.s||1),q=u3(t-(e.reT??-9),.4);if(R()<dt*9||q>.9)ef.p(D.zar,e.x+(R()-.5)*.5,y+(R()-.5)*.9,e.z+(R()-.5)*.4,0,.5,0,.3,.1,.3+.4*q,'#c2a8ff',.6);sv.dej(e.x,e.z,2.2,'#c2a8ff',.25+.7*q)}
 if(!(s.kon>t))return;const q=(t-s.t0)/DOBA_Z,f=q-floor(q),do_=1-f,jde=C.sy.zni(),p=u(h,0,2.55,-.12),a=.85*cos(PI*q),ud=u3(t-(s.uT??-9),.3),v=1.15+.3*ud;zvon.dej(p[0],p[1]+.1*(1-abs(sin(PI*q))),p[2],v,0,0,a);
 if(zvon.i)zvon.it.setXYZW(zvon.i-1,.76,.66,1,jde?.62:.12+.5*ud);sv.dej(h.x,h.z,3+2*ud,'#c2a8ff',.2+.6*ud+(jde?.4:0));
 if((s.ch||0)<C.sy.nej()){const r=.22+1.15*do_*(f>.15?1:0);if(f>.15)for(let i=0;i<5;i++){const b=i*1.2566+c0*.8;zar(p[0]+cos(b)*r,p[1]-.1+sin(b)*r*.75,p[2]+.05,.2+.16*f,'#d8c6ff',.35+.6*f)}if(jde)zar(p[0],p[1]-.05,p[2],1.1,'#d8c6ff',.75)}
 for(let i=0;i<(s.ch||0);i++)zar(p[0]+(i-(s.ch-1)/2)*.26,p[1]+.5,p[2],.24,'#ffffff',.9)},
// živel svítí u ústí, druhý čeká u boku
vdovec(G,h,s,t){const c=PRVKY[s.z]?.[1],q=u3(t-(s.zT??-9),.35);if(c){const m=C.usti&&C.usti.id==C.zb().id?[C.usti.x,C.usti.y,C.usti.z]:u(h,.2,1.05,.9);znak(s.z,m[0],m[1]+.05,m[2],.55+.6*q,c0);zar(...m,.55+1.1*q,c,.6+.3*q);sv.dej(m[0],m[2],2.6+2*q,c,.55);const d=s.dz&&PRVKY[s.dz]?.[1];if(d&&d!=c){const p=u(h,-.34,.85,-.2);zar(...p,.26,d,.7)}}
 for(const e of G.foes)if(e.zn&&e.znT>t&&!e.dead&&!(e.sn>0)&&!e.jam){const y=(e.boss?3.4:e.mala?1.25:2.5*(e.s||1))+.06*sin(c0*3+e.x),k=min(1,(e.znT-t)*1.5),v=(e.mala?1.05:1.4)*(1+.22*((e.znN||1)-1));znak(e.zn,e.x,y,e.z,v*k,c0+e.x);zar(e.x,y,e.z,.5*v*k,PRVKY[e.zn][1],.3);sv.dej(e.x,e.z,1.9,PRVKY[e.zn][1],.35*k)}
 for(const e of G.foes)if(e.skl>t&&!e.dead&&R()<dt*14)ef.p(D.led,e.x+(R()-.5)*.7,.5+R()*1.2,e.z+(R()-.5)*.6,0,.3,0,.5,.05,.09,'#d8f4e0',.9)},
// vsazené mince krouží kolem ruky se zbraní, ubývají s časem
kramar(G,h,s,t){const n=s.st?ceil(s.st*3*max(.12,s.t/s.tM)):0,p=u(h,.24,1.1,.5),v=.34+.1*(s.st||0);for(let i=0;i<n;i++){const a=c0*(3.2+s.st)+i*2*PI/n,y=p[1]+sin(a*1.0+i)*.14;S.d.mince.dej(p[0]+cos(a)*v*ZV,y,p[2]+sin(a)*v*ZV,1.75+.12*s.st,c0*3+i,a*2,0);if(S.d.mince.i)S.d.mince.it.setXYZW(S.d.mince.i-1,.97,.88,.68,.5)}if(s.st){const k=s.t<1.6?.5+.5*sin(c0*18):1;zar(...p,.5+.2*s.st,'#efdcae',(.2+.12*s.st)*k);sv.dej(p[0],p[2],2+.7*s.st,'#efdcae',.35*k)}
 const q=t-(s.prT??-9);if(q<.5&&!s.prK){s.prK=1;for(let i=0;i<9;i++){const a=R()*6.28;ef.p(D.ulomek,p[0],p[1],p[2],cos(a)*3,2+R()*2,sin(a)*3,.7,.07,.06,'#b8a888',1,9,.4,0,0,.05,9)}}else if(q>.5)s.prK=0},
medium(G,h,s,t){const l=G.sbor||[];if(s.roz>0&&C.sy.S().cil&&!s.cil.dead){const e=s.cil,k=u3(s.rozM-s.roz,.5);if(k>0)for(const q of l)cara([q.x,1.2,q.z],[e.x,1.1,e.z],.02,'#8ff0d0',.5*k)}}};
// značka živlu: každá má jiný tvar, ne jen barvu
function znak(z,x,y,w,v,t){const c=PRVKY[z][1];if(z=='ohen'){S.plam(zare,x,y-.12*v,w,.5*v,x+1,'#ffa868');return}
 if(z=='mraz'){for(let i=0;i<3;i++){const a=i*PI/3+.3*sin(t*.7),X_=cos(a)*.24*v,Y_=sin(a)*.24*v;cara([x-X_,y-Y_*.75,w+Y_*.5],[x+X_,y+Y_*.75,w-Y_*.5],.028*v,c,1)}zar(x,y,w,.14*v,'#ffffff',.7);return}
 if(z=='blesk'){const b=(floor(t*11)%2)*.05*v,L=[[.1,.26],[-.1+b,.05],[.08-b,-.02],[-.08,-.27]];for(let i=1;i<4;i++)cara([x+L[i-1][0]*v,y+L[i-1][1]*v*.8,w-L[i-1][1]*v*.45],[x+L[i][0]*v,y+L[i][1]*v*.8,w-L[i][1]*v*.45],.034*v,i==2?'#ffffff':c,1);return}
 for(let i=0;i<5;i++){const a=i*1.2566+t*1.4;zar(x+cos(a)*.18*v,y+sin(a)*.13*v,w-sin(a)*.08*v,.15*v,c,1.5)}zar(x,y,w,.12*v,'#f2ffd0',1.2)}
// ---------- duchové ----------
const BL=[.55,1,.86,.8];
function duchove(G,t,na){for(const q of G.sbor||[]){if(!na(q.x,q.z,2))continue;const ro=q.zr>0?1-q.zr/q.zr0:1,ko=q.T<2?.45+.55*abs(sin(c0*7)):1,po=C.G.h.sy?.roz>0;q.pru=ro*ko*(po?1.45:1);q.barva=q.b?'#dcfff4':'#aef3e0';const y0=q.y;q.y=(q.y||0)+.12+.05*sin(c0*2.6+q.id);best.draw(q,dt,ZV,vyska(q.z),BL,P[q.k]);q.y=y0;sv.dej(q.x,q.z,3,'#8ff0d0',(.34+(po?.3:0))*ro);
 if(R()<dt*(po?22:8))ef.p(D.duch,q.x+(R()-.5)*.5,.1+R()*.5,q.z+(R()-.5)*.5,-q.vx*.1,.7+R(),-q.vz*.1,.7,.1,.16,'#8ff0d0',.45,0,.8,.1,0,.3);if(q.zr>0&&R()<dt*40)ef.p(D.duch,q.x+(R()-.5)*.7,0,q.z+(R()-.5)*.7,0,2.4+R()*1.5,0,.6,.12,.05,'#b8ffe6',.8,0,.5,0,0,.3)}}
const odchod=q=>{for(let i=ef.N(7);i--;)ef.p(D.duch,q.x+(R()-.5)*.5,.3+R()*1.3,q.z+(R()-.5)*.5,(R()-.5)*.8,1.4+R()*1.2,(R()-.5)*.8,.7+R()*.4,.14,.24,'#8ff0d0',.55,0,.6,.2,0,.3)},
obet=(x,z)=>{for(let i=ef.N(16);i--;){const a=R()*6.283,v=3+R()*5;ef.p(D.duch,x,.8,z,cos(a)*v,1+R()*2,sin(a)*v,.6+R()*.3,.16,.05,'#a8ffe0',.9,0,2.4,0,0,.3)}C.svetlo(x,1,z,8,'#8ff0d0',.3)},
// zážeh dvou živlů: dvě barvy vyletí proti sobě
zazeh=(e,a,b)=>{const A=PRVKY[a][1],B=PRVKY[b][1],y=e.boss?2:1.2;ef.p(D.zasah,e.x,y,e.z,0,0,0,.22,.6,1.5,A,1);ef.p(D.zar,e.x,y,e.z,0,0,0,.18,1.2,2.2,B,1);for(let i=ef.N(14);i--;){const q=R()*6.283,v=5+R()*6;ef.p(D.jiskra,e.x,y,e.z,cos(q)*v,2+R()*3,sin(q)*v,.35+R()*.2,.05,.02,i%2?A:B,1,9,1)}C.svetlo(e.x,1.2,e.z,6,B,.22)};
function kresli(d,t,cas,F1,na){const G=C.G,h=G.h;dt=min(.05,d);c0=cas;if(G.stav!='hra'&&G.stav!='mezi'||G.dvur||!h.sy){hlina.konec();zvon.konec();ZR.konec();CR.konec();return}if(G.rem=='medium')duchove(G,t,na);if(!F1||G.rem=='vdovec'||G.rem=='zvonik')ST[G.rem]?.(G,h,h.sy,t);hlina.konec();zvon.konec();ZR.konec();CR.konec()}
return{kresli,odchod,obet,zazeh}}
