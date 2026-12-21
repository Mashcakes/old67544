// The north and west additions leave all existing numbered streets intact.
function northDistrict(i){return i===8?'B':i===0||i===4?'K':i===-4?'P':[-6,-3,3,6].includes(i)?'R':i===5?'D':'S'}
function hillDistrict(j){return j===2||j===-3?'K':j===6?'P':[-6,-2,0,4,7].includes(j)?'R':'S'}
areas['North Quay']=[.36,1.02,'courtClerk','Court services, mobility offices and a hilltop observatory along the northern avenue.'];
areas['Monarch Hills']=[.47,.96,'laborOffice','Union halls, public archives, the open-air pavilion and homes beside the escarpment.'];
Object.assign(officePlans,{
 parkingDept:'counter@4,2 desk@0,0 shelf@2,0 phone@10,0 desk@8,0 bench@1,5 bench@7,5 plant@0,7',
 courtClerk:'counter@4,2 desk@0,1 desk@9,1 shelf@3,0 shelf@7,0 bench@1,5 bench@7,5 phone@0,6 plant@10,7',
 vitalRecords:'counter@4,1 shelf@0,0 shelf@1,0 desk@8,0 desk@1,3 shelf@10,3 sofa@7,5 plant@1,7',
 laborOffice:'counter@4,2 desk@0,0 shelf@3,0 desk@8,0 phone@10,2 sofa@1,5 desk@8,5 plant@0,7'
});
publicOffice('parkingDept','Parking & Transit',-1,-7,1,1,'P','PARKING','#78b6ef','Meters, parking permits and administrative reviews','notes','Transportation','logic',169,['Permit assistant','Mobility clerk','Transit analyst','Route planner','Mobility director']);
publicOffice('courtClerk','County Justice Center',1,-7,-1,1,'J','JUSTICE','#e0bf9e','Court clerk · payment relief, written challenges and reentry','desk','Court administration','logic',182,['Court assistant','Filing clerk','Court reporter','Case coordinator','Chief clerk'],8,17);
publicOffice('vitalRecords','Office of Vital Records',-7,1,1,-1,'V','RECORDS','#dcae91','Family records, certificates and early years grants','notes','Vital records','parenting',167,['Records aide','Family clerk','Records analyst','Registrar','County archivist']);
publicOffice('laborOffice','Workforce Commission',-7,3,1,1,'L','EMPLOYMENT','#86ccba','Retraining, workplace wellbeing and leave','speaking','Labor services','social',175,['Job coach','Employment advisor','Mediator','Labor specialist','District director']);
for(const [id,i,j,n] of [['bus19',1,-7,'North Quay'],['bus20',-7,3,'Monarch Hills']]){spot(id,'Bus Stop · '+n,i,j,-12,46.8,'life','b','Public transit · nearby offices',true);L[id].outer=true}
Object.assign(serviceFilters,{sights:'Sights & activities',parking:'Municipal parking'});
const trips28=[
 ['sunwheel','Palmera Sunwheel',8,4,-.8,-17,'W','#ffc875','Ride above the bay','Travel','seat','social',12,.5,8,23],
 ['moonMarket','Seabreeze Night Market',8,5,3,5,'M','#fd9982','Try a street food tasting','Cooking','meal','cooking',11,.75,16,24],
 ['lotusWalk','Lotus Gardens',8,2,1,10,'G','#81d9b5','Walk through the sculpture garden','Nature','breathe','art',0,.75,6,21],
 ['pavilion','Monarch Pavilion',-7,-3,0,8,'♫','#f6a9c9','Join the dance floor','Dance','dance','body',0,1,10,23],
 ['starHill','Quay Observatory',4,-7,0,10,'✦','#b3befb','Look through the telescope','Photography','viewArt','logic',0,.75,9,24],
 ['kitePark','South Break Kites',7,8,0,3,'K','#9cdddf','Fly a stunt kite','Sports','exercise','body',0,1,6,20]
];
const sights=trips28.map(([id,name,i,j,x,z,symbol,col,desc,interest,pose,skillName,cost,duration,a,b])=>{
 spot(id,name,i,j,x,z,'life',symbol,desc,true);
 return Object.assign(L[id],{col,hours:[a,b],sight:{interest,pose,skillName,cost,duration}})
});
const lots28=[
 ['civicBays','Civic Center North',2,4,0,-36,6,0],['parkBays','Fairmount Commons',1,2,27,32,5,0],['gardenBays','Sunset Gardens',4,7,-28,32,5,1],
 ['quayBays','North Quay Park & Ride',0,-7,0,0,9,2],['hillsBays','Monarch Park & Ride',-7,2,0,0,9,0],
 ['wheelBays','Sunwheel East',8,4,27,24,6,3],['pierBays','Seabreeze Pier West',8,5,-25,26,6,2],['surfBays','South Break Public Lot',7,8,-26,-29,6,0],
 ['coastBays','Coral Bluffs Overlook',8,-1,27,27,6,1],['westBays','Westhaven Commons',-6,2,28,31,5,0],['laurelBays','Laurel Park South',3,-4,-28,32,5,1]
];
const publicLots=lots28.map(([id,name,i,j,x,z,count,rate])=>{
 spot(id,name+' · Parking',i,j,x,z,'garage','P',count*2+' spaces · '+(rate?'$'+rate+'/hour, 08:00–20:00':'Free public parking'),true);
 const l=L[id],stalls=[];for(const side of [-1,1])for(let u=0;u<count;u++){
  const bay=stalls.length+1,zone=bay===1?'access':bay===2?'short':bay===count&&count>=6?'ev':'general';
  stalls.push({x:l.x+(u-(count-1)*.5)*3.72,z:l.z+side*7.14,a:side<0?0:PI,bay,zone})
 }
 return Object.assign(l,{col:'#8ac6fa',parking:{stalls,count,rate,half:count*1.86+1.8}})
});
function heldForPublicUse(x,z,u,v){
 if(publicLots.some(l=>abs(l.x-x-u)<l.parking.half+2.4&&abs(l.z-z-v)<14.5))return true;
 if(x===center(8)&&z===center(4))return v<10||u>8;
 if(x===center(8)&&z===center(5))return abs(v)<21&&abs(u)<37;
 if(x===center(8)&&z===center(2))return abs(u)<27&&abs(v)<26;
 return x===center(7)&&z===center(8)&&abs(v)<18&&abs(u)<27
}
// New fleet IDs always come after publicTraffic, including the two units
// which cover the public offices. No driver is spawned on a reported vehicle.
function neighborhoodFleet(add,rr){
 for(const [i,j,d,unit] of [[-1,-7,1,1],[3,-7,1],[-7,4,2,1],[-7,1,2],[-7,6,2],[2,5,3,1],[4,6,1,1],[0,1,3,1],[9,4,0,1],[9,5,0],[9,5,2],[9,4,2],[9,3,0],[9,6,0],[8,5,3],[8,4,1],[2,1,1,1],[7,9,1],[-3,1,2,1],[1,7,2],[5,-2,1,1],[6,4,1,1],[7,3,1],[5,5,3,1]]){
  const a=d*PI/2,q=localPoint({x:road(i),z:road(j),a},3.25,-rr(24,74)),c=add(unit?8:pickSeed(rr,[0,1,2,5,6,10,12,15,19]),q.x,q.z,a,unit?'#263764':pickSeed(rr,paints));Object.assign(c,{ai:true,d,ix:i,iz:j,patrol:!!unit,cruise:rr(10,13),s:6})
 }
 for(const l of publicLots)for(const b of l.parking.stalls)if(b.zone==='general'&&b.bay%4===0)add(pickSeed(rr,[0,1,2,4,6,10,14,15]),b.x,b.z,b.a,pickSeed(rr,paints));
}
