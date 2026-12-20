# Keep the surveyed limits and the established save-space. Panning used to
# be unbounded at 1x and reserved 21% of the viewport for unreachable land.
section(2201,'if(big&&mapZoom>1){','mapOff={x:cx-MAP_CENTER', '''if(big){
 const half=w/(2*s),pad=cl(half*.058,12,49),low=WORLD_MIN-pad+half,high=OUTER_LIMIT-14+pad-half;
 const edge=v=>low>high?(low+high)/2:cl(v,low,high);
 cx=edge(mapZoom===1?MAP_CENTER+8:cx);cz=edge(mapZoom===1?MAP_CENTER+8:cz);
 ''')
edit(2201,'mapOff={x:cx-MAP_CENTER,z:cz-MAP_CENTER}', 'mapOff=mapZoom===1?{x:0,z:0}:{x:cx-MAP_CENTER,z:cz-MAP_CENTER}')
edit(2234,"else mapPick={x:cl(q.x,WORLD_MIN+7,OUTER_LIMIT-1),z:cl(q.z,WORLD_MIN+7,OUTER_LIMIT-1),n:'Custom waypoint',id:''}","else mapPick=waypoint312(q)")
# Match the public address listing. This only makes the entrance searchable;
# key and visit checks at the actual door are unchanged.
edit(2198,'if(!l.extra||!publicStop(l)||l.private&&l.id!==homeId())continue;', 'if(!publicStop(l)||l.private&&!numeric&&l.id!==homeId())continue;')
edit(2198,"line:l.n+' · '+d,key:l.id", "line:(l.private?'Private residence':l.n)+' · '+d,key:l.id")
edit(2198,'focusOn(mapPick,mapPick.id?5.8:4.56)', 'focusOn(doorMark76(mapPick),mapPick.id?5.8:4.56)')
edit(2195,'G.pin={x:l.x,z:l.z,n:l.n', 'const mark=l.private&&l.entry?l.entry:l;G.pin={x:mark.x,z:mark.z,n:l.n')
edit(2198,'placeholder="Search streets, addresses or places"', 'placeholder="Search places or addresses"')
before(2435,part('margin312.js'))
edit(2435,'tr(q.x,q.z,a);workPoints.push({...q,a});', '''tr(q.x,q.z,a);const sector=end312(i,west),work=sector===0;
   if(work)workPoints.push({...q,a});''')
edit(2435,'const u=i===9?WATER_EDGE+64-off:SPAN-7.83;', 'const u=i===9?sandLine-off:SPAN-7.83;')
edit(2435,"flat(dir*(u-8)/2,-.086,5.21,u+8.15,14.9,'#414351');", "flat(dir*(u-8)/2,-.086,5.21,u+8.15,14.9,'#414351');\n   margin312(i,west,off,dir,u);")
edit(2435,"flat(dir*(u+8)/2,-.032,4.61,u-7.94,.13,'#f6ecd7');\n   {", "flat(dir*(u+8)/2,-.032,4.61,u-7.94,.13,'#f6ecd7');\n   if(work){")
section(2435,'   let wall=point(off,.36);','   if(i===EDGE){', '''   }else terminal312(sector,west,i);
   const wall=point(off,.36),o=point(off+(7.81+u)/2,-.2),len=u-7.81+.059;
   addSolid(wall.x,wall.z,west?1.06:15.84,west?15.84:1.06,work?1.66:1.14,'work');
   addSolid(o.x,o.z,west?.66:len,west?len:.66,rail312(i,west)?1.08:1.78,'work');
''')
edit(790,"if(alongCoast(p)<WORLD_MIN+25)return 'Roadworks · Follow the diversion along the perimeter';", "if(alongCoast(p)<WORLD_MIN+25)return workPoints.some(t=>dist(t,p)<26)?'Roadworks · Follow the marked diversion':p.x<p.z?'County Line Rd · Western foothills':'North ridge · City boundary';")
edit(790,"const x=road(i);ctx.fillStyle='#e58e4c';ctx.fillRect(x-8,WORLD_MIN,16,4.3);", "const x=road(i);if(end312(i,east)){ctx.fillStyle='#93aa86';ctx.fillRect(x-8,WORLD_MIN,16,2.7);continue}ctx.fillStyle='#e58e4c';ctx.fillRect(x-8,WORLD_MIN,16,4.3);")
# Stop the old flat bands at the walk, not in the surf or over the hills.
setlines(2547,2549,"tr();{const span=sandLine-WORLD_MIN,mid=(WORLD_MIN+sandLine)*.5;flat(mid,-.09,431,span,14,'#454654');flat(431,-.09,mid,14,span,'#454654')}")
