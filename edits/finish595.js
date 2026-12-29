// 595 · Both ends of an ambulance call.
// On the player's own shift the doors used to open for six seconds and
// nobody was there. The shift now uses the same crew, stretcher and paths
// as every other call, with one decision to make beside the patient.
const cases595=[
 ['Heat exhaustion','Skin is hot. Dizzy, dry mouth.',['Cool down & fluids','Warm blanket']],
 ['Low blood sugar','Shaky and sweating. Skipped lunch for a meeting.',['Glucose gel','Ice pack']],
 ['Fall from a scooter','Wrist is swollen. Can move the fingers.',['Splint the wrist','Walk it off']],
 ['Chest tightness','Pressure for twenty minutes. Pale.',['Heart monitor & oxygen','Antacid and wait']],
 ['Asthma','Short breaths, can’t finish a sentence.',['Nebulizer','Paper bag']],
 ['Allergic reaction','Hives, lips are swelling. Tried a protein bar.',['Epinephrine','Moisturizer']]
];
const case595=t=>cases595[mod(t.serial273*7+G.seed,cases595.length)];
function pin595(t){
 const l=L[t.steps.at(-2)?.id];if(!l)return null;
 return t.pin595??=coords(freeFoot(localPoint({...(l.entry||l),a:0},1.5,0)))
}
// The run in progress, in the shape the shared renderer and camera expect.
function job595(){
 const t=G?.task;if(t?.type!=='medical')return null;
 const c=G.cars.find(c=>c.id===t.ride);if(!c||c.removed)return null;
 const v=active316(c),q=v?.q;if(!v?.job)return null;
 if(q.phase===3)return null;
 const at=q.phase===4?L.clinic.entry:pin595(t);if(!at||q.phase!==4&&t.i<t.steps.length-2)return null;
 Object.assign(q,{x:at.x,z:at.z});v.r={face:v.a.f};v.a.down=true;
 const here={...coords(c),a:c.a};if(!v.stop||dist(v.stop.here,here)>.3)v.stop=v.dock={here};
 if(v.phase432!==q.phase)prepare432(v);
 if(q.phase&&v.foot432)q.age=Math.min(q.age,v.foot432.total);
 return v
}
const onScene595=()=>{const t=G?.task;return t?.type==='medical'&&t.hold316>0?job595():null};
function ask595(){
 const t=G?.task,v=onScene595();
 return v?.q.phase===1&&!t.care595&&v.foot432&&t.hold316>=v.foot432.approach?v:null
}
function answer595(n,partner=false){
 const t=G.task;if(!ask595())return;
 const [name,,care]=case595(t),order=t.serial273%2?[1,0]:[0,1],right=order[n]===0;
 t.care595=right?1:2;hudTimer=0;Sound.play('select');
 const mate=active316(car())?.crew[1].name.split(' ')[0]||'Partner';
 if(partner)toast(mate+': “'+care[0]+'. Got it.”');
 else if(right){skill('logic',.12);toast(mate+': “Good call. They’re settling.”','var(--green)')}
 else{t.redo595=2.4;stress(4);toast(mate+': “Hold on. For '+name.toLowerCase()+' we want: '+care[0].toLowerCase()+'.”','var(--gold)')}
}
function prompts595(){
 if(!ask595())return null;
 const t=G.task,care=case595(t)[2],order=t.serial273%2?[1,0]:[0,1];
 return [['e',care[order[0]],()=>answer595(0)],['r',care[order[1]],()=>answer595(1)]]
}
function shift595(t,c,s,dt){
 const drop=t.i===t.steps.length-1,mine=c?.id===t.ride,distance=mine?dist(c,s):Infinity;
 const locked=t.hold316>0&&(drop||t.load595);
 if(locked&&mine){
  if(abs(c.s)>.05&&worldTime>(t.ask316||0)){toast('The rear doors are open. Wait for your partner.');t.ask316=worldTime+4}
  c.s=0
 }else if(distance>(drop&&c?.mercy557?2.56:9.4)||abs(c.s)>.54){
  if(t.hold316){t.hold316=0;t.care595=0;toast('Your partner ran back to the cab. The patient is still waiting.')}
  if(distance<14&&worldTime>(t.ask316||0)){toast('Pull over and stop for '+(drop?'hospital handoff.':'the patient.'));t.ask316=worldTime+5}
  return
 }
 if(!t.hold316&&!drop&&!t.load595)t.arrive595=t.elapsed;
 // Undoing the wrong treatment takes time, with everyone still kneeling there.
 if(t.redo595>0){t.redo595-=dt;return}
 t.hold316=(t.hold316||0)+dt;
 const v=job595(),f=v?.foot432;if(!f)return;
 const [name,signs]=case595(t);
 if(!drop&&!t.load595){
  if(t.said595!==t.serial273&&t.hold316>=f.approach){t.said595=t.serial273;banner(v.a.f.name,signs,4200);hudTimer=0}
  // The crew can wait for a decision, but the patient cannot wait forever.
  if(!t.care595&&t.hold316>f.total-.3){
   t.wait595=(t.wait595||0)+dt;t.hold316=f.total-.3;
   if(t.wait595>9)answer595(t.serial273%2?1:0,true);
   return
  }
  if(t.hold316>=f.total){t.load595=true;t.hold316=.001;hudTimer=0;job595()}
  return
 }
 if(t.hold316<f.total)return;
 t.hold316=0;
 if(!drop){t.load595=false;nextStep();toast(v.a.f.name.split(' ')[0]+' is on board · Bay '+(c.mercy557||1)+', Mercy General.');return}
 const report={who:v.a.f.name,name,care:t.care595,arrive:t.arrive595||0,total:t.elapsed,fee:t.fee,unit:c.unit557,loan:!!c.mercy557,mate:v.crew[1].name};
 nextStep();
 if(!G.task&&!ui.length)show('run595',report)
}
V.run595=o=>{
 const min=s=>Math.max(1,Math.round(s*opt.timeScale/24))+' min';
 const care=o.care===1?'Right first time':'Corrected on scene';
 return panel('Run complete','Medic '+(o.unit||'')+' · '+usClock44(G.h),civicHero('care',o.who,o.name,'Handed over to Ward 3','clinic')+`<div class="box">${timeFact('Reached the patient',min(o.arrive))}${timeFact('Care',care)}${timeFact('Partner',esc(o.mate))}${timeFact('Paid',money(o.fee))}</div><p>${o.care===1?'The ward says they are asking for the Wi-Fi password. That is a good sign.':'The ward has it from here. Your partner bought you a coffee and a pocket guide.'}</p>`,
 btn('End shift',()=>{closeAll();if(car())leaveCar(true)},'',false,'key')+btn('Take another call',()=>{closeAll();sideJob('medical')},'primary'),'narrow','care')
};
// The patient's end. Being cleared is not the same as being gone: sign out
// and walk to the door. Left alone for two hours, the ward does it for you.
function clear595(m,skip){
 if(skip||!p.ward||p.lot!=='clinic'||suite202()||m.ready595||G.over)return false;
 m.ready595=now();
 if(!p.q[0]?.live&&!m.walk202)rise202(true);
 banner('Cleared to go home','Sign out when you are ready.',4200);Sound.play('good');hudTimer=0;
 line421(p.id,'Mercy General','You’re cleared to leave. Sign out at the bedside. '+treatmentLabel(m)+'.');
 return true
}
function signOut595(ride=''){
 const m=careOf(p);closeAll();if(!p.ward||detained(p))return;
 if(m)delete m.ready595;p.q=[];p.ward=p.inCare=p.seated=false;p.atRest=false;p.visit=0;
 G.access=null;Object.assign(p,door);p.a=0;p.flavor='Just released';resetKeys();populateRoom();camMode=3;camHold=0;shot95=null;hudTimer=0;saveTimer=39;
 toast('Discharged · The exit is behind you.');
 if(ride){exitLot();show('rides',{type:ride})}
}
function late595(){
 const m=p?.ward&&careOf(p);if(!m?.ready595||detained(p)||now()-m.ready595<2||p.q[0]?.live||ui.length)return;
 signOut595();toast('The ward needed the bed. You were walked to reception.')
}
function wardKeys595(){
 const m=careOf(p);if(!m?.ready595||suite202())return null;
 return [['e','Sign out',()=>show('leave595')],['r','Get a ride',()=>signOut595('share')],['v',m.walk202?'Sit on the bed':'Get up',()=>rise202(!m.walk202)]]
}
V.leave595=o=>{
 const m=careOf(p)||o.m,r=recordOf(p);if(!m)return panel('Discharged','','You are free to go.',btn('Continue',closeAll),'narrow','check');
 const file=m.chart319||{},a=file.field||file.arrival,b=file.release||reading319(p,m);
 const vital=(n,x,y,u='')=>timeFact(n,x!=null&&x!==y?x+u+' → '+y+u:y+u);
 const body=civicHero('care',m.site,careTitle(m),durationText(remaining(m))+' of home care left','clinic')+`<div class="box">${vital('Pulse',a?.pulse,b.pulse,' bpm')}${vital('Pain',a?.pain,b.pain,' / 100')}${timeFact('At home',m.aid?'Crutches · rest when it hurts':'Supplies are used automatically')}${timeFact('Work today','Excused')}</div><div class="box">${timeFact('Your share of this visit',money(m.cost||0))}${timeFact('Still owed',money(r?.debt||0))}</div>`;
 return panel('Discharge summary','Mercy General · '+usClock44(G.h),body,o.done?btn('Continue',closeAll,'primary'):btn('Stay a little longer',closeAll)+btn('Sign out & get a ride',()=>signOut595('share'),'',false,'car')+btn('Sign out',()=>signOut595(),'primary'),'narrow','care')
};
