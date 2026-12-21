const zipArt260='<path fill="#ffbd6f" d="M4 12a5 5 0 0 1 5-5h10l5 5h15a5 5 0 0 1 5 5v19a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M4 17h40v19a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" fill="#f4854b"/><path stroke="#392c33" stroke-width="3.4" d="M25 12h4m-1 3.4h4m-7 3.4h4m-1 3.4h4m-7 3.4h4"/><path fill="#ffecc9" fill-rule="evenodd" d="M25 26h7l2 11H23zm2 5-1 3h5l-1-3z"/>';
const mark260=()=>`<svg class="mark260" aria-hidden="true" viewBox="0 0 48 48">${zipArt260}</svg>`;
const download181=(k,label)=>`<button class="btn small" title="Download ${label} as PalmZip" aria-label="Download ${label} as PalmZip" ${action(()=>export181('save',k))}>${ic('download',16)}</button>`;
function sendParts260(items,kind='parts'){
 try{download260(packed260(items,kind))}catch(e){toast(e.message)}
}
async function reviewFile181(){
 const error=$('error181'),picker=$('savefile'),input=$('jsonsave'),here=current();if(!error||picker.dataset.busy)return;
 const files=[...picker.files],raw=input.value.trim();
 if(!files.length&&!raw){error.textContent='Choose a PalmZip file, or paste a previous JSON save.';return}
 picker.dataset.busy='1';picker.disabled=input.disabled=true;error.textContent='Checking files…';
 try{
  const review=files.length?await openFiles260(files):await openFiles260([new File([raw],'pasted.json')]);
  if(!picker.isConnected||current()!==here)return;
  picker.value=input.value='';show('review181',review)
 }catch(e){error.textContent=e.message||'Could not open this backup.'}
 finally{delete picker.dataset.busy;picker.disabled=input.disabled=false}
}
function chooseParts260(o){
 const parts=o.items??=offer260('all');o.omit??=new Set();
 const chosen=parts.filter(t=>!o.omit.has(t));
 return `<p>Choose what goes into this .palmzip file. Each part can also be imported separately.</p><div class="between">${btn(chosen.length?'Clear selection':'Select all',()=>{o.omit=new Set(chosen.length?parts:[]);redraw(true)},'small')}<small>${chosen.length} selected</small></div><div class="choices260">`+parts.map(t=>{
  const desc=t.role==='slot'?brief242(t.id):null;
  return check260(o,t,roleLabel260(t),desc?desc.name+' · Day '+desc.day:t.role==='session'?'Includes unsaved progress':t.role==='profile'?'Named profile':t.role==='settings'?'Current settings and custom keys':String(t.data?.best??''))
 }).join('')+`</div>`+btn('Download selection',()=>sendParts260(chosen),'primary fill',!chosen.length,'download')
}
V.transfer=o=>{
 const tab=o.import?'import':o.parts?'parts':'export';
 const nav=tabs({export:'Export',parts:'Choose parts',import:'Import'},tab,v=>{o.import=v==='import';o.parts=v==='parts';redraw()});
 let body='';
 if(o.import){
  body=`<div class="box attach181">${mark260()}<h2>Open a PalmZip backup</h2><p>Choose a .palmzip archive or individual .identity files. Ordinary ZIP and older JSON saves also work.</p><input type="file" multiple aria-label="Choose PalmZip file" id="savefile" accept=".palmzip,.zip,.identity,.idenity,.json,application/zip,application/json"><small id="selected181" role="status">Up to 48 MB unpacked</small></div><details><summary>Paste JSON instead</summary><textarea id="jsonsave" aria-label="Paste save data" placeholder="Paste save data here" rows="5"></textarea></details><p id="error181" role="alert"></p>`
 }else if(o.parts)body=chooseParts260(o);
 else{
  const list=slotList260(),n=profiles180().length,live=playing&&!G.over;
  const damaged=allSlots181.filter(([k])=>stored260(k)&&!brief242(k)).map(([,n])=>n);
  body=`<section class="all181"><div>${mark260()}<strong>Entire profile</strong><small class="extension260">.palmzip</small></div><p>${list.length} saved ${list.length===1?'game':'games'}${live?' + current game':''} · ${n} settings ${n===1?'profile':'profiles'}</p><small>All slots, preferences and best score. Each part is a separate .identity file inside the archive.</small>${btn('Download full profile',()=>export181('all'),'primary fill',false,'download')}</section>`;
  if(damaged.length)body=`<p class="gold">Unreadable slots won’t be included: ${damaged.join(', ')}.</p>`+body;
  if(list.length||live)body+=`<div class="between"><h3>One game</h3><small>Includes settings</small></div><div class="stack">${live?tile('play','Current game','Includes unsaved progress',()=>export181('save'),ic('download',17)):''}${list.map(r=>tile('save',r.n,esc(r.sub),()=>export181('save',r.id),ic('download',17))).join('')}</div>`;
  body+=`<h3>Preferences only</h3>`+tile('gear','Settings & profiles','Transfer preferences without game saves.',()=>export181('settings'),ic('download',17))
 }
 return panel('Backups','PalmZip · Move progress between browsers or the offline game.',nav+`<div class="transfer181">${body}</div>`,btn('Back',back,o.import?'':'fill')+(o.import?btn('Review import',reviewFile181,'primary',false,'folder'):''),'narrow','cloud')
};
$('panel').addEventListener('change',e=>{
 const el=e.target;if(el.id!=='savefile')return;
 const files=[...el.files],bytes=files.reduce((n,f)=>n+f.size,0),info=$('selected181');$('jsonsave').value='';$('error181').textContent='';
 if(bytes>max181||files.length>limit260){info.textContent='Choose up to 48 files totaling 48 MB.';el.value='';return}
 info.textContent=files.length?'Ready for review · '+size260(bytes):'Up to 48 MB unpacked'
});
$('panel').addEventListener('input',e=>{if(e.target.id==='jsonsave'&&e.target.value.trim()&&$('savefile')){$('savefile').value='';$('selected181').textContent='Using pasted data'}});