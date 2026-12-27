// A glance picks a possible recipient, not an outcome. The person can move,
// a door or car can come between, and lowering the hands cancels a swing.
// None of these fractions of a second belongs to a save or another resident.
let strike515=null,flinch515=null;
const pulse515=k=>k==='prism'||k==='halo'||k==='ghost';
const closeKit515=()=>!!p?.armed&&!p.ride&&!pulse515(armedWeapon());
const recoil515=a=>flinch515?.a===a&&flinch515.city===G&&!a.down&&worldTime-flinch515.at<.38;
function candidate515(a,kind){
 if(!a||a===p||a.removed||a.dead||a.down||a.ride||a.gone||a.ward||a.inCustody||a.inCare||sceneLot(a)!==p.lot||!samePlane321(a,p))return false;
 if(kind==='car')return !p.lot&&!a.booking&&!a.loan&&!a.stored&&abs(a.s)<2.3;
 return !a.unit&&a.f&&!(a.f.age<18)&&!a.seated&&!a.field&&!stairs489.has(a)&&!a.q?.[0]?.live?.sleep
}
// The nearest point on the bodywork, not an invisible point on the axle.
function panel515(a){
 const t=CAR[a.type],dx=p.x-a.x,dz=p.z-a.z,x=dx*cos(a.a)+dz*sin(a.a),z=dx*sin(a.a)-dz*cos(a.a);
 return localPoint(a,cl(x,-t.w*.5,t.w*.5),cl(z,-t.l*.5,t.l*.5))
}
function lane515(a,q,vehicle){
 const n=Math.ceil(dist(p,q)/.088);
 for(let j=1;j<=n;j++){
  const x=mix(p.x,q.x,j/n),z=mix(p.z,q.z,j/n);
  if(p.lot?indoorBlocked(x,z,.092,p.lot):solid(x,z,.092,.64)||footCar(x,z,.092,vehicle?a:null))return false
 }
 return true
}
function contact515(a,kind,step){
 if(!candidate515(a,kind))return null;
 const vehicle=kind==='car',q=vehicle?panel515(a):a,d=dist(p,q),radius=vehicle?.03:.258*a.f.height;
 if(d<.14||d>p.f.height*.905+radius+step||!lane515(a,q,vehicle))return null;
 return {kind,a,d,yaw:angle(p,q),radius,q}
}
function focus515(maxD,point){
 if(!CAM||!p||!closeKit515())return null;
 let best=null,lowest=Infinity;
 const tap=point&&Math.hypot(point.x-W/2,point.y-H/2)>Math.min(20,W*.039);
 function consider(a,kind){
  const vehicle=kind==='car';
  if(!a||a===p||abs(a.x-p.x)>(vehicle?6:1.65)||abs(a.z-p.z)>(vehicle?6:1.65))return;
  const h=contact515(a,kind,.215);if(!h||h.d>maxD)return;
  const turn=abs(ad(camYaw,h.yaw));if(turn>(tap?.97:.615))return;
  const floor=p.lot?0:walkHeight126(h.q.x,h.q.z,!!a.under126);
  const m=project(h.q.x,floor+(vehicle?Math.min(CAR[a.type].h*.69,1.18):a.f.height*1.26),h.q.z);
  if(!m||m.x<0||m.x>W||m.y<0||m.y>H)return;
  const u=CAM.scale/m.d,dx=abs(m.x-(tap?point.x:W*.5)),dy=abs(m.y-(tap?point.y:H*.5));
  if(tap&&(dx>Math.max(25,u*(vehicle?.84:.47))||dy>Math.max(29,u*.95)))return;
  if(!tap&&camMode!==2&&dy>Math.max(38,u*.96))return;
  const score=(tap?Math.hypot(dx,dy*.48)/u:turn*.53+dx/u*.19)+h.d*.34+(vehicle?.18:0);
  if(score<lowest){lowest=score;best=h}
 }
 for(const a of people())consider(a,'person');
 for(const a of p.lot?guests:walkers)consider(a,'walker');
 if(!p.lot)for(const a of G.cars)consider(a,'car');
 return best
}
function arcadeAction(point){
 if(!p?.armed||lookBusy()||G.over||G.surrender||G.rideJob||exchange||inFacility()||swimming()||held339()||p.down||jump>.04)return;
 const k=armedWeapon();if(car()&&k==='fists')return gestureAt(point);
 if(strike515||worldTime-(p.lastMove??-2)<.62)return;
 if(p.bio.stamina<5){toast('Catch your breath.');return}
 const pulse=pulse515(k),close=closeKit515(),hit=nearestAhead(pulse?21:2.4,point);
 const tired=cl(1-p.bio.stamina/90,0,1);
 p.lastMove=worldTime;p.lastGest=-3;p.bio.stamina=Math.max(0,p.bio.stamina-(pulse?3:6));
 if(close){
  const yaw=hit?.yaw??camYaw,lead=ad(camYaw,yaw)<-.03?-1:1;
  const step=hit?cl(hit.d-hit.radius-p.f.height*.797,0,.215):0;
  strike515={owner:p,city:G,lot:p.lot,k,hit,yaw,lead,step,travel:0,at:worldTime,touch:.19+tired*.057,done:false,length:.74};
  p.gestureYaw=yaw;walkTarget=null;hudTimer=0;Sound.play('swing');return
 }
 if(!car()){p.a=hit?angle(p,hit.a):camYaw;p.gestureYaw=p.a}
 Sound.play('swing');result515(k,hit)
}
function result515(k,hit){
 const item=moves[k],q=hit?.a||p,pulse=pulse515(k);
 if(k!=='fists')puff(q.x,q.z,item.col,k==='halo'?12:7);
 if(hit){
  if(hit.kind==='car'){
   q.hp=cl(q.hp-4,0,100);q.braking=true;changeHeat(1,'Vehicle vandalism',{vehicle:q});Sound.play('action');return
  }
  hurtCivilian(q,pulse?25:k==='fists'?12:17);q.flee=worldTime+4.6;q.memory='Stay away from me.';
  if(knownActor(q)){const b=relation(q.id);changeRel(q,-22);b.tension=Math.min(100,b.tension+23);b.giveSpace=now()+72;cancelDates(q)}
  changeHeat(k==='fists'?1:2,item.slot!=null?'Illegal equipment assault':'Assault',{victim:q});
  if(!q.down){
   if(!callerBusy(q)){q.react='hands';q.reactUntil=worldTime+.92;q.pause=worldTime+.35}
   if(!q.seated&&strike515){q.a=angle(q,p);q.motion=0;flinch515={city:G,a:q,lot:p.lot,yaw:angle(p,q),at:worldTime,moved:0,dir:strike515.lead}}
  }
  Sound.play('action')
 }else if(pulse){stress(2);changeHeat(1,item.slot!=null?'Illegal equipment incident':'Public disturbance')}
 hudTimer=0
}
function clearStep515(a,yaw,d){
 if(d<=0)return;
 const b={x:a.x+sin(yaw)*d,z:a.z-cos(yaw)*d};
 if(!footSegment(a,b,a.lot,.32)||!a.lot&&(water126(b)>0||abs(walkHeight126(a.x,a.z)-walkHeight126(b.x,b.z))>.19))return;
 for(const group of [people(),a.lot?guests:walkers,G.officers])for(const v of group){
  if(v!==a&&!v.gone&&!v.ride&&sceneLot(v)===a.lot&&dist(v,b)<.58)return
 }
 moveActor(a,b.x-a.x,b.z-a.z,.32)
}
function advance515(dt){
 const f=flinch515;
 if(f){
  if(!recoil515(f.a)||f.a.ride||f.a.gone||sceneLot(f.a)!==f.lot||f.a.seated)flinch515=null;
  else if(f.moved<.184){const d=Math.min(.184-f.moved,dt*1.13);f.moved+=d;clearStep515(f.a,f.yaw,d)}
 }
 const s=strike515;if(!s)return;
 const t=worldTime-s.at;
 if(s.city!==G||s.owner!==p||p.lot!==s.lot||!closeKit515()||armedWeapon()!==s.k||held339()||G.surrender||p.ward||p.down||p.dead||exchange||lookBusy()||inFacility()||jump>.04||swimming()||t<0||t>s.touch+.32){strike515=null;return}
 if(s.done)return;
 const h=s.hit,a=h?.a;
 let next=null;
 if(h&&(h.kind==='person'?knownActor(a):h.kind==='car'?G.cars.includes(a):(p.lot?guests:walkers).includes(a))){
  next=contact515(a,h.kind,s.step-s.travel);
  if(next&&abs(ad(s.yaw,next.yaw))>.34)next=null
 }
 // Commit only the original short step. Never chase a retreating person,
 // pull them into range, change recipients, or fight the movement keys.
 if(next){
  const request=s.step*easeBody(t/s.touch),step=Math.min(request-s.travel,next.d-next.radius-p.f.height*.756);
  if(!key.s&&!key.arrowdown&&joy.y<.1&&step>0)clearStep515(p,s.yaw,step);
  s.travel=request;
  s.length=cl((dist(p,next.q)-next.radius)/p.f.height-.109,.31,.777)
 }else{s.hit=null;s.length=.735}
 if(t<s.touch)return;
 s.done=true;
 if(!next)return;
 const final=contact515(a,h.kind,0);
 if(!final||abs(ad(s.yaw,final.yaw))>.31||abs(ad(p.a,final.yaw))>.34)return;
 result515(s.k,final)
}
// Same normalized contact instant for torso, planted foot and the knuckles.
function motion515(act){
 const s=strike515;
 if(act==='recoil515'&&flinch515){
  const f=flinch515,w=sin(PI*cl((worldTime-f.at)/.38,0,1));
  return {recoil:true,lead:-f.dir,lean:-.18*w,roll:.073*f.dir*w,reach:w}
 }
 const t=act==='strike515'&&s?worldTime-s.at:-1;
 const reach=t<0?0:t<s.touch?easeBody((t/s.touch-.15)/.85):1-easeBody((t-s.touch-.032)/.273);
 const lead=s?.lead??1;
 return {lead,lean:.038+reach*.159,roll:-lead*reach*.037,reach,length:s?.length??.74}
}
function arm515(m,side,e,h,bob,w){
 const t=m.reach;
 if(m.recoil){e.splice(0,3,side*w*.375,1.15+bob,-.18);h.splice(0,3,side*w*.245,1.37+bob+t*.178,-.265);return}
 const k=side===m.lead?t:0;
 e.splice(0,3,side*w*(.38-.17*k),1.118+bob+.222*k,-.117-.405*k*(m.length/.777));
 h.splice(0,3,side*w*(.209-.117*k),1.391+bob-.019*k+.066*(t-k),-.303-(m.length-.303)*k+.049*(t-k))
}
