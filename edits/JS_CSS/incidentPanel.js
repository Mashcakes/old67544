function bulletinCard(b){
 const d=b.outfit,name=b.person?G.people[b.person]?.f.name:'';
 const chip=c=>isColor(c)?`<i class="swatch-dot" style="background:${c}"></i>`:'';
 let details=d?`<div class="dispatch-info">${ic('shirt',16)}<span>${chip(d.top)}${chip(d.lower)}${esc(wardrobe[d.look][0])}</span></div>`:'';
 if(d)details+=`<div class="dispatch-info">${ic('people',16)}<span>${d.hair>=0?chip(d.hue)+esc(hairNames[d.hair+1]):'Shaved head'}${d.shades?' · Sunglasses':''}</span></div>`;
 if(b.carId)details+=`<div class="dispatch-info">${ic('car',16)}<span>${chip(b.color)}${esc(b.vehicle)}</span></div>`;
 return `<div class="box alert-card"><div class="between"><strong>${esc(b.kind)}</strong>${tag(idEvidence(b),'gold')}</div><p>${name?esc(name):d?'No facial identification':'Driver not identified'}</p>${details}<div class="case-stamp">${esc(b.area)} · Expires ${dayStamp(b.until)}</div></div>`
}
function pendingReview(){
 const list=G.local.log.filter(e=>e.player&&(e.pending||e.review)).slice(-5).reverse();
 if(!list.length)return '';
 return `<h3>Pending reports</h3><div class="box pending-review">${list.map(e=>`<div class="listrow">${ic(e.pending?'phone':'shield',18)}<div><b>${esc(e.kind)}</b><div>${esc(e.status)}</div></div><small>${dayStamp(e.at)}</small></div>`).join('')}<p>Nothing to pay while a report is under review.</p></div>`
}
function wardrobeHistory(){
 const active=G.local.bolos.filter(b=>b.outfit);if(!active.length)return '';
 return `<details class="note"><summary>Descriptions on file · ${active.length}</summary>${active.map(bulletinCard).join('')}<small>These are the recorded descriptions at the time of the incident. Changing clothes does not clear a bulletin.</small></details>`
}
function witnessLine(e){
 const reports=e.statements.filter(s=>s.filed&&!s.failed),unit=reports.some(s=>s.unit);
 return `${e.statements.length} witness${e.statements.length===1?'':'es'} · ${unit?'Patrol report':reports.length+' completed call'+(reports.length===1?'':'s')}${e.reviewer?'<br>Review: '+esc(e.reviewer):''}`
}