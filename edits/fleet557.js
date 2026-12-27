// The numbers are painted unit numbers, not vehicle IDs. A roster belongs
// to a world; no previous game or spectator run can supply a spare crew.
const teams557=new WeakMap(),pending557=new Set();let check557=0;
function apron557(x,z){
 const l=L.clinic;return !!l&&Math.abs(z-l.z-32)<1.1&&x>l.x-19&&x<l.x+33
}
function bay557(c){
 const l=L.clinic,offset=[0,5.24,-5.24,10.72][c.mercy557];
 const here={x:l.x+offset,z:l.z+7,a:PI},edge=roadLeg(l.i+1,l.j+1,3),t=alongLeg(edge,here);
 const apron={x:here.x-(offset>8?1.81:0),z:l.z+21,a:PI},turn={...apron,z:l.z+13.2},pull={x:apron.x-7.55,z:apron.z,a:-PI/2};
 const join=lanePoint(edge,t-26);
 const path=[join,...guideCurve(join,pull,4.28,false,.422),...guideCurve(pull,turn,2,true,.55),...guideCurve(turn,here,1.89,true)];
 return {here,edge,t:t-26,apron,path,cost:0,arrival:'bay'}
}
function routes557(c,stop,dock){
 const {edge,here,apron}=dock,t=dock.t+38,turn=lanePoint(edge,t),out=[here,...guideCurve(here,apron,3.89),...guideCurve(apron,turn,5.75,false,.516)];
 const spec={type:11,cityBus134:true},start={edge,t,path:out,cost:0},route=connectRoads(spec,[start],[stop]);
 const inbound=route&&assembleGuide(spec,route),trip=route201(spec,stop,dock);
 if(inbound)inbound.far473=!watching;return {inbound,trip}
}
function setup557(){
 pending557.clear();check557=0;
 const rows=Object.entries(G.civic.people),old=rows.map(([,r])=>r.rescue201?.unit316).filter(Boolean);
 if(!G.roster557){
  // The original vehicle at Mercy keeps its ID, damage, fuel and theft
  // status. Its old parking mark was across the painted stall line.
  const original=G.cars.find(c=>c.type===11&&!c.own&&!c.engine289&&!c.mercy557);
  for(let i=1;i<=3;i++){
   const c=i===1&&original||makeCar(nextCarId(),11,0,0,PI,'#f1eee6');
   c.mercy557=i;c.unit557=old[i-1]||20+i;
   while(G.cars.some(v=>v!==c&&v.mercy557&&v.unit557===c.unit557))c.unit557++;
   if(c!==original||(!c.stolen&&!c.removed&&!c.loan&&p.ride!==c.id&&dist(c,L.clinic)<13))Object.assign(c,bay557(c).here,{s:0,vacant:true});
   if(c!==original)G.cars.push(c)
  }
  G.roster557=true
 }
 const taken=new Set();
 for(const c of G.cars)if(c.mercy557){
  if(taken.has(c.mercy557)){delete c.mercy557;continue}taken.add(c.mercy557);
  const dock=bay557(c),crew=[0,1].map(i=>{
   const f=member316(c.unit557,i),post=localPoint(dock.here,i?1.77:-1.77,.72);
   const a={source:'mercy557:'+c.unit557+':'+i,f,medic557:c.id,role:i?'Paramedic':'EMT',where:'clinic',hp:100,lot:'',...post,a:angle(post,dock.here)};
   const r=bindCitizen(a);r.dayJob=a.role;r.last=now();a.hp=r.well;
   return a
  });
  teams557.set(c,{dock,crew,faces:crew.map(a=>a.f)});
  if(!c.stolen&&!c.own&&!c.loan&&!c.pilot)c.driver=crew[0].f
 }
 for(const [k,r] of rows)if(r.standby557){
  if(k[0]==='g'&&r.face&&!actorFor(k))residentsByKey.set(k,{source:k.slice(1),f:r.face,hp:r.well,down:true,...coords(r.standby557)});
  pending557.add(k)
 }
}
function officerReady557(c){
 const r=recordOf(c);return !r||!r.rescue201&&!r.care?.stay&&r.well>0&&!detained(c)
}
function fleet557(){return G.cars.filter(c=>!!c.mercy557&&teams557.has(c)).sort((a,b)=>a.mercy557-b.mercy557)}
function state557(c){
 if(c.removed||c.stolen||c.stored||c.own||c.pilot)return 'Missing';
 if(c.flooded||c.hp<22||!c.fuel||c.service557)return 'Out of service';
 if(c.ems201||c.response)return 'On call';
 if(c.loan||c===car()||G.task?.ride===c.id||c===exchange?.c)return 'Assigned';
 const t=teams557.get(c);if(!t||dist(c,t.dock.here)>.55||abs(ad(c.a,PI))>.2||abs(c.s)>.1)return 'Away from bay';
 if(c.ready557>now())return 'Restocking';
 if(t.crew.some(a=>a.dead||a.down||a.inCare||detained(a)||careOf(a)?.stay||recordOf(a)?.well<36))return 'Crew unavailable';
 return 'Ready'
}
function free557(){return fleet557().filter(c=>state557(c)==='Ready')}
function select557(q,resume){
 if(resume){const c=fleet557().find(c=>q.car557?c.id===q.car557:c.unit557===q.unit316);
  if(c&&!c.ems201&&!c.removed&&!c.stolen&&c!==car()&&!c.loan&&!c.own)return c
 }
 return free557().sort((a,b)=>(a.ready557||0)-(b.ready557||0))[0]
}
function shift557(driven){
 if(driven?.type===11&&driven.loan&&!driven.stolen&&!driven.removed&&!driven.engine289)return driven;
 const c=free557().at(-1);if(c)Object.assign(c,{loan:true,stand:false,vacant:true});return c
}
function staffAt557(v){
 const {c,q}=v,t=teams557.get(c);if(!t)return;
 const b=v.foot432&&cotPose432(v);
 for(const [i,a] of t.crew.entries()){
  const pose=b&&medic432(v,b,i);
  a.ride=pose?0:c.id;a.where=pose?'':'clinic';Object.assign(a,coords(pose||c),{a:pose?.a??c.a});
 }
}
function release557(v){
 const {c}=v,t=teams557.get(c);vans316.delete(c);
 Object.assign(c,{s:0,door:0,steer:0,braking:false,ems201:false,stand:false,response:false,duty:'',cityBus134:false,vacant:true,ready557:now()+.12});
 if(dist(c,t.dock.here)<.25)Object.assign(c,t.dock.here);
 for(const [i,a] of t.crew.entries()){
  const r=recordOf(a);r.last=now();r.fatigue=cl(r.fatigue+3,0,100);
  Object.assign(a,localPoint(c,i?1.77:-1.77,.72),{ride:0,where:'clinic'});a.a=angle(a,c)
 }
 check557=0
}
function cancel557(k){pending557.delete(k);const r=recordOf(k);if(r)delete r.standby557;saveTimer=38}
function defer557(a,k,r,reason){
 // No vehicle or crew is created by an incident. A critical player in a
 // non-mortal game still has access to admission without an ambulance fee.
 if(a===p&&(a.hp<=0||a.down||a.ward)){
  cancel557(k);a.inCare=true;beginCare(a,true,reason,false,null,true);
  toast('No local ambulance available. Alternate transport to Mercy General.');return
 }
 if(!r.standby557){
  r.standby557={...coords(L[a.lot]?.entry||a),reason,at:now()};pending557.add(k);r.careDue=0;saveTimer=39;
  if(a===p){if(ui.length)closeAll();banner('Mercy dispatch','No ambulance free · request queued',3500);toast('Stay nearby or cancel your request in Emergency services.')}
 }
}
function assign557(force=false){
 if(!force&&worldTime<check557)return;check557=worldTime+1.4;
 for(const k of pending557){
  const a=actorFor(k),r=recordOf(k),s=r?.standby557;
  if(!a||!s||a.dead||r.care?.stay||detained(k)||r.rescue201||a===p&&(p.ride||p.lot==='clinic'||dist(outside(),s)>35)){
   cancel557(k);if(a===p)toast('EMS request closed · you left the pickup area.');continue
  }
  if(a===p&&(!canTravel()||ui.length||p.q.length&&!seat244()&&!player552()))continue;
  if(!free557().length)return;
  dispatch201(a,s.reason)
 }
}
function dispatchDebug557(o,{quick}){
 const units=fleet557();let h=group371('Mercy General',free557().length+' ready · '+pending557.size+' waiting · '+G.cars.filter(onBeat).length+' patrols available',pending557.has(personalId())?action371(quick('Cancel my call',()=>cancel557(personalId()),'close')):'');
 for(const c of units){const t=teams557.get(c),v=vans316.get(c);
  const step=v?status201(v):state557(c);
  const controls=toggle('Out of service',!!c.service557,b=>{c.service557=b;saveTimer=39;check557=0;redraw(true)},!!v)+action371(quick('Restock & service',()=>{c.ready557=0;c.hp=c.fuel=100;c.service557=false;check557=0},'tool',!!v||c.removed||c.stolen||c.flooded));
  const patient=v?timeFact('Patient',v.r.name+' · '+(v.q.mobile556?'Ambulatory':'Assisted')):'';
  h+=group371('Medic '+c.unit557+' · Bay '+c.mercy557,esc(step)+' · vehicle '+c.id,t.crew.map(a=>timeFact(a.role,esc(a.f.name))).join('')+patient+controls)
 }return h
}
