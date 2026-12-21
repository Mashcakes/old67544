// Reuse the North Quay Park & Ride. The two new buildings are drawn after
// buildFrontier, so the door IDs and original parcel prices remain stable.
publicOffice('drivingSchool','North Quay Driving School',0,-7,-1,1,'D','DRIVING SCHOOL','#f9b864','Driving lessons · learner theory, DMV tests and endorsements','study','Driver education','drive',189,['Range assistant','Coach','Instructor','Examiner','School director'],7,19);
publicOffice('socialOffice','Social Security Office',0,-7,-1,-1,'S','SOCIAL SECURITY','#87c6f2','Social Security card · SS ID, employment and dependent records','notes','Social insurance','logic',181,['Intake assistant','Records clerk','Claims specialist','Team supervisor','District manager'],8,18);
Object.assign(officePlans,{drivingSchool:'counter@4,2 desk@0,0 desk@8,0 shelf@3,0 plant@10,0 sofa@1,5 sofa@7,5 phone@10,6',socialOffice:'counter@4,2 desk@0,0 desk@9,0 shelf@3,0 shelf@7,0 plant@0,3 plant@10,3 sofa@1,5 sofa@7,5 phone@10,6'});
for(const id of ['motorOffice','civicHall'])officePlans[id]=officePlans[id].replaceAll('bench@','sofa@');
Object.assign(L.drivingSchool,{x:center(0)-32,z:center(-7)-17});Object.assign(L.socialOffice,{x:center(0)-27,z:center(-7)+17});
const aprons=[],accessCuts=[];
function appendPublicDoors(){
 const r=rng(91742),x=center(0),z=center(-7);tr();
 building(x-32,z-29,21,20,7.3,'S',r,1,L.drivingSchool);building(x-27,z+30,29,22,9.6,'S',r,-1,L.socialOffice);
 for(const l of [L.drivingSchool,L.socialOffice]){tr(l.x,l.z,l.v<0?PI:0);flat(0,.051,2.54,5.1,7,'#d7cfb8');for(let i=-2;i<3;i++)flat(i,.057,2.87,.52,4.8,'#fff3d5')}
 tr();chunks.push({x,z,m:finishMesh()})
}
function academyGround(x,z){
 tr(x,z);flat(0,.013,0,93.5,93.5,'#bab3a3');flat(0,.037,0,101,24,'#505967');flat(12,.045,-29,61,32,'#424e61');
 for(const k of [-1,1]){
  flat(6,.063,-36+k*5.2,48,.19,'#e5dcae');flat(32+k*5.1,.063,-25,.19,21,'#e5dcae');
  for(let j=0;j<8;j++){const xx=-14+j*5.28,zz=-36+k*5.6;if(k>0&&j>6)continue;box(xx,.07,zz,.56,.071,.56,'#2e3441');cylinder(xx,.14,zz,.194,.66,'#f6733f',7,.047);cylinder(xx,.42,zz,.138,.15,'#fff6da',7,.094)}
 }
 for(let i=-14;i<17;i+=4)flat(i,.069,-36,2.41,.135,'#eed392');
 flat(21.72,.067,-36,.46,9.21,'#ffecda');flat(32,.069,-20,7.3,8.6,'#3b78a0');
 for(const i of [-1,1]){flat(32+i*3.42,.076,-20,.22,8.6,'#f5eee0');flat(32,.078,-20+i*4.11,7,.18,'#f5eee0')}
 tr(x+21.72,z-30.23,-PI/2);box(0,0,0,.12,2.43,.12,'#909eac');box(0,1.83,0,1.39,1.1,.12,'#c43b37');facadeType(0,2.4,.071,'STOP',1.09,.34,'#fff1e0',1);
 // A restored interurban car on permanent display south of the platform.
 tr(x+26,z+26);flat(0,.047,0,29,27,'#ccaf89');box(0,.048,0,18,.35,6.1,'#877468');
 for(let i=-8;i<=8;i++)box(i,.391,0,.32,.12,4,'#674232');
 for(const s of [-1,1]){box(0,.5,s*1.21,17.9,.14,.14,'#939ba2');for(let i of [-5.8,-4.1,4.1,5.8])oval(i,1,s*1.21,.61,.61,.084,'#353a42',9)}
 box(0,1,0,15.21,1.42,3.38,'#9b4433');box(0,2.4,0,15.2,2.23,3.39,'#eed8a7');
 for(const s of [-1,1]){for(let i=-5;i<=5;i++)box(i*1.12,2.64,s*1.708,.93,1.31,.08,'#415a6b');box(0,2.26,s*1.75,15.36,.119,.08,'#e0a543');box(7.61*s,2.61,0,.08,1.3,2.73,'#496878');oval(7.7*s,1.8,0,.09,.28,.28,'#ffe082',7)}
 box(0,4.58,0,15.87,.37,3.84,'#334954');box(0,4.9,0,11,.43,2.3,'#395766');facadeType(0,1.71,1.73,'PALMERA  •  36',8.7,.46,'#ffe5a4',.74);propBounds(0,0,18,6.13,5.3);
 for(const s of [-1,1]){tr(x+26+s*9.7,z+32);box(0,.039,0,.1,2.74,.12,'#313847');box(0,1.81,0,3.8,1.3,.11,'#23465a');facadeType(0,2.41,.07,'MUSEUM',3.21,.45,'#eff8ef',.69)}
 tr();streetBench(x+22,z+38,3.1,.78);streetBench(x+30,z+38,3.1,.78)
}
function blockAdditions(i,j,x,z){
 if(i===-2&&j===4){
  tr(x+26,z-22);flat(0,.036,0,22,15,'#c1ae99');propBounds(0,0,21,.61,5);box(0,.051,0,21,5,.61,'#203454');
  const colors=['#ee9771','#d25146','#edc772','#3f9999','#4e68a7','#9f7091'];
  for(let j=-9;j<=9;j++){const ht=1.36+1.07*sin(j*.65)+.67*cos(j*3);box(j,.077,.353,.97,ht+.52,.08,colors[mod(j,6)]);box(j,4.24+.39*sin(j*.57),.355,1,.14,.09,colors[mod(j,6)])}
  oval(-4.28,3.39,.462,.94,.94,.075,'#ffdd78',13);facadeType(4.1,3.61,.526,'JUNCTION',7.43,.83,'#ffe9e0',.84);
  for(let i=0;i<6;i++)cylinder(-7+.54*i,.06,1.75,.19,.38,colors[i],8)
 }
 if(i===-7&&j===6){
  tr(x+26,z+28);flat(0,.036,0,21,15,'#caac8d');for(const s of [-1,1]){box(s*5,.08,0,.2,3.5,.2,'#664327');box(s*5,.08,-3.4,.2,3.5,.2,'#664327')}
  for(let i=-5;i<=5;i++)box(i,3.36,-1.6,1.01,.34,5.1,i%2?'#ba4740':'#ffdda4');
  propBounds(0,-1.6,11,4.5,3.68);box(0,.06,0,9,.98,1.31,'#81593c');facadeType(0,2.98,.15,'FRESH CIDER',7.2,.57,'#fff5ca',.79);
  for(let k=-3;k<=3;k++){box(k*1.23,1.04,0,1.14,.38,1.04,'#c09863');for(let r=-1;r<2;r++)oval(k*1.23+r*.27,1.51,.21,.142,.142,.14,k%2?'#c84232':'#9bbb55',6)}
 }
 tr();
 for(const l of publicLots.filter(l=>l.i===i&&l.j===j)){
  if(i===0&&j===-7){for(const s of [-1,1])driveMouth(x+s*50.05,z,false,'Lot entrance',8);continue}
  if(!['junctionPark','courtPark','yardsPark'].includes(l.id))continue;
  const side=Math.sign(l.x-x),a=l.x+side*(l.parking.half-.12),b=x+side*50;
  flat((a+b)/2,.047,l.z,abs(b-a),7.2,'#565b64');driveMouth(b,l.z,false,'Lot entrance',7);
  for(const sx of [-1,1]){const dx=l.x+sx*7.44;box(dx,.11,l.z-10.55,.2,3.3,.2,'#456079');propBounds(dx,l.z-10.55,.2,.2,3.3)}
  box(l.x,3.38,l.z-7,19.1,.25,7.6,'#39566c');for(let m=-4;m<=4;m++)box(l.x+m*2.03,3.64,l.z-7,1.91,.06,7.14,'#243954')
 }
 tr()
}
function driveMouth(x,z,horizontal,why,width){
 accessCuts.push({x,z,horizontal,why,width});tr();
 flat(x,.061,z,horizontal?width:1.5,horizontal?1.5:width,'#9d978d');
 for(const s of [-1,1])flat(x+(horizontal?s*width/2:0),.073,z+(horizontal?0:s*width/2),horizontal?.42:1.45,horizontal?1.45:.42,'#f3c360')
}
function addDriveway(l,kind){
 if(!l||kind!=='R'||!['home','residence','loft'].includes(l.template))return;
 const b=l.bounds,side=Math.sign(l.entry.z-b.z),front=b.z+side*b.d*.5,curb=road(street(l.entry.z))-side*7.3;
 const offset=(b.x<center(l.i)?1:-1)*Math.min(7.12,b.w*.278),z=front+side*5.37,len=abs(front-curb);
 if(len<10||len>24)return;
 const shelter=places.some(stop=>stop.id.startsWith('bus')&&abs(stop.z-curb)<6&&abs(stop.x-b.x-offset)<5.3);
 const x=b.x+(shelter?-offset:offset);
 const bay={x,z,a:side<0?PI:0,len,front,curb,lot:l.id};l.apron=bay;aprons.push(bay);
 tr();flat(x,.049,(front+curb)/2,5.02,len,'#aca69d');
 for(const s of [-1,1])flat(x+s*2.43,.056,(front+curb)/2,.133,len,'#d7d0bb');
 driveMouth(x,curb,true,'Blocked driveway',5.23);
 tr(x,front,side<0?PI:0);box(0,.045,.23,4.87,3.33,.41,'#4c4848');box(0,.045,.48,4.46,3.04,.097,'#898885');
 for(let j=0;j<6;j++)box(0,.32+.46*j,.54,4.37,.048,.026,'#636462');
 for(let j=-2;j<3;j++)box(j*.811,2.44,.56,.71,.315,.056,'#304554');box(0,3.2,.59,4.66,.087,.16,'#ead29a',.56);tr()
}
function bayFor(q){if(!q)return null;return aprons.find(a=>abs(q.x-a.x)<2.72&&abs(q.z-a.z)<4.54)}
function homeBay(q){const b=homeLot()?.apron;return !!b&&q&&abs(b.x-q.x)<2.75&&abs(b.z-q.z)<4.52}
function moveInParking(g){
 const a=g.people.me,c=g.cars[0],b=L[g.property.home].apron,record=g.municipal.people.me;
 if(['drivingSchool','post'].includes(a.job?.id)&&!record.license)record.license=g.day+27;
 if(!b||blockedAt(c,b.x,b.z,b.a+PI,g.cars))return;
 const side=Math.sign(b.curb-b.front),x=b.x+side*2.41,z=b.z+side*1.81;
 if(solid(x,z,.5))return;
 Object.assign(c,{x:b.x,z:b.z,a:b.a+PI});Object.assign(a,{x,z,a:b.a-.5})
}
function drivewayRule(c){
 if(!c||lightRide(c))return null;const model=CAR[c.type];
 for(const d of accessCuts){
  const across=abs(d.horizontal?c.z-d.z:c.x-d.x),along=abs(d.horizontal?c.x-d.x:c.z-d.z);
  if(across<3.52&&along<d.width*.5+.5*(model.l*abs(d.horizontal?sin(c.a):cos(c.a))+model.w*abs(d.horizontal?cos(c.a):sin(c.a))))return {reason:d.why}
 }
 const b=bayFor(c);if(!b)return null;
 if(b.lot!==homeId()&&!ownerKey(L[b.lot]))return {reason:'Private driveway'};
 if(abs(c.x-b.x)+.5*(model.w*abs(cos(c.a))+model.l*abs(sin(c.a)))>2.55)return {reason:'Park inside the driveway'};
 return {}
}
function mapAprons(ctx,s,big,cx,cz,d){
 if(big&&s<1.18)return;
 const close=b=>abs(b.x-cx)<d*.71+50&&abs(b.z-cz)<d*.71+50;
 for(const b of aprons)if(close(b)){
  ctx.fillStyle=b.lot===homeId()?'#82d6b8':'#a7a196';ctx.fillRect(b.x-2.45,Math.min(b.front,b.curb),4.9,b.len);
  if(b.lot===homeId()){ctx.strokeStyle='#fff3d3';ctx.lineWidth=.55;ctx.strokeRect(b.x-2.45,b.z-4,4.9,8)}
 }
 for(const b of accessCuts)if(close(b)){ctx.fillStyle='#ffbe63';const w=b.horizontal?b.width:1,h=b.horizontal?1:b.width;ctx.fillRect(b.x-w/2,b.z-h/2,w,h)}
 const o=rangePoint(0,0);if(!close(o))return;
 ctx.save();ctx.translate(o.x,o.z);ctx.fillStyle='#363f53';ctx.fillRect(-18,-45,61,32);ctx.fillStyle='#608fbb';ctx.fillRect(28,-24,8,8);
 ctx.strokeStyle='#e8c485';ctx.lineWidth=.59;ctx.beginPath();ctx.moveTo(-14,-36);ctx.lineTo(27,-36);ctx.lineTo(32,-32);ctx.lineTo(32,-20);ctx.stroke();
 const t=lessonFor(car());if(t){const [x,z]=roadGates[t.stage];ctx.fillStyle='#9bf9b6';ctx.beginPath();ctx.arc(x,z,3,0,TAU);ctx.fill()}ctx.restore()
}
function garagePrompt(c){
 const b=homeLot().apron;if(!b||G.heat||G.task?.ride||G.rideJob||exchange||p.q.length)return null;
 if(c&&homeBay(c)&&c.own&&abs(c.s)<.4||!c&&dist(p,b)<5.6)return ['e','Home garage',()=>show('homeGarage')];return null
}
function storeFromDrive(c){
 if(!c?.own||inOtherUse(c)||!homeBay(c)||abs(c.s)>.4||c.removed||G.heat||G.rideJob||G.task?.ride)return;
 if(drivewayRule(c)?.reason)return toast('Center your vehicle in the driveway first.');
 if(c===car())leaveCar();if(c===car()||p.ride)return;
 c.stored=c.removed=true;c.s=0;if(c.cargo)c.cargo.air=false;delete parkingBook().parked[c.id];saveTimer=37;redraw(true);toast('Parked inside your home garage.')
}
