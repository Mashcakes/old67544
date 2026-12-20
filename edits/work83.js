const workspace83=()=>ui.findLast(v=>v.id==='computer'&&v.arg.windows83);
const appViews83=new Set(['folder83','software83','system83','program83','myCloud','loop','loopProfile','post43','thread43','internet','beacon','program43','beaconPlan','wavePlayer','artist49','musicCut49','mixRoom','calendar','gameDay','messages','thread','note','bank','afterHours','news','happening']);
function storeShortcut83(){
 let desk=workspace83();if(!desk){show('computer');desk=workspace83()}
 if(desk)openApp83(desk.arg,'store')
}
function desktopApps83(u){
 const fruit=osOf43(u)==='fruit';
 const menu={files:['folder','Files','#328edf','folder83'],net:['search','Internet','#1686b1','internet',{site:'home'}],loop:['chat','Loop','#db4889','loop'],cloud:[fruit?'fruit':'clone',osTitle43(osOf43(u)),'#418e88','myCloud'],tv:['play','Beacon TV','#8a5dde','beacon',{device:'pc'}],fm:['music','Soundwave','#db5932','wavePlayer'],store:['getapp','Software','#1d6ee4','software83'],system:['gear','System','#636e83','system83'],calendar:['calendar','Calendar','#cf4759','calendar']};
 for(const key of u.data.apps){const [icon,label]=pcTitles[key];menu[key]=[icon,label,libraryTones[Object.keys(pcTitles).indexOf(key)%6],key==='soundcut'?'mixRoom':key==='index'?'bank':'program83',{key,tab:key==='index'?'markets':''}]}
 return menu
}
function stash83(v){
 const node=$('windowPane83');if(!node||!workspace83())return;
 v.restore83={scroll:node.scrollTop,edits:[...node.querySelectorAll('#loopBody43,#reply43,#note43,#find43,#query84,#look85')].map(t=>[t.id,t.value])}
}
function suspend83(o,discard=false){
 const root=workspace83(),key=o.fore83;if(!root||!key)return;
 if(!discard)stash83(current());
 const tail=ui.splice(ui.indexOf(root)+1);
 if(discard)delete o.windows83[key];else o.windows83[key].trail=tail;
 o.fore83='';o.start83=false
}
function openApp83(o,key,override){
 const u=handUnit(true),app=desktopApps83(u)[key];if(!app||!canOpenPC())return;
 if(o.fore83===key&&!override){suspend83(o);return redraw()}
 suspend83(o);o.start83=false;o.fore83=key;
 const win=o.windows83[key]??={};
 if(win.trail?.length&&!override){ui.push(...win.trail);delete win.trail;redraw()}
 else{delete win.trail;show(app[3],{pc:true,...app[4],...override})}
}
function embed83(v,html){
 if(!appViews83.has(v.id))return html;
 const o=workspace83()?.arg;if(!o?.fore83||!canOpenPC()||o.device83!==G.modern.pc)return html;
 const u=handUnit(true),app=desktopApps83(u)[o.fore83];if(!app)return html;
 const win=o.windows83[o.fore83],fruit=osOf43(u)==='fruit',style=$('panel').className;
 const buttons=[['close','Close window',()=>{suspend83(o,true);redraw()}],['minus','Minimize',()=>{suspend83(o);redraw()}],['full',win.zoom?'Restore':'Maximize',()=>{win.zoom=!win.zoom;redraw(true)}]];
 const cap=(fruit?buttons:[buttons[1],buttons[2],buttons[0]]).map(([icon,label,fn])=>`<button title="${label}" aria-label="${label}" ${action(fn)}>${ic(icon,15)}</button>`).join('');
 const canBack=ui.indexOf(workspace83())<ui.length-2;
 const frame=`<section class="window83 ${win.zoom?'zoom83':''}" aria-label="${app[1]} window"><div class="cap83"><div>${cap}</div>${canBack?`<button aria-label="Back in window" ${action(back)}>${ic('back',18)}</button>`:''}<strong id="title83">${app[1]}</strong></div><div class="${style} pane83" id="windowPane83">${html}</div></section>`;
 return deskSurface43(u,o,frame)
}
const scenicNames83=['Tidewater','Apricot ridge','Palmera dusk','Night ferry'];
function scenic83(value){
 if(value===2)return '<div class="film83 landscape83"></div>';
 const [sky,horizon,sun,far,mid,front,shore]=[['#1c4176','#ffa374','#ffe3ab','#aa6f89','#51518b','#24355b','#101e41'],['#4e3978','#ff955d','#ffce7f','#d45955','#af4055','#5f3056','#271c42'],[],['#071431','#44729d','#bdf6fa','#274374','#173663','#14264f','#0a162f']][value];
 const dark=value===3,light=dark?'#a5dbde':'#ffe8c1';
 const hills=(p,t)=>`<path fill="${t}" d="${p}"/>`,dots=Array.from({length:20},(_,i)=>`<rect x="${563+sin(i*56)*32-i*5}" y="${368+7*i}" width="${2+i*4.6}" height="2" rx="1"/>`).join('');
 return `<svg class="landscape83" viewBox="0 0 1020 610" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="bay83" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".58" stop-color="${horizon}"/><stop offset=".91" stop-color="${mid}"/></linearGradient></defs><rect width="1020" height="610" fill="url(#bay83)"/><circle fill="${sun}" opacity=".14" cx="576" cy="247" r="121"/><circle fill="${sun}" cx="576" cy="247" r="${dark?49:77}"/><g opacity=".25" fill="${light}"><path d="M252 200q130-6 165-1l180 4H210Zm183 87 45-5 66 3 224 4H381ZM620 160l150 1 33 3h94l-42 4H698Zm-486-38 155 2-44 4H80Z"/></g>${hills('M0 246L170 289 300 228 446 316 528 280 630 328 811 229 890 250 1020 220V364H0Z',far)}${hills('M0 172L136 242 193 237 356 305 428 318 501 352 610 359 750 301 807 257 852 232 900 235 1020 162V365H0Z',mid)}<g fill="${light}" opacity=".57">${dots}</g>${hills('M0 267L80 308 203 347 305 359 448 413 0 448ZM1020 245L867 320 830 339 749 363 666 385 1020 397Z',front)}${hills('M0 363L217 421 342 464 402 486 543 521 625 524 688 540 745 506 793 446 885 417 1020 344V610H0Z',shore)}<g stroke="${front}" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M349 178q10-3 17 6 7-10 15-7m-71 24q7-3 12 3 3-6 11-5m69-36q9-3 12 3 6-7 11-6"/></g><g stroke="${shore}" fill="none" stroke-width="3"><path d="M653 454v-38m-18 37h40l-5 5h-31Z"/><path d="M649 448h-13l13-24ZM658 438v-14l10 14Z" fill="${shore}"/></g></svg>`
}
function deskSurface43(u,o,frame=''){
 if(o.device83!==u.id){o.device83=u.id;o.windows83={};o.fore83='';o.start83=false}
 if(!frame&&o.fore83){delete o.windows83[o.fore83];o.fore83=''}
 const model=u.model,fruit=osOf43(u)==='fruit',cloud=model.line==='CloudDesk',apps=desktopApps83(u),keys=Object.keys(apps),wall=web43().desktop;
 const icon=(k,place)=>{const [s,name,color]=apps[k],live=o.windows83[k];return `<button class="quick83 ${place}${live?' running83':''}${k===o.fore83?' active83':''}" aria-label="${name}" title="${name}" ${action(()=>openApp83(o,k))}><i style="--icon:${color}">${ic(s,23)}</i>${place==='tray83'?'':`<span>${name}</span>`}</button>`};
 const day=days[mod(G.day-1,7)],clock83=`<button class="time83" ${action(()=>openApp83(o,'calendar'))}><span>${day.slice(0,3)} · D${G.day}</span>${usClock44(G.h)}</button>`;
 const logo=fruit?'fruit':cloud?'clone':'build';
 const start=`<button class="start83" title="Applications" aria-label="Applications" aria-expanded="${!!o.start83}" ${action(()=>{stash83(current());o.start83=!o.start83;redraw(true)})}>${ic(logo,22)}</button>`;
 const quit=`<button title="Log off" aria-label="Log off" class="quit83" ${action(()=>{const root=workspace83();ui.splice(ui.indexOf(root)+1);back()})}>${ic('exit',18)}</button>`;
 const bar=`<div class="menubar83">${start}<strong>${model.line}</strong><button ${action(()=>openApp83(o,'files'))}>Files</button><button ${action(()=>openApp83(o,'system'))}>System</button>${clock83}${quit}</div>`;
 const dock=['files','net','loop','tv','fm','store',...keys.filter(k=>o.windows83[k]&&!['files','net','loop','tv','fm','store'].includes(k))];
 const task=`<div class="taskbar83">${fruit?'':start}<div class="shortcuts83">${dock.map(k=>icon(k,'tray83')).join('')}</div>${fruit?'':clock83+quit}</div>`;
 const menu=!o.start83?'':`<button aria-label="Hide applications" class="shade83" ${action(()=>{o.start83=false;redraw(true)})}></button><section class="startmenu83"><strong>Applications</strong><div>${keys.map(k=>icon(k,'item83')).join('')}</div><footer>${ic('user',17)}${esc(p.f.name)}<span>${model.n}</span></footer></section>`;
 $('panel').className='shell83';
 const icons=['files','cloud','system',...u.data.apps];
 return `<div class="desk83 ${fruit?'fruit83':cloud?'cloud83':'box83'}" id="desktop83">${scenic83(wall)}${fruit?bar:''}<div class="workarea83"><div class="icons83">${icons.map(k=>icon(k,'item83')).join('')}</div>${!frame&&!o.start83?`<button class="weather83" ${action(()=>openApp83(o,'net',{site:'local'}))}>${ic(G.weather==='Rain'?'rain':G.h<6||G.h>19?'moon':'sun',29)}<span>${usTemp44()}<small>${G.weather} · Palmera</small></span></button>`:''}${frame}</div>${task}${menu}</div>`
}
function bindDesktop83(v,scroll){
 const tray=$('desktop83').querySelector('.shortcuts83'),currentApp=tray.querySelector('.active83');
 if(currentApp&&tray.scrollWidth>tray.clientWidth)tray.scrollLeft=cl(currentApp.getBoundingClientRect().right-tray.getBoundingClientRect().right+6,0,tray.scrollWidth-tray.clientWidth);
 const pane=$('windowPane83');if(!pane)return;
 const o=workspace83().arg,w=o.windows83[o.fore83],frame=pane.parentElement,area=frame.parentElement,cap=frame.querySelector('.cap83');
 const name=pane.querySelector('.head h1')?.textContent;if(name)$('title83').textContent=name;
 const saved=v.restore83;delete v.restore83;
 if(saved)for(const [id,t] of saved.edits){const el=$(id);if(el)el.value=t}
 pane.scrollTop=saved?.scroll||scroll;
 const place=(x,y)=>{
  if(w.zoom)return;const gap=Math.max(0,(area.clientWidth-frame.offsetWidth)*.5-3),dy=Math.max(0,(area.clientHeight-frame.offsetHeight)*.5-3);
  w.x=cl(x,-gap,gap);w.y=cl(y,-dy,dy);frame.style.transform=`translate(${w.x}px,${w.y}px)`
 };
 place(w.x||0,w.y||0);let down=null;
 cap.onpointerdown=e=>{if(w.zoom||e.target.closest('button')||e.button!==0)return;cap.setPointerCapture(e.pointerId);down={x:e.clientX-w.x,y:e.clientY-w.y}};
 cap.onpointermove=e=>{if(down)place(e.clientX-down.x,e.clientY-down.y)};cap.onpointerup=cap.onpointercancel=()=>down=null;
 cap.ondblclick=e=>{if(e.target.closest('button'))return;w.zoom=!w.zoom;redraw(true)}
}
V.folder83=()=>{
 const u=handUnit(true),o=workspace83().arg;
 const rows=[['file','Notes',osTitle43(osOf43(u)),()=>openApp83(o,'cloud',{tab:'notes'})],['camera','Pictures','Camera roll',()=>openApp83(o,'cloud',{tab:'photos'})],['music','Recordings',artist49().cuts.length+' tracks',()=>show('artist49')],['money','Statements','Household finances',()=>show('bank')]];
 return panel('Files','',`<div class="file83"><aside><span>${ic('desktop',17)} This computer</span>${storageStrip(u)}${btn('Software',()=>openApp83(o,'store'),'small fill',false,'getapp')}</aside><div><h2>${esc(p.f.name)}</h2>${rows.map(([icn,title,caption,go])=>tile(icn,title,caption,go)).join('')}</div></div>`,'','organizer83','folder')
};
V.software83=o=>{
 const u=handUnit(true),root=workspace83().arg;
 const rows=Object.entries(pcTitles).map(([k,[i,title,size,desc]],j)=>`<div class="program-row"><i style="--logo:${libraryTones[j%6]}">${ic(i,24)}</i><div><strong>${title}</strong><small>${desc} · ${size} GB</small></div>${appAction(u,k,o,()=>openApp83(root,k))}</div>`).join('');
 return panel('Software','',`<div class="market-scroll"><h2>${osOf43(u)==='fruit'?'Orchard Store':'Software center'}</h2>${storageStrip(u)}<div class="programs">${rows}</div></div>`,'','','getapp')
};
V.system83=()=>{
 const u=handUnit(true),m=u.model,w=web43();
 return panel('System','',`<div class="spec83"><h2>${m.n}</h2><p>${m.desc} · ${m.line}</p>${storageStrip(u)}<h3>Wallpaper</h3><div class="walls83">${scenicNames83.map((n,i)=>`<button aria-pressed="${w.desktop===i}" ${action(()=>{w.desktop=i;saveTimer=38;redraw(true)})}><i></i>${n}</button>`).join('')}</div>${btn('Hardware & devices',()=>show('devices',{pc:true}),'fill',false,'tool')}</div>`,'','','gear')
};
V.program83=o=>{
 const [icon,title,,info,sk]=pcTitles[o.key],used=G.cool['desktop_'+p.id+'_'+o.key]===G.day,paid=['contracts','artroom'].includes(o.key);
 return panel(title,'',`<h2>${title}</h2><p>${info}</p>${timeFact('Practice',SKILLS[sk])}${timeFact('Project time',Math.round((paid?105:51.6)/(1+(handUnit(true).speed-1)*.23))+' min')}${btn(used?'Done for today':p.q.length?'Finish your current activity':'Start project',()=>pcActivity(o.key),'fill primary',!!p.q.length||used,icon)}`,'','narrow',icon)
};