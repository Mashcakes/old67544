# The older radial roads pass through existing blocks. Use the same stationing
# for the road bed, sidewalks, right-hand traffic, navigation and curb checks.
after(2423,part('survey143.js')+'\n'+part('navigate143.js'))
before(2453,part('pike143.js'))
edit(2552,'works114();buildUnion142();','works114();buildUnion142();layPikes143();')
# Keep the original random draws for the window rows, address names, doors
# and subsequent buildings. Only change the envelopes of the small infill lots.
edit(2454,'tr();let pal=', '''if(l.extra&&pikes143.has(l.i*32+l.j)&&!l.villa&&!l.quick&&!l.court67){
 const newLot=front143(l,face,w,d);({x,z,w,d}=newLot)
}
tr();let pal=''')
edit(2541,'tree3(X+xx*14.5,','tree3(X+xx*14.5,') if False else None
for n in [2435,2446]:
 name='palm3' if n==2435 else 'tree3'
 edit(n,'function '+name+'(x,z,h,r){','function '+name+'''(x,z,h,r){
 if(pikes143.size){const q=moveTree143(x,z);if(q){x=q.x;z=q.z}}''')
edit(2453,'const q={x:hx+7.87,z:hz+7.87,i,j};','const q={x:hx+7.87,z:hz+(pikes143.get(i*32+j)?.s===1?16.86:7.87),i,j};')
edit(2453,'z:z+38};tr(q.x,q.z);','z:z+(pikes143.get(i*32+j)?.s===-1?24:38)};tr(q.x,q.z);')
edit(2423,'const a=d*PI/2;tr(x,z,a);flat(3.44,-.016,11.34,6.22,.34,\'#fff1de\');propBounds', '''const a=d*PI/2;tr(x,z,a);flat(3.44,-.016,11.34,6.22,.34,'#fff1de');
   if(meet143.has(i*64+j))tr(x-sin(a)*6.38,z+cos(a)*6.38,a);propBounds''')
edit(2453,"if(k==='D'||k==='H'||k==='X'){\n  for(let s of [-1,1]){\n   const seatX=x+(k==='D'?31:16)*s;", "if(k==='D'||k==='H'||k==='X'){\n  for(let s of [-1,1]){\n   const seatX=x+(k==='D'?(pikes143.has(i*32+j)?13:31):16)*s;")
edit(2453,'function mapStreet94(ctx,s,cx,cz,span){','function mapStreet94(ctx,s,cx,cz,span){\n mapPikes143(ctx,s,cx,cz,span);')
edit(2188,"ctx.fillStyle='#b5dce5';if(x1>road(9)+17)", "for(const r of pikes143.values())if(!out(r.x,r.z,SPAN))addPike143(major,r);\n ctx.fillStyle='#b5dce5';if(x1>road(9)+17)")
edit(2398,'return route127(a,b)||mapPath88(a,b)||gridRoute74(a,b)', 'return route127(a,b)||mapPath88(a,b)||shortcut143(a,b)||gridRoute74(a,b)')
edit(2423,'if(c.deck88)return expressFrame88(c);const frame=', 'if(c.deck88)return expressFrame88(c);const cut=frame143(c);if(cut)return cut;const frame=')
edit(2423,'if(c.deck88)return expressLimit88(c);', 'if(c.deck88)return expressLimit88(c);const road143=onPike143(c);if(road143)return road143.v.limit;')
edit(2423,"if(wood127(c))return {reason:","if(onPike143(c,6.7))return {reason:'Collector road · use the side streets'};if(wood127(c))return {reason:")
edit(2423,'return shield88(c);const wood=', '''return shield88(c);const diag=onPike143(c);if(diag)return `<div class="light-ahead" style="color:#bdeaca">${diag.v.name} · ${Math.min(diag.t,span143-diag.t)<29?'Yield ahead':speedText(diag.v.limit)}</div>`;
 const wood=''')
edit(2423,'if(c.deck88){lastJunction.delete(c);return false}', 'if(c.deck88||onPike143(c)){lastJunction.delete(c);return false}')
edit(2423,"if(!atWheel()||c.s<-.1||!G.flags.traffic", "if(onPike143(c)||!atWheel()||c.s<-.1||!G.flags.traffic")
# No diagonal departures on the transit timetable. Taxis and assisted
# drives can use the new links, with swept turns and a yielding approach.
edit(2423,'if(l.span88)return expressPoint88(l,t);const run=', 'if(l.cut143)return travel143(l,t,r===travelLane?1.81:r);if(l.span88)return expressPoint88(l,t);const run=')
edit(2423,'function trace94(l,a,to,add){', '''function trace94(l,a,to,add){
 if(l.cut143){for(let u=alongLeg(l,a)+2.953;u<to-1;u+=2.953)add(travel143(l,u));return}''')
