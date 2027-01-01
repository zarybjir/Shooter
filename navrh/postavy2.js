// Horda: malé druhy, kterých je na obrazovce hodně. Drobek má celou kostru jako velcí kostlivci, ostatní vlastní díly.
const PI=Math.PI,{sin,cos,abs}=Math,KO='#e6dac0',KS='#c0ac86',CE='#0a090b';let sem=5;const R=()=>(sem=(sem*16807)%2147483647)/2147483647;
const oci=(k,c,x,y,z,w=.012)=>{for(const s of[-1,1])k.b(c,[s*x,y,z],[w*.42,w*.42,w*.4],0,0,.33,1)};
const SR='#4a3e36',HOL='#9a7468',KRI='#3a2e30',HNI='#7a7a4e';
export const D2={
krysa:{},
netopyr:{},
nafouk:{},
lihen:{telo(k){k.mat('kuze');k.b('#4a302e',[0,.22,0],[1.0,.42,.92],0,0,0,9);for(let i=0;i<11;i++){const a=i*.571;k.h(i%2?'#5a3a36':'#3c2624',[[cos(a)*.35,.6,sin(a)*.32],[cos(a)*.75,.45,sin(a)*.7],[cos(a)*1.12,.1,sin(a)*1.05],[cos(a+.2)*1.45,.02,sin(a+.2)*1.35]],.14,.03,0,0,7,6)}for(let i=0;i<9;i++){const a=i*.698+.3,r=.62+.12*(i%3);k.mat('sklo').b('#a07a5a',[cos(a)*r,.5+.06*(i%2),sin(a)*r*.92],[.13,.15,.13],0,0,.12,4);k.b('#5a1c18',[cos(a)*r*1.03,.5,sin(a)*r*.95],[.05,.07,.05],0,0,.2,2);k.mat('kuze')}k.t('#6a403a',.36,.1,[0,.68,.05],[PI/2,0,0],6.283,0,0,20);k.mat('sklo').b('#c03a2a',[0,.62,.05],[.3,.12,.28],0,0,.55,6);k.mat('kost');for(let i=0;i<13;i++){const a=i*.483;k.c('#d8ccb0',0,.03,.24,[cos(a)*.34,.82,.05+sin(a)*.32],[-sin(a)*.55,0,cos(a)*.55],0,0,5)}for(const[x,z,s]of[[-.72,.62,1],[.82,.5,1.1],[.1,.98,.9],[-.95,-.1,.8]]){k.b(KS,[x,.2,z],[.12*s,.12*s,.13*s],0,0,0,4);for(const q of[-1,1])k.b(CE,[x+q*.045*s,.2,z+.1*s],[.032*s,.034*s,.03*s],0,0,0,1)}}}};
export const POC2={drobek:{hrud:150,zad:150,hlava:150,cel:130,ste:560,hol:560},krysa:{hrud:90,zad:90,hlava:90,pac:330,ocas:170},netopyr:{telo:70,kridlo:140,kridlo2:140},nafouk:{telo:46,ruka:90,noha:90},lihen:{telo:6}};
