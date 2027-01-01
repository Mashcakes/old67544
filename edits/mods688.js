// A single build sheet for the selected owned car, including stored cars.
// The driver's current vehicle and the garage selection can be different.
const owned688=c=>c.own&&!isOpenRide(c)&&(!c.removed||c.stored);
function why688(c){
 if(!owned688(c)||!G.cars.includes(c)||locked464(c)||inOtherUse(c)||c.flooded||c.claim)return 'This vehicle is in use or unavailable.';
 if(abs(c.s)>=.35)return 'Stop the car before changing parts.';
 if(p.q.length||G.rideJob||roadTrip()||parkAssist||washJob||exchange||playerStop()||inFacility())return 'Finish the current activity first.';
 return ''
}
function sync688(c){
 response508.delete(c);settle478(c);hudTimer=0;saveTimer=39
}
function part688(c,k,n){
 if(!Number.isInteger(n)||n<0||n>0&&!part501(c,k,n))return;
 if(k==='tune')c.tune=n;
 else if(['engine','tires','armor','audio','spoiler'].includes(k))(c.mods??={})[k]=k==='spoiler'?!!n:n;
 else rig(c)[k]=n
}
function swap688(c){
 const driver=car()===c&&driving;changeBox562(c);
 if(driver){ignition(c);driving.off=driver.off;if(driver.gear==='park')driving.gear='park'}
}
function mods688(o,{quick}){
 const cars=G.cars.filter(owned688),c=cars.find(v=>v.id===o.vehicle)||cars.find(v=>v===car())||cars[0];
 if(!c)return group371('No eligible car','Add or acquire a car to edit its parts. Open rides do not use this workshop.',action371(jump685(o,'auto','Add vehicle')));
 const key=c.id,b=rig(c),ev=electric(c),kit=kits562[c.type],gear=!!fitted562(c),why=why688(c),list=fitted501(c);
 let h=select('Vehicle to modify',key,Object.fromEntries(cars.map(v=>[v.id,CAR[v.type].n+' · '+plate62(v)+(v===car()?' · Current':v.stored?' · Stored':'')])),v=>{o.vehicle=+v;delete o.undo371;redraw()});
 h+=group371(esc(CAR[c.type].n),[boxName562(c),axle44(c),list.length?list.length+(list.length===1?' part':' parts'):'Stock parts'].map(esc).join(' · '),why?receipt685(why):'<p>Edits are immediate and free. Ordered parts stay on the home shelf or in transit.</p>');
 if(why)return h+sheet501(c);
 const change=(fn)=>v=>{if(why688(c))return;fn(v);sync688(c)};
 const field=(title,value,choices,fn)=>choose685(o,title,value,choices,change(fn));
 const names={tune:'Tuning',engine:ev?'Motor':'Engine',trans:'Drivetrain',power:ev?'Range':'Economy',brakes:'Brakes',chassis:'Suspension',tires:'Tire grade',armor:'Body armor',audio:'Audio',spoiler:'Spoiler'};
 const level=k=>field(names[k],levelOf501(c,k),['Factory',...shelf501(c,k).map(([n,brand],i)=>(i+1)+' · '+n+' · '+brand)],v=>part688(c,k,+v));
 const apply=fn=>{if(why688(c))return;fn();sync688(c);refresh685(o)};
 const flip=(name,k)=>toggle(name,!!b[k],v=>apply(()=>b[k]=v));
 const modes=modes502(c);if(own502(c)&&!modes.includes('custom'))modes.push('custom');
 h+=group371('Powertrain',gear?esc(kit.name)+' · original drivetrain upgrades are stored with the factory box.':'',pair685(level('tune'),level('engine'),level('trans'),level('power'),field('Drive mode',set502(c),Object.fromEntries(modes.map(id=>[id,label502(c,id)])),id=>setMode502(c,id)),ev?field('Regeneration',b.recovery,{coast:'Coast',normal:'Normal',high:'High'},v=>b.recovery=v):'')+
  (kit?action371(quick(gear?'Refit factory gearbox':'Fit manual gearbox',change(()=>swap688(c)),'gear')):''));
 if(own502(c)&&set502(c)==='custom')h+=group371(esc(own502(c))+' setup','',pair685(mixUI502(c,apply)));
 h+=group371('Running gear','Changing compound fits a fresh set of tires.',pair685(level('brakes'),level('chassis'),level('tires'),field('Tire compound',b.compound,Object.fromEntries(Object.entries(tires44).map(([k,[name]])=>[k,name])),k=>{if(k!==b.compound){b.compound=k;delete c.rubber295}}),flip('Quick steering rack','sportRack')));
 h+=group371('Body & cabin','',pair685(level('armor'),level('audio'),level('spoiler'),field('Wheel finish',b.wheel,['Silver','Graphite','Gold','Ivory','Red'],v=>b.wheel=+v),flip(roof44(c)?'Roof rails':c.type===29?'Bed cover':'Chin splitter','rack'),flip('Decal','decal')));
 const orders=(G.parts646?.list||[]).filter(v=>v.car===c.id);
 if(orders.length)h+=group371('Parts orders','Existing orders keep their prices. Return mismatched parts at the workbench.',orders.map(v=>timeFact(v.name,!fits646(c,v)?'No longer fits':v.ready>now()?'In transit':'Ready')).join('')+action371(quick('Deliver pending parts',change(()=>{for(const v of orders)if(v.ready>now()){v.ready=now();v.told=true}}),'box',!orders.some(v=>v.ready>now()))));
 const reset=()=>confirmBox('Restore factory parts?',CAR[c.type].n+' · Remove upgrades on both gearboxes and reset wheels, trim and driving mode. Paint, condition and orders are kept.',()=>{
  if(!why688(c)){
   if(fitted562(c))swap688(c);for(const k of Object.keys(names))part688(c,k,0);
   if(b.compound!=='touring')delete c.rubber295;
   const stock=readBuild();for(const k of ['stored562','compound','wheel','sportRack','rack','decal','mode','recovery','mix502'])b[k]=stock[k];sync688(c)
  }back()
 },'Restore parts');
 return h+group371('Installed equipment','',sheet501(c)+action371(btn('Restore factory parts',reset,'small',false,'reset180'),jump685(o,'auto','Garage & paint',()=>o.vehicle=key)))
}
