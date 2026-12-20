// Street interactions share a single visual focus. Passing a screen position
// lets touch users indicate a person, including in the overhead room view.
function armedWeapon(){return p?.armed?loadoutKey():''}
function toggleHolster(){
 if(!p||G.over||exchange||G.surrender||inFacility())return;
 if(p.armed){p.armed=false;drag=null;toast('Holstered.');hudTimer=0;return}
 if(G.rideJob||G.task?.ride||deciding()||inSurf()||surf.rescue){toast('Finish your current activity first.');return}
 p.armed=true;forgetHello();p.q=[];walkTarget=null;drag=null;hudTimer=0;
 if(!car()&&camMode!==2){camPitch=.135;camZoom=1}
 toast('Combat mode · '+moves[loadoutKey()].name,'var(--gold)');Sound.play('move')
}
function focusInView(maxD,point=null,gesture=false){
 if(!CAM||!p)return null;let best=null,bestScore=1e5;
 const c=car(),site=p.lot,group=site?guests:walkers;
 function consider(a,kind){
  if(a===p||!a||a===c||a.dead||a.gone||a.ward||a.down||a.removed||a.ride||a.inCare||a.inCustody)return;
  const driver=kind==='car';if(!driver&&(sceneLot(a)!==site||!a.f||a.unit))return;
  if(driver&&(!occupiedCar(a)&&gesture||a.booking||a.loan))return;
  const d=dist(p,a);if(d>maxD||d<.12)return;
  if(!site?!clearLine(p,a,.14):!aware(p,a,site,maxD+.2))return;
  const m=project(a.x,driver?CAR[a.type].h*.68:a.f.height*(a.seated?1:1.32),a.z);
  if(!m||m.x<0||m.y<0||m.x>W||m.y>H)return;
  const yaw=abs(ad(camYaw,angle(p,a))),px=point?.x??W/2,py=point?.y??H/2;
  const dx=abs(m.x-px),dy=abs(m.y-py),scale=CAM.scale/m.d;
  if(point){if(dx>Math.max(22,scale*(driver?1.35:.5))||dy>Math.max(26,scale*(driver?1.15:1.03)))return}
  else if(yaw>.36+(driver?.22:0)||camMode!==2&&dx>Math.max(.14*H,scale*(driver?1.1:.51)))return;
  const score=point?dx+dy*.53+d*.62:yaw*H*.69+(camMode===2?0:Math.max(0,dy-scale*.74)*.63)+d*2.1;
  if(score<bestScore){bestScore=score;best={kind,a,d}}
 }
 for(const a of people())consider(a,'person');for(const a of group)consider(a,'walker');
 if(!site)for(const v of G.cars)consider(v,'car');return best
}
function nearestAhead(maxD,point=null,gesture=false){return point&&focusInView(maxD,point,gesture)||focusInView(maxD,null,gesture)}
function gestureAt(point=null){
 if(!p?.armed||inFacility()||exchange||G.rideJob||worldTime-(p.lastGest??-3)<1.1)return;
 const hit=nearestAhead(14,point,true);p.lastGest=worldTime;Sound.play('swing');
 if(!car()){p.a=hit?angle(p,hit.a):camYaw;p.gestureYaw=p.a}
 if(!hit){toast('You flip the bird. Nobody notices.');return}
 const a=hit.a,driver=hit.kind==='car',name=driver?driverOf(a).name:a.f.name;changeNeed({fun:2});
 if(driver){a.driverLine='Seriously?';a.lineUntil=worldTime+3;Sound.play('horn')}
 else{
  a.a=angle(a,p);a.pause=worldTime+2.05;a.react='talk';a.reactUntil=worldTime+2.1;a.shout=pick(['Really?','What was that for?','Leave me alone.']);a.memory='That gesture was uncalled for.';
  if(knownActor(a)){const r=relation(a.id);changeRel(a,-7);r.tension=cl(r.tension+6,0,100);r.nextHello=now()+6;moodlet('angry',p.f.name+' flipped me off.',3,38,a,true)}
 }
 const r=citizen(a);if(r)r.stress=cl(r.stress+4,0,100);
 toast('You flip off '+name+'.','var(--gold)')
}
function arcadeAction(point){
 if(!p?.armed||G.over||G.surrender||G.rideJob||exchange||inFacility()||swimming())return;
 const key=armedWeapon();if(car()&&key==='fists')return gestureAt(point);
 if(worldTime-(p.lastMove??-2)<.62)return;
 if(p.bio.stamina<5){toast('Catch your breath.');return}
 const item=moves[key],pulse=['prism','ghost','halo'].includes(key),hit=nearestAhead(pulse?21:2.4,point);
 p.lastMove=worldTime;p.lastGest=-3;p.bio.stamina=Math.max(0,p.bio.stamina-(pulse?3:6));
 if(!car()){p.a=hit?angle(p,hit.a):camYaw;p.gestureYaw=p.a}
 Sound.play('swing');const q=hit?.a||p;
 if(key!=='fists')puff(q.x,q.z,item.col,key==='halo'?12:7);
 if(hit){
  if(hit.kind==='car'){
   q.hp=cl(q.hp-4,0,100);q.braking=true;changeHeat(1,'Vehicle vandalism',{vehicle:q});toast('Vehicle damage · '+CAR[q.type].n);return
  }
  hurtCivilian(q,pulse?25:key==='fists'?12:17);q.react='stumble';q.reactUntil=worldTime+.82;q.flee=worldTime+4.6;q.pause=0;q.memory='Stay away from me.';
  if(knownActor(q)){const b=relation(q.id);changeRel(q,-22);b.tension=Math.min(100,b.tension+23);b.giveSpace=now()+72;cancelDates(q)}
  changeHeat(key==='fists'?1:2,item.slot!=null?'Illegal equipment assault':'Assault',{victim:q});toast('Assault · '+q.f.name,'var(--red)')
 }else if(pulse){stress(2);changeHeat(1,item.slot!=null?'Illegal equipment incident':'Public disturbance')}
 hudTimer=0
}
function movePose(){
 if(!p.armed||inFacility())return '';
 if(worldTime-(p.lastGest??-2)<1.02)return 'bird';
 return worldTime-(p.lastMove??-2)<.34?'reach':'ready'
}
function pointActions(e){
 if(!p?.armed||ui.length||exchange||!playing||G.surrender)return false;
 if(e.button===1){e.preventDefault();drag=null;gestureAt(e.pointerType==='mouse'?{x:e.clientX,y:e.clientY}:null);return true}
 return false
}
function modeHint(){
 if(touchMode())return 'Combat · Swipe to turn · Tap to act';
 return '<kbd>H</kbd> Holster · <kbd>5</kbd> Kit · Middle click: gesture'
}
