// Ukazatel rychlosti v rohu (nastavení Show frame rate): snímky za vteřinu, nejdelší snímek za poslední vteřinu, čas grafiky a stupeň kvality (0 nejlepší).
let e=null,l=[],ps=0,zap=0;
export function ukazRychlost(v){zap=!!v;l=[];if(!zap){e?.remove();e=null;return}if(!e){e=document.createElement('div');e.id='sni';document.body.append(e)}}
// volá se každý snímek s mezerou od předchozího ve vteřinách
export function snimekR(d,C){if(!zap||!(d>0))return;const t=performance.now();l.push([t,d*1000]);while(l.length&&t-l[0][0]>1000)l.shift();if(t-ps<400||l.length<2)return;ps=t;const s=l.reduce((a,q)=>a+q[1],0),g=C.casG?.();
 e.textContent=`${Math.round(l.length*1000/s)} fps · slowest ${Math.round(Math.max(...l.map(q=>q[1])))} ms${g?` · GPU ${g.toFixed(g<10?1:0)} ms`:''} · quality ${C.stupenK?.()??0}`}
