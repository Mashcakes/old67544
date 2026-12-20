# Extend the street survey before initialization, so assisted driving, GPS,
# through traffic, curb rules, buildings and the atlas use the very same graph.
before(2423,part('survey309.js'))
edit(2423,'of oldRoutes143)for(let n=', 'of oldRoutes143.concat(corridors309))for(let n=')
edit(2423,'v={x,z,i,j,a,s,name,n,bow:', 'v={x,z,i,j,a,s,name,n,infill309:corridors309.some(row=>row[0]===name),bow:')
edit(2423,'const t=mod(l.seq*5+r.n,7),x=r.x+sign*', 'if(r.infill309)return infill309(l,r,face,sign,outer);\n const t=mod(l.seq*5+r.n,7),x=r.x+sign*')
edit(790,'if(places.some(s=>s.id.startsWith(\'bus\')&&abs(s.z-road(street(l.entry.z)))<13', '''if(l.prev309?.count)count=l.prev309.count;
 if(places.some(s=>s.id.startsWith('bus')&&abs(s.z-road(street(l.entry.z)))<13''')
edit(2423,'[-6,6]];\nconst islands89','[-6,6],[-2,-3],[4,-7],[-4,1],[7,4],[3,1]];\nconst islands89')
after(2423,'survey309();')
# Move only the mast on a diagonal approach; retain all signal phases and
# stop lines at the intersection (including the no-turn-on-red restriction).
edit(2453,'const u=7.924,k=-8.023;', 'const u=7.924,k=-8.023-setback309(i,j,d);')
edit(2453,'6.126-lamp*.483,-7.767,','6.126-lamp*.483,-7.767-setback309(q.i,q.j,d),')
edit(2423,"if(!signal&&(k==='K'", "if(!signal&&!circle89(i,j)&&(k==='K'")
# Continue both partial and full bends to the last block in a route preview.
edit(2423,'n=s.edge.cut143?Math.ceil(abs(delta)/6.2):1;', 'n=s.edge.cut143||roadRun94(s.edge)?Math.ceil(abs(delta)/4.2):1;')
edit(2423,'if(!used)return null;\n trace(l,', '''if(!used&&!via.some(e=>roadRun94(e))&&!roadRun94(l.edge)&&!roadRun94(r.edge))return null;
 trace(l,''')
edit(2423,'for(const edge of via)if(edge.cut143)trace({edge},span143,0);else path.push({x:edge.x,z:edge.z});', '''for(const edge of via)trace({edge},edge.cut143?span143:SPAN,0);''')
# Loaded coordinates at the old front doors/garages are moved only once.
after(1027,'g.survey309=raw.survey309===true;')
edit(2842,'restoreRoads94();resumeCuts143();', 'restore309();restoreRoads94();resumeCuts143();')
