// Game-only care courses. Progress, not frame count, dispenses supplies;
// a time jump therefore consumes exactly what an ordinary night's rest does.
function loadPlan(v){
 if(!v||!['illness','injury','combined','postpartum','checkup'].includes(v.kind))return null;
 const m={kind:v.kind,grade:int(v.grade,1,1,3),aid:!!v.aid,emergency:!!v.emergency,site:text(v.site,'Mercy General',38)};
 for(let k of ['total','progress','stay','cost','start','injury','ill','end','low'])m[k]=num(v[k],0,0,1e8);
 m.total=cl(m.total,1,168);m.progress=cl(m.progress,0,m.total);m.stay=cl(m.stay,0,m.total);return m
}
const careNames={injury:['Bruising & strain','Mobility injury','Trauma recovery'],illness:['Mild illness','Fever & fatigue','Acute illness'],combined:['Strain & illness','Injury with illness','Complex recovery'],postpartum:['Postnatal care','Postnatal care','Postnatal care'],checkup:['Wellness check','Wellness check','Wellness check']};
const careTitle=m=>careNames[m.kind][m.grade-1];
const remaining=m=>Math.max(0,m.total-m.progress);
const durationText=h=>h<=0?'Complete':h<1?Math.max(1,Math.ceil(h*60))+' min':Math.floor(h/24)>0?Math.floor(h/24)+'d '+Math.floor(h%24)+'h':Math.ceil(h)+'h';
const treatmentLabel=m=>careTitle(m)+' · '+durationText(remaining(m))+' of care left';
const careLook=(a,f=a.f)=>needsCrutches(a)?{...f,mobility:true}:f;
const hasCycleCare=a=>recordOf(a)?.aidDay===G.day||!!recordOf(a)?.gear?.personal;
const nearHospitalNeed=()=>!p.ride&&!G.heat&&!G.rideJob&&!G.task?.time&&!inFacility()&&!careOf(p)&&(p.hp<62||p.bio.injury>=5||p.bio.ill>2);
// Stock is derived from the saved treatment clock. A reload, a time skip
// and a series of ordinary ticks all leave exactly the same amount.
const dispensed=(m,count,at=m.progress)=>at>=m.total?count:Math.min(count-1,Math.floor(count*at/m.total+.5));
function planItems(m){let g=m.grade,n=Math.ceil(m.total/12),inj=['injury','combined'].includes(m.kind),ill=['illness','combined'].includes(m.kind);
 const list=[[m.emergency?'Emergency assessment':m.kind==='checkup'?'Wellness appointment':'Doctor consultation',1,m.emergency?84:m.kind==='checkup'?25:32]];
 if(m.kind==='checkup')return list;
 if(g===3||m.emergency)list.push(['Hospital observation',1,g===3?95:42]);
 if(inj&&g>=2)list.push(['Imaging & exam',1,36]);
 if(inj||g>1||m.kind==='postpartum')list.push(['Painkillers',n,4,true]);
 if(inj)list.push(['Dressing kit',Math.ceil(n/2),8,true]);
 if(ill)list.push(['Recovery fluids',n,3,true],['Symptom relief',Math.ceil(n/2),6,true]);
 if(m.kind==='postpartum')list.push(['Postnatal supplies',n,4,true]);
 if(m.aid)list.push(['Crutches · loan',1,18,false,true]);return list
}
function makeCarePlan(a,emergency=false,reason=''){
 const bio=a.bio||{},r=citizen(a),hp=a.type===undefined?a.hp??r.well:r.well;
 let injury=Math.max(bio.injury||0,(100-hp)*.19),ill=bio.ill||0;if(reason==='illness')ill=Math.max(ill,12);if(reason==='injury')injury=Math.max(injury,3);
 const kind=reason==='postpartum'?reason:injury>=1&&ill>0?'combined':ill>0?'illness':injury>=1||emergency?'injury':'checkup';
 let grade=emergency||hp<37||injury>=14||ill>30?3:hp<70||injury>=6||ill>=13||kind==='postpartum'?2:1;
 const total=kind==='checkup'?1:[0,24,48,72][grade]+(kind==='combined'?12:0),stay=grade===3?10:kind==='postpartum'?4:0;
 const m={kind,grade,emergency,total,progress:0,stay,aid:grade>=2&&['injury','combined'].includes(kind),injury,ill,start:now(),low:cl(hp,0,100),site:stay?'Mercy General':L[a.lot]?.template==='clinic'?L[a.lot].n:a===p?'Mercy telehealth':'Community clinic'};
 m.cost=planItems(m).reduce((s,[,n,price])=>s+n*price,0);return m
}
function payHealth(k,sum){
 const r=recordOf(k),v=Math.min(sum,r.debt||0,cashOn(k));if(!v)return 0;
 if(householdKey(k)){if(!spend(v,'Medical bill · '+r.name))return 0}else civilSpend(k,v);
 r.debt-=v;r.paid=(r.paid||0)+v;return v
}
function beginCare(a,emergency=false,reason='',legacy=false){
 if(!a||a.dead||a.gone&&!a.down&&!a.inCustody&&!a.inCare)return;
 const k=personKey(a),r=citizen(a);if(!r)return;
 let m=makeCarePlan(a,emergency,reason),was=r.care,me=a===p;
 if(was&&m.grade<=was.grade&&!emergency&&!a.down)return;
 if(was&&was.stay&&emergency)return;
 if(me&&m.stay&&!detained(p)){
  const c=car();if(c)c.s=0;closeActivity();clearHeat();G.civic.excused=G.day
 }
 r.visits=(r.visits||0)+1;r.careDue=0;r.last=now();r.receipts=(r.receipts||0)+m.cost;r.debt=(r.debt||0)+(legacy?0:m.cost);r.bill=m;
 let paid=legacy?0:payHealth(k,m.cost);
 if(m.kind!=='checkup'){r.care=m;activeMedical.add(k)}else{m.progress=1;m.end=now();r.checked=G.day}
 const hp=Math.max(46,m.low);r.well=hp;
 if(a.type===undefined){a.hp=hp;a.down=false;a.recover=0;a.motion=0}
 if(knownActor(a)){
  const b=a.bio;b.ill=m.ill;b.injury=m.injury;b.immunity=Math.max(68,b.immunity);b.load=Math.min(46,b.load);stress(-10,a);
  changeNeed({energy:18,water:38,food:25,comfort:14},a);moodlet('calm',m.kind==='checkup'?'Completed a wellness check.':'Following a treatment plan: '+careTitle(m)+'.',5,42,a,true)
 }
 if(a.wid!=null)delete G.casualties[a.wid];
 if(!detained(k)){
  if(m.stay){pauseCitizen(a,'care');if(knownActor(a))medicalRoom(a)}
  else if(!me&&m.kind!=='checkup'){
   m.stay=.7;pauseCitizen(a,'care');if(knownActor(a))medicalRoom(a)
  }
 }
 if(me&&!legacy){msg('Mercy General',careTitle(m)+' · '+money(m.cost)+' billed. '+money(paid)+' paid.'+(r.debt?' Balance: '+money(r.debt)+'.':'')+(r.care?' Your supplies are managed automatically.':''));banner(m.stay?'Hospital admission':careTitle(m),m.stay?'Mercy General · E for treatment':money(m.cost)+' · '+(r.care?'Course started':'Visit complete'),3100);saveTimer=39}
 if(!me&&knownActor(a)&&relation(a.id).met&&!silenced(a)&&!legacy)msg(a.f.name,m.grade===3?'I’m at Mercy General. They’re keeping me for observation.':'I’m getting checked out. I’ll need to rest for a while.');return m
}
function medicalRoom(a){a.ride=0;a.lot='clinic';a.where='clinic';a.ward=true;a.visit=0;a.a=PI;a.flavor='Under medical care';a.seated=true;Object.assign(a,{x:4.55,z:2.38});if(a===p){camYaw=0;G.access=null;staffFacility();hudTimer=0}}
function injuryIntake(a,damage,serious){
 if(!a||a.dead||a.unit)return;let r=citizen(a);if(!r)return;r.well=a.hp;r.careDue=now()+(serious?.095:.22);
 if(knownActor(a))a.bio.injury=Math.max(a.bio.injury,damage*.23)
}
function hurtCivilian(a,damage){
 if(!a||a.dead)return;let r=citizen(a);if(!r)return;
 r.well=Math.max(1,(a.type!==undefined?r.well:a.hp??r.well)-damage);
 if(a.type===undefined)a.hp=r.well;
 if(knownActor(a)){a.bio.injury=Math.max(a.bio.injury,damage*.23);stress(10,a);moodlet('unwell','I need to see a doctor.',4,72,a,true)}
 r.careDue=now()+.11;if(r.well<35&&a.type===undefined){a.down=true;a.groundUntil=worldTime+6;a.recover=now()+12}
}
function medicalResponse(){
 for(let a of people())if(a!==p&&!a.dead&&a.down&&!a.ward&&(worldTime>=(a.groundUntil||0)||now()>=a.recover))beginCare(a,a.hp<36,'injury');
}
function healthWatch(){
 for(const a of people()){
  let r=recordOf(a);if(!r||r.care||a.dead||a.down||a.ward)continue;
  if(G.flags.biology&&!(r.lastCold>now()-96)&&!a.bio.ill&&Math.random()<(.00011+(100-a.bio.immunity)*.000002)*(a.bio.exposure>65?1.6:1)){
   r.lastCold=now();a.bio.ill=int(rnd(10,24));moodlet('unwell','I should book a checkup.',6,52,a,true);if(a===p)toast('Feeling unwell · Phone → Health')
  }
  if(a===p){if((a.bio.ill>0||a.bio.injury>1||a.hp<80)&&!(r.lastAid>now()-16)){r.lastAid=now();msg('Health','Not feeling well? Book a consultation from Health or visit Mercy General.')}continue}
  if(!a.ride&&(a.bio.ill>0||a.hp<92||a.bio.injury>1.3)&&!r.careDue)r.careDue=now()+.19;
 }
 for(let [k,r] of Object.entries(G.civic.people))if(r.careDue&&now()>=r.careDue){
  const a=actorFor(k);if(!a||a.dead||a===p){r.careDue=0;continue}
  if(isSceneActor(a)&&!a.down||a.ride&&!a.down||callerBusy(a)&&!a.down)continue;
  r.careDue=0;beginCare(a,(a.type===undefined?a.hp:r.well)<37,a.bio?.ill?'':'injury')
 }
}
function careClock(dt,sleeping){
 for(const k of activeMedical){
  const r=recordOf(k),m=r?.care,a=actorFor(k);if(!m){activeMedical.delete(k);continue}
  if(a?.dead){delete r.care;activeMedical.delete(k);continue}
  const me=a===p,sl=sleeping===a&&!!a||!me&&(G.h<6||G.h>22.4),was=m.stay;
  if(a?.down||me&&a.hp<=0)continue;
  const delta=dt*(sl?1.28:1),previous=m.progress;m.progress=Math.min(m.total,previous+delta);m.stay=Math.max(0,was-delta);
  const frac=remaining(m)/m.total;
  r.well=Math.min(100,Math.max(46,m.low)+(100-Math.max(46,m.low))*(1-frac));
  if(a?.type===undefined&&a){a.hp=Math.max(a.hp||0,r.well);
   if(knownActor(a)){
    const b=a.bio;if(m.ill)b.ill=m.ill*frac;if(m.injury)b.injury=m.injury*frac;
    const packs=Math.ceil(m.total/12),used=dispensed(m,packs)-dispensed(m,packs,previous);
    if(used>0){changeNeed({comfort:7*used,water:m.ill?5*used:0},a);stress(-2*used,a)}
    if(was){if(me)G.civic.excused=G.day;for(let j in a.need)a.need[j]=Math.max(63,a.need[j]);if(sl)b.todaySleep+=dt;stress(-dt*2,a)}
    if(!sl&&m.aid)b.load=cl(b.load+dt*.6,0,100)
   }
  }
  if(was&&m.stay<.00001)m.stay=0;
  if(was&&!m.stay&&!detained(k)){resumeCitizen(k,'clinic');if(me){banner('Discharged','Supplies continue automatically.');msg('Mercy General','You’re ready for home care. '+treatmentLabel(m)+'.')}}
  if(!remaining(m)){
   m.end=now();r.bill=m;delete r.care;activeMedical.delete(k);r.lastAid=now();
   if(knownActor(a)){a.hp=100;a.bio.immunity=Math.max(72,a.bio.immunity);moodlet('energized','Finished treatment. Back on my feet.',7,46,a,true)}
   if(me){msg('Mercy General','Course complete. Remaining supplies cleared'+(m.aid?' and crutches returned':'')+'.');toast('Treatment complete · supplies cleared','var(--green)');hudTimer=0}
  }
 }
}
const activeMedical=new Set();
function crutches3(sw){for(let i of [-1,1]){const dx=i*.31,z=.1*sw*i;link([dx,.81,.01],[dx*1.22,.06,z-.13],.023,'#b5d7de',.022,6);link([dx,.81,.01],[dx,1.17,.15],.026,'#8eaabb',.024,6);link([dx,.81,.01],[dx,1.17,-.13],.026,'#8eaabb',.024,6);link([dx,1.17,-.16],[dx,1.17,.18],.047,'#364358');link([dx,.94,-.08],[dx,.94,.11],.03,'#344253');cylinder(dx*1.22,.02,z-.13,.041,.074,'#2a3342',7)}}
function seekCare(){
 if(!canTravel()||p.ride||p.q.length||p.armed||inFacility()){toast('Stop in a safe place first.');return}
 const m=makeCarePlan(p);if(careOf(p))return;
 confirmBox(m.kind==='checkup'?'Book a checkup?':'Begin treatment?',careTitle(m)+' · '+money(m.cost)+'. Your balance covers what you can pay; any remainder stays on your medical account. '+(m.stay?'Includes a stay at Mercy General.':'Allow 30 minutes.'),()=>{
  closeAll();beginCare(p);advance(.5);saveGame(AUTO,true);if(!G.over)show(inFacility()?'facility':'health',{tab:'plan'})
 },m.kind==='checkup'?'Book checkup':'Begin treatment')
}
function restInCare(hours){
 if(!canTravel()||p.ride||G.task?.time||p.q.length||inFacility())return;
 closeAll();advance(hours,p);changeNeed({energy:hours*12,comfort:hours*5});p.bio.stamina=100;saveTimer=38;if(!G.over)show('health',{})
}
