// A local network and wireless accessories belong to the selected handset.
const keys170=['wifi170','badges170','clock170','light170','theme170'];
const backup170=data=>Object.fromEntries(keys170.map(k=>[k,data[k]]));
const wifi170=u=>u.data.wifi170!==false&&!!(plugAtHome()||techAt());
const time170=u=>u.data.clock170?clock(G.h):usClock44(G.h);
function settings170(page='Settings'){show('phone',{settings170:page})}
function home170(){
 while(current()?.id==='phone'&&current().arg.settings170)ui.pop();
 if(current()?.id!=='phone')return show('phone');
 Object.assign(current().arg,{find:'',library:false,store:false,want:'',app151:''});redraw()
}
function prefs170(u,o,status){
 const a=u.data,m=u.model,d=m.os==='droid',data=o.settings170,root=data==='Settings',isDark=a.theme170==='dark'||a.theme170==='auto'&&(d||G.h<6||G.h>=19);
 const el=$('panel');el.classList.add('native151','prefs170');if(isDark)el.classList.add('dark170');
 const put=(k,v)=>{a[k]=v;saveTimer=38;redraw();const x=el.querySelector('.device-scroll');if(x)x.scrollTop=o.scroll170||0};
 const set=(k,v)=>{o.scroll170=el.querySelector('.device-scroll')?.scrollTop||0;put(k,v)};
 const symbol=(i,c)=>`<i style="--d:${c}">${ic(i,17)}</i>`;
 const row=(name,icon,tone,value,fn=()=>settings170(name))=>`<button class="row170" ${action(fn)}>${symbol(icon,tone)}<span>${esc(name)}</span>${value?`<small>${esc(value)}</small>`:''}<b aria-hidden="true"></b></button>`;
 const toggle=(k,name,i,t,flip)=>`<button role="switch" aria-checked="${!!a[k]}" class="row170" ${action(()=>{if(flip)flip();else set(k,!a[k])})}>${symbol(i,t)}<span>${name}</span><u></u></button>`;
 const group=(s,label='')=>(label?`<h4>${label}</h4>`:'')+`<section class="plist170">${s}</section>`;
 const notes=s=>`<p>${s}</p>`;
 const detail=(k,v)=>`<div class="row170"><span>${k}</span><small>${esc(String(v))}</small></div>`;
 const pick=(key,name,items)=>`<label class="row170"><span>${name}</span><select aria-label="${name}" ${change(v=>set(key,v))}>${Object.entries(items).map(([k,n])=>`<option value="${esc(k)}"${a[key]===k?' selected':''}>${esc(n)}</option>`).join('')}</select></label>`;
 const battery=Math.round(a.charge)+'%',carrier=planOn('plus')?'Rush 5G':'LTE',internet=wifi170(u)?'Wi-Fi':carrier,has=a.buds&&a.inEar80;
 const teal='#0bad93',blue='#3180f2',pink='#f84969',grey='#778598',violet='#7658de',orange='#ff9229',green='#32b969';
 const account=osTitle43(m.os),apps=()=>show('phone',{store:true,category:'Installed'});
 const head=`<div class="title170">${esc(data)}</div>`;
 let body='';
 if(root){
  const initials=p.f.name.split(/\s+/).slice(0,2).map(v=>v[0]).join('');
  body=head+`<button class="card170 row170" ${action(()=>show('myCloud',{pc:false}))}><em>${esc(initials)}</em><span>${esc(p.f.name)}<small>${account} · ${m.n}</small></span><b aria-hidden="true"></b></button>`+
   group(row('Network','signal',blue,internet)+row('Accessories','music',teal,has?'AirBuds':'')+row('Notifications','mail',pink,a.focus?'Quiet':''))+
   group(row('Display','sun',blue,cap(a.theme170||'auto'))+row('Home screen','grid',violet,wallpapers[a.paper])+row('Battery','bolt',green,battery)+row('Camera','camera',grey,a.grid121?'Grid':''))+
   group(row('Apps & storage','box',orange,u.space-u.used+' GB free')+row('About','phone',grey,m.line.split(' · ')[0]));
 }else if(data==='Network'){
  const net=wifi170(u)?techAt()?.n||L[p.lot]?.n:'';
  body=group(toggle('wifi170','Wi-Fi','signal',blue)+detail('Connection',net||carrier)+detail('Mobile network',carrier))+
    notes('When enabled, this phone joins Wi-Fi at home, in your dorm or at a tech shop. Downloads use your phone plan elsewhere.')+
    group(row('Service plans','file',teal,'',()=>show('mobileExtras',{tab:'plans'}))+row(account,'cloud',blue,'',()=>show('myCloud',{pc:false})));
 }else if(data==='Display'){
  body=group(pick('theme170','Appearance',{auto:'Automatic',light:'Light',dark:'Dark'})+toggle('clock170','24-hour clock','clock',violet))+
   notes(d?'Automatic uses the dark DroidOS palette.':'Automatic switches between light and dark with the time of day.')+
   group(`<label class="row170 light170">${ic('sun',18)}<input aria-label="Screen brightness" type="range" min="15" max="100" step="5" value="${a.light170??100}" ${change(v=>set('light170',+v))}><small>${a.light170??100}%</small></label>`,'Screen brightness')+notes('A dimmer screen uses less of this phone’s battery.');
 }else if(data==='Home screen'){
  const pins=Object.fromEntries([['','Default'],...pocketCatalog().filter(([,k])=>a.apps.includes(k)).map(([,k])=>[k,appTitle151(k)])]);
  body=`<div class="wall170">${wallpapers.map((s,i)=>`<button aria-pressed="${i===a.paper}" ${action(()=>set('paper',i))}><i></i>${s}</button>`).join('')}</div>`+
   group((d?toggle('dense','Compact grid','grid',blue)+pick('widget','Widget',{weather:'Weather',steps:'Fitness',agenda:'Agenda'}):'')+pick('pin',d?'Favorite':'Pin app',pins),'Layout')+
   notes('Install an app from '+phoneMarket()+' to pin it near the top of your home screen.');
 }else if(data==='Battery'){
  body=`<div class="power170"><strong>${battery}</strong>${meter(a.charge,a.charge<12?pink:green)}<small>${chargingHere(u)?'Connected · Charging':a.save?'Conserving power':'Using battery'}</small></div>`+
   group(toggle('save',d?'Battery saver':'Low Power Mode','bolt',orange)+detail('SnapPack',!a.power?'Not fitted':a.powerDay===G.day?'Empty':'Ready'))+
   notes('Power saving limits download speed. Charge at home, in your dorm or with DashPlay in your vehicle.')+phoneCable(u);
 }else if(data==='Notifications'){
  body=group(toggle('focus',d?'Do not disturb':'Focus','moon',violet)+toggle('badges170','App badges','mail',pink))+notes('Quiet mode silences casual greetings and low battery notices. Turning off badges hides counts without reading your messages.');
 }else if(data==='Camera'){
  body=group(toggle('grid121','Composition grid','grid',blue)+detail('Frame Mini',a.optic121?'Fitted':'Not fitted')+detail('Tripod',a.stand121?'Fitted':'Not fitted')+detail('Selfie stick',a.stick121?'Fitted':'Not fitted'))+
   group(row('Open Camera','camera',grey,'',()=>launchDownload('Camera'))+row('Accessories','bag',orange,''));
 }else if(data==='Accessories'){
  body=group((a.buds?toggle('inEar80','Wear AirBuds','music',teal,()=>{a.inEar80=!a.inEar80;Sound.output();set('inEar80',a.inEar80)}):detail('AirBuds','Not paired'))+detail('DashPlay',a.mount?'Fitted':'Not fitted')+detail('SnapGrip',a.shell?'Fitted':'Not fitted')+detail('SnapPack',a.power?'Fitted':'Not fitted'))+
    group(row('Cases & accessories','bag',blue,'',()=>show('mobileExtras')))+notes('Accessories stay with the phone they were purchased for.');
 }else if(data==='Apps & storage'){
  const catalog=pocketCatalog(),files=catalog.filter(([,k])=>a.apps.includes(k)).sort((x,y)=>programCost(y[1])-programCost(x[1]));
  body=`<div class="power170"><strong>${u.used} GB</strong>${meter(100*u.used/u.space,teal)}<small>${u.space-u.used} GB available of ${u.space} GB for downloads</small></div>`+
   group(row(phoneMarket(),'getapp',blue,'Manage',apps))+
   (files.length?group(files.map(([i,k])=>row(appTitle151(k),i,grey,programCost(k)+' GB',()=>removeProgram(u,k))).join(''),'Downloaded apps')+notes('Select an app to remove it. Account data is kept.'):notes('Only built-in apps are installed.'));
 }else{
  body=`<div class="hardware170">${machineDrawing(m)}<strong>${esc(m.n)}</strong><small>${esc(m.desc)}</small></div>`+group(detail('Operating system',m.line)+detail('App storage',u.space+' GB')+detail('Device ID',u.id.toUpperCase()))+group(row('My devices','desktop',blue,'',()=>show('devices'))+row('Compare models','phone',teal,'',()=>openDeviceShop(false)));
 }
 return status+`<div class="nativeNav151"><button aria-label="Go back" ${action(back)}>${ic('back',16)} ${root?'Back':'Settings'}</button><strong>${root?'':esc(data)}</strong><button aria-label="Put phone away" ${action(closeAll)}>${ic('close',17)}</button></div><div class="device-scroll"><div class="os170">${body}</div></div><button class="phone-home" aria-label="Home screen" ${action(home170)}><span></span></button>`
}
V.system83=()=>{
 const u=handUnit(true),m=u.model,a=u.data,fruit=osOf43(u)==='fruit';
 const switcher=(key,title)=>toggle(title,a[key],v=>{a[key]=v;saveTimer=38;redraw(true)});
 const cards=`<div class="system170"><div class="computer170">${machineDrawing(m)}<div><small>${esc(m.line)}</small><h2>${esc(m.n)}</h2><p>${esc(m.desc)}</p></div></div>${storageStrip(u)}<div class="sysrow170"><div><h3>${fruit?'Desktop & Dock':'Personalization'}</h3><div class="walls83">${scenicNames83.map((n,i)=>`<button aria-pressed="${a.wall170===i}" ${action(()=>{a.wall170=i;saveTimer=38;redraw(true)})}><i></i>${n}</button>`).join('')}</div></div><div class="sysflags170">${switcher('icons170','Show desktop shortcuts')}${switcher('forecast170','Weather widget')}${switcher('clock170','24-hour clock')}</div></div><div class="actions">${btn('Hardware & devices',()=>show('devices',{pc:true}),'grow',false,'tool')}${btn('Installed apps',()=>openApp83(workspace83().arg,'store'),'grow',false,'grid')}${btn(osTitle43(osOf43(u)),()=>openApp83(workspace83().arg,'cloud'),'grow',false,'cloud')}</div></div>`;
 return panel(fruit?'System Settings':'Settings','',`<div class="spec83">${cards}</div>`,'','','gear')
};