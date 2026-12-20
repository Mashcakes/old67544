# Cannery Point is a one-lane frontage road alongside the ramp. Use the
# center of that lane, not the usual parking offset inside the abutment.
edit(2423,'return {edge,t,q:lanePoint(edge,t,6.04)}','return {edge,t,q:frontage88.has(edge.key)?local161(edge,t):lanePoint(edge,t,6.04)}')
edit(2421,'function delayBus136(h,b,others,dt)','function delayBus136(h,b,dt)')
edit(2421,' for(const c of others)if(c.unit!==b.unit||c.key!==b.key)scan(c,2.38,4.7);','')
section(2421,'function streetTick136(dt){','function streetFleet136(omit=null)',part('headway174.js'))
# Let a delay at a shared bay affect the same unit in the trip planner.
edit(2421,"${r.rail?'Subway':'Bus'} · ${p}</small>","${r.rail?'Subway':'Bus'} · ${p}${!r.rail&&delay134(h)>3?' · Delayed':''}</small>")
edit(2423,'late[k]=num(v,0,0,7200);','late[k]=num(v,0,0,1e8);')
