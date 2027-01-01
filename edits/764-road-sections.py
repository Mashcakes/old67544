# Dimensions in metres. Two full travel lanes clear of the bridge parapet;
# a separate 15-foot tangent lane at either end, and a paved recovery strip.
unique690('const rise88=t=>7.95*easeBody(portion(t,12,103));', 'const rise88=t=>7.95*easeBody(portion(t,12,125));')
region711('const extra88=t=>','// Each existing viaduct', '''const laneWidth764=3.6576,rampWidth764=4.572;
const extra88=t=>easeBody(portion(t,87,184));
const nose764=t=>easeBody(portion(t,12,32));
const width88=t=>5.87+.75*nose764(t)+5.05*extra88(t);
const yellow764=t=>.566+.823*extra88(t);
const edge764=t=>yellow764(t)+mix(rampWidth764,2*laneWidth764,extra88(t));
const lane88=(t,outer=false)=>yellow764(t)+mix(rampWidth764*.5,(outer?1.5:.5)*laneWidth764,extra88(t));
''')
unique690('left=e.span88-d,exit=left<119;', 'left=e.span88-d,exit=left<187;')
unique690('if(abs(x-road(0))>6&&abs(abs(z-road(0))-SPAN*7)>6)', 'if(abs(x-road(0))>6.5&&abs(abs(z-road(0))-SPAN*7)>6.5)')
unique690('if(offset>1.12&&offset<4.31)', 'if(offset>.51&&offset<width88(t)-.12)')
unique690('inside=.17+wide-abs(offset);', 'inside=.218+wide-abs(offset);')
unique690('if(d<16||out<=0&&inside<=0)', 'if(d<12.1||out<=0&&inside<=0)')
unique690('width88(d)+.087,inside=', 'width88(d)+.19,inside=')
# Frontage roads move out with the wall; the last section aligns with the
# next surface street. Keep both directions on the same stationing curve.
region711('function relief161(u,county=false){','function local161(l,t){', '''function relief161(u,county=false){
 return mix(mix(7.94,8.79,nose764(u)),3.25,easeBody(portion(u,SPAN-61,SPAN-10)))
}
''')
unique690("?(c.ix===EDGE?6.86:6.25):travelLane", "?relief161(10,c.ix===EDGE):travelLane")
unique690('if(Math.min(x,z)>8.7||Math.max(x,z)<10.1)', 'if(Math.min(x,z)>10.56||Math.max(x,z)<10.1)')
unique690('patch(county?-2.21:-1.81,county?2.245:1.838', 'patch(-2.16,2.10')
unique690('patch(county?1.91:1.53,county?2.045:1.647', 'patch(1.756,1.89')
unique690('patch(county?-1.956:-1.585,county?-1.826:-1.48', 'patch(-1.89,-1.756')
unique690('edgeAt(dist)-(county?2.1:1.71)', 'edgeAt(dist)-1.95')
unique690("?8.76:7.96)+shift94", "?11.15:8.17)+shift94")
all763('?8.77:8.4)+shift94','?11.2:8.4)+shift94')
unique690('abs(j)===7?10.31:8.4','abs(j)===7?11.2:8.4')
unique690('const a=d*PI/2;tr(x,z,a);flat(3.44,-.016,11.34,6.22,.34', '''const a=d*PI/2,ramp764=junctions88.has(i*64+j)&&frontage88.has(i+':'+j+':'+mod(d+2,4)),post764=ramp764?11.3:8.26;
   tr(x,z,a);flat(ramp764?5.11:3.91,.024,11.34,ramp764?9.8:7.41,.34''')
for v in ('propBounds(8.02,10.9','box(8.02,.006,10.9','pt(8.02+cos((n+.5)','facadeType(8.02,2.37,11.01'):
    unique690(v,v.replace('8.02','post764'))
unique690('const q={x:hx+7.87,z:hz+(pikes143.get(i*32+j)?.s===1?16.86:7.87),i,j};trafficHeads.push(q);', '''const mount764=junctions88.has(i*64+j)?11.29:8.15;
  const q={x:hx+mount764,z:hz+(pikes143.get(i*32+j)?.s===1?16.86:mount764),i,j};trafficHeads.push(q);''')
