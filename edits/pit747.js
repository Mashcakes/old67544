// Club visitors are members of the existing street cast. A small number
// of nights can include a crew member. Attendance isn't a theft roll.
const visitDay747=()=>mod(mix69(G.seed,747,G.day),12)===2;
const specialist747=a=>{const r=recordOf(a),f=r?.life743;return !!(f?.crew||f?.past===5&&r.restraint<.4&&r.temper>.68)};
function attend747(a){
 if(!open747()||!a.local250||minor662(a)||a.ride||a.down||a.inCare||a.dead||detained(a))return false;
 const t=a.local250.r.life743;
 if(t?.child&&t.care<45)return false;
 if(t?.crew)return visitDay747()&&G.flags.streetLife&&mod(a.local250.roll+G.day,4)!==0;
 return t?.past===5&&mod(a.local250.roll+G.day,9)===3
}
function arrive747(a,skip){
 if(a.local250.stand747?.day===G.day)return;
 const v=a.local250,q=counter747(),b=field747();interrupt250(a);a.gone=false;a.lot='';delete a.role;
 const aim=freeFoot({x:q.x+b.face*(v.roll%8-3.5)*1.32,z:q.z+b.face*(1.63+v.roll%3)});
 if(skip&&(!playing||p.lot||dist(p,a)>65&&dist(p,q)>48))Object.assign(a,aim);
 v.stand747={day:G.day,at:worldTime,aim};v.aim='club747';markArrival(a);a.memory='';a.motion=0
}
function mingle747(a,v,dt){
 const t=v.stand747;
 if(t.day!==G.day||!attend747(a)||a.flee>worldTime||v.r.next>now()||worldTime-t.at>50&&dist(a,t.aim)>7){delete v.stand747;v.path=null;return false}
 if(dist(a,t.aim)>.45){walkToward(a,t.aim,dt,1.43,.29);return true}
 const q=counter747();a.motion=0;a.a+=ad(a.a,angle(a,q))*Math.min(1,dt*4);
 if(worldTime>(a.reactUntil||0)){
  const n=mod(Math.floor((worldTime-t.at)*.2)+v.roll,5);
  a.react=['texting','listen','wave','talk','notes'][n];a.reactUntil=worldTime+2.2;a.shout=n===3?clubLine747(a):''
 }return true
}
function clubLine747(a){return ['Did you see that paint job?','I’m looking for a tool roll.','Nice turnout tonight.','Next time I’ll enter mine.','Always worth a look.'][mod((a.wid||0)+G.day,5)]}
const closeMeet747=()=>!p.lot&&meetZone747(p);
const target747=c=>!!(c&&civil722(c)&&!c.ai&&!c.removed&&!c.pilot&&!c.stolen&&!c.flooded&&!c.order702&&!c.apron729&&!c.bay710&&!c.stored&&!c.claim&&!c.returnKey&&!c.returnNav&&!c.valet483&&!c.deck88&&!c.takenUntil&&!c.booking&&c!==exchange?.c&&!inOtherUse(c)&&c.hp>=12&&abs(c.s)<.1&&c!==car()&&G.cars.includes(c)&&!occupiedCar(c)&&!G.house.some(k=>G.people[k]?.ride===c.id));
function pit747(){
 if(scene||watching||!closeMeet747()||!visitDay747()||!G.flags.streetLife||G.cool['pit747']===G.day||G.cool.crewTheft747>now()||G.heat||G.surrender||G.accident||G.rideJob||p.down||p.armed||p.q.length||playerStop())return;
 for(const a of walkers){
  const stand=a.local250?.stand747;
  if(!stand||worldTime-stand.at<12||!candidate(a)||!recordOf(a)?.life743?.crew||!inclination(a,district(a.x,a.z))||dist(a,counter747())>8||dist(a,p)>36)continue;
  const cars=G.cars.filter(c=>dist(a,c)<18&&target747(c)&&clearLine(a,c,.19));if(!cars.length)continue;
  const b=cars[mod(hash652('visit'+G.day+a.wid),cars.length)],goal=sideSpot(b,doorSide(b,-1)||-1);
  if(!canStand(goal,.3)||!clearLine(a,goal,.26))continue;
  if(!stand.seen){stand.seen=worldTime;stand.pick=b.id;a.react='talk';a.shout=clubLine747(a);a.reactUntil=worldTime+2.2;continue}
  if(worldTime-stand.seen<6)continue;
  G.cool.pit747=G.day;if(stand.pick!==b.id||G.officers.some(o=>!o.gone&&!o.down&&dist(o,b)<12))return;
  scene={actor:a,age:0,started:now(),stage:'approach',goal,kind:'Vehicle theft',attempt747:true,club747:true,indoor:'',area:district(b.x,b.z),event:null,property:b};
  plan745(scene,walkers.filter(v=>!v.gone&&dist(v,a)<9));return
 }
}
function reach747(s){
 if(!target747(s.property)||!availableForScene(s.actor))return finishScene();
 const a=s.actor;a.motion=0;a.a=angle(a,s.property);a.react='reach';a.reactUntil=worldTime+3.8;
 s.at747=worldTime;s.age=0;s.stage='inspect747';s.try747=Math.random();hudTimer=0
}
function witness747(s){return !!(s?.stage==='inspect747'&&!p.lot&&!p.ride&&p.hp>0&&!p.down&&!p.armed&&!p.q.length&&dist(p,s.actor)<10&&aware(p,s.actor,'',10))}
function prompt747(list){
 if(!G||!p||watching||p.ride||p.down||p.lot||p.q.length||deciding()||dialogue||p.armed||exchange)return;
 if(witness747(scene)&&!list.some(v=>v[0]==='9'))list.unshift(['9','Call out',()=>{if(witness747(scene)){scene.warned747=true;useHands('talk',1.2);p.a=angle(p,scene.actor)}}]);
 if(near747()&&!list.some(v=>v[0]==='7'))list.push(['7','Parts swap',()=>show('swap747',{})])
}
function stage747(s,dt){
 if(s.stage!=='inspect747')return false;
 const b=s.property,a=s.actor;
 if(!G.flags.streetLife||!target747(b)||!availableForScene(a)||p.lot||dist(p,a)>75||dist(a,b)>4){finishScene();return true}
 s.age+=dt;
 if(s.age>=3.6||s.warned747||p.armed){
  const alert=G.officers.some(o=>!o.gone&&!o.down&&dist(o,a)<13),risk=.63-.085*tier722(b)-(guard730(b)&4?.23:0)+(b.sec730?.open736?.15:0);
  s.success747=!alert&&!p.armed&&!s.warned747&&s.try747<risk;s.kind=s.success747?'Vehicle theft':'Attempted vehicle theft';commitLocal(s)
 }return true
}
function resolve747(s,e,c){
 const a=s.actor,r=citizen(a),id=personKey(a);if(!r)return;
 delete a.local250?.stand747;r.next=now()+24;G.cool.crewTheft747=now()+72;
 e.affiliation=r.life743?.crew||'';e.carId=c.id;e.vehicle=vehicleTag(c);e.registered=!!c.own;
 if(c.own)e.target=p.id;
 if(hasGuard730(c,1)&&dist(c,p)<32)Sound.play('alert');
 if(!s.success747||!target747(c)){
  if(c.own&&hasGuard730(c,1))msg('LoTraq',plate62(c)+' · Door alert in '+s.area+'.');return
 }
 if(a.local250)interrupt250(a);
 delete parkingBook().parked[c.id];takeVehicle(s,c);if(c.pilot!==id)return;
 if(c.own){
  c.claim=e.id;c.takenUntil=now()+(tracked722(c)?.75:2.5);alert731(c,e);
  if(e.witnessed||tracked722(c)){stress(9);recordCase('Vehicle recovery',vehicleTag(c),'Vehicle taken · '+s.area);moodlet('worried','My car was taken.',4,52,p,true)}
 }
 const org=syndicates.find(o=>o.key===e.affiliation);if(org)shift124(s.area,org,1);
 saveTimer=39;hudTimer=0
}
function audit747(quick){
 const list=walkers.filter(a=>a.local250?.stand747&&!a.gone),l=L[night716()];
 return group371('Meet & parts swap',l.n+' · '+(open747()?'Open':'Closed'),timeFact('By the tent',list.length)+timeFact('Meet guests',visitDay747()?'Visiting auto crew':'Neighborhood clubs')+timeFact('Household work',Math.round(speed747()*100)+'% time')+action371(btn('Parts swap',()=>show('swap747'),'small',false,'tool'),quick('Restock table',()=>{for(const k of table747)delete G.cool['swapday747_'+k]},'reset180'),navigateButton(l)))
}
