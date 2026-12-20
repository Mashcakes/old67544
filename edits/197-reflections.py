# Re-use the occupied interior, rather than staging objects on a second floor.
# The glass plane itself is never drawn into its own reflection.
section(2300,'function through122(points,m){','function frame122(w,z,c){',part('reflected197.js'))
edit(2706,'for(let f of roomFurniture())if(p.lot!==\'county\'||f.k!==\'divider\')furniture3(f);',"for(let f of roomFurniture())if((p.lot!=='county'||f.k!=='divider')&&(!plane122||reflectItem197(f)))furniture3(f);")
edit(2706,'roomGlass122();','if(!plane122)roomGlass122();')
edit(1889,'if(!m.band101&&!plane122)fixtureMotion(m);','if(!m.band101&&(!plane122||plane122.f!==m.f))fixtureMotion(m);')
# Keep the reflected residents in step with their non-reflected pose.
before(2649,'function person197(a){'+src[2792].replace('continue;','return;')+'\n}')
line(2793,'person197(a);')
