// The ordinary street cast is seeded once. Only the current indoor stop,
// purchases and short personal memories are saved, never path graphs.
const schedules250=()=>!watching&&G.flags.lifeSimSchedules&&G.flags.autonomy;
const trades250={
 'Food service':[['cafe','diner'],6,11,'diner'],
 'Office hours':[['bank','agency','post'],8,10,'bank'],
 'Evening retail':[['market','outfit','bodega'],11,14,'outfit'],
 'Early shift':[['market','warehouse','harbor'],6,8,'market'],
 'Freelance':[['studio','library'],9,12,'studio'],
 Student:[['library','college','stacks'],8,11,'college']
};
const favorites250={Sports:'gym',Fitness:'gym',Travel:'cafe',Music:'studio',Food:'diner',Cooking:'market',Art:'studio',Money:'market',Fashion:'outfit',Games:'arcade',Cars:'arcade',Books:'library'};
const district250=new Map();let plansLeft250=0;
function readLife250(r,x){
 if(typeof x.at250==='string'&&L[x.at250]?.entry&&!L[x.at250].parent67)r.at250=x.at250;
 if(x.bite250)r.bite250=int(x.bite250);
 if(x.shift250)r.shift250=int(x.shift250);
 if(x.supply250)r.supply250=int(x.supply250);
 if(x.echo250)r.echo250=arr(x.echo250).slice(-5).filter(v=>typeof v?.who==='string').map(v=>({who:text(v.who,'me',28),day:int(v.day),count:int(v.count,0,0,1e5),pick:L[v.pick]?.entry&&!L[v.pick].private?v.pick:'',done:int(v.done),due:int(v.due),last:int(v.last),op:int(v.op,0,0,4)}))
}
function near250(q,types,h,fallback){
 const i=idx(q.x),j=idx(q.z);let best=Infinity,chosen=fallback;
 for(let ring=0;ring<=6;ring++){
  for(let x=i-ring;x<=i+ring;x++)for(let z=j-ring;z<=j+ring;z++){
   if(ring&&abs(x-i)<ring&&abs(z-j)<ring)continue;
   const block=district250.get((x+20)*64+z);if(!block)continue;
   for(const l of block){
    if(!types.includes(l.template))continue;
    const dx=q.x-l.entry.x,dz=q.z-l.entry.z,d=dx*dx+dz*dz+mod((l.seq||0)*43+h,73)**2;
    if(d<best){chosen=l.id;best=d}
   }
  }
  if(best<((ring+.15)*SPAN)**2)break
 }
 return chosen
}
function prepare250(){
 district250.clear();for(const l of Object.values(L))if(l.entry&&!l.parent67&&!l.chapter&&!l.north&&!l.storefront&&(!l.private||['loft','residence'].includes(l.template))){
  const key=(idx(l.entry.x)+20)*64+idx(l.entry.z);if(!district250.has(key))district250.set(key,[]);district250.get(key).push(l)
 }
 for(const a of walkers){
  if(!a.origin250||a.gone&&!a.atRest||a.pilot||a.witnessKey||a.ride||G.intros.some(t=>t.wid===a.wid))continue;
  const r=recordOf(a);if(!r)continue;
  const roll=mix69(G.seed,250,a.wid),job=r.dayJob,[types,low,high,base]=trades250[job],q=a.origin250;
  const home=near250(q,['loft','residence'],roll,'home'),work=near250(q,types,roll>>>9,base);
  const hours=L[work].hours||[6,23],start=Math.max(hours[0],cl(r.shift,low,high)+(roll%4)*.25),end=Math.min(hours[1]<=hours[0]?23:hours[1],start+(job==='Student'?6:8));
  const interest=a.f.likes[roll%a.f.likes.length],favorite=favorites250[interest]||(a.f.personality[1]<5?'library':'cafe');
  const hang=near250(q,[favorite],roll>>>12,near250(q,['cafe','library','diner'],roll,'cafe'));
  const meal=near250(L[work].entry,['diner','cafe','bodega'],roll>>>7,'diner'),supply=near250(q,['market','bodega','laundry'],roll>>>16,'market');
  const v=a.local250={home,work,hang,start,end,meal,supply,job,roll,r,at:r.at250||'',bank:0,next:0};
  if(v.at&&schedules250()){a.atRest=a.gone=true;Object.assign(a,L[v.at].entry)}else if(a.atRest&&schedules250()){a.atRest=a.gone=false}
  if(r.echo250?.length)a.exchanges=1
 }
}
const workday250=(v,day)=>mod(day-1+(v.job==='Office hours'||v.job==='Student'?0:v.roll%7),7)<5;
function agenda250(a){
 const v=a.local250,h=G.h,r=v.r,day=G.day;
 const advice=r.echo250?.find(e=>e.pick&&e.due===day);
 const off=!workday250(v,day),early=off?8+v.roll%5*.38:v.start-1.4;
 const end=off?13:v.end,late=end+(v.roll%5)*.19,bed=cl(v.start+13.9+(v.roll%5)*.37,20,23.69);
 const errand=mod(v.roll+day,3)===0,breakAt=v.start+2.8+v.roll%6*.23;
 const hang=advice?.pick||v.hang,afford=r.cash>=8,needRest=r.fatigue>74||r.well<50;
 let aim='home',place=v.home;
 if(h>=early&&h<bed){
  if(h<early+.52&&afford&&dist(L[v.home],L[v.meal])<118&&serviceOpen(L[v.meal])){aim='breakfast';place=v.meal}
  else if(h<end){
   if(off){place=h<11?v.supply:v.meal;aim=h<11?'errand':'lunch'}
   else if(h>=breakAt&&h<breakAt+1.02){aim='lunch';place=afford&&dist(L[v.work],L[v.meal])<105?v.meal:v.work}
   else {aim=v.job==='Student'?'study':'work';place=v.work}
  }else if(h<late+1.6&&errand&&!advice){aim='errand';place=v.supply}
  else if(!needRest&&h<Math.min(bed-.24,late+3.8+a.f.personality[1]*.29)){
   aim='leisure';place=G.weather==='Rain'&&!advice&&v.hang!==v.meal?v.meal:hang
  }
 }
 if(aim!=='home'&&aim!=='work'&&aim!=='study'&&!serviceOpen(L[place])){
  if(h<end&&!off){aim='work';place=v.work}else{aim='home';place=v.home}
 }
 return {aim,place,off,advice,late}
}
function arrive250(a,plan,skip=false){
 const v=a.local250,r=v.r,l=L[plan.place];v.path=null;v.retry=0;v.at=r.at250=l.id;v.aim=plan.aim;
 crossers.delete(a);paths147.delete(a);a.path=null;a.motion=0;a.atRest=a.gone=true;a.lot='';
 Object.assign(a,l.entry);markArrival(a);
 if(plan.place===v.work&&workday250(v,G.day)&&G.h<v.end)r.shift250=G.day;
 if(plan.aim==='errand'&&r.supply250!==G.day&&r.cash>=15){r.supply250=G.day;r.cash-=l.template==='laundry'?5:9+v.roll%6;r.stress=Math.max(0,r.stress-1)}
 if(plan.aim==='lunch'&&r.bite250!==G.day){
  const cost=plan.place===v.work||r.cash<8?0:6+v.roll%3;r.cash=Math.max(0,r.cash-cost);r.bite250=G.day;r.fatigue=Math.max(0,r.fatigue-7);r.stress=Math.max(0,r.stress-3)
 }
 if(plan.aim==='leisure'&&plan.advice?.pick===l.id&&!plan.advice.done){plan.advice.done=G.day;r.stress=Math.max(0,r.stress-6)}
 if(!skip&&p.lot===l.id)localsInside250(l)
}
function hide250(a){
 const v=a.local250;if(!v?.at||!a.lot)return;
 Object.assign(a,L[v.at].entry,{a:0,lot:'',gone:true,motion:0,target:null,path:null});delete a.role;delete v.threshold;paths147.delete(a)
}
function interrupt250(a){
 const v=a.local250;if(!v)return;
 if(a.lot)guests=guests.filter(b=>b!==a);
 hide250(a);v.at='';delete v.r.at250;v.path=null;v.next=0;a.atRest=false;crossers.delete(a);paths147.delete(a)
}
function depart250(a){
 const v=a.local250;interrupt250(a);a.gone=false;Object.assign(a,freeFoot(a));a.motion=0;v.retry=0;markArrival(a)
}
function skip250(a){
 const v=a.local250;if(a.gone&&!a.atRest||crossers.has(a)||a.walkout173||a.flee>worldTime||v.onboard||v.waiting||speakingWith(a)||incoming?.a===a)return;
 const plan=agenda250(a);if(v.at===plan.place&&v.aim===plan.aim)return;
 arrive250(a,plan,true)
}
function stopBy250(a,v){
 const onShift=v.at===v.work&&v.aim==='work',keys=onShift?['till','desk','counter','stove','terminal','shelf']:v.aim==='study'?['desk','shelf','study']:v.aim==='lunch'||v.aim==='breakfast'?['table','booth','counter']:['case','shelf','rack','till','art','arcade','desk','weights'];
 const items=roomFurniture().filter(f=>keys.includes(f.k)&&f.condition>0);
 if(!items.length)return;
 const f=items[(v.roll+(v.visits||0))%items.length],spot=furnPos(f);
 v.visits=(v.visits||0)+1;v.focus=spot;
 a.target=spacedPoint(freeIndoor(spot.x,spot.z+.91,a.lot),a.lot,a)
}
function localsInside250(l){
 if(!schedules250()||l.private||l.id!==p.lot||l.campus||l.storefront||l.chapter||['clinic','station','benchHall'].includes(l.id))return;
 for(const a of walkers){
  const v=a.local250;if(!v||v.at!==l.id||!a.atRest||a.down||a.inCare||a.inCustody||a.ride||guests.includes(a)||guests.length>=6)continue;
  const plan=agenda250(a);if(plan.place!==l.id||a.lot)continue;
  const t=guestPosition('Visitor',(v.roll%8-3.5),v.roll%3,p.lot);v.threshold=footState(a);v.aim=plan.aim;
  const duty=v.at===v.work&&plan.aim==='work';
  Object.assign(a,t,{a:PI,lot:p.lot,role:duty?'Staff':'Visitor',gone:false,moving:0,rest:3+(v.roll%5),target:null});guests.push(a);stopBy250(a,v)
 }
}
function guest250(a,dt){
 if(callerBusy(a)||speakingWith(a)||isSceneActor(a)||a.down||a.ride||incoming?.a===a)return false;
 const v=a.local250,plan=agenda250(a);
 if(schedules250()&&plan.place===a.lot){
  if(v.aim!==plan.aim){v.aim=plan.aim;a.role=v.at===v.work&&v.aim==='work'?'Staff':'Visitor';a.rest=0}
  if(dist(a,p)<2.18||a.pause>worldTime)return false;
  a.rest-=dt;
  if(a.rest<=0){a.rest=8+(v.roll+v.visits)%9;stopBy250(a,v)}
  if(a.target&&dist(a,a.target)>.29){walkToward(a,a.target,dt,1.03,.19);a.moving=a.motion}
  else{a.moving=a.motion=0;if(v.focus)a.a+=ad(a.a,angle(a,v.focus))*Math.min(1,dt*5)}
  return true
 }
 if(dist(a,door)<.36)depart250(a);else{walkToward(a,door,dt,1.4);a.moving=a.motion}return true
}
function inside250(a,dt){
 const v=a.local250;if(a.lot){if(a.lot===p.lot&&guests.includes(a))return;hide250(a)}
 if(v.next>now()&&now()>v.next-.2)return;
 v.next=now()+.084+(a.wid%7)*.01;
 const plan=agenda250(a);if(plan.place!==v.at){depart250(a);return}
 if(plan.aim!==v.aim)arrive250(a,plan,true)
}
function target250(a,v){
 const plan=agenda250(a),q=L[plan.place].entry;
 v.next=now()+.17+a.wid%7*.019;
 if(v.path&&v.aim===plan.aim&&v.to===plan.place)return true;
 if(!plansLeft250){v.next=0;return false}plansLeft250--;
 v.aim=plan.aim;v.to=plan.place;v.retry=0;v.wait=0;v.stuck=0;v.pause=0;v.spoke=false;
 a.path=null;paths147.delete(a);
 v.path=sidewalkRoute65(a,freeFoot(q));return true
}
function streetPause250(a,v){
 if(a.wid%3===2||v.spoke||p.lot||dist(a,p)>49||!v.path?.length||v.path[0].cross)return;
 v.spoke=true;
 const act=G.weather==='Rain'?'texting':v.aim==='breakfast'?'sip':v.aim==='lunch'?'bite':v.r.fatigue>62?'stretch':a.f.personality[1]>6?'call':'texting';
 a.react=act;a.motion=0;a.reactUntil=v.pause=worldTime+1.64+v.roll%4*.69
}
function step250(a,dt,sp){
 const v=a.local250;
 if(v.at){interrupt250(a);a.gone=false}
 const near=!p.lot&&abs(a.x-p.x)<105&&abs(a.z-p.z)<105;
 if(!near){v.bank+=dt;if(v.bank<.42)return true;dt=v.bank;v.bank=0}
 if(!crossers.has(a)&&(!v.path||now()>=v.next||v.next-now()>.5)&&!target250(a,v))return true;
 if(v.pause>worldTime||v.retry>worldTime){a.motion=0;return true}
 const t=v.path?.[0];
 if(!t){
  const plan=agenda250(a);if(plan.place!==v.to){v.path=null;return true}
  if(!v.door&&near){v.door=worldTime+.76;a.a=angle(a,L[v.to]);a.react='reach';a.reactUntil=v.door;a.motion=0;return true}
  if(worldTime<v.door)return true;v.door=0;arrive250(a,plan);return true
 }
 const d=dist(a,t);
 if(d<(v.path.length===1?.34:.53)){
  v.path.shift();crossers.delete(a);a.path=null;v.wait=v.stuck=0;streetPause250(a,v);return true
 }
 if(t.cross&&!crossers.has(a)&&near){
  const light=signalColor(t.i,t.j,t.cross==='x'?1:0);v.wait+=dt;
  if(v.wait<.55||light>=0&&light!==2||G.cars.some(c=>!c.removed&&!c.deck88&&abs(c.s)>1&&abs(c.x-road(t.i))<15&&abs(c.z-road(t.j))<15)||near136.some(c=>c.speed>.2&&abs(c.x-road(t.i))<15&&abs(c.z-road(t.j))<15)){
   a.motion=0;a.a=angle(a,t)+sin(worldTime*3)*.42;return true
  }
  crossers.set(a,{axis:t.cross,go:true,foot:footState(a)})
 }
 const rush=v.aim==='work'||v.aim==='study';
 const speed=t.cross?2.19:cl(sp*(rush?1.44:1.25)*(v.r.fatigue>68?.79:1),.78,2.03);
 if(!near){
  // Coarse off-camera ticks still traverse the same ordered corners.
  const u=Math.min(1,speed*dt/d);a.a=angle(a,t);a.x=mix(a.x,t.x,u);a.z=mix(a.z,t.z,u);a.motion=.54;v.far=true;return true
 }
 if(v.far){v.far=false;if(!canStand(a,.3))Object.assign(a,freeFoot(a))}
 const x=a.x,z=a.z,goal=d>8?{x:mix(x,t.x,7/d),z:mix(z,t.z,7/d)}:t;
 if(!t.cross&&yield113(a,v,goal,dt,speed))return true;
 walkToward(a,goal,dt,speed,.15);
 if(paths147.has(a))return true;
 if(abs(x-a.x)+abs(z-a.z)<.001){
  a.motion=0;v.retry=worldTime+.48;a.path=null;
  if(++v.stuck>4&&!t.cross){
   if(d<1.48&&v.path.length>1)v.path.shift();else if(d<2&&v.path.length===1)v.path=[];else v.path=null;
   v.stuck=0
  }
 }else v.stuck=0;
 return true
}