// The dual-boot edition adds a 3 GB image beside the original WinBox system.
// The simulated shared drive, program files, settings and account don't fork.
const fern270=u=>u.model.line==='Fernix Coast';
const winModel270=u=>computerModels[u.id]?.[1]==='WinBox 11';
const monitorName270=u=>fern270(u)?'System Monitor':osOf43(u)==='fruit'?'Activity Watch':u.model.line==='Chroma OS'?'Processes':'Task Desk';
function bootLink270(u){
 if(!winModel270(u))return '';
 const fern=fern270(u),title=fern?'WinBox 11':'Fernix Coast',sub=u.data.dual270?'Restart on the shared drive':'Install beside WinBox · 3 GB';
 return `<div class="oslink270">${tile(fern?'build':'frond270',title,sub,()=>show('boot270',{id:u.id,pc:true}))}</div>`
}
function bootIssue270(u,mode){
 if(!winModel270(u)||handUnit(true).data!==u.data||!canOpenPC())return 'Use a working computer at a desk or open a charged notebook.';
 if(!canWaitHere()||p.q.length||p.ride||G.heat)return 'Finish your current activity first.';
 if(u.data.transfer230)return 'Finish or cancel pending downloads before restarting.';
 if(mode==='install'&&available235(u)<3)return 'Free up '+size230(3-available235(u))+' to install Fernix.';
 if(mode==='install'&&!socket269())return 'Plug in at home or a tech store to download and install.';
 if(!socket269()&&u.data.cell269<8)return 'Charge above 8% or plug in first.';
 return ''
}
function boot270(u,mode){
 const user=p,place=p.lot,old=u.data.dual270,first=mode==='install',drop=mode==='remove',next=drop?0:old===2?1:2;
 const title=drop?'Remove Fernix':first?'Install Fernix':next===1?'Restart in WinBox':'Restart in Fernix',minutes=first?12:drop?4:2;
 const ready=()=>user===p&&place===p.lot&&!G.over&&u.data.dual270===old&&!bootIssue270(u,mode);
 if(!ready())return redraw(true);
 confirmBox(title+'?',(drop?'Only the 3 GB system image is removed. ':'')+'All open windows will close. Save unsaved edits first. Your files and apps stay on this computer.',()=>{
  back();guardTime(minutes/60,()=>{
   if(!ready())return toast('Check the computer before restarting.');
   const data={title,category:'solo',seconds:first?6.4:3.9,outdoors:!place,parts:first?['Download system image','Verify and install','Boot Fernix Coast']:drop?['Check shared drive','Remove system image','Restart WinBox']:['Close programs','Select system','Start desktop'],motions:['desk','notes','desk']};
   livedStep('desk',title,minutes/60,0,workingDesk()?closestFixture(['desk']):null,data,()=>{
    if(!ready())return toast('Restart interrupted. No changes made.');
    watt269(u,minutes/60);u.data.dual270=next;saveTimer=40;
    if(first)skill('logic',.06);show('computer');toast(handUnit(true).model.line+' · '+u.model.n,'var(--green)')
   })
  })
 },title)
}
V.boot270=o=>{
 const u=handUnit(true);if(o.id!==u.id||!winModel270(u))return V.devices({pc:true});
 const fern=fern270(u),dual=!!u.data.dual270,mode=dual?'switch':'install',issue=bootIssue270(u,mode);
 const name=fern?'WinBox 11':'Fernix Coast',label=dual?'Restart in '+name:'Install Fernix · 12 min';
 const banner=`<div class="demo270">${inlet270()}<div>${ic('frond270',33)} Fernix Coast</div></div>`;
 let body=banner+`<h3>${u.model.n} · ${u.model.line}</h3><p>${dual?'Two systems share this drive. Restart to switch desktops.':'A free alternative desktop with two workspaces, a terminal and Seed Depot. Install it alongside WinBox 11 without erasing your files.'}</p>`+storageStrip(u);
 body+=timeFact('System image',dual?'3 GB installed':'3 GB required')+timeFact('After '+(dual?'restart':'installation'),size230(Math.max(0,available235(u)-(dual?0:3)))+' free')+'<p>Keep your apps, browser tabs, Satchel archives and desktop pins on the shared drive. Open windows close on restart.</p>';
 if(dual&&!fern)body+=btn('Remove Fernix · free 3 GB',()=>boot270(u,'remove'),'small',!!bootIssue270(u,'remove'));
 if(issue)body+='<p class="gold">'+issue+'</p>';
 return panel('Startup disk',u.model.n,body,btn('Back',back)+btn(label,()=>boot270(u,mode),'grow primary',!!issue,'cycle'),'narrow','desktop')
};
// The two spaces share a single process table. A suspended app keeps its
// own navigation stack and draft; it can never be open twice on this PC.
function assignSpace270(o,key){
 const w=o.windows83[key]??={};w.space270??=o.space270??0;
 if(w.space270!==o.space270)o.space270=w.space270;
 o.last270[o.space270]=key
}
function forget270(o,k){
 delete o.windows83[k];for(const s in o.last270)if(o.last270[s]===k)delete o.last270[s]
}
function space270(o,n){
 if(n===o.space270){o.start83=false;return redraw(true)}
 o.last270[o.space270]=o.fore83;suspend83(o);o.start83=false;o.space270=n;
 const key=o.last270[n];if(key&&o.windows83[key]?.trail?.length&&desktopApps83(handUnit(true))[key])openApp83(o,key);else redraw()
}
function inlet270(){
 // Locally drawn dawn behind the northern tree line. One static SVG.
 const tree=(x,y,h,c)=>`<path transform="translate(${x} ${y}) scale(${h/100})" fill="${c}" d="M-2 2v-16l-19 3 11-17-8 3 10-20-7 4 10-22-6 4L0-100 9-63 6-66 15-43 9-46 19-25 11-29 22-11 2-14V2Z"/>`;
 const forest=(x,y,n,dy,min,scale,c)=>Array.from({length:n},(_,j)=>tree(x+j*12,y+dy*j+3*sin(j),min+scale*(1+sin(j*71.2)),c)).join('');
 const glints=Array.from({length:19},(_,i)=>`<rect x="${660+sin(i*79)*57-i*1.5}" y="${390+8*i}" width="${26+cos(i*5)*16+i*4}" height="${i%3+1}" rx="1"/>`).join('');
 return `<svg class="landscape83 fernArt270" viewBox="0 0 1080 660" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="mist270" x2="0" y2="1"><stop stop-color="#123449"/><stop offset=".33" stop-color="#719990"/><stop offset=".59" stop-color="#f5c88b"/><stop offset="1" stop-color="#2c737b"/></linearGradient><linearGradient id="lake270" x2="0" y2="1"><stop stop-color="#65aca0"/><stop offset="1" stop-color="#133849"/></linearGradient></defs><path fill="url(#mist270)" d="M0 0h1080v660H0z"/><circle cx="673" cy="275" r="134" fill="#ffd8a3" opacity=".11"/><circle cx="673" cy="275" r="88" fill="#ffe8b0"/><path fill="#fff5db" opacity=".32" d="M590 247q50-7 96-2l99 4-105 2zm42 20 89-3 155 7-126 1zm-282-84 92-3 71 3-121 2z"/><g fill="none" stroke="#245260" stroke-width="3.2" stroke-linecap="round"><path d="M490 213q8-4 15 5 7-9 16-7m-69-14q7-4 12 4 6-9 13-7m46-17q6-4 10 2 3-6 9-5"/></g><path d="M0 197 130 245 288 200 400 243 503 299 551 290 640 326 742 308 859 209 916 231 1012 169 1080 180V411H0Z" fill="#598e86"/><path d="M0 221 109 232 235 213 359 278 443 286 592 329 724 364 787 361 887 284 962 257 1080 283V430H0Z" fill="#357275"/><path d="M0 376H1080V660H0Z" fill="url(#lake270)"/><path fill="#235760" d="M0 174 283 322 431 353 596 386 102 402 0 365zm1080 24L898 310 775 379 1080 396Z"/><path fill="#b8dec3" opacity=".37" d="M117 414h524l-304 4zm598-7h291l-40 4H857zM443 510h128l-74 2zm286 72h271l-201 4z"/><g fill="#f8da9d" opacity=".6">${glints}</g><path fill="#16444b" d="M0 264 301 392 549 441 0 469ZM1080 312 951 365 766 424 1080 429Z"/>${forest(12,289,28,4.3,53,31,'#16444b')}${forest(880,401,19,-4,48,34,'#16444b')}<path fill="#102b36" d="M0 321 155 423 389 505 541 660H0ZM1080 371 931 472 744 622 526 660H1080Z"/>${forest(0,343,31,5.5,69,57,'#102b36')}${forest(852,551,22,-7,69,61,'#102b36')}<path fill="#0d212c" d="M0 409 270 529 465 660H0ZM1080 477 947 551 838 660H1080Z"/>${forest(0,447,19,5,132,84,'#0d212c')}${forest(940,590,14,-7,165,74,'#0d212c')}</svg>`
}
function coast270(u,o,frame,apps,icon,clock,quit,icons){
 const keys=Object.keys(apps),opened=Object.keys(o.windows83).filter(k=>own(apps,k)&&o.windows83[k].space270===o.space270);
 const start=`<button class="start83" title="Applications" aria-label="Applications" aria-expanded="${!!o.start83}" ${action(()=>{stash83(current());o.start83=!o.start83;redraw(true)})}>${ic('frond270',22)}<b>Fernix</b></button>`;
 const desktops=[0,1].map(n=>`<button aria-label="Desktop ${n+1}" title="Desktop ${n+1}" aria-pressed="${n===o.space270}" ${action(()=>space270(o,n))}>${n+1}</button>`).join('');
 const focus=o.fore83?apps[o.fore83]?.[1]:'Coast';
 const net=net269(u),status=`<button class="link270" aria-label="Network · ${net}" ${action(()=>openRig269(u))}>${ic(net==='Offline'?'close':'signal',15)}<span>${net}</span></button>`;
 const bar=`<header class="bar270">${start}<div class="switch270">${desktops}</div><span>${esc(focus||'')}</span>${clock}<div>${status}${powerIcon269(u)}${quit}</div></header>`;
 const pinned=['files','net','jotpad','shell270','store','monitor270'];
 const tray=`<div class="taskbar83"><div class="shortcuts83">${[...new Set([...pinned,...opened])].map(k=>icon(k,'tray83')).join('')}</div></div>`;
 const menu=!o.start83?'':`<button class="shade83" aria-label="Hide applications" ${action(()=>{o.start83=false;redraw(true)})}></button><section class="startmenu83 launcher270"><label>${ic('search',19)}<input type="search" autocomplete="off" aria-label="Find applications" id="seek270" placeholder="Find applications"></label><div>${keys.map(k=>icon(k,'item83')).join('')}</div><p hidden id="none270">No installed apps match. Search Software in Seed Depot.</p><footer>${ic('user',16)}${esc(shortName(p))}<span>${u.model.n}</span></footer></section>`;
 const weather=frame||o.start83||u.data.forecast170===false?'':`<button class="weather83" ${action(()=>openApp83(o,'net',{site:'local'}))}>${ic(skyIcon151(G.weather,solar85()),30)}<span>${usTemp44()}<small>${G.weather} · Palmera</small></span></button>`;
 const shortcuts=icons.length?['files','shell270','system','jotpad',...u.data.apps]:[];
 return `<div class="desk83 fern270" id="desktop83">${u.data.wall170?scenic83(u.data.wall170):inlet270()}${bar}<div class="workarea83"><div class="icons83">${shortcuts.map(k=>icon(k,'item83')).join('')}</div>${weather}${!frame&&!o.start83?stick268(u,o):''}${frame}</div>${tray}${menu}</div>`
}
function bindCoast270(v){
 const field=$('seek270');if(field){
  const items=[...$('desktop83').querySelectorAll('.launcher270 .item83')];
  field.oninput=()=>{const name=foldText(field.value);for(const b of items)b.hidden=!foldText(b.title).includes(name);$('none270').hidden=items.some(b=>!b.hidden)};
  field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();items.find(b=>!b.hidden)?.click()}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();workspace83().arg.start83=false;redraw(true)}};
  if(!matchMedia('(pointer:coarse)').matches)field.focus({preventScroll:true})
 }
 if(v.id==='console270'&&!field)bindShell270(v.arg)
}