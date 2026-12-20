const sheets228=['#ffea8b','#a6e5c0','#ffb9b6','#abd7fe','#dac5ff','#fff7e5'],tones228=['Butter','Mint','Guava','Sky','Lilac','Cream'];
const magnets228=['#b2473f','#156c5f','#ad5120','#2f5799','#674397','#bc6537'];
const surface228=f=>f&&!f.prop&&(f.k==='fridge'||f.k==='desk');
const paperTag228=f=>surface228(f)&&int(f.jot228)?{jot228:int(f.jot228,0,0,1e7)}:{};
const papers228=f=>f?.jot228?G.paper228?.cards.filter(c=>c.board===f.jot228)||[]:[];
const jot228=id=>G.paper228.cards.find(c=>c.id===id);
const board228=c=>c?.board&&G.room.fs.find(f=>f.jot228===c.board);
const item228=f=>f.k==='fridge'?'Fridge':'Desk';
const lines228=b=>b.split('\n').map(s=>s.trim()).filter(Boolean);
const stock228=g=>Object.keys(foodDefs).filter(k=>(g.pantry[k]||0)<2).map(k=>foodDefs[k]+' × '+(2-(g.pantry[k]||0))).join('\n');
function readPaper228(g,x,album){
 const boards=new Set(),ids=new Set(),used=new Set(),cards=[];
 let serial=int(x?.serial,0,0,1e7),prints=0;
 for(const f of [...g.room.fs,...g.room.stock]){
  if(!f.jot228)continue;
  if(boards.has(f.jot228))delete f.jot228;
  else{boards.add(f.jot228);serial=Math.max(serial,f.jot228)}
 }
 for(const row of arr(x?.cards).slice(0,60)){
  const id=int(row?.id,0,0,1e7);if(!id||ids.has(id))continue;
  const title=text(row.title,'',45),body=text(row.body,'',340);
  const src=row.photo||(Number.isInteger(row.print233)&&row.print233>=0&&row.print233<10?arr(album)[row.print233]?.photo:'');
  const photo=typeof src==='string'&&src.length<66000&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(src)&&prints<6?src:'';
  if(!title&&!body&&!photo)continue;
  if(photo)prints++;ids.add(id);serial=Math.max(serial,id);
  const slot=int(row.slot,0,0,5),where=int(row.board),key=where+':'+slot;
  const board=boards.has(where)&&!used.has(key)?where:0;if(board)used.add(key);
  cards.push({id,board,slot,title,body,photo,color:int(row.color,0,0,5),list:!!row.list&&!photo,checks:arr(row.checks).slice(0,24).map(Boolean),author:text(row.author,'Home',35),time:num(row.time,0,0,2400000)})
 }
 // Old saves get one real, editable shopping list instead of a painted slip.
 if(!x){const f=g.room.fs.find(f=>f.k==='fridge'),body=stock228(g);if(f&&body){
  f.jot228=++serial;cards.push({id:++serial,board:f.jot228,slot:1,title:'Shopping list',body,list:true,checks:[],photo:'',author:'Kitchen',time:(g.day-1)*24+g.h,color:0})
 }}
 return {serial,cards}
}
function jotSave228(){saveTimer=38;renderDelay=hudTimer=0;Sound.play('paper228')}
function surfaceName228(f){
 const list=G.room.fs.filter(v=>v.k===f.k);return item228(f)+(list.length>1?' '+(list.indexOf(f)+1):'')
}
function attach228(f,c,slot){
 if(!surface228(f)||!G.room.fs.includes(f))return false;
 const occupied=papers228(f).find(t=>t.slot===slot);
 if(occupied&&c.board!==occupied.board)return false;
 if(occupied)occupied.slot=c.slot;
 f.jot228||=++G.paper228.serial;c.board=f.jot228;c.slot=slot;
 // Build snapshots only own the furniture, never a second copy of the notes.
 buildUndo=[];buildRedo=[];return true
}
const atPaper228=f=>p.lot===homeId()&&G.room.fs.includes(f)&&dist(p,furnPos(f))<2.5&&!p.q.length&&!p.ride;
function visitBoard228(f,note=0,slot=0,source=null){
 if(p.lot!==homeId()||!G.room.fs.includes(f)||!surface228(f)||p.q.length)return toast('Visit the room when you’re free.');
 if(source&&(!atPaper228(source)||board228(jot228(note))!==source))return toast('Pick this up at the board first.');
 const label=source?'Carry to '+surfaceName228(f):note?'Post on '+item228(f).toLowerCase():'Check '+item228(f).toLowerCase()+' notes';
 livedStep('notes',label,(note?2:1)/60,0,f,{category:'solo',title:label,paper228:true,seconds:note?2.35:1.48,parts:note?['Take out paper','Position','Press in place']:['Take a look','Read notes'],motions:['reach','notes','reach']},()=>{
  if(!atPaper228(f))return;
  if(note){
   const c=jot228(note);
   if(!c||(source?board228(c)!==source:c.board)||!attach228(f,c,slot))return toast('That spot is taken.');
   jotSave228()
  }
  show('jots228',{f})
 })
}
function paperLink228(f){
 if(!surface228(f))return '';
 const count=papers228(f).length;
 return tile('file',item228(f)+' notes & photos',count?count+' of 6 spots in use':'Write a sticky note or pin a photo',()=>visitBoard228(f),tag('Jotpad'),!!p.q.length)+(f.k==='desk'?btn('Desk calendar · '+short227(G.day),()=>show('calendar'),'fill',false,'calendar'):'')
}
function linkNote228(id,event,day){
 const c=id&&jot228(id);
 if(c)return btn('Open note · '+esc(label228(c)),()=>show('jotView228',{id}),'small fill',false,'file');
 if(!event)return '';
 return btn('Copy to Jotpad',()=>editor228(null,0,{
  event:event.id,title:event.name.slice(0,45),color:1,
  body:[short227(day||event.day,true)+' · '+plannerClock227(event.minute/60)+(event.repeat?' · '+repeat227[event.repeat]:''),place232(event.place232)?.n,event.memo].filter(Boolean).join('\n').slice(0,340)
 }),'small fill',false,'file')
}
const label228=c=>c.title||lines228(c.body)[0]?.slice(0,45)||(c.photo?'Snapshot':'Sticky note');
const paperPlace228=c=>c.board?board228(c)?surfaceName228(board228(c)):'In storage':'Jotpad';
function card228(c,actionFn,small=false){
 const lines=lines228(c.body),total=lines.length,ticks=c.checks.slice(0,total).filter(Boolean).length;
 const info=c.list?ticks+'/'+total+' done':short227(forDay(c.time));
 const footer=small?'':`<span class="by228">${esc(paperPlace228(c))} · ${info}</span>`;
 const text=c.photo?`<img src="${c.photo}" alt="">`:c.list?lines.slice(0,3).map((line,i)=>`<span class="${c.checks[i]?'checked228':''}">${c.checks[i]?'✓':'□'} ${esc(line)}</span>`).join(''):`<span>${esc(c.title?c.body:lines.slice(1).join('\n'))}</span>`;
 return `<button aria-label="${esc(label228(c))}" ${action(actionFn)} class="paper228 ${c.photo?'print228':''} ${small?'small228':''}" data-find="${esc(foldText([c.title,c.body,c.author,paperPlace228(c)].join(' ')))}" style="--paper:${c.photo?'#fff7ed':sheets228[c.color]};--pin:${magnets228[c.color]};--tilt:${[1,-2,1.6,-1][c.id%4]}deg"><b>${esc(label228(c))}</b>${text}${footer}</button>`
}
function surfaceGrid228(f,on,move=0){
 const cards=papers228(f),desk=f.k==='desk';
 let html='';for(let i=0;i<6;i++){
  const c=cards.find(t=>t.slot===i);
  html+=c?card228(c,()=>on(c,i),true):`<button class="space228" aria-label="Empty spot ${i+1}" ${action(()=>on(null,i))}>${ic('plus',18)}</button>`
 }
 return `<section class="board228 ${desk?'wood228':'steel228'} ${move?'moving228':''}">${html}</section>`
}
function editor228(f,slot,init={}){
 if(G.paper228.cards.length>=60)return toast('Jotpad is full. Delete an old note first.');
 show('jotWrite228',{f,slot,...init})
}
function getSurfaces228(note=0){
 if(p.lot!==homeId())return tile('home','Go home to post notes',homeLot().n,()=>openMap(homeId()));
 const fs=G.room.fs.filter(surface228);
 return fs.length?`<div class="stack">${fs.map(f=>{const count=papers228(f).length;
  return tile(f.k==='desk'?'desktop':'food',surfaceName228(f),count+'/6 spots used',()=>note?show('pin228',{f,id:note}):visitBoard228(f),tag(note?'Post':'Visit'),!!p.q.length||note>0&&count>=6)
 }).join('')}</div>`:'<p>Place a fridge or a desk in Build & Buy first.</p>'
}
V.jots228=o=>{
 const f=o.f,all=G.paper228.cards,board=f&&atPaper228(f);
 if(board){
  const rows=papers228(f),open=[0,1,2,3,4,5].find(i=>!rows.some(c=>c.slot===i));
  const grid=surfaceGrid228(f,(c,i)=>c?show('jotView228',{id:c.id,f}):editor228(f,i));
  const stored=all.filter(c=>!c.board),kitchen=f.k==='fridge',pan=stock228(G);
  let extra=kitchen?`<h3>Pantry</h3>${tile('bag','Make a restock list',pan?lines228(pan).length+' ingredients below two portions':'Pantry stocked',()=>editor228(f,open,{title:'Shopping list',body:pan,list:true}), '',!pan||open==null)}`:tile('calendar','Desk calendar',long227(G.day),()=>show('calendar'));
  extra+=agendaSheet233(f,open);
  if(stored.length&&open!=null)extra+=`<h3>From Jotpad</h3><div class="stack">${stored.map(c=>tile(c.photo?'camera':'file',esc(label228(c)),short227(forDay(c.time)),()=>show('pin228',{f,id:c.id,here:true}))).join('')}</div>`;
  const help=rows.length?'Drag to rearrange. Tap a note to read it or move it to another surface.':'Tap an empty spot to write a note or pin a photo.';
  return panel(item228(f)+' notes',homeLot().n+' · '+rows.length+' / 6',grid+`<p class="board-help233">${help}</p><span id="moved233" role="status"></span>`+extra,btn('Done',back)+btn('New sticky',()=>editor228(f,open),'primary grow',open==null,'plus'),'narrow jot228','file')
 }
 const filters={all:'All',loose:'Loose',wall:'Posted',list:'Lists'},tab=o.tab||'all';
 const papers=all.filter(c=>tab==='all'||(tab==='loose'?!c.board:tab==='wall'?c.board:c.list)).sort((a,b)=>b.time-a.time);
 const mast=`<div class="jothead228"><i ${ink151('Jotpad')}>${logo151('Jotpad')}</i><div><strong>Household notes</strong><small>${all.length} saved · ${all.filter(c=>c.board).length} posted</small></div></div>`;
 const tools=tabs(filters,tab,v=>{o.tab=v;o.find='';redraw()})+directoryBar(o,'Search notes');
 const cards=papers.length?`<div class="sheets228">${papers.map(c=>card228(c,()=>show('jotView228',{id:c.id}))).join('')}</div>`:'<p>No notes here yet.</p>';
 const stations=`<h3>At home</h3>${getSurfaces228()}`;
 return panel('Jotpad',short227(G.day,true),mast+(o.surfaces?stations:'')+tools+cards+(!o.surfaces?stations:''),btn('Calendar',()=>show('calendar'),'',false,'calendar')+btn('New note',()=>editor228(null,0),'primary grow',all.length>=60,'plus'),'narrow jot228','file')
};
V.pin228=o=>{
 const c=jot228(o.id),f=o.f;
 if(!c||!G.room.fs.includes(f)||p.lot!==homeId())return V.jots228({});
 const move=c.board&&c.board===f.jot228;
 const select=(other,i)=>{
  if(other&&!move)return toast('Choose an empty spot.');
  if(o.here&&atPaper228(f)){
   if(!attach228(f,c,i))return;jotSave228();back();if(current()?.id==='jotView228')back();return
  }
  if(c.board&&!o.source)return;
  visitBoard228(f,c.id,i,o.source)
 };
 return panel(move?'Move note':'Choose a spot',surfaceName228(f)+' · '+esc(label228(c)),surfaceGrid228(f,select,true)+`<p>${move?'Choose an empty spot, or swap with another note.':o.here?'Choose an empty spot.':'Walk over and post this note · 2 min'}</p>`+(move?carry233(f,c):''),btn('Cancel',back,'fill'),'narrow jot228','pin')
};
V.jotWrite228=o=>{
 const c=o.id&&jot228(o.id),draft=o.draft??={title:c?.title||o.title||'',body:c?.body||o.body||'',color:c?.color??o.color??0,list:c?.list??!!o.list,photo:c?.photo||o.photo||''};
 const colors=sheets228.map((color,i)=>`<button type="button" aria-label="${tones228[i]}" aria-pressed="${draft.color===i}" style="background:${color}" ${action(()=>{draft.color=i;redraw(true)})}>${draft.color===i?ic('check',17):''}</button>`).join('');
 const album=net36().album,images=album.length?`<div class="roll228">${album.map(t=>`<button aria-label="Attach ${esc(t.caption)}" ${action(()=>{draft.photo=t.photo;draft.list=false;redraw(true)})}><img src="${t.photo}" alt=""></button>`).join('')}</div>`:'<p>Take a picture with Camera to add a print.</p>';
 const form=`<div class="write228" style="--paper:${sheets228[draft.color]}"><input id="jotTitle228" aria-label="Note title" placeholder="Title" maxlength="45" autocomplete="off" value="${esc(draft.title)}">${draft.photo?`<img src="${draft.photo}" alt="Attached print">`:''}<textarea id="jotBody228" aria-label="Note text" rows="${draft.photo?3:6}" maxlength="340" placeholder="${draft.list?'One item per line':'Write a note…'}">${esc(draft.body)}</textarea></div><div class="swatch228">${colors}</div>`;
 const actions=draft.photo?btn('Remove photo',()=>{draft.photo='';redraw(true)},'small'):`<div class="flex">${btn(draft.list?'Switch to text':'Make checklist',()=>{draft.list=!draft.list;redraw(true)},'small',false,'check')}${btn('Add photo',()=>{o.album=!o.album;redraw(true)},'small',false,'camera')}</div>${o.album?images:''}`;
 const save=()=>{
  const title=draft.title.trim(),body=draft.body.trim(),photo=draft.photo;
  if(!body&&!title&&!photo)return toast('Write something first.');
  if(draft.list&&(!body||lines228(body).length>24))return toast('Write 1–24 items, one per line.');
  if(!c&&G.paper228.cards.length>=60)return toast('Jotpad is full.');
  if(photo&&G.paper228.cards.filter(t=>t!==c&&t.photo).length>=6)return toast('Six prints saved. Remove a print first.');
  if(c?.board&&(!atPaper228(o.f)||o.f.jot228!==c.board))return toast('Visit the board to edit this note.');
  const checked=lines228(c?.body||'').filter((v,i)=>c.checks[i]);
  const checks=draft.list?lines228(body).map(line=>{const i=checked.indexOf(line);if(i<0)return false;checked.splice(i,1);return true}):[];
  const note=c||{id:++G.paper228.serial,board:0,slot:0};
  if(!c&&o.f&&(!atPaper228(o.f)||!attach228(o.f,note,o.slot)))return toast('Choose an empty spot.');
  Object.assign(note,{...draft,body,title,checks,time:now(),author:shortName(p)});
  if(!c)G.paper228.cards.unshift(note);
  const appointment=o.event&&G.diary227.events.find(e=>e.id===o.event);
  if(appointment&&!appointment.clip)appointment.clip=note.id;
  jotSave228();if(current()?.id==='jotWrite228')back();toast(note.board?'Posted · '+paperPlace228(note):'Saved to Jotpad','var(--green)')
 };
 return panel(c?'Edit note':o.f?'New sticky':'New note',o.f?item228(o.f):'Jotpad · Household',form+actions,btn('Cancel',back)+btn(o.f&&!c?'Post note':'Save note',save,'primary grow',false,'check'),'narrow jot228','file')
};
function bindWrite228(o){
 const title=$('jotTitle228'),body=$('jotBody228');
 const update=()=>{o.draft.title=title.value;o.draft.body=body.value};title.oninput=body.oninput=update
}
V.jotView228=o=>{
 const c=jot228(o.id);if(!c)return V.jots228({});
 const f=board228(c),physical=f&&f===o.f&&atPaper228(f),can=!c.board||physical;
 const items=lines228(c.body);
 const lines=c.list?items.map((line,i)=>`<button role="checkbox" aria-checked="${!!c.checks[i]}" ${action(()=>{c.checks[i]=!c.checks[i];jotSave228();redraw(true)})} ${!can?'disabled':''}><i>${c.checks[i]?ic('check',14):''}</i><span>${esc(line)}</span></button>`).join(''):`<div>${esc(c.body)}</div>`;
 const note=`<article class="sheet228" style="--pin:${magnets228[c.color]};--paper:${c.photo?'#fff9ed':sheets228[c.color]}">${c.title?`<strong>${esc(c.title)}</strong>`:''}${c.photo?`<img src="${c.photo}" alt="Pinned print">`:''}${lines}<small>${esc(c.author)} · ${short227(forDay(c.time))} · ${plannerClock227(c.time)}</small></article>`;
 const events=G.diary227.events.filter(t=>t.clip===c.id),event=events[0];
 let tools=event?events.map(t=>{
  const day=nextDate227(t),label=events.length===1?'View calendar event':short227(day)+' · '+esc(t.name);
  return btn(label,()=>show('entry227',{id:t.id,day}),'small',false,'calendar')
 }).join(''):btn('Remind me',()=>show('entry227',{clip:c.id,name:label228(c),memo:c.body.slice(0,240),day:G.day}),'small',false,'calendar');
 if(physical)tools+=btn('Move',()=>show('pin228',{id:c.id,f,here:true}),'small',false,'shuffle')+btn('Peel off',()=>{c.board=c.slot=0;jotSave228();back();toast('Kept in Jotpad')},'small',false,'back');
 if(c.list)tools+=btn('QuickCart',()=>launchDownload('Orders'),'small',false,'bag');
 const remove=()=>confirmBox('Delete this note?',event?'The calendar event stays in your schedule.':label228(c),()=>{G.paper228.cards=G.paper228.cards.filter(t=>t!==c);for(const e of G.diary227.events)if(e.clip===c.id)e.clip=0;jotSave228();back();back()},'Delete');
 const access=!c.board?`<h3>Post at home</h3>${getSurfaces228(c.id)}`:!f?storage233(c):!physical?p.lot===homeId()?tile('home','Visit '+surfaceName228(f),'Check, edit or move this paper note',()=>visitBoard228(f)):'<p>Visit home to edit this paper note.</p>':'';
 const posted=c.board?'Posted · '+(physical?'At the board':'Read-only copy'):'Household notes';
 return panel(paperPlace228(c),posted,(workspace83()?`<small class="posted232">${posted}</small>`:'')+note+`<div class="flex tools228">${tools}</div>`+access,btn('Back',back)+(can?btn('Delete',remove,'bad')+btn('Edit',()=>show('jotWrite228',{id:c.id,f:o.f}),'primary grow'):' '),'narrow jot228','file')
};
