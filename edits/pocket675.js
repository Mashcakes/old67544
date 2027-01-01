// The clock follows the selected handset, not the car's speed units. A
// worn watch works without the handset. Bracelets are not timepieces.
const watch675=()=>[1,2,6].includes(p.f.wrist);
function day675(u){
 const d=date227(G.day),a=u.data.date238;
 if(a==='iso')return iso227(G.day).slice(5);
 if(a==='day'||a!=='month'&&u.model.os==='droid')return d.getUTCDate()+' '+months227[d.getUTCMonth()].slice(0,3);
 return short227(G.day)
}
function where675(c,loc){
 let road='';
 if(c&&atWheel()&&!footPowered(c)){
  const v=roadBadge(c);
  if(v&&v!==lightAhead(c))road=v.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
  if(!road||roadTrip()&&road.startsWith(roadName(roadTrip())+' ·'))road=street286(c)
 }
 if(!road||road===loc)return [loc,''];
 const bits=road.split(' · ');
 return [bits.shift(),bits.join(' · ')||loc]
}
function battery675(level,live){
 return `<span class="power675${live?' active675':level<15?' low675':''}"><svg width="21" height="12" viewBox="0 0 23 12" fill="none" aria-hidden="true"><rect x=".75" y=".75" width="19" height="10.5" rx="2.6" stroke="currentColor" stroke-width="1.45"/><path d="M21.25 4v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="2.5" y="2.5" width="${level*.156}" height="7" rx="1" fill="currentColor"/></svg>${live?ic('bolt',11):''}${level}%</span>`
}
function pocket675(c,loc){
 const b=$('pocket675'),radar=$('radar'),mode=radar.power673;
 let title,body;
 if(mode){
  const time=watch675()?usClock44(G.h):'',on=mode==='Charging',dead=on||mode==='Phone off';
  const tip=on?'USB power' : dead?'Charge to use GPS':mode==='Left behind'?'Not with you':'Lost & Found';
  const reason=on&&source397(handUnit())!=='car'?'Power connected':tip;
  body=`<span class="away675">${time?`<strong>${time}</strong>`:ic(on?'bolt':'phone',17)}<b>${esc(mode)}</b><small>${reason}</small></span>`;
  title=(time?'Watch · '+time+' · ':'')+mode+' · '+reason
 }else{
  const u=handUnit(),a=u.data,power=Math.floor(a.charge),live=!!source397(u)&&a.charge<limit225(u),t=time170(u),day=day675(u),temp=usTemp44();
  const [main,sub]=radar.project389?['','']:where675(c,loc);
  const icon=G.weather==='Rain'?'rain':G.h>=19||G.h<6?'moon':'sun';
  title=[main,sub,t,dateLabel237(G.day,u),G.weather+' '+temp,(live?'Charging · ':'')+power+'%'].filter(Boolean).join(' · ');
  body=`<span class="time675">${t}</span><span class="date675"><i>${days[mod(G.day-1,7)].slice(0,3)} · </i>${day}</span><span class="temp675">${ic(icon,15)}${temp}</span>${battery675(power,live)}${main?`<span class="place675">${ic('pin',14)}<span><b>${esc(main)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span></span>`:''}`
 }
 if(b.title!==title){b.title=title;b.setAttribute('aria-label',title+' · Open phone')}
 paint147('pocket675',`<span class="read675">${body}</span>`)
}
function standing675(r){
 const off=r.free&&powerState673(),label=off|| (r.free?'Free Life':'Case standing');
 const value=off?'':r.free?G.score.toLocaleString():Math.round(r.value)+'%';
 const mark=off?'phone':r.free?'trophy':'shield';
 const color=off?'var(--orange)':r.free?'var(--gold)':'var(--green)';
 paint147('status',`<span class="grade675">${ic(mark,18)}<span>${label}</span><b>${value}</b>${ic('right',13)}</span>${meter(off?0:r.free?p.gauge:r.value,color)}`)
}
