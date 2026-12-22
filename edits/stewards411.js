// Guest services are not police. Keep them out of the roster, resident pool,
// pocket money and tactics. A sighting alone never creates a charge.
const duty411=new WeakMap();
const role411={court:'Westgate staff',pitch:'Westgate staff',icePark:'Rink attendant',flagField:'Park staff',diamonds:'Ballpark usher',stadium:'Stadium security'};
function crew411(f){
 let job=duty411.get(f);if(job)return job;
 const id=f.id,o=worldField(id,0,0),posts=[];
 for(const side of [-1,1]){
  if(id==='stadium'){
   for(const wing of [-1,1])posts.push([side*39.8,wing*16,true],[side*23.4,wing*19]);
  }else if(id==='diamonds')posts.push([side*19.5,4]);
  else if(id==='flagField')posts.push([side*24.2,22],[side*24.2,-22]);
  else if(id==='icePark')posts.push([side*1.55,side*13.55]);
  else posts.push([side*(id==='court'?6.86:10.6),side*(id==='court'?9.75:12.7)])
 }
 const staff=posts.map(([x,z,gate],i)=>{
  const base={x:o.x+x,z:o.z+z},face=member386(f,'open',0,40+i);
  const color=id==='stadium'?'#f7d443':id==='icePark'?'#58cada':id==='diamonds'?'#ff903b':'#97d676';
  const uniform={...face,age:31+3*i,shades:false,look:61,pal:{...face.pal,shirt:color,pants:'#202e47'}};
  return {...base,base,gate,f:uniform,lot:'',a:gate?angle(o,base):angle(base,o),motion:0,ph:i,role:'Staff',witnessKey:'usher'+id+i}
 });
 job={staff,center:o};duty411.set(f,job);return job
}
const key411=(f,kind)=>kind+'_'+f.id+'_'+p.id;
const barred411=f=>G.cool[key411(f,'exit411')]>now()&&now()<f.end;
function advice411(f,s){
 const where=grounds409[f.id];
 if(inside409(f.id,p)&&gamePhase(f)==='live')return 'Please clear the '+where+'. I’ll show you the way to the seats.';
 if(s.gate)return 'Gate '+s.gate+' serves the '+s.name.split(' · ')[0].toLowerCase()+'. Keep the center aisle and the field clear.';
 if(f.id==='icePark')return 'Use the north bleachers. The openings in the boards are for skaters.';
 if(f.id==='diamonds')return 'Keep an eye out for foul balls. Stay clear of the dugouts.';
 return 'Take an open seat on either side. Please keep the '+where+' clear while the teams are playing.'
}
function dutyNow411(onRoad=false){
 if(!p||watching||p.lot||p.ride&&!onRoad||liveMatch()||fieldStep()||live128()||isBroadcast43())return;
 for(const id of leagueIds)if(dist(p,L[id])<68&&event409(id))return dayFixture(id)
}
function nearest411(f,range,respond=false){
 const job=crew411(f);let best;
 for(const a of job.staff){
  if(respond&&(a.gate||callerBusy(a)))continue;
  const d=dist(a,p);if(d<range&&clearLine(a,p,.12)){range=d;best=a}
 }
 return best
}
function security411(dt){
 const m=liveMatch(),f=m?.seat409?m.f:dutyNow411(true);if(!f||dt<=0)return;
 const job=crew411(f),id=f.id,inside=gamePhase(f)==='live'&&inside409(id,p)&&!p.ward&&!p.down&&!G.heat&&!p.q.length&&!G.surrender;
 if(job.owner!==p||worldTime-(job.last||0)>.6){job.owner=p;job.call=null}
 job.last=worldTime;
 const walking=walkTarget?.aisle409===id,escort=walking&&job.call?.escorting&&!p.ride;
 if(!inside&&!escort){
  if(job.call?.warned&&!walking&&!m)toast('Thanks for clearing the '+grounds409[id]+'.','var(--green)');
  job.call=null
 }else if(!job.call&&!walking){
  const a=nearest411(f,id==='stadium'||id==='diamonds'?48:34,true);
  if(a){job.call={a,time:0,close:0,car:!!p.ride};hudTimer=0}
 }
 const c=job.call;
 for(const a of job.staff){
  if(callerBusy(a)||a.reactUntil>worldTime){a.motion=0;a.signal=a.react||'talk';continue}
  const contact=c?.a===a,goal=contact&&!p.ride?p:a.base,d=dist(a,p),stop=contact&&!p.ride?1.94:.24;
  if(dist(a,goal)>stop&&!a.gate)walkToward(a,goal,dt,contact?3.7:1.57,stop);
  else{
   a.motion=0;
   const face=d<6||contact?angle(a,p):a.gate?angle(job.center,a):angle(a,job.center);
   a.a+=ad(a.a,face)*Math.min(1,dt*6)
  }
  a.signal=contact&&!escort&&(d<5||p.ride)?'hands':!a.motion&&d<3.6?'talk':''
 }
 if(!c||walking||callerBusy(c.a))return;
 if(!clearLine(c.a,p,.12)||c.car!==!!p.ride){job.call=null;return}
 c.escorting=false;
 c.time+=dt;
 if(!c.warned&&c.time>=.77){
  c.warned=true;toast(role411[id]+(p.ride?': No vehicles on the '+grounds409[id]+'. Return to the road.':': Please leave the '+grounds409[id]+'. Use the aisle to the seats.'));hudTimer=0
 }
 if(!ready409()||dist(c.a,p)>3.5){c.close=0;return}
 c.close+=dt;
 if(c.close<5||c.time<7)return;
 // Only repeated, prolonged refusal after a face-to-face direction loses
 // stand access, for this spectator and this game, not the next game.
 const first=key411(f,'warn411'),repeat=G.cool[first]>now();
 c.time=c.close=0;
 // A blocked aisle is not a refusal. Don't count an escort until there
 // is a walkable route past the stands.
 if(!walk409(id,2,true,repeat||barred411(f)))return;
 c.escorting=true;
 if(repeat&&!barred411(f)){
  G.cool[key411(f,'exit411')]=f.end;logMemory('Asked to leave '+L[id].n+' after repeated field entry.','tense');
  toast(role411[id]+': No re-entry until the game ends.','var(--red)')
 }else if(!repeat){G.cool[first]=f.end;toast('Event staff: This is a warning. Another refusal will cost you your seat.')}
 hudTimer=0;saveTimer=38
}
function staffPrompt411(a){
 if(!ready409()||walkTarget?.aisle409||a.some(v=>v[0]==='v'))return a;
 const f=dutyNow411(),staff=f&&nearest411(f,4.5);if(staff&&!callerBusy(staff))a.push(['v',role411[f.id],()=>show('seats409',{id:f.id,staff411:true})]);return a
}
function staffLabels411(){
 const f=dutyNow411();if(!f||!ready409()||walkTarget?.aisle409)return;
 const job=crew411(f),a=job.call?.a||nearest411(f,7);if(!a)return;
 screenLabel(a,2.15,role411[f.id],'#ffdb73',callerBusy(a)?'Calling dispatch':job.call?.warned?'Clear the '+grounds409[f.id]:'Seat directions',callerBusy(a)?null:()=>show('seats409',{id:f.id,staff411:true}),17)
}
function drawStaff411(f){
 for(const a of crew411(f).staff){
  if(!inPlay68(a))continue;
  const h=a.f.height,navy='#17253e';
  humanoid(a.f,a.x,a.z,a.a,a.ph,a.motion,.045,1,a.signal||'',true);
  tr(a.x,a.z,a.a,.045,h);
  oval(0,1.727,.025,.186,.082,.194,navy,7);box(0,1.699,-.191,.29,.027,.18,navy);
  for(const side of [-1,1]){
   box(side*.147,1.005,-.173,.043,.32,.024,'#ebf3e5',.25);
   box(0,1.006,side*.162,.42,.043,.024,'#efffd9',.34)
  }
  box(0,1.129,-.187,.17,.103,.024,navy);box(0,1.162,-.203,.105,.031,.012,'#f7f4de');
  box(.24,.853,-.074,.085,.156,.092,navy);box(.24,.98,-.076,.018,.121,.022,navy)
 }
 tr()
}
