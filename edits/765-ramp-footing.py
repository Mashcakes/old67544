before(2423,part('walk765.js'))
unique690('function moveActor(a,dx,dz,r=.31){', '''function moveActor(a,dx,dz,r=.31){
 if(a===p&&!a.lot&&!a.ride&&(a.deck88||gate765(a.x,a.z)||gate765(a.x+dx,a.z+dz)))return step765(dx,dz,r);''')
unique690('if(cp.under126&&below126(a.x,a.z))a.under126=true;', '''if(!a.lot&&!v.ride&&validDeck88(cp.deck88,a))a.deck88=cp.deck88;
else if(cp.under126&&below126(a.x,a.z))a.under126=true;''')
unique690("if(!p.lot&&!p.ride&&!under126(p)&&solid(p.x,p.z,.29))", "if(!p.lot&&!p.ride&&!p.deck88&&!under126(p)&&solid(p.x,p.z,.29))")
unique690('function visitAt(l){\n delete p.under126;', 'function visitAt(l){\n delete p.under126;delete p.deck88;')
unique690('if(!G||G.over||held191())return;', '''if(!G||G.over||held191())return;
if(p.deck88&&(p.ride||p.lot||!validDeck88(p.deck88,p)))delete p.deck88;''')
unique690("lot?!indoorBlocked(q.x,q.z,r,lot):!solid(q.x,q.z,r)&&!footCar(q.x,q.z,r);", "lot?!indoorBlocked(q.x,q.z,r,lot):q.deck88?clear765(q.deck88,q,r):!solid(q.x,q.z,r)&&!footCar(q.x,q.z,r);")
unique690('function walkHeight126(x,z,under=false){', '''function walkHeight126(x,z,under=false){
 if(p?.deck88&&!p.lot&&!p.ride&&p.x===x&&p.z===z)return carLevel88(p);''')
