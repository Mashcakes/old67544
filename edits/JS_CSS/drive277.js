// Satchel's staging area never becomes a download source. The system share
// sheet and the installed app both commit to the same indexed cloud shelf.
const live277=()=>!!(playing&&G?.modern&&!G.over);
const launcher277={launcher277:true,pc:true,id:'desk',data:{clock170:true},model:{n:'Palmera Launcher',line:'Nimbus Desk'},speed:1};
const stamp277=(r,u)=>r.day?dateLabel237(r.day,u)+' · '+deviceTime237(r.h,u):new Date(r.at).toLocaleString('en-US',{dateStyle:'medium',timeStyle:'short'});
function cloudUnit277(pc){return live277()?{...handUnit(pc),system277:true}:launcher277}
function openDrive277(pc=!!workspace83(),file=null){
 const u=cloudUnit277(pc),s=ui.findLast(v=>v.id==='drive277'||v.arg?.app230==='Satchel'||v.arg?.key==='Satchel')?.arg.shelf261;
 show('drive277',{pc,identity277:u.id,shelf261:!u.launcher277&&s==='nimbus'?'nimbus':'cloud',outbox277:file,name261:file?.name.slice(0,-4)})
}
function share277(file){openDrive277(!!workspace83(),file)}
function banner277(u,sub){
 const title=name261(u,'cloud');
 return `<div class="sky277 ${u.launcher277?'indigo277':osOf43(u)!=='fruit'?'green277':''}"><svg viewBox="0 0 60 50" aria-hidden="true"><path fill="#deedff" d="M15 42a13 13 0 0 1-2-26 17 17 0 0 1 32 3 11.5 11.5 0 1 1 1 23Z"/><path fill="#fff" d="M16 38a9 9 0 0 1-1-18 13 13 0 0 1 26-3 22 22 0 0 0-25 21"/><path d="M30 43V24m-8 8 8-8 8 8" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="4.7"/></svg><span><b>${title}</b><small>${esc(sub)}</small></span></div>`
}
function driveLink277(){
 const pc=!!workspace83(),u=cloudUnit277(pc);
 return `<button class="shortcut277" ${action(()=>openDrive277(pc))}>${banner277(u,'Open backup files')}${ic('right',21)}</button>`
}
function driveActions277(u,o){
 const archive=()=>show('transfer');
 return `<div class="duo261 ${u.launcher277?'solo277':''}">${btn('New backup',archive,'primary small',false,'plus')}${u.launcher277?'':btn('Device files',()=>go261(o,'local'),'small',false,'folder')}</div>`
}
function upload277(u,o){
 const file=o.outbox277,s=o.shelf261,rows=o.rows261,title=name261(u,s),size=capacity261(u,s),used=usage261(rows||[]);
 const why=limit261(u,s,o.mobile261,true),excess=used+file.bytes-size;
 const issue=!rows?'Checking space…':rows.length>=24?'This folder has 24 files. Remove an old archive first.':excess>0?'Free up '+size260(excess)+' or choose fewer parts.':why;
 const send=()=>{if(!o.name261?.trim())return toast('Name this archive first.');operation261(u,o,'publish',file,s)};
 const warning=issue&&issue!==limit261(u,s,o.mobile261)?`<aside>${esc(issue)}</aside>`:'';
 return `<div class="sendBox277"><div class="out277">${mark260()}<span><b>${file.count} ${file.count===1?'identity':'identities'}</b><small>${size260(file.bytes)} compressed · ${size260(file.raw)} original</small></span></div>${field261(o)}<div class="between"><b>${title}</b><small>${size260(Math.max(0,size-used))} free</small></div>${meter(Math.min(100,100*(used+file.bytes)/size),excess>0?'#ff997a':'var(--tint261)')}<small>After upload, open the cloud copy to download it. Existing files and game slots won’t be replaced.</small>${warning}${btn('Upload to '+title,send,'primary fill',!!issue,'upload')}</div>`
}
V.drive277=o=>{
 const u=cloudUnit277(o.pc),title=name261(u,'cloud');
 if(o.identity277!==u.id)return panel('Drive','',`<p>This drive is no longer mounted. Reopen it on the original device.</p>`,btn('Back',back,'fill'),'narrow','cloud');
 const sub=u.launcher277?'Palmera Launcher · Profile locker':u.model.n+' · '+u.model.line;
 return panel(o.outbox277?'Upload backup':title+' Drive',sub,banner277(u,u.launcher277?'Title screen • Separate from household files':osOf43(u)==='fruit'?'Orchard account • Household files':'Link account • Household files')+palm261(u,o),btn('Back',back,'fill',!!o.job261),'narrow drive277','cloud')
};