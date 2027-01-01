# Use the in-world model once per change of clothes. The main scene and
# the character creator retain ownership of their camera and canvas.
region711('function figure707(){','// Spatial placement is metadata',part('figure720.js')+'\n')
unique690('function bind651(o){\n const el=', 'function bind651(o){\n draw720();\n const el=')
edit(286,'</style>', '.actor707 canvas.figure707{object-fit:contain;object-position:center bottom}.slotPanel651 .actor707{overflow:hidden}\n</style>')
# Preserve distance phase, heel contacts, cadence of footsteps and movement
# input. A supporting shoe still cancels the actual world velocity.
region711('function recover709(f,t,u,m,side,foot,knee,ground){','function previewRun709()',part('motion720.js')+'\n')
unique690('const contact383=m=>.5-.289*(1-(1-cl((m-.69)/.31,0,1))**2.07);', 'const contact383=m=>.5-.279*(1-(1-cl((m-.63)/.37,0,1))**1.36);')
unique690('return (.012-weight*(.021+.017*m))*m*(.61+.39*gait[3])', 'return (.007-weight*(.015+.016*m))*m*(.69+.31*gait[3])')
unique690('foot[1]=ground+m*fold*(.084+.238*run)*(.82+.42*run*cos(PI*u));','''foot[1]=ground+m*fold*(.092+.221*run)*(.84+.37*run*cos(PI*u));
 if(u>0&&!j)foot[3]=cl(m*fold*(.16+.43*cos(PI*u)),-.13,(foot[1]-ground)*3.97);''')
unique690('if(runner709&&foot[3]&&!poseLift)', 'if(planted692&&!hush&&foot[3]&&!poseLift)')
unique690('knee[2]-=.043*run*fold+.031*air', 'knee[2]-=.015*run*fold+.031*air')
unique690('const back=drive+.075,front=back-(.35+run*.94+.19*drive),weight=easeBody(full/.36);', 'const back=drive*(.78+.22*run)+.068,front=back-(.305+run*.94+.13*drive),weight=easeBody(full/.44);')
unique690('breath=sin(time*2.7)*(pose?.cab275?.0028:.008)', 'breath=sin(realTime*1.51+f.height*18+gait[2])*(pose?.cab275?.0028:.005)')
unique690('const bodyRoll692=roll;', '''if(planted692&&!spring692&&!hush&&!act||planted692&&preview&&!dance&&!spring692){
  const rest=1-easeBody(moving/.44),s=realTime*.83+f.height*18+gait[2];
  roll+=rest*.017*sin(s);leanPose+=rest*.009*sin(s*.72);
  if(moving>.1)roll*=.76
 }
 const bodyRoll692=roll;''')
unique690('runner709.lean*(.49+.51*sprinting)+.012*cos(2*phase)', 'runner709.lean*(.54+.42*sprinting)+.007*cos(2*phase)')
unique690('if(runner709)drive709(runner709,phase,side,moving,elbow,hand,xx,should);', '''if(runner709)drive709(runner709,phase,side,moving,elbow,hand,xx,should);
  else if(planted692&&!spring692&&moving<.41&&(!act||preview)){
   const a=(1-easeBody(moving/.41))*sin(realTime*1.12+side*.95+f.height*8);hand[2]-=.018*a;elbow[2]-=.009*a;hand[0]-=side*.012*a
  }''')
# All helmets, face guards and hair share the head's transformed origin. Do
# not mount football helmets a second time on an un-substituted player.
unique690("  if(id==='stadium'){kitMount565(a,cast[side][i],rig);gridironKit(cast[side][i],side);tr()}", "  if(id==='stadium')tr(a.x,a.z,yaw,a.y+(a.lift68||0));")
unique690('const kit568=sportRig68&&headgear568(f,Y,sportRig68);', '''const kit568=!pose?.helmet&&sportRig68&&(sportRig68.kind565==='stadium'?gridironKit(f,Y,shoulder):headgear568(f,Y,sportRig68));''')
region711('function gridironKit(f,side){','function stadiumFans(s){',part('shell720.js')+'\n')
unique690('if(!simple&&f.jewel>=9)seasonAccents(f,Y,sw);', 'if(!simple&&!kit568&&!pose?.helmet&&f.jewel>=9)seasonAccents(f,Y,sw);')
region711('function riderHelmet(f,y,m){','function finishTrim(c,w,l,h){', '''function riderHelmet(f,y,m){
 cap720(y,m.color,m.motor?'motor':'cycle','#25364b');
 if(m.motor){
  box(0,y-.006,-.19,.314,.104,.051,'#203347');box(0,y+.029,-.218,.26,.013,.009,'#76adbd');
  box(0,y-.104,-.143,.322,.069,.112,m.color);box(0,y-.096,-.2,.155,.021,.016,'#293e4e')
 }else for(const side of [-1,1])link([.163*side,y-.039,.048],[.089*side,y-.158,-.074],.009,'#1c2730',.009,5)
}
''')
unique690('oval(0,y+.097,.008,.192,.135,.203,color,8);', "cap720(y,color,base&&!r.receiver568?'cap':'ice',trim);")
unique690('box(.164*i,y-.06,.01,.063,.164,.221,color);', 'box(.17*i,y-.043,.018,.054,.154,.192,color);')
unique690('if(f.shades&&!(preview&&', 'if(f.shades&&!pose?.helmet&&!sportRig68&&!(preview&&')
