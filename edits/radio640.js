// 640 · Live radio. A phone stream of the open channels, as in much of
// California in 2026: fire, medical and police dispatch can be heard, while
// names and plates go over an encrypted channel. It repeats only what a
// dispatcher has actually been told, a few seconds late, and never says who a
// search is for, how big it is or that it has ended. A patrol car you are
// sitting in has the full police radio, including the details.
let heard640={city:null,on:'',seen:new Set(),queue:[],at:-9,clock:0};
const radio640=()=>G.radio640??={on:false,log:[]};
function read640(raw){
 return {on:raw?.on===true,log:arr(raw?.log).filter(v=>v&&v.s).slice(0,14).map(v=>({at:num(v.at,0,0,1e8),ch:['Police','Fire','Medical','Roads'].includes(v.ch)?v.ch:'Police',s:text(v.s,'',150)})).filter(v=>v.s)}
}
const cruiser640=()=>car()?.type===8;
const listening640=()=>!G||!p||watching||inFacility()?'':cruiser640()?'cruiser':radio640().on&&handUnit().data.charge>=2&&!(handUnit().data.found121>now())?'phone':'';
// Everything on the air right now, each with a key that stays the same.
function air640(){
 const out=[];
 for(const e of G.local.log){
  if(!e.reported||e.pending||e.citation||!e.kind)continue;
  out.push({k:'e'+e.id,ch:'Police',e,s:e.kind.split(' · ')[0]+' reported, '+(e.area||district(e.x,e.z))})
 }
 for(const [k,v] of runs201)if(!v.q.board557)out.push({k:'m'+k+':'+(v.q.at316??v.q.car557)+':'+v.q.x.toFixed(0),ch:'Medical',s:'Medic '+v.q.unit316+' responding, '+district(v.q.x,v.q.z)+(v.a===p?', your call':/ill/.test(v.q.reason)?', sick person':', injured person')});
 const f=G.fire289?.call;if(f&&f.kind!=='drill'&&f.phase>0&&f.phase<5)out.push({k:'f'+f.number,ch:'Fire',s:'Engine 4 responding, '+title289(f).toLowerCase()+', '+district(f.x,f.z)});
 for(const t of jobs163())if(!t.hold&&t.kind!=='home')out.push({k:'t'+t.id+':'+t.start.toFixed(3),ch:'Roads',s:'Tow requested, '+district(t.x,t.z)});
 return out
}
function hear640(v,how){
 const r=radio640();r.log.unshift({at:now(),ch:v.ch,s:v.s});r.log.length=Math.min(14,r.log.length);saveTimer=Math.max(saveTimer,30);
 if(!ui.length&&playing&&!$('hud').hidden){lines637.push({s:'Radio: '+v.s,ms:4200,at:0});lines637=lines637.slice(-3)}
 const e=v.e;if(e?.player!==p.id)return;
 const m=mind637();m.radio={kind:e.kind.split(' · ')[0],at:now()};
 // Only the encrypted channel carries the description.
 if(how==='cruiser'){const b=G.local.bolos.find(b=>b.id===e.id&&followsNotice(b));
  if(b)m.read=m.read.filter(x=>x.id!==b.id).concat({id:b.id,kind:b.kind,until:b.until,by:b.person===p.id?'name':b.carId||b.vehicle&&!b.outfit?'car':'clothes'}).slice(-12)}
}
function tick640(){
 if(!G||worldTime>=heard640.at&&worldTime-heard640.at<1&&heard640.city===G)return;
 if(!watching&&p&&G.radio640?.on&&handUnit().data.charge<2){G.radio640.on=false;toast('Live radio stopped · phone battery low')}
 const how=listening640(),h=heard640,t=now();
 if(h.city!==G||h.on!==how||h.owner!==p.id){heard640={city:G,owner:p.id,on:how,seen:new Set(how?air640().map(v=>v.k):[]),queue:[],at:worldTime,clock:t};return}
 const gap=t-h.clock;h.at=worldTime;h.clock=t;if(!how)return;
 if(how==='phone'){const d=handUnit().data;d.charge=Math.max(0,d.charge-3*cl(gap,0,8))}
 for(const v of air640())if(!h.seen.has(v.k)){h.seen.add(v.k);if(gap<.5)h.queue.push({...v,due:worldTime+(how==='phone'?8:2)})}
 // A turn at a time, like a real channel.
 if(h.queue.length&&worldTime>=h.queue[0].due)hear640(h.queue.shift(),how);
 if(h.queue.length>6)h.queue.splice(0,h.queue.length-6);hudTimer=Math.min(hudTimer,.2)
}
function radioTab640(){
 const r=radio640(),low=handUnit().data.charge<2;
 return `<h3>Live radio</h3><div class="box"><div class="between"><b>Palmera public safety</b>${tag(cruiser640()?'Patrol car radio':r.on?'Listening':'Off',r.on||cruiser640()?'good':'')}</div><p>Open police dispatch, fire, medical and road crews, a few seconds behind. Names and plates go out on an encrypted channel you cannot hear.</p><div class="actions">${btn(r.on?'Stop listening':'Listen',()=>{r.on=!r.on;saveTimer=38;redraw(true)},r.on?'':'primary',!r.on&&low,'radio')}</div><small>${low?'Charge your phone first.':'Keeps playing with the phone away. Uses about 3% battery an hour.'}</small></div>${r.log.length?`<h3>Heard</h3><div class="box">${r.log.map(v=>`<div class="listrow"><div><b>${esc(v.ch)}</b><div>${esc(v.s)}</div></div><small>${dayStamp(v.at)}</small></div>`).join('')}</div>`:'<div class="note">Nothing heard yet. Calls made before you tuned in are not repeated.</div>'}`
}
