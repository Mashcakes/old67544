function castingDesk43(){
 const c=myCall55();return tile('camera','Beacon casting calls',c?program43(c.key).title+' · '+whenDay(c.day)+' at '+usClock44(c.hour):'Walk in or book a speaking role',()=>show('roles43'))
}
function printArt55(f){
 const art=[
  '<path d="M0 90V70H25V42H45V62H56V53H80V28H105V79H132V56H149V44H165V67H180V100H0" opacity=".45"/><path d="M0 100H180V84H0Z"/><rect x="45" y="53" width="106" height="31" rx="6"/><path fill="#ffd692" d="M51 59h12v12H51zm17 0h12v12H68zm17 0h12v12H85zm17 0h12v12h-12zm17 0h12v12h-12zm17 0h10v12h-10zm10 16h5v4h-5z"/><circle cx="65" cy="84" r="7"/><circle cx="127" cy="84" r="7"/><path d="M168 42v44m-6-43h12" stroke="currentColor" stroke-width="3"/>',
  '<path d="M0 87L54 77L72 68L99 72L118 67L145 76L162 73L180 76V100H0Z"/><path d="M88 71l4-31h12l4 31zm0-36 10-8 10 8zM87 39h22v4H87zm4-4h3v5h-3zm11 0h3v5h-3z"/><path d="M104 37L180 26V52Z" fill="#fff7ce" opacity=".31"/><path stroke="#d5edf0" opacity=".62" d="M40 86h30m44 0h21m-47 4h34m29 3h15M71 82h22"/>',
  '<path d="M0 100V90H180V100ZM68 86V52H166V90H68Zm-10-32 8-8h102l7 8zM103 46V28h24v18z"/><path d="M67 56h100m-98 18h95" stroke="#ffbb7a" stroke-width="2"/><path fill="#ffda9b" d="M74 61h19v10H74zm23 0h19v10H97zm23 0h12v22h-12zm16 0h24v10h-24z"/><path d="M112 24C100 16 121 13 111 6M120 26C112 16 128 16 123 12" fill="none" stroke="#fff" opacity=".64" stroke-width="2"/>',
  '<path opacity=".56" d="M0 70L22 49L48 56L74 28L83 28L89 41L110 53L131 48L164 19L180 27V88H0Z"/><path d="M0 89L40 61L68 64L94 73L114 71L153 50L180 59V100H0Z"/><path fill="#cf905b" d="M137 64L95 100H32Z"/><path d="M68 98l23-11M100 83l10-5" stroke="#ffe08c" stroke-width="2"/><path d="M112 86h43l-3-8-12-8h-14l-7 9h-6zm5-1h6v5h-6zm28 0h6v5h-6z"/><path stroke="#ff9461" stroke-width="2" d="M115 82h7m22 0h7"/>',
  '<path d="M0 90Q48 85 108 94L180 85V100H0Z"/><g transform="rotate(28 113 62)"><path d="M110 14h6v59h-6zm-2-10h10l-1 16h-8z"/><path d="M114 47C129 43 128 56 124 60Q122 63 128 68C141 87 127 94 114 94S87 85 100 68Q106 62 104 60C100 56 99 43 114 47Z"/><circle cx="114" cy="65" r="5" fill="#de98a5"/><path d="M106 78h16" stroke="#de98a5" stroke-width="2"/></g>',
  '<path d="M0 54L100 83L180 56V100H0Z"/><path stroke="currentColor" stroke-width="3" fill="none" d="M81 30v25h35V30M99 55v35m51-60v51"/><g transform="rotate(-12 147 33)"><path d="M133 23h31v14h-31Z"/><path stroke="#fff5cc" stroke-width="4" stroke-dasharray="4 2" d="M136 27h26m-26 6h26"/></g><path d="M60 98l52-17m-9 17 11-17m51 17-45-17" stroke="#88caab" opacity=".55"/>'
 ];
 return `<svg class="set55" viewBox="0 0 180 100" aria-hidden="true" fill="currentColor"><circle cx="120" cy="45" r="26" fill="#ffe2aa" opacity=".82"/>${art[f.id]}</svg>`
}
function titleArt55(f,status='',hero=false){
 return `<div class="art55${hero?' hero55':''}" style="--tone:${f.d[4]}">${printArt55(f)}<div><small>${f.d[1]} · ${f.series?'S'+(f.week+1)+' E1':'Film'}</small><b>${f.d[0]}</b>${status?`<span>${status}</span>`:''}</div></div>`
}
function booked55(c){
 const f=program43(c.key),future=callStart55(c)>now()+1e-6,why=ready55(f,c),here=sightHere(L.backlot);
 const wait=()=>waitForTime(callStart55(c)-now(),dailySlots(c.day).find(t=>t.key==='casting'));
 const button=future?btn('Wait for call',wait,'primary grow',!canWaitHere(),'clock'):here?btn('Check in',()=>startShoot55(f,c),'primary grow',!!why,'camera'):btn('Find set',()=>openMap('backlot'),'primary grow',false,'pin');
 return `<section class="pass55">${titleArt55(f,esc(p.f.name)+' · '+quote55(),true)}<div class="stub55"><div class="between"><small>${future?'Call confirmed':'Check in now'}</small>${ic('check',18)}</div><strong>${whenDay(c.day)} · ${usClock44(c.hour)}</strong><p>Arrive on foot before ${usClock44(c.hour+callGrace55)} at Founders Film Set. Allow one hour.</p>${!future&&here&&why?`<p class="gold">${why}</p>`:''}<div class="actions">${button}${btn('Cancel call',()=>cancelCall55(c))}</div></div></section>`
}
function castFooter55(day){return btn('Map',()=>openMap('backlot'),'grow',false,'map')+btn('Calendar',()=>show('calendar',{day}),'grow',false,'calendar')}
V.roles43=o=>{
 const c=myCall55(),day=cl(o.day||c?.day||G.day,G.day,G.day+1),here=sightHere(L.backlot),wrapped=dayWorked55(G,p.id,day),today=day===G.day,credits=screenCount54();
 const location=here?'On set':usDistance44(distanceToLot(outside(),L.backlot))+' away';
 let body=c?booked55(c):`<div class="location55"><div>${ic('pin',17)}<b>Founders Film Set</b><span>${location}</span></div><p>Walk in from 9 AM to 5 PM or book a call. One speaking role per day.</p></div>`;
 body+=`<div class="days55">${[G.day,G.day+1].map(d=>`<button aria-pressed="${day===d}" ${action(()=>{o.day=d;redraw(true)})}>${whenDay(d)} <span>· Day ${d}</span></button>`).join('')}</div>`;
 const note=wrapped?'Wrapped for the day':c?.day===day?'Your role is reserved':today&&G.h>17?'Walk-ins closed for today':'Choose a role';
 const paid=wrapped&&G.studio.reel.find(t=>t.owner===p.id&&t.day===day)?.paid;
 body+=`<div class="between guide55"><h3>${note}</h3><span>${paid?money(paid)+' earned':quote55()+' · 1 hour'}</span></div><div class="grid55">`;
 for(const [id] of channels43.entries()){
  const f=program43(slateKey55(id,day)),role=production54(f.key),held=heldRole55(f.key),status=role?'Watch · '+esc(role.faces[0].name):held?held===c?'Your booking':'Reserved · '+esc(shortName(G.people[held.owner])):f.premium?'Open · Beacon+':'Open role';
  const open=()=>{if(role)return show('program43',{key:f.key,device:o.device});if(held===c&&c){$('panel').scrollTop=0;return}show('sheet55',{key:f.key,day})};
  body+=`<button class="pick55" ${action(open)} ${held&&held!==c?'disabled':''}>${titleArt55(f,status)}${ic(held||role?'check':'right',16)}</button>`
 }
 body+='</div>';
 if(!c&&!wrapped&&today&&G.h>17)body+='<p>Choose Tomorrow to book the next call.</p>';
 return panel('Casting calls','Beacon Studios · '+esc(p.f.name)+' · '+credits+' screen credit'+(credits===1?'':'s'),body,castFooter55(c?.day||day),'narrow board55','camera')
};
V.sheet55=o=>{
 const f=program43(o.key),day=o.day,today=day===G.day,why=today?ready55(f):'',walk=today&&!why,c=myCall55();
 let body=titleArt55(f,quote55()+' on completion · 1 hour',true)+`<p class="syn55">${f.d[5]}</p>`;
 if(f.premium)body+='<p class="plus55">No subscription needed to act. Watching this release requires Beacon+.</p>';
 const blocked=c?'You have a call for '+program43(c.key).title+'. Cancel it before booking another.':dayWorked55(G,p.id,day)?'You’ve already filmed a speaking role today.':today&&G.h>17?'Casting has closed for today. The first call tomorrow is at 9 AM.':'';
 if(!blocked){
  body+=`<h3>Book for ${whenDay(day).toLowerCase()} · Day ${day}</h3><div class="slots55">`;
  for(const h of callHours55){const reason=blockedSlot55(f,day,h),clash=!reason&&callConflicts55(day,h).length;
   body+=`<button ${action(()=>book55(f,day,h))} ${reason?'disabled':''}><b>${usClock44(h)}</b><small class="${clash?'gold':''}">${reason|| (clash?'Conflict':'Book')}</small></button>`
  }
  body+='</div><p class="instructions55">Check in on foot at Founders Film Set within 15 minutes of your call. Booking is free.</p>'
 }else{
  body+=`<div class="note">${blocked}</div>`;
  if(today&&!c)body+=btn('See tomorrow’s calls',()=>{o.day=G.day+1;o.key=slateKey55(f.id,o.day);redraw()},'fill primary',false,'calendar')
 }
 if(why&&!blocked)body+=`<small>${why}</small>`;
 return panel(f.title,'Beacon Studios · Founders Film Set',body,btn('Back',back)+(walk?btn('Walk in now',()=>startShoot55(f),'primary grow',false,'camera'):btn('Find film set',()=>openMap('backlot'),'grow',false,'pin')),'narrow board55','camera')
};