# An on-duty cab can be reserved by one walking resident for a longer trip.
# Keep the same driver, guide, passenger door and curb checks as a player ride.
before(1169,part('commuter71.js'))
edit(1169,' crossers.delete(a);journeys65.delete(a);',' releaseLocal71(a,journeys65.get(a));crossers.delete(a);journeys65.delete(a);')
edit(1169,'v.path=sidewalkRoute65(a,goal)','v.path=sidewalkRoute65(a,goal);if(!v.tried&&!v.leave)tryCab71(a,v,goal)')
edit(1169,'if(v&&v.to===w){', 'if(v&&(v.to===w||v.car71&&a.ride)){')
edit(1169,'if(a.ride||a.down||a.dead||a.ward||detained(a)||a.visit>now()||G.house.includes(a.id))', 'if((a.ride&&a.ride!==v.car71?.id)||a.down||a.dead||a.ward||detained(a)||a.visit>now()||G.house.includes(a.id))')
edit(1169,'if(!a.lot&&dist(a,outside())>92){', 'if(v.car71&&localRide71(a,v,dt))continue;\n  if(!a.lot&&dist(a,outside())>92){')
edit(1169,'let a=G.people[d.id];if(!a||speakingWith(a)', 'let a=G.people[d.id];if(skip&&journeys65.get(a)?.car71)finishJourney65(a);if(!a||speakingWith(a)')
edit(1655,"if(a.ride)return 'Driving';", "if(journeys65.get(a)?.car71)return a.ride?'Taxi to '+L[journeys65.get(a).to].n:'Meeting a cab';if(a.ride)return 'Driving';")
edit(2617,'const f=driver?driverOf(c):player?p.f:null;', 'const f=driver?driverOf(c):player?p.f:s===1?seatedLocal71(c):null;')
edit(2647,'if(openSide71)panel71(c,w,h,color,openSide71);', '''if(openSide71)panel71(c,w,h,color,openSide71);
 if(c.hire71){const a=G.people[c.hire71],e=journeys65.get(a)?.exchange71;if(e)rideBody71(a.f,e)}''')
edit(1098,'resume70:journeys65.get(a)?.to','resume70:journeys65.get(a)?.to,taxi71:journeys65.get(a)?.car71?.id')
after(1061,'if(a.resume70&&Number.isSafeInteger(v.taxi71)&&v.taxi71>0)a.taxi71=v.taxi71;')
edit(1498,'makePlans65();syncNPCs(true);','makePlans65();restoreLocal71();syncNPCs(true);')
edit(1551,'Outside work and classes, people make plans together.', 'Residents leave through doors and follow sidewalks, waiting at crossings. On longer journeys, people with the fare can hail a nearby working taxi. Ride and walking destinations survive a save. Outside work and classes, people make plans together.')