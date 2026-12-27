# Feet, not the centre of the player, stay put on the support half of a
# stride. Don't disturb the set stance, kick, bat, or loose-ball rigs.
before(2179,part('footwork586.js'))
edit(2179,'members.push({...face,look:f.id', 'members.push({...face,shoes:4,look:f.id')
edit(2179,'const turn=ad(r.yaw,direction);r.yaw+=reset?turn:cl(turn*k,-dt*7.3,dt*7.3);','''const turn=ad(r.yaw,direction),pivot=reset?turn:cl(turn*k,-dt*7.3,dt*7.3);r.yaw+=pivot;''')
section(2179,' if(moving)r.walk+=dt*(ice?', ' r.reach=mix(r.reach,', ''' if(moving)stride586(r,f,dx,dz,travel,dt,pivot,ice);
 r.time=now;r.x=a.x;r.z=a.z;r.air586=a.lift68||0;''')
edit(2179,'r.bend+=.85*r.squat565;r.gait*=1-r.squat565', 'r.bend+=.85*r.squat565')
edit(2179,'humanoid(f,a.x,a.z,r.yaw,r.walk,r.gait,a.y+', 'humanoid(f,a.x,a.z,r.yaw,r.walk,r.gait*(1-r.squat565),a.y+')
edit(2179,'function runLeg68(side,knee,foot){\n const r=sportRig68;', '''function runLeg68(side,knee,foot){
 const r=sportRig68;
 if(r.step586)sole586(r,side,knee,foot);''')
edit(2179,' if(r.ice){foot[0]+=side*(.046+.136*r.gait*abs(sin(r.walk)));knee[2]-=.086*r.gait}', '')
edit(2179,' stance565(r,side,knee,foot);', ''' stance565(r,side,knee,foot);
 if(r.ice){
  foot[1]+=.063;
  box(foot[0],foot[1]-.172,foot[2]-.038,.036,.067,.322,'#91a8bf');
  box(foot[0],foot[1]-.137,foot[2]-.047,.076,.036,.267,'#24394b')
 }''')
edit(2179,"if(ice){stick567(a,yaw,ball);for(const k of [-1,1])box(k*.13,.063,0,.044,.083,.34,'#8699a8')}", 'if(ice)stick567(a,yaw,ball);')
edit(2179,"tr(a.x,a.z,r.yaw,a.y);if(s.f.id==='icePark')for(const k of [-1,1])box(k*.13,.04,0,.044,.068,.338,'#828da1')",'tr()')
# A linesperson used to mirror 65% of even a punt's speed, then signal a
# score with rigid legs while still moving. Keep a real chase and recovery.
edit(2179,'else if(judge)a=worldField(id,cl(along*.65,-w+2,w-2),', 'else if(judge)a=worldField(id,lineRun586(crew[i],s,cl(along*.65,-w+2,w-2),w),')
edit(2179,'  humanoid(crew[i],a.x,a.z,yaw,s.elapsed*(judge?5.1:2.76),signal||base?0:judge?.49:.14,a.y,1,pose,true);\n  tr(a.x,a.z,yaw,a.y);const scale=crew[i].height||1;', '''  const scale=crew[i].height||1;
  if(judge&&!base){
   Object.assign(a,{yaw,pose,gait:0});
   const r=athlete68(crew[i],s,a,ball,0,2,false);kitMount565(a,crew[i],r)
  }else{
   humanoid(crew[i],a.x,a.z,yaw,s.elapsed*2.76,base?0:.14,a.y,1,pose,true);tr(a.x,a.z,yaw,a.y)
  }''')
edit(2179,"box(x,.94*scale,z,.064,.415*scale,.036,'#181e2b')", "box(x,.94,z,.064,.415,.036,'#181e2b')")
edit(2179,'  if(judge){oval(0,1.774*scale,-.023,.185,.071,.19,', '  if(judge){oval(0,1.774*(base?scale:1),-.023,.185,.071,.19,')
edit(2179,'box(0,1.747*scale,-.207,.263,.038,.156,', 'box(0,1.747*(base?scale:1),-.207,.263,.038,.156,')
