paths.lock737='M5 10H19V21H5ZM8 10V7a4 4 0 1 1 8 0V10M12 15v2';
paths.open737='M5 10H19V21H5ZM8 10V7a4 4 0 1 1 8 0M12 15v2';
const owner737=c=>G.people[c.record722?.holder]?.f.name||p.f.name;
function nextPlate737(c){
 let i=hash652(plate62(c)+'@'+G.day+'@'+G.seed)%100000;
 const plates=new Set(G.cars.map(plate62));
 while(plates.has('PC '+String(i).padStart(5,'0')))i=(i+1)%100000;
 return 'PC '+String(i).padStart(5,'0')
}
function writePlate737(c,plate,record=c.record722||{status:c.own?'official':'plate'}){
 const old=key287(c);c.record722={...record,plate};const next=key287(c);
 // A different plate doesn't change the radio or the car's permanent ID.
 for(const d of Object.values(G.modern.phones)){
  for(const field of ['paired287','paused672'])if(d[field]?.includes(old))d[field]=[...new Set(d[field].map(k=>k===old?next:k))];
  if(d.cord672===old)d.cord672=next
 }
 hudTimer=0;saveTimer=39
}
function recordButton737(o,c){
 return cab736(c)?jump685(o,'title737','Plates & keys',()=>{o.title737=c.id;delete o.note737}):''
}
function spawnButtons737(o,type,quick,off,placed){
 const full=off||G.cars.length>=388,valid=cab736({type}),last=G.cars.find(c=>c.id===o.last737&&!c.removed);
 const status=last&&(last.own?'Registered to '+esc(owner737(last)):(unlatched730(last)?'Unlocked':'Locked')+(spare736(last)?.at===glove736(last)?' · Key in glove box':''));
 const removed=o.removed737==null?'':receipt685(o.removed737?o.removed737+' placed vehicle'+(o.removed737===1?'':'s')+' removed.':'Get out and park before removing the vehicle.');
 return `<div class="actions spawn737">${quick('Park one here',()=>addCar465(o,false),'car',full)}${quick('Spawn unlocked',()=>addCar465(o,false,true),'key',full||!valid)}${quick('Park one here · mine',()=>addCar465(o,true),'plus',full)}${quick('Remove placed'+(placed?' · '+placed:''),clear465,'close',!placed)}</div>`+
 (last&&cab736(last)?`<div class="row685 latest737"><div role="status"><b>${esc(vehicleTag(last))}</b><small>${status} · ${Math.round(dist(last,p))} m away</small></div>${recordButton737(o,last)}</div>`:'')+removed+
 `<p class="hint371">${valid?'Spawn unlocked leaves a key in the glove box. The car isn’t yours.':'Choose a civilian car with a glove box to spawn unlocked.'} Remove placed only affects unowned vehicles placed this session.</p>`
}
function reason737(c){
 if(!G.cars.includes(c)||!cab736(c)||!civil722(c)||locked464(c)||c.claim||c.deck88||c.valet483||c.pilot||occupiedCar(c)||c.removed&&!c.stored&&!here710(c)||G.house.some(id=>id!==p.id&&G.people[id]?.ride===c.id))return 'Vehicle unavailable.';
 if(c.order702||exchange?.c===c||roll710?.c===c||abs(c.s)>.25)return 'Park and finish any work in progress first.';
 if(c.record722?.due||trust732().run?.id===c.id||call163(c))return 'An active review or recovery blocks changes.';
 return ''
}
function register737(c){
 if(reason737(c)||c.own||trust732().cars.some(q=>q.id===c.id))return false;
 c.record722={plate:plate62(c),status:'official',holder:p.id};
 c.own=true;c.stolen=false;delete c.theft594;made465.delete(c.id);
 G.municipal.fleet[c.id]=G.day+27;issue736(c);
 recordCase('Registration',vehicleTag(c),'Listed to '+p.f.name);return true
}
function titles737(o,{quick}){
 const list=G.cars.filter(c=>cab736(c)&&!locked464(c)&&!c.pilot&&(!c.removed||c.stored||here710(c))&&(c.own||made465.has(c.id)||car()===c||here710(c)||!p.lot&&dist(c,p)<=32));
 list.sort((a,b)=>dist(a,p)-dist(b,p));
 const c=list.find(v=>v.id===o.title737)||list.find(v=>v===car())||list[0];
 if(!c)return group371('No vehicle in reach','Stand near a civilian car or place one outside.',action371(jump685(o,'spawn465')));
 const choose=select('Vehicle',c.id,Object.fromEntries(list.map(v=>[v.id,vehicleTag(v)+(v===car()?' · Current':v.stored?' · Stored':v.own?' · Yours':' · '+Math.round(dist(v,p))+' m')])),v=>{o.title737=+v;delete o.note737;delete o.undo371;redraw(true)});
 const why=reason737(c),plate=plate62(c),name=c.own?owner737(c):'Other owner',lien=trust732().cars.some(q=>q.id===c.id);
 const act=(name,fn,icon,off=false)=>quick(name,()=>{o.note737={id:c.id,text:reason737(c)||fn()}},icon,off);
 const register=c.own||why?'':act('Register to me',()=>{if(!register737(c))return 'Registration unavailable.';o.vehicle=c.id;return 'Registered to '+p.f.name+' · Keys issued.'},'file',lien);
 const title=`<div class="identity737"><div class="plate737"><small>Palmera</small><b>${plate}</b></div><div><strong>${esc(name)}</strong><small>${c.own?esc(termText(vehicleTerm(c))):lien?'Active financing':'Not in your garage'}</small></div>${register}</div>`;
 if(why)return choose+group371('Vehicle record','',title+receipt685(why));
 const change=value=>{
  if(!/^\d{1,5}$/.test(value))return 'Use one to five digits.';
  const next='PC '+value.padStart(5,'0');
  if(next===plate)return 'This is the current number.';
  if(G.cars.some(v=>plate62(v)===next))return 'That plate is already assigned.';
  writePlate737(c,next);return 'Plate updated · '+next
 };
 const edit=`<div class="number737"><label class="field"><span>Plate number · PC</span><input type="text" inputmode="numeric" autocomplete="off" id="number737" maxlength="5" value="${plate.slice(3)}"></label><button type="button" id="apply737" class="btn small primary" ${action(()=>{o.note737={id:c.id,text:reason737(c)||change($('number737').value.trim())};refresh685(o)})}>Apply plate</button>${act('Random plate',()=>change(nextPlate737(c).slice(3)),'reset180')}</div>`;
 const key=c.own?find652('car',c.id):spare736(c),inside=key?.at===glove736(c),held=!!key&&on652(key),open=unlatched730(c);
 const location=inside?'In glove box':held?'With you':!key?'Not present':whereIs652(key);
 const move=(at,msg)=>()=>placeKey736(c,at)?msg:'No room for another key.';
 return choose+group371('Vehicle record','',title+edit+'<p>Changing a plate doesn’t transfer ownership or clear reports.</p>')+
 (o.note737?.id===c.id?receipt685(o.note737.text):'')+
 group371('Access','',`<div class="access737">${timeFact('Doors',open?'Unlocked':'Locked')}${timeFact('Ignition key',location)}</div>`+
 action371(act(open?'Lock doors':'Unlock doors',()=>{if(open)relock730(c);else (c.sec730??={}).open736=true;return open?'Doors locked.':'Doors unlocked.'},open?'lock737':'open737',car()===c),
 act('Key to glove box',move(glove736(c),'Key placed in the glove box.'),'box',inside||car()===c),act('Give keys',move(me652('pocket:0'),'Keys in your pocket.'),'key',held))+
 '<p>Keys open locked doors. Moving the key doesn’t change the locks.</p>')+action371(jump685(o,'spawn465'),c.own?jump685(o,'mods688','Modify this car',()=>o.vehicle=c.id):'')
}
