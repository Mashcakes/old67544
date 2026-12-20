# Keep tow records in the parking book. A hold is not a garage slot, a
# sale, a deleted vehicle, or permission to move anyone who is on board.
after(2423,part('dispatch163.js'))
edit(2423,'seq:int(v?.seq),parked:{}','seq:int(v?.seq),parked:{},jobs163:readTows163(g,v?.jobs163)')
edit(2423,'function parkingClock(data){\n if(!data||watching)return;', 'function parkingClock(data){\n if(!data||watching)return;\n if(data.jobs163?.length)dispatch163(data);')
edit(2423,"ticket,amount,due:G.day+4,paid:false,late:false,civil:true,name:'Parking · '+reason});recordCase", "ticket,amount,due:G.day+4,paid:false,late:false,civil:true,name:'Parking · '+reason});\n  if(towZone163(c,v)&&!call163(c))schedule163(c,'enforce',s.ticket);recordCase")
edit(2423,"if(!service&&g.wait>(g.mode==='auto'?12:18)){", """if(stalled&&g.wait>2.8&&what==='Traffic'&&object&&!object.own&&unattended162(object)&&!object.ai){
  const a=call163(object)||eligible163(object)&&towZone163(object)&&schedule163(object,'report');
  if(a){what='Tow dispatched · '+Math.max(1,Math.ceil((a.due-now())*60))+' min';g.wait=3}
 }
 if(!service&&g.wait>(g.mode==='auto'?12:18)){""")
edit(2423,"  if(here)h+=tile('car','Here · '","  h+=deskLink163();if(here)h+=tile('car','Here · '")
edit(2423,"function civicServices(l){return tile(","function civicServices(l){return (l.id==='station'?deskLink163()+recordsLink163():'')+tile(")
edit(2423,'<p>Use a meter from 08:00', '<p>Blocking traffic, a marked crossing, a hydrant, a bike lane or a bus stop can lead to a tow 30 minutes after a citation. A late meter alone never triggers a tow. Visit Central Police Station for releases.</p><p>Use a meter from 08:00')
edit(1581,"if(tab==='local')body+=`", "if(tab==='local')body+=deskLink163()+recordsLink163()+`")
edit(2103,'${garageTile158()}${vehicleHeader()}', '${garageTile158()}${deskLink163()}${vehicleHeader()}')
edit(2103,"+list.length+", "+(list.length+jobs163().filter(a=>a.hold).length)+")
edit(2103,'No vehicles out. Bring one from storage below.', 'No vehicles on the street.')
edit(1654,"const problem=()=>c.removed||inOtherUse(c)","const problem=()=>call163(c)?'Tow pending':c.removed||inOtherUse(c)")
edit(1654,"${btn(isOpenRide(c)?'Leave on ride':'Leave in car'", "${stored&&!footPowered(c)&&(c.hp<=0||c.fuel<=0)?btn('Garage service · '+money(towCost(c)),()=>callRecovery(c),'grow',locked||G.cash<towCost(c),'tool'):''}${btn(isOpenRide(c)?'Leave on ride':'Leave in car'")
edit(790,'function callRecovery(c){\n if(G.heat||G.rideJob||exchange||c.removed||c.ai||c.response||abs(c.s)>.6||p.lot||', '''function callRecovery(c){
 const garage=c.own&&c.stored&&inHome70()&&!p.q.length;
 if(G.heat||G.rideJob||exchange||!garage&&(c.removed||p.lot)||c.ai||c.response||abs(c.s)>.6||''')
