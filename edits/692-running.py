# A stride is still driven by displacement. The supporting shoe and leg are
# below the hip joint, not children of the swaying trunk. The same cycle
# runs in Motion, in town and for the arm drive of the live match rigs.
after(816,part('running692.js'))
unique690('const contact383=m=>.5-.181*cl((m-.69)/.31,0,1);','const contact383=m=>.5-.254*(1-(1-cl((m-.69)/.31,0,1))**1.65);')
unique690('const span383=(f,m)=>(.116+.315*m)*cl(walkProfile(f)[2]*(1+legBias48(f)*.81)*(1-heelGain(f)*.021),.72,1.13);', '''const span383=(f,m)=>(.116+.315*m+.02*sin(PI*m))*cl(walkProfile(f)[2]*(1+legBias48(f)*.81)*(1-heelGain(f)*.021),.81,1.105);''')
# While decelerating, including coasting after releasing the stick, the
# body still travels. Do not play extra steps for an already stationary body.
unique690('cycle383(p.f,runAnim,distance);','cycle383(p.f,effort692(runAnim),distance);')
unique690('pace113(0,0,dt,false);runAnim=mix(runAnim,0,cl(dt*9,0,1));', '''const braking692=coords(p);pace113(0,0,dt,false);runAnim=mix(runAnim,0,cl(dt*9,0,1));
 const glide692=dist(p,braking692);if(!swimming()&&glide692>.00008){phase458(glide692);footfall52(glide692)}''')
unique690('if(jump<0){jump=jumpV=0;if(!swimming())Sound.sole458(p,0,1)}', 'if(jump<0){jump=jumpV=0;if(!swimming()){landed692.set(p,worldTime);Sound.sole458(p,0,1)}}')
# Motion preview uses normal footwear, gesture overrides and body proportions.
unique690("tabs({idle:'Idle',walk:'Walk',greet:'Greet',dance:'Dance',chat:'Talk',laugh:'Laugh',smile:'Smile',tense:'Tense',sad:'Sad'}", "tabs({idle:'Idle',walk:'Walk',jog:'Jog',run:'Run',jump:'Jump',greet:'Greet',dance:'Dance',chat:'Talk',laugh:'Laugh',smile:'Smile',tense:'Tense',sad:'Sad'}")
unique690("function poseQuick(o){return btn(o.pose==='walk'?'Stand':'Walk',()=>{o.pose=o.pose==='walk'?'idle':'walk';o.closeUp=false;redraw(true)},'small '+(o.pose==='walk'?'selected':''),false,'body')}","function poseQuick(o){const active=['walk','jog','run','jump'].includes(o.pose);return btn(active?'Stand':'Walk',()=>{o.pose=active?'idle':'walk';o.closeUp=false;redraw(true)},'small '+(active?'selected':''),false,'body')}")
unique690("if(preview&&demo==='walk'){moving=.72;phase=realTime*7.46*strideTempo(f)}", """if(preview&&['walk','jog','run'].includes(demo)){
  moving=demo==='run'?1:demo==='jog'?.83:.61;sprinting=cl((moving-.72)*3.6,0,1);
  const speed=demo==='run'?7.4:demo==='jog'?3.8:1.46;phase=realTime*cycle383(f,moving,speed/60)*60
 }
 const spring692=jump692(f,preview,demo,leap);if(spring692){leap=spring692.air>0;if(preview)y+=spring692.air*.154*f.height}""")
unique690('const swing=sin(phase),sw=swing*moving,breath=', '''const planted692=!pose&&!swim&&!seated&&!fallen&&!riding&&!dance&&!f.pulse128&&!sportRig68&&!f.mobility&&(!act||preview||leap||act==='limp'||act==='quiet52'||act==='watch52'||act==='talk'||act==='call'||act==='wave'||act==='reach652'||act==='ready');
 if(planted692&&!preview&&p&&(p.f===f||faceActors.get(f)===p)){
  moving=effort692(moving);sprinting=cl((moving-.72)*3.6,0,1)
 }
 const swing=sin(phase),sw=swing*moving,breath=''')
unique690('bob=step*.048*moving*gait[3]+breath-hush*.164', '''bob=(planted692?bounce692(phase,moving,gait,spring692):step*.048*moving*gait[3])+breath-hush*.164''')
unique690(' const torsoLean=leanPose+hush*.191,cloth652=!!(hush||aid527||sportRig68||pose', ''' if(planted692){
  if(spring692)leanPose+=.16*spring692.bend;
  if(!preview&&p&&stride113?.a===p&&stride113.at===worldTime&&(f===p.f||faceActors.get(f)===p)){
   const across=stride113.vx*cos(a)+stride113.vz*sin(a);roll+=cl(across*.028,-.102,.102)*moving
  }
 }
 const bodyRoll692=roll;
 if(planted692)roll=0;
 const torsoLean=leanPose+hush*.191,cloth652=!!(hush||aid527||sportRig68||planted692&&moving>.04||pose''')
unique690('if(hush||aid527||sportRig68)leanPose=0;', 'if(hush||aid527||sportRig68||planted692)leanPose=0;')
unique690('if(moving>.01&&!swim&&!riding&&!leap&&!dance&&!fallen&&!seated&&!pose&&!preview&&!f.pulse128&&!sportRig68', 'if(!planted692&&moving>.01&&!swim&&!riding&&!leap&&!dance&&!fallen&&!seated&&!pose&&!preview&&!f.pulse128&&!sportRig68')
unique690('  if(leap){knee=[x0,.53+side*.09,-.19-side*.11];foot=[x0,.25+side*.08,.12-side*.23]}', '''  if(planted692)leg692(f,phase,side,moving,knee,foot,hip-poseLift,spring692,whole);
  else if(leap){knee=[x0,.53+side*.09,-.19-side*.11];foot=[x0,.25+side*.08,.12-side*.23]}''')
unique690('if(sportRig68){joint565=.86+bob;roll=sportRig68.roll565}veil304=mask304;', 'if(sportRig68){joint565=.86+bob;roll=sportRig68.roll565}else if(planted692){joint565=.86+bob;roll=bodyRoll692}veil304=mask304;')
unique690('  if(leap){hand=[xx*1.61,1.16+side*.125,-.155];elbow=[xx*1.35,1.21,.064]}', '''  if(planted692||sportRig68&&!sportRig68.ice)arms692(phase,side,moving,elbow,hand,xx,should,gait,tread,spring692,sportRig68);
  if(leap&&!spring692){hand=[xx*1.61,1.16+side*.125,-.155];elbow=[xx*1.35,1.21,.064]}''')
# Use the identity editor's normal character picker and the player's existing
# wardrobe preview; it does not save an outfit or teleport to a shop.
edit(1475,"shape attraction preference disposition',identity543", "shape attraction preference disposition walk jog sprint preview run running animation motion jump stride',identity543")
edit(1475," h+=group371('Voice','Speech, singing", """ h+=group371('Movement',esc(walkProfile(f)[0])+' · '+esc(footwear[f.shoes]?.[0]||'Flat sole'),field('Walk style','walk',{auto:'Automatic',...Object.fromEntries(Object.entries(walkStyles).map(([k,row])=>[k,row[0]]))})+
  (a===p?action371(btn('Preview run',()=>{openLook();ccAngle=PI*.56;Object.assign(current().arg,{styleTab:'motion',pose:'run',closeUp:false});redraw()},'small',false,'body')):''));
 h+=group371('Voice','Speech, singing""")
