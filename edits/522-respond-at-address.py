# Use the address the dispatcher was given. Neither the patrol nor the
# officer gets a location update from entering an old report's room.
section(2412,'function observeRoom(o,target,dt){','// A dispatch takes a marked car',part('doors522.js'))
before(2930,part('apron522.js'))
edit(2930," if(c.duty==='respond'&&follow384(c,target,dt,d))", """ if(approach522(c,target,dt,d))return;
 if(c.duty==='respond'&&follow384(c,target,dt,d))""")
edit(2412,'if(gap<.24||!transport&&d<13&&samePlane321(c,target)', 'if(gap<.24||!g.apron522&&!transport&&d<13&&samePlane321(c,target)')
edit(2412,"else if(gap<.24&&d<48){c.duty='park';c.stopTime=0}", """else if(gap<.24&&(d<48||g.apron522)){
   c.duty='park';c.stopTime=0;
   if(g.apron522){setTurn(c,0);parkUnit(c,dt);return true}
  }""")
edit(2412,"if(!g.pass162&&hit.what==='Traffic'", "if(!g.apron522&&!g.pass162&&hit.what==='Traffic'")
edit(2412,"if(g.wait>3.2&&!c.deck88){plans384.delete(c);", "if(g.wait>3.2&&!c.deck88){if(g.apron522)setTurn(c,0);plans384.delete(c);")
edit(2412,'plans384.delete(c);delete c.pad384;', 'plans384.delete(c);aprons522.delete(c);delete c.pad384;')
edit(2412,' if(c.post296)release296(c);\n plans384.delete(c);',' if(c.post296)release296(c);\n if(plans384.get(c)?.apron522)setTurn(c,0);aprons522.delete(c);plans384.delete(c);')
# Do not require the suspect to stay in the building for a unit to stop.
# Conversely, a stale report cannot establish contact with anyone.
edit(2423,"const seen=freshContact(),moving=!!car()&&abs(car().s)>.72;", "const seen=freshContact(),moving=seen&&!!car()&&abs(car().s)>.72;")
edit(2423,"const access=G.surrender||p.lot&&target===L[p.lot]?.entry||seen&&!p.lot", "const access=G.surrender||target===L[G.local.trail?.lot]?.entry||!seen&&!target.deck88&&d<13&&clearLine(c,target,.42)||seen&&!p.lot")
edit(2423,'G.surrender?.52:car()?1.78:.84', 'G.surrender?.52:seen&&car()?1.78:.84')
edit(2930,'if(o.emerging>0){o.emerging-=dt;let t=', 'if(o.emerging>0){o.emerging=Math.max(0,o.emerging-dt);let t=')
section(2930," if(c.response)return false;if(!freshContact())", " if(swimming()||!o.lot", """ if(c.response)return false;
 if(!freshContact()||o.lot!==p.lot||!G.surrender&&sight521.get(o)!==G.local.trail||o.lot&&!admit522(o.lot)){
  o.order=o.check=0;observeRoom(o,target,dt);return false
 }""")
# In the same room use the real divider, window and closed door test once.
edit(1293,'if(lot===p.lot&&!roomLine213(a,q))return false;', '''if(lot===p.lot)return roomLine213(a,q)&&(!a.unit||!inside381(q,lot)&&(dist(a,q)<2.4||cos(ad(a.a||0,angle(a,q)))>-.43));''')
# A judicial referral is not a tracking device. Locate it at the latest
# underlying incident, with the station as the fallback for archived files.
edit(1293,"if(!G.heat){const latest=f.rows.at(-1);openSearch({id:latest.id,kind:'District warrant',level:5,person:p.id,carId:0},{...coords(outside()),lot:p.lot},true)}", """if(!G.heat){
  const latest=f.rows.at(-1),e=G.local.log.find(e=>e.id===latest.id&&e.reported);
  openSearch({id:latest.id,kind:'District warrant',level:5,person:p.id,carId:0,outfit:e?.description||null},e||L.station.entry,true)
 }""")
