// Podoba proměněné zbraně (w.evo): posvěcená (bělené stříbro, teplé rytiny) nebo prokletá (černý kov, rez, praskliny se žhnoucím vnitřkem).
// Kdo má v modely/seznam.json hotový model zbrane/<zbraň>_posvecena.glb nebo _prokleta.glb, dostane ho. Stáhne se, až když je potřeba; do té doby a při chybě zůstává původní zbraň.
// Ostatní se jen přebarví ze stávajícího tvaru. Je to jen vzhled: držení, ústí střel ani hodnoty zbraně se nemění. Díl proměněné zbraně má v P.hrob klíč se znakem + na konci ('revo+').
import*as T from'./lib/three.module.min.js';import{EVO}from'./zbrane.js';import{P,vlastni}from'./postavy.js';import{UCHY}from'./pohyb.js';import{nactiPodobu,povrchGlb,seznamModelu}from'./zbraneGlb.js';
const{sin,cos,min,max,round}=Math;
// která podoba patří které zbrani, rozhoduje duše, kterou zbraň k proměně potřebuje (EVO[id].s)
export const PODOBA={prur:'posv',broky:'posv',blesk:'posv',vel:'posv',nav:'posv',mraz:'posv',kad:'posv', ohen:'prok',mor:'prok',vyb:'prok',lebka:'prok',upir:'prok',odr:'prok',sila:'prok',krit:'prok',navrat:'prok',hak:'prok',zpet:'prok'};
export const podobaZ=id=>PODOBA[EVO[id]?.s]||'posv',klicZ=w=>w.evo&&EVO[w.id]?w.id+'+':w.id;
// světlo podoby na okolí: nesmí být červené ani zlaté, ty barvy patří útokům
export const SVETLO_P={posv:'#dfe8ff',prok:'#86ffb4'};
// ---------- hotové modely ----------
const modely={},zada=new Set;// staženo: jméno → {geom,tex}; zada = už se o něj hra pokusila
const jmGlb=id=>id+(podobaZ(id)=='prok'?'_prokleta':'_posvecena');export const glbP=id=>modely[jmGlb(id)];
// po(id) dá vědět ikonám a pohledu z první osoby, že se tvar vyměnil
let po=()=>{};export const poZmene=f=>po=f;
async function priprav(id){const jm=jmGlb(id);if(zada.has(jm))return;zada.add(jm);try{if(!(await seznamModelu).has(jm))return;modely[jm]=await nactiPodobu(jm,P.hrob[id].m[0].geometry,UCHY[id])}catch(e){console.warn('podoba zbraně',jm,e?.message||e);return}podoby(id);po(id)}
// co se kreslí, dokud se čeká: model ze seznamu se nesmí mihnout přebarvenou zbraní
let SEZ=null;seznamModelu.then(s=>SEZ=s);const ceka=id=>{const jm=jmGlb(id);priprav(id);return!modely[jm]&&(!SEZ||SEZ.has(jm))};
// ---------- přebarvení ----------
const sum=(x,y,z)=>.5+.5*sin(x*31+2*sin(y*17+z*9))*cos(z*27+1.7*sin(y*23));
// jeden bod: c barvy, m látka (MATY v jadro.js), zar záře; teplá barva kovu je mosaz
function barva(c,i,m,zar,x,y,z,pr){if(zar>40)return;const r=c[i]/255,g=c[i+1]/255,b=c[i+2]/255,l=.3*r+.59*g+.11*b,te=r-b>.13,d=(a,q)=>{for(let j=0;j<3;j++)c[i+j]=min(255,max(0,a[j]*q*255))};
 if(pr){if(m==7)d([.34,.62,.46],.5+l*.5);else if(m==1)d([.62,.57,.5],.3+l*.55);else if(sum(x,y,z)>.72)d([.4,.2,.12],.4+l*.6);else if(m==2&&!te)d([.3,.27,.3],.35+l*.9);else d([.2,.155,.165],.35+l*.85)}
 else if(m==7)d([.8,.9,1],.45+l*.6);else if(m==1)d([1,.97,.9],.5+l*.5);else if(m==2)te?d([.84,.76,.64],.45+l*.7):d([.9,.94,1],.6+l*.5);else if(te||m==4)d([.66,.55,.43],.22+l);else if(m==5)d([.72,.62,.48],.4+l*.8);else d([.9,.9,.9],.45+l*.6)}
