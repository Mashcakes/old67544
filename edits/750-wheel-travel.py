# Keep actual radians independent from the anti-aliasing used to draw them.
region711('function poses434(f){','function runningGear434(f){',part('rolling750.js')+'\n')
unique690('const turn=j?0:Math.tan(cl(c.steer||0,-.652,.652));','const turn=j?0:Math.tan(rack750(c));')
# Sample a scripted turn before drawing either the driver or the wheels.
unique690('const frame=begin434(c,simple),was=shell434;', 'const frame=begin434(c,simple),was=shell434;frame.hubs750=poses434(frame);')
unique690('const {c,g,scale,deck,near,simple}=f,poses=poses434(f);', 'const {c,g,scale,deck,near,simple}=f,poses=f.hubs750;')
unique690('const bank=set295(c);for(const i of front?', 'spin750.set(c,(spin750.get(c)||0)+dt*d.burn650*cl(pull*2,9,27));\n const bank=set295(c);for(const i of front?')
unique690("const inside=band(w-.018,rim-.019);bridge(lip,inside,metal,.58);polygon(inside,'#242938');", """const wash=h.blur750,face=wash?blend(metal,'#242938',.41*wash):metal;
  const inside=band(w-.018,rim-.019);bridge(lip,inside,metal,.58);polygon(inside,wash?blend('#242938',metal,.39*wash):'#242938');""")
unique690("polygon(band(w-.015,rim*.675),'#565d68',.92);", "polygon(band(w-.015,rim*.675),wash?blend('#565d68',metal,.21*wash):'#565d68',.92);")
unique690('if(!h.tire||h.tire.life>17){', 'if(h.tread750<1&&(!h.tire||h.tire.life>17)){')
unique690('const u=h.theta+TAU*j/12;', 'const u=h.image750+TAU*j/12;')
unique690("t(-w*.87,u+.042),'#0d111b',.83)", "t(-w*.87,u+.042),h.tread750?blend('#0d111b',tire,h.tread750):'#0d111b',.83)")
unique690('if(v?.wheel)wheel717(v,h,tirePoint717,metal,', 'if(v?.wheel)wheel717(v,h,tirePoint717,face,')
unique690('const a=h.theta+j*TAU/holes;', 'const a=h.image750+j*TAU/holes;')
unique690('vertex(.969,.013,.006),metal,1.12);', 'vertex(.969,.013,.006),face,1.12-.14*wash);')
unique690('vertex(.19,-.29,-.009),metal,.67)', 'vertex(.19,-.29,-.009),face,.67+.19*wash)')
unique690('count=[5,5,8,5,11,6,14,6,8,5,10,8,10,4,9][design]', 'count=spokes750[design]')
unique690('const a=h.theta+j*TAU/count;', 'const a=h.image750+j*TAU/count;')
unique690("quad(pt1,pt2,pt3,pt4,disk?'#202835':metal,disk?.89:1.12);", "quad(pt1,pt2,pt3,pt4,disk?(h.blur750?blend('#202835',metal,.72*h.blur750):'#202835'):metal,disk?.89:1.12-.14*h.blur750);")
unique690('V(start,a-width,0),metal,.67)', 'V(start,a-width,0),metal,.67+.19*h.blur750)')
unique690("V(r-.04,a+.045,.02),'#efce96')", "V(r-.04,a+.045,.02),h.blur750?blend('#efce96',metal,h.blur750*.78):'#efce96')")
# The mesh uses Y up; CSS uses Y down. Turn the driver's hands with the column.
unique690('const a=(c.steer||0)*1.87,pt0=', 'const a=-column750(c),pt0=')
unique690('const steer=(c.steer||0)*1.87;', 'const steer=-column750(c);')
unique690('const t=(m.cab275.steer||0)*1.87+', 'const t=-column750(m.cab275)+')
unique690("if(inm1)$('dashwheel').style.transform='rotate('+Math.round((c.steer||0)*147)+'deg)';", 'if(inm1)grip750(c);')
unique690('if(!inspection701&&!rolling710()&&c&&(camMode===1&&!exchange||lens121?.seat237)', '''if(!inspection701&&!rolling710()&&c&&(camMode===1&&!exchange||lens121?.seat237)&&!watching){
 // The driver's view culls the exterior. Carry its wheel travel through
 // a camera change and keep the live axle readout available in the cab.
 if(c.coach175)coachAxles750({source750:c});
 else if(!isOpenRide(c))poses434({c,g:layout434(c)});
 else if(c.type!==24)cycleAxles750(c,motorCycle(c),c.type===25);
 if(camMode===1&&!isOpenRide(c))grip750(c)
}
if(!inspection701&&!rolling710()&&c&&(camMode===1&&!exchange||lens121?.seat237)''')
unique690('inset 0 0 0 3px #545764;transition:transform .14s linear', 'inset 0 0 0 3px #545764')
# Open rides use their own wheel radii and no longer borrow pedal animation.
region711('function rollingWheel(z,r,width,rim,t,simple){','function openRide3(c,d,simple){',part('cycles750.js')+'\n')
unique690('const bank632=lean632(c);if(!c.laid512&&!c.showroom)roll=bank632;', 'const bank632=lean632(c);if(!c.laid512&&!c.showroom)roll=bank632;\n const axle750=board?null:cycleAxles750(c,motor,scoot);')
unique690('for(const z of [-.487,.487])rollingWheel(z,.132,.036,rim,t,simple);', 'for(const h of axle750)rollingWheel(h,.036,rim,simple);')
unique690('for(const z of [front,rear])rollingWheel(z,h-.037,motor?.081:c.type===23?.046:.036,rim,t,simple);','for(const h of axle750)rollingWheel(h,motor?.081:c.type===23?.046:.036,rim,simple);')
unique690('link([-.331,1.112,-.411],[.331,1.112,-.411],.032,coal,.031,6)', 'bars750(.331,1.112,-.411,coal,axle750[0].yaw)')
unique690('link([-.243,1.151,-.349],[.243,1.151,-.349],.032,color,.032,7)', 'bars750(.243,1.151,-.349,color,axle750[0].yaw)')
unique690('link([s*.089,h,front],[s*.089,1.068,-.436],motor?', 'const fork=cos(axle750[0].yaw)*s*.089,offset=sin(axle750[0].yaw)*s*.089;link([fork,h,front+offset],[fork,1.068,-.436+offset],motor?')
unique690("const pose={wheel:c.type,bend:seat?1:0,t:t", "const pose={wheel:c.type,turn750:axle750?.[0].yaw||0,bend:seat?1:0,t:t")
unique690('h.splice(0,3,s*x,m.scoot?.961:1.143,-.398)', 'h.splice(0,3,s*x*cos(m.turn750||0),m.scoot?.961:1.143,-.398+s*x*sin(m.turn750||0))')
unique690("if(!d||!c||isOpenRide(c))return '';", """if(!d||!c)return '';
 if(isOpenRide(c)){
  const reading=c.type===24?'':readRoll750(c);
  return reading?group371('Wheels',speedText(abs(c.s)*3.6),reading):''
 }""")
