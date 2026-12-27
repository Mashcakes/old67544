# Short cue textures share a seeded noise buffer, not a looping recording.
# Enter the same audio graph as the device mixer and respect the master.
edit(674,'{volume:.48,','{volume:.48,steps221:.76,city221:.7,ui221:.65,')
after(676,"for(const k of ['steps221','city221','ui221'])opt[k]=num(opt[k],defaults[k],0,1);")
edit(1536,"['muted','Mute all sound']", "['muted','Mute all sound']],['Sound mix',['steps221','Movement & clothing','Footsteps, fabrics and mobility aids.',0,1,.01,'%'],['city221','City & rooms','Traffic, people, weather and appliances.',0,1,.01,'%'],['ui221','Interface','Menus, device taps and confirmations.',0,1,.01,'%']")
edit(1536,"['volume','muted','voices132','voiceLevel132']", "['volume','muted','voices132','voiceLevel132','steps221','city221','ui221']")
edit(1536,"['voiceLevel132',0,1]", "['voiceLevel132',0,1],['steps221',0,1],['city221',0,1],['ui221',0,1]")
edit(677,'Off by default. Change only what you hear. Captions, lyrics, exported tracks and performance scores stay the same.', 'Music &amp; Roomtone also controls sung vocals in films and TV. Dialogue has its own switches. Captions and exported songs are unaffected.')
# Advance footsteps by actual travel, including auto-walking to an object.
edit(1411,'function footfall52(distance){\n if(distance<.001)return;', '''let lastStep221=-5;
function footfall52(distance){
 if(distance<.001)return;
 if(!p.ride&&!p.down&&jump<=0){
  if(worldTime-lastStep221>.28||worldTime<lastStep221)stepTimer=.21;
  lastStep221=worldTime;stepTimer-=Math.min(distance,.68);
  if(stepTimer<=0){
   stepTimer=(quiet52?.94:runAnim>.85?1.64:1.23)*(p.lot?.81:1)/strideTempo(p.f);
   if(!swimming())Sound.play(quiet52?'soft52':'step')
  }
 }''')
edit(2978,"stepTimer-=dt;if(stepTimer<0&&jump<=0&&!swimming()){stepTimer=(sprint?.24:quiet52?.54:.36)/strideTempo(p.f);if(moved>.1)Sound.play(quiet52?'soft52':'step')}", '')
edit(2423,'moveActor(p,sin(p.a)*step,-cos(p.a)*step);walkPhase+=dt', 'const prev=coords(p);moveActor(p,sin(p.a)*step,-cos(p.a)*step);footfall52(dist(p,prev));walkPhase+=dt')
before(700,part('foley221.js'))
section(700," else if(k==='cloth123')", " else if(k==='wash119')",'')
edit(700,"const live=!!((active&&p&&G||tour)&&!opt.muted&&!document.hidden);", "const live=!!((active&&rate&&p&&G&&!isBroadcast43()&&!liveMatch()||tour)&&!opt.muted&&!document.hidden);")
edit(700,'track.g.setTargetAtTime(g,T,.24)', 'track.g.setTargetAtTime(g*opt.city221,T,live?.22:.042)')
edit(700,'if(depth>.66&&T>a.bubble)', 'if(depth>.66&&opt.city221&&T>a.bubble)')
edit(700,'noise(.53,.051,','noise(.53,.051*opt.city221,')
edit(701,"if(k==='switch217'){noise(.037,.147,2090);note(1480,312,.033,'triangle',.042,.023);return}", "if(cue221(k))return;")
line(710,'');line(711,'')
edit(716,'environment119(active,T);', 'environment119(active,T);scene221(active,T);')
edit(719,'reset(){stopSpeech132();freeze211();', 'reset(){reset221();stopSpeech132();freeze211();')
edit(1463,"Sound.init();Sound.play('click');f(e)", "Sound.init();if(!b.closest('.strip217')&&!b.matches('[data-quiet221]'))Sound.play(b.closest('.app214,.beacon190,.handset,.native151,.prefs170')?'tap221':b.getAttribute('role')==='switch'||b.hasAttribute('aria-pressed')?'select221':'click');f(e)")
edit(1879,'doorway157();p.lot=id;syncPerspective();',"doorway157();Sound.play('enter221');p.lot=id;syncPerspective();")
edit(1887,"doorway157();let l=", "doorway157();Sound.play('enter221');let l=")
edit(1654,"Sound.play('cloth123');if(!home&&!bays212().length)","Sound.play('garage221');if(!home&&!bays212().length)")
edit(1741,"msg('Laundry',name+' · '+(v.mode", "if(v.place===p.lot&&!ui.length&&!isBroadcast43())Sound.play('finish221');\n msg('Laundry',name+' · '+(v.mode")
edit(1998,"spend(price218(f),objectName(f))", "spend(price218(f),objectName(f));Sound.play('place221')")
