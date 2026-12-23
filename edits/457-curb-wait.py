# The rear door target is not a safe place to wait while the cab swings
# in. Stand back on the sidewalk; take the last step only after halt61.
edit(1169,'''  const q=boardingSpot71({...g.end.here,type:c.type},1,true);
  if(idx(q.x)!==idx(a.x)||idx(q.z)!==idx(a.z)||dist(q,a)>65||!clearLine(q,a,.35))continue;''','''  const q=wait457(a,c,g);if(!q)continue;''')
after(1169,'''function wait457(a,c,g){
 const park={...g.end.here,type:c.type},door=curbSpot454(park,1);
 if(!door)return;
 const sweep=[];
 for(let t=g.length;t>Math.max(0,g.length-13);t-=.29)sweep.push({...roadSample(g,t),type:c.type});
 for(const [width,lead] of [[.89,0],[1.33,0],[.74,.82],[1.18,-.83],[1.58,.79]]){
  const q=localPoint({...door,a:park.a},width,lead);
  if(idx(q.x)!==idx(a.x)||idx(q.z)!==idx(a.z)||dist(q,a)>65||!canStand(q,.36))continue;
  if(sweep.some(at=>inCarBounds(at,q.x,q.z,.96)))continue;
  if(clearLine(q,a,.35)&&clearLine(q,door,.32))return q
 }
}''')
# After the rider is collected the player may be far away. Keep the same
# low-speed traffic recovery as an on-screen ride along the cab's block.
# No clearance, red-light, damage or obstacle test is bypassed.
edit(2899,'function motorStep139(dt){','''function motorStep139(dt){
 const occupied457=!watching&&G.cars.find(b=>b.hire71&&!b.removed);''')
edit(2899,'c.patrol||dist(c,p)<145','c.patrol||dist(c,p)<145||occupied457&&dist(occupied457,c)<53')
