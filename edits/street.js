// The local and citywide clocks share a pool of pedestrians and incident
// records. Near the player, the people, property and response are physical.
let scene=null,responseWalker=null,localUnit=null,streetClock=0,sceneChance=0,lastArea='',streetWait=0;
function resetDistricts(){
 scene=null;localUnit=responseWalker=null;streetClock=0;lastArea='';streetWait=0;patrolScan=0;sceneChance=0;
 for(let a of walkers)if(G.local.custody[a.wid]>now()){a.gone=true;a.release=G.local.custody[a.wid]}
 if(G.flags.streetLife&&G.local.streetDue===0){
  G.local.streetDue=now()+rnd(.3,1.2);
  for(let i=0;i<6;i++)backgroundIncident(Math.max(.1,now()-10+i*1.61),true)
 }
 refreshBulletins()
}
function availableCivilian(a){return !!a&&a!==p&&!a.gone&&!a.dead&&!a.down&&!a.ward&&!a.seated&&!a.ride&&!a.unit&&!(a.pause>worldTime||a.flee>worldTime||a.reactUntil>worldTime)}
function pickDistrict(){
 const rows=Object.keys(areas);let roll=Math.random()*rows.reduce((n,k)=>n+areaWeight(k),0);
 for(let k of rows)if((roll-=areaWeight(k))<0)return k;return 'Market Row'
}
function caseResult(e,caught){
 e.status=caught?(e.level===1?'Suspect stopped · citation issued':'Suspect detained · referred to court'):e.known?'Statement taken · inquiry open':'No identification · case open';e.outcome=0;
 if(caught&&e.suspect>=0&&e.level>=2){let w=walkers.find(a=>a.wid===e.suspect);G.local.custody[e.suspect]=now()+8;
  if(w){w.gone=true;w.release=G.local.custody[w.wid]}
 }
 if(e.local&&e.witnessed&&e.reported)msg('Palmera dispatch',e.kind+' · '+e.area+'. '+e.status+'.')
}
function districtClock(){
 let s=G.local,t=now();if(!s)return;
 if(G.flags.streetLife){
  if(!s.streetDue)s.streetDue=t+.85;
  let loops=0;while(s.streetDue<=t&&loops++<14){backgroundIncident(s.streetDue);s.streetDue+=rnd(.79,1.95)}
  if(s.streetDue<t)s.streetDue=t+1
 }else s.streetDue=t+.75;
 for(let e of s.log)if(e.reported&&!e.player&&e.outcome&&e.outcome<t&&e!==scene?.event)caseResult(e,e.known&&Math.random()<.54);
 for(let a of walkers)if(a.release>0&&a.release<=t&&!a.down&&!a.dead){a.release=0;a.gone=false;a.flee=0;delete s.custody[a.wid]}
}
function backgroundIncident(t,history=false){
 let area=pickDistrict(),pool=walkers.filter(a=>Number.isInteger(a.wid)&&availableCivilian(a)&&!isSceneActor(a)&&dist(a,outside())>60&&district(a.x,a.z)===area);
 if(!pool.length)return;
 let actor=pick(pool),others=pool.filter(a=>a!==actor&&dist(a,actor)<18&&clearLine(a,actor,.18));
 let shop=places.filter(l=>l.entry&&['bodega','diner','outfit','market','pawn','cafe','harbor','club','warehouse'].includes(l.template)&&serviceOpen(l,mod(t,24))&&district(l.x,l.z)===area&&dist(l,outside())>55);
 let l=shop.length&&(!others.length||Math.random()<.47)?pick(shop):null,place=l||L[findLocation(actor)];
 let vehicle=G.cars.find(c=>!c.removed&&!c.ai&&!c.own&&!c.loan&&!c.stolen&&c.id!==p.ride&&!occupiedCar(c)&&dist(c,actor)<16);
 const kind=l?l.template==='warehouse'?'Cargo theft':l.template==='club'?'Property damage':pick(['Shoplifting','Shoplifting','Till theft']):others.length?pick(['Bag theft','Property damage']):vehicle?'Vehicle vandalism':'Property damage',level=kind==='Bag theft'||kind==='Cargo theft'?2:1;
 const q=l||actor;
 let statements=[];
 if(l){let staff=residentDefs.find(d=>d.work===l.id&&!G.people[d.id].dead);statements=[{id:'staff'+l.id,name:staff?.n||'Shop assistant',unit:false,person:Math.random()<.79,vehicle:false,call:Math.random()<.92}]}
 else statements=others.map(a=>({id:'ped'+a.wid,name:a.f.name,person:dist(a,q)<12,call:Math.random()<.77,vehicle:false,unit:false}));
 let call=statements.some(s=>s.call);
 let e=logDispatch(kind,q,{at:t,area,place:place.id,level,suspect:actor.wid,statements,reported:call,known:statements.some(s=>s.call&&s.person)});
 if(call){e.outcome=t+rnd(.5,2.5);e.status='Statement received · investigating';if(history)caseResult(e,e.known&&Math.random()<.6)}
 if(!history&&l)affectShelves(l);
 if(!history&&!l&&vehicle&&kind==='Vehicle vandalism')vehicle.hp=Math.max(40,vehicle.hp-6);
 if(!history&&others[0]&&kind==='Bag theft')others[0].memory='Someone took my bag earlier. I’m not in the mood to talk.'
}
function affectShelves(l){let goods=shopList(l.template);if(!goods.length)return;let k=pick(goods);setStock(l.id,k,Math.max(0,stock(l.id,k)-2))}
function isSceneActor(a){return !!scene&&(a===scene.actor||a===scene.victim&&scene.stage==='approach')}
function sceneWalker(q,offset,role=''){
 let candidates=[0,PI,-PI/2,PI/2].map(v=>localPoint({...q,a:camYaw+v},offset,2.6));
 let pos=candidates.find(t=>canStand(t,.4)&&clearLine(q,t,.32)&&dist(p,t)>2)||freeFoot(candidates[0]),f=randomProfile({gender:pick(['woman','man','man','woman','nonbinary'])});
 const a={...pos,f,a:angle(pos,q),hp:100,role,ph:0,dir:1,lo:pos.x-23,hi:pos.x+23,horizontal:true,s:rnd(.96,1.37),base:pos.z,lot:'',guestWalker:true};walkers.push(a);return a
}
function liveIncident(){
 if(p.lot||G.heat||p.ride||G.rideJob||G.task?.time||G.accident||exchange||scene||p.armed||!G.flags.streetLife)return false;
 const area=district(p.x,p.z);
 const nearby=walkers.filter(a=>availableCivilian(a)&&dist(a,p)<17&&dist(a,p)>3.4&&clearLine(a,p,.2));
 let actor=nearby[0],victim=people().find(a=>availableCivilian(a)&&!a.lot&&dist(a,p)<13&&clearLine(a,p,.23)&&!G.house.includes(a.id)&&a.id!=='vance')||nearby[1];
 let property=G.cars.find(c=>!c.removed&&!c.ai&&!occupiedCar(c)&&!c.own&&!c.loan&&!c.stolen&&c.type<8&&dist(c,p)<13&&clearLine(p,c,.174));
 let store=entrances.find(l=>distanceToLot(p,l)<10&&['market','outfit','bodega','diner','warehouse','club','cafe','harbor'].includes(l.template)&&serviceOpen(l));
 const options=[0,1.32,-1.32,PI,.84,-.84].map(v=>localPoint({...p,a:camYaw+v},0,9));
 let q=store?.entry||victim||property||options.find(t=>canStand(t,.58)&&clearLine(p,t,.34));
 if(!q||!clearLine(p,q,.19)||dist(q,p)>25)return false;
 if(!actor||dist(actor,q)>13||!clearLine(actor,q,.23))actor=sceneWalker(q,4.1);
 if(store||!victim&&!property)victim=sceneWalker(q,-1.5,store?'Staff':'');
 let kind=store?store.template==='warehouse'?'Cargo theft':'Shoplifting':victim?'Bag theft':'Vehicle vandalism',goal=store?freeFoot({x:store.entry.x+(dist(p,q)<1?1.5:0),z:store.entry.z}):victim?coords(victim):freeFoot(sideSpot(property,1));
 if(!store&&property&&victim)property=null;
 if(dist(goal,actor)>16){walkers=walkers.filter(a=>!(a.guestWalker&&(a===actor||a===victim)));return false}
 scene={actor,victim,property,store,kind,stage:'approach',age:0,goal,area,event:null};
 return true
}
function commitLocal(s){
 let a=s.actor,v=s.victim,level=s.kind==='Bag theft'||s.kind==='Cargo theft'?2:1;
 const statements=observeCrime(a,level,{npc:a,victim:v});let e=s.event=logDispatch(s.kind,a,{place:s.store?.id||findLocation(a),suspect:a.wid??-1,statements,level,local:true,witnessed:!p.lot&&dist(p,a)<24&&clearLine(a,p,.13)});
 s.age=0;s.stage='take';a.motion=0;a.a=angle(a,s.goal);a.react='reach';a.reactUntil=worldTime+1.19;
 if(s.store)affectShelves(s.store);else if(s.property){s.property.hp=Math.max(32,s.property.hp-9);s.property.braking=true}
 if(v){v.pause=worldTime+7;v.shout=s.store?'Stop!':'My bag!';v.reactUntil=worldTime+5;if(v.id&&G.people[v.id]===v){let loss=Math.min(v.purse,24);v.purse-=loss;v.incident=e.id;v.flavor='Shaken by a theft';moodlet('worried','Someone took my bag in '+e.area+'.',10,68,v,true)}}
 queueReport(e);
 if(e.witnessed){toast(s.kind+' nearby · 9 to report','var(--gold)');stress(3);hudTimer=0}
}
function witnessPrompt(){return !!(scene?.event?.witnessed&&!scene.event.playerReport&&scene.age<24&&!p.lot&&scene.stage!=='settled')}
function reportScene(){
 if(!witnessPrompt())return;let e=scene.event;e.playerReport=true;e.known=true;G.local.reported++;
 e.statements.push({id:p.id,name:p.f.name,call:true,person:true,vehicle:false,unit:false});
 if(!e.reported){e.pending=true;dispatchReport(e)}else e.status='Witness statement added · patrol responding';
 let v=scene.victim;if(v?.id&&G.people[v.id]===v){changeRel(v,9);stress(-6,v)}
 G.rep=cl(G.rep+2,-100,100);moodlet('confident','I gave a witness statement.',4,43,p,true);recordCase('Witness',e.kind,e.area+' · statement filed');toast('Statement received. Thank you for calling.','var(--green)');hudTimer=0
}
function respondLocal(e){
 e.status='Reported · patrol dispatched';e.outcome=now()+.73;
 if(e!==scene?.event||p.lot||localUnit)return;
 const curb=streetAccess(e),q=localPoint({...curb,a:curb.vertical?0:PI/2},3.3,-19);
 let c=makeCar(nextCarId(),8,q.x,q.z,angle(q,e),'#283d62'),spot=parkingSpot(c);if(!spot)return;
 Object.assign(c,spot,{response:true,pursuit:true,duty:'respond',blocked:0});localUnit=c;G.cars.push(c);driverOf(c);
}
function finishScene(caught=false){
 const s=scene;if(!s)return;
 let a=s.actor,v=s.victim,e=s.event;
 if(e?.reported)caseResult(e,caught);
 if(caught&&e?.witnessed){toast(e.status,'var(--green)');if(v?.id&&G.people[v.id]===v){v.purse+=24;moodlet('calm','The police recovered my belongings.',5,55,v,true)}}
 if(a.guestWalker)walkers=walkers.filter(x=>x!==a);
 else if(a.wid!=null&&!a.gone){a.base=a.horizontal?a.z:a.x;let start=a.horizontal?a.x:a.z;a.lo=start-38;a.hi=start+38;a.flee=0;a.pause=0;a.reactUntil=0}
 if(v?.guestWalker){v.walkAwayAt=worldTime+28;v.pause=0}
 if(localUnit){localUnit.pursuit=false;localUnit.response=false;localUnit.duty='';localUnit.s=0;localUnit.vacant=false;localUnit.stand=true;localUnit.returnNav=coords(streetAccess(localUnit));localUnit.departAt=worldTime+2;localUnit.transient=true;localUnit.door=0}
 responseWalker=localUnit=scene=null;streetWait=worldTime+40
}
function stepScene(dt){
 const s=scene,a=s.actor,v=s.victim;s.age+=dt;
 if(p.lot||dist(p,a)>85||a.down||a.dead||a.gone||s.age>34){finishScene();return}
 if(s.stage==='approach'){
  if(v&&!s.store)s.goal=coords(v);
  if(dist(a,s.goal)<1.18){commitLocal(s);return}
  if(s.age>8){finishScene();return}walkToward(a,s.goal,dt,2.54,.68);return
 }
 if(s.stage==='take'&&s.age>1.18){s.stage='run';let phi=angle(v||p,a);s.runTo=freeFoot(localPoint({...a,a:phi},0,23));a.path=null}
 let e=s.event,c=localUnit,o=responseWalker;
 if(s.stage==='run'&&dist(s.runTo,a)>.25){walkToward(a,s.runTo,dt,3.37)}else a.motion=0;
 if(!e.reported&&s.age>20){finishScene();return}
 if(!c)return;
 if(!o){unitTick(c,dt,e);return}
 if(o.emerging>0){officerTick(o,c,dt,e);return}
 if(o.down){finishScene();return}
 if(s.stage==='settled'){if(s.age>s.stopTime+2.88)finishScene(true);return}
 if(dist(a,o)<1.67&&footSegment(o,a,'',.2)){
  s.stage='settled';s.stopTime=s.age;o.order=1;o.motion=a.motion=0;o.a=angle(o,a);a.a=angle(a,o);a.react='hands';a.reactUntil=worldTime+3.2
 }else walkToward(o,a,dt,4.05,.64)
}
function streetTick(dt){
 if(scene)stepScene(dt);
 if((streetClock-=dt)>0)return;streetClock=1;districtClock();refreshBulletins();
 let area=district(outside().x,outside().z);if(area!==lastArea){lastArea=area;sceneChance=0;streetWait=worldTime+rnd(9,16)}
 if(!scene&&worldTime>=streetWait&&!p.lot&&!car()&&G.flags.streetLife&&!G.rideJob&&!G.heat&&!p.armed&&area!=='Palmera Bay'){
  let rate=areaWeight(area);sceneChance+=rate/55;
  if(sceneChance>1||Math.random()<rate*.015){if(liveIncident())sceneChance=0;else streetWait=worldTime+5}
 }
 for(let i=walkers.length-1;i>=0;i--)if(walkers[i].walkAwayAt<worldTime&&!isSceneActor(walkers[i]))walkers.splice(i,1)
}
function socialPose(a){if(a.reactUntil>worldTime)return a.react||'';return ''}
function drawStreetLabels(){
 if(!opt.bubbles)return;
 if(scene?.event&&!p.lot&&scene.event.witnessed&&scene.age<27){let s=scene;
  screenLabel(s.actor,2.21,s.kind,'#ff8767',s.stage==='settled'?'Stopped':witnessPrompt()?'9 · Report':'Reported',witnessPrompt()?reportScene:null,35);
  if(responseWalker)screenLabel(responseWalker,2.2,'City patrol','#91ceff','Responding',null,29)
 }
 let t=0;for(let group of [people(),p.lot?guests:walkers])for(let a of group){if(t===3)return;if(a===p||a===scene?.actor||!a.shout||!(a.reactUntil>worldTime)||a.gone||a.down||sceneLot(a)!==p.lot||dist(p,a)>16)continue;
  screenLabel(a,2.35,shortName(a),'#ffbb70',a.shout,null,18);t++
 }
}
function drawCommunityOfficer(){let o=responseWalker;if(o&&visible(o,1))humanoid(o.f,o.x,o.z,o.a,o.ph,o.motion||0,0,1,o.down?'down':o.order?'reach':'')}
