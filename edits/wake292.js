// The event time is an absolute city hour. Using a half-open interval
// catches midnight, fractional advances and save/load on the minute.
const tones292=['Sunrise','Pulse','Chime'];
function load292(list){
 return arr(list).filter(r=>Number.isInteger(r?.minute)&&r.minute>=0&&r.minute<=1439&&Number.isInteger(r.day)).slice(-24).map(r=>({
  name:text(r.name,'Alarm',38)||'Alarm',owner:text(r.owner,'me',32),day:int(r.day,1,1,100000),enabled:!!r.enabled,mask:int(r.mask,0,0,127),minute:r.minute,
  tone:int(r.tone,0,0,2),wait:[0,5,9,10,15].includes(r.wait)?r.wait:9,sent:int(r.sent,0,0,100000),snooze:num(r.snooze,0,0,2400000),ring:num(r.ring,0,0,2400000)
 }))
}
const alarms292=()=>G.modern.phones[G.modern.phone].alarms292??=[];
const ready292=()=>{const d=G.modern.phones[G.modern.phone];return d.charge>=1&&!(d.found121>now())&&!watching};
const moment292=(r,d)=>(d-1)*24+r.minute/60;
const runs292=(r,d)=>r.enabled&&d>=r.day&&d>r.sent&&(r.mask?!!(r.mask&1<<mod(d-1,7)):d===r.day);
function following292(r){
 let at=r.snooze>now()+1e-8?r.snooze:Infinity;
 if(r.enabled)for(let d=Math.max(G.day,r.day);d<=Math.max(G.day,r.day)+7&&d<=100000;d++){
  if(runs292(r,d)&&moment292(r,d)>now()+1e-8){at=Math.min(at,moment292(r,d));break}
 }
 return at
}
function next292(){
 let alarm=null;
 for(const row of alarms292())if(row.owner===p.id){const at=following292(row);if(at<(alarm?.at??Infinity))alarm={at,row}}
 return alarm
}
function days292(n,add){
 if(n<G.day)return;
 for(const r of alarms292())if(r.owner===p.id){
  const push=h=>add('wake292',r.name,'clock',h,h+.016,'Clock · '+tones292[r.tone],()=>show('clock292',{row:r}),'','wake292');
  if(runs292(r,n)&&moment292(r,n)>now())push(r.minute/60);
  if(r.snooze>now()&&forDay(r.snooze)===n)push(mod(r.snooze,24))
 }
}
function tick292(dt){
 const end=now()+1e-8,begin=end-dt;
 for(const r of alarms292()){
  if(r.owner!==p.id)continue;
  if(r.ring&&r.ring+.25<end)r.ring=0;
  const n=Math.floor((end-r.minute/60)/24)+1,t=moment292(r,n);
  if(r.enabled&&!r.mask&&moment292(r,r.day)<=begin)r.enabled=false;
  const snooze=r.snooze>begin&&r.snooze<=end?r.snooze:0;
  if(r.snooze&&r.snooze<=end)r.snooze=0;
  if(!snooze){
   if(!runs292(r,n))continue;
   if(!r.mask)r.enabled=false;
   r.sent=n;if(t<=begin)continue
  }
  const at=snooze||t,powered=ready292();
  r.ring=powered?at:0;saveTimer=38;hudTimer=0;
  msg('Clock',(powered?'':'Missed · ')+r.name+' · '+stamp232(at)+(powered?'':' · Phone unavailable'));
  const m=G.messages.at(-1);m.day=forDay(at);m.hour=mod(at,24)
 }
}
function ringing292(){return alarms292().find(r=>r.owner===p.id&&r.ring&&r.ring<=now()+1e-7&&r.ring+.25>now())}
function play292(n){Sound.play(['rise292','pulse292','bell135'][n])}
let lastRing292=null;
function showWake292(){
 const el=$('wake292'),r=ringing292();
 if(!r||!ready292()||live134()||isBroadcast43()||live128()||liveMatch()){
  if(!el.hidden){el.hidden=true;el.replaceChildren()}
  lastRing292=null;return
 }
 if(lastRing292?.r!==r||lastRing292.at!==r.ring){
  lastRing292={r,at:r.ring,play:0,count:0};el.hidden=false;
  el.innerHTML=`<div>${ic('clock',16)}<b>${esc(r.name)}</b><time>${deviceTime237(r.ring,handUnit())}</time></div><div>${r.wait?`<button data-wake292="later" aria-label="Snooze ${r.wait} minutes">Snooze <small>${r.wait}m</small></button>`:''}<button data-wake292="stop" aria-label="Dismiss alarm">Stop</button></div>`
 }
 if(!ui.length&&lastRing292.count<4&&realTime>=lastRing292.play){lastRing292.play=realTime+2.22;lastRing292.count++;play292(r.tone)}
}
function answer292(v,r=ringing292()){
 if(!r||!r.ring)return;
 r.ring=0;if(v==='later'&&r.wait)r.snooze=now()+r.wait/60;
 saveTimer=38;hudTimer=0;showWake292();if(ui.length)redraw(true)
}
