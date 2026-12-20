function alarmLink292(){
 const a=next292(),sub=a?stamp232(a.at)+' · '+esc(a.row.name):'Set an alarm on '+esc(handUnit().model.n);
 return tile('clock','Clock alarms',sub,()=>show('phone',{app151:'Clock'}))
}
function activate292(row,on){
 row.ring=row.snooze=0;row.enabled=on;
 if(on){row.sent=0;if(row.day<=G.day)row.day=G.day+Number(moment292(row,G.day)<=now()+1e-8)}
 hudTimer=0;saveTimer=38;redraw(true)
}
function alarmText292(mask){return !mask?'Once':mask===127?'Every day':mask===31?'Weekdays':mask===96?'Weekends':days.filter((_,i)=>mask&(1<<i)).map(d=>d.slice(0,3)).join(' ')}
function clockList292(u){
 const rows=alarms292().filter(r=>r.owner===p.id).sort((a,b)=>a.minute-b.minute),alarm=next292();
 const body=rows.map(row=>{
  const at=following292(row),on=isFinite(at),active=row.ring&&row.ring+.25>now();
  const caption=row.snooze>now()?'Snoozed · '+deviceTime237(row.snooze,u):alarmText292(row.mask)+(on&&isFinite(at)?' · '+short227(forDay(at)):'' );
  return `<div class="time292 ${on?'':'off292'}"><button ${action(()=>show('clock292',{row}))} aria-label="Edit ${esc(row.name)}"><b>${deviceTime237(row.minute/60,u)}</b><span>${esc(row.name)}</span><small>${caption}</small></button>${active?btn('Stop',()=>answer292('stop',row),'small'): `<button class="switch292" role="switch" aria-checked="${!!on}" aria-label="${esc(row.name)}" ${action(()=>activate292(row,!on))}><i></i></button>`}</div>`
 }).join('');
 return `<div class="clockdeck292"><div class="between"><h3>Alarms</h3><button class="act238" ${action(()=>show('clock292'))}>${ic('plus',16)} Add alarm</button></div><div class="alarms292">${body||'<div class="empty292">No alarms set</div>'}</div>${alarm?`<p>Next alarm in ${spanLabel(alarm.at-now())} · ${stamp232(alarm.at)}</p>`:''}<p>On this phone · ${esc(shortName(p))} · City time</p></div>`
}
V.clock292=o=>{
 const u=handUnit(),r=o.row,fruit=osOf43(u)==='fruit',mask=r?.mask||0;
 if(r&&(!alarms292().includes(r)||r.owner!==p.id))return panel('Clock','This alarm is on another phone.','',btn('Back',back));
 const minute=r?.minute??mod(Math.floor(G.h*60)+30,1440),day=Math.max(G.day,r?.day||G.day);
 const choice=(id,label,items,k)=>`<label>${label}<select id="${id}">${items.map(([v,n])=>`<option value="${v}" ${v===k?'selected':''}>${n}</option>`).join('')}</select></label>`;
 const save=()=>{
  const minute=$('time292').valueAsNumber/60000,mask=mask291(),wait=+$('wait292').value,tone=+$('tone292').value;
  let day=$('date292').value?parse227($('date292').value):G.day;
  const error=msg=>{$('err292').textContent=msg;$('err292').scrollIntoView({block:'nearest'})};
  if(!Number.isInteger(minute)||minute<0||minute>1439)return error('Choose an alarm time.');
  if(!day||day<G.day)return error('Choose today or a future date.');
  if((day-1)*24+minute/60<=now()+1e-8){if($('date292').value&&!mask)return error('That time has passed. Clear the date for tomorrow.');day++}
  if(!r&&alarms292().length>=24)return error('This phone has 24 alarms. Remove one first.');
  const v={owner:p.id,name:$('name292').value.trim()||'Alarm',day,minute,mask,enabled:true,tone,wait,sent:0,snooze:0,ring:0};
  if(!isFinite(following292(v)))return error('This alarm falls outside the city calendar.');
  if(r)Object.assign(r,v);else alarms292().push(v);
  saveTimer=38;hudTimer=0;back();toast('Alarm set · '+stamp232(following292(v)))
 };
 const shortcuts=[['Once',0],['Weekdays',31],['Weekend',96],['Daily',127]].map(([title,n])=>btn(title,()=>{days.forEach((_,i)=>$('day291_'+i).checked=!!(n&1<<i));summary292()},'small')).join('');
 const remove=r?btn('Delete alarm',()=>confirmBox('Delete alarm?',r.name,()=>{const i=alarms292().indexOf(r);if(i>=0)alarms292().splice(i,1);saveTimer=38;hudTimer=0;back();back()},'Delete'),'fill bad'):'';
 const body=`<div class="inputs227 set292 ${fruit?'':'droid292'}"><label>Time<input id="time292" type="time" value="${clock(minute/60)}"></label><div id="summary292"></div><label>Label<input id="name292" placeholder="Alarm" maxlength="38" value="${esc(r?.name||'')}"></label><label>Start date (optional)<input type="date" id="date292" min="${iso227(G.day)}" max="${iso227(100000)}" value="${day>G.day?iso227(day):''}"></label><fieldset><legend>Repeat</legend>${buttons291(mask)}<div class="presets292">${shortcuts}</div></fieldset><div>${choice('tone292','Sound',tones292.map((t,i)=>[i,t]),r?.tone??0)}${choice('wait292','Snooze',[0,5,9,10,15].map(n=>[n,n?n+' min':'Off']),r?.wait??(fruit?9:5))}</div><p>Alarms can wake you in bed, including in Focus. Keep your phone charged. Skipping time doesn’t stop other appointments.</p>${remove}<small id="err292" role="alert"></small></div>`;
 return panel(r?'Edit alarm':'New alarm',esc(u.model.n)+' · '+time170(u),body,btn('Cancel',back)+btn('Save alarm',save,'grow primary',false,'check'),'narrow book227','clock')
};
function summary292(){
 const m=$('time292').valueAsNumber/60000,mask=mask291(),day=$('date292').value?parse227($('date292').value):G.day;
 const at=following292({minute:m,enabled:true,mask,sent:0,day:day+Number((day-1)*24+m/60<=now()+1e-8)});
 $('summary292').textContent=alarmText292(mask)+(isFinite(at)?' · '+stamp232(at):'')
}
function bind292(){
 for(const el of $('panel').querySelectorAll('.set292 input'))el.oninput=summary292;
 $('tone292').onchange=()=>play292(+$('tone292').value);summary292()
}
