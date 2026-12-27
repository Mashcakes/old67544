# Preserve the approach and the assigned officer when the city is reloaded.
before(2423,part('refusal511.js'))
edit(2423,'delay:s.delay,signal:!!s.driver.indicating','delay:s.delay,metres511:s.metres511,push511:s.push511,signal:!!s.driver.indicating')
edit(2423,'assist:!!v.assist,delay:num(v.delay),age:0','assist:!!v.assist,delay:num(v.delay,0,0,8),metres511:num(v.metres511,0,0,180),push511:num(v.push511,0,0,6),age:0')
edit(2423,'if(c.deck88){s.delay=0;s.quiet=0;', 'if(c.deck88){s.delay=s.metres511=s.push511=0;s.last511=null;s.quiet=0;')
edit(2423,'if(!s.assist&&abs(c.s)>6)s.delay+=dt;\n   if(s.mine&&s.delay>20&&!s.assist)', 'if(s.mine&&refuses511(s,dt))')
edit(2423,"s.delay>12?'Pull over now. Continuing may lead to a pursuit.'", "s.delay>1.65?'Slow down and pull over. Continuing may lead to a pursuit.'")
edit(2423,"if(u.s<.08){u.s=0;sendOfficer(u);stopPhase(s,'approach')}", "if(u.s<.08&&abs(c.s)<.35&&s.elapsed>.9&&samePlane321(u,c)){u.s=0;sendOfficer(u);stopPhase(s,'approach')}")
edit(2412,"assign(c,{returnNav:null,stand:false,ai:false,plan:null,turnTo:null,pursuit:true", "assign(c,{still511:0,returnNav:null,stand:false,ai:false,plan:null,turnTo:null,pursuit:true")
edit(2930,"if(c.duty==='respond'&&follow384(c,target,dt,d))return;", """if(c.duty==='respond'&&follow384(c,target,dt,d)){c.still511=0;return}
 const ready511=dismount511(c,target,dt,d);
 if(!ready511&&c.duty==='park'){c.stopTime=0;c.duty='respond'}
 if(!ready511&&d<7.3){c.braking=true;c.s=Math.max(0,c.s-12*dt);c.nav=null;return}""")
edit(2930,'if((d<11&&slow&&clearLine(c,target,.48))||d<5.2||c.blocked>1.2&&d<28)', 'if(ready511&&((d<11&&slow&&clearLine(c,target,.48))||d<5.2||c.blocked>1.2&&d<28))')
edit(2930,"if(c.blocked>2.15&&d<54){c.duty='park';return}", "if(ready511&&c.blocked>2.15&&d<54){c.duty='park';return}")
