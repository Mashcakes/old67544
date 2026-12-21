function starterFloor(){return Array.from({length:88},(_,n)=>{let i=n%11,j=Math.floor(n/11);return i>=8&&j<=2?5:i>=4&&i<=7&&j<=2?4:i<4&&j<=2?3:-1})}
function kitchenTable(){
 for(const side of [-1,1]){
  const x=side*.68;
  flat(x,.836,0,.776,.564,'#547570');disc(x,.844,0,.217,.217,'#fff3d9',16);
  disc(x,.851,0,.181,.181,'#d4cfb3',16);cylinder(x+.227,.84,-.269,.08,.19,'#f7be66',8);
  box(x,.413,.56,.49,.084,.32,'#886144');box(x,.461,.564,.472,.08,.31,'#ebbb7e');
  for(let i of [-1,1])box(x+.18*i,.04,.59,.061,.393,.066,'#674c39')
 }
 cylinder(0,.833,0,.109,.189,'#e5cead',8,.135);
 for(let i=0;i<6;i++)link([0,1,0],[.14*sin(i),1.122+.12*sin(i*7),.16*cos(i)],.059,'#528658',.019,5)
}
function homeWindows(w,d){
 if(CAM.eye[2]<-1.45)return;
 const evening=G.h<7||G.h>=19,pane=evening?'#415072':'#8ac8cf',z=-d*.5+.118;
 for(let x of [-5.2,.72,5.13]){
  box(x,1.31,z,2.65,1.43,.093,'#f8e1bf');box(x,1.39,z+.052,2.49,1.27,.039,pane,.24);
  for(let i=0;i<7;i++){const h=.17+.34*abs(sin(i*47+x));box(x+(i-3)*.349,1.392,z+.078,.339,h,.019,evening?'#2c314b':'#7098a6');if(evening)box(x+(i-3)*.349,1.481,z+.095,.086,.061,.025,'#ffd691',.65)}
  for(let i of [-1,1]){box(x+i*.45,1.35,z+.09,.057,1.34,.043,'#fff3da');box(x+i*1.28,1.21,z+.112,.197,1.54,.084,'#815751')}
  box(x,1.24,z+.145,2.88,.094,.26,'#936851')
 }
 if(CAM.eye[0]<1.6){const X=w*.5-.16;box(X,1.08,2.21,.09,1.56,2.06,'#654735');box(X-.055,1.17,2.21,.04,1.37,1.88,'#ffe9bc');for(let i=0;i<5;i++)box(X-.09,1.24,2.9-i*.339,.048,.22+.88*(sin(i*.71)*.5+.5),.338,['#42788c','#d3794e','#ecb369','#4f7772','#243953'][i])}
}
function spacedPoint(q,lot,self){
 const rest=[p,...guests,...people()].filter(a=>a!==self&&a.lot===lot&&!a.dead&&!a.gone&&!a.ride);
 const available=t=>dist(t,door)>1.26&&rest.every(a=>dist(t,a)>.98)&&!indoorBlocked(t.x,t.z,.31,lot);
 if(available(q))return q;
 let best=null,bounds=Infinity;for(let i=0;i<11;i++)for(let j=0;j<8;j++){
  const pt=cellCenter(i,j),d=dist(pt,q);if(d<bounds&&available(pt)){best=pt;bounds=d}
 }
 return best||freeIndoor(q.x,q.z,lot)
}
function guestPosition(role,x,z,lot){
 let front=role==='Staff'&&roomFurniture(lot).find(f=>f.k==='counter'||['case','faculty','dispatch','stylist','hiring'].includes(f.prop));
 if(front){let a=furnPos(front);x=a.x;z=a.z+(front.j<1?TILE:-TILE)}
 return spacedPoint(freeIndoor(x,z,lot),lot,null)
}
const floorPass=f=>['rug','door'].includes(f.k);
// A single flood from the entry checks usable edges of every object. Walls
// need no service edge, but must never trap a resident behind them.
function pathProblems(fs){
 const reach=new Set([82]),q=[82],map=Array(88).fill(-1);
 fs.forEach((f,k)=>{if(floorPass(f))return;const [w,h]=furnSize(f);for(let i=0;i<w;i++)for(let j=0;j<h;j++)map[f.i+i+(f.j+j)*11]=k});
 let seen=new Set();
 while(q.length){const n=q.pop();for(const m of [n-11,n+11,n%11?n-1:-1,n%11<10?n+1:-1]){
  if(m<0||m>=88||reach.has(m))continue;
  if(map[m]>=0){seen.add(map[m]);continue}reach.add(m);q.push(m)
 }}
 const bad=fs.filter((f,i)=>!floorPass(f)&&!['wall','divider'].includes(f.k)&&!seen.has(i));
 return {bad,cut:map.reduce((s,k,n)=>s+Number(k===-1&&!reach.has(n)),0)}
}
let placementIssue='';
function placeOK(fs,f,except=-1){
 placementIssue='Keep furniture inside the plan, off other pieces and clear of the doorway.';
 if(!canPlace(fs,f,except))return false;
 const next=fs.slice();if(except>=0)next[except]=f;else next.push(f);
 const a=pathProblems(next);
 if(a.bad.length||a.cut){const old=pathProblems(fs);
  if(a.cut>old.cut||a.bad.length>old.bad.length||a.bad.includes(f)){
   placementIssue=a.bad.length?'Leave a path to the '+FURN[a.bad[0].k][0].toLowerCase()+'.':'Keep all free tiles connected to the entrance.';return false
  }
 }
 placementIssue='';return true
}
function buildPiece(){const b=build,s=G.room.stock[b.stock],f=G.room.fs[b.sel],k=s?.k||b.k||f?.k;return k&&b.tab!=='decor'?{k,r:b.rot}:null}
const floorStyle=(i,j,w,h)=>`left:${i/11*100}%;top:${j/8*100}%;width:${w/11*100}%;height:${h/8*100}%`;
function renderFloorPlan(b,rm){
 let grid=rm.tiles.map((k,n)=>{
  const i=n%11,j=Math.floor(n/11),f=rm.fs[occupied(rm.fs,i,j)],entry=i===5&&j>=6;
  let label=(f?FURN[f.k][0]:entry?'Entrance':'Free space')+' · '+String.fromCharCode(65+i)+(j+1);
  return `<button data-cell="${n}" class="cell ${entry?'door':''}" style="background-color:${floors[k<0?rm.floor:k]}" aria-label="${label}" title="${label}" ${action(()=>buildCell(i,j))}>${entry&&j===7?ic('exit',18):''}</button>`
 }).join('');
 let objects=rm.fs.map((f,i)=>{
  const [w,h]=furnSize(f),d=FURN[f.k];
  return `<span aria-hidden="true" data-piece="${i}" class="footprint fp-${f.k} ${b.sel===i?'picked':''}" style="${floorStyle(f.i,f.j,w,h)};--piece:${f.col||({bed:'#6792a5',bed2:'#8b6a96',rug:'#8f564b',shower:'#598591',sofa:'#bb694f',plant:'#507968',table:'#9c6341',divider:'#927f70',stove:'#68778a'})[f.k]||'#515263'}">${ic(d[7],18)}<i class="front dir-${f.r}"></i></span>`
 }).join('');
 return grid+objects+'<span id="placement-shadow" hidden></span>'
}
function buildCatalogue(b){
 let groups={all:'All furniture',living:'Living & leisure',daily:'Bed, bath & kitchen',office:'Work & exercise',decor:'Walls & decor'};
 const group=k=>['bed','bed2','shower','shower2','toilet','washer','sink','coffeemaker','stove','fridge','table','crib','vanity'].includes(k)?'daily':['plant','lamp','divider','mirror','wall','door','rug','aquarium'].includes(k)?'decor':['easel','bench','weights','bike','desk','yoga','garden'].includes(k)?'office':'living';
 return select('Category',b.group||'all',groups,v=>{b.group=v;b.k='';b.sel=-1;redraw(true)})+`<div id="catalog">${Object.entries(FURN).filter(([k])=>k!=='counter'&&(!b.group||b.group==='all'||b.group===group(k))).map(([k,d])=>btn(`<span>${d[0]}<small>${money(d[1])} <em>${d[2]}×${d[3]}</em></small></span>`,()=>{b.k=b.k===k?'':k;b.sel=-1;b.stock=-1;b.rot=0;redraw(true);if(matchMedia('(max-width:710px)').matches)$('panel').scrollTop=0},'small '+(b.k===k?'selected':''),false,d[7])).join('')}</div>`
}
function bindFloorPlan(){
 const el=$('plan'),ghost=$('placement-shadow'),hint=$('plan-hint'),fs=G.room.fs,b=build;let dragStart=null;
 const cell=e=>{let r=el.getBoundingClientRect();return [Math.floor((e.clientX-r.left)/r.width*11),Math.floor((e.clientY-r.top)/r.height*8)]};
 function clear(){ghost.hidden=true;hint.textContent='11 × 8 tiles';el.classList.remove('dragging')}
 function hover(e){
  let [i,j]=cell(e);let obj=buildPiece(),sel=b.sel;
  if(dragStart?.moving){sel=dragStart.sel;obj=fs[sel];i-=dragStart.dx;j-=dragStart.dy}
  if(!obj||b.tab==='decor'){let f=fs[occupied(fs,i,j)];hint.textContent=f?FURN[f.k][0]:'11 × 8 tiles';return}
  const [w,h]=furnSize(obj);let ok=placeOK(fs,{...obj,i,j},sel);ghost.hidden=false;ghost.style.cssText=floorStyle(i,j,w,h);ghost.className=ok?'fits':'blocked';hint.textContent=(ok?'Fits':'Blocked')+' · '+w+' × '+h;
 }
 el.onpointerdown=e=>{
  if(b.k||b.stock>=0||b.tab==='decor'||e.button!==0)return;
  let [i,j]=cell(e),sel=occupied(fs,i,j),f=fs[sel];if(!f)return;
  dragStart={x:e.clientX,y:e.clientY,sel,dx:i-f.i,dy:j-f.j}
 };
 el.onpointermove=e=>{
  if(dragStart&&!dragStart.moving&&Math.hypot(e.clientX-dragStart.x,e.clientY-dragStart.y)>6){dragStart.moving=true;el.setPointerCapture(e.pointerId);el.classList.add('dragging')}
  hover(e)
 };
 el.onpointercancel=el.onpointerleave=()=>{dragStart=null;clear()};
 el.onpointerup=e=>{
  let from=dragStart;dragStart=null;if(!from?.moving)return;
  let [i,j]=cell(e),f=fs[from.sel],moved={...f,i:i-from.dx,j:j-from.dy};clear();
  if(!placeOK(fs,moved,from.sel)){toast(placementIssue);return}
  if(f.i!==moved.i||f.j!==moved.j){buildRemember();fs[from.sel]=moved;safeRoom()}
  b.sel=from.sel;b.rot=f.r;b.col=f.col||paints[5];redraw(true)
 }
}
