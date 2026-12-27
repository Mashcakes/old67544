# A street encounter, a published description and a court order are
# different things. No internal priority, pursuit timer or unfiled call.
section(1293,'function agency112(){','function recordIdentification(b){',part('record524.js')+'\n')
edit(286,'</style>',part('records524.css')+'\n</style>')
for place524 in [1576,1582]:
 edit(place524,'${pendingReview()}${accountPanel()}${bulletinsView()}${caseHistory()}', '${docketCard112(true)}${pendingReview()}${accountPanel()}${bulletinsView()}${caseHistory()}')
edit(1576,"`+(G.heat?btn('Surrender to authorities',()=>confirmBox('End pursuit?','Your case will be reviewed by the court.',()=>{closeAll();G.surrender=true;if(car())car().s=0;toast('Waiting for an officer to approach.')},'Surrender'),'bad fill'):'')", "`")
edit(1582,"${G.heat?`<hr>${btn('Surrender to authorities',()=>confirmBox('End pursuit?','Court fees and parole consequences apply.',()=>{closeAll();G.surrender=true;if(car())car().s=0;toast('Waiting for an officer to approach.')},'Surrender'),'bad fill')}`:''}",'')
# Keep the same descriptions available from the wardrobe and from reports.
edit(1581,' if(b.carId)details+=`<div class="dispatch-info">',' if(b.carId||b.vehicle&&b.model510>=0)details+=`<div class="dispatch-info">')
section(1581,' return `<div class="box alert-card">','\n}\nfunction pendingReview()', ''' const cleared=b.cleared===p.id;
 return `<article class="box alert-card paper524${cleared?' cleared524':''}">
  <header><span>${ic('shield',14)} Palmera Police</span><span>PC-${String(b.id).padStart(4,'0')}</span></header>
  <strong>${esc(b.kind)}</strong><small>${esc(b.area)} · ${dayStamp(b.at)}</small>
  <div class="who524">${cleared?'ID check closed · No match':name?esc(name):'No one named'}<span>${esc(idEvidence(b))}</span></div>
  ${details?`<details><summary>Recorded description</summary>${details}</details>`:''}
  <div class="case-stamp">${b.until>now()?'Expires '+dayStamp(b.until):'On file'}</div></article>`''')
edit(1581,"<h3>Active police bulletins</h3>","<h3 class=\"head524\">Active police bulletins</h3>")
edit(1581,'A BOLO is a notice to be on the lookout. An outfit description is not a facial identification. Face reports also record the clothes seen. A vehicle report identifies the car, not its driver. A search may end before a bulletin expires.', 'A bulletin asks officers to look for a person or vehicle. Clothing or a plate alone does not establish identity. A notice can stay on file after officers leave.')
# In a personal history, an unlinked observation isn't a charge against
# the person reading it. Preserve the official record on the public side.
edit(1581,'<h3>Incident history</h3>${l.log.filter(e=>e.player===p.id&&e.reported)', '<h3>My incident history</h3>${l.log.filter(e=>e.player===p.id&&e.reported&&(identified510(e)||e.playerReport||e.contact510))')
edit(2423,"G.cases.filter(e=>!['No eyewitness report'", "G.cases.filter(e=>!['Patrol match','Patrol observation','Report','Statement added'].includes(e.kind)&&!['No eyewitness report'")
edit(2930,"recordCase('Arrest',p.f.name,G.warrant?.kinds.join(', ')||'In custody');respawn('busted')", "respawn('busted')")
edit(2423," const e={id:primary.id,kind:what,area:", " recordCase('Arrest',p.f.name,what);\n const e={id:primary.id,kind:what,area:")
edit(1551,'may bring a wanted level.', 'can lead to a police bulletin.')
edit(1549,'Surrender is available in the city record (top left).','Open the city record (top left) to see filed bulletins or arrange a meeting. If an officer addresses you, use the on-screen action to comply. Stop the car before stepping out.')
# A crew still takes the call. Someone standing across the street doesn't
# receive internal ambulance dispatches or see a distant blockade through a building.
edit(2423," if(!here&&!resume&&!p.lot&&dist(q,p)<45)toast('Mercy EMS dispatched · '+r.name);",'')
edit(2423,"if(d>165||cos(ad(c.a,angle(c,q)))<.74)continue;", "if(d>100||cos(ad(c.a,angle(c,q)))<.74||!noticed518(u,105))continue;")
edit(2423,"'Police roadblock · '+meters286(d)+' · Slow down and stop'", "'Police roadblock ahead · Slow down and stop'")
