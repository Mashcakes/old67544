function offer732(l,id,col,edition,price){
 if(lightRide({type:id})||[8,11,18].includes(id))return '';
 return btn('Finance · from '+money(quote732(id,price,60).down)+' down',()=>show('finance732',{l,id,col,edition,price,term:60}),'fill',false,'money')
}
V.finance732=o=>{
 const {l,id,col,edition,price,term}=o,d=CAR[id],v=quote732(id,price,term),why=issue732(id,v.down);
 let due=v.initial,total=0;for(let i=0;i<term&&due>0;i++){due+=Math.floor(due*v.rate/1200);const n=Math.min(due,v.payment);total+=n;due-=n}
 const html=`<article class="loan732"><header><b>${esc(d.n)}</b>${tag('Auto · '+v.rate+'% APR','good')}</header>${rideArt(id,col)}${tabs({36:'36 payments',60:'60 payments'},String(term),s=>{o.term=+s;redraw(true)})}<div class="stats">${stat('Down today',money(v.down))}${stat('Every 30 days',money(v.payment),'gold')}</div>${timeFact('Price',money(price))}${timeFact('Amount financed',money(v.initial))}${timeFact('Finance charge',money(total-v.initial))}${timeFact('Total with down payment',money(total+v.down))}${timeFact('First due',date732(G.day+30))}</article><p>AutoPay uses savings, then cash. Manage or pay off in Bank. Unpaid for 21 days: peaceful recovery may follow. Reinstatement costs the arrears plus $240. Sale after 14 days can leave a balance or refund.</p>${why?`<p class="gold">${esc(why)}</p>`:''}`;
 return panel('Vehicle financing','Palmera Trust · '+l.n,html,btn('Back',back)+btn('Review agreement',()=>buyRide(l,id,col,edition,term),'grow primary',!!why||!dealerAvailable(l),'file'),'narrow','money')
};
function accountsLink732(){
 const list=autoNotes732(),b=trust732(),late=list.filter(q=>q.missed).length;
 if(!list.length&&!b.history.length&&!b.balance)return '';
 const sub=b.balance?money(b.balance)+' remaining after sale':late?late+' past due · review collection status':list.length?list.length+' active · next '+date732(Math.min(...list.map(q=>q.due))):'Paid and closed accounts';
 return tile('money','Motor accounts',sub,()=>show('accounts732'),late||b.balance?tag('Review','gold'):'')
}
function payButton732(q,full){
 const n=full?q.owed:q.missed,value=n+(q.held?fee732:0),label=full?q.held?'Redeem':'Pay off':q.held?'Reinstate':'Catch up';
 if(!n||!full&&n===q.owed)return '';
 return btn(label+' · '+money(value),()=>confirmBox(label+'?',money(value)+' from savings and cash. '+(q.held?'Includes the recovery fee. Your vehicle will return to home storage.':'No prepayment penalty.'),()=>{
  if((full?q.owed:q.missed)===n&&value===n+(q.held?fee732:0)&&post732(q,n))toast('Payment received','var(--green)');back()
 },'Pay now'),full?'small':'small primary',G.cash+G.bank<value)
}
function note732(q){
 const c=asset732(q);if(!c)return '';
 const state=q.held?'Lender hold':pause732(q)?'Review':order732(q)?'Recovery order':q.missed?'Past due':'Current';
 const detail=q.held?'Sale '+date732(q.held+sale732)+'. Reclaim before that date. $240 fee included below. Personal items are on your home shelves.':pause732(q)?'Collection paused until '+date732(q.review)+'. Payments continue.':order732(q)?'Recovery authorized on an unattended vehicle. Pay arrears now to cancel.':q.missed?'Unpaid since '+date732(q.since??G.day)+'. Recovery possible '+date732((q.since??G.day)+grace732)+'.':'AutoPay draws on savings first, then cash. If off, use Bank when a payment comes due.';
 return `<section class="loan732 ${q.missed?'late732':''}"><header><b>${esc(CAR[c.type].n)}</b>${tag(state,q.missed?'gold':'good')}</header><small>${esc(plate62(c))} · ${q.rate}% APR</small>${timeFact('Balance',money(q.owed))}${q.held?timeFact('Recovery fee',money(fee732)):timeFact(date732(q.due)+' · installment',money(Math.min(q.owed+Math.floor(q.owed*q.rate/1200),q.payment)))}${q.missed?timeFact('Past due',money(q.missed)):''}<p>${detail}</p><div class="actions">${payButton732(q,false)}${payButton732(q,true)}${help732(q,false)}${q.held?'':btn('AutoPay · '+(q.auto?'On':'Off'),()=>{q.auto=!q.auto;saveTimer=39;redraw(true)},'small')}</div></section>`
}
V.accounts732=()=>{
 const b=trust732(),list=autoNotes732(),amount=Math.min(b.balance,G.bank+G.cash);
 let body=b.balance?`<section class="loan732 late732"><header><b>After-sale balance</b><b>${money(b.balance)}</b></header><p>Sale proceeds did not cover all costs. This balance is separate from household bills.</p>${btn('Pay · '+money(amount),()=>{if(amount&&amount<=b.balance&&jointPay(amount,'After-sale payment')){b.balance-=amount;log732('Paid '+money(amount)+' after sale.');redraw(true)}},'small',!amount)}</section>`:'';
 body+=list.map(note732).join('')||'<p>No open auto loans. Ask about financing at a showroom.</p>';
 if(b.history.length)body+='<h3>Account notices</h3>'+b.history.map(s=>`<p class="entry732">${esc(s)}</p>`).join('');
 return panel('Motor accounts','Palmera Trust · '+money(G.bank+G.cash)+' available',body,btn('Back',back,'grow')+btn('Showrooms',()=>mapLayerGo('motors'),'grow',false,'car'),'narrow','money')
};
function debug732(quick){
 const v=autoNotes732()[0],h=G.town.loan;
 const late=(q,d)=>{q.missed=Math.min(q.owed,q.payment);q.since=G.day-d;delete q.review;delete q.filed;q.notice=0};
 return group371('Loan servicing',v?vehicleTag(asset732(v))+' · '+money(v.owed)+(v.held?' · lender hold':''):'Finance a vehicle at a showroom to test collection.',action371(btn('Motor accounts',()=>show('accounts732'),'small',false,'money'),quick('Auto default',()=>{late(v,21);due732(v)},'clock',!v||!!v.held),quick('Attempt recovery',()=>{if(!recover732(v))toast('Requires an unattended vehicle in public.')},'car',!v||!order732(v)),quick('Mortgage filing',()=>{late(h,121);mortgageStatus732(h)},'home',!h||L[h.id]?.parcel?.type!=='house'),btn('Mortgage desk',()=>show('bank',{tab:'loan'}),'small',false,'file')))
}
