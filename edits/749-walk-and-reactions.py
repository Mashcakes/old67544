# Keep the distance-based skeleton, activity rigs, save keys and controls.
# New choices also reach the creator, the wardrobe and the existing console.
unique690('Object.assign(walkStyles,moreWalks);', 'Object.assign(walkStyles,moreWalks);\n'+part('carriage749.js')+'\n')
unique690("walk:key('walk',{auto:1,...walkStyles}),gesture:","footPace749:f.footPace749==='walk'?'walk':'jog',walk:key('walk',{auto:1,...walkStyles}),gesture:")
unique690('function naturalWalk(f){', 'function naturalWalk(f){\n const custom=habit749(f);if(custom)return custom;')
unique690("return f.gender==='woman'?'poised':f.gender==='man'?'grounded':'easy'", "return f.structure>=8?'measured':f.flexibility>=7?'coast749':'easy'")
unique690("f.patience>6?'steady':f.gender==='woman'?'open':f.gender==='man'?'steady':'subtle'", "f.patience>6?'steady':f.trait==='host'||f.expressive>=7?'warm749':f.expressive<=4||f.structure>=7?'nod749':'steady'")
unique690('function rememberActor(a,f){if(f&&', 'function rememberActor(a,f){if(f)actors749.set(f,a);if(f&&')
# The regular pace is optional. Shift and the outer touch-stick zone still run.
unique690('let speed=(1-legPain120(p)*.0029)', "const walk749=p.f.footPace749==='walk'&&!sprint&&!quiet52&&!needsCrutches(p)&&!inSurf();\nlet speed=(1-legPain120(p)*.0029)")
unique690('(sprint?7.4:3.8)*(trait(\'athlete\')?', "(sprint?7.4:walk749?1.46:3.8)*(trait('athlete')?")
unique690('(sprint?1:quiet52?.48:.83)*moved', '(sprint?1:quiet52?.48:walk749?.61:.83)*moved')
unique690("const speed=demo==='run'?7.4:demo==='jog'?3.8:1.46;", "const speed=demo==='run'?7.4:(demo==='jog'?3.8:1.46)*walkRate(f);")
unique690("if(preview){if(demo==='greet')act='wave';", "if(preview){if(demo==='listen')act='listen';if(demo==='greet')act='wave';")
unique690("act==='watch52'||act==='talk'||act==='call'||act==='wave'", "act==='watch52'||act==='listen'||act==='laugh'||act==='hands'&&cues749.has(actors749.get(f))||act==='talk'||act==='call'||act==='wave'")
unique690('const bodyRoll692=roll;', '''const move749=planted692&&!hush&&!spring692&&!wrapping726&&!f.onScreen56&&!f.photo121&&!whole&&!simple?carriage749(f,a,act,phase,moving,gait,demo,preview):null;
 if(move749){leanPose+=move749.lean;roll+=move749.sway}
 const bodyRoll692=roll;''')
unique690('if(planted692)leg692(f,phase,side,moving,knee,foot,hip-poseLift,spring692,whole);', '''if(planted692){leg692(f,phase,side,moving,knee,foot,hip-poseLift,spring692,whole);
   if(move749&&foot[3]&&!poseLift)shoe749(move749,foot,knee,hip,f)}''')
unique690('if(base334)core334(hip,wide,waistW,shoulder,should,skin,whole);', '''if(move749){const turn=Math.atan2(trS,trC)+move749.twist;trC=cos(turn)*trScale;trS=sin(turn)*trScale}
 if(base334)core334(hip,wide,waistW,shoulder,should,skin,whole);''')
unique690("else if(act==='hands'||act==='stumble'){elbow=[xx*1.62", "else if(!move749&&(act==='hands'||act==='stumble')){elbow=[xx*1.62")
unique690("else if(act&&!hush&&!['preview','seat','reach'", "else if(act&&!hush&&!(move749&&(act==='hands'||act==='listen'))&&!['preview','seat','reach'")
unique690("if(dance)rhythmArm(f,side,hand,elbow,bob,phase,wide);else if(act==='talk'||act==='wave')gestureHands", "if(dance)rhythmArm(f,side,hand,elbow,bob,phase,wide);else if(move749)arm749(move749,f,act,side,elbow,hand,bob,xx);else if(act==='talk'||act==='wave')gestureHands")
unique690("else if(f.onScreen56?.sight223)turnHead223(f.onScreen56.sight223,x,z,y,Y,f.height);", """else if(f.onScreen56?.sight223)turnHead223(f.onScreen56.sight223,x,z,y,Y,f.height);
 else if(move749&&!look213)turnHead223({yaw:Math.atan2(trS,trC)+move749.gaze-move749.twist*.76,pitch:cl(leanPose*.26+move749.pitch,-.29,.36)},x,z,y,Y,f.height*scale);""")
unique690('const face=faceState(f,act,preview,pose);if(look213)', '''const face=faceState(f,act,preview,pose);
 if(move749){face.gaze=cl(face.gaze+move749.gaze*.018,-.015,.015);if(move749.brace>.28){face.e='worried';face.smile=-.44;face.closed=move749.blink}if(demo==='tired'){face.e='tired';face.smile=-.21}}
 if(look213)''')
