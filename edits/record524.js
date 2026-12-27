// The records desk can arrange a voluntary meeting from a real filing.
// A request discloses the location, not a confession or a new charge.
function basis524(){
 const file=file112(),l=G.local;
 if(file?.order)return {id:file.rows.at(-1).id,kind:'District warrant',person:p.id,level:5,carId:0};
 const named=l.bolos.filter(b=>b.person===p.id&&b.until>now()&&identified510(l.log.find(e=>e.id===b.id)));
 if(named.length)return named.find(b=>b.id===l.trail?.id)||named.at(-1);
 return l.bolos.find(b=>b.id===l.trail?.id&&b.cleared!==p.id&&(!b.person||b.person===p.id)&&l.log.some(e=>e.id===b.id&&e.reported))
}
function wait524(){
 if(inFacility()||p.ward||p.down||detained(p))return 'Not available during care or custody.';
 if(abs(car()?.s||0)>.4)return 'Pull over and stop before requesting an officer.';
 if(exchange||G.rideJob||G.accident||playerStop()||live134()||swimming()||p.q.length)return 'Finish the current activity first.';
 if(p.lot&&(inside381(p,p.lot)||!admit522(p.lot)&&p.lot!==homeId()))return 'Meet outside or in a public lobby.';
 return ''
}
function meet524(){
 const b=basis524(),owner=p;if(!b||G.surrender||wait524())return redraw(true);
 const identified=!!b.person;
 const home=p.lot===homeId();
 const place=home?'You’re inviting an officer into your home.':p.lot?'An officer will meet you at '+L[p.lot].n+'.':'An officer will come to your location.';
 confirmBox(b.person?'Arrange surrender?':'Meet an officer?',place+' Wait here with your hands visible. '+(b.person?'You may be taken into custody. The court decides the case.':'An officer will check your identity against the report.'),()=>{
  const next=basis524();if(p!==owner||next?.id!==b.id||identified!==!!next.person||G.surrender||wait524())return back();
  closeAll();
  if(!G.heat||!G.local.trail||G.local.trail.id!==b.id)openSearch(next,{...coords(outside()),lot:p.lot},true);
  hands523();updateSearch();delete G.wait384
 },b.person?'Surrender':'Request officer')
}
function docketCard112(desk=false){
 const f=file112(),b=basis524(),rows=f?.rows||[];
 if(!b&&!f?.exam&&!f?.order)return '';
 const order=!!f?.order,waiting=!!G.surrender;
 const label=order?'Priority warrant':f?.exam?'Pending judicial review':b.person?'Named in a bulletin':'Identification requested';
 const note=order?'An appearance is required. A judge will hear the case after booking.':f?.exam?'The court is reviewing the reports. No ruling has been made.':b.person?'Officers are looking for you. A filed report is not a conviction.':'You can meet an officer for an ID check. This report does not name you.';
 const action=b&&!waiting,reason=action&&desk?wait524():'';
 return `<section class="desk524${order?' order524':''}"><header>${ic(order||f?.exam?'scales':'shield',17)} ${order||f?.exam?'Palmera District Court':'Police services'}</header><strong>${label}</strong><p>${note}</p>
 ${rows.length&&(order||f.exam)?`<details><summary>Referred reports · ${rows.length}</summary>${rows.slice().reverse().map(v=>timeFact(esc(v.kind),dayStamp(v.at))).join('')}</details>`:''}
 ${waiting?'<small>Meeting requested · Stay here</small>':reason?`<small>${reason}</small>`:action?btn(b.person?(desk?'Surrender to authorities':'Arrange surrender'):'Meet an officer',desk?meet524:()=>show('file'),'fill',false,'shield'):''}</section>`
}
