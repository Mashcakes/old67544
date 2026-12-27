# Pause/resume the line, not just the captions. Live, VOD and the ad pod
# share a mixer but have different clocks; don't put AudioNodes in saves.
edit(680,'function stopSpeech132(){',part('continuity210.js')+'\nfunction stopSpeech132(){')
edit(680,'const v=utter133;utter133=last133=queued133=null;', 'const v=utter133;if(v)mark210(v,false);utter133=last133=queued133=null;')
edit(680,'if(v!==utter133)return;utter133=null;', 'if(v!==utter133)return;mark210(v,true);utter133=null;')
edit(680,'utter133=v;v.began=ctx.currentTime;', '''utter133=v;v.began=ctx.currentTime;
 if(v.scope?.seconds191&&!v.scope.filming){
  v.revision210=v.scope.revision210||0;v.clock210=lineTime210(v);
  const old=cursor210.get(v.scope);
  if(old&&old.rev===v.revision210&&old.slot===v.slot&&old.line===v.line&&abs(old.clock-v.clock210)<.205){
   if(old.done)return next133(v);
   v.resume210=old.offset;v.char210=old.char
  }
 }''')
edit(680,''' const start=ctx.currentTime+.014,source=v.source=ctx.createBufferSource(),level=ctx.createGain();
 const offset=v.offset208||0;
 if(offset>=clip.duration-.06)return next133(v);
 const pace=cl((v.scope?.speed191||1)*(t.low?.975:1),.73,1.51),duration=(clip.duration-offset)/pace;''',''' const start=ctx.currentTime+.014,pace=(v.scope?.speed191||1)*(t.low?.975:1);
 const offset=beginClip210(v,start,pace),duration=(clip.duration-offset)/pace;
 if(duration<=.039)return next133(v);
 const source=v.source=ctx.createBufferSource(),level=ctx.createGain();''')
edit(680,',end=start+clip.duration/tempo;', ''',offset=beginClip210(v,start,tempo),end=start+(clip.duration-offset)/tempo;
 if(end<=start+.04){src.disconnect();amp.disconnect();return next133(v)}''')
edit(680,'amp.disconnect();next133(v)};src.start(start)', 'amp.disconnect();next133(v)};src.start(start,offset)')
edit(680,'const u=new SpeechSynthesisUtterance(v.line);','''const first=word210(v,t.rate);if(first>=v.line.length)return next133(v);
   v.char210=first;const u=new SpeechSynthesisUtterance(v.line.slice(first));
   u.onboundary=e=>{if(Number.isInteger(e.charIndex))v.char210=first+e.charIndex};''')
edit(1580,'m.start=m.at=cl(at,0,.998);','m.revision210=(m.revision210||0)+1;m.start=m.at=cl(at,0,.998);')
edit(1580,'m.speed191=steps[(steps.indexOf(m.speed191)+1)%steps.length]','m.speed191=steps[(steps.indexOf(m.speed191)+1)%steps.length];Sound.refresh132()')
# Match the two edits to the longer recorded read plus the listener's beat.
edit(1580,"  times.push(times[i]+cl(span+",'''  const read=m.vault189!=null&&cast204.dubs[m.actors[i%2].name];
  const duration=read&&Math.max(...lines.map(t=>read[t]?.[2]||0));
  const breath=lines.some(t=>/[?…]$/.test(t))?.686:.418;
  times.push(times[i]+cl((duration?duration*1.028+breath:span)+''')
edit(1580,'function renderFilm43(q){', '''function renderFilm43(q){
 const m=q.live.beacon;if(m.filming)return picture210(q);
 // In a paused shot even breathing, blinks and extras must stand still.
 const time=realTime,world=worldTime;
 try{realTime=worldTime=m.spot208?.elapsed??m.at*(m.seconds191||38);return picture210(q)}
 finally{realTime=time;worldTime=world}
}
function picture210(q){''')
edit(1580,'f.onScreen56={prop111:a.prop111,','''const spoken=i===c.i&&m.vault189!=null&&cast204.dubs[f.name]?.[c.line];
  const mouth=spoken?Sound.mouth210(m,c,spoken[2]):null;
  f.onScreen56={mouth,prop111:a.prop111,''')
edit(2554,'talk:pose?.songMouth??(talk?', 'talk:f.onScreen56?.mouth??pose?.songMouth??(talk?')
edit(719,'return {init,volume,play,tick,preview132,','return {init,volume,play,tick,preview132,mouth210,')
