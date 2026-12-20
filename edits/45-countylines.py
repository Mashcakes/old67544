# Add outer blocks in a second pass so the addresses and the RNG stream for
# the earlier neighborhoods, campus and shoreline remain compatible.
edit(736,'const EDGE=-8','const EDGE=-9')
edit(790,'(i,j)=>j===EDGE?', '(i,j)=>j===-8?')
edit(790,"const fringeName=(i,j)=>j===-8?'Liberty Heights':i===EDGE?", "const fringeName=(i,j)=>j===-9?(i>=0&&i<5?'Varsity Park':'Citrus Grove'):i===-9?'Canyon Palms':j===-8?'Liberty Heights':i===-8?")
edit(790,'const fringeZone=(i,j)=>j===-8?libertyBlock(i):i===EDGE?', "const fringeZone=(i,j)=>j===-9||i===-9?countyZone(i,j):j===-8?libertyBlock(i):i===-8?")
edit(790,'const sights=trips28.map',part('countyStops.js')+'\nconst sights=trips28.map')
edit(790,'const publicLots=lots28.map',"""lots28.push(['varsityBays','Varsity South',3,-9,0,28,10,2],['greekBays','Campus North',0,-9,0,29,9,1],['poolBays','Palm County Aquatics',4,-9,0,32,8,1],['courtBays','Canyon Swim Club',-9,3,0,32,7,0],['countyBays','Route 8',-9,-3,0,31,7,0]);
const publicLots=lots28.map""")
edit(790,"L.sundown.lotId=", "L.stadium.lotId=L.tailgate.lotId='varsityBays';L.aquatics.lotId='poolBays';L.canyonClub.lotId='courtBays';L.routeEight.lotId='countyBays';\nL.sundown.lotId=")
edit(790,"if(l.id!=='screenLot'&&l.id!=='pitLot')", "if(l.i!==-9&&l.j!==-9&&l.id!=='screenLot'&&l.id!=='pitLot')")
edit(790,"function serviceSearch(l){return [", "function serviceSearch(l){return [l.pool?'pool swimming swimwear party laps aquatics':l.id==='stadium'?'football stadium home game westgate varsity arena':l.elective?'university school campus elective class '+l.desc:l.north?'student westgate college dorms '+l.desc:l.id==='tailgate'?'party stadium food park bands':'',")
edit(1576,'const cityStyles={',"""const cityStyles={
 'Varsity Park':['North campus, Saturday football & swimming','#efbd77','#545137',2,-9],
 'Citrus Grove':['California bungalows and a citrus cooperative','#bedf87','#45543f',-5,-9],
 'Canyon Palms':['Route 8, adobe homes and pool parties','#f4907a','#64423d',-9,0],""")
edit(1576,'function mapBlock(ctx,x,z,i,j,k,big,scale){', 'function mapBlock(ctx,x,z,i,j,k,big,scale){\n if(k===\'K\'&&(i===-9||j===-9))return countyPlot(ctx,x,z,i,j);')
edit(2435,'beachGround(east,t,i===EDGE?rng(east?824:287):r)', 'beachGround(east,t,i===EDGE?rng(east?46484:2215):i===-8?rng(east?824:287):r)')
edit(2496,'for(let [i,j] of cityBlocks()){', 'for(let [i,j] of cityBlocks()){\nif(i===-9||j===-9)continue;')
# Reuse the street, zone, building and lot renderers with a local seed.
ring='function drawCountyBlocks(){\nconst r=rng(1458471);\nfor(let [i,j] of cityBlocks()){if(i!==-9&&j!==-9)continue;\n'+'\n'.join(src[2497-1:2508])+'''\nif(k==='K')countyPark(i,j,x,z,r);else if(k==='B'){
 const beachEast=i===8;tr();for(const sign of [-1,1])for(let n=0;n<4;n++){const a=n*10.2-20;palm3(x+(beachEast?a:sign*27),z+(beachEast?sign*27:a),r(5,10),r)}
}else{\n'''+ '\n'.join(src[2534-1:2546])+'\n}'
ring=ring.replace('building(X,Z,w,d,h,k,r,zz,l);', 'countyHome(i,j,X,Z,w,d,h,k,r,zz,l);')
before(2493,part('countyMesh.js')+'\n'+ring)
edit(2552,'buildChapterRow();','buildChapterRow();drawCountyBlocks();')
edit(2453,'if(l.chapter)return l.brick;', "if(l.countyColor)return l.countyColor;if(l.chapter)return l.brick;")
edit(2772,'motorActivity();','motorActivity();countyActivity();')
edit(2179,'const sightStory={', '''const sightStory={
 stadium:['The band is taking the field. Where do you fit in?','Lead a chant','Keep the beat','The student section joins in.','The drum line follows your tempo.'],
 tailgate:['The grill is hot. Who do you bring a plate to?','The band','The visiting fans','The drummer saves you a seat.','A little friendly rivalry never hurt.'],
 aquatics:['What are you working on today?','Pacing','Form','An even split saves energy for the last lap.','Relax your shoulders between strokes.'],
 canyonClub:['What would make this afternoon better?','More shade','Fresh lemonade','You save the last cabana for your friends.','Everyone helps squeeze lemons.'],
 routeEight:['The old Route 8 roadside sign needs a new color.','Turquoise','Sunset red','A classic diner palette.','You can see that red from the county line.'],''')
