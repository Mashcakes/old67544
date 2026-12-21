function house288(l){
 const role=['Fire & Rescue','body',6,22,184,['Fire recruit','Firefighter','Driver engineer','Lieutenant','Watch captain']];
 Object.assign(l,{n:'Fire Station 4',symbol:'F',kind:'civic',desk:'government',sign67:'FIRE STATION 4',hours:[0,24],col:'#ff735c',desc:'Palmera Fire & Rescue · Downtown company, fire prevention, drills and firefighter jobs',agency:['FIRE & RESCUE','desk','#ff735c',role]});
 careers[l.id]=role
}
function front288(w){
 const steel='#323740',red='#b93233',ivory='#ffebce';
 box(0,4.99,.24,w-.21,.32,.71,steel);box(0,5.31,.21,w,.18,.65,ivory);
 for(const s of [-1,1]){
  const x=w*.292*s;
  box(x,.06,.23,8.38,4.95,.54,steel);box(x,.08,.56,7.91,4.62,.11,red);
  for(let j=1;j<8;j++)box(x,.09+j*.575,.626,7.86,.035,.032,'#791c28');
  for(let j=-2;j<=2;j++){box(x+j*1.48,2.07,.638,1.31,1,.042,'#ff9f7b');box(x+j*1.48,2.12,.673,1.21,.9,.03,'#253b4a');box(x+j*1.48,2.69,.694,1.21,.24,.022,'#527082')}
  for(const d of [-1,1]){box(x+d*4.31,.03,.46,.24,.98,.26,'#ffbf50');box(x+d*4.31,.64,.46,.25,.14,.27,steel)}
  facadeType(x,4.314,.69,s>0?'RESCUE   4':'ENGINE   4',5.98,.63,ivory,.82);box(x,4.759,.63,4.92,.089,.188,'#ffdb9c',.95)
 }
}
const lastCall288=()=>G.fire289?.log.find(v=>v.kind!=='drill');
function brief288(key){
 const report=lastCall288(),vehicle=report?report.kind==='car':key%2;
 return {label:'Engine 4 · Roll call',task:vehicle?'Road rescue':'Building alarm',focus:'crew accountability and clear access'}
}
// Preserve the normal four choices, paid break, handoff and grade on reload.
function watch288(s){
 const b=s.brief,report=lastCall288(),vehicle=b.task==='Road rescue';
 const job=(i,spot,title,pose,detail,a,d,yes,no)=>{
  const flip=b.targets[i];return [spot,title,pose,detail,flip?d:a,flip?a:d,flip?no:yes,flip?yes:no]
 };
 s.tasks=[job(0,'counter',b.label,'notes','A breathing set is tagged for service. Relief is waiting.','Log it and draw a spare','Leave it on the engine','A replacement goes on the rig.','The engineer has to pull it from service.'),
 vehicle?job(1,'desk',b.task,'speaking','A caller reports smoke from a wreck. An injured passenger is out on the shoulder.','Request EMS and protect the scene','Send a tow alone','Mercy has the location.','The crew has to request medical coverage.'):
 job(1,'desk',b.task,'speaking','Residents are outside but a neighbor is missing. The stairs are filling with smoke.','Relay the last known location','Ask a resident to search','The search team has a floor and door.','The captain stops an unsafe re-entry.'),
 job(2,'desk','Incident handoff','desk',(report?'Review #'+report.number+' at '+report.where+'. ':'')+'A report lists an unconfirmed cause.','Record observations only','Sign off the guess','The investigator gets a clear record.','The officer returns the report for correction.')]
}
function services288(o){
 const t=tabs({all:'Residents',friends:'Friends',local:'Nearby',services:'Services'},'services',tab=>{o.tab=tab;o.find='';redraw()});
 const emergency=nearFire289(),current=contact219();
 const line=emergency?title289(emergency)+' · '+stage289(emergency):current.van?status201(current.van):'Fire, ambulance or police · Palmera only';
 const list=tile('phone','Emergency SOS',esc(line),()=>phone219('Emergency'))+tile('rescue288','Fire & Rescue','Station 4 · Dispatch and fire prevention',()=>show('station288'))+tile('care','Mercy General','Care plans, bills and appointments',()=>show('health',{tab:'plan'}))+tile('shield','Police desk','Reports and open cases',()=>show('reports',{tab:'local'}))+tile('car','Parking & towing','Obstructions, pickups and impound',()=>show('parking'))+tile('user','Safety contacts','Check-ins and community support',()=>show('support'));
 return panel('Contacts','Public services · Palmera City',t+'<div class="stack">'+list+'</div>',btn('Back',back,'fill'),'narrow','people')
}
function desk288(l,link=true){
 const here=inGovernment(l.id),busy=!!fireBook289().call;
 return `<div class="stack">${link?tile('rescue288','Company desk','Engine 4 · Dispatch, safety and call log',()=>show('station288')):''}${tile('radio','Start response drill',busy?'Engine 4 is assigned':here?'Outside · Radio and assembly point · No charge':'Visit the counter to join a drill',beginDrill289,'',busy||!here||!!p.q.length)}${vacancyTile(l.id)}</div>`
}
function engineArt288(){
 return `<svg viewBox="0 0 224 102" fill="none" aria-hidden="true"><path fill="#170e1e" opacity=".35" d="M3 89h218l-15 6H27z"/><path d="M14 37h122v43H14zM137 30h50l16 23v29h-66z" fill="#b92934"/><path fill="#fff0cf" d="M138 28h48l18 24h-66z"/><path d="M174 33h11l13 17h-24zM143 33h27v17h-27z" fill="#193443"/><path d="M146 33h21l-19 17h-5zM182 34h3l10 14z" fill="#44667a"/><path fill="#aabaca" d="M11 30h120v8H11zM9 74h200v8H9zM24 42h33v24H24zM61 42h36v24H61zM102 42h25v24h-25z"/><path d="M24 46h73M24 51h73M24 56h73M24 61h73M10 84h202" stroke="#3b515f" stroke-width="1.5"/><path d="M14 68h119m6-1h62" stroke="#ffd15d" stroke-width="4"/><path d="M10 21h117v8H10zM30 21v8m18-8v8m18-8v8m18-8v8m18-8v8" stroke="#dbdbd5" stroke-width="3"/><path d="M146 26h34" stroke="#ff745e" stroke-width="5"/><path d="M157 26h12M195 62h9" stroke="#fff7d1" stroke-width="5"/><path d="M119 47h-9l-2 5h9v5h-9l2 5h9M185 55v10m-5-10-2 6h10" stroke="#fff3d7" stroke-width="2"/>${[45,169].map(x=>`<circle cx="${x}" cy="79" r="13" fill="#171c29"/><circle cx="${x}" cy="79" r="7" fill="#a2b3c0"/><circle cx="${x}" cy="79" r="3" fill="#4d6068"/>`).join('')}</svg>`
}
function prevention288(b){
 const at=p.lot===homeId()&&!p.q.length,checked=b.alarm>G.day,items=G.room.fs.filter(f=>hazards289.includes(f.k));
 const rows=items.map(f=>`<div class="between"><b>${esc(objectName(f))}</b>${tag(f.condition<=0?'Out of order':Math.ceil(f.condition)+'%',f.condition<22?'gold':'good')}</div>`).join('');
 const test=()=>{
  if(p.lot!==homeId()||p.q.length||b.call||b.alarm>G.day)return;
  b.alarm=G.day+7;Sound.play('bell135');saveTimer=38;redraw(true);msg('Station 4','Alarm test passed · '+homeLot().n+'. Automatic reporting active for seven days.')
 };
 return `<article class="card288"><h3>${esc(homeLot().n)}</h3>${rows||'<p>No monitored appliances.</p>'}<p>Repair worn appliances with spare parts. ${G.flags.accidents?'A failure under load can start a fire.':'Breakdowns and accidental fires are off in world settings.'}</p></article><article class="card288"><h3>Smoke alarm</h3><p>${checked?'Reporting link tested through '+short227(b.alarm-1)+'.':at?'Test the sensor to speed up automatic reporting for seven days.':'Test the sensor from inside your home.'}</p>${btn(checked?'Alarm tested':'Test smoke alarm',test,'fill',!at||checked||!!b.call,'radio')}</article><p>In a fire, leave the building or vehicle, stay clear and call 911. Wait for the all-clear before returning.</p>`
}
V.station288=o=>{
 const b=fireBook289(),q=b.call,l=L[firePost288],page=o.tab||'desk',here=inGovernment(l.id);
 const nav=tabs({desk:'Dispatch',safe:'Safety',log:'Call log'},page,k=>{o.tab=k;redraw()});
 let body=`<section class="mast288"><div><small>PALMERA CITY</small><strong>Engine 4</strong><span>${q?stage289(q):'Available · Downtown'}</span></div>${engineArt288()}</section>`+nav;
 if(page==='log')body+=b.log.map(row=>`<article class="card288"><div class="between"><small>#${row.number} · ${dayStamp(row.at)}</small>${tag(row.kind==='drill'?'Drill':'Closed',row.kind==='drill'?'gold':'good')}</div><h3>${esc(row.where)}</h3><p>${esc(row.note)}</p></article>`).join('')||'<p>No calls completed yet. Reports from response drills and incidents appear here.</p>';
 else if(page==='safe')body+=prevention288(b);
 else{
  if(q)body+=incidentCard289(q);
  else body+='<p>The downtown company is on call 24 hours a day. Visit the station for a training drill or join the watch.</p>';
  body+=`<div class="stack">${tile('pin',l.n,l.desc,()=>here?show('municipal',{id:l.id}):openMap(l.id))}${here?desk288(l,false):vacancyTile(l.id)}</div>`
 }
 return panel('Fire & Rescue','Station 4 · '+deviceTime237(G.h,handUnit()),body,btn('Back',back)+btn(q?.kind==='drill'?'Resume drill':'Emergency SOS',q?.kind==='drill'?closeAll:()=>phone219('Emergency'),'grow',false,q?.kind==='drill'?'radio':'phone'),'narrow station288','rescue288')
};
