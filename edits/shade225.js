// One level is shared with Soundwave. Muting must not replace a manual
// pause, seek a recording, retune the radio or stop an announcement.
function volume225(value,el){
 const a=music49(),n=cl(Math.round(value),0,100);
 if(a.volume&&!n)a.level225=a.volume;
 if(n)a.level225=n;
 a.volume=n;saveTimer=38;
 if(el){
  const mute=$('mute225')||el.closest('.level211')?.querySelector('button');
  if(mute){mute.setAttribute('aria-label',n?'Mute music':'Unmute music');mute.innerHTML=ic(n?'sound':'mute',19)}
  const level=$('state225');if(level)level.textContent=source225(Sound.output());
  slider225(el,n)
 }
}
function mute225(){const w=music49();volume225(w.volume?0:w.level225||72);redraw(true)}
function slider225(el,n){
 const label=el.closest('label'),out=label?.querySelector('output,small');
 if(out)out.textContent=n+'%';
 el.setAttribute('aria-valuetext',n+'%');label?.style.setProperty('--fill',100*(n-Number(el.min))/(100-Number(el.min))+'%')
}
function brightness225(n,el){
 const u=handUnit();u.data.light170=cl(n,15,100);saveTimer=38;
 $('panel').style.setProperty('--light170',.56+u.data.light170*.0044);slider225(el,u.data.light170)
}
const limit225=u=>u.data.limit225?80:100;
const rate225=(u,wall=plugAtHome())=>(wall?32:16)*(['plus','salt'].includes(u.id)?1.4:1);
function phoneLoss225(h){
 const g=G.grid114;
 return g?.mode===1&&G.flags.rent?Math.max(0,Math.min(now()+h,g.end)-Math.max(now(),g.start)):0
}
// The final fifth charges at half rate. Split the interval at 80 rather
// than applying the starting speed to a whole night's time skip.
function chargePhone225(u,h,home){
 const a=u.data,cap=limit225(u),start=a.charge;
 if(start>=cap||a.found121>now())return;
 const fast=rate225(u,home||plugAtHome())*h,low=Math.min(Math.max(0,80-start),fast);
 a.charge=Math.min(cap,start+low+(fast-low)*.5);
 if(home)useMeter114((a.charge-start)*.00019)
}
function batteryLine225(u){
 const a=u.data,cap=limit225(u);
 if(!chargingHere(u))return a.charge<2?'Low battery · Charge now':a.save?'Conserving power':'On battery';
 if(a.charge>=cap-.001)return a.charge>=99.99?'Fully charged':'Charging paused · 80% limit';
 const t=(Math.max(0,80-a.charge)+2*Math.max(0,cap-Math.max(a.charge,80)))/rate225(u);
 return (plugAtHome()?'Charging':'DashPlay')+' · '+Math.max(1,Math.ceil(t*60))+' min to '+(cap===100?'full':'80%')
}
Object.assign(paths,{
 buds225:'M5 13V10a7 7 0 0114 0v3M5 12H4a2 2 0 00-2 2v3a2 2 0 002 2h3v-7zM19 12h1a2 2 0 012 2v3a2 2 0 01-2 2h-3v-7z',
 cell225:'M4 19v-3M9 19v-7M14 19V8M19 19V4',
 battery225:'M21.5 10v4M4 6h13a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2ZM6 10v4M10 10v4M14 10v4',
 theme225:'M21 12A9 9 0 1112 3a9 9 0 019 9ZM12 3v18M15 4v16M18 6v12',
 stop225:'M5 5h14v14H5Z'
});
function source225(s){
 if(!Sound.station())return 'Not playing';
 if(s.manual||s.busy)return s.manual||s.busy;
 if(opt.muted||!opt.volume)return 'Game muted';
 if(!music49().volume)return 'Media muted';
 return s.out==='phone'?'Speaker':audioNames80[s.out]
}
function openShade225(){
 const u=current();if(u?.id==='controlCenter')return;
 const area=$('body214')||$('panel').querySelector('.device-scroll');
 if(area&&u){if(u.id==='orders')u.arg.scroll214=area.scrollTop;else u.return225=area.scrollTop}
 show('controlCenter')
}
function bindShade225(u){
 const screen=$('panel'),deck=u.id==='controlCenter',area=$('scroll225')||screen.querySelector('.device-scroll');
 if(area){
  if(deck){area.scrollTop=u.arg.offset225||0;area.onscroll=()=>{u.arg.offset225=area.scrollTop}}
  else if(u.return225!=null){area.scrollTop=u.return225;delete u.return225}
 }
 const zone=deck?$('handle225'):screen.querySelector('.phone-status');if(!zone)return;
 let start;
 zone.onpointerdown=e=>{if(!e.isPrimary)return;start=e.clientY;zone.setPointerCapture(e.pointerId)};
 zone.onpointercancel=()=>{start=null};
 zone.onpointerup=e=>{
  if(start==null||!e.isPrimary||current()!==u)return;
  const dy=(e.clientY-start)*(deck?-1:1);start=null;
  if(dy>24){e.preventDefault();if(deck)back();else openShade225()}
 }
}
function player225(u){
 const s=Sound.output(),n=Sound.station(),info=Sound.now(),manual=s.manual;
 const installed=appOn('Soundwave'),own=!!(installed||n||u.data.buds||car()),lock=!!s.stage||s.portable&&u.data.charge<1;
 const play=()=>installed?show('wavePlayer',{phone:true}):launchDownload('Soundwave');
 const key=(i,k,label,off=false)=>`<button type="button" class="key225 ${k==='toggle'?'play225':''}" aria-label="${label}" title="${label}" ${action(()=>command211(k))}${off?' disabled':''}>${icon190(i,21)}</button>`;
 const art=info?waveArt49(info.art):`<i ${ink151('Soundwave')}>${logo151('Soundwave')}</i>`;
 const label=n?manual?'Resume':'Pause':'Tune in',unit=n===9?'recording':'station';
 const link=installed?'Open Soundwave':'Get Soundwave',title=info?.title||'Soundwave',sub=info?.by||(!own?'Get the app':'Music & radio');
 const transport=own?key('prev',-1,'Previous '+unit,lock)+key(label==='Pause'?'pause':'play','toggle',label,lock&&label!=='Pause')+key('next',1,'Next '+unit,lock):`<button class="install225" ${action(play)}>${ic('download',15)} ${phoneMarket()}</button>`;
 return `<div class="now225" style="--art225:${(info?.art===8?talkBand81:fm49[info?.art||0])[4]}"><div class="cover225">${art}<span id="state225" aria-live="polite">${esc(source225(s))}</span>${n?key('stop225','stop','Stop music'):''}</div><button class="title225" aria-label="${link}" title="${esc(title)} · ${esc(sub)}" ${action(play)}><strong id="track211">${esc(title)}</strong><small id="by225">${esc(sub)}</small></button><div class="playback225">${transport}</div></div>`
}
function faders225(a,droid){
 function rail(vol){
  const value=vol?music49().volume:a.light170,min=vol?0:15,label=vol?'Media volume':'Screen brightness';
  const img=ic(vol?value?'sound':'mute':'sun',19);
  return `<div class="rail225"><label style="--fill:${100*(value-min)/(100-min)}%"><input type="range" min="${min}" max="100" value="${value}" step="1" aria-label="${label}" aria-valuetext="${value}%" aria-orientation="${droid?'horizontal':'vertical'}" ${change(vol?volume225:brightness225)}><output>${value}%</output></label>${vol?`<button id="mute225" aria-label="${value?'Mute music':'Unmute music'}" ${action(mute225)}>${img}</button>`:`<button aria-label="Display settings" ${action(()=>settings170('Display'))}>${img}</button>`}</div>`
 }
 return `<div class="faders225">${rail(false)}${rail(true)}</div>`
}
function homeTile225(){
 const at=inHome70();return `<button class="house225" ${action(()=>at?show('lighting217'):visitNet43('flow'))}><i>${ic('home',21)}</i><span><strong>${esc(homeLot().n)}</strong><small>${outage114()===1?'Power out':at?Math.round(watts217())+' W · Light switches':'Palm Current · Home utilities'}</small></span>${ic('right',16)}</button>`
}
V.controlCenter=o=>{
 const u=handUnit(),a=u.data,m=u.model,d=m.os==='droid',el=$('panel');if(a.found121>now())return missing121();
 const name=d?'Quick settings':'Control Center',battery=Math.round(a.charge),wifi=wifi170(u),plan=planOn('plus')?'Rush 5G':'LTE';
 el.className=`phone shade225 ${d?'droid225 clone-os':'fruit225'} paper-${a.paper}`;el.style.setProperty('--light170',.56+a.light170*.0044);el.style.setProperty('--rim',a.shell||m.color);
 if(d&&(a.theme170==='light'))el.classList.add('light225');
 const flip=k=>()=>{a[k]=!a[k];if(k==='inEar80')Sound.output();saveTimer=38;redraw(true)};
 const button=(title,tag,icon,flag,fn,cls='')=>`<button class="cell225 ${cls}" aria-label="${esc(title)}" title="${esc(title)} · ${esc(tag)}" ${flag==null?'':`aria-pressed="${flag}"`} ${action(fn)}><i>${ic(icon,21)}</i><span><strong>${esc(title)}</strong><small>${esc(tag)}</small></span></button>`;
 const radio=button('Wi-Fi',wifi?'Connected':a.wifi170?'Searching':'Off','signal',a.wifi170,flip('wifi170'),'wifi225');
 const buds=button('AirBuds',a.buds?a.inEar80?'Wearing':'In case':'Not paired','buds225',a.buds?a.inEar80:null,a.buds?flip('inEar80'):()=>settings170('Accessories'),'buds225');
 const data=button(plan,'Mobile plan','cell225',null,()=>show('mobileExtras',{tab:'plans'}),'data225');
 const theme=button(cap(a.theme170),'Appearance','theme225',null,()=>{a.theme170=({auto:'dark',dark:'light',light:'auto'})[a.theme170];saveTimer=38;redraw(true)},'theme225');
 const focus=button(d?'Do not disturb':'Focus',a.focus?'Quiet':'Off','moon',a.focus,flip('focus'),'focus225');
 const power=button(d?'Battery saver':'Low power',a.save?'On':'Off','battery225',a.save,flip('save'),'save225');
 const player=player225(u),faders=faders225(a,d);
 const main=d?`<div class="dpad225">${radio+buds+focus+power}</div>${player}${faders}`:`<div class="links225">${data+radio+buds+theme}</div>${player}<div class="opts225">${focus+power}</div>${faders}`;
 const shortcut=(name,icon,fn,cls='')=>`<button aria-label="${name}" title="${name}" class="${cls}" ${action(fn)}>${ic(icon,21)}<span>${name}</span></button>`;
 const more=(name,k,fn,data='')=>`<button ${action(fn)}>${ic(k,17)}<span>${name}</span><small>${esc(data)}</small>${ic('right',14)}</button>`;
 const backplate=mobileStatus(true)+`<header><button aria-label="Back" ${action(back)}>${ic('back',18)}</button><strong>${name}</strong><button aria-label="Device settings" ${action(()=>settings170())}>${ic('gear',19)}</button><button aria-label="Put phone away" ${action(closeAll)}>${ic('close',19)}</button></header>`;
 const batteryBox=`<div class="supply225"><button ${action(()=>settings170('Battery'))} aria-label="Battery settings"><i class="level225" style="--pct:${battery}%;--b:${battery<13?'#ff8169':a.save?'#fac55d':'#76e7b2'}">${ic(chargingHere(u)?'bolt':'battery225',20)}</i><span><strong>${battery}% · ${esc(m.n)}</strong><small>${batteryLine225(u)}</small></span>${ic('right',16)}</button>${a.power&&a.charge<99.99||battery<2?phoneCable(u):''}</div>`;
 const shortcuts=`<div class="short225">${shortcut('Camera','camera',()=>launchDownload('Camera'))}${shortcut('Home screen','grid',()=>settings170('Home screen'))}${shortcut('Emergency SOS','phone',()=>phone219('Emergency'),'sos225')}</div>`;
 const extra=`<div class="more225">${opt.muted||!opt.volume?more('Unmute game','mute',()=>{opt.muted=false;opt.volume||=.48;Sound.init();Sound.volume();putSettings();redraw(true)}):''}${d?more('Mobile plan','cell225',()=>show('mobileExtras',{tab:'plans'}),plan)+more('Appearance','theme225',()=>settings170('Display'),cap(a.theme170)):''}${more('Network','signal',()=>settings170('Network'),wifi?'Wi-Fi':plan)}${more(osTitle43(m.os),'cloud',()=>show('myCloud',{pc:false}))}${more('Devices','phone',()=>show('devices'),m.line.split(' · ')[0])}${more('Accessories & plans','bag',()=>show('mobileExtras'))}</div>`;
 return backplate+`<section id="scroll225"><div class="controls225">${main}</div><div class="connected225">${battery<2?batteryBox:''}${homeTile225()}${shortcuts}${battery>=2?batteryBox:''}${extra}</div></section><button id="handle225" aria-label="Return to previous screen" ${action(back)}><i></i></button>`
};
