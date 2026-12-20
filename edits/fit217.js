function backed217(f){
 if(!['washer','stove','fridge','sink'].includes(f.k)||f.prop)return false;
 const [w,d]=furnSize(f);
 return [f.j===0,f.i+w===COLS,f.j+d===ROWS,f.i===0][f.r]
}
const pinned217=f=>!!f&&f.k==='washer'&&!!drumOwner184(f);
function nudges217(f,b){
 if(!f||b.tab==='decor'||b.tab==='entry')return '';
 if(pinned217(f))return '<p>Unload this washer before moving it.</p>';
 const a=G.room.fs,pt=String.fromCharCode(65+f.i)+(f.j+1);
 let body=`<div class="nudge217"><b>${pt}</b>`;
 for(const [i,j,n,deg] of [[-1,0,'left',180],[0,-1,'up',-90],[0,1,'down',90],[1,0,'right',0]]){
  const t={...f,i:f.i+i,j:f.j+j},ok=placeOK(a,t,b.sel);
  body+=`<button ${ok?'':'disabled'} title="${ok?'Move '+n:placementIssue}" aria-label="Move ${n}" ${action(()=>{if(a[b.sel]!==f||!placeOK(a,t,b.sel))return;buildRemember();a[b.sel]=t;safeRoom();redraw(true)})}><span style="transform:rotate(${deg}deg)">${ic('right',15)}</span></button>`
 }
 body+=btn('Copy',()=>{b.sel=-1;b.k=f.k;b.col=f.col||paints[5];b.rot=f.r;b.stock=-1;b.tab='buy';b.group='all';redraw(true)},'small',false,'plus')+'</div>';
 if(backed217(f))body+=btn(f.bare217?'Add upper cupboards':'Remove upper cupboards',()=>{buildRemember();f.bare217=!f.bare217;redraw(true)},'small fill');
 return body
}
function search217(){
 const box=$('findPiece217');if(!box)return;
 const filter=()=>{let n=0;for(const x of $('catalog').children){const ok=x.innerText.toLowerCase().includes(box.value.trim().toLowerCase())||x.textContent.toLowerCase().includes(box.value.trim().toLowerCase());x.style.display=ok?'':'none';if(ok)n++}$('no217').hidden=!!n};
 box.value=build.find217||'';box.oninput=()=>{build.find217=box.value;filter()};filter()
}
