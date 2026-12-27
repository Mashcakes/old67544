# Sport rigs used to rotate the shoes around the waist, while the helmet
# stood still. Feet, the torso, the head gear and the ball need different
# constraints. Leave the regular walk and the vehicle pose alone.
before(2179,part('cleats565.js'))
edit(2300,'if(leanPose){let v=y-.86;y=.86+v*cos(leanPose)+z*sin(leanPose);z=z*cos(leanPose)-v*sin(leanPose)}', 'if(leanPose){const pivot=joint565||.86,v=y-pivot;y=pivot+v*cos(leanPose)+z*sin(leanPose);z=z*cos(leanPose)-v*sin(leanPose)}')
edit(2300,'if(roll){let v=x;x=x*cos(roll)+y*sin(roll);y=y*cos(roll)-v*sin(roll)+abs(sin(roll))*.23}', 'if(roll){let v=x,w=y-joint565;x=x*cos(roll)+w*sin(roll);y=joint565+w*cos(roll)-v*sin(roll)+(joint565?0:abs(sin(roll))*.23)}')
edit(2299,'bodyFit48=null;roll=0;leanPose=0;trX=', 'bodyFit48=null;joint565=0;roll=0;leanPose=0;trX=')
edit(2179,'r.grip368=a.grip368||0;r.snap368=a.snap368||0;', '''r.snap368=cl(a.snap368||0,0,1);
 r.squat565=grid?Math.max(r.snap368,(a.line565||0)*.55):r.snap368;
 r.grip368=cl(a.grip368||0,0,1);r.ball565=ball;r.kind565=id;
 if(r.snap368&&dist(a,ball)<.64)r.grip368=Math.max(r.grip368,r.snap368);''')
edit(2179,'if(r.snap368)r.bend+=.72*r.snap368;', '''if(r.squat565){r.bend+=.85*r.squat565;r.gait*=1-r.squat565}
 if(r.grip368&&r.target368[1]<.42&&!court&&!ice)r.bend=Math.max(r.bend,.94*r.snap368);''')
edit(2179,'knee[2]-=.222*r.kick}', 'knee[2]-=.222*r.kick}\n stance565(r,side,knee,foot);')
edit(2554,'+(leap?.035:0);', '+(leap?.035:0)-(sportRig68?.squat565||0)*.263;')
edit(2554,'const torsoLean=leanPose+hush*.191;if(hush||aid527)leanPose=0;', '''if(sportRig68){const r=sportRig68;r.bob565=bob;r.roll565=roll=cl(roll,-.41,.41);r.lean565=leanPose=cl(leanPose,-.3,1.09)}
 const torsoLean=leanPose+hush*.191;if(hush||aid527||sportRig68)leanPose=0;if(sportRig68)roll=0;''')
edit(2554,' leanPose=torsoLean;veil304=mask304;', ''' leanPose=torsoLean;if(sportRig68){joint565=.86+bob;roll=sportRig68.roll565}veil304=mask304;''')
section(2179,'function guide368(r,side,e,h,bob){','// Free courts use one loose ball',part('hands565.js')+'\n')
# Shift the center's hips behind the spot and set both lines before the snap.
edit(2179,' bind368(frame,s);return s.positions=', ''' if(s.play.snap75!=null)stanceLine565(s,frame);
 bind368(frame,s);return s.positions=''')
edit(2179,"if(id==='stadium')gridironKit(cast[side][i],side);", "if(id==='stadium'){kitMount565(a,cast[side][i],rig);gridironKit(cast[side][i],side);tr()}")
edit(2179,"'#ffb75b',h=f.height||1;", "'#ffb75b',h=1;")
edit(2179,'tr(a.x,a.z,r.yaw,a.y);\n  for(const k of [-1,1])for(const j of [-1,0,1])box(j*.125,.971*sc,k*.151,.055,.394*sc,.024', '''kitMount565(a,f,r);
  for(const k of [-1,1])for(const j of [-1,0,1])box(j*.125,.971,k*.151,.055,.394,.024''')
edit(2179,'oval(0,1.763*sc,-.014,.175,.079,.194,', 'oval(0,1.763,-.014,.175,.079,.194,')
edit(2179,'athlete68(f,s,a,ball,0,i+1,false),sc=f.height||1;', 'athlete68(f,s,a,ball,0,i+1,false);')
edit(2179,"if(s.f.id==='icePark')for(const k of [-1,1])box(k*.13,.04", "tr(a.x,a.z,r.yaw,a.y);if(s.f.id==='icePark')for(const k of [-1,1])box(k*.13,.04")
