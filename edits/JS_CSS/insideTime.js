// Custody programs stay inside the existing case and day. The release clock
// runs during a sentence; no new judgment or inventory is created by a visit.
const unitPrograms={
 meal:['food','Meal service','meal',.5,'table','Food & water'],
 bathroom:['water','Restroom','toilet',.1,'toilet','Bladder & handwashing'],
 hygiene:['water','Wash up','sink',.25,'sink','Hygiene & comfort'],
 exercise:['body','Recreation','exercise',1,'yoga','Fitness & stress'],
 class:['book','Study group','study',2,'case','Logic & confidence'],
 laundry:['shirt','Laundry shift','washer',3,'washer','Cleaning · $12 credit'],
 call:['phone','Call home','peerCall',.5,'phone','Social connection'],
 plan:['file','Release planning','notes',1,'case','Prepare for your next job'],
 rest:['moon','Sleep','bed',6,'bed','Energy & recovery']
};
function custodyUniform(f){f.look=54;f.pal.shirt='#e18848';f.pal.pants='#934832';f.shades=false;f.wrist=f.jewel=f.frames=f.shoes=0;return f}
// The open dayroom passage occupies rows 2 and 3. Use the same grid as routing
// and cut the foreground railing away when the camera would look through it.
function unitPartition(){
 const x=cellCenter(7,0).x,h=(CAM.eye[0]-x)*(p.x-x)<0?.27:2.68;
 for(const [from,to] of [[-4,-2],[0,4]]){
  const z=from*TILE,len=(to-from)*TILE;
  for(let i=0;i<=(to-from)*4;i++)box(x,.02,z+i*TILE/4,.061,h,.061,'#67788a');
  for(const y of [.025,h-.08])box(x,y,z+len/2,.115,.117,len+.06,'#35475a')
 }
 flat(x,.031,-TILE,.29,TILE*2,'#cf9f63');
 box(-1.6,1.51,-5,3.6,.87,.087,'#283e52');facadeType(-1.6,1.95,-4.93,'UNIT B',2.89,.41,'#ffe7c4',.71)
}
const unitKey=(d,k)=>'unit_'+d.id+'_'+k;
const prisonContact=()=>people().filter(a=>a!==p&&!unavailable(a)&&!detained(a)&&!guarded(a)&&canSend(a)).sort((a,b)=>relation(b.id).trust-relation(a.id).trust)[0];
function prisonReason(d,k){
 if(d?.stage!=='prison'||p.lot!=='county'||p.q.length)return 'Busy';const x=G.cool[unitKey(d,k)]||0;
 if(d.until-now()<unitPrograms[k][3])return 'Release soon';
 if(['meal','rest','bathroom','hygiene'].includes(k))return x>now()?'Next '+dayStamp(x):'';
 if(k==='plan'&&x)return 'Plan filed';if(x===G.day)return 'Done today';
 if(!['plan','call'].includes(k)&&(G.h<6||G.h+unitPrograms[k][3]>21))return '06:00–21:00';return ''
}
function prisonDay(d){
 const list=Object.entries(unitPrograms).map(([k,[icon,label,,h,,benefit]])=>{const why=prisonReason(d,k);return tile(icon,label,why||spanLabel(h)+' · '+benefit,()=>unitActivity(d,k),'',!!why)}).join('');
 return `<div class="bureau-head"><small>HARBOR PRISON · UNIT B</small><strong>Daily routine</strong><p>${spanLabel(Math.max(0,d.until-now()))} to release · ${dayStamp(d.until)}</p></div><div class="stats">${stat('Energy',Math.round(p.need.energy))}${stat('Hunger',Math.round(100-p.need.food))}${stat('Stress',Math.round(p.bio.stress))}</div><p>Move around the unit or choose a program. Daytime activities end at 21:00. Meals, calls and personal care are available after hours.</p><div class="stack">${list}</div><hr>`
}
function blockPrompts(d){const options=[['e','Daily routine',()=>show('facility')]],near=nearestFurn();if(near?.d<2.3){const k=Object.keys(unitPrograms).find(id=>unitPrograms[id][4]===(near.f.prop||near.f.k)&&!prisonReason(d,id));if(k)options.push(['r',unitPrograms[k][1],()=>unitActivity(d,k)])}
 if(options.length===1)options.push(['r','Take a break',()=>unitBreak(d)]);return options
}
function unitBreak(d){
 if(courtFor(p)!==d||d.stage!=='prison'||p.q.length)return;
 const span=Math.min(1,d.until-now());
 if(span<.05)return toast('Release is coming up.');
 livedStep('reflect','Quiet time',span,0,roomFurniture().find(f=>f.k==='bench'),{title:'Quiet time',custody:true},()=>{stress(-5);changeNeed({comfort:9})})
}
function unitActivity(d,k){
 if(d!==courtFor(p)||!own(unitPrograms,k)||prisonReason(d,k))return;
 const [,label,motion,h,kind]=unitPrograms[k],f=roomFurniture().find(x=>(x.prop||x.k)===kind),a=k==='call'?prisonContact():null;
 const data={category:['plan','class'].includes(k)?'unit':'routine',title:label,speaker:k==='call'?(a?.f.name||'Community support'):'Unit counselor',parts:['Getting ready',label,'Wrap up'],custody:true,sleep:k==='rest'};
 if(k==='call')data.lines=['Hello? I’m glad you called.','How are you holding up in there?','Keep in touch. You’re not on your own.'];
 if(k==='plan')Object.assign(data,{detail:'What would make the first week out easier?',choice:['Work reference','A support group'],replies:['I’ll send a reference to the employment office.','A peer counselor will check in with you.']});
 livedStep(motion,label,h,0,f,data,()=>{
  if(courtFor(p)!==d)return;
  G.cool[unitKey(d,k)]=['rest','meal','bathroom','hygiene'].includes(k)?now()+(k==='meal'?3:k==='bathroom'?.25:1):G.day;
  if(k==='meal')changeNeed({food:59,water:59,comfort:8});
  if(k==='bathroom')changeNeed({bladder:95,hygiene:5});
  if(k==='hygiene')changeNeed({hygiene:69,comfort:15});
  if(k==='exercise'){skill('body',.4);stress(-13);changeNeed({fun:14,energy:-8,hygiene:-14});p.bio.fitness=cl(p.bio.fitness+2,0,100)}
  if(k==='class'){skill('logic',.54);moodlet('focused','Worked through a class with the group.',6,32);changeNeed({fun:8,social:10})}
  if(k==='laundry'){skill('cleaning',.66);bankChange(12,'Prison laundry shift');changeNeed({energy:-12,fun:-8})}
  if(k==='call'){changeNeed({social:48});stress(-16);if(a&&canSend(a)){changeRel(a,5);msg(a.f.name,'It was good to hear your voice. Call again when you can.')}moodlet('affectionate','Heard a friendly voice.',5,37)}
  if(k==='plan'){if(data.answer===1){stress(-23);changeNeed({social:25});msg('Community support','Public Health has free counseling after release.')}else{residentCard().plan=G.day+Math.ceil((d.until-now())/24)+7;msg('Unit counselor','You have a work reference. Your first shift after release gets +6 performance for one week.')}compliance(3)}
  if(k==='rest'){p.bio.load=Math.max(0,p.bio.load-24);p.bio.todaySleep+=h;changeNeed({energy:72,comfort:23});stress(-12)}
  logMemory(label+' · Harbor Prison','calm');toast(label+' complete.');saveTimer=39
 })
}
function unitClock(dt,sleep){
 if(!G.flags.motives)return;
 for(const d of detainees.values())if(d.stage==='prison'){
  const a=actorFor(d.key);if(!a?.need)continue;
  changeNeed({food:-dt*2.2,water:-dt*2.6,energy:sleep===a?dt*3:-dt*1.9,hygiene:-dt*1.8,social:-dt*1.1,bladder:-dt*2},a);
  if(G.flags.biology)stress((sleep===a?-1.7:.47)*dt,a);updateFeeling(a,dt,sleep===a)
 }
}
function insideAction(dt){
 const d=courtFor(p);if(!d||!['prison','court'].includes(d.stage))return false;
 runAnim=0;walkTarget=null;
 const fw=cl((key.w||key.arrowup?1:0)-(key.s||key.arrowdown?1:0)-joy.y,-1,1),lr=cl((key.d||key.arrowright?1:0)-(key.a||key.arrowleft?1:0)+joy.x,-1,1);
 if(d.stage==='prison'&&Math.hypot(fw,lr)>.14){
  p.q=[];p.a=camYaw+Math.atan2(lr,fw);const step=dt*2.68*walkRate(p.f);moveActor(p,sin(p.a)*step,-cos(p.a)*step);walkPhase+=dt*8;runAnim=.74
 }else if(p.q[0]?.live)queueTick(dt);
 if(courtFor(p)!==d)return true;
 trafficTick(dt);walkerTick(dt);residentMotion(dt);processReports(dt);
 if(!p.q[0]?.elapsed)advance(dt*opt.timeScale/120);
 if(saveTimer>35&&!G.over)saveGame(AUTO,true);return true
}
function attendPlea(option){
 const d=courtFor(p);if(!d||d.stage!=='court'||p.q.length)return;
 const argument={service:'I’m asking to serve the community.',mitigate:'Please consider my circumstances.',review:'Please review the testimony on record.'}[option];
 const v={category:'hearing',title:'Hearing',motions:['notes','speaking','notes'],parts:['Case called','Present your case','Ruling'],speaker:'Palmera County Court',seconds:8,lines:['Case '+d.id+' · '+d.charge,argument,'The court has reviewed the record.']};
 livedStep('notes','Hearing',.5,0,null,v,()=>finishHearing(d,option))
}
function supervisedVisit(d,a){
 const site=stationOf(d),r=relation(a.id);
 if(p.lot!==site)return openMap(site);
 if(d.lastVisit===G.day||silenced(a)||r.muted||r.giveSpace>now()||!r.met||a.noContact)return toast('A visit isn’t possible right now.');
 if(d.until-now()<.54)return toast('There isn’t enough time before their transfer or release.');
 const v={actor:a,category:'visit',title:'Supervised visit',speaker:shortName(a),seconds:8.8,parts:['Check in','Visiting','Goodbyes'],motions:['notes','duet','speaking'],detail:'I’m finding it hard to keep up with life on the outside.',choice:['Listen','Share news from home'],replies:['It helps to talk about it.','That’s good to hear. Tell me more.']};
 guardTime(.5,()=>livedStep('duet','Visit '+shortName(a),.5,0,closestFixture(['bench','case']),v,()=>{
  if(courtFor(a)!==d||p.lot!==site||d.lastVisit===G.day)return;
  d.lastVisit=G.day;stress(v.answer===0?-15:-10,a);changeRel(a,8);changeNeed({social:v.answer===1?28:18},a);changeNeed({social:14});msg(a.f.name,'It helped to see you. Thanks for coming.')
 }))
}
function paroleVisit(type){
 const l=L.office,terminal=!serviceOpen(l),daily=type==='check',vance=G.people.vance;
 if(p.lot!=='office'&&(p.lot||distanceToLot(p,l)>9))return openMap(l.id);
 if(p.q.length||p.ride||G.rideJob||G.surrender||G.heat||inFacility())return toast('Finish your current activity first.');
 if(daily&&terminal)return perform('notes','After-hours check-in',.2,0,()=>checkIn(true));
 if(terminal)return toast('Come back during office hours.');
 if(!p.lot)enterLot(l.id);if(p.lot!==l.id)return;
 const data={category:'service',speaker:'Parole Office',actor:vance?.lot===p.lot?vance:null,motions:['speaking','notes','speaking']};
 const desk=closestFixture(['case','counter','desk']);
 if(daily){
  Object.assign(data,{title:'Daily check-in',parts:['Report in','Review progress','Sign out'],seconds:7.8,speaker:data.actor?'Elena Vance':'Parole Office',detail:'Before you sign out, how’s the week going?',choice:['Discuss work','Talk about stress'],replies:['Regular hours help. Try Union Hall or the public jobs board.','It’s a lot to take on. Public Health offers counseling.']});
  livedStep('notes',data.title,.2,0,desk,data,()=>{if(data.answer===0)skill('social',.12);if(data.answer===1)stress(-8);checkIn(true)})
 }else if(type==='service'){
  if(G.h+3>l.hours[1])return toast('Allow three hours before the office closes.');
  Object.assign(data,{title:'Community service',motions:['notes','parcel','tidyPark'],parts:['Get assignment','Sort donations','Clear work area']});
  guardTime(3,()=>livedStep('parcel',data.title,3,0,desk,data,()=>{
   if(G.cool.service===G.day)return;G.cool.service=G.day;compliance(12);G.parole.strikes=Math.max(0,G.parole.strikes-1);wish('work');changeNeed({social:12,energy:-12});skill('cleaning',.33);moodlet('confident','Community service',4,39);banner('Community service','Assignment complete · '+Math.round(G.parole.value)+'% standing')
  }))
 }else{
  Object.assign(data,{title:'Release hearing',lines:['We’ll review your record together.','Your attendance and standing are on file.','The review is complete.']});
  livedStep('notes',data.title,.5,0,desk,data,()=>hearing(true))
 }
}
