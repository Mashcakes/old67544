function readMunicipal(g,v={}){
 const people={},fleet={},contracts={},state=v||{},b=state.bond;
 for(const id of g.house){const f=state.people?.[id]||{};people[id]={card:int(f.card),license:int(f.license,g.day+27),training:int(f.training),plan:int(f.plan),warnings:int(f.warnings),lastWarning:int(f.lastWarning)}}
 for(const c of g.cars)if(c.own)fleet[c.id]=int(state.fleet?.[c.id],g.day+27);
 for(const [id,n] of Object.entries(state.contracts||{}))if(g.property.deeds[id]==='shop')contracts[id]=int(n);
 return {people,fleet,contracts,hours:int(state.hours,0,0,1000),council:valid(state.council,['parks','family','health'],''),until:int(state.until),rent:int(state.rent),notified:int(state.notified),bond:b?.principal===250?{principal:250,day:int(b.day)}:null}
}
function residentCard(){return G.municipal.people[p.id]??={card:0,license:G.day+27,training:0,plan:0,warnings:0,lastWarning:0}}
function vehicleTerm(c){return c.own?(G.municipal.fleet[c.id]??=G.day+27):0}
const activeProject=k=>G.municipal.council===k&&G.municipal.until>=G.day;
const registeredFleet=()=>G.cars.filter(c=>c.own&&(!c.removed||c.stored));
const openCityTasks=()=>Number(G.municipal.hours>0)+Number(residentCard().license<G.day)+registeredFleet().filter(c=>vehicleTerm(c)<G.day).length;
const supplierBoost=l=>G?.municipal?.contracts[l.id]>=G.day?.24:0;
const inGovernment=id=>!!L[id]?.agency&&p.lot===id&&counterOpen(L[id])&&!G.heat&&!inFacility()&&!G.task?.time;
function municipalClock(){
 const v=G.municipal;if(!v)return;
 const b=v.bond;if(b&&G.day>=b.day){v.bond=null;bankChange(263,'Palmera bond at maturity');msg('Bureau of Commerce','Your city bond matured. $263 was deposited into savings, including $13 interest.')}
 if(v.notified!==G.day){v.notified=G.day;const due=registeredFleet().filter(c=>vehicleTerm(c)===G.day+2).map(c=>CAR[c.type].n+' #'+c.id);if(residentCard().license===G.day+2)due.unshift('Driver license');if(due.length)msg('Motor Vehicles Bureau',due.join(', ')+'. Renewal due in two days. Visit Motor Vehicles.')}
}
function contractLink(l){return tile('file',supplierBoost(l)?'City supplier · +24%':'City supplier program',supplierBoost(l)?'Contract through day '+G.municipal.contracts[l.id]:'Apply at the Bureau of Commerce',()=>show('municipal',{id:'commerceHall'}))}
function bondLink(){const b=G.municipal.bond;return tile('file','Municipal bonds',b?'$263 to savings on day '+b.day:'$250 · seven days · available at Commerce',()=>show('municipal',{id:'commerceHall'}))}
function officeCounter(l){return `<div class="stack street-desk">${tile('file',l.n,l.desc,()=>show('municipal',{id:l.id}))}${p.job?.id===l.id?tile('job','Clock in for work',careers[l.id][5][p.job.level],()=>show('shift')):''}</div>`}
function publicApplication(id){
 const l=L[id],d=careers[id];if(!l?.agency||p.job?.id===id)return;
 if(!inGovernment(id))return show('municipal',{id});
 const join=()=>citySession(id,'Job interview','speaking',.5,0,session=>{
  const merit=session.answer===0?p.skills[d[1]]:session.answer===1?p.skills.social:0;
  p.job={id,level:0,perf:Math.min(30,p.skills[d[1]]*2+5+merit),last:G.h>=lastClockIn(id)?G.day:0,days:0,vac:1,miss:0};
  logMemory('Joined '+l.n+'.','confident');msg(l.n,'You’re hired as '+d[5][0]+'. Clock in for a four-hour shift each weekday.');moodlet('confident','My first public service job here.',5,42);return 'Hired · '+d[5][0]
 },true);if(p.job)confirmBox('Switch careers?','Accepting this job replaces your current job and rank.',join,'Interview');else join()
}
function citySession(id,label,motion,h,cost,resolve,interview=false){
 const l=L[id];if(!inGovernment(id)||p.q.length||G.cash<cost)return;
 if(G.h+h>l.hours[1])return toast('The office is closing soon. Come back tomorrow.');
 const f=closestFixture(motion==='exercise'?['yoga','weights']:motion==='parcel'?['pallet','tools']:['counter','case','desk']);
 const data={category:'service',title:label,parts:['Check in',label,'Finish visit'],motions:['speaking',motion,'notes'],speaker:l.n,detail:l.desc};
 if(interview){const job=careers[id];Object.assign(data,{seconds:8.6,speaker:'Hiring manager · '+l.n,detail:'What would you bring to the '+job[5][0].toLowerCase()+' position?',choice:[SKILLS[job[1]]+' experience','Working with people'],replies:['We can build on that in training.','Residents appreciate a good listener.']})}
 guardTime(h,()=>livedStep(motion,label,h,cost,f,data,()=>{
  if(p.lot!==id||G.access?.forced||cost&&!spend(cost,label))return;
  const result=resolve(data);saveTimer=39;banner(result||label,l.n+' · '+clock(G.h),2250)
 }))
}
function councilName(k){return ({parks:'Recreation grants',health:'Evening counseling',family:'Meal assistance'})[k]||'No open project'}
function officePage(l){
 const id=l.id,open=inGovernment(id),v=G.municipal,a=residentCard(),closing=l.hours[1]-G.h;
 let out='';
 function offer(icon,n,summary,motion,h,cost,resolve,lock=''){
  const why=lock||(!open?'':closing<h?'Not enough time before closing':p.q.length?'Finish your current activity':G.cash<cost?'Not enough cash':'');
  out+=tile(icon,n,summary+' · '+spanLabel(h)+(cost?' · '+money(cost):n==='Buy a city bond'?'':' · free')+(why?' · '+why:''),()=>citySession(id,n,motion,h,cost,resolve),'',!open||!!why)
 }
 function once(icon,k,n,summary,motion,h,resolve,cost=0){
  const key='public_'+p.id+'_'+k;offer(icon,n,summary,motion,h,cost,()=>{G.cool[key]=G.day;return resolve()},G.cool[key]===G.day?'Done today':'')
 }
 if(id==='civicHall'){
  out+=`<div class="resident-pass"><small>PALMERA · RESIDENT SERVICES</small><b>${esc(p.f.name)}</b><span>${a.card?'Resident ID · '+String(G.seed).padStart(6,'0')+' / '+G.house.indexOf(p.id):'ID not yet issued'}</span><span>${esc(homeLot().n)}</span></div>`;
  if(!a.card)offer('file','Get your resident ID','For grants and city contracts','photo',.25,0,()=>{a.card=G.day;return 'ID issued'});
  out+='<h3>Community budget</h3>';
  if(v.until>=G.day)out+=`<p>${councilName(v.council)} is funded through day ${v.until}.</p>`;
  else for(const [key,n] of [['parks','Free guided classes'],['health','More recovery at Public Health'],['family','Relaxed meal eligibility']])offer('people',councilName(key),n+' for seven days','speaking',.75,0,()=>{v.council=key;v.until=G.day+6;skill('social',.3);G.rep=cl(G.rep+3,-100,100);msg(l.n,councilName(key)+' funded through day '+v.until+'.');return 'Project approved'},!a.card?'Get your ID first':'')
 }else if(id==='motorOffice'){
  const validity=n=>n<G.day?'Expired day '+n:'Valid through day '+n;
  out+=`<div class="resident-pass"><small>DRIVER RECORD · ${G.points} POINTS</small><b>${esc(p.f.name)}</b><span>${validity(a.license)}</span><span>${a.warnings} written warning${a.warnings===1?'':'s'}</span></div><p>Palmera registrations include basic liability cover. Optional motor cover at the bank helps with repairs and recovery.</p>`;
  offer('file','Renew driver license','Add 28 days','photo',.5,35,()=>{a.license=Math.max(a.license,G.day-1)+28;correctTicket('license');return 'License · day '+a.license},a.license>G.day+27?'Already renewed':'');
  for(const c of registeredFleet()){const end=vehicleTerm(c);offer('car',CAR[c.type].n+' · Register #'+c.id,validity(end),'notes',.35,26,()=>{v.fleet[c.id]=Math.max(end,G.day-1)+28;correctTicket('registration',c.id);return 'Registration updated'},end>G.day+27?'Already renewed':'')}
  offer('book','Driver refresher','Driving practice · remove one active point','study',1.5,24,()=>{a.training=G.day+7;skill('drive',.58);G.points=Math.max(0,G.points-1);return 'Course completed'},a.training>G.day?'Available day '+a.training:'');
  out+=tile('scales','Fines & hearings','Review or challenge a citation',()=>show('reports',{tab:'account'}))
 }else if(id==='housingDesk'){
  out+=`<p>Housing balance: <b>${money(G.bills)}</b>. Available to households with less than $600 on hand and in savings.</p>`;
  offer('home','Rent assistance','Up to $150 toward overdue bills','notes',.75,0,()=>{const n=Math.min(150,G.bills);G.bills-=n;v.rent=G.day+7;stress(-18);return money(n)+' paid toward housing'},!a.card?'Resident ID needed':v.rent>G.day?'Apply on day '+v.rent:!G.bills?'No outstanding bill':G.cash+G.bank>=600?'Over income limit':'');
  once('job','tenant','Tenant workshop','Budgeting practice · ease stress','study',1,()=>{skill('logic',.39);stress(-9)});out+=propertyLink()
 }else if(id==='commerceHall'){
  if(v.bond)out+=`<div class="note">$250 city bond · $263 deposited to savings on day ${v.bond.day}.</div>`;
  else offer('money','Buy a city bond','Pay $250 from savings · $263 back in 7 days','notes',.25,0,()=>{if(bankChange(-250,'Municipal bond'))v.bond={day:G.day+7,principal:250};return v.bond?'City bond purchased':'Not enough savings'},G.bank<250?'Need $250 in savings':'');
  const shops=ownedLots().filter(x=>ownership(x)==='shop');
  for(const x of shops)offer('job','Supplier contract · '+x.n,'Earn 24% more for 7 days','notes',1,65,()=>{v.contracts[x.id]=G.day+6;return 'City contract · '+money(rentalReturn(x))+' next payout'},supplierBoost(x)?'Active through day '+v.contracts[x.id]:!a.card?'Resident ID needed':'');
  if(!shops.length)out+=tile('job','Supplier contracts','Own a business to apply · view listings',()=>mapLayerGo('businesses'));out+=tile('money','Portfolio','Compare investments',()=>show('bank',{tab:'markets'}))
 }else if(id==='benefits'){
  const cap=activeProject('family')?480:230;
  offer('food','Community kitchen','A hot lunch for households below '+money(cap),'meal',.5,0,()=>{G.cool.cityMeal=G.day;changeNeed({food:61,water:34});p.bio.nutrition=cl(p.bio.nutrition+18,0,100);return 'Lunch served'},G.cool.cityMeal===G.day?'Used today':G.cash+G.bank>=cap?'Over income limit':'');
  once('people','parent','Parenting circle','Family planning, boundaries & shared care','speaking',1,()=>{stress(-13);skill('parenting',.54);changeNeed({social:19});for(const c of G.children)c.care=cl(c.care+5,0,100);moodlet('calm','I have help with family decisions.',5,32)});
  out+=tile('heart','Household','Family plans and care',()=>show('house',{tab:'family'}))
 }else if(id==='publicWorks'){
  out+=`<div class="note">Court-ordered service · ${v.hours} hour${v.hours===1?'':'s'} remaining.</div>`;
  const hours=Math.min(v.hours||2,2);once('tool','crew',v.hours?'Complete community service':'Volunteer with the crew','Sort repair supplies · community standing','parcel',hours,()=>{v.hours=Math.max(0,v.hours-hours);skill('mechanic',.45);G.rep=cl(G.rep+3,-100,100);compliance(2);recordCase('Public Works','Crew service',hours+'h completed');return 'Crew assignment complete'});
  once('job','reentry','Employment coaching','Reentry help and interview practice','notes',.75,()=>{skill('social',.32);residentCard().plan=G.day+7;return 'Next shift · performance bonus'})
 }else if(id==='communityCare'){
  once('calm','care','Private counseling','Stress, relationships and coping','speaking',.75,()=>{stress(activeProject('health')?-39:-24);changeNeed({comfort:18});moodlet('calm','Talked through what’s been happening.',5,38)});
  once('heart','recover','Guided recovery','Rest and reduce soreness','breathe',.5,()=>{p.bio.load=cl(p.bio.load-14,0,100);p.bio.sore=Math.max(0,p.bio.sore-2);changeNeed({energy:15,comfort:14})});out+=medicalLink()+tile('shield','Safety & support','Confidential help and boundaries',()=>show('support'))
 }else if(id==='recreation'){
  once('body','fitness','Group fitness','Stretch, build fitness and socialize','exercise',.75,()=>{skill('body',.51);changeNeed({fun:27,water:-11,social:16});p.bio.load=cl(p.bio.load+11,0,100);p.bio.fitness=cl(p.bio.fitness+2,0,100);moodlet('energized','Practiced with the group.',4,29)},activeProject('parks')?0:8);
  once('star','coach','Volunteer coaching','Help with today’s class','speaking',1,()=>{skill('social',.35);skill('parenting',.22);G.rep=cl(G.rep+2,-100,100)})
 }
 const job=careers[id];return `<div class="stack">${out}</div><h3>Public employment</h3>`+(p.job?.id===id?tile('job','My shift',job[5][p.job.level]+' · start by '+clock(lastClockIn(id)),()=>show('shift')):tile('job','Interview · '+job[5][0],money(job[4])+' per shift · weekdays · '+SKILLS[job[1]]+' · 30m interview',()=>publicApplication(id),'',!open||closing<.5))
}
V.municipal=o=>{
 const l=L[o.id],v=G.municipal;
 if(l?.agency){const here=inGovernment(l.id);
  return panel(l.n,days[(G.day-1)%7]+' · '+clock(G.h)+' · '+money(G.cash),`<div class="bureau-head" style="--civic:${l.col}"><small>${district(l.x,l.z)}</small><strong>${l.agency[0]}</strong><p>${l.desc}</p>${tag(hoursLabel(l),serviceOpen(l)?'good':'')}</div>`+(here?'':`<p>Visit the counter during opening hours to use these services.</p>`+btn('Show on map',()=>openMap(l.id),'fill',false,'pin'))+officePage(l),btn('Back',back)+btn('All offices',()=>show('municipal'),'primary',false,'file'),'narrow','file')
 }
 const rows=places.filter(x=>x.agency).map(x=>tile(x.id==='motorOffice'?'car':x.id==='commerceHall'?'money':'file',x.n,x.desc,()=>show('municipal',{id:x.id}),tag(serviceOpen(x)?'Open':'Closed',serviceOpen(x)?'good':''))).join('');
 return panel('Government','City of Palmera · '+clock(G.h),`<div class="bureau-head"><small>RESIDENT SERVICES</small><strong>${esc(p.f.name)}</strong><p>${residentCard().card?'Resident ID active':'Get a resident ID at City Hall'} · ${G.points} driving points${v.hours?' · '+v.hours+'h of service due':''}</p></div>`+`<p>Choose an office to check eligibility, hours and directions. Visits and job interviews take place in person.</p><div class="stack">${rows}</div>`,btn('Back',back)+btn('Public jobs',()=>show('work',{tab:'jobs',sector:'public'}),'',false,'job')+btn('Map',()=>mapLayerGo('government'),'primary',false,'map'),'narrow','file')
};
