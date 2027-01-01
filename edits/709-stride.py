# Same distance integrator in the creator, the street and NPC locomotion.
# Retain the established walk, quiet step, sports, crutch and landing rigs.
unique690('const contact383=m=>.5-.254*(1-(1-cl((m-.69)/.31,0,1))**1.65);', '''const contact383=m=>.5-.289*(1-(1-cl((m-.69)/.31,0,1))**2.07);
'''+part('stride709.js'))
unique690('const span383=(f,m)=>(.116+.315*m+.02*sin(PI*m))*cl(walkProfile(f)[2]*(1+legBias48(f)*.81)*(1-heelGain(f)*.021),.81,1.105);', '''function span383(f,m){
 const base=(.116+.315*m+.02*sin(PI*m))*cl(walkProfile(f)[2]*(1+legBias48(f)*.81)*(1-heelGain(f)*.021),.81,1.105);
 if(m<=.66)return base;
 const stride=profile709(f);
 return mix(base,(.371+.041*portion(m,.81,1))*stride.reach,easeBody(portion(m,.66,.95)))
}''')
unique690(' if(air){\n  const lead=side*(1-.38*j.t);', ''' if(m>.66&& !j)recover709(f,t,u,m,side,foot,knee,ground);
 if(air){
  const lead=side*(1-.38*j.t);''')
unique690('const swing=sin(phase),sw=swing*moving,breath=', '''const runner709=planted692&&!hush&&!spring692&&moving>.66?profile709(f):null;
 const swing=sin(phase),sw=swing*moving,breath=''')
unique690('  if(spring692)leanPose+=.16*spring692.bend;', '''  if(spring692)leanPose+=.16*spring692.bend;
  if(runner709){
   const weight=easeBody(portion(moving,.66,.96));
   leanPose=mix(leanPose,runner709.lean*(.49+.51*sprinting)+.012*cos(2*phase),weight*.78);
   roll=mix(roll,.026*sin(phase+.35)*runner709.drive,weight*.73)
  }''')
unique690('arms692(phase,side,moving,elbow,hand,xx,should,gait,tread,spring692,sportRig68);', '''arms692(phase,side,moving,elbow,hand,xx,should,gait,tread,spring692,sportRig68);
  if(runner709)drive709(runner709,phase,side,moving,elbow,hand,xx,should);''')
unique690('  let q=side*sw,lift=', '  form.toe709=null;let q=side*sw,lift=')
unique690('  if(whole||f.shoes===bare458){\n   oval(foot[0]', '''  if(runner709&&foot[3]&&!poseLift)form.toe709={y:foot[1],z:foot[2],s:sin(foot[3]),c:cos(foot[3])};
  if(whole||f.shoes===bare458){
   oval(foot[0]''')
unique690(' leanPose=torsoLean;hang652=cloth652?', ' form.toe709=null;leanPose=torsoLean;hang652=cloth652?')
unique690(' const m=bodyFit48,h=y-m.bob;', ''' const m=bodyFit48,t=m.toe709;
 if(t){const a=y-t.y,b=z-t.z;y=t.y+a*t.c+b*t.s;z=t.z+b*t.c-a*t.s}
 const h=y-m.bob;''')
unique690('Automatic styles follow temperament, activity, build and identity.', 'Stride and arm swing follow background, build, shoes and temperament.')
unique690("'Preview run',()=>{openLook();", "'Preview run',()=>{previewRun709();")
