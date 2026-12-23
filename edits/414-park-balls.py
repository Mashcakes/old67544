# Pick-up play must advance even when the camera looks into the stands.
section(2179,'function moveLoose368(ball,end,pace){','const rivals369=',part('park414.js')+'\n')
section(2179,'  const team=walkers.filter(a=>a.field?.id===id','  if(base)oval(x,y,z,.128', '''  const base=id==='diamonds',{x,y,z}=session414(l);tr();
''')
edit(2179,' const b=fieldPosition(id,i,worldTime),d=dist(a,b)', ''' const match=parkBalls368.get(G)?.[id],job=match&&work414(match,a);
 const b=job||fieldPosition(id,i,worldTime),d=dist(a,b)''')
edit(2179,"if(a.receive368>worldTime&&a.motion<.54){a.a=a.look368;a.fieldAct='reach'}", "if(a.receive368>worldTime){a.a+=ad(a.a,a.look368)*Math.min(1,dt*15);a.fieldAct='reach'}")
edit(2179,"humanoid(p.f,runner.x,runner.z,runner.a,q.elapsed*12.8,runner.jog?1:0,0,1,runner.jog?'':", "const r=q.live.runner414,hands=r&&r.receive368>worldTime;humanoid(p.f,runner.x,runner.z,hands?r.look368:runner.a,q.elapsed*12.8,runner.jog?1:0,0,1,hands?'reach':runner.jog?'':")
section(2435,"  let court=id==='court',t=worldTime*.81",'  tr();oval(ball.x,height,ball.z,.152',"  const court=id==='court',ball=session414(l),height=ball.y;\n")
edit(2959,'streetTick136(dt);','streetTick136(dt);if(!p.lot&&!p.ride)parkClock414();')