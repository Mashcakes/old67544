// Use the same mouths and aisles for parking signs, route planning, the
// overhead map, driving limits and parking inspections.
const lotLanes=[];
function lotApproach(l){
 if(l.id==='alumniLot')return; // separate L-shaped entrance on Chapter Row
 tr();for(const side of lotAccess(l)){
  const x=l.x+side*l.parking.half,end=center(l.i)+side*50,dx=abs(end-x),z=l.z;
  if(dx<1)continue;
  lotLanes.push({x:(x+end)/2,z,half:dx/2});
  flat((x+end)/2,.0475,z,dx+.2,7.07,'#555d68');
  for(const k of [-1,1])flat((x+end)/2,.058,z+k*3.41,dx,.113,'#ded6b2');
  if(!accessCuts.some(a=>!a.horizontal&&abs(a.z-z)<.6&&abs(a.x-end)<.6))driveMouth(end,z,false,'Lot entrance',7.1);
  const stop=end-3.5*side;
  for(let n=-2;n<=2;n++)flat(stop,.066,z+1.28*n,1.8,.62,'#e4e5df');
  flat(stop-side*1.52,.069,z+side*1.62,.22,3.25,'#fff2da');
  tr(stop-2.62*side,z-side*1.62,-side*PI/2);
  polygon([pt(-.66,.07,.52),pt(.66,.07,.52),pt(0,.07,-.68)],'#e9bc5e');tr()
 }
}
const publicLane=q=>q&&lotLanes.some(l=>abs(q.z-l.z)<3.6&&abs(q.x-l.x)<l.half);
function parkRim(x,z,movie){
 let i=-1;return ()=>{i++;return i<10?[x+(i-4.5)*8.9,z-43.4]:movie?[x+(i-14)*9.6,z+40.5]:[x-42.5+(i-10)*5.7,z+42.9]}
}
function motorMap(g,s,big,cx,cz,d){
 if(big&&s<.68)return;const near=q=>abs(q.x-cx)<d*.78+52&&abs(q.z-cz)<d*.78+52;
 for(const l of lotLanes)if(near(l)){
  g.fillStyle='#3b4652';g.fillRect(l.x-l.half,l.z-3.52,l.half*2,7.04);
  if(s>1.41){g.fillStyle='#dfbd76';g.fillRect(l.x-.6,l.z-2.8,1.2,5.6)}
 }
 const c=L.quayCourse,l=L.sundown;
 if(near(c)){
  g.save();g.translate(c.x,c.z-20);g.fillStyle='#3b4652';g.fillRect(-4,20,8,27);g.fillRect(0,40,14,8);
  g.beginPath();g.moveTo(-18,20);g.lineTo(18,20);g.arc(18,0,20,PI/2,-PI/2,true);g.lineTo(-18,-20);g.arc(-18,0,20,-PI/2,PI/2,true);g.closePath();g.strokeStyle='#353e50';g.lineWidth=11;g.stroke();g.strokeStyle='#ffe2b1';g.lineWidth=.55;g.setLineDash([3,3]);g.stroke();g.fillStyle='#f7e6c9';g.fillRect(-.84,14.5,1.68,11);g.restore()
 }
 if(near(l)){
  g.save();g.translate(l.x,l.z);g.fillStyle='#87576c';g.fillRect(-14,-24,28,3);g.fillStyle='#d8b788';g.fillRect(26,-23,10,9);
  for(const j of [-1,1])for(let n=0;n<3;n++){g.fillStyle='#52616d';g.fillRect(6.7*j-4,-5+n*3,8,1.1)}g.restore()
 }
}
function motorVisit(l){
 const near=dist(outside(),l)<12;
 let body=l===L.quayCourse?tile('trophy','Closed-course time trial','Manual driving · 198 m per lap',()=>show('stint')):l===L.backlot?`<p>Day shoot · One paid take per day. ${G.cool['credit_'+p.id]===G.day?'Paid today.':'Pay depends on your stage skills.'}</p>`:`<p>Last Train to Palmera · Choose the ending. Park in a legal bay or walk to the lawn. Final admission at 22:45.</p>`;
 if(!serviceOpen(l))body+=waitForOpening(l);
 if(!near||car())body+=tile('car',lotName(L[l.lotId])+' parking',availableSpaces(L[l.lotId]),()=>openMap(l.lotId));
 return body
}
// A small closed road course. The player drives their own car. No fast
// travel, vehicle swap, automated lap, or on-street exemption is involved.
let motorRun=null;
const trialMeters=72+TAU*20;
function trialPoint(t,side=0){
 const l=L.quayCourse;let u=mod(t+18,trialMeters),s=1;
 if(u>trialMeters/2){s=-1;u-=trialMeters/2}
 const a=Math.max(0,u-36)/20;
 return {x:l.x+s*(u<36?u-18:18+sin(a)*(20+side)),z:l.z-20+s*cos(a)*(20+side),a:PI*.5-a+(s<0?PI:0)}
}
function trialError(c){const l=L.quayCourse;return abs(Math.hypot(Math.max(0,abs(c.x-l.x)-18),c.z-l.z+20)-20)}
const onMotorLane=c=>abs(c.x-L.quayCourse.x)<45&&abs(c.z-L.quayCourse.z+20)<27&&trialError(c)<5.62;
function quayGround(x,z){
 tr();flat(x,.031,z+20,8,25,'#545765');flat(x+6.62,.032,z+32,13.32,8,'#545765');
 for(let i=0;i<120;i++){
  const v=(n,k,y)=>{const q=trialPoint(trialMeters*(i+n)/120,k);return pt(q.x,y,q.z)};
  const strip=(a,b,y,color)=>quad(v(0,a,y),v(1,a,y),v(1,b,y),v(0,b,y),color);
  strip(-5.66,5.66,.041,'#444957');if(!(i%3))strip(-.05,.05,.049,'#e3d193');
  for(const s of [-1,1])strip(s*5.1,s*5.65,.052,(i>>1)%2?'#edcbb3':'#c35240')
 }
 for(let i=0;i<3;i++)for(let j=-7;j<=7;j++)flat(x+.66*i-.66,.062,z+8+j*.66,.66,.66,(i+j)%2?'#fff5e1':'#242939');
 tr(x,z-12);box(0,.09,0,21,.68,2.1,'#283b57');box(0,.77,0,20,2.55,1.78,'#142039');propBounds(0,0,21,2.1,3.34);
 for(const a of [0,PI]){tr(x,z-12,a);facadeType(0,2.94,.941,'NORTH QUAY',14,1.12,'#f2e5c9',.74);facadeType(0,1.58,.942,'MOTOR PARK',9,.55,'#6eecd0',.8)}
 for(let i=0;i<14;i++)for(const side of [-1,1]){const q=trialPoint(trialMeters*i/14,side*5.96);tr(q.x,q.z);box(0,.018,0,.6,.09,.6,'#272836');cylinder(0,.105,0,.247,.64,'#ff7635',7,.04);cylinder(0,.397,0,.158,.132,'#fff2dd',7,.117)}
 tr();streetBench(x-16,z+23,3.4,.83);streetBench(x-22,z+23,3.4,.83)
}
const trialGate=r=>trialPoint(r.dir*r.next*trialMeters/14);
function trialGoal(){const r=motorRun;return {...trialGate(r),n:'North Quay · Lap '+Math.ceil(r.next/14)+' / '+r.count,label:'Gate '+(mod(r.next-1,14)+1)+' / 14 · '+(r.age+r.penalty).toFixed(1)+' s',col:'#6ce6d0'}}
function trialHint(){return motorRun.off?'Outside the line · rejoin the course':'Follow the green gates · '+speedText(48)+' limit'+(motorRun.penalty?' · +'+motorRun.penalty+'s':'')}
function trialReason(){
 const c=car();return !c||!c.own||lightRide(c)?'Bring your own car or motorcycle.':dist(c,L.quayCourse)>7?'Stop at the checkered stripe.':abs(c.s)>.4?'Stop before starting.':!serviceOpen(L.quayCourse)?'Open 07:00–21:00.':G.weather==='Rain'?'Course closed in rain.':!qualified(driverClass(c))?'A valid license is required.':G.task||G.accident||roadTrip()||!canTravel()||deciding()||!atWheel()||lessonFor(c)||!beltOn(c)||driving?.off?'Finish other activities, start the motor and secure your belt or helmet.':c.hp<30||c.fuel<4?'Service or refuel your vehicle.':''
}
V.stint=o=>{
 const l=L.quayCourse,n=o.count||1,why=trialReason(),best=G.cool['quay'+n+'_'+p.id];
 const body=`<div class="bureau-head" style="--civic:#77decb"><small>NORTH QUAY / 07:00–21:00</small><strong>Time trial</strong><p>Follow 14 gates in order, starting in the direction you face. Leaving the tarmac adds two seconds.</p></div><div class="actions">${[1,3].map(v=>btn(v+(v===1?' lap':' laps'),()=>{o.count=v;redraw()},'grow '+(n===v?'selected':''))).join('')}</div><div class="stats">${stat('Distance',Math.round(trialMeters*n)+' m')}${stat('Limit',speedText(48))}${stat('Best',best?best.toFixed(1)+'s':'—')}</div><p>${esc(why||'Manual driving only. Stay inside the cones and slow down for the bends.')}</p>`;
 return panel(l.n,clock(G.h)+' · Free practice',body,btn('Back',back)+btn('Map',()=>openMap(l.id))+btn('Start trial',()=>{
  if(trialReason()||motorRun)return;const c=car();motorRun={car:c,age:0,count:n,next:1,dir:sin(c.a)<0?-1:1,penalty:0,off:false};cruiseOff();closeAll();hudTimer=0
 },'primary grow',!!why),'narrow','trophy')
};
function trialTick(dt){
 const r=motorRun,c=car();if(c!==r.car||!atWheel()||!serviceOpen(L.quayCourse)||G.weather==='Rain'||trialError(c)>13||G.heat||G.accident||G.task||playerStop()||c.hp<=0||c.fuel<=0||!beltOn(c))return endTrial(false);
 r.age+=dt;const off=trialError(c)>5.63;
 if(off&&!r.off){r.penalty+=2;toast('Off course · +2s')}r.off=off;
 if(!off&&dist(c,trialGate(r))<5.64){Sound.play('move');if(++r.next>14*r.count)return endTrial(true);hudTimer=0}
}
function endTrial(done){
 const r=motorRun;motorRun=null;hudTimer=0;if(!r||!done)return toast('Time trial ended.');
 const score=r.age+r.penalty,key='quay'+r.count+'_'+p.id,newBest=!G.cool[key]||score<G.cool[key];if(newBest)G.cool[key]=score;
 skill('drive',.18*r.count);changeNeed({fun:15,energy:-3*r.count});banner(newBest?'Personal best':'Finish line',score.toFixed(1)+' s · '+r.count+' lap'+(r.count===1?'':'s')+' · '+CAR[r.car.type].n,3200);saveTimer=38
}
// Original open-air short. The projection on the actual screen and the
// live interaction use the same progress, including the audience's ending.
function driveInGround(x,z){
 tr(x,z);flat(0,.023,-12,48,36,'#56785a');flat(0,.035,3,6,8,'#c5af8b');
 for(const k of [-1,1]){box(k*10,0,-28,.66,17,.66,'#353a47');propBounds(k*10,-28,.66,.66,17);box(k*12.9,2.45,-28,.24,14.65,.95,'#ffc085',.8)}
 box(0,2.51,-28,25.7,14.41,.88,'#1e2736');propBounds(0,-28,26.3,1.02,16.92);box(0,3.54,-27.51,24.2,12.64,.11,'#38304c');
 box(0,16.75,-28,16.7,2.76,.76,'#5a263e');facadeType(0,19.02,-27.58,'SUNDOWN',12.1,1.77,'#ffde85',1);
 for(let i=-8;i<=8;i++)box(i,16.56,-27.44,.19,.19,.13,i%2?'#ff8185':'#ffe7a4',1);
 tr();for(const k of [-1,1])for(let n=0;n<3;n++)streetBench(x+k*6.7,z-10+3*n,8,.94);
 tr(x+31,z-23);flat(0,.043,0,16,19.3,'#bd9273');box(0,.04,-5,13.2,6.44,.5,'#344061');propBounds(0,-5,13.2,.5,6.48);
 for(let i=-5;i<=5;i++){const h=2.6+1.51*cos(i*2);box(i,.04,-4.65,.96,h,.28,'#25304c');for(let t=.63;t<h;t+=.91)box(i,t,-4.49,.39,.28,.08,'#f1b568',.8)}
 facadeType(0,6,-4.69,'FOUNDERS FILM',10.52,.84,'#fff6d5',1);
 for(const side of [-1,1]){const x=side*5.6;box(x,.04,3,.14,4.19,.14,'#302f41');box(x,3.87,3,1.25,.97,.5,'#2e3135');box(x,4,2.73,1.05,.68,.047,'#ffedc2',1);propBounds(x,3,.22,.22,4.84)}
 for(let i=-1;i<=1;i++)link([i*.75,.04,5.7+(i?.25:-.44)],[0,1.56,5.7],.046,'#303345');box(0,1.5,5.7,.6,.51,.96,'#232330');propBounds(0,5.7,.84,.94,2.06);tr()
}
function movieSeat(c){return !!c&&atWheel()&&!p.lot&&!G.heat&&!G.accident&&!roadTrip()&&!playerStop()&&!parkAssist&&!G.task?.time&&abs(c.s)<.25&&lotAround(c)===L.screenLot&&!!checkCurb(c).bay&&!checkCurb(c).reason}
function movieTick(c,dt,fw,lr){
 if(!movieSeat(c)||abs(fw)+abs(lr)>.13||p.q[0].live.movieCar!==c.id){p.q.shift();hudTimer=0;return false}
 c.s=0;c.braking=true;cruiseOff();queueTick(dt);return true
}
function prepareParkVisit(l,v){
 if(l===L.sundown)Object.assign(v,{movie:true,movieCar:car()?.id,seconds:32,parts:['Opening titles','Last Train to Palmera','Closing credits']});
 else if(l===L.backlot)Object.assign(v,{take:true,motions:['notes','speaking','wave'],seconds:14,speaker:'Director',parts:['Find your mark','First take','Review the scene']});
 else Object.assign(v,{motions:['notes','speaking','notes'],speaker:'Course coach'})
}
function creditRole(){
 const id='credit_'+p.id;if(G.cool[id]===G.day)return;G.cool[id]=G.day;
 const fee=pay(36+8*skillTier(p,'art')+6*skillTier(p,'social'),'Screen test');skill('art',.32);msg('Founders Film','Your take is in tonight’s credits at Sundown. Session fee: '+money(fee)+'.')
}
function parkLens(){
 const q=p?.q[0],v=q?.live;if(!q?.elapsed||camMode!==0||!opt.autocam||camHold>.15||!v)return false;
 const u=q.elapsed/q.total;
 if(v.movie){const l=L.sundown;camera({x:l.x,z:l.z-23,y:8.7},.035*cos(u*PI),-.07,Math.max(23.3,25.6*H/W),1.67);return true}
 if(v.take){camera({x:p.x,y:1.15,z:p.z},p.a+PI+.13*cos(u*PI),.11,Math.max(3.8,2.95*H/W),1.83);return true}
 return false
}
function motorActivity(){
 if(motorRun){const b=trialGate(motorRun);tr(b.x,b.z,b.a);for(const side of [-1,1]){box(side*5,.06,0,.12,3.34,.15,'#7ff7d5',1);flat(side*2.5,.102,0,5,.29,'#81ffc6',.86)}tr()}
 if(dist(p,L.sundown)>127)return;
 const l=L.sundown,q=p.q[0],v=q?.live,credit=G.cool['credit_'+p.id]===G.day;
 if(serviceOpen(L.backlot)){
  const a=L.backlot;humanoid(parkEnsemble()[7],a.x+1.4,a.z+3.7,-.23,worldTime,0,.044,1,v?.take?'wave':'notes')
 }
 tr(l.x,0+l.z-22.37);
 const open=serviceOpen(l)||v?.movie;
 if(!open){facadeType(0,11.72,.11,'LAST TRAIN',18,2.47,'#ffda93',.84);facadeType(0,8,.11,'TONIGHT  18:00',12,1.14,'#f5e9e0',.88);tr();return}
 const t=v?.movie?q.elapsed/q.total:mod(worldTime/34,1),coast=t>.41&&(v?.movie?v.answer===1:G.day%2===0),late=t>.46;
 const panel=(x,y,z,w,h,c)=>box(x,y,z,w,h,.06,c,.96);
 panel(0,3.67,.032,23.96,12.27,late?'#262651':'#cd6669');
 oval(5.3-10*t,late?13.04:11.65,.134,1.66,1.66,.08,late?'#fff6c9':'#ffce88',24,.93);
 if(late)for(let i=0;i<37;i++)panel(10.8*sin(i*31.3),12+3.2*cos(i*17.3),.18,.064,.064,'#fff7e6');
 if(coast){panel(0,6,.195,23.95,3.96,'#226893');for(let i=0;i<14;i++)panel(sin(t*12+i*9)*9,6.37+i*.25,.24,2.6,.077,'#75bcd4')}
 else for(let i=0;i<12;i++){const h=2.48+2.28*cos(i*9.67)+.46*sin(i),x=-10.66+1.94*i;panel(x,6.16,.205,1.97,h,'#33345c');for(let j=.51;j<h-.39;j+=.78)panel(x,6.11+j,.271,1,.28,'#d69d71')}
 panel(0,3.68,.302,23.97,3,'#17283f');panel(0,6.42,.37,23.8,.19,'#edaf69');
 for(let i=0;i<(coast?1:3);i++){
  const x=mod(42*t-i*5.76+9,18.2)-9;panel(x,6.83,.445,5.35,coast?1.13:2.6,coast?'#ee6250':'#f8bf75');
  panel(x,coast?7.84:8.81,.493,coast?3.1:5.41,.68,'#ed7858');
  for(let k=-2;k<=2;k++)if(!coast||abs(k)<2)panel(x+k,coast?7.86:7.76,.57,.82,coast?.56:1.02,'#2c4260');
  for(const k of [-1,1])oval(x+k*1.6,6.82,.542,.44,.44,.14,'#212232',10,.78)
 }
 facadeType(0,5.91,.644,t<.31?'LAST TRAIN TO PALMERA':t<.78?coast?'THE COAST ROAD':'CITY LIGHTS':credit?'FEATURING  '+p.f.name.toUpperCase():'A FOUNDERS FILM',21.6,.94,'#ffeabc',1);tr()
}