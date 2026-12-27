# A closed bathroom is a room, not several unrelated stations. Claims live
# on the existing action and expire on cancel, interrupted trips and reload.
before(1889,part('shared333.js'))
edit(1889,' if(plumbing331(f))prime331(q,a,f);',''' if(plumbing331(f)){
  if(!q.annex&&a.lot)q.room333=suite333(f,roomFurniture(a.lot));
  prime331(q,a,f)
 }''')
edit(1889,'for(const q of residentSteps.values())if(q.station===f)return true;', 'for(const q of residentSteps.values())if(claim333(q,f))return true;')
edit(1889,'if(q.waiting)return \'Waiting · \'+q.label;', "if(q.waiting)return q.room333?'Bathroom occupied · Waiting':'Waiting · '+q.label;")
edit(1889,' return roomPath(a,f)\n}', ' return q.flow331?null:roomPath(a,f)\n}')
edit(1889,' const moving=walkStep(a,q.path,dt),joining=', ''' if(q.path.length&&a.lot&&crossing333(a,q.path[0].x,q.path[0].z)){a.motion=0;if(a===p){runAnim=0;q.waiting=true}return 0}
 const moving=walkStep(a,q.path,dt),joining=''')
edit(1889,'if(residentSteps.has(a))return residentSteps.get(a).need===n;', '''const busy=residentSteps.get(a);
 if(busy)return busy.need===n||!!(busy.flow331||busy.exit333)||['bladder','hygiene','water'].includes(n);''')
edit(1889," const home=G.house.includes(a.id)&&a.lot===homeId();\n const options={bladder:['toilet'],hygiene:home?['shower','sink']:['sink'],water:['sink'],food:",""" const home=G.house.includes(a.id)&&residing246(a.lot);
 if(n==='bladder'||n==='hygiene'||n==='water')return localBath333(a,n,home);
 const options={food:""")
edit(1889,"kind:n==='water'?'drink':n==='food'&&f.k==='table'?", "kind:n==='food'&&f.k==='table'?")
edit(1889,'  if(q.flow331&&problem331(q)){residentSteps.delete(a);continue}', '''  if(q.exit333){
   if(!walkStep(a,q.path,dt)){residentSteps.delete(a);a.motion=0;a.nextMove=worldTime+1}
   continue
  }
  if(q.flow331&&problem331(q)){residentSteps.delete(a);continue}''')
edit(1889,"    if(q.need==='food'&&!G.house.includes(a.id))settleNeed(a,q.need);", """    if(q.flow331)completeBath333(a,q);
    else if(q.need==='food'&&!G.house.includes(a.id))settleNeed(a,q.need);""")
edit(1889,"    if(q.kind==='toilet')washAfter(a,q)","""    if(q.kind==='toilet')washAfter(a,q);
    if(!residentSteps.has(a))leaveBath333(a,q)""")
section(1889,'function washAfter(a,previous){','function prepareStep(q,f,a){',part('wash333.js'))
edit(1889,"if(f.k==='toilet')return otherDefaults(p.f)+'<small>Includes washing up after use.</small>'+btn('Use only · wash hands separately',()=>queueFurn(roomFurniture().indexOf(f),'use',{manual245:true}),'fill',f.condition<=0,'clock');", "if(f.k==='toilet')return otherDefaults(p.f)+manual333(f);")
edit(1889,"function getReady(f,teeth=false){", """function getReady(f,teeth=false){
 if(f?.k==='sink')return tapTask333(f,teeth?'teeth':'ready',teeth?'Brush teeth':'Get ready',teeth?3:12,()=>{
  changeNeed({hygiene:Math.round((teeth?12:29)*cleanFactor332(f)),comfort:teeth?0:10});
  if(!teeth){stress(-4);moodlet('confident','Took some time to get ready.',3,34)}
 });""")