unique690('if(!f.sky||watching||c?.deck88||CAM.eye[1]<5.83)', 'if(!f.sky||watching||c?.deck88||p?.deck88||CAM.eye[1]<5.83)')
unique690('let t=-c.eye[1]/fy;return{x:c.eye[0]', '''let t=-c.eye[1]/fy;
if(!p.lot&&!p.ride){const upper=ray765(c,dx,dy,fy,t);if(upper)return upper}
return{x:c.eye[0]''')
unique690('}else if(dist(p,target)<85&&!solid(target.x,target.z,.31)&&(clearLine(p,target)||dist(p,target)<42)&&walkTo314(target))', '}else if(dist(p,target)<85&&(p.deck88||target.deck88||!solid(target.x,target.z,.31)&&(clearLine(p,target)||dist(p,target)<42))&&walkTo314(target))')
unique690("function footPath(a,b,lot='',background=false){", "function footPath(a,b,lot='',background=false){\n if(!lot&&a===p&&(a.deck88||b.deck88))return path765(a,b);")
unique690('if(!p.ride&&!live134())walker(p);', 'if(!p.ride&&!p.deck88&&!live134())walker(p);')
unique690('if(!q.deck88)for(const a of agents)if(inCarBounds(q,a.x,a.z,.62))', 'for(const a of agents)if((q.deck88||0)===(a.deck88||0)&&inCarBounds(q,a.x,a.z,.62))')
unique690('if(!c.deck88&&agents?.length){if(contactPeople(c,agents,c.s))', 'if(agents?.length&&(!c.deck88||p.deck88)){if(contactPeople(c,agents,c.s))')
unique690('a===p&&(watching||exchange||under126(p))||a.unit===c.id', 'a===p&&(watching||exchange||under126(p))||a.unit===c.id||(a.deck88||0)!==(c.deck88||0)')
unique690('let q=localPoint(c,r,f);if(!solid(q.x,q.z,.3)', '''let q=localPoint(c,r,f);if(a.deck88){if(clear765(a.deck88,q,.29))Object.assign(a,q)}else if(!solid(q.x,q.z,.3)''')
unique690('if(!watching&&!p.ride&&!p.lot&&!live134()){let dx=p.x-c.x', 'if(!watching&&!p.ride&&!p.lot&&!p.deck88&&!live134()){let dx=p.x-c.x')
# Leaving a stopped vehicle is not the same action as calling the road crew.
unique690('if(car()?.deck88&&!G.rideJob)return leaveExpress88(car());', '''if(car()?.deck88&&!G.rideJob&&abs(car().s)>1)return toast('Pull onto the shoulder and stop first.');''')
unique690("if(c.fuel<=0||c.hp<=0)a.push(['f','Road crew',leaveCar]);else a.push(['f','Exit guide',()=>show('belt88')])", "a.push(abs(c.s)<=1?['f','Exit vehicle',()=>leaveCar(true)]:['f','Exit guide',()=>show('belt88')]);if(c.fuel<=0||c.hp<=0)a.push(['g','Road crew',()=>leaveExpress88(c)])")
unique690("if(c.hp>0&&c.fuel>0)return toast('No foot traffic on the viaduct · '+usDistance44(Math.round(dist(c,exit)))+' to '+e.end);", "if(c.hp>0&&c.fuel>0)return show('belt88');")
unique690('abs(c.s)<3.5)&&!c.deck88&&(!playerStop()', 'abs(c.s)<3.5)&&(p.deck88||0)===(c.deck88||0)&&(!playerStop()')
unique690("if(c?.deck88)return toast('That vehicle is on the elevated road.');", "if((p.deck88||0)!==(c?.deck88||0))return toast('That vehicle is on another level.');")
unique690('delete c.taking88;carCuts143.delete(c);p.ride=c.id;', 'delete c.taking88;carCuts143.delete(c);delete p.deck88;p.ride=c.id;')
unique690('function sideSpot(c,side=-1,extra=.64){return localPoint(c,', 'function sideSpot(c,side=-1,extra=.64){const q=localPoint(c,')
unique690('c.coach175||c.type===18&&c.ai?3.59:.38)}', 'c.coach175||c.type===18&&c.ai?3.59:.38);if(c.deck88)q.deck88=c.deck88;return q}')
unique690('if(canStand(spot,.325))return spot', 'if(c.deck88)spot.deck88=c.deck88;\n  if(canStand(spot,.325))return spot')
unique690('if(enter&&exchange?.walk){const way=way499(c,side,dest);', 'if(!c.deck88&&enter&&exchange?.walk){const way=way499(c,side,dest);')
unique690('if(c.coach175)c.open175=worldTime+2.1;Object.assign(p,freeFoot(pt));p.ride=0;', 'if(c.coach175)c.open175=worldTime+2.1;Object.assign(p,c.deck88?{...coords(pt),deck88:c.deck88}:freeFoot(pt));p.ride=0;')
unique690('let v=exchange.c;camera({x:v.x,y:.94,z:v.z}', 'let v=exchange.c;camera({x:v.x,y:.94+carLevel88(v),z:v.z}')
unique690('+(1-(sill?.travel??1))*walkHeight126(at.x,at.z);', '+(1-(sill?.travel??1))*(c.deck88?carLevel88(c):walkHeight126(at.x,at.z));')
unique690('if(inBay212()&&!p.q.length)return bayKeys212();', '''if(p.deck88&&!p.lot&&!p.ride&&!exchange&&!p.q.length&&!a.length)return shoulder765();
if(inBay212()&&!p.q.length)return bayKeys212();''')
unique690('No parking or walking on the elevated roads.', 'Parking is prohibited. In an emergency, stop on the shoulder. On foot, keep clear of traffic and follow the barrier down to street level.')
unique690('Ramps meet traffic lights and cross streets at each exit.', 'The right lane merges before each exit. Ramps meet traffic lights and cross streets. If stranded, use the shoulder, away from moving traffic.')
