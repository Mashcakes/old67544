const status372=e=>now()<e.arrive?'Crew en route':'Crew on site';
function serviceHere164(y){const g=G.grid114;return !!(G.flags.rent&&g.mode===(y.water?2:1)&&g.start<=now()&&now()<g.end&&yardsOf372(homeLot()).includes(y))}
function zoneNote164(y){const e=ticket372(y);return (e?status372(e):serviceHere164(y)?crewStatus164():demand164(y)+'% demand')+' · '+y.roofs+' addresses'}
const byGate372=y=>!p.lot&&!p.ride&&!p.down&&!p.ward&&!p.dead&&!G.surrender&&!inFacility()&&dist(p,L[y.id])<4.5;
function gateJob372(y,hit){
 if(!byGate372(y)||p.q.length||G.heat||G.accident||p.armed)return toast('Stand at the gate on foot and finish your current activity.');
 const owner=p;
 const run=()=>{
  if(p!==owner||!byGate372(y)||p.q.length||hit&&ticket372(y))return;
  p.a=angle(p,y);
  const h=hit?.05:.03333;
  guardTime(h,()=>livedStep('notes',hit?'Vandalism':'Yard intercom',h,0,null,{category:'solo',outdoors:true,seconds:hit?4:3,parts:hit?['At the fence','Damaging property','Alarm']:['Ring the bell','Connecting','Gate office'],motions:hit?['packUp','packUp','notes']:['notes','talk','talk']},()=>{
   if(owner!==p||!byGate372(y))return;
   if(hit)return break372(y);
   show('place',{id:y.id,answer372:true})
  }))
 };
 if(!hit)return run();
 confirmBox('Damage city property?','This could interrupt service for homes and shops. The yard alarm notifies dispatch. Witnesses can identify you and the city may file charges.',()=>{back();run()},'Damage enclosure')
}
function station164(l){
 const y=l.grid164,e=ticket372(y),crew=e?e.arrive<=now():serviceHere164(y),near=byGate372(y),tagNo=(y.water?'WS':'PS')+'–'+String(worksPlots114.indexOf(y)+1).padStart(2,'0');
 const title=e?'Damaged enclosure':crew?'Maintenance in progress':'Restricted access';
 const note=e?'An amber light flashes above a damaged cabinet. Keep back.':crew?'A utility crew is working behind the fence.':y.water?'The pump house is fenced. A call box is mounted beside the locked service gate.':'Transformers hum behind a steel fence. The pedestrian gate is locked.';
 let body=`<header class="gate372 ${y.water?'water372':''}"><div><small>PALM CURRENT &nbsp; / &nbsp; ${tagNo}</small><strong>${near?title:'Service yard'}</strong></div>${ic(y.water?'water':'bolt',39)}</header><p>${near?note:'Public access ends at the gate. Visit on foot to use the intercom.'}</p>`;
 if(near){
  if(current()?.arg?.answer372){const reply=e?'The alarm came through. We’re working on it. Please leave the service lane clear.':crew?'The crew is here for scheduled work. Please stay outside the fence.':'This is the gate office. We can’t take payments here. For meter readings or a service request, open Palm Current under Contacts.';
   body+=`<div class="box line372"><small>Gate office · ${tagNo}</small><p>“${reply}”</p></div>`}
  body+='<div class="stack">'+tile('phone','Use call box','Talk to the gate office · 2 min',()=>gateJob372(y,false))+(e?'':tile('tool','Damage enclosure','Vandalism · Yard alarm · 3 min',()=>gateJob372(y,true),tag('Crime','red')))+'</div>'
 }
 return panel(l.n,esc(district(l.x,l.z))+' · Public works',body,btn('Back',back,'grow')+(near?'':btn('Set GPS',()=>pinLocation(l),'primary',!phone361(),'pin')),'narrow',y.water?'water':'tool')
}