unique690("bar('Wheelspin',Math.round((d.spin538||0)*100)))", "bar('Wheelspin',Math.round((d.spin538||0)*100))+readRoll750(c))")
# The transit model is separate. Its route metres reset at each stop and
# the manual coach previously used an unsigned odometer, even in reverse.
unique690('function clearFleet136(){near136=[];', 'function clearFleet136(){units750.clear();near136=[];')
unique690('function coach136(q,simple=false,close=false,session=null){', part('coach750.js')+'\nfunction coach136(q,simple=false,close=false,session=null){')
unique690('coach136({...c,...c.coach175,door,speed:abs(c.s)', 'coach136({...c,...c.coach175,source750:c,door,speed:abs(c.s)')
unique690('  for(const s of [-1,1]){\n   const x=s*1.174,windows=', '  const hubs750=coachAxles750(b);\n  for(const s of [-1,1]){\n   const x=s*1.174,windows=')
region711('   for(const z of [-2.312,2.859]){\n    box(x,.337,z,.126,.304,1.2,dark);', '  for(const z of [-3.597,1.574])doors136', '''   for(const h of hubs750)if(h.side===s){
    box(x,.337,h.z,.126,.304,1.2,dark);hub750(h,simple,!simple&&(session||dist(b,p)<14),edge)
   }
  }
''')
unique690('const grip=driver?[.144*sign,(base+.94-eye)/h,-.428/h]', 'const grip=driver?[.144*sign*cos(column750(b)),(base+.94-eye)/h-.144*sign*sin(column750(b)),-.428/h]')
