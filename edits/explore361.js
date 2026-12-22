// The desktop app and the handset share cartography, never battery state.
const pc361=()=>!!workspace83();
const phone361=()=>{const a=mapUnit160();return !!a&&!(a.found121>now())&&a.charge>=1};
const unit361=()=>handUnit(pc361());
const net361=()=>link230(unit361())!=='Offline';
const mapOwner361=()=>unit361().data.atlas361??=readAtlas361();
const readAtlas361=x=>({palette:int(x?.palette,0,0,2),mode:x?.mode==='walk'?'walk':'drive',remember:x?.remember!==false,recent:arr(x?.recent).filter(a=>a&&own(L,a.id)&&typeof a.who==='string').slice(0,32).map(a=>({id:a.id,who:text(a.who,'',44)}))});
const day361=u=>{const t=mapOwner361().palette;return t?t===1:u.pc?!fern270(u):u.data.theme170==='light'||u.data.theme170!=='dark'&&G.h>=6&&G.h<19};
const nearby361=[['food','Groceries','bag'],['read','Libraries','book'],['eat','Food & coffee','food'],['buy','Shopping','money'],['care','Health','heart'],['car','Auto','car'],['arts','Leisure','star'],['work','Workplaces','job']];
function match361(l,k){
 if(!k)return true;
 if(k==='food')return !!l.retail357?.basket||l.template==='market';
 if(k==='read')return ['library','stacks'].includes(l.template)||l.id==='libertyBranch';
 if(k==='eat')return ['cafe','diner'].includes(l.template)||!!l.quick;
 if(k==='buy')return !!l.storefront||l.kind==='shop';
 if(k==='care')return l.template==='clinic'||l.desk==='chemist';
 if(k==='car')return !!l.forecourt||matchesService(l,'motors');
 if(k==='arts')return matchesService(l,'recreation');
 return !!careers[l.id]
}
const filtered361=()=>current()?.id==='map'&&mapGroup==='all'&&!!(current().arg.open361||current().arg.near361||current().arg.area361);
const areaMatch361=(l,b)=>!b||abs(doorMark76(l).x-b.x)<=b.r&&abs(doorMark76(l).z-b.z)<=b.r;
function pins361(list=false){
 const o=current().arg;
 if(!list&&o.matches361)return o.matches361;
 if(!filtered361())return serviceStops();
 const extra=blocks.filter(l=>!l.private&&l.entry);
 return [...new Set([...serviceStops(),...extra])].filter(l=>publicStop(l)&&match361(l,o.near361)&&areaMatch361(l,o.area361)&&(!o.open361||l.entry&&serviceOpen(l)))
}
function stashView361(){
 const v=current();if(v?.id!=='map'||v.arg.view361)return;
 v.arg.view361={pick:mapPick,group:mapGroup,off:{...mapOff},zoom:mapZoom,scroll:$('panel').querySelector('.sheet160')?.scrollTop||0}
}
function restoreView361(o){
 if(o.launch361){
  delete o.launch361;mapGroup='all';mapPick=null;focusOn(outside(),2.42)
 }
 const v=o.view361;if(v){mapGroup=v.group;mapPick=v.pick;mapOff=v.off;mapZoom=v.zoom;delete o.view361;o.resume361=v.scroll}
 o.matches361=null;
 if(mapPick&&!publicStop(L[mapPick.id]||mapPick))mapPick=null;
 if(mapPick&&mapPick!==o.last361){
  const hist=mapOwner361(),id=mapPick.id;
  if(hist.remember&&id&&L[id]===mapPick&&(!mapPick.private||id===homeId()||bookOfTrips().saved.includes(id))){
   hist.recent=[{who:p.id,id},...hist.recent.filter(v=>v.id!==id||v.who!==p.id)].slice(0,32);saveTimer=38
  }
 }
 o.last361=mapPick
}
const words361=s=>foldText(s).replace(/\b(?:avenue|street|boulevard|drive|road|parkway|lane|highway|place)\b/g,x=>({avenue:'ave',street:'st',boulevard:'blvd',drive:'dr',road:'rd',parkway:'pkwy',lane:'ln',highway:'hwy',place:'pl'})[x]);
function searchExtras361(l){
 return [l.id===homeId()?'my home house':'',match361(l,'read')?'library libraries borrow books reading':'',l.template==='cafe'?'food coffee breakfast cafe':'',l.template==='diner'?'restaurant lunch dinner eat food':'',l.retail357?.basket?'grocer food groceries supermarket':'',l.retail357?.added?.map(k=>ITEMS[k]?.[0]).join(' '),l.entry&&serviceOpen(l)?'open now':'',l.template==='salon'?'hair haircut barber':''].join(' ')
}
function label361(l,selected){return l.id&&bookOfTrips().labels354?.[l.id]?.name||(!selected&&l.retail357?.name)||l.n}
function type361(s){
 const o=current().arg;o.search=s;const txt=words361(s);
 find311(txt);filterMapPlaces(txt);
 const sheet=$('panel').querySelector('.sheet160');sheet.classList.toggle('searching361',!!txt);
 const buttons=[...$('places').querySelectorAll('button:not([hidden])')],matches=buttons.map(b=>findStop354(b.querySelector('[data-stop-key]')?.dataset.stopKey)).filter(Boolean);
 o.matches361=null;
 if(txt&&mapGroup==='all'){
  if(!filtered361()){
   const keys=txt.split(' ');
   for(const l of blocks)if(l.entry&&!l.private&&publicStop(l)&&!matches.includes(l)){
    const terms=words361([l.n,location311(l),l.retail357?.alias,l.desc,l.template,serviceSearch(l),searchExtras361(l)].join(' '));
    if(keys.every(k=>terms.includes(k)))matches.push(l)
   }
  }
  o.matches361=matches;
  const panel=$('matches311'),inList=new Set([...buttons.map(b=>b.querySelector('[data-stop-key]')?.dataset.stopKey),...[...panel.children].map(row=>row.dataset.result361)]);
  const other=matches.filter(l=>!inList.has(l.id)).sort((a,b)=>dist(doorMark76(a),outside())-dist(doorMark76(b),outside()));
  const room=Math.max(0,6-panel.childElementCount);
  for(const l of other.slice(0,room)){
   const el=document.createElement('button');el.type='button';el.innerHTML=ic('pin',18)+`<span><b>${esc(l.n)}</b><small>${esc(location311(l))} · ${esc(usDistance44(Math.round(dist(doorMark76(l),outside()))))}</small></span>`+ic('right',15);el.onclick=()=>select361(l);panel.append(el)
  }
 }
 const count=$('matches311').childElementCount+buttons.length;
 $('results361').textContent=txt&&count?count+' suggestion'+(count===1?'':'s'):'';
 $('empty-place').hidden=!!count||!txt;mapDraw($('bigmap'),true)
}
function select361(l){mapPick=l;current().arg.search='';focusOn(doorMark76(l),Math.max(4.6,mapZoom));redraw();revealChoice()}
function updateFilter361(o,k){
 if(k==='now')o.open361=!o.open361;
 else if(k==='area')o.area361={x:mapTransform.cx,z:mapTransform.cz,r:mapTransform.w/2/mapTransform.s};
 else if(k==='clear')Object.assign(o,{near361:'',open361:false,area361:null});
 else o.near361=k===o.near361?'':k;
 mapPick=null;o.search='';o.flow153=false;redraw(true)
}
function browse361(o,l){
 if(mapGroup!=='all'||l||o.flow153)return '';
 const b=(k,label,icon,hit)=>`<button aria-pressed="${!!hit}" ${action(()=>updateFilter361(o,k))}>${ic(icon,16)}${label}</button>`;
 return `<div class="cats361">${b('now','Open now','clock',o.open361)}${nearby361.map(([k,label,icon])=>b(k,label,icon,k===o.near361)).join('')}</div>`
}
function today361(o,base,list){
 const filtered=filtered361(),where=esc(district(base.x,base.z));
 const title=filtered?(nearby361.find(([k])=>k===o.near361)?.[1]||'Places')+' · '+list.length:G.pin?'GPS · '+esc(G.pin.n):'Explore '+where;
 const desc=filtered?list.length?o.area361?'Distance from the center of your search.':'Nearest first · '+where:'Try another area or clear a filter.':flowOn153()?'Select a street or business for directions.':mapGroup==='all'?'Select a place or zoom in to see individual stops.':'Select a marker or building to see its entrance.';
 return `<div class="note today160"><div class="between"><b>${title}</b>${filtered?btn('Clear filters',()=>updateFilter361(o,'clear'),'small'):''}</div>${desc}</div>`
}
function history361(o,l){
 if(mapGroup!=='all'||filtered361()||l||o.flow153)return '';
 const pref=mapOwner361();if(!pref.remember)return '';
 const list=pref.recent.filter(r=>r.who===p.id&&publicStop(L[r.id])).slice(0,4);
 if(!list.length)return '';
 return `<section class="recent361"><div class="between"><b>Recents</b><button ${action(()=>{pref.recent=pref.recent.filter(r=>r.who!==p.id);saveTimer=39;redraw(true)})}>Clear history</button></div>${list.map(r=>`<button ${action(()=>select361(L[r.id]))}>${ic('clock',16)}<span>${esc(name353(L[r.id]))}</span>${ic('right',14)}</button>`).join('')}</section>`
}
function hours361(l){
 if(!l.entry||l.private||!l.hours||ownerKey(l)||closed297(l))return esc(hoursLabel(l));
 const [a,b]=l.hours,open=serviceOpen(l),remain=mod((open?b:a)-G.h,24);
 if(!a&&b===24)return 'Open 24 hours';
 const at=usClock44(open?b:a),day=G.day+Math.floor((G.h+remain)/24);
 if(!open&&closed297(l,day))return 'Closed · holiday hours tomorrow';
 return (open?(remain<=1?'Closing soon':'Open')+' · Closes ':'Closed · Opens ')+at+(day>G.day?' tomorrow':'')
}
function spotTitle361(l){
 const o=current().arg;
 return `<div class="spotTitle361"><span>${ic(match361(l,'read')?'book':l.retail357?.basket?'bag':l.id===homeId()?'home':'pin',21)}</span><div><strong>${esc(name353(l))}</strong><small>${usDistance44(Math.round(routeLen(outside(),doorMark76(l))))} by road</small></div><button aria-label="Close place" ${action(()=>{mapPick=null;o.search='';redraw(true)})}>${ic('close',16)}</button></div>`
}
function atPlace361(l){
 if(!l.retail357)return '';
 const t=l.retail357;
 const line=t.basket?`${esc(t.department)} · ${serviceOpen(l)?'~'+queue357(l)+' min pickup line':'Order ahead'}`:esc(t.department);
 return `<div class="fact361">${ic(t.basket?'bag':'clock',16)}<span>${line}</span></div>`
}
function more361(l){
 const order=l.id&&stores357().includes(l.id)&&orderCatalog(l).length&&l.desk!=='chemist'?btn('QuickCart',()=>show('orders',{pc:pc361(),store:l.id}),'small',!net361(),'bag'):'';
 return order+btn('Copy to Jotpad',()=>editor228(null,0,{title:name353(l),body:[location311(l),district(l.x,l.z),l.desc,l.entry?hoursLabel(l):'',l.id?'':'Map pin · '+Math.round(l.x)+', '+Math.round(l.z)].filter(Boolean).join('\n'),color:1}),'small',false,'file')
}
function send361(l){
 if(!net361()||!phone361())return toast('Connect your computer and charge your phone first.');
 if(!l||!publicStop(l))return;
 G.pin={...coords(l.private&&l.entry?l.entry:l),id:l.id||'',n:name353(l)||'Waypoint'};
 saveTimer=39;hudTimer=0;redraw(true);toast('Directions sent to '+handUnit().model.n,'var(--green)')
}
const gps361=(l,o=pc361())=>btn(o?'Send to phone':'Set GPS',()=>pinLocation(l),'small lead160',o&&(!net361()||!phone361()),o?'phone':'pin');
const settingsButton361=()=>`<button type="button" class="prefs361" aria-label="Map settings" ${action(()=>{const o=current().arg;o.show361=!o.show361;redraw(true)})}>${ic('gear',17)}<span>Map settings</span></button>`;
function options361(o,u){
 const pref=mapOwner361(),save=()=>{saveTimer=39;redraw(true)};
 return `<section class="options361"><div class="between"><b>Map settings</b><button ${action(()=>{o.show361=false;redraw(true)})}>Done</button></div><p>${esc(u.model.n)} · ${esc(u.model.line)} · ${esc(link230(u))}</p><b>Appearance</b><div>${['Automatic','Light','Dark'].map((label,i)=>`<button aria-pressed="${i===pref.palette}" ${action(()=>{pref.palette=i;save()})}>${label}</button>`).join('')}</div><button role="switch" aria-checked="${pref.remember}" ${action(()=>{pref.remember=!pref.remember;if(!pref.remember)pref.recent=pref.recent.filter(r=>r.who!==p.id);save()})}>Remember places on this device <b>${pref.remember?'On':'Off'}</b></button><p>Turning off recents clears your history here. Saved places stay in your trip book.</p></section>`
}
function shell361(body,foot){
 const u=unit361(),o=current().arg,arc=arc160(),light=day361(u);
 const style='wide navigator160 atlas361 '+(arc?'arc160':'orchard160')+(light?' day361':' night361');
 const status=u.pc?link230(u)+' · '+esc(u.model.line):`${time170(u)}<i></i><span>${link230(u)}</span> ${Math.floor(u.data.charge)}%`;
 const title=`<span class="badge160" ${ink151('Map').replace('class="ink151"','')}>${logo151('Map')}</span>${mapName160()}<span class="status160 ${u.data.charge<15?'low361':''}">${status}</span>`;
 const extra=(o.show361?options361(o,u):'')+(!net361()?'<div class="offline361">Offline map · device transfer and live orders unavailable</div>':u.pc&&!phone361()?'<div class="offline361">Your phone is unavailable. You can still plan here.</div>':'');
 const area=mapGroup==='all'&&!mapPick&&!o.flow153?`<button class="area361" ${filtered361()&&!o.area361?'':'hidden'} ${action(()=>updateFilter361(o,'area'))}>${ic('search',14)}Search this area</button>`:'';
 body=body.replace('<div class="sheet160">','<div class="sheet160">'+extra).replace('</canvas>','</canvas>'+area);
 if(!u.pc)return panel(title,'',body,foot,style,'map');
 $('panel').className=style+' pc361';
 return `<div class="head"><div><h1>${title}</h1></div></div><div class="content">${body}</div><div class="foot">${foot}</div>`
}
function showArea361(c){const b=c?.parentElement?.querySelector('.area361');if(b)b.hidden=false}
// One-finger panning is still the original map handler. Pinch coordinates
// are measured from the same world transform, not from the panel bounds.
function bindExplore361(c,input){
 const o=current().arg,root=c.closest('.navigator160'),sheet=root.querySelector('.sheet160');
 if(o.show361){sheet.scrollTop=0;if(!pc361()&&innerWidth<=710)$('panel').scrollTop+=sheet.getBoundingClientRect().top-root.querySelector('.head').getBoundingClientRect().bottom}
 else if(o.resume361){sheet.scrollTop=o.resume361;delete o.resume361}
 if(input){input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();(root.querySelector('#matches311 button')||root.querySelector('#places button:not([hidden])'))?.click()}};input.onsearch=()=>type361(input.value)}
 const points=new Map(),down=c.onpointerdown,move=c.onpointermove,up=c.onpointerup;
 let pinch=null,redrawAt=0;
 const xy=e=>({x:e.clientX,z:e.clientY});
 const middle=()=>{const [a,b]=[...points.values()];return {x:(a.x+b.x)/2,z:(a.z+b.z)/2,d:Math.max(10,dist(a,b))}};
 const local=q=>{const b=c.getBoundingClientRect();return {x:(q.x-b.left)/b.width-.5,z:(q.z-b.top)/b.height-.5}};
 const refresh=()=>{if(!redrawAt)redrawAt=requestAnimationFrame(()=>{redrawAt=0;if(c.isConnected){mapDraw(c,true);showArea361(c)}})};
 c.onpointerdown=e=>{
  if(points.size>=2)return;
  points.set(e.pointerId,xy(e));if(points.size===1)return down(e);
  c.setPointerCapture(e.pointerId);mapDrag=null;
  const q=middle(),f=local(q),m=mapTransform;
  pinch={zoom:mapZoom,d:q.d,x:m.cx+f.x*m.w/m.s,z:m.cz+f.z*m.w/m.s}
 };
 c.onpointermove=e=>{
  if(!points.has(e.pointerId))return;points.set(e.pointerId,xy(e));if(!pinch)return move(e);if(points.size!==2)return;
  const q=middle(),f=local(q);mapZoom=cl(pinch.zoom*q.d/pinch.d,1,10);
  const span=(MAP_SPAN+76)/mapZoom;
  mapOff={x:pinch.x-MAP_CENTER-f.x*span,z:pinch.z-MAP_CENTER-f.z*span};refresh()
 };
 c.onpointerup=e=>{if(!points.delete(e.pointerId))return;if(!pinch)return up(e);if(!points.size)pinch=null};
 c.onpointercancel=c.onlostpointercapture=e=>{if(points.delete(e.pointerId)){mapDrag=null;if(!points.size)pinch=null}};
 c.onkeydown=e=>{
  const d=(MAP_SPAN+76)*.16/mapZoom;
  if(e.key==='+'||e.key==='=')mapZoom=cl(mapZoom*1.4,1,10);
  else if(e.key==='-')mapZoom=cl(mapZoom/1.4,1,10);
  else if(e.key==='Home')focusOn(outside(),3.2);
  else if(e.key==='Enter'){select361(waypoint312({x:mapTransform.cx,z:mapTransform.cz}));return}
  else if(e.key.startsWith('Arrow')){mapOff.x+=d*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));mapOff.z+=d*((e.key==='ArrowDown')-(e.key==='ArrowUp'))}else return;
  e.preventDefault();refresh()
 }
}
