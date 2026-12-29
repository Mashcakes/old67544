def swap626(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:80])
    src[hit[0]]=src[hit[0]].replace(old,new)
before(2423,part('homes626.js'))
swap626(" const old=v.home;v.home=near250(a.origin250||a,['loft','residence'],v.roll,'home');"," const old=v.home;v.home=rehome626(a);")
swap626("  if(r.trip253)restore253(a,v)\n }\n hang612()\n}","  if(r.trip253)restore253(a,v)\n }\n apply626();hang612()\n}")
swap626("['Grocery tips','local250:shop366'],","['Who’s at home?','local250:home626'],['Grocery tips','local250:shop366'],")
swap626(" const choice=['','rest','meal','active'].indexOf(m);"," if(m==='home626'&&v)return finish(home626(a),[['What do you do?','work'],offer,topics],'Home life',2,'talk');\n const choice=['','rest','meal','active'].indexOf(m);")
swap626("if(raw.farm618)g.farm618=readFarm618(raw.farm618);","if(raw.farm618)g.farm618=readFarm618(raw.farm618);if(raw.homes626)g.homes626=read626(raw.homes626);")
