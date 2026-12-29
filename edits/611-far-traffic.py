def swap611(old,new):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==1,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
# About 200 cars are always driving, and usually fewer than ten are within
# sight. A car more than 260 m away saves up its time and moves in steps of up
# to 0.09 s. It still drives, waits, passes and stops by all the same rules.
swap611("function motorStep139(dt){","""const FAR611=.0875;
function bank611(c,dt){
 if(watching||dt>.06||c.deck88||c.hire71||c.ems201||abs(c.x-p.x)<260&&abs(c.z-p.z)<260){const t=dt+(c.bank611||0);c.bank611=0;return t}
 const t=(c.bank611??(c.id%5)*.017)+dt;if(t<FAR611){c.bank611=t;return 0}
 c.bank611=0;return t
}
function motorStep139(step611){
 const dt=step611;""")
swap611("  if(!c.ai||c.removed||c===exchange?.c||c.id===p.ride)continue;\n  if(streetStops.some(x=>x.driver===c&&x.phase!=='leave'))continue;","  if(!c.ai||c.removed||c===exchange?.c||c.id===p.ride)continue;\n  const dt=bank611(c,step611);if(!dt)continue;\n  if(streetStops.some(x=>x.driver===c&&x.phase!=='leave'))continue;")
