const networkPlans={plus:['Rush 5G',8,'Priority downloads · twice as fast away from Wi-Fi','phone'],vault:['Nimbus',5,'Reinstall your apps on a new phone and keep ten photos instead of four','box'],studio:['Wave Plus',6,'Make & play custom radio mixes on mobile without a computer','music']};
const accessoryList={shell:['Grip case',15,'A colored bumper that fits this model','shield'],buds:['Loop Buds',35,'Hands-free music controls in your phone shade','music'],power:['Pocket battery',26,'One 55% top-up each day, away from an outlet','power'],mount:['DriveLink',28,'Charge this phone while driving a powered car','car']};
const audioSequence=[0,3,7,10,12,10,7,3];
function readPhonePrefs(x){return {charge:num(x?.charge,94,0,100),save:!!x?.save,focus:!!x?.focus,dense:!!x?.dense,pin:text(x?.pin,'',38),shell:isColor(x?.shell)?x.shell:'',buds:!!x?.buds,power:!!x?.power,mount:!!x?.mount,powerDay:int(x?.powerDay),widget:valid(x?.widget,['weather','steps','agenda'],'weather')}}
function readPlans36(x){
 const plan={};for(const k in networkPlans){const a=x?.plan?.[k];plan[k]={until:int(a?.until),auto:!!a?.auto}}
 return {plan,backup:arr(x?.backup).filter(k=>typeof k==='string'&&k.length<39).slice(0,64),sequence:audioSequence.map((v,i)=>int(x?.sequence?.[i],v,0,14)),mixOn:!!x?.mixOn,album:arr(x?.album).filter(a=>typeof a?.photo==='string'&&a.photo.length<66000&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(a.photo)).slice(-10).map(a=>({photo:a.photo,caption:text(a.caption,'City photo',90)}))}
}
const net36=()=>G.modern.network;
const planOn=k=>net36().plan[k]?.until>G.day;
const focusOnPhone=()=>!!G?.modern&&!!handUnit().data.focus;
const plugAtHome=()=>p.lot&&(p.lot===homeId()||holdsKey(p.lot));
const chargingHere=u=>plugAtHome()||u.data.mount&&car()&&!lightRide(car())&&car().fuel>0;
const netSpeed=u=>(plugAtHome()||techAt()?2.5:planOn('plus')?2:1)*(u.data.save?.78:1);
function useCharge(u,n){u.data.charge=cl(u.data.charge-n*(u.data.save?.56:1),0,100)}
function pocketTime(h){
 if(!G.modern?.network||!p)return;const u=handUnit(),a=u.data;
 const c=chargingHere(u);if(c)a.charge=cl(a.charge+h*(plugAtHome()?32:16)*(['plus','salt'].includes(u.id)?1.4:1),0,100);
 else{const before=a.charge;useCharge(u,h*(dialogue?.phone?7:u.id==='moto'?.79:1.15));if(before>12&&a.charge<=12&&!a.focus)toast('Low battery · charge at home or use a pocket battery.')}
 const n=net36();if(n.processed===G.day)return;n.processed=G.day;
 for(const [k,[label,price]] of Object.entries(networkPlans)){
  const m=n.plan[k];if(!m.auto||m.until>G.day)continue;
  if(G.cash>=price&&spend(price,label+' · renewal')){m.until=G.day+7;msg(label,'Renewed for '+money(price)+'. Next charge: day '+m.until+'.')}
  else{m.auto=false;msg(label,'Your plan ended. There wasn’t enough cash to renew it.')}
 }
}
function mobileStatus(){
 const u=handUnit(),a=u.data,android=u.model.os==='droid',n=Math.round(a.charge);
 return `<button class="phone-status" aria-label="${android?'Quick settings':'Control Center'}" ${action(()=>show('controlCenter'))}><strong>${clock(G.h)}${a.focus?' ☾':''}</strong><span class="earpiece"></span><span class="pocket-net">${plugAtHome()||techAt()?'Wi-Fi':planOn('plus')?'5G+':'LTE'} <i class="cell-bars"></i> <span class="battery-cell" style="--battery:${n}%;--power:${n<14?'#fc624d':a.save?'#ffbb36':chargingHere(u)?'#50e39c':'#fff'}">${n}</span></span></button>`
}
function quickDeviceLinks(u){return `<div class="stack phone-utilities">${tile('gear',u.model.os==='droid'?'Quick settings':'Control Center',Math.round(u.data.charge)+'% · battery, focus and launcher',()=>show('controlCenter'))}${tile('phone','Accessories & plans','Cases, power, wireless and subscriptions',()=>show('mobileExtras'))}</div>`}
function quickShade(u,o){
 if(o.library)return '';
 const a=u.data,next=nextSlot(),agenda=a.widget==='agenda',fitness=a.widget==='steps';
 if(!agenda&&!fitness)return cloneWidget(o);
 return `<button class="droid-time" ${action(()=>fitness?launchDownload('Fitness'):show('calendar'))}><strong>${fitness?trainingLog().filter(v=>v.day===G.day).reduce((s,v)=>s+v.minutes,0)+'m':next?clock(mod(next.from,24)):clock(G.h)}</strong><span>${fitness?'FITNESS':days[(G.day-1)%7]+' / DAY '+G.day}<b>${fitness?'Active today':esc(next?.label||'Nothing scheduled')}</b></span></button>`
}
function phoneOptions(u){
 const a=u.data,n=net36();return `<div class="box phone-replace"><b>Changing phones?</b><p>Storage and processors are fixed. Buy a different model and keep or trade in this one. ${a.storage||a.chip?'Your existing custom configuration is preserved.':''}</p>${btn('Compare phones',()=>openDeviceShop(false),'fill',false,'phone')}</div>`+(planOn('vault')?cloudTools(u,n):'')
}
function cloudTools(u,n=net36()){
 const apps=n.backup.filter(k=>!u.data.apps.includes(k)&&pocketCatalog().some(a=>a[1]===k&&!builtIn(k)));
 return `<div class="box"><b>Nimbus · ${n.backup.length} apps backed up</b><p>Restoring downloads compatible apps that fit. Your contacts and personal records stay with you regardless.</p><div class="flex">${btn('Back up apps',()=>{n.backup=u.data.apps.slice();toast('App list saved.');redraw(true)},'grow',!u.data.apps.length)}${btn('Restore '+apps.length,()=>restoreApps36(u,apps),'grow',!apps.length)}</div></div>`
}
function restoreApps36(u,apps){
 if(!planOn('vault')||u.id!==G.modern.phone||u.data.charge<2)return toast('Charge your phone first.');
 const keys=apps.filter(k=>net36().backup.includes(k));let count=0;
 for(const k of keys)if(!u.data.apps.includes(k)&&handUnit().used+programCost(k)<=u.space){u.data.apps.push(k);count++}
 useCharge(u,count*.5);redraw(true);toast(count+' apps restored'+(count<keys.length?' · not enough storage':''));saveTimer=38
}
function phoneCable(u){
 const a=u.data;if(a.charge>=99.99)return '';
 return (a.power?btn(a.powerDay===G.day?'Battery used today':'Use pocket battery · +55%',()=>{if(a.powerDay===G.day)return;a.powerDay=G.day;a.charge=Math.min(100,a.charge+55);redraw(true)},'fill',a.powerDay===G.day,'bolt'):'')+(!chargingHere(u)?btn('Find home charger',()=>openMap(homeId()),'fill',false,'home'):'')
}
V.controlCenter=()=>{
 const u=handUnit(),a=u.data,droid=u.model.os==='droid',n=net36(),net=plugAtHome()||techAt()?'Wi-Fi':planOn('plus')?'Rush 5G':'LTE';
 const cell=(k,name,icon,on)=>`<button class="switch-cell ${a[k]?'enabled':''}" aria-pressed="${!!a[k]}" ${action(()=>{a[k]=!a[k];redraw(true)})}>${ic(icon,21)}<div><strong>${name}</strong><small>${a[k]?on:'Off'}</small></div></button>`;
 const link=(name,icon,fn)=>`<button class="switch-cell" ${action(fn)}>${ic(icon,21)}<div><strong>${name}</strong><small>${name===net?'Service plans':'Open'}</small></div></button>`;
 const pinList=Object.fromEntries([['','Default order'],...pocketCatalog().filter(([,k])=>a.apps.includes(k)).map(([,k])=>[k,k])]);
 let body=`<div class="command-pane ${droid?'command-droid':''}"><div class="switch-row">${cell('focus',droid?'Do not disturb':'Focus','moon','Quiet greetings')}${cell('save',droid?'Battery saver':'Low power','bolt','Less drain')}${link(net,'phone',()=>show('mobileExtras',{tab:'plans'}))}${droid?cell('dense','Compact grid','grid','Five columns'):link('Camera','camera',()=>launchDownload('Camera'))}</div><div class="box">${bar(chargingHere(u)?'Charging':'Battery',a.charge,'#81dbb6')}<p>${chargingHere(u)?'Keep playing or wait here to charge.':'Charges at home, in your dorm, or with DriveLink.'} ${a.charge<2?'Downloads and media are paused. Basic services still work.':''}</p>${phoneCable(u)}</div>`;
 if(a.buds)body+=`<div class="box"><b>Loop Buds · ${Sound.name()}</b><div class="actions">${btn('Next station',()=>{Sound.cycle();redraw(true)},'grow',false,'music')}${btn('Stop',()=>{Sound.listen(0);redraw(true)})}</div></div>`;
 body+=select('Wallpaper',a.paper,wallpapers,v=>{a.paper=+v;redraw(true)})+(droid?select('Home widget',a.widget,{weather:'Clock & weather',agenda:'Next appointment',steps:'Fitness minutes'},v=>{a.widget=v;redraw(true)}):'')+select(droid?'Favorite app':'Pin to Home',a.pin,pinList,v=>{a.pin=v;redraw(true)})+'</div>';
 return panel(droid?'Quick settings':'Control Center',u.model.n+' · '+u.model.line,body+quickLinks36(),btn('Back',back)+btn('Devices',()=>show('devices'),'primary'),'phone','gear')
};
function quickLinks36(){return tile('bag','Accessories & plans','Shop at any Palmera tech store',()=>show('mobileExtras'))}
function buyAddon(k,u){const [label,price]=accessoryList[k];if(u.data[k])return;if(!techAt())return openMap('circuit');if(G.cash<price)return;serviceInstall(label,price,()=>{u.data[k]=k==='shell'?'#85bfff':true},'mobileExtras',{})}
function subscribe36(k){const [label,cost]=networkPlans[k],s=net36().plan[k];
 if(planOn(k)){s.auto=!s.auto;redraw(true);saveTimer=38;return}
 confirmBox(label+' · 7 days',money(cost)+' now and every 7 city days until you turn off renewal. In-game cash only. Your service stops if you can’t pay.',()=>{if(!planOn(k)&&spend(cost,label+' · first week')){s.until=G.day+7;s.auto=true;saveTimer=38}back()},'Subscribe')
}
V.mobileExtras=o=>{
 const u=handUnit(),a=u.data,shop=techAt(),n=net36(),tab=o.tab||'addons';
 let b=tabs({addons:'Accessories',plans:'Subscriptions'},tab,k=>{o.tab=k;redraw()});
 if(tab==='addons'){
  b+=`<p>${shop?'Set up with a store associate · 15 min':'Visit a tech store to buy accessories.'} Accessories stay with ${esc(u.model.n)}.</p><div class="stack">`;
  for(const [k,[name,cost,desc,icon]] of Object.entries(accessoryList))b+=tile(icon,name,desc,()=>buyAddon(k,u),tag(a[k]?'Fitted':money(cost),a[k]?'good':''),!!a[k]||!!shop&&G.cash<cost);
  b+='</div>';if(a.shell)b+='<h3>Case color</h3>'+swatch(['#85bfff','#c7adeb','#f6944f','#ef698b','#7eecbe','#887566','#2e374c'],a.shell,v=>{a.shell=v;redraw(true)});
  if(a.power)b+=phoneCable(u)
 }else{
  b+='<p>Basic LTE and city services are included. Optional plans cover all your phones. Only game cash is used.</p>';
  for(const [k,[label,cost,desc,icon]] of Object.entries(networkPlans)){
   const plan=n.plan[k],live=planOn(k);
   b+=`<div class="box plan36"><div class="between"><b>${ic(icon,17)} ${label}</b>${tag(money(cost)+' / week',live?'good':'')}</div><p>${desc}.</p>${live?'<small>'+(plan.auto?'Renews':'Ends')+' on day '+plan.until+'</small>':''}${btn(live?plan.auto?'Turn off renewal':'Resume renewal':'Subscribe · '+money(cost),()=>subscribe36(k),'fill '+(!live?'primary':''),!live&&G.cash<cost)}</div>`
  }
  if(planOn('vault'))b+=cloudTools(u)
 }
 return panel('Accessories & plans',money(G.cash)+' · '+(shop?.n||u.model.n),b,btn('Back',back)+btn('Tech stores',()=>mapLayerGo('tech'),'primary'),'narrow','phone')
};
V.replacePhone=o=>{
 const u=handUnit(),next=handsetModels[o.model];if(!next||G.modern.phones[o.model])return V.devices({});
 const m=deviceSpec(next),value=Math.min(Math.floor((u.model.price||89)*.39),(m.price||89)-32),cost=(m.price||89)-(o.trade?value:0);
 const pair=[u.model,m].map(a=>`<div class="swap-model" style="--tone:${a.color}">${machineDrawing(a)}<b>${a.n}</b><small>${a.gb} GB · ${a.chip.toFixed(1)}×</small></div>`).join('');
 const info=o.trade?'Your current phone, accessories and local app installs will be surrendered. Contacts, pictures and account history remain.':'Your current phone and its apps stay in My devices.';
 return panel('Change phone',money(G.cash)+' cash',`<div class="compare-grid">${pair}</div><p>${m.line} · ${m.desc}</p>`+toggle('Trade in '+u.model.n+' · −'+money(value),!!o.trade,v=>{o.trade=v;redraw(true)})+`<p>${info} Download apps from the new store${planOn('vault')?' or restore with Nimbus':''}.</p>`+bar('New phone',100,'#f9ad69',money(cost)),btn('Back',back)+btn('Buy & set up · '+money(cost),()=>{
  if(!techAt()||G.modern.phones[o.model]||G.cash<cost||G.modern.phone!==u.id)return;
  const trade=!!o.trade;serviceInstall(m.n,cost,()=>{
   const b=G.modern;if(planOn('vault')&&u.data.apps.length)b.network.backup=u.data.apps.slice();
   b.phones[o.model]=loadMachine(null,false);b.phone=o.model;if(trade)delete b.phones[u.id];
  },'devices',{})
 },'primary grow',!techAt()||G.cash<cost),'narrow','phone')
};
V.wavePlayer=()=>{
 const u=handUnit(),n=net36(),selected=Sound.name();
 const body=`<div class="record-player"><div class="lp-disc ${selected!==Sound.names[0]?'spinning':''}"></div><small>PALMERA · LIVE RADIO</small><strong>${selected}</strong></div><div class="stack">${Sound.names.map((name,i)=>tile(i?'music':'pause',name,i?['','Indie · warm keys','Dance · bass','Late-night · city lights','House · Club Velvet'][i]:'Stop playing',()=>{n.mixOn=false;Sound.listen(i);if(i)useCharge(u,.4);redraw(true)},selected===name?tag('Now','good'):'',!!i&&u.data.charge<2)).join('')}${tile('star','My mix',planOn('studio')?'Arrange a melody on your phone':'Wave Plus or Roomtone on a computer',()=>planOn('studio')?show('mixRoom',{mobile:true}):show('mobileExtras',{tab:'plans'}))}</div>`;
 return panel('Soundwave',u.model.n+' · '+Math.floor(u.data.charge)+'% battery',body,btn('Back',back)+btn('Listen in town',closeAll,'primary'),'phone','music')
};
V.mixRoom=o=>{
 const n=net36(),notes={0:'A',3:'C',5:'D',7:'E',10:'G',12:'A⁺',14:'B⁺'},steps=Object.keys(notes).map(Number),lock='desktop_'+p.id+'_soundcut';
 const track=n.sequence.map((v,i)=>`<button aria-label="Note ${i+1} ${notes[v]}" ${action(()=>{const value=steps[(steps.indexOf(v)+1)%steps.length];n.sequence[i]=value;Sound.sample(220*2**(value/12));redraw(true)})}><i style="height:${18+v*4}px"></i><span>${notes[v]}</span></button>`).join('');
 return panel('Roomtone','Eight-step music studio',`<div class="step-notes">${track}</div><p>Tap each note to change the pitch. Play it over the beat in town, or finish a paid session from your computer.</p>${btn('Play my mix',()=>{n.mixOn=true;Sound.listen(1);closeAll()},'fill primary',false,'music')}`+(o.mobile?'':tile('money','License this track','1 hour · earn a studio fee once a day',()=>{
  if(G.cool[lock]===G.day||!canOpenPC()||!handUnit(true).data.apps.includes('soundcut'))return;
  const price=Math.round((35+new Set(n.sequence).size*4+p.skills.art*3)*computerBoost());
  guardTime(1,()=>livedStep('desk','Finish a recording',1,0,workingDesk()?closestFixture(['desk']):null,{category:'solo',outdoors:!p.lot,parts:['Check levels','Record and mix','Deliver track'],motions:['notes','desk','speaking'],seconds:9},()=>{if(G.cool[lock]===G.day)return;G.cool[lock]=G.day;const paid=pay(price,'Music license');skill('art',.45);changeNeed({energy:-6,fun:9});banner('Track licensed',money(paid))}))
 },'',G.cool[lock]===G.day)),btn('Back',back),'narrow','music')
};
function snapCity(){
 const u=handUnit(),n=net36();if(u.data.charge<2||!appOn('Camera'))return;
 const limit=planOn('vault')?10:4;if(n.album.length>=limit)return toast('Photo storage is full. Delete a picture first.');
 drawWorld();const shot=document.createElement('canvas');shot.width=u.speed>1.95?368:272;shot.height=Math.round(shot.width*cl(H/W,.53,1.27));
 const g=shot.getContext('2d');for(const c of [sky,renderCanvas()]){const w=Math.min(c.width,c.height*shot.width/shot.height),h=w*shot.height/shot.width;g.drawImage(c,(c.width-w)/2,(c.height-h)/2,w,h,0,0,shot.width,shot.height)}
 const photo=shot.toDataURL('image/jpeg',.72);if(photo.length>66000)return toast('There wasn’t enough storage for this shot.');
 const at=outside();n.album.unshift({photo,caption:(L[p.lot]?.n||district(at.x,at.z))+' · Day '+G.day+' · '+clock(G.h)});useCharge(u,1.2);skill('art',.04);Sound.play('action');saveTimer=38;redraw()
}
V.cityCamera=()=>{
 const u=handUnit(),album=net36().album,limit=planOn('vault')?10:4;
 const body=album.map((e,i)=>`<figure class="city-photo"><img src="${e.photo}" alt="${esc(e.caption)}"><figcaption><span>${esc(e.caption)}</span>${btn('Delete',()=>confirmBox('Delete photo?',e.caption,()=>{album.splice(i,1);back()},'Delete'),'small bad')}</figcaption></figure>`).join('')||'<p>Frame a view in town, then take a photo to save it here. Only the game world appears in these pictures.</p>';
 return panel('Camera',u.model.n+' · '+album.length+' / '+limit+' photos',body,btn('Back',back)+btn('Take photo',snapCity,'primary grow',album.length>=limit||u.data.charge<2,'camera'),'phone','camera')
};