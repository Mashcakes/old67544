# Juniper follows its own survey west of the two open county intersections.
# Leave block enumeration and old address/road identities completely alone.
after(736,"const WEST553=WORLD_MIN-488,NORTH553=road(-8),COURT553={x:road(EDGE)-428,z:road(-6),id:'',n:'Juniper Motor Court'};")
before(1475,part('juniper553.js'))
edit(739,'let coast=districtCoast(x,z);',"if(x<WORLD_MIN&&x>=westLimit553(z))return 'Juniper Valley';let coast=districtCoast(x,z);")
# The old extent was also the west crash wall. Keep all the other walls.
for n in [1049,1070,2093]:edit(n,'WORLD_MIN-224','WEST553')
for n,v in [(1293,'x:num(a.x,SPAWN.x,WORLD_MIN'),(2105,'x:num(v.x,0,WORLD_MIN'),(2423,'x:cl(x.x,WORLD_MIN'),(2423,'x:cl(v.x,WORLD_MIN'),(2198,'d.x<WORLD_MIN')]:edit(n,v,v.replace('WORLD_MIN','WEST553'))
edit(2423,'[x,z,base,lo,hi].every(v=>v>=WORLD_MIN-45&&v<=OUTER_LIMIT+45)&&x>=WORLD_MIN&&z>=WORLD_MIN','[x,z,base,lo,hi].every(v=>v>=WEST553-45&&v<=OUTER_LIMIT+45)&&x>=westLimit553(z)&&z>=WORLD_MIN')
edit(2386,'if(x<WORLD_MIN+r||','if(x<WORLD_MIN+r&&x<westLimit553(z)+r||')
edit(2391,'x=cl(x,WORLD_MIN+4','x=cl(x,westLimit553(z)+4')
edit(2842,'if(x-ex<WORLD_MIN)return {nx:1,nz:0,depth:WORLD_MIN-x+ex,environment:true};','if(x-ex<WORLD_MIN&&x-ex<westLimit553(z))return {nx:1,nz:0,depth:westLimit553(z)-x+ex,environment:true};')
edit(2435,'}else terminal312(sector,west,i);','}else if(!gate553(i,west))terminal312(sector,west,i);')
edit(2435,'   addSolid(wall.x,wall.z,west?', '   if(!gate553(i,west))addSolid(wall.x,wall.z,west?')
# Retain the stock rail and its collider between the two gates. Cut the
# false horizon only in the blocks which now have traversable terrain.
edit(2435,' range326(west,off,dir,a,b,n);',' if(!west||i<-8||i>=-4)range326(west,off,dir,a,b,n);')
edit(2435,' for(let j=0;j<n;j++)for(let k=1;k<depth.length;k++){',' if(!west||i<-8||i>=-4)for(let j=0;j<n;j++)for(let k=1;k<depth.length;k++){')
edit(2435,' const count=field?39:beach?9:21;', ' if(west&&i>=-8&&i<-4)return;\n const count=field?39:beach?9:21;')
edit(2435,'  cylinder(x,y-1.9,-d,.177,h*.69+1.9', '  if(west&&(i===-9&&t>SPAN-37||i===-4&&t<37))continue;\n  cylinder(x,y-1.9,-d,.177,h*.69+1.9')
edit(2435,'function rise326(k,d,west){','function rise326(k,d,west){\n if(west&&k>NORTH553-38&&k<NORTH553+566)return -.29;')
edit(2435,'return pt(t*dir,y,.11-d)','return pt(t*dir,west&&k>NORTH553-38&&k<NORTH553+566?-.28:y,.11-d)')
edit(2435,"if(!rail312(i,west)||i>=8", "if(west&&i>=-8&&i<-4||!rail312(i,west)||i>=8")
edit(2552,'parks310();finishSurvey552();','parks310();build553();finishSurvey552();')
# The GPS, route summary, saved pins, map search, radar and windshield all
# share the centreline used to lay the asphalt. Off-grid legs are manual.
edit(2398,'return route127(a,b)||mapPath88','return route553(a,b)||route127(a,b)||mapPath88')
edit(2398,'const path=live||(wheel&&dist(c,g)>12&&route286(c,g));','const path=live||(wheel&&!valley553(c)&&!valley553(g)&&dist(c,g)>12&&route286(c,g));')
edit(2198,'const footPath362=(a,b)=>dist(a,b)<3?[b]:sidewalkRoute65(a,b);', 'const footPath362=(a,b)=>dist(a,b)<3?[b]:route553(a,b)||sidewalkRoute65(a,b);')
edit(2198,'function rights311(){\n const paths=[];','function rights311(){\n const paths=marks553.map(t=>({...t,type:t.desc}));')
edit(2200,'closures326(ctx,s,big);','closures326(ctx,s,big);map553(ctx,s,big,cx,cz,w/s);')
edit(2105,'b.fillRect(WORLD_MIN,WORLD_MIN,sandLine-WORLD_MIN,sandLine-WORLD_MIN);','b.fillRect(WORLD_MIN,WORLD_MIN,sandLine-WORLD_MIN,sandLine-WORLD_MIN);map553(b,1,false,c.x,c.z,wide);')
edit(2201,'big?w/(MAP_SPAN+76)*mapZoom','big?w/(MAP_SPAN+76+(mapZoom===1?488:0))*mapZoom')
edit(2201,'cx=edge(mapZoom===1?MAP_CENTER+8:cx);cz=edge(mapZoom===1?MAP_CENTER+8:cz);','cx=mapZoom===1?MAP_CENTER-232:cl(cx,low-488,high);cz=edge(mapZoom===1?MAP_CENTER+8:cz);')
edit(2233,'cl(mapDrag.ox-dx*k,-MAP_SPAN/2','cl(mapDrag.ox-dx*k,-MAP_SPAN/2-488')
edit(2234,'if(pick326(m,q)||','if(pick553(m,q)||pick326(m,q)||')
edit(2435,'x:cl(q.x,WORLD_MIN+7,OUTER_LIMIT-1)','x:cl(q.x,westLimit553(q.z)+7,OUTER_LIMIT-1)')
edit(1475," sidewalk552:['Street life'", " juniper553:['Juniper','map','County road & motor court','west map new district extension gates boundary scenic highway juniper cut road gps motor court',debug553],\n sidewalk552:['Street life'")