section(1889,'function drinkHere(f=null){','function restroom(l){', '''function drinkHere(f=null){
 tapTask333(f,'drink','Drink water',3,()=>{changeNeed({water:58,bladder:-8});moodlet('calm','A drink of water.',4,39)})
}''')
section(1579," perform('refill','Refill sports bottle',1/30",'function sipBottle(',''' tapTask333(f,'refill','Refill sports bottle',2,()=>{
  if(!stationAvailable(f)||!G.inv[k])return toast('Bring the bottle with you.');
  G.inv[k]--;G.inv.sportFull=(G.inv.sportFull||0)+1;
  Sound.play('action');toast('Bottle refilled · 750 mL · 3 drinks','var(--green)')
 },(3-bottleStages.indexOf(k))*.25)
}''')
edit(1579,"function refillLink(f){","function refillLink(f,blocked=false){")
edit(1579,"()=>refillSports(f,key),'fill',!key||f.condition<=0", "()=>refillSports(f,key),'fill',blocked||!key||f.condition<=0")
edit(1741,"function useCareGood(k){", "function useCareGood(k,at=null){")
edit(1741,' const station=careFixture(k),kind=', ''' const station=at||careFixture(k),kind=''')
edit(1741," perform(kind,name,mins/60,0,()=>{\n  if(!take(k))return;", """ const metered=plumbing331(station)&&taps330(kind).length;
 if(metered&&(!roomFurniture().includes(station)||!stationAvailable(station)||fault114(station.k)))return toast(fault114(station.k)||'Find a working fixture.');
 perform(kind,name,mins/60,0,()=>{
  if(!take(k))return;""")
edit(1741,'stress(enjoys?-8:-4);advance(mins/60);moodlet(', 'stress(enjoys?-8:-4);if(!metered)advance(mins/60);moodlet(')
edit(1741,' },station)\n}\nfunction careSuggestion()', ''' },station);
 const q=p.q[0];
 if(metered&&q?.flow331){q.flow331.clock=true;q.flow331.product=k}
}
function careSuggestion()''')
edit(1889,"if(v.cycle?.item&&!G.inv[v.cycle.item])return 'Bring '+careGoods[v.cycle.item][0]", "const item=v.product||v.cycle?.item;\n if(item&&!G.inv[item])return 'Bring '+careGoods[item][0]")
edit(1889,"if(q.kind==='clean331')return v<.23?", "if(q.kind==='face'&&q.station?.k==='sink')return v<.34?'Wet face':v<.53?'Wash face':v<.735?'Rinse':'Pat dry';\n if(q.kind==='clean331')return v<.23?")
edit(1889,"prop=act==='shower'?'foam':'towel';", "prop=act==='shower'?'foam':m?.action==='face'&&m.u<.738?m.u>.33&&m.u<.59?'foam':'':'towel';")
edit(1927,"if(k==='toilet'&&!q.extra?.manual245)washAfter(p,q);", "if(k==='toilet'){if(G.flags.motives)changeNeed({hygiene:-7});if(!q.extra?.manual245)washAfter(p,q)}")
edit(1960,"if(f.condition<=0||['stove'", "if(f.condition<=0||plumbing331(f)&&(fault114(f.k)||reserved(f)||!face329(G.room.fs,f))||['stove'")
edit(1866,'freeStart314(p);path=toFloor314(p,t);', "if(crossing333(p,t.x,t.z)){walkTarget=null;toast('Bathroom occupied.');return true}\n  freeStart314(p);path=toFloor314(p,t);")
edit(2842,"  if(!a.lot&&!a.ride&&poolBarrier(a,x,z))continue;", "  if(!a.lot&&!a.ride&&poolBarrier(a,x,z))continue;\n  if(a.lot&&crossing333(a,x,z))continue;")
edit(2649," const {wood,trim,metal}=spec,slide=.566*clearance303(f,pos)", " const held=doorBusy333(f),{wood,trim,metal}=spec,slide=held?0:.566*clearance303(f,pos)")
edit(2649," flat(0,.027,0,TILE,.245,tint(wood,.86));", """ flat(0,.027,0,TILE,.245,tint(wood,.86));
 if(held)for(const side of [-1,1]){
  box(.167,height*.63,side*.067,.162,.094,.036,metal);
  box(.167,height*.63+.019,side*.089,.104,.057,.016,'#e26c50',.27)
 }""")
edit(1551,'Bathroom visits include washing up when a working basin is available.', 'Bathroom visits include washing up at a working basin. Use only skips the handwash. A red latch means another resident is using a private bathroom. Wait for the door to clear or choose another room.')
