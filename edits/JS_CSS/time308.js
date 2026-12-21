// Store only preference minutes and source IDs. Re-resolve the actual
// itinerary on open so an edited date, role or location never leaves a copy.
function read308(list){
 const seen=new Set();return arr(list).filter(v=>{
  if(!v||typeof v.id!=='string'||seen.has(v.id))return false;seen.add(v.id);return true
 }).slice(-8).map(v=>{
  const start=int(v.start,420,0,1350),end=int(v.end,1320,start+60,1439);
  return {id:text(v.id,'',32),start,end,mode:v.mode==='walk'?'walk':'drive',buffer:int(v.buffer,5,0,60),blocks:arr(v.blocks).filter(r=>typeof r?.source==='string'&&r.source.length<=160).slice(-96).map(r=>({source:r.source,day:int(r.day,1,1,100000),at:int(r.at,420,0,1439),len:int(r.len,30,1,240)}))}
 })
}
function diary308(){
 const book=G.diary227.time308??=[];let v=book.find(x=>x.id===p.id);
 if(!v){v=read308([{id:p.id}])[0];book.push(v);if(book.length>8)book.shift()}
 return v
}
const minute308=h=>Math.round(mod(h,24)*60);
const time308=m=>plannerClock227(m/60);
const length308=m=>m>0?spanLabel(m/60):'0 min';
function reserved308(t,d){
 const r=G.diary227.time308?.find(v=>v.id===p.id)?.blocks.find(v=>v.day===d&&v.source===stamp272(t));
 return r?' · Planned '+time308(r.at)+' – '+time308(r.at+r.len):''
}
// The in-world clock advances at timeScale/120 hours per simulated second.
// Estimate in game minutes, not real-world travel time. No fare or GPS write.
function trip308(v,from,to,m,day){
 if(!from||!to||from===to)return {mins:0,meters:0};
 const a=from.entry||from,b=to.entry||to;
 if(dist(a,b)<12)return {mins:0,meters:0};
 const meters=Math.round(Math.max(dist(a,b),routeLen(a,b)));
 const rush=mod(day-1,7)<5&&(m>=420&&m<555||m>=960&&m<1110),walk=v.mode==='walk';
 const pace=walk?3.8*walkRate(p.f,false)*(1+.014*p.skills.body):rush?6.8:9.6;
 const mins=Math.ceil(meters/Math.max(1,pace)*(day===G.day&&G.weather==='Rain'?1.2:1)*opt.timeScale/2)+(walk?0:3)+v.buffer;
 return {mins,meters}
}
function plan308(day,exclude=''){
 const v=diary308(),nowMinute=day===G.day?Math.floor(G.h*60+1e-5):-1,start=Math.max(v.start,nowMinute+1),end=v.end;
 const items=[],fixed=[],choose=[],base=day===G.day?outside():homeLot(),zero=(day-1)*24;
 for(const t of dailySlots(day)){
  if(['wake292','invitation','memory227'].includes(t.kind)||t.key==='closed297')continue;
  const task=t.key.startsWith('remind:')?G.diary227.events.find(e=>t.key==='remind:'+e.id&&e.task291):null;
  const from=Math.round((t.from-zero)*60),to=Math.round((t.to-zero)*60),source=stamp272(t);
  const shift=t.key==='shift',duty=shift||t.key==='parole',optIn=['happening','event','elective','union66'].includes(t.key)||t.kind==='feast297';
  if(t.key==='parole'&&p!==main()||t.kind==='feast297'&&(!G.flags.socialEvents||visited297(occasion297(day,t.key.slice(8)))))continue;
  const canPlan=!!(task||duty||optIn);
  if(!canPlan&&!['personal227','social'].includes(t.kind)&&!/^class\d|^(team|fixture|casting|concert|trial140|cheer128|league141)$/.test(t.key))continue;
  if(!canPlan&&(to-from>840||to<=from))continue;
  const reserve=canPlan&&v.blocks.find(r=>r.day===day&&r.source===source);
  const len=shift?240:t.key==='parole'?15:task?reserve?.len||30:to-from;
  const at=reserve?reserve.at:from,finish=at+len;
  const row={source,t,from,to,at,len,finish,task,shift,duty,optIn,reserve,canPlan,l:t.l,kind:task?'task':duty?'duty':optIn?'local':'date'};
  items.push(row);
  if(source===exclude)continue;
  if(canPlan&&!reserve){if(task||to>nowMinute)choose.push(row);continue}
  fixed.push(row)
 }
 fixed.sort((a,b)=>a.at-b.at||a.finish-b.finish);
 choose.sort((a,b)=>+b.duty-+a.duty||+!!b.task-+!!a.task||a.from-b.from);
 let last=base,until=nowMinute,cursor=start,free=0,travel=0,conflicts=0;const gaps=[];
 for(const r of fixed){
  r.past=r.finish<=nowMinute;r.here=r.at<=nowMinute&&!r.past;
  r.trip=!r.past&&!r.here?trip308(v,last,r.l,r.at,day):{meters:0,mins:0};
  r.depart=r.at-r.trip.mins;r.short=!r.past&&(!r.here||until>nowMinute)?Math.max(0,until-r.depart):0;
  if(r.short)conflicts++;
  if(!r.past){if(r.l)last=r.l;until=Math.max(until,r.finish);travel+=r.trip.mins}
  if(r.depart>cursor&&cursor<end){const stop=Math.min(r.depart,end);gaps.push([cursor,stop]);free+=stop-cursor}
  cursor=Math.max(cursor,r.finish)
 }
 if(cursor<end){gaps.push([cursor,end]);free+=end-cursor}
 return {v,day,nowMinute,start,end,items,fixed,choose,base,free,gaps,travel,conflicts}
}
// A candidate must leave room to get both to it and to the next stop.
// A task without a location stays at the preceding address.
function openings308(data,target,len){
 const {v,day,nowMinute,start,end,base,fixed}=data;
 const min=target?.duty||target?.optIn?target.from:0,max=target?.duty?target.to-1:target?.optIn?target.from:1439;
 const gaps=[];let at=start,origin=base;
 for(const r of [...fixed,null]){
  if(r?.past)continue;
  const l=target?.l||origin;
  const before=trip308(v,origin,l,Math.max(at,min),day),after=r?trip308(v,l,r.l,r.at,day):{mins:0};
  const lo=Math.max(min,at+before.mins,nowMinute+1),hi=Math.min(max,end-len,r?r.at-after.mins-len:end-len);
  if(lo<=hi){const next=Math.ceil(lo/5)*5;gaps.push({lo,hi,at:next<=hi?next:lo,before})}
  if(r){at=Math.max(at,r.finish);if(r.l)origin=r.l}
 }
 return gaps
}
