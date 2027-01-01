# Real movement on the existing tactical routes. Don't fork the match
# clock, the broadcast or the seeded odds evaluated by the scorebook.
before(2423,part('sport693.js'))
unique690('if(!prior.pitch&&abs(dx)+abs(dz)>.17){m.ux=cl(m.ux+dx*dt*4.35,-4,4);m.uz=cl(m.uz+dz*dt*4.35,-3.4,3.4);m.effort+=dt}', 'if(!prior.pitch)travel693(m,prior,dx,dz,dt)')
unique690('const call=m.f.actions[prior.index]??={};const aim=prior.play.wide;\n   call.space=cl((aim*m.uz+prior.play.dir*m.ux*.45)*.018,-.044,.082);if(call.space){easeCall75(m);m.f.box=null}', '''const space=grade693(m,prior);
   if(space){easeCall75(m);const call=m.f.actions[prior.index]??={};call.space=space;m.f.box=null}''')
unique690('m.last=m.slice.index;m.ux*=.12;m.uz*=.12;hudTimer=0', 'm.last=m.slice.index;m.ux*=.12;m.uz*=.12;m.vx693=m.vz693=0;m.moved693=false;hudTimer=0')
# A formation shift in the huddle fades out into the actual chosen route.
# Previously the marker still used the pre-interpolation receiver position.
unique690('const frame=raw(v,s.beat,ux,uz),pre=s.at/v.snap75,quarter=v.period!==prev?.period;', '''const pre=s.at/v.snap75,route=easeBody(portion(pre,.48,1));
 const frame=raw(v,s.beat,ux*route,uz*route),quarter=v.period!==prev?.period;''')
unique690('if(i===1&&off)x+=v.dir*.48*shift;', '''if(i===1&&off)x+=v.dir*.48*shift;
  if(!i&&!team){const k=checkStep693(pre);x+=ux*k*.47;z+=uz*k*.54}''')
unique690(' bind368(frame,s);return s.positions={...frame,ux,uz}', ''' if(!s.pitch&&!s.play.kick&&s.u<window587(s))target693(frame,s,ux,uz);
 else frame.ringTarget=null;
 bind368(frame,s);return s.positions={...frame,ux,uz}''')
unique690("if(personal&&ringTarget&&s.u<window587(s))ring(ringTarget.x,.12,ringTarget.z,.54,.058,'#9ef8ec',17,.79);", "if(personal&&ringTarget&&s.u<window587(s))showTarget693(ringTarget,teams[0][0]);")
# Basketball screens, takeoffs and landings. Sample in match seconds, not
# a fixed percentage of a long possession. The ball path is not rerolled.
unique690('const contest=teams[def][v.shoot622??0],jump=sin(PI*portion(t,.786,.847));','const contest=teams[def][v.shoot622??0];')
unique690('shot.lift68=.476*jump;shot.raise68=sin(PI*portion(t,.762,.874));\n    contest.lift68=.286*sin(PI*portion(t,.794,.842));contest.raise68=sin(PI*portion(t,.77,.889));', '''rise693(shot,s.at-v.fire75,true);rise693(contest,s.at-v.fire75-.046,false);''')
unique690('r.block=(court||soccer)&&s.play.side!==side&&dist(a,ball)<2.75?.67:0;r.kick=soccer?r.pass:a.kick567||0;', '''r.block=(court||soccer)&&s.play.side!==side?.67*(1-easeBody(portion(dist(a,ball),1.74,3.33))):0;
 r.gather693=a.gather693||0;r.follow693=a.follow693||0;r.swing693=0;
 r.kick=soccer?kick693(r,s,side,i):a.kick567||0;''')
unique690('r.squat565=grid?Math.max(r.snap368,(a.line565||0)*.55):r.snap368;', 'r.squat565=grid?Math.max(r.snap368,(a.line565||0)*.55):Math.max(r.snap368,r.gather693);')
unique690(' if(r.kick&&side===1){foot[2]-=.46*r.kick;foot[1]+=.237*r.kick;knee[2]-=.222*r.kick}', ''' if(r.swing693&&side===1){
  const k=r.kick;foot[2]=mix(foot[2],r.swing693,k);foot[1]=mix(foot[1],.172+.44*abs(r.swing693),k);leg527(knee,foot,.815+r.bob565)
 }else if(r.kick&&side===1){foot[2]-=.46*r.kick;foot[1]+=.237*r.kick;knee[2]-=.222*r.kick}
 if(r.air586>.01&&r.court){const v=cl(r.air586/.46,0,1);foot[1]+=v*.076;foot[2]+=v*(.072+.041*side);leg527(knee,foot,.815+r.bob565)}''')
unique690(' stretch(r.shoot,.232,1.491,-.19,.126,1.859,-.259);', ''' if(r.catch&&!r.ice&&!r.court&&!r.wind75)stretch(r.catch,.342,1.25,-.246,.115,1.41,-.52);
 if(r.swing693)stretch(r.kick,.468,1.17,.025,.64,hand?1.13:1.24,hand?.18:-.23);
 if(r.court&&r.follow693)stretch(r.shoot,.237,1.503,-.161,hand?.129:.266,hand?1.837:1.69,hand?-.254-.127*r.follow693:-.209);
 else stretch(r.shoot,.232,1.491,-.19,.126,1.859,-.259);''')
# Keep the available action and the jersey's possession marker in sync.
unique690('const suffix=hoop?\' · \'+Math.max(1,Math.ceil(24-at))+\'s\':\'\';', "const suffix=hoop?' · '+Math.max(1,Math.ceil(Math.min(24-at,ends641(s.d,v.period)-s.elapsed)))+'s':'';")
