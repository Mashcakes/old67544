// Every serial model has independent storage, downloads, upgrades and wallpaper.
const handsetModels={
 leaf:['FruitPhone SE','FruitOS','fruit',24,1,0,'#f18568','4.9″ LCD · 1× camera'],
 lime:['FruitPhone 14','FruitOS','fruit',48,1.55,385,'#88c6a4','6.1″ OLED · dual lens'],
 orchard:['FruitPhone 16 Max','FruitOS','fruit',96,2.45,795,'#dab583','6.7″ OLED · 5× zoom'],
 cove:['ClonePhone C12','Droid · Cyan','droid',32,1.16,148,'#62c7d2','6.3″ LCD · twin speakers'],
 nova:['ClonePhone Nova S','Droid · Sumsong','droid',64,1.92,512,'#bc95df','6.6″ OLED · 3× zoom'],
 pixel:['ClonePhone Dot 9','Droid · Gooble','droid',48,2.1,445,'#c8d47c','6.2″ OLED · night camera'],
 flip:['ClonePhone Flex Z','Droid · Sumsong','droid',96,2.64,925,'#78a7e8','7.4″ folding OLED · cover display']
};
const computerModels={
 harbor:['Harbor Office 4','WindowBox','tower',16,1,0,'#6899d3','4 cores · 8 GB RAM'],
 trail:['Chroma Air','CloudDesk','book',24,1.2,290,'#4bc4ad','13″ notebook · 8 GB RAM'],
 pear:['FruitBook M3','Orchard Desktop','book',48,1.74,629,'#cb8fc6','14″ notebook · 16 GB RAM'],
 tower:['Vector Forge X','WindowBox','tower',64,2.12,780,'#a98af3','12 cores · 32 GB RAM'],
 pro:['Studio Nova','Orchard Desktop','tower',96,2.36,990,'#f3b077','16 cores · 64 GB RAM']
};
const pcTitles={
 contracts:['job','Freelance Desk',7,'Take a paid layout brief','logic','Studio contract'],
 artroom:['camera','Color Studio',12,'Edit a local campaign','art','Photo commission'],
 lectures:['book','Open Campus',4,'Study a lesson in logic','logic','Distance learning'],
 index:['money','Market Floor',6,'Research funds & access your portfolio','logic','Fund analysis'],
 party:['chat','Community Wire',3,'Host a discussion with neighbors','social','Community roundtable'],
 racing:['car','Circuit Practice',14,'Practice driving and unwind','drive','Simulator practice']
};
const programGroups={
 'City':['Government','Parking','Explore','Beaches','Court','Fines & reports','Lawyers','Gear & licenses','City news','Fuel','Order taxi','Rideshare','Vehicles','Transit'],
 'Money':['Bank','Work','Property','Orders','University','Campus'],
 'Life':['Fitness','Plans','Interests','Household','Progress','Checklist','Wait']
};
const programNotes={
 Bank:'Savings, investments and transfers',Work:'Jobs, shifts and local gigs',Property:'Buy, sell or manage a property',Government:'Public services and careers',Parking:'Find spaces and pay meters',Fitness:'Guided sessions and a training log',Court:'Hearings and case records',Vehicles:'Find, deliver and customize rides',Orders:'Groceries, medicine and pickup',Explore:'Local attractions and postcards',Plans:'Dates, friends and invitations',Lawyers:'Counsel and legal assistance',Rideshare:'Book a car to any address','Order taxi':'Metered rides around town',Interests:'Places to practice your hobbies',University:'Westgate enrollment and classes',Household:'Pets, children and your home',Fuel:'Charging and filling stations',Beaches:'Find a pier or beach',Progress:'Your milestones and achievements',Checklist:'Things to try in Palmera',Wait:'Choose when to resume','City news':'Local headlines and forecasts','Gear & licenses':'Permits and renewals','Fines & reports':'Tickets, incidents and deadlines',Campus:'Classrooms, sports and residence halls'};
