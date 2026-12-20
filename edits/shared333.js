// Only rooms that are actually partitioned, including a pocket door,
// can be occupied as a unit. Open plans and public rows share no latch.
function suite333(f,fs){
 const cells=washZone329(f,fs);
 if(!cells||cells.has(82))return;
 const doors=fs.filter(t=>t.k==='door'&&[1,-1].some(d=>{
  const i=t.i+(t.r%2?d:0),j=t.j+(t.r%2?0:d);
  return i>=0&&i<COLS&&cells.has(i+COLS*j)
 }));
 if(doors.length)return {cells,doors}
}
function claim333(q,f){
 return !!(q&&f&&(q.station===f||q.room333?.cells.has(tile262(f))))
}
const latched333=q=>q?.room333&&!q.exit333&&(q.elapsed||q.keep333);
function doorBusy333(f){
 const busy=q=>latched333(q)&&q.room333.doors.includes(f);
 if(busy(p.q[0]))return true;
 for(const q of residentSteps.values())if(busy(q))return true;
 return false
}
function crossing333(a,x,z){
 if(a.lot!==p.lot||!residentSteps.size&&!p.q[0]?.room333)return false;
 const into=q=>{
  if(!latched333(q)||q.where!==a.lot)return false;
  const room=q.room333;
  if(room.cells.has(tile262(cell314(a))))return false;
  if(room.cells.has(tile262(cell314({x,z}))))return true;
  return room.doors.some(f=>{
   const d=furnPos(f),side=f.r%2?'x':'z',v=f.r%2?x:z;
   return Math.abs((f.r%2?z-d.z:x-d.x))<.81&&abs(v-d[side])<.38&&abs(v-d[side])<abs(a[side]-d[side])
  })
 };
 if(a!==p&&into(p.q[0]))return true;
 for(const [b,q] of residentSteps)if(a!==b&&into(q))return true;
 return false
}
// Actual reachable frontage wins, not the basin on the other side of a wall.
function basinFor333(a,prior){
 if(!a.lot)return;
 const fs=roomFurniture(a.lot),cells=prior&&washZone329(prior,fs);
 let best=Infinity,chosen;
 for(const f of fs){
  if(f.k!=='sink'||f.prop||!stationAvailable(f)||!face329(fs,f)||fault114('sink'))continue;
  const path=routeStep(a,{kind:'sink',station:f,flow331:true});if(!path)continue;
  let at=a,score=cells&&!cells.has(tile262(f))?30:0;
  if(reserved(f))score+=50;
  for(const b of path){score+=dist(at,b);at=b}
  if(score<best){chosen=f;best=score}
 }
 return chosen
}
function localBath333(a,n,home){
 const fs=roomFurniture(a.lot),types=n==='bladder'?['toilet']:n==='hygiene'&&home?['shower','shower2','sink']:['sink'];
 const valid=fs.filter(f=>!f.prop&&types.includes(f.k)&&stationAvailable(f));
 if(!valid.length)return home&&fs.some(f=>!f.prop&&types.includes(f.k));
 const needsBath=home&&n==='hygiene'&&a.need.hygiene<24&&valid.some(f=>bath123(f.k)&&face329(fs,f));
 const rank=f=>dist(a,furnPos(f))+(f.k==='shower2'?1.5:0);
 for(const f of valid.sort((x,y)=>rank(x)-rank(y))){
  if(needsBath&&!bath123(f.k)||fault114(f.k)||!face329(fs,f)||reserved(f)||p.q.some(q=>claim333(q,f)))continue;
  const bath=bath123(f.k),mode=f.k==='shower2'?'soak':warm331()<47||a.need.energy<27?'quick':'full';
  const q=prepareStep({kind:n==='water'?'drink':f.k,need:n,option:'use',extra:bath?{cycle330:mode}:null},f,a);
  if(q.room333?.cells.has(tile262(cell314(p))))continue;
  q.duration=q.flow331?.cycle?.hours||FURN[f.k][5];
  if(q.flow331?.cycle)q.total=q.flow331.cycle.seconds;
  q.path=routeStep(a,q);if(!q.path)continue;
  a.target=null;residentSteps.set(a,q);return true
 }
 // Wait rather than fulfilling a need instantly at an occupied fixture.
 return true
}
function completeBath333(a,q){
 const f=q.station;
 if(q.kind==='drink')return changeNeed({water:58,bladder:-8},a);
 if(q.option==='wash')return changeNeed({hygiene:Math.round(15*cleanFactor332(f))},a);
 const effects=outcome331(q,FURN[f.k][6]),mult=1+.22*(f.upgrade||0);
 for(const [k,gain] of Object.entries(effects))changeNeed({[k]:gain>0?gain*mult:gain},a);
 if(f.k==='toilet'&&G.flags.motives)changeNeed({hygiene:-7},a);
 if(q.flow331.cycle){
  a.bio.exposure=Math.max(0,a.bio.exposure-(q.flow331.cycle.mode==='quick'?11:28));
  stress(q.flow331.warm>q.flow331.paid*.69?-5:-2,a)
 }
}
function leaveBath333(a,q){
 if(!q.room333||!a.lot||a.lot!==p.lot)return;
 for(const f of q.room333.doors){
  const path=roomPath(a,f,f);if(!path)continue;
  for(const d of [1,-1]){
   const t=fixturePoint(f,0,d*TILE);
   if(!q.room333.cells.has(tile262(cell314(t)))&&footSegment(path.at(-1)||a,t,a.lot,.332)){path.push(t);break}
  }
  if(path.length)residentSteps.set(a,{exit333:true,path,room333:q.room333,created:now(),where:a.lot,elapsed:0});
  return
 }
}
function tapTask333(f,kind,label,minutes,done,volume){
 if(!f||f.k!=='sink'||!stationAvailable(f)||!roomFurniture().includes(f))return toast('Use a working basin.');
 const issue=fault114(f.k);if(issue)return toast(issue);
 const n=p.q.length;
 perform(kind,label,minutes/60,0,done,f);
 const v=p.q[n]?.flow331;
 if(v){v.clock=true;if(volume)v.volume=volume}
}
function manual333(f){
 const sink=basinFor333(p,f);
 if(!sink)return '<small>No working basin in reach. Use a hygiene wipe or find a sink afterward.</small>';
 return `<small>Then wash hands at ${esc(fixtureName332(sink).toLowerCase())} ${coord262(tile262(sink))} · 2 min, ${+volume331(sink,2.2).toFixed(1)} L</small>`+btn('Use only · wash hands separately',()=>queueFurn(roomFurniture().indexOf(f),'use',{manual245:true}),'fill',f.condition<=0||!!fault114(f.k)||!face329(roomFurniture(),f),'clock')
}
function sinkActions333(f,blocked){
 const face=()=>tapTask333(f,'face','Wash face',3,()=>{changeNeed({hygiene:Math.round(16*cleanFactor332(f)),comfort:4});stress(-2);toast('Freshened up','var(--green)')});
 const cleanser=G.inv.cleanser?btn('Use cleanser · 5 min',()=>useCareGood('cleanser',f),'fill',blocked||!!p.q.length,'spark'):'';
 const daily=btn('Wash face · 3 min',face,'fill',blocked,'water')+cleanser+btn('Brush teeth · 3 min',()=>getReady(f,true),'fill',blocked,'star')+btn('Get ready · 12 min',()=>getReady(f),'fill',blocked,'spark');
 const mirror=glass329(f)?glassLink122(f):'';
 const extra=btn('Drink tap water · free',()=>drinkHere(f),'fill',blocked,'water')+refillLink(f,blocked);
 const other=btn('Self-care',()=>show('health',{tab:'daily'}),'fill',false,'heart')+groomLink()+btn('Outfits & laundry',()=>show('linen79'),'fill',false,'shirt')+(atShelf()?btn('Tailoring & dye',()=>openAtelier97(),'fill',false,'shirt'):'');
 return daily+(mirror?'<h3>Mirror</h3>'+mirror:'')+'<h3>Drinking water</h3>'+extra+'<h3>Personal care</h3>'+other
}
