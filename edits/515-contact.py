# 515 · Short contact on foot. Ranged equipment, gestures in a vehicle and
# the sparring club keep their own input, distance and scoring rules.
section(2413,'function arcadeAction(point){','function movePose(){',part('contact515.js'))
edit(2413,'function focusInView(maxD,point=null,gesture=false){', '''function focusInView(maxD,point=null,gesture=false){
 if(maxD<=2.4&&closeKit515())return focus515(maxD,point);''')
edit(2413,"if(p.armed){p.armed=false;drag=null;", "if(p.armed){strike515=null;p.armed=false;drag=null;")
edit(2413,"if(!p?.armed||inFacility()||exchange||G.rideJob||worldTime-", "if(strike515||!p?.armed||inFacility()||exchange||G.rideJob||worldTime-")
edit(2413,"return worldTime-(p.lastMove??-2)<.34?'reach':'ready'", "if(closeKit515())return strike515?'strike515':'guard515';\n return worldTime-(p.lastMove??-2)<.34?'reach':'ready'")
edit(1496,'function startWorld(g,loaded=false){','function startWorld(g,loaded=false){\n strike515=flinch515=null;')
edit(2743,"focusInView(armedWeapon()==='fists'&&!car()?2.4:14,null,true)","focusInView(closeKit515()?2.4:14,null,!closeKit515())")
edit(2984,"let aim=movePose()==='ready'?camYaw:p.gestureYaw??camYaw;p.a+=ad(p.a,aim)*Math.min(1,dt*24)","let pose515=movePose(),aim=pose515==='ready'||pose515==='guard515'?camYaw:p.gestureYaw??camYaw;p.a+=ad(p.a,aim)*Math.min(1,dt*(strike515?17:24))")
after(2985,'if(strike515||flinch515)advance515(dt);')
edit(2432,"function socialPose(a){", "function socialPose(a){if(recoil515(a))return 'recoil515';")
slot515=next(i for i,t in enumerate(src,1) if 'function person197(a)' in t)
edit(slot515,"a.down?'down':callerBusy(a)?'call':a.seated?", "a.down?'down':recoil515(a)?'recoil515':callerBusy(a)?'call':a.seated?")
# Keep the two-character performance on the ordinary articulated rig. The
# eye camera already omits the player's head. Let it see the guarded hands.
edit(2795,'&&!ridingWheel()&&!p.armed){','&&!ridingWheel()&&(!p.armed||closeKit515())){')
edit(2795,"'hands':routinePose()||(lower52>.006?'quiet52'", "'hands':closeKit515()?movePose():routinePose()||(lower52>.006?'quiet52'")
edit(2554,' const patient120=!preview', ''' const hand515=!pose&&(act==='strike515'||act==='guard515'||act==='recoil515')?motion515(act):null;
 if(hand515){leanPose+=hand515.lean;roll+=hand515.roll}
 const patient120=!preview''')
edit(2554,"if(act==='round53'){foot[2]", "if(hand515&&!moving){foot[2]-=side*hand515.lead*.13;knee[2]-=.052+side*hand515.lead*.05}if(act==='round53'){foot[2]")
edit(2554,"if(act==='round53')clubHands53", "if(hand515)arm515(hand515,side,elbow,hand,bob,wide);if(act==='round53')clubHands53")
edit(2554,"if(act==='round53')glove53(elbow,hand);else if(simple", "if(act==='round53')glove53(elbow,hand);else if(hand515&&!hand515.recoil)oval(...hand,.077,.086,.08,skin,7);else if(simple")
# One warning at speaking distance, not a fresh order every simulation tick.
edit(2930," o.order=0;\n const t339=", " if(d>2.7)o.order=0;\n const t339=")
edit(2930,"if(d>1.27||!footSegment(o,p,o.lot,.22)){o.check=0;", "if(d>1.27||!footSegment(o,p,o.lot,.22)){o.check=0;o.order=0;")
edit(2930," o.motion=0;o.a=angle(o,p);if(!o.order&&!G.officerOrdered){G.officerOrdered=true;toast(G.surrender?", " o.motion=0;o.a=angle(o,p);if((!o.order||o.yield515!==!!G.surrender)&&!G.officerOrdered){o.yield515=!!G.surrender;G.officerOrdered=true;toast(G.surrender?")
