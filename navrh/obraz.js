import {bestiar} from './bestiar.js';import{modelySveta}from'./modelySveta.js';import{havranObraz}from'./havranObraz.js';import{stylyObraz}from'./stylyObraz.js';
import {obriTela} from './telo.js';
import{pecet}from'./obri.js';import{promenaObraz}from'./promenaObraz.js';import{arenaObraz}from'./arenaObraz.js';import{MDL}from'./promena.js';
import{ohen,svicen}from'./zivel.js';import{strely,MODELY,usekDilu}from'./strely.js';import{O}from'./ostre.js';
import{usti,vyboj}from'./vystrel.js';import{rukopis}from'./rukopis.js';import{nablizkoObraz}from'./nablizkoObraz.js';import{Telo}from'./telo.js';import{uvodni}from'./uvodni.js';import{dvur}from'./dvur.js';
import{kresliMagii}from'./magie.js';import{kresliJamy}from'./jamy.js';import{farniciObraz}from'./farniciObraz.js';
import{MISTO}from'./mista.js';import{podoby,klicZ,podobaZ,SVETLO_P}from'./podobaZbrane.js';import{nos}from'./vybava.js';
import{vyska}from'./podzemi.js';
// Obraz: kamera, efekty a kreslení celého stavu hry. Nic zde nemění pravidla.
import{T,U,Kus,Dil,Plocha,Svetla,Stiny,Kresby,novySnimek,kost,hrube,hrubePredem}from'./jadro.js';import{ODM}from'./posily.js';import{Post}from'./post.js';import{nastavMalbu,detaily,efekty,EFX,OB}from'./malba.js';import{P,priprav,vsechny,dostav,poDilu}from'./postavy.js';import{mira,kresliNepr,kresliTela,kreslKost,kost3,umri,hrdina,an,ZV}from'./pohyb.js';import{Svet,TS,MW}from'./svet.js';import{STRELY}from'./zbrojnice2.js';import{MISTA,MOC}from'./vlny.js';import{oci}from'./oci.js';import{efekty as vytvorEf,Z,D}from'./efekty.js';import{ZB}from'./zbrane.js';import{abs,sin,cos,atan2,hypot,PI,min,max,R,exp,cl,los,floor,round}from'./pomoc.js';
export function obraz(C){
const cv=C.cv,hrub=matchMedia('(pointer:coarse)').matches&&!window.aplikace,klid=C.klid=matchMedia('(prefers-reduced-motion:reduce)').matches,r=new T.WebGLRenderer({canvas:cv,antialias:false,stencil:false,depth:false,powerPreference:'high-performance'});r.outputColorSpace=T.LinearSRGBColorSpace;r.autoClear=false;nastavMalbu(r);U.uD.value=detaily();const sc=new T.Scene,cam=new T.PerspectiveCamera(30,1,1,160);priprav(sc);podoby();const oc=C.oci=oci(C,sc,cam),S=new Svet(sc,C,hrub),sv=new Svetla,stn=new Stiny(hrub?1024:2048,(r,c)=>C.telo?.stiny(r,c)),post=C.post=new Post(r),FXT=efekty(),spr=new Kresby(sc,FXT,1500,{ro:7}),zare=new Kresby(sc,FXT,1400,{ro:8,svit:1}),krv=new Kresby(sc,FXT,512,{zem:1,ro:1}),zemE=new Kresby(sc,FXT,120,{zem:1,ro:3}),mlh=new Kresby(sc,FXT,12,{zem:1,ro:6,svit:1});C.zare_=zare;C.obt=(x,z,v,b,k,a,p=1)=>S.ob_.dej(x,.016,z,v,0,b,k,a,0,p);C.P=P;const best=C.best=bestiar(sc,()=>C.telo?.stin,v=>{try{r.compile(v.mesh,cam,sc)}catch{}});C.vys_=vyska;C.vybava=(A,j,dt,put)=>nos(C.G,A,j,dt,put,klid,jm=>C.ms.MIRY[jm]?.v||C.ms.MIRY[jm]?.v_||.3);C.ms=modelySveta(C,sc,m=>{try{r.compile(m,cam,sc)}catch{}});C.umri=(e,a,o)=>{if(o?.rozpad||o?.pohreb||e.zm>0||!best.smrt(e,C.G))umri(C,e,a,o);else if(e.cr){/* značka mrtvého leží tam, kam tělo dopadlo */e.cr.x=e.pd.x;e.cr.z=e.pd.z}};C.kost3=(k,dt)=>kost3(k,dt,(x,z)=>S.pev(x,z));
const g1=f=>{const k=new Kus;f(k);return k.hotovo()},tv=(n,f)=>{const s=new T.Shape;for(let i=0;i<n;i++){const[x,y]=f(i);s[i?'lineTo':'moveTo'](x,y)}s.closePath();return new T.ShapeGeometry(s).rotateX(-PI/2)},kr=n=>new T.CircleGeometry(1,n).rotateX(-PI/2),rada=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const F={kour:new Dil(sc,g1(k=>k.b('#fff',0,1,0,0,0,5)),420,{bezStinu:1}),hrebik:new Dil(sc,g1(k=>STRELY.hrebik(k)),260),kadi2:new Dil(sc,g1(k=>STRELY.kadi2(k)),24),cibule:new Dil(sc,g1(k=>STRELY.cibule(k)),60),list:new Dil(sc,g1(k=>STRELY.list(k)),90),nabojnice:new Dil(sc,g1(k=>{k.mat('kov').c('#a87a34',.028,.028,.13,0,0,.9,0,7);k.c('#8a2420',.026,.026,.1,[0,.1,0],0,0,0,7)}),60,{bezObrysu:1}),
 kul:new Dil(sc,g1(k=>{k.mat('kamen').r('#4a2c22',0,1,0,0,.12,2,.14);for(let i=0;i<9;i++){const y=1-2*(i+.5)/9,q=Math.sqrt(1-y*y),a=i*2.4;k.b('#ff5a1a',[Math.cos(a)*q*.85,y*.85,Math.sin(a)*q*.85],[.26,.26,.26],0,0,1,2)}}),260),zkul:new Dil(sc,g1(k=>k.b('#ffac18',0,1,0,0,.95,5).b('#fffbe0',[0,.35,.2],.66,0,0,1,4).t('#fff3b0',1.35,.16,0,[PI/2,0,0],6.283,0,1,12)),130),
 sip:new Dil(sc,g1(k=>k.c('#fff3b0',.06,.06,1.1,0,[PI/2,0,0],0,1,5).c('#ffac18',0,.16,.4,[0,0,.65],[PI/2,0,0],0,1,5).q('#ffac18',[0,0,-.5],[.14,.02,.14],0,0,1)),40),mujsip:new Dil(sc,g1(k=>{k.mat('drevo').c('#8a6a44',.022,.022,1.4,0,[PI/2,0,0],0,0,6);k.mat('kov').c('#c0c4c8',0,.07,.26,[0,0,.8],[PI/2,0,0],.9,.1,4);k.mat('latka');for(let i=0;i<3;i++)k.q('#8a2420',[Math.sin(i*2.09)*.06,Math.cos(i*2.09)*.06,-.6],[.004,.06,.13],[0,0,-i*2.09])}),90),
 sekac:new Dil(sc,g1(k=>{k.mat('kov').e('#8c8e92',[[-.12,0],[.5,0],[.56,-.75],[-.12,-.8]],.035,[-.2,0,.4],[PI/2,0,0],1,.9);k.mat('drevo').c('#4a2f1e',.05,.05,.5,[-.12,-.02,.6],[PI/2,0,0])}),12),sekera:new Dil(sc,g1(k=>{k.mat('drevo').c('#3a281c',.05,.055,3,0,[PI/2,0,0]);k.mat('kov');for(const s of[-1,1])k.e('#8c8e92',[[.03,-.2],[.4,.2],[.95,.42],[1.12,-.1],[.95,-.7],[.45,-.55],[.03,-.3]],.05,[0,-.025,.9],[PI/2,0,s>0?0:PI],1,.9)}),4),
 bana:new Dil(sc,g1(k=>{k.mat('sklo').o('#3d5220',[[.001,-.2],[.13,-.2],[.17,-.13],[.175,.0],[.14,.1],[.06,.17],[.05,.27],[.065,.29],[.05,.31],[.001,.31]],0,0,1,.25,.04,12);k.o('#7c9c34',[[.178,-.1],[.181,-.06],[.18,-.01],[.172,.02]],0,0,1,0,.16,12);k.mat('latka').o('#b8a67c',[[.182,-.16],[.184,-.12]],0,0,1,0,0,12);k.mat('drevo').c('#8a6842',.046,.04,.09,[0,.34,0],0,0,0,7);k.mat('sklo').b('#dff0c0',[.1,.03,.11],[.02,.07,.02],0,0,.7,3)}),26),pila:new Dil(sc,g1(k=>{k.mat('kov').c('#8c9096',.98,.98,.07,0,0,.95,0,24);for(let i=0;i<18;i++){const a=i*.349;k.c('#a8acb0',0,.12,.24,[Math.cos(a)*1.04,0,Math.sin(a)*1.04],[0,-a-.3,-PI/2],.95,0,3)}k.c('#54575d',.3,.3,.13,0,0,.85,0,12);for(let i=0;i<5;i++)k.c('#0a090b',.09,.09,.09,[Math.cos(i*1.257)*.62,0,Math.sin(i*1.257)*.62],0,0,0,8)}),40),
 hav:new Dil(sc,g1(k=>{k.mat('srst');k.b('#1c1a20',0,[.11,.105,.22],0,0,0,6);k.b('#1c1a20',[0,.06,.22],[.07,.075,.085],0,0,0,5);k.e('#1c1a20',[[-.05,0],[.05,0],[.11,-.3],[-.11,-.3]],.02,[0,.01,-.16],[PI/2,0,0]);k.mat('kost').c('#3a342c',0,.026,.13,[0,.05,.35],[PI/2,0,0],0,0,6);for(const s of[-1,1])k.b('#ff8a4a',[s*.05,.085,.27],.01,0,0,1,1)}),4),kri:new Dil(sc,g1(k=>{k.mat('srst');k.pl('#1c1a20',(u,v)=>[u*.62,.03*Math.sin(u*3),.1-.03*u-(.24-.06*u+.05*Math.abs(Math.sin(u*14)))*v],12,3);k.h('#1c1a20',[[0,0,.1],[.3,.03,.09],[.62,.0,.06]],.022,.008,0,0,6,4)}),8),
 moucha:new Dil(sc,g1(k=>k.b('#4a4a1c',0,[.1,.1,.17],0,0,.12,4).b('#15101e',[0,0,.15],.09,0,0,0,4).q('#cfc6a8',[.15,.06,-.02],[.13,.01,.07],[0,.4,.3],0,.25).q('#cfc6a8',[-.15,.06,-.02],[.13,.01,.07],[0,-.4,-.3],0,.25)),110,{bezStinu:1}),led:new Dil(sc,g1(k=>{k.mat('sklo').c('#c8dce4',0,.09,.5,[0,0,.2],[PI/2,0,0],.2,.35,5);k.c('#8ab4c8',.09,0,.3,[0,0,-.2],[PI/2,0,0],.2,.3,5)}),150,{bezStinu:1}),kra:new Dil(sc,g1(k=>{k.mat('sklo');for(let i=0;i<8;i++){const a=i*.79,h=1.5-.2*(i%3);k.c(i%2?'#c8dce4':'#9ac0d0',.05,.2,h,[Math.cos(a)*.4,h*.42,Math.sin(a)*.4],[Math.sin(a)*.3,a,-Math.cos(a)*.3],.2,.12,5)}k.r('#a8c8d4',[0,.1,0],[.62,.16,.62],0,.2,.1,1)}),46)};
// šum pro výplně útoků a švih
const SUM_='float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}';
// Plochy útoků: ztmavená dlažba, v ní žhnou praskliny a k okraji barva zhoustne, takže jsou čitelné na světlé i tmavé podlaze. Zlaté (jde odrazit) se liší jantarem, po prasklinách jim běží jas a útočník má zlatý obrys a hvězdu. Žádný obvodový kroužek: na zemi působil jako značka z rozhraní. Ostatní barvy (kryt, úkol, značka) jsou jen slabé zabarvení.
// e = vzdálenost k okraji v jednotkách světa, o = místo podél obvodu, k = síla prasklin
const HROZ=SUM_+`float zlata(){return step(.2,vT.g)*step(vT.b,.15)*step(.5,vT.r);}float zla(){return step(.5,vT.r)*step(vT.b,.15)*max(step(vT.g,.13),zlata());}
 float praskl(vec2 p){float w=n(p*2.3),q=abs(n(p*1.5+w*.8)-.5)+.03*n(p*17.),r=abs(n(p*3.1+7.)-.5);return max(smoothstep(.07,.02,q),.55*smoothstep(.06,.015,r)*step(.45,w));}
 /* zlatá se po zesvětlení přelévá do citronové, proto se drží v jantaru */vec3 jantar(){return vT.rgb*mix(vec3(1.),vec3(.98,.7,1.),zlata());}
 vec4 hrozba(float e,float o,float k){vec2 p=vW.xz;float w=n(p*2.6)*.6+n(p*9.)*.4,z=zlata();
  if(zla()<.5){float A=smoothstep(0.,.35,e+(w-.5)*.3),b=smoothstep(1.1,.1,e);return vec4(vT.rgb*.5,vT.a*A*(.14+.3*b*b+.14*w));}
  vec3 zb=jantar();float pr=praskl(p)*k*(1.+z*(.5+1.1*smoothstep(.55,1.,n(p*1.1-vec2(uCas*1.6,uCas*1.1)))));e+=(w-.5)*mix(.34,.26,z);float A=smoothstep(0.,mix(.16,.14,z),e),b=smoothstep(1.,.05,e)*(.55+.45*w);
  vec3 c=mix(zb*mix(.16,.07,z),zb*mix(.5,.62,z),clamp(b*mix(.75,.5,z)+pr,0.,1.));float a=A*(mix(.44,.45,z)+.3*b+.4*pr)*(.82+.3*w);
  return vec4(c,min(1.,a)*min(1.,vT.a*1.25));}`;
const srp=(a,b,n)=>{const g=new T.RingGeometry(a,1,n,1,-b,2*b);g.rotateX(-PI/2);return g};
const X={plamen:ohen(sc),skvr:new Plocha(sc,tv(17,(q=>i=>{const a=i/17*6.283,l=.55+q()*.6;return[cos(a)*l,sin(a)*l]})(rada(9))),420,{ro:1}),zar:new Plocha(sc,new T.PlaneGeometry(2,2).rotateX(-PI/2),420,{svit:1,ro:2.5,f:'float d=max(0.,1.-length(vU-.5)*2.);gl_FragColor=vec4(vT.rgb,vT.a*d*d);'}),/* plocha útoku: zabarvená země bez čáry po obvodu */kruh:new Plocha(sc,kr(40),240,{ro:3,zem:1,varuj:1,h:HROZ,f:'vec2 q=(vU-.5)*2.;gl_FragColor=hrozba((1.-length(q))*vR.x,atan(q.y,q.x)*vR.x,.35);'}),prsten:new Plocha(sc,new T.RingGeometry(.86,1,56).rotateX(-PI/2),240,{ro:3,varuj:1,h:SUM_,f:'vec2 q=(vU-.5)*2.;float r=length(q);float a=smoothstep(.9,.95,r)*smoothstep(1.,.97,r),g=smoothstep(.86,.955,r)*smoothstep(1.,.96,r);float w=n(vec2(atan(q.y,q.x)*5.,uCas*1.7+vS_));gl_FragColor=vec4(vT.rgb*(1.+1.1*a+.9*w*g),vT.a*max(a,g*(.25+.5*w)));'}),louze:new Plocha(sc,kr(44),60,{ro:3,jas:1.1,f:'vec2 q=(vU-.5)*2.;float r=length(q),n=sin(q.x*6.+uCas*.9+sin(q.y*5.))*sin(q.y*8.-uCas*.7)*.6+sin(q.x*15.-uCas*1.3+q.y*12.)*.25;float e=smoothstep(.97,.86,r+n*.07),b=smoothstep(-.7,1.1,n),w=smoothstep(.6,.97,r);vec2 g=q*5.+vec2(uCas*.12,-uCas*.09),c=floor(g),l=fract(g)-.5;float h=fract(sin(dot(c,vec2(12.98,78.2)))*43758.5),t=fract(h*7.+uCas*(.4+h*.5)),o=length(l-(vec2(h,fract(h*17.))-.5)*.5),z=step(.62,h)*smoothstep(.05,.0,abs(o-.24*t))*(1.-t);gl_FragColor=vec4(vT.rgb*(.3+b*.42-w*.12+z*1.4),vT.a*e*(.78+.1*b));'}),/* postup nápřahu: od středu rostou žhavé praskliny */disk:new Plocha(sc,kr(44),130,{ro:3,zem:1,varuj:1,h:HROZ,f:'float r=length(vU-.5)*2.,w=n(vW.xz*2.6),p=praskl(vW.xz),q=smoothstep(1.,.75,r+.35*(w-.5));if(zla()<.5)p*=.4;float z=zlata();p*=1.-.9*z;gl_FragColor=vec4(jantar()*mix(mix(.26,.1,z),.7,p),min(1.,vT.a*q*(.45+1.6*p)));'}),
 /* směr útoku: šipky letí od útočníka, okraj je ostrý */pas:new Plocha(sc,new T.PlaneGeometry(1,1).rotateX(-PI/2),90,{ro:3,zem:1,varuj:1,h:HROZ,f:'float u=abs(vU.x-.5)*2.,e=(1.-u)*vR.x*.5,y=(1.-vU.y)*vR.y,t=min(1.,vR.x*1.6),k=fract(y*.7/max(.5,t)-uCas*1.9+u*.35),s=smoothstep(.45,.6,k)*smoothstep(1.,.93,k)*smoothstep(.1,.35,vR.x),kn=smoothstep(0.,.25,y)*smoothstep(0.,.25,vR.y-y);vec4 h=hrozba(min(e+mix(.3,0.,t),min(y,vR.y-y)),y+vU.x*9.,.2);float z=zlata();h.rgb=mix(h.rgb,jantar()*mix(.62,.7,z),s);h.a=max(h.a,s*min(1.,vT.a*1.6))*kn;gl_FragColor=h;'}),sek:new Plocha(sc,(()=>{const g=new T.RingGeometry(.42,1,40,1,-1.2,2.4),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++){const a=atan2(p.getY(i),p.getX(i));u.setXY(i,(a+1.2)/2.4,(hypot(p.getX(i),p.getY(i))-.42)/.58)}g.rotateX(-PI/2);return g})(),14,{ro:7,jas:1.3,svit:1,h:SUM_,f:'float p=vT.a;float k=smoothstep(p-.95,p,vU.x)*smoothstep(p+.04,p-.02,vU.x);float w=smoothstep(.12,.97,vU.y)*smoothstep(1.,.975,vU.y);float s=n(vec2(vU.y*26.,vU.x*2.6-p*2.))*.65+n(vec2(vU.y*61.,vU.x*4.))*.35;float j=smoothstep(.9,.975,vU.y)*smoothstep(1.,.985,vU.y);gl_FragColor=vec4(vT.rgb*(.7+1.6*s*s)+vec3(1.)*j*k*k*2.2,clamp((k*k*w*(.2+s)+j*k)*.9*step(p,1.7)*(p>1.?2.-p:1.),0.,1.));'}),
 hvez:new Plocha(sc,tv(8,i=>{const a=i*PI/4,l=i%2?.22:1;return[cos(a)*l,sin(a)*l]}),90,{ro:8,vzdy:1}),jisk:new Plocha(sc,new T.BoxGeometry(1,1,1),1700,{ro:7,f:'float m=max(max(vT.r,vT.g),vT.b);gl_FragColor=vec4(vT.rgb*(m>.6?1.55:1.),vT.a);'}),pip:new Plocha(sc,new T.PlaneGeometry(1,1).rotateX(-PI/2),150,{ro:4,vzdy:1}),duch:new Plocha(sc,new T.CylinderGeometry(.5,.75,2.2,7),20,{ro:4}),cara:new Plocha(sc,new T.PlaneGeometry(1,1).rotateX(-PI/2),520,{ro:3,varuj:1}),/* čelo tlakové vlny nepřítele: země zvednutá k ostré vnější hraně, za ní se barva ztrácí */celo:new Plocha(sc,new T.PlaneGeometry(1,1).rotateX(-PI/2),420,{ro:3,zem:1,varuj:1,h:SUM_,f:'float v=1.-vU.y,w=n(vec2(vU.x*3.+vS_*3.,v*5.-uCas*2.));gl_FragColor=vec4(vT.rgb*(.42+.3*v),vT.a*smoothstep(0.,.75,v)*smoothstep(1.,.72,v)*(.45+.5*w));'}),/* pruh, který za chvíli udeří: zabarvená dlažba, přes kterou je vidět kresba podlahy */plat:new Plocha(sc,new T.PlaneGeometry(1,1).rotateX(-PI/2),140,{ro:3,zem:1,varuj:1,h:HROZ,f:'float y=(1.-vU.y)*vR.y;gl_FragColor=hrozba(min((.5-abs(vU.x-.5))*vR.x,min(y,vR.y-y)+.12)+mix(.26,0.,min(1.,vR.x)),y+vU.x*9.,.8);'}),cocka:new Plocha(sc,new T.RingGeometry(.985,1,64).rotateX(-PI/2),8,{ro:4}),oblouk:new Plocha(sc,srp(.6,1.15,26),70,{ro:7,svit:1,f:'vec2 q=vP.xz;float r=length(q),a=atan(q.y,q.x);float k=smoothstep(.6,.97,r)*smoothstep(1.,.975,r)*smoothstep(1.15,.7,abs(a)),w=n(vec2(r*34.,a*2.+uCas*9.));float e=smoothstep(.985,.97,r),j=smoothstep(.9,.955,r)*e*smoothstep(1.1,.75,abs(a)),v=smoothstep(.62+.22*w+.12*abs(a),.97,r)*e;gl_FragColor=vec4(vT.rgb*(.35+w*1.1)*v+mix(vT.rgb,vec3(1.),.72)*j*2.1,vT.a*max(j,v*v)*smoothstep(1.15,.8,abs(a)));',h:SUM_}),bubl:new Plocha(sc,new T.SphereGeometry(1,20,14),24,{ro:7,h:SUM_,f:'vec3 N=normalize(vP),V=normalize(cameraPosition-vW);float f=1.-abs(dot(N,V)),w=n(vec2(atan(N.x,N.z)*4.,N.y*5.-uCas*.7));gl_FragColor=vec4(vT.rgb,vT.a*(.95*pow(f,4.)*(.5+w)+.04*w*w));'})};
