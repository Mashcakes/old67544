# Use the surveyed paths for all consumers, including both walking systems.
# No duplicate graph, relocated front doors, random draws or new save IDs.
after(2423,part('streets152.js'))
edit(2423,'return r.offset*easeBody(v)', '''if(r.return152){
  const k=r.apex,end=.72;
  return u<k?r.offset*easeBody(u/k):u<end?mix(r.offset,r.return152,easeBody((u-k)/(end-k))):r.return152*easeBody((1-u)/(1-end))
 }
 return r.offset*easeBody(v)''')
edit(2179,'!c.stored&&!c.deck88&&onWalk94(c)', '!c.stored&&!c.deck88&&onWalk94(c)&&(c.ai||!bulb152(c))')
edit(2423,"if(onWalk94(c))return {reason:'Pedestrian walk'}", "if(onWalk94(c))return {reason:bulb152(c)?'Keep the turnaround clear':'Pedestrian walk'}")
edit(2423,'if(serviceWay94(c))return 16;', 'if(serviceWay94(c)||bulb152(c))return 16;')
edit(2423,"if(rampCurb88(c))return 'Frontage road';", "if(rampCurb88(c))return 'Frontage road';\n const bulb=bulb152(c);if(bulb)return bulb.name+' · No outlet';\n const bend=frame94(c);if(bend&&abs(bend.offset)<7.8)return bend.curve.name;")
# Finish the throat and turning head before planting the pedestrian end.
before(2453,part('islands152.js'))
edit(2453,'const {i,j,x,z,name}=l,plaza=', 'if(l.end152){buildEnd152(l);continue}\n  const {i,j,x,z,name}=l,plaza=')
edit(2453,'for(const {x,z,name} of malls94.values())if(!skip(x,z)){', '''for(const {x,z,name,end152} of malls94.values())if(!skip(x,z)){
  if(end152){endMap152(ctx,x,z,end152,s,name);continue}''')
# The fast roads have an actual stop bar behind the crossing, not on it.
edit(2453,'if(com||work){\n  const q={x:hx+', '''if(com||work){
  if(posted152(i,j))mast152(hx,hz,i,j);
  else{
  const q={x:hx+''')
edit(2453,"for(let b=0;b<4;b++){tr(hx,hz,b*PI/2);flat(3.74,-.025,7.85,6.88,.28,'#ede7d5')}", "}\n  for(let b=0;b<4;b++)if(approach152(i,j,b)){tr(hx,hz,b*PI/2);flat(3.49,-.014,11.37,6.58,.34,'#ede7d5')}")
edit(2453,'const phase=[signalColor(q.i,q.j,0),signalColor(q.i,q.j,1)];', '''if(q.mast152){activeMast152(q);continue}
  const phase=[signalColor(q.i,q.j,0),signalColor(q.i,q.j,1)];''')
edit(2423,'const a=d*PI/2;tr(x,z,a);flat(3.44,-.016,11.34', 'if(!approach152(i,j,d))continue;\n   const a=d*PI/2;tr(x,z,a);flat(3.44,-.016,11.34')
# One timing model for the lamp, crossings, guidance, bus and citation code.
edit(2423,'return mod(Math.floor(worldTime/7)+i+j,2)!==axis?0:mod(worldTime,7)>6.2?1:2', '''const time=phase152(i,j),age=mod(time,7);
 return age<.44||mod(Math.floor(time/7)+i+j,2)!==axis?0:age>=5.78?1:2''')
edit(2423,'mod(worldTime,7)>3.2','mod(phase152(i,j),7)>3.2')
edit(2423,'7-mod(worldTime,7)<Math.min(3,','7-mod(phase152(e.i,e.j),7)<Math.min(3,')
# The preview and quote integrate the same phases without mutating the city clock.
edit(2188,'stop:stopAt(e.i,e.j),lit:signalColor(e.i,e.j,e.axis)>=0', 'stop:e.axis!==2&&stopAt(e.i,e.j),lit:e.axis!==2&&signalColor(e.i,e.j,e.axis)>=0')
edit(2188,'at=start+t,d=Math.max(0,e.stop-pos),phase=mod(at,7)', 'at=phase152(e.i,e.j,start+t),d=Math.max(0,e.stop-pos),phase=mod(at,7)')
edit(2188,'!==e.axis||phase>6.2||d<15', '!==e.axis||phase<.44||phase>=5.78||d<15')
edit(2899,'signalColor(c.ix,c.iz,d%2)===0||mustYield(c,dt,D)', 'brakeLamp152(c,d,D)||mustYield(c,dt,D)')
edit(2421,'if(stop<-.34||stop>reach||signalColor(e.i,e.j,e.axis)!==0)continue;', '''if(stop<-.34||stop>reach||e.axis===2)continue;
  const lamp=signalColor(e.i,e.j,e.axis);if(lamp!==0&&!(lamp===1&&stop>b.speed*b.speed*.204+.36))continue;''')
