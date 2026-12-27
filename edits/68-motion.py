# Keep match outcomes, identity, field coordinates and the six existing clocks.
# Feed cameras and in-game matches draw the same positions at each instant.
edit(2179,'const tvId63=',part('court68.js')+'\nconst tvId63=')
edit(2179,'function sportFrame(s,ux=0,uz=0){',part('motion68.js')+'\nfunction sportFrame(s,ux=0,uz=0){')
section(2179,' const list=teams.flat();for(let i=0;i<list.length;i++)',' const reach=hoop?', ''' spacePlayers68(teams,width,depth,id);
''')
edit(2179,'y:mix(a.y,b.y,u)+sin(u*PI)*height','y:mix(a.y,b.y,u)+u*(1-u)*4*height')
section(2179,' const order=hoop?[prev?.lost', ' const n=cl(t/.755', ''' const order=passes68(id,v,prev,drop);
''')
edit(2179,'const step=portion(k,.69,1),stolen=', 'const step=portion(k,hoop?.7:ice?.74:.75,1),stolen=')
edit(2179,'const h=hoop?1.12-.85*abs(sin(PI*3*portion(k,.025,.68))):level;', '''const h=hoop?1.12-.855*abs(sin(PI*4*portion(k,.03,.7))):level;
 if(t<.755){
  if(step<1){a.release68=sin(PI*portion(k,.58,.95));a.control68=1-easeBody(step)}
  const target=stolen?teams[def][0]:b;target.catch68=sin(PI*portion(step,.22,1));
 }''')
edit(2179,"if(hoop&&t<.755){if(k<.7)a.pose='reach';else b.pose='reach'}", '''if(!ice&&!hoop&&t<.755){const toe=sin(PI*portion(k,0,.75));ball.x+=dir*.22*toe;ball.z+=.205*toe*sin(6*PI*k);ball.y+=.041*toe}''')
edit(2179,"if(hoop&&!v.lost&&t<.87)shot.pose='hands';", '''if(!v.lost){
   const contest=teams[def][0],jump=sin(PI*portion(t,.786,.847));
   if(hoop){
    shot.lift68=.476*jump;shot.raise68=sin(PI*portion(t,.762,.874));
    contest.lift68=.286*sin(PI*portion(t,.794,.842));contest.raise68=sin(PI*portion(t,.77,.889));
    if(t>.808&&t<.89)ball.y+=.34*easeBody(portion(t,.808,.818))*(1-portion(t,.818,.89))
   }else{
    shot.release68=sin(PI*portion(t,.782,.85));guard.catch68=sin(PI*portion(t,.828,.977));
    if(!ice){guard.lift68=.16*guard.catch68;guard.lean68=-w*.37*guard.catch68}
   }
  }''')
edit(2179,'dir*14.32,z:v.points?0:w*.44,y:3.11', 'dir*12.81,z:v.points?0:w*.42,y:3.12')
edit(2179,'hoop?v.style?2.78:1.56:ice?.085:v.style?1.19:.34', 'hoop?v.style?2.13:1.31:ice?.085:v.style?1.19:.34')
edit(2179,'let [x,z]=roles[i];if(!i&&p.style&&hoop){x=.492;z=.514}', '''let [x,z]=roles[i];
  if(!i&&p.style&&hoop){x=.462;z=.572}
  if(i&&!hoop){const shift=sin(.71*p.i+i*1.36);x+=.085*shift;z+=.087*cos(i+2*p.i)}''')
edit(2179,'const facing=Math.atan2', '''// Recover to the opposite wing rather than freezing after an interception.
  if(v.lost&&!goal(i)&&t>.735){const shift=sin(PI*portion(t,.735,1))**2;
   x-=dir*(hoop?1.05:ice?3.7:4.16)*shift*(i<3?1:.48);z+=w*(i%2?1:-1)*shift*(hoop?.72:1.29)
  }
  const facing=Math.atan2''')
edit(2179,'const {x,y,z}=ball;\n if(ice)', '''const {x,y,z}=ball;
 if(id==='court')net68(s);
 if(ice)''')
edit(2179,"const friend=personal&&!i&&!side,yaw=a.yaw??angle(a,ball);\n  humanoid(cast[side][i],a.x,a.z,yaw,s.elapsed*(ice?4.7:8.6)+i*2.16,a.gait,a.y,1,a.pose,!friend);\n  tr(a.x,a.z,yaw);", '''const friend=personal&&!i&&!side;
  if(!friend&&glReady&&!inPlay68(a))continue;
  const rig=athlete68(cast[side][i],s,a,ball,side,i,friend),yaw=rig.yaw;
  tr(a.x,a.z,yaw,a.lift68||0);''')
