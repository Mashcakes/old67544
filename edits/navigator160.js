const mapUnit160=()=>G?.modern?.phones?.[G.modern.phone];
const arc160=()=>!!mapUnit160()&&handUnit().model.os==='droid';
const mapName160=()=>arc160()?'Arc Maps':'Orchard Maps';
const arcMark160='<svg aria-hidden="true" class="logo151" viewBox="0 0 48 48"><path d="M0 12L48 27V48H0Z" fill="#8de2ac"/><path d="M0 38Q16 23 48 40M28 0L14 48" stroke="#effbff" stroke-width="5" fill="none"/><path d="M24 36C21 30 11 23 11 16A13 13 0 1 1 37 16C37 23 27 30 24 36Z" fill="#ff7860"/><circle cx="24" cy="16" r="5" fill="#7b3432"/></svg>';
function mapAvailable160(){const a=mapUnit160();return !!a&&!(a.found121>now())&&a.charge>0}
function offline160(){
 const a=mapUnit160(),lost=a?.found121>now();
 const why=!a?'Choose a phone in Devices.':lost?'Your handset is at Lost & Found. You can collect it at City Hall or wait for the courier.':'Your phone needs charging. Connect it at home or use a power bank.';
 return panel(mapName160(),'Phone required',`<div class="note">${why}</div>`+btn(lost?'Lost & Found':a?'Battery & charging':'Devices',()=>show(lost?'phone':a?'controlCenter':'devices'),'primary fill',false,'phone'),btn('Back',back),'narrow','map')
}
function fit160(l){
 const a=outside(),b=doorMark76(l),path=[a,...roadRoute(a,b),b];
 const x=path.map(q=>q.x),z=path.map(q=>q.z),x1=Math.min(...x),x2=Math.max(...x),z1=Math.min(...z),z2=Math.max(...z);
 focusOn({x:(x1+x2)*.5,z:(z1+z2)*.5},cl((MAP_SPAN+76)/Math.max(270,(x2-x1+39)*1.18,(z2-z1+39)*1.18),1,9.3));mapDraw($('bigmap'),true);
 if(innerWidth<=710)$('panel').scrollTop=0
}
function shell160(body,foot){
 const u=handUnit(),arc=arc160();
 return panel(`<span class="badge160" ${ink151('Map').replace('class="ink151"','')}>${logo151('Map')}</span>${mapName160()}<span class="status160">${usClock44(G.h)} <i></i> ${Math.floor(u.data.charge)}%</span>`,'',body,foot,'wide navigator160 '+(arc?'arc160':'orchard160'),'map')
}
function search160(o,search){
 if(['reports','outer'].includes(mapGroup)||privateLayer(mapGroup))return '';
 return `<label class="query160">${ic('search',20)}<input id="query160" type="search" value="${esc(o.search||'')}" autocomplete="off" aria-label="Search" placeholder="Search places or neighborhoods" maxlength="55" ${change(search)}></label>`
}
function commute160(o,l){
 const j=p.job;if(!j||!L[j.id]||mapGroup!=='all'&&l?.id!==j.id)return '';
 const dest=L[j.id],shift=shiftSlot(),a=outside(),route=routeLen(a,doorMark76(dest)),here=atWorkplace(j);
 const when=shift?(forDay(shift.from)===G.day?'Clock in':days[mod(forDay(shift.from)-1,7)])+' · '+usClock44(shift.from)+' – '+usClock44(shift.to):'No upcoming shift';
 const picked=l?.id===j.id,travel=here?'At work':picked?'Route preview':'Directions';
 function selectWork(){mapGroup='all';mapPick=dest;o.search='';redraw();fit160(dest)}
 return `<section class="job160 ${picked?'at160':''}"><button class="work160" aria-label="Work · ${esc(dest.n)}" ${action(selectWork)}><span>${ic('job',22)}</span><div><b>Work</b><strong>${esc(dest.n)}</strong><small>${travel} · ${usDistance44(Math.round(route))}</small></div>${ic('right',16)}</button><div class="when160"><span>${ic('clock',16)} ${when}</span><button ${action(()=>show('shift'))}>My shift</button></div></section>`
}