function floorLink67(){
 const l=L[p.lot],root=house246(l);if(!l||inBay212())return '';
 const link=(id,up)=>{
  const target=L[id];if(!target||up&&!hasAccess(l))return '';
  return tile('home',up?'Upstairs':'Downstairs',target.level246?(target.level246+1)+'F · '+esc(target.short):'Main floor · Street exit',up?up246:stairs67,'',!!p.q.length)
 };
 return link(l.down246||l.parent67,false)+link(l.up67,true)+floorCard246(root)
}
function stairs67(){const l=L[p.lot];if(l)climb246(l.down246||l.parent67||l.up67)}
function up246(){climb246(L[p.lot]?.up67)}
function stairPath246(a){
 // Follow the doors in the same build grid that was checked at placement.
 const goal={i:5,j:7,k:'door',r:0},path=roomPath(a,goal,goal);
 return path?path.concat(door):footPath(a,door,a.lot)
}
function climb246(id,arrive){
 const l=L[p.lot],end=L[id],root=house246(l);
 if(!l||!end||l===end||!root?.floors246?.includes(id)||!l.floors246||inBay212())return;
 const step=Math.sign(end.level246-l.level246),up=step>0;
 const dest=L[root.floors246[l.level246+step]];if(!dest)return;
 if(up&&!hasAccess(l)||G.heat||p.q.length||G.rideJob||G.access?.forced)return toast('The stairs aren’t available right now.');
 const subject=p,title=up?'Upstairs':'Downstairs',target=dest.level246?(dest.level246+1)+'F · '+dest.short:'1F · Main floor';
 livedStep('listen',title,1/60,0,null,{stairs67:true,direction246:step,title,seconds:1.63,category:'solo',parts:['To the stairs',title,target]},()=>{
  if(p!==subject||p.lot!==l.id||G.heat||up&&!hasAccess(l))return;
  doorway157();Sound.play('move');p.lot=dest.id;G.access={...G.access,id:p.lot};guests=[];residentSteps.clear();Object.assign(p,door);camYaw=p.a=0;walkTarget=null;jump=jumpV=0;
  syncPerspective();populateRoom();syncNPCs(true);hudTimer=0;saveTimer=38;
  if(dest!==end){if(!ui.length&&!p.q.length)climb246(id,arrive);return}
  if(arrive){if(!ui.length&&!p.q.length)arrive()}else toast(target)
 })
}
function stairPose246(a,q){
 const t=q.elapsed,u=cl(t/q.total,0,1),pacing=cl((u-.32)/.68,0,1),up=q.live.direction246>0,side=L[a.lot]?.wing246||1,turn=up?-side:side;
 const go=easeBody(cl(u/.34,0,1)),x=turn*pacing*2.79;
 return {x,y:(up?1:-1)*Math.max(0,pacing-.22)*1.271,z:door.z+go*1.21,a:PI-turn*PI*.5*easeBody(cl((u-.17)*4,0,1)),drop:0,bend:0,tilt:.04,roll:0,move:.83,eyesShut:false,kind:'walk',u,t,beat:sin(t*8),ease:1,f:null,other:false,action:'walk',sit:0}
}