// A repair is a choice at a garage. Only an officer can open an assessment,
// and an assessment does not put a payable balance on the household.
let inspection=null;
function settleImpact(c,b,kind,amount,points){
 const driver=b&&occupiedCar(b)?b:null;
 const statements=observeCrime(c,1,{vehicle:c,driver});
 const e=logDispatch(kind,c,{player:p.id,statements,level:1,charge:Math.round(amount),points,citation:true,vehicle:vehicleTag(c),carId:c.id,registered:!!c.own});
 if(driver){driver.stopFor=worldTime+5;driver.driverLine='Is everyone all right?';driver.lineUntil=worldTime+3}
 if(!queueReport(e)){recordCase('Collision',kind,'No report · vehicle condition only');toast('Vehicle damaged. No citation was issued.')}
 if(e.pending||e.review)hudTimer=0;
 return e
}
function beginReview(e,radio){
 e.assigned=now();e.review=radio?'review':'assigned';e.reviewer=radio?.name||'';
 e.status=radio?'Observed by patrol · under review':'Call received · awaiting inspection';
 if(radio)e.reviewAt=now()+callTime(11);
 if(e.citation)toast(radio?'Patrol is reviewing the incident.':'Report received. No citation has been issued.','var(--gold)')
}
function finishReview(e,confirmed){
 if(!e.review)return;
 const plate=e.statements.some(s=>s.filed&&!s.failed&&s.vehicle);
 const identified=e.known||plate&&e.registered;
 const warning=e.points===1&&e.kind==='Property damage'&&e.charge<46&&G.points<3;
 const ticket=!!(confirmed&&e.reported&&e.statements.some(s=>s.filed&&!s.failed)&&e.reviewer&&identified&&!warning);
 e.review='';
 if(ticket){
  const reason=e.points?e.kind:e.kind+' · '+(L[e.place]?.n||e.area);
  let marks=e.known?e.points||0:0;
  trafficFine(e.charge,reason,marks);
  e.status='Citation issued · '+money(e.charge)+(marks?' · '+marks+' pt'+(marks===1?'':'s'):'');
 }else{
  e.status=!confirmed?'Unconfirmed · no citation':!identified?'Identification insufficient · no citation':'Warning only · no charge';
  recordCase('Review',e.kind,e.status);
 }
 msg('Traffic & city services',e.kind+' · '+e.area+'. '+e.status+'.'+(e.reviewer?' Reviewed by '+e.reviewer+'.':''));
 if(inspection?.e===e){departUnit(inspection.c);inspection=null}hudTimer=0
}
function reviewIncident(e){
 if(!e.reported||!e.review)return;
 if(e.review==='review'){if(now()>=e.reviewAt)finishReview(e,true);return}
 if(now()-e.assigned>1.65){finishReview(e,false);return}
 if(inspection||e.review!=='assigned')return;
 let aim=!e.carId&&e.place&&L[e.place]?.entry&&dist(e,L[e.place])<2?L[e.place].entry:e;
 let c=closestBeat(aim,63);
 if(!c){c=spawnUnit(aim,0);if(!c)return;G.cars.push(c)}
 prepareUnit(c);c.response=true;c.reviewId=e.id;
 inspection={e,c,aim,o:null,dwell:0,elapsed:0};e.review='onsite';e.status='Patrol en route · no citation';
}
function inspectionTick(dt){
 let s=inspection,{e,c,aim,o}=s;s.elapsed+=dt;
 if(c.removed||o?.down||s.elapsed>68){finishReview(e,false);return}
 if(!o){unitTick(c,dt,aim);return}
 if(o.emerging>0){officerTick(o,c,dt,aim);return}
 if(e.review==='review')return;
 let d=dist(o,aim);
 if(d>7.5||!clearLine(o,aim,.12)&&d>3.5){walkToward(o,aim,dt,2.38,2.42);return}
 o.motion=0;o.a=angle(o,aim);o.react='call';s.dwell+=dt;
 if(s.dwell>=4){e.reviewer=o.f.name;e.review='review';e.reviewAt=now()+callTime(5);e.status='Scene inspected · under review'}
}
function speedNotice(c,unit){
 if(!unit)return;
 let s=observeCrime(c,1,{vehicle:c,officialOnly:true}).filter(s=>s.unit);
 if(!s.length)return;
 const e=logDispatch('Excess speed',c,{level:1,player:p.id,charge:Math.round(45+Math.max(0,abs(c.s)-20)*3),points:1,citation:true,registered:!!c.own,vehicle:vehicleTag(c),carId:c.id,statements:s});queueReport(e)
}
function injuryReport(a,c,damage,serious,fatal,v){
 const statements=observeCrime(c,serious?2:1,{victim:a,vehicle:c}),major=fatal||a.unit||v>18;
 const e=logDispatch(fatal?'Fatal road collision':major?'Dangerous driving causing injury':'Injury collision',c,{player:p.id,statements,level:fatal?3:major?2:1,citation:!major,carId:c.id,registered:!!c.own,vehicle:vehicleTag(c),points:serious?3:1,charge:serious?120+damage*3:55});
 queueReport(e);
 if(serious)G.accident={event:e.id,statements,carId:c.id,x:c.x,z:c.z,who:a.f.name,fatal,timer:22,reported:false};
}
function leaveInjuryScene(e){
 const c=G.cars.find(c=>c.id===e.carId),first=G.local.log.find(x=>x.id===e.event);
 const observed=e.statements.filter(s=>{let a=callerFor(s);return a&&!s.failed&&aware(a,e,'',27)}).map(s=>({...s,filed:false,from:0,end:0}));
 const more=observeCrime(e,2,{vehicle:c,officialOnly:true});
 if(!first||!first.citation&&first.reported){recordCase('Injury crash',e.who,'Left the scene');return}
 let notes=combineWitnesses(observed,more);
 changeHeat(2,'Leaving an injury crash',{at:e,statements:notes,vehicle:c});
 recordCase('Injury crash',e.who,'Left the scene');
}