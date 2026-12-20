// One physical address per owned unit. Desktop and notebook slots never
// evict each other. A workstation keeps its number when the desk is moved.
const carried300=()=>`bag:${p.id}`;
const volume300=k=>({air:4,miniM:4,pro:7,slate:2}[k]||(computerModels[k][2]==='book'?3:16));
const book300=u=>u.model.os==='book';
const load300=()=>Object.entries(G.modern.desks).reduce((n,[id,d])=>n+(d.place300===carried300()?volume300(id):0),0);
function fits300(id){
 const liters=volume300(id);
 return load300()+liters<=bagTypes[G.carry.wear].space&&usedSpace(G.inv)+liters<=bagLimit()
}
function restore300(g,raw){
 const all=g.modern.desks,used=new Set();
 const legacy=computerModels[g.modern.pc][2]==='tower'?g.modern.pc:'harbor';
 for(const [id,d] of Object.entries(all)){
  const book=computerModels[id][2]==='book',key=raw?.desks?.[id]?.place300;
  let loc='shelf';
  if(typeof key==='string'){
   if(/^desk:[\w-]{1,36}:\d{1,3}$/.test(key)&&!used.has(key+book))loc=key;
   else if(key.startsWith('bag:')&&g.house.includes(key.slice(4)))loc=key
  }else if(id===legacy&&!used.has('desk:home:0false'))loc='desk:home:0';
  else if(book&&id===g.modern.pc&&bagTypes[g.carry.wear].space>=volume300(id)&&bagLimit(g.carry.wear,g.people[g.active].f)>=usedSpace(g.inv)+volume300(id))loc='bag:'+g.active;
  used.add(loc+book);d.place300=loc
 }
}
function units300(){return Object.keys(G.modern.desks).map(id=>handUnit(true,id))}
// Build history includes addresses, not disks. Undoing a remodel cannot
// restore spent battery, a previous file, or a computer carried elsewhere.
function mounts300(){
 return Object.fromEntries(Object.entries(G.modern.desks).filter(([,u])=>u.place300==='shelf'||u.place300?.startsWith('desk:home:')).map(([id,u])=>[id,u.place300]))
}
function undoMounts300(locations){
 for(const id in mounts300())if(locations?.[id])G.modern.desks[id].place300=locations[id]
}
function desks300(lot=p.lot){
 if(!lot)return [];
 const list=roomFurniture(lot).filter(f=>f.k==='desk'&&!f.prop);
 if(list.some(f=>f.station300==null)){
  const used=new Set(list.map(f=>f.station300));let i=0;
  for(const f of list)if(f.station300==null){while(used.has(i))i++;f.station300=i++}
 }
 return list
}
function reconcile300(){
 const used=new Set();
 for(const f of G.room.fs)if(f.k==='desk'&&f.station300!=null){
  if(used.has(f.station300))delete f.station300;else used.add(f.station300)
 }
 for(const d of Object.values(G.modern.desks))if(d.place300?.startsWith('desk:home:')&&!used.has(+d.place300.slice(10)))d.place300='shelf';
 for(const f of G.room.stock)if(f.k==='desk')delete f.station300;
 desks300(homeId())
}
function deskPlace300(f){
 if(!p?.lot||f?.k!=='desk'||f.prop||!G?.modern||!(residing246(p.lot)||holdsKey(p.lot)))return '';
 return desks300().includes(f)?`desk:${p.lot===homeId()?'home':p.lot}:${f.station300}`:''
}
function mounted300(f,book){
 const key=deskPlace300(f);if(!key)return;
 const id=Object.keys(G.modern.desks).find(id=>G.modern.desks[id].place300===key&&(computerModels[id][2]==='book')===book);
 if(id)return handUnit(true,id)
}
function placed300(u){
 const spot=u.data.place300;if(!p.lot||!spot?.startsWith('desk:'))return null;
 const f=desks300().find(f=>f.station300===Number(spot.split(':')[2]));return f&&deskPlace300(f)===spot?f:null
}
function missing300(key){
 if(!key?.startsWith('desk:'))return false;
 const [,floor,n]=key.split(':'),id=floor==='home'?homeId():floor;
 return !L[id]||!residing246(id)&&!holdsKey(id)||!desks300(id).some(f=>f.station300===+n)
}
function spot300(u){
 const key=u.data.place300;
 if(key?.startsWith('bag:')&&!G.house.includes(key.slice(4))||missing300(key))return 'shelf';
 return key||'shelf'
}
function present300(u){
 return !!u?.data&&(u.data.place300===carried300()||!!placed300(u)||atShelf()&&spot300(u)==='shelf')
}
function workAt300(u){
 const f=placed300(u);if(f)return workingDesk(f)?f:null;
 if(!book300(u)||u.data.place300!==carried300()||!workingDesk())return null;
 return desks300().filter(d=>workingDesk(d)&&!mounted300(d,true)).sort((a,b)=>dist(p,furnPos(a))-dist(p,furnPos(b)))[0]||null
}
function onDesk300(u,f){
 return placed300(u)===f||book300(u)&&u.data.place300===carried300()&&workingDesk(f)&&!mounted300(f,true)
}
function deskUnit300(f){
 const all=units300().filter(u=>onDesk300(u,f)&&usable300(u));
 return all.find(u=>G.modern.pc===u.id)||all[0]
}
function power300(u){
 if(!u?.data)return false;
 const f=placed300(u);if(f)return workingDesk(f);
 return book300(u)&&u.data.place300===carried300()&&!!(plugAtHome()||techAt()||workingDesk())
}
function usable300(u){
 if(!u?.data||!p||p.ride||swimming()||inFacility())return false;
 const f=placed300(u);
 if(!book300(u))return !!f&&workingDesk(f);
 if(!f&&u.data.place300!==carried300()||f&&f.condition<=0)return false;
 return u.data.cell269>2||power300(u)
}
function placeName300(u){
 const key=spot300(u);
 if(key==='shelf')return 'Home shelves';
 if(key===carried300())return book300(u)?'In your bag':'Boxed in your bag';
 if(key.startsWith('bag:'))return esc(shortName(G.people[key.slice(4)]))+'’s bag';
 const [,floor,n]=key.split(':');return (floor==='home'?'Home':esc(L[floor]?.n||'Residence'))+' · Desk '+(+n+1)
}
function select300(k){
 if(!G.modern.desks[k]||G.modern.pc===k)return;
 // A suspended OS window may not escape onto the next device's disk.
 const start=ui.findIndex(t=>t.id==='computer'&&t.arg.device83);
 if(start>=0&&current().id!=='computer')ui.splice(start,ui.length-start-1);
 G.modern.pc=k;saveTimer=38;hudTimer=0
}
function use300(k,action='open'){
 if(!G.modern.desks[k])return;
 const u=handUnit(true,k);
 if(!present300(u)||action!=='hardware'&&!usable300(u))return show('devices',{pc:true,unit:k});
 if(p.q.some(v=>v.live?.pc269||v.live?.beacon?.device==='pc'))return toast('Finish the computer session first.');
 select300(k);
 if(action==='hardware')return openRig269(u);
 if(action==='cloud')return show('myCloud',{pc:true});
 if(action==='boot')return show('boot270',{id:k,pc:true});
 if(action==='queue')return storeShortcut83();
 show('computer',{desk:!!workAt300(u)})
}
function purchase300(k,a,price){
 const pack=a.os==='book'&&fits300(k),text=pack?'Pack it in your bag · '+volume300(k)+' L.':(a.os==='book'?'No bag space. ':'')+'Delivery to your home shelves is included.';
 confirmBox('Buy '+a.n+'?',money(price)+' · '+text+' Your current setup and files stay where they are.',()=>serviceInstall(a.n,price,()=>{
  G.modern.desks[k]=loadMachine(null,true);deliver300(k,pack)
 },'devices',{pc:true,unit:k}),'Buy & set up')
}
function deliver300(id,pack){
 const u=handUnit(true,id);u.data.place300=pack&&fits300(id)?carried300():'shelf';
 pairDesktop43(id);msg('Device setup',u.model.n+' · '+placeName300(u)+'. '+(u.data.place300==='shelf'?'Open Home shelves to pack or install it.':'Open it from Inventory.'));hudTimer=0;saveTimer=38
}
function move300(o,u,to){
 const nowAt=spot300(u),n=volume300(u.id),book=book300(u),busy=p.q.length||exchange||p.ride||G.heat||G.surrender;
 if(busy||!present300(u)||G.modern.desks[u.id]!==u.data)return toast('Finish your activity or return to this computer first.');
 if(to==='bag'){
  if(!fits300(u.id))return toast('Make '+n+' L of room in a bag first.');
  u.data.place300=carried300()
 }else if(to==='shelf'){
  if(!atShelf())return;u.data.place300='shelf'
 }else{
  const destination=deskPlace300(to);
  if(!destination||to.condition<=0||mounted300(to,book))return toast('Choose an available desk.');
  u.data.place300=destination
 }
 if(u.data.place300===nowAt)return;
 saveTimer=39;hudTimer=0;o.unit=u.id;useHands('packUp',1.5);redraw(true);toast(u.model.n+' · '+placeName300(u))
}
function deskButtons300(f){
 const at=[mounted300(f,false),mounted300(f,true)].filter(Boolean),pack=units300().filter(u=>book300(u)&&u.data.place300===carried300());
 const list=at.concat(pack);
 return list.map(u=>btn('Use '+u.model.n,()=>use300(u.id),'fill',!usable300(u),'desktop')).join('')+btn('Manage this desk',()=>show('devices',{pc:true,desk300:roomFurniture().indexOf(f),unit:list[0]?.id}),'fill',false,'tool')
}
function carryLinks300(){
 if(!load300())return '';
 return units300().filter(u=>u.data.place300===carried300()).map(u=>tile('desktop',u.model.n,(book300(u)?Math.floor(u.data.cell269)+'% battery':'Boxed desktop')+' · '+volume300(u.id)+' L',()=>use300(u.id),tag(usable300(u)?'Open':'Details'))).join('')
}
function shelf300(){
 const list=units300().filter(u=>spot300(u)==='shelf'),n=load300()-packed301();
 if(!list.length&&!n)return '';
 return tile('desktop','Computer storage',list.length+' on shelves · '+n+' L carried',()=>show('devices',{pc:true,unit:list[0]?.id}))
}
function placements300(o,u){
 const where=spot300(u),inBag=where===carried300(),shelf=where==='shelf',book=book300(u),n=volume300(u.id),fits=fits300(u.id),here=present300(u);
 const powers=usable300(u),selection=o.desk300!=null?roomFurniture()[o.desk300]:null;
 let note='',items='';
 if(!here){
  if(where.startsWith('bag:'))note='Stored with another household member. Switch residents to unpack it.';
  else {note='Return to '+placeName300(u)+' to use or move this computer.';const f=where.split(':')[1];items=btn('Directions',()=>openMap(f&&f!=='home'?f:homeId()),'small',false,'pin')}
 }else{
  if(powers)items+=btn(book?'Open notebook':'Use computer',()=>use300(u.id),'primary grow',false,'desktop');
  if(!inBag){items+=btn('Pack · '+n+' L',()=>move300(o,u,'bag'),'grow',!fits||!!p.q.length,'bag');if(!fits)note='Packing needs '+n+' L in a bag. Free up space or wear a larger bag.'}
  if(!shelf&&atShelf())items+=btn('Store on shelf',()=>move300(o,u,'shelf'),'grow',!!p.q.length,'box');
  const desks=desks300().filter(f=>deskPlace300(f)&&(!selection||f===selection));
  for(const f of desks){
   const at=mounted300(f,book);if(at?.id===u.id)continue;
   const label=(book?'Place':'Set up')+' on desk'+(desks.length>1?' '+(f.station300+1):'');
   if(at){if(!note)note='Store '+at.model.n+' first to free its '+(book?'notebook':'desktop')+' space.';continue}
   items+=btn(label,()=>move300(o,u,f),'grow',f.condition<=0||!!p.q.length,'desktop')
  }
  if(!powers&&!note)note=shelf||!book&&inBag?(book?'Pack it or place it on a desk.':desks.length?'Set up this desktop at a desk.':'A working desk is required.'):book&&u.data.cell269<=2?'Battery empty. Connect to power.':'Check desk condition and electricity.';
  if(powers)items+=btn(osTitle43(osOf43(u)),()=>use300(u.id,'cloud'),'grow',false,'cloud')
 }
 return `<div class="actions moves300">${items}</div>${note?`<p>${note}</p>`:''}`
}
function machines300(o){
 const all=units300(),u=all.find(v=>v.id===o.unit)||all.find(usable300)||handUnit(true),a=u.model,b=book300(u),present=present300(u),powered=usable300(u),n=pending235(u).length;
 o.unit=u.id;
 const nav=tabs({phone:'Phones',pc:'Computers'},'pc',k=>{o.pc=k==='pc';redraw()});
 const pick=all.map(v=>`<button class="pick300" aria-pressed="${v.id===u.id}" style="--tone:${v.model.color}" ${action(()=>{o.unit=v.id;redraw(true)})}><span>${machineDrawing(v.model)}</span><span><b>${v.model.n}</b><small>${placeName300(v)}</small></span>${v.id===u.id?ic('check',17):ic('right',15)}</button>`).join('');
 const status=powered?net269(u):'Not in use';
 const head=`<section class="unit300" style="--tone:${a.color}"><div><div class="drawing300">${machineDrawing(a)}</div><div><small>${b?'Notebook':'Desktop'} · ${a.line}</small><h2>${a.n}</h2><span>${b?Math.floor(u.data.cell269)+'% · ':''}${status}</span></div></div><strong>${ic(u.data.place300===carried300()?'bag':'box',16)} ${placeName300(u)}</strong><small>${specLine269(u)}</small>${storageStrip(u)}${placements300(o,u)}</section>`;
 let links=present?tile('tool',b?'Notebook hardware':'Computer hardware',b?'Power, network & upgrades':'Parts, compatibility & service',()=>use300(u.id,'hardware')):'';
 if(powered&&winModel270(u))links+=tile('frond270',fern270(u)?'WinBox 11':'Fernix Coast',u.data.dual270?'Restart on shared drive':'Install beside WinBox · 3 GB',()=>use300(u.id,'boot'));
 if(n)links+=tile('download',n+' software download'+(n===1?'':'s'),!powered||G.modern.pc!==u.id?'Sleeping · Open to resume':installed235(u),()=>use300(u.id,'queue'),'',!powered);
 const desk=o.desk300!=null?roomFurniture()[o.desk300]:null;
 const hint=deskPlace300(desk)?'Desk '+(desk.station300+1)+' · Room for one desktop and one notebook':o.workshop?'Workshop · Select a computer to service':load300()+' L carried · '+Math.max(0,bagLimit()-usedSpace(G.inv))+' L free';
 return panel('My devices',money(G.cash)+' · '+esc(techAt()?.n||homeLot().n),nav+`<div class="devices300"><div class="between"><h3>Your computers</h3><small>${all.length}</small></div><p>${hint}</p><div class="picks300">${pick}</div>${head}${links}</div>`,btn('Back',back)+btn('Browse models',()=>openDeviceShop(true),'grow primary',false,'bag'),'narrow','desktop')
}
