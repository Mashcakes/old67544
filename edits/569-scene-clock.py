# A location change is a break between complete exchanges, not an arbitrary
# subtitle or percentage of the runtime. Keep the original episode IDs,
# the saved normalized position and the time charged by the city.
before(1580,part('timing569.js'))
edit(1580,'m.cut189=[swap?3:2+extra[0].length,m.at69]','m.cut189=[swap?4:2+extra[0].length,m.at69]')
section(1580,' // Lines have different speaking lengths.', 'function beat192(m){', ''' timeCut569(m)
}''')
# Spot time belongs to the broadcaster, not to the negative. Only resume
# the dialogue after the whole break, with a fresh establishing beat.
section(1580,'  const options=clock.map((x,k)=>','  const spot=deck[mod(','''  const boundaries=news?[4]:m.cut189;
  const boundary=boundaries.length===breaks.length?boundaries[j]:boundaries.reduce((a,b)=>abs(clock[b]-v)<abs(clock[a]-v)?b:a);''')
edit(1580,'const n=m.beats69,stops=new Set();','const n=m.beats69;')
edit(1580,'m.key,c.beat,m.angle,cc,boundTo(\'f\')',"m.key,c.beat,m.angle,cc,!!b||turn569(m,c.beat),boundTo('f')")
edit(1580,'const caption=cc?`<div class="subtitle43">${b?', 'const caption=cc&&(b||turn569(m,c.beat))?`<div class="subtitle43">${b?')
edit(1580,"const line=el.querySelector('.sub191');if(!line)return;", "const line=el.querySelector('.sub191');if(!line)return;line.hidden=!w.subtitles||!turn569(m,c.beat);")
edit(1580,"if(line.querySelector('em').textContent!==c.line)", "if(line.querySelector('em').textContent!==c.line||line.querySelector('b').textContent!==actor)")
# Never cancel the end of a line to meet an edit mark. Explicit skip,
# user seek and changing the channel are still immediate.
section(1580,'function spokenStep194(q,dt){','function steer191(m,at){',part('advance569.js'))
edit(1889,'q.elapsed=q.live?.beacon?.clock192&&!q.live.beacon.air100?', 'q.elapsed=q.live?.beacon?.clock192||q.live?.beacon?.air100?')
edit(677,'const c=cue43(m),speaker=m.actors[c.i],cue=say(m,ch,c.line,', 'const c=cue43(m);if(!turn569(m,c.beat))return null;\n  const speaker=m.actors[c.i],cue=say(m,ch,c.line,')
edit(680,'m.at-(m.clock192?.[v.slot]??v.slot/(m.beats69||1))','m.at-(m.in569?.[v.slot]??m.clock192?.[v.slot]??v.slot/(m.beats69||1))')
edit(680,'clock=(m.at-m.clock192[c.beat])*m.seconds191;', 'clock=(m.at-(m.in569?.[c.beat]??m.clock192[c.beat]))*m.seconds191;')
edit(1580,'power=a.voice*(c.bold?1:.74),z=a.z;', 'power=turn569(m,c.beat)?a.voice*(c.bold?1:.74):0,z=a.z;')
edit(1580,'const mouth=i!==c.i?0:m.news100?', 'const mouth=i!==c.i||!turn569(m,c.beat)?0:m.news100?')
# A scene can start outside its building. The actor waits until we're in.
edit(1580,'s.act===0&&s.first&&s.u<.327', 's.act===0&&s.first&&m.in569&&m.at<m.in569[0]*.88&&!m.art209')
edit(1580,'const reverse=shot==null&&!s.first&&!s.final&&idx===4&&s.u>.735&&s.u<1&&!m.angle;', 'const reverse=shot==null&&!s.first&&!s.final&&idx===4&&m.out569&&m.at>m.out569[c.beat]&&!Sound.speaking194(m,c.beat)&&!m.angle;')
