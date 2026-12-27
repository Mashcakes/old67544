// Choose a route only when the officer has another task, not every frame.
// The cell door is a destination on the public side, not a path through it.
function open512(a,q){
 return q.x<=1.64&&!indoorBlocked(q.x,q.z,.315,a.lot,true)&&dist(q,p)>.71
}
function route512(a,i,j){
 const origin=cell314(a),seen=new Set(),queue=[];
 function add(x,z,prev){
  const k=z*COLS+x;if(x<0||x>=COLS||z<0||z>=ROWS||seen.has(k))return;
  const at=cellCenter(x,z);if(!open512(a,at))return;
  seen.add(k);queue.push({i:x,j:z,at,prev})
 }
 add(origin.i,origin.j,null);
 for(const step of queue){
  const {i:x,j:z}=step;
  if(x===i&&z===j){
   const path=[];for(let q=step;q;q=q.prev)if(dist(a,q.at)>.025)path.push(q.at);
   return path.reverse()
  }
  add(x+1,z,step);add(x-1,z,step);add(x,z+1,step);add(x,z-1,step)
 }
 return null
}
function staff203(d,dt){
 const a=guests.find(v=>v.role==='Staff');if(!a)return;
 a.motion=a.moving=0;
 if(d.stage==='court'){a.a=angle(a,p);return}
 if(!['holding','prison'].includes(d.stage)||a.lot!==p.lot)return;
 const holding=d.stage==='holding',visit=holding&&!!p.q[0]?.live?.staff;
 const tour=holding?[[6,3,3.2],[6,5,1.7],[2,3,2.9],[5,2,4.1]]:[[6,1,2.7],[6,5,3.4],[3,3,2.5],[5,2,4.6]];
 const v=a.round512??={index:0,wait:1.3,visit:false};
 if(v.visit!==visit){v.visit=visit;v.path=null;v.wait=0}
 if(v.wait>0){v.wait-=dt;return}
 const [i,j,wait]=visit?[6,3,.6]:tour[v.index];
 if(!v.path)v.path=route512(a,i,j);
 if(!v.path){v.wait=.9;if(!visit)v.index=(v.index+1)%tour.length;return}
 if(!v.path.length){
  a.a=visit||i===6?angle(a,p):0;v.path=null;v.wait=wait;
  if(!visit)v.index=(v.index+1)%tour.length;
  return
 }
 const next=v.path[0],gap=dist(a,next);
 if(gap<.001){v.path.shift();return}
 const turn=ad(a.a,angle(a,next));a.a+=cl(turn,-dt*5.2,dt*5.2);
 if(abs(turn)>.66)return;
 const stride=Math.min(gap,dt*(visit?1.56:1.19));
 const at={x:mix(a.x,next.x,stride/gap),z:mix(a.z,next.z,stride/gap)};
 if(!open512(a,at)&&dist(at,p)<=dist(a,p)||indoorBlocked(at.x,at.z,.315,a.lot,true)){
  v.path=null;v.wait=.72;return
 }
 a.x=at.x;a.z=at.z;a.ph=(a.ph||0)+stride*5;
 a.motion=a.moving=cl(stride/(dt*1.83||1),0,.86);
 if(gap<=stride+.001)v.path.shift()
}
