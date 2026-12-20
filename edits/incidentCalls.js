// Reports are a snapshot at the place and time of the incident. Keep live
// callers out of the save graph: in particular, a driver is not the car.
const speaking=new WeakMap();
const callTime=seconds=>seconds*opt.timeScale/120;
function outfitAt(f){
 if(!f)return null;
 return {look:f.look,top:f.pal.shirt,lower:f.pal.pants,hair:f.hair,hue:f.pal.hair,shades:f.shades}
}
function readOutfit(v){
 if(!v||!isColor(v.top)||!isColor(v.lower))return null;
 return {look:int(v.look,0,0,wardrobe.length-1),top:v.top,lower:v.lower,hair:int(v.hair,-1,-1,9),hue:isColor(v.hue)?v.hue:'#433330',shades:!!v.shades}
}
function matchesClothing(f,d){
 if(!d||d.look!==f.look||d.top!==f.pal.shirt)return false;
 if(![5,9,12,13,22,27].includes(f.look)&&d.lower!==f.pal.pants)return false;
 // A tentative description is not the same as an established identity.
 return d.hair===f.hair||d.hue===f.pal.hair&&d.shades===f.shades
}
function idEvidence(b){return b.person?'Face + outfit'+(b.carId?' + vehicle':''):b.outfit?b.carId?'Outfit + vehicle':'Outfit only':b.carId?'Vehicle only':'No identification'}
function followsNotice(b){
 if(!b||b.cleared===p.id)return false;
 return !!(b.person?b.person===p.id:matchesClothing(p.f,b.outfit))||!!(b.carId&&car()?.id===b.carId)
}
function cleanStatements(list){return arr(list).filter(Boolean).slice(0,16).map(s=>({name:text(s.name,'Resident',36),id:text(s.id,'',74),person:!!s.person,outfit:!!s.outfit||!!s.person,vehicle:!!s.vehicle,call:!!s.call,unit:!!s.unit,filed:!!s.filed,failed:!!s.failed,from:num(s.from),end:num(s.end),remote:!!s.remote,radio:int(s.radio)}))}
function restoreDispatch(l,g){
 for(let b of l.bolos){
  if(b.person&&!b.outfit)b.outfit=outfitAt(g.people[b.person]?.f);
  if(!b.color&&b.carId)b.color=g.cars.find(c=>c.id===b.carId)?.col;
 }
 for(let e of l.log){
  for(let s of e.statements){if(e.reported&&s.call&&!s.failed)s.filed=true;if(e.pending&&!s.end){s.from=e.at;s.end=e.due}}
  if(!e.description&&e.player&&e.pending)e.description=outfitAt(g.people[e.player]?.f);
  if(e.review==='onsite')e.review='assigned';
 }
 const active=l.bolos.find(b=>b.id===l.trail?.id);
 if(active){l.trail.outfit=active.outfit;l.trail.cleared=active.cleared}
 return l
}
function callerFor(s){
 let a=speaking.get(s);
 if(!a){
  if(own(G.people,s.id))a=G.people[s.id];
  else if(s.id.startsWith('driver'))a=G.cars.find(c=>s.id==='driver'+c.id);
  else a=walkers.find(w=>s.id==='ped'+w.wid||s.id===w.witnessKey)||guests.find(g=>s.id==='guest'+g.source);
  if(a)speaking.set(s,a)
 }
 return a
}
function callerBusy(a){return a?.phoneUntil>now()}
function callingPose(s,active){
 const a=callerFor(s);if(!a||s.remote)return;
 if(active){
  a.phoneUntil=Math.max(a.phoneUntil||0,s.end);
  if(s.id.startsWith('driver')){a.stopFor=worldTime+.45;a.braking=true;return}
  if(incoming?.a===a)forgetHello();a.motion=a.moving=0;
  a.reactUntil=worldTime+.35;a.react='call';a.pause=worldTime+.35;a.shout='';
 }else if(a.phoneUntil===s.end){
  a.phoneUntil=0;a.pause=worldTime+.34;a.reactUntil=worldTime+1.85;a.react='talk';a.shout=s.filed?'I called it in.':'';
  if(s.id.startsWith('driver'))a.stopFor=worldTime+.5
 }
}
function queueReport(e){
 const notes=e.statements,official=notes.filter(s=>s.unit||s.id==='self'||!e.player&&s.id===p.id&&e.playerReport);
 const calls=official.length?official:notes.filter(s=>s.call&&!s.failed).sort((a,b)=>Number(callerBusy(callerFor(a)))-Number(callerBusy(callerFor(b)))).slice(0,2);
 if(!calls.length){e.status=notes.length?'No call made':'No eyewitness report';return false}
 e.pending=true;e.due=now();
 if(e.player){e.description=e.description||outfitAt(G.people[e.player]?.f);e.lot=p.lot;let c=G.cars.find(c=>c.id===e.carId);if(c)e.color=c.col}
 for(let s of notes){
  if(!calls.includes(s)){s.call=false;continue}
  s.call=true;s.from=now();s.filed=!!official.length;s.failed=false;
  s.end=s.from+(s.filed?0:callTime(rnd(4.6,6.1)));e.due=Math.max(e.due,s.end);
  if(!s.filed)callingPose(s,true)
 }
 if(official.length){dispatchReport(e);return true}
 e.status='Eyewitness calling dispatch';
 hudTimer=0;
 return true
}
function advanceCall(e){
 let calling=false;
 for(let s of e.statements){
  if(!s.call||s.filed||s.failed)continue;
  const a=callerFor(s);
  if(!s.remote&&a&&(a.down||a.dead||a.gone||a.ward||a.removed||s.id.startsWith('driver')&&!occupiedCar(a))){s.failed=true;callingPose(s,false);continue}
  if(now()>=s.end){
   s.filed=true;callingPose(s,false);
   if(e.player&&a&&G.people[a.id]===a&&a!==p)relation(a.id,e.player).reported=true
  }else{calling=true;callingPose(s,true)}
 }
 if(!calling)dispatchReport(e)
}
function recordIdentification(b){
 if(!b.person||b.linked)return;
 b.linked=true;G.dayCrime=true;G.stat.crimes=(G.stat.crimes||0)+1;
 compliance(-b.level*3);G.rep=cl(G.rep-b.level*4,-100,100)
}
function dispatchReport(e){
 if(e.reported||!e.pending)return;
 const calls=e.statements.filter(s=>s.call&&s.filed&&!s.failed);
 if(!calls.length){e.pending=false;e.status='No completed call';hudTimer=0;return}
 e.pending=false;e.reported=true;e.known=calls.some(s=>s.person);
 if(!e.player){respondLocal(e);return}
 const radio=calls.find(s=>s.unit),carId=calls.some(s=>s.vehicle)?e.carId:0,person=e.known?e.player:'',outfit=person||calls.some(s=>s.outfit)?e.description:null;
 const evidence={person,carId,outfit};e.status=idEvidence(evidence);
 recordCase(radio?'Patrol observation':'Report',e.kind,e.status+' · '+calls.length+' statement'+(calls.length>1?'s':''));
 if(!person&&!outfit&&!carId){e.status='Statement filed · identity unknown';toast('Statement received. No identification.');return}
 if(e.charge)beginReview(e,radio);
 if(e.citation)return;
 let b={id:e.id,kind:e.kind,level:e.level,...evidence,vehicle:carId?e.vehicle:'',color:carId?e.color:'',until:now()+(person?24*(e.level+1):carId?24*e.level:10+e.level*3),area:e.area,at:now(),x:e.x,z:e.z};
 const log=G.local.bolos;log.push(b);if(log.length>20)log.shift();refreshBulletins();
 recordIdentification(b);
 msg('Palmera dispatch',e.kind+' · '+e.area+'. '+idEvidence(b)+'. Bulletin until '+dayStamp(b.until)+'.');
 if(e.player===p.id){
  openSearch(b,e,false);
  for(let s of calls)if(s.unit&&s.radio)joinPursuit(G.cars.find(v=>v.id===s.radio));
  if(!police.length)joinPursuit(closestBeat(e,68));
 }
}
function processReports(dt=0){
 for(let e of G.local.log){if(e.pending)advanceCall(e);if(e.review)reviewIncident(e)}
 if(dt&&inspection)inspectionTick(dt)
}
function drawPhoneCalls(){
 if(!opt.bubbles)return;
 for(let e of G.local.log){if(!e.pending)continue;
  for(let s of e.statements){if(!s.call||s.failed||s.filed||s.remote)continue;const a=callerFor(s);
   if(!a||sceneLot(a)!==p.lot||dist(p,a)>27)continue;
   let k=cl((now()-s.from)/(s.end-s.from||1),0,1),height=a.type!==undefined?CAR[a.type].h+.9:a.seated?1.93:2.31;
   const start=markers.length;
   screenLabel(a,height,k<.25?'Dialing dispatch':'Calling dispatch','#ffd17d',s.name.slice(0,21),null,33);
   if(markers.length>start){let m=markers.at(-1);ink2.fillStyle='#ffd17d';ink2.fillRect(m.x-m.w/2+5,m.y+m.h-3,(m.w-10)*k,2)}
  }
 }
 if(inspection&&!p.lot&&dist(p,inspection.c)<25)screenLabel(inspection.c,2.58,'Traffic patrol','#89caff',inspection.o?'On scene':'Responding',null,31)
}
function dispatchHint(){
 const log=G.local.log;
 let e=log.find(x=>x.pending&&x.player);
 if(e)return e.statements.some(s=>s.filed)?'Dispatch · taking witness statements':'Eyewitness calling dispatch';
 if(inspection&&!p.lot&&dist(p,inspection.e)<28)return inspection.o?'Officer checking the scene · No citation issued':'Traffic unit dispatched · No pursuit';
 return ''
}