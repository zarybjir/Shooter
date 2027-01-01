// Tajemství patra za běhu: pravidla, stopy ve světě a modely. Druh a místo vybral plán (tajnostiPlan.js, P.taj). Nikde se nehlásí, na mapě nejsou.
// Stav je v G.tn {d: druh, n: postup, hot}, ukládá se s během. Druhy rodina, cekarna a uzel řeší tajni.js.
import{abs,sin,cos,atan2,hypot,PI,min,max,R,round,los,D}from'./pomoc.js';import{ruch}from'./zvuk.js';import{Kus,Dil}from'./jadro.js';import{svet}from'./seminko.js';import{ul,uloz}from'./ulozeni.js';
const KA='#8a8890',KB_='#6c6a70',DR='#5a4430',DR2='#74583c';
export function tajnosti(C,F){const S=C.S,T=()=>S.plan&&!C.G.vedl&&S.plan.taj||null;
// ---------- výběr bez opakování: druhy z minulého běhu se vynechají, denní a zadané semínko historii nebere ----------
S.nechciTaj=()=>{const G=C.G;if(!G)return[];G.tajH??=G.den||G.semZ?[]:[...(ul.tajM||[])];return[...G.tajH,...(G.tajD||[])]};S.pevnyTaj=()=>window.TAJ_||null;
function osad(){const G=C.G,t=T();G.tn=null;if(!t)return;G.tn={d:t.druh,n:0};(G.tajD||(G.tajD=[]))[G.patro%3]=t.druh;if(!G.zkus&&!G.obn){ul.tajM=G.tajD.filter(Boolean);uloz()}
 if(t.druh=='napis'){S.rek({id:0},t.x,t.z,'hrob',{jm:'',te:'',tajny:(o,j)=>odhal(t,o.x,o.z),nap:1});S.ob=[...S.ob]}
 if(t.druh=='svice')t.S3=[0,1,2].map(i=>{const a=i*2.094+.5;return{x:t.x+sin(a)*2.3,z:t.z+cos(a)*2,h:1}});
 if(t.druh=='poradi'){const a=svet('tp'+G.patro,()=>R()*6.28);t.Z3=[1.35,1,.7].map((v,i)=>({x:t.x+sin(a+i*2.094)*3.1,z:t.z+cos(a+i*2.094)*2.6,v,i,k:0}));for(const z of t.Z3)S.ob.push({m:0,x:z.x,z:z.z,typ:'_',r:.4,hp:1e9,ry:0,s:1});S.ob=[...S.ob]}
 if(t.druh=='socha'){t.S4=[0,1,2,3].map(i=>({x:t.x+(i-1.5)*3,z:t.z,spat:i==(t.x*7|0)%4}));t.ot=0;for(const s of t.S4)S.ob.push({m:0,x:s.x,z:s.z,typ:'_',r:.75,hp:1e9,ry:0,s:1});S.ob=[...S.ob]}
 if(t.druh=='studna'){S.ob.push({m:0,x:t.x,z:t.z,typ:'_',r:.9,hp:1e9,ry:0,s:1,plo:1});S.ob=[...S.ob]}
 if(t.druh=='provazek'){const[x,z]=t.z0,n=6;t.nit=Array.from({length:n+1},(_,i)=>{const u=i/n;return[x+(t.x-x)*u+(i&&i<n?svet('tn'+i,()=>R()-.5)*1.6:0),z+(t.z-z)*u+(i&&i<n?svet('tm'+i,()=>R()-.5)*1.6:0)]})}}
// odměna: vedlejší patro, které jinak není, nebo vzácná relikvie; body a mince k tomu
function odhal(t,x,z){const G=C.G,q=G.tn;if(!q||q.hot)return;q.hot=1;G.tajnych=(G.tajnych||0)+1;ruch('tajna');C.otres(.6);C.jiskry(x,1,z,18,'#e8e0ff',12);const m=G.mist[max(0,S.mist(x,z))],W=t.vede&&C.ve.MIST[t.vede];if(W&&!(t.vede=='cizi'&&G.cizB)){if(t.vede=='cizi')G.cizB=1;G.casy.push({t:.9,f:()=>{if(!G.vedl)C.ve.vstup(t.vede,{x,z:z+.1,m,mod:W.mod})}})}else{const b=C.kob.polozky(m);b('odmena',{odm:'relikvie',v:1,x,z:z+2,s:G.patro+'.taj'});b('odmena',{odm:'bod',x:x+2.8,z:z+2,s:G.patro+'.tajb'})}}
let eT=0;const veta=(t,a,b)=>{if(t.uz)return;t.uz=1;C.ui.epitaf?.(a,b)};
function krok(dw){const G=C.G,h=G.h,t=T(),q=G.tn;if(!t||!q||q.hot)return;const d=hypot(h.x-t.x,h.z-t.z);if(t.druh=='studna'&&h.sk>0&&d<1.7&&!(G.boj&&!G.boj.kon)){odhal(t,t.x,t.z);return}
 if((eT-=dw)>0)return;eT=.25;if(d>(t.druh=='poradi'||t.druh=='socha'?4.6:2.6)){if(d>7)t.uz=0;return}if(G.boj&&!G.boj.kon)return;
 if(t.druh=='napis')veta(t,los_(t,['Nobody','Left Blank','Whoever You Are']),'Died tomorrow. Please knock.');
 else if(t.druh=='poradi')veta(t,'Mother, Son, Child','She always spoke first. The little one waited its turn.');
 else if(t.druh=='studna')veta(t,'A dry well','The rope is cut from below.');
 else if(t.druh=='lano')veta(t,'A rope','It goes up into the dark. Something is pulling the other way.');
 else if(t.druh=='svice')veta(t,'Three candles','They give no warmth.')}
const los_=(t,l)=>l[(t.x*3+t.z|0)%l.length];
// lopata: uv(věc, vzdálenost, dosah) pozná zásah, sh drží, co už tenhle švih trefil
function lopata(h,uv,ds,sh){const G=C.G,t=T(),q=G.tn;if(!t||!q||q.hot||G.boj&&!G.boj.kon)return;const tr=(s,r=0)=>!sh.has(s)&&uv(s,max(0,hypot(s.x-h.x,s.z-h.z)-r),ds)&&(sh.add(s),1);
 if(t.druh=='jama'&&tr(t,1)){ruch('klep');C.otres(.25);C.kour(t.x,.2,t.z,6,.6,['#4a3c2e','#6a5436'],3);if(++q.n>2){ruch('zbor');odhal(t,t.x,t.z)}}
 if(t.druh=='lano'&&tr(t,.3)){ruch('nit');t.sk=G.t;if(++q.n>1)odhal(t,t.x,t.z)}
 if(t.druh=='provazek'&&tr(t,.3)){ruch('nit');t.sk=G.t;if(++q.n>1)odhal(t,t.x,t.z)}
 if(t.druh=='svice')for(const s of t.S3)if(s.h&&tr(s,.2)){s.h=0;ruch('duh');C.kour(s.x,1,s.z,5,.4,['#b8c8e8','#6a7898'],2);if(t.S3.every(s=>!s.h))odhal(t,t.x,t.z)}
 if(t.druh=='poradi')for(const s of t.Z3)if(tr(s,.3)){s.k=G.t;ruch(s.i==0?'zvon':s.i==1?'zvonek':'zvonecek1');if(s.i==q.n){if(++q.n>2)odhal(t,t.x,t.z)}else q.n=s.i==0?1:0}
 if(t.druh=='socha')for(const s of t.S4)if(s.spat&&tr(s,.6)){ruch('kamen');C.otres(.3);if(++q.n>2)odhal(t,s.x,s.z)}}
// po načtení uložené hry
function obnov(){const G=C.G,t=T();if(!t||!G.tn)return;if(t.druh=='zed'&&G.hrany.some(h=>h.zed&&h.vid))G.tn.hot=1;if(t.druh=='svice'&&G.tn.hot)for(const s of t.S3)s.h=0}
function kresli(X,sv,na,c0,zare){const G=C.G,t=T(),q=G.tn;if(!t||!q||!na(t.x,t.z,9)||!(S.vis?.[S.i(t.x/2|0,t.z/2|0)]>.5))return;const o=q.hot,d=S.d;
 if(t.druh=='jama'){if(!o)d.tajPoklop.dej(t.x,0,t.z,1,0,.4,0)}
 else if(t.druh=='studna'){d.tajStudna.dej(t.x,0,t.z,1);sv.dej(t.x,t.z,3,'#9ab0d8',.35)}
 else if(t.druh=='lano'){const u=sin(c0*1.3)*.09+(G.t-(t.sk??-9)<1?sin(c0*19)*.12:0);d.tajLano.dej(t.x,0,t.z,1,0,0,u);sv.dej(t.x,t.z,3,'#c8c0a8',.4)}
 else if(t.druh=='svice')for(const s of t.S3){d.tajSvice.dej(s.x,0,s.z,1);if(s.h){S.plam?.(zare,s.x,1.02,s.z,.2,s.x,'#9ab8ff');sv.dej(s.x,s.z,2.6,'#86a8ff',.75)}}
 else if(t.druh=='poradi')for(const s of t.Z3){const k=G.t-s.k<2.5&&s.k?sin((G.t-s.k)*13)*.35*(1-(G.t-s.k)/2.5):0;d.tajSloupek.dej(s.x,0,s.z,1,0,0,0,.55+.45*s.v);d.tajZvonek.dej(s.x,1.1*(.55+.45*s.v)+.55,s.z,s.v,0,0,k)}
 else if(t.druh=='socha')for(const s of t.S4)(d.hrbSocha||d.tajSloupek).dej(s.x,0,s.z,1,0,s.spat?PI*(1-min(3,q.n)/3):0,0);
 else if(t.druh=='napis'&&!o){d.nahrob?.dej(t.x,0,t.z-1.5,1.15,0,0,0)}
 else if(t.druh=='provazek'){const p=t.nit,V=G.t-(t.sk??-9)<1?sin(c0*30)*.06:0;for(let i=0;i<p.length-1;i++)X.jisk.usek(p[i][0],.1+V,p[i][1],p[i+1][0],.1+V,p[i+1][1],.045,'#f0e8d8',1);d.kolikU?.dej(t.x,0,t.z,1.1,0,1)}}
// ---------- modely ----------
const dil=(n,f,p=4)=>{const k=new Kus;f(k);S.d[n]=new Dil(S.sc,k.hotovo(),p,{stavba:1})};
dil('tajPoklop',k=>{k.mat('drevo');for(let i=0;i<4;i++)k.q(i%2?DR:DR2,[-.72+i*.48,.05,0],[.22,.045,.95],[0,.03*i,0]);k.q(DR,[0,.1,.55],[.95,.035,.08]);k.q(DR,[0,.1,-.55],[.95,.035,.08]);k.mat('kov').t('#5a564e',.13,.025,[.3,.13,.1],[PI/2,0,0],6.283,.7,0,12);k.mat('latka').l(['#6a4a2a','#7a5a30','#5a3a20','#8a6a38'],40,()=>[(Math.random()-.5)*2.1,.13,(Math.random()-.5)*2.1],.15)});
dil('tajStudna',k=>{k.mat('kamen');for(let i=0;i<11;i++){const a=i*.571;k.q(i%2?KA:KB_,[sin(a)*1.05,.38,cos(a)*1.05],[.3,.38,.2],[0,a,0],0,0,.95)}k.mat('kov').c('#050506',.88,.88,.03,[0,.5,0],0,0,0,16);k.mat('drevo');for(const s of[-1,1])k.q(DR,[s*1.15,1.2,0],[.08,1.2,.09]);k.c(DR2,.09,.09,2.3,[0,2.2,0],[0,0,PI/2],0,0,8);k.mat('latka');for(let i=0;i<4;i++)k.t('#c8b890',.12,.03,[-.2+i*.09,2.2,0],[0,PI/2,0],6.283,0,0,10);k.h('#c8b890',[[0,2.1,.1],[.03,1.7,.1],[-.04,1.45,.12]],.03,.012,0,0,5,5)});
dil('tajLano',k=>{k.mat('latka');k.h('#c8b890',[[0,12,-5],[.05,6,-2.2],[0,2.6,-.4],[0,.7,0]],.05,.05,0,0,14,6);k.b('#b0a078',[0,.62,0],[.1,.16,.1],0,0,0,5)});
dil('tajSvice',k=>{k.mat('kamen').c(KB_,.26,.32,.5,[0,.25,0],0,0,0,8);k.mat('kost');k.c('#2c2a34',.09,.1,.46,[0,.72,0],0,0,0,9);k.h('#2c2a34',[[.08,.9,.02],[.11,.7,.03],[.09,.52,.05]],.025,.03,0,0,4,4)},6);
dil('tajSloupek',k=>{k.mat('drevo');for(const s of[-1,1])k.q(DR,[s*.5,.85,0],[.07,.85,.08]);k.q(DR2,[0,1.7,0],[.66,.07,.1])},6);
dil('tajZvonek',k=>{k.mat('kov').o('#a8843c',[[0,.5],[.1,.48],[.17,.4],[.2,.22],[.28,.04],[.3,0],[.2,.06],[0,.3]],[0,-.5,0],0,1,.85,0,16);k.c('#3a3438',.02,.02,.4,[0,-.4,0],0,.6,0,5);k.b('#3a3438',[0,-.56,0],.06,0,.6,0,4)},6);
return{osad,krok,lopata,kresli,obnov}}
