# The front door, address sheet and HUD share enterLot. Keep the safety,
# invitation and distance gates there. A private upper floor is not a street lot.
before(1411,part('threshold560.js'))
edit(789,'if(l?.dorm&&holdsKey(l.id)||ownerKey(l))return true;',"if(l&&l.id===G?.property?.home||l?.dorm&&holdsKey(l.id)||ownerKey(l))return true;")
edit(2993,'l=!p.lot?nearestPlace(c?11:7.3):null;', 'l=!p.lot?front560()||nearestPlace(c?11:7.3):null;')
edit(3003,"if(l&&l.entry&&!c&&!G.heat)a.push(['o',", "if(l&&l===homeLot()&&!c&&!G.heat)entryKeys560(a,l);else if(l&&l.entry&&!c&&!G.heat)a.push(['o',")
edit(2179," body+=place297(l);", " if(!inside&&l===homeLot()&&open&&!outdoor)body+=btn('Enter home',()=>enterLot(l.id),'primary fill',!!car()||!!G.heat||!!G.rideJob,'home');\n body+=place297(l);")
edit(2179,"else if(open)body+=`<div class=\"actions\">${btn(l.id===homeId()?'Enter home':'Walk inside',", "else if(open){if(l!==homeLot())body+=`<div class=\"actions\">${btn('Walk inside',")
edit(2179,"!!G.rideJob,'home')}</div>`;\n   else{", "!!G.rideJob,'home')}</div>`}\n   else{")
edit(1879,'doorway157();Sound.play(', 'auto484=null;held527=false;doorway157();Sound.play(')
# An input held before clicking a destination must not immediately erase it.
# A new movement key can still take over on the next simulation step.
edit(1411,' closeAll();auto484={id,arrive,lot:p.lot};', ' doorway157();closeAll();auto484={id,arrive,lot:p.lot};')
edit(1411,' v.auto={lot:p.lot,id:goal.id};', ' doorway157();v.auto={lot:p.lot,id:goal.id};')
edit(1411," if(end.level246>l.level246&&!hasAccess(l)||G.heat||p.q.length||G.rideJob||G.access?.forced)"," if(seat244()&&!inFacility())stand198();\n if(end.level246>l.level246&&!hasAccess(l)||G.heat||p.q.length||G.rideJob||G.access?.forced||G.surrender||inFacility())")
edit(1411,' walkTo314({x:door.x,z:door.z-.05});', ''' walkTo314({x:door.x,z:door.z-.05});
 if(!walkTarget&&!crossing333(p,door.x,door.z)){
  const path=stairPath246(p);
  if(path?.length)for(const spot of path.slice().reverse())walkTarget={...spot,tap314:door,next127:walkTarget}
 }''')
# The original ground-plane picker discarded every point outside ROWS*TILE,
# including the actual stairs. Test the projected steps before that plane.
edit(3119,'if(car()||!CAM||hitBank412(x,y))return;', 'if(car()||!CAM||hitBank412(x,y)||hit560(x,y))return;')
edit(2825,'if(!p.q[0]?.live?.manual484)screenLabel(door,.43,', 'markFlight560();if(!p.q[0]?.live?.manual484)screenLabel(door,.43,')
# Let the bottom tread clear the two-row desktop action strip too.
edit(2743,'const base=12.8*cl(1.4/Math.max(.6,W/H),1,1.72);', 'const base=12.8*cl(1.4/Math.max(.6,W/H),1,1.72)+(camMode===3&&W>H&&L[p.lot]?.floors246?.length>1?1.58:0);')
edit(2992,'addPrompt550(list);prompt552(list);','addPrompt550(list);prompt552(list);if(p?.lot&&L[p.lot]?.floors246)floorKeys560(list);')
edit(3024,'promptMarkup=prompts().slice(0,5)', 'visible560=prompts(),promptMarkup=visible560.filter(a=>!a[3]?.alias560).slice(0,5)')
edit(3024,"k==='@driveFocus'&&!boundTo(k)","k==='@stairs560'||k==='@down560'||k==='@driveFocus'&&!boundTo(k)")
edit(3033,"['v','Talk'],['e','Use']", "['v',pad560(visible560,'v','Talk')],['e',pad560(visible560,'e','Use')]")
edit(3033,"[p.lot&&!inFacility()?['o','Objects']:['f',G.rideJob?", "[p.lot&&!inFacility()?['o','Objects']:!c&&visible560.some(a=>a[0]==='o'&&a[2]===enter560&&!a[3]?.alias560)&&!visible560.some(a=>a[0]==='f')?['o','Enter']:['f',G.rideJob?")
