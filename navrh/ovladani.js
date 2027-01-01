// Přiřazení kláves a tlačítek ovladače. Výchozí je tady, změny hráče v ul.vol.kl a ul.vol.pa. Popisky pro rozhraní jsou v ZN ({akce: [klávesa, tlačítko]}) a mění se na místě, stačí je číst.
import{ul,uloz}from'./ulozeni.js';
// akce: [popis v nastavení, klávesy (první jde změnit, ostatní jsou pevné náhrady), tlačítka ovladače]
export const AKCE={
nahoru:['Move up',['KeyW','ArrowUp'],null],dolu:['Move down',['KeyS','ArrowDown'],null],vlevo:['Move left',['KeyA','ArrowLeft'],null],vpravo:['Move right',['KeyD','ArrowRight'],null],
str:['Fire',['Mouse0'],[7]],skok:['Dodge',['Space','ShiftLeft'],[5,0]],sek:['Shovel',['Mouse2','KeyC'],[4]],spec:['Secondary attack',['KeyF','Mouse1'],[6]],mag:['First spell',['KeyE'],[2]],mag2:['Second spell',['KeyR'],[1]],havran:['Send the raven',['KeyG'],[11]],strom:['Skill tree',['KeyT'],[12]],mapa:['Pause and map',['KeyM'],[9]],mapaP:['Map over the game',['Tab'],[8]],pohled:['Switch view',['KeyV'],[10,13]]};
const JK={Space:'Space',ShiftLeft:'Shift',ShiftRight:'Right Shift',ControlLeft:'Ctrl',AltLeft:'Alt',Tab:'Tab',Enter:'Enter',Backspace:'Backspace',CapsLock:'Caps',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Mouse0:'Left button',Mouse1:'Wheel button',Mouse2:'Right button',Mouse3:'Side button',Mouse4:'Side button 2',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',Backslash:'\\',Backquote:'`'};
export const jmK=c=>JK[c]||c.replace(/^Key|^Digit/,'').replace(/^Numpad/,'Num ');
// tlačítka podle výrobce; Legion, Steam Deck a většina ostatních hlásí rozložení Xbox
const XB=['A','B','X','Y','LB','RB','LT','RT','⧉','☰','L3','R3','▲','▼','◀','▶'],PS=['✕','○','□','△','L1','R1','L2','R2','Share','☰','L3','R3','▲','▼','◀','▶'];let sada=XB;
export const jmP=i=>sada[i]||'?';
export function pozna(g){const s=/054c|dualsense|dualshock|playstation/i.test(g?.id||'')?PS:XB;if(s!=sada){sada=s;popisky();return true}return false}
export const ZN={};
export const klavesy=k=>{const z=AKCE[k][1],v=ul.vol.kl?.[k];return v?[v,...z.slice(1).filter(q=>q!=v)]:z};
export const tlac=k=>{const z=AKCE[k][2],v=ul.vol.pa?.[k];return z&&(v!=null?[v,...z.slice(1).filter(q=>q!=v)]:z)};
// která akce patří ke klávese nebo tlačítku; změněné mají přednost před výchozími náhradami
let MK={},MP={};
export function popisky(){MK={};MP={};const naK=ul.vol.kl||{},naP=ul.vol.pa||{};for(const p of[0,1])for(const k in AKCE){const l=klavesy(k),t=tlac(k);if(p==0){MK[l[0]]??=k;if(t)MP[t[0]]??=k}else{for(const c of l.slice(1))MK[c]??=k;if(t)for(const c of t.slice(1))MP[c]??=k}}
 for(const k in AKCE){const t=tlac(k);(ZN[k]||(ZN[k]=['','']));ZN[k][0]=jmK(klavesy(k)[0]);ZN[k][1]=t?jmP(t[0]):''}}
popisky();
export const akceK=c=>MK[c],akceP=i=>MP[i];
// nové přiřazení; kdo klávesu měl, dostane tu uvolněnou
export function prirad(druh,k,c){const kl=druh=='kl',f=kl?klavesy:tlac,o=ul.vol[druh]||(ul.vol[druh]={}),st=f(k)[0];if(st===c)return;for(const q in AKCE)if(q!=k&&f(q)?.[0]===c)o[q]=st;o[k]=c;uloz();popisky()}
export function vychozi(){delete ul.vol.kl;delete ul.vol.pa;uloz();popisky()}
