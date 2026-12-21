const name287=u=>u.model.os==='fruit'?'DashPlay':'Arc Drive';
const key287=c=>c.id+':'+c.type+':'+plate62(c);
const linkable287=c=>!!c&&!isOpenRide(c)&&atWheel()&&mapAvailable160();
function linked287(c=car()){
 if(!linkable287(c))return false;
 const d=mapUnit160();return !!(d.mount||d.paired287?.includes(key287(c)))
}
const audible287=()=>!!mapUnit160()?.tone287&&linked287();
let bell287='';
function signal287(n){
 if(!n.path||!audible287()||n.next>31||n.next<5||abs(car().s)<1.6||!n.side||handUnit().data.focus)return;
 const id=key287(car())+'_'+n.title+'_'+n.turn+Math.round(n.next+n.path.at);
 if(bell287!==id){Sound.play('bell135');bell287=id}
}
function cockpit287(){
 const n=course286(),u=handUnit();
 paint147('console44',`<div><strong>${deviceTime237(G.h,u)}</strong> ${name287(u)}</div><span>${n?arrow286(n)+esc(n.turn)+' · '+meters286(n.next):ic('music',14)+esc(Sound.name())}</span><div class="dest287">${esc(n?.road||n?.title||u.model.n)}</div>`)
}
function link287(c){
 const d=mapUnit160(),hint=!mapAvailable160()?'Phone unavailable':linked287(c)?(d.mount?'Connected by cable':'Wireless')+' · '+(G.pin?.n||'Choose a destination'):'Pair phone · Navigation & audio';
 return `<button class="pair287" ${action(()=>show('dash287'))}>${logo151('Driver mode')}<span><b>Driver mode</b><small>${esc(hint)}</small></span>${ic('right',17)}</button>`
}
function eta287(n){
 const cap=n.path?.limit||46,rain=G.weather==='Rain'?.78:1;
 const pace=Math.max(3,Math.min(12,cap/3.6)*rain*(busyHour()?.86:1));
 const lights=n.path?.events?.filter(e=>e.start>n.path.at).length||0;
 const seconds=n.total/pace+lights*2.6+n.walk/2.23;
 return deviceTime237(now()+seconds*cityRate63(),handUnit())
}
function options287(a){
 const set=(label,key,phone=false)=>toggle(label,(phone?a:opt)[key],v=>{
  if(phone){a[key]=v;saveTimer=39}else{opt[key]=v;putSettings()}
  hudTimer=0;redraw(true)
 });
 return `<div class="preferences287"><h3>Navigation</h3>${set('In-world route & marker','roadLine286')+set('Quest destinations','quest286')+set('Waypoint overlay','overlay286')}<h3>On this phone</h3>${set('Turn chimes','tone287',true)+set('Driving Focus','quiet287',true)}<p>Driving Focus silences Calendar previews when connected. The event stays in Messages. Turn chimes use the next driving maneuver.</p></div>`
}
function pairing287(c,u){
 const a=u.data,can=linkable287(c),stopped=can&&abs(c.s)<.35,pairs=a.paired287||[];
 const pair=()=>{
  if(!linkable287(c)||abs(c.s)>=.35||car()!==c)return;
  a.paired287=[...new Set([...pairs,key287(c)])].slice(-8);Sound.play('select221');saveTimer=39;redraw()
 };
 const line=can?stopped?'Allow this vehicle to use Maps, audio and hands-free controls.':'Park before pairing this phone.':'Take the wheel of a car to pair this phone.';
 const saved=pairs.map(key=>G.cars.find(v=>key===key287(v))).filter(Boolean);
 return `<section class="connect287"><div>${logo151('Driver mode')}<b>${name287(u)}</b><small>${esc(u.model.n)}</small></div><div><h2>${can?esc(CAR[c.type].n):'No car connected'}</h2><p>${line}</p>${can?btn('Pair phone',pair,'primary fill',!stopped,'phone'):''}${btn('DashPlay cable',()=>show('mobileExtras'),'fill',false,'bolt')}<p>Wireless uses the phone battery. A fitted cable also charges in a powered car.</p></div></section>${saved.length?'<h3>Paired cars</h3>'+saved.map(v=>`<div class="listrow"><div>${esc(CAR[v.type].n)}<br><small>${plate62(v)}</small></div>${btn('Forget',()=>forget287(a,v),'small')}</div>`).join(''):''}`
}
function forget287(a,c){a.paired287=(a.paired287||[]).filter(v=>v!==key287(c));saveTimer=39;redraw()}
function music287(){
 const no=Sound.station(),t=Sound.now(),off=!no||Sound.output().manual;
 const art=no&&no!==9?waveArt49(no===10?8:no-1):`<i>${ic('music',25)}</i>`;
 const ctrl=(k,txt,icon)=>`<button aria-label="${txt}" title="${txt}" ${action(()=>command211(k))}>${icon}</button>`;
 return `<section class="player287"><button class="track287" ${action(()=>show('wavePlayer',{dash:true}))}>${art}<span><small>${esc(t?.label||'Soundwave')}</small><b>${esc(t?.title||'Radio off')}</b></span></button><div>${ctrl(-1,'Previous station','‹‹')}${ctrl('toggle',label211(),ic(off?'play':'pause',19))}${ctrl(1,'Next station','››')}</div></section>`
}
function view287(c,u){
 const n=course286(),moving=abs(c.s)>.4,a=u.data;
 const item=(label,icon,fn,lock=false)=>`<button ${action(fn)} ${lock?'disabled':''}>${ic(icon,19)}<span>${esc(label)}</span></button>`;
 const pin=l=>{if(l&&car()===c&&mapAvailable160())pinLocation(l)};
 const ac=roadTrip(),desktop=n?`<div class="turn287">${arrow286(n)}<span><b>${esc(n.turn)}${n.next>3?' · '+meters286(n.next):''}</b><small>${esc(n.road||n.title)}</small></span></div>`:`<div class="turn287">${ic('pin',23)}<span><b>Where to?</b><small>${esc(street286(c))}</small></span></div>`;
 const status=n?`<span><small>Est. arrival</small><b>${eta287(n)}</b></span><span><small>${n.walk>7?'+ '+meters286(n.walk)+' walk':'Remaining'}</small><b>${meters286(n.total)}</b></span>`:`<span><small>Current speed</small><b>${speedText(abs(c.s)*3.6)}</b></span>`;
 return `<div class="split287" style="--route287:${n?.color||'#85deff'}"><section class="map287"><button ${action(()=>openMap())} aria-label="Open ${mapName160()}"><canvas id="glass287" width="470" height="470"></canvas>${desktop}</button><div class="arrival287">${status}${G.pin?btn('End',()=>{if(roadTrip()?.kind==='gps')stopRoadTrip();G.pin=null;saveTimer=39;hudTimer=0;redraw()},'small',false,'close'):btn('Search',()=>openMap(),'small',false,'search')}</div></section><div class="side287">${music287()}<section class="apps287">${item('Home','home',()=>pin(homeLot()),!!ac)}${p.job?item('Work','job',()=>pin(L[p.job.id]),!!ac):item('Parking','car',()=>show('parking'))}${item(electric(c)?'Charge':'Fuel',electric(c)?'bolt':'fuel',openFuelMap)}${item('Contacts','people',()=>launchDownload('Contacts'),moving)}${item('Music','music',()=>show('wavePlayer',{dash:true}))}${item('SOS','phone',()=>phone219('Emergency'))}</section></div></div><div class="connectbar287"><span>${ic(a.mount?'bolt':'signal',15)} ${esc(u.model.n)} · ${a.mount?'Cable':'Wireless'}</span><span>${a.quiet287?'Focus · ':''}${Math.floor(a.charge)}% · ${deviceTime237(G.h,u)}</span></div>${moving?'<small>Park to use Contacts or change pairing.</small>':''}`
}
V.dash287=o=>{
 if(!mapAvailable160())return offline160();
 const c=car(),u=handUnit(),a=u.data,paired=linked287(c),prefs=o.page==='prefs';
 const theme=u.model.os==='droid'?'arc287':'fruit287';
 const title=name287(u),sub=paired?CAR[c.type].n+' · '+plate62(c):'Driver mode · '+u.model.n;
 const body=prefs?options287(a)+(paired&&!a.mount?btn('Forget this car',()=>{o.page='';forget287(a,c)},'fill',abs(c.s)>.35):''):paired?view287(c,u):pairing287(c,u);
 const foot=btn(prefs?'Dashboard':'Settings',()=>{o.page=prefs?'':'prefs';redraw()},'small',false,prefs?'car':'gear')+(paired&&offerRoadFocus(c)&&!prefs?btn(roadTrip()?'In progress':'Focus on the road',()=>openRoadFocus(roadTrip()?.mode||'focus'),'small grow',false,'arrow'):'')+btn(paired?'Resume':'Done',closeAll,'primary small');
 return panel(title,sub,body,foot,'drive287 '+theme,'car')
};
