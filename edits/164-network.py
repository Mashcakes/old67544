# Expand the existing public works sites. Register pins only after the
# numbered lots and road network have been built. No new per-frame graph.
edit(2453,'worksPlots114.push({x,z,water});','worksPlots114.push({x,z,i,j,face,water,roofs:0,shops:0});')
edit(2453,'yard(2,8,20,40,true);', '''yard(2,8,20,40,true);
 yard(-3,-4,0,39,false);yard(4,2,0,-39,false);yard(-5,-6,0,-39,false);yard(2,4,-23,-40,false);
 yard(3,-5,0,-39,true);yard(-5,-3,0,-39,true);yard(7,-1,0,-39,true);yard(2,7,0,-39,false);''')
edit(2453,'[2,8,1],[-3,7,1]]','''[2,8,1],[-3,7,1],[-3,-4,1],[-2,-4,1],[4,2,-1],[5,2,-1],[-5,-6,-1],[-4,-6,-1],[2,4,-1],
  [2,7,-1],[3,7,-1],[3,-5,-1],[-5,-3,-1],[7,-1,-1],[0,1,-1],[0,2,-1],[5,3,1],[6,3,-1],[4,4,-1],[2,-2,1],[-4,-2,-1],[-4,4,-1],[-6,-5,-1],[-6,-7,1],[-6,-8,-1],[3,2,1]]''')
edit(2453,"if(run||j+Number(side>0)>8||streetType89", "if(run||pikes143.has(i*32+j)||j+Number(side>0)>8||streetType89")
edit(2453,'for(const [n,u] of points.entries()){\n   tr(u,z);propBounds', '''const site=worksPlots114.find(y=>y.i===i&&y.j===j&&y.face===side&&!y.water);
  if(site){
   const pole=points.reduce((a,b)=>abs(a-site.x)<abs(b-site.x)?a:b);tr();
   for(const k of [-1,1])for(let t=0;t<7;t++){
    const q=u=>[mix(site.x+k*2.93,pole,u),mix(3.62,7.42,u)-.78*sin(PI*u),mix(site.z,z+k*.79,u)];
    link(q(t/7),q((t+1)/7),.031,'#41434a',.031,4)
   }
  }
  for(const [n,u] of points.entries()){
   tr(u,z);propBounds''')
after(2552,'network164();')
after(947,part('utilities164.js'))
edit(790,'function matchesService(l,k){',"function matchesService(l,k){\n if(l?.grid164)return k==='services'||k==='government';")
edit(790,'function serviceSearch(l){',"function serviceSearch(l){if(l.grid164)return 'palm current utility utilities '+(l.grid164.water?'water pressure tanks pumping':'power substation electricity transformer');")
edit(2179," if(o.id==='creek154')", " if(L[o.id]?.grid164)return station164(L[o.id]);\n if(o.id==='creek154')")
edit(2198,'function areaNote(l){', "function areaNote(l){if(l.grid164)return '<br><small>'+zoneNote164(l.grid164)+'</small>';")
edit(947,'return {log,e:num(x?.e,0,0,320)', 'return {log,visit164:readVisit164(x?.visit164),dispatch164:num(x?.dispatch164,0,0),e:num(x?.e,0,0,320)')
edit(947,"if(G.flags.rent&&r()<(G.weather==='Rain'?.23:.09)){", "if(G.flags.rent&&r()<(G.weather==='Rain'?.23:.09)+(demand164(supply164(h,false),19)>89?.06:0)){")
edit(947,'g.end=g.start+r(.91,2.37);g.reported=false;', 'g.end=g.start+r(.91,2.37);g.reported=false;g.dispatch164=0;')
edit(947,'const to=now()+dt;\n if(outage114()', 'const to=now()+dt;if(g.visit164)tickVisit164(g,to);\n if(outage114()')
edit(947,'g.mode=0;g.reported=false}', 'g.mode=0;g.reported=false;g.dispatch164=0;saveTimer=38}')
section(947,' const demand=Math.round(52+22*',' const chart=(k,label',' const demand=demand164(supply164(l,false));')
edit(947,'g.reported=true;g.end=Math.min(g.end,now()+.64);', 'g.reported=true;g.dispatch164=now();saveTimer=38;g.end=Math.min(g.end,now()+.64);')
edit(947,"g.reported?tag('Crew assigned','good')", "g.reported?tag(crewStatus164(),'good')")
edit(947,'</div><h2>Clover Nursery</h2>', '</div>${supplyPanel164()}<h2>Clover Nursery</h2>')
# Use the same call from Home and flow.pcity; a work order doesn't store
# a pointer to, or silently replace, a fixture that was sold or moved.
line(1779,"function homeService(k){bookVisit164(k)}")
edit(1777,"btn('Deep clean", "visitCard164()+btn('Deep clean")
edit(2772,'streetFleet136();', 'streetFleet136();crewDraw164();')
edit(2759,' for(const a of cityLamps){',' const dark164=outage114()===1?homeLot():null;\n for(const a of cityLamps){')
edit(2759,'  const q=project(a.x,5.59,a.z);', '  if(dark164&&abs(dark164.x-a.x)<68&&abs(dark164.z-a.z)<68)continue;\n  const q=project(a.x,5.59,a.z);')