X.dira=new Plocha(sc,new T.PlaneGeometry(2,2),60,{zem:1,ro:2.2,jas:1,h:SUM_,f:'vec2 q=(vU-.5)*2.;float r=length(q),a=atan(q.y,q.x),z=n(q*4.+vS_);float d=smoothstep(.34,.2,r+.16*(z-.5)),t=0.;for(int i=0;i<5;i++){float b=float(i)*1.2566+vS_*3.+.5*n(vec2(float(i),vS_)),u=abs(mod(a-b+3.1416,6.2832)-3.1416)*r;t=max(t,smoothstep(.05,.0,u+.05*(z-.5))*smoothstep(.55+.4*n(vec2(float(i)*3.,vS_)),.2,r));}float s=smoothstep(.9,.25,r+.3*(z-.5));gl_FragColor=vec4(mix(vec3(.10,.09,.08),vec3(.004),max(d,t)),vT.a*max(max(d*.95,t*.8),s*.35));'});
X.stop=new Plocha(sc,new T.BoxGeometry(1,1,1),1300,{svit:1,ro:7.4,f:'float t=vP.z+.5;gl_FragColor=vec4(mix(vT.rgb,vec3(1.,.95,.85),t*t*.7)*(1.+2.5*t*t),vT.a*t*t);'});
const PF='float m=1.-2.*min(abs(vP.x),abs(vP.Q));m*=m;gl_FragColor=vec4(mix(vT.rgb,vec3(1.,.96,.9),m*m*.6)*(1.+m*2.),vT.a*m*(.8+.2*sin(vP.L*60.+uCas*40.)));';X.pab=new Plocha(sc,new T.BoxGeometry(1,1,1),260,{svit:1,ro:7.4,f:PF.replace('Q','y').replace('L','z')});X.usk=new Plocha(sc,new T.BoxGeometry(1,1,1),420,{svit:1,ro:7.4,f:PF.replace('Q','z').replace('L','y')});
// stopy a paprsky kreslí efekty.js, volání zůstává stejné
const TE=C.telo=new Telo(sc,hrub),velci=C.velci=obriTela(TE),ef=vytvorEf(C,sc,r,hrub);C.ruk=rukopis(C);C.nabO=nablizkoObraz(C,sc);const SL=C.sl=strely(C,{X,F,P,sv,zare,S});X.usk={usek:(ax,ay,az,bx,by,bz,r,c,a)=>ef.st.usek(ax,ay,az,bx,by,bz,r*1.15,c,a),konec(){}};post.chv=ef.ch;
// živý plamen: stejné volání pro svíčky, ohně i duše
const zastavenyPlamen={value:0};
let kdt=.016,cen0=0;S.plam=(spr,x,y,z,v,f,c='#ff8a2a')=>{const u=v*(C.klidE||C.klid ? .94 : .94+.12*sin(U.uCas.value*9+f*3));X.plamen.dej(x,y+v*.5,z,v*1.25,u*2,1,C.fp||uvod?0:-.62,C.fp||uvod?C.yaw:0,0,c,1);if(v>.3)ef.ohynek(x,y,z,v,kdt,c);if(v>.42&&cen0++%2==0)ef.ch.dej(0,x,y+v*1.3,z,v*1.1,.7,f,1.5)};C.ohen=(x,y,z,v,uh,f,c,a=1)=>{X.plamen.dej(x,y+v*.35,z,v*1.3,v*2,1,C.fp?0:-.62,C.fp?C.yaw:0,uh,c,a);ef.ohynek(x,y,z,v,kdt,c)};
X.papr=new Plocha(sc,new T.PlaneGeometry(1,1).translate(0,.5,0),14,{svit:1,bezA:1,ro:7.5,f:`float x=vU.x,y=vU.y;
 // Silné paprsky u interaktivních předmětů ponechat čitelné.
 float a;
 if(vT.a>.25){
  a=(1.-smoothstep(.25,1.,abs(x-.5)*2.))*(1.-smoothstep(.35,1.,y))*(.7+.3*sin(x*17.+uCas*.3)*sin(x*41.-uCas*.2));
 }else{
  // Rozbíhavý svazek pod oknem. Poloha určuje fázi prachu ve světle.
  float r=(x-.5)/(1.-.36*y);
  float kraj=1.-smoothstep(.13,.5,abs(r));
  float pruh=sin(r*31.+vS_+uCas*.18);
  float prach=sin(r*67.-uCas*.32+vS_*.7+y*2.);
  a=kraj*(1.-smoothstep(.56,1.,y))*(.72+.21*pruh+.105*prach);
 }
 gl_FragColor=vec4(vT.rgb,vT.a*a*.7*smoothstep(0.,.08,y));`});
// Tři řezy svazkem od rozety k obrazu na dlažbě. Hloubkový test zakryje světlo za zdí.
X.rozptyl=new Plocha(sc,new T.PlaneGeometry(1,1).translate(0,.5,0),3,{svit:1,bezA:1,ro:5,f:`
 float h=vU.y,r=(vU.x-.5)*2.;
 float okraj=(1.-smoothstep(.42,1.,abs(r)))*smoothstep(0.,.16,h)*(1.-smoothstep(.78,1.,h));
 float pruh=.5+.5*cos(r*24.+vS_);
 gl_FragColor=vec4(vT.rgb,okraj*vT.a*(.46+.54*pruh*pruh));`});
// Opar nezapisuje do alfa kanálu značek a zmizí před kamerou.
X.opar=new Plocha(sc,new T.PlaneGeometry(1,1).translate(0,.5,0),64,{zem:1,ro:4,f:`
 float x=vU.x*2.-1.,y=vU.y;
 float pas=y+.09*sin(x*5.+vS_)+.045*sin(x*13.-vS_);
 float a=(1.-smoothstep(.2,1.,abs(x)))*(1.-smoothstep(.05,.56,abs(pas-.36)));
 gl_FragColor=vec4(vT.rgb,vT.a*a*smoothstep(0.,.17,y));`});
