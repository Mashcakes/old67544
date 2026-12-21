function isSceneActor(a){return !!scene&&(a===scene.actor||a===scene.partner&&scene.stage!=='approach')}
function liveIncident(indoor=false){
 if(!!p.lot!==indoor||G.heat||p.ride&&abs(car()?.s||0)>2||G.rideJob||G.task?.time||G.accident||exchange||scene||p.armed||!G.flags.streetLife||inFacility())return false;
 const area=district(outside().x,outside().z),range=indoor?11:32;
 const pool=[...people(),...(indoor?guests:walkers)].filter(a=>sceneLot(a)===p.lot&&candidate(a)&&dist(p,a)<range);
 const choices=[];
 for(let actor of pool){
  const disposition=inclination(actor,area);if(!disposition)continue;
  const options=incidentCandidates(actor,pool,area,indoor);if(!options.length)continue;
  const score=disposition*(1.2-dist(p,actor)/range*.73)*Math.min(2,options.reduce((sum,[,w])=>sum+w,0));
  choices.push([{actor,options},score])
 }
 const selected=weightedPick(choices);if(!selected||Math.random()>Math.min(.94,.13+choices.reduce((v,[,w])=>v+w,0)*2.6))return false;
 const {actor,options}=selected,opt=weightedPick(options);if(!opt)return false;
 if(opt.target&&incoming)forgetHello();actor.target=actor.path=null;
 scene={...opt,actor,age:0,started:now(),stage:'approach',event:null};return true
}
Object.assign(personalTypes,{parking:['Parking scam','A stranger at the window asks for an unofficial parking fee.','Decline payment','Check the claim before paying.'],driver:['Driver intimidation','Someone knocks on your window and demands cash.','Speak calmly','Your composure matters.']});
function driverApproach(s,dt){
 const c=s.driverCar,a=s.actor;
 if(c.removed||c!==car()&&(!occupiedCar(c)||s.target)||s.target&&p.id!==s.target||s.stage==='approach'&&(abs(c.s)>2||s.age>7)||p.lot||s.age>14){finishScene();return}
 if(s.stage==='decision'){
  if(abs(c.s)>1.23||dist(c,a)>4.2||s.age>12.9){respondTarget('leave');return}a.a=angle(a,c);return
 }
 let dest=sideSpot(c,-1);if(!canStand(dest,.3))dest=sideSpot(c,1);s.goal=dest;
 if(dist(a,dest)>1.26||!clearLine(a,c,.16)){walkToward(a,dest,dt,2.88,.5);return}
 if(s.target){s.stage='decision';s.age=0;s.at=now();a.a=angle(a,c);a.motion=0;a.react='talk';a.reactUntil=worldTime+13;G.cool['street_'+p.id]=now()+5;rate=Math.min(rate,1);hudTimer=0;Sound.play('alert');return}
 c.stopFor=worldTime+6;c.s=0;c.braking=true;commitLocal(s)
}
function attachOffender(e,a){
 if(!e||!a)return;let r=citizen(a);e.actorKey=personKey(a);if(!r)return;
 r.last=now();r.lastKind=e.kind;r.next=now()+rnd(15,38);r.influence=cl((r.influence||0)+1,0,9);r.stress=cl(r.stress+9,0,100);
 if(knownActor(a)){stress(8,a);logMemory(e.kind+' · '+e.area+'.','tense',a)}
}
function personalFallout(a,v){
 if(!knownActor(a)||!knownActor(v))return;
 const r=relation(a.id,v.id);if(!r.met)return;
 r.trust=Math.max(-100,r.trust-24);r.tension=Math.min(100,r.tension+22);r.respect=Math.max(0,r.respect-18);
 r.nextHello=r.giveSpace=now()+72;
 if(v===p){cancelDates(a);if(recordOf(p).trusted===a.id)recordOf(p).check=0}
}
function incidentLevel(kind){return /Fatal|Attack/.test(kind)?3:/Carjacking|robbery|Cargo theft|Bag theft|Vehicle break-in|Burglary|Assault|Cash demand|Driver intimidation|Contract attracted|Injury|Forced entry|Leaving an/.test(kind)?2:1}
function commitLocal(s){
 const a=s.actor,v=s.victim,c=s.driverCar,q=s.indoor?L[s.indoor]:a,kind=s.kind,level=incidentLevel(kind),atStore=!!s.store;
 const notes=observeCrime(a,level,{npc:a,victim:v,driver:c,partner:s.partner,trade:!!s.partner});
 const e=s.event=logDispatch(kind,q,{place:s.store?.id||findLocation(q),suspect:a.wid??-1,statements:notes,level,lot:s.indoor||'',local:!s.remote,witnessed:!s.remote&&p.lot===sceneLot(a)&&dist(p,a)<24&&(p.ride?clearLine(p,a,.1):aware(p,a,p.lot,24))});
 attachOffender(e,a);s.age=0;s.stage='take';a.motion=a.moving=0;a.a=angle(a,s.goal);a.react='reach';a.reactUntil=worldTime+1.19;
 if(s.partner){let b=s.partner;b.a=angle(b,a);b.motion=0;b.react='reach';b.reactUntil=worldTime+1.2;b.pause=worldTime+2;localExchange(e);civilEarn(e.actorKey,Math.min(24,civilSpend(personKey(b),24)));citizen(b).next=now()+12}
 if(atStore){G.cool['storeEvent'+s.store.id]=G.day;if(kind!=='Trespass'){affectShelves(s.store);civilEarn(e.actorKey,20)}}
 if(s.property){let b=s.property;if(kind==='Unowned vehicle'){takeVehicle(s,b)}else{b.hp=Math.max(0,b.hp-int(rnd(5,13)));if(s.owner){e.target=s.owner;stress(6);recordCase('Personal incident',kind,'Vehicle damaged · '+s.area);moodlet('worried','My car was damaged in '+s.area+'.',5,52,p,true)}b.braking=true}}
 if(v||c){
  const victim=v||c,k=personKey(victim),r=citizen(victim);e.victimKey=k;personalFallout(a,victim);
  if(r){r.grace=now()+9;r.victim=(r.victim||0)+1;r.stress=cl(r.stress+18,0,100)}
  if(kind==='Carjacking')takeVehicle(s,c);
  else if(kind==='Assault'||kind==='Attack'){hurtCivilian(victim,kind==='Attack'?34:18)}
  else if(!householdKey(k)){e.loss=civilSpend(k,int(rnd(12,29)));civilEarn(e.actorKey,e.loss)}
  if(c){c.driverLine=kind==='Carjacking'?'I need help!':'What just happened?';c.lineUntil=worldTime+4}
  if(v){v.pause=worldTime+6;v.shout=/Attack|Assault/.test(kind)?'Help!':'Hey! That’s mine!';v.reactUntil=worldTime+4;
   if(knownActor(v)){v.incident=e.id;v.incidentAt=now();v.flavor='Shaken by '+kind.toLowerCase();moodlet('worried',kind+' in '+e.area+'.',10,68,v,true)}else v.memory='I was just involved in an incident. I need a moment.'}
 }
 queueReport(e);
 if(e.witnessed){toast(kind+' nearby · 9 to report','var(--gold)');stress(3);hudTimer=0}
}
