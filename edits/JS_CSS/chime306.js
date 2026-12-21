function quick306(day){
 return `<div class="quick306"><button ${action(()=>show('entry227',{day,task291:true}))}>${ic('check',16)} Add reminder</button><button ${action(()=>show('clock292',{date306:day}))}>${ic('clock',16)} Add alarm</button></div>`
}
function chime306(e,o={}){
 const u=handUnit(),b=e.bell306,enabled=o.ring306??!!b?.enabled,old=b&&!here306(b),device=old?deviceSpec(handsetModels[b.device]).n:u.model.n;
 const select=(id,label,values,v)=>`<label>${label}<select id="${id}306">${values.map(([k,title])=>`<option value="${k}" ${k===v?'selected':''}>${title}</option>`).join('')}</select></label>`;
 const snooze=[0,5,9,10,15].map(k=>[k,k?k+' min':'Off']);
 return `<fieldset class="chime306"><label class="ring306">${ic('clock',20)}<span>Also set as alarm<small>Clock · ${esc(device)}</small></span><input id="alarm306" aria-label="Also set as alarm" type="checkbox" ${enabled?'checked':''}></label><section id="sound306" ${enabled?'':'hidden'}><div>${select('soundMode','Sound',tones292.map((s,i)=>[i,s]),o.mode306??b?.tone??0)}${select('delay','Snooze',snooze,o.delay306??b?.wait??(u.model.os==='fruit'?9:5))}</div>${old?`<label class="flag291"><input type="checkbox" id="transfer306" ${o.move306?'checked':''}>Move to ${esc(u.model.n)} · ${esc(shortName(p))}</label>`:''}<small>Rings at the alert time, even in Focus. A charged, active phone can wake you from sleep.</small></section></fieldset>`
}
function sync306(){if($('sound306'))$('sound306').hidden=!$('alarm306').checked}
function bindChime306(o){
 for(const id of ['alarm306','soundMode306','delay306','transfer306'])if($(id))$(id).oninput=()=>{
  o.ring306=$('alarm306').checked;o.mode306=+$('soundMode306').value;o.delay306=+$('delay306').value;o.move306=!!$('transfer306')?.checked;sync306()
 }
}
function bellForm306(e,lead,name=''){
 const old=e?.bell306,keep=old&&!$('transfer306')?.checked;
 if(lead<0||!$('alarm306')?.checked)return null;
 return {device:keep?old.device:G.modern.phone,owner:keep?old.owner:p.id,enabled:true,name:name||$('what227')?.value.trim()||e?.name||'Alarm',tone:+$('soundMode306').value,wait:+$('delay306').value,ring:0,snooze:0,occurrence:0}
}
function clockLinked306(u){
 return linkedRows306().map(({row:b,t,at,date,active})=>{
  const toggle=()=>{b.enabled=!b.enabled;clear306(b);saveTimer=39;hudTimer=0;redraw(true)};
  const caption=(b.snooze?'Snoozed':t.task291?'Reminders':'Calendar')+' · '+short227(forDay(at))+' · '+tones292[b.tone];
  return `<div class="time292 ${b.enabled?'':'off292'}"><button ${action(()=>show('entry227',{id:t.id,day:date}))} aria-label="Edit ${esc(t.name)}"><b>${deviceTime237(at,u)}</b><span>${esc(t.name)}</span><small>${caption}</small></button>${active?btn('Stop',()=>{clear306(b);saveTimer=38;hudTimer=0;redraw(true)},'small'):`<button class="switch292" role="switch" aria-label="${esc(t.name)} alarm" aria-checked="${b.enabled}" ${action(toggle)}><i></i></button>`}</div>`
 }).join('')
}
