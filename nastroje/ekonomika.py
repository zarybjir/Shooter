# Poměr boje a odměn po patrech z turnaje robota: python3 nastroje/ekonomika.py soubor.jsonl [další.jsonl]
import json,sys,statistics as st
for f in sys.argv[1:]:
    try:l=[json.loads(x) for x in open(f)]
    except Exception as e:print(f,e);continue
    print(f.split('/')[-1],len(l),'běhů, výhry',sum(bool(x['v']) for x in l))
    P={}
    for x in l:
        pr=x.get('pat') or []
        for i,a in enumerate(pr):
            b=pr[i+1] if i+1<len(pr) else None
            T0=a[1];T1=b[1] if b else None
            if T1 is None: continue
            s=[q for q in x['sine'] if q.get('p')==a[0] and q['t']!='boss'];bo=[q for q in x['sine'] if q.get('p')==a[0] and q['t']=='boss']
            n=len([t for t in x['trh'] if T0<=t<T1])
            P.setdefault(a[0],[]).append((T1-T0,len(s),sum(q['c'] for q in s),sum(q['c'] for q in bo),n,b[3]-a[3],b[2]-a[2],b[7]-a[7],b[6]-a[6],b[8]-a[8],b[3]+1))
    for p in sorted(P):
        m=[st.mean(z) for z in zip(*P[p])]
        print(f'  patro {p+1} n={len(P[p]):2} čas {m[0]:4.0f}s  bojů {m[1]:4.1f} ({m[2]:3.0f}s) boss {m[3]:3.0f}s  boj {100*(m[2]+m[3])/m[0]:2.0f}%  obrazovek {m[4]:4.1f}  úrovní {m[5]:4.1f} (ukáže {m[10]:.1f})  relikvií {m[6]:.1f}  stupňů zbraní {m[7]:.1f}  duší {m[8]:.1f}  uzlů {m[9]:.1f}')
