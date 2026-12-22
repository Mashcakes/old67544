# One energy balance per handset. The mains snapshot precedes tickGrid114,
# which clears finished outages. Music and calls now share the same load.
edit(1580,'return {night376:!!x?.night376', 'return {cell397:readCell397(x?.cell397),adapter397:!!x?.adapter397,night376:!!x?.night376')
edit(1092,'g.modern=readModern(raw.modern);restore300(g,raw.modern);', 'g.modern=readModern(raw.modern);restore397(g,raw.modern);restore300(g,raw.modern);')
edit(1267,'const lost225=phoneLoss225(dt);','const lost225=phoneLoss225(dt),fed397=step397(dt,sleeping===p);')
edit(1267,'pocketTime(dt,lost225);','pocketTime(dt,lost225,fed397);')
edit(1580,'function pocketTime(h,lost=0){','function pocketTime(h,lost=0,fed397=false){')
section(1580,' if(!watching&&!car()&&music49().station&&p===G.people[G.active])',' if(h>0&&G.modern.network.album.length)'," if(a.charge<1&&music49().station&&!car()&&Sound.output().portable)music49().paused80='Out of power';")
edit(1580,'a.last376!==G.day&&chargingHere(u)&&wifi170(u)', 'a.last376!==G.day&&fed397&&wifi170(u)')
edit(1580,'const chargingHere=u=>plugAtHome()||u.data.mount&&car()&&!lightRide(car())&&car().fuel>0;', 'const chargingHere=u=>!!source397(u);')
edit(1580,'function useCharge(u,n){u.data.charge=cl(u.data.charge-chargeCost235(u,n),0,100)}', '''function useCharge(u,n){
 const a=u.data,b=a.charge;a.charge=cl(b-chargeCost235(u,n),0,100);
 if(!u.pc&&a.cell397&&b>a.charge)record397(a,now(),0,0,b-a.charge)
}''')
section(1580,'const rate225=', 'Object.assign(paths,{\n buds225:', 'function phoneLoss225(h){return loss372(now()+h)}\n'+part('cell397.js'))
edit(1580,"'One 55% top-up each day, away from an outlet','power'", "'10 Wh rechargeable pack · charge on the go','bolt'")
edit(1580,"mount:['DashPlay',28,'Charge in a powered car and link Driver mode by cable','car']", "mount:['Driver mode cable',28,'USB power and projection in a running car','car'],adapter397:['Boost 30W adapter',24,'Faster wall charging up to your phone’s input limit','bolt']")
edit(1580,"if(k==='buds')u.data.inEar80=true},'mobileExtras',{})", "if(k==='buds')u.data.inEar80=true;if(k==='power')u.data.cell397.bank=10},'mobileExtras',{},()=>techAt()&&handUnit().data===u.data&&!u.data[k]&&u.data.found121<=now())")
edit(1580,"!a.power?'Not fitted':a.powerDay===G.day?'Empty':'Ready'", "!a.power?'Not fitted':packLabel397(a)")
edit(1580,'Charge at home, in your dorm or with DashPlay in your vehicle.', 'Plug in during sleep, use a powered car or connect a charged SnapPack.')
section(1580,'function phoneCable(u){','// One level is shared', '''function phoneCable(u){
 const a=u.data;
 return a.power?btn(a.cell397.portable?'Disconnect SnapPack':'Connect SnapPack · '+packLabel397(a),()=>connect397(u),'fill',!a.cell397.portable&&(a.cell397.bank<.01||a.charge>=limit225(u)),'bolt'):''
}''')
edit(1579,'delete u.data.place300;G.modern.phone=id;', 'old.data.cell397.portable=false;delete u.data.place300;G.modern.phone=id;')
edit(2105,'const linkable287=c=>!!c&&!isOpenRide(c)&&atWheel()&&mapAvailable160();','const linkable287=c=>powerCar397(c)&&atWheel()&&mapAvailable160();')
edit(2105,'A fitted cable also charges in a powered car.', 'A fitted cable also charges while the ignition is on.')
