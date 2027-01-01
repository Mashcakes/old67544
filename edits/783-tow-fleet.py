# Dispatch is now attached to a road vehicle, not an expiry timer. The desk
# still owns the fee, cancellation, impound, bus log and release policies.
unique690('function readTows163(g,raw){',part('recovery783.js')+'\n'+part('carrier783.js')+'\nfunction readTows163(g,raw){')
unique690('parked:{},jobs163:readTows163(g,v?.jobs163)', 'parked:{},posts783:bases783.map((_,i)=>readEnd783(v?.posts783?.[i])),jobs163:readTows163(g,v?.jobs163)')
unique690("kind,...(row.eta279?{eta279:num(row.eta279,g.link134.time,g.link134.time,g.link134.time+52)", "kind,shop783:!!row.shop783,run783:readRun783(row.run783,g),...(row.eta279?{eta279:num(row.eta279,g.link134.time,g.link134.time,g.link134.time+900)")
unique690('function savedCar147(c){', '''function savedCar147(c){
 // A lifted car is serialized once, at the source. Restore the carrier
 // from its saved service phase and distance, not from a new dispatch.
 if(c.freight783){const v={...c,...c.freight783,removed:false};delete v.freight783;return savedCar147(v)}''')
unique690('for(let k of [\'ai\',\'stolen\',\'removed\'', "if(v.freight783)v={...v,x:num(v.freight783.x,c.x),z:num(v.freight783.z,c.z),a:num(v.freight783.a,c.a),removed:false};\nif(v.freight783)Object.assign(c,{x:v.x,z:v.z,a:v.a});\nfor(let k of ['ai','stolen','removed'")
unique690(' jobs163().push(job);saveTimer=38;', ' jobs163().push(job);assign783(job,c);saveTimer=38;')
unique690(' jobs.push(a);saveTimer=38;hudTimer=0;', ' jobs.push(a);assign783(a,c);saveTimer=38;hudTimer=0;')
unique690('ticket:0,fee:0,hold:false});saveTimer=Math.max(saveTimer,30)', 'ticket:0,fee:0,hold:false});assign783(jobs163().at(-1),c);saveTimer=Math.max(saveTimer,30)')
unique690('if(G.municipal?.parking.jobs163?.some(t=>t.eta279&&!t.hold))dispatch163(parkingBook());','if(G.municipal?.parking.jobs163?.some(t=>!t.hold))dispatch163(parkingBook());')
unique690("  if(a.kind==='lane'){finish279(c,a,jobs,i);continue}","""  if(!c){jobs.splice(i,1);continue}
  const result=run783(c,a,data);if(!result)continue;
  if(result.cancel){jobs.splice(i,1);if(c.own)msg('Tow desk',vehicleTag(c)+' · '+result.cancel);saveTimer=38;continue}
  if(a.kind==='lane'){finish279(c,a,jobs,i,result);continue}""")
region711('  if(!eligible163(c)||dist(c,a)>1.5||a.kind!==\'home\'&&',"  let line='';\n  if(a.kind==='enforce')",'  a.due=t;\n')
unique690("    if(purse607()<a.fee)line='Pickup canceled · insufficient cash. No charge.';\n    else if(spend(a.fee,'Garage tow')){secure163(c);line='Delivered to home storage. Repairs are separate.'}","    secure163(c);line='Delivered to home storage. Repairs are separate.'")
unique690("const bay=bay163(c);if(bay){secure163(c,bay);line='Lane cleared", "const bay=result.bay;if(bay){secure163(c,bay);line='Lane cleared")
region711('function finish279(c,t,jobs,index){',' jobs.splice(index,1);\n const where=depot?', '''function finish279(c,t,jobs,index,result){
 if(result.yard)return haul639(c,t,jobs,index);
 const depot=c.type===18&&!c.own,spot=result.bay;
''')
region711('function haul639(c,t,jobs,index){',' jobs.splice(index,1);const near=!p.lot', 'function haul639(c,t,jobs,index){\n')
region711('function tow729(c){','function clock729(){', '''function tow729(c){
 const r=c.apron729;if(!r||!still729(c)||blocked729(c)||!unattended162(c))return false;
 const reason=names658[r.id][0]+' · 7-day pickup expired';
 const t={id:c.id,x:c.x,z:c.z,kind:c.own?'enforce':'report',start:now(),due:now()+.2,hold:false,fee:c.own?96:0,ticket:0,reason,shop783:true};
 jobs163().push(t);delete c.apron729;assign783(t,c);notify729(c,r,'Pickup expired. Carrier dispatched. Check Towing & impound.');return true
}
''')
unique690('const phase279=t=>t.eta279-sec134()<4?', 'const phase279=t=>t.run783?phase783(t):t.eta279-sec134()<4?')
unique690('function progress279(t){', 'function progress279(t){\n if(t.run783)return status783(t);')
unique690("timeFact(t.hold?'Lifted':'Pickup',dayStamp(pickupTime279(t)));", "timeFact(t.hold?'Lifted':t.run783?.phase>=2?'Delivery':'Pickup',dayStamp(pickupTime279(t)));")
unique690("  }else if(t.kind==='enforce')body+=", "  }else if(t.run783?.phase>=2)body+='<p>Secured for transport. Cargo stays with the vehicle.</p>';\n  else if(t.kind==='enforce')body+=")
unique690("if(call163(c)===t){jobs.splice(jobs.indexOf(t),1);", "if(call163(c)===t&&!(t.run783?.phase>=2)){jobs.splice(jobs.indexOf(t),1);")
unique690('function crew279(){\n for(const t of G.municipal?.parking.jobs163||[]){', '''function crew279(){
 carriers783();
 for(const t of G.municipal?.parking.jobs163||[]){
  if(t.run783?.phase!==1)continue;''')
unique690('const left=t.eta279?t.eta279-sec134():(t.due-now())/pickupRate279();', 'const left=t.run783?Math.max(0,8-t.run783.age):t.eta279?t.eta279-sec134():(t.due-now())/pickupRate279();')
unique690('const vehicleDrop=c=>c.bay710?', 'const vehicleDrop=c=>c.freight783?-c.lift783:c.bay710?')
unique690('if(!c.bench437)flat(0,.024-height702(c)-lift717', 'if(!c.bench437&&!c.freight783)flat(0,.024-height702(c)-lift717')
unique690('function index139(peopleToo){', '''function index139(peopleToo){
 if(!watching&&G.municipal?.parking?.jobs163?.length)for(const t of jobs163()){
  const car783=runs783.get(t)?.rig;if(car783&&!t.hold&&!car783.removed)cars139.add(car783)
 }''')
