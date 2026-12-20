// Everything under a .pcity address belongs to this save. Never interpret
// browser input as a URL, markup, a script or a request to another host.
const web43=()=>G.modern.web;
const osTitle43=os=>os==='fruit'?'FruitCloud':'Droid Link';
const osOf43=u=>u.pc?u.model.line==='Orchard Desktop'?'fruit':'droid':u.model.os;
function readWeb43(x={}){
 x=x||{};
 const list=(a,n=32,len=42)=>[...new Set(arr(a).filter(v=>typeof v==='string').map(v=>text(v,'',len)))].slice(0,n);
 const cloud=k=>{
  const a=x?.[k],snapshot=a?.copy,notes={};
  for(const id of Object.keys({...computerModels,...handsetModels}))if(typeof a?.local?.[id]==='string')notes[id]=text(a.local[id],'',260);
  return {auto:a?.auto!==false,sync:a?.sync!==false,note:text(a?.note,'',260),local:notes,copy:snapshot&&own(handsetModels,snapshot.model)?{...loadMachine(snapshot,false),model:snapshot.model,day:int(snapshot.day,1),hour:num(snapshot.hour,0,0,24)}:null}
 };
 const cleanReply=t=>({by:text(t?.by,'',28),body:text(t?.body,'',210),at:num(t?.at)});
 const posts=arr(x?.posts).filter(t=>t&&typeof t.id==='string').slice(-38).map(t=>({...cleanReply(t),id:text(t.id,'',40),photo:text(t.photo,'',90),likes:list(t.likes,36,28),replies:arr(t.replies).slice(-10).map(cleanReply),place:text(t.place,'',32),story:!!t.story,friends:!!t.friends,share:text(t.share,'',100)}));
 const pending=arr(x.pending).filter(a=>a?.id&&a?.by).slice(-36).map(a=>({id:text(a.id,'',40),by:text(a.by,'',28),to:text(a.to,'',28),at:num(a.at),line:text(a.line,'',150)}));
 const follow={},names={},quiet={};
 for(const id of ['me',...Object.keys(DEF)]){follow[id]=list(x.follow?.[id],50,28);quiet[id]=list(x.quiet?.[id],50,28);names[id]=text(x.names?.[id],'',96)}
 const progress={};for(const [k,v] of Object.entries(x.progress||{}))if(/^b\d{1,9}_\d_\d$/.test(k))progress[k]=num(v,0,0,1);
 return {fruit:cloud('fruit'),droid:cloud('droid'),favorites:list(x.favorites),visited:list(x.visited,14),tabs:list(x.tabs,5),desktop:int(x.desktop,0,0,3),follow,quiet,names,serial:int(x.serial),posts,pending,unread:int(x.unread,0,0,99),notices:arr(x.notices).slice(-20).map(cleanReply),last:int(x.last,-1,-1),watch:list(x.watch,16),progress,subtitles:x.subtitles!==false,credits:int(x.credits,0,0,999),takes:list(x.takes,12)}
}
function stockedDevice(l,k,pc=false){
 if(!l?.storefront?.tech||!own(deviceLib(pc),k))return false;
 const m=deviceSpec(deviceLib(pc)[k]);
 if(l.id==='orchardTech')return pc?m.line==='Orchard Desktop':m.os==='fruit';
 if(pc)return m.line!=='Orchard Desktop'&&(l.id==='portables'?m.os==='book'||k==='harbor':m.line==='WindowBox');
 return m.os==='droid'&&(l.id==='portables'?m.price<=450:m.price>=300||k==='cove')
}
const deviceVendor43=k=>['orchardTech','circuit','portables'].find(id=>stockedDevice(L[id],k));
function techRibbon(l,pc){
 const shops=['orchardTech','circuit','portables'];
 return `<div class="tech-location43"><div>${shops.map(id=>btn(L[id].storefront.sign,()=>replace('techShop',{id,tab:pc?'pc':'phone'}),'small grow '+(l.id===id?'selected':''))).join('')}</div><p>${l.desc}</p></div>`
}
function cloudButton43(pc){const u=handUnit(pc),os=osOf43(u);return btn(osTitle43(os),()=>show('myCloud',{pc}),'grow',false,os==='fruit'?'fruit':'clone')}
function pairDesktop43(id){const os=osOf43(handUnit(true,id));if(web43()[os].sync)msg(osTitle43(os),handUnit(true,id).model.n+' is paired. Open the cloud on your desktop to continue notes and browse synced items.')}
function backupMobile43(force=false){
 const u=handUnit(),account=web43()[u.model.os];if(!force&&!account.auto)return;
 const {apps,paper,focus,dense,pin,save,widget}=u.data;
 account.copy={model:u.id,apps:apps.slice(),paper,focus,dense,pin,save,widget,day:G.day,hour:G.h};saveTimer=38
}
function restoreChoice43(o,u,m){
 const account=web43()[m.os],a=account.auto&&u.model.os===m.os?u.data:account.copy;
 if(!a)return '<p>New '+osTitle43(m.os)+' account · start with the built-in apps.</p>';
 return `<div class="restore43">${toggle('Restore from '+osTitle43(m.os),o.restore!==false,v=>{o.restore=v;redraw(true)})}<small>${a.apps.length} downloads, wallpaper and preferences · as space allows</small></div>`
}
function restoreCloud43(u,setup=false){
 const os=u.model.os,a=web43()[os].copy;if(!a||deviceSpec(handsetModels[a.model]).os!==os)return;
 const catalog=new Set(pocketCatalog().map(v=>v[1]));let used=u.used,installed=0,missing=0;
 for(const name of a.apps){if(u.data.apps.includes(name)||builtIn(name))continue;const cost=programCost(name);if(!catalog.has(name)||cost+used>u.space){missing++;continue}u.data.apps.push(name);installed++;used+=cost}
 for(const key of ['paper','save','focus','dense','pin','widget'])if(a[key]!=null)u.data[key]=a[key];if(!u.data.apps.includes(u.data.pin))u.data.pin='';
 msg(osTitle43(os),u.model.n+' · Restored settings and '+installed+' apps.'+(missing?' '+missing+' unavailable or out of space.':'')+' Accessories not transferred.');saveTimer=39;if(!setup){redraw(true);toast('Restore complete')}
}
function photoShelf43(){return net36().album.map(t=>`<figure class="photo43"><img src="${t.photo}" alt="${esc(t.caption)}"><figcaption>${esc(t.caption)}</figcaption></figure>`).join('')||'<p>Your camera roll is empty. Install Camera on your phone to take a picture in town.</p>'}
V.myCloud=o=>{
 const u=handUnit(!!o.pc),os=osOf43(u),fruit=os==='fruit',a=web43()[os],copy=a.copy,peers=[];
 for(const desk of [false,true])for(const k of Object.keys(desk?G.modern.desks:G.modern.phones)){const it=handUnit(desk,k);if(osOf43(it)===os)peers.push(it)}
 const heading=osTitle43(os),tab=o.tab||'sync',hasPhone=peers.some(t=>!t.pc),shared=a.sync&&(!o.pc||hasPhone),note=shared?a.note:a.local[u.id]||'';
 let b=`<div class="cloud43 ${fruit?'apple43':''}">${ic(fruit?'fruit':'clone',31)}<div><strong>${heading}</strong><small>${fruit?'Orchard account':'Link account'} · ${peers.length} device${peers.length===1?'':'s'}</small></div></div>`;
 b+=tabs({sync:'Overview',notes:fruit?'Notes':'Keep',photos:'Photos'},tab,v=>{o.tab=v;redraw()});
 if(tab==='sync'){
  b+=toggle('Sync notes & camera roll',a.sync,v=>{a.sync=v;if(v&&a.local[u.id]&&!a.note)a.note=a.local[u.id];redraw(true)})+toggle('Back up during phone setup',a.auto,v=>{a.auto=v;redraw(true)});
  b+='<p>'+ (fruit?'FruitPhones pair with FruitBook and Orchard desktops.':'Link a Droid phone from any maker with CloudDesk or WindowBox.')+' Contacts, subscriptions and messages are part of your city account. Nimbus can copy apps between platforms.</p>';
  b+=`<div class="box"><strong>Phone backup</strong><p>${copy?esc(deviceSpec(handsetModels[copy.model]).n)+' · Day '+copy.day+' · '+clock(copy.hour)+' · '+copy.apps.length+' apps':'No backup yet'}</p>`+(!u.pc?`<div class="actions">${btn('Back up now',()=>{backupMobile43(true);redraw(true);toast('Account updated')},'grow')}${btn('Restore',()=>confirmBox('Restore preferences?','Add compatible apps and replace your wallpaper and launcher settings. Local downloads are kept.',()=>{back();restoreCloud43(u)},'Restore'),'grow',!copy)}</div>`:'<small>Manage backups from your phone.</small>')+'</div><h3>Paired devices</h3>';
  b+=peers.map(t=>timeFact(esc(t.model.n),t.id===u.id?'This device':t.pc?'Computer':'Mobile')).join('');
  if(!fruit&&!u.pc)b+=btn('Edit home widget',()=>show('controlCenter'),'fill',false,'grid');
 }else if(tab==='notes'){
  b+=`<p>${shared?'Syncing across '+heading:'Local to '+u.model.n}</p><textarea id="note43" class="compose43" aria-label="Device note" maxlength="260" rows="5" placeholder="Write a note…">${esc(note)}</textarea>`;
  b+=btn('Save note',()=>{let t=$('note43').value.trim();if(shared)a.note=t;else a.local[u.id]=t;saveTimer=38;redraw(true);toast(shared?'Note synced':'Note saved')},'fill primary');
  if(!shared&&a.note)b+=btn('Copy account note here',()=>{$('note43').value=a.note},'fill');
 }else b+=!u.pc||shared?`<div class="photos43">${photoShelf43()}</div>`:'<p>Pair a phone in this ecosystem and enable sync to see your photos here.</p>';
 return panel(heading,u.model.n,b,btn('Back',back)+btn('Device stores',()=>show('techShop',{id:fruit?'orchardTech':'circuit',tab:u.pc?'pc':'phone'}),'grow'),'narrow',fruit?'fruit':'clone')
};
function deskSurface43(u,o,store,work){
 const a=u.model,web=web43(),os=osOf43(u),mac=os==='fruit',style=mac?'orchard43':a.line==='CloudDesk'?'chrome43':'windows43';
 const links=[['search','Internet',()=>visitNet43('home',true)],['chat','Loop',()=>show('loop',{pc:true})],[mac?'fruit':'clone',osTitle43(os),()=>show('myCloud',{pc:true})],['desktop','Beacon TV',()=>show('beacon',{device:'pc'})],['getapp','Software',()=>{o.shop=true;redraw()}],['box','Files',()=>{o.files=!o.files;redraw()}]];
 const jump=`<div class="task43">${links.map(([icon,label,fn],i)=>`<button ${action(fn)}><i style="--tone:${['#3588ec','#cf5484','#418b99','#6556bc','#c26d36','#ce9946'][i]}">${ic(icon,23)}</i><span>${label}</span></button>`).join('')}</div>`;
 const files=o.files&&!store?'<div class="files43"><div class="between"><b>My files</b>'+btn('Close files',()=>{o.files=false;redraw(true)},'small')+'</div>'+timeFact('Installed programs',u.data.apps.length)+timeFact('Free storage',u.space-u.used+' GB')+tile('file','Notes & photos',osTitle43(os),()=>show('myCloud',{pc:true,tab:'notes'}))+tile('money','Bank statements','Household finances',()=>show('bank'))+tile('music','Roomtone','My tracks',()=>u.data.apps.includes('soundcut')?pcActivity('soundcut'):(o.shop=true,redraw()))+'</div>':'';
 const display=`<div class="desk43 ${style} wall43-${web.desktop}"><div class="desk-top43"><span>${ic(orchardLogo(a),16)} ${a.line}</span><span>${days[mod(G.day-1,7)]} · ${clock(G.h)}</span></div>${!store?jump:''}${files}<div class="desk-window43">${work}</div></div>`;
 return panel(a.n,a.line+' · '+(a.os==='book'?'Laptop':'Desktop'),display,btn('Back',back)+btn('Wallpaper',()=>{web.desktop=(web.desktop+1)%4;redraw(true)},'grow',false,'camera')+btn('Hardware',()=>show('devices',{pc:true}),'grow',false,'tool'),'desktop43','desktop')
}
function visitNet43(site='home',pc=false){show('internet',{site,pc})}
function activeSites43(){return {
 home:['PalmeraNet','Discover the city','search'],local:['The Daily Palm','City news, pop-ups and neighborhood events','file'],social:['Loop','Posts, stories, profiles, followers & chat','chat'],tv:['Beacon TV','Streaming movies, originals & TV shows','desktop'],game:['GameDay','Live scores, sports & stadiums','trophy'],life:['After Hours','Nightlife and parties','music'],uni:['Westgate.edu','Admissions, dorms, classes and Greek life','book'],rent:['Porchlight','Real estate and houses for sale','home'],jobs:['WorkBoard','Local hiring and interviews','job'],motors:['Motor Mile','Car finder & showroom inventory','car'],store:['Tech Row','Mobile phones, PCs, device stores','phone'],city:['City Hall','Government and city services','file'],maps:['City atlas','Travel, sights, activities & GPS','map'],bank:['Palmera Trust','Bank, portfolio and investment services','money']
}}
function netLink43(k,pc){
 const fn={social:()=>show('loop',{pc}),tv:()=>show('beacon',{device:pc?'pc':'phone'}),game:()=>show('gameDay'),life:()=>show('afterHours'),uni:()=>show('uni'),rent:()=>show('property'),jobs:()=>show('work',{tab:'jobs'}),city:()=>show('municipal'),maps:()=>openMap(),bank:()=>show('bank')};if(fn[k])fn[k]()
}
function webContent43(k,pc){
 const row=(h,t,go,icon='right')=>tile(icon,h,t,go);
 if(k==='local')return townNews43();
 if(k==='store')return ['orchardTech','circuit','portables'].map(id=>row(L[id].n,L[id].desc+' · '+hoursLabel(L[id]),()=>show('techShop',{id}),'phone')).join('');
 if(k==='motors')return [L.motorCo,L.torqueCo,L.dealer,L.pedalCo].map(l=>row(l.n,floorStock(l).length+' models · '+hoursLabel(l),()=>show('dealer',{id:l.id}),'car')).join('');
 if(k==='game')return leagueIds.map(id=>{const f=dayFixture(id);return `<div class="league-card" style="--sport:${leagueDefs[id].color}">${leagueHeader(f)}${btn('Match center',()=>show('gameDay',{id}),'small fill')}</div>`}).join('');
 if(k==='life')return nightsOn().map(f=>row(f.name,L[f.id].n+' · '+clock(f.at),()=>show('afterHours',{id:f.id}),'music')).join('');
 if(k==='jobs')return Object.keys(careers).filter(id=>L[id]&&vacantToday(id)).slice(0,9).map(id=>row(L[id].n,careers[id][0]+' · '+hoursLabel(L[id]),()=>openMap(id),'pin')).join('');
 if(k==='rent')return parcels.filter(l=>!ownership(l)&&l.parcel.type==='house').sort((a,b)=>a.parcel.price-b.parcel.price).slice(0,7).map(l=>row(l.n,money(l.parcel.price)+' · '+l.parcel.area,()=>openMap(l.id),'home')).join('');
 if(k==='bank')return timeFact('Available cash',money(G.cash))+timeFact('Deposits',money(G.bank));
 if(k==='uni')return row('Campus directory',enrolled()?G.uni.dept+' · '+G.uni.credits+' credits':'Admissions at Westgate',()=>enrolled()?show('campus'):openMap('college'),'book');
 if(k==='tv')return broadcastTile43({device:pc?'pc':'phone'});
 if(k==='social')return timeFact('My feed',follow43().length+' following')+timeFact('Activity',web43().unread+' new');
 return ''
}
function netSearch43(o){const term=($('find43')?.value||'').trim().slice(0,55);const match=foldText(term.replace(/\.pcity\/?$/i,''));const id=Object.keys(activeSites43()).find(k=>k===match);if(id)return browse43(o,id);o.find=term;redraw()}
function browse43(o,k){o.stack??=[];if(o.site!==k){o.stack.push({site:o.site,find:o.find});if(o.stack.length>20)o.stack.shift()}
 const w=web43();w.visited=[k,...w.visited.filter(v=>v!==k)].slice(0,14);o.site=k;o.find='';o.section='home';redraw()
}
function mark43(list,k,n=24){const i=list.indexOf(k);if(i<0){list.unshift(k);if(list.length>n)list.pop()}else list.splice(i,1);saveTimer=38;redraw(true)}
V.internet=o=>{
 const w=web43(),db=activeSites43(),k=own(db,o.site)?o.site:'home',page=db[k],q=foldText(o.find||''),home=k==='home'||!!q,go=s=>browse43(o,s),book=w.favorites.includes(k),pc=!!o.pc;
 const prev=()=>{if(!o.stack?.length)return back();Object.assign(o,o.stack.pop(),{section:'home'});redraw()};
 const nav=`<div class="tools43">${btn('',prev,'small',false,'back')}${btn('',()=>go('home'),'small',false,'home')}<div>${ic('shield',13)} ${k}.pcity</div>${btn('',()=>mark43(w.favorites,k),'small '+(book?'selected':''),false,'star')}</div>`;
 let b=nav+`<div class="net-logo43"><strong>Palmera<span>Net</span></strong><small>LOCAL WEB · USA</small></div><div class="query43"><input id="find43" aria-label="Search the city web" maxlength="55" value="${esc(o.find||'')}" placeholder="Search sites, places, cars…">${btn('Search',()=>netSearch43(o),'small')}</div>`;
 if(home){
  const part=o.section||'home';b+=tabs({home:'Discover',favorites:'Saved',visited:'History'},part,t=>{o.section=t;o.find='';redraw()});
  const ls=(part==='home'?Object.keys(db).slice(1):w[part]).filter(id=>own(db,id)&&(!q||foldText([id,...db[id]].join(' ')).includes(q)));
  if(q){const matches=places.filter(l=>publicStop(l)&&foldText(l.n+' '+l.desc+' '+serviceSearch(l)).includes(q)).slice(0,10);const cars=CAR.map((d,i)=>({d,i})).filter(({d,i})=>foldText(d.n+' '+d.body).includes(q)&&[L.motorCo,L.dealer,L.torqueCo,L.pedalCo].some(l=>floorStock(l).includes(i))).slice(0,8);
   b+='<div class="stack">'+matches.map(l=>tile('pin',esc(l.n),district(l.x,l.z),()=>openMap(l.id))).join('')+cars.map(({d,i})=>{const l=[L.motorCo,L.torqueCo,L.dealer,L.pedalCo].find(l=>floorStock(l).includes(i));return tile('car',d.n,money(carValue(i))+' · '+l.n,()=>show('dealer',{id:l.id,selected:i}))}).join('')+'</div>';
   if(!ls.length&&!matches.length&&!cars.length)b+='<p>No city results. Try “movie”, “dorm” or “car”.</p>'
  }else if(part==='home')b+=newsHeadline43(()=>go('local'));
  b+='<div class="bookmarks43">'+ls.map((id,i)=>`<button ${action(()=>go(id))}><i style="--accent:${libraryTones[i%6]}">${ic(db[id][2],20)}</i><b>${db[id][0]}</b><small>${id}.pcity</small></button>`).join('')+'</div>';
  if(!ls.length&&!q)b+='<p>'+(part==='favorites'?'Use the star on a site to keep it here.':'Visit a site to see it here.')+'</p>'
 }else{
  b+=`<div class="site43"><small>${k}.pcity</small><h2>${page[0]}</h2><p>${page[1]}</p>${!['local','motors','store'].includes(k)?btn('Open '+page[0],()=>netLink43(k,pc),'fill primary',false,page[2]):''}</div><div class="stack">${webContent43(k,pc)}</div>`
 }
 return panel('Internet',(pc?handUnit(true):handUnit()).model.n+' · Palmera City only',b,btn('Back',prev)+btn('Home',()=>go('home'),'grow',false,'home')+btn(book?'Saved':'Save site',()=>mark43(w.favorites,k),'grow '+(book?'selected':''),false,'star'),pc?'net43 desktop43':'net43 narrow','search')
};
document.addEventListener('keydown',e=>{if(e.target?.id==='find43'&&current()?.id==='internet'&&e.key==='Enter'){e.preventDefault();netSearch43(current().arg)}});
