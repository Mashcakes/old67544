# The two western SR 18 mouths were outside streetBlocks89's loop. The
# original lane guide sent cars beside a concrete abutment, on bare curb.
# Widen the flares within the existing right of way, not the house lots.
edit(2179,'function relief161(u){', '''function relief161(u,county=false){
 if(county)return 6.86+.47*easeBody(portion(u,10,26))-4.08*easeBody(portion(u,SPAN-47,SPAN-9.7));''')
edit(2179,'const r=relief161(u),slope=(relief161(u+.45)-relief161(u-.45))/.9;', 'const county=l.i===EDGE||l.I===EDGE,r=relief161(u,county),slope=(relief161(u+.45,county)-relief161(u-.45,county))/.9;')
edit(2179,'junctions88.has(c.ix*64+c.iz)?6.25:travelLane','junctions88.has(c.ix*64+c.iz)?(c.ix===EDGE?6.86:6.25):travelLane')
# Bring the four garage aprons and their no-parking marks to the new curb.
# Keep the garage, usable parking bay and address coordinates unchanged.
edit(790,'newEdge104=shift94(r104,x-road(l.i));', '''newEdge104=shift94(r104,x-road(l.i))-
  (l.i===EDGE&&abs(street(l.entry.z))===7?side*Math.max(0,relief161(x-road(l.i),true)+2.21-7.3):0);''')
edit(2435,' const road=(t,r,h)=>pt(r,h,-t);',' const road=(t,r,h)=>pt(r,h,-t),county=l.i===EDGE,edgeAt=t=>relief161(t,county);')
edit(2435,'x=relief161(a),y=relief161(b);','x=edgeAt(a),y=edgeAt(b);')
edit(2435,'patch(-1.81,1.838,.008,', 'patch(county?-2.21:-1.81,county?2.245:1.838,.008,')
edit(2435,'patch(1.53,1.647,.021,', 'patch(county?1.91:1.53,county?2.045:1.647,.021,')
edit(2435,'patch(-1.585,-1.48,.022,', 'patch(county?-1.956:-1.585,county?-1.826:-1.48,.022,')
edit(2435,'road(at+s*t,6.83*s+u,.024)', 'road(at+s*t,edgeAt(at)*s+u,.024)')
edit(2435,'x=relief161(dist)-1.71;', 'x=edgeAt(dist)-(county?2.1:1.71);')
edit(2435,'const b=side*relief161(t);','const b=side*relief161(t,v.i===EDGE);')
edit(2493,'lamp3(xs+8.4,z-', 'lamp3(xs+(i===EDGE&&abs(j)===7?10.17:8.4),z-')
edit(2493,'lamp3(x+23,zs+8.4,0);', 'lamp3(x+23,zs+(i===EDGE&&abs(j)===7?10.31:8.4),0);')
edit(2453,'x:hx+(frontage88.has(', 'x:hx+(i===EDGE&&abs(j+1)===7?10.15:frontage88.has(')
edit(2453,'const side=(m-3)*1.96;', 'const side=(m-3)*(i===EDGE&&abs(j)===7?2.51:1.96);')
edit(2453,'function streetBlocks89(){', '''function streetBlocks89(){
 for(const j of [-7,7]){
  surface161(EDGE,j,false);
  const x=road(EDGE),z=road(j);tr(x,z);
  // Paved shoulder and a continuous edge line taper back to the block.
  for(const side of [-1,1])for(const dir of [-1,1]){
   const pt534=(t,r,h)=>pt(side*(r+2.18*(1-easeBody(portion(t,18,69)))),h,t*dir);
   for(let t=11;t<71;t+=3){
    const s=t+3;
    quad(pt(side*5.98,-.012,t*dir),pt534(t,7.1,-.012),pt534(s,7.1,-.012),pt(side*5.98,-.012,s*dir),'#414351');
    quad(pt534(t,6.585,-.004),pt534(t,6.715,-.004),pt534(s,6.715,-.004),pt534(s,6.585,-.004),'#e4dbbf')
   }
  }
  tr();chunks.push({x:x+33,z,m:finishMesh()})
 }''')
# The old ambient fallback waited for a stall before attempting a maneuver.
# Keep that fallback and the normal live yield, following and contact sweeps.
after(2423,part('clearance534.js'))
edit(2899,'  const bend=!c.turnTo&&D>8?', '  let bend=!c.turnTo&&D>8?')
edit(2899,'  let aim=bend?angle(c,bend):', '''  if(!link&&!c.turnTo&&!c.taking88&&!c.plan&&D>10&&!isOpenRide(c))bend=clearance534(c,bend,red||gap<40);
  let aim=bend?angle(c,bend):''')
