# Correct the actual field sample, not the camera or the outcome. All viewers share it.
after(2179,part('possession368.js'))
edit(2179,"'reach':'',team?0:PI)","'reach':'',off===(dir>0)?PI:0)")
edit(2179,'  return frame\n }\n // Huddles break', '  return grid368(id,v,s.beat,frame,raw,ux,uz)\n }\n // Huddles break')
edit(2179,'(prev.end75??=raw(prev,1,0,0))', '(prev.end75??=grid368(id,prev,1,raw(prev,1,0,0),raw,0,0))')
edit(2179,"off&&i===1&&pre>.31&&pre<.52?'talk':'',to.yaw)","off&&i===1&&pre>.31&&pre<.52?'talk':'',to.yaw);\n  const a=row[i],huddle=worldField(id,spot+(off?-1:1)*v.dir*6.75,off?sideways:-sideways);\n  if(pre>.25&&pre<.68&&!open)a.yaw=angle(a,huddle);if(pre>=.83)a.face368=to.yaw")
a=src[2178].index(' // The return is a low toss');b=src[2178].index('function shape75',a)
src[2178]=src[2178][:a]+''' // The center crouches over a grounded ball. Moving players do not drag it through the huddle.
 const ready=spot368(id,v),rest=prior?.ball||ready;
 const total=dist(rest,ready),span=Math.min(v.snap75*.79,.61+total/10);
 const u=portion(s.at,0,span),slide=easeBody(u);
 frame.ball=pass63(rest,ready,slide,0);
 frame.ball.y=Math.max(ready.y,mix(rest.y,ready.y,u)+Math.min(1.36,total*.072)*Math.sin(PI*u)*(1-u));
 frame.ball.spotted368=u>=1||!prior;
 frame.teams[side][2].snap368=easeBody(portion(pre,.89,1));
 return frame
}
'''+src[2178][b:]
edit(2179,'return s.positions={...frame,ux,uz}', 'bind368(frame,s);return s.positions={...frame,ux,uz}')
edit(2179,'const reach=hoop?.36:ice?.84:.32,level=ice?.16:hoop?1.12:.278', 'const reach=hoop?.395:ice?.94:.39,level=ice?.12:hoop?1.155:.258')
edit(2179,'if(hoop)ball.y-=.856*abs(sin(phase));','if(hoop){const u=mod(phase/PI,1);ball.y-=.895*(1-2*abs(u-.5))**2}')
edit(2179,"if(hoop&&v.points){const low={...end,y:.27};", "if(hoop&&v.points){const low={...end,y:.26};")
edit(2179,'ball=t<.936?pass63(end,low,portion(t,.89,.936))', 'ball=t<.936?pass63(end,low,portion(t,.89,.936)**2)')
edit(2179,'if(tempo68(pace,base,grid))direction+=ad(direction,Math.atan2(dx,-dz))*cl((pace-.59)*.47,0,.94);', '''if(tempo68(pace,base,grid))direction+=ad(direction,Math.atan2(dx,-dz))*cl((pace-.59)*.47,0,.97);
 if(a.face368!=null)direction=a.face368;''')
edit(2179,'stride68.set(f,r);sportRig68=r;', '''r.grip368=a.grip368||0;r.snap368=a.snap368||0;
 r.target368=r.grip368?hand368(a,ball,r.yaw,f.height||1):null;
 if(r.snap368)r.bend+=.72*r.snap368;
 stride68.set(f,r);sportRig68=r;''')
edit(2179,'stretch(r.shoot,.232,1.491,-.19,.126,1.859,-.259)', '''stretch(r.shoot,.232,1.491,-.19,.126,1.859,-.259);
 if(r.snap368)stretch(r.snap368,.205,.97,-.42,.126,.411,-.604);
 if(r.target368)guide368(r,side,e,h,b)''')
# Move infielders to the ground ball *before* the throw. Base slides and fly balls
# finish at the surface or glove rather than pausing at an arbitrary altitude.
edit(2179,'portion(t,.415,.77):0,wind=', 'portion(t,.415,ground?.671:.77):0,wind=')
edit(2179,'const pitch={x:0,y:1.51,z:defense[0].fz+.45}', '''const wind368=sin(PI*portion(t,.016,.179));
 const pitch={x:-.13-.2*wind368,y:1.31+.32*wind368,z:defense[0].fz+.38-.38*wind368}''')
