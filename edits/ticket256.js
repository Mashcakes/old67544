// Closed stubs refer to a store tag. Never retain a device or a second
// copy of a possession in this list, even after it changes hands again.
const minutes256=v=>v.kind==='furn'?14:4;
function closeClaim256(s,v,tag=0){
 const at=tag?(v.due-1)*24+L.pawn.hours[1]:now()+minutes256(v)/60;
 s.closed256.unshift({id:v.id,kind:v.kind,k:v.k,at,tag,paid:fee249(v)*(Number(v.renew)+Number(!tag))});
 s.closed256.length=Math.min(12,s.closed256.length)
}
function terms256(v){
 const n=minutes256(v),day=v.due-G.day,close=L.pawn.hours[1],last=close-n/60;
 const timing=!day?G.h>last?'Too late to redeem today.':'Today · Start by '+plannerClock227(last):day===1?'Due tomorrow':'Due in '+day+' days';
 const who=held249(v)&&G.people[v.owner]?esc(shortName(G.people[v.owner]))+' · ':'';
 return `<div class="terms256"><b>${who}${timing}</b><span>${v.renew?'Extended · '+money(fee249(v))+' paid':'Extend to '+short227(v.due+7)+' for '+money(fee249(v))}</span></div>`
}
function seal256(v){
 const d=v.device||v.ref;if(!d)return '';
 const spec=deviceSpec(handsetModels[v.k]),apps=d.apps?.length||0;
 const items=[d.shell&&'case',d.buds&&'earbuds',d.power&&'power bank',d.mount&&'mount',d.stand121&&'tripod',d.stick121&&'selfie stick',d.optic121&&'lens'].filter(Boolean);
 return `<div class="seal256"><strong>${v.device?'Sealed':'Includes'}</strong><span>${spec.gb+24*d.storage} GB · ${apps} app${apps===1?'':'s'}${items.length?' · '+items.join(', '):''}</span></div>`
}
function tickets256(s){
 const live=s.loans.slice().sort((a,b)=>a.due-b.due||a.id-b.id);
 const html=live.length?live.map(v=>lotCard249(v,'slips')).join(''):'<p>No open tickets. Bring an item to Pawn Kings for an appraisal.</p>';
 if(!s.closed256.length)return html;
 return html+`<section class="stubs256"><h3>Closed tickets</h3>${s.closed256.map(v=>{
  const item=v.tag&&s.stock.find(t=>t.id===v.tag&&t.kind===v.kind&&t.k===v.k);
  const status=!v.tag?'Redeemed':item?'Released for sale':'No longer in stock';
  const sale=item?btn('View tag #'+item.id,()=>show('deal249',{v:item,mode:'buy'}),'small',false,'bag'):'';
  return `<article><div><small>#${v.id} · ${stamp232(v.at)}</small><b>${esc(info249(v)[0])}</b><span>${status} · ${v.paid?money(v.paid)+' in fees paid':'No fees paid'}</span></div>${sale}</article>`
 }).join('')}</section>`
}
