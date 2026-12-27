# Keep the same calendar, controls, result book and render paths. Give each
# down, possession and pitch a time range within its period. Earlier results
# and open picks imported from an old save retain their original rules.
edit(2179,'return {games,tickets,fullDay:', 'return {games,tickets,first75:x?int(x.first75,g.day+(tickets.some(t=>t.day>g.day)?2:1),0,g.day+2):0,fullDay:')
edit(2179,'const f={id,day,hour,legacy:', 'const f={id,day,hour,fixed75:day<G.league.first75,legacy:')
edit(2179,'const rules63=f=>f.legacy?leagueDefs[f.id]:long63[f.id];', "const flags75={...long63.flagField,turns:25};\nconst rules63=f=>f.legacy?leagueDefs[f.id]:f.id==='flagField'&&!f.fixed75?flags75:long63[f.id];")
edit(2179,'const style=!side&&manual?call.choice:att,guard=side&&manual?call.choice:def,', 'const [attack75,defend75]=coach75(f,s,i,side,att,def);\n const style=!side&&manual?call.choice:attack75,guard=side&&manual?call.choice:defend75,')
edit(2179,'const v={i,side,period,dir,style,good,manual,', 'const v={i,side,period,dir,style,guard,good,manual,')
edit(2179,'const defense=r()<.5?0:1,attack=r()<.5?0:1,style=', 'const d0=r()<.5?0:1,a0=r()<.5?0:1,[attack,defense]=coach75(f,s,i,side,a0,d0),style=')
edit(2179,'const v={i,side,period,style,good,manual,', 'const v={i,side,period,style,guard,good,manual,')
edit(2179,"if(f.id==='diamonds')pitchChart63(f,s);return f.box=s", "if(f.id==='diamonds')pitchChart63(f,s);else paceBook75(f,s,d);return f.box=s")
edit(2179,'v.to63=length\n }\n box.time63=', 'v.to63=length;timePitches75(v,r)\n }\n box.time63=')
section(2179,'function phaseAt(f,frac){','function broadcastSlice(f)',part('clocks75.js')+'\n'+part('diamond75.js'))
edit(2179,"prior.u<callBy(m.f)&&frac*prior.box.plays.length>=prior.index+callBy(m.f)","prior.u<callBy(m.f)&&frac*m.seconds>=mix(prior.play.from63,prior.play.to63,callBy(m.f))")
edit(2179,'call.space=cl((aim*m.uz+prior.play.dir*m.ux*.45)*.018,-.044,.082);m.f.box=null', 'call.space=cl((aim*m.uz+prior.play.dir*m.ux*.45)*.018,-.044,.082);if(call.space){easeCall75(m);m.f.box=null}')
edit(2179,"m.f.actions[s.index]={choice:k==='e'?0:1}","easeCall75(m);m.f.actions[s.index]={choice:k==='e'?0:1}")
edit(2179,'m.slice=phaseAt(m.f,s.frac);hudTimer=0;', 'm.slice=phaseAt(m.f,s.frac);m.slice.turn75=m.turn75;hudTimer=0;')
edit(2179,'if(m.last!==m.slice.index){','if(m.turn75&&m.slice.elapsed-m.turn75.at<.91)m.slice.turn75=m.turn75;else m.turn75=null;\n if(m.last!==m.slice.index){')
edit(2179,'return s.positions={...frame,ux,uz}', 'if(s.turn75)moveTeam63(frame,s.turn75.frame,easeBody(portion(s.elapsed-s.turn75.at,0,.91)),s.f.id);\n return s.positions={...frame,ux,uz}')
# Preserve formations, personal control and rules while running a huddle,
# shift, snap and live ball at different speeds instead of stretching a catch.
section(2179,'function downs63(s,ux,uz){','function flow63(s,ux,uz){',part('routes75.js'))
edit(2179,'const v=play', 'const v=play') if False else None
edit(2179,'const ft=y=>dir*','const ft=y=>dir*')
edit(2179,'const active=sin(PI*t)*(i===0?1:0);', '''if(!kick&&i!==2){
   const lane=sin(PI*b),press=v.guard?-.55:.86;
   if(i===0){z+=lane*(v.style?-3.59:2.77);if(!offense)y+=lane*press}
   else if(i>=7){z+=lane*(i%2?2.7:-2.1);if(!offense)y+=lane*press*2}
   else if(!offense&&i===1)y-=lane*(v.guard?1.32:5.5)
  }
  const active=sin(PI*t)*(i===0?1:0);''')
edit(2179,'+Math.sin(PI*k)*h];', '+4*k*(1-k)*h];')
edit(2179,'ball=lerp(qb,end,portion(t,.329,kick?.846:v.style?.69:.458),kick?9.7:v.style?3.87:.33)', 'if(!v.loss)ball=lerp(qb,end,portion(t,.329,kick?.846:v.style?.69:.458),kick?9.7:v.style?3.87:.33)')
edit(2179,'if(!off){x+=i===0?mix(4.5,1.12,run)', '''if(i!==2)z+=sin(PI*run)*wide*(i===0?(style?-3.17:2.55):i%2?-1.47:2.03);
  if(!off){x+=sin(PI*run)*(v.guard?1.74:i===1?-3.8:-1);x+=i===0?mix(4.5,1.12,run)''')
