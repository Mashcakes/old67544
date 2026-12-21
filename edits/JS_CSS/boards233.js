// Each snapshot is self-contained. If the same JPEG is in this snapshot's
// camera roll, store only its index. Removing it from the album on a later
// day cannot remove the print: the in-memory note still owns the pixels.
function savePaper233(){
 const book=G.paper228;if(!book)return;
 const album=net36().album;
 return {serial:book.serial,cards:book.cards.map(c=>{
  if(!c.photo)return c;
  const i=album.findIndex(a=>a.photo===c.photo);
  return i<0?c:{...c,photo:'',print233:i}
 })}
}
function movingPapers233(){
 const notes=G.paper228.cards.filter(c=>c.board),prints=notes.filter(c=>c.photo).length;
 if(!notes.length)return '';
 return [prints?prints+(prints===1?' print':' prints'):'',notes.length>prints?(notes.length-prints)+(notes.length-prints===1?' note':' notes'):''].filter(Boolean).join(' and ')+(notes.length===1?' stays':' stay')+' on your furniture.'
}
function paperCount233(f){
 const n=papers228(f).length;
 return n?' · '+n+' / 6 spots used':''
}
function storage233(c){
 const item=G.room.stock.find(f=>f.jot228===c.board);
 if(!item)return '<p>Put the furniture back in the room to reach this note.</p>';
 const name=item228(item);
 if(p.lot!==homeId())return tile('home','Stored with '+name,'Go home to place this piece',()=>openMap(homeId()));
 return tile('build','Place '+name,'Open Build & Buy with this piece selected',()=>{
  if(p.q.length||!G.room.stock.includes(item))return;
  openBuild();if(current()?.id!=='build')return;
  Object.assign(build,{tab:'stock',stock:G.room.stock.indexOf(item),rot:item.r});redraw()
 },'',!!p.q.length)
}
function carry233(f,c){
 const targets=G.room.fs.filter(v=>surface228(v)&&v!==f);
 if(!targets.length)return '';
 return '<h3>Carry to</h3><div class="stack">'+targets.map(v=>{
  const n=papers228(v).length;
  return tile(v.k==='fridge'?'food':'desktop',surfaceName228(v),n===6?'All spots in use':(6-n)+' free · Walk over and post',()=>show('pin228',{id:c.id,f:v,source:f}),'',n===6)
 }).join('')+'</div>'
}
function agendaSheet233(f,slot){
 const date=long227(G.day),agenda=dailySlots(G.day).filter(r=>r.to>now());
 if(!agenda.length||slot==null)return '';
 const lines=[];
 for(const a of agenda){
  const time=a.key==='shift'?'Start by '+plannerClock227(a.to):a.from<=now()?'By '+plannerClock227(a.to):plannerClock227(a.from);
  const line=time+' · '+a.label+(a.l?' · '+a.l.n:'');
  if(lines.length>=24||lines.join('\n').length+line.length+1>340)break;
  lines.push(line)
 }
 if(!lines.length)return '';
 return tile('calendar','Write today’s agenda',lines.length+' of '+agenda.length+' remaining · Editable checklist',()=>editor228(f,slot,{title:date,body:lines.join('\n'),list:true,color:3}))
}
function bindBoard233(view){
 const board=$('panel').querySelector('.board228');if(!board)return;
 const f=view.arg.f,slots=[...board.children];let held;
 const card=i=>papers228(f).find(c=>c.slot===i);
 const target=(x,y)=>slots.findIndex(el=>{const b=el.getBoundingClientRect();return x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom});
 const place=(from,to,keys=false)=>{
  const c=card(from);if(!c||from===to||to<0||to>5||current()!==view||!atPaper228(f))return;
  const other=card(to);
  if(!attach228(f,c,to))return;
  jotSave228();redraw(true);
  const next=$('panel').querySelector('.board228');
  if(keys)next?.children[to]?.focus({preventScroll:true});
  if($('moved233'))$('moved233').textContent=label228(c)+' moved to spot '+(to+1)+(other?', swapped with '+label228(other):'')
 };
 // Retain single-tap and keyboard activation. Capturing only after moving
 // avoids turning a normal touch into a drag, or clicking after a swap.
 const end=(e,drop)=>{
  if(!held||held.id!==e.pointerId)return;
  const {node,index,active}=held;held=null;
  if(!active)return;
  const to=drop?target(e.clientX,e.clientY):-1;
  for(const el of slots)el.classList.remove('from233','to233');
  board.querySelector('.lift233')?.remove();
  if(node.hasPointerCapture(e.pointerId))node.releasePointerCapture(e.pointerId);
  if(drop){
   const swallow=ev=>{ev.preventDefault();ev.stopPropagation()};
   board.addEventListener('click',swallow,{capture:true,once:true});
   setTimeout(()=>board.removeEventListener('click',swallow,true),140);
   place(index,to)
  }
 };
 board.onkeydown=e=>{
  const i=slots.indexOf(e.target),delta={ArrowUp:-3,ArrowDown:3,ArrowLeft:-1,ArrowRight:1}[e.key];
  if(!delta||i<0||e.altKey||e.ctrlKey||e.metaKey)return;
  e.preventDefault();e.stopPropagation();const j=i+delta;
  if(j<0||j>5||Math.abs(delta)===1&&Math.floor(i/3)!==Math.floor(j/3))return;
  if(e.shiftKey)place(i,j,true);else slots[j].focus()
 };
 board.onpointerdown=e=>{
  const node=e.target.closest('.paper228');if(!node||!e.isPrimary||e.button!==0||held)return;
  held={index:slots.indexOf(node),id:e.pointerId,node,x:e.clientX,y:e.clientY}
 };
 board.ondragstart=e=>e.preventDefault();
 board.onpointermove=e=>{
  if(!held||held.id!==e.pointerId||current()!==view)return;
  const h=held,dx=e.clientX-h.x,dy=e.clientY-h.y;
  if(!h.active){
   if(Math.hypot(dx,dy)<7)return;h.active=true;h.node.setPointerCapture(e.pointerId);
   const copy=h.node.cloneNode(true);copy.removeAttribute('data-act');copy.inert=true;
   copy.classList.add('lift233');copy.style.cssText+=`;left:${h.node.offsetLeft}px;top:${h.node.offsetTop}px;width:${h.node.offsetWidth}px;height:${h.node.offsetHeight}px`;
   board.append(copy);h.node.classList.add('from233');h.copy=copy;Sound.play('paper228')
  }
  h.copy.style.transform=`translate(${dx}px,${dy}px) rotate(-4deg) scale(1.04)`;
  const j=target(e.clientX,e.clientY);
  slots.forEach((el,i)=>el.classList.toggle('to233',j===i&&j!==h.index))
 };
 board.onpointerup=e=>end(e,true);board.onpointercancel=e=>end(e,false);
 // Touch starts with implicit capture on a child (e.g. a line of text).
 // Transferring that capture to its note isn't a cancelled gesture.
 board.onlostpointercapture=e=>{if(e.target===held?.node)end(e,false)};
 board.onpointerleave=e=>{if(held&&!held.active)end(e,false)}
}
