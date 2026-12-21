// Accessible from the same grid, phone, bus route, venue search and job board.
storeSpot('motorCo','Interstate Motors',-8,-5,1,1,'D','Sedans, pickups, SUVs and commercial vans','INTERSTATE','#70b0e4',[9,20],{stock:[4,5,0,1,2,3,6,7,12,17]});
storeSpot('pedalCo','Switchback Wheels',-8,-2,-1,1,'B','Motorcycles · bicycles · skateboards · e-scooters','SWITCHBACK','#76e1bc',[8,21],{stock:[20,22,21,23,24,25,26]});
storeSpot('torqueCo','Sunline Imports',5,-8,1,1,'D','Luxury, high-performance and electric vehicles','SUNLINE','#f0ba77',[9,21],{stock:[16,13,10,14,15,19,20,21,25,26]});
for(const id of ['motorCo','pedalCo','torqueCo'])officePlans[id]='counter@4,0 demo@1,2 demo@8,2 desk@1,6 desk@8,6 plant@0,0 shelf@10,0';
const washBays=[];
for(const [id,lot,n] of [['mistWest','rowLot','Foam & Go · Motor Mile'],['mistNorth','libertyLot','Bubble Express · Liberty'],['mistBall','leagueLot','Grand Slam Wash']]){
 const l=L[lot];spot(id,n,l.i,l.j,27,-26,'garage','W','Drive-in car wash · rinse, polish or full detail',true);
 washBays.push(Object.assign(L[id],{wash:true,col:'#62dcf5',outer:true,hours:[0,24]}))
}
const nearWash=c=>c&&washBays.find(l=>abs(l.x-c.x)<5&&abs(l.z-c.z)<8);
function newTraffic(add,r){
 for(const [ix,iz,d,type] of [[-8,-1,2,8],[-8,2,0,21],[-8,4,2,0],[-8,-3,2,26],[2,-8,3,8],[-1,-8,1,4],[7,-8,1,19],[4,-8,1,20],[2,4,1,25],[5,5,0,20],[6,3,2,22],[4,6,1,23],[9,2,0,26],[8,3,3,21]]){
  const a=d*PI/2,q=localPoint({x:road(ix),z:road(iz),a},3.28,-r(24,74)),c=add(type,q.x,q.z,a,type===8?'#303e61':pickSeed(r,paints));Object.assign(c,{ai:true,d,ix,iz,patrol:type===8,cruise:type>=22?6:r(11,15),s:6})
 }
}
function westCounter(l,offer,once){
 const k='bikeGrant'+p.id;
 if(l.id==='libertyBranch'){
  once('book','library','Library study group','Research & university preparation','study',1,()=>{skill('logic',.63);changeNeed({social:8,fun:7});if(enrolled())G.uni.prep=cl(G.uni.prep+12,0,100);return 'Study group complete'});
  once('desktop','careerPC','Public computer lab','Practice for a job interview','desk',.75,()=>{skill('social',.32);residentCard().plan=G.day+3;return 'Interview preparation · next shift bonus'});
  return tile('job','Workforce support','Training and leave',()=>show('municipal',{id:'laborOffice'}))
 }
 offer('cycle','Apply for a cycle credit','40% off one light ride, up to $45 · resident ID required','notes',.35,0,()=>{G.cool[k]=1;return 'Show your credit at Switchback or Sunline'},!residentCard().card?'Get a City Hall ID':G.cool[k]===1?'Credit available':G.cool[k]?'Already used':'');
 offer('car','Three-day bus pass','City bus access · starts now','notes',.12,12,()=>{G.pass=Math.max(G.day,G.pass)+3;return 'Bus pass extended to day '+G.pass});
 once('book','roadClass','Traffic school','Review the rules · remove one driving point per week','study',2,()=>{skill('drive',.51);const id='drivingClass'+p.id;if(G.points>0&&!(G.cool[id]>G.day)){G.points--;G.cool[id]=G.day+7;return 'Course passed · 1 point cleared'}return 'Course passed · driving practice'},18);
 return tile('file','Motor Vehicles Bureau','Registration or driver license renewals',()=>show('municipal',{id:'motorOffice'}))
}
function salesApron(l,x,z){
 l.plinths=[];const mid=x+l.u*22;
 for(const side of [-1,1]){
  const q={x:mid+side*9,z:z+l.v*34,a:(l.v===1?PI:0)+side*.26};l.plinths.push(q);
  tr(q.x,q.z,q.a);propBounds(0,0,3.96,6.27,.9);flat(0,.024,0,4.13,6.45,l.col,.54);box(0,.033,0,3.94,.118,6.24,'#354153');
  for(const n of [1,-1])box(n*1.83,.15,0,.043,.016,6,l.col,.61)
 }tr()
}
function streetVehicles(){
 for(const l of [L.dealer,L.motorCo,L.pedalCo,L.torqueCo])if(l.plinths&&dist(l,p)<72)for(const [i,q] of l.plinths.entries()){
  if(!visible(q,5))continue;const stock=floorStock(l),type=stock[(G.day-1+i)%stock.length];
  vehicle({...makeCar(-1,type,q.x,q.z,q.a,i===0?'#ec7044':'#39a9b7'),showroom:true,displaySize:1},dist(p,q)>34)
 }
 if(washJob)washSpray(washJob)
}