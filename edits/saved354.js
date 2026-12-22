// City stops keep the trip book's original numeric/address identity. Dropped
// pins can be navigated to, but can never grant entry or tenancy at a lot.
const groups354=['Personal','Work','Errands','Property'];
const colors354=['#f9be55','#7cbbff','#c59cfb','#6ddcb8'];
const clean354=s=>typeof s==='string'?s.replace(/[<>\u0000-\u001f\u007f]/g,'').trim().slice(0,32):'';
const key354=l=>l.id||l.key354||'';
const bucket354=s=>groups354.includes(s)?s:groups354[0];
const special354=()=>['saved354','mine354','lease354'].includes(mapGroup);
const leaseSite354=l=>!ownership(l)&&!operation352(l)&&suitable352(l);
const managed354=()=>[...new Set([homeLot(),...owned353()])];
function mark354(q,name,group){
 const a=waypoint312(q);return {...a,n:clean354(name)||a.n,key354:'saved-'+Math.round(a.x*4)+'_'+Math.round(a.z*4),group354:bucket354(group),col:'#ffce73',symbol:'★',desc:'Saved pin'}
}
function readSaved354(v,saved){
 const labels354={},pins354=[];
 for(const id of saved){const d=v?.labels354?.[id];if(d&&typeof d==='object')labels354[id]={name:clean354(d.name),tag:bucket354(d.tag)}}
 for(const d of arr(v?.pins354).slice(0,32)){
  if(!Number.isFinite(d?.x)||!Number.isFinite(d?.z)||d.id||d.x<WORLD_MIN||d.x>OUTER_LIMIT||d.z<WORLD_MIN||d.z>OUTER_LIMIT)continue;
  const a=mark354(d,d.n,d.group354);if(!pins354.some(k=>dist(k,a)<2))pins354.push(a)
 }
 return {labels354,pins354}
}
function group354(l){
 if(l.key354)return bucket354(l.group354);
 const b=bookOfTrips(),d=b.labels354?.[l.id];
 if(d)return d.tag;
 if(!b.saved.includes(l.id))return '';
 return l.id===p.job?.id?'Work':l.parcel?'Property':'Personal'
}
function findStop354(k){return own(L,k)?L[k]:bookOfTrips().pins354?.find(v=>v.key354===k)}
function savedMatch354(l){
 const choice=current()?.arg?.bucket354;
 return !!(l.key354||bookOfTrips().saved.includes(l.id))&&(!choice||group354(l)===choice)
}
function savedLayer354(){return saved353().filter(savedMatch354)}
function star354(id){
 const book=bookOfTrips();
 if(book.saved.includes(id)){
  book.saved=book.saved.filter(v=>v!==id);if(book.labels354)delete book.labels354[id];
  if(current()?.id==='map'&&mapGroup==='saved354'&&mapPick?.id===id)mapPick=null
 }else{
  if(book.saved.length>=500){toast('Saved is full. Remove a stop first.');return false}
  book.saved.unshift(id)
 }
 saveTimer=39;return true
}
function reveal354(l){
 if(!mapAvailable160())return openMap();
 openMap();if(current()?.id!=='map')return;
 mapGroup='saved354';mapPick=l;focusOn(doorMark76(l),5);redraw(true);revealChoice()
}
function changeLabel354(l){
 const book=bookOfTrips(),known=!!l.id;
 if(known&&(!own(L,l.id)||!publicStop(l)))return;
 const prior=known?l:book.pins354?.find(q=>dist(q,l)<2);
 const active=known?book.saved.includes(l.id):!!prior;
 const subject=prior||l;
 show('label354',{l:subject,active,name:known?book.labels354?.[l.id]?.name||'':prior?.n||'',tag:group354(subject)||'Personal'})
}
function applyLabel354(o,remove=false){
 if(current()?.id!=='label354'||current().arg!==o)return;
 const b=bookOfTrips(),l=o.l,name=clean354($('alias354')?.value??o.name),tag=bucket354($('bucket354')?.value??o.tag);
 let point=null;
 if(l.id){
  if(!own(L,l.id)||!publicStop(l))return back();
  if(remove){if(b.saved.includes(l.id))star354(l.id)}else{
   if(!b.saved.includes(l.id)&&!star354(l.id))return;
   (b.labels354??={})[l.id]={name,tag}
  }
 }else{
  const pins=b.pins354??=[];const i=pins.findIndex(x=>dist(x,l)<2);
  if(remove){if(i>=0)pins.splice(i,1)}else{
   if(i<0&&pins.length>=32)return toast('Remove a custom pin first. You can keep 32.');
   point=mark354(l,name,tag);if(i>=0)pins.splice(i,1);pins.unshift(point)
  }
 }
 const prev=ui.at(-2);
 if(prev?.id==='map'){
  if(mapGroup==='saved354')prev.arg.bucket354='';
  prev.arg.search='';mapPick=remove?null:point||l;if(mapPick)focusOn(doorMark76(mapPick),Math.max(4,mapZoom))
 }
 if(G.pin&&(l.id?G.pin.id===l.id:!G.pin.id&&dist(G.pin,l)<2))G.pin.n=remove?l.id?l.n:'Waypoint':point?.n||name353(l);
 saveTimer=39;hudTimer=0;back()
}
V.label354=o=>{
 const l=o.l,orig=l.id?l.n:district(l.x,l.z),body=`<article class="block352 label354"><h3>${esc(orig)}</h3><p>${l.id?esc(address353(l)):'Dropped pin · '+usDistance44(Math.round(dist(outside(),l)))+' away'}</p><label>Label<input id="alias354" type="text" maxlength="32" autocomplete="off" placeholder="${esc(l.id?l.n:'Custom waypoint')}" value="${esc(o.name)}" ${change(t=>o.name=t)}></label><label>List<select id="bucket354" ${change(t=>o.tag=t)}>${groups354.map(k=>`<option ${k===o.tag?'selected':''}>${k}</option>`).join('')}</select></label><p>${l.id?'Label this address in Maps, Properties and Vylo. Leave the label blank to use its original name.':'Only this position is saved. It does not grant access to private buildings.'}</p>${btn352('Save location',()=>applyLabel354(o),'primary352',false,'check')}${o.active?btn352('Remove from Saved',()=>applyLabel354(o,true),'negative352',false,'close'):''}</article>`;
 return frame352(o,'prop353',o.active?'Edit location':'Save pin',body)
};
function labelLink354(l){return btn352('Edit saved location',()=>changeLabel354(l),'',false,'star')}
function quick354(l){
 if(operation352(l))return btn('Business desk',()=>show('office352',{id:l.id}),'small',false,'job');
 if(l.parcel||l.id===homeId())return btn(mapGroup==='lease354'?'Review lease':'Properties',()=>mapGroup==='lease354'?show('office352',{id:l.id}):open353(l),'small',false,'home');
 if(local350[l.id])return btn('Hiring desk',()=>show('hiring',{id:l.id}),'small',false,'job');
 return ''
}
function tint354(l){return mapGroup==='saved354'?colors354[groups354.indexOf(group354(l))]||colors354[0]:l.id===homeId()?'#ffba82':operation352(l)?'#69e6bb':saleColor(l)}
function symbol354(l){return mapGroup==='saved354'?'★':l.id===homeId()?'H':l.parcel?.type==='shop'||ownership(l)==='shop'?'B':'◆'}
function prefix354(l){
 if(mapGroup==='saved354')return group354(l)+' · ';
 if(mapGroup==='lease354')return money(estimate352(l).total)+' to start · ';
 return mapGroup==='mine354'?kind353(l)+' · ':''
}
function tools354(){
 const o=current().arg;
 if(mapGroup!=='saved354')return `<div class="office-layers bar354">${btn('My places',()=>switchMap('mine354'),'small '+(mapGroup==='mine354'?'selected':''))}${btn('Counter leases',()=>switchMap('lease354'),'small '+(mapGroup==='lease354'?'selected':''))}${btn('For sale',()=>switchMap('sale'),'small')}${btn('Open app',()=>open353(null,mapGroup==='lease354'?'trade':'mine'),'small',false,'home')}</div>`;
 const buttons=['',...groups354].map(k=>btn(k||'All',()=>{o.bucket354=k;o.search='';mapPick=null;redraw(true)},'small '+((o.bucket354||'')===k?'selected':''))).join('');
 return `<div class="office-layers bar354">${buttons}</div>`
}
function legend354(){
 const saved=mapGroup==='saved354',counter=mapGroup==='lease354',n=saved?savedLayer354().length:managed354().length;
 const title=saved?n?`${n} saved location${n===1?'':'s'}`:'No saved locations in this list':counter?'Counter leases':'My properties';
 const sub=saved?'Star a stop or tap the map to save a custom pin. Choose a saved place to rename it.':counter?'Startup costs include seven days, inventory and a till. Select a business to see its opening plan.':'Your current home, owned buildings and leased counter. Select a pin for the deed or business desk.';
 const action=saved?btn('Save here',()=>changeLabel354(waypoint312(outside())),'small',false,'pin'):counter?btn('Find agents',()=>switchMap('agents'),'small',false,'pin'):btn('My home',()=>{mapPick=homeLot();focusOn(mapPick,4);redraw(true)},'small',false,'home');
 return `<div class="note intro354"><b>${title}</b><p>${sub}</p><div class="actions">${action}${btn('Properties app',()=>open353(null,saved?'stars':counter?'trade':'mine'),'small',false,'key')}</div></div>`
}
