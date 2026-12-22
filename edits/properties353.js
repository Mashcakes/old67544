// One portfolio, based on real deeds, account balances, work schedules and
// the existing trip book. These views never post an expense or generate rent.
const tabs353=[['mine','Portfolio','home'],['market','Explore','search'],['trade','Business','job'],['stars','Saved','star']];
const owned353=()=>{const lease=leased352();return [...ownedLots(),...(lease?[L[lease.id]]:[])]};
const homeCharge353=()=>G.flags.rent?homeRate():0;
function alerts353(){
 if(!G?.town||!p)return 0;
 const mortgage=G.town.loan?.missed?1:0;
 return mortgage+Object.values(G.ops352?.units||{}).filter(v=>v.stock<1||v.quality<30||v.lease&&v.end===G.day||v.lock?.note==='Payroll shortfall').length
}
function offline353(u){
 return frame305(u,'prop353 form317',bar317(u,'Properties')+`<div class="scroll305"><div class="page352"><article class="block352"><h3>Computer offline</h3><p>Connect this computer to review listings or manage business accounts. Your deeds and statements are still on file.</p>${btn352('Check connection',()=>redraw(),'primary352')}${btn352('Computer settings',()=>show('system83',{pc:true}))}</article></div></div>`)
}
function deviceLink353(){
 return tile('home','Properties','Portfolio, saved places & business accounts',()=>workspace83()?show('properties353',{pc:true}):launchDownload('Property'))
}
function propertyLinks353(l){
 const saved=bookOfTrips().saved.includes(l.id);
 return `<div class="actions">${btn(saved?'Saved':'Save location',()=>{toggleFavorite(l.id);redraw(true)},'small grow'+(saved?' selected':''),false,'star')}${btn('Properties',()=>open353(l),'small grow',false,'home')}</div>`
}
function open353(l=null,tab='mine'){
 const pc=!!workspace83();if(!pc&&!appOn('Property'))return launchDownload('Property');
 if(l&&(l.parcel||l.id===homeId()))return show('asset353',{id:l.id,pc});
 show('properties353',{tab,pc})
}
const address353=l=>location311(l)||l.desc||district(l.x,l.z);
const name353=l=>l.n;
const saved353=()=>bookOfTrips().saved.map(id=>L[id]).filter(l=>l&&publicStop(l));
function kind353(l){
 const v=operation352(l);return l.id===homeId()?'Home':v?.lease?'Counter lease':v?'Managed shop':ownership(l)?useName[ownership(l)]:l.parcel?useName[l.parcel.type]:l.private?'Address':'Place'
}
function listing353(l,mode){
 const home=l.id===homeId(),title=ownership(l),v=operation352(l),spot=l.parcel,trade=mode==='trade',saved=bookOfTrips().saved.includes(l.id);
 const area=spot?.area||district(l.x,l.z),addr=address353(l),name=name353(l);
 const market=!home&&spot&&!title&&!v,icon=home?'key':!spot?'pin':(title||spot.type)==='shop'?'job':(title||spot.type)==='empty'?'build':'home';
 const badge=trade&&market?money(estimate352(l).total):market?money(spot.price):v?money(v.till):title&&title!=='house'&&title!=='empty'?money(rentalReturn(l)):home?money(homeCharge353()):'';
 const note=trade&&market?'to start':market?kind353(l):v?'in till':title&&title!=='house'&&title!=='empty'?'payout':home?'per day':kind353(l);
 const first=trade?sector352(l)[0]:area;
 const line=v?(v.lease?'Through '+short227(v.end):'Owned')+' · '+v.stock+' in stock':mode==='stars'?first:market&&!trade?money(mortgageTerms(l).down)+' down':area;
 const terms=foldText([l.n,name,addr,area,l.desc,l.template,kind353(l),trade?sector352(l)[0]:'',saved?'saved':''].join(' '));
 return `<button class="listing353 ${icon}" data-lot353="${l.id}" data-find317="${esc(terms)}" ${action(()=>spot||home?open353(l):openMap(l.id))}><i>${ic(icon,19)}</i><span><b>${esc(name)}</b><small>${esc(line)}</small></span><span class="price353">${badge?`<b>${badge}</b>`:''}<small>${esc(note)}</small></span>${ic('right',14)}</button>`
}
function rowSet353(rows,mode){
 return `<div class="rows353">${rows.map(l=>listing353(l,mode)).join('')}</div>`
}
function switch353(o,tab){
 o.tab=tab;o.find317='';o.offset317=0;o.ready=false;o.low=tab==='trade';redraw()
}
function statement353(){
 const mortgage=nextPayment(),charge=homeCharge353(),income=titleIncome(),loan=G.town.loan;
 const toLoan=()=>show('bank',{tab:'loan'});
 return `<article class="block352"><div class="between352"><h3>Tonight’s estimate</h3><span class="flag352">${short227(G.day)}</span></div><div class="balances353">${line352('Property payouts',money(income))}${line352(homeLot().parcel?'Primary upkeep':'Apartment rent',money(charge))}${loan?line352('Mortgage due',money(mortgage)):''}</div><div class="sep352">${line352('Net at midnight',amount352(income-charge-mortgage))}</div><small>Before utilities and other household bills. Sales can change until closing.</small>${loan?`<p class="${loan.missed?'warn352':''}">${esc(L[loan.id].n)} · ${money(loan.owed)} owed${loan.missed?' · '+money(loan.missed)+' past due':''}</p>${btn352('Loan & payments',toLoan,'',false,'money')}`:''}</article>`
}
function portfolio353(o){
 const h=homeLot(),owned=owned353(),business=owned.filter(l=>suitable352(l)),home=ownership(h)==='house';
 const total=ownedLots().reduce((s,l)=>s+marketValue(l)-debt91(l),0);
 const overview=band352(h,home?'Primary home':'Renting · '+money(homeCharge353())+'/day',esc(h.n),esc(address353(h)));
 const list=owned.filter(l=>l!==h);
 return overview+`<div class="actions353">${btn352('My home',()=>open353(h),'primary352',false,'home')}${btn352('Browse listings',()=>switch353(o,'market'),'',false,'search')}</div>`+
 `<div class="pair353">${statement353()}<article class="block352"><div class="between352"><h3>Holdings</h3><strong>${amount352(total)}</strong></div><small>Estimated equity before closing costs</small><div class="stats352"><div><b>${ownedLots().length}</b><small>Deeds</small></div><div><b>${owned.filter(l=>ownership(l)==='let').length}</b><small>Rentals</small></div><div><b>${business.length}</b><small>Businesses</small></div></div>${list.length?rowSet353(list,'mine'):'<p>Compare homes or start with a seven-day counter lease. Leasing does not transfer ownership.</p>'}${btn352(business.length?'My businesses':'Find a business',()=>switch353(o,'trade'),'',false,'job')}</article></div>`
}
function browse353(o,tab){
 const trade=tab==='trade',star=tab==='stars',group=o.kind||'house',cash=G.cash+G.bank,here=outside();
 const lease=leased352(),active=trade?owned353().filter(l=>suitable352(l)):[];
 const sortKey=l=>o.low?trade?estimate352(l).total:l.parcel.price:dist(here,l);
 const eligible=l=>trade?!lease&&estimate352(l).total<=cash:G.cash>=l.parcel.price||!G.town.loan&&cash>=mortgageTerms(l).down;
 const list=star?saved353():parcels.filter(l=>!ownership(l)&&!operation352(l)&&(trade?suitable352(l):l.parcel.type===group)&&(!o.ready||eligible(l))).map(l=>({l,n:sortKey(l)})).sort((a,b)=>a.n-b.n).map(t=>t.l);
 const choose=k=>{o.kind=k;o.find317='';o.offset317=0;redraw()};
 const pick=trade||star?'':`<div class="choices352" aria-label="Listing type">${[['house','Homes'],['shop','Businesses'],['empty','Vacant']].map(([k,label])=>`<button aria-pressed="${k===group}" ${action(()=>choose(k))}>${label}</button>`).join('')}</div>`;
 const sort=star?'':`<div class="filters353"><button aria-pressed="${!!o.ready}" ${action(()=>{o.ready=!o.ready;redraw()})}>${ic(o.ready?'check':'money',15)}${trade?'Can start':'Within reach'}</button><button ${action(()=>{o.low=!o.low;redraw()})}>${ic('shuffle',15)}${o.low?'Lowest price':'Nearest'}</button></div>`;
 const top=star?`<h3>Saved locations</h3><p>Shared with ${mapName160()} and Vylo. Open a listing to compare it, or choose a stop for directions.</p>`:trade?`<h3>${active.length?'Your businesses':'Run a local business'}</h3>${active.length?rowSet353(active,'mine'):'<p>Set prices, schedule staff and cover shifts. Start with a counter lease or buy a storefront.</p>'}<p>${lease?'One lease at a time. End your agreement in Books before signing another.':'Lease prices include seven days, supplies and operating cash. Property purchases are in Explore.'}</p>`:`<div class="between352"><h3>For sale</h3><span class="flag352">${money(cash)} available</span></div>${pick}<small>${G.town.loan?'One active mortgage. Within reach shows cash purchases only.':'Within reach includes cash purchases or a down payment using cash and savings.'}</small>`;
 const blank=star?'No locations saved yet. Star a place in Maps or save a property here.':o.ready?'No matches in this budget. Try turning off the budget filter.':'No matches. Try another name or neighborhood.';
 const layer=star?'all':trade?'businesses':({shop:'businesses',house:'homes',empty:'shells'})[group];
 const map=btn352('View map',()=>mapLayerGo(layer),'',false,'map');
 return `<section class="block352 browse353">${top}${sort}${search317(star?'Search saved places':'Address, district or name',o)}</section><div class="between352 total353"><h3><span id="count317">${list.length}</span> ${trade?'counter leases':star?'saved':'listings'}</h3>${map}</div><article class="block352 results353">${rowSet353(list,tab)}<p id="nothing317">${esc(blank)}</p></article>`
}
function detail353(l){
 const use=ownership(l),home=l.id===homeId(),spec=l.parcel,store=suitable352(l),v=operation352(l),saved=bookOfTrips().saved.includes(l.id);
 const top=band352(l,esc(kind353(l))+' · '+esc(district(l.x,l.z)),esc(l.n),esc(address353(l)));
 const book=()=>{toggleFavorite(l.id);redraw(true)};
 const actions=`<div class="actions353">${btn352(saved?'Saved':'Save location',book,saved?'primary352':'',false,'star')}${btn352('Map',()=>openMap(l.id),'',false,'map')}${btn352('GPS',()=>pinLocation(l),'',false,'pin')}</div>`;
 const deed=()=>show('deed',{id:l.id});
 let heading,info,go='';
 if(home&&!spec){heading='Apartment rental';info=line352('Daily rent',money(homeCharge353()))+'<p>Your current home. Buy a property to move in, or visit to furnish your apartment.</p>';go=btn352(p.lot===l.id?'Build & Buy':'Go home',()=>p.lot===l.id?openBuild():openMap(l.id),'primary352',false,'home')}
 else if(use){
  heading=home?'Primary home':useName[use];
  info=line352('Value',money(marketValue(l)))+line352('Debt',money(debt91(l)))+line352('Net sale after fees',amount352(netSale91(l)));
  if(use==='house'||use==='let')info+=line352(home?'Home upkeep':use==='let'?'Rent per day':'Potential rent',money(home?homeCharge353():rentalReturn(l,'let')));
  if(use==='empty')info+=line352('Convert to loft',money(fitCost.house))+line352('Fit out shop',money(fitCost.shop));
  if(use==='shop')info+=line352('Expected payout',money(rentalReturn(l)));
  info+='<p>'+({let:'Rented out. The tenant has exclusive use.',house:home?'Move first to sell or rent out this home.':'Make this your home, rent it out or sell it.',empty:'Convert the space before collecting income.',shop:v?'Direct management replaces passive payouts.':'Staff run this business until you take over.'})[use]+'</p>';
  go=btn352('Manage property',deed,'primary352',false,'key')+(debt91(l)?btn352('Make a payment',()=>show('bank',{tab:'loan'}),'',false,'money'):'')
 }else if(v){heading='Leased counter';info=line352('Lease ends',short227(v.end))+line352('Prepaid fee',money(v.fee))+line352('Net to date',amount352(v.profit-v.expenses-v.fee))+'<p>The building is not part of your lease.</p>';go=btn352('Property details',deed)}
 else{
  heading='Asking price · '+money(spec.price);const q=mortgageTerms(l);
  info=line352('Down payment',money(q.down))+line352('Loan',money(q.borrow))+line352('Per night',money(q.payment))+line352('Cash + savings',money(G.cash+G.bank));
  if(spec.type==='house')info+=line352('Potential rent',money(rentalReturn(l,'let'))+'/day');
  info+=`<p>${G.town.loan?'Pay off the current mortgage to use financing again.':'Sign in person at an open bank or real estate office.'} For a cash purchase, visit the address or an agent.</p>`;
  go=btn352('Purchase options',deed,'primary352',false,'key')+btn352('Find agent',()=>mapLayerGo('agents'),'',false,'pin')
 }
 const card=`<article class="block352"><h3>${heading}</h3>${info}<div class="commands352">${go}</div></article>`;
 let side='';
 if(store){
  const q=estimate352(l),h=openHour352(l);
  const rows=v?line352('Working cash',money(v.till))+line352('Available stock',v.stock)+line352('Equipment',v.quality+'%')+line352('Midnight payout',money(closing352(l).payout)):line352(use?'Takeover cost':'Lease + opening costs',money(q.total));
  side=`<article class="block352"><h3>${sector352(l)[0]}</h3><p>${usClock44(h)} – ${usClock44(h+4)} · ${v?'Direct management':use?'Take over from staff':'Seven trading days'}</p>${rows}<div class="commands352">${btn352(v?'Business desk':use?'Run this business':'Review lease',()=>show('office352',{id:l.id}),'primary352',false,'job')}</div></article>`
 }
 if(!store&&spec){
  const copy=()=>editor228(null,0,{title:l.n,body:`${address353(l)} · ${spec.area}\n${kind353(l)} · ${money(marketValue(l))}\n${use?'Estimated net sale: '+amount352(netSale91(l)):'Down: '+money(mortgageTerms(l).down)+' · Nightly: '+money(mortgageTerms(l).payment)}\n${short227(G.day,true)}`,color:2});
  side=`<article class="block352"><h3>Notes & planning</h3><p>Keep an estimate to compare with another property.</p>${btn352('Copy to Jotpad',copy,'',false,'file')}</article>`
 }
 return top+actions+`<div class="pair353">${card}${side}</div>`
}
V.asset353=o=>{
 const l=L[o.id];if(!l||!(l.parcel||o.id===homeId())||!publicStop(l))return panel('Location unavailable','Properties','',btn('Back',back));
 return frame352(o,'prop353','Properties',detail353(l))
};
V.properties353=o=>{
 const k=o.tab||'mine',footer=simpleTabs352(tabs353,k,x=>switch353(o,x),'Properties');
 return frame352(o,'prop353','Properties',k==='mine'?portfolio353(o):browse353(o,k),footer)
};
