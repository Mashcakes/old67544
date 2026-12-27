# The broadcast changes the sun and fixture clock, never the patient's
# elapsed hours. Continue treatment even when the pitch is the only view.
before(3147,part('support429.js'))
edit(3147,' G.clock416+=dt/95;', ' townClock429(dt);')
edit(3147,'if(!active423()){worldTime+=dt;stepFeed63(dt);dt=0}', 'if(!active423()){worldTime+=dt;stepFeed63(dt);townClock429(dt);dt=0}')
edit(2423,'const me=a===p,sl=sleeping===a&&!!a||!me&&(G.h<6||G.h>22.4),was=m.stay;', '''const hour=watching?mod(now(),24):G.h;
  const me=a===p,sl=sleeping===a&&!!a||!me&&(hour<6||hour>22.4),was=m.stay;''')
# A helper occupies one place at a time. A street call does not let a
# scheduled shift, free roaming or a camera cut move them to a different lot.
edit(1169,'if(!a||a.inCare||onSet224(a)', 'if(!a||watching&&a.stay416>worldTime||a.inCare||onSet224(a)')
edit(1169,'if(callerBusy(a)||speakingWith(a)||incoming?.a===a||onSet224(a)', 'if(watching&&a.stay416>worldTime||callerBusy(a)||speakingWith(a)||incoming?.a===a||onSet224(a)')
edit(3147,' const {speaker:a,hurt,car,age,officer:o}=s;', ''' const {speaker:a,car,age,officer:o}=s;
 if(a&&s.serious)return support429(s,a,dt);''')
edit(3147,' const check=s.serious&&age<5;\n const point=check?hurt:car;', ' const point=calm?o:car;')
edit(3147,'const target=check?localPoint({...hurt,a:car.a},1.13,0):sideSpot(car,', 'const target=sideSpot(car,')
edit(3147,"check?'Stay with me. Help is coming.':shout?",'shout?')
edit(3147,"a.react=check?'reach':shout&&",'a.react=shout&&')
edit(3147,'look({x:(w.x+b.x)/2,z:(w.z+b.z)/2},yaw,y,pitch,depth,', 'look(pair429(w,b),yaw,y,pitch,depth,')
edit(3147,'if(!partner||partner.gone||partner.down||partner.ride||partner.ward||partner.flee>worldTime', 'if(!partner||partner.gone||partner.down||partner.ride||partner.ward||watching&&(dist(a,partner)>12||partner.stay416>worldTime||callerBusy(partner))||partner.flee>worldTime')