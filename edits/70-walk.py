# Keep each scheduled journey alive across building changes, saves and room
# rebuilds. A timetable selects a goal, not a spawn point in front of a viewer.
section(1169,'function travelInstead65(', 'function outsidePosition(',part('walk70.js'))
edit(1169,'if(force||a.where!==w||!!a.lot!==here||a.lot&&a.lot!==w){','if(force||a.where!==w||!!a.lot!==here||a.lot&&a.lot!==w||journeys65.has(a)||a.resume70){')
edit(1169,'travelInstead65(a,d,w,here,force||skip)','travelInstead65(a,d,w,here,force,skip)')
edit(1169,'if(!watching&&journeys65.has(a)&&journeyStep65(a,dt))continue;','')
edit(1169,'advanceResidents(dt);','advanceResidents(dt);\n if(!watching)commutes70(dt);')
edit(1169,'dist(a,p)>54)continue;', 'dist(a,p)>54||journeys65.has(a))continue;')
# The only serialized navigation data are a validated destination and the
# actor's ordinary coordinates. Don't deserialize suggested paths or timers.
edit(1098,'{...a,q:[]}',"{...a,q:[],path:null,resume70:journeys65.get(a)?.to}")
after(1061,'if(typeof v.resume70===\'string\'&&own(L,v.resume70)&&id!==g.active&&!a.dead&&!a.ward&&!a.down)a.resume70=v.resume70;')
edit(1654,"m.state==='going'&&now()>=m.start-.16", "m.state==='going'&&now()>=m.start-.55")
edit(1654,"m.arrived=true;a.visit=0;syncNPCs();r.nextHello=0;", "a.visit=0;syncNPCs();if(journeys65.has(a)||a.where!==m.place)continue;m.arrived=true;r.nextHello=0;")
edit(1654,"if(m.state==='going'){r.trust=cl(r.trust-8", "if(m.state==='going'&&!m.arrived&&journeys65.has(a)){m.state='cancelled';if(owner===p)msg(a.f.name,'I couldn’t get there in time. Can we try another day?')}else if(m.state==='going'){r.trust=cl(r.trust-8")
edit(1169,"if(dist(a,end)<46&&footSegment(a,end))", "if(dist(a,end)<46&&idx(a.x)===idx(end.x)&&idx(a.z)===idx(end.z)&&clearLine(a,end,.37))")
edit(1169,"if(abs(q[side]-line)>.4)append({[axis]:q[axis],[side]:line});", "if(abs(q[side]-line)>.4){const alongEdge=road(n+(q[axis]>center(n)?1:0))+(q[axis]>center(n)?-9.6:9.6);append({[axis]:alongEdge,[side]:q[side]});append({[axis]:alongEdge,[side]:line})}")
edit(1169,"const corners=[{x:q.x,z:last.z},{x:last.x,z:q.z}];const good=corners.find(t=>canStand(t)&&clearLine(q,t,.39)&&clearLine(t,last,.39));if(good)append(good)","""const corners=[{x:q.x,z:last.z},{x:last.x,z:q.z}];const good=corners.find(t=>canStand(t)&&clearLine(q,t,.39)&&clearLine(t,last,.39));
  if(good)append(good);else{
   const across=abs(q.x-last.x)>76,axis=across?'x':'z',side=across?'z':'x',n=across?j:i;
   const lane=road(n+(q[side]+last[side]>center(n)*2?1:0))+(q[side]+last[side]>center(n)*2?-9.6:9.6);
   append({[axis]:q[axis],[side]:lane});append({[axis]:last[axis],[side]:lane})
  }""")