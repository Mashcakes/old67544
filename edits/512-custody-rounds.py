# An officer has access to the public side of the holding bars. A prisoner
# cannot walk there. Keep the same collision geometry and room fixtures.
edit(1853,'function indoorBlocked(x,z,r=.28,lot=p.lot){', 'function indoorBlocked(x,z,r=.28,lot=p.lot,staff512=false){')
edit(1854,"if(lot==='station'&&p?.lot===lot&&courtFor(p)?.stage==='holding'){", "if(!staff512&&lot==='station'&&p?.lot===lot&&courtFor(p)?.stage==='holding'){")
section(2423,'function staff203(d,dt){','// Each answered portion has its own checkpoint.',part('rounds512.js'))
edit(2423,"if(clinic&&p.ward)Object.assign(a,", """if((p.lot==='station'||p.lot==='county')&&courtFor(p))Object.assign(a,cellCenter(5,2),{a:0,motion:0,moving:0});
  if(clinic&&p.ward)Object.assign(a,""")
