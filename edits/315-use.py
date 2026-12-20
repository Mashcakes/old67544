# A UI is not remote access. Walk to physical controls in the ordinary action
# queue. Selecting an object is still possible at a distance, as in Build mode.
before(1889,part('access315.js'))
edit(1889,"if(q.station&&(q.waiting=reserved(q.station))){runAnim=0;return true}", """if(q.station&&(q.waiting=reserved(q.station))){runAnim=0;return true}
 if(q.touch315&&(!roomFurniture().includes(f)||q.touch315!==stamp315(f)))return abort('The object moved.');""")
edit(1889,"if(residing246(p.lot)&&q.option!=='repair'", "if(!q.touch315&&residing246(p.lot)&&q.option!=='repair'")
edit(1579,"function use300(k,action='open'){", "function use300(k,action='open',at315=null){")
edit(1579," select300(k);\n if(action==='hardware')", """ const target=placed300(u)||(at315&&onDesk300(u,at315)?at315:null);
 if(target&&!here315(target))return touch315(target,'Use '+u.model.n,()=>{
  if(G.modern.desks[k]!==u.data||!onDesk300(u,target))return toast('The computer was moved.');
  use300(k,action,target)
 });
 if(p.q.length&&!onLap315(u)&&action!=='hardware')return toast('Finish the current activity first.');
 select300(k);
 if(action==='hardware')""")
edit(1579,"()=>use300(u.id),'fill',!usable300(u)","()=>use300(u.id,'open',f),'fill',!usable300(u)")
edit(1579,"function move300(o,u,to){", """function move300(o,u,to,arrived=false){
 if(!arrived)return relocate315(o,u,to);""")
edit(1579,"o.unit=u.id;useHands('packUp',1.5);redraw(true)","o.unit=u.id;useHands('packUp',1.5);if(ui.length)redraw(true);else show('devices',{pc:true,unit:u.id})")
edit(1579,"if(!book300(u)||u.data.place300!==carried300()||!workingDesk())return null;", "if(!book300(u)||u.data.place300!==carried300()||!workingDesk()||onLap315(u))return null;")
edit(1579,'filter(d=>workingDesk(d)&&!mounted300(d,true))','filter(d=>workingDesk(d)&&!mounted300(d,true)&&beside315(d))')
edit(1579,"return book300(u)&&u.data.place300===carried300()&&!!(plugAtHome()||techAt()||workingDesk())", "return book300(u)&&u.data.place300===carried300()&&!!(workAt300(u)||p.q[0]?.live?.charge300&&plug315(u))")
edit(1580,"!present300(u)?'Offline':socket269(u)?", "!present300(u)?'Offline':socket269(u)||book300(u)&&plug315(u)?")
edit(1580,"const where=p.lot,ready=()=>!p.q.length&&where===p.lot&&socket269()", "const where=p.lot,ready=()=>!p.q.length&&where===p.lot&&plug315(u)")
edit(1580,"'Charge notebook',h,0,closestFixture(['desk','counter','table'])", "'Charge notebook',h,0,placed300(u)||closestFixture(['desk','counter','table','lamp'])")
edit(1580,"${plug&&d.cell269<100?btn('Charge up", "${plug315(u)&&d.cell269<100?btn('Charge up")
edit(1580,"!!p.q.length,'bolt'):!plug?btn('Find a socket", "!!p.q.length,'bolt'):!plug315(u)?btn('Find a socket")
# Shortcuts for a store, archive or recording session go through the same route.
edit(1580,"function storeShortcut83(){", "function storeShortcut83(){\n if(!workspace83()&&pcAccess315(storeShortcut83))return;")
edit(1580,"if(!workspace83())show('computer');const o=workspace83()?.arg;", "if(!workspace83()&&pcAccess315(()=>openPalm261(pc,shelf261,form)))return;\n if(!workspace83())show('computer');const o=workspace83()?.arg;")
edit(1580,"if(pcMusic49())return show('mixRoom');", "if(pcMusic49()){if(!atBooth49()&&pcAccess315(()=>show('mixRoom')))return;return show('mixRoom')}")
edit(1963,"()=>show('calendar'),'fill',false,'calendar')", "()=>touch315(f,'Desk calendar',()=>show('calendar',{desk315:true})),'fill',false,'calendar')")
edit(1969,"()=>show('wavePlayer',{stereo:true})", "()=>touch315(f,'Tune stereo',()=>show('wavePlayer',{stereo:true}))")
edit(1969,"()=>show('devices',{pc:true,workshop:true})", "()=>touch315(f,'Computer workshop',()=>show('devices',{pc:true,workshop:true}))")
edit(2649,"${action(()=>{f.light122=i;if(L[p.lot]?.level246)keepFixture246(f);saveTimer=38;Sound.play('action');redraw(true)})}", "${action(()=>light315(f,i))}")
edit(1892,"if(residing246(p.lot)||holdsKey(p.lot))openLook();", "if(residing246(p.lot)||holdsKey(p.lot))touch315(f,'Mirror',()=>openLook());")
edit(1893,"show('contacts',{});", "touch315(f,'Use landline',()=>show('contacts',{}));")
edit(1894,"show('house',{tab:'family'});", "touch315(f,'Check crib',()=>show('house',{tab:'family'}));")
edit(1895,"show('cook',{ingredients:[],stove239:f});", "touch315(f,'Cook a meal',()=>show('cook',{ingredients:[],stove239:f}));")
edit(1895,"return show('bench240',{f});", "return touch315(f,'Workbench',()=>show('bench240',{f}));")
edit(1971,"()=>show('cook',{section:saved?'fridge':'prep'})", "()=>touch315(f,'Open fridge',()=>show('cook',{section:saved?'fridge':'prep'}))")
edit(1898,"auto?undefined:show('linen79',{machine:index})", "auto?undefined:touch315(f,'Laundry',()=>show('linen79',{machine:roomFurniture().indexOf(f)}))")
edit(1580,"function openTV82(f,channel){", """function openTV82(f,channel){
 if(f&&!visibleSet244(f)&&(!roomLine213(p,furnPos(f))||dist(p,furnPos(f))>6.25)&&!here315(f))return touch315(f,'TV controls',()=>openTV82(f,channel));""")
