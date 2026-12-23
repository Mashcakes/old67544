// The remote library can be larger than the phone's entire camera reserve.
// Never count wallpapers, shared attachments or exports as local originals.
function mark453(u,v){
 const local=local378(v,u),label=!v.synced378?'Only on phone':local?'Available offline':'In '+osTitle43(osOf43(u));
 return `<i class="badge453" aria-label="${label}" title="${label}">${ic(!v.synced378?'phone':local?'check':'cloud',13)}</i>`
}
function phoneHint453(u){
 const n=cameraRoll378(u).length,max=localLimit378(u),remote=collection378(u).some(v=>v.synced378&&!local378(v,u));
 const pause=remote&&(!enabled378(u,true)||issue375(u));
 return `<small class="hint453">${n} / ${max} on phone${pause?' · Cloud photos paused':remote?' · Cloud photos use no slots':''}</small>`
}
function summary453(u,o,roll=false){
 const title=osTitle43(osOf43(u)),used=cameraRoll378(u).length,limit=localLimit378(u),n=collection378(u).filter(v=>v.synced378).length,cap=allowance378(u);
 const stat=(k,icon,b,a)=>`<div>${ic(icon,16)}<b>${esc(k)}</b><span>${b} / ${a}</span><i><em style="width:${Math.min(100,b*100/a)}%"${b>=a?' class="full453"':''}></em></i></div>`;
 const notice=o.receipt453;delete o.receipt453;
 const msg=notice||(u.pc?'':!enabled378(u,true)?'Sync off. Only downloaded and local photos appear here.':issue375(u,o.session376?.mobile)?'Connect to view or sync cloud photos.':n>=cap?'Cloud full. New pictures use phone slots.':'Cloud photos use no phone slots.');
 const link=roll?`<button aria-label="Photo sync" ${action(()=>show('myCloud',{tab:'photos'}))}>Photo sync ${ic('right',14)}</button>`:'';
 return `<section class="storage453${roll?' roll453':''}">${u.pc?'':stat('On phone','phone',used,limit)}${stat(title,'cloud',n,cap)}${msg||link?`<footer><span role="status">${esc(msg)}</span>${link}</footer>`:''}</section>`
}
function sync453(u,o,item){
 const n=upload378(u,o.session376?.mobile,item);
 if(!n)return redraw(true);
 const receipt=n+' uploaded · '+n+' phone slot'+(n===1?'':'s')+' freed';
 if(item)toast(receipt);else o.receipt453=receipt;
 redraw(true)
}
function offline453(u,v,o){
 const cell=o.session376?.mobile;
 if(u.pc||u.data!==handUnit().data||!v.synced378||!roll378(u,cell).includes(v))return redraw(true);
 if(local378(v,u)){
  v.kept452=v.kept452.filter(id=>id!==u.id);
  toast('Phone slot freed · Original kept in '+osTitle43(osOf43(u)))
 }else{
  const problem=issue375(u,cell);if(problem)return toast(problem);
  if(cameraRoll378(u).length>=localLimit378(u))return toast('No free photo slots on this phone.');
  (v.kept452??=[]).push(u.id);
  if(!chargingHere(u))useCharge(u,.06);
  toast('Available offline on this phone')
 }
 saveTimer=38;redraw(true)
}
function single453(u,v,o,native=false){
 const name=osTitle43(osOf43(u)),cloud=v.synced378,local=local378(v,u),mobile=o.session376?.mobile;
 const status=!cloud?'Only on this phone':local?'On phone and in '+name:'In '+name;
 let title='',desc='',fn=null,icon='cloud';
 if(u.pc)return note376(status);
 if(cloud){
  const full=!local&&cameraRoll378(u).length>=localLimit378(u);
  title=local?'Remove download':full?'No phone slots free':'Keep on phone';
  desc=local?'Free one slot. The cloud original stays safe.':full?'Remove a download to keep this photo offline.':'Use one slot for offline access.';
  icon=local?'phone':'download';if(!full)fn=()=>offline453(u,v,o)
 }else if(enabled378(u,true)&&photoSpace378(u)&&!issue375(u,mobile)){
  title='Save to '+name;desc='Free one phone slot.';fn=()=>sync453(u,o,v)
 }else{
  title='Photo sync';desc=!enabled378(u,true)?'Sync is off.':!photoSpace378(u)?'Cloud full.':'Check your connection.';
  fn=()=>native?back():show('myCloud',{tab:'photos'})
 }
 return native?note376(status)+block376(line376(icon,title,desc,fn,'','azure376')):`<div class="photo453"><span>${mark453(u,v)}${status}</span>${btn(title,fn||(()=>{}),'small',!fn,icon)}<small>${desc}</small></div>`
}