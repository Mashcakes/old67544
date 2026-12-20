// Collision broad phase. Neighbors are looked up by the actual road position
// rather than the address grid (which is wrong on bends and at junctions).
const cell139=q=>Math.floor(q.x/32)*256+Math.floor(q.z/32);
function indexSet139(){
 const table=new Map(),used=[],scratch=[];
 function add(q){
  const i=cell139(q);let b=table.get(i);
  if(!b){b=[];table.set(i,b)}
  if(!b.length)used.push(b);b.push(q)
 }
 return {add,moved(q,k){
  if(k===cell139(q)||q.removed)return;
  const old=table.get(k),i=old?.indexOf(q)??-1;if(i>=0){old.splice(i,1);add(q)}
 },around(x,z,r){
  scratch.length=0;
  const bottom=Math.floor((z-r)/32),top=Math.floor((z+r)/32),right=Math.floor((x+r)/32);
  for(let i=Math.floor((x-r)/32);i<=right;i++)for(let j=bottom;j<=top;j++){
   const b=table.get(i*256+j);if(b)for(let n=0;n<b.length;n++)scratch.push(b[n])
  }
  return scratch
 },clear(){for(const b of used)b.length=0;used.length=scratch.length=0}}
}
const cars139=indexSet139(),crowd139=indexSet139();let indexed139=false;
function index139(peopleToo){
 for(const c of G.cars)if(!c.removed)cars139.add(c);
 for(const c of police)if(!c.removed&&!G.cars.includes(c))cars139.add(c);
 if(peopleToo)for(const g of [G.officers||[],walkers,Object.values(G.people)])for(const a of g)if(!a.lot&&!a.ride&&!(a===p&&live134()))crowd139.add(a);
 indexed139=true
}
function clear139(){indexed139=false;cars139.clear();crowd139.clear()}
