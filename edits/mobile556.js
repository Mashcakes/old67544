function waiting556(){const v=myCall201();return !!v&&v.a===p&&v.q.mobile556&&v.q.phase===0&&!p.down}
function readYard556(v){return v&&Number.isFinite(v.x)&&Number.isFinite(v.z)?{x:cl(v.x,WEST553,OUTER_LIMIT),z:cl(v.z,WORLD_MIN,OUTER_LIMIT)}:null}
function rise556(v){
 if(player552())stand552();if(seat244())stand198();v.q.seat556='';hudTimer=0
}
function rest556(s,u=0){
 s.claim=p;p.a=s.a;p.q=[{kind:'notes',label:'Waiting for EMS',where:'',index:-1,elapsed:1,total:1,duration:0,park552:{seat:s,u}}];runAnim=0;hudTimer=0
}
function waitSeat556(){
 if(p.lot||player552())return;
 return nearby552(p,1.54).find(s=>!occupied552(s)&&clear552(s,p)&&footSegment(p,s.front,'',.28))
}
function actions556(v){
 if(!waiting556()||v.q.exit556&&p.lot)return [];
 if(player552()||seat244())return [['v','Stand up',()=>rise556(v)]];
 if(p.lot)return [['v','Go outside',()=>{v.q.exit556=true;hudTimer=0}]];
 const s=waitSeat556();if(!s)return [];
 return [['v','Sit on bench',()=>{if(!waiting556()||waitSeat556()!==s)return;v.q.seat556=s.key;rest556(s)}]]
}
function options556(v){
 if(!waiting556())return '';
 const text=v.q.exit556&&p.lot?'Meeting the crew at the entrance.':p.lot?'You can wait here or meet the crew outside.':'You can walk nearby or rest on a bench. Stay close to the pickup point.';
 return `<div class="box">${timeFact('While you wait',player552()||seat244()?'Seated':'On foot')}<p>${text}</p>${actions556(v).map(([,name,fn])=>btn(name,()=>{closeAll();fn()},'small')).join('')}</div>`
}
function move556(v,dt){
 const {q}=v,before=coords(p);
 const fw=(key.w||key.arrowup?1:0)-(key.s||key.arrowdown?1:0)-joy.y,lr=(key.d||key.arrowright?1:0)-(key.a||key.arrowleft?1:0)+joy.x;
 const amt=Math.min(1,Math.hypot(lr,fw)),speed=needsCrutches(p)?.94:cl(2.38-p.bio.injury*.039-legPain120(p)*.008,1.08,2.34);
 runAnim=0;
 if(p.hp<=0){rise556(v);p.down=true;q.mobile556=false;p.lot='';Object.assign(p,coords(q));return}
 if(p.lot&&q.exit556){
  rise556(v);walkToward(p,door,dt,speed,.23);
  runAnim=p.motion||0;phase458(dist(p,before));
  if(dist(p,door)<.34){
   for(const a of guests)if(a.local250)hide250(a);
   p.lot='';p.path=p.endPath=null;guests=[];residentSteps.clear();G.access=null;Object.assign(p,freeFoot(q));Object.assign(q,coords(p));p.a=camYaw=angle(p,v.stop.here);camMode=0;camHold=0;camZoom=1;camPitch=.24;syncPerspective();hudTimer=0;Sound.play('enter221')
  }
  return
 }
 if(amt<.14){if(player552())player552().u=Math.min(1,player552().u+dt*1.52);return}
 if(player552()||seat244())rise556(v);
 const dir=camYaw+Math.atan2(lr,fw),ds=speed*dt*amt;
 p.a+=ad(p.a,camMode===1?camYaw:dir)*cl(13*dt,0,1);
 moveActor(p,sin(dir)*ds,-cos(dir)*ds);
 if(!p.lot){
  const origin=q.yard556??=before;
  if(dist(p,origin)>15||inCarBounds({...v.stop.here,type:11},p.x,p.z,.69)||seaDistance(p)>0){
   Object.assign(p,before);if(!(v.warn556>worldTime)){v.warn556=worldTime+3;toast('Stay close to the pickup and clear of the ambulance bay.')}
  }
  Object.assign(q,coords(p))
 }
 const len=dist(p,before);phase458(len);runAnim=cl(len/Math.max(.001,dt)*.4,0,.81)
}
function transfer556(f,b,h,t,u){
 // The assessment starts standing. Lower onto the cot only when the
 // crew lifts it, sharing its actual position, orientation and end pose.
 const scale=mix(1,cl(.993/f.height,.84,1),u),pose={action:'rest',tilt:-PI*.5*u,bend:0,drop:0,roll:0,eyesShut:false,t,sit:u,ease:1,u:.5};
 humanoid(f,b.x,b.z,b.a+PI,t*.71,0,h+(.894-.86*f.height*scale)*u,scale,u>.01?'rest':'listen',false,u>.01?pose:null);
 if(u>.035){tr(b.x,b.z,b.a,h);const y=u*.57;box(0,y+.04,0,.67,.086,2,'#bed8d7');for(const s of [-1,1]){box(s*.341,y-.037,0,.039,.08,2.046,'#eeb53c');for(const k of [-1,1])link([s*.267,0,k*.742],[s*.267,y,-k*.55],.029,'#87a5af',.029,6)}}
}
