import{stromy,body,lze}from'./talenty.js';
import{REM,ST}from'./posily.js';
export function strom(G,M){
 const prvni=M.zpet=='start',rem=prvni?M.rem:G.rem,t=G.tal;
 const vetve=stromy[rem].map((v,b)=>{
  const aktivni=t.aktivni==b;
  function uzel(j,n,p){
   const k=b*4+j,ma=t.uzly.includes(k),volny=prvni?!j:lze(G,k),vybran=!j&&aktivni;
   const stav=vybran?'◆  E · Active':ma?j?'✓ Learned':'Switch to E':volny?prvni?'Choose':'Learn for 1 point':j==3&&!t.uzly.includes(k-1)||j==3&&!t.uzly.includes(k-2)?'Needs both talents':j&&!t.uzly.includes(b*4)?'Needs the spell':'No points';
   return '<button data-a="uc:'+k+'" class="uz u'+j+(ma?' ma':'')+(vybran?' vybrany':'')+'" '+(vybran||j&&ma||!ma&&!volny?'disabled':'')+'><em>'+stav+'</em><b>'+n+'</b><small>'+p+'</small></button>';
  }
  const pas=(j,[n,s,q])=>uzel(j,n,ST[s][0]+' +'+q+ST[s][1]);
  return '<section style="--bar:'+v.c+'">'+uzel(0,v.n+' · '+(v.cd-(t.uzly.includes(b*4+3)?2:0))+' s',v.p)+'<div class="rozv">'+pas(1,v.a)+pas(2,v.b)+'</div>'+uzel(3,'Mastery',v.m+' · cooldown −2 s')+'</section>';
 }).join('');
 const z=stromy[rem][t.aktivni],nazev=REM[rem][0];
 return ['<h2>'+nazev+'</h2>', '<div class="tal"><p>'+(prvni?'Choose your first spell for free.':'Free points · '+body(G)+' ·')+' Every two levels give one point, up to level 16. Passive talents stay active after you switch spells.</p><div class="vetve">'+vetve+'</div></div>',
 '<div class="da paticka">'+(prvni?'<button data-a="navrat" class="s">Back</button>':'')+'<span><small>Active spell · E</small><b style="color:'+z.c+'">'+z.n+'</b></span><button class="f0" data-a="'+(prvni?'vyraz':'navrat')+'">'+(prvni?'Set out':'Back to shop')+'</button></div>'];
}
