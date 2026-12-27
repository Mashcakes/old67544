# Use the actual foot, not the chosen UI mode, to distinguish a short
# accelerator correction from a request for a lower gear. Keep downshifts
# for launch and lugging and the genuine full-load shift schedule.
edit(678,'d.dwell469=d.load469=d.turn508=0;', 'd.request532=d.dwell469=d.load469=d.turn508=0;')
edit(678,' d.load469=mix(d.load469||0,cl(pedal,0,1),1-Math.exp(-dt/.21));', ''' // At the speed governor the powertrain is no longer at full load.
 const automatic=!stick508(c),governed=automatic&&d.cap532>0&&v>=d.cap532-.12;
 const demand=governed?Math.min(pedal,hold468(c,v)):pedal;
 d.request532=cl((d.request532||0)+(demand>.56?dt:-2*dt),0,.73);
 d.load469=mix(d.load469||0,cl(demand,0,1),1-Math.exp(-dt/.21));''')
edit(678,'  const threshold=up*(g<=4?', '''  // Short pedal corrections must not hunt between adjacent ratios at low frame rates.
  const kick=automatic&&r>s.idle*1.31?range508(c,Math.min(load,.32+.68*easeBody((d.request532-.42)/.31)),d.turn508):up;
  const threshold=kick*(g<=4?''')
edit(678,'if(next!==g){d.dwell469=.25;', 'if(next!==g){d.dwell469=automatic&&load>.55?.58:.25;')
edit(2105,'u.gear=g;u.reverse=0;u.hold=0;', 'u.gear=g;u.gearNum=1;u.request532=u.dwell469=u.turn508=u.load469=u.coast=u.pedal500=0;u.reverse=0;u.hold=0;')
edit(2863,' const opposite=fw&&old>.12', ' controlsFor(c).cap532=limit;\n const opposite=fw&&old>.12')
# Keep the original pedal and wheel controls. A rear-wheel lock is not a
# stronger all-wheel service brake. Tire loads share a friction budget.
before(2863,part('corner532.js'))
edit(2863,' const pressure=brake?12.3:controls.brake||opposite?9.8:exiting499?4.85:0;', ''' const hand532=!isOpenRide(c)&&!!key[' ']&&!controls.park&&!opposite&&!controls.brake;
 const pressure=hand532?mix(12.3,5.2,cl((old-3)*.18,0,1)):brake?12.3:controls.brake||opposite?9.8:exiting499?4.85:0;''')
edit(2863,' let targetSlip=cl((1-grip)', ''' if(!isOpenRide(c))da=corner532(c,dt,old,steer,yawMax,tires.drift,grip,fw,feel,hand532);
 else {
 let targetSlip=cl((1-grip)''')
edit(2863,' let ang=c.a+da*.55-c.slip', ' }\n let ang=c.a+da*.55-c.slip')
