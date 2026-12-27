# Change the running controller, not just the setup screen. The route,
# intersection history, actual velocity and fatigue already incurred survive.
edit(2423,'function startRoadTrip(o){',part('commit215.js')+'\nfunction startRoadTrip(o){')
edit(2423,"kind:!G.pin&&lot&&mode==='focus'?'park':'gps',limit:roadTrip()", "kind:roadTrip()?.kind||(!G.pin&&lot&&mode==='focus'?'park':'gps'),limit:roadTrip()")
edit(2423,"let body=live?'':cap?tabs({focus:", "let body=cap&&(!live||live.kind==='gps')?tabs({focus:")
edit(2423,'trip={...g,limit:o.limit}', 'trip={...g,mode:o.mode,limit:o.limit}')
edit(2423,"btn('Resume',()=>{g.limit=d.limit=o.limit;closeAll()},'primary grow')", "btn('Resume',()=>commit215(g,o),'primary grow',!!why)")
edit(2423,'g.limit=driving.limit=g.limit>56?inc>0?108:g.limit===108?72:56:cl(Math.round((g.limit+inc*step)/step)*step,8,56);hudTimer=0;', 'const limit=g.limit>56?inc>0?108:g.limit===108?72:56:cl(Math.round((g.limit+inc*step)/step)*step,8,56);commit215(g,{mode:g.mode,limit},false);')
edit(2423,'const base=Math.round((m.free+m.skill*skill)*handling*setup*condition*ability*assist/demands);\n return {m,base,style,', '''// A city block takes seconds of simulation, but several minutes on
 // the game clock. Use that clock for the display and a combination of
 // distance and active driving time for actual attention consumption.
 const tier=speeds60.indexOf(m),speed=Math.min(g.limit/3.6,[5.35,8.1,9.81,11.58,14.8][tier]);
 const factor=handling*setup*condition*ability*assist/demands;
 const hours=[3.95,3.22,2.53,1.59,.84][tier]*(1+skill*.067)*factor;
 const clock=opt.timeScale/120;
 const base=Math.max(32,1/(.67*clock/(speed*hours)+.33/((m.free+m.skill*skill)*factor)));
 return {m,base,style,hours,clock,speed,''')
edit(2423,"function chargeAttention(g,delta){\n if(g.mode!=='focus'||g.kind!=='gps'||delta<=0)return;", "function chargeAttention(g,delta,dt=0){\n if(g.mode!=='focus'||g.kind!=='gps'||delta<=0&&!dt)return;")
edit(2423,'const miles=delta*routine,charged=Math.max(0,miles-(1-before)*load.base);','''const seconds=dt||delta/load.speed;
 const moving=cl(delta/(seconds*load.speed),0,1);
 const timeShare=.67*load.clock/load.hours;
 const miles=Math.max(0,(delta*(1/load.base-timeShare/load.speed)+seconds*timeShare*(.22+.78*moving))*load.base*routine);
 const charged=Math.max(0,miles-(1-before)*load.base);
 g.focus215=(g.focus215||0)+delta;if(g.limit>56)g.fast215=true;''')
edit(2423,'if(service)c.km+=step*.001;else chargeAttention(g,step)\n }','if(service)c.km+=step*.001\n }\n if(active90)chargeAttention(g,step,dt);')
edit(2423,"g.at<315||g.limit>56||(g.brakes90", "!(g.focus215>=315)||g.fast215||g.limit>56||(g.brakes90")
edit(2423,'Math.min(.099,g.at*.000056)','Math.min(.099,g.focus215*.000056)')
edit(2423,"usDistance44(left)+' to fatigue'", "'~'+spanLabel(left*v.clock/v.speed)+' to fatigue'")
edit(2423,'Driving ${experience90().toFixed(1)} · ${v.style}', '${usDistance44(left)} est. · Driving ${experience90().toFixed(1)} · ${v.style}')
edit(1551,'Switching modes costs only the new distance.', 'Changing pace or switching assistance applies on Resume without restarting your route. Attention tracks both moving time and distance. Stops are less tiring than driving.')
# Manual input is not a queue deletion command. Idle sitting is a posture.
edit(2965,'walkTarget=null;if(p.q.length)p.q=[]', '''walkTarget=null;
 if(p.q[0]?.idle198&&p.q[0].elapsed>.75&&move>.38)stand198();
 if(p.q.length){fw=lr=move=0;stride113=null}''')
