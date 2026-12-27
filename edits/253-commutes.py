# A neighbor walks to a specific bay, waits, pays on the actual unit and
# walks the last leg. Store compact trip facts, never the passenger objects.
before(1169,part('commute253.js'))
edit(1169,'function readLife250(r,x){', 'function readLife250(r,x){\n readRide253(r,x);')
edit(1169,'function prepare250(){','function prepare250(){\n manifests253.clear();')
edit(1169,'work=near250(q,types,roll>>>9,base);','work=workplace253(home,q,types,roll,near250(q,types,roll>>>9,base));')
edit(1169,'  if(r.echo250?.length)a.exchanges=1', '  if(r.echo250?.length)a.exchanges=1;\n  if(r.trip253)restore253(a,v)')
edit(1169,"function arrive250(a,plan,skip=false){", "function arrive250(a,plan,skip=false){\n if(a.local250.r.trip253)unlist253(a);")
edit(1169,'function interrupt250(a){', 'function interrupt250(a){\n unlist253(a);')
edit(849,'if(w.local250){w.gone=true;', 'if(w.local250){unlist253(w);w.gone=true;')
edit(1169,' v.path=sidewalkRoute65(a,freeFoot(q));return true', ' v.path=sidewalkRoute65(a,entrance253(a,v,q));return true')
edit(1169,'if(plan.place!==v.to){v.path=null;return true}', 'if(plan.place!==v.to){v.path=null;return true}\n  if(v.r.trip253)return board253(a,v);')
edit(1169,'const v=a.local250;if(a.gone&&!a.atRest||crossers.has(a)', 'const v=a.local250;if(v.waiting&&sec134()-v.waiting.since>205)unlist253(a);if(a.gone&&!a.atRest||crossers.has(a)')
edit(2924,'  if(a.local250&&a.atRest', '''  if(a.local250?.onboard){carry253(a);continue}
  if(!live250&&a.local250?.r.trip253)unlist253(a);
  if(a.local250&&a.atRest''')
edit(2423,'function communityTime(dt,sleep,skipped){', '''function communityTime(dt,sleep,skipped){
 if((skipped||p.lot)&&manifests253.size)for(const seats of manifests253.values())for(const a of seats)if(a)carry253(a);''')
# Use the actual front and back doors. Occupied seats are separate from the
# player's place, the operator, the rail cast and a production's paid cast.
after(2421,part('boarding253.js'))
edit(2421,"session?.work?p.f:extra136(0),-.648", "session?.work?p.f:operator253(b),-.648")
edit(2421,'const spots=rail?', 'if(!rail&&!b.coach175&&!b.picture223&&!session?.work)neighbors253(b);\n const spots=rail?')
edit(2421,' const actor=main?p.f:extra136', ' if(!main&&!rail)return;\n const actor=main?p.f:extra136')
edit(2421,"b.coach175?'OUT OF SERVICE':r.id+'  '+(a<0?place134(l.to).toUpperCase():'PALMERA')", "b.coach175?'OUT OF SERVICE':r.id+'  '+(a<0?place134(l.to).toUpperCase():'PALMERA '+unit252(b))")
edit(2421,'<small>${hint}</small></span><time>', '<small>${hint} · ${load253(b)}</small></span><time>')
edit(2421,"${r.rail?'Subway':'Bus'} · ${name}","${r.rail?'Subway':'Bus '+unit252(h)} · ${name}")
edit(1654,"'local250:day':'Where are you headed today?'", "'local250:bus':'How’s the bus today?', 'local250:day':'Where are you headed today?'")
edit(1654,"const follow=callback250(e),lead=", "if(m==='bus')return finish(rideLine253(v,r),[offer,listen,topics],'Getting around');\n const follow=callback250(e),lead=")
edit(1654,'if(follow)line=follow;\n return finish(lead+line', '''if(follow)line=follow;
 if(v?.waiting||r.last253&&now()-r.last253.at<1.8){
  if(v?.waiting)line='I’m waiting for the '+v.waiting.key+' to '+place134(v.waiting.to)+'.';
  return finish(lead+line,[["How’s the bus?",'local250:bus'],offer,listen],'In transit')
 }
 return finish(lead+line''')
edit(1550,'Schedules and autonomy control independent trips.', 'Schedules and autonomy control independent trips. For longer trips, neighbors compare the fare, wait and walk to each stop. Ask someone at a shelter how the bus is running. Transit → Lines shows numbered buses, boarding, traffic holds and seat availability.')
