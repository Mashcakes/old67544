const offset282=i=>(i-1)*14.66;
const doors282=age=>age>=-9.4&&age< -2.1;
function resume282(x,h,at){
 const r=lines134[h.key];if(!r.rail)return {car282:1,walk282:0};
 const car282=int(x.car282,1,0,2),entry=num(x.entry282,-4.53,-10,-2);
 return {car282,walk282:num(x.walk282,offset282(car282),-14.66,14.66),entry282:entry,boarded282:!at&&!!x.boarded282,target282:at&&r.stops.indexOf(x.target282)>h.index?x.target282:0}
}
function platformTick282(s,dt,age,r){
 const dx=offset282(s.car282)-s.walk282,step=dt*3.32;
 s.walk282+=cl(dx,-step,step);
 if(age>=-1.87&&!s.chime){s.chime=true;Sound.play('doors135')}
 if(age>.12&&!s.motor282){s.motor282=true;Sound.play('rail282')}
 if(age>10.5){s.hops=[next134(r,s.platform,sec134()+2.23)];s.chime=s.motor282=false;hudTimer=0}
}
function arrive282(s,id){
 const old=s.hops[s.i],r=lines134[old.key];
 record135(s,id);
 const next=r.links[old.index+1]?r:lines134[r.reverse?r.id:r.id+'r'];
 const h=next134(next,id,sec134()+2.23);
 if(!h){s.boarded282=false;return stop135(s,id,false)}
 const i=next===r?s.car282:2-s.car282;
 link134().session={owner:p.id,platform:id,hops:[h],i:0,view:0,began:now(),paid:false,fare:0,exit:false,car282:i,walk282:offset282(i)};
 if(ui.length)closeAll();restore135();rate=1;saveTimer=38;
 say135(live134(),'Arrived · '+place134(id)+(ledger134().transfer>now()?' · Transfer covered':''),'bell135');updateHUD()
}
function railStops282(h,end=0){
 const hops=[];
 for(let q=h;q;q=follow134(q)){hops.push(q);if(leg134(q).to===end)break}
 return hops
}
function board282(s){
 const h=s.hops[0],age=sec134()-h.dep,r=lines134[h.key],station=s.platform;
 if(!doors282(age)){
  const next=age>=-2.1?next134(r,station,sec134()+2.23):h;
  const seconds=Math.max(0,next.dep-sec134()-9.12);
  return guardTime(cityMinutes105(seconds)/60,()=>{
   if(live134()!==s||!s.platform||s.hops[0]!==h)return;
   jumpClock135(seconds);if(live134()!==s||G.over)return;
   s.hops=[next];s.chime=s.motor282=false;s.walk282=offset282(s.car282);saveTimer=38;
   say135(s,'Doors open · '+place134(r.stops.at(-1)),'bell135')
  })
 }
 const train=train281(r.id,number281(h));
 if(train.key!==h.key||train.index!==h.index||train.speed>.01||train.door<.75)return say135(s,'Wait for the doors to open.');
 if(abs(offset282(s.car282)-s.walk282)>.3)return say135(s,'Walk to the next door before boarding.');
 if(!pass134()&&G.cash<6)return say135(s,'You need $6 or a pass. Exit to top up.');
 if(!collect135(s))return;
 s.began=now();s.entry282=age;s.boarded282=true;s.hops=railStops282(h,s.target282);
 s.platform=0;s.closing=s.station=s.next=s.exit=false;s.view=0;s.walk282=offset282(s.car282);
 resetKeys();say135(s,(s.fare?'$6 paid':'Fare covered')+' · To '+place134(leg134(s.hops.at(-1)).to));saveTimer=38
}
function platformKey282(s,k){
 if(k==='x')return leave135();
 if(k==='e')return board282(s);
 if(k==='v')return show('stops282');
 if(k==='r'){
  const list=service134(s.platform).filter(r=>r.rail),j=list.findIndex(r=>r.key===s.hops[0].key);
  if(list.length<2)return;
  s.hops=[next134(list[(j+1)%list.length],s.platform,sec134()+2.23)];s.view=0;
  s.chime=s.motor282=false;s.target282=0;s.line='';saveTimer=38
 }
 if(k==='f'||k==='w'||k==='s'){
  s.car282=k==='f'?(s.car282+1)%3:cl(s.car282+(k==='s'?1:-1),0,2);
  s.line='';saveTimer=38
 }
 hudTimer=0
}
V.stops282=()=>{
 const s=live134();if(!s)return V.pause({});
 const h=s.hops[s.i],r=lines134[h.key],list=s.platform?railStops282(h):s.hops.slice(s.i),target=s.platform?s.target282||r.stops.at(-1):leg134(list.at(-1)).to;
 const pick=(id,i)=>{
  if(live134()!==s)return back();
  if(s.platform)s.target282=id;
  else{s.exit=false;s.hops.length=s.i+i+1}
  saveTimer=38;back();say135(s,(s.platform?'Board for ':'Getting off at ')+place134(id))
 };
 const rows=list.map((v,i)=>{
  const to=leg134(v).to,others=patterns134.filter(([id,,,st])=>st.includes(to)&&lines134[v.key].id!==id).map(([key])=>shield135(lines134[key])).join('');
  return `<button aria-label="Get off at ${place134(to)}" aria-pressed="${target===to}" ${action(()=>pick(to,i))}><div><strong>${place134(to)}</strong><span>${others}</span></div><time>${clock134(arrival134(v))}</time>${ic(target===to?'check':'right',16)}</button>`
 }).join('');
 const info=`<div class="unit254 railStops282" style="--route254:${r.color}"><div class="label254">${shield135(r)}<b>${place134(r.stops.at(-1))}</b><small>${trainName281(h)} · Car ${carriage281(h,s.car282)}</small></div><div class="stops254">${rows}</div><p>${s.platform?'Pick where to get off, then board when the doors open. No fare is taken until you board.':'Choose an earlier stop to end this ride. Remaining connections will be dropped.'}</p></div>`;
 return panel('Stops',s.platform?fareTitle135():s.fare?'$6 paid':'Fare covered',info,btn('Back',back,'fill'),'narrow service135','rail280')
};
function hud282(el,s,h,l,r,age){
 const on=s.platform,waiting=age<0||on,where=waiting?l.from:l.to,seconds=waiting?-age:l.seconds-age;
 const open=doors282(age),dest=on?s.target282||r.stops.at(-1):leg134(s.hops.at(-1)).to;
 const progress=age<=0?0:cl(age/l.seconds,0,1),w=on&&abs(offset282(s.car282)-s.walk282)>.3;
 const lead=on?'Platform '+(r.reverse?'2':'1'):waiting?'Departing':'Next stop';
 const header=shield135(r)+`<div><small>${trainName281(h)} · ${lead}</small><strong>${place134(where)}</strong></div><time>${seconds>0?away134(seconds):on?'Left':'Arrived'}<small>${usClock44(G.h)}</small></time>`;
 const car=carriage281(h,s.car282),status=on?w?'Walking to car '+car:open?'Doors open':age>=-2.1?'Last call passed':age>-18?'Arriving':'Due in '+away134(-age-r.dwell):s.exit?'Stop requested':!s.paid?'Pay at boarding':age>0?speedNumber(glide134(l,age).speed*3.6)+' '+speedUnit():'Car '+car;
 const sub=s.until>sec134()&&s.line||'To '+place134(dest)+' · '+status;
 let buttons=on?action135('e',open?(pass134()?'Board':'Board · $6'):'Wait',true)+(service134(s.platform).filter(r=>r.rail).length>1?action135('r','Platform'):'')+action135('f','Car '+car)+action135('v','Stops')+action135('x','Exit'):'';
 if(!on){
  const at=s.boarded282&&s.i&&age<-1.65;
  if(age<-r.dwell-4)buttons+=action135('r','Skip wait');
  if(at||s.i<s.hops.length-1||!s.paid)buttons+=action135('e',!s.paid?'Cancel':at?'Get off':s.exit?'Stay on':'Next stop');
  buttons+=action135('v','Stops')+action135('b','Simulate',true)
 }
 updateConsole135(el,r,header,sub,buttons,progress)
}