edit(2423,'if(!liveQuestion()&&!p.q[0]?.live?.judge203&&Math.hypot(fw,lr)>.14){\n  p.q=[];p.a=', 'if(!p.q.length&&Math.hypot(fw,lr)>.2){\n  p.a=')
edit(1548,'Tap × to cancel, or move to clear the queue.', 'Tap the × on one action to cancel it. Walking input no longer clears your queue.')
# A menu range need not be inside a numeric label (Soundwave, brightness).
edit(1467,"if(el.type==='range')el.closest('label').querySelector('b').textContent=+Number(el.value).toFixed(2);", "if(el.type==='range'){const b=el.closest('label')?.querySelector('b');if(b)b.textContent=+Number(el.value).toFixed(2)}")
edit(677,'function songChannel132(){','''const bars215=d=>d.studio98?.seq.length||orders81[d.form81??0]?.length||4;
function songChannel132(){''')
edit(677,"return v?.gig49?'stage':v?.beacon?.score99?v.beacon.air100?'live':v.beacon.series?'series':'film':'music'", "if(v?.beacon?.score99&&!opt.voices132.music)return 'music';\n return v?.gig49?'stage':v?.beacon?.score99?v.beacon.air100?'live':v.beacon.series?'series':'film':'music'")
edit(719,'n=d.studio98?.seq.length*16||64','n=bars215(d)*16')
edit(719,'n=song.studio98?.seq.length*16||64','n=bars215(song)*16')
edit(1580,'(d.studio98?.seq.length||4)*240/d.bpm','bars215(d)*240/d.bpm')
edit(1580,'(t.studio98?.seq.length||4)*240/t.bpm','bars215(t)*240/t.bpm')
edit(719,'||media&&!show||background)&&!opt.muted&&opt.volume&&bus.volume;', '||media&&!show||background);')
edit(719,"mixOutput80(available?state.out:'');", "const audible215=available&&!opt.muted&&opt.volume&&bus.volume;\nmixOutput80(audible215?state.out:'');")
edit(719,"if(state.out==='phone'&&active&&bus.volume>=48)","if(audible215&&state.out==='phone'&&active&&bus.volume>=48)")
edit(719,'if(listened211<2.4&&','if(audible215&&listened211<2.4&&')
edit(719,'if(!show&&station===9)bus.step211=mod(beat,d.studio98.seq.length*16);','')
edit(719,"if(view==='wavePlayer'&&!show&&station===9)stamp211(d);return", "persist215(d,view,show,bus);return")
edit(719,'\nrefreshWave49(info,liveStep,livePart)\n}', '''
refreshWave49(info,liveStep,livePart);persist215(d,view,show,bus)
}
function persist215(d,view,show,bus){
 if(show||station!==9)return;
 bus.step211=mod(Math.round(position211()*bars215(d)*16),bars215(d)*16);
 if(view==='wavePlayer')stamp211(d)
}''')
edit(719,'if(pause&&!stage80){freeze211();silence81(false);',"if(pause&&!stage80){freeze211();if(station===9)persist215(currentSong().song,current()?.id,false,b);silence81(false);")
# Audience remotes control playback only. V and line selection still work
# at the actual shoot; keep pre-existing in-progress cuts readable on resume.
edit(1580,"if(k==='v'||k==='c'){m.angle=!m.angle;m.zoom=undefined}", '')
edit(1580,"if(k==='r'&&m.at<cutAt69(m)){m.alternate=!m.alternate;w.endings[m.key]=m.alternate;saveTimer=38}", '')
edit(1580,"if(k==='e')web43().subtitles=!web43().subtitles;\n if(k==='v'||k==='c')m.angle=!m.angle;", "if(k==='e')web43().subtitles=!web43().subtitles;")
edit(1580,'v.beacon.angle=m.angle;', 'v.beacon.angle=false;')
edit(1580,"${tool('v','camera',m.angle?'Director view':'Close-up',m.angle?'Director':'Close-up')}${choose?tool('r','','Change ending','Ending '+(m.alternate?'B':'A')):''}", '')
edit(1580,'Choose your ending before the final act. Watching advances the clock in Palmera.', 'Watching advances the clock in Palmera.')
edit(1580,"const controls=(record?'':button('e',cc?'CC on':'CC off'))+button('v',m.angle?'Wide':'Close-up')+(!record&&canChoose?button('r','Ending '+(m.alternate?'B':'A')):'')+button(' ',record?'Simulate':'Finish')+button('x','Leave');", "const controls=button('v',m.angle?'Wide':'Close-up')+button(' ','Simulate')+button('x','Leave');")
edit(1580,"if(k==='voice191')toggle132(voice,!opt.voices132[voice]);", "if(k==='voice191')toggle132(voice,!opt.voices132[voice]);\n if(k==='vocals215')toggle132('music',!opt.voices132.music);")
edit(1580,"${row('score191','Original score',w.score189)}", "${row('score191','Original score',w.score189)}${m.score99?row('vocals215','Music &amp; Roomtone vocals',opt.voices132.music):''}")
edit(1580,'w.auto189,w.score189,!!opt.voices132[voice],paused]', 'w.auto189,w.score189,!!opt.voices132.music,!!opt.voices132[voice],paused]')
