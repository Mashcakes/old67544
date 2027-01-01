// The console edits the selected machine, not a detached copy of its OS.
const key686=u=>(u.pc?'pc:':'phone:')+u.id;
function awayText686(u){
 const saved=G.slots651?.left?.[u.id];
 return saved&&u.data.found121>=AWAY651?'Phone left behind · '+where651(saved.key)+'.':''
}
function powerEdit686(a){
 if(a.charge>=limit225({data:a}))a.cell397.portable=false;
 if(a===mapUnit160()){radar139.next=0;if(a.charge<1)cut673(a)}
}
function phoneOptions686(o,u,{quick}){
 const d=u.data,b=d.cell397,active=d===mapUnit160(),place=spareAt301(u),here=active&&d.found121<=now(),left=store651().left[u.id];
 const locked=p.q.length>0||!!dialogue?.phone||!!ringing292();
 const flag=(label,obj,k,extra)=>toggle(label,!!obj[k],v=>{obj[k]=v;if(extra)extra(v);refresh685(o)});
 const live=car(),ready=here&&port672(live),parked=ready&&abs(live.s)<.35;
 const usb=ready&&cord672(d,live),linked=ready&&linked287(live),from=source397(u);
 let h='';
 if(!active){
  const access=place===carried300()||place==='shelf'&&atShelf();
  h+=group371('Spare handset',access?'Switching moves the line. Files and saved cars stay on this device.':left?'Retrieve the handset from storage before switching.':'Switch from your bag or the home shelves.',action371(
   quick('Use this phone',()=>{if(switch301(u.id)){kit651().phone='pocket:0';radar139.next=0}},'phone',locked||!access),
   left?quick(canPack301()?'Recover spare to bag':'Recover spare to home',()=>recover685(o,'phone',u.id),'back',locked):
   place==='shelf'||place===carried300()?quick(place==='shelf'?'Pack spare · 1 L':'Store spare at home',()=>{d.place300=place==='shelf'?carried300():'shelf';kit651();burden652.at=-9},'bag',locked||place==='shelf'&&!canPack301()):''))
 }else if(left)h+=group371('Left behind',esc(where651(left.key)),action371(quick('Recover phone',()=>recover685(o,'phone',u.id),'back')));
 const resetPack=()=>{if(!d.power||b.bank<.01||d.charge>=limit225(u))b.portable=false};
 const source=from?names397[from]:d.charge<1?'Phone off':'On battery';
 h+=group371('Charging',esc(source)+' · '+limit225(u)+'% limit'+(d.power?' · SnapPack '+packLabel397(d):''),
  pair685(flag('Power saver',d,'save'),flag('Limit charge to 80%',d,'limit225',resetPack),flag('Charge over USB',b,'autoUSB'),flag('Charge while sleeping',b,'bed'),flag('Boost adapter',d,'adapter397'),flag('SnapPack',d,'power',resetPack))+
  (d.power?action371(quick('Refill pack',()=>b.bank=10,'bolt',b.bank>=10),quick('Empty pack',()=>{b.bank=0;resetPack()},'battery225',b.bank<=0),here?quick(b.portable?'Disconnect pack':'Connect pack',()=>connect397(u),'bolt',!b.portable&&(b.bank<.01||d.charge>=limit225(u)||!!live397())):''):''));
 const known=known672(d,live);
 const note=!active?'Only the active handset can connect.':!here?'Phone not with you.':!ready?'Sit in a car to connect.':CAR[live.type].n+' · '+(usb?'USB':linked?'Wireless':known?'Saved, disconnected':'Not connected')+(!parked?' · Stop to pair or plug in.':!powerCar397(live)?' · Ignition off.':'');
 h+=group371(name287(u)+' · Driver mode',esc(note),
  pair685(flag('Driver mode cable',d,'mount',on=>{if(!on)d.cord672=''}),flag('Driving Focus',d,'quiet287'),flag('Project to minimap',d,'project389'),flag('Do Not Disturb',d,'focus'))+
  (ready?action371(quick(known?'Reconnect':'Pair phone',()=>pair672(live,d),'signal',!parked||!linkable287(live)||wireless672(d,live)),quick(usb?'Unplug USB':'Plug in USB',()=>cable672(live,d),'bolt',!d.mount||!parked),quick('Disconnect',()=>disconnect672(d,live),'close',!usb&&!wireless672(d,live))):'')+
  (d.paired287||[]).map(key=>{const [,type,...plate]=key.split(':');return timeFact(CAR[+type]?.n||'Saved car',plate.join(':')+' · '+(d.paused672.includes(key)?'Disconnected':'Paired'))}).join('')+
  action371(quick('Forget paired cars',()=>{d.paired287=[];d.paused672=[]},'car',!d.paired287?.length),jump685(o,'slots685','Inventory slots')));
 return h
}
function addDevice686(o,quick){
 const models={};
 for(const pc of [false,true])for(const [id,v] of Object.entries(deviceLib(pc))){
  if(own(pc?G.modern.desks:G.modern.phones,id))continue;
  models[(pc?'pc:':'phone:')+id]=v[0]+' · '+v[1]
 }
 const key=own(models,o.new686)?o.new686:Object.keys(models)[0];if(!key)return '';
 const [kind,id]=key.split(':'),pc=kind==='pc',pack=pc?computerModels[id][2]==='book'&&fits300(id):canPack301();
 return group371('Add device','A new '+(pc?'computer':'spare phone')+' goes to '+(pack?'your bag.':'your home shelves.')+' Existing devices, files and purchases stay intact.',
  pick371(o,'new686','New device',models,key)+action371(quick('Add device',()=>{
   const table=pc?G.modern.desks:G.modern.phones;if(own(table,id))return;
   table[id]=loadMachine(null,pc);if(pc)deliver300(id,pack);else table[id].place300=pack&&canPack301()?carried300():'shelf';
   o.unit371=key;delete o.new686;kit651();burden652.at=-9
  },'plus',!!p.q.length)))
}
function device371(o,tools){
 tidy651();const {quick}=tools,units=[...Object.keys(G.modern.phones).map(id=>handUnit(false,id)),...units300()];
 const u=units.find(u=>key686(u)===o.unit371)||handUnit(),a=u.data,cell=u.pc?'cell269':'charge',active=a===mapUnit160();
 const held=cheats.bag371||active&&cheats.power108;
 const prep=n=>{a[cell]=n;if(!u.pc)powerEdit686(a)};
 let h=pick371(o,'unit371','My devices',Object.fromEntries(units.map(v=>[key686(v),v.model.n+(v.data===mapUnit160()?' · Active line':' · '+v.model.line)])),key686(u));
 h+=group371(esc(u.model.n),`${esc(u.model.line)} · ${u.pc?placeName300(u):location301(u)} · ${u.used} / ${u.space} GB`,
  (u.pc&&!book300(u)?'':held?timeFact('Battery','100% · Session cheat'):pack371(a,[[cell,'Battery · %']])+action371(quick('Full charge',()=>prep(100),'bolt'),quick('1% charge',()=>prep(1),'battery225'),quick('Drain battery',()=>prep(0),'battery225')))+
  toggle('Wi-Fi',a.wifi170!==false,v=>{a.wifi170=v;refresh685(o)})+`<p>${esc(a.apps.join(' · ')||'Built-in software only')}</p>`);
 h+=u.pc?device546(u):phoneOptions686(o,u,tools);
 return h+addDevice686(o,quick)
}
