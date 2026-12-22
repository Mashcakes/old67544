// One household file. Personal employment, gig and care records follow the
// signer. Scans record the first signature, not today's device or display name.
const types360={policy:['Insurance','shield'],medical:['Health','care'],assist:['Motor cover','car'],employment:['Employment','job'],lease:['Counter lease','key'],management:['Management','job'],finance:['Financing','money'],vylo:['Vylo','car'],service:['Subscription','phone'],club:['Membership','bag'],supplier:['City supplier','file'],deed:['Title','home'],rental:['Rental','key']};
const records360=()=>G?.harbor358?.docs.filter(d=>d.owner===p.id||!['employment','medical','vylo'].includes(d.kind))||[];
const live360=d=>!d.end&&(!d.until||now()<d.until);
const status360=d=>d.end||(!live360(d)?'Expired':d.until&&d.until-now()<=24?'Ends soon':'Active');
const num360=d=>ref358('AG',d.id);
function papers360(kind='',ref=''){
 const list=records360(),matching=kind?list.filter(d=>d.kind===kind&&d.ref===String(ref)):[],pc=pc359();
 const d=matching.find(v=>v.kind!=='policy'||v.value>0)||matching[0];
 if(d)return show('copy360',{id:d.id,pc});
 show('papers360',{pc,older:!!kind})
}
function jobTerms360(id){
 const d=careers[id],start=clock(Math.max(d[2],L[id].hours[0]));
 return `${d[5][0]} at ${L[id].n}. Four hours on site, Monday–Friday. Start ${start}–${clock(lastClockIn(id))}. Entry base ${money(d[4])} per shift before education, performance and bonuses. One paid leave day at hire. Three unexcused absences can end this job. Signing replaces your previous position.`
}
function hire360(id){
 endDoc358('employment',p.id,'Changed employer');const d=careers[id];
 write358('employment',p.id,d[5][0],L[id].n,d[4],jobTerms360(id),0,'paper')
}
function finance360(l,q){
 write358('finance',l.id,'Mortgage · '+l.n,'Palmera Trust',q.down,`Price ${money(l.parcel.price)}. Down payment ${money(q.down)}. Principal ${money(q.borrow)}. Pay up to ${money(q.payment)} at midnight for up to 7,200 days. Interest is 0.015% per night on the remaining balance. Savings first, then cash. Arrears carry forward. Prepay in Bank. Any balance is settled on sale.`,0,'paper')
}
function title360(l,prior,next,price){
 if(!next){for(const k of ['deed','rental','supplier'])endDoc358(k,l.id,'Sold');return}
 if(!prior)write358('deed',l.id,'Purchase · '+l.n,'OpenDoor Realty',price,'Household takes title at closing. Mortgage not included. Primary homes have daily upkeep when housing bills are enabled. Sale proceeds are net of 6% closing costs. Tenants must be released before sale.',0,'paper');
 if(prior==='let')endDoc358('rental',l.id,'Tenancy ended');
 if(next==='let')write358('rental',l.id,'Rent out · '+l.n,'OpenDoor Realty',rentalReturn(l),`Exclusive tenant possession. Current daily rent ${money(rentalReturn(l))}, paid at midnight. Local rent conditions may change. End tenancy in Properties before moving in or selling.`,0,atAgent()?'paper':'Properties')
}
function counter360(l,v,q){
 const k=v.lease?'lease':'management',term=v.lease?`Seven trading days from ${short227(v.first)} through ${short227(v.end)}. ${money(q.fee)} prepaid, nonrefundable rent. No deed or renewal.`:'Managed income replaces automatic payouts until control returns to staff.';
 write358(k,l.id,types360[k][0]+' · '+l.n,'OpenDoor Realty',q.total,`${term} ${money(q.till)} goes into the till, ${money(q.unit*q.stock)} to supplies. Daily service at ${usClock44(openHour352(l))}. Fund wages before opening. Sales and pickups settle at midnight. Uncommitted cash and supplies are returned on closing.`,v.end?v.end*24:0,'Business desk')
}
function tripTerms360(v,c){
 const a=c&&policy358('auto:'+c.id),coverage=a?.work?'Paid use included under '+ref358('HM',a.id)+'.':a?'This policy excludes paid trips.':'No Harbor paid-trip cover.';
 return `Accepting commits you to ${brief351(v).toLowerCase()}. Fuel and vehicle costs are yours. Canceled trips are unpaid. Canceling after pickup affects your rating. ${coverage}`
}
function trip360(v,c){
 write358('vylo',v.seed,goods351[v.kind][0]+' · #'+number351(v),'Vylo Partner',v.base,`${L[v.from].n} to ${L[v.to].n} by ${dayStamp(v.due)}. Fare ${money(v.fare)} + ${money(v.extra)} pickup pay less ${money(v.fee)} service fee. Tips not guaranteed. ${tripTerms360(v,c)}`,0,'Vylo')
}
const currentStore360=()=>ui.some(v=>v.id==='shop')&&!ui.some(v=>v.id==='orders');
function canSubscribe360(){
 const u=handUnit(pc359()),why=signIssue358()||(!techAt()&&(link230(u)==='Offline'||power305(u))?'Use a connected device or visit a tech store.':'');
 if(why){toast(why);return false}return true
}
function plan360(k,renewal=false,change=false){
 const [label,cost,description]=networkPlans[k],s=net36().plan[k];
 const old=G.harbor358?.docs.find(d=>d.kind==='service'&&d.ref===k);
 if(change)endDoc358('service',k,'Terms updated');
 const plan=s.auto?`Renews every seven city days for ${money(cost)} cash. Nonpayment ends service. Turn renewal off in Subscriptions to avoid the next charge.`:'Renewal off. Access continues through the end of this paid term.';
 write358('service',k,label+(change?' · Renewal change':renewal?' · Renewal':''),'Device services',change?0:cost,`${description}. Applies to household devices. ${plan} No refunds for unused days.`,(s.until-1)*24,renewal?'Scheduled renewal':techAt()?'paper':'Subscriptions',renewal&&old?old.owner:p.id)
}
function amend360(k){
 const s=net36().plan[k],auto=s.auto,[label,cost]=networkPlans[k];
 confirmBox(auto?'Turn off renewal?':'Resume renewal?',label+' · '+(auto?'Keep access until '+short227(s.until)+'. No further payments.':'Pay '+money(cost)+' cash on '+short227(s.until)+' and every seven days after that. Insufficient funds will end service.'),()=>{
  if(!planOn(k)||s.auto!==auto||!canSubscribe360())return back();s.auto=!auto;plan360(k,false,true);back()
 },auto?'Turn off':'Authorize')
}
function diary360(day,add){
 const start=(day-1)*24;
 for(const d of G.harbor358?.docs||[]){
  if(!d.until||d.end||d.until<start||d.until>=start+24||!['lease','service','supplier','club'].includes(d.kind))continue;
  const t=d.until-start,renew=d.kind==='service'&&net36().plan[d.ref]?.auto;
  add('agreement:'+d.id,renew?'Renewal · '+d.title:'Ends · '+d.title,'file',t,t+.05,d.party,()=>papers360(d.kind,d.ref),'','due')
 }
}
function advice360(d){
 // Personal context changes the explanation, not the agreement or rate.
 const bg=p.f.background;
 if(d.kind==='vylo'||d.kind==='policy'&&get358(+d.ref)?.kind==='auto'){
  if(G.flags.biology&&(p.need.energy<18||bac341()>.0001))return 'Rest before driving. Vylo requires a sober, alert driver, even if paid trips are covered.';
  if(G.weather==='Rain')return 'Rain can extend travel and claim review times. Allow extra stopping distance.';
  if(onRoad359())return 'Driving for pay? A personal collision policy alone doesn’t cover a paid route. Check your work endorsement.'
 }
 if(d.kind==='employment'&&needsCare359())return 'If you need time to recover, check your paid leave balance before missing a shift.';
 if(d.kind==='medical'&&needsCare359())return 'Follow-up care can change what you owe. Review your deductible and medical statement before a visit.';
 if(['lease','management','supplier','finance','rental'].includes(d.kind)&&['finance','realty','advocacy'].includes(bg))return 'Check your midnight cash flow. Gross sales, rent and the amount available to spend are different figures.';
 return ''
}
function next360(d){
 const k=d.kind,id=d.ref,l=own(L,id)&&L[id],a=k==='policy'&&get358(+id),m=net36().plan[id];
 const go=(label,fn,icon='right')=>btn352(label,fn,'primary352',false,icon);
 if(a)return go('View insurance card',()=>show('card359',{pc:pc359(),id:a.id}),'shield');
 if(k==='medical')return go('Medical statement',()=>select359('health'),'care');
 if(k==='assist')return go('Motor cover',()=>open359(),'shield');
 if(k==='vylo')return go(live360(d)?'Active trip':'Earnings',()=>open351(live360(d)?'offers':'earn'),'car');
 if(k==='employment')return go('Pay & hours',()=>show('work',{tab:'record'}),'job');
 if(k==='club')return go('Find a market',()=>mapLayerGo('supply'),'map');
 if(k==='service'&&own(networkPlans,id))return (live360(d)&&m?line352(m.auto?'Next charge':'Ends',short227(m.until)+(m.auto?' · '+money(networkPlans[id][1]):'')):'')+go('Subscriptions',()=>show('mobileExtras',{tab:'plans'}),'phone');
 if(!l)return '';
 if(k==='finance'&&G.town.loan?.id===id)return line352('Current balance',money(debt91(l)))+line352('Next midnight',money(nextPayment()))+go('Review loan',()=>show('bank',{tab:'loan'}),'money');
 if((k==='lease'||k==='management')&&operation352(l))return go('Business desk',()=>show('office352',{id,tab:'books',pc:pc359()}),'job');
 return go('Property details',()=>show('deed',{id}),'home')
}
function archiveHeader360(n){
 return `<header class="cabinet360"><div><small>PERSONAL FILES</small><h2>${n} active</h2><p>${esc(p.f.name)} · ${short227(G.day,true)}</p></div><svg aria-hidden="true" viewBox="0 0 154 115"><path fill="#ffc669" d="M13 112V36q0-6 7-6h37l11 11h62q5 0 5 7v64Z"/><g transform="rotate(8 85 57)"><rect x="39" y="11" width="87" height="97" rx="7" fill="#f6e0b0"/><rect x="34" y="6" width="87" height="97" rx="6" fill="#fffaf0"/><path stroke="#cfb484" stroke-width="4" d="M47 23h31m-31 12h58m-58 10h52m-52 10h31"/><path d="M94 56 90 76 82 68l-11 3 8-21" fill="#b44332"/><circle cx="87" cy="49" r="12" fill="#ef8b4e"/></g><path d="M9 114V68q0-6 6-6h36l12 9h78l-5 43Z" fill="#d48630"/><path d="M12 114 26 74q1-4 8-4h28l12 7h73l-11 37Z" fill="#edac46"/><rect x="45" y="85" width="43" height="13" rx="3" fill="#fff1cc"/></svg></header>`
}
V.papers360=o=>{
 const all=records360(),n=all.filter(live360).length,mode=o.tab||'all',list=all.filter(d=>mode==='all'||(mode==='active')===live360(d));
 const filter=tier359([['all','All'],['active','Active'],['past','Past']],mode,k=>switch359(o,k));
 const rows=list.map(d=>{
  const [type,icon]=types360[d.kind],title=esc(d.title),sub=esc(d.party)+' · '+short227(forDay(d.at)),find=esc(foldText([num360(d),type,d.title,d.party,d.terms,d.signer,d.method].join(' ')));
  return `<button data-find317="${find}" class="listing353 ${icon}" ${action(()=>show('copy360',{id:d.id,pc:pc359()}))}><i>${ic(icon,17)}</i><span><b>${title}</b><small>${sub}</small><small class="${live360(d)?'open360':''}">${esc(status360(d))}${live360(d)&&d.until?' · '+dayStamp(d.until):''}</small></span>${ic('right',16)}</button>`
 }).join('');
 const start=block359('Signed copies','<p>When you sign an agreement, you can find its terms and any later changes here. Existing arrangements from older saves are still valid.</p>'+rows359(row359('shield','Insurance','Compare household plans',()=>open359('quote'))+row359('job','Work & careers','Review a job offer',()=>show('work'))+row359('home','Properties','Explore local businesses',()=>open353(null,'shop'))));
 const older=o.older?'<div class="tip359">No signed copy on file. Older agreements still apply.</div>':'';
 const body=archiveHeader360(n)+older+(all.length?search317('Find a signed copy',o)+filter+(rows?`<section class="block352 copies360" data-results317>${rows359(rows)}</section>`:'')+'<p id="nothing317">No matching agreements.</p>':start);
 return screen359(o,'Agreements',body,'',true)
};
V.copy360=o=>{
 const d=records360().find(x=>x.id===o.id);
 if(!d)return screen359(o,'Agreements',block359('Copy unavailable','<p>Switch to the resident who signed this agreement.</p>'),'',true);
 const [type]=types360[d.kind],u=client305(o),tip=advice360(d),amt=({employment:'Entry base / shift',rental:'Daily rent at signing',finance:'Down payment',vylo:'Base earnings'})[d.kind]||'Paid on signing';
 const term=d.until?dayStamp(d.until):'Open-ended',text=esc(d.terms),name=esc(d.signer),online=link230(u)!=='Offline';
 const copy=()=>editor228(null,0,{title:num360(d)+' · '+d.title,body:[d.party,dayStamp(d.at),amt+': '+money(d.value),d.terms,'Signer: '+d.signer,'Via: '+d.method].join('\n'),color:3});
 const header=`<small>${esc(type.toUpperCase())} · ${num360(d)}</small><h3>${esc(d.title)}</h3><small>${esc(d.party)}</small>`;
 const terms=header+`<div class="sep352">${line352('Status',esc(status360(d)))}${line352('Effective',dayStamp(d.at))}${d.end?line352('Closed',dayStamp(d.closed)):line352('Term ends',term)}${line352(amt,money(d.value))}</div><p>${text}</p><div class="signature359">${name}</div><p>${name}<br>${esc(d.method)}</p><small>${esc(dateLabel237(forDay(d.at),u,true))}</small>`;
 const detail=(online?next360(d):'')+btn352('Copy to Jotpad',copy,'',false,'file')+btn352('All agreements',()=>papers360(),'',false,'folder');
 return screen359(o,'Signed copy',block359('',terms,'paper359 file360')+(tip?`<div class="tip359">${tip}</div>`:'')+block359('Manage',detail),'',true)
};