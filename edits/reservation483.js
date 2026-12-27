// Kerbside orders stay attached to one car. Replan only the road after loading:
// the price, mechanic's work, driver, meeting point and clock are not renegotiated.
function snapshot483(){
 const v=valet483;if(!v||v.city!==G||v.c.id!==G.cool.valet483)return;
 return {id:v.c.id,day:v.day,stage:v.stage,seconds:v.seconds,at:v.at,out:v.out,work:v.work,
  needs:v.needs,fee:v.fee,extra:v.extra,retries:v.retries,moved:v.moved,started:v.started,
  cancel:v.cancel490,pin:coords(v.pin),block:v.block,stalls:v.stalls,agent:{...coords(v.x),a:v.x.a}}
}
function readOrder483(raw,g){
 const id=g.cool.valet483;if(!id)return;
 const c=g.cars.find(b=>b.id===id&&b.own&&!b.pilot&&!b.booking);
 if(!c||c.id===g.people[g.active]?.ride){delete g.cool.valet483;return}
 // Earlier saves only persisted the id. There is no proof of a refundable sum.
 if(!raw)return {id,legacy:true,wasDriving:c.serviceRide};
 if(raw.id!==id||!own(stages483,raw.stage)||typeof raw.stage!=='string'){delete g.cool.valet483;return}
 const point=q=>q&&Number.isFinite(q.x)&&Number.isFinite(q.z)?{x:cl(q.x,WORLD_MIN-224,OUTER_LIMIT),z:cl(q.z,WORLD_MIN,OUTER_LIMIT)}:null;
 const stage=raw.stage,seconds=num(raw.seconds,0,0,1100),fee=int(raw.fee,0,0,170);
 return {id,stage,day:int(raw.day,g.day,1,g.day),seconds,at:num(raw.at,0,0,seconds),
  out:num(raw.out,20,0,55),work:num(raw.work,0,0,45),needs:['wreck','tire','fuel'].filter(n=>arr(raw.needs).includes(n)),
  fee,extra:int(raw.extra,0,0,fee),retries:int(raw.retries,0,0,7),moved:!!raw.moved,started:!!raw.started,
  cancel490:!!raw.cancel&&(stage==='drive'||stage==='curb'),pin:point(raw.pin),block:point(raw.block),stalls:int(raw.stalls,0,0,4),
  agent:point(raw.agent)&&{...point(raw.agent),a:num(raw.agent.a)}}
}
function restoreOrder483(){
 valet483=null;leaving483.length=0;
 const v=G.kerb483;delete G.kerb483;if(!v)return;
 const c=G.cars.find(b=>b.id===v.id&&b.own);
 if(!c||c===car()||c.stolen||c.removed&&!c.stored){delete G.cool.valet483;return}
 if(v.legacy){
  const q=quote483(c),drive=v.wasDriving&&!c.stored&&!q.needs.length;
  Object.assign(v,{day:G.day,stage:drive?'drive':c.stored?'out':c.vacant&&dist(c,outside())<30?'hand':q.work?'fix':'load',
   seconds:0,at:0,out:q.out,work:q.work,needs:q.needs,fee:0,extra:0,retries:0,started:drive})
 }
 if(c.stored&&v.stage!=='out'){delete G.cool.valet483;return}
 const actor=seedDriver147({id:4830+c.id+v.day,type:1},G.seed),f={...actor,look:1,shades:false,pal:{...actor.pal,shirt:'#1f7a5c',pants:'#22262e'}};
 const road=v.stage==='drive',curb=v.stage==='curb',boarding=v.stage==='load',age=v.seconds-v.at;
 const beside=v.stage==='fix'||v.stage==='hand'||boarding||curb&&age>=.57;
 const where=beside?(v.agent&&dist(v.agent,c)<6?v.agent:freeFoot(sideSpot(c,doorSide(c,1)||1))):coords(c);
 const x={f,a:c.a,...where,ph:0,motion:0,stage:'back',lot:''};
 valet483={...v,c,city:G,pin:v.pin||coords(v.cancel490?c:outside()),x};
 Object.assign(c,{valet483:true,ai:false,stand:false,serviceRide:road||curb,vacant:beside,hazards:!road&&v.stage!=='out'});
 if(road||curb)c.driver=f;
 if(!road)c.s=0;
 if(boarding||curb){c.doorSide=doorSide(c,1)||1;c.door=swing71(age/(curb?1.23:1.1))}
}
