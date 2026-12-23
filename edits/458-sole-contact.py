# The stance phase in humanoid starts at ±π/2. Do not estimate a stride
# with cycle383(f,m,1): the 0.85 cap per simulation step made that look
# like one sound every 3.7 metres, long after the corresponding footfall.
section(1411,'let lastStep221=-5;', ' step52=.23;', '''function footfall52(distance){
 if(distance<.001)return;
''')
edit(1411,"if(!b.sim)Sound.play(point===0?'move':'step')", "if(!b.sim)Sound.play(point===0?'move':'tap221')")
section(700,'function stride221(soft){','function cue221(k){',part('steps458.js')+'\n')
edit(700," if(k==='soft52'||k==='step'){stride221(k==='soft52');return true}\n",'')
# Resolve the surface under the contacting foot, not under the listener.
floor458=src[699].split('function floorSound221(){')[1].split('\n}')[0]
edit(700,'function floorSound221(){'+floor458, 'function floorSound221(at=p){'+floor458.replace('p.x','at.x').replace('p.z','at.z').replace('(p)','(at)'))
edit(719,'tick,cue440,transport211','tick,cue440,sole458,transport211')
after(816,'''function strikePhase458(a,before,after,m){
 const n=Math.floor((after-PI*.5)/PI);
 if(before<PI*(n+.5))Sound.sole458(a,n%2?-1:1,m)
}
function phase458(distance){
 if(!(distance>.00008))return;
 const prev=walkPhase;walkPhase+=cycle383(p.f,runAnim,distance);
 if(jump<=0&&jumpV<=0&&!swimming())strikePhase458(p,prev,walkPhase,runAnim)
}''')
edit(816,'a.ph=(a.ph||0)+cycle383(a.f,a.motion,d)', '''const prev=a.ph||0;a.ph=prev+cycle383(a.f,a.motion,d);
 if(a===p){if(exchange?.walk)phase458(d)}
 else if(p&&abs(a.x-p.x)<16&&abs(a.z-p.z)<16)strikePhase458(a,prev,a.ph,a.motion)''')
edit(2978,'walkPhase+=swimming()?dt*7*moved:cycle383(p.f,runAnim,Math.hypot(p.x-x,p.z-z));','if(swimming())walkPhase+=dt*7*moved;else phase458(Math.hypot(p.x-x,p.z-z));')
edit(1889,'walkPhase+=cycle383(a.f,runAnim,v)','phase458(v)')
edit(2412,'walkPhase+=cycle383(a.f,.71,dist(a,before))','phase458(dist(a,before))')
edit(2423,'walkPhase+=dt*pace*3.24;runAnim=.67','runAnim=.67;phase458(dist(p,prev))')
edit(2423,'walkPhase+=dt*8;runAnim=.74','runAnim=.74;phase458(dist(p,prev))')
edit(2842,'walkPhase+=dt*9;runAnim=.7;e.delay+=dt;', 'runAnim=.7;e.delay+=dt;')
edit(2842,'e.delay+=dt;walkPhase+=dt*9;runAnim=.69;', 'e.delay+=dt;runAnim=.69;')
edit(2983,'if(jump<0){jump=jumpV=0}', 'if(jump<0){jump=jumpV=0;if(!swimming())Sound.sole458(p,0,1)}')
# Bare feet are not a purchasable pair of shoes. Keep the existing IDs,
# owned pairs, stored colors and previous footwear prices untouched.
edit(816,"['Platform heels',108,10,8.2]];", "['Platform heels',108,10,8.2]];\nconst bare458=footwear.length;footwear.push(['Bare feet',0,0,0]);")
edit(816,'shoes:footwear,jewel:adornments','shoes:footwear.slice(0,bare458),jewel:adornments')
edit(816,'function colorRows(f,keys,refresh){return keys.map',"function colorRows(f,keys,refresh){return keys.filter(k=>k!=='shoes'||f.shoes!==bare458).map")
edit(816,' }return sets\n}', " }sets.shoes=sets.shoes.filter(i=>i!==bare458);return sets\n}")
edit(816,'const i=wearingPiece(f,k);if(colorSlots96[k]?',"const i=wearingPiece(f,k);if(k==='shoes'&&i===bare458)continue;if(colorSlots96[k]?")
edit(1535,'return Object.fromEntries(styleGoods[k].flatMap',"return Object.fromEntries((k==='shoes'?footwear:styleGoods[k]).flatMap")
edit(1535,"  if(k==='look'&&!matchesCut(sec,wardrobe[i][1]))", "  if(k==='shoes'&&i===bare458)return [[i,n]];\n  if(k==='look'&&!matchesCut(sec,wardrobe[i][1]))")
edit(1535,"f.shoes=+pick(Object.keys(attireOptions('shoes',f,o)))", "f.shoes=+pick(Object.keys(attireOptions('shoes',f,o)).filter(k=>+k!==bare458))")
edit(1535,"function shoeNote(f,creator){", '''function shoeNote(f,creator){
 if(f.shoes===bare458)return `<p class="style-copy">${standingCm(f)} cm standing · Shoes off. Your pairs stay in the wardrobe.</p>`;''')
edit(1535,"rack96().shoes.length>=310&&!match96(f,'shoes')", "rack96().shoes.length>=310&&f.shoes!==bare458&&!match96(f,'shoes')")
edit(1535,"let t=match96(f,k);if(!t){const id=b[k]", "if(k==='shoes'&&f.shoes===bare458)continue;\n  let t=match96(f,k);if(!t){const id=b[k]")
edit(1535,"${match96(f,'shoes')?'owned footwear':'new footwear'}", "${f.shoes===bare458?'bare feet':match96(f,'shoes')?'owned footwear':'new footwear'}")
edit(1889,'for(const s of [-1,1]){\n   const side=mix(.118*s*frameWidth(a.f)', 'if(shoes.shoes!==bare458)for(const s of [-1,1]){\n   const side=mix(.118*s*frameWidth(a.f)')
edit(1889,'if(relax&&!(q.kind===\'vanity\'&&q.changing))f.shoes=5;', "if(relax&&f.shoes!==bare458&&!(q.kind==='vanity'&&q.changing))f.shoes=5;")
edit(2554,'if(whole){oval(foot[0],foot[1]-.05,foot[2]-.058,.092*wide,.061,.153,skin,8);continue}', '''if(whole||f.shoes===bare458){
   oval(foot[0],foot[1]-.048,foot[2]-.054,.084*wide,.065,.147,skin,8);
   if(!simple)oval(foot[0]-side*.005,foot[1]-.078,foot[2]-.151,.082*wide,.038,.069,skin,7);
   continue
  }''')
