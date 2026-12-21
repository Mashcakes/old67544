const cell314=q=>({i:cl(Math.floor(q.x/TILE+COLS/2),0,COLS-1),j:cl(Math.floor(q.z/TILE+ROWS/2),0,ROWS-1)});
function freeStart314(a){
 // Only repair embedded spawns (older saved positions and moved objects).
 if(!indoorBlocked(a.x,a.z,.309,a.lot)||a.lot==='motorRoom212')return;
 for(const r of [.045,.145,.29,.54,.76,1.09,1.42])for(let n=0;n<16;n++){
  const x=a.x+r*cos(n*PI/8),z=a.z+r*sin(n*PI/8);
  if(!indoorBlocked(x,z,.323,a.lot)){a.x=x;a.z=z;return}
 }
 Object.assign(a,freeIndoor(a.x,a.z,a.lot))
}
function simplify314(a,path,room){
 const out=[];let first=0,last=a;
 while(first<path.length){
  let j=path.length-1;
  while(j>first&&!footSegment(last,path[j],room,.348))j--;
  const b=path[j];
  if(dist(last,b)>.012){out.push(b);last=b}
  first=j+1
 }
 return out
}
function roomPath(a,f,end=null,target=null,near=false){
 const room=a.lot,origin=cell314(a),frontier=[],visited=new Set();
 const [w,d]=end?[1,1]:furnSize(f),special=['county','station','benchHall','motorRoom212'].includes(room);
 let chosen,score=Infinity;
 function enqueue(i,j,prev){
  const k=i+j*COLS;
  if(i<0||j<0||i>=COLS||j>=ROWS||visited.has(k))return;
  const v={i,j,...cellCenter(i,j),prev};
  if(indoorBlocked(v.x,v.z,.317,room)){visited.add(k);return}
  if((!prev||special)&&!footSegment(prev||a,v,room,.309))return;
  frontier.push(v);visited.add(k)
 }
 enqueue(origin.i,origin.j);
 if(!frontier.length)for(const [x,z] of neighbors147)enqueue(origin.i+x,origin.j+z);
 for(let n=0;n<frontier.length;n++){
  const v=frontier[n],i=v.i,j=v.j;
  const goal=end?i===end.i&&j===end.j:Math.max(f.i-i,0,i-f.i-w+1)+Math.max(f.j-j,0,j-f.j-d+1)<=1;
  if(goal){chosen=v;break}
  if(near&&target){const delta=dist(v,target);if(delta<score){score=delta;chosen=v}}
  enqueue(i+1,j,v);enqueue(i-1,j,v);enqueue(i,j+1,v);enqueue(i,j-1,v)
 }
 if(!chosen)return null;
 const path=[];
 if(target&&!indoorBlocked(target.x,target.z,.318,room)&&footSegment(chosen,target,room,.316))path.push(coords(target));
 for(let v=chosen;v;v=v.prev)path.push(coords(v));
 return simplify314(a,path.reverse(),room)
}
function toFloor314(a,t,near=false){
 const lot=a.lot;
 if(footSegment(a,t,lot,.32))return dist(a,t)<.021?[]:[coords(t)];
 if(lot==='motorRoom212')return footPath(a,t,lot);
 const end=cell314(t),center=cellCenter(end.i,end.j);
 // A click grazed the collision margin. Walk to clear floor inside that
 // cell, never silently substitute a point on the opposite side of a wall.
 const path=roomPath(a,null,end,t,near);
 if(!path)return null;
 const last=path.at(-1)||a;
 if(near&&dist(last,t)>.38&&!indoorBlocked(center.x,center.z,.315,lot)&&dist(a,t)<=dist(last,t)+.08)return [];
 return path
}
function walkTo314(t,retry=0){
 if(p.q.length&&!seat244()){if(!retry)toast('Finish or cancel the current action first.');return true}
 let path;
 if(p.lot){
  freeStart314(p);path=toFloor314(p,t);
  if(!path){toast('No clear path. Check the doorway.');return true}
 }else{
  if(inSurf()||swimming())path=[coords(t)];
  else{
   const points=footPath(p,t);
   if(!points?.length||dist(points.at(-1),t)>.53)return false;
   path=simplify314(p,points,'')
  }
 }
 if(seat244())stand198();
 const end=coords(t);walkTarget=null;stride113=null;
 for(const node of path.reverse())walkTarget={...node,tap314:end,retry314:retry,next127:walkTarget};
 return true
}