edit(2423,'same=prev?.key===key,halt=to>=10&&to<=16&&', 'same=prev?.key===key,line=11.34+projection152(c,axis===0)-.32,halt=to>=line&&to<=line+3.68&&')
edit(2423,'prev.to<=10||to>10||c.s<=0', 'prev.to<=line||to>line||c.s<=0')
edit(2423,"if(prev.halt){lastJunction.get(c).turn=true;return false}\n return mod(worldTime,7)>.16", "if(prev.halt&&!posted152(i,j)){lastJunction.get(c).turn=true;return false}\n return true")
edit(2423,'${Math.round(d)} m</div>`;if(k<0)', '${usDistance44(Math.round(d))}</div>`;if(k<0)')
edit(2423,"${['Red','Amber','Green'][k]} · ${Math.max(0,Math.round(d))} m", "${['Red','Amber','Green'][k]} · ${usDistance44(Math.round(d))}${k===0&&posted152(i,j)?' · No turn on red':''}")
# Green paint had a pair of disconnected circles but permitted cars to park.
edit(2453,"for(const a of [-25,22])for(const u of [-1,1])ring(side*5.87,-.017,a+.59*u,.393,.091,'#dbdfc9',8,.18)", "cycleLane152(i,j,v,side)")
edit(2423,"if(along<16.8)return {reason:'Leave the crossing clear'};", "if(along<10.8+6.096+projection152(c,x<z))return {reason:'Leave the crossing clear'};\n if(cycleZone152(c))return {reason:'Bicycle lane'};")
edit(2423,'function nearbyStripe(q){return curbPaint.find(c=>{const dx=abs(q.x-c.x),dz=abs(q.z-c.z);return c.horizontal?dx<c.len/2+1.84&&dz<2.67:dz<c.len/2+1.84&&dx<2.67})}', '''function nearbyStripe(q){return curbPaint.find(c=>{
 const dx=abs(q.x-c.x),dz=abs(q.z-c.z);if(dx>13||dz>13)return false;
 const reach=(c.type==='fire'?4.572:c.len/2)+projection152(q,!c.horizontal);
 return c.horizontal?dx<reach&&dz<2.67:dz<reach&&dx<2.67
})}''')
edit(2423,"stripe(7.29,46,false,'fire',10)","stripe(7.29,46,false,'fire',9.144)")
edit(2423,"if(parkAssist)return 'Parking · space '","if(abs(c.s)<5.1&&!lightRide(c)&&cycleZone152(c))return 'Bicycle lane · merge left when clear';\n if(parkAssist)return 'Parking · space '")
edit(2423,'clock(end+1/6)', 'usClock44(end+1/6)')
edit(2423,'Leave about 6 m before crossings and 4.6 m around hydrants.', 'Keep the nearest bumper 20 ft from a marked crossing and 15 ft from a hydrant. Never park in a green bicycle lane, even with a permit. A painted green curb beside a regular parking bay is different: 30 minutes maximum.')
edit(2423,'<summary>Parking rules &amp; curb colors</summary>','<summary>Parking rules &amp; curb colors</summary>'+part('code152.html'))
edit(1551,'<h2>Neighborhood streets</h2>', '<h2>Palmera traffic code</h2>'+part('code152.html')+'<h2>Neighborhood streets</h2>')
edit(1551,'Speed limits, prices, court procedures and other rules are fictional rules of the Palmera Federation.', 'The U.S.-style road rules, fines and hearings here belong to the game, not a real jurisdiction.')