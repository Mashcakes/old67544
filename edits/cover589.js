// Mutual aid. Mercy still owns three vehicles and an incident never adds to
// them. When a call has waited twenty minutes with none free, a county crew
// drives in from the edge of town, delivers to Mercy and leaves by road.
let asked589=false,fleetCheck589=0;
const WAIT589=1/3;
const counties589=()=>[...runs201.values()].filter(v=>v.c.county589).length;
function edges589(pin){
 const list=[],inside=n=>n===EDGE||n===9;
 for(let i=EDGE;i<=9;i++)for(let j=EDGE;j<=9;j++){
  if(!inside(i)&&!inside(j))continue;
  for(let d=0;d<4;d++){
   const e=roadLeg(i,j,d);if(!e||frontage88.has(e.key))continue;
   const at=lanePoint(e,30),far=dist(at,pin);
   // Nobody should see it appear, and it still has to be a drive.
   if(far<170||dist(at,p)<185||G.cars.some(c=>!c.removed&&dist(c,at)<9))continue;
   list.push({far,value:[i,j,d]})
  }
 }
 return list.sort((a,b)=>a.far-b.far).slice(0,6).map(v=>v.value)
}
function county589(q){
 const unit=q.county589||71+mod(Math.round(q.x*3+q.z*5)+G.day,28);
 const c=makeCar(nextCarId(),11,0,0,0,'#e4e9e6');
 Object.assign(c,{county589:true,unit557:unit,vacant:false});q.county589=unit;
 teams557.set(c,{dock:null,crew:[],faces:[0,1].map(i=>{
  const f=member316(unit,i);return {...f,pal:{...f.pal,shirt:i?'#7a5a2c':'#5b4a35',pants:'#2b2a2f'}}
 })});
 return c
}
function routes589(c,stop,dock,q){
 const list=q.from589?[q.from589]:edges589(q);
 for(const from of list){
  const edge=roadLeg(...from),here=edge&&lanePoint(edge,30);if(!edge)continue;
  const spec={type:11,cityBus134:true},route=connectRoads(spec,[{edge,t:30,path:[here],cost:0}],[stop]);
  const inbound=route&&assembleGuide(spec,route),trip=inbound&&route201(spec,stop,dock);
  if(!inbound||!trip)continue;
  inbound.far473=!watching;q.from589=from;return {inbound,trip}
 }
 return {}
}
function dock589(c,q,stop){
 const dock=endpoint201(q.dock)||curb201(c,L.clinic.entry,stop.here);
 teams557.get(c).dock=dock;return dock
}
// Home by the same streets as everyone else. Out of sight it leaves town.
function leave589(c){
 vans316.delete(c);
 Object.assign(c,{s:0,door:0,steer:0,ems201:false,response:false,duty:'',cityBus134:false,ai:false,vacant:false,stand:true,braking:true,transient:true,nav:null,departAt:worldTime+2.6,returnNav:coords(streetAccess(c))})
}
function askCounty589(a,s){
 if(now()-s.at<WAIT589||counties589()>1||s.retry589>worldTime)return false;
 s.retry589=worldTime+9;asked589=true;
 let q;try{q=dispatch201(a,s.reason)}finally{asked589=false}
 if(q&&a!==p&&!p.lot&&!watching&&dist(q,p)<45)toast('County EMS is covering for Mercy.');
 return !!q
}
function team589(c){
 const dock=bay557(c),crew=[0,1].map(i=>{
  const f=member316(c.unit557,i),post=localPoint(dock.here,i?1.77:-1.77,.72);
  const a={source:'mercy557:'+c.unit557+':'+i,f,medic557:c.id,role:i?'Paramedic':'EMT',where:'clinic',hp:100,lot:'',...post,a:angle(post,dock.here)};
  const r=bindCitizen(a);r.dayJob=a.role;r.last=now();a.hp=r.well;return a
 });
 teams557.set(c,{dock,crew,faces:crew.map(a=>a.f)});c.driver=crew[0].f
}
// A stolen or wrecked ambulance used to leave Mercy one short for good. The
// police recover it or the shop repairs it, and only when nobody can watch.
function fleetTick589(force=false){
 if(watching||!G.roster557||!force&&worldTime<fleetCheck589)return;fleetCheck589=worldTime+6;
 const near=dist(outside(),L.clinic)<75&&p.lot!=='clinic';
 for(const c of G.cars){
  if(!c.mercy557||!teams557.has(c)||c.ems201||c.response||c.loan||c.own||c===car()||G.task?.ride===c.id||c===exchange?.c)continue;
  const dock=teams557.get(c).dock.here,gone=c.stolen||c.removed||dist(c,dock)>3;
  if(!gone&&!c.flooded&&c.hp>=22&&c.fuel){delete c.out589;continue}
  if(!c.out589){c.out589=now();continue}
  if(now()-c.out589<(gone?12:18)||near||G.heat||!c.removed&&dist(outside(),c)<130)continue;
  if(G.cars.some(v=>v!==c&&!v.removed&&dist(v,dock)<3))continue;
  delete c.out589;delete c.hot342;delete c.again342;delete c.returnNav;delete c.deck88;
  Object.assign(c,{...dock,hp:100,fuel:100,s:0,stolen:false,removed:false,flooded:false,stored:false,stand:false,vacant:true,door:0,ready557:now()+1});
  reset435(c);c.driver=teams557.get(c).faces[0];
  G.local.bolos=G.local.bolos.filter(b=>b.carId!==c.id);saveTimer=38
 }
 if(near)return;
 // The wreck was cleared from town altogether: a reserve vehicle takes the bay.
 for(let i=1;i<=3;i++)if(!G.cars.some(c=>c.mercy557===i)){
  const c=makeCar(nextCarId(),11,0,0,PI,'#f1eee6');c.mercy557=i;c.unit557=20+i;
  while(G.cars.some(v=>v.mercy557&&v.unit557===c.unit557))c.unit557++;
  Object.assign(c,bay557(c).here,{vacant:true,ready557:now()+12});G.cars.push(c);team589(c);saveTimer=38
 }
}
