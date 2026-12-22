// Reservations belong to an actual visitor and an actual pad. They are never
// serialized with a resident, and no position is assigned on arrival or exit.
const dancers382=new WeakMap(),rests382=new WeakMap();
const liveFloor382=l=>!!l&&serviceOpen(l)&&!ticket372(supply164(l,false));
const isWorker382=a=>a.role==='Staff'||!!DEF[a.id]&&isOnDuty(a);
const crowd382=l=>[...guests,...people().filter(a=>a!==p&&a.lot===l.id&&!a.ride&&!a.down&&!a.dead&&!a.ward)];
const active382=l=>crowd382(l).filter(a=>a.lot===l.id&&dancers382.get(a)?.arrived&&!a.gone).length;
function takeFloor382(a,l,dt){
 let g=dancers382.get(a);
 if(l.template!=='club'&&!g)return false;
 if(l.template!=='club'||a.lot!==p.lot||isWorker382(a)||a.gone||a.down||a.ride||a.pause>worldTime||a.reactUntil>worldTime||a===incoming?.a||isSceneActor(a)||callerBusy(a)||speakingWith(a)||a.local250&&(!schedules250()||agenda250(a).place!==l.id)||!liveFloor382(l)){
  if(g){dancers382.delete(a);a.target=a.path=null;a.moving=a.motion=0}return false
 }
 const time=worldTime;
 if(g&&(g.lot!==l.id||!roomFurniture().includes(g.pad))){dancers382.delete(a);g=null}
 if(g&&(g.until<time||dist(g.pos,p)<.78||p.q.some(q=>q.station===g.pad)||g.pad.condition<=0)){
  dancers382.delete(a);rests382.set(a,{lot:l.id,until:time+4+g.slot%4});a.rest=0;a.target=a.path=null;a.motion=a.moving=0;
  if(p.q.some(q=>q.station===g.pad)){
   const exits=[2.05,-2.05].map(z=>fixturePoint(g.pad,0,z)).filter(t=>!indoorBlocked(t.x,t.z,.36)&&!inside381(t,p.lot)&&dist(t,p)>1.2);
   if(exits.length){a.rest=4;a.nextMove=time+4;a.target=spacedPoint(exits[0],p.lot,a);rests382.get(a).exit=a.target}
  }
  return false
 }
 if(!g){
  const rest=rests382.get(a);if(rest?.lot===l.id&&rest.until>time){
   if(!rest.exit||dist(a,rest.exit)<.21)return false;
   walkToward(a,rest.exit,dt,1.28,.19);a.moving=a.motion;return true
  }
  const pads=roomFurniture().filter(f=>f.k==='disco'&&f.condition>0&&!p.q.some(q=>q.station===f));
  const visitors=crowd382(l),others=visitors.filter(t=>t!==a&&!t.gone),focus=others.map(t=>dancers382.get(t)?.pos).filter(Boolean);
  let best=Infinity,pad,pos;
  for(const f of pads)for(const offset of [-.62,.62]){
   const t=fixturePoint(f,offset,0),d=dist(t,a)+(f.prop==='stage'?0:2.9);
   if(d>=best||dist(t,p)<.98||focus.some(n=>dist(t,n)<1)||others.some(n=>dist(t,n)<.74))continue;
   if(!toFloor314(a,t))continue;
   best=d;pos=t;pad=f
  }
  if(!pad){rests382.set(a,{lot:l.id,until:time+1.4});return false}
  g={lot:l.id,pos,pad,slot:visitors.indexOf(a),until:time+12,arrived:false};dancers382.set(a,g);a.target=a.path=null
 }
 if(dist(a,g.pos)>.16){
  walkToward(a,g.pos,dt,1.29,.105);a.moving=a.motion;g.arrived=false;return true
 }
 if(!g.arrived){g.arrived=true;g.until=time+9+(g.slot*7%13)+(a.f.likes?.includes('Dance')?5:0)}
 a.motion=a.moving=0;
 const peer=guests.find(b=>b!==a&&dancers382.get(b)?.arrived&&dist(b,a)<1.99);
 const bearing=peer?angle(a,peer):g.pos.x>0?-.93:.93;
 a.a+=ad(a.a,bearing)*Math.min(1,dt*4);return true
}
function dance382(f,long=false){
 const l=L[p.lot];if(!l||!roomFurniture().includes(f)||!liveFloor382(l)||f.condition<=0)return toast('The floor is closed.');
 if(p.q.length||p.ride||p.down||needsCrutches(p)||p.need.energy<8)return toast('Rest before you dance.');
 const h=long?.5:.1,title=long?'Dance set':'One song';
 guardTime(h,()=>livedStep('dance',title,h,0,f,{category:'solo',seconds:long?14:7,parts:['Find a spot','Dance to the beat','Catch your breath']},()=>{
  if(!liveFloor382(l))return;
  const n=active382(l);changeNeed({social:Math.min(16,n*4),fun:long?32:13,energy:long?-8:-2,water:long?-9:-3});
  if(G.flags.biology)p.bio.load=cl(p.bio.load+10*h,0,100);
  recordExercise('Social dance',h,1);stress(long?-9:-4);moodlet('happy',n?'Shared the dance floor.':'Danced to a favorite song.',2,29);skill('body',.21*h)
 }))
}
function floor382(f){
 const l=L[p.lot],n=active382(l),off=!liveFloor382(l)||f.condition<=0,lock=off||p.q.length||p.need.energy<8||needsCrutches(p);
 return panel('Dance floor',esc(l.n),`<div class="box"><b>${off?'Floor closed':n?n+(n===1?' guest dancing':' guests dancing'):'Floor open'}</b><p>${off?'Check back when the sound system is running.':'Join the crowd or dance solo. Longer sets use more energy and water.'}</p></div><div class="stack">`+btn('One song · 6 min',()=>dance382(f),'primary fill',lock,'music')+btn('Dance set · 30 min',()=>dance382(f,true),'fill',lock,'clock')+'</div>',btn('Back',back,'fill'),'narrow','music')
}
function panel382(f,l){
 const live=f.condition>0&&(l||!p.lot||L[p.lot]?.template!=='club'||liveFloor382(L[p.lot]));
 const beat=worldTime*1.86,phase=Math.floor(beat),colors=['#664dca','#3974d2','#41d3dd','#328aba','#8c51dc','#e957b1','#f37e95','#a94cc7'];
 flat(0,.034,0,2.6,2.6,'#201c36');
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  const x=(i-2.5)*.4333,z=(j-2.5)*.4333,k=Math.floor(Math.hypot(f.i*3+i-16,f.j*3+j-12));
  const c=live?colors[mod(k-phase,8)]:'#382d45';flat(x,.039,z,.413,.413,c,live?.50+.19*cos(beat*PI-.65*k):0)
 }
}
