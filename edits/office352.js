// Native device navigation uses the existing per-window scroll and theme state.
function frame352(o,app,title,body,foot='',tools=''){
 const u=client305(o),why=power305(u);if(why)return why;
 return frame305(u,app+' form317',bar317(u,title,tools)+`<div class="scroll305"><div class="page352">${body}</div></div>`+foot)
}
const btn352=(label,run,kind='',disabled=false,icon='')=>`<button class="cmd352 ${kind}" type="button" ${action(run)} ${disabled?'disabled':''}>${icon?ic(icon,16):''}${label}</button>`;
const line352=(label,t)=>`<div class="line352"><span>${label}</span><b>${t}</b></div>`;
const amount352=n=>(n<0?'−':'')+money(Math.abs(n));
const simpleTabs352=(list,k,go,label)=>`<nav class="foot352" aria-label="${label}">${list.map(([id,text,icon])=>`<button aria-pressed="${k===id}" ${action(()=>go(id))}>${ic(icon,20)}<span>${text}</span></button>`).join('')}</nav>`;
function link352(l){
 const v=operation352(l),name=v?'Business desk':ownership(l)?'Run this business':'Lease a counter';
 const note=v?sector352(l)[0]+' · '+money(v.till)+' in till':ownership(l)?'Plan shifts, supplies and prices':'7 days · From '+money(estimate352(l).total)+' including supplies';
 return tile('job',name,note,()=>show('office352',{id:l.id}))
}
function browse352(){
 const lease=leased352();
 return tile('key',lease?'Your counter lease':'Run a local business',lease?L[lease.id].n:'Lease a staffed counter or manage an owned store',()=>lease?show('office352',{id:lease.id}):show('property',{tab:'shop',low:true}))
}
function band352(l,kicker,heading,detail,sub=''){
 return `<header class="band352"><div><small>${kicker}</small><h2>${heading}</h2><p>${detail}</p></div>${titleArt(l.parcel?.type==='empty'&&ownership(l)!=='shop'?'empty':l.parcel?.type==='shop'||ownership(l)==='shop'?'shop':'house')}${sub}</header>`
}
function begin352(l){
 const q=estimate352(l),issue=startIssue352(l),s=sector352(l),own=!!ownership(l),h=openHour352(l);
 const budget=line352('Operating cash',money(q.till))+line352(q.stock+' '+s[1],money(q.stock*q.unit))+(own?'':line352('7-day lease',money(q.fee)))+line352('Due today',money(q.total));
 const first=shiftDay352(l),days=own?'First shift · '+short227(first):short227(first)+' – '+short227(first+6);
 return band352(l,s[0],esc(l.n),days)+`<article class="block352"><h3>${own?'Take over from staff':'Run a counter for a week'}</h3><p>Your team serves customers for four hours a day, ${usClock44(h)} to ${usClock44(h+4)}. Set staffing and prices before opening. Wages come out of the till first.</p>${budget}<p>${own?'The counter replaces automatic property payouts until you hand it back.':'This does not buy the building. Unused supplies and cash return to you when the lease ends. Lease fees are not refundable.'}</p><div class="sep352">${line352('Cash + savings',money(G.cash+G.bank))}</div>${issue?`<p class="warn352">${issue}</p>`:''}${btn352((own?'Take over':'Review lease')+' · '+money(q.total),()=>start352(l),'primary352',!!issue)}</article><article class="block352"><h3>Opening plan</h3>${line352('One shift · labor cost',money(Math.round(s[5]*wageArea73(l.id)/2*1.14)))}${line352('Cost per order',money(s[3]))}${line352('Standard price',money(Math.round(s[2]*G.market)))}<p>Payouts depend on traffic, staff capacity, supplies and condition. The till keeps a $250 buffer before paying you at midnight.</p>${btn352('View on map',()=>openMap(l.id),'',false,'map')}</article>`
}
function plan352(l,v,o){
 const first=Math.max(v.first,G.day+Number(!!v.lock)),r=demand352(l,v,first),unit=sector352(l)[3];
 const set=(key,n)=>{if(operation352(l)!==v||G.access?.forced)return;v[key]=n;saveTimer=39;hudTimer=0;redraw(true)};
 const segmented=(k,opts)=>`<div class="choices352">${opts.map((x,i)=>`<button aria-pressed="${v[k]===i}" ${action(()=>set(k,i))}>${x}</button>`).join('')}</div>`;
 const estimate=r.sold*(r.priceEach-unit)-r.pay-r.fixed;
 const preview=`<div class="sep352">${line352('Staff cost · 4 hours',money(v.team*r.rate))}${line352('Expected customers',r.demand)}${line352('Expected sales',r.sold+' × '+money(r.priceEach))}${line352('Est. operating profit',amount352(estimate))}</div>`;
 const avail=(code,label,off,icon)=>btn352(label,()=>action352(l,v,code),'',off,icon);
 const firstDay=v.lease&&first>v.end;
 return (firstDay?'<article class="block352">Final shift. Your remaining cash and unused supplies will return at midnight.</article>':`<article class="block352"><h3>Schedule · ${short227(first)}</h3><p>${v.lock?'Today’s shift is locked. Changes apply tomorrow. ':''}The till must cover all labor and overhead at ${usClock44(openHour352(l))}.</p><h4>Staff per shift</h4>${segmented('team',['Pause','1','2','3'])}<h4>Price per order</h4>${segmented('price',levels352)}${preview}${r.closed?`<p class="warn352">${r.note} · No walk-in sales.</p>`:''}</article>`)+
 `<article class="block352"><h3>Supplies & upkeep</h3>${line352('Available · '+sector352(l)[1],v.stock+' / '+limit352)}${line352('Available till',money(v.till))}${line352('Equipment',v.quality+'%')}<div class="commands352">${avail('supplies','Order 12 · '+money(unit*12),v.stock+12>limit352||v.till<12*unit,'box')}${avail('service','Service · $72',v.quality>=100||v.till<72,'tool')}</div><p>Service at 50% to avoid slowdowns. Below 20%, the counter closes for repairs.</p>${btn352('Auto-restock · '+(v.auto?'On':'Off'),()=>set('auto',!v.auto),'',false,v.auto?'check':'box')}<p>At closing, buy up to two shifts of stock at ${money(unit)} per order, keeping at least $120 in the till.</p></article>`+
 `<article class="block352"><h3>Neighborhood promotion</h3><p>${v.ad>=first?'Active through '+short227(v.ad)+'.':'Book two days of ads for 25% more requests. Check capacity first.'}</p>${avail('ad','Promote · $42',v.ad>=first||v.till<42||firstDay,'star')}</article>`
}
function ledger352(l,v){
 const rows=G.ops352.history.filter(r=>r.id===l.id),total=rows.reduce((n,r)=>n+r.payout,0);
 const summaries=rows.map(r=>`<details><summary>${short227(r.day)} · ${r.customers+r.orders} sales <b>${money(r.payout)}</b></summary><p>${esc(r.note)}</p>${line352('Revenue',money(r.sales))}${line352('Labor + overhead',money(r.pay+r.fixed))}${line352('Cost of goods',money(r.supplies))}${line352('Operating profit',amount352(r.profit))}${line352('Restocked from till',money(r.restock))}${line352('Closing till',money(r.balance))}</details>`).join('');
 const hold=v.lock||v.orders;
 const net=`<article class="block352"><h3>Since opening · ${short227(v.first)}</h3>${line352('Settled operating profit',amount352(v.profit))}${v.lease?line352('Prepaid lease fee',money(v.fee)):''}${line352('Ads & repairs',money(v.expenses))}<div class="sep352">${line352('Net to date',amount352(v.profit-v.expenses-v.fee))}</div><small>Deposits and returned inventory are not earnings. New sales post at midnight.</small></article>`;
 return `<article class="block352"><h3>Working capital</h3>${line352('Available till',money(v.till))}${line352('Cash + savings',money(G.cash+G.bank))}${btn352('Fund till · $150',()=>action352(l,v,'deposit'),'',G.cash+G.bank<150,'money')}<p>The till pays wages, overhead and restocking. Positive profit above a $250 buffer goes to your wallet at midnight.</p></article>${net}<article class="block352"><h3>Recent payouts · ${money(total)}</h3>${summaries||'<p>No closing statements yet.</p>'}</article><article class="block352"><h3>${v.lease?'Lease ends '+short227(v.end):'Return to passive income'}</h3><p>${hold?'Wait until midnight to close your account.':'Closing returns '+money(v.till+v.stock*sector352(l)[3])+' in cash and unused supplies. '+(v.lease?'Prepaid fees are not refunded.':'Staff take over tomorrow.')}</p>${btn352(v.lease?'End lease':'Return to staff',()=>stop352(l,v),'negative352',!!hold)}</article>`
}
function status352(l,r,i){
 if(G.h>=openHour352(l)+4)return 'Shift ended';
 const id=r.wids?.[i],w=id>=0&&walkers.find(a=>a.wid===id);
 if(!w||!schedules250())return 'Agency cover';
 if(w.down||w.inCare||w.inCustody||w.dead)return 'Relief needed';
 return w.local250?.at===l.id||w.lot===l.id?'At counter':'On the way'
}
function live352(l,v){
 const r=closing352(l),h=openHour352(l),pre=!v.lock,pending=v.first>G.day,issue=r.closed?r.note:!v.stock?'Order supplies':v.quality<50?'Service equipment':r.profit<0?'Operating loss':r.demand>r.capacity?'Extra demand':r.sold<r.demand?'Low stock':'On track';
 const here=counterOpen(l),can=here&&v.help!==G.day&&!p.q.length&&!G.task&&G.h<23.25&&serviceOpen(l,G.h+.74);
 const status=r.closed?'Not trading':pre?'Opens '+(pending?short227(v.first)+' · ':'')+usClock44(h):G.h<h+4?'Shift in progress':'Awaiting payout';
 const crew=pre?`<p>Your roster fills from off-duty neighbors and agency relief at opening.</p>`:r.names.map((n,i)=>`<div class="member352"><i>${esc(n[0]||'•')}</i><span>${esc(n)}<small>${i?'Associate':'Lead'} · ${status352(l,r,i)}</small></span><b>${money(r.rate)}</b></div>`).join('');
 return `<article class="block352"><div class="between352"><h3>${status}</h3><b class="flag352">${issue}</b></div><div class="stats352"><div><b>${r.sold+r.orders}</b><small>Orders</small></div><div><b>${v.stock}</b><small>In stock</small></div><div><b>${v.rep}</b><small>Rating / 100</small></div></div><p>${esc(r.note)} · ${r.demand} walk-in requests · ${r.orders} Vylo pickups</p>${line352('Revenue',money(r.sales))}${line352('Labor & overhead',money(r.pay+r.fixed))}${line352('Supply cost',money(r.supplies))}<div class="sep352">${line352('Operating profit',amount352(r.profit))}${line352(pending?'No trade today':'Midnight payout',money(r.payout))}</div><p>${pre?'Estimate only. Shift costs and sales lock at opening.':'Labor has been paid and supplies reserved.'} Live pickups close at midnight.</p></article><article class="block352"><h3>Team · ${usClock44(h)} – ${usClock44(h+4)}</h3>${crew}<p>${v.help===G.day?'You covered a shift today.':here?'Step in for 45 minutes. A good handoff improves your rating and adds capacity if you help before opening.':'Visit during business hours to help your staff.'}</p>${base349()?btn352('Get dressed',()=>show('dressing349')):here?btn352('Cover the counter · 45 min',()=>help352(l,v),'primary352',!can,'job'):btn352('View on map',()=>openMap(l.id),'primary352',false,'pin')}</article>`
}
V.office352=o=>{
 const l=L[o.id];if(!l||!suitable352(l))return panel('Counter unavailable','Properties','<p>This location has changed.</p>',btn('Back',back));
 if(G.access?.forced||G.heat||inFacility())return panel('Business desk','Restricted','<p>Leave the restricted area or resolve your current emergency.</p>',btn('Back',back));
 const v=operation352(l);if(!v)return frame352(o,'office352','Business desk',begin352(l));
 const tab=o.tab||'today',nav=simpleTabs352([['today','Today','job'],['plan','Plan','gear'],['books','Books','file']],tab,k=>{o.tab=k;o.offset317=0;redraw()},'Business desk');
 const banner=band352(l,v.lease?'Leased · through '+short227(v.end):'Owned business',esc(l.n),sector352(l)[0]+' · Till '+money(v.till));
 return frame352(o,'office352','Business desk',banner+(tab==='plan'?plan352(l,v,o):tab==='books'?ledger352(l,v):live352(l,v)),nav)
};
