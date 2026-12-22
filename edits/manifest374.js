function confirm374(l,v){
 const why=issue374(l,v);if(why)return toast(why);
 const [name,site,what]=sources374[tradeKey374(l)],s=window374(l,12),cost=sector352(l)[3]*12;
 confirmBox('Order 12 units?',`${name} · ${what}. ${money(cost)} from the till, delivery included. Ships from ${L[site].n} at ${stamp232(s.leave)}. Expected ${stamp232(s.at)}. Cancel before departure for a full refund.`,()=>{
  back();if(issue374(l,v)||G.heat||G.access?.forced||inFacility())return;
  send374(l,v,12);redraw(true);toast('Order placed · '+stamp232(order374(l).at),'var(--green)')
 },'Confirm')
}
function cancel374(l,v,s){
 if(s!==order374(l)||v!==operation352(l)||now()>=s.leave)return;
 const cost=s.units*sector352(l)[3];
 confirmBox('Cancel the shipment?',money(cost)+' will go back into your till. The supplier will release your reservation.',()=>{
  back();if(s!==order374(l)||v!==operation352(l)||now()>=s.leave)return;
  v.till+=cost;recall374(l);saveTimer=39;redraw(true);toast('Returned to till · '+money(cost))
 },'Cancel shipment')
}
function manifest374(l,v){
 const k=tradeKey374(l),[name,id,goods]=sources374[k],d=G.freight374,load=order374(l),before=load&&now()<load.leave,why=issue374(l,v),source=L[id];
 const summary=load?`${load.units} ${sector352(l)[1]} · ${load.delayed?'Delayed':before?'Packing':'On the way'}`:goods;
 const line=load?line352('Prepaid · '+(load.auto?'Auto':'Manual'),money(load.units*sector352(l)[3]))+line352(before?'Departs':'Departed',stamp232(load.leave))+line352('Expected',stamp232(load.at))+(before?btn352('Cancel shipment',()=>cancel374(l,v,load),'negative352'): ''):(why?`<p>${why}</p>`:line352('Order now · arrives',stamp232(window374(l,12).at)));
 const log=(d?.log||[]).filter(t=>t.id===l.id).slice(0,4);
 return `<article class="block352 manifest374"><small>WHOLESALE SUPPLIER</small><h3>${name}</h3><p>${summary}</p><div class="lane374"><div><b>${esc(source.n)}</b><small>${miles106(haul374(l).m)} by road · ${available374(l)} available</small></div><b>${esc(l.n)}</b></div>${line}${log.length?'<details><summary>Receiving history</summary>'+log.map(t=>line352(stamp232(t.at),t.units+' received'+(t.back?' · '+t.back+' returned':''))).join('')+'</details>':''}${btn352('Find supplier',()=>openMap(id),'',false,'pin')}</article>`
}
function dockLink374(l){return tile('box','Freight desk',dockLabel374(l)+' · Load outgoing stock',()=>show('dock374',{id:l.id}))}
function dockJob374(l,key){
 const d=dock374(),actor=p,day=G.day,valid=()=>p===actor&&day===G.day&&d===G.freight374&&dockSite374(l)&&!G.heat&&d.loaded!==day&&sources374[key]?.[1]===l.id&&d.inv[key]<=276;
 if(!valid()||p.q.length||G.h+.5>=l.hours[1])return;
 guardTime(.5,()=>{if(!valid())return;livedStep('packUp','Break down a pallet',.5,0,closestFixture(['table','counter']),{category:'service',speaker:'Receiving lead',parts:['Compare packing slip','Sort cartons','Scan into stock'],motions:['notes','packUp','packUp'],seconds:6},()=>{
  if(!valid())return;
  d.loaded=day;d.inv[key]+=24;changeNeed({energy:-6,hygiene:-3});skill('body',.14);pay(16,'Receiving · '+l.n);saveTimer=39;show('dock374',{id:l.id})
 })})
}
V.dock374=o=>{
 const l=L[o.id];if(!dockSite374(l))return panel('Receiving','Freight desk','<p>Visit the warehouse during open hours.</p>',btn('Back',back),'narrow');
 const d=dock374(),keys=Object.keys(sources374).filter(k=>sources374[k][1]===l.id),done=d.loaded===G.day;
 const rows=keys.map(k=>`<div class="listrow"><div><b>${esc(sources374[k][2])}</b><small>${sources374[k][0]} · ${d.inv[k]} ready</small></div>${btn('Sort 24',()=>dockJob374(l,k),'small',done||G.h+.5>=l.hours[1]||d.inv[k]>276||!!p.q.length||!!G.heat,'box')}</div>`).join('');
 const fruit=l.id==='cannery'?timeFact('Cold room',d.cold+' cases')+timeFact('Grocery stops left',Object.keys(G.ship366?.due||{}).length):'';
 return panel('Receiving',l.n,`<div class="dock374"><small>${short227(G.day)} · ${usClock44(G.h)}</small><h2>${done?'Shift complete':'Help unload a pallet'}</h2><p>${done?'Return tomorrow for another shift.':'$16 · 30 minutes · Once a day. Pick a line to make 24 more kits available to local businesses.'}</p></div>${fruit}<div class="stack">${rows}</div>`,btn('Back',back,'fill'),'narrow','box')
};
function debug374(o,{quick}){
 const d=dock374(),all=Object.values(G.ops352?.units||{}),stocks=Object.keys(sources374).map(k=>[k,industries352[k][0],300]);
 let h=group371('Distribution centers','A kit supplies one counter order. Stock in this list has not yet been reserved. Cold cases go to the morning grocery route.',pack371(d.inv,stocks)+pack371(d,[['cold','Cold cases',220]])+action371(quick('Low supply',()=>{d.cold=0;for(const k in d.inv)d.inv[k]=0},'box'),quick('Full docks',()=>{d.cold=220;for(const k in d.inv)d.inv[k]=240},'check')));
 for(const v of all){const l=L[v.id],s=order374(l);h+=group371(esc(l.n),s?s.units+' units due '+stamp232(s.at)+'. Delivery uses the regular receiving ledger.':issue374(l,v)||'Order from the till at the contracted rate.',action371(s?quick('Receive now',()=>{s.leave=s.at=now();receive374()},'box'):btn('Order 12',()=>confirm374(l,v),'small',!!issue374(l,v),'box')))}
 return h+group371('Last mile',G.town.orders.length?'Canceling releases a reservation and refunds a prepaid cart.':'No open QuickCart orders.',G.town.orders.map(v=>timeFact('#'+v.id+' · '+esc(L[v.store].n),phase214(v))+quick('Cancel #'+v.id,()=>releaseOrder(v),'close')).join(''))
}
