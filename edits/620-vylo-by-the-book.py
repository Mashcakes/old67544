def swap620(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:80])
    src[hit[0]]=src[hit[0]].replace(old,new)
before(2423,part('eats620.js'))
swap620(" if(p.f.age<(kind==='ride'?21:18))return kind==='ride'?'Vylo rides are 21+.':'Vylo deliveries are 18+.';\n"," const rule=why620(kind,c);if(rule)return rule;\n")
swap620(" if(!qualified('D'))return 'Valid Class D license needed.';\n if(kind==='ride'&&!qualified('P'))return 'Passenger endorsement required.';\n","")
# A bicycle is a delivery vehicle too: food only, short hops, no registration.
swap620("||c.claim||!CAR[c.type]?.pay||isOpenRide(c))return 'Use a roadworthy car you own.';","||c.claim||!CAR[c.type]?.pay||isOpenRide(c)&&!motorCycle(c)&&!light620(c))return 'Use a car, motorcycle or bicycle you own.';\n if(light620(c)){if(kind!=='meal')return 'Bicycles carry food orders only.';return c.hp<40?'Repair this bicycle first.':electric(c)&&c.fuel<9?'Charge the battery first.':''}")
swap620(" const spot=curbArrivals(c,door351(l),parked,false,true)"," if(light620(c))c={...c,type:0};\n const spot=curbArrivals(c,door351(l),parked,false,true)")
swap620("  const seed=mix69(G.seed,wave,351,n),ride=kind==='ride';if(done.some(e=>e.seed===seed))continue;","  const seed=mix69(G.seed,wave,351,n),ride=kind==='ride',bike=light620(c);if(done.some(e=>e.seed===seed)||bike&&kind!=='meal')continue;")
swap620("  for(const l of candidates){pick=curb351(l,c,parked);if(pick){a=l;break}}","  for(const l of candidates){if(bike&&dist(l,from)>900)continue;pick=curb351(l,c,parked);if(pick){a=l;break}}")
swap620(".filter(l=>l!==a&&dist(l,a)>135);",".filter(l=>l!==a&&dist(l,a)>135&&(!bike||dist(l,a)<900));")
swap620("cityMinutes105(meters/(m.rain||m.peak?5.5:7.5)+12)","cityMinutes105(meters/(bike?4.4:m.rain||m.peak?5.5:7.5)+12)")
swap620(" const v=checkCurb(c);if(!curbOK61(v)&&!(v.bay&&!v.reason))"," const v=checkCurb(c);if(!(light620(c)&&!v.reason)&&!curbOK61(v)&&!(v.bay&&!v.reason))")
swap620("!c.stored&&!isOpenRide(c)&&CAR[c.type].pay),c=car()","!c.stored&&(!isOpenRide(c)||motorCycle(c)||light620(c))&&CAR[c.type].pay),c=car()")
swap620("`<p>You’ll need to bring your own car.</p>`","`<p>Bring your own car, motorcycle or bicycle.</p>`")
swap620("${vehicle}${base349()?go351('Get dressed'","${screen620()==='ok'?'':panel620()}${vehicle}${base349()?go351('Get dressed'")
swap620("${bonus?line('Income perk',money(bonus)):''}","${bonus?line('Income perk',money(bonus)):''}${line('Weekly guarantee',gap620(p.id,start,start+6)?'+'+money(gap620(p.id,start,start+6))+' if the week ended now':'Met')}")
swap620("restore351(g,raw);","restore351(g,raw);restore620(g,raw);")
swap620("settleDay(old);farmDay618(old);","settleDay(old);farmDay618(old);guarantee620(old);")
# One food brand for the person ordering and the person bringing it.
swap620("meal:['Food delivery','bag']","meal:['Vylo Eats','bag']")
swap620("v.kind==='meal'?'Vylo food':'Vylo parcel'","v.kind==='meal'?'Vylo Eats':'Vylo parcel'")
swap620("add('box','Deliver with Vylo','Pick up local orders with your own car'","add('box','Deliver with Vylo Eats','Pick up local orders by car, motorcycle or bicycle'")
for _i,_row in enumerate(src):
    if "'Dash Courier'" in _row:src[_i]=_row=_row.replace("'Dash Courier'","'Depot parcel route'")
    if 'QuickCart' in _row or 'QUICKCART' in _row:src[_i]=_row.replace('QuickCart','Vylo Eats').replace('QUICKCART','VYLO EATS')
swap620("?basket214(o):browse214(o,page==='saved');","?basket214(o):browse214(o,page==='saved')+(page==='home'&&!pc?button214('darkBtn214','Deliver with Vylo Eats',()=>open351()):'');")
swap620("reason.includes('endorsement')||reason.includes('license')?go351('View credentials',()=>show('credentials',{focus:v.kind==='ride'?'P':'D'}))","reason.includes('license')?go351('View credentials',()=>show('credentials',{focus:'D'}))")
_t=[n for n,row in enumerate(src) if "No curbside offers right now" in row];assert len(_t)==1
_a=src[_t[0]].index("No curbside offers right now");_b=src[_t[0]].index("`",_a)
src[_t[0]]=src[_t[0]][:_b]+"${screen620()==='ok'?panel620():''}"+src[_t[0]][_b:]