edit(2179,'const end=foul?{x:hitSide*7.84,y:.18,z:17.76}', 'const end=foul?{x:hitSide*7.84,y:.177,z:17.76}')
edit(2179,'{...landing,y:fly?1.56:hit===4?5:.29}', '{...landing,y:fly?1.33:hit===4?2.8:.18}')
edit(2179,'if(t>.856)ball=pass63(ball,pitch,portion(t,.856,1),1.26)', '''if(t>.771&&hit===4){
   // The ball goes over the fence. Keep the physical balls separate and
   // pan over the diamond to the new one, never throw a home run back.
   const off=portion(t,.771,.818),pan=easeBody(portion(t,.771,.856));
   const over={x:landing.x,z:landing.z-6*off,y:mix(2.8,.18,off)},fresh={x:0,z:14.03,y:1.12};
   ball=t>.856?pass63(fresh,pitch,portion(t,.856,1),1.26):pass63(over,fresh,pan);
   if(t<=.856)ball.loose368=[over,fresh].map(v=>worldField('diamonds',v.x,v.z,v.y))
  }else if(t>.856)ball=pass63(ball,pitch,portion(t,.856,1),1.26)''')
edit(2179,"return {teams,ball:worldField('diamonds',ball.x,ball.z,ball.y)}", "return {teams,ball:{...worldField('diamonds',ball.x,ball.z,ball.y),loose368:ball.loose368}}")
edit(2179,' const {x,y,z}=ball;\n if(id===\'court\')net68(s);', ''' if(ball.loose368){for(const q of ball.loose368){oval(q.x,q.y,q.z,.124,.124,.124,'#fff5e6',9,.28);disc(q.x,.066,q.z,.12,.096,'#47545c',9)}tr();return}
 const {x,y,z}=ball;
 if(id==='court')net68(s);''')
edit(2179,"if(ice)oval(x,y,z,.163,.054,.163,'#141a27',10);else if(id==='flagField'||id==='stadium'){oval(x,y,z,.137,.137,.249,'#934323',9);box(x,y+.12,z,.043,.03,.14,'#ffeddf')}","if(ice)oval(x,y,z,.151,.05,.151,'#141a27',10);else if(id==='flagField'||id==='stadium'){tr(x,z,ball.spin368||0,y);oval(0,0,0,.112,.112,.194,'#974725',10);box(0,.099,0,.035,.026,.126,'#ffeddf');tr()}")
edit(2179,"disc(x,.098,z,.17,.15,'#47545c',9);tr()", "const shade=cl(.178-y*.012,.08,.173);disc(x,base?.066:id==='flagField'?.069:ice?.081:id==='stadium'?.101:.092,z,shade,shade*.85,'#47545c',9);tr()")
# Street pickup sessions keep possession across changes in walker and visitor order.
edit(2435,"let a=players[0],ball=a?localPoint(a,court?.37:.11,court?.3:.53):{x:l.x+4.8,z:l.z+1.1},height=a&&court&&a.motion>.2?.21+abs(sin(t*6.4))*.93:.21;", "const ball=casual368(l,players,court),height=ball.y;")
edit(2179,"const x=mix(a.x,b.x,t),z=mix(a.z,b.z,t),y=up+Math.sin(PI*t)*(base?2.12:3.37);tr();", "const {x,y,z}=passPark368(l,a,b,t,up,base);tr();")
edit(2179,"a.fieldAct=mod(worldTime*.55+i,4)<.47?'wave':''}return true", "a.fieldAct=mod(worldTime*.55+i,4)<.47?'wave':''}if(a.receive368>worldTime&&a.motion<.54){a.a=a.look368;a.fieldAct='reach'}return true")
edit(2179,"if(base&&r.u>.54){a=field?team[1]:team[0];", "if(base&&r.u>.54){a=field?f:team[1];")
