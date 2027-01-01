// A visit is not a right to enter a car or a home. The player verifies a
// public, unattended asset. The contracted carrier handles the actual lift.
const agent733=()=>p.job?.id==='foundry';
const fieldLink733=(ad=false)=>agent733()||ad?tile('car','Foundry Recovery',agent733()?assigned733()?'Continue field visit':'Orders & field visits':'Asset recovery · hiring & licensed field work',()=>show('field733')):'';
const label733=q=>'FR-'+String(q.id).padStart(4,'0');
function clearRun733(b){
 if(b.run&&G.pin?.n===label733(b.run))G.pin=null;
 delete b.run;saveTimer=39;hudTimer=0
}
function assigned733(){
 const b=trust732(),t=b.run;if(!t)return;
 const q=b.cars.find(v=>v.local&&v.id===t.id),a=G.people[t.who];
 if(t.day!==G.day||G.h>=18||!q||!order732(q)||!a||a.job?.id!=='foundry'||asset732(q)?.own){clearRun733(b);return}
 return q
}
const openField733=()=>serviceOpen(L.foundry)&&G.h>=8&&G.h<17.7;
function ready733(){
 if(!agent733())return 'Apply for the Asset recovery career at Foundry Exchange.';
 if(p.f.age<18||!qualified('D')||!residentCard().card)return 'Current Class D license and ID required.';
 if(!openField733())return 'Field desk open 8 AM – 6 PM. Allow 18 minutes for the final visit.';
 if(!phone361()&&p.lot!=='foundry')return 'Charge your phone or visit the Foundry desk.';
 if(p.armed||G.heat||G.surrender||p.down||inFacility()||base349()||exchange||G.task||G.rideJob||p.q.length)return 'Finish your current activity. Work unarmed and dressed.';
 return ''
}
function pin733(q){
 const c=asset732(q);if(!c||assigned733()!==q||c.removed||c.bay710||c.stolen||!phone361())return;
 G.pin={...coords(c),id:'',n:label733(q)};saveTimer=39;hudTimer=0;closeAll();toast('Field visit pinned · reopen My vehicles at the site.')
}
const tickets733=()=>trust732().cars.filter(q=>q.local&&order732(q)&&clearSite732(asset732(q),true));
function reserve733(q){
 const b=trust732();if(ready733()||assigned733()||!tickets733().includes(q))return redraw(true);
 const c=asset732(q);b.run={id:c.id,who:p.id,day:G.day,checked:false,plate:plate62(c)};
 line421(p.id,'Foundry Recovery',label733(q)+' · '+vehicleTag(c)+'. Return by 6 PM. On foot at the site, open My vehicles → Foundry Recovery. No forced entry, no confrontation.');
 saveTimer=39;redraw()
}
function site733(q,active=false){
 const c=asset732(q),t=trust732().run;
 if(!c||assigned733()!==q||t?.who!==p.id||t.plate!==plate62(c)||c.own)return 'No valid field order.';
 if(!active&&ready733())return ready733();
 if(p.lot||p.ride||dist(p,c)>6.1)return 'Stand within '+fmtRoad(6.1)+' of the vehicle on foot.';
 if(!qualified('D')||p.armed||p.down||G.heat||!phone361()||G.h>=18||!clearSite732(c,true))return 'Not clear for pickup. Withdraw and check with dispatch.';
 return ''
}
function visit733(q,load){
 const b=trust732(),t=b.run,c=asset732(q),reason=site733(q);
 if(reason||!!t?.checked!==load)return toast(reason||'Verify the vehicle first.');
 const title=load?'Carrier handoff':'Field verification';p.a=angle(p,c);
 const data={outdoors:true,category:'solo',title,parts:load?['Confirm no new hold','Wait for carrier','Sign property receipt']:['Confirm the order','Compare plate and vehicle','Check for occupants'],motions:['notes','peerCall','notes'],seconds:load?7:4.2};
 livedStep('notes',title,load?.2:.07,0,null,data,()=>{
  if(t!==b.run||site733(q,true))return toast('Order changed. No pickup.');
  if(!load){t.checked=true;saveTimer=39;return show('field733')}
  if(!recover732(q,true))return toast('Dispatch paused this order.');
  clearRun733(b);const amount=pay(112,'Foundry · verified recovery');skill('drive',.17);b.finished++;
  line421(p.id,'Foundry Recovery',label733(q)+' · '+vehicleTag(c)+' received. Field pay '+money(amount)+'. The borrower can now request release.');
  banner('Handoff recorded',label733(q)+' · +'+money(amount));saveTimer=39
 })
}
V.field733=()=>{
 const b=trust732(),run=assigned733(),t=b.run,agent=agent733(),reason=ready733(),orders=agent?tickets733():[];
 let body=`<div class="field733"><span>${ic('car',26)}</span><div><b>FOUNDRY</b><small>RECOVERY SERVICES</small></div>${tag(openField733()?'Open':'Closed',openField733()?'good':'')}</div>`;
 if(!agent){
  body+='<p>Handle payment disputes and release paperwork on a four-hour shift. Licensed employees can also accept paid field visits between shifts. The carrier moves only unattended vehicles in public.</p>'+place350('foundry')+vacancyTile('foundry')
 }else{
  body+=`<p>${esc(careers.foundry[5][p.job.level])} · ${b.finished} handoffs · $112 per completed visit. Field visits are extra work, not a substitute for your shift.</p>`;
  if(reason)body+=`<div class="note">${esc(reason)}</div>`;
  if(run&&t.who===p.id){
   const c=asset732(run),why=site733(run),clear=clearSite732(c,true)&&!c.stolen;
   body+=`<section class="loan732"><header><b>${label733(run)}</b>${tag(t.checked?'Verified':'Assigned','good')}</header>${rideArt(c.type,c.col)}${timeFact('Vehicle',CAR[c.type].n)}${timeFact('Plate',esc(t.plate))}${timeFact('Borrower',esc(recordOf(run.local)?.name||driverOf(c).name))}${timeFact('Due back','6:00 PM')}<p>${why?esc(why):t.checked?'No current hold. Dispatch checks again before the lift.':'Confirm the matching vehicle and current authorization.'}</p><div class="actions">${btn('Pin site',()=>pin733(run),'small',!clear||!phone361(),'pin')}${btn(t.checked?'Request carrier':'Verify vehicle',()=>visit733(run,!!t.checked),'primary small',!!why,'file')}${btn('Withdraw',()=>{clearRun733(b);redraw()},'small')}</div></section>`
  }else if(run)body+='<p>Another household member is covering a field visit.</p>';
  else{
   body+='<h3>Open orders · '+orders.length+'</h3><div class="stack">'+(orders.map(q=>{
    const c=asset732(q);return tile('car',label733(q)+' · '+esc(CAR[c.type].n),district(c.x,c.z)+' · '+fmtRoad(dist(outside(),c)),()=>reserve733(q),tag('Accept','good'),!!reason)
   }).join('')||'<p>No unattended vehicles with a current recovery order. Check back after the next billing day.</p>')+'</div>'
  }
  body+='<p>Do not enter a locked space or confront anyone. Withdraw if disputed. A payment or lender hold cancels authorization.</p>'
 }
 return panel('Field desk','Foundry Exchange · '+short227(G.day),body,btn('Back',back,'grow')+btn('Find office',()=>openMap('foundry'),'grow',false,'pin'),'narrow','job')
};
function fieldDebug733(quick){
 const b=trust732(),local=b.cars.filter(q=>q.local),orders=tickets733(),q=local.find(q=>!q.held&&!q.missed&&clearSite732(asset732(q),true));
 return group371('Foundry Recovery',local.length+' local motor accounts · '+orders.length+' available orders · '+b.homes.length+' financed homes · '+b.moves+' relocations',action371(btn('Field desk',()=>show('field733'),'small',false,'job'),quick('Test local arrears',()=>{q.missed=Math.min(q.owed,q.payment);q.since=G.day-21;q.notice=4;delete q.review},'clock',!q),btn('Job opening',()=>publicApplication('foundry'),'small',agent733(),'file')))
}
