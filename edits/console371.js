// A directory of bounded, live game editors. No reflection over arbitrary
// save fields: time, debts, signing, contracts and expiry have owners.
const modules371={
 player:['Player','user','Quick actions & session cheats','cash money bank bills unlimited recovery invincible skills health age fuel perks charisma xp needs'],
 biology:['Biology','heart','Health, sleep & recovery','medical wellness body pain limbs fitness hunger fatigue illness injury nutrition metabolism immune alcohol sober energy cycle age days caffeine',biology371],
 values:['Characters','people','NPCs, relationships & skills','friendship needs romance respect trust contacts npc purse skill emotion attributes stamina'],
 family:['Household','home','Family, pets & housing','rent care children dog cat grades bond devices thermostat bills repairs property',family371],
 papers:['Licenses','file','IDs, driving classes & permits','licence license endorsement dmv suspension identity proof registration fines lessons driving test sport vehicle motorcycle commercial permit transport driver',papers371],
 care:['Care & cover','shield','Health plans, debt & insurance','claim deductible medicine billing hospital pharmacy rehab coverage doctor agreement harbor recovery health',care371],
 business:['Businesses','job','Counters, stock & payroll','till merchant stores investment business quality lease staffing equipment wages business desk company restock reputation supplies job',business371],
 retail:['Shopping','bag','Prices, savings & stores','stock grocery quickcart delivery inventory supermarket discounts economy market club shelf order',retail371],
 finances:['Finances','money','Portfolio, bills & loans','bank accounts mortgage housing property stocks shares rent dividends interest income cash investments credit',finances371],
 world:['World','sun','Time, weather & simulation','city traffic life settings teleport travel weather forecast rain town calendar bias autonomy accident clock change day schedules events'],
 works:['Utilities','water','Power, water & plants','outage energy grid billing household repairs crop soil garden heating service energy power maintenance',works371],
 auto:['Vehicles','car','Garage, condition & fuel','repair car bike storage paint tune truck battery add spawn motorcycle'],
 device:['Devices','desktop','Phones, computers & apps','battery computer device os network music soundwave tech phone mobile tablet desktop driver mode dashplay auto maps',device371],
 inventory:['Items','box','Bag, kitchen & furniture','inventory household apartment build buy upgrade home furniture clothing grocery ingredient pantry fridge kitchen food clean groceries medicine supplies equipment'],
 laundry218:['Laundry','shirt','Care, wear & drying','linen fabric outfit wash clothing rack detergent water clean washing machine'],
 sports:['Sports','trophy','Varsity, scouting & form','gameday career contract flag football baseball basketball training soccer pitch hockey game league professional athlete',sports371],
 progress:['Progress','flag','Career, parole & education','points crimes police law record cases fine court wanted stars arrests parole release shifts employment job university campus degree credits tuition mission tasks assignment'],
 studio108:['Studio','camera','Camera, music & artist career','shows listeners photos music sound film view perspective merch band recording media director'],
 city:['City records','grid','Residents, crews & districts','community politics council districts reputation neighborhood npc members influence records ward city services legal community service',city371],
 project343:['Project','download','Build files & memory','download source archive release files project zip']
};
function shell371(o,t,html){
 const m=modules371[t],active=Object.values(cheats).filter(Boolean).length;
 const go=k=>{o.tab=k;o.menu371=false;o.search371='';delete o.undo371;redraw()};
 const nav=Object.entries(modules371).map(([k,[n,i,sub,terms]])=>`<button type="button" data-cat371="${esc(foldText([n,sub,terms].join(' ')))}" aria-pressed="${t===k}" ${action(()=>go(k))}>${ic(i,17)}<span>${n}</span>${ic('right',12)}</button>`).join('');
 const mobile=o.menu371===undefined?t==='player':o.menu371;
 return `<div class="split371 ${mobile?'chooser371':''}"><aside><div class="seek371">${ic('search',16)}<input id="seek371" type="search" value="${esc(o.search371||'')}" placeholder="Find a system" aria-label="Find a system" autocomplete="off" maxlength="48"></div><nav aria-label="Debug systems">${nav}<p hidden id="none371">No matching systems.</p></nav></aside><div class="main371"><button class="return371" ${action(()=>{o.menu371=true;redraw()})}>${ic('back',15)} All systems</button><header><div class="mark371">${ic(m[1],23)}</div><div><strong>${m[0]}</strong><small>${m[2]}</small></div><button title="Go to session cheats" ${action(()=>go('player'))}>${active?active+' active':'Session'}</button></header>${html}</div></div>`
}
function hold371(){
 // Same question on touch as Shift+F12. No permanent developer entry in Pause.
 const title=$('panel').querySelector('.head h1');if(!title)return;
 let handle=0;
 title.onpointerdown=e=>{clearTimeout(handle);if(e.pointerType!=='mouse')handle=setTimeout(()=>{if(current()?.id==='pause')askRoyal()},950)};
 title.onpointerup=title.onpointercancel=title.onpointerleave=()=>clearTimeout(handle);
 title.oncontextmenu=e=>e.preventDefault()
}
function lookup371(label){return `<div class="seek371">${ic('search',16)}<input type="search" id="narrow371" placeholder="${label}" aria-label="${label}" autocomplete="off"></div>`}
function bindConsole371(o){
 const seek=$('seek371');if(!seek)return;
 const buttons=[...$('panel').querySelectorAll('[data-cat371]')];
 seek.oninput=()=>{const words=foldText(o.search371=seek.value).split(/\s+/);let found=false;for(const v of buttons){v.hidden=!words.every(w=>v.dataset.cat371.includes(w));found||=!v.hidden}$('none371').hidden=found};
 seek.onkeydown=e=>{if(e.key==='Enter'){
  e.preventDefault();const value=foldText(seek.value).trim(),visible=buttons.filter(b=>!b.hidden);
  (visible.find(b=>foldText(b.textContent).startsWith(value))||visible[0])?.click()
 }};seek.oninput();
 if(!o.search371){const selected=buttons.find(b=>b.getAttribute('aria-pressed')==='true');if(selected&&selected.parentElement.scrollHeight>selected.parentElement.clientHeight)selected.parentElement.scrollTop=Math.max(0,selected.offsetTop-selected.parentElement.clientHeight*.5)}
 const narrow=$('narrow371');if(narrow)narrow.oninput=()=>{for(const field of narrow.parentElement.nextElementSibling.children)field.hidden=!foldText(field.textContent).includes(foldText(narrow.value))};
 if($('undo371'))$('undo371').disabled=!o.undo371
}
function sync371(obj,key){
 if(obj===G&&key==='points')residentCard().points=G.points;
 if(obj===p.bio&&key==='bac341'){obj.gut341=0;obj.peak341=obj.bac341;obj.warned341=0}
 saveTimer=39;hudTimer=0
}
function commit371(el,obj,key,value){
 if(value===obj[key])return;
 const old=el.was371===undefined?obj[key]:el.was371,o=current().arg;
 if(!el.dataset.active371){el.dataset.active371='1';o.undo371={obj,key,old,extra:obj===p.bio&&key==='bac341'?{gut341:obj.gut341,peak341:obj.peak341,warned341:obj.warned341}:null}}
 obj[key]=value;sync371(obj,key);if($('undo371'))$('undo371').disabled=false
}
function undoButton371(o){
 const undo=()=>{const u=o.undo371;if(!u)return;if(u.old===undefined)delete u.obj[u.key];else u.obj[u.key]=u.old;sync371(u.obj,u.key);if(u.extra)Object.assign(u.obj,u.extra);delete o.undo371;redraw(true)};
 return `<button class="btn small" id="undo371" title="Undo last number on this page" ${action(undo)}>${ic('back',14)} Undo value</button>`
}
function jump371(){const val=$('sim-time').value;if(!val||G.rideJob||inFacility())return;const [h,m]=val.split(':').map(Number),delta=h+m/60-G.h;if(abs(delta)<1/120)return;advance(mod(delta,24))}
const group371=(name,text,body='')=>`<section class="group371"><h3>${name}</h3>${text?`<p>${text}</p>`:''}${body}</section>`;
const action371=(...buttons)=>`<div class="actions">${buttons.join('')}</div>`;
const pack371=(obj,list)=>`<div class="editor-grid">${list.map(([k,label,hi=100,lo=0,dec=0])=>editValue(obj,k,label,hi,lo,dec)).join('')}</div>`;
function pick371(o,key,label,opts,initial){return select(label,initial,opts,v=>{delete o.undo371;o[key]=v;redraw(true)})}
function clearBuzz371(a){Object.assign(a.bio,{bac341:0,gut341:0,peak341:0,rounds341:0,hang341:0,warned341:0})}
function biology371(o,{quick,session}){
 const a=G.people[o.who]||p,b=a.bio,pain=body120(a).parts;
 let h=pick371(o,'who','Character',Object.fromEntries(people().map(x=>[x.id,x.f.name+(x===p?' · You':'')])),a.id);
 h+=action371(quick('Rested',()=>Object.assign(b,{load:0,sore:0,debt:0,stamina:100,sleep:8}),'sun'),quick('Sober',()=>clearBuzz371(a),'water'),quick('Full recovery',()=>debugRestore(a),'care',!!a.dead));
 h+=group371('Condition',`${G.flags.biology?'Body simulation is on.':'Body simulation is off in World.'} Health and energy run from 1 to 100. Higher stress and strain reduce readiness.`,pack371(a,[['hp','Health',100,1]])+pack371(b,[['stamina','Stamina'],['fitness','Fitness'],['nutrition','Nutrition'],['stress','Stress'],['load','Strain'],['immunity','Immunity'],['digestion','Digestion'],['battery','Social energy'],['alert','Alertness'],['wet','Wetness'],['exposure','Exposure'],['swim','Swimming']]));
 h+=group371('Recovery','Sleep, symptoms and caffeine use city hours. Injury and regional pain are separate.',pack371(b,[['sleep','Last sleep · h',24,0,1],['todaySleep','Slept today · h',24,0,1],['debt','Sleep debt · h',20,0,1],['injury','Injury',100,0,1],['ill','Illness · h',100,0,1],['sore','Soreness · h',24,0,1],['caffeine','Caffeine · h',24,0,1],['hang341','Hangover · h',12,0,1],['ageDays','Days since birthday',G.diary227.annual?364:27]])+(a===p?pack371(b,[['bac341','Blood alcohol · %',.4,0,3]]):''));
 h+=group371('Regional pain','0 = pain free. Clearing pain keeps fitted devices and existing medical records.',`<div class="editor-grid">${areas120.map((l,i)=>editValue(pain[i],'pain',l)).join('')}</div>`+action371(quick('Relieve pain',()=>{for(const v of pain)v.pain=0},'care')));
 return h+group371('Session · active player','',session('Stay rested','rest371')+session('Keep immunity & nutrition full','fit371'))
}
function works371(o,{quick}){
 const g=G.grid114,m=outage114(),a=supply164(homeLot(),false),b=supply164(homeLot(),true);
 const cut=mode=>{Object.assign(g,{mode,start:now(),end:mode?now()+1:0,reported:false,dispatch164:0})};
 let h=group371('Home service',`${esc(homeLot().n)} · ${m===1?'No power':m===2?'Low pressure':g.mode?'Scheduled work':'In service'}. ${G.flags.rent?'Tests interrupt service for one hour.':'Enable rent and bills in World to test outages.'}`,pack371(g,[['e','Power · kWh',320,0,2],['w','Water · L',5000]])+action371(quick('Power cut',()=>cut(1),'bolt',!G.flags.rent||!!g.mode),quick('Water cut',()=>cut(2),'water',!G.flags.rent||!!g.mode),quick('End maintenance',()=>cut(0),'check',!g.mode)));
 h+=group371('Network',`${esc(a.name)} · ${demand164(a)}% demand<br>${esc(b.name)} · ${demand164(b)}% demand`,action371(...[a,b].map(y=>quick(y.water?'Visit water station':'Visit substation',()=>debugTeleport(L[y.id]),'pin',!!inFacility()||!!G.rideJob||!!G.task?.ride))));
 return h+group371('Garden',G.room.plants?'Growth still needs a viable plant.':'Plant a seed in a garden planter to start a crop.',pack371(g,[['soil','Moisture'],['roots','Root health'],['growth','Growth'],['green','Plant health']])+action371(quick('Water garden',()=>g.soil=g.roots=g.green=100,'water'),quick('Ripen crop',()=>{g.growth=100;G.room.harvest=G.day},'seed',!G.room.plants)))
}
function papers371(o,{quick}){
 const a=residentCard(),r=locker(),today=G.day,owned=G.cars.filter(c=>c.own&&(!c.removed||c.stored)&&!lightRide(c));
 const restore=()=>{a.suspended=a.revoked=a.appealed=G.points=a.points=0;a.lastPoint=G.local.lastPoint=G.day;a.license=today+27};
 const clear=()=>{a.license=0;a.endorsements=[]};
 const docs=()=>{a.card=a.social=today;a.address=homeId();a.proof=today+13};
 const changeClass=k=>{if(!qualified('D'))return;a.endorsements=a.endorsements.includes(k)?a.endorsements.filter(t=>k!==t):[...a.endorsements,k]};
 let h=group371('Personal documents',`${esc(p.f.name)} · ${a.card?'Resident ID on file':'No resident ID'} · ${a.social?'Social record verified':'No Social Security record'}. ${a.proof>=today?'Proof through '+short227(a.proof):'No current address proof.'}`,action371(quick('Issue ID & proof',docs,'file'),quick('Clear ID records',()=>Object.assign(a,{card:0,social:0,address:'',proof:0}),'close',!a.card&&!a.social)));
 h+=group371('Motor vehicles',`${esc(statusLicense(a))} · ${termText(a.license)}. Reinstating clears points and holds, not court cases or unpaid tickets.`,action371(quick('Issue Class D',restore,'car'),quick('All classes',()=>{restore();a.endorsements=['M','B','P']},'check'),quick('Suspend 2 days',()=>{a.suspended=today+2},'clock',!a.license||!!a.revoked),quick('Remove license',clear,'close',!a.license))+`<div class="cheat-quick">${['M','B','P'].map(k=>quick((a.endorsements.includes(k)?'Remove ':'Add ')+k+' · '+licenseNames[k],()=>changeClass(k),a.endorsements.includes(k)?'check':'plus',!qualified())).join('')}</div>`+pack371(G,[['points','Driving points',120]])+pack371(a,[['warnings','Warnings',999],['license','Valid to city day',today+365],['suspended','Hold ends on day',today+365]])+`<p>Today is city day ${today}. Zero clears a date. To apply the normal penalties, add a point through the DMV.</p>`+action371(quick('DMV · add point',()=>addDemerits(1),'plus'),quick('Pass road tests',()=>{for(const k of licenseTypes){a.passed[k]=today+6;a.lessons[k]=today}},'check')));
 if(owned.length){const c=owned.find(c=>c.id===+o.reg371)||owned[0];h+=group371('Registration',termText(vehicleTerm(c)),pick371(o,'reg371','Vehicle',Object.fromEntries(owned.map(c=>[c.id,vehicleTag(c)])),c.id)+action371(quick('Register 28 days',()=>G.municipal.fleet[c.id]=today+27,'file'),quick('Expire',()=>G.municipal.fleet[c.id]=today-1,'clock')))}
 return h+group371('City permits',`${validTier()?papers[r.tier].name+' · until '+dayStamp(r.until):'No active permit'}. Does not add gear to your inventory.`,action371(...['Clear permit','Sport · 14 days','City · 28 days'].map((label,i)=>quick(label,()=>{r.tier=i;r.until=i?now()+i*336:0;loadoutKey()},'shield'))))
}
function care371(o,{quick}){
 const r=recordOf(p),b=body120(p),plan=b.until>now()?b.tier:0,active=visit367();
 return group371('Mercy Health',`${esc(p.f.name)} · ${careOf(p)?'In treatment':'No active treatment'}. ${active?'Next consult: '+visitLabel367(active)+'.':''}`,pack371(r,[['debt','Medical debt · $',1e6],['well','Wellness']])+action371(quick('Clear balance',()=>r.debt=0,'check',!r.debt),quick('Reset rehab wait',()=>b.next=0,'clock',!b.next)))+group371('Harbor Mutual',`${plans120[plan][0]}${plan?' · ends '+dayStamp(b.until):''}. ${b.claims.length} medical statements. A test plan changes future costs only, without a signature or premium.`,action371(...plans120.map(([name,fee,d],i)=>quick(name,()=>{Object.assign(b,{tier:i,until:i?now()+168:0,deduct:d,oop358:0})},'shield',!!plan)))+(plan?pack371(b,[['deduct','Deductible left · $',plans120[plan][2]],['oop358','Out of pocket · $',cap358[plan]]])+action371(quick('Reach deductible',()=>b.deduct=0,'check'),quick('Reach maximum',()=>b.oop358=cap358[plan],'check')):''))+group371('Property & auto',`${G.harbor358?.policies?.length||0} policies on file. Open the original claim to review an offer or payment. Signed terms and closed claims are read-only here.`,action371(btn('Open insurance',()=>open359(),'small',inFacility(),'shield'),btn('Agreements',()=>papers360(),'small',inFacility(),'file')))
}
function family371(o,{quick,session}){
 const r=G.grid114;
 let h=group371('At home',`${esc(homeLot().n)} · ${G.house.length} household members. ${G.children.length} children, ${G.pets.length} pets.`,pack371(G.room,[['clean','Cleanliness']])+pack371(G.air182,[['room','Room temp · °C',45,4,1],['target','Target · °C',30,16],['rh','Humidity · %']])+pack371(r,[['hot331','Hot water · L',112]])+action371(quick('Restore furnishings',()=>G.room.fs.forEach(f=>f.condition=100),'tool'),quick('Clean home',()=>G.room.clean=100,'home')));
 for(const kid of G.children)h+=group371(esc(kid.name),'Child',pack371(kid,[['care','Care'],['bond','Bond'],['grade','Grade']]));
 for(const dog of G.pets)h+=group371(esc(dog.name),dog.kind,pack371(dog,[['food','Food'],['love','Affection'],['skill','Training',10]]));
 return h+group371('Session','',session('Keep pets cared for','pets371'))
}
function business371(o,{quick,session}){
 const all=Object.values(G.ops352?.units||{}),v=all.find(v=>v.id===o.company371)||all[0];
 let h='';if(v){const l=L[v.id],r=closing352(l,v);
 h+=pick371(o,'company371','Operating counter',Object.fromEntries(all.map(v=>[v.id,L[v.id].n])),l.id);
 h+=group371(v.lease?'Leased counter':'Managed business',`${sector352(l)[0]} · ${v.lock?'Today’s shift is locked. Staffing and prices apply next shift.':'Opens '+usClock44(openHour352(l))+' · '+r.note+'.'} ${r.sold} orders · ${money(r.pay)} wages.`,pack371(v,[['till','Till · $',1e8],['stock','Supply units',limit352],['team','Staff · 0 pauses',3],['quality','Equipment · %'],['rep','Reputation',100,10]])+select('Price tier',v.price,levels352,x=>{v.price=+x;saveTimer=39;redraw(true)})+action371(quick('Add $500',()=>v.till=Math.min(1e8,v.till+500),'money'),quick('Fill supplies',()=>v.stock=limit352,'box'),quick('Repair',()=>v.quality=100,'tool'),quick('Refresh forecast',()=>{},'clock'))+toggle('Automatic restocking',v.auto,x=>{v.auto=x;saveTimer=39}));}
 const choice=parcels.filter(l=>suitable352(l)&&!operation352(l)&&(!leased352()||ownership(l)==='shop')).sort((a,b)=>a.n.localeCompare(b.n));
 if(choice.length){const l=choice.find(l=>l.id===o.lease371)||choice[0],q=estimate352(l),problem=startIssue352(l);
 h+=group371('Open a counter',`No duplicate deeds. Review a real agreement before opening. ${problem?esc(problem):'Startup total: '+money(q.total)+'.'}`,pick371(o,'lease371','Available locations',Object.fromEntries(choice.map(l=>[l.id,l.n+' · '+location311(l)])),l.id)+action371(quick('Fund setup',()=>G.cash=Math.min(1e9,G.cash+q.total),'money'),btn(q.fee?'Review lease':'Manage',()=>start352(l),'small primary',!!problem,'file')))}
 return h+group371('Session','',session('Maintain all equipment','crew371'))
}
function retail371(o,{quick}){
 const list=sites366().sort((a,b)=>a.n.localeCompare(b.n)),l=list.find(v=>v.id===o.store371)||list[0],ks=goods357(l,shopList(l.template||l.id)).filter(k=>own(ITEMS,k)),k=ks.includes(o.sku371)?o.sku371:ks[0];
 let h=group371('Market',`1.00 = normal price level. Recalculated each morning. ${days357()?'Stockyard membership · '+days357()+' days left.':'No active club discount.'}`,pack371(G,[['market','Price index',1.65,.68,2]])+action371(quick('Low prices',()=>G.market=.8,'money'),quick('Reset index',()=>G.market=1,'back'),quick('Club · 7 days',()=>retail357().through=G.day+6,'calendar',!!days357())));
 h+=pick371(o,'store371','Branch',Object.fromEntries(list.map(v=>[v.id,v.n+' · '+location311(v)])),l.id);
 h+=group371(esc(l.retail357.department),`${supplyLabel366(l)} · ${G.town.orders.filter(v=>v.store===l.id).length} open orders. Prepaid orders keep their quoted price.`,pick371(o,'sku371','Product',Object.fromEntries(ks.map(k=>[k,ITEMS[k][0]])),k)+timeFact('Shelf price',money(price(k,l.id)))+pack371(G.stocks,[[l.id+':'+k,'On shelf',200]])+action371(quick('Sell out',()=>setStock(l.id,k,0),'box'),quick('Restock 20',()=>setStock(l.id,k,stock(l.id,k)+20),'plus'),quick('Check price',()=>{},'money')));
 return h
}
function finances371(o,{quick}){
 const loan=G.town.loan;
 let h=group371('Palmera Trust',`Today’s income estimate: ${money(dailyIncome())}. Household bill estimate: ${money(houseCost91().total)}.`,pack371(G,[['cash','Cash · $',1e9],['bank','Savings · $',1e9],['bills','Unpaid bills · $',1e9]])+action371(quick('Add $10,000 to savings',()=>bankChange(Math.min(10000,1e9-G.bank),'Debug deposit'),'money'),quick('Clear bills',()=>G.bills=0,'check')));
 if(loan)h+=group371('Mortgage',esc(L[loan.id].n)+' · '+money(loan.owed)+' outstanding.',pack371(loan,[['payment','Payment',1e6,1],['missed','Missed payments',1000]]));
 h+=group371('Investments','Share adjustments here are free. Selling them in game affects your bank balance.',funds.map((f,i)=>pack371(G.town.portfolio[i],[['shares',f[0]+' · shares',1e6],['cost','Book cost · $',1e9]])).join(''));
 return h
}
function device371(o,{quick,session}){
 const units=[...Object.keys(G.modern.phones).map(id=>handUnit(false,id)),...units300()],key=u=>(u.pc?'pc:':'phone:')+u.id;
 const u=units.find(u=>key(u)===o.unit371)||handUnit(),a=u.data;
 const h=pick371(o,'unit371','My devices',Object.fromEntries(units.map(u=>[key(u),u.model.n+' · '+u.model.line])),key(u));
 return h+group371(esc(u.model.n),`${esc(u.model.line)} · ${a.apps.length} installed apps · ${u.space} GB. Changes affect only this device.`,(u.pc&&!book300(u)?'':pack371(a,[[u.pc?'cell269':'charge','Battery · %']])+action371(quick('Full charge',()=>a[u.pc?'cell269':'charge']=100,'bolt'),quick('Drain battery',()=>a[u.pc?'cell269':'charge']=0,'battery225')))+(!u.pc?toggle('DashPlay cable',!!a.mount,v=>{a.mount=v;saveTimer=39;hudTimer=0})+toggle('Driving Focus',!!a.quiet287,v=>{a.quiet287=v;saveTimer=39})+action371(quick('Forget paired cars',()=>a.paired287=[],'car',!a.paired287?.length)):'')+toggle('Wi-Fi',a.wifi170!==false,v=>{a.wifi170=v;saveTimer=39})+`<p>${esc(a.apps.join(' · ')||'Built-in software only')}</p>`)+group371('Session','',session('Charge all portable devices','bag371'))
}
function sports371(o,{quick}){
 const c=athlete141(),k=leagueIds.includes(o.sport371)?o.sport371:c.id,d=entered141(c,k),locked=!!(c.tour&&!c.tour.done&&c.tour.id===k);
 return pick371(o,'sport371','Sport',Object.fromEntries(leagueIds.map(id=>[id,leagueDefs[id].name])),k)+group371('Scouting report',`${role141(d)} · ${leagues141[d.level]}. ${locked?'Finish your contract before changing leagues.':'Two tapes qualify you for a trial.'}`,pack371(d,[['tapes','Game tapes',999],['varsity','Varsity games',999],['form','Form'],['trust','Coach trust'],['caps','Appearances',9999],['titles','Titles',999]])+select('Varsity tier',d.college369,['Conference','Regional','National'],v=>{d.college369=+v;saveTimer=39;redraw(true)})+(locked?'':select('Pro tier',d.level,leagues141,v=>{d.level=+v;saveTimer=39;redraw(true)}))+action371(quick('Qualify for trial',()=>d.tapes=Math.max(2,d.tapes),'check',available141(d)),quick('Ready to train',()=>d.drill=d.focus369=0,'trophy')))
}
function city371(o,{quick}){
 const list=G.network.wards124;const w=list[+o.ward371]||list[0];
 let h=group371('City Hall',`${G.municipal.council?esc(G.municipal.council)+' initiative':'No current initiative'} · ${G.civic.cases.length} court records · ${G.fines.length} citations.`,pack371(G.municipal,[['hours','Service hours',1000]])+pack371(G.parole,[['value','Compliance'],['checks','Check-ins',9999],['clean','Clean days',9999]]));
 if(w)h+=pick371(o,'ward371','District',list.map(w=>w.area),list.indexOf(w))+group371('Local influence',esc(w.line),pack371(w.points,w.points.map((n,i)=>[i,syndicates[i]?.name||syndicates[i]?.[0]||'Crew '+(i+1)]))+action371(quick('Even split',()=>w.points.fill(33),'people')));
 return h
}