# Make the next pass depend on teammates' actual passing lanes. Keep the
# previous shot, net, goalie, interception and rebound contact points.
section(2179,'const patterns68=', 'function spacePlayers68(',part('possession75.js'))
edit(2179,'function flow63(s,ux,uz){\n const {play:v,beat:t,d,index}=s,','function shape75(s,t,ux=0,uz=0,leg=null){\n const {play:v,d,index}=s,')
edit(2179,' spacePlayers68(teams,width,depth,id);', ''' if(leg)react75(s,teams,leg,t,hoop,ice);
 spacePlayers68(teams,width,depth,id);return teams
}
function flow63(s,ux,uz){
 const {play:v,beat:t,d,index}=s,id=s.f.id,hoop=id==='court',ice=id==='icePark',w=v.wide,dir=v.dir,def=1-v.side;
 const width=d.area[0],depth=d.area[1],moving=sin(PI*t),teams=shape75(s,t,ux,uz,s.touch75);''')
section(2179,' const order=passes68(', ' if(t>=.755){', ''' let ball=t<.755?passBall75(s,teams,ux,uz,carry,level):null;''')
edit(2179,"if(!ice){guard.lift68=.16*guard.catch68;guard.lean68=-w*.37*guard.catch68}","if(!ice){guard.lift68=.16*guard.catch68;guard.lean68=-w*.37*guard.catch68}")
edit(2179,'const shot=teams[v.side][0],guard=', 'const shot=teams[v.side][0],guard=')
edit(2179,'const start=carry(shot,hoop?', 'const start=carry(t>.818&&t<.89?strike75(s,ux,uz,shot):shot,hoop?')
# Pitch types, run-ups, lead-offs and the catcher's return throw.
edit(2179,'let ball=pass63(pitch,plate,portion(t,.179,.405),.15);','const ballT=portion(t,.179,.405);\n let ball=pass63(pitch,plate,ballT,.14);\n ball.x+=rec.bend75*4*ballT*(1-ballT);ball.y+=rec.fall75*4*ballT*(1-ballT);')
edit(2179,"return {teams,ball:worldField('diamonds',ball.x,ball.z,ball.y)}", "fielding75(attack,defense,rec,t);return {teams,ball:worldField('diamonds',ball.x,ball.z,ball.y)}")
edit(2179,"a.pose==='reach'||a.pose==='giving'?'':a.pose,!me)","a.pose==='reach'||a.pose==='giving'?'':a.pose,!me)")
edit(2179,'r.kick=soccer?r.pass:0;r.ice=ice;', 'r.kick=soccer?r.pass:0;r.wind75=a.wind75||0;r.ice=ice;')
edit(2179,'const r=sportRig68;\n if(r.ice)', 'const r=sportRig68;\n if(r.wind75&&side<0){knee[1]+=.412*r.wind75;foot[1]+=.55*r.wind75;knee[2]-=.23*r.wind75}\n if(r.ice)')
edit(2179,'if(r.ice)stretch(.93,','if(r.wind75)stretch(r.wind75,.412,1.43,.092,.18,hand?1.707:1.282,hand?.246:-.441);\n if(r.ice)stretch(.93,')
# Same broadcast information at the venue, on a device and in the title feed.
edit(2179,'timer,u,score}=s,tactics=d.options[v.side]', 'timer,u,score}=s,tactics=d.options[v.offense??v.side]')
edit(2179,'${f.names[v.side]} · ${progress}', '${f.names[v.offense??v.side]} · ${progress}')
edit(2179,"s.pitch?s.count+' · '+s.outs+' out':grid?s.play.summary:s.done?s.play.text:s.cue", "s.pitch?s.count+' · '+s.outs+' out · '+(s.done?s.pitch.label:s.cue):s.done?s.play.text:grid?s.play.summary+' · '+s.cue:s.cue")
edit(2179,"${v.text} · ${v.after.join(' – ')}", "${v.summary} · ${v.text} · ${v.after.join(' – ')}")
edit(2179,"const factor=m.track?.91:id==='stadium'?.85:id==='flagField'?.78:.36,", "const grid=id==='flagField'||id==='stadium',factor=m.track?.89:grid?.91:id==='diamonds'?.56:.46,")
edit(2179,'(m.track?12.8:Math.max(21,width*1.12))*scale','(m.track?13.65:grid?27.6:id===\'diamonds\'?24.7:Math.max(19,width*1.02))*scale')
edit(2179,"id==='diamonds'&&!m.track?center.z+6.35+rise+cl((ball.z-center.z)*.118,-3.8,1.55)","id==='diamonds'&&!m.track?center.z+3.74+rise+cl((ball.z-center.z)*.577,-31,5.7)")
edit(2179,'m.track?.515:cl(.78+.1*(scale-1),.78,1.08)', 'm.track?.515:cl((grid?.591:.695)+.132*(scale-1),.57,1.08)')
edit(2179,"['court'", "['court'") if False else None
edit(3148,'let dt=cl((ts-lastFrame)/1000,0,.055)', 'let dt=cl((ts-lastFrame)/1000,0,playing&&p&&liveMatch()?.speed===1?.119:.055)')
edit(1551,'<h2>Canyon Freeway · SR 18</h2>', '<h2>Live play</h2><p>GameDay opens at the current game clock. From start, Replay and Simulate are separate choices. The score follows the ball, not the camera. Use V for a close view, T to change speed. When playing, choose a tactic before the bar fills. Watch how the defense adjusts to repeated calls.</p><h2>Canyon Freeway · SR 18</h2>')