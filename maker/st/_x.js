// Build a longer story out of an old one. plan: old line numbers, or {id,l:[voice,text,gap]} for new lines.
export const extend=(old,plan)=>{const L=[],map={},ix={};plan.forEach(p=>{if(typeof p=='number'){map[p]=L.length;L.push(old.L[p])}else{ix[p.id]=L.length;L.push(p.l)}});
 const sfx=old.sfx.filter(s=>map[s[0]]!=null).map(s=>[map[s[0]],...s.slice(1)]);
 const shots=X=>old.SH({...X,wt:(i,w=0)=>X.wt(map[i],w),le:i=>X.le(map[i])}).filter(([a])=>map[a[0]]!=null).map(([a,s])=>[[map[a[0]],...a.slice(1)],s]);
 return{L,sfx,shots,ix,map}};
