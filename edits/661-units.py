def swap661(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert sum(src[n].count(old) for n in hit)==count,(hit,old[:90])
    for n in hit:src[n]=src[n].replace(old,new)
before(2423,part('units661.js'))
swap661(" if(c.hp<=0||c.removed||c.fuel<=0){c.s=0;c.braking=true;return}\n if(c.duty==='deployed')return;"," if(c.hp<=0||c.removed||c.fuel<=0){c.s=0;c.braking=true;bail661(c);return}\n if(c.duty==='deployed')return;")
swap661("  o.order=0;let q=sideSpot(c,o.side);if(dist(o,q)>1.2){walkToward(o,freeFoot(q),dt,4);return false}","  if(onFoot661(o,c,dt,d))return false;if(o.unit!==c.id)return false;\n  o.order=0;let q=sideSpot(c,o.side);if(dist(o,q)>1.2){walkToward(o,freeFoot(q),dt,4);return false}")
swap661(" if(!o||!c.vacant||o.done||c.removed||c.stolen)return false;"," if(o&&wreck661(c)&&!c.removed)stranded661(o,c);\n if(!o||!c.vacant||o.done||c.removed||c.stolen||c.hp<=0)return false;")
swap661("let damage=cl((v-1.3)*.49+v*v*.018+Math.max(0,v-9)**2*.17,1,97)","if(c.type===8)c.hit661=v;\n let damage=cl((v-1.3)*.49+v*v*.018+Math.max(0,v-9)**2*.17,1,97)")
swap661("function drawStopOfficers(){if(p.lot)return;","function drawStopOfficers(){draw661();if(p.lot)return;")
swap661("tick652();tick657();tick658();","tick652();tick657();tick658();tick661();tick662(dt);")
swap661("g.lives551=readLives551(raw.lives551);return g;","g.lives551=readLives551(raw.lives551);if(raw.scenes661)g.scenes661=read661(raw.scenes661,g);return g;")
swap661("||c.claim||c.unit557||c.engine289!==undefined||","||c.claim||c.scene661||c.unit557||c.engine289!==undefined||")
swap661("let raw={...G,","let raw={...G,...(G.scenes661?{scenes661:G.scenes661.map(({from,o0,o1,...s})=>s)}:{}),")
# A death on the road is the same kind of scene.
swap661(" if(fatal)effects550(a);a.dead=fatal;"," a.dead=fatal;if(fatal)scene661(a,'Traffic collision',{by:mine?p.id:'',leads:mine?[]:['The driver stayed']});") if any(" if(fatal)effects550(a);a.dead=fatal;" in r for r in src) else swap661("if(fatal)effects550(a);a.dead=fatal;","a.dead=fatal;if(fatal)scene661(a,'Traffic collision',{by:mine?p.id:''});")
# A patrol that pulls you over for the crash was marked busy before the hit was
# applied, so its bodywork never bent. It bends like any other car's.
swap661("if(isOpenRide(c)||c.type===18||c.response||prior<=c.hp)return;","if(isOpenRide(c)||c.type===18||c.response&&c.type!==8||prior<=c.hp)return;")
