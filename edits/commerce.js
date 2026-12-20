// Additional save fields are optional; existing cash, savings, titles,
// fines, rent and income retain their original ledgers and transaction rules.
const funds=[['Port bonds','Lower swings',46,.05],['Palmera index','Moderate swings',76,.16],['Sunline growth','High swings',114,.34]];
const firmTypes={advocates:['Willow Legal Aid',0,3],lyle:['Lyle & Ward Law',65,6]};
function readTown(g,raw){
 const v=raw||{},loan=v.loan,legal={},business={};
 for(const id of g.house){const a=v.legal?.[id];if(a&&own(firmTypes,a.office))legal[id]={office:a.office,since:int(a.since),expires:int(a.expires),consulted:int(a.consulted)}}
 for(const [id,type] of Object.entries(g.property.deeds))if(type==='shop'&&v.business?.[id]){const b=v.business[id];business[id]={level:int(b.level,0,0,3),visit:int(b.visit),until:int(b.until)}}
 return {next:int(v.next),orders:readOrders(v.orders),texts:arr(v.texts).filter(t=>g.house.includes(t?.owner)&&own(g.people,t?.to)&&own(checkIns,t.kind)).slice(-32).map(t=>({to:t.to,owner:t.owner,kind:t.kind,at:num(t.at)})),
  accounts:arr(v.accounts).slice(-32).map(t=>({day:int(t?.day),label:text(t?.label,'Transfer',96),value:int(t?.value,0,-1e9,1e9)})),
  portfolio:funds.map((_,i)=>({shares:int(v.portfolio?.[i]?.shares,0,0,1e6),cost:num(v.portfolio?.[i]?.cost,0,0,1e9)})),business,legal,
  loan:loan&&own(g.property.deeds,loan.id)&&loan.owed>0?{id:loan.id,owed:int(loan.owed,1,1,1e7),payment:int(loan.payment,1,1,1e6),initial:int(loan.initial,loan.owed,1,1e7),missed:int(loan.missed,0,0,1e7),start:int(loan.start)}:null}
}
function bankChange(value,label){
 value=Math.round(value);if(!Number.isFinite(value)||G.bank+value<0)return false;if(!value)return true;
 G.bank+=value;const log=G.town.accounts;log.push({day:G.day,label,value});if(log.length>32)log.shift();saveTimer=38;hudTimer=0;return true
}
function jointPay(cost,label){
 if(cost<0||!Number.isFinite(cost)||G.bank+G.cash<cost)return false;
 const bank=Math.min(G.bank,cost);if(cost>bank&&!spend(cost-bank,label))return false;
 return bankChange(-bank,label)
}
const bankingOffice=()=>places.find(l=>l.template==='bank'&&(counterOpen(l)||!p.lot&&!p.ride&&distanceToLot(p,l)<7));
const atAgent=()=>isAgent(L[p.lot])&&counterOpen(L[p.lot]);
const loanOffice=()=>atAgent()||L[p.lot]?.template==='bank'&&counterOpen(L[p.lot]);
const atClosing=l=>atAgent()||!p.ride&&(p.lot===l.id&&!G.access?.forced||!p.lot&&distanceToLot(p,l)<8);
function atmTransfer(v){
 if(!bankingOffice()||!Number.isInteger(v)||!v||v>G.cash||-v>G.bank)return;
 const label=v>0?'Savings deposit':'Savings withdrawal';
 if(transact(-v,label)){bankChange(v,label);useHands('packUp');redraw(true)}
}
function accountRows(log){return log.length?[...log].reverse().map(e=>`<div class="listrow"><span>${esc(e.label??e.t)} <small>· D${e.day}</small></span><b class="${(e.value??e.v)>0?'good':'bad'}">${(e.value??e.v)>0?'+':'−'}${money(abs(e.value??e.v))}</b></div>`).join(''):'<p>No transactions recorded.</p>'}
function accountHome(o){
 const l=bankingOffice(),withdraw=o.direction==='out',max=Math.floor(withdraw?G.bank:G.cash);
 let html=`<div class="debit-panel"><div><small>PALMERA TRUST</small><strong>${money(G.bank)}</strong><span>Available savings</span></div><div class="debit-emblem"><i></i><i></i><i></i></div><div class="debit-meta"><span>Cash · ${money(G.cash)}</span><span>${esc(p.f.name)}</span></div></div>`;
 if(l){html+=`<div class="box transfer-box"><div class="between"><b>${l.n}</b>${tag(p.lot?'Teller':'ATM','good')}</div><div class="actions">${btn('Deposit',()=>{o.direction='in';o.amount='';redraw(true)},'small grow '+(!withdraw?'selected':''))}${btn('Withdraw',()=>{o.direction='out';o.amount='';redraw(true)},'small grow '+(withdraw?'selected':''))}</div><div class="actions">${[25,100,500].map(v=>btn(money(v),()=>atmTransfer(withdraw?-v:v),'small grow',v>max)).join('')}${btn('All · '+money(max),()=>atmTransfer(withdraw?-max:max),'small grow',!max)}</div><div class="money-entry">${input('Other amount',o.amount||'',v=>o.amount=v,9,'number')}${btn(withdraw?'Withdraw cash':'Deposit cash',()=>{const v=Number(o.amount);if(!Number.isInteger(v)||v<=0||v>max)return toast('Enter a whole amount up to '+money(max)+'.');o.amount='';atmTransfer(withdraw?-v:v)},'primary small',!max)}</div></div>`}
 else html+=tile('pin','Find a bank or ATM','Deposit or withdraw cash at any branch · outdoor ATMs open 24h',()=>mapLayerGo('banks'));
 html+='<div class="stack minor-stack">';
 if(G.bills)html+=tile('file','Pay household bills',money(G.bills)+' · savings first, then cash',()=>{if(G.bills&&jointPay(G.bills,'Outstanding bills'))G.bills=0;redraw(true)},'',G.cash+G.bank<G.bills);
 if(G.town.loan)html+=tile('home','Mortgage · '+money(G.town.loan.owed),L[G.town.loan.id].n+' · next '+money(nextPayment()),()=>{o.tab='loan';redraw()});
 html+=propertyLink()+billingLink()+'</div><p class="style-copy">Savings earn 0.3% per city day at midnight, rounded down. Cash is for in-person spending.</p>';
 return html+'<h3>Account activity</h3>'+tabs({savings:'Savings',cash:'Cash'},o.history||'savings',v=>{o.history=v;redraw(true)})+accountRows(o.history==='cash'?G.ledger:G.town.accounts)
}
// A reproducible fictional closing price. Reopening the app or reloading the
// same city day cannot produce a different quote.
function fundQuote(i,d=G.day){const [,,base,risk]=funds[i],t=d*.27+G.seed*.024+i*13;
 return Math.round(base*(1+risk*(sin(t)*.59+cos(t*.4)*.33+rng(G.seed*19+831*i+791*d)(-.47,.47))))
}
function fundGraph(i){
 const values=Array.from({length:12},(_,n)=>fundQuote(i,G.day-11+n)),high=Math.max(...values)+.8,low=Math.min(...values)-.8,col=values.at(-1)>=values[0]?'#7ce6b9':'#ffa17b';
 return `<svg class="fund-graph" viewBox="0 0 188 49" role="img" aria-label="Twelve closing quotes ending at ${money(values.at(-1))}"><path d="M0 6H188M0 24H188M0 42H188" stroke="#ffffff19" stroke-dasharray="4 4"/><polyline points="${values.map((v,n)=>(3+n*16.5)+','+(4+41*(high-v)/(high-low))).join(' ')}" stroke="${col}" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round" fill="none"/></svg>`
}
function tradeFund(i,n){
 const held=G.town.portfolio[i],price=fundQuote(i),cost=n*price+1;
 if(!Number.isInteger(n)||!n||n+held.shares<0||n+held.shares>1e6||cost>G.bank)return;
 const name=(n>0?'Buy ':'Sell ')+abs(n)+' · '+funds[i][0];
 confirmBox(name,(n>0?'Pay ':'Receive ')+money(abs(cost))+' from this trade, including the $1 fee. Trades settle in savings.',()=>{
  if(fundQuote(i)===price&&bankChange(-cost,name)){
   held.cost=n>0?held.cost+cost:held.cost*(held.shares+n)/held.shares;held.shares+=n;useHands('texting')
  }back()
 },n>0?'Buy':'Sell')
}
function investmentPanel(o){
 const positions=G.town.portfolio,value=positions.reduce((v,e,i)=>v+e.shares*fundQuote(i),0),delta=Math.round(value-positions.reduce((v,e)=>v+e.cost,0));
 let h=`<div class="stats">${stat('Savings',money(G.bank))}${stat('Fund value',money(value),'blue')}${stat('Open gain / loss',(delta>=0?'+':'−')+money(abs(delta)),delta>=0?'good':'bad')}</div>`;
 h+=tabs({funds:'Exchange',property:'Local projects'},o.market||'funds',v=>{o.market=v;redraw()});
 if(o.market==='property')return h+`<p>Cash investments. Payouts arrive at midnight. Sell back for 80% of cost.</p>${investments.map(([n,c,v],i)=>`<div class="listrow"><div><b>${n}</b><br><small>+${money(v)} / day</small></div>${G.estates.includes(i)?btn('Sell '+money(c*.8),()=>{G.estates=G.estates.filter(j=>j!==i);transact(c*.8,'Project sale');redraw(true)},'small'):btn('Buy '+money(c),()=>{if(!G.estates.includes(i)&&spend(c,n)){G.estates.push(i);badge('Property owner');redraw(true)}},'small',G.cash<c)}</div>`).join('')}<div class="stack minor-stack">${tile('job','Businesses for sale','Visit an address or a real estate agent',()=>mapLayerGo('businesses'))}</div>`;
 h+='<p>Trade from savings. Quotes change at midnight. These city funds can lose value. $1 fee per trade.</p>';
 return h+funds.map(([n,risk],i)=>{const {shares}=positions[i],v=fundQuote(i),daily=v-fundQuote(i,G.day-1);return `<div class="box fund-row"><div class="between"><div><strong>${n}</strong><small>${risk} · 12 days</small></div>${fundGraph(i)}</div><div class="between"><b>${money(v)} <small class="${daily>=0?'good':'bad'}">${daily>=0?'+':'−'}${money(abs(daily))} today</small></b><small>${shares} held · ${money(shares*v)}</small></div><div class="actions">${[1,5].map(q=>btn('Buy '+q,()=>tradeFund(i,q),'small grow',v*q+1>G.bank)).join('')}${btn('Sell 1',()=>tradeFund(i,-1),'small grow',!shares)}${shares>1?btn('Sell all',()=>tradeFund(i,-shares),'small'):''}</div></div>`}).join('')
}
const nextPayment=()=>{const q=G.town.loan;return q?Math.min(q.owed,q.payment+q.missed):0};
const mortgageCost=()=>Math.max(0,nextPayment()-G.bank-Math.floor(G.bank*.003));
function payLoan(v,auto=false){
 const q=G.town.loan;if(!q||v<=0||v>q.owed||!jointPay(v,'Mortgage · '+L[q.id].n))return;
 q.owed-=v;q.missed=Math.min(q.owed,Math.max(0,q.missed-v));
 if(!q.owed){G.town.loan=null;msg('Palmera Trust','Mortgage paid off · '+L[q.id].n+'. Your title is clear.')}
 saveTimer=38;if(!auto)redraw(true)
}
function collectMortgage(){
 const q=G.town.loan;if(!q)return;
 const bill=nextPayment(),paid=Math.min(bill,G.cash+G.bank);payLoan(paid,true);
 if(bill>paid){q.missed=bill-paid;msg('Palmera Trust','Mortgage shortfall · '+money(q.missed)+' carried forward. Review the loan in Bank.');stress(5)}
}
function mortgageTerms(l){
 const down=Math.ceil(l.parcel.price*.25),borrow=l.parcel.price-down,fee=Math.ceil(borrow*.08),owed=borrow+fee,payment=Math.ceil(owed/28);
 return {id:l.id,down,borrow,fee,owed,initial:owed,payment,missed:0,start:G.day}
}
function financeDeed(l){
 if(G.town.loan||ownership(l)||!l?.parcel||!loanOffice()||G.access?.forced)return;
 const q=mortgageTerms(l);if(q.down>G.cash+G.bank)return;
 confirmBox('Sign financing agreement?',l.n+'. Pay '+money(q.down)+' now, then up to '+money(q.payment)+' at midnight for 28 days. Total including finance charge: '+money(q.down+q.owed)+'. Savings are used first, then cash.',()=>{
  if(!loanOffice()||G.town.loan||ownership(l)||!jointPay(q.down,'Down payment · '+l.n))return back();
  G.town.loan=q;G.property.deeds[l.id]=l.parcel.type;badge('Property owner');msg('Palmera Trust','Financed '+l.n+'. Your first payment is due at midnight.');propertyUpdate(l)
 },'Sign & pay')
}
function loanPage(){
 const q=G.town.loan,l=L[q?.id];let html='';
 if(q){
  const v=nextPayment(),available=Math.min(q.owed,G.cash+G.bank);
  html+=`<div class="box"><h2>${esc(l.n)}</h2>${bar('Repaid',100*(1-q.owed/q.initial))}${timeFact('Balance',money(q.owed))}${timeFact('Next midnight',money(v))}${timeFact('Past due',money(q.missed))}${timeFact('Savings + cash',money(G.cash+G.bank))}<div class="actions">${btn('View deed',()=>show('deed',{id:l.id}),'small')}${btn(available===q.owed?'Pay off · '+money(available):'Extra payment · '+money(Math.min(available,q.payment)),()=>{const n=available===q.owed?available:Math.min(available,q.payment);confirmBox('Pay '+money(n)+'?', 'Reduce what you owe. Extra payments shorten the term but do not skip tonight’s payment unless paid off.',()=>{payLoan(n,true);back()},'Pay')},'primary small',!available)}</div></div>`
 }else html+=`<div class="box"><h2>Finance a property</h2><p>One active mortgage per household. Choose a home, business or vacant property, then visit a branch or real estate agent to sign.</p>${timeFact('Down payment','25%')}${timeFact('Finance charge','8% of amount borrowed')}${timeFact('Term','28 city days')}</div>`;
 return html+`<p>Payments come from savings first, then cash. Unpaid amounts carry forward. A mortgaged property cannot be sold until paid off.</p><div class="stack">${propertyLink()}${tile('pin','Find a real estate agent','Quay Estates or Laurel Realty',()=>mapLayerGo('agents'))}</div>`
}
V.bank=o=>{
 const t=o.tab||'account';return panel('Palmera Trust','Household banking · Day '+G.day,tabs({account:'Account',markets:'Invest',loan:'Mortgage',budget:'Budget'},t,v=>{o.tab=v;redraw()})+(t==='account'?accountHome(o):t==='loan'?loanPage():t==='budget'?`<div class="stats">${stat('Cash',money(G.cash))}${stat('Bills',money(G.bills))}${stat('Income / day',money(dailyIncome()),'good')}</div>`+budgetView():investmentPanel(o)),btn('Back',back)+btn('Branches',()=>mapLayerGo('banks'),'grow',false,'pin')+btn('Property',()=>show('property'),'grow',false,'key'),'narrow','money')
};
function agentLink(owned,group){
 const layer=({shop:'businesses',house:'homes',empty:'shells'})[group]||'sale';
 return `<div class="actions estate-links">${!owned?btn('Map listings',()=>mapLayerGo(layer),'small grow',false,'map'):''}${btn('Real estate agents',()=>mapLayerGo('agents'),'small grow',false,'user')}${btn('Mortgage',()=>show('bank',{tab:'loan'}),'small grow',false,'key')}</div>`
}
function offerActions(l){
 const h=atClosing(l),sign=loanOffice(),q=mortgageTerms(l),cash=G.cash>=l.parcel.price;
 return `<div class="box offer-box"><div class="between"><b>Asking price</b><strong>${money(l.parcel.price)}</strong></div><p>${h?'Cash closing · '+money(G.cash)+' available.':'Visit the address or an agent to buy in cash.'}</p>${h?btn('Buy · '+money(l.parcel.price),()=>titleTrade(l,l.parcel.type),'primary fill',!cash):btn('Find an agent',()=>mapLayerGo('agents'),'fill',false,'pin')}<hr><h3>Finance instead</h3>${timeFact('Down today',money(q.down))}${timeFact('28 payments of up to',money(q.payment))}${timeFact('Total with fee',money(q.down+q.owed))}<p>${G.town.loan?'Pay off your current mortgage first.':sign?'Use savings and cash to cover the down payment.':'Sign at an open bank or real estate office.'}</p>${G.town.loan?btn('View mortgage',()=>show('bank',{tab:'loan'}),'fill'):sign?btn('Finance · '+money(q.down)+' down',()=>financeDeed(l),'primary fill',G.cash+G.bank<q.down):btn('Find a bank',()=>mapLayerGo('banks'),'fill',false,'money')}</div>`
}
function shopYield(l){const b=G.town?.business?.[l.id];return 1+(b?.level||0)*.12+(b?.until>=G.day?.18:0)}
function manageBusiness(l,upgrade){
 const b=G.town.business[l.id]??={level:0,visit:0,until:0},cost=upgrade?250+b.level*190:0;
 if(ownership(l)!=='shop'||!counterOpen(l)||(upgrade?b.level>=3:b.visit===G.day))return;
 perform(upgrade?'garageWork':'notes',upgrade?'Improve the premises':'Review with staff',1,cost,()=>{
  if(ownership(l)!=='shop'||!counterOpen(l))return;
  if(upgrade){if(b.level>=3||!spend(cost,'Store improvements'))return;b.level++;skill('mechanic',.32)}else{if(b.visit===G.day)return;b.visit=G.day;b.until=G.day+2;skill('social',.42)}
  advance(1);msg(l.n,'Projected next payout: '+money(rentalReturn(l))+'.');toast('Business updated.','var(--green)');saveTimer=38
 })
}
function closingPanel(l){
 let h=G.town.loan?.id===l.id?tile('money','Mortgage · '+money(G.town.loan.owed),'Pay off before selling',()=>show('bank',{tab:'loan'})):'';
 if(ownership(l)==='shop'){
  const b=G.town.business[l.id]||{level:0},here=counterOpen(l),cost=250+b.level*190;
  h+=`<div class="box"><div class="between"><b>Manage business</b>${tag('Level '+b.level+'/3','good')}</div><p>Review staffing for an 18% bonus on the next two payouts. Each property upgrade adds 12% permanently.</p>${b.until>=G.day?tag('Staff boost through day '+b.until,'good'):''}${here?`<div class="actions">${btn('Staff meeting · 1h',()=>manageBusiness(l,false),'small',b.visit===G.day)}${btn('Upgrade · '+money(cost),()=>manageBusiness(l,true),'small',b.level>=3||G.cash<cost)}</div>`:btn('Visit during business hours',()=>openMap(l.id),'fill',false,'pin')}</div>`
 }
 return h
}
function lawLink(){return tile('scales','Legal services','Counsel, payment extensions and representation',()=>show('legal'))}
function currentLawyer(){const r=G.town.legal[p.id];return r?.expires>=G.day?r:null}
function representation(d){const r=currentLawyer();return `<div class="note">${r?'Your lawyer: '+firmTypes[r.office][0]+'. '+(r.office==='lyle'?'Fee review and six extra days to pay.':'Three extra days to pay.'):'A public defender is assigned at no charge.'} Representation does not determine the verdict.</div>`}
function applyRepresentation(d){
 const r=currentLawyer();if(!r||!d.fee)return;
 d.grace=firmTypes[r.office][2];if(r.office==='lyle')d.fee=Math.round(d.fee*.75);
 recordCase('Counsel',L[r.office].n,'Payment terms filed · '+d.grace+' additional days');delete G.town.legal[p.id]
}
const lawOffice=()=>L[p.lot]?.desk==='law'&&counterOpen(L[p.lot]);
function consultLaw(l,fine=null){
 const [name,cost,grace]=firmTypes[l.id],retainer=fine?0:cost;
 if(!lawOffice()||l!==L[p.lot])return;
 perform('notes',fine?'Review payment deadline':'Legal consultation',.5,retainer,()=>{
  if(!lawOffice())return;
  if(fine){if(!G.fines.includes(fine)||fine.paid||fine.extension||fine.late)return;
   fine.extension=true;fine.due+=grace;recordCase('Payment plan',fine.name,'Extended to day '+fine.due);msg(name,'Extension approved. '+fine.name+' · pay by day '+fine.due+'.')
  }else{
   if(currentLawyer()||retainer&&!spend(retainer,'Retainer · '+name))return;
   G.town.legal[p.id]={office:l.id,since:G.day,expires:G.day+13};msg(name,'Representation in place through day '+(G.day+13)+'. One case with fees is covered.');recordCase('Consultation',name,'Retained for 14 days')
  }
  stress(-9);advance(.5);toast('Consultation complete.','var(--green)');saveTimer=39
 })
}
V.legal=()=>{
 const advisor=currentLawyer(),unpaid=G.fines.filter(f=>!f.paid),here=lawOffice()&&L[p.lot];
 const options=Object.entries(firmTypes).map(([id,[name,fee,grace]])=>{
  const l=L[id];return `<div class="box counsel-card"><div class="between"><b>${name}</b>${tag(fee?money(fee):'Free','good')}</div><small>${hoursLabel(l)} · ${district(l.x,l.z)}</small><p>${id==='lyle'?'Private representation · 25% court fee reduction and ':'Community legal services · '}${grace} extra days to pay the next court order.</p>${here===l?btn(advisor?'Already represented':'Retain · 30 min',()=>consultLaw(l),'primary fill',!!advisor||G.cash<fee):btn('Find office',()=>openMap(id),'small',false,'pin')}</div>`
 }).join('');
 const head=advisor?`<div class="note">Your lawyer · <b>${L[advisor.office].n}</b><br>Retained through day ${advisor.expires}.</div>`:'<p>A public defender is always available in court. For extra support, visit an office and retain counsel for one case in the next 14 days. No office guarantees a verdict.</p>';
 const bills=unpaid.map(f=>`<div class="listrow"><div><b>${esc(f.name)} · ${money(f.amount)}</b><br><small>Day ${f.due} · ${f.late?'Overdue':f.extension?'Extended':'Eligible for review'}</small></div>${here?btn('Extend',()=>consultLaw(here,f),'small',f.late||f.extension):''}</div>`).join('');
 return panel('Legal services','Court & civil matters · '+money(G.cash),head+options+(unpaid.length?`<h3>Payment reviews</h3><p>Ask in person for a single deadline extension per outstanding fine, before it becomes overdue. Reviews take 30 minutes.</p>${bills}`:'')+`<div class="stack minor-stack">${tile('file','Court register','Hearings & outcomes',()=>show('docket'))}${tile('money','Pay fines',unpaid.length+' outstanding',()=>show('reports',{tab:'account'}))}</div>`,btn('Back',back)+btn('Lawyers on map',()=>mapLayerGo('counsel'),'primary',false,'map'),'narrow','scales')
};
