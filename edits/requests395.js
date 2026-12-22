// The household shares its physical service, not each member's private notes.
const pages395=['requests','new','review','ticket'];
const types395={
 power:['Power outage','bolt','Palm Current','Lights out, flickering or partial service'],
 water:['Water issue','water','Palm Current','Loss of service or low water pressure'],
 street:['Pothole','tool','Streets division','Pavement or curb damage'],
 lamp:['Streetlight out','sun','Public lighting','Dark, damaged or flickering streetlight'],
 dump:['Illegal dumping','box','Sanitation','Debris in a public space'],
 missed:['Missed collection','home','Sanitation','Check the last visit at your home']
};
const states395=['Received','Assigned','In progress','Complete','Withdrawn'];
const atHome395=d=>d.kind==='missed';
const mine395=()=>ledger395().items.filter(r=>r.owner===p.id);
const find395=id=>mine395().find(r=>r.id===id);
const ledger395=()=>G.cases395??=read395(G);
const id395=r=>'SR-'+String(r.id).padStart(5,'0');
const title395=r=>types395[r.kind][0];
const state395=r=>states395[r.stage];
const desc395=r=>types395[r.kind][2];
const place395=l=>[l.id&&location311(L[l.id]),district(l.x,l.z)].filter(Boolean).join(' · ');
const pin395=q=>q&&Number.isFinite(q.x)&&Number.isFinite(q.z)&&Math.min(q.x,q.z)>=WORLD_MIN&&Math.max(q.x,q.z)<=sandLine;
const fields395=['grid','meter','check','pickup','site'];
function read395(g,x){
 const t=(g.day-1)*24+g.h,items=[];let seq=int(x?.seq,0,0,9999999);
 for(const u of arr(x?.items).slice(0,48)){
  if(!u||!g.house.includes(u.owner)||!own(types395,u.kind)||!fields395.includes(u.source)||!pin395(u.loc)||!(u.id>0&&Number.isInteger(u.id)&&u.id<1e7)||items.some(r=>r.id===u.id)||!Number.isFinite(u.at)||u.at>t||u.at<0)continue;
  const l=own(L,u.loc.id)&&L[u.loc.id],loc=l?point394(l):{x:u.loc.x,z:u.loc.z,id:'',n:text(u.loc.n,'Map pin',72)};
  const at=u.at,stage=int(u.stage,0,0,4),end=num(u.end,at,at,t+24*14),work=num(u.work,at,at,end),assign=num(u.assign,at,at,work);
  const extra=arr(u.extra).filter(v=>v&&v.at>=at&&v.at<=t&&text(v.note)).slice(0,3).map(v=>({at:num(v.at),note:text(v.note,'',190)}));
  items.push({id:u.id,kind:u.kind,owner:u.owner,loc,source:u.source,station:own(L,u.station)&&L[u.station].grid164?u.station:'',start:num(u.start,0,0,t),note:text(u.note,'',350),photo:text(u.photo,'',128),copy:jpeg395(u.copy),at,stage,end,assign,work,extra,notify:u.notify!==false,via:text(u.via,'City Hall',32),out:text(u.out,'',240),finished:num(u.finished,0,0,t)});
  seq=Math.max(u.id,seq)
 }
 return {seq,items,next:items.some(r=>r.stage<3)?0:1e10}
}
const jpeg395=v=>typeof v==='string'&&v.length<16000&&/^data:image\/jpeg;base64,[\w+/]+=*$/.test(v)?v:'';
function copy395(c,d){
 if(!d.photo||c.kiosk)return '';
 const p=roll378(handUnit(c.pc)).find(v=>v.caption===d.photo);if(!p)return '';
 const im=$('photo395');if(!im?.naturalWidth||im.getAttribute('src')!==p.photo)return '';
 const cv=document.createElement('canvas');cv.width=132;cv.height=Math.round(132*im.naturalHeight/im.naturalWidth);
 cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);return jpeg395(cv.toDataURL('image/jpeg',.64))
}
const pics395=c=>c.kiosk?[]:roll378(handUnit(c.pc));
const canStop395=r=>r.stage===0&&r.source==='site'&&now()<r.assign;
function nextWork395(t,length){
 // Schedule one team per department and respect the local shift calendar.
 for(let n=0;n<14;n++){
  const d=forDay(t)+n,start=(d-1)*24+7,slot=Math.max(t,start);
  if(!office297(d)&&mod(d-1,7)<5&&slot+length<=start+10)return slot
 }
 return t+24
}
function time395(r){
 const t=r.at,kind=r.kind;
 if(mains394(kind)){
  const v=info394(r.loc,kind);r.station=v.y.id;
  if(v.e||v.work){
   const e=v.e||v.plan;
   Object.assign(r,{source:v.e?'grid':'meter',start:e.start,assign:t,work:Math.max(t,v.e?e.arrive:e.dispatch164+.17),end:e.end});return
  }
  Object.assign(r,{source:'check',assign:t+.05,work:t+.12,end:t+.35});return
 }
 if(atHome395(r)){
  const w=trash373(),recent=w.log.find(a=>!a.extra&&a.time>now()-24);
  Object.assign(r,{source:'pickup',start:recent?.time||0,assign:t+.05,work:t+.17,end:t+.5});return
 }
 const miles=dist(L.publicWorks,r.loc)/1550,duration=kind==='dump'?.72:kind==='street'?2.25:1.25;
 const lane=ledger395().items.filter(o=>o.stage<3&&o.source==='site'&&desc395(r)===desc395(o));
 const assign=nextWork395(t+.25,.1),work=nextWork395(Math.max(assign+.37+miles+(G.weather==='Rain'?.5:0),...lane.map(a=>a.end+.16)),duration);
 Object.assign(r,{source:'site',assign,work,end:work+duration})
}
function outcome395(r){
 if(r.source==='meter')return r.loc.id!==homeId()?'The service address changed. Check the meter at your new home.':'The meter work is complete. Check service again if the problem continues.';
 if(r.source==='grid')return 'Station service restored. If your building is still affected, request a meter check.';
 if(r.source==='check')return 'No district interruption found at this address. Check your building services or contact Palm Current for a home visit.';
 if(r.source==='pickup'){
  if(r.loc.id!==homeId())return 'The household has moved. Check the service calendar at the new address.';
  const w=trash373(),last=w.log.find(v=>!v.extra&&v.time===r.start);
  if(!last)return 'No collection scheduled in the past day. Check your next date and put carts out before 6 AM.';
  if(last.miss)return 'The route log shows no carts at the curb. Set them out for the next route or book an extra pickup.';
  return 'The route recorded '+load373(last)+' bags collected. For items left behind, check the cart limits with Sanitation.'
 }
 return r.kind==='dump'?'The sanitation team cleared debris from the reported site.':r.kind==='lamp'?'Public lighting inspected the fixture and completed its service check.':'The streets crew inspected and patched the reported section.'
}
function update395(r){
 if(r.stage>=3)return;
 const t=now();
 if(r.source==='grid'){
  const e=ticket372(L[r.station]?.grid164);
  if(e&&e.start===r.start){r.work=Math.max(r.at,e.arrive);r.end=e.end}else r.end=Math.min(t,r.end)
 }else if(r.source==='meter'){
  const g=G.grid114;if(homeId()!==r.loc.id||g.start!==r.start||!g.mode)r.end=Math.min(t,r.end);else r.end=g.end
 }else if(r.source==='check'){
  const v=info394(r.loc,r.kind);if(v.e||v.work)time395(r)
 }
 const k=t>=r.end?3:t>=r.work?2:t>=r.assign?1:0;
 if(k!==r.stage){
  r.stage=k;saveTimer=39;hudTimer=0;
  if(k===3){r.finished=r.end;r.out=outcome395(r)}
  if(r.notify&&k>=2&&r.owner===p.id)msg(desc395(r),id395(r)+' · '+title395(r)+' · '+state395(r)+'. '+(k===3?r.out:'Expected by '+when393(r.end)+'.'))
 }
}
function clock395(){
 const b=ledger395();b.next=1e10;
 for(const r of b.items)if(r.stage<3){update395(r);if(r.stage<3)b.next=Math.min(b.next,[r.assign,r.work,r.end][r.stage])}
}
function duplicate395(d){
 const q=d.loc,v=mains394(d.kind)&&info394(q,d.kind);
 return mine395().find(r=>r.kind===d.kind&&r.stage<3&&(dist(q,r.loc)<11||v.e&&r.source==='grid'&&r.start===v.e.start&&r.station===v.y.id))
}
function save395(d,via,copy=''){
 const b=ledger395(),same=duplicate395(d);if(same)return same;
 if(b.items.length>=48){const i=b.items.findLastIndex(t=>t.stage>=3);if(i===-1)return null;b.items.splice(i,1)}
 const r={id:++b.seq,owner:p.id,kind:d.kind,at:now(),loc:point394(d.loc),extra:[],stage:0,note:text(d.note,'',350),photo:copy?text(d.photo,'',128):'',notify:d.notify!==false,copy,via};
 time395(r);b.items.unshift(r);clock395();saveTimer=39;hudTimer=0;
 return r
}
function receipt395(y,e){
 if(!y||mine395().filter(r=>r.stage<3).length>=8)return;
 const loc=e===G.grid114||yardsOf372(homeLot()).includes(y)?homeLot():y;
 save395({loc,kind:y.water?'water':'power'},'Palm Current')
}
const pins395=()=>mine395().filter(r=>r.stage!==4).slice(0,15).reverse().map(r=>({record:r,l:r.loc,name:title395(r),on:r.stage>=3,symbol:'✓'}));
function placeOnMap395(c,r){locate394(c,r.loc,mains394(r.kind)?r.kind:'requests')}
function readTicket395(c,r,fresh=false){go393(c,'ticket',{ref:r.id,adding:false,stop:false,fresh,reply:''})}
function start395(c,k,loc){
 const l=k==='missed'?point394(homeLot()):point394(loc||c.s.loc||(mains394(k)?homeLot():here394()));
 const d={kind:k,loc:l,note:'',notify:true};
 go393(c,'new',{draft:d,picker:false,issue:''})
}
function submit395(c,d){
 if(!online393(c)||d!==c.s.draft||!pin395(d.loc)||!own(types395,d.kind)||c.page!=='review')return redraw();
 const same=duplicate395(d);if(same)return readTicket395(c,same);
 if(mine395().filter(r=>r.stage<3).length>=8)return toast('Eight open requests. Check existing requests first.');
 const copy=copy395(c,d);if(d.photo&&!copy)return go393(c,'new',{issue:'Photo unavailable. Remove or replace the attachment.'});
 if(atHome395(d)&&d.loc.id!==homeId())return go393(c,'requests',{draft:null});
 if(!mains394(d.kind)&&!atHome395(d)&&text(d.note).length<8)return go393(c,'new',{issue:'Describe the issue in at least 8 characters.'});
 if(mains394(d.kind)){
  const {e,y,work}=info394(d.loc,d.kind);
  if(e&&!e.filed)report372(y,e,c);
  if(work&&!G.grid114.reported)reportHome372(c)
 }
 const via=c.t?'city.state':c.kiosk?'Service terminal':c.pc?'City Hall desktop':'City Hall mobile';
 const r=save395(d,via,copy);if(!r)return toast('All desks are busy. Try again after a case closes.');
 msg('Palmera 311',id395(r)+' · '+title395(r)+' received by '+desc395(r)+'. Follow in City Hall → Requests.');
 delete c.s.draft;readTicket395(c,r,true)
}
const up395=c=>c.page==='review'||c.page==='map'&&c.s.select395?'new':c.page==='visit'?'offices':pages395.includes(c.page)&&c.page!=='requests'?'requests':'home';
const quick395=c=>`<div class="actions395">${textBtn393('Report a problem',()=>go393(c,'requests',{historyOnly:false}),'plus','fill393')}${textBtn393('My requests',()=>go393(c,'requests',{historyOnly:true}),'list393')}</div>`;
const shortcut395=c=>row393('list393','My requests','Service history and messages',()=>go393(c,'requests',{historyOnly:true}),mine395().filter(r=>r.stage<3).length+' open');
function inspection395(c,q,k){
 if(k==='requests')return (mine395().filter(t=>dist(t.loc,q)<130).slice(0,4).map(t=>linkTicket395(c,t)).join('')||`<div class="pad393">${para393('No requests nearby.')}</div>`)+row393('plus','Report here','Streets or sanitation',()=>go393(c,'requests',{historyOnly:false}));
 if(!mains394(k))return officeLayer394(c,q);
 const r=duplicate395({kind:k,loc:q}),v=info394(q,k);
 return tool394(c,q,k)+(r?linkTicket395(c,r):row393('plus',k==='power'?'Report power outage':'Report water issue',v.until?'Confirm your address & track repairs':'Request a service check at this location',()=>start395(c,k,q)))
}
const linkTicket395=(c,r)=>row393(types395[r.kind][1],title395(r),id395(r)+' · '+when393(r.at),()=>readTicket395(c,r),state395(r),r.stage>=3?'muted393':'');
function requests395(c){
 const s=c.s,rows=mine395(),open=rows.filter(r=>r.stage<3),past=rows.filter(r=>r.stage>=3);
 const button=(label,flag)=>`<button aria-pressed="${!!s.historyOnly===flag}" ${action(()=>go393(c,'requests',{historyOnly:flag}))}>${label}</button>`;
 const top=`<h2>Palmera 311</h2><div class="layers394 choices393">${button('New request',false)+button('My requests · '+rows.length,true)}</div>`;
 if(s.historyOnly)return top+(!rows.length?`<div class="empty395">${ic('list393',37)}<strong>No requests yet</strong>${para393('Your service numbers, team updates and replies will appear here.')}${textBtn393('Report a problem',()=>go393(c,'requests',{historyOnly:false}),'plus')}</div>`:'')+(open.length?box393('Open · '+open.length,open.map(r=>linkTicket395(c,r)).join('')):'')+(past.length?box393('History',past.map(r=>linkTicket395(c,r)).join('')):'');
 const entries=keys=>keys.map(k=>{const [name,icon,,sub]=types395[k];return row393(icon,name,sub,()=>start395(c,k))}).join('');
 return top+(s.draft?box393('',row393('file','Continue draft',title395(s.draft),()=>go393(c,'new',{picker:false}))):'')+`<div class="spread393"><div>${box393('Utilities',entries(['power','water']))}${box393('Traffic',row393('car','Blocked lane','Report a vehicle to the tow desk',()=>show('desk163')))}</div><div>${box393('Streets & sanitation',entries(['street','lamp','dump','missed']))}</div></div>`
}
function photo395(c,d,edit){
 const list=pics395(c),item=d.photo&&list.find(t=>t.caption===d.photo);
 if(c.kiosk&&!item)return '';
 const toggle=()=>{c.s.picker=!c.s.picker;redraw()};
 const remove=()=>{delete d.photo;c.s.issue='';redraw()};
 const pick=v=>{d.photo=v.caption;c.s.picker=false;c.s.issue='';redraw()};
 if(edit&&c.s.picker)return box393('Choose a photo',`<div class="pad393"><div class="photos395">${list.map(v=>`<button aria-label="Attach ${esc(v.caption)}" ${action(()=>pick(v))}><img src="${v.photo}" alt=""></button>`).join('')}</div>${textBtn393('Cancel',toggle,'','plain393')}</div>`);
 if(d.photo)return `<div class="attach395">${item?`<img id="photo395" src="${item.photo}" alt="Attached photo">`:''}<span>${esc(d.photo)}</span>${edit?textBtn393('Remove',remove,'','plain393'):''}</div>`;
 return edit&&list.length?textBtn393('Attach photo',toggle,'camera','plain393'):''
}
function note395(val,label,fn,limit=350){
 return `<label class="note395"><span>${esc(label)}<small id="length395">${(val||'').length}/${limit}</small></span><textarea aria-label="${esc(label)}" placeholder="Include landmarks or details that could help." rows="4" maxlength="${limit}" ${change(v=>{fn(v);$('length395').textContent=v.length+'/'+limit})}>${esc(val||'')}</textarea></label>`
}
const infoNote395=v=>`<div class="hint395">${ic('clock',16)}<span>${esc(v)}</span></div>`;
const pinCard395=q=>`<div class="pin394">${ic('pin',18)}<div><strong>${esc(q.n)}</strong><small>${esc(place395(q))}</small></div></div>`;
function description395(d){
 if(mains394(d.kind)){
  const v=info394(d.loc,d.kind);
  return v.until?v.where+' · '+v.label+'. Estimated return '+when393(v.until)+'. Your request will follow the current repair.':v.where+' has no district outage. Palm Current will check this location without interrupting service.'
 }
 if(atHome395(d))return 'Sanitation will review the last day’s route log. This does not order a paid visit.';
 return 'Public Works schedules crews on weekdays, 7 AM to 5 PM. Location, rain and other jobs can affect timing.'
}
function compose395(c,d){
 const s=c.s,k=d.kind,q=d.loc,review=c.page==='review',r=duplicate395(d);
 const frame=textBtn393('Requests',()=>go393(c,'requests',{historyOnly:false}),'back','plain393')+`<h2>${esc(title395(d))}</h2>`+para393(desc395(d)+' · '+(review?'Review before sending':'New request'));
 const changePin=()=>go393(c,'map',{loc:q,layer:mains394(k)?k:'requests',zoom:3.2,cx:q.x,cz:q.z,select395:true});
 const pin=box393('Location',review||atHome395(d)?pinCard395(q):row393('pin',q.n,place395(q),changePin,'Change'));
 if(r)return frame+pin+box393('Already reported',linkTicket395(c,r))+para393('Follow this request or add a note instead of making a duplicate.')+textBtn393('Discard draft',()=>go393(c,'requests',{draft:null}));
 if(review)return frame+pin+infoNote395(description395(d))+box393('Your details',`<div class="pad393"><strong>${esc(p.f.name)}</strong>${d.note?`<p class="words395">${esc(d.note)}</p>`:''}${photo395(c,d,false)}${para393((d.notify?'Updates via Messages.':'Check status in My requests.')+(d.photo?' A copy of this image will be shared with the desk.':''))}</div>`)+`<div class="actions395">${textBtn393('Submit request',()=>submit395(c,d),'check','fill393')}${textBtn393('Edit',()=>go393(c,'new'))}</div>`;
 const next=()=>{
  const message=!mains394(k)&&!atHome395(d)&&text(d.note).length<8?'Describe the issue in at least 8 characters.':!pin395(q)?'Select a location inside Palmera.':'';
  go393(c,message?'new':'review',{issue:message,picker:false})
 };
 const home=()=>{d.loc=point394(homeLot());redraw()},here=()=>{d.loc=here394();redraw()};
 return frame+pin+(atHome395(d)?'':`<div class="by393">${textBtn393('My home',home,'home','plain393')+textBtn393('My location',here,'pin','plain393')}</div>`)+infoNote395(description395(d))+note395(d.note,'Description'+(mains394(k)||atHome395(d)?' (optional)':''),v=>d.note=v)+photo395(c,d,true)+`<button class="notice395" role="switch" aria-checked="${d.notify}" ${action(()=>{d.notify=!d.notify;redraw()})}>Send updates to Messages<i></i></button>`+(s.issue?`<p role="alert" class="error395">${esc(s.issue)}</p>`:'')+`<div class="actions395">${textBtn393('Review request',next,'right','fill393')}${textBtn393('Discard',()=>go393(c,'requests',{draft:null,historyOnly:false,select395:false}))}</div>`
}
function noteCase395(c,r){
 const s=c.s;
 if(!s.adding)return r.extra.length<3&&r.stage<3?textBtn393('Add a note',()=>go393(c,'ticket',{adding:true,stop:false,reply:''}),'plus'):'';
 const send=()=>{if(!online393(c)||find395(r.id)!==r||r.stage>=3||r.extra.length>2)return redraw();const note=text(s.reply,'',190);if(!note)return toast('Enter a note first.');r.extra.push({at:now(),note});saveTimer=39;readTicket395(c,r)};
 return `<div class="more395">${note395(s.reply,'Additional information',v=>s.reply=v,190)}<div class="buttons393">${textBtn393('Send note',send,'check')}${textBtn393('Cancel',()=>readTicket395(c,r),'','plain393')}</div></div>`
}
function ticket395(c,r){
 const s=c.s,live=r.stage<3;
 const stop=()=>{if(!online393(c)||find395(r.id)!==r||!canStop395(r))return redraw();r.stage=4;r.finished=now();r.out='Withdrawn before a crew was assigned.';saveTimer=39;readTicket395(c,r)};
 const actions=canStop395(r)&&!s.adding?(s.stop?textBtn393('Confirm withdrawal',stop,'','danger393')+textBtn393('Keep request',()=>readTicket395(c,r)):textBtn393('Withdraw',()=>go393(c,'ticket',{stop:true}),'','plain393')):'';
 const steps=[['Received',r.at],['Assigned',r.assign],[mains394(r.kind)&&r.source!=='check'?'Crew on site':'In progress',r.work],['Complete',r.end]];
 return textBtn393('My requests',()=>go393(c,'requests',{historyOnly:true}),'back','plain393')+`<h2>${esc(title395(r))}</h2><div class="by393"><strong class="id395">${id395(r)}</strong><b>${esc(state395(r))}</b></div>`+(s.fresh?`<div role="status" class="hint395">${ic('check',18)}<span>Received by ${esc(desc395(r))}</span></div>`:'')+`<div class="spread393"><div>${box393(desc395(r),row393('pin',r.loc.n,place395(r.loc),()=>placeOnMap395(c,r),'Map')+`<div class="pad393"><div class="steps395">${(r.stage===4?[steps[0],['Withdrawn',r.finished]]:steps).map(([title,t],i)=>`<div class="${i<=r.stage?'past395':''}"><strong>${title}</strong><small>${i<=r.stage?when393(t):'Est. '+when393(t)}</small></div>`).join('')}</div>${r.out?para393(r.out):''}</div>`)}${live?textBtn393(r.notify?'Mute updates':'Send updates',()=>{r.notify=!r.notify;saveTimer=39;redraw()},'chat','plain393'):''}</div><div>${box393('Details',`<div class="pad393">${para393(r.via+' · '+p.f.name)}${r.note?`<div class="words395">${esc(r.note)}</div>`:''}${r.copy?`<div class="attach395"><img src="${r.copy}" alt="Submitted photo"><span>${esc(r.photo)}</span></div>`:''}${r.extra.map(t=>`<div class="words395"><small>${when393(t.at)}</small>${esc(t.note)}</div>`).join('')}<div class="buttons393">${noteCase395(c,r)+actions}</div></div>`)}</div></div>`
}
function queue395(c){
 const s=c.s;
 if(c.page==='ticket'&&find395(s.ref))return ticket395(c,find395(s.ref));
 if(['new','review'].includes(c.page)&&s.draft)return compose395(c,s.draft);
 return requests395(c)
}
function select395(c){
 const s=c.s;
 if(!s.select395||!s.draft)return '';
 const use=()=>{if(!pin395(s.loc))return toast('Select a point inside the city.');s.draft.loc=point394(s.loc);go393(c,'new',{select395:false,issue:''})};
 return `<div class="actions395">${textBtn393('Use selected location',use,'check','fill393')}${textBtn393('Cancel',()=>go393(c,'new',{select395:false}))}</div>`
}