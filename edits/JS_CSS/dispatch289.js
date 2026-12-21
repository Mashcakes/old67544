const hazards289=['stove','washer','tv','desk','arcade','stereo'];
const fireBook289=()=>G.fire289??={number:0,log:[],alarm:0,call:null};
const title289=q=>q.kind==='drill'?'Station 4 drill':q.kind==='car'?'Vehicle fire':'Home fire';
const stages289=['Awaiting report','Dispatched','En route','On scene','Fire out','All clear'];
const stage289=q=>q.kind==='drill'&&q.phase===4?'Exercise complete':stages289[q.phase];
const unsafe289=c=>!!c&&!!G?.fire289?.call?.car&&G.fire289.call.car===c.id&&G.fire289.call.phase<5;
const sealed289=id=>!!id&&G?.fire289?.call?.home===id&&G.fire289.call.phase<5;
const pad289=()=>({x:L[firePost288].entry.x-7,z:L[firePost288].entry.z-.54});
const car289=q=>q.car?G.cars.find(c=>c.id===q.car&&!c.removed&&!c.stored):null;
const appliance289=(q,g=G)=>g.room.fs.find(f=>f.k===q.k&&f.i===q.i&&f.j===q.j);
let crew289=null;
function nearFire289(){
 const q=G?.fire289?.call;if(!q||q.phase===5)return null;
 return p.lot?p.lot===q.home||p.lot===firePost288&&q.kind==='drill'?q:null:dist(p,q)<59?q:null
}
function readFire289(g,x){
 const number=int(x.number,0,0,1e7),log=arr(x.log).filter(r=>r&&['car','home','drill'].includes(r.kind)&&Number.isFinite(r.at)).slice(0,12).map(r=>({number:int(r.number,1,1,1e7),at:num(r.at,0,0),where:text(r.where,'Palmera',72),kind:r.kind,note:text(r.note,'',180)}));
 const b={number,log,alarm:int(x.alarm,0,0,g.day+7),call:null},v=x.call;
 if(!v||!['car','home','drill'].includes(v.kind)||!own(g.people,v.owner)||!Number.isFinite(v.x)||!Number.isFinite(v.z))return b;
 const q={number,owner:v.owner,kind:v.kind,x:cl(v.x,WORLD_MIN,OUTER_LIMIT),z:cl(v.z,WORLD_MIN,OUTER_LIMIT),phase:int(v.phase,0,0,5),age:num(v.age,0,0,95),wait:num(v.wait,0,0,8),at:num(v.at,0,0,400),pace:num(v.pace,0,0,15),since:num(v.since,0,0,1e8),time:num(v.time,0,0,140),called:!!v.called,counted:!!v.counted,smoke:!!v.smoke,spread:!!v.spread,where:text(v.where,'Palmera',72),bay:readCall201(v)?.bay};
 if(q.kind==='home'){
  if(v.home!==(g.property?.home||'home')||!hazards289.includes(v.k)||!g.room?.fs)return b;
  Object.assign(q,{home:v.home,k:v.k,i:int(v.i),j:int(v.j)});if(!appliance289(q,g)&&q.phase<5)return b
 }else if(q.kind==='car'){
  const c=g.cars.find(c=>c.id===v.car&&!c.removed&&!c.stored&&!c.response&&!c.ai);if(!c||dist(c,q)>6||c.hp>0&&q.phase<5)return b;
  q.car=c.id
 }else if(dist(q,L[firePost288])>14)return b;
 if(q.bay){const end=endpoint201(q.bay);if(!end||dist(q,end.here)>130)q.bay=null}
 b.call=q;return b
}
function restoreFire289(){
 crew289=null;const q=G.fire289?.call;
 if(q?.phase>=2)dispatch289(q)
}
function beginDrill289(){
 if(!inGovernment(firePost288)||p.q.length||fireBook289().call)return;
 confirmBox('Join the response drill?','The crew will stage a smoke exercise on the apron. Use the training radio, then walk to the blue assembly point. No emergency call or property damage.',()=>{
  if(!inGovernment(firePost288)||p.q.length||fireBook289().call)return;
  closeAll();exitLot();if(p.lot)return;
  const l=L[firePost288];raise289('drill',{x:l.entry.x+7,z:l.entry.z-.54},l.n,{});
  camYaw=PI;camPitch=.29;camHold=4;shot95=null;rate=1
 },'Begin drill')
}
function failure289(f){
 if(!G.flags.accidents||f.condition>0||p.lot!==homeId()||!G.room.fs.includes(f)||!hazards289.includes(f.k)||G.fire289?.call)return;
 const l=homeLot();raise289('home',l.entry||l,l.n,{home:l.id,i:f.i,j:f.j,k:f.k})
}
function raise289(kind,point,where,data){
 const b=fireBook289();if(b.call)return;
 const q=b.call={kind,number:++b.number,owner:p.id,...coords(point),where,phase:0,age:0,at:0,pace:0,wait:0,since:now(),time:0,...data};
 const note=kind==='drill'?'Use the training radio, then meet at the blue pad.':kind==='car'?'Leave the vehicle, move clear and call 911.':'Leave the building and report the fire from outside.';
 Sound.play(kind==='drill'?'bell135':'alert');saveTimer=39;hudTimer=0;
 if(kind!=='drill'&&rate>1)rate=1;
 msg('Palmera Fire & Rescue',title289(q)+' · '+where+'. '+note);toast(note,'#ffab80')
}
function notify289(q,person=false){
 if(!q||q!==G.fire289?.call||q.phase||person&&(!safeHere219()||nearFire289()!==q))return;
 q.phase=1;q.called=person;q.age=0;saveTimer=39;hudTimer=0;
 if(person){closeAll();useHands('dial',2.4);Sound.play('dial219')}
 const by=person?q.kind==='drill'?'Radio check':'911 report':q.kind==='car'?'Witness report':'Automatic alarm';
 msg('Station 4',by+' · #'+q.number+' · '+q.where+'. Engine 4 assigned. '+(q.kind==='drill'?'Meet on the blue pad.':'Keep the street clear.'));
 if(nearFire289())toast(q.kind==='drill'?'Meet the crew on the blue pad.':'Engine 4 dispatched · Stay clear.')
}
function incidentCard289(q){
 const drill=q.kind==='drill',local=nearFire289()===q;
 const note=q.phase===5?'Scene released. The engine is returning.':drill?q.counted?'Checked in. Watch the crew finish the exercise.':!q.phase?'Use the practice channel outside the station.':'Walk to the blue pad by the other bay.':q.phase>=4?'Inspecting the scene. Wait for the all-clear.':q.phase?'Move clear. Keep access open for the engine.':'Leave the scene. Report from a safe place.';
 return `<article class="card288"><div class="between"><small>#${q.number} · ${dayStamp(q.since)}</small>${tag(stage289(q),q.phase>=4?'good':'gold')}</div><h3>${title289(q)} · ${esc(q.where)}</h3><div class="stage288">${stages289.map((_,i)=>`<i class="${i<=q.phase?q.phase>=4?'out288':'hot288':''}"></i>`).join('')}</div><p>${note}</p>${local&&!q.phase?btn(drill?'Training radio':'Call 911',()=>drill?notify289(q,true):phone219('Emergency'),'primary fill',!safeHere219(),'phone'):btn('Return to game',closeAll,'fill')}</article>`
}
function prompt289(){
 const q=nearFire289();if(!q||!safeHere219()||exchange||deciding()||p.ride)return;
 if(q.kind==='drill'&&!p.lot){
  if(!q.phase)return [['e','Training radio · Report smoke',()=>notify289(q,true)]];
  if(!q.counted&&q.phase<4)return [['e','Assembly point · '+meters286(dist(p,pad289())),()=>show('station288')]]
 }
 if(p.lot===q.home)return [['e','Evacuate building',()=>exitLot()]];
 if(!q.phase&&q.kind!=='drill')return [['e','Report fire · 911',()=>phone219('Emergency')]]
}
function dispatch289(q){
 const c=Object.assign(makeCar(nextCarId(),11,0,0,0,'#c83435'),{response:true,transient:true,engine289:true,cityBus134:true,duty:'fire'});
 const end=q.bay&&endpoint201(q.bay)||curb201(c,q,car289(q));if(!end)return;
 const path=approach201(c,end);if(!path)return;
 q.bay=end.value;path.mode='passenger';
 const here=end.here,away=lanePoint(end.edge,Math.min(SPAN-10,end.t+54));
 const back=assembleGuide(c,{n:null,end:{path:[here,...guideCurve(here,away,5.4)],here:away}});
 if(back)back.mode='passenger';
 crew289={c,end,path,back,q};G.cars.push(c);place289(q)
}
function place289(q){
 const v=crew289;if(!v)return;
 const {c,path,back}=v,g=q.phase===5&&back?back:path;
 if(q.phase!==5&&q.phase!==2)q.pace=0;
 q.at=cl(q.at,0,g.length);g.at=q.at;const pt=roadSample(g,g.at);g.idx=pt.idx||1;
 Object.assign(c,drivingPoint(pt),{s:q.pace,braking:q.pace<.6});c.hazards=q.phase===3||q.phase===4
}
function endResponse289(q){
 const v=crew289;
 if(v){v.c.removed=true;const n=G.cars.indexOf(v.c);if(n!==-1)G.cars.splice(n,1)}
 crew289=null;if(fireBook289().call===q)G.fire289.call=null;saveTimer=38;hudTimer=0
}
function clear289(q){
 const b=fireBook289(),drill=q.kind==='drill';let note;
 if(drill){
  const a=G.people[q.owner],passed=q.called&&q.counted;
  note=passed?'Radio and roll call complete.':'Drill ended. Repeat the radio and roll call at the station.';
  if(passed&&a?.workbook&&a.workbook.practice!==G.day){a.workbook.practice=G.day;if(a===p)skill('body',.18);note+=' Practice credited for today.'}
 }else note=(q.called?'Caller':'Automatic response')+' · '+Math.round(q.time)+'s · '+(q.kind==='car'?'Vehicle isolated. Repair or tow before driving.':q.spread?'Smoke damage nearby. Check the room and repair broken items.':'Appliance isolated. Repair before use.');
 b.log.unshift({number:q.number,where:q.where,kind:q.kind,at:q.since,note});b.log.length=Math.min(12,b.log.length);
 msg('Station 4','#'+q.number+' · '+q.where+' · All clear. '+note);if(nearFire289())toast('All clear · '+note,'var(--green)');
 q.phase=5;q.age=q.wait=q.at=q.pace=0;hudTimer=0;saveTimer=39;
 if(q.kind==='car'){const c=car289(q);if(c){c.hazards=false;if(!c.own&&c!==car())request279(c,'')}}
 if(!crew289||!crew289.back||dist(crew289.c,crew289.end.here)>1)endResponse289(q)
}
function exposure289(q,d){
 if(q.kind==='drill')return;
 const c=car289(q),f=q.home&&appliance289(q);
 if(q.car){if(!c||c.hp>0){endResponse289(q);return}c.s=0;c.hazards=true}
 if(f&&!q.spread&&q.time>(q.called||G.fire289.alarm>G.day?32:20)){
  const at=furnPos(f);for(const v of G.room.fs){const gap=dist(furnPos(v),at);if(v!==f&&gap<2.36&&v.condition>0&&!['door','wall','divider'].includes(v.k)){
   v.condition=Math.max(0,v.condition-Math.ceil((2.44-gap)*18/(1+v.upgrade)));q.spread=true
  }}
 }
 if(!G.flags.biology||cheats.safe||p.ward||p.dead||q.time<4||q.phase>=3)return;
 const close=c?!p.lot&&(p.ride===c.id||dist(p,c)<3.8):p.lot===q.home;
 if(close){p.hp=Math.min(p.hp,Math.max(13,p.hp-d*(q.time<10?.65:1.7)));if(!q.smoke){q.smoke=true;stress(7);toast('Smoke exposure · Move clear of the fire.','var(--red)')}}
}
function tick289(dt){
 const q=G.fire289.call;
 while(dt>1e-6&&q===G.fire289.call){
  const d=Math.min(.09,dt);dt-=d;q.age+=d;q.time+=d;
  if(q.phase<4)exposure289(q,d);if(q!==G.fire289.call)break;
  if(q.kind==='drill'&&q.phase>0&&q.phase<4&&!q.counted&&p.id===q.owner&&!p.lot&&!p.ride&&dist(p,pad289())<1.83){q.counted=true;hudTimer=0;Sound.play('bell135');toast('Roll call confirmed · Stay behind the line.','var(--green)')}
  if(q.phase===0){if(q.age>(q.kind==='drill'?22:q.kind==='home'&&G.fire289.alarm>G.day?1.5:11.5))notify289(q);continue}
  if(q.phase===1){if(q.age>=2.38){q.phase++;q.age=0;dispatch289(q)}continue}
  if(q.phase===2||q.phase===5){
   const returning=q.phase===5,v=crew289,g=v&&(returning?v.back:v.path);
   if(!g){if(returning)endResponse289(q);else if(q.age>9){q.phase=3;q.age=0}continue}
   let space=g.length-q.at;
   if(!p.lot&&dist(v.c,p)<115){const hit=laneClearance(v.c,g,Math.min(24,4+q.pace*q.pace/9));if(hit)space=Math.min(space,Math.max(0,hit.gap))}
   const top=Math.min(returning?10:14,Math.sqrt(space*10),space*2+.17);
   q.pace=cl(q.pace+cl(top-q.pace,-d*9,d*4.7),0,14);q.at+=Math.min(space,q.pace*d);place289(q);
   q.wait=space<.2?q.wait+d:0;
   if(g.length-q.at<.075||q.wait>4.8||q.age>25){
    if(returning){endResponse289(q);continue}
    q.phase=3;q.age=0;q.pace=0;place289(q);if(nearFire289())toast('Engine 4 on scene · Keep clear.');hudTimer=0
   }
  }else if(q.phase===3&&q.age>=(q.kind==='drill'?13:q.called?14:17)){
   q.phase=4;q.age=0;if(nearFire289())toast(q.kind==='drill'?'Exercise complete · Checking in equipment.':'Fire out · Crew checking for hot spots.');hudTimer=0
  }else if(q.phase===4&&q.age>5)clear289(q)
 }
}
