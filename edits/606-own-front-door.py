def swap606(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
# Homes were handed out by distance alone, so a stranger could be registered
# at the player's own address and walk out of it before work. Sunset
# Apartments stays shared: that is a building with neighbours in it.
swap606("function near250(q,types,h,fallback){","const mine606=l=>!!l&&l.id!=='home'&&(l.id===homeId()||!!ownerKey(l)||L[homeId()]?.parent67===l.id);\nfunction near250(q,types,h,fallback){")
swap606("if(!types.includes(l.template))continue;\n    const dx=q.x-l.entry.x","if(!types.includes(l.template)||mine606(l))continue;\n    const dx=q.x-l.entry.x")
# Buying or renting a house somebody was registered at: they live elsewhere.
swap606("function agenda250(a){\n const v=a.local250,h=G.h,r=v.r,day=G.day;","""function moved606(a,v){
 const old=v.home;v.home=near250(a.origin250||a,['loft','residence'],v.roll,'home');
 if(v.at===old){v.at=v.r.at250=v.home;if(a.atRest&&!a.lot)Object.assign(a,L[v.home].entry)}
 if(v.to===old){v.path=null;v.to=''}
}
function agenda250(a){
 const v=a.local250,h=G.h,r=v.r,day=G.day;if(mine606(L[v.home]))moved606(a,v);""")
