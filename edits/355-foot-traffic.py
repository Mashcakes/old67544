# Never hand a commuter's {axis,go} reservation to the ambient crossing routine,
# which expects an end, a curb, direction and a street number. Keep crossings
# already being walked if schedules are turned on partway through a block.
before(2423,part('foot355.js'))
edit(2423,'let trip=crossers.get(a);', '''let trip=crossers.get(a);
 if(trip&&!Number.isFinite(trip.end)){crossers.delete(a);trip=null}''')
edit(2924,'if(live250&&a.local250&&!(a.flee>worldTime)', 'if(live250&&a.local250&&!Number.isFinite(crossers.get(a)?.end)&&!(a.flee>worldTime)')
edit(2423,'if(!canStand({...a,[axis]:next},.28)){','if(!Number.isFinite(next)){crossers.delete(a);a.motion=0;return true}\n if(!canStand({...a,[axis]:next},.28)){')
edit(2423,'a[axis]=next;a.a=a.horizontal?', 'trip.blocked=0;a[axis]=next;a.a=a.horizontal?')
edit(2423,'const q=coords(a);q[k]=cl(a[k]+a.dir*sp*dt,a.lo,a.hi);', '''const q=coords(a),budget=sp*dt;
 // A bus, short detour, interrupted commute or medical release can leave
 // someone outside their old patrol strip. Never clamp them across town.
 q[k]=a[k]+cl(cl(a[k]+a.dir*budget,a.lo,a.hi)-a[k],-budget,budget);
 if(a[k]<a.lo||a[k]>a.hi)a.dir=a[k]<a.lo?1:-1;''')
edit(2423,'if(canStand(q,.285))return q;', 'if(canStand(q,.285)){q.bearing173=angle(a,q);return q}')
edit(2423,''' if(canStand(q,.3))Object.assign(a,q);
 a.ph+=dt*5.3;a.motion=.55;a.a+=ad(a.a,Math.atan2(sx,-sz))*Math.min(1,dt*6);return true''',''' if(!canStand(q,.3)){a.motion=0;return true}
 const moved=dist(a,q);Object.assign(a,q);a.ph+=moved*4.1;a.motion=moved>.0001?.55:0;a.a+=ad(a.a,Math.atan2(sx,-sz))*Math.min(1,dt*6);return true''')
# Keep off-screen walkers out of building footprints and cars. Use the bounded
# pathfinder only when a real obstruction interrupts a cheap straight footstep.
edit(1169,'if(!near){v.bank+=dt;if(v.bank<.42)return true;dt=v.bank;v.bank=0}', '''if(!near){v.bank+=dt;if(v.bank<.42)return true;dt=Math.min(v.bank,.55);v.bank=0}else v.bank=0;''')
edit(1169,'if(t.cross&&!crossers.has(a)&&near){','if(t.cross&&!crossers.has(a)){')
edit(1169,'const u=Math.min(1,speed*dt/d);a.a=angle(a,t);a.x=mix(a.x,t.x,u);a.z=mix(a.z,t.z,u);a.motion=.54;v.far=true;return true', '''const u=Math.min(1,speed*dt/d),q={x:mix(a.x,t.x,u),z:mix(a.z,t.z,u)};
  if(!v.detour355&&footSegment(a,q,'',.301)){
   a.a=angle(a,t);a.ph+=dist(a,q)*4.25;Object.assign(a,q);a.motion=.54;return true
  }
  v.detour355=true''')
edit(1169,'v.path.shift();crossers.delete(a);a.path=null;v.wait=v.stuck=0;streetPause250', 'v.path.shift();crossers.delete(a);paths147.delete(a);a.path=null;v.detour355=false;v.wait=v.stuck=0;streetPause250')
edit(1169,'else if(d<2&&v.path.length===1)v.path=[];', "else if(d<1.32&&v.path.length===1&&footSegment(a,t,'',.2))v.path=[];")
edit(1169,'if(!t.cross&&yield113(a,v,goal,dt,speed))return true;', 'if(!t.cross&&near&&(pass355(a,v,goal,dt,speed)||yield113(a,v,goal,dt,speed)))return true;')
edit(1169,'a.path=null;paths147.delete(a);\n v.path=sidewalkRoute65', 'v.detour355=false;v.door=0;a.path=null;paths147.delete(a);\n v.path=sidewalkRoute65')
# Motion and footfall use actual displacement. A stalled NPC or a queued search
# no longer runs in place, and units that pause at a door do not inherit a path.
edit(2924,'if(dist(a,goal)<stop){a.motion=0;return false}', 'if(dist(a,goal)<stop){a.motion=0;a.path=null;paths147.delete(a);return false}')
edit(2924,'a.motion=cl(speed*.27,.43,1);a.ph=(a.ph||0)+dt*strideTempo(a.f)*cl(speed*3.1,5.2,12);return true', '''const stride=Math.hypot(a.x-x,a.z-z);
 if(stride<.0001){a.motion=0;return true}
 const pace=stride/Math.max(dt,.0001);a.motion=cl(pace*.29,.28,1);
 a.ph=(a.ph||0)+stride*strideTempo(a.f)*Math.min(3.7,10/Math.max(1,pace));return true''')
edit(1169,'v.path.shift();crossers.delete(a);paths147.delete(a);a.path=null;v.detour355=false;', 'v.path.shift();crossers.delete(a);paths147.delete(a);a.motion=0;a.path=null;v.detour355=false;')
edit(1169,'if(!plansLeft250){v.next=0;return false}', 'if(!plansLeft250){a.motion=0;v.next=0;return false}')
