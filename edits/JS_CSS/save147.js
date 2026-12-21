// Car paths, geometry, blinker timers and steering state are rebuilt on
// restore. Do not serialize a graph of those transient objects per vehicle.
const factory147=new WeakMap();
function savedCar147(c){
 const v={id:c.id,type:c.type,x:c.x,z:c.z,a:c.a,col:c.col,ix:c.ix,iz:c.iz};
 for(const k of ['own','ai','removed','stolen','stand','vacant','stored','patrol','loan','transient','serviceRide','offShift61','wasStand','local88','flooded','pilot','booking','returnKey','takenUntil','salt','claim','deck88','build','dust','tune','km','s','d','cruise'])if(c[k])v[k]=c[k];
 for(const k of ['hp','fuel','service'])if(c[k]!==100)v[k]=c[k];
 if(c.mods&&(c.own||Object.values(c.mods).some(Boolean)))v.mods=c.mods;
 if(c.own&&c.cargo)v.cargo=c.cargo;
 if(c.taking88)v.taking88={key:c.taking88.key,deck88:c.taking88.deck88};
 if(c.driver&&(c.pilot||c.serviceRide||c.booking||c.id===p.ride||!factory147.has(c.driver)||JSON.stringify(c.driver)!==factory147.get(c.driver)))v.driver=c.driver;
 return v
}
// One coalesced autosave, never a backlog. Snapshot the world at one
// instant and commit the immutable JSON in a separate idle task. A forced
// save, reload or world switch always wins over any outstanding callback.
let pending147=null,lastWrite147=-Infinity,warned147=false;
function cancel147(){
 const task=pending147;pending147=null;
 if(task){clearTimeout(task.timer);if(task.id!=null)window.cancelIdleCallback?.(task.id)}
}
function commit147(slot,body){
 const ok=store.set(slot,body);
 if(slot===AUTO){
  lastWrite147=performance.now();
  if(!ok&&!warned147)toast('Autosave is in memory only. Export a backup before leaving.','var(--gold)');
  warned147=!ok
 }
 return ok
}
function queueSave147(){
 if(pending147||watching||!playing||performance.now()-lastWrite147<3200)return;
 const task=pending147={world:G};
 const ready=()=>pending147===task&&G===task.world&&playing&&!watching&&!G.over;
 const idle=run=>{
  if(window.requestIdleCallback)task.id=requestIdleCallback(run,{timeout:950});
  else task.timer=setTimeout(run,23)
 };
 idle(()=>{
  if(!ready()||G.heat&&!inFacility()){if(task===pending147)pending147=null;return}
  if(isBroadcast43()){pending147=null;saveGame(AUTO,true);return}
  let body;
  try{body=encode147()}catch{pending147=null;saveTimer=26;toast('Could not save. Your previous save is intact.','var(--red)');return}
  saveTimer=0;
  idle(()=>{
   if(ready())commit147(AUTO,body);
   if(task===pending147)pending147=null
  })
 })
}
