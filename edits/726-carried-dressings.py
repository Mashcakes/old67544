# Keep pain, permanent injuries, mobility supports, treatment and recovery.
# A dressing is now a single inventory transaction shared by the bag, the
# body diagram, automatic care and the first-aid kit.
region711('function wrap659(i){','// Used from the inventory.',part('dressing726.js')+'\n')
unique690("if(k==='roll718'||k==='reader718')return tools718(k);", """if(k==='bandage')return bag===G.inv?apply726(worst659()):toast('Take the bandage first.');
if(k==='med'&&bag!==G.inv)return toast('Take the kit first.');
if(k==='roll718'||k==='reader718')return tools718(k);""")
unique690("else if(['med','bandage','pills'].includes(k)){if(!treat659(k))return}","else if(['med','pills'].includes(k)){if(!treat659(k))return}")
region711(" if(k==='bandage'){if(first<0)", '\n}\nconst eased659=', ''' if(first<0&&p.hp>=95&&p.bio.injury<1)return toast('You don’t need first aid.'),false;
 const why=unavailable726();if(why)return toast(why),false;
 const wrapped=[];
 for(let n=0;n<2;n++){
  const i=worst659();if(!wrap659(i))break;wrapped.push(i)
 }
 p.bio.injury=Math.max(0,p.bio.injury-2);p.hp=cl(p.hp+15,0,100);
 if(wrapped.length)show726(wrapped);else{toast(first<0?'First aid done':'First aid done · No bandages carried');useHands('firstAid',2)}
 return true''')
unique690("if(k==='med'||k==='bandage')useHands('firstAid',2);if(k==='kit'||k==='fuel')", "if(k==='kit'||k==='fuel')")
unique690("['First aid kit',65,'Dress two injuries']", "['First aid kit',65,'First aid · uses up to two carried bandages']")
unique690("()=>{if(!(G.inv.bandage>0))return;G.inv.bandage--;useHands('firstAid',2);wrap659(i);redraw(true)}", "()=>apply726(i)")
unique690('if(v.pain<=12||v.loss)return 1;if(r.care?.stay){v.dress=now()+24;return 1}', 'if(v.pain<=12||v.loss||r.care?.stay)return 1;')
unique690(" giveItem('bandage',3);giveItem('pills',1);", " giveItem('pills',1);")
unique690('Your take-home bandages and pain relief are with your things. Change the dressing once a day.', 'Take-home pain relief issued. Check your body map. Pick up bandages at the pharmacy and change dressings daily.')
unique690('if(a===p&&damage>5){hudTimer=0;saveTimer=38}', '''if(a===p&&damage>5){hudTimer=0;saveTimer=38;
  if(!part.loss&&part.pain>12&&G.inv.bandage>0)fresh726={actor:a,area:i,part,at:part.at,until:worldTime+20}
 }''')
unique690('function tick652(){\n const o=haul652();','function tick652(){\n if(fresh726)check726();\n const o=haul652();')
unique690('function startWorld(g,loaded=false){\n reloading548=null;', 'function startWorld(g,loaded=false){\n fresh726=null;if(handMotion?.actor726)handMotion=null;\n reloading548=null;')
# The on-foot, riding and seated rigs share the same timing and target.
unique690(' const swing=sin(phase),sw=swing*moving,breath=', ''' const wrapping726=!preview&&!fallen&&!leap&&!swim&&!sportRig68&&p&&(f===p.f||faceActors.get(f)===p)?pose726(seated||!!pose?.wheel):null;
 const swing=sin(phase),sw=swing*moving,breath=''')
unique690('step=cos(phase)**2,bob=(planted692?', 'step=cos(phase)**2,bob=-(wrapping726?.sink||0)+(planted692?')
unique690(' const bodyRoll692=roll;', ''' if(wrapping726){leanPose+=wrapping726.lean;roll+=wrapping726.tilt}
 const bodyRoll692=roll;''')
unique690('  if(knee[2]<fold652[0])fold652=', '''  if(wrapping726?.sink){foot[2]-=wrapping726.sink*(side===wrapping726.side?1.46:-.46);leg527(knee,foot,hip);if(side===wrapping726.side)knee[2]-=wrapping726.sink*.56}
  if(knee[2]<fold652[0])fold652=''')
unique690("  if(act&&act!=='reach652'&&!riderArm(","  if(!wrapping726&&act&&act!=='reach652'&&!riderArm(")
unique690('  const top=[side*(shoulder*.89),should-.008,0],bareArms=', '''  if(wrapping726)arms726(wrapping726,side,elbow,hand,bob,wide,shoulder,simple);
  const top=[side*(shoulder*.89),should-.008,0],bareArms=''')
unique690('if(region120?.pain>4&&region120.dress>now()&&!region120.loss&&!simple)', 'if(visible726(region120,wrapping726,side<0?4:5)&&!simple)')
unique690('if(arm120?.pain>4&&arm120.dress>now()&&!arm120.loss&&!simple)', 'if(visible726(arm120,wrapping726,side<0?2:3)&&!simple)')
unique690(' bodyFit48=null;if(bodyEye108&&!f.onScreen56)', ''' if(!whole&&!simple&&visible726(medical120?.parts?.[1],wrapping726,1)){
  box(.061*wide,waist+.14,-.205,.141,.087,.026,'#ece8da');box(.061*wide,waist+.156,-.22,.055,.052,.015,'#b0c6c1')
 }
 bodyFit48=null;if(bodyEye108&&!f.onScreen56)''')
unique690("if(pose?.helmet)riderHelmet(f,Y,pose);else if(!kit568){", """if(!kit568&&!pose?.helmet&&!simple&&visible726(medical120?.parts?.[0],wrapping726,0)){
 box(.078,Y+.051,-.16,.119,.044,.036,'#eae5dc');box(.078,Y+.053,-.181,.049,.041,.012,'#abc2bd')
}
if(pose?.helmet)riderHelmet(f,Y,pose);else if(!kit568){""")
unique690(" dash.classList.toggle('turn130'", " grip726(dash);dash.classList.toggle('turn130'")