X.sip=new Plocha(sc,(()=>{const s=new T.Shape;[[0,-1],[.85,.55],[0,.15],[-.85,.55]].forEach((p,i)=>s[i?'lineTo':'moveTo'](...p));s.closePath();return new T.ShapeGeometry(s).rotateX(-PI/2)})(),60,{ro:9,vzdy:1});
for(const[n,p]of[['lano',340],['uzel',14],['clanek',240],['harpuna',10],['bomba',50],['mosaz',60]])F[n]=new Dil(sc,g1(MODELY[n]),p,n=='mosaz'?{bezStinu:1}:{});usekDilu(F.lano);usekDilu(F.clanek,.3);
F.stuha=new Dil(sc,g1(k=>k.mat('latka').b('#6a1019',0,[.5,.56,.5],0,0,0,3)),14);{const q=new T.Quaternion,v=new T.Vector3,m=new T.Matrix4,e=new T.Vector3,b=new T.Vector3(0,1,0);F.stuha.usek=function(ax,ay,az,bx,by,bz,w){v.set(bx-ax,by-ay,bz-az);const l=v.length()||.01;q.setFromUnitVectors(b,v.divideScalar(l));m.compose(v.set((ax+bx)/2,(ay+by)/2,(az+bz)/2),q,e.set(w*1.7,l*1.15,w*.45));this.m4(m)}}
// cenovky nad předměty
const cen=new Map,cenovka=t=>{let s=cen.get(t);if(s)return s;const v=document.createElement('canvas');v.width=192;v.height=96;const x=v.getContext('2d');x.font='800 70px Alegreya,serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=18;x.strokeStyle='#0a0614';x.strokeText(t,96,50);x.fillStyle=t[0]=='−'?'#d8584a':'#cfa552';x.fillText(t,96,50);s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(v),depthTest:false,transparent:true}));s.scale.set(1.8,.9,1);s.renderOrder=15;cen.set(t,s);sc.add(s);return s};
C.bl=1;C.tvar=1;C.otr=1;const F1_=()=>C.fp;let uvod=false;const K2=new T.Color,KZ=new T.Color,HU={m:0,v:0},VO=new T.Vector3,tm=[1,1,1,.92];// světlá hrana hrdiny v boji (kreslí ji Telo.obruba v telo.js): jemná pořád, v tlačenici o stupeň silnější. Jediné místo, kde se ladí.
const HRANA={barva:[1,.93,.8],klid:0,boj:.45,dav:1,okoli:4,kolik:4};let hrS=0;
const hranaHrdiny=(G,h,dt)=>{let n=0;if(G.boj)for(const e of G.foes)if(!e.dead&&!(e.sn>0)&&hypot(e.x-h.x,e.z-h.z)<HRANA.okoli+e.r)n+=e.mala?1:1.5;const c=G.stav!='hra'||C.fp?0:!G.boj?HRANA.klid:n>=HRANA.kolik?HRANA.dav:HRANA.boj;hrS+=(c-hrS)*min(1,dt*6);TE.hrana(hrS,HRANA.barva)};
let po={d:34,hw:12.5,hh:9,sir:true},cx=0,cz=0,kv=min(window.devicePixelRatio||1,hrub?1.5:1.6);
// pomalejší zařízení: nejdřív zmizí zastínění koutů, pak se stíny kreslí ob snímek, teprve potom klesá rozlišení
const FO=farniciObraz(C,X,F,zare,spr,sv),PO=C.pmO=promenaObraz(C,{X,sv,zare,ef,velci,best}),AO=C.arO=arenaObraz(C,{X,sv,ef});
let kval=0,sude=0;post.ao=!hrub;if(hrub)post.u.uOs.value=0;
// kvalita z nastavení: '' sama podle rychlosti, 'n' nízká (telefon, slabá grafika), 'v' vysoká a nic neubírat
const KV0=kv,OS0=post.u.uOs.value;let kvn='';// stupně kvality: [rozlišení, vyhlazení hran, zastínění koutů, doostření, každý kolikátý snímek stíny (0 = žádné), levné kreslení, záře, podíl částic a světel, odhad ceny]
const ST=hrub?[[KV0,4,0,0,1,0,1,1,1],[min(KV0,1.2),4,0,0,2,0,1,.75,.72],[min(KV0,1),0,0,0,3,0,1,.6,.5],[min(KV0,.9),0,0,0,0,1,1,.5,.25],[.75,0,0,0,0,1,0,.35,.18],[.62,0,0,0,0,1,0,.2,.13]]
:[[KV0,4,1,1,1,0,1,1,1],[KV0,4,0,1,2,0,1,.8,.8],[max(.85,KV0*.76),2,0,0,2,0,1,.65,.55],[max(.72,KV0*.55),0,0,0,0,1,1,.5,.27],[.6,0,0,0,0,1,0,.35,.17],[.5,0,0,0,0,1,0,.2,.12]];
const stupen=n=>{gen++;gcas=[];kval=n=max(0,min(ST.length-1,n));const q=ST[n],zm=kv!=q[0]||post.vz!=q[1]||post.ao!=!!q[2];kv=q[0];post.vz=q[1];post.ao=!!q[2];post.u.uOs.value=q[3]?OS0:q[1]?0:-1;stN=q[4];U.uLev.value=q[5];post.bezZare=!q[6];document.body.classList.toggle('lev',!!q[5]);ef.urci(q[7]);if(hr!=q[5]){hrube(sc,hr=q[5]);poDilu(hr?m=>hrube(m,hr):null)}if(zm)rozmer()};let hr=0,stN=1;C.kvalN=ST.length;C.kval=stupen;
C.kvalita=k=>{if(k==kvn)return;kvn=k;cap=0;zmeren=null;stupen(k=='n'?4:0)};
// programy pro celou hru se přeloží předem na pozadí, jinak by se hra zadrhla při prvním výstřelu nebo novém nepříteli
const preloz=()=>{const a=r.getRenderTarget();r.setRenderTarget(post.rt);try{r.compile(sc,cam)}catch{}r.setRenderTarget(a)};
// hned potom se po kouscích do 5 ms postaví dvůr, aby vstup na něj nezdržel
C.predem=()=>{preloz();const d=()=>{if(!pz&&dostav(5)&&C.dv.predem(5)){preloz();pz=1}if(!pz||!hrubePredem(sc,5))setTimeout(d,12)};let pz=0;setTimeout(d,300)};
// Skutečný čas grafiky na snímek, když ho prohlížeč umí změřit. Mezera mezi snímky ho kvůli obnovování obrazovky jen hrubě odhaduje: 18 ms vypadá jako 33.
const gl=r.getContext(),EXT=gl.getExtension('EXT_disjoint_timer_query_webgl2');let dot=[],gcas=[],gen=0,gk=0,mereno=false;
const ctiGrafiku=()=>{while(dot.length){const[q,g]=dot[0];if(!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE)){if(dot.length>5){gl.deleteQuery(q);dot.shift()}return}const n=gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6;gl.deleteQuery(q);dot.shift();if(g==gen&&n>0&&n<1000&&!gl.getParameter(EXT.GPU_DISJOINT_EXT)){gcas.push(n);if(gcas.length>7)gcas.shift()}}};
C.casG=()=>C.gZk??(gcas.length>2?[...gcas].sort((a,b)=>a-b)[gcas.length>>1]:0);
const sMerenim=f=>dt=>{if(!EXT||mereno||dot.length>3||gk++%3){f(dt);return}ctiGrafiku();const q=gl.createQuery();gl.beginQuery(EXT.TIME_ELAPSED_EXT,q);mereno=true;try{f(dt)}finally{gl.endQuery(EXT.TIME_ELAPSED_EXT);mereno=false;dot.push([q,gen])}};
// Kvalita podle skutečné rychlosti. Měří se medián mezer mezi snímky v krátkých oknech, takže jedno zadrhnutí nic nezmění. Z něj se spočítá, který stupeň vyjde pod 18 ms, a skočí se rovnou na něj.
// Zpátky se jde po jednom, až po delším klidu a mimo souboj; když se návrat nepovede, čeká se dvakrát déle.
let klidC=0,klidM=12,zved=-99,ok=[],okT=0,vyn=1,cap=0,zmeren=null;
C.mer=d=>{if(d>4||d<=0)return;if(vyn>0){vyn--;return}ok.push(d*1000);okT+=d;const r=C.rychle>0;if(okT<(r?.3:.8)||ok.length<(okT>.9?r?1:2:r?4:7))return;C.rychle=max(0,(C.rychle||0)-1);const l=ok.sort((a,b)=>a-b),m=l[l.length>>1],dl=okT;ok=[];okT=0;C.msS=m;if(kvn)return;
 // obrazovka nebo úsporný režim drží pevně 30 snímků: ubírání nepomohlo, kvalita se vrátí a dál se nehlídá
 if(zmeren&&kval-zmeren.z>1&&(C.casG()?C.casG()<m*.6:kval>2)&&m>zmeren.m*.93&&m>31&&m<35){const z=zmeren.z;zmeren=null;cap=m*1.15;stupen(z);return}
 const cil=cap||21.5;if(m>cil){klidC=0;const vraceno=C.cas0-zved<45;if(vraceno)klidM=min(200,klidM*2);zved=-99;if(kval<ST.length-1){const c0=ST[kval][8],g=C.casG();let n=kval+1;
  // nepovedený návrat se vrátí přesně tam, odkud přišel; jinak se počítá se změřeným časem grafiky, bez něj se středem mezi dvěma obnoveními obrazovky
  if(!vraceno){const q=g||(abs(m-33.3)<1.6?25:abs(m-50)<1.6?42:m),mez=g?15:18;while(n<ST.length-1&&q*ST[n][8]/c0>mez)n++}zmeren={z:kval,m};stupen(n);vyn=1}return}
 zmeren=null;if(kval&&m<cil*.83+.01&&(klidC+=dl)>klidM&&!C.G?.boj){klidC=0;if(C.casG()*ST[kval-1][8]/ST[kval][8]>25)return;zved=C.cas0;stupen(kval-1)}};C.zacniMereni=()=>{ok=[];okT=0;vyn=1;C.rychle=4;klidM=max(12,klidM/2)};C.rychle=4;C.stupenK=()=>kval;
