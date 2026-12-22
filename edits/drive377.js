// The Files window, the share sheet and the installed Satchel program all
// operate on the mounted drive. Only the launcher has its own storage.
function files377(u,o,satchel=false){
 const issue=session376(u,o);if(issue)return issue;
 const s=o.shelf261||'local',vault=s==='nimbus';
 o.solo377=satchel||!!o.outbox277;o.tab=vault?'nimbus':'drive';
 if(!u.pc&&o.session376.mobile)o.mobile261=true;
 const title=o.outbox277?'Upload archive':satchel?'Satchel':vault?'Nimbus Drive':s==='local'?'Device files':osTitle43(osOf43(u))+' Drive';
 const brand=satchel?'':vault?'nimbus':s==='local'?'':osOf43(u);
 return head376(u,o,title,brand,palm261(u,o))
}
function folder377(u,s){
 const prev=ui.at(-2),here=current();
 if(prev?.id==='drive277'&&!prev.arg.outbox277&&prev.arg.shelf261===s&&prev.arg.session376?.data===u.data)return back();
 if(here?.id==='drive277'&&!here.arg.outbox277)return go261(here.arg,s);
 openDrive277(u.pc,null,s)
}
function storage377(u,o){
 if(o.job261||o.saving376)return;
 delete o.fetched293;
 if(current()?.id==='account293')return redraw();
 if(ui.at(-2)?.id==='account293'&&ui.at(-2).arg.session376?.data===u.data)return back();
 show('account293',{pc:u.pc,session376:o.session376})
}
function refresh377(view,shelf){
 // Invalidate old listings, even if the window is minimized. Don't replace
 // an active job, or close a review sheet someone is working on.
 const wins=workspace83()?.arg.windows83||{};
 for(const other of [...ui,...Object.values(wins).flatMap(w=>w.trail||[])]){
  if(view===other||!other.arg||other.arg.job261)continue;
  const o=other.arg;
  if(o.shelf261===shelf)delete o.rows261;
  if(shelf==='cloud'&&o.fetched293){delete o.fetched293;delete o.usage293}
 }
}
function billing377(u){
 return playing&&u.data===handUnit(u.pc).data&&(u.pc?workspace83()?.arg.device83===u.id&&!u.data.off370&&usable300(u)&&net269(u)!=='Offline':u.data.found121<=now()&&u.data.charge>=2)
}
function decision377(o){
 const prev=ui.at(-2),s=prev?.arg?.session376;if(!s||!live277())return '';
 const pc=!!(prev.arg.pc||prev.id==='program83'),u=handUnit(pc);
 o.session376=s;o.decision377=true;o.pc=pc;o.solo377=true;
 const issue=session376(u,o);if(issue)return issue;
 const local=prev.arg.shelf261==='local',vault=prev.arg.tab==='nimbus'||prev.arg.shelf261==='nimbus';
 const ask=()=>{
  if(current()?.arg!==o||handUnit(pc).data!==s.data)return;
  if(!local&&!billing377(u)){back();toast('Check power and connection. Nothing was changed.');return}
  o.fn()
 };
 const danger=/delete|end plan|turn off/i.test(o.label),hint=local?'Device files':vault?'Nimbus':osTitle43(osOf43(u));
 const buttons=button376('Cancel',back)+button376(o.label,ask,danger?'danger376':'main376');
 return head376(u,o,hint,local?'':vault?'nimbus':osOf43(u),block376(`<div class="pad376 decision377"><h2>${esc(o.title)}</h2><p>${esc(o.desc)}</p><div class="pair376">${buttons}</div></div>`))
}
function directory377(u,o,items){
 const name=(a,b)=>a.name.localeCompare(b.name,'en',{numeric:true,sensitivity:'base'}),order=o.order377||'recent';
 const list=items.slice().sort(order==='size'?(a,b)=>b.bytes-a.bytes||name(a,b):order==='name'?name:(a,b)=>b.at-a.at);
 const find=(s,el)=>{
  const text=foldText(o.find377=s).trim(),dir=el.closest('.directory377');let count=0;
  for(const v of dir.querySelectorAll('[data-file377]')){v.hidden=!v.dataset.file377.includes(text);if(!v.hidden)count++}
  dir.lastElementChild.hidden=!!count
 };
 const needle=foldText(o.find377||'').trim();let matches=0;
 const rows=list.map(r=>{
  const meta=foldText(r.name+' '+r.device),hide=!meta.includes(needle);if(!hide)matches++;
  const open=()=>{o.focus261=r.uid;delete o.notice261;delete o.error261;o.offset317=0;redraw()};
  return `<button class="row261" data-file377="${esc(meta)}" ${hide?'hidden':''} ${action(open)}>${mark260()}<span><b>${esc(r.name)}</b><small>${size260(r.bytes)} · ${esc(r.device)}</small><small>${stamp277(r,u)}</small></span>${ic('right',16)}</button>`
 }).join('');
 const sort=`<select aria-label="Sort files" ${change(v=>{o.order377=v;redraw(true)})}>${[['recent','Newest'],['name','Name'],['size','Largest']].map(([key,label])=>`<option value="${key}"${key===order?' selected':''}>${label}</option>`).join('')}</select>`;
 const grid=!!o.grid377;
 return `<section class="directory377"><header><label>${ic('search',16)}<input type="search" autocomplete="off" maxlength="60" placeholder="Find a file" aria-label="Find a file" value="${esc(o.find377||'')}" ${change(find)}></label>${sort}${key305(grid?'list':'grid',grid?'List view':'Grid view',()=>{o.grid377=!grid;redraw(true)},'',17)}</header><div class="files377${grid?' grid377':''}">${rows}</div><p ${matches?'hidden':''}>No matching archives.</p></section>`
}