# Lane paint uses the same widths as collision, guidance and the two edges.
region711('   face(a-side*.49,a-side*.6,','   if(m>16){face(side*.186,', '''   const m0=nearEnd88(e,s),m1=nearEnd88(e,t),left=yellow764(m0),right=yellow764(m1),edge=edge764(m0),end=edge764(m1);
   const stripe=(r,q,w,c,y=.036,glow=.21)=>face((r-w/2)*side,(r+w/2)*side,y,y,c,glow,(q-w/2)*side,(q+w/2)*side);
   face(edge*side,a-side*.19,.012,.012,'#525663',0,end*side,b-side*.19);
   face(.19*side,left*side,.011,.011,'#505360',0,.19*side,right*side);
   stripe(edge,end,.148,'#f0eee3');stripe(left,right,.143,'#efbd4c');
   // Dash phase and taper are measured in road stations, not screen space.
   if(m>111&&i%3===0)stripe(left+laneWidth764,right+laneWidth764,.15,'#eeeae0',.044);
   if(m>145){for(const f of [.14,.46,.78]){
    const x=mix(s,t,f),w=edge764(nearEnd88(e,x));
    const pt=(d,h)=>cross(x+d,(w+h)*side,.022);
    quad(pt(-.065,.22),pt(.065,.22),pt(.065,.59),pt(-.065,.59),'#373c48')
   }}
''')
unique690("if(m>16){face(side*.186", "if(m>12){face(side*.186")
unique690('if(m>16)face(-.186,.186', 'if(m>12)face(-.186,.186')
unique690("[134,'50'],[L-118,'']", "[150,'50'],[L-181,'']")
# Shade both ends of the retaining wall and split its hit shape at the
# actual flare. No hidden 10 m rectangle at the base of the ramp.
region711(' for(const t of [43.5,L-43.5]){',' for(let k=1;k*SPAN<L-SPAN-1;k++)for(const j of [23,57,91])', ''' for(const dir of [1,-1]){
  const at=d=>dir>0?d:L-d;
  for(let d=15;d<87;d+=3){
   const m=d+1.5,[x,z]=roadPoint(at(m),0),w=width88(m)-.065;
   const height=Math.max(.06,rise88(m)-.43);
   const solid764=addSolid(x,z,e.dx?3:2*w,e.dx?2*w:3,height,'scenery');solid764.ramp764=e.deck88;
   const bank=(k,s,h)=>{const q=cross(at(k),s*(width88(k)-.065),-.35);if(h)q[1]=-.13;return q};
   for(const s of [-1,1])quad(bank(d,s),bank(d,s,true),bank(d+3,s,true),bank(d+3,s),d%12===0?'#898887':'#96918b');
   if(d===84)quad(bank(87,1),bank(87,-1),bank(87,-1,true),bank(87,1,true),'#85807e')
  }
  for(const side of [-1,1]){
   const [X,Z]=roadPoint(at(13),side*(width88(13)-.117));tr(X,Z,e.a);
   box(0,-.04,0,.276,.71,1.95,'#eca947');for(let k=0;k<3;k++)box(0,.093+k*.191,0,.294,.073,1.966,'#262b31');
  }
  // Right lane ends on the descent. Guide vehicles inward before the taper.
  for(const d of [218,187,158]){
   paintArrow104((u,f)=>{const k=d-f;return cross(at(k),-dir*(lane88(k,true)+u-.36*f),.066)},1.18,'#f5f2e4',.21)
  }
 }
''')
unique690('for(const j of [23,57,91]){\n  const [x,z]=roadPoint(k*SPAN+j,0);', 'for(const j of [23,SPAN/2,SPAN-23]){\n  const [x,z]=roadPoint(k*SPAN+j,0);')
unique690('1.346,1.89,8.03+abs(bend)', '1.346,1.89,11.83+abs(bend)')
unique690('6.85,0,11.64+abs(bend)', '6.85,0,17.94+abs(bend)')
# Surface streets: 7.8 m half-width. Keep shells of houses, parking stalls,
# signal hardware and vehicle bodies at their real scale.
all763("flat(x,-.02,z,SPAN-15,SPAN-15,'#a19b94')", "flat(x,-.02,z,SPAN-15.6,SPAN-15.6,'#a19b94')")
all763('?7.14:6.65)','?7.59:6.99)')
unique690('*(7.64-out)', '*(7.94-out)')
unique690('main?7.46:7.08','main?7.78:7.66')
unique690('main?7.38:7.01','main?7.68:7.6')
unique690('main?7.55:7.31','main?7.85:7.79')
unique690('sign*4.35,sign*7.045','sign*4.59,sign*7.65')
unique690('stripe(sign*3.57,sign*3.71','stripe(sign*3.84,sign*3.98')
unique690('stripe(sign*7.08,sign*7.2','stripe(sign*7.51,sign*7.65')
unique690('stripe(main?-7.4:-4.355,main?7.4:4.355', 'stripe(main?-7.705:-4.61,main?7.705:4.61')
unique690('flat(s*3.64,-.022,t,.144,3.14', 'flat(s*3.91,-.022,t,.144,3.14')
unique690('flat(0,-.032,0,13.48,SPAN-23,street)', 'flat(0,-.032,0,15.52,SPAN-23,street)')
unique690('flat(side*5.84,-.027,0,2.5,SPAN-26','flat(side*6.08,-.027,0,2.962,SPAN-26')
unique690('for(let a=-5;a<=5;a++)flat(side*5.84,-.019,a*9.308','for(let a=-7;a<=7;a++)flat(side*6.08,-.019,a*9.308')
unique690('const x=s*5.84,c=', 'const x=s*6.08,c=')
unique690('const w=west||north?5.19:6.89;', "const w=frontage88.has(i+':'+j+':'+mod(b+2,4))?9.8:west||north?5.19:7.39;")
all763('of [1.94,5.39])paintArrow104', 'of [2.08,5.74])paintArrow104')
unique690('return mix(travelLane,outer?5.39:1.94,blend)', 'return outer?5.74:2.08')
unique690(' const blend=easeBody(portion(Math.min(t,SPAN-t),10,32));\n return outer?5.74:2.08', ' return outer?5.74:2.08')
unique690('nearbyStripe(lanePoint(l,t,5.39))', 'nearbyStripe(lanePoint(l,t,avenueOffset388(t,true)))')
unique690('clearOuter388(l)?5.39:1.94','clearOuter388(l)?5.74:2.08')
unique690('lane>3.5?1.94:5.39','lane>3.5?2.08:5.74')
unique690('other=ob>3.6?1.94:5.39','other=ob>3.6?2.08:5.74')