# Reuse the real bed's sleep accounting and Clock interruption, not a second
# sleep timer. The seat itself is restored on wake or voluntary cancellation.
edit(1889,"${items||'<small>No TV in view from this seat.</small>'}","${seatTools315(f)}${items}")
edit(1889,'<h3>Take a break</h3><div class="seat198">','${sleepPanel315(f)}<h3>Take a break</h3><div class="seat198">')
edit(1889,"['v',f.k==='table'?'Write in journal':'Power nap',()=>startSeat198(f,f.k==='table'?'journal':'nap')]", "bed315(f)?['v','Sleep',()=>bedUse315(f)]:['v',f.k==='table'?'Write in journal':'Power nap',()=>startSeat198(f,f.k==='table'?'journal':'nap')]")
edit(1889," html+=breaks198(f);", " if(bed315(f))html+=sleepPanel315(f,true);\n html+=breaks198(f);")
edit(1899,"d[5];", "option==='use'&&bed315(f)&&extra?.sleep315?cl(extra.sleep315,1/60,12):d[5];")
edit(1901,"prepareStep(q,f,p);if(q.k==='sofa'", """prepareStep(q,f,p);
 if(option==='use'&&bed315(f)&&seat244()?.station===f){q.seat244=p.q.shift();q.bed315=true;q.path=[]}
 if(q.k==='sofa'""")
edit(1889,'const factor=part/q.duration*(1+f.upgrade*.22);','const factor=part/FURN[q.k][5]*(1+f.upgrade*.22);')
edit(1889,'restIncrement(q,f,done)&&p.q[0]===q)return abort();', 'restIncrement(q,f,done)&&p.q[0]===q){abort();returnSeat244(q);return true}')
edit(1927,'if(sleep){p.bio.stamina=100;', 'if(sleep){if(!q.rested)p.bio.stamina=100;')
edit(1889,"  aim(-.52,-.765+.73*a.f.height,PI);tilt=-PI*.5*sit;", """  if(q.bed315){
   const k=easeBody(Math.min(q.elapsed,q.total-q.elapsed)/.78);
   aim(mix(-.184,-.52,k),mix(1.017,-.765+.73*a.f.height,k),PI);
   bend=1-k;drop=(.649/a.f.height-.805)*bend;tilt=-PI*.5*k;
   y=(.849-.86*a.f.height)*k;eyesShut=k>.76;kind=k>.46?'rest':'seated';break
  }
  aim(-.52,-.765+.73*a.f.height,PI);tilt=-PI*.5*sit;""")
# A notebook in this resident's bag can be used on their lap. No second
# actor queue and no power borrowed from the desk across the room.
edit(1579,"if(!canOpenPC()||p.q.length)return;const [icon,app", "if(!canOpenPC()||p.q.length&&!onLap315())return;const [icon,app")
edit(1580,"used?'Done for today':p.q.length?'Finish your current activity'", "used?'Done for today':p.q.length&&!onLap315()?'Finish your current activity'")
edit(1580,"()=>pcActivity(o.key),'fill primary',!!p.q.length||used", "()=>pcActivity(o.key),'fill primary',!!p.q.length&&!onLap315()||used")
edit(1580,"(!seat244()||where190(o)==='pc')", "(!seat244()||where190(o)==='pc'&&!onLap315())")
edit(1654,"const keep=(data.seat244||data.beacon", "const lap315=(data.pc269||data.beacon?.device==='pc')&&onLap315();\n const keep=(lap315||data.seat244||data.beacon")
edit(1654,"q.seat244=keep;if(data.beacon)q.kind='lounge198'", "q.seat244=keep;if(lap315){q.lap315=G.modern.pc;delete data.motions}if(lap315||data.beacon)q.kind='lounge198'")
edit(1889,"kind=mode==='book'?'reading'", "kind=q.lap315?'typing':mode==='book'?'reading'")
edit(1889,'if(q.seat244&&q.live.beacon&&!q.live.beacon.air100', 'if(q.seat244&&(q.lap315||q.live?.beacon&&!q.live.beacon.air100)')
edit(1889,"function fixtureMotion(m){", "function fixtureMotion(m){\n if(!m.other&&p.q[0]?.lap315&&p.q[0].station===m.f)lapMesh315(m,p.q[0]);")
edit(1551,'A desktop and a notebook can share one desk.', 'A desktop and a notebook can share one desk. Select a mounted computer to walk to it. A packed notebook can run on battery from Seat options, even away from a desk. Use Seat options on a bed for full sleep, shorter rests or the next alarm.')