edit(2179,'if(l.lotId)h+=motorVisit(l);',"if(l.county)h+=countyLinks(l);else if(l.lotId)h+=motorVisit(l);")
edit(2179,'if(l.lotId&&!photo){', 'if(l.county&&!photo){if(G.h+h>l.hours[1])return toast(\'Not enough time before closing.\');live.motions=[\'speaking\',s.pose,\'wave\']}else if(l.lotId&&!photo){')
edit(2179,'motorMap(ctx,s,big,cx,cz,diameter);', 'motorMap(ctx,s,big,cx,cz,diameter);countyMap(ctx,s,cx,cz,diameter);')
edit(2179,"if(L[o.id]?.chapter&&!enrolled())", "if((L[o.id]?.chapter||L[o.id]?.north)&&!enrolled())")
edit(2179,'if(l.sight)return sightPanel(l);', "if(l.sight)return sightPanel(l);if(l.countyStyle)body+=countyHouseInfo(l);")
edit(2198,'if(mapPick?.chapter&&enrolled())', 'if((mapPick?.chapter||mapPick?.north)&&enrolled())')
edit(2238,'if(l.chapter)focusOn(l,5.3)', 'if(l.chapter||l.north)focusOn(l,5.3)')
edit(2423,'if(campusCrossing(c))return 24;', "if(gameCurb(c)||campusCrossing(c))return 24;")
edit(2423,"['Westgate Campus','Monarch Hills'", "['Varsity Park','Citrus Grove','Canyon Palms','Westgate Campus','Monarch Hills'")
edit(2423,"if(campusCrossing(c))return {reason:", "if(gameCurb(c))return {reason:'Stadium clear zone · event hours'};if(campusCrossing(c))return {reason:")
edit(2423,"if(campusCrossing(c))return 'Campus crossing", "if(gameCurb(c))return 'Stadium zone · '+speedText(24)+' · No event parking · Use Varsity South';if(campusCrossing(c))return 'Campus crossing")
edit(2423,'On College Avenue between', 'Event days: keep the marked curbs on both sides of Union Stadium clear from one hour before kickoff until thirty minutes after the game. Slow to 15 mph and use Varsity South. On College Avenue between')
edit(2105,'function campusCrossing(c){return schoolDay()', 'function campusCrossing(c){return !!G&&schoolDay()')
edit(1551,'<h2>Life online</h2>', '''<h2>At the county line</h2><p>Search for Varsity Park, Citrus Grove or Canyon Palms. Route 8 has a roadside sign workshop; the northern fairground hosts the home tailgate. Along the new streets, look for porches, cactus gardens, bungalow courts and apartments for sale. At Union Stadium, use the posted game-day clear zone and park in Varsity South. Palmera City is fictional. Speed limits, prices, court procedures and other rules are local game rules, not U.S. legal advice.</p><h2>Life online</h2>''')