edit(1654,"const away=G.cars.filter(c=>c.own&&!fleet.includes(c));", "const away=G.cars.filter(c=>c.own&&!fleet.includes(c)&&!c.removed);")
edit(1654,"${inside?streetCars158(fleet,busy):''}", "${inside?streetCars158(fleet,busy):''}${jobs163().length?deskLink163():''}")
edit(2093,'function summon(c,fee=20){', "function summon(c,fee=20){\nif(c?.removed&&!c.stored)return toast('Check the tow desk for the vehicle status.');")
# Keep a folded bag associated with the same title throughout custody.
edit(1496,'c.own&&(!c.removed||c.stored));\n  if(c&&usedSpace', 'c.own&&(!c.removed||c.stored||g.municipal?.parking.jobs163?.some(t=>t.hold&&t.id===c.id)));\n  if(c&&usedSpace')
edit(1496,"c.own&&(!c.removed||c.stored))||'home'", "c.own&&(!c.removed||c.stored||call163(c)?.hold))||'home'")
# The original live hearing, written challenge and Parking review still
# use one authoritative ruling. The extra bench question concerns relief
# or one specific exhibit, not a dice roll to reverse a valid judgment.
after(1654,part('bench163.js'))
edit(1654,"motion:valid(t.motion,['record','circumstances'],''),advice:", "motion:valid(t.motion,['record','circumstances'],''),copy163:!!t.copy163,plea163:valid(t.plea163,['identity','report','class','study','passed','expired','extension'],''),advice:")
edit(1654," let h=noticeFacts(f);", " let h=noticeFacts(f);if(!fix)h+=packet163(f);")
edit(1654," else if(pendingRuling(f))h+=", " else if(t.plea163==='study'&&pendingRuling(f))h+=classCard163(f);\n else if(pendingRuling(f))h+=")
edit(1654," guardTime(.5,()=>livedStep('notes',label,.5,0,closestFixture(['case','counter','desk']),v,()=>{", """ if(route==='hearing')v.hearing163=f;
 guardTime(.5,()=>livedStep('notes',label,.5,0,closestFixture(['case','counter','desk']),v,()=>{""")
edit(1654,"t.motion=v.answer===1?'circumstances':'record';", "t.motion=(v.first163??v.answer)===1?'circumstances':'record';\n  if(v.issues163)t.plea163=v.issues163[v.answer??0];")
edit(1654,"if(v.counter112)counterAnswer112(q,n);hudTimer=0;", "if(v.counter112)counterAnswer112(q,n);if(v.hearing163&&v.first163==null)hearing163(v,n);hudTimer=0;")
edit(1654,"v.answer==null&&progress>=.41&&progress<1", "v.answer==null&&progress>=(v.next163||.41)&&progress<1")
edit(1654,"q.elapsed=.41*q.total;v.idle=", "q.elapsed=(v.next163||.41)*q.total;v.idle=")
edit(1654,' t.reviewed=true;t.filed=0;t.closed=now();', ''' if(valid&&!parking&&t.plea163==='class'&&classOpen163(t))return grant163(f);
 if(t.plea163==='study')t.plea163='expired';
 t.reviewed=true;t.filed=0;t.closed=now();''')
edit(1654,"+(parking?'no points':'one driving point')", "+(parking?'no points':t.plea163==='passed'?'course credit · no point':t.plea163==='expired'?'course expired · one point':t.marks?'one driving point':'no points')")
edit(1654,"const title=nameOfCourt(f);recordCase(title,f.name,t.outcome);", "if(!parking&&t.plea163)recordCase('Findings',f.name,findings163(f));\n const title=nameOfCourt(f);recordCase(title,f.name,t.outcome);")
edit(1654,"pendingRuling(f)?'Decision due':f.late", "pendingRuling(f)?t.plea163==='study'?'Complete course by':'Decision due':f.late")
edit(1654,"pendingRuling(f)?'Decision '+dayStamp(f.ticket.filed)", "pendingRuling(f)?(f.ticket.plea163==='study'?'Course by ':'Decision ')+dayStamp(f.ticket.filed)")
edit(1581,"pendingRuling(f)?'Ruling pending':", "pendingRuling(f)?f.ticket.plea163==='study'?'Traffic school':'Ruling pending':")