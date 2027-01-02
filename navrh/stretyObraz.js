// Modely a kresby střetů (pravidla jsou v stretyHra.js): otevřená rakev, hromady kostí, které se skládají, rakev nesená průvodem, provázky loutek a chvění hrobů. Jen obraz, do pravidel nezapisuje.
import{Kus,Dil}from'./jadro.js';
const{sin,cos,PI,min,max,atan2}=Math;
export function stretyObraz(C,{naCeste,bezi}){const S=C.S,d=S.d;
const dil=(n,f,p=3)=>{const k=new Kus;f(k);d[n]=new Dil(S.sc,k.hotovo(),p,{stavba:1})};
// otevřená rakev na kamenném stupni, víko opřené o bok
dil('strRakev',k=>{const T=[[-.5,-1.35],[.5,-1.35],[.74,.3],[.44,1.35],[-.44,1.35],[-.74,.3]];k.mat('kamen').q('#6c6a70',[0,.12,0],[1.35,.12,1.9]);k.q('#85838a',[0,.3,0],[1.1,.08,1.65]);k.mat('drevo').e('#3f2416',T,.16,[0,.5,0],[PI/2,0,0]);for(let i=0;i<6;i++){const[a,b]=T[i],[c,e]=T[(i+1)%6],l=Math.hypot(c-a,e-b);k.q('#5a3420',[(a+c)/2,.78,-(b+e)/2],[l/2+.03,.24,.05],[0,atan2(e-b,c-a),0])}k.mat('latka').e('#8f8674',T.map(([a,b])=>[a*.86,b*.9]),.05,[0,.6,0],[PI/2,0,0]);k.o('#b0a58c',[[.3,-.2],[.34,0],[.2,.14],[0,.16]],[0,.7,-.95],[PI/2,0,0],0,0,0,8);k.mat('drevo').e('#4a2a1a',T,.1,[1.28,.62,.1],[PI/2-.1,0,-1.05]);k.mat('kov').q('#a08848',[1.38,.72,.1],[.05,.03,.5],[0,0,-1.05],.7)});
function kresli(X,sv,na,c0,zare){const G=C.G,l=G.stt?.l;if(!l||!C.pl.jede())return;const t=G.t,vid=(x,z)=>S.vis?.[S.i(x/2|0,z/2|0)]>.4;
 for(const z of l){
  if(z.d=='rakev'){if(na(z.x,z.z,4)&&vid(z.x,z.z)){d.strRakev.dej(z.x,0,z.z-.9,1);if(z.st!='hotovo')sv.dej(z.x,z.z-.4,5,'#ffd08a',.8+.15*sin(c0*3))}continue}
  if(z.moh&&z.st!='hotovo'){const n=(z.nep||0)*(z.cas?1.6:1);z.moh.forEach((v,i)=>{if(v.ud)return;v.sy0??=v.sy;v.sy=v.sy0*(1+(n?sin(c0*27+i*2)*.2*n*(.5+.5*sin(c0*3+i)):0))})}
  if(z.stena&&z.nep&&!z.hr)z.stena.forEach((v,i)=>v.nz=sin(c0*52+i*2)*.012*z.nep);
  if(z.hr&&z.st!='hotovo'){for(const q of z.hr){if(q.st||!na(q.x,q.z,3))continue;/* hromada se před složením začne chvět a zvedat */const u=max(0,1-q.t/1.3);d.hrbKosti.dej(q.x+sin(c0*47)*.05*u,0,q.z,.55-.1*u,0,q.x+u*sin(c0*20)*.15,sin(c0*39)*.1*u,.55+.75*u)}
   if(z.f==1&&z.sb>0){const u=1-z.sb/1.5;for(const q of z.hr)d.hrbKosti.dej(q.x+(z.ker[0]-q.x)*u,.1*sin(u*PI),q.z+(z.ker[1]-q.z)*u,.3*(1-u*.4),0,u*9+q.x,0,.3);d.hrbKosti.dej(z.ker[0]+sin(c0*50)*.06,0,z.ker[1],.3+.7*u,0,c0,0,.3+.95*u)}}
  if(z.d=='loutky'&&z.st!='hotovo')for(const e of G.skup[z.i]?.l||[])if(!e.dead&&!e.mala&&na(e.x,e.z,2)&&vid(e.x,e.z)){/* provázek vede od hrudi vzhůru; kdo vstává, toho táhne */const w=.05*sin(c0*2+e.x),q=e.sn>0?1:0;X.jisk.usek(e.x,(e.y||0)+1.3*e.s*(q?.5:1),e.z,e.x+w,8.5,e.z,q?.04:.022,'#e8dfc4',q?.95:.6)}
  if(z.d=='pruvod'&&z.s!=null&&z.st!='hotovo'){if(!z.rk){const[x,y,a]=naCeste(z,max(0,z.s-3.9));if(z.s>4&&z.s<z.dl+3.9&&na(x,y,3)&&vid(x,y)){d.rakevO.dej(x,1.32+.05*sin(c0*5),y,1.25,0,a,.03*sin(c0*2.6));sv.dej(x,y,7.5,'#ffc890',1.15)}
    for(const[i,e]of(G.skup[z.i]?.l||[]).entries())if(e.pruA&&na(e.x,e.z,2)&&vid(e.x,e.z)){if(i>4){S.plam(zare,e.x+sin(e.a)*.35,.95,e.z+cos(e.a)*.35,.13,i);sv.dej(e.x,e.z,4,'#ffb860',.95)}else if(!i)sv.dej(e.x,e.z,6,'#ffc878',1.2)}}
   else if(na(z.rk[0],z.rk[1],3))z.otv?d.strRakev.dej(z.rk[0],-.2,z.rk[1],1,0,z.rk[2]):d.rakevO.dej(z.rk[0],0,z.rk[1],1.25,0,z.rk[2],0)}}
}
return{kresli}}