edit(2423,' // An aisle is bidirectional.', ''' const arterial=onPike143(c);
 if(arterial&&!lot&&!bay){
  const edge=arterial.v.edges[cos(c.a-arterial.v.a)>0?0:1],t=alongLeg(edge,c),to=Math.min(span143-12.45,t+10.8);
  if(t>10&&to>t+3.46&&abs(ad(c.a,edge.a))<.69){
   add(edge,to,[from,...guideCurve(from,travel143(edge,to),5.82)]);if(list.length)return list
  }
 }
 // An aisle is bidirectional.''')
edit(2423,'const costLeg88=l.span88?', '''const costLeg88=l.cut143?span143-n.t:l.span88?''')
edit(2423,'if(!c.cityBus134&&!lightRide(c))for(const edge of junctions88', '''if(!c.cityBus134&&!l.span88){
   const exits=meet143.get(l.I*64+l.J);
   if(exits)for(const edge of exits){
    const a=abs(ad(l.a,edge.a));if(a>1)continue;
    const cost=n.cost+costLeg88+(a<.3?1:6);
    if((best.get(edge.key)??Infinity)>cost){best.set(edge.key,cost);queue.push({edge,t:0,cost,origin:n.origin,prev:n})}
   }
   if(l.cut143){
    for(const dir of [Math.floor(l.d),Math.ceil(l.d)]){
     const edge=roadLeg(l.I,l.J,dir%4);if(!edge)continue;
     const cost=n.cost+costLeg88+9;
     if((best.get(edge.key)??Infinity)>cost){best.set(edge.key,cost);queue.push({edge,t:0,cost,origin:n.origin,prev:n})}
    }
    continue
   }
  }
  if(!c.cityBus134&&!lightRide(c))for(const edge of junctions88''')
edit(2423,'extent=l.span88||SPAN;', 'extent=l.cut143?span143:l.span88||SPAN;')
edit(2423,'}else if(!turn)add(exit,12.5);', '''}else if(l.cut143||next.cut143){
   const v=next.cut143||l.cut143;append(guideCurve(points.at(-1),exit,turn?5.47:8));
   turns.push({start,end:length,side:Math.sign(turn),text:(turn>0?'Bear right':turn<0?'Bear left':'Continue')+' · '+v.name})
  }else if(!turn)add(exit,12.5);''')
edit(2423,'axis:l.d%2,stop:Math.max(0,line),start,end:length,turn}', 'axis:l.cut143?2:l.d%2,stop:Math.max(0,line-(l.cut143?3:0)),start,end:length,turn:Math.sign(turn)}')
edit(2423,'signal=signalColor(e.i,e.j,e.axis),stop=stopAt(e.i,e.j);','signal=e.axis===2?-1:signalColor(e.i,e.j,e.axis),stop=e.axis===2||stopAt(e.i,e.j);')
edit(2899,'function trafficExit(c){', 'function trafficExit(c){\n if(takeCut143(c))return;')
edit(2899,'const bend=!c.turnTo&&D>8?steer94(c,d):null;', '''const link=carCuts143.get(c);
  if(link)goal=Math.min(goal,D<30?6.2:link.cut143.limit/3.6);
  const bend=!c.turnTo&&D>8?(link?travel143(link,cl(alongLeg(link,c)+6.45,0,span143-2)):steer94(c,d)):null;''')
edit(2899,'delete c.taking88;circleRuns89.delete(c);','delete c.taking88;circleRuns89.delete(c);carCuts143.delete(c);')
edit(2842,'restoreRoads94();seedTraffic88();','restoreRoads94();resumeCuts143();seedTraffic88();')
edit(2842,'delete c.taking88;p.ride=c.id;', 'delete c.taking88;carCuts143.delete(c);p.ride=c.id;')
edit(1551,'<h2>Neighborhood streets</h2>', '''<h2>Cross-town routes</h2><p>Follow Founders Pike from Liberty Heights toward Vista Heights or take Bluff Drive northeast from Downtown. These older diagonal streets cut across the block grid. Follow the double yellow line, yield at the white triangles and keep sidewalks clear. Look for the pale gold roads on your map. Use the side streets to park.</p><h2>Neighborhood streets</h2>''')
