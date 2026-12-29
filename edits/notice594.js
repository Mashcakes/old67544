// Nobody on the pavement knows whose car it is. Taking a parked car used to
// be a reported theft on the spot if anyone at all was looking. Now a
// bystander has to find it odd, and otherwise the owner finds out when their
// own day brings them back to the empty space.
let noticeClock594=0;
const odd594=(c,home,late)=>(a,officer)=>officer?.18:(home?.27:.1)+(late?.16:0);
function wait594(c,q){
 const f=driverOf(c),r=rng(G.seed*7+c.id*131+G.day*17),u=r(),v=r(),h=G.h,home=zoneCode(idx(q.x),idx(q.z))==='R';
 const work=(G.day-1)%7<5&&f.age<67,late=h>=21.5||h<5.5;
 if(late)return home&&v<.12?.05+u*.2:mod(6.6+u*2.4-h,24);
 if(home)return work&&h<9&&v<.6?.2+u*1.3:1+u*5;
 if(work&&h>=7.5&&h<16.5&&v<.55)return Math.max(.3,16.7+u*2-h);
 return .25+u*1.9
}
function taken594(c){
 const q=coords(c),home=zoneCode(idx(q.x),idx(q.z))==='R',late=G.h>=21||G.h<5.5;
 const notes=observeCrime(q,1,{vehicle:c,odd594:odd594(c,home,late)});
 c.theft594={x:q.x,z:q.z,a:c.a,at:now()+wait594(c,q),by:p.id,told:0};saveTimer=Math.max(saveTimer,30);
 if(notes.some(w=>w.call))return changeHeat(1,'Unowned vehicle',{vehicle:c,statements:notes});
 stress(3)
}
function read594(v,g){
 if(!v||!Number.isFinite(v.x)||!Number.isFinite(v.z)||!Number.isFinite(v.at))return null;
 return {x:cl(v.x,WEST553,OUTER_LIMIT),z:cl(v.z,WORLD_MIN,OUTER_LIMIT),a:num(v.a),at:num(v.at,0,0,1e8),by:own(g.people,v.by)?v.by:'me',told:num(v.told,0,0,1e8)}
}
function report594(c,t){
 t.told=now();
 // The owner describes a car and a street. They never saw who took it.
 const e=logDispatch('Stolen vehicle',{x:t.x,z:t.z},{player:t.by,level:1,carId:c.id,vehicle:vehicleTag(c),color:c.col,cold594:true,statements:[{id:'owner594:'+c.id,name:driverOf(c).name,call:true,person:false,outfit:false,unit:false,vehicle:true,remote:true}]});
 queueReport(e);e.description=null;e.lot=''
}
function theftTick594(skipped=false){
 if(watching||!skipped&&worldTime<noticeClock594)return;noticeClock594=worldTime+2.3;
 for(const c of G.cars){
  const t=c.theft594;if(!t)continue;
  if(c.own||c.loan){delete c.theft594;continue}
  const used=p.ride===c.id||exchange?.c===c||G.house.some(id=>G.people[id].ride===c.id),back=!used&&!c.removed&&dist(c,t)<13&&!c.flooded;
  // Put back before anyone missed it. The space is not empty.
  const known=!t.told&&G.local.log.some(e=>e.carId===c.id&&e.reported&&e.kind==='Unowned vehicle'&&e.player===t.by);
  if(back&&!t.told&&!known){delete c.theft594;c.stolen=false;continue}
  if(!t.told){if(now()>=t.at){if(known)t.told=now();else report594(c,t)}continue}
  // Found where it was left, and driven home, once nobody is there to see.
  if(used||now()-t.told<(back?1:7)||!back&&dist(outside(),c)<130||dist(outside(),t)<110&&!back||G.heat)continue;
  if(!back){
   if(blockedAt({...c,x:t.x,z:t.z},t.x,t.z,t.a)||G.cars.some(v=>v!==c&&!v.removed&&dist(v,t)<5))continue;
   delete c.returnNav;delete c.deck88;Object.assign(c,{x:t.x,z:t.z,a:t.a,s:0,ai:false,stand:false,vacant:true,removed:false,flooded:false,door:0,hp:Math.max(c.hp,35)})
  }
  delete c.theft594;c.stolen=false;G.local.bolos=G.local.bolos.filter(b=>b.carId!==c.id);refreshBulletins();saveTimer=38
 }
}
