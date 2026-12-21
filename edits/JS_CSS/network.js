// Role, consigned goods and commitments belong to the active adult. Retail locations
// remain public; a private storefront is a layer on a building, never a new public POI.
const syndicates=[
 {key:'redline',name:'Redline',lead:'walt',base:'walt',col:'#ff915c',districts:['Old Quarter','Market Row'],pitch:'Walt’s auto crew. He remembers who keeps their word.',quote:'I’ll give you a first job. If you say you’ll be there, be there. You can walk away any time.',shop:'laundry',stall:'The Spin Room',special:'Salvage parts',icon:'tool',baseCost:66,alias:'Nico',mark:'M7 10h22L18 22h10L6 36l7-12H5l10-9H7z'},
 {key:'bloom',name:'Night Bloom',lead:'rory',base:'sol',col:'#cb9afa',districts:['Little Sol','Northgate'],pitch:'Rory’s nightlife circle. Everyone here knows someone.',quote:'I care about the people in this room. If you bring trouble to our door, you’ll lose more than a few bookings.',shop:'mercado',stall:'Side B',special:'Bootleg vinyl',icon:'music',baseCost:42,alias:'Jo',mark:'M19 3l4 11 12-3-9 9 9 9-12-3-4 11-4-11-12 3 9-9-9-9 12 3z'},
 {key:'breakwater',name:'Breakwater',lead:'cass',base:'cannery',col:'#5edac7',districts:['Cannery Point','Harbor Row'],pitch:'Cass’s dockside syndicate. A tight crew with a long memory.',quote:'There’s no guaranteed payday. You take a deal, you take the risk. Don’t spend the rent on a promise.',shop:'harbor',stall:'Low Tide',special:'Replica watches',icon:'clock',baseCost:87,alias:'Fern',mark:'M3 13 18 5l15 8-15 8zm0 5 15 8 15-8v6l-15 8-15-8zm7 13 8 4 8-4-8 8z'}
];
const dealBuyers=[['Marlow','arcade'],['Sid','paint'],['Toni','diner'],['Bex','club'],['Jules','studio'],['Ari','nightmart'],['Lee','export'],['Rae','bodega'],['Drew','cantina']];
const crewIndex=k=>syndicates.findIndex(c=>c.key===k);
const memberFile=(a=p)=>G?.network?.members[a?.id]||null;
const crewOf=(a=p)=>syndicates[crewIndex(memberFile(a)?.key)];
const orgRank=m=>m.rep>=75?2:m.rep>=38?1:0;
const rankName=m=>['Associate','Regular','Partner'][orgRank(m)];
const stockTotal=m=>m?m.goods.reduce((n,v)=>n+v,0):0;
const marketAt=id=>memberFile()?syndicates.find(c=>c.shop===id):null;
const dealPlace=d=>L[dealBuyers[d.buyer][1]];
const meetPlace=c=>L[c.base];
const insideOpen=l=>p.lot===l.id&&serviceOpen(l)&&!G.access?.forced&&!p.ride&&!G.heat&&!G.rideJob&&!exchange&&!G.task?.time&&!G.over;
const daySeed=(day,n)=>rng(G.seed*871+day*29373+n*15131);
const threeValues=(v,f=0,limit=99)=>syndicates.map((c,i)=>int(v?.[i],f,0,limit));
function networkState(v,g){
 const data={members:{},district:threeValues(v?.district,10,100),shelves:[],restock:0};
 if(!g||!v)return data;
 if(v.restock===g.day){data.restock=g.day;data.shelves=syndicates.map((_,i)=>threeValues(v.shelves?.[i],2,20))}
 for(const id of g.house){
  const prev=v.members?.[id];if(crewIndex(prev?.key)<0)continue;
  const m=data.members[id]={key:prev.key,joined:int(prev.joined,g.day,1,g.day),rep:int(prev.rep,20,0,100),completed:int(prev.completed),receipts:int(prev.receipts),spent:int(prev.spent),goods:threeValues(prev.goods,0,12),seen:threeValues(prev.seen,0,g.day),notes:arr(prev.notes).slice(-12).map(n=>text(n,'',138)),order:null};
  const d=prev.order;if(d&&Number.isInteger(d.buyer)&&dealBuyers[d.buyer])m.order={slot:int(d.slot,0,0,2),buyer:d.buyer,item:int(d.item,0,0,2),count:int(d.count,1,1,4),pay:int(d.pay,100,1,1400),due:num(d.due),counter:!!d.counter,reminded:!!d.reminded,answer:text(d.answer,'',130)}
 }
 return data
}
function crewTerritory(name){
 if(name==='Downtown'){
  const v=G.network.district,first=Math.max(...v);return v.filter(x=>x===first).length===1?syndicates[v.indexOf(first)]:null
 }
 return syndicates.find(c=>c.districts.includes(name))
}
function crewHistory(m,n){m.notes.unshift('D'+G.day+' · '+clock(G.h)+' / '+n);m.notes=m.notes.slice(0,12)}
function orgNews(m,delta){
 const rank=orgRank(m);m.rep=cl(m.rep+delta,0,100);
 if(m===memberFile()&&orgRank(m)!==rank){const name=crewOf().name;msg(name,'Your standing has changed. You’re now a '+rankName(m)+'.');toast(name+' · '+rankName(m),'var(--gold)')}
}
function marketClock(){
 const s=G.network;if(s.restock===G.day)return;
 const r=daySeed(G.day,51);s.restock=G.day;s.shelves=syndicates.map((c,i)=>syndicates.map((k,j)=>Math.floor(r(2,5))+(i===j?3:0)))
}
function crewDay(){
 const r=daySeed(G.day,52),s=G.network;
 s.district=s.district.map(n=>cl(Math.round(n*.77+r(1,6)),0,100));marketClock()
}
// Street exchanges draw from the same daily supply as in-person trades.
function localExchange(e){
 if(!['Illicit exchange','Stolen goods sale','Counterfeit sale'].includes(e.kind))return;
 marketClock();const s=G.network,c=crewTerritory(e.area)||pick(syndicates),i=crewIndex(c.key);
 const row=s.shelves[i],item=row[i]?i:row.findIndex(n=>n>0);if(item<0)return;
 row[item]--;s.district[i]=Math.min(100,s.district[i]+2);e.affiliation=c.key;
 if(e.witnessed&&memberFile())crewHistory(memberFile(),c.name+' traded in '+e.area+'. '+c.stall+' has '+row[item]+' × '+syndicates[item].special+' left.')
}
function clearOrder(m){
 const d=m.order;if(!d)return;
 if(m===memberFile()&&G.pin&&[dealPlace(d).id,syndicates[d.item].shop].includes(G.pin.id))G.pin=null;
 m.order=null;hudTimer=0
}
function crewDeadlines(){
 for(let id of G.house){
  const m=G.network.members[id],d=m?.order;if(!d)continue;
  const left=d.due-now(),who=dealBuyers[d.buyer][0];
  if(left<=0){
   crewHistory(m,'Missed a meeting with '+who+'. Standing −6.');clearOrder(m);orgNews(m,-6);
   if(id===p.id){const a=orgContact(crewOf());if(a)changeRel(a,-4);msg(crewOf().name,who+' stopped waiting. Your supplies are still yours.')}
  }else if(id===p.id&&!d.reminded&&left<4){
   d.reminded=true;msg(crewOf().name,who+' is leaving at '+clock(d.due)+'. Check the opening hours at '+dealPlace(d).n+'.');toast('Deal due · '+dayStamp(d.due),'var(--gold)')
  }
 }
}
function custodyStock(){
 const m=memberFile();if(!m)return;
 clearOrder(m);m.goods=[0,0,0];orgNews(m,-10);crewHistory(m,'Taken into custody. Stock lost and commitments canceled.');msg(crewOf().name,'We heard about the arrest. Come see us when you’re back on your feet.')
}
function crewApps(){
 if(!memberFile())return [];
 return [['flag','My crew',()=>show('crew',{})],['box','Black market',()=>showMarket()],['bag','Supplies',()=>showMarket(null,'bag')],['map','Gang zones',()=>openNetworkMap('zones')]]
}
function emblem(c){return `<svg viewBox="0 0 40 40" width="39" height="39" aria-hidden="true"><path d="${c.mark}" fill="currentColor"/>${c===syndicates[1]?'<circle cx="19" cy="20" r="4" fill="#171924"/>':''}</svg>`}
function crewBanner(c,eyebrow,title=c.name,caption=''){
 return `<div class="crew-head" style="--crew:${c.col}"><span class="crew-badge">${emblem(c)}</span><div><small>${eyebrow}</small><strong>${title}</strong>${caption?`<p>${caption}</p>`:''}</div><svg class="crew-scene" viewBox="0 0 180 90" aria-hidden="true"><circle cx="125" cy="49" r="35" fill="currentColor"/><path d="M6 86h174M25 78h155M64 70h116M81 62h99M88 54h92" stroke="#1b202b" stroke-width="3"/><path d="M0 90V72H29V50H43V63H54V39H60V27H63V39H70V61H76V71H96V48H112V84H128V60H137V32H148V50H155V72H172V38H180V90Z" fill="#161b25"/></svg></div>`
}
function orgContact(c){let a=G.people[c.lead];return a!==p&&a&&!a.dead?a:null}
function introName(c){return esc(orgContact(c)?.f.name||c.name+' representative')}
function accessLine(l){return `${esc(l.n)} · ${esc(hoursLabel(l))}`}
function routeButtons(l){
 if(p.lot===l.id)return btn('Venue services',()=>show('place',{id:l.id}),'small',false,'home');
 const near=!p.lot&&distanceToLot(p,l)<8;
 return btn('Map',()=>openMap(l.id),'small',false,'map')+(near?btn(serviceOpen(l)?'Go inside':'Opening hours',()=>enterLot(l.id),'small primary',!!car()||!!G.heat||!!G.rideJob,'home'):btn('Express ride · '+money(travelPrice(l)),()=>travel(l),'small',!canTravel()||G.cash<travelPrice(l),'car'))
}
function recruitment(){
 const c=crewOf();if(c)return crewBanner(c,'Active membership',c.name,rankName(memberFile()))+`<div class="stack">${tile('flag','My crew','Deals, contacts & standing',()=>show('crew',{}))}${tile('box','Black market','Browse supplies',()=>showMarket())}${tile('map','Gang zones','See territory and rival crews',()=>openNetworkMap('zones'))}</div>`;
 return `<p>Three criminal organizations are recruiting. Meet a representative in person. You can hear them out without signing up.</p><div class="stack crew-intros">${syndicates.map(c=>{
  let l=meetPlace(c);return `<button class="crew-intro" style="--crew:${c.col}" ${action(()=>show('introduction',{key:c.key}))}><span class="crew-badge">${emblem(c)}</span><span><b>${c.name}</b><small>${c.pitch}</small><em>${esc(l.n)} · ${p.lot===l.id?'Here':hoursLabel(l)}</em></span>${ic('right',18)}</button>`
 }).join('')}</div>`
}
function recruitOption(a){
 const c=syndicates.find(c=>c.lead===a.id);if(!c)return '';
 if(crewOf()===c)return choice('Talk crew business',c.name,()=>show('crew',{}));
 if(memberFile())return '';
 return choice('Ask about '+c.name,'Crew introduction',()=>show('introduction',{key:c.key}))
}
function crewGreeting(a){
 const c=syndicates.find(c=>c.lead===a.id);if(!c||a.where!==c.base)return '';
 const m=memberFile();
 if(!m)return G.cool['break_'+p.id]>now()?'Take some time before you make another commitment.':'We’re looking for people at '+c.name+'. Want to hear about it?';
 if(c!==crewOf())return 'I know who you work with. Let’s keep this visit friendly.';
 if(m.order)return dealBuyers[m.order.buyer][0]+' is expecting you at '+dealPlace(m.order).n+'. How’s it going?';
 return m.rep<15?'Folks are wondering if they can count on you.':m.completed?'People have been asking for you by name. Thanks for following through.':'Good to see you. There’s work if you want it.'
}
V.introduction=o=>{
 const c=syndicates[crewIndex(o.key)];if(!c||memberFile())return V.work({tab:'crews'});
 const l=meetPlace(c),a=orgContact(c),here=insideOpen(l),wait=G.cool['break_'+p.id]>now(),inPerson=here&&a?.lot===l.id&&!unavailable(a);
 return panel(c.name,'Crew introduction',crewBanner(c,'Organized crime',c.name,introName(c))+`<div class="speech">“${c.quote}”</div><p>One crew at a time. Your actions affect trust, your record and parole. Leaving forfeits the crew’s stock and any active deal.</p><div class="box"><div class="between"><b>${esc(l.n)}</b>${tag(here?'Inside':serviceOpen(l)?'Open':'Closed',here?'good':'gold')}</div><p>${inPerson?introName(c)+' is here.':hoursLabel(l)+' · Ask for the crew representative inside.'}</p><div class="flex">${routeButtons(l)}</div></div>${wait?`<p>They want you to take a break until ${dayStamp(G.cool['break_'+p.id])}.</p>`:here?'':`<p class="gold">${p.lot===l.id?'Finish your current activity before joining.':'Go inside '+esc(l.n)+' during business hours to join.'}</p>`}`,btn('Back',back)+btn('Join '+c.name,()=>confirmBox('Join '+c.name+'?','Your crew will know you by name. You can leave from My crew at any time.',()=>joinCrew(c),'Join crew'),'primary',!here||wait,'flag'),'narrow','people')
};
function joinCrew(c){
 if(memberFile()||!insideOpen(meetPlace(c))||G.cool['break_'+p.id]>now())return;
 const a=orgContact(c),i=crewIndex(c.key),m=G.network.members[p.id]={key:c.key,rep:20,joined:G.day,completed:0,spent:0,receipts:0,seen:[0,0,0],goods:[0,0,0],order:null,notes:[]};
 if(!G.cool['induct_'+p.id]){m.goods[i]=1;G.cool['induct_'+p.id]=1}
 if(a){relation(a.id).met=true;changeRel(a,5)}
 crewHistory(m,'Joined '+c.name+'.'+(m.goods[i]?' First lot issued.':''));logMemory('I joined '+c.name+' at '+L[c.base].n+'.','tense');
 msg(c.name,'You’re on the books. See My crew on your phone to review offers.');stress(5);forgetHello();closeAll();advance(.12);
 if(!G.over){Sound.play('start');saveGame(AUTO,true);show('crew',{welcome:true})}
}
function resignCrew(){
 const m=memberFile(),c=crewOf();if(!m)return;
 confirmBox('Leave '+c.name+'?','Your standing, pending deal and all crew supplies will be lost. You keep your cash. Another crew will hear you out in 12 hours. Existing police cases are unchanged.',()=>{
  const a=orgContact(c);if(a)changeRel(a,m.order?-9:-2);delete G.network.members[p.id];G.cool['break_'+p.id]=now()+12;
  clearRoleNavigation('crew');forgetHello();logMemory('I left '+c.name+'.','calm');closeAll();saveGame(AUTO,true);toast('Left '+c.name+'. Membership access removed.');
 },'Leave crew')
}
function clearRoleNavigation(role='both'){
 const crew=role!=='campus',student=role!=='crew';
 if(crew&&privateLayer(mapGroup)||student&&mapGroup==='campus'){mapGroup='all';mapPick=null}
 if(G.pin&&(student&&L[G.pin.id]?.campus||crew&&(syndicates.some(c=>c.shop===G.pin.id||c.base===G.pin.id)||dealBuyers.some(d=>d[1]===G.pin.id))))G.pin=null;
 hudTimer=0
}
function crewOffer(m,slot){
 const index=crewIndex(m.key),r=daySeed(G.day,index*3+slot+8),item=(index+slot)%3;
 const count=slot===0?1:slot===1?2:3,buyer=slot*3+Math.floor(r(0,3));
 const venue=L[dealBuyers[buyer][1]],area=district(venue.x,venue.z),demand=localPrice(venue.id)*G.market;
 const pay=Math.round((105+count*(syndicates[item].baseCost*demand+r(48,77)))*(1+orgRank(m)*.06+(crewTerritory(area)===crewOf()?.04:0)));
 return {slot,buyer,item,count,pay,due:0,counter:false,answer:''}
}
function nextDealStop(m){let d=m.order;return m.goods[d.item]>=d.count?dealPlace(d):L[syndicates[d.item].shop]}
function contractGoal(){
 const m=memberFile();if(!m?.order)return;
 const d=m.order,l=nextDealStop(m),ready=l===dealPlace(d);
 return {...l,n:crewOf().name+' · '+dayStamp(d.due),label:ready?'Meet '+dealBuyers[d.buyer][0]+' inside '+l.n:'Find '+syndicates[d.item].special.toLowerCase()+' at '+l.n,col:crewOf().col}
}
function acceptDeal(slot){
 const m=memberFile();if(!m||![0,1,2].includes(slot)||m.order||m.seen[slot]===G.day||slot===2&&orgRank(m)<1||G.heat)return;
 m.order=crewOffer(m,slot);m.order.due=now()+30;m.seen[slot]=G.day;
 crewHistory(m,'Promised '+m.order.count+' × '+syndicates[m.order.item].special+' to '+dealBuyers[m.order.buyer][0]+'.');
 G.pin=null;hudTimer=0;saveGame(AUTO,true);show('deal',{})
}
function cancelDeal(){
 const m=memberFile(),d=m?.order;if(!d)return;
 confirmBox('Cancel deal?','Keep your goods, lose 3 standing. This buyer won’t ask again today.',()=>{if(m.order!==d)return;clearOrder(m);orgNews(m,-3);crewHistory(m,'Backed out of a deal. Standing −3.');closeAll();saveGame(AUTO,true);show('crew',{})},'Cancel deal')
}
function offersView(m){
 if(m.order)return `<div class="stack">${tile('flag','Active deal · '+dealBuyers[m.order.buyer][0],contractGoal().label,()=>show('deal',{}),tag('Review','gold'))}</div><p>One commitment at a time. You have until ${dayStamp(m.order.due)}.</p>`;
 return `<div class="between"><h3>Today’s offers</h3><small>30h from acceptance</small></div><div class="stack">${[0,1,2].map(i=>{
  const d=crewOffer(m,i),product=syndicates[d.item],done=m.seen[i]===G.day,locked=i===2&&orgRank(m)<1;
  return `<div class="box trade-offer"><div class="between"><strong>${d.count} × ${product.special}</strong><b class="good">${money(d.pay)}</b></div><small>${dealBuyers[d.buyer][0]} · ${esc(dealPlace(d).n)}</small><div class="between">${tag(m.goods[d.item]+' in bag',m.goods[d.item]>=d.count?'good':'')}${btn(done?'Unavailable':locked?'38 standing needed':G.heat?'Pursuit active':'Accept deal',()=>acceptDeal(i),'small '+(!i?'primary':''),done||locked||!!G.heat)}</div></div>`
 }).join('')}</div><p>Offers refresh at midnight. Payouts show your share. Miss a meeting and lose 6 standing.</p>`
}
function contactsView(m,c){
 const lead=orgContact(c),own=crewIndex(m.key);
 return `<div class="stack">${lead?tile('user',introName(c),'Crew contact · '+Math.round(relation(lead.id).trust)+' trust',()=>show('contact',{id:lead.id})):''}${tile('home',meetPlace(c).n,'Crew meeting place',()=>openMap(c.base))}</div><hr><h3>Downtown influence</h3><p>Successful deals shift the balance. Other crews gain ground overnight.</p>${syndicates.map((u,i)=>bar(u.name+(i===own?' · You':''),G.network.district[i],u.col,G.network.district[i]+' pts')).join('')}${btn('View gang zones',()=>openNetworkMap('zones'),'fill',false,'map')}<hr><div class="note">Standing unlocks larger deals at 38 and partner prices at 75. An arrest costs 10 standing and your supplies.</div>${btn('Leave crew',resignCrew,'bad fill')}`
}
V.crew=o=>{
 const c=crewOf(),m=memberFile();if(!c)return V.work({tab:'crews'});
 const tab=o.tab||'offers',balance=m.receipts-m.spent;
 const content=tab==='offers'?offersView(m):tab==='circle'?contactsView(m,c):`<div class="stats">${stat('Sales',money(m.receipts))}${stat('Purchases',money(m.spent))}${stat('Net cash',(balance<0?'−':'')+money(abs(balance)),balance<0?'bad':'good')}</div><div class="stack">${m.notes.map(n=>`<div class="listrow">${esc(n)}</div>`).join('')}</div>`;
 return panel('My crew','Day '+G.day+' · '+clock(G.h)+' · '+money(G.cash),crewBanner(c,rankName(m)+' · '+m.completed+(m.completed===1?' deal':' deals'),c.name,'Member since day '+m.joined)+bar('Standing',m.rep,c.col,m.rep+' / 100')+`<div class="crew-links">${btn('Gang zones',()=>openNetworkMap('zones'),'small',false,'map')}${btn('Black market',()=>showMarket(),'small',false,'box')}</div>`+tabs({offers:'Deals',circle:'Crew',history:'Ledger'},tab,t=>{o.tab=t;o.welcome=false;redraw()})+(o.welcome?'<div class="note">You’re in. My crew, Black market, Supplies and Gang zones are now on your phone. Accept an offer to meet a buyer.</div>':'')+content,btn('Back',back)+btn('Supplies · '+stockTotal(m),()=>showMarket(null,'bag'),'primary',false,'bag'),'narrow gang-panel','flag')
};
function tradeReady(m,d){return !!m&&m.order===d&&d&&d.due>now()&&insideOpen(dealPlace(d))&&m.goods[d.item]>=d.count}
function negotiate(){
 const m=memberFile(),d=m?.order;if(!tradeReady(m,d)||d.counter)return;
 const odds=cl(.23+m.rep*.0035+p.skills.social*.046+readiness()*.0017+(trait('smooth')?.11:0),.2,.93);
 d.counter=true;const success=Math.random()<odds;d.pay=Math.round(d.pay*(success?1.18:.93));
 d.answer=success?'All right, you know what this is worth. I can do '+money(d.pay)+'.':'No. I’ve already stretched my budget. Now it’s '+money(d.pay)+' or we’re done.';
 skill('social',.22);stress(success?-2:4);saveGame(AUTO,true);redraw(true)
}
function finishDeal(){
 const m=memberFile(),d=m?.order;if(!tradeReady(m,d))return;
 const c=crewOf(),l=dealPlace(d),a=orgContact(c),who=dealBuyers[d.buyer][0],plus=10+2*d.slot;
 m.goods[d.item]-=d.count;m.receipts+=pay(d.pay,'Private sale · '+l.n,false);m.completed++;clearOrder(m);
 if(a){changeRel(a,3);relation(a.id).memories++}
 const i=crewIndex(m.key);G.network.district[i]=Math.min(100,G.network.district[i]+3+d.count*2);orgNews(m,plus);
 crewHistory(m,who+' · '+d.count+' × '+syndicates[d.item].special+' · +'+money(d.pay));
 changeNeed({energy:-4,social:4});stress(4);skill('social',.18);logMemory('I closed a deal with '+who+' at '+l.n+'.','tense');
 closeAll();changeHeat(d.slot===2?2:1,'Illicit sale',{trade:true,place:l.id});changeNeed({fun:3});
 if(!G.heat)banner('Deal complete','+'+money(d.pay)+' · +'+plus+' standing');hudTimer=0;saveGame(AUTO,true)
}
V.deal=()=>{
 const m=memberFile(),d=m?.order;if(!d)return V.crew({});
 const product=syndicates[d.item],who=dealBuyers[d.buyer][0],l=dealPlace(d),ready=tradeReady(m,d),need=Math.max(0,d.count-m.goods[d.item]);
 const status=need?`<p>You still need ${need} × ${product.special}. Get supplies before the meeting.</p>${btn('Find supplies',()=>showMarket(product),'primary fill',false,'box')}`:ready?`<div class="speech">“${esc(d.answer||'You brought everything? Good. Your share is '+money(d.pay)+'. Are we agreed?')}”</div>${!d.counter?btn('Ask for more',negotiate,'fill',false,'chat')+'<p><small>One counteroffer. It could raise or lower the payout.</small></p>':''}<div class="note">This sale is illegal. An incident can affect your record and parole.</div>`:`<p>${G.heat?'Resolve your pursuit first.':p.lot===l.id?'The buyer is not available right now.':'Meet '+who+' inside during opening hours.'}</p>`;
 return panel('Active deal','Due '+dayStamp(d.due),crewBanner(product,'Buyer · '+who,product.special,'Your share · '+money(d.pay))+`<div class="between"><strong>${d.count} requested</strong>${tag(m.goods[d.item]+' in bag',need?'gold':'good')}</div>${status}<hr><div class="stack"><b>${esc(l.n)}</b><small>${hoursLabel(l)} · ${district(l.x,l.z)}</small>${!ready?`<div class="flex">${routeButtons(l)}</div>`:''}</div><div class="actions">${btn('Cancel deal',cancelDeal,'small bad')}</div>`,btn('Back',back)+(ready?btn('Close deal · '+money(d.pay),finishDeal,'primary',false,'check'):btn('Track next stop',()=>pinLocation(nextDealStop(m)),'primary',false,'pin')),'narrow gang-panel','flag')
};
function showMarket(site=null,tab='trade'){
 const own=crewOf();if(!own)return;
 let c=site||marketAt(p.lot)||own;show('marketDesk',{key:c.key,tab})
}
function quoteGood(m,site,i){
 const j=crewIndex(site.key),good=syndicates[i],r=daySeed(G.day,100+i*10+j);
 const supply=G.network.shelves[j][i],tier=orgRank(m),extra=crewOf()===site?.09:0;
 const factor=localPrice(site.shop)*G.market*(j===i?.88:1.08)*r(.94,1.09);
 let cost=Math.round(good.baseCost*factor*(1-extra-tier*.04)*(supply<=1?1.08:1));
 return {cost,value:Math.round(cost*.67),supply}
}
function marketTrade(site,i,buy){
 const m=memberFile(),l=L[site.shop];if(!m||!insideOpen(l))return;
 marketClock();const q=quoteGood(m,site,i),good=syndicates[i],row=G.network.shelves[crewIndex(site.key)];
 if(buy){if(q.supply<1||stockTotal(m)>=12||!spend(q.cost,'Private purchase · '+l.n))return;row[i]--;m.goods[i]++;m.spent+=q.cost}
 else{if(m.goods[i]<1||row[i]>=12)return;row[i]++;m.goods[i]--;m.receipts+=q.value;transact(q.value,'Private sale · '+l.n)}
 crewHistory(m,(buy?'Bought ':'Sold ')+good.special+' · '+(buy?'−'+money(q.cost):'+'+money(q.value)));
 const k='deal_'+l.id+'_'+p.id;
 if(!(G.cool[k]>now())){G.cool[k]=now()+.6;changeHeat(1,'Unlicensed trade',{trade:true,citation:true,charge:78,place:l.id})}
 hudTimer=0;redraw(true)
}
function canUseGood(i){
 if(!memberFile()?.goods[i]||G.heat||G.task?.time||G.rideJob||exchange||swimming()||surf.rescue)return false;
 if(i===0){const c=getServiceCar();return !!(c?.own&&!inSalt(c)&&abs(c.s)<.5&&c.hp<99)}
 return !p.ride&&(i===1||G.cool['watch_'+p.id]!==G.day)
}
function useGood(i){
 if(!canUseGood(i))return;const m=memberFile();
 confirmBox('Use one lot?','This uses one '+syndicates[i].special.toLowerCase()+' lot. It will no longer be available for a deal.',()=>{
  if(!canUseGood(i))return;m.goods[i]--;let effect='';
  if(i===0){const c=getServiceCar();c.hp=Math.min(100,c.hp+32+p.skills.mechanic);skill('mechanic',.42);effect='Vehicle condition · '+Math.round(c.hp)+'%'}
  if(i===1){changeNeed({fun:29});stress(-13);p.bio.battery=Math.min(100,p.bio.battery+14);effect='Listening break · stress reduced'}
  if(i===2){G.cool['watch_'+p.id]=G.day;skill('mechanic',.55);changeNeed({fun:16});effect='Watch workshop · mechanics improved'}
  crewHistory(m,effect);closeAll();advance(i===1?.5:.75);moodlet(i===1?'calm':'focused',effect+'.',3,42,p,true);toast(effect,'var(--green)')
 },'Use one')
}
function stockView(m){
 return `<h3>Personal supplies · ${stockTotal(m)} / 12</h3><div class="stack">${syndicates.map((c,i)=>`<div class="box"><div class="between"><strong>${c.special} × ${m.goods[i]}</strong>${ic(c.icon)}</div><p>${['Restore 32+ condition on a nearby, stopped car you own.','Take a listening break to recover social energy.','Study the movement to improve mechanics. Once per day.'][i]}</p><div class="flex">${btn('Use · '+(i===1?'30':'45')+' min',()=>useGood(i),'small',!canUseGood(i))}${btn('Shop',()=>{current().arg.tab='trade';current().arg.key=c.key;redraw()},'small',false,'bag')}</div></div>`).join('')}</div>`
}
V.marketDesk=o=>{
 const m=memberFile();if(!m)return V.bag({});marketClock();
 const site=syndicates[crewIndex(o.key)]||crewOf(),l=L[site.shop],here=insideOpen(l),tab=o.tab||'trade';
 const picker=select('Market',site.key,Object.fromEntries(syndicates.map(c=>[c.key,c.stall+' · '+L[c.shop].n])),key=>{o.key=key;redraw(true)});
 const counter=`${picker}${crewBanner(site,here?'Trading in person':'Price list',site.stall,accessLine(l))}${!here?`<div class="flex">${routeButtons(l)}${navigateButton(l)}</div><p>${p.lot===l.id?'Trading is unavailable right now.':'Enter '+esc(l.n)+' during opening hours to buy or sell.'}</p>`:'<p>Unlicensed goods. Trading can have legal consequences.</p>'}<div class="between"><b>${site.alias}’s counter</b>${tag(stockTotal(m)+' / 12 carried')}</div><div class="stack quote-list">${syndicates.map((c,i)=>{
  const q=quoteGood(m,site,i);return `<div class="box"><div class="between"><strong>${ic(c.icon,16)} ${c.special}</strong>${tag('Bag '+m.goods[i])}</div><small>${q.supply} in stock${site===c?' · Local specialty':''}</small><div class="flex">${btn('Buy '+money(q.cost),()=>marketTrade(site,i,true),'small grow primary',!here||G.cash<q.cost||!q.supply||stockTotal(m)>=12)}${btn('Sell '+money(q.value),()=>marketTrade(site,i,false),'small grow',!here||!m.goods[i]||q.supply>=12)}</div></div>`
 }).join('')}</div><p>New stock arrives daily. Crew affiliation, standing and local demand affect prices.</p>`;
 return panel('Black market',money(G.cash)+' · '+clock(G.h)+' · '+crewOf().name,tabs({trade:'Trade',bag:'Supplies'},tab,k=>{o.tab=k;redraw()})+(tab==='bag'?stockView(m):counter),btn('Back',back)+btn('Markets',()=>openNetworkMap('markets',site),'',false,'map')+btn(m.order?'Deal':'My crew',()=>show(m.order?'deal':'crew',{}),'primary',false,'flag'),'narrow gang-panel','box')
};
function crewServices(l,inside){
 const c=syndicates.find(c=>c.base===l.id),m=memberFile(),site=marketAt(l.id),d=m?.order;let body='';
 if(!m&&c)body+=tile('flag','Meet '+c.name,'Criminal organization · hear their offer',()=>show('introduction',{key:c.key}));
 if(m&&c===crewOf())body+=tile('people','My crew',c.name+' · '+rankName(m),()=>show('crew',{}));
 if(site)body+=tile('box','Black market · '+site.stall,inside?'Trade with '+site.alias:'Browse the price list',()=>showMarket(site));
 if(d&&dealPlace(d)===l)body+=tile('flag','Meet '+dealBuyers[d.buyer][0],'Deal · '+money(d.pay),()=>show('deal',{}));
 return body?`<div class="stack private-services">${body}</div>`:''
}
function crewPrompt(a,l){
 if(!l||p.ride||G.heat||G.rideJob)return;
 const m=memberFile(),d=m?.order,shop=marketAt(l.id),org=syndicates.find(c=>c.base===l.id);
 if(d&&dealPlace(d)===l){a.push(['7','Meet '+dealBuyers[d.buyer][0],()=>show('deal',{})]);return}
 if(shop)a.push(['7','Black market',()=>showMarket(shop)]);
 else if(org&&!m)a.push(['7','Meet '+org.name,()=>show('introduction',{key:org.key})]);
 else if(org&&org===crewOf())a.push(['7','My crew',()=>show('crew',{})])
}
// The private counter and meeting contact only exist in the relevant interior.
const tradeModels=new Map();
function tradeContact(){
 if(!p.lot||!serviceOpen(L[p.lot])||G.access?.forced)return null;
 const m=memberFile(),d=m?.order,c=marketAt(p.lot),deal=d&&dealPlace(d).id===p.lot;
 const rep=!m&&syndicates.find(k=>k.base===p.lot);
 if(rep){const a=orgContact(rep);if(a?.lot===p.lot&&!unavailable(a))return null}
 if(!c&&!deal&&!rep)return null;
 const org=rep||c||crewOf(),id=deal?d.buyer:crewIndex(org.key)+(rep?12:9);
 const q=freeIndoor(-3.42,2.84,p.lot),name=rep?rep.name+' rep':deal?dealBuyers[d.buyer][0]:c.alias;
 return {...q,org,id,name,deal,rep,site:c}
}
function renderTradeContact(){
 const q=tradeContact();if(!q)return;
 const i=q.id,chosen=q.org.col,key=q.org.key+i;
 if(!tradeModels.has(key))tradeModels.set(key,profile({name:q.name,age:29+i,body:i%3,gender:i%2?'woman':'man',look:[26,14,23,18][i%4],hair:[1,3,5,6][i%4],shades:false,pal:{skin:swatches.skin[i%6],shirt:chosen,pants:'#242b40',accent:'#f2d391'}}));
 const a=tradeModels.get(key);
 humanoid(a,q.x,q.z,angle(q,p),0,0,0,1,dist(q,p)<2.6?'talk':'');
 if(q.site){tr(q.x,q.z,angle(q,p));box(.39,0,-.12,.36,.48,.32,'#584239');box(.39,.44,-.12,.37,.082,.33,chosen);box(.39,0,-.12,.066,.52,.33,chosen);tr()}
}
function labelTradeContact(){let q=tradeContact();if(q)screenLabel(q,2.13,q.name,q.org.col,q.rep?'Introduction':q.deal?'Meet buyer':'Black market',()=>q.rep?show('introduction',{key:q.org.key}):q.deal?show('deal',{}):showMarket(q.site),20)}
