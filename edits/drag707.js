// Pointer and two-tap input share the same checks. Long lists can scroll
// during a drag without detaching the source, including between mobile tabs.
function bind651(o){
 const el=$('panel'),panes=el.querySelector('.panes707');el.inventory707?.();if(!panes)return;
 const narrow=()=>matchMedia('(max-width:829px)').matches;
 const memo=o.scroll707??={};
 for(const e of el.querySelectorAll('[data-pane707]')){
  const id=e.dataset.pane707;e.scrollTop=memo[id]||0;
  e.onscroll=()=>{if(e.isConnected&&e.offsetWidth)memo[id]=e.scrollTop}
 }
 if(o.to699){delete o.to699;o.page707='box';panes.dataset.view707='box';el.querySelector('.near651').scrollTop=0}
 const active=el.querySelector('.site707.active707');if(active){const nav=active.parentNode;nav.scrollTop=active.offsetTop-nav.offsetTop}
 for(const b of el.querySelectorAll('[data-page707]'))b.setAttribute('aria-pressed',String(b.dataset.page707===o.page707));
 for(const u of el.querySelectorAll('.use651'))u.addEventListener('click',()=>{hint651=u.dataset.use651},{capture:true});
 for(const u of el.querySelectorAll('.thing707'))if(u.dataset.ref651)u.oncontextmenu=e=>{e.preventDefault();choose707(o,u.dataset.ref651)};
 let down,ghost,target,frame,marks=[],held,displayed;
 const live=()=>el.contains(panes)&&current()?.arg===o;
 const clearMark=()=>{for(const x of marks)x.classList.remove('hit707','bad707');marks=[]};
 const mark=(e,ok=true)=>{marks.push(e);e.classList.add(ok?'hit707':'bad707')};
 const clean=()=>{
  cancelAnimationFrame(frame);clearTimeout(held);clearMark();ghost?.remove();down?.button.classList.remove('dragged707');down=ghost=target=null;
  panes.classList.remove('drag707');panes.dataset.view707=o.page707;
  if(el.onkeydown===key707)el.onkeydown=null
 };
 function update(){
  if(!ghost)return;
  if(!live()){clean();return}
  const {x,y,ref,turn}=down;
  ghost.style.transform=`translate(${x+12}px,${y+10}px)`;
  const elAt=document.elementFromPoint(x,y),to=elAt?.closest('[data-to651]:not([data-to651=""])');
  clearMark();target=null;
  if(!to||!el.contains(to))return;
  const page=to.dataset.page707;
  if(page&&page!=='more'&&narrow()){
   mark(to);if(displayed!==page){displayed=panes.dataset.view707=page;el.querySelectorAll('[data-page707]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.page707===page)))}
  }
  const node=to.closest('.board707');
  if(node){
   const side=node.dataset.board707,idx=+to.dataset.idx707;
   const plan=propose707(o,ref,side,idx,turn,true);
   if(plan?.drop){for(const i of plan.drop.cells){const cell=node.querySelector(`[data-idx707="${i}"]`);if(cell)mark(cell)}}else mark(to,!!plan);
   target={side,idx};return
  }
  mark(to);target={to:to.dataset.to651,site:to.dataset.site707}
 }
 function scroll(){
  if(!live()||!ghost){clean();return}
  const {x,y}=down,pane=document.elementFromPoint(x,y)?.closest('.reach707,[data-pane707]');
  if(pane){
   const rect=pane.getBoundingClientRect();
   if(pane.scrollHeight>pane.clientHeight){
    const dy=y<rect.top+26?-8:y>rect.bottom-26?8:0;
    if(dy){pane.scrollTop+=dy;update()}
   }
  }
  frame=requestAnimationFrame(scroll)
 }
 function key707(e){
  if(!ghost)return;
  if(e.key.toLowerCase()==='r'&&down.canTurn){e.preventDefault();e.stopPropagation();down.turn=!down.turn;ghost.classList.toggle('turn707',down.turn);update()}
 }
 function start(){
  if(!down||!live()||ghost)return;
  const b=down.button;ghost=document.createElement('div');ghost.className='ghost707';
  ghost.innerHTML=icon707(down.a)+'<strong>'+esc(short707(down.a))+'</strong>';
  ghost.classList.toggle('turn707',down.turn);document.body.append(ghost);b.classList.add('dragged707');panes.classList.add('drag707');
  el.onkeydown=key707;update();scroll()
 }
 const select=e=>{
  const b=e.target.closest('[data-ref651]:not([data-ref651=""])');if(!b||e.button!==0||!e.isPrimary||down)return;
  const ref=b.dataset.ref651,a=read651(o,ref);if(!a)return;
  const [,r]=locate707(o,ref);displayed=o.page707;
  down={button:b,id:e.pointerId,ref,a,canTurn:rotatable707(o,a),turn:(o.pick===ref?o.turn707:null)??r?.turn??false,x:e.clientX,y:e.clientY,touch:e.pointerType==='touch'};
  // Capture on the common ancestor for tab switches, but don't suppress the
  // ordinary click on a stationary pointer.
  if(down.touch)held=setTimeout(()=>{if(down){el.setPointerCapture(down.id);start()}},260)
 };
 el.onpointerdown=select;
 el.onpointermove=e=>{
  if(!down||e.pointerId!==down.id)return;
  if(!ghost){
   if(Math.hypot(e.clientX-down.x,e.clientY-down.y)<7)return;
   if(down.touch&&Math.abs(e.clientY-down.y)>Math.abs(e.clientX-down.x)*1.3){
    const pane=down.button.closest('[data-pane707]');if(pane&&pane.scrollHeight>pane.clientHeight){down.scroll=pane;clearTimeout(held)}
   }
   if(!down.scroll){el.setPointerCapture(e.pointerId);start()}
  }
  if(down.scroll)down.scroll.scrollTop+=down.y-e.clientY;
  down.x=e.clientX;down.y=e.clientY;update()
 };
 el.onpointercancel=()=>{if(down)clean()};
 el.onlostpointercapture=e=>{if(down&&e.target===el)clean()};
 el.onpointerup=e=>{
  if(e.pointerId!==down?.id)return;
  down.x=e.clientX;down.y=e.clientY;update();const {ref,turn,scroll}=down,drop=target,used=!!ghost;
  if(used&&displayed)o.page707=displayed;clean();
  if(!used&&!scroll)return;
  const block=e=>{e.preventDefault();e.stopImmediatePropagation()};el.addEventListener('click',block,{once:true,capture:true});
  setTimeout(()=>{el.removeEventListener('click',block,true);if(!used||!live())return;
   if(!drop)return redraw(true);
   const prev=o.batch;if(o.pick!==ref)o.batch='all';
   if(drop.side)place707(o,ref,drop.side,drop.idx,turn,true);
   else if(drop.site)across707(o,ref,drop.site);
   else if(drop.to)move651(o,ref,drop.to);
   if(o.pick!==ref)o.batch=prev
  },0)
 };
 // Redraw destroys all the child buttons. Don't leave any listener on the
 // persistent window when opening a different screen.
 el.onpointerleave=()=>{if(down&&!ghost&&!down.touch)clean()};
 el.inventory707=()=>{
  clean();el.onpointerleave=el.onpointerdown=el.onpointermove=el.onpointerup=el.onpointercancel=el.onlostpointercapture=null;
  delete el.inventory707
 }
}
document.addEventListener('keydown',e=>{
 if(current()?.id!=='bag'||e.defaultPrevented||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.closest?.('input,select,textarea')||document.querySelector('.ghost707'))return;
 const o=current().arg;
 if(!o.pick)return;
 if(e.key.toLowerCase()==='r'&&rotatable707(o,read651(o,o.pick))){e.preventDefault();e.stopPropagation();rotate707(o,o.pick)}
 else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cancel707(o)}
},true)