function deviceSpec(d){const [n,line,os,gb,chip,price,color,desc]=d;return {n,line,os,gb,chip,price,color,desc}}
const programCost=name=>1+name.length%4;
const deviceLib=(pc=false)=>pc?computerModels:handsetModels;
function loadMachine(x,pc){return {apps:[...new Set(arr(x?.apps).filter(n=>typeof n==='string'&&n.length<=38&&(!pc||own(pcTitles,n))))].slice(0,64),storage:int(x?.storage,0,0,2),chip:int(x?.chip,0,0,2),graphics:pc?int(x?.graphics,0,0,2):0,paper:int(x?.paper,0,0,3)}}
function readModern(x){
 const load=(all,first,pc)=>Object.fromEntries(Object.keys(deviceLib(pc)).filter(k=>k===first&&(pc||!own(handsetModels,x?.phone)||!all?.[x.phone])||all?.[k]).map(k=>[k,loadMachine(all?.[k],pc)]));
 const phones=load(x?.phones,'leaf',false),desks=load(x?.desks,'harbor',true);
 return {phones,desks,phone:own(phones,x?.phone)?x.phone:'leaf',pc:own(desks,x?.pc)?x.pc:'harbor',miles:x?.miles!==false,activities:arr(x?.activities).slice(-24).map(r=>({day:int(r?.day),who:text(r?.who,'me',30),name:text(r?.name,'Training',48),minutes:int(r?.minutes,0,0,360),effort:int(r?.effort,1,1,3)}))}
}
function handUnit(pc=false,id=''){
 const s=G.modern,k=id||(pc?s.pc:s.phone),model=deviceSpec(deviceLib(pc)[k]),data=(pc?s.desks:s.phones)[k];
 return {pc,id:k,data,model,space:model.gb+24*(data?.storage||0),speed:model.chip+.52*(data?.chip||0),used:data?.apps.reduce((v,n)=>v+(pc?pcTitles[n][2]:programCost(n)),0)||0}
}
const computerBoost=()=>{const u=handUnit(true);return 1+(u.speed-1)*.24+u.data.graphics*.09};
const builtIn=n=>coreHome.includes(n)||dockApps.includes(n)||['Wait','Saves','My ride'].includes(n);
const appOn=n=>builtIn(n)||handUnit().data.apps.includes(n);
const phoneMarket=()=>handUnit().model.os==='fruit'?'Fruit Store':'Clone Market';
function remoteProgram(id,o){
 if(!['bank','orders','rides'].includes(id)||current()?.id==='debug'||current()?.id==='computer'||G.rideJob||!p)return '';
 const l=L[p.lot];if(id==='bank'&&(l?.template==='bank'||l?.desk==='market'||l?.agency||!p.lot&&places.some(b=>b.template==='bank'&&distanceToLot(p,b)<11)))return '';
 if(id==='orders'&&(l&&shopList(l.template).length||l?.desk==='chemist'||l?.id==='post'))return '';
 const n=id==='bank'?'Bank':id==='orders'?'Orders':o?.type==='taxi'?'Order taxi':'Rideshare';
 if(id==='rides'&&(o?.source?.carId||o?.source?.walker!=null||o?.source?.resident))return '';
 return appOn(n)?'':n
}
function setupHandset(entries){
 const name=phoneMarket();return [[name==='Fruit Store'?'fruit':'clone',name,()=>show('phone',{store:true})],['phone','Devices',()=>show('devices')],...entries.filter(a=>appOn(a[1]))]
}
function launchDownload(n){const e=pocketCatalog().find(a=>a[1]===n);if(e&&appOn(n))return e[2]();show('phone',{store:true,want:n})}
const wallpapers=['Sunset','Glacier','Orchid','Tangerine'];
function cloneWidget(o){return o.library?'':`<button class="droid-time" ${action(()=>show('calendar',{day:G.day}))}><strong>${clock(G.h)}</strong><span>${days[mod(G.day-1,7)]} / DAY ${G.day}<b>${ic(G.weather==='Rain'?'rain':'sun',18)} ${Math.round(tempNow())}° · ${G.weather}</b></span></button>`}
const libraryTones=['#3678ed','#da6149','#07a686','#8160d7','#c76b33','#bd5295'];
function downloadProgram(u,key,o){
 if(o.installing||u.data.apps.includes(key))return;
 const cost=u.pc?pcTitles[key][2]:programCost(key);if(u.used+cost>u.space)return toast('Not enough storage. Remove a program or upgrade this device.');
 const g=G,profileKey=p.id; o.installing=key;const seconds=Math.max(.26,1.1/u.speed);o.wait=seconds;redraw(true);
 setTimeout(()=>{if(g!==G||!playing)return;delete o.installing;
  if(!u.data.apps.includes(key)&&handUnit(u.pc,u.id).used+cost<=u.space){u.data.apps.push(key);Sound.play('action');saveTimer=38}
  if(profileKey===p.id&&current()?.arg===o)redraw(true)
 },seconds*1000)
}
function removeProgram(u,k){confirmBox('Remove '+esc(u.pc?pcTitles[k][1]:k)+'?','This frees space on '+u.model.n+'. Your account and progress are kept.',()=>{u.data.apps=u.data.apps.filter(n=>n!==k);saveTimer=38;back()},'Remove')}
function storageStrip(u){return `<div class="disk-strip"><div class="between"><strong>${u.model.line}</strong><span>${u.space-u.used} GB free of ${u.space}</span></div>${meter(u.used/u.space*100,u.used>u.space*.84?'#ffae60':'#63d2c2')}</div>`}
function appAction(u,k,o,launch){
 const cost=u.pc?pcTitles[k][2]:programCost(k),done=u.data.apps.includes(k),low=u.used+cost>u.space;
 return o.installing===k?`<span class="fetching" style="--wait:${o.wait}s">Getting</span>`:done?`<div class="get-actions">${btn('Open',launch,'get-program opened')}<button aria-label="Remove ${esc(u.pc?pcTitles[k][1]:k)}" class="delete-app" ${action(()=>removeProgram(u,k))}>${ic('close',14)}</button></div>`:btn(low?'Full':u.pc?'Install':'Get',()=>downloadProgram(u,k,o),'get-program',low||!!o.installing)
}
function catalogHome(o,u,entries){
 const droid=u.model.os==='droid';let tab=o.category||'All';const filters=['All','City','Money','Life','Installed'];
 const list=entries.filter(e=>!builtIn(e[1])).filter(([,k])=>tab==='All'||(tab==='Installed'?appOn(k):programGroups[tab]?.includes(k))).sort((a,b)=>Number(b[1]===o.want)-Number(a[1]===o.want));
 const header=`<div class="market-title">${ic(droid?'clone':'fruit',25)}<strong>${phoneMarket()}</strong></div>`;
 return `<div class="device-scroll market-scroll">${header}${directoryBar(o,'Find an app')}<div class="market-shelf"><div class="between"><span>${o.want?'ON THIS PHONE':'LOCAL COLLECTION'}</span>${ic(droid?'clone':'fruit',21)}</div><strong>${o.want?esc(o.want):'Life in Palmera'}</strong><p>${o.want?appOn(o.want)?'Installed. Tap Open below.':'Download this app for mobile access.':'All downloads are free. Pick the apps you need.'}</p>${storageStrip(u)}</div><div class="app-filters">${filters.map(k=>btn(k,()=>{o.category=k;o.find='';o.want='';redraw()},'small '+(k===tab?'selected':''))).join('')}</div><div class="programs">${list.map(([i,k,go])=>`<div data-find="${esc(foldText(k+' '+(programNotes[k]||'')))}" class="program-row ${k===o.want?'focused-app':''}"><i style="--logo:${libraryTones[k.charCodeAt(0)%6]}">${ic(i,22)}</i><div><strong>${esc(k)}</strong><small>${esc(programNotes[k]||'Member service')} · ${programCost(k)} GB</small></div>${appAction(u,k,o,()=>{if(appOn(k))go()})}</div>`).join('')||'<p>No apps downloaded yet.</p>'}</div>${btn('Storage & upgrades',()=>show('devices'),'fill small',false,'gear')}</div><button class="phone-home" aria-label="Home screen" ${action(back)}><span></span></button>`
}
function machineDrawing(d){
 const form=d.os==='book'?'book':d.os==='tower'?'tower':d.os==='droid'?'android':'pear';
 return `<div aria-hidden="true" style="--tone:${d.color}" class="machine ${form}"><i></i><b></b></div>`
}
function deviceShortcut(){const u=handUnit(true);return tile('desktop','My devices',handUnit().model.n+' · '+u.model.n,()=>show('devices'))}
function workingDesk(f=null){return !!(p.lot&&(atShelf()||holdsKey(p.lot))&&roomFurniture().some(s=>(!f||s===f)&&s.k==='desk'&&!s.prop&&s.condition>0))}
function deskColor(f){return G?.modern&&p?.lot&&atShelf()?handUnit(true).model.color:'#53a7ba'}
function deviceDesk(f){return f.k==='desk'&&workingDesk(f)?btn('Use '+handUnit(true).model.n,()=>show('computer',{desk:true}),'fill',false,'desktop'):''}
function canOpenPC(){return workingDesk()||handUnit(true).model.os==='book'&&!p.ride&&!inFacility()&&!swimming()}
function techAt(){const l=L[p.lot];return l?.storefront?.tech&&serviceOpen(l)&&!p.ride&&!G.heat?l:null}
function changeMachine(pc,k){const a=G.modern,slot=pc?'pc':'phone';if(!(pc?a.desks:a.phones)[k])return;a[slot]=k;saveTimer=38;let prev=ui.find(t=>t.id==='phone');if(prev)Object.assign(prev.arg,{find:'',library:false,store:false,want:''});redraw(true);toast('Switched to '+handUnit(pc).model.n)}
function upgradeLinks(u){
 const here=techAt(),cats=[['storage','Storage module','+24 GB for downloads',62],['chip',u.pc?'CPU & memory':'Logic board',u.pc?'Faster projects & higher rates':'Faster downloads',u.pc?136:86],...(u.pc?[['graphics','Graphics card','Higher project pay & creative skills',168]]:[])];
 return `<h3>Hardware</h3><div class="stack">${cats.map(([k,n,sub,base])=>{const count=u.data[k],price=base*(count+1);return tile('tool',n+' · '+count+'/2',sub,()=>{
  if(!techAt())return openMap('circuit');if(u.data[k]!==count||count>=2||G.cash<price)return;
  serviceInstall('Install '+n,price,()=>{u.data[k]++;skill('logic',.14)},'devices',{pc:u.pc})
 },tag(count===2?'Max':money(price),count===2?'good':'gold'),count===2||!!here&&G.cash<price)}).join('')}</div>`
}
V.devices=o=>{
 const pc=!!o.pc,u=handUnit(pc),lib=pc?G.modern.desks:G.modern.phones,a=u.model;
 const pad=pc?(canOpenPC()?btn('Use computer',()=>show('computer'),'primary grow',false,'desktop'):btn('Find home desk',()=>openMap(homeId()),'grow',false,'pin')):btn('Open phone',()=>show('phone'),'primary grow',false,'phone');
 return panel('My devices',money(G.cash)+' · '+(techAt()?.n||'Household devices'),tabs({phone:'Phones',pc:'Computers'},pc?'pc':'phone',k=>{o.pc=k==='pc';redraw()})+`<div class="device-slab" style="--tone:${a.color}">${machineDrawing(a)}<div><strong>${a.n}</strong><small>${a.desc}</small>${storageStrip(u)}</div></div><div class="actions">${pad}${btn('Tech stores',()=>openDeviceShop(pc),'grow',false,'pin')}</div>${!pc?select('Wallpaper',u.data.paper,wallpapers,v=>{u.data.paper=+v;redraw(true)}):`<p>${a.os==='book'?'Open this notebook on foot or at a desk.':'Use at a working computer desk at home or in your dorm.'} Freelance rate: ${Math.round(computerBoost()*100)}%.</p>`}<h3>Owned ${pc?'computers':'phones'}</h3><div class="stack">${Object.keys(lib).map(k=>{const v=handUnit(pc,k);return tile(pc?'desktop':'phone',v.model.n,v.model.line+' · '+v.data.apps.length+' downloads',()=>changeMachine(pc,k),tag(k===u.id?'Active':'Switch',k===u.id?'good':'gold'),k===u.id)}).join('')}</div>${!techAt()?'<p>Hardware upgrades are fitted in person at a tech store. Select a part for directions.</p>':''}${upgradeLinks(u)}`,btn('Back',back)+btn('Browse models',()=>openDeviceShop(pc),'primary'),'narrow','phone')
};
function openDeviceShop(pc){show('techShop',{id:techAt()?.id||(pc?'circuit':'orchardTech'),tab:pc?'pc':'phone'})}
function serviceInstall(label,cost,finish,dest,arg){
 const shop=techAt();if(!shop||G.cash<cost||p.q.length)return;
 const data={category:'service',title:label,parts:['Talk to staff','Set up hardware','Check the device'],lines:['We’ll get that ready.','Setting up your device…','Everything looks good.'],seconds:5.6};
 livedStep('notes',label,.25,cost,closestFixture(['counter']),data,()=>{if(p.lot!==shop.id||!spend(cost,label))return;finish();saveTimer=38;banner('Setup complete',label);show(dest,arg)})
}
V.techShop=o=>{
 const l=L[o.id]?.storefront?.tech?L[o.id]:techAt()||L.orchardTech,here=techAt()===l,pc=o.tab==='pc',active=pc?'pc':'phone',inventory=pc?G.modern.desks:G.modern.phones;
 const cards=Object.entries(deviceLib(pc)).map(([k,t])=>{const a=deviceSpec(t),price=a.price||89,owned=!!inventory[k],current=G.modern[active]===k;
  return `<article class="gear-model"><div class="machine-frame" style="--tone:${a.color}">${machineDrawing(a)}${tag(a.line)}</div><strong>${a.n}</strong><p>${a.desc}<br>${a.gb} GB · ${a.chip.toFixed(1)}× speed${pc?'<br>'+(a.os==='book'?'Portable':'Desk required'):'<br>'+(a.os==='fruit'?'Fruit Store':'Clone Market')}</p>${owned?btn(current?'In use':'Switch',()=>changeMachine(pc,k),'fill',current):btn(here?'Buy · '+money(price):money(price)+' · Visit store',()=>{
   if(!here||techAt()!==l)return openMap(l.id);if(inventory[k]||G.cash<price)return;
   confirmBox('Buy '+a.n+'?',money(price)+' · We’ll set this device up as your main '+(pc?'computer':'phone')+'. Your old one and its apps stay in Devices.',()=>serviceInstall(a.n,price,()=>{inventory[k]=loadMachine(null,pc);G.modern[active]=k},'devices',{pc}),'Buy & set up')
  },'primary fill',here&&G.cash<price)}</article>`}).join('');
 return panel(l.n,hoursLabel(l)+' · '+money(G.cash),tabs({phone:'Phones',pc:'Computers'},active,k=>{o.tab=k;redraw()})+`<div class="between shelf-intro"><span>${here?'Sales & setup':'Visit a tech store to buy or upgrade.'}</span>${btn(here?'Upgrades':'Find stores',()=>here?show('devices',{pc}):mapLayerGo('tech'),'small',false,here?'tool':'pin')}</div><div class="gear-catalog">${cards}</div>`,btn('Back',back)+btn('My devices',()=>show('devices',{pc}),'primary'),'','desktop')
};
function pcActivity(k){
 if(!canOpenPC()||p.q.length)return;const [icon,app,,sub,sk,label]=pcTitles[k],u=handUnit(true);if(!u.data.apps.includes(k))return;
 if(k==='index')return show('bank',{tab:'markets'});
 const key='desktop_'+p.id+'_'+k;if(G.cool[key]===G.day)return;
 const paid=['artroom','contracts'].includes(k),desk=workingDesk()?closestFixture(['desk']):null,h=(paid?1.75:.86)/(1+(u.speed-1)*.23);
 const v={title:app,category:'solo',outdoors:!p.lot,parts:['Set up',label,'Save progress'],motions:['desk','desk','notes'],seconds:7.6,lines:[sub,paid?'Making changes to the draft.':'Working through the session.','Saving your work.']};
 guardTime(h,()=>livedStep('desk',label,h,0,desk,v,()=>{
  if(G.cool[key]===G.day)return;G.cool[key]=G.day;const income=paid?pay((72+4*p.skills[sk])*computerBoost(),label):0;skill(sk,.46+(k==='artroom'||k==='racing'?u.data.graphics*.1:0));changeNeed({energy:-7,fun:paid?-2:19,social:k==='party'?23:0});if(k==='lectures'&&enrolled())G.uni.prep=cl(G.uni.prep+8,0,100);banner(label,income?'Paid '+money(income):'Session complete · '+SKILLS[sk])
 }))
}
V.computer=o=>{
 const u=handUnit(true),a=u.model;
 if(!canOpenPC())return V.devices({pc:true});const store=o.shop;
 return panel(a.n,a.line+' · '+clock(G.h),`<div class="pc-workspace" style="--tone:${a.color}"><div class="pc-tools"><div class="flex">${btn('Desktop',()=>{o.shop=false;redraw()},'small '+(!store?'selected':''))}${btn('Software',()=>{o.shop=true;redraw()},'small '+(store?'selected':''),false,'getapp')}</div>${ic('desktop',25)}</div>${storageStrip(u)}${!store?`<div class="pc-window"><strong>Welcome, ${esc(p.f.name)}</strong><p>${u.data.apps.length?'Open an app below. One project per program per day.':'Download software to start a project.'}</p>${btn('Software store',()=>{o.shop=true;redraw()},'small primary')}</div>`:''}<div class="programs">${Object.entries(pcTitles).filter(([k])=>store||u.data.apps.includes(k)).map(([k,[i,title,size,desc]],j)=>{
  const done=G.cool['desktop_'+p.id+'_'+k]===G.day;return `<div class="program-row"><i style="--logo:${libraryTones[j%6]}">${ic(i,24)}</i><div><strong>${title}</strong><small>${desc}${store?' · '+size+' GB':''}</small></div>${store?appAction(u,k,o,()=>pcActivity(k)):btn(done?'Done':'Start',()=>pcActivity(k),'small',done)}</div>`
 }).join('')}</div></div>`,btn('Back',back)+btn('Hardware',()=>show('devices',{pc:true}),'',false,'tool'),'narrow','desktop')
};