// ukazatel zdraví na zemi před nepřítelem a šipka na okraji obrazu
const zdr=(e,w)=>{const u=max(0,e.hp/e.max),z=e.z+.95*max(1,e.s*.8);if(C.fp){const y=(e.mala||e.k=='lihen'?1.75:2.35*e.s)+.1,b=C.yaw+PI,rx=cos(C.yaw),rz=-sin(C.yaw),q=w*(1-u);X.pip.dej(e.x,y,e.z,w*2+.12,1,.2,PI/2,b,0,'#0a0614',.85);X.pip.dej(e.x+rx*q,y,e.z+rz*q,w*2*u,1,.11,PI/2,b,0,e.elit?'#ffb222':'#ff4a3a',1);return}X.pip.dej(e.x,.07,z,w*2+.12,1,.24,0,0,0,'#0a0614',.85);X.pip.dej(e.x-w*(1-u),.075,z,w*2*u,1,.14,0,0,0,e.elit?'#ffb222':'#ff4a3a',1)},ukaz=(x,z,c,s=.6)=>{if(C.fp)return;const dx=x-cx,dz=z-cz,hx=po.hw-1,hz=po.hh-1.6,k=min(hx/max(.01,abs(dx)),hz/max(.01,abs(dz)));if(k>=1)return;const a=atan2(dx,dz),X0=cx+dx*k,Z0=cz+dz*k;X.sip.dej(X0,.6,Z0,s*1.35,1,s*1.35,0,a,0,'#0a0614',.9);X.sip.dej(X0,.62,Z0,s,1,s,0,a,0,c,1)};
function nepritel(e,G,t,dt){e.sber=null;const tl=S.dl(e.x/2|0,e.z/2|0)==8?0:1,c0=C.cas0,hor=e.mala||e.k=='lihen',nap=e.st=='nap'&&!e.klam&&!e.povl?1-max(0,e.t)/e.nt:0,kon=nap&&e.t<.18,cr=e.zl?'#ffb222':'#ff3a2a',kcr=e.zl?'#ffba2c':'#ff4c2e';
 // zlatý útok má i tvar: hvězdu nad hlavou, aby šel poznat bez barvy
 if(nap&&e.zl&&C.tvar){const q=.5+.16*sin(t*18);spr.dej(e.x,2.55*max(.55,e.s)+(F1_()?.3:0),e.z,q,t*3,9,'#ffb222',1,1);spr.dej(e.x,2.55*max(.55,e.s)+(F1_()?.3:0),e.z,q*.55,-t*3,9,'#fff6dc',1,1)}
 if(!e.boss&&!C.na(e.x,e.z,2.5)&&e.st!='beh'){if(!hor&&!(e.sn>0)&&(e.elit||nap))ukaz(e.x,e.z,nap?'#ff3a2a':cAfx[e.afx]||'#ffb222',nap?.6:.75);return}
 // nádech barvy: zásah, mráz, omráčení, nápřah
 if(e.bl>0&&t>=(e.zaT||0))e.zaT=t+(e.boss?.34:.19);const za=e.bl>0&&e.zaT-t>(e.boss?.24:.13);/* při rychlé palbě by postava svítila pořád a zmizely by její barvy, záblesk má proto odstup *//* obrys: útok (zlatý, když jde odrazit), zaměřený, vůdce nebo vzácný; v neodkryté tmě nic neprozradí */const obk=e.klek>0||e==G.prom||S.vid&&!S.vid[S.i(e.x/2|0,e.z/2|0)]&&G.rez=='kobka'?0:nap&&e.t<.7||e.st=='utok'&&!e.boss||e.st=='boda'?e.zl?3:2:e==C.zm?.cil?1:e.elit&&!e.boss?4:0;let bl=za?(e.boss?[1,.95,.88,.14]:[1,.95,.88,.22]):e.zm>0?[.6,.85,1,.62]:e.nehm>0&&e.k!='kat'&&e.k!='duch'&&!e.mdl?[.75,.9,1,.5]:e.k!='bvdo'&&!nap&&C.kr.ma(e)&&C.kr.otevreny(e)?[.86,.94,1,.3+.1*sin(t*15)]/* otevřený: bledne, teď rány platí naplno (kryt.js) */:e.zur>G.t?[.5,.85,.2,.2]:e.mr>.25?[.5,.75,1,.35*e.mr]:e.mo>2?[.5,.75,.2,.22]:[0,0,0,0];if((nap||e.st=='utok'||e.st=='beh')&&!za&&!(e.zm>0)){K2.set(kon?'#fff0e0':cr);bl=[K2.r,K2.g,K2.b,kon?.34:.1+.14*nap]}
 if(e==C.G.prom)bl=[0,0,0,0];if(!za&&!(e.zm>0)){const q=FO.teplo(e,t);if(q)bl=q}
 if(e.k=='duch'){const vi=e.st=='jde';if(vi)bl=[.3,.42,.6,.4];const q=vi?.28:1;zare.dej(e.x,1.4,e.z,2.1*q,0,14,'#8fb8d0',.22*q,1);sv.dej(e.x,e.z,4,'#8fb8d0',.5*q)}
 if(obk){bl=bl[3]>=0?[bl[0],bl[1],bl[2],bl[3]+2*obk]:bl;if(!C.na(e.x,e.z,2)){}else{const o=post.u.uObr.value,n=post.u.uObN.value;if(n<16){VO.set(e.x,(e.y||0)+vyska(e.z)+.8*e.s*ZV,e.z);const d=VO.distanceTo(cam.position);VO.project(cam);const r=1.5*e.s*ZV*(e.boss?1.9:1)*cam.projectionMatrix.elements[5]/d*.5;o[n].set(VO.x*.5+.5,VO.y*.5+.5,r*r);post.u.uObK.value[n]=obk;post.u.uObN.value=n+1}}}
 if(!(e.sn>0)&&e.hT>0){e.hT-=dt;S.d.zem.dej(e.hX,-.05-.22*(1-min(1,e.hT)),e.hZ,e.hS)}
 if(e.jam){kresliNepr(e,dt,[0,0,0,0],null,G,e.obr&&velci.poza(e,[0,0,0,0]));return}
 if(e.sn>0&&e.kl&&!(e.vzb)){const p=1-e.sn/e.sn0;S.d.zem.dej(e.x,-.05+.05*p,e.z,(.6+p*.45)*e.s*(hor?.62:.9))}else if(e.sn>0){const p=1-e.sn/e.sn0,q=(1.6-p*.8)*e.s*.9;if(e.k!='netopyr'){e.hT=1.6;e.hX=e.x;e.hZ=e.z;e.hS=(.6+p*.45)*e.s*(hor?.62:.9);S.d.zem.dej(e.x,-.05+.05*p,e.z,e.hS)}if(!best.draw(e,dt,ZV,vyska(e.z),[0,0,0,0],P[e.k]))kresliNepr(e,dt,[0,0,0,0],null,G,e.obr&&velci.poza(e,[0,0,0,0]));return}
 const sb=e.sber=[],rz=C.oz.posun(e,G.stop>0?dt*.25:dt);let kr;if(rz){const x=e.x,z=e.z,a=e.a;e.x+=rz[0];e.z+=rz[1];e.a+=rz[2];best.nak=[rz[3],rz[4]];kr=best.draw(e,dt,ZV,vyska(z),bl,P[e.k]);best.nak=null;e.x=x;e.z=z;e.a=a}else kr=best.draw(e,dt,ZV,vyska(e.z),bl,P[e.k]);if(!kr)kresliNepr(e,dt,bl,sb,G,e.obr&&velci.poza(e,bl));FO.kresli(e,nap,kon,cr,t,dt);
 if(!C.sim&&(e.oh>.5||e.mo>1.5||e.mr>.3||e.zm>0)){const s=e.s*(hor?.7:1),f=e.f||e.x;if(e.oh>.5){const n=hor?1:2;for(let i=0;i<n;i++)S.plam(zare,e.x+sin(f*3+i*2.6+c0)*.24*s,(e.y||0)+(.45+.55*i)*s,e.z+cos(f*5+i*2.6)*.18*s,.55*s*min(1,.5+e.oh*.12),f+i*3);if(!hor||(f*7|0)%2)sv.dej(e.x,e.z,2.8,'#ff8a30',.45)}if(e.mo>1.5)ef.vypar(e.x,e.z,.45*s,dt,1.1*s);if(e.mr>.3||e.zm>0)ef.jinovatka(e.x,(e.y||0)+.8*s,e.z,s,dt)}
 if(hor){if(tl)S.ob_.dej(e.x,.014,e.z,(e.k=='lihen'?1.9:.86)*e.s,0,14,'#ffffff',.72,1);if(e.zm>0)F.kra.dej(e.x,0,e.z,e.s*.85,0,e.f,0);if(nap){const c=kon?'#ff4c2e':'#ff3a2a';if(e.ut=='puk'){X.disk.dej(e.x,.045,e.z,2.4*nap,1,2.4*nap,0,0,0,c,kon?.8:.4);X.kruh.dej(e.x,.05,e.z,2.4,1,2.4,0,0,0,'#ff3a2a',.9)}else if(e.ut=='nalet')X.pas.dej(e.x+sin(e.a)*3.4,.045,e.z+cos(e.a)*3.4,.5*nap+.08,1,6.8,0,e.a,0,c,kon?.9:.55);}
  if(e.k=='lihen'){sv.dej(e.x,e.z,6,'#d04a30',.9);if(e.hp<e.max)zdr(e,1.5)}else if(e.k=='nafouk')sv.dej(e.x,e.z,2.6,'#c08a3a',.35);return}
 if(e.elit)sv.dej(e.x,e.z,4.5,cAfx[e.afx]||'#ffb222',.55);if(!e.boss&&e.hp<e.max&&e.k!='lebka')zdr(e,.8*e.s);if(e.st=='pod'){X.kruh.dej(e.x,.04,e.z,1.1,1,1.1,0,0,0,'#ff3a2a',.8);S.d.zem.dej(e.x,0,e.z,1.1);return}const om=e.st=='omr';
 if(e.k=='lebka'){S.plam(zare,e.x-sin(e.a)*.12,e.y+.12,e.z-cos(e.a)*.12,.62,e.f,'#ff7a1a');sv.dej(e.x,e.z,3.4,'#ff8a3a',.6)}
 if(e.k=='doktor')sv.dej(e.x-sin(e.a)*.5,e.z-cos(e.a)*.5,3.6,'#9ae05a',.5);if(e.k=='mnich')sv.dej(e.x-sin(e.a)*.5,e.z-cos(e.a)*.5,4,'#ffb060',.42);if(e.k=='duch')sv.dej(e.x,e.z,3.2,'#7fbfff',e.klam?.3:.7);if(e.k=='jezdec')sv.dej(e.x,e.z,4.4,'#5a9cff',.5);
 if(e.k=='varhanik'){sv.dej(e.x,e.z+.4,5.5,'#ff9a4a',.5+nap*.8);if(nap)for(let i=0;i<5;i++)spr.dej(e.x-.8+i*.4,2.6+((t*2+i*.3)%1)*1.3,e.z-.1,.3,0,1,'#c8b8a0',.7*(1-((t*2+i*.3)%1)),.3)}
 if(e.st=='saje'){C.saje(e,e.x+sin(e.a)*1.2,e.z+cos(e.a)*1.2,e.a,.75,4.5);sv.dej(e.x+sin(e.a),e.z+cos(e.a),4,'#a8b86a',.3)}
 const vy=e.k=='pes'?1.4:e.k=='lebka'?1.9:2.25*e.s;
 if(om)for(let i=0;i<3;i++){const b=c0*7+i*2.09;zare.dej(e.x+cos(b)*.5*e.s,vy,e.z+sin(b)*.5*e.s,.26,0,9,'#ffe0a0',.8,1)}
 if(e.zm>0)F.kra.dej(e.x,0,e.z,e.s*1.1,0,e.f,0);if(e.stit>0)X.bubl.dej(e.x,1.15*e.s,e.z,1.15*e.s,1.45*e.s,1.15*e.s,0,t*.6,0,'#e2d6ba',.75);
 if(e.elit){}if(tl)S.ob_.dej(e.x,.014,e.z,(e.k=='pavouk'?1.5:.95)*e.s,0,14,'#ffffff',.6,1);
 // útok ohlásí postava sama (nápřah a zčervenání obrysu), na zemi je jen plocha dopadu
 if(nap){const S1=(l,w,a)=>X.pas.dej(e.x+sin(e.a)*l/2,.045,e.z+cos(e.a)*l/2,w,1,l,0,e.a,0,kon?kcr:cr,kon?.9:a),K=(d,q)=>{X.disk.dej(e.x+sin(e.a)*d,.045,e.z+cos(e.a)*d,q*nap,1,q*nap,0,0,0,kon?kcr:cr,kon?.8:.42);X.kruh.dej(e.x+sin(e.a)*d,.05,e.z+cos(e.a)*d,q,1,q,0,0,0,cr,.9)};
  const u=e.ut;if(e.k=='strel'){const c=e.t<.16?'#ffba2c':cr,w=e.t<.16?.26:.12;if(u=='dest')void 0;else if(u=='odr'&&e.od){const q=e.od;X.pas.dej(e.x+sin(q.a)*q.l/2,.045,e.z+cos(q.a)*q.l/2,w,1,q.l,0,q.a,0,c,.85);X.pas.dej(q.x+sin(q.b)*q.l2/2,.045,q.z+cos(q.b)*q.l2/2,w,1,q.l2,0,q.b,0,c,.85);X.hvez.dej(q.x,.3,q.z,.5,1,.5,0,t*4,0,cr,1)}else X.pas.dej(e.x+sin(e.a)*8,.045,e.z+cos(e.a)*8,w,1,16,0,e.a,0,c,e.t<.16?.95:.7)}
  if(e.k=='kostra'&&u!='klam')S1(4.6,.5*nap+.12,.5);if(e.k=='pes'&&u=='skok'||e.k=='mimik'&&u=='skok')S1(5,.95*nap+.1,.45);if(e.k=='mimik'&&u=='mince')for(const q of[-.68,-.34,0,.34,.68])X.pas.dej(e.x+sin(e.a+q)*2.4,.045,e.z+cos(e.a+q)*2.4,.12,1,4,0,e.a+q,0,cr,.5*nap);if(e.k=='reznik'){if(u=='uder')K(1.6,2.1);else S1(u=='hak'?10.5:10,u=='hak'?1.6*nap+.1:.8,.4)}if(e.k=='doktor')u=='vlny'?S1(4,.5*nap+.1,.4):void 0;
  if(!C.sim&&['mnich','vdova','bvdo','zvonik'].includes(e.k)&&R()<dt*34){/* síla se stahuje k tělu: drobné uhlíky od země, žádné svítící koule */const b=R()*6.283,l=2.2*e.s;ef.p(D.uhlik,e.x+sin(b)*l,.2+R()*1.2,e.z+cos(b)*l,-sin(b)*l*2.1,.9,-cos(b)*l*2.1,.42,.06,.02,u=='stit'?'#ffe2b0':'#ff8a6a',1,0,.2)}
  if(e.k=='jezdec')u=='lebka'?S1(15,.7*nap+.1,.45):S1(20,1.9*nap+.1,.42);if(e.k=='pavouk')void 0;if(e.k=='rakvar')u=='naraz'?S1(5.5,1.5*nap,.45):S1(8,3.2*nap,.25);if(e.k=='plivac')void 0;
  if(e.k=='brez')e.ak=='beh'?S1(17,2.4*nap,.45):e.ak=='sek'?K(2.2,2.7):e.ak=='hod'?S1(9,3*nap,.3):e.ak=='skus'?S1(6,1.5*nap,.4):e.ak=='smyk'?X.disk.dej(e.x,.045,e.z,8.2*min(1,nap*1.6),1,8.2*min(1,nap*1.6),0,0,0,cr,.2+.16*nap):void 0;if(e.k=='kat'){if(e.ak=='komb')K(1.8,2.7);if(e.ak=='hod')S1(16,1.7,.4*nap);if(e.ak=='kruh'||e.ak=='gil')void 0}}
 if(e.st=='skok'){X.disk.dej(e.x,.045,e.z,2.3,1,2.3,0,0,0,'#ff3a2a',.35);X.kruh.dej(e.x,.05,e.z,2.3,1,2.3,0,0,0,'#ff3a2a',1)}
 if(e.boss)sv.dej(e.x,e.z,7,e.k=='bvdo'?'#6fd8ff':'#ff5a3a',.4);if(e.boss&&e!=G.prom)ukaz(e.x,e.z,e.st=='nap'?cr:'#ff5a3a',.9)}
// nasávání: proudy vzduchu letí k ústí a obraz se k němu ohne; a = směr, sir = půlka úhlu (PI = ze všech stran), l = odkud
C.saje=(e,x,z,a,sir,l)=>{const c0=C.cas0,m=sir>2?14:8;for(let i=0;i<m;i++){const u=(c0*1.5+i*.37)%1,b=a+((i*.618)%1*2-1)*sir,r=l*(1-u)+.4,d=.5+.9*(1-u);ef.os.dej(O.dym,x+sin(b)*(r+d),.5+.8*((i*.37)%1),z+cos(b)*(r+d),.05,x+sin(b)*r,1,z+cos(b)*r,.02,'#dfe6e0',1,0,i*.13,.7*sin(u*PI))}ef.ch.dej(1,x,1,z,l*.6,-.8,0,.8)};
// vlastní palba nesmí zakrýt hrdinu ani útoky: čím víc střel letí, tím slabší jsou jejich kresby
let hus=1;
const NIT={'#a8ff5a':'#9fd060','#ffb222':'#e6dcc4','#ffd9a0':'#e6d0a8','#bff0ff':'#bfe4f0','#f0d8ff':'#dcc8ec','#c8a8ff':'#bda6e6'};
// blesk a paprsek vycházející od hrdiny začínají v ústí jeho zbraně
const UZ_={x:0,y:0,z:0},odUsti=f=>{const h=C.G.h,u=C.usti;if(f.uz==null)f.uz=!C.fp==!u?.fp&&u&&u.id==C.zb().id&&hypot(f.x-h.x,f.z-h.z)<1.7&&f.k!='vys'&&!f.odj?1:0;if(f.uz&&u)return u;UZ_.x=f.x;UZ_.y=C.fp?1.3:1.5;UZ_.z=f.z;return UZ_};
const D2=(a,b)=>hypot(a.x-b.x,a.z-b.z),cAfx={ohen:'#ff7a1a',led:'#7fd8ff',oko:'#ff3a6a',stit:'#ffb222'},svt=new Map,sviti=c=>{let v=svt.get(c);if(v==null){K2.set(c);v=max(K2.r,K2.g,K2.b)>.92&&max(K2.r,K2.g,K2.b)-min(K2.r,K2.g,K2.b)>.4?1:0;svt.set(c,v)}return v},pv=new T.Vector3;
// poletující drobnosti patra: světlušky a listí, výtrusy, žhavý popel
const VZD=Array.from({length:22},()=>[R(),R(),R(),R()]);
// Déšť jen na odkrytých venkovních dlaždicích. Stejná fáze v mZeme spustí vlnku při dopadu.
function bourka(t,h){
 if(!S.venku?.je||S.plan||C.sim)return;
 const mirne=klid||C.klidE,lev=U.uLev.value>.5;
 const sila=(.55+.24*sin(t*.17)+.18*sin(t*.37+1.4))*(mirne?.56:1);
 const cyklus=t%17.3,cas=cyklus-8.6;
 const blesk=mirne||C.bl<1?0:max(0,1-abs(cas)/.33)**2*(.35+.65*sila);
 U.uBoure.value.set(sila,blesk,t%1024);
 const dosah=lev?8:12,od=C.fp?dosah*.62:0;
 const x0=floor(h.x+sin(C.yaw||0)*od),z0=floor(h.z+cos(C.yaw||0)*od);
 for(let z=z0-dosah;z<z0+dosah;z++)for(let x=x0-dosah;x<x0+dosah;x++){
  if(x<0||z<0||x>=184||z>=132)continue;
  const ix=S.i(x>>1,z>>1);
  if(S.t[ix]||!S.data[ix*4+1])continue;
  const seed=(x*73+z*151+x*z*13)&255;
  if(seed/256>=sila)continue;
  const faze=(t%1024*1.25+((seed*47)&255)/256)%1;
  if(faze>=.66)continue;
  const y=(.66-faze)*8.4,xx=x+.32+.36*((seed*31)&255)/256-y*.044,zz=z+.32+.36*((seed*67)&255)/256;
  if(!C.na(xx,zz,1)||C.fp&&hypot(xx-h.x,zz-h.z)<1.4)continue;
  const a=min(1,faze*9,y*4)*S.data[ix*4+1]/255*(mirne?.13:.24);
  if(X.jisk.i>=X.jisk.n-480)return;
  X.jisk.dej(xx,y,zz,.014,min(.36,y*1.8),.014,0,0,.044,'#a1bdd4',a)
 }
}
function rozeta(t){
 if(!C.fp||U.uLev.value||hrub||C.sim)return;
 // Stará katedrála ve vlnách má rozetu na pevném místě, souvislé patro ji má v plánu (světlo na podlaze tam kreslí dominanty.js).
 const q=!C.G.dvur&&S.plan?.rozeta;
 if(!q&&!U.uPrizemi.value)return;
 const x0=q?q.x:93,z0=q?q.z:5.18,zs=q?q.fz:19,V=q?q.y+4.2*q.s:22.82,w=q?q.sx*1.7:10.6,k=q?.6:1,sil=q?(q.sv??1)*1.15:1;
 if(!C.na(x0,(z0+zs)/2,16)||q&&S.vid&&!S.vid[(q.fz/TS|0)*MW+(q.x/TS|0)])return;
 const klid=C.klidE||C.klid,sikmo=(zs-z0)/V;
 for(let i=-1;i<=1;i++){
  const zi=zs+i*3.6*k,dz=zi-z0;
  X.rozptyl.dej(x0,.04,zi,w,hypot(V,dz),1,-atan2(dz,V),0,0,
   i==0?'#99bfff':i<0?'#ac8ff5':'#e5acc2',(i==0?.076:.043)*sil);
 }
 if(klid)return;
 // Prach je ukotvený v prostoru, změna směru pohledu jej nepřesune.
 for(let i=0;i<48;i++){
  const f=i*2.39996,h=(q?.5*V:4.8)+(q?.44*V:4.4)*sin(f+t*.094),x=x0+3.9*cos(i*3.71)*(q?.9:1)+.28*sin(t*.4+f);
  const z=zs-h*sikmo+3.1*k*sin(i*1.71)+.22*cos(f+t*.31);
  const d=hypot(C.G.h.x-x,C.G.h.z-z);
  if(d<1||d>26||!C.na(x,z,1)||S.pev(x,z))continue;
  const a=min(1,d-1,(26-d)*.25)*(.23+.14*sin(t*.8+f))*sil;
  zare.dej(x,h,z,.048+.016*cos(f),0,14,i%3?'#b8d7ff':'#ffddac',a,1);
 }
}
function opar(t){
 if(!C.fp||!U.uPrizemi.value||U.uLev.value||hrub||C.sim)return;
 const h=C.G.h;
 if(h.z>65)return;
 if(C.klidE||C.klid)t=0;
 // Pevné body v síti dlažby, plynulý náběh na okraji dosahu.
 const bx=Math.floor(h.x/6),bz=Math.floor(h.z/6);
 for(let j=bz-4;j<=bz+4;j++)for(let i=bx-4;i<=bx+4;i++){
  const f=i*17.27+j*53.41,x=i*6+3+1.3*sin(f)+.68*sin(f+t*.21),z=j*6+3+1.5*cos(f);
  if(z<4||z>46||x<3||x>181)continue;
  const d=hypot(h.x-x,h.z-z);
  if(d<3||d>23||!C.na(x,z,4)||S.pev(x,z))continue;
  const a=min(1,(d-3)*.25,(23-d)*.2,(46-z)*.2)*(.087+.022*sin(f+t*.33));
  X.opar.dej(x,.025,z,6.2+sin(f),.69+.22*cos(f+t*.24),1,0,C.yaw,0,'#8599bb',a);
 }
}
function vzduch(t){rozeta(t);opar(t);const W=po.hw*2+8,H=po.hh*2+12,k=S.T.cast;for(let i=0;i<VZD.length;i++){const[a,b,c,d]=VZD[i],sn=k=='snih',li=(k=='list'||k=='stranky')&&i%3||sn,ka=k=='kapky',x=cx-W/2+(((a*W+t*(li?1.1:ka?0:.35)*(d+.4)-cx)%W)+W)%W,z=cz-H/2+(((b*H+t*(li?.5:ka?0:.2)*(c-.2)-cz)%H)+H)%H,y=k=='zhav'||k=='bubl'?.2+((c*5+t*(.5+d))%5):ka?6-((c*6+t*(5+d*3))%7):li?.1+(((c*5-t*(.5+d*.4))%5)+5)%5:.6+c*2.6+sin(t*1.3+i)*.4;
  if(li)sn?zare.dej(x,y*1.4,z,.07+d*.07,0,14,'#ffffff',.9,1):spr.dej(x,y,z,k=='stranky'?.2:.13+d*.07,t*(1+d*2)+i,10,k=='stranky'?['#e8dcc0','#c9b890'][i&1]:['#6a4a2a','#5a3a20','#7a5a30'][i%3],.85,.15,.8);
  else if(ka){if(z<48)continue;if(y>0){if(!C.fp||hypot(x-C.G.h.x,z-C.G.h.z)>3)X.jisk.dej(x,y,z,.012,.24,.012,0,0,0,'#a8c0c8',.35)}else zemE.dej(x,.03,z,.35*(1+y)+.12,0,6,'#7fb8e8',.5*(1+y),.6)}
  else if(k=='svet'){
   // Měkké pulzy, každý hmyz má vlastní fázi a jinou dráhu.
   const u=t*(.65+d*.57)+i*2.4,xx=x+.47*sin(u),zz=z+.32*sin(u*1.67+i);
   const yy=y+.17*cos(u*2.1),pulz=.5+.5*sin(u*2.3+c*5);
   const jas=(.12+.78*pulz*pulz)*(C.klidE?.58:1);
   zare.dej(xx,yy,zz,.085+d*.044,0,14,'#d7e8a4',jas,1);
   if(i%4==0){
    zare.dej(xx,yy,zz,.31,0,14,'#a6c58d',.13*jas,1);
    sv.dej(xx,zz,1.42,'#b5cb87',.19*jas,yy)
   }
  }
  else if(k=='zhav'){
   // Uhlíky se při vzestupu stáčejí ve větru a vyhasnou před návratem k zemi.
   const u=(y-.2)/5,ob=min(1,u*7,(1-u)*4),f=t*(.72+d*.54)+i*2;
   const xx=x+sin(f)*(.16+.27*u),zz=z+.21*cos(f*.73+i);
   const jas=ob*(.57+.43*max(0,sin(f*2.7)))*(C.klidE?.72:1);
   zare.dej(xx,y,zz,(.1+d*.08)*(1-.36*u),0,14,S.T.rim,jas*.45,1);
   if(i%4==0)sv.dej(xx,zz,1.6,S.T.svit,jas*.25)
  }
  else{const bl=.35+.65*max(0,sin(t*(1+d*2)+i*2)),pr=k=='prach';zare.dej(x,y,z,k=='bubl'?.06+d*.09:k=='sul'?.05+d*.05:pr?.09+d*.05:.16,0,14,pr?S.T.pap:S.T.rim,bl*(pr?.5:.45),1);if(!pr&&i%4==0)sv.dej(x,z,1.6,S.T.svit,bl*.25)}}
 for(const q of S.papr)if(C.na(q.x,q.z,5)&&(!S.plan||S.vis[S.i(q.x/2|0,q.z/2|0)]>.9)){const m=.8+.2*sin(t*.5+q.f);C.fp?X.papr.dej(q.x,0,q.z,q.w,12,1,0,C.yaw+PI,.25,q.c,.055*m):X.papr.dej(q.x,0,q.z,q.w,12,1,-.42,0,.32,q.c,.15*m);sv.dej(q.x,q.z,q.w*1.15,q.c,.21*m,3.8)}
 ef.mlha(kdt,cx,cz,W,H,S.T.mlha||'#8c98a8',C.G.mn.mlha?2.2:1)}