# Notice only something the game already registered, not a hidden threat.
unique690("w.react=horn?'wave':'call';w.alertYaw=angle(w,q)", "w.react=horn?horn749(w,q):'call';w.alertYaw=angle(w,q)")
unique690("a.nextStartle=worldTime+24;a.react='hands';", "notice749(a,c,'brace',2.3);a.nextStartle=worldTime+24;a.react='hands';")
unique690("a.react=threat?'hands':shout?'talk':'listen';", "a.react=threat?'hands':shout?'talk':'listen';notice749(a,q,threat?'brace':'look',a.reactUntil-worldTime);")
unique690("Sound.cue440('horn',c);c.driverLine=line;", "if(p&&!p.ride&&!p.lot&&dist(c,p)<11)horn749(p,c);Sound.cue440('horn',c);c.driverLine=line;")
unique690("function previewRun709(){editModel=clone(p.f);show('look',{motion709:true,styleTab:'motion',pose:'run',owned:true})}", "function previewRun709(pose='run'){editModel=clone(p.f);ccAngle=pose==='run'?PI*.56:PI*.84;show('look',{motion709:true,styleTab:'motion',pose,at749:realTime,owned:true})}")
unique690("for(const k of ['walk','gesture','expression'])p.f[k]=f[k]", "for(const k of ['walk','gesture','expression','footPace749'])p.f[k]=f[k]")
unique690("Select or drag to wear</small>`+btn('Laundry',", "Select or drag to wear</small>`+btn('Movement',()=>previewRun709('walk'),'small',!!(p.q.length||p.armed||p.down||p.ride||base349()),'body')+btn('Laundry',")
unique690("html+=options('Walk style','walk',{auto:'Automatic · '+walkStyles[naturalWalk(f)][0],...Object.fromEntries(Object.entries(walkStyles).map(([k,v])=>[k,v[0]]))});", """const demo749=(label,k,choices,pose)=>select(label,f[k],choices,v=>{f[k]=v;o.pose=pose||v;o.closeUp=false;refresh()});
  html+=demo749('Walk style','walk',walks749(f),'walk')+demo749('Everyday pace','footPace749',paces749);""")
unique690("o.pose='greet';refresh()", "o.pose='greet';o.closeUp=false;refresh()")
unique690("jump:'Jump',greet:'Greet',dance:'Dance',chat:'Talk'", "jump:'Jump',greet:'Greet',listen:'Listen',startle:'Startled',tired:'Tired',dance:'Dance',chat:'Talk'")
unique690("choice('Resting expression','expression',expressionNames);if(creation)html+=voicePicker109(f,refresh);", "choice('Resting expression','expression',expressionNames);")
unique690('Stride and arm swing follow background, build, shoes and temperament. Pick any style to override them. Expressions also change with mood.</p>`', 'Automatic follows your background and temperament. Choose Walk for an unhurried pace. Hold Shift or push the stick all the way to sprint.</p>`;\n  if(creation)html+=voicePicker109(f,refresh);')
unique690('</span> · ${walkProfile(f)[0].toUpperCase()}', '</span> · <span class="style749">${walkProfile(f)[0].toUpperCase()}</span>')
region711(" h+=group371('Movement',esc(walkProfile(f)[0])", " h+=group371('Local accent'", """ h+=group371('Movement',esc(walkProfile(f)[0])+' · '+esc(footwear[f.shoes]?.[0]||'Flat sole'),pair(field('Walk style','walk',walks749(f)),field('Gestures','gesture',gestureNames))+
  (a===p?field('Everyday pace','footPace749',paces749)+action371(...[['Preview walk','walk'],['Preview run','run'],['Preview reaction','startle']].map(([label,pose])=>btn(label,()=>previewRun709(pose),'small',false,'body'))):''));
""")
unique690('gender pronouns personality voice speaking singing family pregnancy capacity cycle rhythm health height', 'gender pronouns personality walk style gait gestures movement reactions body language everyday pace voice speaking singing family pregnancy capacity cycle rhythm health height')
# Keep the actual animation in view while scrolling the controls on a phone.
edit(286,'</style>',part('movement749.css')+'\n</style>')
unique690("v=>{o.pose=v;o.closeUp=['smile','tense','sad','chat','laugh']", "v=>{o.pose=v;o.at749=realTime;o.closeUp=['smile','tense','sad','chat','laugh']")
unique690('heelGain(f)*.012,2.1);tr();disc(0,0,0,.83',"heelGain(f)*.012,current().arg.styleTab==='motion'?Math.min(1.86,1.93*W/H):2.1);tr();disc(0,0,0,.83")
unique690('leavePreview();handlers=[];', "const scroll749=keep&&activePreview&&u.arg.styleTab==='motion'?el.querySelector('.create-cols>div:has(.demo-moves)')?.scrollTop:0;\nleavePreview();handlers=[];")
unique690("if(['create','look','consult96','atelier97'].includes(u.id))enterPreview();", "if(['create','look','consult96','atelier97'].includes(u.id))enterPreview();\nif(scroll749)el.querySelector('.create-cols>div:has(.demo-moves)')?.scrollTo(0,scroll749);")
