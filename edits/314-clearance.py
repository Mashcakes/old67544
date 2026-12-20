# Shared geometry for floor taps, household routines and room followers.
# Retain quest-specific guide attributes for outdoor walks and the garage.
setlines(1866,1878,part('clearance314.js'))
edit(1889,'a.a=angle(a,t);a.x+=sin(a.a)*v;a.z-=cos(a.a)*v;if(d<.1||d<=v+.001)path.shift();', '''if(d>.001)a.a=angle(a,t);
 if(d<=v+.001){a.x=t.x;a.z=t.z;path.shift()}
 else{a.x+=sin(a.a)*v;a.z-=cos(a.a)*v}''')
edit(1889,' if(q.path===null)q.path=routeStep(a,q);', ''' if(!q.elapsed&&a.lot&&!q.annex){
  freeStart314(a);
  if(q.path?.length&&q.path[0]!==q.test314){
   if(!footSegment(a,q.path[0],a.lot,.302))q.path=null;
   q.test314=q.path?.[0]
  }
 }
 if(q.path===null)q.path=routeStep(a,q);''')
# Avoid following a cached path from another room. NPCs can finish next to
# a chair or a counter, even if the other actor's pose is over its footprint.
edit(2924,'const moved=!a.endPath||dist(a.endPath,goal)>1.14;', '''if(a.lot)freeStart314(a);
 const moved=!a.endPath||a.endPath.room314!==a.lot||dist(a.endPath,goal)>(a.lot?.34:1.14);''')
edit(2924,'const path=footPath(a,goal,a.lot,a!==p);', '''const path=a.lot&&a.lot!=='motorRoom212'?toFloor314(a,goal,true):footPath(a,goal,a.lot,a!==p);
  if(a.lot&&!path?.length){a.motion=0;a.path=[];return false}''')
edit(2924,'a.endPath={x:goal.x,z:goal.z};','a.endPath={x:goal.x,z:goal.z,room314:a.lot};')
edit(2924,'if(dist(a,target)<.12)a.path.shift();','if(dist(a,target)<(a.lot?.027:.12))a.path.shift();')
edit(2969,'let d=dist(p,walkTarget);if(d<.28)', 'let d=dist(p,walkTarget);if(d<(walkTarget.tap314?.024:.28))')
edit(2969,'if(walkTarget){camYaw=angle(p,walkTarget);camHold=1.3}', 'if(walkTarget){if(!walkTarget.tap314){camYaw=angle(p,walkTarget);camHold=1.3}}')
edit(2971,'if(sprint&&moving)quiet52=false;', 'if(sprint&&moving&&!walkTarget?.tap314)quiet52=false;')
edit(2972,'if(walkTarget?.next127||walkTarget?.hike127)', 'if(walkTarget?.tap314||walkTarget?.next127||walkTarget?.hike127)')
edit(2976,'pace113(target,amount,dt,!!walkTarget);', 'if(walkTarget?.tap314)amount=Math.min(amount,dist(p,walkTarget));\npace113(target,amount,dt,!!walkTarget);')
edit(2977,'if(walkTarget&&Math.hypot(p.x-x,p.z-z)<.001)walkTarget=null;', '''if(walkTarget&&Math.hypot(p.x-x,p.z-z)<.001&&dt>0){
 const old=walkTarget;walkTarget=null;
 if(old.tap314){if(old.retry314<2)walkTo314(old.tap314,old.retry314+1);else toast('The way is blocked.')}
}''')
edit(3122,'if(id>=0){',"if(id>=0&&!['door','rug'].includes(fs[id].k)){")
line(3123,"if(abs(target.x)<=COLS*TILE/2&&abs(target.z)<=ROWS*TILE/2)walkTo314(target)")
line(3124,"}else if(dist(p,target)<85&&!solid(target.x,target.z,.31)&&(clearLine(p,target)||dist(p,target)<42)&&walkTo314(target))return;")
