function placeLink550(id=''){
 const list=sources550(id.split(':').slice(0,2).join(':'));if(list.length<2)return '';
 const b=list.find(m=>m.id===id)||list[1];
 return `<div class="link550">${tile('box','Move items',esc(b.name)+(list.length>2?' · '+(list.length-2)+' more nearby':''),()=>show('transfer550',{right:b.id}))}</div>`
}
function arrive550(intent){
 if(intent.owner!==p||intent.lot!==p.lot||!roomFurniture().includes(intent.f)||!nearPiece550(intent.f))return toast('Move closer to reach this storage.');
 show('transfer550',{right:intent.key})
}
function visit550(f,kind){
 const i=roomFurniture().indexOf(f);if(i<0||!loose550())return;
 const intent={owner:p,f,lot:p.lot,key:'piece:'+i+':'+kind};
 if(nearPiece550(f))return arrive550(intent);
 const path=roomPath(p,f);if(!path?.length)return toast('No clear path to this piece.');
 closeAll();walkTarget=null;walkTo314(path.at(-1));if(walkTarget?.tap314)walkTarget.tap314.open550=intent
}
const object550=V.object;
V.object=o=>{
 const h=object550(o),f=roomFurniture()[o.i],caps=capacities550(f);
 if(!caps.some(Boolean)||!loose550())return h;
 const choices=caps.map((cap,i)=>{
  if(!cap)return '';const m=piece550(f,o.i,i,cap);
  return btn((!nearPiece550(f)?'Walk to ':'')+(i?'Surface':'Storage')+' · '+volume550(m)+'/'+cap+' L',()=>visit550(f,i),'small',!!p.q.length&&!seat244(),i?'home':'box')
 }).join('');
 return h.replace('<div class="content">','<div class="content"><div class="actions piece550">'+choices+'</div>')
};
function move550(o,side,k){
 if(current()?.id!=='transfer550'||current().arg!==o||inFacility()||G.surrender||p.down||exchange)return;
 const list=sources550(o.car),from=list.find(m=>m.id===o[side]),target=side==='left'?'right':'left',to=list.find(m=>m.id===o[target]),max=allowance550(from,to,k);
 const n=Math.min(max,o.batch==='all'?Infinity:o.batch==='half'?Math.ceil((from?.bin[k]||0)/2):1);
 if(!n)return toast('Not enough space or out of reach.');
 // Both endpoints and the available room were read again at release.
 ship550(o,side,target,from,to,k,n);
 o.result=`${ITEMS[k][0]} × ${n} → ${to.name}`;hudTimer=0;saveTimer=39;
 useHands('packUp');Sound.play('action');redraw(true)
}
function ship550(o,side,target,from,to,k,n){
 from.bin[k]-=n;to.bin[k]=(to.bin[k]||0)+n;
 if(to.store)to.store(to.bin);
 if(to.id==='ground')o[target]='spot:'+addSpot550(p,p.lot,to.bin).id;
 if(from.spot&&!itemCount(from.bin)){
  const v=places550().spots;v.splice(v.indexOf(from.spot),1);
  if(from.id.startsWith('spot:'))o[side]='ground'
 }
 if(from.private){
  const reports=o.reports??={};if(!reports[from.id]){reports[from.id]=true;changeHeat(1,'Theft of personal belongings')}
  if(from.a?.id&&G.people[from.a.id]===from.a)changeRel(from.a,-Math.min(12,3*n))
 }
}
function icon550(k){return ['water','soda','tea','coffee'].includes(k)?'water':k==='parts'||k==='kit'?'tool':k==='med'?'heart':['meal','snack','fruit','groceries','fish'].includes(k)||k.startsWith('ing_')?'food':'box'}
function pane550(o,side,list){
 const left=side==='left',m=list.find(v=>v.id===o[side]),other=list.find(v=>v.id===o[left?'right':'left']),used=volume550(m);
 const pick=select(left?'Left container':'Right container',m.id,Object.fromEntries(list.map(b=>[b.id,b.name])),id=>{
  if(id===other.id)o[left?'right':'left']=m.id;o[side]=id;o.result='';redraw(true)
 });
 const rows=keys550(m).map(k=>{
  const n=m.bin[k],allowed=allowance550(m,other,k),title=esc(ITEMS[k][0]);
  return `<button type="button" class="stack550" data-k550="${k}" aria-label="Move ${title} from ${esc(m.name)}" ${!allowed?'disabled':''} ${action(()=>move550(o,side,k))}><i>${ic(icon550(k),20)}</i><span>${title}<small>${n*liters(k)} L${!allowed?' · Won’t fit':''}</small></span><b>×${n}</b>${ic('right',16)}</button>`
 }).join('');
 const note=m.private?'<p class="alert550">Taking someone’s belongings is theft.</p>':m.side==='cabin'?'<small>Small items only · 2 L per item</small>':'';
 return `<section data-side550="${side}" class="bin550"><header>${pick}<div class="between"><span>${count550(m)} items</span><b>${used}${isFinite(m.cap)?' / '+m.cap:''} L</b></div>${meter(isFinite(m.cap)?Math.min(100,100*used/Math.max(1,m.cap)):0,used>=m.cap?'var(--gold)':left?'#85bffc':'#68d5b2')}${note}</header><div class="items550">${rows||`<div class="empty550">${ic(m.icon,27)}<span>${m.id==='ground'?'Drop items here':'Empty'}</span></div>`}</div></section>`
}
V.transfer550=o=>{
 o.car??=[o.left,o.right].find(k=>k?.startsWith('car:'))?.split(':').slice(0,2).join(':');
 const list=sources550(o.car);if(list.length<2)return panel('Move items','',`<p>Stop the vehicle or move within reach of a container.</p>`,btn('Back',back),'narrow','box');
 if(!list.some(v=>v.id===o.left))o.left='bag';
 if(!list.some(v=>v.id===o.right)||o.right===o.left)o.right=list.find(v=>v.id!==o.left).id;
 o.batch??='one';const amount=tabs({one:'One',half:'Half',all:'All'},o.batch,k=>{o.batch=k;redraw(true)});
 const body=`<div class="toolbar550"><span>Move up to</span>${amount}${btn('Swap sides',()=>{[o.left,o.right]=[o.right,o.left];redraw(true)},'small')}</div><div class="transfer550">${pane550(o,'left',list)}${pane550(o,'right',list)}</div>`;
 return panel('Move items',esc(p.f.name)+' · '+(p.lot?esc(L[p.lot]?.n||'Garage'):'Nearby storage'),body,`<span role="status" class="message550">${esc(o.result||'Tap an item or drag it to the other side.')}</span>`+btn('Done',back,'primary'),'wide transferPanel550','box')
};
function bind550(o){
 const panel=$('panel'),bins=[...panel.querySelectorAll('.bin550')];
 for(const b of bins){const scroll=b.querySelector('.items550'),side=b.dataset.side550;scroll.scrollTop=o[side+'Scroll']||0;scroll.onscroll=()=>o[side+'Scroll']=scroll.scrollTop}
 for(const b of panel.querySelectorAll('.stack550:not(:disabled)')){
  let start,ghost,over;const side=b.closest('[data-side550]').dataset.side550;
  const clear=()=>{ghost?.remove();over?.classList.remove('over550');start=ghost=over=null;b.classList.remove('drag550')};
  b.onpointerdown=e=>{if(e.button!==0||!e.isPrimary)return;start={x:e.clientX,y:e.clientY,id:e.pointerId};b.setPointerCapture(e.pointerId)};
  b.onpointermove=e=>{
   if(e.pointerId!==start?.id)return;
   if(!ghost&&Math.hypot(e.clientX-start.x,e.clientY-start.y)<9)return;
   if(!ghost){ghost=document.createElement('div');ghost.className='float550';ghost.textContent=ITEMS[b.dataset.k550][0];panel.append(ghost);b.classList.add('drag550')}
   ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
   const zone=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-side550]');
   over?.classList.remove('over550');over=zone?.dataset.side550!==side?zone:null;over?.classList.add('over550')
  };
  b.onpointercancel=b.onlostpointercapture=clear;
  b.onpointerup=e=>{
   if(e.pointerId!==start?.id)return;
   const move=!!over,drag=!!ghost;clear();if(!drag)return;
   b.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault()},{capture:true,once:true});
   if(move)move550(o,side,b.dataset.k550)
  }
 }
}
function inspect550(){
 const rows=sources550(),v=places550();
 return group371('Nearby storage','Real containers in reach. Access changes when you move.',btn('Move items',()=>show('transfer550'),'small',rows.length<2||inFacility(),'box')+rows.map(r=>timeFact(esc(r.name),volume550(r)+(isFinite(r.cap)?' / '+r.cap:'')+' L')).join(''))+group371('Elsewhere','Saved objects on the ground and in public buildings.',v.spots.slice(-24).map(t=>timeFact(esc(t.name||L[t.lot]?.n||'Street')+' · '+Math.round(t.x)+', '+Math.round(t.z),itemCount(t.bag)+' items')).join('')||'<p>No stored items yet.</p>')
}
