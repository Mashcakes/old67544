// Local text stays with a device. The short account note and the independent
// text copies in Jotpad do not include photo data or other devices' drafts.
const noteKey378=u=>u.pc?'pc:'+u.id:u.id;
function sharedNote378(u){
 return enabled378(u,false)&&hasPeer378(u)&&billing377(u)&&(u.pc||wifi170(u)||!u.data.save)
}
function switchSync378(u,photo,detail=''){
 const set=v=>{if(handUnit(u.pc).data!==u.data)return;u.data[photo?'photoSync378':'noteSync378']=v};
 return switch376(photo?'Sync photos':'Sync notes',enabled378(u,photo),set,detail||'On this '+(u.pc?'computer':'phone')+' · '+osTitle43(osOf43(u)))
}
function notes376(u,o,a,shared){
 const id=noteKey378(u),key=shared?'note376':'local376',value=o[key]??(shared?a.note:a.local[id]||'');
 const previous=shared?a.note:a.local[id];
 const save=()=>{
  const t=$('note43').value.trim();
  if(handUnit(u.pc).data!==u.data||shared!==sharedNote378(u)||(shared?a.note:a.local[id])!==previous){o[key]=t;redraw();return toast('Sync changed. Check the destination before saving.')}
  if(shared)a.note=t;else a.local[id]=t;
  delete o[key];o.saved378={t,shared};saveTimer=38;redraw(true)
 };
 const jot=()=>{const memo=$('note43').value.trim();if(!memo)return toast('Write a note first.');show('jotWrite228',{pc:u.pc,body:memo})};
 const draft=o.local376??a.local[id],load=shared?draft:billing377(u)&&hasPeer378(u)?a.note:'';
 const copy=load&&load!==value?button376(shared?'Use local text':'Use account text',()=>{o[key]=load;redraw(true)},'wide376'):'';
 const saved=o.saved378?.shared===shared&&o.saved378.t===value;
 const desc=shared?(saved?'Saved to ':'Syncing with ')+osTitle43(osOf43(u)):(saved?'Saved on ':'Local to ')+u.model.n;
 const receipt=shared&&o.uploaded378?note376(o.uploaded378+(o.uploaded378===1?' copy uploaded.':' copies uploaded.')):'';
 return block376(switchSync378(u,false,desc)+`<div class="pad376"><textarea id="note43" aria-label="Device note" ${change(v=>o[key]=v)} maxlength="260" rows="5" placeholder="Write a note…">${esc(value)}</textarea><div class="pair376">${button376('Save note',save,'main376')}${button376('Copy to Jotpad',jot)}</div>${copy}</div>`)+(enabled378(u,false)&&!shared?note376('Sync paused. Check the connection and linked phone. Local notes stay here until you choose to use them.',true):'')+receipt+block376(cloudNotes268(u,a,shared))
}
function noteRow378(c,hint,on,act){
 const icon=c.photo?`<img class="tiny378" src="${c.photo}" alt="">`:c.list?'check':'file';
 const tick=act?`<i class="tick376 ${on?'on376':''}">${on?ic('check',16):''}</i>`:'';
 return line376(icon,label228(c),hint,act,tick,'',on)
}
function pickNotes378(u,o,all,selected,clips,unique,problem,upload){
 const issue=session376(u,o);if(issue)return issue;o.solo377=true;
 const rows=all.map(c=>{
  const reason=c.photo?'Send prints with Satchel':clips.some(v=>match268(v,c))?'Already uploaded':'';
  const on=selected.has(c.id),flip=()=>{if(on)selected.delete(c.id);else selected.add(c.id);redraw(true)};
  return noteRow378(c,reason||paperPlace228(c),on,reason?null:flip)
 }).join('');
 const n=unique.length,desc=problem||`${n} selected · ${12-clips.length} free. Originals stay in Jotpad.`;
 return head376(u,o,'Upload from Jotpad','',block376(rows)+note376(desc,!!problem)+button376('Upload to '+osTitle43(osOf43(u)),upload,'wide376 main376',!n||!!problem,'upload'))
}
function reviewNotes378(o,list,omit,taken,dups,problem,save){
 const parent=ui.at(-2),u=handUnit(!!parent.arg.pc||parent.id==='program83');
 Object.assign(o,{session376:parent.arg.session376,pc:u.pc,solo377:true});
 const issue=session376(u,o);if(issue)return issue;
 const rows=list.map(c=>noteRow378(c,dups.includes(c)?'Matching copy':c.photo?'Print':c.list?'Checklist':'Note',!omit.has(c),()=>{if(omit.has(c))omit.delete(c);else omit.add(c);redraw(true)})).join('');
 const commit=()=>{if(!session376(u,o)&&handUnit(u.pc).data===u.data)save();else redraw()};
 return head376(u,o,'Review notes','',block376(rows)+note376(problem||taken+' selected · Save as separate copies. Your game slots won’t change.',!!problem)+`<div class="pair376">${button376('Cancel',back)}${button376('Add to Jotpad',commit,'main376',!taken||!!problem)}</div>`)
}
function sheet378(o){
 const u=handUnit(!!o.pc),reason=session376(u,o);if(reason)return reason;
 const c=o.from,os=osOf43(u),a=web43()[os],valid=()=>o.os===os&&a===web43()[os]&&a.clips268.includes(c)&&sharedNote378(u);
 o.tab='notes';if(!valid())return head376(u,o,'Notes','',note376('This copy is not available on this device.'));
 const body=c.list?lines228(c.body).map((v,i)=>(c.checks[i]?'☑ ':'☐ ')+v).join('\n'):c.body;
 const note=`<article class="note378"><strong>${esc(c.title)}</strong><p>${esc(body)}</p><small>${esc(c.author)} · ${esc(c.source)} · ${dateLabel237(forDay(c.at),u)}</small></article>`;
 const drop=()=>confirmBox('Delete this upload?','Remove this copy from the account. Jotpad and posted notes won’t change.',()=>{
  if(!valid())return back();a.clips268=a.clips268.filter(t=>t!==c);saveTimer=38;back();back()
 },'Delete');
 const copy=()=>{if(valid())editor228(null,0,{title:c.title,body:c.body,checks:c.checks,list:c.list,color:c.color})};
 return head376(u,o,os==='fruit'?'Notes':'Keep','',block376(note)+`<div class="cloud268">${links268(c,u.pc)}</div>`+button376('Copy to Jotpad',copy,'main376 wide376',false,'file')+button376('Delete',drop,'danger376 wide376'))
}