// tvar proměněné zbraně pro hru i pro ikonu; null, dokud se čeká na model nebo když je vadný
export function tvarP(id){const z=P.hrob[id]?.m[0].geometry;if(!z||ceka(id))return null;const m=glbP(id);if(m)return m.geom;const g=new T.BufferGeometry;for(const k in z.attributes)if(k!='iT'&&k!='color')g.setAttribute(k,z.attributes[k]);g.setIndex(z.index);
 const c=Uint8Array.from(z.attributes.color.array),p=z.attributes.position,e=z.attributes.ae.array,pr=podobaZ(id)=='prok';for(let i=0;i<p.count;i++)barva(c,4*i,round(e[4*i+2]/16),e[4*i+1],p.getX(i),p.getY(i),p.getZ(i),pr);g.setAttribute('color',new T.BufferAttribute(c,4,true));return g}
// pravda, když se už nekreslí původní zbraň
export const hotovaP=id=>!ceka(id);
// ---------- materiál ----------
// pmT = barva je z textury a musí se přebarvit tady; zbraně skládané z dílů ji mají hotovou v bodech
const SUM='float pm_(vec3 p){vec2 q=vec2(p.y+p.x*.63,p.z*.9+p.x*1.27);return texture2D(uDet,q*1.35).r*.6+texture2D(uDet,q.yx*3.1+.37).r*.4;}';
const KOD={
 // praskliny tam, kde se šum láme; kolem nich je kov spálený do černa
 prok:t=>`float pmS=pm_(vP);${t?'{float l=dot(al,vec3(.3,.59,.11));al=mix(vec3(.05,.042,.052),vec3(.085,.034,.02),smoothstep(.52,.66,pmS))*(.35+min(l*3.2,1.1));}':''}float pmC=1.-smoothstep(.004,.034,abs(pmS-.47));al*=1.-.8*(1.-smoothstep(.0,.1,abs(pmS-.47)));vec3 zarP=vec3(.16,1.,.42)*pmC*(1.5+.45*sin(uCas*2.3+vP.y*9.));`,
 // rytiny: mřížka kružeb vyložená teplým bronzem
 posv:t=>`${t?'{float l=dot(al,vec3(.3,.59,.11)),te=smoothstep(.03,.1,al.r-al.b);al=mix(vec3(.66,.71,.8),vec3(.42,.31,.2),te)*(.2+min(l*3.4,1.));}':''}vec2 pmU=vec2(vP.y,vP.z+vP.x*.7)*24.;float pmL=min(abs(fract(pmU.x+pmU.y)-.5),abs(fract(pmU.x-pmU.y)-.5)),pmR=min(abs(length(fract(pmU)-.5)-.33),pmL);float pmC=(1.-smoothstep(.035,.085,pmR))*smoothstep(.42,.5,pm_(vP*.6));al=mix(al,vec3(.42,.2,.07),pmC*.75);vec3 zarP=vec3(.9,.78,.6)*pmC*.1+al*.22;`,
 // hotový model má vlastní kresbu, jen se trochu rozsvítí, aby nezapadl
 glb:()=>'vec3 zarP=al*.16;'};
function povrch(m,druh){const f=m.fragmentShader.replace('vec3 al=li(vC);','vec3 al=li(vC);'+KOD[druh](0)).replace('vec3 al=li(pigment)*1.32;','vec3 al=li(pigment)*1.32;'+KOD[druh](1)).replaceAll('gl_FragColor=vec4(dalka','o+=zarP;gl_FragColor=vec4(dalka'),i=f.indexOf('void main(){');
 return new T.ShaderMaterial({side:m.side,uniforms:m.uniforms,vertexShader:m.vertexShader,fragmentShader:f.slice(0,i)+SUM+f.slice(i)})}
// m je materiál původní zbraně (shora, nebo jeho obdoba z první osoby); ta může mít vlastní texturu, hotový model ji vymění
export const matP=(id,m)=>{const t=glbP(id)?.tex;return t?povrch(m.uniforms.uKov?new T.ShaderMaterial({side:m.side,uniforms:{...m.uniforms,uKov:{value:t}},vertexShader:m.vertexShader,fragmentShader:m.fragmentShader}):povrchGlb(m,t),'glb'):povrch(m,podobaZ(id))};
// zapíše díly proměněných zbraní, postaví se až při prvním použití; volá se po priprav() a znovu pro zbraň, které se vyměnil model
export function podoby(jen){for(const id of jen?[jen]:Object.keys(EVO))vlastni('hrob',id+'+',id,()=>{const geom=tvarP(id);return geom&&{geom,mat:m=>matP(id,m)}})}
