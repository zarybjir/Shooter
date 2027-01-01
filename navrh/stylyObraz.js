// Obraz stylů povolání: ukazatel mechaniky přímo na hrdinovi, značky živlů nad nepřáteli a duchové média. Pravidla jsou ve styly.js a sbor.js, tady se z nich jen čte.
// Žádné kroužky na zemi a nic červeného ani zlatého. Duchy kreslí bestiar.js průsvitným materiálem (e.duch_).
import{D}from'./castice.js';import{T,Kus,Dil,Kresby,Plocha}from'./jadro.js';import{STYL,PRVKY,DOBA_Z}from'./styly.js';import{vyska}from'./podzemi.js';
const{sin,cos,PI,hypot,min,max,abs,ceil,floor,random:R}=Math,ZV=1.3;
export function stylyObraz(C,{sc,FXT,X,S,zare,sv,ef,best,P}){
const g1=f=>{const k=new Kus;f(k);return k.hotovo()};
// kus hlíny na kabátě: nepravidelná hrouda s kamínky a kořínkem
const hlina=new Dil(sc,g1(k=>{k.mat('hlina');const r=i=>{const s=sin(i*127.1+3)*43758.5;return s-floor(s)};k.r('#b8875a',0,[.23,.19,.19],[.2,0,.1],0,.12,1,.2);k.r('#c99a6c',[.15,.08,.06],[.12,.11,.11],[.5,.3,0],0,.14,1,.22);k.r('#9a6c46',[-.13,-.07,.05],[.13,.12,.12],[0,.6,.4],0,.1,1,.22);k.mat('kamen');for(let i=0;i<5;i++)k.r('#a89a86',[(r(i)-.5)*.42,(r(i+9)-.5)*.34,.1],.035+.03*r(i+4),[i,i*2,0],0,0,1,.2)}),60);
// malý zvon nad hlavou zvoníka
const zvon=new Dil(sc,g1(k=>{k.mat('kov');k.o('#b08a5a',[[.27,-.3],[.25,-.24],[.185,-.1],[.155,.06],[.12,.17],[.05,.22],[.0,.225]],0,0,1,0,0,14);k.o('#8a683e',[[.235,-.31],[.275,-.3],[.262,-.26]],0,0,1,0,0,14);k.t('#8a683e',.06,.018,[0,.27,0],[0,0,0],6.283,0,0,10);k.b('#4a3a2a',[0,-.3,0],.055,0,0,0,5)}),3);
// vlastní záře a čáry nezapisují průhlednost: přes tmavého hrdinu by ji závěr obrazu četl jako kód obrysu a kreslil po něm čáry
const ZR=new Kresby(sc,FXT,160,{ro:8,svit:1}),CR=new Plocha(sc,new T.BoxGeometry(1,1,1),320,{ro:7.2,zem:1,f:'gl_FragColor=vec4(vT.rgb*1.7,vT.a);'});Object.assign(ZR.m.material,{blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
const zar=(x,y,z,v,c,a=.8)=>ZR.dej(x,y,z,v,0,14,c,a*.5,1),cara=(a,b,w,c,o)=>CR.usek(a[0],a[1],a[2],b[0],b[1],b[2],w,c,o);
// místo vůči hrdinovi: s do strany (+ vpravo), y výška, d dopředu
const u=(h,s,y,d)=>[h.x-cos(h.a)*s*ZV+sin(h.a)*d*ZV,(h.y||0)+y*ZV,h.z+sin(h.a)*s*ZV+cos(h.a)*d*ZV];
const BL=[.3,1,.82,.85];let c0=0,dt=0;const u3=(t,T)=>max(0,1-(t||0)/T);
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
 if(no<.3&&s.gS>0){const k=1-no/.3;for(let i=0;i<7;i++){const a=h.a+PI+(i-3)*.42,r=.5+1.7*(1-k);cara([h.x+sin(a)*r,1.5,h.z+cos(a)*r],[h.x+sin(a)*(r+.7),1.75,h.z+cos(a)*(r+.7)],.05*k,'#aef4ff',1.1*k)}}if(g>=5){const p=u(h,0,1.5,-.3);zar(...p,.9+.2*sin(c0*8),'#6eeaff',.45)}},
// zvon nad hlavou se houpe do rytmu; jiskry se k němu stahují a v době se rozsvítí
zvonik(G,h,s,t){for(const e of G.foes)if(e.rez>t&&!e.dead&&!(e.sn>0)){const y=1.1*(e.s||1),q=u3(t-(e.reT??-9),.4);if(R()<dt*9||q>.9)ef.p(D.zar,e.x+(R()-.5)*.5,y+(R()-.5)*.9,e.z+(R()-.5)*.4,0,.5,0,.3,.1,.3+.4*q,'#c2a8ff',.6);sv.dej(e.x,e.z,2.2,'#c2a8ff',.25+.7*q)}
 if(!(s.kon>t))return;const q=(t-s.t0)/DOBA_Z,f=q-floor(q),do_=1-f,jde=C.sy.zni(),p=u(h,0,2.55,-.12),a=.85*cos(PI*q),ud=u3(t-(s.uT??-9),.3),v=1.75+.4*ud;zvon.dej(p[0],p[1]+.1*(1-abs(sin(PI*q))),p[2],v,0,0,a);
 if(zvon.i)zvon.it.setXYZW(zvon.i-1,.76,.66,1,jde?.62:.12+.5*ud);sv.dej(h.x,h.z,3+2*ud,'#c2a8ff',.2+.6*ud+(jde?.4:0));
 // kdo zní, toho drží chvějící se struna zvuku; v době se rozkmitá a od zvonu se do stran rozletí oblouky
 let n=0;for(const e of G.foes){if(!(e.rez>t)||e.dead||e.sn>0||n++>9)continue;const Y=1.25*(e.mala?.6:e.s||1),am=.05+.3*ud,N=9;let o=null;for(let i=0;i<=N;i++){const k=i/N,w=sin(k*PI)*sin(k*19-t*26+n)*am,x=p[0]+(e.x-p[0])*k,y=p[1]-.35+(Y-p[1]+.35)*k+w-.35*sin(k*PI),z=p[2]+(e.z-p[2])*k+w*.6,c=[x,y,z];if(o)cara(o,c,.016+.035*ud,ud>.1?'#eadfff':'#b79cff',.5+.8*ud);o=c}}
 if(ud>0)for(const S of[-1,1])for(let j=0;j<3;j++){const r=.55+j*.32+1.5*(1-ud);let o=null;for(let i=-3;i<4;i++){const b=i*.24,c=[p[0]+S*cos(b)*r,p[1]-.1+sin(b)*r*.8,p[2]-sin(b)*r*.5];if(o)cara(o,c,.05*ud,'#d8c6ff',1.1*ud);o=c}}
 if((s.ch||0)<C.sy.nej()){const r=.22+1.15*do_*(f>.15?1:0);if(f>.15)for(let i=0;i<5;i++){const b=i*1.2566+c0*.8;zar(p[0]+cos(b)*r,p[1]-.1+sin(b)*r*.75,p[2]+.05,.2+.16*f,'#d8c6ff',.35+.6*f)}if(jde)zar(p[0],p[1]-.05,p[2],1.1,'#d8c6ff',.75)}
 for(let i=0;i<(s.ch||0);i++)zar(p[0]+(i-(s.ch-1)/2)*.26,p[1]+.5,p[2],.24,'#ffffff',.9)},
// živel svítí u ústí, druhý čeká u boku
vdovec(G,h,s,t){const c=PRVKY[s.z]?.[1],q=u3(t-(s.zT??-9),.35);if(c){const m=C.usti&&C.usti.id==C.zb().id?[C.usti.x,C.usti.y,C.usti.z]:u(h,.2,1.05,.9);znak(s.z,m[0],m[1]+.05,m[2],.55+.6*q,c0);zar(...m,.55+1.1*q,c,.6+.3*q);sv.dej(m[0],m[2],2.6+2*q,c,.55);const d=s.dz&&PRVKY[s.dz]?.[1];if(d&&d!=c){const p=u(h,-.34,.85,-.2);zar(...p,.26,d,.7)}}
 for(const e of G.foes)if(e.zn&&e.znT>t&&!e.dead&&!(e.sn>0)&&!e.jam){const y=(e.boss?3.4:e.mala?1.25:2.5*(e.s||1))+.06*sin(c0*3+e.x),k=min(1,(e.znT-t)*1.5),v=(e.mala?1.05:1.4)*(1+.22*((e.znN||1)-1));znak(e.zn,e.x,y,e.z,v*k,c0+e.x);zar(e.x,y,e.z,.5*v*k,PRVKY[e.zn][1],.3);sv.dej(e.x,e.z,1.9,PRVKY[e.zn][1],.35*k)}
 for(const e of G.foes)if(e.skl>t&&!e.dead&&R()<dt*14)ef.p(D.led,e.x+(R()-.5)*.7,.5+R()*1.2,e.z+(R()-.5)*.6,0,.3,0,.5,.05,.09,'#d8f4e0',.9)},
// vsazené mince krouží kolem ruky se zbraní, ubývají s časem
kramar(G,h,s,t){const n=s.st?ceil(s.st*3*max(.12,s.t/s.tM)):0,p=u(h,.24,1.1,.5),v=.34+.1*(s.st||0);for(let i=0;i<n;i++){const a=c0*(3.2+s.st)+i*2*PI/n,y=p[1]+sin(a*1.0+i)*.14;S.d.mince.dej(p[0]+cos(a)*v*ZV,y,p[2]+sin(a)*v*ZV,1.75+.12*s.st,c0*3+i,a*2,0);if(S.d.mince.i)S.d.mince.it.setXYZW(S.d.mince.i-1,.97,.88,.68,.5)}if(s.st){const k=s.t<1.6?.5+.5*sin(c0*18):1;zar(...p,.5+.2*s.st,'#efdcae',(.2+.12*s.st)*k);sv.dej(p[0],p[2],2+.7*s.st,'#efdcae',.35*k)}
 const q=t-(s.prT??-9);if(q<.5&&!s.prK){s.prK=1;for(let i=0;i<9;i++){const a=R()*6.28;ef.p(D.ulomek,p[0],p[1],p[2],cos(a)*3,2+R()*2,sin(a)*3,.7,.07,.06,'#b8a888',1,9,.4,0,0,.05,9)}}else if(q>.5)s.prK=0},
// počet duchů jsou bludičky za ramenem; ukážou se, jen když se počet změní nebo je plno
medium(G,h,s,t){const n=(G.sbor||[]).length,N=C.sb.nej();if(s.poN!==n){s.poN=n;s.poC=c0}const k=n>=N?1:min(1,max(0,1.6-(c0-(s.poC??-9)))*2);if(k>.02&&!(s.roz>0))for(let i=0;i<N;i++){const a=(i-(N-1)/2)*.42,p=u(h,sin(a)*.72,1.9+.12*cos(a*2)+.05*sin(c0*3+i),-.34),on=i<n;zar(...p,on?.34:.14,on?'#3fe0bc':'#7f9a94',(on?1.1:.5)*k);if(on)zar(...p,.13,'#eafff8',1.4*k)}
 const q=(c0-(stopa_?.t??-9))/.34;if(q<1){/* povel: ostrá stopa od hrdiny k cíli */const{x,z,c}=stopa_,X2=c.x-x,Z2=c.z-z,hl_=min(1,q*2.2),pa=max(0,q*2.2-1.1);for(const[o,w]of[[0,.075],[.16,.03],[-.16,.03]]){const l=hypot(X2,Z2)||1,ox=-Z2/l*o,oz=X2/l*o;cara([x+X2*pa+ox,1.35,z+Z2*pa+oz],[x+X2*hl_+ox*(1-hl_),1.25,z+Z2*hl_+oz*(1-hl_)],w,o?'#3fe0bc':'#d8fff4',(1-q)*1.3)}if(hl_>=1)for(let i=0;i<4;i++){const a=i*PI/2+.78,r=.5+1.5*(1-q);cara([c.x+cos(a)*r,1.2+sin(a)*r*.7,c.z],[c.x+cos(a)*(r+.45),1.2+sin(a)*(r+.45)*.7,c.z],.05,'#9dffe6',1-q*.6)}}}};
let stopa_=null;
// střely nesou barvu stylu: požehnané svítí zeleně, sázka střílí mince, převody táhnou modrou stopu, živel letí s ránou
function strely(G,h,s,t){const r=G.rem,w=C.zb();if(r=='kopac'||r=='zvonik'||r=='medium')return;let n=0;for(const b of G.moje){if(!b.w||b.w!=w||b.ne)continue;if(b.sy===undefined)b.sy=r=='hrobnik'?s.poz||0:r=='posel'?s.g||0:r=='kramar'?s.st||0:s.z||0;if(!b.sy||b.dite||n++>40)continue;const q=.05,a=[b.x-b.vx*q,b.y,b.z-b.vz*q],e=[b.x,b.y,b.z];
 if(r=='vdovec'){const c=PRVKY[b.sy][1];cara(a,e,.05,c,.9);if(n<9){znak(b.sy,b.x,b.y+.05,b.z,.62,c0+b.x);sv.dej(b.x,b.z,2,c,.35)}}
 else if(r=='kramar'){cara(a,e,.035,'#f1dfae',.6);if(n<16){S.d.mince.dej(b.x,b.y,b.z,1.3+.25*b.sy,c0*22+n,c0*9,0);S.d.mince.it?.setXYZW(S.d.mince.i-1,.97,.88,.68,.55)}}
 else if(r=='hrobnik'){const f=[b.x-b.vx*.1,b.y,b.z-b.vz*.1];cara(f,e,.17,'#58dc8c',.75);cara(a,e,.07,'#c4ffd8',1.1);zar(...e,.9,'#58dc8c',.9);if(n<12)sv.dej(b.x,b.z,3,'#7be8a4',.6)}
 else{const g=b.sy;cara([b.x-b.vx*(.02+.014*g),b.y,b.z-b.vz*(.02+.014*g)],e,.03+.012*g,'#6eeaff',.5+.1*g);if(g>3)cara(a,e,.02,'#eafdff',1)}}}
// značka živlu: každá má jiný tvar, ne jen barvu
function znak(z,x,y,w,v,t){const c=PRVKY[z][1];if(z=='ohen'){S.plam(zare,x,y-.12*v,w,.5*v,x+1,'#ffa868');return}
 if(z=='mraz'){for(let i=0;i<3;i++){const a=i*PI/3+.3*sin(t*.7),X_=cos(a)*.24*v,Y_=sin(a)*.24*v;cara([x-X_,y-Y_*.75,w+Y_*.5],[x+X_,y+Y_*.75,w-Y_*.5],.028*v,c,1)}zar(x,y,w,.14*v,'#ffffff',.7);return}
 if(z=='blesk'){const b=(floor(t*11)%2)*.05*v,L=[[.1,.26],[-.1+b,.05],[.08-b,-.02],[-.08,-.27]];for(let i=1;i<4;i++)cara([x+L[i-1][0]*v,y+L[i-1][1]*v*.8,w-L[i-1][1]*v*.45],[x+L[i][0]*v,y+L[i][1]*v*.8,w-L[i][1]*v*.45],.034*v,i==2?'#ffffff':c,1);return}
 for(let i=0;i<5;i++){const a=i*1.2566+t*1.4;zar(x+cos(a)*.18*v,y+sin(a)*.13*v,w-sin(a)*.08*v,.15*v,c,1.5)}zar(x,y,w,.12*v,'#f2ffd0',1.2)}
// ---------- duchové ----------
// švih ducha: srpek světla, který přejede po oblouku
const SRP=new Plocha(sc,(()=>{const g=new T.RingGeometry(.45,1,30,1,-1.25,2.5);g.rotateX(-PI/2);return g})(),24,{ro:7.3,zem:1,f:'float r=length(vP.xz),a=(atan(-vP.z,vP.x)+1.25)/2.5,p=vT.a;float k=smoothstep(p-.75,p,a)*smoothstep(p+.05,p-.03,a)*clamp((1.75-p)*2.,0.,1.),w=smoothstep(.45,.96,r)*smoothstep(1.,.985,r);gl_FragColor=vec4(mix(vT.rgb,vec3(.85,1.,.96),w*w*.75)*2.2,clamp(k*w*1.25,0.,1.));'});
// roztržený duch: cáry látky a tváře
const tvar_=(()=>{const s=new T.Shape,el=(x,y,a,b,o)=>{const p=new T.Path;p.absellipse(x,y,a,b,0,6.283,true,o);return p};s.moveTo(0,.6);s.bezierCurveTo(.36,.6,.4,.2,.3,.02);s.bezierCurveTo(.2,-.1,.24,-.3,.17,-.52);s.lineTo(.2,-.95);s.lineTo(.07,-.74);s.lineTo(.0,-1.35);s.lineTo(-.09,-.78);s.lineTo(-.22,-1.08);s.lineTo(-.17,-.52);s.bezierCurveTo(-.24,-.3,-.2,-.1,-.3,.02);s.bezierCurveTo(-.4,.2,-.36,.6,0,.6);s.holes.push(el(-.15,.12,.1,.075,-.5),el(.15,.12,.1,.075,.5),el(0,-.36,.075,.2,0));return new T.ShapeGeometry(s,10)})(),car_=(()=>{const s=new T.Shape;[[-.5,.1],[-.2,.2],[.1,.13],[.5,.24],[.36,.02],[.52,-.1],[.1,-.08],[-.05,-.24],[-.24,-.07],[-.55,-.16]].forEach((p,i)=>s[i?'lineTo':'moveTo'](...p));return new T.ShapeGeometry(s)})();
const TVR=new Plocha(sc,tvar_,24,{ro:7.35,zem:1,f:'float h=clamp(vP.y*.6+.6,0.,1.);float ok=min(length((vec2(abs(vP.x),vP.y)-vec2(.15,.12))/.1),length((vP.xy-vec2(0.,-.36))/vec2(.075,.2)));gl_FragColor=vec4(mix(vT.rgb*.75,vec3(.62,.95,.85),h*.5*smoothstep(1.,1.6,ok)),vT.a*smoothstep(-1.3,-.35,vP.y)*.9);'}),CAR=new Plocha(sc,car_,90,{ro:7.34,zem:1,f:'gl_FragColor=vec4(vT.rgb*(.7+.9*abs(vP.x)),vT.a);'});
let svihy=[],kusy=[],zas=[];const MZ='#2fd9b4';
const svih=(q,c)=>svihy.push({q,a:atan2_(c.x-q.x,c.z-q.z),t:0,s:(q.n%2?1:-1),k:q.k}),atan2_=Math.atan2;
const zasah=(q,e,a)=>{zas.push({x:e.x,y:e.boss?1.8:e.mala?.6:1.25,z:e.z,a,t:0});if(zas.length>24)zas.shift();C.svetlo(e.x,1.2,e.z,3.2,MZ,.14);for(let i=ef.N(5);i--;){const b=a+(R()-.5)*1.1,v=6+R()*6;ef.p(D.jiskra,e.x,1.1,e.z,sin(b)*v,1+R()*3,cos(b)*v,.28+R()*.15,.05,.02,'#7dffe0',1,8,1)}};
// duch se vytrhne z těla
const vytrhni=q=>{C.svetlo(q.x,1.4,q.z,4.5,MZ,.3);C.otres(.18);kusy.push({d:'sl',x:q.x,z:q.z,y:0,t:0,T:.5});for(let i=ef.N(12);i--;){const a=R()*6.283,v=1+R()*2;ef.p(D.duch,q.x+cos(a)*.4,.2,q.z+sin(a)*.4,cos(a)*v,4+R()*5,sin(a)*v,.5+R()*.3,.13,.04,'#8dffe2',.95,2,1.5,0,0,.3)}};
const poslat=(h,c)=>{stopa_={x:h.x,z:h.z,c,t:c0};C.svetlo(h.x,1.4,h.z,4,MZ,.16)};
function duchove(G,t,na){const S_=G.h.sy||{};for(const q of G.sbor||[]){if(!na(q.x,q.z,2))continue;const p=q.zr>0?1-q.zr/q.zr0:1,po=S_.roz>0,bd=q.b?1.12:1;q.barva=q.b?'#55f0cf':MZ;q.prot=1;q.vel_=bd;q.pru=q.T<2?.45+.55*abs(sin(c0*7)):1;let y=.16+.07*sin(c0*2.6+q.id);
  if(p<.34){/* ticho: nad tělem se jen sbírá světlo */const k=p/.34;sv.dej(q.x,q.z,1.6+1.6*k,MZ,.9*k);zar(q.x,.35,q.z,.5+.5*k,MZ,1.2*k);if(R()<dt*30){const a=R()*6.283;ef.p(D.duch,q.x+cos(a)*1.1,.3+R()*.4,q.z+sin(a)*1.1,-cos(a)*2.4,.2,-sin(a)*2.4,.4,.05,.1,'#8dffe2',.8,0,0,0,0,.3)}continue}
  if(p<1){const k=min(1,(p-.34)/.3),e=1-(1-k)**3;y=-1.6+2.35*e-(p>.64?.6*(p-.64)/.36:0);q.prot=1.75-.75*min(1,(p-.34)/.5);q.pru=min(1,k*1.6)}
  if(q.puk){const k=1-max(0,q.pkT)/.26;q.vel_=bd*max(.12,1-.9*min(1,k)**1.6);y+=1.1*min(1,max(0,k));q.pru=1.3;zar(q.x,1.35,q.z,.3+.5*max(0,k),'#c8fff0',1.1*max(0,k))}
  const y0=q.y;q.y=(q.y||0)+y;best.draw(q,dt,ZV,vyska(q.z),BL,P[q.k]);q.y=y0;sv.dej(q.x,q.z,2.9,MZ,(po?.75:.55)*min(1,q.pru));
  // ve výpadu za ním zůstává pruh
  if(S_.vyr>0||q.st=='utok'){const o=q.ox??q.x,w=q.oz??q.z;if(hypot(o-q.x,w-q.z)<4)kusy.push({d:'st',a:[o,1.25,w],b:[q.x,1.25,q.z],t:0,T:.22})}q.ox=q.x;q.oz=q.z}
 for(const b of G.moje)if(b.sbor)cara([b.x-b.vx*.05,b.y,b.z-b.vz*.05],[b.x,b.y,b.z],.06,'#9dffe6',1.2);
 svihy=svihy.filter(v=>(v.t+=dt)<.3);for(const v of svihy){const p=v.t/.22*1.3,q=v.q;if(v.k=='strel'){zar(q.x+sin(v.a)*.8,1.35,q.z+cos(v.a)*.8,.8*(1-v.t/.3),'#9dffe6',1);continue}if(v.k=='zvonik'){SRP.dej(q.x,1.1,q.z,2.9*(.5+p*.4),1,2.9*(.5+p*.4),0,v.a-PI/2,0,MZ,min(1.7,p));SRP.dej(q.x,1.1,q.z,2.9*(.5+p*.4),1,2.9*(.5+p*.4),0,v.a+PI/2,0,MZ,min(1.7,p));continue}const r=v.k=='pes'?1.5:2.15;for(let i=0;i<(v.k=='pes'?2:1);i++)SRP.dej(q.x+sin(v.a)*.35,1.35-.35*i,q.z+cos(v.a)*.35,r,1,r*v.s*(i?-1:1),.18*v.s,v.a-PI/2,0,MZ,min(1.7,p))}
 // zásah: tři krátké šrámy přes cíl
 zas=zas.filter(v=>(v.t+=dt)<.2);for(const v of zas){const k=1-v.t/.2,l=.35+.75*(1-k*k);for(let i=-1;i<2;i++){const b=v.a+PI/2+i*.55,x=cos(b+.4)*l,y=.7*l*(i?.55*i:1);cara([v.x-sin(b)*l,v.y-y*.6,v.z-cos(b)*l],[v.x+sin(b)*l,v.y+y*.6,v.z+cos(b)*l],.06*k+.015,i?MZ:'#eafff8',1.3*k)}zar(v.x,v.y,v.z,.7*k+.2,'#7dffe0',1.2*k)}
 kusy=kusy.filter(v=>(v.t+=dt)<v.T);if(kusy.length>150)kusy.splice(0,kusy.length-150);for(const v of kusy){const p=v.t/v.T,k=1-p;if(v.d=='st'){cara(v.a,v.b,.22*k,MZ,.55*k);cara(v.a,v.b,.05*k,'#d8fff4',.9*k);continue}if(v.d=='sl'){for(let i=0;i<5;i++){const a=i*1.257+1,r=.34*(1-.5*p);cara([v.x+cos(a)*r,2.2*p,v.z+sin(a)*r],[v.x+cos(a)*r*.4,2.4+3.4*Math.sqrt(p),v.z+sin(a)*r*.4],.05*k+.01,i%2?MZ:'#c8fff0',1.1*k)}sv.dej(v.x,v.z,3.4,MZ,.8*k);continue}
  const q=Math.exp(-2.6*dt);v.vx*=q;v.vz*=q;v.vy=v.vy*q+(v.d=='tv'?.8:-1.2)*dt;v.x+=v.vx*dt;v.y+=v.vy*dt;v.z+=v.vz*dt;if(v.d=='tv')TVR.dej(v.x,v.y,v.z,v.s*(1-.25*p),v.s*(1+1.1*p),1,C.fp?0:-.85,C.fp?C.yaw+PI:0,v.r,MZ,min(1,k*1.5)*.95);else CAR.dej(v.x,max(.08,v.y),v.z,v.s,v.s*(.5+.5*abs(sin(v.t*13+v.r))),1,-.85+sin(v.t*9+v.r)*.8,v.r+v.t*3,v.r*2+v.t*v.w,v.c,min(1,k*1.8))}}
const odchod=q=>{for(let i=0;i<4;i++)cary_(q.x,1+R()*.8,q.z,1.5);kusy.push({d:'tv',x:q.x,y:1.7,z:q.z,vx:0,vy:1.6,vz:0,s:.5,r:0,t:0,T:.7})};
const cary_=(x,y,z,v)=>{const a=R()*6.283,w=v*(.5+R()*.7);kusy.push({d:'ca',x,y,z,vx:cos(a)*w,vy:.6+R()*v*.5,vz:sin(a)*w,s:.45+R()*.5,r:R()*6.28,w:(R()-.5)*14,c:R()<.3?'#9dffe6':R()<.5?'#1c9f86':MZ,t:0,T:.55+R()*.4})};
const obet=(x,z)=>{for(let i=0;i<(C.hrub?9:17);i++)cary_(x,1.3,z,14);for(let i=0;i<2;i++){const a=i*PI+R()*1.6,v=7+R()*3;kusy.push({d:'tv',x,y:1.5,z,vx:cos(a)*v,vy:1.2+R(),vz:sin(a)*v,s:.72+R()*.25,r:-cos(a)*.6,t:0,T:.75+R()*.2})}kusy.push({d:'sl',x,z,y:0,t:0,T:.3});for(let i=ef.N(14);i--;){const q=R()*6.283,v=9+R()*8;ef.p(D.jiskra,x,1.2,z,cos(q)*v,2+R()*3,sin(q)*v,.3+R()*.2,.06,.02,'#7dffe0',1,6,1.4)}C.svetlo(x,1.2,z,5.5,MZ,.22);C.otres(.3)},
// zážeh dvou živlů: dvě barvy vyletí proti sobě
zazeh=(e,a,b)=>{const A=PRVKY[a][1],B=PRVKY[b][1],y=e.boss?2:1.2;ef.p(D.zasah,e.x,y,e.z,0,0,0,.22,.6,1.5,A,1);ef.p(D.zar,e.x,y,e.z,0,0,0,.18,1.2,2.2,B,1);for(let i=ef.N(14);i--;){const q=R()*6.283,v=5+R()*6;ef.p(D.jiskra,e.x,y,e.z,cos(q)*v,2+R()*3,sin(q)*v,.35+R()*.2,.05,.02,i%2?A:B,1,9,1)}C.svetlo(e.x,1.2,e.z,6,B,.22)};
// hroudy drtivé rány: vylétnou ze země a dopadnou
let hr=[];const drt=(x,z,a,n)=>{for(let i=0;i<6+n*2;i++){const b=i<4?a+(R()-.5)*1.4:R()*6.283,v=2+R()*5.5;hr.push({x:x+sin(b)*.5,y:.1,z:z+cos(b)*.5,vx:sin(b)*v,vy:5+R()*5.5,vz:cos(b)*v,s:.8+R()*1.3,r:R()*6,w:(R()-.5)*16,t:0})}};
function hroudy(d){hr=hr.filter(v=>(v.t+=d)<1.1&&v.y>-.3);for(const v of hr){v.vy-=24*d;v.x+=v.vx*d;v.y+=v.vy*d;v.z+=v.vz*d;if(v.y<.05&&v.vy<0){v.vy*=-.25;v.vx*=.4;v.vz*=.4;v.y=.05}hlina.dej(v.x,v.y,v.z,v.s*(v.t>.8?(1.1-v.t)/.3:1),v.r+v.w*v.t,v.r,0);if(hlina.i)hlina.it.setXYZW(hlina.i-1,.8,.52,.32,.32)}}
const konec=()=>{for(const q of[hlina,zvon,ZR,CR,SRP,TVR,CAR])q.konec()};
function kresli(d,t,cas,F1,na){const G=C.G,h=G.h;dt=min(.05,d);c0=cas;if(G.stav!='hra'&&G.stav!='mezi'||G.dvur||!h.sy){konec();return}if(G.rem=='medium')duchove(G,t,na);if(!F1||G.rem=='vdovec'||G.rem=='zvonik')ST[G.rem]?.(G,h,h.sy,t);strely(G,h,h.sy,t);hroudy(dt);konec()}
return{kresli,odchod,obet,zazeh,drt,svih,zasah,vytrhni,poslat}}
