// Normalized positions, with only known shortcut names admitted on load.
function readLayout546(x){
 const m=x?.layout546;if(!m||typeof m!=='object')return {};
 const result={};for(const k of ['files','cloud','system','jotpad','shell270','weather',...Object.keys(pcTitles)]){
  const p=m[k];if(Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))result[k]=p.map(n=>cl(n,0,1))
 }
 return Object.keys(result).length?{layout546:result}:{}
}
function layoutPanel546(u){
 const a=u.data;
 const reset=()=>{delete a.layout546;delete a.sx268;delete a.sy268;saveTimer=38;redraw(true)};
 return `<div class="arrange546"><p>Drag shortcuts or the weather widget to move them. Drop one shortcut on another to swap them.</p>${btn('Reset positions',reset,'small',!a.layout546&&a.sx268==null,'reset')}</div>`
}
function device546(u){
 const a=u.data,m=memory270(u,workspace83()?.arg.device83===u.id?workspace83().arg:{windows83:{}});
 return group371('Desktop layout',esc(specLine269(u))+' · '+(m.free/1000).toFixed(1)+' GB available',
  toggle('Desktop shortcuts',a.icons170!==false,v=>{a.icons170=v;saveTimer=38})+toggle('Weather widget',a.forecast170!==false,v=>{a.forecast170=v;saveTimer=38})+layoutPanel546(u))
}
// Build a fresh view of the same slots when the player resizes the browser.
// Do not mutate saved coordinates until they actually drop an item.
function bindLayout546(){
 const desk=$('desktop83'),area=desk.querySelector('.workarea83'),grid=area.querySelector('.icons83'),u=handUnit(true);
 const nodes=[...grid.querySelectorAll('[data-item546]')],weather=area.querySelector('.weather83');
 const fruit=desk.classList.contains('fruit83');grid.classList.add('grid546');
 let cells=[],drag=null,marker,positions=new Map();
 const put=(el,x,y)=>{el.style.left=x+'px';el.style.top=y+'px'};
 function populate(){
  const w=area.clientWidth,h=area.clientHeight;if(!w||!h)return;
  const layout=u.data.layout546||{},small=w<825||h<450;
  grid.classList.toggle('compact546',small);
  const nx=Math.max(1,Math.floor((w-10)/(small?76:94))),ny=Math.max(1,Math.floor((h-12)/(small?83:88)));
  const col=(w-10)/nx,row=(h-12)/ny;
  const widget=weather?.offsetWidth&&weather.offsetHeight;
  if(widget){
   const [x,y]=layout.weather||[small||fruit?.017:.983,small?.968:.033];
   put(weather,4+x*Math.max(0,w-weather.offsetWidth-8),4+y*Math.max(0,h-weather.offsetHeight-8))
  }
  cells=[];positions=new Map();
  for(let j=0;j<nx*ny;j++){
   const i=small?j%nx:fruit?nx-1-Math.floor(j/ny):Math.floor(j/ny),k=small?Math.floor(j/nx):j%ny;
   const x=5+col*(i+.5),y=6+row*(k+.5),cell={x,y,rx:i/Math.max(1,nx-1),ry:k/Math.max(1,ny-1)};
   cell.blocked=widget&&Math.abs(weather.offsetLeft+weather.offsetWidth*.5-x)<(weather.offsetWidth+col)*.5&&Math.abs(weather.offsetTop+weather.offsetHeight*.5-y)<(weather.offsetHeight+row)*.5;
   cells.push(cell)
  }
  // On very short screens use the existing compact launcher layout rather
  // than hiding installed software below a fixed-height desktop.
  const enough=cells.length>=nodes.length;grid.classList.toggle('grid546',enough);
  if(!enough){for(const el of nodes)el.removeAttribute('style');return}
  if(cells.filter(c=>!c.blocked).length<nodes.length)for(const c of cells)c.blocked=false;
  const place=(el,cell)=>{cell.owner=el;positions.set(el,cell);put(el,cell.x-el.offsetWidth*.5,cell.y-el.offsetHeight*.5)};
  for(const el of nodes){
   const p=layout[el.dataset.item546];if(!p)continue;
   const cell=cells.filter(c=>!c.owner&&!c.blocked).sort((a,b)=>(a.rx-p[0])**2+(a.ry-p[1])**2-(b.rx-p[0])**2-(b.ry-p[1])**2)[0];place(el,cell)
  }
  for(const el of nodes)if(!positions.has(el))place(el,cells.find(c=>!c.owner&&!c.blocked))
 }
 const nearest=(x,y)=>cells.filter(c=>!c.blocked).reduce((a,b)=>!a||(x-b.x)**2+(y-b.y)**2<(x-a.x)**2+(y-a.y)**2?b:a,null);
 const move=(el,cell)=>{
  const old=positions.get(el);if(!cell||!old||old===cell)return;
  const layout=u.data.layout546??={};
  // Moving one icon into a gap should not compact the rest of the desk.
  for(const [node,p] of positions)layout[node.dataset.item546]??=[p.rx,p.ry];
  if(cell.owner)layout[cell.owner.dataset.item546]=[old.rx,old.ry];
  layout[el.dataset.item546]=[cell.rx,cell.ry];saveTimer=38;populate()
 };
 for(const el of [...nodes,...(weather?[weather]:[])]){
  const widget=el===weather;let blockClick=false;
  el.addEventListener('click',e=>{if(blockClick&&e.detail){blockClick=false;e.preventDefault();e.stopImmediatePropagation()}},true);
  el.oncontextmenu=e=>e.preventDefault();
  el.onpointerdown=e=>{
   if(drag||e.button!==0||!widget&&!positions.has(el))return;
   blockClick=false;el.setPointerCapture(e.pointerId);
   drag={el,id:e.pointerId,sx:e.clientX,sy:e.clientY,left:el.offsetLeft,top:el.offsetTop}
  };
  el.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
   if(!blockClick&&dx*dx+dy*dy<36)return;
   blockClick=true;el.classList.add('drag546');
   const x=cl(drag.left+dx,4,area.clientWidth-el.offsetWidth-4),y=cl(drag.top+dy,4,area.clientHeight-el.offsetHeight-4);
   put(el,x,y);if(widget)return;
   const slot=drag.slot=nearest(x+el.offsetWidth*.5,y+el.offsetHeight*.5);if(!slot)return;
   if(!marker){marker=document.createElement('i');marker.className='drop546';area.append(marker)}
   put(marker,slot.x,slot.y)
  };
  el.onpointercancel=el.onlostpointercapture=el.onpointerup=e=>{
   if(drag?.id!==e.pointerId)return;
   const item=drag;drag=null;el.classList.remove('drag546');marker?.remove();marker=null;
   if(!blockClick)return;
   if(e.type==='pointerup'){
    if(widget){const a=u.data.layout546??={};a.weather=[(el.offsetLeft-4)/Math.max(1,area.clientWidth-el.offsetWidth-8),(el.offsetTop-4)/Math.max(1,area.clientHeight-el.offsetHeight-8)];saveTimer=38}
    else move(el,item.slot)
   }
   populate()
  };
  if(!widget)el.onkeydown=e=>{
   const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],a=positions.get(el);
   if(!e.shiftKey||!dir||!a)return;e.preventDefault();e.stopPropagation();
   move(el,nearest(a.x+dir[0]*el.offsetWidth,a.y+dir[1]*el.offsetHeight))
  }
 }
 populate();area.reflow546=()=>{if(!drag)populate()}
}
// Resize the window, not the simulated screen or the page. The original
// app stack remains the owner of the form fields, RAM usage and focus.
function frame546(w,frame,area,cap){
 const corner=document.createElement('i');corner.className='grip546';corner.title='Drag to resize';frame.append(corner);
 let down=null,ghost=null;
 const size=(width,height)=>{
  frame.style.maxWidth=frame.style.maxHeight='none';frame.style.width=width+'px';frame.style.height=height+'px'
 };
 const place=(x,y)=>{
  const gap=Math.max(0,(area.clientWidth-frame.offsetWidth)*.5-3),dy=Math.max(0,(area.clientHeight-frame.offsetHeight)*.5-3);
  w.x=cl(x,-gap,gap);w.y=cl(y,-dy,dy);frame.style.transform=`translate(${w.x}px,${w.y}px)`
 };
 const update=frame.reflow546=()=>{
  if(w.zoom)return;
  if(w.width546)size(Math.min(area.clientWidth-6,w.width546),Math.min(area.clientHeight-6,w.height546));
  place(w.x||0,w.y||0)
 };
 update();
 for(const handle of [corner,cap]){
  handle.onpointerdown=e=>{
   if(w.zoom||down||e.target.closest('button')||e.button!==0)return;
   handle.setPointerCapture(e.pointerId);
   down={id:e.pointerId,x:e.clientX,y:e.clientY,area:area.getBoundingClientRect(),r:frame.getBoundingClientRect(),left:w.x,top:w.y}
  };
  handle.onpointermove=e=>{
   if(down?.id!==e.pointerId)return;
   const {area:b,r}=down,dx=e.clientX-down.x,dy=e.clientY-down.y;
   if(handle===corner){
    const width=cl(r.width+dx,Math.min(422,r.width),b.right-r.left-3),height=cl(r.height+dy,Math.min(273,r.height),b.bottom-r.top-3);
    size(w.width546=width,w.height546=height);place(down.left+(width-r.width)*.5,down.top+(height-r.height)*.5);return
   }
   place(down.left+dx,down.top+dy);
   const snap=e.clientY<b.top+12?'full':b.width>=895?(e.clientX<b.left+13?'left':e.clientX>b.right-13?'right':''):'';
   if(snap===down.snap||dx*dx+dy*dy<25&&!down.snap)return;
   down.snap=snap;ghost?.remove();if(snap){ghost=document.createElement('div');ghost.className='snap546 '+snap;area.append(ghost)}
  };
  handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=e=>{
   if(down?.id!==e.pointerId)return;
   const snap=down.snap;down=null;ghost?.remove();ghost=null;
   if(!snap||e.type!=='pointerup')return;
   if(snap==='full'){w.zoom=true;redraw(true);return}
   w.width546=area.clientWidth*.5-6;w.height546=area.clientHeight-6;w.x=(snap==='left'?-.25:.25)*area.clientWidth;w.y=0;update()
  }
 }
}
window.addEventListener('resize',()=>{const a=$('desktop83')?.querySelector('.workarea83');if(a){a.reflow546?.();a.querySelector('.window83')?.reflow546?.()}})
