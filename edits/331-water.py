# Supply belongs to the household, not the actor. City minutes, heating and
# the water bill survive interruption; a pose or a pending reward never does.
before(1889,part('flow331.js'))
edit(947,'return {stalls216:', 'return {hot331:num(x?.hot331,112,0,112),vent331:num(x?.vent331,0,0,1e8),stalls216:')
edit(947,"['shower','shower2','washer','garden','plant','sink']", "['shower','shower2','washer','garden','plant','sink','toilet']")
edit(947,'if(q.live?.pc269)return;', 'if(q.live?.pc269||q.flow331)return;')
edit(947,' if(lost<dt){\n  let draw=', ' if(lost<dt){\n  heat331(g,dt,lost);\n  let draw=')
edit(947,"${bar('Grid demand · '+area,demand)}", "${timeFact('Hot water',supply331())}${timeFact('Bath fan',fanState331())}${bar('Grid demand · '+area,demand)}")
edit(1889,'q.station=f;q.where=a.lot;q.elapsed=0;q.path=null;q.created=now();', '''q.station=f;q.where=a.lot;q.elapsed=0;q.path=null;q.created=now();
 if(plumbing331(f))prime331(q,a,f);''')
edit(1889,"const state=startAtStation(p,q,dt);", """if(q.flow331){const stop=problem331(q);if(stop)return abort(stop)}
 const state=startAtStation(p,q,dt);""")
edit(1889,' if(q.resume159){q.elapsed=', ''' if(q.flow331){
  const reason=meter331(q,p);if(p.q[0]!==q||G.over)return true;
  if(reason)return abort(reason)
 }
 if(q.resume159){q.elapsed=''')
edit(1889,' const level=startAtStation(a,q,dt);', ''' if(q.flow331&&problem331(q)){residentSteps.delete(a);continue}
  const level=startAtStation(a,q,dt);
  if(level>0&&q.flow331&&meter331(q,a)){residentSteps.delete(a);continue}''')
edit(1889,'q.done=()=>{advance(q.duration);changeNeed({hygiene:15});', 'q.done=()=>{if(!q.flow331?.clock)advance(q.duration);changeNeed({hygiene:15});')
edit(1899,':d[5];', ":option==='use'&&bath123(f.k)?cycle331(f,extra).hours:d[5];")
edit(1901,'let q={index,k:f.k,option,label,extra,duration,', '''if(option==='use'&&bath123(f.k))label=cycle331(f,extra).name;
let q={index,k:f.k,option,label,extra,duration,''')
edit(1901,"if(q.k==='sofa'&&option==='use')", "if(q.flow331?.cycle)q.total=q.flow331.cycle.seconds;\n if(q.k==='sofa'&&option==='use')")
edit(1915,'Object.entries(d[6])', 'Object.entries(outcome331(q,d[6]))')
edit(1926,'if(!q.rested)advance(q.duration,sleep?p:null);', 'if(!q.rested&&!q.flow331?.clock)advance(q.duration,sleep?p:null);')
edit(1926,'p.bio.exposure-28,0)', 'p.bio.exposure-(q.flow331?.cycle?.mode==="quick"?11:28),0)')
edit(1937,"if(k==='aquarium'||k==='shower2')", "if(q.flow331?.cycle)finish331(q);else if(k==='aquarium'||k==='shower2')")
edit(1889,"return u<.119?'Change & set clothes aside':u<.79?q.kind==='shower2'?'Soak':u<.434?'Wash hair':u<.65?'Lather up':'Rinse':u<.906?'Dry off':'Get dressed'", "return phase331(q,u)")
section(1889," if(bath123(q.kind)){\n  if(crossed(.114)",' else if(q.wash123&&(crossed', ''' if(bath123(q.kind)&&(crossed(.114)||crossed(.91)))Sound.play('cloth123');
 if(q.kind==='toilet'&&crossed(.751))Sound.play('flush123');
 else if(q.flow331?.windows.some(([a,b])=>crossed(a)||crossed(b)))Sound.play('tap123');''')
edit(1889,"if(q.kind==='sink'&&q.option==='wash')return v<.28?'Soap up':v<.76?'Wash hands':'Rinse & dry';", "if(q.kind==='sink')return v<.24?'Wet hands':v<.56?'Scrub with soap':v<.817?'Rinse hands':'Dry hands';")
edit(1889,"kind=open<.5?'adjust123':u>.791?'dry':u>.434&&u<.65?'wash123':'shower'", "kind=open<.5?'adjust123':u>.791?'dry':q.flow331?.cycle?.mode==='quick'||u>.434&&u<.65?'wash123':'shower'")
edit(1889,"case 'sink':tilt=(.206+.021*beat)*sit;break;", "case 'sink':tilt=(.206+.021*beat)*sit;if(u>.82)kind='wipe';break;")
edit(1579," },f)\n}\nfunction sipBottle", " },f);\n const q=p.q.at(-1);if(q?.kind==='refill'&&q.flow331)q.flow331.volume=(3-bottleStages.indexOf(k))*.25\n}\nfunction sipBottle")
edit(1551,'Bathroom visits include washing up.', 'Choose a quick rinse, a longer wash or a soak. Cool water preserves the hot supply. Warm water recovers while the power is on. Flow records the water as it runs, even if you stop early. Bathroom visits include washing up when a working basin is available.')
