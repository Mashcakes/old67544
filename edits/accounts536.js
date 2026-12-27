const facts536=e=>e.statements.some(w=>!w.last536&&filed510(w)&&(w.person||w.unit||w.outfit));
const civil536=d=>G.local.log.find(e=>e.physical530&&e.reported&&e.actorKey===d.key&&e.id===d.event);
function supplement536(e){
 const d=G.civic.cases.find(v=>v.event===e.id&&v.key===e.actorKey);
 if(d&&(d.stage==='transit'||d.stage==='holding'))d.basis=Math.min(6,d.basis+1)
}
function ending536(s){
 const e=s.event,room=16-e.statements.length;if(room<=0)return;
 // See the separation, not the original shove. No claim about a person's
 // identity or who started it, including when the observer wears a uniform.
 const more=observeCrime(p,e.level,{npc:s.actor,after536:e}).slice(0,room);
 if(!more.length)return;
 e.statements.push(...more);
 if(!e.reported&&!e.pending&&more.some(w=>w.call))queueReport(e)
}
function inquire536(s,o,dt){
 // Walk to the reported place. Neither person is a pursuit target.
 const e=s.event;
 if(dist(o,e)>3.4){walkToward(o,e,dt,2.18,2.2);return}
 o.motion=0;o.order=0;
 if(s.asked536){
  if(interview531?.ask536===s&&canHear531(interview531)){o.a=angle(o,p);return}
  if(!e.follow521)finishScene();return
 }
 if(interview531||p.lot||!samePlane321(o,p)||!aware(o,p,'',8.6))return;
 const v={owner:p,city:G,e,o,ask536:s,until:worldTime+(s.askLeft536??12)};
 if(!canHear531(v))return;
 if(incoming)forgetHello();s.asked536=true;interview531=v;o.a=angle(o,p);hudTimer=0
}
function save536(){
 const s=scene,e=s?.event;if(!e?.physical530||s.indoor||e.resolved||watching)return;
 return {id:e.id,unit:localUnit?.id,stage:s.stage,age:s.age,runTo:s.runTo,
  left:(s.limit384||34)-s.age,elapsed:s.stage==='settled'?s.age-s.stopTime:0,
  emerge:responseWalker?.emerging||0,ask:interview531?.ask536===s?interview531.until-worldTime:0}
}
function restore536(v){
 if(!v||scene||p.lot||inFacility()||!G.flags.streetLife)return;
 const e=G.local.log.find(e=>e.id===v.id&&e.physical530&&e.target===p.id&&!e.resolved);
 if(!e||e.at>now()||now()-e.at>4)return;
 const a=actorFor(e.actorKey);
 if(!a||a===p||a.lot||a.down||a.ward||a.dead||a.ride||a.gone||detained(a)||dist(a,p)>85||dist(a,e)>36)return;
 const age=num(v.age,0,0,200),run=v.runTo;
 // Never replay a strike, injury, relationship change or transfer of goods.
 scene={event:e,actor:a,kind:e.kind,target:e.target,area:e.area,age,started:e.at,indoor:'',
  stage:v.stage==='take'&&age<1.18?'take':'run',again384:worldTime+.35,limit384:age+num(v.left,34,.1,180),
  runTo:run&&Number.isFinite(run.x+run.z)&&dist(a,run)<30?coords(run):coords(a)};
 if(v.ask>0)scene.askLeft536=num(v.ask,0,0,12);
 a.motion=0;a.path=a.target=null
}
function resume536(c,o,v){
 prepareUnit(c);c.response=true;localUnit=c;
 if(!o||o.down||o.lot)return;
 c.vacant=true;c.s=0;c.duty='deployed';responseWalker=o;
 o.emerging=num(v.emerge,0,0,.91);
 if(o.emerging)o.goal=freeFoot(sideSpot(c,o.side));
 const a=scene.actor;
 if(v.stage==='settled'&&!o.emerging&&facts536(scene.event)&&dist(a,o)<2.15&&footSegment(o,a,'',.2)&&clear530(o,a)){
  scene.stage='settled';scene.stopTime=scene.age-num(v.elapsed,0,0,2.88);o.order=1;
  a.react='hands';a.reactUntil=worldTime+3.2
 }
}