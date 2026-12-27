# Corrections after the mirrored plan and restroom are known. Do not
# reinterpret a furnished property, rebuild a player's room or reorder IDs.
before(1845,part('access545.js'))
edit(1845,' fs=restrooms381(l,fs);',' fs=restrooms381(l,fs);finish545(l,fs);')
# Match the breakfast nook in the Build & Buy preview and new renovations.
edit(1975,'washer@0,4,3 table@2,3 tv@2,4 rug@2,5','washer@0,4,3 table@4,3,3 tv@2,4 rug@2,5')
edit(1475,'next.find(v=>(wet329(v)||controls380(v))&&!face329(next,v)', 'next.find(v=>(wet329(v)||controls380(v)||service545(v))&&!face329(next,v)')
# Use the usable side of the equipment. A mat is a floor object, not a
# standing station. Place the second diner beside the first on home tables.
edit(1889,"if(!['bed','bed2','weights','yoga','bike','rug','stage','disco','wall','divider','plant'].includes(f.prop||f.k)){", "if(!['bed','bed2','yoga','rug','stage','disco','wall','divider','plant'].includes(f.prop||f.k)){")
edit(1889,"other&&q.kind==='meal'?-face:face", "other&&q.kind==='meal'&&f.prop?-face:face")
edit(1889,"else if(f?.k==='table'&&p.lot===homeId())", "else if(f?.k==='table'&&!f.prop&&(p.lot===homeId()||residential186()))")
# A player standing still on the entrance mark was a permanent obstacle to
# a whole graduating class. Let commuters reach a clear side of the sill.
edit(1169,' const t=v.path[0];if(!t){if(!doorSpace113(a,v,dt))', ''' let t=v.path[0];if(v.leave&&t&&a.lot===p.lot&&v.path.length===1&&dist(t,door)<.1)t=sill545(a,t);
 if(v.enter&&t&&a.lot===p.lot&&v.path.length===1&&dist(a,t)<2.8&&worldTime>=(v.check545||0)){
  v.check545=worldTime+.48;
  // The person who walked in ahead may have taken the intended spot.
  const free=spacedPoint(t,a.lot,a);
  if(dist(t,free)>.1){
   if(dist(a,t)<1.15&&dist(a,door)>1.4&&footSegment(a,t,a.lot,.32))t=a;
   else if(dist(t,free)<3.2&&toFloor314(a,free))v.path[0]=t=free
  }
 }
 if(!t){if(!doorSpace113(a,v,dt))''')
edit(1169,'a.lot=v.to;Object.assign(a,door);a.a=0;a.path=null;', '''const spot545=sill545(a,door,v.to);if(!spot545){a.motion=0;return}
  a.lot=v.to;Object.assign(a,spot545);a.a=0;a.path=null;''')
# Use the continuous indoor sweep, not two competing avoidance rules. A
# pivot or a single yield tick should not discard the path to the sill.
edit(1169,'if(!t.cross&&p.lot===a.lot&&nearby&&yield113(', 'if(!t.cross&&p.lot===a.lot&&nearby&&!a.lot&&yield113(')
edit(1169,'if(dist(old,a)<.002){v.retry=worldTime+.58;', 'if(!(a.lot&&a.lot===p.lot)&&dist(old,a)<.002){v.retry=worldTime+.58;')
# On the same campus block, take the walk around a hall into the quad
# instead of retracing the whole perimeter and missing the next visit.
edit(1169,'v.path=sidewalkRoute65(a,goal);','v.path=quadWalk545(a,goal,l)||sidewalkRoute65(a,goal);')
edit(1475," inventory:['Items'", " access545:['Interiors','home','Furniture, routes & usable sides','room layout tiles walls entry path doors clear fixtures indoor blocked seats reach front access',access545],\n inventory:['Items'")
edit(286,'</style>',part('access545.css')+'\n</style>')
