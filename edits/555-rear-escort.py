# A booking car has two occupants. t.driver is the historical name of the
# arrested motorist (also used by 427); driverOf(c) is the actual officer.
before(2412,part('rear555.js'))
edit(2412,' const passenger=freeFoot(sideSpot(c,1)),driver=freeFoot(sideSpot(c,-1));', ''' if(a===p)return loadRear555(t,a,o,dt,step,pace);
 const passenger=freeFoot(sideSpot(c,1)),driver=freeFoot(sideSpot(c,-1));''')
edit(2412,' if(inside){\n  const lead=t.front525?', ''' if(a===p&&secure555(t,a,o,dt,step,pace))return true;
 if(inside){
  const lead=t.front525?''')
# pauseCitizen normally releases the old vehicle. During restore a secured
# rider is already in *this* case's car; don't release and then route alone.
edit(2423,'a.seated=false;a.ride=0;a.path=a.target=null;',"a.seated=false;if(reason!=='custody'||!carRef?.booking||courtFor(a)?.ride!==carRef.id)a.ride=0;a.path=a.target=null;")
edit(2423,'  if(t.staff384){officer.path=officer.endPath=null;officer.order=0;officer.motion=0;t.front525=!!a.lot&&dist(officer,door)<dist(a,door)', '''  if(a===p&&!t.staff384&&!a.lot){
   const side=doorSide(c,-1)||-1;
   t.staff384={unit:c.id,f:driverOf(c),side,hp:100,lot:'',...freeFoot(sideSpot(c,side)),a:c.a,ph:0,emerging:0,motion:0}
  }
  if(t.staff384){const u=t.staff384;u.in428=false;u.path=u.endPath=null;u.order=0;u.motion=0;t.front525=!!a.lot&&dist(u,door)<dist(a,door)''')
edit(2423,'door536:num(o.door536,0,0,.72),','door536:num(o.door536,0,0,1.54),secure555:num(o.secure555,1.38,0,1.38),close555:num(o.close555,0,0,.71),')
edit(2423,'door536:t.load525||0','door536:t.load525||0,secure555:t.secure555||0,close555:t.close555||0')
edit(2423,'t.load525=saved.door536;', 't.load525=saved.door536;t.secure555=saved.secure555;t.close555=saved.close555;if(a===p&&t.load525>=1.54)t.driver=a.f;')
edit(2423,'  t.elapsed+=dt;if(t.boarding>0)', '  t.elapsed+=dt;if(t.after555){c.door=c.rear428=0;t.after555=false}if(t.boarding>0)')
# The rear hinge and seat were originally spectator/taxi only. Share the
# rear seat, head restraint, camera and real wheel rig with local play.
edit(2105,'function rear454(c){','function rear454(c){\n if(c.type===8&&c.booking)return 1;')
edit(3147,'c.door>.001&&c.type===8&&watching','c.door>.001&&c.type===8&&(watching||c.booking)')
edit(2617,'if(G.rideJob&&rear454(c))return look455(c,yaw);','if((G.rideJob||booked555(c))&&rear454(c))return look455(c,yaw);')
edit(2617,'c.id===p.ride&&s===(G.rideJob?1:-1)', '!c.booking&&c.id===p.ride&&s===(G.rideJob?1:-1)')
edit(2617,'if(watching&&c.type===8&&(c.booking||c.rider428))passenger428(c,close);', 'if(c.type===8&&(c.booking||watching&&c.rider428))passenger428(c,close);')
edit(2617,'s===1?seatedLocal71(c):null','s===1&&!c.booking?seatedLocal71(c):null')
s555=src[2616];a555=s555.index('function interior455(');b555=s555.index('function vehicle(',a555)
line(2617,s555[:a555]+s555[a555:b555].replace('G.rideJob','riding555').replace('if(c.coach175)return manualCoach175(c,false);','if(c.coach175)return manualCoach175(c,false);\n const riding555=G.rideJob||booked555(c);').replace('if(riding555){const f=driverOf(c)', 'if(booked555(c))screen555(c,cabZ,d);\n if(riding555){const f=driverOf(c)')+s555[b555:])
edit(3012,'let c=car(),r=G.parole','let c=booked555(car())?null:car(),r=G.parole')
edit(3036,'function handleKey(k){',"function handleKey(k){\n if(playing&&booked555(car())&&!['escape','c','r','e','1','2','3','4'].includes(k))return;")
edit(2554,'  if(aid527)grip527(','''  if(!preview&&p?.inCustody&&!p.ride&&!aid527&&(p.f===f||faceActors.get(f)===p))cuffs555(side,elbow,hand,should);
  if(aid527)grip527(''')
edit(2795,'!p.ward||walking202()', '(!p.ward||walking202())&&!riderMesh555()')
edit(2412,'for(const t of tripsToStation.values())draw(t.staff384)', 'for(const t of tripsToStation.values()){draw(t.staff384);if(t===riderMesh555())sill555(t)}')
edit(2423,"'Being driven to Central Station'",'transferHint555(d)')
edit(2423,"return group371('Door access',", "return custodyDebug555()+group371('Door access',")
edit(1475,'officer patrol police contact crash carjack stolen emergency stops', 'officer patrol police contact crash carjack stolen emergency stops custody escort booking detainee rear seat')