edit(2554,"if(act==='round53'){foot[2]", "if(sportRig68)runLeg68(side,knee,foot);if(act==='round53'){foot[2]")
edit(2554,"if(act==='round53')clubHands53", "if(sportRig68)playArm68(side,elbow,hand,bob,wide);if(act==='round53')clubHands53")
edit(2554,"const form=bodyFit48=bodyForm48(f,bob", "if(sportRig68){leanPose+=sportRig68.bend;roll+=sportRig68.tilt}\n const form=bodyFit48=bodyForm48(f,bob")
# Move the basketball goals onto the playing surface and give the court a
# full arc. Both the field and the ball use the real 12.81-unit rim center.
section(2435,'     propBounds(gx+s,z,.2,.2,4);','    }else{\n     for(let v of [-1,1]){propBounds(gx,z+v*3', '''     backboard68(gx,z,s,white,navy);
''')
edit(2435,"}else{\n     for(let v of [-1,1]){propBounds(gx,z+v*3", "}else{\n     pitchLines68(gx,z,s,white);\n     for(let v of [-1,1]){propBounds(gx,z+v*3")
# Reuse a typed staging buffer only for the dynamic full-screen broadcast.
# The menu's regular city views and the canvas fallback still use verts.
edit(2304,'verts.push(a[0],a[1],a[2],r,g,b,e,', 'if(stream68){triangle68(a,v,w,r,g,b,e);continue}verts.push(a[0],a[1],a[2],r,g,b,e,')
edit(2179,"const f=reel.game,s=broadcastSlice(f),{ball,teams}=sportFrame(s)", "const f=reel.game,s=reel.air68||broadcastSlice(f),{ball,teams}=sportFrame(s)")
edit(2179,"const detail=over?'Final':s.pitch?s.count+' · '+s.outs+' out':grid?s.play.summary:s.d.name;", "const detail=over?'Final':s.pitch?s.count+' · '+s.outs+' out':grid?s.play.summary:s.done?s.play.text:s.cue;")
edit(2179,"const a=reel.liveLens??={x,z,at:worldTime};\n const k=1-Math.exp(-(bat?3.71:4.33)*Math.max(0,worldTime-a.at));a.x=mix(a.x,x,k);a.z=mix(a.z,z,k);a.at=worldTime;", "const a=followPlay68(reel.liveLens??={},x,z,s,bat?6:8.7);")
edit(2179,'const speed=1-Math.exp(-Math.min(.09,Math.max(0,worldTime-(m.stamp??worldTime)))*(m.track?10:6.4));\n m.stamp=worldTime;m.x=mix(m.x??x,x,speed);m.z=mix(m.z??z,z,speed);', 'followPlay68(m,x,z,s,m.track?13:8.8);')
edit(2179,'markers=[];drawLeagueTeams(s,m.actors,m.playing,m.ux,m.uz);\n meshes.push(finishMesh(true));renderMeshes(meshes);', 'markers=[];meshes.push(renderTeams68(s,m.actors,m.playing,m.ux,m.uz));renderMeshes(meshes);')
edit(2766,'if(watching)townCamera();', 'if(watching&&reel.shot>=6)return titleGame68();if(watching)townCamera();')
edit(3147,'const t=Math.min(reel.time,screenings[reel.shot][1])', 'const t=reel.shot>=6?reel.time:Math.min(reel.time,screenings[reel.shot][1])')
edit(3147,'(glReady?37:94)', '(glReady?reel.shot>=6?0:37:94)')
edit(3147,'reel.dirty=false;townCamera();', '''reel.dirty=false;
  if(reel.shot>=6){worldTime+=dt;stepFeed63(dt);dt=0}else townCamera();''')
# Keep hidden city transport ticking on a bounded step, not once per frame
# per fast-forward multiple. The actual match/needs clocks still get all dt.
edit(2985,'if(!p.lot){trafficTick(dt);walkerTick(dt);', '''if(!p.lot){const active=liveMatch();if(!active||worldTime>=(active.street68??0)){
 const roadStep=active?.055:dt;if(active)active.street68=worldTime+.14;trafficTick(roadStep);walkerTick(roadStep)}''')
edit(3012,'if(!G||!playing)return;syncPerspective();', 'if(!G||!playing)return;if(liveMatch()){matchHUD();hudTimer=.06;return}syncPerspective();')
edit(3159,"if(!ui.length)mapDraw($('radar'));", "if(!ui.length&&!liveMatch())mapDraw($('radar'));")
edit(3151,'for(let si=0;si<times&&!ui.length;si++){simulate(dt);if(game&&!liveMatch())break}', '''if(game&&times){let left=times*dt;while(left>1e-6&&!ui.length&&liveMatch()){const step=Math.min(.1,left);simulate(step);left-=step}}else for(let si=0;si<times&&!ui.length;si++)simulate(dt)''')
edit(2179,'if(m.remote)useCharge(handUnit(),part*5);hudTimer=0', 'if(m.remote)useCharge(handUnit(),part*5)')
edit(2179,"$('left-score').textContent=score[0];$('right-score').textContent=score[1];$('match-clock').textContent=timer;", "for(const [k,n] of [['left-score',score[0]],['right-score',score[1]],['match-clock',timer]])if($(k).textContent!==String(n))$(k).textContent=n;")
