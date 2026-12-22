// Street phase is physical. Sleeping, working a long action and fast-forward
// keep the existing, absolute-clock background service without double payment.
const labels356={load:'Leaving the shop',drive:'On the road',curb:'Pulling in',foot:'Walking to you',check:'At the entrance',back:'Returning to car'};
const liveCars356=new WeakMap(),returning356=new Map();
const leg356=v=>v?.route214?.field356;
function read356(x,v){
 if(!x||!v.delivery||!own(labels356,x.stage)||x.stage==='back'||!Number.isFinite(x.car)||!Number.isFinite(x.x)||!Number.isFinite(x.z))return null;
 return {stage:x.stage,car:int(x.car,0,1),x:num(x.x),z:num(x.z),a:num(x.a),ph:num(x.ph),seconds:num(x.seconds,0,0,700),at:num(x.at,0,0,700),fraction:num(x.fraction,.04,.01,.99),retries:int(x.retries,0,0,4),notice:!!x.notice}
}
function restore356(g){
 const assigned=new Set();
 for(const v of g.town.orders){
  const x=leg356(v);if(!x)continue;
  const c=g.cars.find(c=>c.id===x.car&&c.transient&&!c.removed&&!c.stolen&&!c.own&&!c.booking&&!c.ai&&!c.loan&&!c.pilot&&c.id!==g.rideJob?.carId&&!g.house.some(id=>g.people[id].ride===c.id));
  if(!c||assigned.has(c)||![1,2,6,16].includes(c.type)||dist(x,c)>180){delete v.route214.field356;continue}
  assigned.add(c);Object.assign(c,{serviceRide:true,stand:false,vacant:x.stage!=='drive',qc356:v.id,hazards:x.stage!=='drive'});
  x.motion=0;x.lot='';x.f=c.driver||seedDriver147(c,g.seed);x.at=Math.min(x.at,x.seconds)
 }
}
function spot356(v){
 const e=entry214(homeLot()),offset=1+(v.id%4)*.49,side=v.id%2?1:-1;
 const q={x:e.x+offset*side,z:e.z+Math.sign(e.z-homeLot().z)*.41};
 return canStand(q,.31)?q:freeFoot(e,.32)
}
function driver356(v,c){
 const a=v.route214,actor=seedDriver147({...c,id:900+a.runner},G.seed);
 return {...actor,name:couriers214[a.runner],look:1,shades:false,pal:{...actor.pal,shirt:'#e94b31',pants:'#25323f'}}
}
function guide356(v,c){
 const g=serviceRoute61(c,entry214(homeLot()));if(!g)return null;
 Object.assign(g,{mode:'passenger',limit:busyHour()?39:46});
 const x=leg356(v),from=entry214(L[v.store]),end=spot356(v),pts=[from,...g.points,end];
 const runs=[0];for(let i=1;i<pts.length;i++)runs.push(runs.at(-1)+dist(pts[i-1],pts[i]));
 const trip={g,c,start:x.fraction,path:{points:pts,runs,total:runs.at(-1)}};
 liveCars356.set(v,trip);return trip
}
function start356(v){
 const a=v.route214,l=L[v.store],shop=entry214(l),model=[1,2,6,16][a.runner%4];
 const car=makeCar(nextCarId(),model,0,0,0,['#de503a','#88adaf','#efebe0','#263865'][a.runner%4]);
 const parked=G.cars.filter(b=>!b.removed&&!b.ai&&!b.response&&!b.pilot&&!b.returnNav);
 const curbs=curbArrivals(car,shop,parked).sort((a,b)=>a.walk-b.walk);
 for(const place of curbs.slice(0,8)){
  Object.assign(car,place.here);const q=sideSpot(car,1);
  if(place.walk>60||!canStand(q,.34)||!depart61(car,parked).length)continue;
  if(!footSegment(q,shop,'',.295)){
   if(idx(q.x)!==idx(shop.x)||idx(q.z)!==idx(shop.z))continue;
   const path=footPath(shop,q);if(!path?.length||dist(path.at(-1),q)>.4)continue
  }
  const actor=driver356(v,car),start=freeFoot(shop,.314);
  Object.assign(car,{driver:actor,serviceRide:true,transient:true,ai:false,vacant:true,hazards:true,doorSide:1,qc356:v.id});
  const x=a.field356={...start,a:angle(start,q),motion:0,ph:0,seconds:0,at:0,stage:'load',f:actor,lot:'',car:car.id,fraction:.03,retries:0};
  if(!guide356(v,car)){delete a.field356;continue}
  G.cars.push(car);saveTimer=37;x.motion=.43;return true
 }
 return false
}
function release356(c){
 if(!c)return;delete c.qc356;c.hazards=false;c.door=0;c.serviceRide=false;setTurn(c,0);
 if(c.removed||c.stolen||c===car()||c===exchange?.c)return;
 c.vacant=false;
 if(dist(c,outside())>145||!G.flags.traffic||c.hp<=0){c.removed=true;c.s=0;return}
 release61(c,{speed:10.6,state:'dispatch'})
}
function retire356(v,walkBack=false){
 const a=v.route214,x=leg356(v);if(!x)return;
 const c=G.cars.find(c=>c.id===x.car&&c.qc356===v.id);
 delete a.field356;liveCars356.delete(v);crossers.delete(x);paths147.delete(x);
 if(walkBack&&c&&!c.stolen&&!c.removed&&!p.lot){
  step356(x,'back');returning356.set(c,{x,city:G});c.serviceRide=false;c.stand=true
 }else release356(c)
}
function step356(x,key){
 x.stage=key;x.at=x.seconds;x.motion=0;x.stuck=0;delete x.path;delete x.endPath;delete x.walk356;paths147.delete(x);crossers.delete(x)
}
function walk356(x,end,dt){
 if(dist(x,end)<.37){x.motion=0;crossers.delete(x);return true}
 const v=liveCars356.get(x)||{};liveCars356.set(x,v);
 if(!v.path||v.stage!==x.stage||dist(v.goal,end)>.66){v.goal=coords(end);v.stage=x.stage;v.path=sidewalkRoute65(x,end);v.wait=0}
 while(v.path.length&&dist(x,v.path[0])<.38){v.path.shift();crossers.delete(x);v.wait=0;x.path=null}
 const t=v.path[0]||end;
 if(t.cross&&!crossers.has(x)){
  const light=signalColor(t.i,t.j,t.cross==='x'?1:0);v.wait+=dt;
  if(v.wait<.55||light>=0&&light!==2||!footSegment(x,t,'',.28)){x.motion=0;return false}
  crossers.set(x,{axis:t.cross,go:true})
 }
 const pace=(x.stage==='back'?1.65:1.94)*(G.weather==='Rain'?.82:1),old=coords(x);
 const d=dist(x,t),aim=d>10?{x:mix(x.x,t.x,8/d),z:mix(x.z,t.z,8/d)}:t;
 if(!p.lot&&dist(p,x)<1.31&&dist(p,end)>.6&&yield113(x,v,aim,dt,pace))return false;
 walkToward(x,aim,dt,pace,.19);
 x.stuck=dist(x,old)<.0001?(x.stuck||0)+dt:0;
 if(x.stuck>2.4){x.stuck=0;v.path=null;x.path=null;paths147.delete(x)}
 return false
}
function blocked356(v,reason){
 const x=leg356(v);if(!x)return;
 if(!x.notice){msg('City orders','#'+v.id+' · '+reason+' Checking an alternate route.');x.notice=true}
 if(x.seconds>480||x.retries>=4){releaseOrder(v);msg('City orders','#'+v.id+' · Delivery interrupted. '+(v.paid?'Prepayment refunded.':'No payment due.'));return true}
}
function work356(v,dt){
 const x=leg356(v),c=G.cars.find(b=>b.id===x.car&&b.qc356===v.id);
 if(!c||c.stolen||c===car()||c.removed||c.hp<12||c.flooded){x.retries=4;blocked356(v,'Vehicle unavailable.');return}
 if(exchange?.c===c)return;
 x.seconds+=dt;const age=x.seconds-x.at;
 if(x.seconds>480){blocked356(v,'The route is blocked.');return}
 const rate=current()?.id==='orders'&&current().arg.focus214===v.id?cityMinutes105(1)/60:cityRate63();let left=9;
 if(x.stage==='load'||x.stage==='drive'){
  const trip=liveCars356.get(v)||guide356(v,c);
  if(!trip){if(age>4*(x.retries+1)){x.retries++;blocked356(v,'No open curb.')}return}
  const g=trip.g;
  left=(g.length-g.at)/8.45+g.end.walk/1.83+3.2+g.events.filter(e=>!e.passed).length*1.85;
  if(x.stage==='load'){
   const goal=sideSpot(c,1);left+=dist(x,goal)/1.8;
   if(walk356(x,goal,dt)){
    x.sw=(x.sw||0)+dt;c.door=swing71(x.sw/1.1);
    if(x.sw>=1.1){c.door=0;c.hazards=c.vacant=false;step356(x,'drive')}
   }
  }else{
   runGuide61(c,dt,g);Object.assign(x,coords(c));
   x.fraction=cl(trip.start+(.87-trip.start)*g.at/g.length,.04,.87);
   if(g.at+.002>=g.length){
    c.s=0;c.braking=true;
    if(!halt61(c)){liveCars356.delete(v);x.retries++;blocked356(v,'Someone took the space.');return}
    c.hazards=true;setTurn(c,0);step356(x,'curb');x.fraction=.88
   }else if(g.wait>9){x.retries++;liveCars356.delete(v);blocked356(v,'Traffic has stopped.');return}
  }
 }else if(x.stage==='curb'){
  c.doorSide=1;c.door=swing71(age/1.23);left=1.3+dist(c,spot356(v))/1.8;
  if(age>=.57&&!c.vacant&&canStand(sideSpot(c,1),.315)){c.vacant=true;Object.assign(x,sideSpot(c,1));x.a=c.a+PI/2}
  if(age>=1.23&&c.vacant){c.door=0;step356(x,'foot');msg('City orders','#'+v.id+' · '+x.f.name+': I parked nearby. Walking to the entrance now.')}
 }else if(x.stage==='foot'){
  const end=spot356(v);left=dist(x,end)/1.84+1.81;x.fraction=cl(.98-dist(x,end)*.006,.89,.98);
  if(walk356(x,end,dt)){step356(x,'check');x.a=angle(x,entry214(homeLot()))}
 }else if(x.stage==='check'){
  x.fraction=.99;left=1.65-age;
  if(age>=1.65){
   if(!v.route214.quiet356&&!v.route214.drop&&(!p.lot&&dist(p,x)<18||p.lot===homeId()))Sound.play('action');
   retire356(v,true);v.ready=now();fulfillmentTick();saveTimer=39;return
  }
 }
 v.ready=now()+Math.max(1/60,rate*Math.max(.5,left))
}
function tick356(dt){
 for(const [c,r] of returning356){
  const x=r.x;x.seconds+=dt;
  if(G!==r.city||c.removed||c.stolen||p.lot||x.seconds-x.at>70||walk356(x,sideSpot(c,1),dt)){
   returning356.delete(c);crossers.delete(x);if(G===r.city)release356(c)
  }
 }
 for(const v of G.town.orders){
  const a=v.route214;if(!a||!v.delivery)continue;
  if(p.lot&&!current()?.arg.follow214){if(leg356(v))retire356(v);continue}
  if(!leg356(v)&&(!a.notice||isReady(v)||now()<a.picked||a.tried356))continue;
  if(!leg356(v)){
   a.tried356=true;
   if(!start356(v))continue
  }
  work356(v,dt)
 }
}
function tracker356(v){
 const x=leg356(v),trip=liveCars356.get(v);if(!x||!trip)return null;
 const {g,path}=trip,d=path.runs[1]+g.at;
 return {path,point:x.stage==='drive'?trip.c:x,fraction:cl(x.stage==='load'?dist(x,path.points[0])/path.total:x.stage==='foot'||x.stage==='check'?1-dist(x,path.points.at(-1))/path.total:d/path.total,.0001,.9999)}
}
function detail356(v){
 const x=leg356(v);if(!x)return '';
 const trip=liveCars356.get(v),c=trip?.c;
 const carName=CAR[c?.type??1].n;
 if(x.stage==='drive'&&c)return carName+' · '+Math.round(abs(c.s)*2.237)+' mph · '+(trip.g.notice||'In traffic');
 return carName+' · '+({load:'Taking your bag to the car',foot:'On foot · '+usDistance44(dist(x,spot356(v))),curb:'Hazards on · unloading',check:'Confirming the door number'})[x.stage]
}
function card356(v){
 if(!v.delivery||isReady(v)||!v.route214)return '';
 const a=v.route214;
 return (leg356(v)?`<div class="old214"><b id="drive356">${esc(detail356(v))}</b></div>`:'')+button214('text214',a.quiet356?'Quiet delivery on · Allow a knock':'Ask for a quiet delivery',()=>{a.quiet356=!a.quiet356;saveTimer=38;refresh214()})
}
function actor356(x,bag){
 if(dist(x,p)>68||x.stage==='drive'||x.stage==='curb'&&x.seconds-x.at<.57)return;
 humanoid(x.f,x.x,x.z,x.a,x.ph,x.motion,0,1,x.stage==='check'?'reach':'',false);
 if(bag){const q=localPoint(x,.39,.18);parcel356(q,x.a,.43+sin(x.ph)*.023)}
}
function parcel356(q,yaw,h=0){
 tr(q.x,q.z,yaw,lift126(q.x,q.z)+h);
 box(0,.014,0,.411,.458,.266,'#be865a');box(0,.038,0,.418,.237,.271,'#e63c25');
 for(const s of [-1,1])box(.074*s,.455,0,.019,.099,.022,'#695139');box(0,.548,0,.17,.018,.021,'#695139');
 box(0,.321,.137,.143,.098,.009,'#fff7e5');box(0,.365,.142,.105,.012,.006,'#5b483d');tr()
}
function street356(){
 for(const v of G.town.orders)if(v.delivery&&v.route214){
  const x=leg356(v);if(x)actor356(x,true);
  else if(isReady(v)&&dist(p,entry214(homeLot()))<60)parcel356(spot356(v),0)
 }
 for(const {x,city} of returning356.values())if(city===G)actor356(x,false)
}