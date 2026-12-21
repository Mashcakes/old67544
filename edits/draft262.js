// A drawing is a bounded list of grid operations, not a second inventory.
// Reapply it to the real objects for every quote. Don't restore a draft over
// a different home, moved furniture or a reordered storage bin.
const address262=()=>homeLot().floors246||[homeId()];
const coord262=n=>String.fromCharCode(65+n%11)+(1+Math.floor(n/11));
const tile262=f=>f.i+f.j*11,cell262=n=>({i:n%11,j:Math.floor(n/11)}),validCell262=n=>Number.isInteger(n)&&n>=0&&n<88;
const fixed262=k=>k==='wall'||k==='door',plumbing262=k=>['toilet','shower','shower2','sink','washer'].includes(k);
const service262=k=>plumbing262(k)||k==='stove';
const ref262=(fs,n)=>fs[occupied(fs,n%11,Math.floor(n/11))];
const allowed262=k=>typeof k==='string'&&own(FURN,k)&&k!=='counter';
function legalEdit262(t){
 if(!Array.isArray(t)||t.length!==4)return false;
 const [op,n,a,b]=t;if(!validCell262(n)||!Number.isInteger(b)||b<0||b>7)return false;
 switch(op){
  case 'run':case 'move':return validCell262(a)&&b<4;
  case 'order':return allowed262(a)&&b<4;
  case 'washer':return Number.isInteger(a)&&a>=0&&a<=2&&b<4;
  case 'retrieve':return Number.isInteger(a)&&a>=0&&a<90&&b<4;
  case 'floor':return validCell262(a);
  case 'room':case 'coat':case 'out':return a===0;
  case 'color':return Number.isInteger(a)&&!!paints[a];
  default:return false
 }
}
function readProjects262(g,x){
 if(!x)return;
 const prop=g.property,home=prop.home;
 if(x.fitted262)for(const [id,v] of Object.entries(x.fitted262)){
  const l=L[id];if(!l?.level246||!['house','let'].includes(prop.deeds[l.parent67])||!Array.isArray(v?.fs)||v.fs.length>86)continue;
  const fs=furnitureFrom(v.fs),issue=pathProblems(fs);
  if(fs.length!==v.fs.length||issue.bad.length||issue.cut)continue;
  const stock=arr(v.stock).slice(0,90).flatMap(f=>allowed262(f?.k)?furnitureFrom([{...f,i:0,j:0,r:0}]):[]);
  (prop.fitted262??={})[id]={fs,stock,wall:int(v.wall,0,0,7),tiles:Array.from({length:88},(_,n)=>int(v.tiles?.[n],0,0,7))}
 }
 for(const id of L[home]?.floors246||[home]){
  const d=x.sheets262?.[id];if(!Number.isSafeInteger(d?.base)||!Array.isArray(d.ops)||!d.ops.length||d.ops.length>72||!d.ops.every(legalEdit262))continue;
  (prop.sheets262??={})[id]={base:d.base,ops:d.ops.map(t=>t.slice())}
 }
 if(Array.isArray(x.receipts262))prop.receipts262=x.receipts262.slice(0,8).filter(t=>t&&typeof t.id==='string'&&own(L,t.id)).map(t=>({id:t.id,day:int(t.day,1,1,g.day),cash:int(t.cash,0,0,1e6),mins:int(t.mins,1,1,1440),crew:!!t.crew,permit:!!t.permit,changes:int(t.changes,1,1,256)}))
}
function survey262(id){
 const base=id===homeId(),site=L[id],rm=base?G.room:G.property.fitted262?.[id],fs=roomFurniture(id),stock=rm?.stock||[];
 const floor=base?rm.floor:site.room199?.[1]??0,wall=rm?.wall??site.room199?.[0]??0;
 const tiles=Array.from({length:88},(_,n)=>rm?.tiles?.[n]??site.tiles246?.[n]??floor);
 const shape=fs.map(f=>[f.k,tile262(f),f.r,f.col||'',f.model218||0,f.jot228||0,!!f.bare217]);
 const stamp=crc260(encoder260.encode(JSON.stringify([id,shape,stock.map(f=>[f.k,f.col||'',f.model218||0,f.jot228||0,f.upgrade||0,Math.round(f.condition)]),wall,floor,tiles])));
 return {id,fs,stock,floor,wall,tiles,stamp}
}
function drawEdit262(plan,t){
 if(!legalEdit262(t))return 'Unknown drawing instruction.';
 const {fs,stock}=plan,[action,n,a,r]=t,object=ref262(fs,n);
 const at=(f,m,turn)=>{
  Object.assign(f,cell262(m),{r:turn});
  if(!canPlace(fs,f))return 'Keep '+coord262(m)+' clear of furniture, exterior walls and the entrance.';
  if(fs.length>=86)return 'This floor has reached its fixture limit.';
  fs.push(f);return ''
 };
 const remove=f=>{
  if(!f)return 'Choose an existing piece first.';
  fs.splice(fs.indexOf(f),1);
  if(!fixed262(f.k)&&f.origin262!=null){
   if(stock.length>=90)return 'Clear space in storage first.';
   stock.push(f)
  }
  return ''
 };
 const place=(k,m,b)=>{
  const old=ref262(fs,m);
  if(old&&structure257(old)&&fixed262(k)){
   if(old.k===k&&old.r%2===b%2)return '';
   const result=remove(old);if(result)return result
  }
  return at({k,condition:100,upgrade:0,col:'',...machine218({k})},m,b)
 };
 if(action==='coat'){plan.wall=r;return ''}
 if(action==='room'){
  const zone=room263(fs,n);if(!zone)return 'Pick a floor tile, not a threshold or wall.';
  for(const m of zone.cells)plan.tiles[m]=r;
  return ''
 }
 if(action==='floor'){
  const b=cell262(n),end=cell262(a);
  for(let j=Math.min(b.j,end.j);j<=Math.max(b.j,end.j);j++)for(let i=Math.min(b.i,end.i);i<=Math.max(b.i,end.i);i++)plan.tiles[i+11*j]=r;
  return ''
 }
 if(action==='out')return remove(object);
 if(action==='color'){
  if(!object)return 'Select the piece you want to refinish.';object.col=paints[a];return ''
 }
 if(action==='run'){
  const lo=Math.min(n,a),hi=Math.max(n,a),vertical=lo===hi?r%2:lo%11===hi%11;
  if(!vertical&&Math.floor(lo/11)!==Math.floor(hi/11))return 'Choose the same row or column to finish this wall.';
  for(let m=lo;m<=hi;m+=vertical?11:1){const reason=place('wall',m,+vertical);if(reason)return reason}return ''
 }
 if(action==='move'){
  if(!object)return 'That piece has moved.';fs.splice(fs.indexOf(object),1);return at(object,a,r)
 }
 if(action==='washer')return at({k:'washer',model218:a,lint218:0,upgrade:0,condition:100,col:''},n,r);
 if(action==='retrieve')return stock[a]?at(stock.splice(a,1)[0],n,r):'That piece is no longer in storage.';
 return place(a,n,r)
}
function plan262(base,ops){
 const list=base.fs.concat(base.stock).map((f,i)=>({...f,origin262:i})),n=base.fs.length;
 const plan={fs:list.slice(0,n),stock:list.slice(n),wall:base.wall,tiles:base.tiles.slice(),base};
 for(const step of ops){const error=drawEdit262(plan,step);if(error)return {error}}
 return plan
}
// Find the actual walkable side of each fixture and preserve the search tree
// for the route overlay. Tiles in an enclosed space can be fixed in a later
// edit (e.g. a doorway), but the room cannot be commissioned in that state.
function access262(plan){
 const fs=plan.fs,at=Array.from({length:88},(_,n)=>ref262(fs,n));
 const pass=n=>validCell262(n)&&(!at[n]||floorPass(at[n]));
 const queue=[82],prev=new Map([[82,-1]]),edge=new Map(),danger=new Set();
 for(let i=0;i<queue.length;i++){
  const n=queue[i];
  for(const m of [n-11,n+11,n%11?n-1:-1,n%11<10?n+1:-1]){
   if(!validCell262(m)||prev.has(m))continue;
   if(pass(m)){queue.push(m);prev.set(m,n)}else if(!edge.has(at[m]))edge.set(at[m],n)
  }
 }
 for(let n=0;n<88;n++)if(pass(n)&&!prev.has(n))danger.add(n);
 const cut=danger.size,blocked=fs.filter(f=>!structure257(f)&&!floorPass(f)&&!edge.has(f));
 for(const f of blocked)danger.add(tile262(f));
 const pinch=(fs,f)=>{
  const n=tile262(f),h=f.r%2?1:11;
  return (h===1&&(f.i===0||f.i===10))||[n-h,n+h].some(m=>{const hit=ref262(fs,m);return !validCell262(m)||hit&&!floorPass(hit)})
 };
 for(const f of fs)if(f.k==='door'&&pinch(fs,f)){
  const old=plan.base.fs[f.origin262];if(!old||tile262(old)!==tile262(f)||old.r!==f.r||!pinch(plan.base.fs,old))danger.add(tile262(f))
 }
 let why=blocked.length?'No access to '+objectName(blocked[0])+' at '+coord262(tile262(blocked[0]))+'.':cut?'A partition cuts off '+cut+' '+(cut===1?'tile':'tiles')+'. Add a doorway.':danger.size?'Keep both sides of the doorway clear.':'';
 const service=inspection263(plan,danger);if(!why)why=service;
 if(!why&&plan.base.fs.some(f=>f.k==='toilet')&&!fs.some(f=>f.k==='toilet'))why='Keep a toilet on this bathroom floor.';
 if(!why&&fs.some(f=>f.k==='toilet')&&!fs.some(f=>f.k==='sink'))why='A bathroom needs a sink on this floor.';
 const path=n=>{const route=[];let m=pass(n)?n:edge.get(at[n]);while(prev.has(m)){route.push(m);m=prev.get(m)}return route};
 return {why,danger,path,space:prev.size}
}
function quote262(plan,hire){
 const {base,fs,stock}=plan,mark=new Set(),items=[],installed=new Set(),out=[],touched=[],finish263={};
 let materials=0,hauling=0,rough=0,work=0,utility=0,structural=0,target=null,finish=0;
 const touch=(f,description,mins,cost=0)=>{
  if(!target||fixed262(f.k))target=f;
  touched.push(f);const [w,h]=furnSize(f);
  for(let i=0;i<w;i++)for(let j=0;j<h;j++)mark.add(tile262(f)+i+11*j);
  items.push([description+' · '+objectName(f),coord262(tile262(f)),cost]);work+=mins;
 };
 for(const f of fs){
  const old=base.fs[f.origin262],source=old||base.stock[f.origin262-base.fs.length];
  if(old)installed.add(old);
  const fixed=fixed262(f.k),connected=service262(f.k),moved=!old||tile262(f)!==tile262(old)||f.r!==old.r;
  if(moved){
   const cost=source?0:price218(f);materials+=cost;
   if(fixed){structural++;if(old&&tile262(old)!==tile262(f)){hauling+=9;work+=12;mark.add(tile262(old))}}
   if(connected){
    // Use the nearest existing service run; extra pipe or cable costs more.
    let span=13;for(const t of base.fs)if(service262(t.k)&&plumbing262(t.k)===plumbing262(f.k))span=Math.min(span,abs(t.i-f.i)+abs(t.j-f.j));
    rough+=29+span*7;utility++
   }
   touch(f,source?old?'Move':'Unpack':'Install',fixed?16:connected?29:FURN[f.k][2]>1?12:6,cost)
  }
  if(f.col&&f.col!==source?.col){touch(f,'Refinish',7,6);materials+=6}
 }
 for(const f of base.fs)if(!installed.has(f)){
  const demo=fixed262(f.k);if(demo){hauling+=9;structural++}
  if(service262(f.k)){rough+=23;utility++}
  out.push(f);touch(f,demo?'Demolish':'Store',demo?12:service262(f.k)?15:6)
 }
 for(let n=0;n<88;n++)if((plan.tiles[n]<0?base.floor:plan.tiles[n])!==(base.tiles[n]<0?base.floor:base.tiles[n])){finish++;mark.add(n);finish263[n]=plan.tiles[n]}
 if(finish){materials+=finish*3;work+=9+finish*2;items.push(['Replace flooring',finish+(finish===1?' tile':' tiles'),finish*3])}
 if(plan.wall!==base.wall){materials+=55;work+=43;items.push(['Paint room','Walls',55])}
 const licensed=!!(structural||utility),permit=(structural?24:0)+(utility?33:0),crew=!!hire||licensed;
 const labor=crew&&work?36+Math.ceil(work*.73):0,mins=work?Math.ceil((crew?18+work*.54:work*(1.45-.046*p.skills.mechanic))/5)*5:0;
 const total=materials+rough+hauling+permit+labor;
 if(!target)target={k:'plant',r:0,...cell262([...mark][0]??60)};
 return {items,mark,target,out,touched,materials,rough,utility,structural,hauling,permit,crew,licensed,labor,mins,total,stock:stock.length,finish263}
}