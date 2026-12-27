# A down can leave several seconds after an incompletion. The football
# used to take that entire variable time to bounce, or clear the posts.
after(2179,part('flight567.js'))
edit(2179,'ball=pass63(start,end,u,.11);qb.grip368=', 'ball=pass63(start,end,u,1.22625*.41**2);qb.grip368=')
edit(2179,'if(v.kick)ball.y=mix(ball.y,ground+.08,easeBody(portion(t,.284,release)))', '''if(v.kick){
   const put=easeBody(portion(t,.284,release));ball.y=mix(ball.y,ground+.08,put);
   if(v.kick==='field')qb.snap368=put;else qb.kick567=put
  }''')
edit(2179,'ball=pass63(launch,end,u,v.kick?8.46:handoff?.05:cl(dist(launch,end)*.155,.5,3.55));', '''ball=pass63(launch,end,u,handoff?.05:1.22625*hang567(v)**2);
  if(v.kick==='field')qb.snap368=1-easeBody(portion(u,0,.19));
  else if(v.kick)qb.kick567=1-easeBody(portion(u,0,.23));''')
edit(2179,'r.kick=soccer?r.pass:0;', 'r.kick=soccer?r.pass:a.kick567||0;')
section(2179,'  // No magnetized incompletions:', ' frame.ball=ball;return frame', '''  ball=miss567(v,t,catchAt,ground,raw(v,catchAt,ux,uz).ball)
 }
 if(t>.916&&(completed||v.loss)){
  const u=portion(t,.916,1),k=cl(u*1.179/.474,0,1);
  ball.y=mix(ball.y,ground,k*k);ball.z+=dir*(k*.227+.11*u);
  (v.loss?qb:runner).grip368=1-portion(k,0,.34)
 }
''')
# The return after a turnover is not a 7 second lob. Officials carry
# the ends of long relays; only the middle part is a free flight.
section(2179,'function preSnap415(', 'function running415(',part('relay567.js')+'\n')
# Receivers meet an endpoint. Keep a goalie's feet and glove on the same
# clock as the shot and let the ball drop before a made-basket inbound.
edit(2179,' const ball=pass63(q.p,q.q,step,q.rise);', ''' const interval=(q.end-q.release)*v.drive75/.755;
 const ball=pass567(q,step,interval,hoop,ice);''')
edit(2179,'carry(guard,ice?.2:1.12,-dir);', 'carry(t>.818&&t<.89?keeper567(s,ux,uz,def):guard,ice?.2:1.12,-dir);')
edit(2179,'hoop?v.style?2.13:1.31:ice?.085:v.style?1.19:.34', 'ice?.052:1.22625*(v.result75-v.fire75)**2')
edit(2179,'if(t>.89&&!v.lost)ball=return415(s,teams,end,carry,level);','if(t>.89&&!v.lost)ball=return415(s,teams,end,carry,level,ux,uz);')
section(2179,'function return415(', 'function inbound415(',part('returns567.js')+'\n')
edit(2179,"if(id==='pitch')return pass63({x:-17.08*v.dir,z:prev.wide*1.01,y:1.09},end,portion(u,.04,.637),1.26);", "if(id==='pitch')return restart567(s,end,prev);")
edit(2179," if(u<.81)return pass63({...glove415(prev),y:1.08},to,easeBody(portion(u,.024,.77)));\n return pass63(to,end,portion(u,.81,.92)**2)", " const remaining=(q.release-t)*v.drive75/.755;\n if(remaining>.564)return pass63({...glove415(prev),y:1.08},to,easeBody(portion(u,.024,.77)));\n return pass63(to,end,portion(.564-remaining,0,.419)**2)")
edit(2179,"grip=1-portion(u,.81,.925)", "grip=portion((q.release-t)*v.drive75/.755,.405,.564)")
edit(2179,"else if(hoop&&t>.932)ownBall(teams[1-v.side][2],-v.dir,portion(t,.941,.964));", "else if(hoop&&t>.89&&s.hand567)ownBall(teams[1-v.side][2],-v.dir,s.hand567);")
edit(2179,'  for(const row of teams){const goalie=row.at(-1);if(dist(goalie,ball)>1.2)', '  for(const row of teams){const goalie=row.at(-1);if(!goalie.grip368&&dist(goalie,ball)>1.2)')
edit(2179,"if(ice){link([.24,1.12,-.15],[.57,.15,-.93],.029,'#29374c');box(.36,.132,-.94,.5,.101,.064,'#28354c');", "if(ice){stick567(a,yaw,ball);")
edit(2179,'if(r.ice)stretch(.93,.316,1.061,-.152,.211,hand?.91:1.11,hand?-.295:-.443);','if(r.ice)stretch(.93,.316,1.061,-.152,hand?.29:-.18,hand?.88:1.11,hand?-.39:-.237);')
# A tactical input should not loft the ball off its existing carrier.
edit(2179,"if(id!=='diamonds')frame.ball=pass63(from.ball,frame.ball,k,Math.min(3,dist(from.ball,frame.ball)*.13));", "if(id!=='diamonds')frame.ball=pass63(from.ball,frame.ball,k);")
edit(2179,'  list[i]=point63(id,x,z,mix(a.y,to.y,k),b*Math.min(1,go*.44),k>.95?to.pose:\'\',b>.14&&go>.39?angle(a,to):k<.5?a.yaw:to.yaw)', '''  list[i]=point63(id,x,z,mix(a.y,to.y,k),b*Math.min(1,go*.44),k>.95?to.pose:'',b>.14&&go>.39?angle(a,to):k<.5?a.yaw:to.yaw);
  if(id!=='diamonds')for(const key of ['snap368','grip368','lift68'])list[i][key]=mix(a[key]||0,to[key]||0,k)''')
# Park play and league play now share the same reach, hinge and turn limits.
edit(2179,'const take=a=>{b.gather422=', 'const take=a=>{b.heading567=a.a;b.gather422=')
edit(2179,'const aim=behind?angle(a,mark):other?angle(a,other):a.a,pos=localPoint({...coords(a),a:aim},', '''const aim=behind?angle(a,mark):other?angle(a,other):a.a;
  b.heading567??=aim;b.heading567+=cl(ad(b.heading567,aim),-dt*6.45,dt*6.45);
  const pos=localPoint({...coords(a),a:b.heading567},''')
edit(2179,'if(!other||mark&&!ready||held<', 'if(!other||abs(ad(b.heading567,aim))>.18||mark&&!ready||held<')
edit(3147,' if(a.rest552&&pose552(a,a.rest552,act))return;', ' if(a.rest552&&pose552(a,a.rest552,act))return;\n if(a.field&&parkPose567(a,a.field.id,a.f))return;')
edit(2649,'function person197(a){if(climber489(a))return;if(drawResidentStep(a))return;', '''function person197(a){if(climber489(a))return;if(drawResidentStep(a))return;
 if(!a.lot&&(a.where==='court'||a.where==='pitch')&&parkPose567(a,a.where,careLook(a,deckLook(a)||coastalClothing(a))))return;''')
edit(2179,'const r=q.live.runner414,hands=r&&r.receive368>worldTime;humanoid(p.f,runner.x,runner.z,', '''const r=q.live.runner414,hands=r&&r.receive368>worldTime;
 if(r&&parkPose567(r,q.live.field,p.f,runner,q.elapsed*12.8))return true;
 humanoid(p.f,runner.x,runner.z,''')
