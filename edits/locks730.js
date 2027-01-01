// Palmera's puzzle pieces have no physical equivalents. A solved door,
// a running engine, a key and a record of title are four different things.
const tokens730=['orbit730','prism730','nova730'];
const parts730=['Door chime','Position alert','Start guard'];
const stock730=c=>{
 const t=tier722(c),year=CAR[c.type].year||year671(c);
 return (t>=2||year>=2000&&[0,3,7,47].includes(c.type)?1:0)|(t===3||t===2&&mod(c.id+G.seed,4)===0?2:0)|(t===3||[42,44,49].includes(c.type)?4:0)
};
const guard730=c=>(stock730(c)|(c.sec730?.fitted||0))&~(c.sec730?.absent||0);
const hasGuard730=(c,k)=>!!(guard730(c)&k);
function read730(c,v,g){
 const m=v.sec730;if(!m||typeof m!=='object'||lightRide(c))return;
 const t=(g.day-1)*24+g.h,s=c.sec730={fitted:int(m.fitted,0,0,7),absent:int(m.absent,0,0,7)};
 if(g.house.includes(m.by)&&m.until>t){s.by=m.by;s.until=num(m.until,t,t,t+48)}
}
function relock730(c){if(c.sec730){delete c.sec730.by;delete c.sec730.until}pass700.delete(c);release713.delete(c)}
const unlatched730=c=>c.sec730?.by===p.id&&c.sec730.until>now();
function unlatch730(c){
 Object.assign(c.sec730??={},{by:p.id,until:now()+[48,24,8,4][tier722(c)]});saveTimer=39
}
function stage730(name,level,seed,count=0,kind='beat'){
 const tier=cl(level,0,3),signal=signal722(tier,seed,Math.min(8,Math.max(p.skills.mechanic,p.skills.logic)));
 if(level===0)signal.beats.length=1;
 if(kind==='echo'){
  const r=rng(seed+36);signal.memory=Array.from({length:tier+2},()=>Math.floor(r(0,4)));signal.beats.length=1
 }
 if(kind==='race'){signal.memory=[];signal.beats.push(.69);signal.timing-=80}
 if(level<0){signal.beats=[];signal.memory=[]}
 const items=tokens730.slice(0,count);
 signal.title730=name;
 return {name,level,items,signal}
}
function course730(c,cargo=false){
 const tier=tier722(c),id=c.type,seed=G.seed+c.id*17+id*131,alarm=hasGuard730(c,1),seal=hasGuard730(c,4);
 const doorOpen=car()===c||unlatched730(c),stages=[];
 // An occasional unlatched classic, single-door cars, and separate starts.
 if(!doorOpen){
  const level=tier===0&&!alarm&&(id===39||mod(seed,5)===1)?-1:cargo?Math.max(tier-1,0):tier;
  stages.push(stage730(cargo?'Storage':level<0?'Door ajar':'Door',level,seed,tier>=2?1:0,tier===3?'echo':'beat'))
 }
 const start=seal?3:tier===3?2:tier===2?id%2?1:2:tier===1&&[0,3,20,47].includes(id)?0:-1;
 if(!cargo&&start>=0)stages.push(stage730(seal?'Start guard':'Ignition',start,seed+371,seal?2:tier>=2?1:0,seal?'beat':start===1?'race':'beat'));
 return {stages,tier,seed,doorOpen,alarm,seal}
}
const missing730=s=>s.items.filter(k=>!(G.inv[k]>0));
const task730=s=>{
 const n=s.signal.beats.length,m=s.signal.memory.length;
 return (m?m+' symbols + ':'')+(n?n+(n===1?' beat':' beats'):'No puzzle')
};
function strip730(stages){
 return `<div class="strip730">${stages.map((s,i)=>`<div><b>${i+1}</b><span><strong>${esc(s.name)}</strong><small>${task730(s)}</small></span><span>${s.items.length?s.items.map(k=>`<small class="${G.inv[k]?'good':'gold'}">${G.inv[k]?'✓ ':'Need '}${esc(ITEMS[k][0])}</small>`).join(''):'<small>No items</small>'}</span></div>`).join('')}</div>`
}
function missingLink730(stages){
 return stages.some(s=>missing730(s).length)?btn('Find challenge pieces',()=>show('tools718',{tokens:true}),'small fill',false,'bag'):''
}
function play730(title,s,test,finish,notify){
 const actor=p,valid=()=>p===actor&&test()&&!p.armed&&!p.down&&!G.surrender&&!G.over;
 if(!valid())return toast('Get closer with your hands free.');
 if(missing730(s).length)return toast('Carry '+missing730(s).map(k=>ITEMS[k][0]).join(' and ')+'.');
 const safe=()=>valid()&&!missing730(s).length;
 if(!s.signal.beats.length){closeAll();notify?.();useHands('packUp');if(safe())finish(true);return}
 s.signal.notice730=notify;s.signal.failed730=s.name+' · Try again when you’re ready.';
 challenge713(title,safe,ok=>{if(safe())finish(ok)},s.signal)
}
function accessLink722(c,run,cargo=false){
 const plan=course730(c,cargo),{stages,tier,doorOpen}=plan,studied=studied722(c),ready=studied||tier<2;
 const clue=studied?names722[tier]+(plan.alarm?' · Chime':'')+' · '+(tracked722(c)?'Position alert':'No tracker'):'Unfamiliar security';
 const study=()=>{
  if(!G.cars.includes(c)||!(cargo?local713(c):range700(c)))return back();
  if(!car()&&!c.stored)p.a=angle(p,c);
  useHands('notes');G.cool[known722(c)]=1;saveTimer=39;redraw(true)
 };
 const s=stages[0],need=s&&missing730(s).length;
 const label=cargo?'Storage only':doorOpen?stages.length?'Door unlocked · Start only':'Door unlocked · No start check':stages.length>1?'Door, then a separate start':'Door only';
 let html=`<div class="scan722"><span>${ic('key',17)} ${clue}</span>${studied?'':btn('Observe',study,'small')}</div>`;
 if(doorOpen&&unlatched730(c)&&!car())html+=`<small>Door access until ${dayStamp(c.sec730.until)}. No key issued.</small>`;
 if(ready)html+=strip730(stages);
 html+=tile('bolt',!ready?'Check access':s?.level===-1?'Open door':s?'Try '+s.name.toLowerCase():'Resume drive',!ready?'Observe this model first.':p.armed?'Holster first.':label,run,c.own?'':tag('Illegal','bad'),!ready||!!need||p.armed||p.down);
 if(ready)html+=missingLink730(stages);
 if(studied&&!cargo)html+=guardLink731(c,true)+helpLink731(c);
 return html
}
function grant730(c){
 pass700.set(c,{who:p,until:worldTime+12,seated:car()===c});resume700(c)
}
function start722(c,cargoDone=null,accessCheck=null){
 const cargo=!!cargoDone,actor=p,valid=()=>p===actor&&G.cars.includes(c)&&!p.armed&&!p.down&&!access700(c)&&(cargo?accessCheck():range700(c));
 if(!valid()||tier722(c)>=2&&!studied722(c))return;
 const plan=course730(c,cargo),s=plan.stages[0];
 if(!s)return cargo?cargoDone():grant730(c);
 const title=CAR[c.type].n+(c.own?'':' · Illegal');
 play730(title,s,valid,ok=>{
  if(!ok)return;
  if(cargo)return cargoDone();
  if(!plan.doorOpen){
   unlatch730(c);
   if(plan.stages.length>1)return show('key700',{c,shop729:!!c.bay710})
  }
  grant730(c)
 },()=>tamper730(c,s.name))
}
function house730(l){
 const seed=hash652('gate'+l.id),tier=l.villa||l.template==='bank'?3:l.id==='home'?0:l.parcel?.price>=540000?2+seed%2:l.private?seed%4:1+seed%3;
 const ajar=tier===0&&l!==homeLot()&&l.private&&mix69(seed,G.day)%7===0;
 const alarm=tier>=2,stages=[stage730(ajar?'Door ajar':tier===0?'Entry latch':tier===1?'Front door':'Entry panel',ajar?-1:tier,seed,tier<2?0:1,tier===2?'echo':'beat')];
 if(tier===3)stages.push(stage730('Night watch',2,seed+56,2,'race'));
 return {tier,alarm,stages}
}
function fixture730(f,i){
 const seed=hash652(address714(p.lot,f,i)),tier=f.prop==='lockers'?2:seed%2;
 return stage730(compartment714(f,i),tier,seed,tier===2?1:0,tier===2?'echo':'beat')
}
function doorGame714(l,home){
 const check=()=>atEntry714(l)&&(home?homeLot()===l&&!has652('home'):l!==homeLot()&&!serviceOpen(l));
 if(!check())return toast('Get close to the locked entrance on foot with your hands free.');
 const {stages,alarm,tier}=house730(l),title=l.n+(home?' · One entry':' · Illegal');
 const run=()=>runSet730(title,stages,check,ok=>{
  if(!check())return;
  if(home||!ok)advance(.04);
  if(!ok){if(!home){const notes=observeCrime(p,1,{act730:'door',alarm730:alarm});if(alarm)notes.push(alarmNote730(l.id));if(notes.some(s=>s.call))changeHeat(1,'Attempted trespass',{statements:notes,place:l.id})}return}
  if(!G.over&&check())enterLot(l.id,!home,false,home)
 });
 show('gate730',{title,stages,check,run,illegal:!home,alarm,tier})
}
function runSet730(title,stages,check,done,notice){
 const valid=()=>check()&&stages.every(s=>!missing730(s).length);
 const next=i=>play730(title,stages[i],valid,ok=>{
  if(!ok||i===stages.length-1)return done(ok);
  if(valid())next(i+1)
 },i===0?notice:null);
 next(0)
}
V.gate730=o=>{
 const missing=o.stages.some(s=>missing730(s).length>0);
 return panel(o.title,o.tier!=null?names722[o.tier]+' · Door security':'Storage lock',strip730(o.stages)+missingLink730(o.stages)+(o.illegal?`<p>${o.alarm?'Monitored entry. A failed check can alert dispatch. ':''}Unauthorized access is illegal. Witnesses can report you.</p>`:'<p>This only opens the lock. It doesn’t replace your keys.</p>'),btn('Back',back)+btn('Begin',o.run,'grow primary',missing||!o.check(),'key'),'narrow','key')
};
function debug730(quick){
 const l=homeLot(),d=house730(l);
 return group371('Entry challenges',l.n+' · '+names722[d.tier]+(d.alarm?' · Monitored':''),action371(quick('Give puzzle pieces',()=>{for(const k of tokens730)if(!G.inv[k]&&spaceFor(k))giveItem(k);saveTimer=39},'bag'),btn('Parts counter',()=>show('tools718',{tokens:true}),'small',false,'tool'))+timeFact('Witnesses reacting',String(people().concat(walkers,guests).filter(a=>a.reactUntil>worldTime||callerBusy(a)).length)))
}
function debugLock730(c,quick){
 return group371('Entry & start',course730(c).stages.map(s=>s.name+' · '+task730(s)).join(' / ')||'Door unlocked',action371(quick('Reset access',()=>relock730(c),'key',car()===c),quick('Release door',()=>unlatch730(c),'door',car()===c),btn('Security',()=>show('guard731',{id:c.id,debug:true}),'small',false,'shield')))
}
