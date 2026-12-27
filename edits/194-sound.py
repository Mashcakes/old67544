# The studio master in Second Set still comes from the existing music bus.
# Other titles have sparse, scene-synchronized instrumental cues. No music
# at the title screen and no web service or persisted audio in save slots.
before(714,part('scoring194.js'))
edit(716,'speechTick133(active);motor80(c,T,active);', '''speechTick133(active);music194(active,T);motor80(c,T,active);''')
edit(719,'||v?.beacon?.score99||v?.fm80', '||v?.beacon?.score99&&(!v.beacon.clock192||viewer189().score189)&&v.beacon.score99||v?.fm80')
edit(719,'const available=!live128()&&!state.pause', 'const available=!live128()&&(!stream191()||rate)&&!state.pause')
edit(719,'return {init,volume,play,tick,preview132,', 'return {init,volume,play,tick,preview132,speaking194:(m,i)=>utter133?.scope===m&&utter133.slot===i,')
edit(680,'const t=tuning133(v),os=window.speechSynthesis;', '''const t=tuning133(v),os=window.speechSynthesis;
 if(v.scope?.clock192){
  const pace=v.scope.speed191;t.rate=cl(t.rate*Math.pow(pace,.75),.71,1.43);t.pause/=Math.sqrt(pace)
 }''')
# A finite hold for a slower local voice, not an unbounded wait on TTS.
edit(1889,'const prev=q.elapsed;q.elapsed=Math.min(q.total,q.elapsed+dt*(q.live?.beacon?.speed191||1));', '''const prev=q.elapsed;
 q.elapsed=q.live?.beacon?.clock192?spokenStep194(q,dt):Math.min(q.total,prev+dt);''')
edit(1580,'function steer191(m,at){','''function spokenStep194(q,dt){
 const m=q.live.beacon,t=Math.min(q.total,q.elapsed+dt*m.speed191);
 if(!dt||m.finish191||!q.elapsed||!rate)return t;
 const i=Math.floor(beat192(m)),limit=q.total*(m.clock192[i+1]-m.start)/(1-m.start);
 if(t<limit||!Sound.speaking194(m,i))return t;
 if(m.holdBeat194!==i){m.holdBeat194=i;m.hold194=0}
 m.hold194+=dt;
 return m.hold194<2.6?Math.max(q.elapsed,limit-.0001):t
}
function steer191(m,at){''')
edit(1580,'m.burn=0;m.lastFrame=undefined;', 'm.burn=0;m.holdBeat194=null;m.lastFrame=undefined;')
edit(1580,"const details=[['Starring',names.join(' & ')],['Genre',f.d[1]],['Production',studio],['Location',f.place]];", "const details=[['Starring',names.join(' & ')],['Genre',f.d[1]],['Production',studio],['Location',f.place]];\n if(f.lines||f.id!==4)details.push(['Original score',Sound.track194(f)]);")
edit(719,'return {init,volume,play,tick,preview132,', 'return {init,volume,play,tick,preview132,track194:f=>cues194[picture189(f)][0],')
