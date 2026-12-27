# Feed the same crest, bridge or raised pavement to the tires and body.
# No velocity boost or separate jump command. Collisions stay on their deck.
after(2179,part('profile535.js'))
edit(790,'vehicleDrop=c=>c.showroom?0:c.deck88?-carLevel88(c):cl(wheels126(c)*.166,0,.96)-lift126(c.x,c.z);','vehicleDrop=c=>c.showroom?0:(c.deck88?-carLevel88(c):cl(wheels126(c)*.166,0,.96)-lift126(c.x,c.z))-(support535(c)?.rise||0);')
edit(2863,' const controls=motionInput(c,dt,fw,lr);',' const load535=support535(c);\n const controls=motionInput(c,dt,fw,lr);')
edit(2863,'grip=controls.grip*grip113(c,old)', 'grip=(load535?.load??1)*controls.grip*grip113(c,old)')
edit(2863,' c.s=cl(c.s,-(isOpenRide(c)?1.85:', ''' if(load535&&old>.1&&!c.braking&&abs(c.s)>.1)c.s-=cl(9.81*load535.grade*dt,-abs(c.s),abs(c.s));
 c.s=cl(c.s,-(isOpenRide(c)?1.85:''')
edit(2863,' saltStep(c,dt);observeDriving(c,dt,true,sand);',' settle535(c,dt);saltStep(c,dt);observeDriving(c,dt,true,sand);')
edit(2863,'if(roadTrip()&&guidedDrive(c,dt,fw,lr))return;', 'if(roadTrip()&&guidedDrive(c,dt,fw,lr)){settle535(c,dt);return}')
edit(2617,' if(!c.deck88&&!lift126(c.x,c.z))return bodyCar88(c,simple);',''' const support=support535(c);
 if(support){grade88=support;try{return bodyCar88(c,simple)}finally{grade88=null}}
 if(!c.deck88&&!lift126(c.x,c.z))return bodyCar88(c,simple);''')
edit(2617,' if(c.deck88)grade88=slope88(c);',' if(c.deck88||support535(c))grade88=support535(c)||slope88(c);')
edit(2105,' if(!c.deck88)return 0;\n const v=slope88(c);return (q.x-v.x)', ' if(!c.deck88&&!support535(c))return 0;\n const v=support535(c)||slope88(c);return (q.x-v.x)')
edit(2105,'side,r,yaw,y:r+.007,soft,tire,theta:', 'side,r,yaw,y:r+.007+(support535(c)?.compression||0),soft,tire,theta:')
edit(2453,' drain114(block,tree);',' drain114(block,tree);if(!v&&local&&tables535.has(i*32+j))mark535();')
edit(2899,'goal=trafficPace(c,goal,red,D);','goal=pace535(c,trafficPace(c,goal,red,D));')
edit(2899,'  c.km+=abs(c.s*dt)*.001;', '  if(c.d%2===1||contact535.has(c))settle535(c,dt,true);\n  c.km+=abs(c.s*dt)*.001;')
