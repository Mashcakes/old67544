// The first package owns the offset; waiting packages reserve their full
// size, but don't use battery or count as installed until their own turn.
function pending235(u){
 const d=u.data.transfer230;return d?[d.key,...(d.wait235||[])]:[]
}
function held235(u){return pending235(u).reduce((n,k)=>n+appMB230(u.pc,k),0)}
function available235(u){return Math.max(0,Math.round((u.space-u.used-held235(u))*1000)/1000)}
function reservedLine235(u){return u.data.transfer230?`<small class="held235">${size230(held235(u))} reserved for downloads</small>`:''}
function installed235(u){
 const n=u.data.apps.length,k=pending235(u).length;
 return n+(n===1?' app':' apps')+(k?' · '+k+' pending':'')
}
function transferNotice235(u,trade){
 if(!u.data.transfer230)return '';
 return trade?'Unfinished downloads on the traded phone will be canceled. ':'Switch back to this phone to finish pending downloads. '
}
function manage235(u){
 const n=pending235(u).length;if(!n)return '';
 const label='Manage downloads · '+n;
 return btn(label,()=>u.pc?storeShortcut83():show('phone',{store:true}),'fill small manage235',u.pc&&!canOpenPC(),'download')
}
function enqueue235(u,keys){
 const a=u.data,seen=new Set([...a.apps,...pending235(u)]);
 let count=0,missing=0,free=available235(u);
 for(const k of keys){
  if(seen.has(k)||!u.pc&&builtIn(k))continue;seen.add(k);
  if(!own(u.pc?pcTitles:sizes230,k)){missing++;continue}
  const size=appMB230(u.pc,k);if(size>free+1e-7){missing++;continue}
  free-=size;count++;
  if(!a.transfer230)a.transfer230={key:k,pct:0,paused:false,wait235:[]};
  else (a.transfer230.wait235??=[]).push(k)
 }
 if(count)saveTimer=38;
 return {count,missing}
}
const report235=r=>(r.count?r.count+(r.count===1?' download':' downloads')+' added':r.missing?'No apps added':'No new downloads')+(r.missing?' · '+r.missing+' unavailable or out of space':'');
function remove235(u,k,completed=false){
 const a=u.data,d=a.transfer230;if(!d)return;
 const rest=pending235(u).filter(key=>key!==k);
 if(d.key!==k)d.wait235=rest.slice(1);
 else if(rest.length)a.transfer230={key:rest[0],pct:0,paused:d.paused,wait235:rest.slice(1)};
 else delete a.transfer230;
 if(!completed&&a.pin===k)a.pin='';saveTimer=38
}
const low235=u=>!u.pc&&u.data.charge<=1.000001;
const duration235=(u,size)=>.6+(.7+Math.sqrt(size)*1.62)/((u.pc?2:netSpeed(u))*Math.sqrt(u.speed));
function status235(u,d,size){
 if(d.paused)return 'Paused';
 if(low235(u))return 'Waiting for power';
 if(u.used+size>u.space+1e-7)return 'Waiting for space';
 return link230(u)+' · '+Math.max(1,Math.ceil((1-d.pct)*duration235(u,size)))+'s left'
}
function waiting235(u){
 const waiting=u.data.transfer230.wait235||[];if(!waiting.length)return '';
 return `<details class="waiting235"><summary>Up next · ${waiting.length}<span>${esc(title230(u,waiting[0]))}</span>${ic('right',14)}</summary>`+waiting.map(k=>{
  const name=esc(title230(u,k));
  return `<div><strong>${name}</strong><small>${size230(appMB230(u.pc,k))}</small><button aria-label="Cancel ${name} download" ${action(()=>{remove235(u,k);storeRefresh230()})}>${ic('close',15)}</button></div>`
 }).join('')+'</details>'
}
function restoreFocus235(el){
 const search=$('directory-query'),cursor=search&&document.activeElement===search?[search.selectionStart,search.selectionEnd]:null;
 const open=!!el.querySelector('details.waiting235[open]'),y=el.querySelector('.device-scroll')?.scrollTop;
 redraw(true);
 const details=el.querySelector('details.waiting235');if(open&&details)details.open=true;
 const field=$('directory-query');if(cursor&&field){field.focus({preventScroll:true});field.setSelectionRange(...cursor)}
 const area=el.querySelector('.device-scroll');if(area&&y!=null)area.scrollTop=y
}
