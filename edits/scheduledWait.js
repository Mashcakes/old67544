// Preview works on copies. The queue consumes a real item only at its break,
// so cancelling or loading a save cannot spend a future meal or repeat a sip.
function shiftSlot(j=p.job){
 if(!j)return null;
 for(let i=0;i<=7;i++){
  const day=G.day+i;if(!schoolDay(day)||j.last===day||familyLeave(p,day))continue;
  const t=dailySlots(day).find(t=>t.key==='shift');if(t&&t.to>=now()-.00001)return t
 }return null
}
function workTimeLink(j){
 const t=shiftSlot(j);if(!t)return '';
 if(t.from>now()+.00001)return `<div class="scheduled-link">${btn('Wait for shift · '+whenDay(forDay(t.from))+' '+clock(t.from),()=>waitForTime(t.from-now(),t),'fill',!canWaitHere(),'clock')}</div>`;
 return shiftReady(j)&&current()?.id!=='shift'?btn('Start shift',()=>show('shift'),'primary fill',false,'job'):''
}
function waitForOpening(l){if(!l?.hours||serviceOpen(l)||l.private)return '';const h=mod(l.hours[0]-G.h,24);return btn('Wait until '+clock(l.hours[0]),()=>waitForTime(h,{label:l.n+' opens',key:'door',l}),'fill',!canWaitHere(),'clock')}
function waitForTime(h,t=null){
 if(!canWaitHere()||h<=0||h>168.001)return toast('Finish your current activity or park first.');
 show('waitPlan',{end:t?.from??now()+h,key:t?.key||'',name:t?.label||'Pass time',lot:t?.l?.id||'',supplies:true})
}
const physicalNeeds=['food','water','energy','bladder','hygiene'];
const breakHelp={food:'Eat or pack a snack.',water:'Find a sink or bring a drink.',energy:'Rest beforehand or bring coffee.',hygiene:'Wash up or bring hygiene wipes.',bladder:'Use a restroom first.'};
function pauseAccess(end){
 const l=L[p.lot],home=p.lot===homeId();let outside=false;
 if(l&&!home&&!ownerKey(l))for(let t=now();t<end+.25;t+=.25)if(!serviceOpen(l,mod(Math.min(end,t),24))&&!(G.access?.invited&&G.access.until>Math.min(end,t))){outside=true;break}
 const fixture=types=>!!l&&!outside&&!!closestFixture(types);
 const publicRoom=!!l&&!home&&!outside&&hasAccess(l)&&!l.private;
 const wc=fixture(['toilet'])||publicRoom&&!roomFurniture().some(f=>f.k==='toilet'&&!f.prop&&f.condition<=0);
 return {outside,water:fixture(['sink'])||wc&&publicRoom,bladder:wc,hygiene:fixture(['sink','shower'])||wc&&publicRoom,bed:fixture(['bed','bed2'])&&(home||holdsKey(p.lot))}
}
function careInventory(){return {...G.inv,wipes:recordOf(p)?.gear?.hygiene||0}}
function waitingSeat(){
 if(!p.lot)return null;
 const f=closestFixture(['lesson','sofa','seat','booth']);
 if(!f||reserved(f)||guests.some(a=>!a.gone&&dist(a,furnPos(f))<.85))return null;
 return routeStep(p,{station:f})?f:null
}
function waitingPose(q){
 const f=q.station,w=q.live.waitingPlan;
 if(f?.prop==='lesson')return 'study';
 if(f?.prop==='seat'||f?.prop==='booth')return 'table';
 if(w.nap>now())return f?'sofa':'breathe';
 return f?'reflect':w.motion||'notes'
}
function breakChoice(k,n,items,amenities,allow){
 if(amenities[k])return ({bladder:['wc','Restroom',{bladder:93,hygiene:8},'speaking'],water:['tap','Tap water',{water:58,bladder:-8},'drink'],hygiene:['wash','Wash up',{hygiene:46},'sink']})[k];
 if(!allow)return null;
 if(k==='hygiene'&&items.wipes>0)return ['wipes','Hygiene wipe',{hygiene:21,comfort:6},'sink'];
 if(k==='water')for(const id of bottleStages.slice(1))if(items[id]>0)return [id,'Sports bottle · 250 mL',{water:32,bladder:-4},'drink'];
 const list=({food:['fruit','snack','biscuit','meal','wrapMeal','bowlMeal','smoothie'],water:['water','smoothie','tea','soda','fruit','coffee'],energy:['coffee','soda']})[k]||[];
 const id=list.find(i=>items[i]>0&&ITEMS[i]?.[3]?.[k]>0);
 return id?[id,ITEMS[id][0],ITEMS[id][3],k==='food'?'meal':'drink']:null
}
function waitDrain(k,t){
 let d=needDrain(p,k,false,mod(t,24));if(!G.flags.biology)return d;
 const b=p.bio,stage=p.f.cycle?cyclePhase(p).stage:-1;
 if(k==='energy')d+=(b.ill>0?1:0)+(b.load>64||b.nutrition<24?1.17:0)+(stage===0?.5:0);
 if(k==='hygiene'&&stage===0)d+=.4;
 if(G.preg&&!G.preg.adopt&&G.preg.parent===p.id)d+=({food:.5,energy:.35,bladder:trimester(G.preg)===3?1.6:.8})[k]||0;
 if(!p.lot&&G.weather==='Heat')d+=k==='water'?1.58:k==='hygiene'?1.3:0;
 return d
}
function planInterval(state,t,h,actual){
 const access=state.access,n=actual?p.need:state.needs,items=actual?careInventory():state.items;
 if(!G.flags.motives)return true;
 // Hydrating and coffee also affect the next bathroom stop.
 for(const k of ['food','energy','water','bladder','hygiene']){
  const low=({food:12,water:12,energy:12,bladder:7,hygiene:8})[k];
  if(n[k]-h*waitDrain(k,t)>=low)continue;
  if(k==='energy'&&access.bed&&(t<state.nap||state.end-t>=.25)){if(!(t<state.nap))state.nap=Math.min(state.end,t+2.5);continue}
  const pick=breakChoice(k,n,items,access,state.supplies);
  if(!pick){state.trouble=k;state.shortAt=t;return false}
  const [id,name,effects,motion]=pick;
  if(actual){
   if(id==='wipes'){recordOf(p).gear.hygiene--;changeNeed(effects)}else if(['wc','tap','wash'].includes(id))changeNeed(effects);else useItem(id);
   state.note=name+' · '+clock(G.h);state.motion=motion;state.cue=worldTime+1.25
  }else{
   if(items[id]>0)items[id]--;
   const next=bottleStages.indexOf(id);if(next>0)items[bottleStages[next-1]]=(items[bottleStages[next-1]]||0)+1;
   for(const [key,value] of Object.entries(effects))if(key in n)n[key]=cl(n[key]+value,0,100);
   state.breaks[name]=(state.breaks[name]||0)+1
  }
 }
 return true
}
function waitForecast(o){
 const a={end:o.end,access:pauseAccess(o.end),items:careInventory(),needs:{...p.need},breaks:{},supplies:o.supplies};
 if(!G.flags.motives)return a;
 for(let t=now();t<a.end-.000001;t+=.25){
  const h=Math.min(.25,a.end-t);if(!planInterval(a,t,h,false))break;
  const sleep=t<a.nap;
  for(const k of physicalNeeds){const drain=waitDrain(k,t);a.needs[k]=cl(a.needs[k]+h*(sleep?k==='energy'?17:-drain*.5:-drain),0,100)}
  if(sleep)a.slept=(a.slept||0)+h
 }
 return a
}
V.waitPlan=o=>{
 const w=waitForecast(o),h=o.end-now(),bad=w.trouble,early=canWaitHere()&&h>0,rows=Object.entries(w.breaks),l=L[o.lot];
 const conflict=skipRisks(h);const warnings=[];for(const c of registeredFleet()){const s=parkRecord(c);if(s&&!s.ticket&&parkingDue(s,checkCurb(c))<o.end)warnings.push(CAR[c.type].n+' · check parking time')}
 const ready=early&&!bad;
 let html=`<div class="time-pass"><small>${esc(o.name)}</small><div><strong>${clock(G.h)}</strong>${ic('right',23)}<strong>${clock(mod(o.end,24))}</strong></div><span>${days[mod(forDay(o.end)-1,7)]} · Day ${forDay(o.end)} · ${spanLabel(h)}</span></div>`;
 if(l&&!p.lot&&distanceToLot(p,l)>14||l&&p.lot&&p.lot!==l.id)html+=`<p>Waiting does not include travel to ${esc(l.n)}. ${btn('Map',()=>openMap(l.id),'small',false,'map')}</p>`;
 if(!early)html+='<p>Finish your activity first.</p>';
 if(G.flags.motives){
  html+=`<div class="between rest-heading"><h3>Physical needs</h3>${tag(bad?'Care needed':rows.length||w.slept?'Breaks planned':'Ready',bad?'gold':'good')}</div><div class="break-list">${physicalNeeds.map(k=>`<div><span>${ic(NEEDS[k][2],15)}${NEEDS[k][0]}</span><strong class="${bad===k?'gold':''}">${Math.round(p.need[k])}% → ${Math.round(w.needs[k])}%</strong></div>`).join('')}</div>`;
  html+=toggle('Use carried supplies as needed',o.supplies,v=>{o.supplies=v;redraw(true)});
  if(rows.length||w.slept)html+=`<p>${[...rows.map(([k,v])=>k+(v>1?' ×'+v:'')),...(w.slept?['Rest · '+spanLabel(w.slept)]:[])].join(' · ')}</p>`;
  if(bad)html+=`<div class="note"><b>${NEEDS[bad][0]} · ${dayStamp(w.shortAt)}</b><p>${breakHelp[bad]}</p><div class="actions">${btn('Inventory',()=>show('bag'),'small',false,'bag')}${btn('Find a store',()=>openMap('bodega'),'small',false,'pin')}${p.lot?btn('Room objects',()=>show('objects'),'small'):''}</div></div>`;
  if(!bad&&!rows.length&&!w.slept)html+='<p>No supplies needed. Estimates include time spent waiting.</p>'
 }
 if(w.access.outside)warnings.unshift('This building closes. You’ll wait outside.');
 if(conflict.length)warnings.push('Time conflict: '+conflict.join('; '));
 if(warnings.length)html+='<p class="gold">'+warnings.map(esc).join('<br>')+'</p>';
 return panel('Wait until',esc(p.f.name)+' · '+dayStamp(now()),html,btn('Back',back)+btn('Simulate',()=>beginWait(o,false),'',!ready)+btn('Wait here',()=>beginWait(o,true),'primary grow',!ready||!!p.ride,'clock'),'narrow','clock')
};
function beginWait(o,live){
 if(!canWaitHere()||o.end<=now()||waitForecast(o).trouble)return redraw();
 guardTime(o.end-now(),()=>{
  if(!canWaitHere())return;
  const w={...o,start:now(),access:pauseAccess(o.end),owner:p.id};forgetHello();closeAll();if(w.access.outside)exitLot();
  const h=w.end-w.start;if(live&&!p.ride)livedStep('notes','Waiting · '+o.name,h,0,h>.14?waitingSeat():null,{category:'waiting',title:o.name,waitingPlan:w,outdoors:true,seconds:cl(4.6+h*1.75,4.6,23)},()=>finishWaiting(w));
  else{runWait(w,1);finishWaiting(w)}
 })
}
function runWait(w,progress,q=null){
 const to=progress>=1?w.end:w.start+(w.end-w.start)*progress;
 if(worldTime>w.cue){w.note='';w.motion='notes'}
 for(let i=0;i<700&&to-now()>.000001&&!G.over;i++){
  if(progress<1&&to-now()<.25)return;
  const h=Math.min(.25,to-now());
  if(w.owner!==p.id||p.hp<=0||p.ward||G.heat||G.accident||scene?.target||inFacility()||q&&q!==p.q[0]||!planInterval(w,now(),h,true)){
   if(q===p.q[0])p.q.shift();w.cancelled=true;hudTimer=0;toast(w.trouble?breakHelp[w.trouble]:'Waiting interrupted.');return
  }
  const rest=now()<w.nap;
  if(rest){w.note='Resting · '+clock(G.h);w.motion='notes';w.cue=worldTime+.43}
  advance(h,rest?p:null);if(rest&&G.flags.motives)changeNeed({energy:17*h});hudTimer=0
 }
}
function finishWaiting(w){
 if(w.cancelled||G.over||w.owner!==p.id||w.end-now()>.0001)return;
 if(w.end-now()>0&&mod(w.end,24)>0)G.h=mod(w.end,24);
 saveTimer=36;hudTimer=0;const id=w.key;
 if(id==='shift'&&p.job)return show('shift');
 if(id.startsWith('class')&&enrolled())return show('uni');
 if(id==='team'&&enrolled())return show('sports',{id:w.lot});
 if(id==='chapter'&&enrolled())return show('chapters');
 if(id.startsWith('social:'))return show('plans');
 if(id==='interview')return publicApplication(w.lot);
 if(id==='door'&&L[w.lot])return show('place',{id:w.lot});
 banner(clock(G.h),days[mod(G.day-1,7)]+' · '+spanLabel(w.end-w.start)+' passed',1800)
}
