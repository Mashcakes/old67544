areas['Founders Row']=[.38,1.04,'civicHall','City Hall overlooks the public offices. Find traffic hearings, resident records, public benefits and commercial services here.'];
areas.Westhaven=[.44,.97,'communityCare','Neighborhood health services, public works and the recreation center serve the west side.'];
serviceFilters.government='Government offices';
const officePlans={
 civicHall:'counter@4,2 desk@0,0 desk@9,0 shelf@3,0 shelf@7,0 plant@0,3 plant@10,3 bench@1,5 bench@7,5 phone@10,6',
 motorOffice:'counter@4,2 desk@0,0 shelf@3,0 desk@8,0 bench@1,4 bench@7,4 bench@1,6 bench@7,6 plant@10,0',
 housingDesk:'counter@4,1 desk@0,0 desk@9,0 model@1,4 sofa@7,4 shelf@0,6 plant@10,6',
 commerceHall:'counter@4,2 desk@1,0 desk@8,0 shelf@0,0 shelf@10,0 desk@0,4 desk@9,4 plant@1,6 plant@9,6',
 benefits:'counter@4,2 desk@1,0 shelf@0,0 shelf@1,4 desk@8,0 sofa@7,4 phone@10,0 plant@1,6 plant@9,6',
 publicWorks:'counter@4,1 lockers@0,0 lockers@1,0 pallet@0,3 pallet@7,3 tools@10,2 desk@8,0 shelf@0,6 sink@10,7',
 communityCare:'counter@4,2 desk@0,0 chart@1,4 sink@10,0 bench@7,4 sofa@1,6 shelf@7,0 plant@10,7',
 recreation:'counter@4,1 desk@0,0 plant@2,0 weights@0,3 yoga@3,4 bike@7,4 lockers@10,0 shower@10,7,2 sink@9,7,2'
};
// Each directory record creates a physical address, a public counter and a five-rank career.
function publicOffice(id,name,i,j,u,v,symbol,heading,color,description,motion,job,skill,pay,titles,a=8,b=18){
 spot(id,name,i,j,u,v,'civic',symbol,description);
 Object.assign(L[id],{desk:'government',template:'agency',outer:true,col:color,hours:[a,b],agency:[heading,motion,color,[job,skill,a,b,pay,titles]]})
}
publicOffice('civicHall','Palmera City Hall',-1,-6,1,1,'C','CITY HALL','#87bad6','Resident ID · city records and council projects','notes','City administration','logic',176,['Records assistant','Clerk','Records officer','Deputy clerk','City clerk']);
publicOffice('motorOffice','Motor Vehicles Bureau',0,-6,-1,1,'M','MOTOR VEHICLES','#7cb4dd','DMV · driver licenses, registration and traffic classes','desk','Motor services','logic',161,['Intake clerk','Title clerk','Examiner','Registry supervisor','Bureau chief']);
publicOffice('housingDesk','Housing Authority',-2,-6,-1,-1,'H','HOUSING','#8bd2b5','Housing support · overdue rent and tenant services','sketch','Public housing','social',172,['Housing aide','Tenant advocate','Housing specialist','Program lead','Housing director']);
publicOffice('commerceHall','Bureau of Commerce',1,-6,1,-1,'B','COMMERCE','#dfb074','City bonds · register a business for government orders','desk','Public finance','logic',185,['Accounts assistant','Bookkeeper','Auditor','Budget analyst','Finance director']);
publicOffice('benefits','Family Services',2,-6,-1,1,'F','FAMILY SERVICES','#e7a5a3','Benefits · meal support, parenting and family liaison','speaking','Family services','parenting',169,['Program aide','Family liaison','Case assistant','Case coordinator','Family services director']);
publicOffice('publicWorks','Public Works Depot',-6,0,1,1,'W','PUBLIC WORKS','#deb16f','Maintenance · community service, municipal crews and reentry','parcel','Public works','mechanic',182,['Crew aide','Maintenance assistant','Technician','Crew chief','Works manager'],6,20);
publicOffice('communityCare','Public Health Center',-6,3,-1,-1,'+','PUBLIC HEALTH','#77c6b8','Community health · stress counseling and recovery','notes','Public health','social',165,['Outreach aide','Patient navigator','Outreach coordinator','Public educator','Program director'],7,20);
publicOffice('recreation','Westhaven Recreation',-6,5,1,-1,'R','PARKS & REC','#88c4a2','Parks and recreation · fitness classes and volunteers','exercise','Parks & recreation','body',158,['Recreation aide','Class assistant','Coach','Park supervisor','Recreation director'],6,21);
for(const [id,n,i,j] of [['bus17','Founders Row',-1,-6],['bus18','Westhaven',-6,3]]){spot(id,'Bus Stop · '+n,i,j,-12,46.8,'life','b','Transit shelter · government services',true);L[id].outer=true}
function publicTraffic(add,r){
 for(let side of [0,1])for(let j=-4;j<=8;j+=2){
  const ix=side?EDGE:j,iz=side?j:EDGE,d=side?2:1,a=d*PI/2,v=localPoint({x:road(ix),z:road(iz),a},3.25,-r(24,76)),patrol=j===0;
  const c=add(patrol?8:pickSeed(r,[0,1,2,4,5,12,14]),v.x,v.z,a,patrol?'#2a3952':pickSeed(r,paints));Object.assign(c,{ai:true,ix,iz,d,patrol,cruise:r(10,13),s:7})
 }
}
function publicFront(l,w,h,d){
 const bright=l.agency[2],trim='#eddfbe',stone='#b6aea4',hall=l.id==='civicHall';
 box(0,4.98,.32,w*.75,.61,1.35,trim);box(0,5.59,.28,w*.74,.24,1.27,stone);
 for(const s of [-1,1])for(const sign of [1,2]){
  const x=s*w*(sign===1?.145:.315);
  propBounds(x,.436,.75,.79,5);cylinder(x,.14,.43,.247,4.89,trim,8);box(x,.04,.43,.74,.38,.74,stone);box(x,4.69,.43,.72,.305,.72,trim);
  if(sign===1){box(x+s*1.2,3.3,.45,1.28,3.73,.14,bright);box(x+s*1.2,3.52,.54,.64,.515,.041,trim);box(x+s*1.2,5.49,.54,.75,.135,.041,trim)}
 }
 if(hall){cylinder(0,h,-d*.5,5.1,2.01,stone,12);cylinder(0,h+2,-d*.5,4.7,3.9,'#438c8b',12,1.7);cylinder(0,h+5.85,-d*.5,1.24,1.36,trim,10);cylinder(0,h+7.1,-d*.5,.12,2.7,trim,6)}
}
