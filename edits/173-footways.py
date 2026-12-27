# An 82 m line through the two benches left people walking six feet back
# and forth at court forever. Connect the door to the block's actual footway
# instead. The on-disk 8-number walk format is unchanged.
before(2423,part('forecourt173.js'))
edit(2423,"if(where==='clinic'){returnWalk76(a);return}\n  const q=freeFoot(L[where].entry);Object.assign(a,q);a.horizontal=true;a.base=q.z;a.lo=q.x-41;a.hi=q.x+41;a.dir=1;return", "if(!depart173(a,where))returnWalk76(a);return")
edit(2423,"where==='clinic'?dischargeDoor76(a):freeFoot(L[where].entry||L[where])", "where==='clinic'?dischargeDoor76(a):a===p?freeFoot(L[where].entry||L[where]):landing173(a,L[where])")
edit(2423,"if(clinicLoop76(r.foot)){", """const legacy=oldDoor173(r.foot);
 if(legacy&&depart173(a,legacy)){if(r.foot[7])a.atRest=a.gone=true;delete r.foot;return}
 if(clinicLoop76(r.foot)){""")
edit(2423,'a:horizontal?dir*PI/2:dir>0?PI:0})\n}', '''a:horizontal?dir*PI/2:dir>0?PI:0});
 restoreWalk173(a)
}''')
edit(2924,'try{index139(false);walkStep139(dt)}', 'try{index139(true);walkStep139(dt)}')
edit(2924,'  if(a.flee>worldTime){sp*=', '''  if(a.walkout173&&outward173(a,dt,sp))continue;
  if(a.flee>worldTime){sp*=''')
section(2924,'  let q={x:a.x,z:a.z};q[k]=cl(a[k]+a.dir*sp*dt,a.lo,a.hi);','  let target=(a.horizontal?a.dir*PI/2:', '''  const q=nextStep173(a,k,other,sp,dt);if(!q)continue;
  a.x=q.x;a.z=q.z;''')
edit(2924,'  let target=(a.horizontal?a.dir*PI/2:', '  let target=q.bearing173??(a.horizontal?a.dir*PI/2:')
# The studio and FM studio cannot both be visited at the instant the
# soundcheck window closes. The artist still gets to accept the conflict.
edit(1580,"  if(t.key==='shift')return Math.max(now(),t.from)+4>from", "  if(t.key==='concert')return t.from<to&&t.to+.5>from;\n  if(t.key==='shift')return Math.max(now(),t.from)+4>from")
edit(1580,"['concert','night','fixture','team','buddy'].includes(t.key)","['night','fixture','team','buddy'].includes(t.key)")