// uzavře všechny dávky snímku; hrdinu shora efekty nezakrývají
C.hao=havranObraz(C,sc,F,X,()=>C.telo?.stin,v=>{try{r.compile(v.mesh,cam,sc)}catch{}});
C.syO=stylyObraz(C,{sc,FXT,X,S,zare,sv,ef,best,P});
const konecDavek=(dt,h,z)=>{S.konec();C.ms.konec();vsechny(d=>d.konec());for(const k in F)F[k].konec();for(const k in X)X[k].konec?.();ef.cs.u.uHr.value.set(h.x,1.1+vyska(h.z),h.z,z?0:1);ef.kresli(dt);ef.konec();for(const k of[spr,zare,krv,zemE,mlh])k.konec()};
const UV=C.uv=uvodni({C,sc,cam,post,sv,X,ef,zare,stn,r,hrub,klid,konec:dt=>konecDavek(dt,{x:0,z:0},1)});
const DV=C.dv=dvur({C,sc,cam,post,sv,X,F,ef,zare,stn,r,hrub,klid,oc});
C.uvodni=v=>{uvod=v;oc.zapni(v);oc.nebe.visible=false;C.fp=false;UV.zapni(v)};
C.kresli=dt=>{
 // Pouze čas kresby plamene. Čas útoků a dalších materiálů běží dál.
 X.plamen.mt.uniforms.uCas=C.klidE||C.klid ? zastavenyPlamen : U.uCas;
 U.uBoure.value.set(0,0,0);best.reset(dt,C.G);velci.reset();const G=C.G;if(!G)return;post.u.uObN.value=0;post.u.uObC.value[2].set('#ff3a2a');post.u.uObC.value[3].set('#ffc040');post.u.uObC.value[4].set('#c8a8ff');if(C.zm?.cil){/* teplé zbraně víc do bíla, červená a zlatá patří útokům */const c=post.u.uObC.value[1].set(C.zb().s.bar||'#ffffff');c.lerp(KZ.set('#ffffff'),c.r>.85&&c.b<.55?.65:.35)}if(!uvod&&G.bossK){velci.nacti(G.bossK);/* druhá podoba se načte předem, ať proměna nezačne trhnutím */if(G.bossK=='zvoboss')best.priprav('zvonik_boss');if(G.boss&&MDL[G.boss.k])best.priprav(MDL[G.boss.k])}U.uPrizemi.value=!uvod&&G.rez=='vlny'?1:0;const dv=G.dvur;if(U.uLev.value)U.uLev.value=dv?2:1;if(uvod||dv){dv&&U.uLev.value?U.uPosv.value.set(.42,1):U.uPosv.value.set(0,0);U.uKeyT.value.set(.85,1.4,2.05)}else {const q=(MISTO[S.P]?.post??1)*C.dom.posv();C.fp?U.uPosv.value.set(.42*q,.5*q):U.uPosv.value.set(q,1.5*q)}mira(C.fp||uvod||dv?1.12:1.32);novySnimek();kdt=dt;cen0=0;if(uvod){C.havM=0;C.havR=null;UV.snimek(dt);return}const h=G.h,t=G.t,c0=C.cas0,FA=C.pasti;const pohrebni=G.stav==='smrt'&&!klid,F1=C.fp||uvod,obr=G.boss?.obr&&!G.boss.dead?G.boss:null;
 const sir=po.hw*(obr?1.77:1),vys=po.hh*(obr?1.77:1);
 if(C.skok){C.skok=0;cx=h.x;cz=h.z}if(F1){cx=h.x+sin(C.yaw)*17;cz=h.z+cos(C.yaw)*17}C.cx=cx;const na=C.na=dv?()=>true:uvod?(x,z,q=3)=>hypot(x-h.x,z-h.z)<54+q:F1?oc.na(h):(x,z,q=3)=>abs(x-cx)<sir+q&&z>cz-vys-q&&z<cz+vys+q;if(!dv)S.nalada(h.x,h.z,1-exp(-dt*1.6));AO.svetlo();if(G.boj&&G.mn.krev){U.uKeyC.value.lerp(K2.set('#ff6a4a'),.35);U.uAmb.value.lerp(K2.set('#5a1c1c'),.35)}dv?sv.stred(DV.stred[0],DV.stred[1]-2.5,35,39):F1?sv.stred(cx,cz,60,60):sv.stred(cx,cz,sir*2+16,vys*2+20);if(dv)DV.kresli(dt);else{F1?S.kresli(cx,cz,30,30,sv,spr,na):S.kresli(cx,cz,sir+2,vys+3,sv,spr);FA.kresli(sv,spr,na,zare);C.me.kresli(sv,X,na,zare,c0);C.dom.kresli(sv,X,na,zare,c0,dt);C.mr.kresli(sv,X,na,c0);C.ep.kresli(sv,X,na,c0);kresliMagii(C,sv,X,zare,F,c0,na);kresliJamy(C,sv,X,c0,na);C.ziv.kresli(cx,cz,sv,X,zare,na);C.zs.kresli(dt,c0,sv,X,na);vzduch(c0);bourka(c0,h)}
 sv.dej(h.x,h.z,6.5,h.krit>0?'#9fe8ff':'#ffb878',h.zbes>0?.8:.39);for(const s of G.svet)sv.dej(s.x,s.z,s.r*1.1,s.c,.8*C.bl*s.t/s.m);
 for(const s of G.skv)if(na(s[0],s[1])){
  const [x,z,r,a,c,y]=s,uhli=c=='#0c0808';
  krv.dej(x,y,z,r*1.17,a,4+(a*7|0)%2,uhli?c:'#3d080b',.78,0);
  // Kapky drží stejný směr po celou dobu, bez losování ve snímku.
  if(!uhli&&r>.22){
   const dx=sin(a)*r,dz=cos(a)*r;
   krv.dej(x+dx*.38,y+.001,z+dz*.38,r*.59,a,5,'#72160e',.69,0,.49);
   if(r>.5)krv.dej(x+dx*.79,y+.002,z+dz*.79,r*.24,a+.32,4,'#491014',.77,0,.66)
  }
 }
 // hrdina
 C.havM=C.hao.hotov()&&!uvod;const w=C.zb();{const sk=h.sk>0,se=h.sek<.2?h.sek/.13:9,q=h.ss,ml=G.stav=='smrt'?max(.001,h.mrt):0,dl=2.7*(1+.28*(G.up.lopata||0)),vid=!(h.inv>0&&(c0*22|0)%2&&!sk&&!ml&&h.inv<1.2);if(F1&&!uvod&&(!pohrebni||h.mrt<.44)||dv&&DV.skryt)TE.skryj();else{const ta=!vid?[1,.5,.4,.3]:h.skryt>0?[.35,.5,.7,.45]:uvod?[0,0,0,0]:h.krit>0?[.7,.85,1,.14]:[0,0,0,0],put=(d,m)=>{if(TE.put(d,m))return;const g=P.hrob[d];if(!g&&C.ms.MIRY[d])C.ms.m4(d,m,ta[3]?{zab:ta}:0);if(g){if(d==klicZ(w))usti(C,w.id,m,P.hrob[w.id].m[0].geometry);g.m4(m,...ta,h.z)}},j=(TE.zacni(),TE.svetla(0,0,-99,0,0,'#000',0),TE.svetla(1,0,-99,0,0,'#000',0),hrdina(C,h,an(h),{ml,pad:G.stav=='propad'},dt,put));TE.kresli(dt,h.z,ta,uvod&&!hrub?.95:hrub?.36:.42);if(uvod||dv)TE.hrana(0,HRANA.barva);else hranaHrdiny(G,h,dt);S.ob_.dej(h.x,.015,h.z,.95,0,14,'#ffffff',.65,1);sv.dej(h.x+cos(h.a)*.35,h.z-sin(h.a)*.35,3.6,'#ffb060',.42);if(w.evo)sv.dej(h.x+sin(h.a)*.9,h.z+cos(h.a)*.9,2.4,SVETLO_P[podobaZ(w.id)],.38);
  // konec šály vlaje za krkem
  const E2=j.hl.elements,n=G.sala||(G.sala=Array.from({length:7},()=>({x:h.x,y:1.9,z:h.z}))),ax=E2[12]-E2[8]*.09,ay=E2[13]+.02,az=E2[14]-E2[10]*.09;let px=ax,py=ay,pz=az;if(hypot(n[0].x-ax,n[0].z-az)>4)for(const p of n){p.x=ax;p.z=az}n.forEach((p,i)=>{// Síla větru roste od uzlu ke špičce. Posun se řídí časem snímku.
   const vitr=.78+.22*sin(c0*1.8+h.x*.24+h.z*.15);
   const w=(sin(c0*9-i*.9)*vitr+.26*sin(c0*4.7-i*.56))*(.34+.16*i)*min(.05,dt)*(C.klidE?.68:1);p.y-=.55*dt*(i+1);p.x+=w*cos(h.a);p.z-=w*sin(h.a);const dx=p.x-px,dy=p.y-py,dz=p.z-pz,l=hypot(dx,dy,dz)||.01,f=.17/l;if(l>.17){p.x=px+dx*f;p.y=py+dy*f;p.z=pz+dz*f}p.y=max(.12+(h.y||0),p.y);F.stuha.usek(px,py,pz,p.x,p.y,p.z,.085-i*.006);px=p.x;py=p.y;pz=p.z})}
  if(se<1.4&&!h.kop)X.sek.dej(h.x+sin(h.ska)*.1,F1?.95:1.25,h.z+cos(h.ska)*.1,dl,1,dl*q,0,h.ska-PI/2,0,h.krit>0?'#a8dcf0':'#e8e2d6',min(1.7,se*1.25));
  if(h.kru>0)for(let i=0;i<4;i++){const b=c0*9+i*1.57;spr.dej(h.x+cos(b)*.8,1+sin(b*2)*.4,h.z+sin(b)*.8,.25,b,9,'#ffd24a',1,1)}
  // úskok: vířící prach a světlé proužky za hrdinou
  if(h.sk>0&&!C.sim&&!C.klidE&&!C.klid){const v=hypot(h.vx,h.vz)||1,ux=h.vx/v,uz=h.vz/v;const premet=!(h.zen>0),oblouk=sin(PI*min(1,h.sk/.21));for(let i=ef.N(dt*(premet?42*oblouk:70));i--;){const b=(R()-.5)*1.1;ef.p(D.duch,h.x-uz*b*.6,premet?.18+oblouk*(.28+R()*.68):.3+R()*1.5,h.z+ux*b*.6,-ux*2.4,.1,-uz*2.4,.28+R()*.2,.07,.05,'#bfe4ff',F1?.25:.6,0,1,0,0,.3)}if(R()<dt*(premet?30*(1-oblouk):26))ef.p(D.kour,h.x,.2,h.z,-ux*1.5+(R()-.5),.4,-uz*1.5+(R()-.5),.5+R()*.4,.2,.8,'#9a8f80',.26,0,2.4,.1,0,0,2)}
  // zásobník, přebíjení, úskoky, lopata a žár v kruhu kolem hrdiny
  // u hrdiny jen to, co je právě potřeba: dochází zásobník nebo se přebíjí, ubývá výdrž. Plné nabití sekundárního útoku prozradí světlo u zbraně.
  if(G.stav=='hra'&&!F1&&(!dv||G.boj)){const me=w.s.mel,ry=h.ryt||0,nm=me?10:w.s.nab,k=min(nm,14),sir=min(.2,2.4/k),/* nablízko: místo nábojů série, plná znamená silný závěr */pl=me?ry/10:w.pre>0?1-w.pre/w.s.pre:w.nab/nm,uk=G.boj&&(me?ry>=4:w.pre>0||w.nab<=max(1,nm*.3)),OKP=w.pre>0?C.po.okno(w):[2,2];HU.m+=((uk?1:0)-HU.m)*min(1,dt*9);if(HU.m>.04)for(let i=0;i<k;i++){const b=(i-(k-1)/2)*sir+PI,on=i<Math.ceil(pl*k-.001),/* okno dokonalého přebití */ok=w.pre>0&&!w.pkT&&w.s.pre>=.3&&(i+.5)/k>=OKP[0]&&(i+.5)/k<=OKP[1]+.02;X.pip.dej(h.x+sin(b)*1.12,.05,h.z-cos(b)*1.12+.05,sir*.6,1,ok?.3:.15,0,-b,0,ok?w.s.bar:on?(!me&&w.pre>0||me&&ry>=10?'#fff':w.s.bar):w.dok&&!(w.pre>0)?'#3a3448':'#0a0614',(ok?1:on?.85:.4)*HU.m)}
   if(G.boj){const v=(h.vyd??1)/C.vy.plna();HU.v+=((v<.55||h.zad?1:0)-HU.v)*min(1,dt*9);if(HU.v>.04)for(let i=0;i<12;i++){const b=(i-5.5)*.11,on=i/12<v;X.pip.dej(h.x+sin(b+PI)*1.4,.05,h.z+cos(b)*1.4+.05,.14,1,.09,0,-b,0,on?h.zad?'#8d99a6':'#a8d8f4':'#0a0614',(on?.8:.4)*HU.v)}
    if(w.zar>=C.zarC())if(w.s.mel){/* nabitá čepel se jen občas zaleskne */if(R()<dt*6)C.nabO.lesk(h,w,2)}else if(!F1&&C.usti){/* plné nabití: z ústí se plazí tenký kouř v barvě zbraně a odletují jiskry, hrdinu ani nepřátele nezakryje */const u=C.usti,k=sin(c0*2.3)*.1,g=sin(c0*3.1+1)*.13;ef.os.dej(O.dym,u.x,u.y,u.z,.035,u.x+k,u.y+.42,u.z-.05,.08,w.s.bar,1,.75,.3,.5);ef.os.dej(O.dym,u.x+k,u.y+.42,u.z-.05,.08,u.x+k+g,u.y+.95,u.z-.1,.12,w.s.bar,1,.5,.3,0);if(R()<dt*9)ef.p(D.uhlik,u.x,u.y,u.z,(R()-.5)*.8,.8+R(),(R()-.5)*.8,.5+R()*.3,.04,.012,w.s.bar,1,-.2,.8,.3);sv.dej(u.x,u.z,1.5,w.s.bar,.3)}}}}
 C.nabO.kresli(dt,sv);C.hao.kresli(dt,c0,F1,!(h.inv>0&&(c0*22|0)%2&&h.sk<=0&&h.inv<1.2)&&G.stav!='smrt'&&!(dv&&DV.skryt));
 // společníci a trvalé účinky
 {const n=G.up.strazna||0;for(let i=0;i<n;i++){const a=(h.str||0)+i*6.283/n,x=h.x+sin(a)*1.7,z=h.z+cos(a)*1.7;P.lebka.telo.dej(x,1.15,z,.8,0,a+PI/2,0);sv.dej(x,z,2.5,'#ffb04a',.5)}if(G.up.bludicka){const x=h.x+cos(c0*1.7)*1.3,z=h.z+sin(c0*2.3)*1.1;spr.dej(x,2.1+sin(c0*4)*.15,z,.42,0,2,'#6fe0ff',1,1,.8);zare.dej(x,2.1,z,1,0,14,'#6fe0ff',.6,1);sv.dej(x,z,5,'#6fe0ff',.7);X.kruh.dej(h.x,.03,h.z,4.4,1,4.4,0,0,0,'#6fe0ff',.12)}
  const k=h.klec;if(k)for(let i=0;i<k.n;i++){const a=k.a+i/k.n*6.283,x=h.x+sin(a)*2.6,z=h.z+cos(a)*2.6,b=a-.42;P.hrob.zebro.dej(x,1.1,z,1.7,PI/2,a*3,0);ef.os.dej(O.dym,h.x+sin(b)*2.6,1.1,h.z+cos(b)*2.6,.02,x,1.1,z,.11,'#efe4cc',1,0,.3,.6);if(i%2)sv.dej(x,z,1.8,k.s.bar,.3)}
  // střílna: zbraň na třech žebrech
  for(const v of G.vez||[]){v.zp=(v.zp||0)*exp(-dt*14);const y=1.3,u=min(1,v.t*4);for(let i=0;i<3;i++)P.hrob.zebro.dej(v.x+sin(v.a+i*2.09)*.45,.62*u,v.z+cos(v.a+i*2.09)*.45,2.1,.5,v.a+i*2.09,0);P.hrob.samo.dej(v.x-sin(v.a)*v.zp*.2,y*u,v.z-cos(v.a)*v.zp*.2,2.1,-PI/2,v.a,0);P.hrob.samo.it?.setXYZW(P.hrob.samo.i-1,.55,1,.85,.3);sv.dej(v.x,v.z,3.4,v.s.bar,.5);}
  const c=G.klon;if(c){const q=(d,m)=>P.hrob[d]&&P.hrob[d].m4(m,...(c.ba||[.7,.25,.4,.5]));c.an=c.an||an({});c.zp=h.zp;c.hp=1;c.mhp=1;c.sek=9;hrdina(C,c,c.an,{w:c.w,klon:1,sk:false,se:9},dt,q);sv.dej(c.x,c.z,4,c.ba?'#efdcae':'#c05a80',.6)}C.syO.kresli(dt,t,c0,F1,na);
  const q=G.vir;if(q){/* vír harpuny: tři ramena stržené vody a vzduchu, obraz se do středu ohýbá, žádné svítivé kruhy */const u=min(1,(1.1-q.t)*5),k=F1?.6:1;for(let j=0;j<3;j++){let x=null,z,w;for(let i=0;i<8;i++){const g=i/7,r=(3.6*(1-g)+.25)*u,a=t*9+j*2.094+g*3.4,X2=q.x+sin(a)*r,Z2=q.z+cos(a)*r,y=.25+g*1.5,w2=(.1+.26*sin(g*PI))*k;if(x!=null)ef.os.dej(O.dym,x,y-.2,z,w,X2,y,Z2,w2,j?'#a9c3d2':'#dfeaf0',1,.55*min(1,(i-1)/3),j*.3,.55*min(1,i/3));x=X2;z=Z2;w=w2}}ef.ch.dej(1,q.x,.8,q.z,3.4*u,-1.3,0,.8);sv.dej(q.x,q.z,4,q.c||'#3fa0ff',.35)}}
 // nebezpečná místa na zemi
 for(const o of G.site){const a=min(1,o.t);for(const[u,v,r]of[[1,1,0],[1,-1,PI/2],[-1,-1,PI],[-1,1,-PI/2]])S.ob_.dej(o.x+u*o.r/2,.018,o.z+v*o.r/2,o.r/2,r,7,'#ffffff',a*.95,1)}
 for(const p of G.pruhy){const sx=sin(p.a),sz=cos(p.a),X0=p.x+sx*p.l/2,Z0=p.z+sz*p.l/2,c=p.zl?'#ffb222':'#ff3a2a';if(!p.ho){const u=max(0,min(1,1-(p.t)/max(.01,p.m-(p.nab||0))));if(p.t>p.m-(p.nab||0)+.001&&p.nab)continue;X.plat.dej(X0,.042,Z0,p.w,1,p.l,0,p.a,0,p.t<.2?(p.zl?'#ffba2c':'#ff4c2e'):c,p.t<.2?1:.34+.46*u)}else if(p.z2>0){/* úder pruhu: úzký (jehla, drát) je tenká stopa těsně nad zemí, široký vyrve dlažbu, žádný svítící trám */const u=p.z2/.2;X.plat.dej(X0,.042,Z0,p.w,1,p.l,0,p.a,0,c,.95*u);if(p.w<1.05)X.pab.dej(X0,.28,Z0,.09*u,.05,p.l,0,p.a,0,p.zl?'#fff0c0':'#ffd8c8',.9*u);else{const v=min(1,(1-u)*4)*min(1,u*2.4),n=max(1,round(p.w/1.05));for(let i=.5;i<p.l;i+=.95)for(let k=0;k<n;k++){const f0=sin(i*12.9+k*78.2+p.x*3.1+p.z)*43758.5,f=f0-floor(f0),b=((k+.5+(f-.5)*.5)/n-.5)*p.w,x=p.x+sx*i+sz*b,z=p.z+sz*i-sx*b;if(!S.pev(x,z))S.d.vlnaK.dej(x,-.42+v*(.45+.45*f),z,.44+.3*f,(f-.5)*.9*v,p.a+f*2,(f-.5)*1.1*v)}if(!p.ef){p.ef=1;for(let i=.6;i<p.l;i+=1.3)ef.p(D.kour,p.x+sx*i+(R()-.5)*p.w,.2,p.z+sz*i+(R()-.5)*p.w,(R()-.5)*1.5,.9+R(),(R()-.5)*1.5,.55+R()*.4,.35,1.3,'#9a8a7a',.3,0,2,.2,0,0,R()-.5)}}for(let i=1;i<p.l;i+=2.5)sv.dej(p.x+sx*i,p.z+sz*i,3.2,c,.45*u)}}
 if(!dv)FO.cary(t),FO.stin(dt),FO.hrob(t,na),FO.ctverec();if(G.rez=='kobka')FO.snura(na);
 /* proud plamenů: oheň letí po celé délce, zem pod ním je rudá; žádný svítící trám */for(const p of G.pap){const sx=sin(p.a),sz=cos(p.a),l=p.l||6,X0=p.x+sx*l/2,Z0=p.z+sz*l/2;X.plat.dej(X0,.045,Z0,p.sir*(p.nab>0?.8:1.15),1,l,0,p.a,0,'#ff3a2a',p.nab>0?.4:.7);if(p.nab>0)continue;const w=p.sir;for(let i=.3;i<l;i+=.45){const x=p.x+sx*i,z=p.z+sz*i;if(R()<dt*30)ef.p(D.ohen,x+(R()-.5)*w*.5,.85+R()*.5,z+(R()-.5)*w*.5,sx*8,.5+R()*.8,sz*8,.2+R()*.16,w*.62,w*(1.15+R()*.7),R()<.3?'#ffc070':'#ff8a3a',.75,0,1.5,0,0,0,(R()-.5)*3)}for(let i=1;i<l;i+=2)sv.dej(p.x+sx*i,p.z+sz*i,3.2,'#ff7a3a',.42);if(R()<dt*26)ef.p(D.ohen,p.x+sx*l,1,p.z+sz*l,-sx*2,1.5+R(),-sz*2,.3,w*.5,w*1.3,'#ff9a4a',.8,0,2)}
 for(const o of G.zle)if(na(o.x,o.z)){S.plam(zare,o.x,.35,o.z,.62*min(1,o.t*2),o.x*7,'#ff3a1a');if((o.x*9|0)%2)sv.dej(o.x,o.z,3,'#ff4a1a',.4*min(1,o.t))}
 if(F1&&!uvod){oc.kamera(G,dt,S);oc.konec()}if(obr)pecet(G,t,X,sv);svicen(C,t,X,zare,sv);kresliTela(C,dt,na);C.fy.kresli(dt,na);if(!dv){for(const e of G.foes)nepritel(e,G,t,dt);PO.kresli(dt,t);AO.kresli(dt,t,na);if(G.spi?.length)for(const e of G.spi)if(na(e.x,e.z,2)&&S.vis?.[S.i(e.x/2|0,e.z/2|0)]>.5)nepritel(e,G,t,dt)}hus+=(max(.3,1/(1+max(0,G.moje.length+G.fx.length*.5-9)/14))-hus)*min(1,dt*8);SL.zacni(hus,dt);for(const b of G.moje)if(na(b.x,b.z))SL.strela(b,t);SL.konec(dt);C.ruk.kresli(dt,na);C.zj.kresli(X,F,P,sv,zare,na,t);
 for(const v of G.vlny)if(v.vzd){if(v.r>0)PO.uder(v)}else if(v.r>0){/* dlažba se zvedne, kudy vlna prochází, a zase si sedne: kameny mají stálá místa na soustředných řadách */for(let j=max(1,floor((v.r-1.5)/.62)+1);j*.62<v.r+.25;j++){const q=j*.62,u=v.r-q,w=u<0?1+u*4:max(0,1-u/1.5),n=max(7,j*3);for(let i=0;i<n;i++){const k=sin(i*12.9+j*78.2)*43758.5,f=k-floor(k),b=(i+f*.7)/n*6.283+j,x=v.x+sin(b)*(q+f*.3),z=v.z+cos(b)*(q+f*.3);if(S.pev(x,z)||v.mez!=null&&abs(((b-v.mez+PI*9)%(PI*2))-PI)<v.ms)continue;S.d.vlnaK.dej(x,-.42+w*w*(.5+.35*f),z,.42+.3*f,-.5*w+f*.3,b+f-.5,(f-.5)*.9*w)}}const m=max(18,min(64,v.r*7|0));for(let i=0;i<m;i++){const b=i/m*6.283,x=v.x+sin(b)*v.r,z=v.z+cos(b)*v.r;if(S.pev(x,z)||v.mez!=null&&abs(((b-v.mez+PI*3)%(PI*2))-PI)<v.ms)continue;X.celo.dej(x-sin(b)*.62,.05,z-cos(b)*.62,v.r*6.283/m*1.03,1,1.5,0,b,0,'#ff4020',.95);if(R()<dt*9){ef.p(D.kour,x,.15,z,sin(b)*2.4,.5+R()*.5,cos(b)*2.4,.5+R()*.35,.3,1.1,'#9a8a7a',.26,0,2.2,.2,0,0,R()-.5);ef.p(D.ulomek,x,.1,z,sin(b)*2,2.4+R()*2,cos(b)*2,.5+R()*.3,.05,.05,'#6a5c50',1,9)}if(i%5==0)sv.dej(x,z,2.4,'#ff6a2a',.35)}if(v.mez!=null)for(const s of[-1,1]){const b=v.mez+s*v.ms;spr.dej(v.x+sin(b)*v.r,.6,v.z+cos(b)*v.r,.5,c0*5,9,'#fff0c0',1,1)}}
 for(const o of G.ohne)if(na(o.x,o.z)){
  if(o.svice&&G.ohne.length>18){/* ohnivý kruh přes půl síně: nízké průhledné plamínky, postavy a předzvěsti zůstanou vidět */const q=min(1,o.t*3);if((o.x*13.7+o.z*7.1|0)%5<3)X.plamen.dej(o.x,.3*q,o.z,.5*q,.85*q,1,F1?0:-.73,F1?C.yaw:0,.19*sin(t*11+o.z),'#ff8a3a',.55)}else{
  if(o.svice){const q=min(1,o.t*3)*(.87+.25*sin(14*t+o.x*4));X.plamen.dej(o.x,.56*q,o.z,.88*q,1.56*q,1,F1?0:-.73,F1?C.yaw:0,.19*sin(t*11+o.z),'#ff8a3a',.9)}
 const v=min(1,o.t*3);S.plam(zare,o.x+sin(o.z*9)*.2,.05,o.z,.72*v,o.x*5);S.plam(zare,o.x+sin(o.x*7)*.34,.02,o.z+cos(o.x*7)*.24,.46*v,o.z*7,'#ff7a1e')}if((o.x*7|0)%2)sv.dej(o.x,o.z,3.2,'#ff8020',(o.svice?G.ohne.length>18?.1:.24:.45)*min(1,o.t))}
 const mk=min(1,2/max(1,G.mraky.length));for(const m of G.mraky)if(na(m.x,m.z)){const q=min(1,m.t*2,(m.m-m.t)*6);ef.zem.dej(Z.jed,m.x,m.z,m.r*1.12,0,'#8fae3a',(.3+.5*mk)*q,m.x*3+m.z);sv.dej(m.x,m.z,m.r*1.6,'#8fbf6a',.3*q*mk);if(q>.4)ef.vypar(m.x,m.z,m.r,dt)}
 for(const l of G.lah){const q=l.r,p=1-l.t/l.m;if(!l.ob){const kn=l.t<.2;if(l.typ=='dlan')X.disk.dej(l.x,.03,l.z,q*1.1,1,q*1.1,0,0,0,'#0a0810',.55*p);if(l.typ=='bodn')sv.dej(l.x,l.z,3,'#dfe8f4',.55*p);if(l.typ=='znacka'){X.kruh.dej(l.x,.05,l.z,q,1,q,0,0,0,'#cfe6ff',.9);continue}X.disk.dej(l.x,.04,l.z,q*p,1,q*p,0,0,0,kn?'#ff4c2e':'#ff3a2a',kn?.8:.42);X.kruh.dej(l.x,.05,l.z,q,1,q,0,0,0,kn?'#ff4c2e':'#ff3a2a',.7);if(l.x0!=null){const x=l.x0+(l.x-l.x0)*p,z=l.z0+(l.z-l.z0)*p,y=.8+sin(p*PI)*4;if(l.typ=='jed')F.bana.dej(x,y,z,1.5,t*14,0,t*9);else if(l.typ=='pliv')C.kul.M.plivanec.dej(x,y,z,.6,t*9,0,0);else if(l.typ=='uhli'){F.kul.dej(x,y,z,.3,t*9,l.x,0);if(R()<.4)ef.p(D.uhlik,x,y,z,0,0,0,.5,.06,.02,'#ffb050',1,4)}else if(l.typ=='kvet')spr.dej(x,y,z,.42,t*7,11,'#e8c8f0',1,.5);else spr.dej(x,y,z,.6,t*9,11,'#d8d8d4',1,.5);sv.dej(x,z,3,l.typ=='jed'?'#a8ff2e':l.typ=='pliv'?'#c84a68':l.typ=='uhli'?'#ff9a4a':'#cfe0ff',.28)}}
  else if(l.typ=='kolik')F.sip.dej(l.x,.75,l.z,2.1,PI/2,0,0);else if(l.typ=='kvet'){const k=min(1,(l.m-l.t)*9)*min(1,l.t*5);for(let i=0;i<7;i++){const b=i*.9+l.x,w=i?.75:0;X.jisk.usek(l.x+cos(b)*w,0,l.z+sin(b)*w,l.x+cos(b)*w*1.2,1.1*k,l.z+sin(b)*w*1.2,.05,i%2?'#6a4a7a':'#b890c8',1)}}
  else if(l.typ=='sipy'){const u=min(1,l.t*5),r=(l.m-l.t)*9;for(let i=0;i<5;i++){const b=i*1.257+l.x*3,w=i?.62:0;F.sip.dej(l.x+cos(b)*w,.55+max(0,2.4-r*3)-(1-u)*.7,l.z+sin(b)*w,1.1,PI/2-.18+.12*sin(b*3),b,0)}}
  else if(l.typ=='led')F.kra.dej(l.x,min(0,-1+(l.m-l.t)*14),l.z,1.7,0,l.x,0);else if(l.typ=='trh'){zemE.dej(l.x,.03,l.z,1.5,l.x*3,7,'#ff8a2a',l.t/l.m,1);C.ohen(l.x,1.05*(l.t/l.m),l.z,1.25*(l.t/l.m),sin(c0*13+l.x)*.12,c0*14+l.x|0,'#ff7a1a',1);C.ohen(l.x+.2,.6*(l.t/l.m),l.z+.15,.7*(l.t/l.m),sin(c0*11+l.z)*.2,c0*12+l.z|0,'#ff5a14',.8);sv.dej(l.x,l.z,2.6,'#ff7a2a',.5*l.t/l.m)}else if(l.typ=='jed'){{const kk=min(1,l.t*3);X.louze.dej(l.x,.04,l.z,q,1,q,0,l.x*3,0,'#6f8f2a',.85*kk);X.kruh.dej(l.x,.05,l.z,q,1,q,0,0,0,'#d8321e',.7*kk);sv.dej(l.x,l.z,q*2,'#8ab83a',.28*kk)}}else if(l.typ=='ruce'){const q=sin(min(1,(l.m-l.t)*9)*PI/2)*(l.t>.15?1:l.t/.15);for(let i=0;i<3;i++)S.d.pracka.dej(l.x+cos(i*2.1)*.5,-.9+q,l.z+sin(i*2.1)*.5,1.25,sin(c0*20+i)*.2,i*2.1,0)}else if(l.typ=='kous'){const u=1-l.t/l.m;P.plivac.hlava.dej(l.x,u*.5-.45,l.z,1.7,0,c0*3,0);for(let i=0;i<5;i++)P.plivac.lal.m4(kost(kost(null,l.x,u*.5-.45+.55,l.z,0,c0*3+i*1.2566,0,1.7),0,0,.17,.5-.9*u,0,0))}}
 C.kul.kresli(sv,spr,na);
 for(const s of G.stiny){X.duch.dej(s.x,1.2,s.z,1,1,1,0,0,0,(c0*20|0)%2?'#0a0614':'#ff2a3a',.8);sv.dej(s.x,s.z,4,'#ff2a3a',.7)}
 for(const k of G.kosti)if(na(k.x,k.z)){kreslKost(k);if(k.t<.9&&R()<dt*3.5)ef.p(D.uhlik,k.x,k.y+.05,k.z,0,.8+R(),0,.7+R()*.7,.05,.02,'#a8e4ff',1,-.2,.8,.5)}
 let blN=0;for(const f of G.fx)if(f.k=='blesk')blN++;for(const f of G.fx){const p=1-f.t/f.m;if(f.k=='trist'){
  for(let i=0;i<f.n;i++){
   const a=f.a+sin(i*7.4+f.x)*.92,r=.42+.17*(i%6),dx=sin(a)*r,dz=cos(a)*r,v=.32+.27*(i%5),y=f.y+p*(v-3*p);
   if(y<.03)continue;
   const q=p+.045+.01*(i%3),b=f.kost&&i%3!=1;
   X.jisk.usek(f.x+p*dx,y,f.z+p*dz,f.x+q*dx,Math.max(.02,f.y+q*(v-3*q)),f.z+q*dz,b?.035:.024,b?'#d1b998':'#4c0a10',1-p*p)
  }
 }else if(f.k=='zareni'){X.plamen.dej(f.x,1.28+p*.67,f.z,.9,1.5,1,F1?0:-.6,F1?C.yaw:0,.23*sin(t*15),'#ff641c',1-p)}else if(f.k=='cocka'){/* dokonalý úskok: obraz se na čele vlny ohne a zvedne se prach, žádný kruh na zemi */const q=max(.3,f.r1*(1-(1-p)**2));ef.ch.dej(1,f.x,.4,f.z,q/.72,.5*(1-p)**1.3,0,.9);if(!f.ef){f.ef=1;for(let i=ef.N(14);i--;){const a=i*.45+R(),v=f.r1*(1.1+R()*.9);ef.p(D.kour,f.x+sin(a)*.5,.14,f.z+cos(a)*.5,sin(a)*v,.3+R()*.5,cos(a)*v,.35+R()*.35,.1,.5,'#a59b8a',.24,0,3.2,.12,0,0,(R()-.5)*2)}}}else if(f.k=='kruh'){const q=f.r0+(f.r1-f.r0)*(1-(1-p)**2);if(f.c=='#ff3a2a'||f.c=='#ffb222'&&f.r1>3){ef.zem.dej(Z.vlna,f.x,f.z,f.r1*1.14,p,f.c,.85,f.x*3+f.r1);sv.dej(f.x,f.z,q*1.2,f.c,.3*(1-p))}else if(!f.ef)ef.vlnaV(f.x,f.z,max(f.r0,f.r1)*1.05,f.m,f.c,.9*hus);
 if(f.k=='obrPrichod'||f.k=='obrZmena'||f.k=='obrKonec'){
  if(na(f.x,f.z,5))ef.obrad(f,p,sv);
  continue
 }
 if(!f.ef){f.ef=1;if(f.r1>5)ef.vlnaPrach(f.x,f.z,f.r1,f.m,f.c)}}
  else if(f.k=='hvez'){if(!f.ef){f.ef=1;const r=f.r*(F1?.45:1),a=(f.a||0)*6.3;ef.os.pust(O.zasah,f.x,f.y+(F1?0:.25),f.z,r,f.x+sin(a),f.y+(F1?0:.25),f.z+cos(a),1,f.c,max(.07,f.m),{k:8})}}else if(f.k=='vys'&&f.id)vyboj(C,f,p,X,zare,sv);else if(f.k=='vys'){if(!f.ef){f.ef=1;const r=f.r*(F1?.4:1);ef.os.pust(O.zasah,f.x,f.y,f.z,r*.95,f.x+1,f.y,f.z,1,f.c,.08,{k:9})}sv.dej(f.x,f.z,f.r*4.5,f.c,.5*(1-p))}
  else if(f.k=='otr'){spr.dej(h.x+sin(f.a)*.75,1.2,h.z+cos(f.a)*.75,.75*(1-p*.4),atan2(-cos(f.a)*.79,sin(f.a)),12,'#fff0c0',1-p,1,.8)}else if(f.k=='duse'){if(!f.ef){f.ef=1;ef.duse(f.x,.7,f.z,f.s)}sv.dej(f.x,f.z,2.6,'#7fc8ff',.16*(1-p))}
  else if(f.k=='sek_'){
   // Stopa roste od začátku výpadu, při dalším seku už dohasíná.
   const vek=p*f.m,b=min(1,vek/.17),konec=.08+.92*b*(1.35-.35*b);
   const y=f.y+(F1?0:.2),w=f.w*(F1?.24:.5),jas=(1-p*p)*((C.klid||C.klidE) ? .4 : .85);
   ef.os.dej(O.rez,f.x,y-.12,f.z,w*.42,f.x+(f.x2-f.x)*konec,y+.14*b,f.z+(f.z2-f.z)*konec,w,f.c,jas,p);
  }
  else if(f.k=='vystr'){const u=odUsti(f);if(!f.ef){f.ef=1;if(!f.odj)C.ruk.usti(f.w,u,f.a)}const y2=F1?1.3:1.6;ef.os.dej(O.stopa,u.x+(f.x2-u.x)*p*.8,u.y+(y2-u.y)*p*.8,u.z+(f.z2-u.z)*p*.8,F1?.03:.07,f.x2,y2,f.z2,F1?.03:.07,f.c,1,0,.3)}
  else if(f.k=='paprsek'){const u=odUsti(f),fy=F1?1.3:1.5,a=atan2(f.x2-f.x,f.z2-f.z);if(f.sv){/* světlo lucerny: měkký kužel, nic ostrého */const l=hypot(f.x2-u.x,f.z2-u.z),n=Math.ceil(l/1.6);ef.os.dej(O.svetlo,u.x,u.y,u.z,.06*(F1?.4:1),f.x2,1.1,f.z2,f.w*(F1?1.2:2.1),f.c,(F1?.39:.49)*(1-p*p),C.klidE||C.klid?1:0,.3,f.h||0);for(let i=1;i<=n;i++)sv.dej(u.x+(f.x2-u.x)*i/n,u.z+(f.z2-u.z)*i/n,1+1.1*i/n,f.c,(.23+.36*i/n)*(1-p*p))}else{/* široký průstřel je úzké žhavé jádro a kolem něj stržený vzduch, ne barevná deska */const vel=f.w>.5,w=vel?.09+.05*f.w:f.w*.7,k=F1?.35:1;ef.os.dej(O.paprsek,u.x,u.y,u.z,w*k,f.x2+sin(a)*.2,fy,f.z2+cos(a)*.2,w*1.5*k,f.c,1,min(1,vel?p*2:p),(f.x*.37+f.z*.11)%1);if(vel&&!f.ef){f.ef=1;const dx=f.x2-u.x,dz=f.z2-u.z,l=hypot(dx,dz),n=Math.ceil(l/2.2),yl=v=>u.y+(fy-u.y)*v;for(let i=0;i<n;i++){const g=i/n,h=min(1,g+1.9/n);ef.os.pust(O.vzduch,u.x+dx*g,yl(g),u.z+dz*g,f.w*.5*k,u.x+dx*h,yl(h),u.z+dz*h,f.w*.62*k,'#eef4f6',.22,{v:.9,zp:i*.004});ef.os.pust(O.dym,u.x+dx*g,yl(g),u.z+dz*g,.1*k,u.x+dx*(i+1)/n,yl((i+1)/n),u.z+dz*(i+1)/n,.1*k,'#d6e2ea',.55,{a:.7});ef.ohyb(u.x+dx*g,fy,u.z+dz*g,f.w*1.1*k,.8,.16)}}}}
  else if(f.k=='hrom'){const s=(f.s0??(f.s0=R()*90))+floor((f.m-f.t)*26)*1.7,a=(1-p)*(.75+.25*sin(p*60)),c=f.c||'#8fc4ff';ef.bl.dej(f.x+sin(f.s0)*2.4,12,f.z-1.5,f.x,.05,f.z,1.9,c,a,s);if(p<.5)ef.bl.dej(f.x+cos(f.s0)*3,11,f.z-1,f.x,.05,f.z,1.5,c,a*.55,s+31);if(!f.ef){f.ef=1;ef.hrom(f.x,f.z,c)}sv.dej(f.x,f.z,5.5,c,1.5*(1-p)/max(1,G.fx.reduce((n,q)=>n+(q.k=='hrom'),0)*.7))}
  else if(f.k=='retez'){const l=f.l*(p<.4?p/.4:1-(p-.4)/.6);for(let i=0;i<l;i+=.55)S.d.retez.dej(f.x+sin(f.a)*i,1.1,f.z+cos(f.a)*i,.5,PI/2,f.a,0);X.hvez.dej(f.x+sin(f.a)*l,1.1,f.z+cos(f.a)*l,.7,1,.7,0,t*9,0,'#ff3a2a',1)}
  else if(f.k=='prizr'){if(!f.ef){f.ef=1;for(let i=0;i<4;i++)ef.p(D.kour,f.x,.3+i*.42,f.z,0,.35,0,.34,.2,.5,'#8fa8e8',.42,0,1,.1,0,0,1)}}
  else if(f.k=='duch'){if(!f.ef){f.ef=1;ef.p(D.kour,f.x,.2,f.z,0,.5,0,f.m*1.4,.22,.75,'#8a8074',.26,0,1,.1,0,0,1)}}
  else if(f.k=='lesk'){const e=f.e;if(!e.dead){sv.dej(e.x,e.z,3,f.c,.45*(1-p))}}
  else if(f.k=='blesk'&&NIT[f.c]){/* pouto mezi nepřáteli (posílení, buzení, štít): letící cáry, žádný svítící trám; zlatá patří odrazitelným útokům */const c=NIT[f.c],s=f.s0??(f.s0=R()),dx=f.x2-f.x,dz=f.z2-f.z,q=min(1,p*1.5+.25);for(let i=0;i<2;i++){const o=(i-.5)*.5*sin(q*PI),l=hypot(dx,dz)||1,a=max(0,q-.5-i*.1);ef.os.dej(O.duse,f.x+dx*a-dz/l*o,1.1,f.z+dz*a+dx/l*o,.03,f.x+dx*q,1.2+.3*i,f.z+dz*q,.2,c,.8*(1-p*p),0,(s+i*.37)%1)}sv.dej(f.x+dx*q,f.z+dz*q,2,c,.25*(1-p))}
  else if(f.k=='blesk'){const s=(f.s0??(f.s0=R()*90))+floor((f.m-f.t)*30)*1.7,c=f.c||'#8fc4ff',l=hypot(f.x2-f.x,f.z2-f.z),u=odUsti(f);ef.bl.dej(u.x,u.y,u.z,f.x2,F1?1.2:1.4,f.z2,min(1.5,.45+l*.09)*(F1?.6:1)*(blN>4?.5:1),c,(1-p*p)*(blN>4?.6:1.1),s);if(!f.ef){f.ef=1;ef.jiskry(f.x2,1.2,f.z2,7,c,9)}for(let i=0;i<l;i+=2)sv.dej(f.x+(f.x2-f.x)*i/l,f.z+(f.z2-f.z)*i/l,2.6,c,.26*(1-p)*min(1,4/blN))}}
 // předměty
 for(const s of cen.values())s.visible=false;for(const f of G.fx)if(f.k=='cislo'&&!F1){const q=cenovka('−'+f.n),p=1-f.t/f.m;q.position.set(f.x,vyska(f.z)+2.4+p*1.2,f.z);q.visible=true}
 for(const v of G.veci){if(!na(v.x,v.z)||v.t<3&&(c0*8|0)%2)continue;const y=v.y+sin(c0*3+v.f)*.12,c=MOC[v.k][1];if(v.k=='srdce')S.d.srdce.dej(v.x,y+.35,v.z,1.15,0,sin(c0*2)*.6,0);else{S.d.relikv.dej(v.x,y+.5,v.z,1.15,0,c0*2.4,0);K2.set(c);S.d.relikv.it.setXYZW(S.d.relikv.i-1,K2.r,K2.g,K2.b,.75);sv.dej(v.x,v.z,2.6,c,.5+.5*max(0,1-D2(v,h)/4))}zare.dej(v.x,y+.5,v.z,1.6,0,14,c,.5,1);sv.dej(v.x,v.z,4.4,c,.8)}
 // místa zájmu: kruh, ve kterém se stojí, a ukazatel průběhu
 C.duc.kresli(P,sv,X,c0);C.uk.kresli(X,sv,zare,S,c0,na,ukaz);C.Q.kresliZ(X,c0,na);
 if(G.rez=='kobka')C.zv.kresli(X,sv,na,c0),C.ve.kresli(sv,X,zare,c0,na),C.stt.kresli(X,sv,na,c0,zare);
 for(const b of G.body){if(b.m&&!b.m.vid)continue;const M=MISTA[b.typ],c=b.c||(b.typ=='odmena'?ODM[b.odm][3]:M[3]);if(b.typ=='deko'){if(na(b.x,b.z,4))C.zv.kresliB(b,sv,zare,X,c0);continue}if(F1&&na(b.x,b.z,6)){const d=D2(b,h);X.papr.dej(b.x,0,b.z,1.1+d*.02,22,1,0,atan2(h.x-b.x,h.z-b.z),0,c,.4)}if(!na(b.x,b.z,4)){if(G.rez=='kobka'){if(b.m==G.m&&!G.boj&&!S.plan)ukaz(b.x,b.z,c,.6)}else if(G.boj&&b.typ!='studna'||h.hp<h.mhp*.5&&b.typ=='studna')ukaz(b.x,b.z,c,.5);continue}const q=M[2];{/* věc svítí sama, blízko hrdiny se rozzáří */const bl=max(0,1-D2(b,h)/5);sv.dej(b.x,b.z,q*2.2,c,(b.uv?.6:.2)+.35*bl)};if(b.p>0){X.disk.dej(b.x,.03,b.z,q*min(1,b.p),1,q*min(1,b.p),0,0,0,c,.34)}sv.dej(b.x,b.z,q*2.2,c,.7+(b.uv?.5:0));
  if(b.typ=='truhla'){S.d.rakev.dej(b.x,0,b.z,1.05,0,b.uv?sin(c0*24)*.06:0,0);S.d.rakev.it.setXYZW(S.d.rakev.i-1,1,.75,.2,.22);zare.dej(b.x,.8,b.z,1.5,0,14,c,.1+.1*max(0,1-D2(b,h)/5),1)}else if(b.typ=='odmena'){const y=1.25+.12*sin(c0*2.2+b.x);S.d.podst.dej(b.x,0,b.z,.8);if(b.odm=='klic')S.d.klic.dej(b.x,y+.3,b.z,1.5,0,c0*1.6,0);else if(b.odm=='mince')for(let i=0;i<5;i++)S.d.mince.dej(b.x+cos(i*1.26+c0)*.28,y+.1+(i%2)*.2,b.z+sin(i*1.26+c0)*.28,1.1,0,c0*2+i,0);else if(b.odm=='zivot')S.d.srdce.dej(b.x,y+.2,b.z,1.4,0,c0,0);else if(b.odm=='zbran'){P.hrob.puska.dej(b.x,y+.75,b.z,1.15,0,c0*1.1,2.2);P.hrob.revo.dej(b.x,y+.1,b.z,1.25,-PI/2,c0*1.1,0)}else if(b.odm=='duse'){P.lebka.telo.dej(b.x,y+.25,b.z,.72,0,c0*.9,0);S.plam(zare,b.x,y+.5,b.z,.5,2,'#7fc8ff')}else{S.d.relikv.dej(b.x,y+.2,b.z,1.35,0,c0*1.5,0);K2.set(c);S.d.relikv.it.setXYZW(S.d.relikv.i-1,K2.r,K2.g,K2.b,.6)}zare.dej(b.x,y+.2,b.z,1.9,0,14,c,.45,1);sv.dej(b.x,b.z,5,c,1)}
  else if(b.typ=='zvl')C.zv.kresliB(b,sv,zare,X,c0);else if(b.typ=='kram')S.d.kramar.dej(b.x,0,b.z,1.1,0,sin(c0*.4)*.12,0);else if(b.typ=='udalost'){for(let i=0;i<5;i++){const a=i*1.257+c0*.25;S.plam(zare,b.x+cos(a)*q,.35,b.z+sin(a)*q,.34,i*3,'#a88ae0')}}else if(b.typ=='sestup'){S.d.schody.dej(b.x,0,b.z,1.25);ef.ch.dej(0,b.x,1.2,b.z,1.6,.5,b.x);if(R()<dt*14)ef.p(D.duch,b.x+(R()-.5)*1.8,.2,b.z+(R()-.5)*1.6,0,1.4+R()*1.6,0,1.1+R()*.6,.07,.1,'#8fd0ff',.7,0,.3,.4,0,.35);for(let i=0;i<6;i++){const u=(i*.37+c0*.3)%1;spr.dej(b.x+sin(i*2.4)*.8,.2+u*2.2,b.z+cos(i*2.4)*.6,.16*(1-u),i,14,'#9fd8ff',.8*(1-u),1)}}
  else if(b.typ=='kruh'){S.ob_.dej(b.x,.018,b.z,q,c0*.3,OB.kruh,c,.95,.6);for(let i=0;i<6;i++){const a=i*1.047+c0*.3;S.plam(zare,b.x+cos(a)*q,.5,b.z+sin(a)*q,b.p*6>i?.7:.3,i*3,b.p*6>i?'#e07aff':'#7a3ac0')}}else if(b.typ=='hrobka'){for(const s of[-1,1])S.plam(zare,b.x+s*.9,1.5,b.z+.6,.4,s*5,'#ff8a1a')}else if(b.typ=='oltar')zare.dej(b.x,1.5,b.z,1.5,0,14,c,.45+.2*sin(c0*4),1)}
 for(const m of G.minc)if(na(m.x,m.z)){if(m.x_){S.d.zk.dej(m.x,m.y+.12,m.z,(m.x_>2?1.5:1.05)*(F1?.7:1),c0*2+m.x,c0*3+m.x*3,0);if((m.x*9|0)%4==0)sv.dej(m.x,m.z,1.5,'#7ac8a8',.3)}else{S.d.mince.dej(m.x,m.y,m.z,(m.n>2?1.55:1.2)*(F1?.62:1),0,c0*7+m.x*3,0);if((m.x*9|0)%4==0)sv.dej(m.x,m.z,1.7,'#ffb222',.35)}}
 const zj=C.zm?.cil&&!C.zm.cil.dead&&G.boj;
 const My=C.my;if(F1||dv&&!G.boj);else if(My.v&&!C.dotyk&&!C.pad){if(!zj)X.prsten.dej(My.wx,.1,My.wz,.42,1,.42,0,0,0,'#fff',.95);X.pip.dej(My.wx,.1,My.wz,.1,1,.1,0,0,0,zj?'#fff':'#ff3a2a',1)}else if(G.boj&&!zj)for(let i=0;i<4;i++)X.pip.dej(h.x+sin(h.a)*(2+i*.8),.06,h.z+cos(h.a)*(2+i*.8),.09,1,.26,0,h.a,0,'#fff',.5-.1*i);
 konecDavek(dt,h,F1);
 // kamera
 const zv=obr?1.77:G.zl>0?.9:G.boss?min(1.48,1.1+.095*max(0,G.boss.r-1.2)):1;G.zoom+=(zv-G.zoom)*(1-exp(-dt*(G.zl>0?14:4)));const lx=h.x+sin(h.a)*.6+h.vx*.05,lz=h.z+cos(h.a)*.5+h.vz*.045-(obr?min(8.7,max(0,(h.z-obr.z)*.425+obr.s*.68)):0),k=1-exp(-dt*4.5);{/* proměna: obraz obejme bosse i hrdinu, nikdy jen jednoho z nich (pod středem je vidět .28 vzdálenosti kamery, nad ním .43) */const p=G.prom,w=p?.pr&&!F1?min(1,p.pr.t*2.6,max(0,(p.pr.m-p.pr.t)*3)):0;let X1=lx,Z1=lz;if(w>0){const J=max(h.z,p.z)+2.2,V1=min(h.z-1,p.z-(p.pr.zv||7.5)),zo=max(.88,(J-V1)/(.71*po.d),(abs(p.x-h.x)/2+3.2)/po.hw),q=min(zo,p.pr.zm||1.95);G.zoom+=(q-G.zoom)*(1-exp(-dt*8*w));X1+=((h.x+p.x)/2-lx)*w;Z1+=(J-.28*po.d*q-lz)*w}const u=1-(1-k)**(1+w);cx+=(X1-cx)*u;cz+=(Z1-cz)*u;if(w>0){const q=G.zoom*po.d*.28-1.3,x=po.hw*G.zoom-1.6;cz=max(cz,h.z-q);cx=min(h.x+x,max(h.x-x,cx))}}if(dv)DV.kamera(dt);else if(!F1&&!uvod){const o=G.ot*.32,d=po.d*G.zoom,ox=(R()-.5)*o+G.ox*.55,oz=(R()-.5)*o+G.oz*.55,ko=C.po.posun(dt);cam.position.set(cx+ox+ko.x,vyska(cz,true)+d*.785+(R()-.5)*o,d*.62+cz+oz+ko.z+po.oz);cam.lookAt(cx+ox*.6+ko.x,vyska(cz,true),cz+oz*.6+ko.z+po.oz);cam.updateMatrixWorld()}
 if(pohrebni){
  const t=min(1,h.mrt/2.35),p=t*t*(3-2*t),y=vyska(h.z,true);
  if(F1){
   const b=min(1,h.mrt/.9),v=b*b*(3-2*b);
   cam.position.set(h.x-sin(C.yaw)*1.3*v,y+1.7+4.6*p,h.z-cos(C.yaw)*1.3*v);
   cam.lookAt(h.x+sin(C.yaw)*(1-v),y+(1-v)*(1.7+C.pitch),h.z+cos(C.yaw)*(1-v))
  }else{
   cam.position.y+=p*2.7;
   cam.position.z+=(h.z-cam.position.z)*p*.72;
   cam.position.x+=(h.x-cam.position.x)*p;
   cam.lookAt(h.x,y+.24,h.z)
  }
  cam.updateMatrixWorld()
 }
 // ladění obrazu
 const u=post.u,SS=S.S;u.uStin.value.copy(S.nal.stin);u.uSvt.value.set(SS.svt);u.uSlow.value+=((G.zl>0?.5:0)-u.uSlow.value)*min(1,dt*14);u.uKrev.value=G.cerv>0?min(.8,G.cerv*2.6)*(C.bl<1?.45:1):h.hp<=h.mhp*.25&&G.stav=='hra'?.14+.1*sin(c0*5):0;u.uNeg.value=G.neg>0&&!klid&&C.bl==1?1:0;u.uChr.value=klid||C.bl<1?0:min(.006,G.ot*.006);u.uCas.value=c0;u.uPx.value=kv;u.uTma.value+=((G.boj&&G.mn.mlha?1.15:G.prom?1.05:G.boss?.35:0)-u.uTma.value)*min(1,dt*2);if(pohrebni)u.uTma.value=max(u.uTma.value,min(1.6,max(0,h.mrt-1.6)*2));for(let i=0;i<4;i++){const q=G.tlak[G.tlak.length-1-i],v=u.uV.value[i];if(!q||klid){v.set(0,0,9,0);continue}pv.set(q.x,q.y+vyska(q.z),q.z).project(cam);if(F1&&pv.z>1){v.set(0,0,9,0);continue}v.set(pv.x*.5+.5,pv.y*.5+.5,q.r,q.s*(1-q.r/.75))}
 if(dv)DV.ladeni(u);sv.konec(r);if(!stN||stN>1&&(sude=(sude+1)%stN));else if(dv)stn.kresli(r,sc,DV.stred[0],DV.stred[1]-1.5,15);else if(F1)stn.kresli(r,sc,h.x+sin(C.yaw)*15,h.z+cos(C.yaw)*15,21);else stn.kresli(r,sc,cx,cz-1,max(sir,vys)*1.12+2);post.kresli(sc,cam)};
function rozmer(){const w=cv.clientWidth,v=cv.clientHeight;if(!w||!v)return;r.setPixelRatio(kv);r.setSize(w,v,false);U.uPx.value=kv;post.velikost(Math.max(2,w*kv|0),Math.max(2,v*kv|0));const a=w/v,t=Math.tan(15*PI/180);cam.aspect=a;po.sir=a>1.15;po.d=po.sir?max(33,min(15.8,8.7+a*3.35)/(t*a)):max(33,8/(t*a));po.hw=po.d*t*a;po.hh=po.d*t/.79;po.oz=po.sir?-.2:.6;cam.updateProjectionMatrix();if(!C.bezi&&C.G)C.kresli(0)}
new ResizeObserver(rozmer).observe(cv);// věc, kterou jde použít, svítí sama a blízko hrdiny se rozzáří (místo kroužku na zemi)
X.zarV=C.zarV=(x,z,c,r=3)=>{const h=C.G.h;sv.dej(x,z,r,c,.28+.7*max(0,1-hypot(x-h.x,z-h.z)/5.5))};
Object.assign(C,{S,sc,cam,r,po,sv,X,F,rozmer,hrub,post,spr,kresli:sMerenim(C.kresli)})}
