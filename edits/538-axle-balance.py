# Keep the existing selector, pedal, speed limits and slow-speed/reverse
# steering. At road speed the body angle and the tire path are integrated.
before(2863,part('balance538.js'))
edit(2863,'const feel=sportFeel500(c);c.steer=mix', '''// Open up the speed-limited steering rack only if the driver actually
 // applies opposite lock. Let go and the existing steering returns to zero.
 const catch538=!isOpenRide(c)&&c.s>3&&lr*c.slip<0?easeBody((abs(c.slip)-.015)/.18):0;
 lock=Math.min(.65,lock+.18*catch538);
 const feel=sportFeel500(c);c.steer=mix''')
edit(2863,'-dt*chassis.follow*feel[1]','-dt*chassis.follow*feel[1]*(1+2*catch538)')
edit(2863,' const front=axle===\'FWD\',rear=axle===\'RWD\',high=', ''' if(c.s>3&&dt>0)return balance538(c,d,dt,old,steer,yawMax,drift,grip,fw,feel,hand,axle);
 d.spin538=d.skate538=d.lock538=d.front538=d.back538=0;d.line538=undefined;
 const front=axle==='FWD',rear=axle==='RWD',high=''')
edit(2863,'let ang=c.a+da*.55-c.slip*(reverse?-1:1);','let ang=c.a+(isOpenRide(c)?da*.55-c.slip*(reverse?-1:1):driving.line538??(da*.55-c.slip*(reverse?-1:1)));')
edit(2105,'u.gear=g;u.gearNum=1;', 'u.gear=g;u.gearNum=1;u.spin538=u.skate538=u.lock538=u.yaw532=0;')
edit(2105,'if(mine){c.slip=cl((c.slip||0)*.44', 'if(mine){if(driving)driving.yaw532=driving.spin538=driving.lock538=0;c.slip=cl((c.slip||0)*.44')
# Driven wheel overspeed is a transient part of the actual shaft speed.
# Retain the normal upshift and kickdown map; a short flash of slip alone
# must not make the automatic hunt between ratios.
edit(678,'const turn=reverse&&reverse508[c.type]?v*reverse508[c.type]/(TAU*radius469(c)):coupled469(c,g,v);','const turn=reverse&&reverse508[c.type]?v*reverse508[c.type]/(TAU*radius469(c)):coupled469(c,g,v*(reverse?1:1+(d?.spin538||0)));')
edit(2105,'const path=(ds-h.x*da)/cos(h.yaw);','const path=(ds-h.x*da)/cos(h.yaw)*rolling538(c,i);')
edit(2105,'const load=1+outer*2.4+skid+', 'const load=1+outer*2.4+skid+scrub538(c,i)*4.3+')
