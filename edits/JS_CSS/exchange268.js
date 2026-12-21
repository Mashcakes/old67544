// Transport data has no board, source IDs, due dates or executable links.
// Normalise even if the source is a loose identity from another profile.
function paperCopy268(c){
 if(!c||typeof c!=='object')return null;
 const title=text(c.title,'',45),body=text(c.body,'',340),photo=c.photo||'';
 if(!title&&!body&&!photo||photo&&(typeof photo!=='string'||photo.length>=66000||!/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/=]+$/.test(photo)))return null;
 const list=!!c.list&&!photo&&lines228(body).length>0&&lines228(body).length<=24;
 return {format:'jotpad-sheet',title,body,photo,list,checks:list?lines228(body).map((v,i)=>!!c.checks?.[i]):[],color:int(c.color,0,0,5),author:text(c.author,'Jotpad',35)}
}
const match268=(a,b)=>a.title===b.title&&a.body===b.body&&a.photo===b.photo&&a.list===b.list&&(!a.list||lines228(b.body).every((_,i)=>!!a.checks[i]===!!b.checks[i]));
function readClips268(a){
 return arr(a?.clips268).slice(0,12).flatMap(r=>{
  if(!r||r.photo)return [];const c=paperCopy268(r);
  return c?[{...c,source:text(r.source,'Notes',32),at:num(r.at,0,0,2400000)}]:[]
 })
}
function exchangeLinks268(all){
 return `<div class="ports268">${btn('Import',()=>show('exchange268',{pc:!!workspace83()}),'small',false,'download')}${btn('Share',()=>show('exchange268',{pick:true,pc:!!workspace83()}),'small',!all.length,'upload')}</div>`
}
function links268(c,pc){
 const seen=new Set(),out=[];
 for(const word of c.body.split(/\s+/)){
  const s=word.replace(/^[<(\[]+|[\]).,;:!>]+$/g,'');if(!s.includes('.'))continue;
  const t=resolve266(s);if(!t)continue;
  const k=token266(t);if(seen.has(k))continue;seen.add(k);
  out.push(btn(address266(t.site,t.section),()=>pc&&workspace83()?openApp83(workspace83().arg,'net',{site:k}):visitNet43(k,pc),'small',false,'search'));
  if(out.length>=4)break
 }return out.join('')
}
function paperTools268(c){
 const pc=!!workspace83();
 return links268(c,pc)+btn('Share',()=>show('exchange268',{pick:true,one:c.id,pc}),'small',false,'upload')+(pc?pinLink268(c):'')
}
function cloudNotes268(u,a,shared){
 const rows=a.clips268||[],heading=osTitle43(osOf43(u));
 const tools=btn('Open Jotpad',()=>show('jots228',{pc:u.pc}),'small',false,'file')+btn('Upload from Jotpad',()=>show('exchange268',{pick:true,pc:u.pc}),'small',!shared||!G.paper228.cards.length,'upload');
 const items=!shared?'<p>Pair a phone and enable sync in Overview to see account copies.</p>':rows.length?rows.map(c=>tile(c.list?'check':'file',esc(label228(c)),esc(c.source)+' · '+short227(forDay(c.at)),()=>show('sheet268',{from:c,pc:u.pc,os:osOf43(u)}))).join(''):'<p>Upload a note or checklist here to keep a separate copy on paired devices.</p>';
 return `<section class="cloud268"><div class="between"><h3>${heading} · Shared copies</h3>${tag(rows.length+' / 12')}</div><div class="stack">${items}</div><div class="actions">${tools}</div></section>`
}
V.sheet268=o=>{
 const c=o.from,a=web43()[o.os];if(!a.clips268?.includes(c))return panel('Notes','',`<p>This copy has been removed.</p>`,btn('Back',back),'narrow');
 const body=c.list?lines228(c.body).map((v,i)=>(c.checks[i]?'☑ ':'☐ ')+v).join('\n'):c.body;
 const note=`<article class="sheet228" style="--paper:${sheets228[c.color]};--pin:${magnets228[c.color]}"><strong>${esc(c.title)}</strong><div>${esc(body)}</div><small>${esc(c.author)} · ${esc(c.source)}</small></article>`;
 const drop=()=>confirmBox('Delete this upload?','This removes the copy on all paired devices. Jotpad and posted notes will not change.',()=>{a.clips268=a.clips268.filter(t=>t!==c);saveTimer=38;back();back()},'Delete');
 return panel(osTitle43(o.os),'Uploaded · '+short227(forDay(c.at),true),note+links268(c,o.pc),btn('Back',back)+btn('Delete',drop,'bad')+btn('Copy to Jotpad',()=>editor228(null,0,{title:c.title,body:c.body,checks:c.checks,list:c.list,color:c.color}),'primary grow',false,'file'),'narrow jot228','cloud')
};
function share268(o,u){
 const all=G.paper228.cards,os=osOf43(u),a=web43()[os],clips=a.clips268??=[],title=osTitle43(os),one=o.one&&jot228(o.one);
 const selected=o.ids268??=new Set();if(one)selected.add(one.id);
 const noteList=one?[one]:all.filter(t=>selected.has(t.id)),parts=noteList.map(c=>({role:'paper',data:paperCopy268(c)}));
 const go=parts.length>0&&parts.length<=limit260&&parts.every(t=>t.data),device=u.data.apps.includes('Satchel');
 const packName=parts.length===1?'Jotpad-'+safeName260(label228(noteList[0])):'Jotpad-Day-'+G.day;
 const save=()=>{try{download260(packed260(parts,'parts',packName))}catch(e){toast(e.message)}};
 const open=()=>openPalm261(u.pc,'local',device?{form261:'create',name261:packName,items:parts,omit:new Set()}:{});
 const unique=parts.filter(({data:c},i)=>c&&!clips.some(r=>match268(r,c))&&!parts.slice(0,i).some(t=>t.data&&match268(t.data,c)));
 const paired=Object.keys(G.modern.phones).some(id=>deviceSpec(handsetModels[id]).os===os);
 const problem=!a.sync?'Enable sync in '+title+' to upload.':!paired?'Pair a '+(os==='fruit'?'FruitOS':'DroidOS')+' phone to upload notes.':!u.pc&&!wifi170(u)&&u.data.save?'Connect to Wi-Fi or turn off battery saver.':!u.pc&&u.data.charge<2?'Charge the phone to upload.':u.pc&&!workingDesk()&&!plugAtHome()&&!techAt()?'Connect at a desk, at home or at a tech store.':parts.some(t=>t.data?.photo)?'Use Satchel for photos. Account notes are text only.':!unique.length&&go?'These copies are already in '+title+'.':unique.length+clips.length>12?'There are only '+(12-clips.length)+' free spaces.':'';
 const upload=()=>{
  if(!go||problem||handUnit(u.pc).data!==u.data||a.clips268!==clips||unique.length+clips.length>12)return redraw(true);
  a.clips268.unshift(...unique.map(t=>({...t.data,source:u.model.n,at:now()})));
  if(!u.pc)useCharge(u,.04*unique.length);jotSave228();replace('myCloud',{tab:'notes',pc:u.pc});toast('Uploaded '+unique.length+' to '+title,'var(--green)')
 };
 const row=c=>`<label class="pick260"><input type="checkbox" aria-label="${esc(label228(c))}" ${selected.has(c.id)?'checked':''} ${change(v=>{if(v)selected.add(c.id);else selected.delete(c.id);redraw(true)})}><span><b>${esc(label228(c))}</b><small>${esc(paperPlace228(c))} · ${c.photo?'Print':c.list?'Checklist':'Note'}</small></span></label>`;
 const preview=one?`<div class="strip268" style="--paper:${sheets228[one.color]}">${one.photo?`<img src="${one.photo}" alt="">`:ic(one.list?'check':'file',23)}<div><b>${esc(label228(one))}</b><small>${esc(paperPlace228(one))}</small></div></div>`:`<div class="between"><b>${noteList.length} selected</b>${btn(selected.size?'Clear selection':'Select all',()=>{o.ids268=new Set(selected.size?[]:all.slice(0,48).map(c=>c.id));redraw(true)},'small')}</div><div class="choices260 list268">${all.map(row).join('')}</div>`;
 const line=parts.length>limit260?'Choose up to 48 notes.':'Only the selected notes are copied. No calendar events, board locations or other game data.';
 const choices=tile('cloud','Upload to '+title,problem||'Account notes · '+clips.length+' / 12 used',upload,'',!go||!!problem)+tile('folder',device?'Pack in Satchel':'Get Satchel',device?'Save to '+u.model.n+' · .bag':storeTitle230(u),open,'',device&&!go)+tile('download','Download .bag','Take a copy outside Palmera',save,'',!go);
 return panel('Share notes',u.model.n,preview+`<p>${line}</p><div class="stack">${choices}</div>`,btn('Back',back,'fill'),'narrow jot228','upload')
}
// Bound text, total file count, image dimensions and output JPEG length.
// Parsing never treats Markdown, HTML, a link or a file name as markup.
function textPages268(body,name){
 body=body.replace(/\r\n?/g,'\n').trim();if(!body||/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(body))throw Error('Choose a nonempty UTF-8 text file.');
 const stages=[],rows=lines228(body),re=/^(?:[-*+]\s+)?\[([ xX])\]\s+(.+)$/;
 if(rows.length<=24&&rows.every(line=>re.test(line))){
  const list=rows.map(v=>v.match(re)),clean=list.map(v=>v[2]).join('\n');
  if(clean.length<=340)return [paperCopy268({title:name,body:clean,color:1,list:true,checks:list.map(v=>v[1]!==' ')})]
 }
 while(body.length){
  let end=Math.min(body.length,340);
  if(end<body.length){const n=Math.max(body.lastIndexOf('\n',end),body.lastIndexOf(' ',end));if(n>180)end=n;if(/[\uD800-\uDBFF]/.test(body[end-1]))end--}
  stages.push(body.slice(0,end).trim());body=body.slice(end).trimStart();if(stages.length>24)throw Error('Shorten your document to 24 sheets of 340 characters or fewer.')
 }
 return stages.map((body,i)=>paperCopy268({title:stages.length===1?name:name.slice(0,35)+' · '+(i+1)+'/'+stages.length,body,color:3}))
}
async function photo268(file,name){
 if(file.size>6000000||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Choose a JPG, PNG or WebP photo up to 6 MB.');
 const pic=await createImageBitmap(file),cv=document.createElement('canvas');
 try{
  if(pic.width*pic.height>24000000)throw Error('Choose a smaller photo (24 MP max).');
  const scale=Math.min(1,600/Math.max(pic.width,pic.height));cv.width=Math.max(1,Math.round(pic.width*scale));cv.height=Math.max(1,Math.round(pic.height*scale));
  const g=cv.getContext('2d');g.fillStyle='#fff7e9';g.fillRect(0,0,cv.width,cv.height);g.drawImage(pic,0,0,cv.width,cv.height);
  for(const q of [.84,.69,.52,.35,.21,.12]){const photo=cv.toDataURL('image/jpeg',q);if(photo.length<66000)return paperCopy268({title:name,photo,color:5})}
  throw Error('This photo has too much detail for a print. Try a smaller crop.')
 }finally{pic.close();cv.width=cv.height=0}
}
async function files268(view,files){
 const o=view.arg;if(!files.length||o.busy268)return;
 o.busy268=true;delete o.error268;redraw(true);
 try{
  if(files.length>12)throw Error('Choose up to 12 files at a time.');
  const a=[],bags=files.filter(f=>/\.(bag|palmzip|zip|identity|idenity|json)$/i.test(f.name));
  if(bags.length){
   if(bags.length!==files.length)throw Error('Open archives separately from text and photos.');
   const r=await openFiles260(bags);if(view!==current())return;
   if(r.kind==='paper')a.push(...r.notes);
   else{
    // Pull just the notes, not the worlds, into the chooser.
    const saves=r.parts.filter(t=>t.role==='slot'||t.role==='session').map(t=>({name:roleLabel260(t),notes:readPaper228({room:{fs:[],stock:[]}},t.data.paper228||{},t.data.modern?.network?.album).cards.map(paperCopy268).filter(Boolean)})).filter(v=>v.notes.length);
    if(!saves.length)throw Error('No Jotpad notes in this backup.');
    if(saves.length>1){o.recover268=saves;return}a.push(...saves[0].notes)
   }
  }else for(const f of files){
   if(current()!==view)return;
   const name=text(f.name.replace(/\.[^.]+$/,''),'Imported note',45);
   if(/\.(md|txt)$/i.test(f.name)){
    if(f.size>32000)throw Error('Choose a smaller text file (32 KB max).');
    a.push(...textPages268(decoder260.decode(await f.arrayBuffer()),name))
   }else a.push(await photo268(f,name));
   if(a.length>60||a.filter(t=>t?.photo).length>6)throw Error('Choose up to 60 sheets with at most 6 prints.')
  }
  if(a.some(v=>!v)||!a.length)throw Error('That file is not a note.');
  if(view===current())show('sheetPick268',{notes:a})
 }catch(e){o.error268=e?.name==='Error'?e.message:'This file could not be read. Check its type and size.'}
 finally{delete o.busy268;if(view===current())redraw(true)}
}
function bindDrop268(view){
 const input=$('files268'),zone=$('drop268');if(!input||!zone)return;
 input.onchange=()=>files268(view,[...input.files]);
 zone.ondragover=e=>{e.preventDefault();zone.classList.add('over268')};zone.ondragleave=()=>zone.classList.remove('over268');
 zone.ondrop=e=>{e.preventDefault();zone.classList.remove('over268');files268(view,[...e.dataTransfer.files])}
}
V.exchange268=o=>{
 const u=handUnit(!!o.pc);if(o.pick)return share268(o,u);
 const recover=o.recover268;
 const from=recover?'<h3>Choose a game</h3><p>Only the notes will be read. No game progress will change.</p><div class="stack">'+recover.map(v=>tile('file',esc(v.name),v.notes.length+' notes',()=>show('sheetPick268',{notes:v.notes}))).join('')+'</div>':'';
 const zone=`<button class="drop268" id="drop268" ${o.busy268?'disabled':''} ${action(()=>$('files268').click())}>${ic('upload',27)}<b>${o.busy268?'Reading files…':'Choose files'}</b><small>TXT, Markdown, JPG, PNG, WebP or Satchel .bag</small></button><input id="files268" multiple type="file" hidden accept=".txt,.md,.jpg,.jpeg,.png,.webp,.bag,.palmzip,.zip,.identity,.idenity,.json" aria-label="Import to Jotpad">`;
 const cloud=osTitle43(osOf43(u));
 return panel('Import to Jotpad',u.model.n,zone+(o.error268?`<p class="gold" role="alert">${esc(o.error268)}</p>`:'')+from+`<p>Long documents split into sheets. Use [ ] and [x] for checklists. Photos are resized to fit a print. Files stay in this game.</p><div class="stack">`+tile('cloud',cloud+' notes','Copy an account note into Jotpad',()=>show('myCloud',{pc:u.pc,tab:'notes'}))+tile('folder','Satchel archives','Recover notes from a .bag backup',()=>openPalm261(u.pc))+'</div>',btn('Back',back,'fill'),'narrow jot228','file')
};
function preview268(o){
 const list=o.notes;
 if(!playing||G?.over||inFacility())return panel('Jotpad',list.length+' sheets','<p>Open this .bag from Jotpad during a game to add its notes.</p>',btn('Back',back,'fill'),'narrow','file');
 const all=G.paper228.cards,dups=list.filter((c,i)=>all.some(t=>match268(t,c))||list.slice(0,i).some(t=>match268(t,c)));
 const omit=o.omit??=new Set(dups),take=list.filter(c=>!omit.has(c));
 const problem=take.length+all.length>60?'Not enough space. Jotpad holds 60 notes.':take.filter(c=>c.photo).length+all.filter(c=>c.photo).length>6?'Keep up to six prints. Remove a print or deselect a photo.':'';
 const save=()=>{
  if(!take.length||problem||all!==G.paper228.cards)return redraw(true);
  const copies=take.map(({format,...note})=>({...note,id:++G.paper228.serial,board:0,slot:0,time:now(),checks:note.checks.slice(),author:shortName(p)}));
  all.unshift(...copies);jotSave228();
  while(['review181','sheetPick268','exchange268'].includes(current()?.id))ui.pop();
  if(current()?.id==='jots228'){Object.assign(current().arg,{tab:'loose',find:'',surfaces:false});redraw()}else show('jots228',{tab:'loose'});
  toast('Added '+copies.length+' to Jotpad','var(--green)')
 };
 const cards=list.map(c=>`<label class="choice268"><input type="checkbox" aria-label="${esc(label228(c))}" ${omit.has(c)?'':'checked'} ${change(v=>{if(v)omit.delete(c);else omit.add(c);redraw(true)})}><span style="--paper:${sheets228[c.color]}">${c.photo?`<img src="${c.photo}" alt="">`:''}<b>${esc(c.title)}</b><span>${esc(c.list?lines228(c.body).map((v,i)=>(c.checks[i]?'☑ ':'☐ ')+v).join('\n'):c.body)}</span>${dups.includes(c)?'<small>Matching copy</small>':''}</span></label>`).join('');
 return panel('Review notes',take.length+' selected · '+(60-all.length)+' spaces left',`<p>Added as loose copies. Existing notes and games won’t change.</p>`+cards+(problem?`<p class="gold">${problem}</p>`:''),btn('Cancel',back)+btn('Add to Jotpad',save,'primary grow',!take.length||!!problem,'check'),'narrow jot228','file')
}
V.sheetPick268=preview268;appViews83.add('sheetPick268');