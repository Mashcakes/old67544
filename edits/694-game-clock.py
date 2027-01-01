# Leave fixed speeds, spectators, the fixture book and city hours intact.
# Auto is a presentation speed on a played match, never a jump in its clock.
before(2423,part('tempo694.js'))
edit(286,'</style>',part('tempo694.css')+'\n</style>')
unique690('tips:true,glass689:true,','tips:true,auto694:false,glass689:true,')
unique690("remote:source369==='Phone',fromStart,speed:1,seconds:","remote:source369==='Phone',fromStart,speed:1,auto694:playing&&!!opt.auto694,seconds:")
unique690('const times=game&&rate?game.speed:', 'const times=game&&rate?tempo694(game):')
unique690('const done=dt>=contact+(hit>0?.149+bases585(rec,hit):rec.label===\'Walk\'?.149+bases585(rec,1):out*clock566(rec).scale);', '''const playEnd=contact+(hit>0?.149+bases585(rec,hit):rec.label==='Walk'?.149+bases585(rec,1):out*clock566(rec).scale);
 const done=dt>=playEnd;s.end694=rec.from75+playEnd;''')
unique690("if(['1','2','3','4','t'].includes(k)){m.speed=k==='t'?m.speed===8?1:m.speed*2:[1,2,4,8][+k-1];hudTimer=0;matchHUD();return true}", """if(['1','2','3','4','t'].includes(k)||m.playing&&k==='5'){
  const next=k==='t'?m.auto694?1:m.speed===8?m.playing?0:1:m.speed*2:[1,2,4,8,0][+k-1];
  m.auto694=!next;m.speed=next||1;hudTimer=0;matchHUD();return true
 }""")
# The timing stroke starts on the chosen action, not at an arbitrary point
# in a looping global animation. A special-teams play is not a choice.
unique690("if(m.playing&&s&&s.u<window587(s)&&(k==='e'||k==='r'))", "if(m.playing&&s&&!s.play.kick&&s.u<window587(s)&&(k==='e'||k==='r'))")
unique690('if(!s.pitch&&was?.choice===pickNow){release621(m,s);return true}', 'if(!s.pitch&&was?.choice===pickNow){if(timed621(m,s))release621(m,s);return true}')
unique690("m.f.actions[s.index]={choice:k==='e'?0:1};m.f.box=null;m.slice=again641(m,s);m.slice.turn75=m.turn75;hudTimer=0;Sound.play('move')", "m.f.actions[s.index]=wind694(s,pickNow);m.f.box=null;m.slice=again641(m,s);m.slice.turn75=m.turn75;hudTimer=0;Sound.play('move');matchHUD()")
unique690('&&m.f.actions[s.index]?.choice!=null&&m.f.actions[s.index].time==null);', '&&m.f.actions[s.index]?.choice!=null&&m.f.actions[s.index].time==null&&worldTime-m.f.actions[s.index].start694<m.f.actions[s.index].span694);')
unique690('const marker621=()=>{const t=mod(worldTime*.62,2);return t>1?2-t:t};', '''const marker621=()=>{
 const m=liveMatch(),call=m?.f.actions[m.slice?.index];
 return call?.span694?cl((worldTime-call.start694)/call.span694,0,1):0
};''')
unique690('const green621=s=>cl(.052+.0062*p.skills.body-.03*s.index/Math.max(1,s.box.plays.length)-(p.need.energy<25?.014:0),.03,.115);', '''const green621=s=>cheats.timing694?.151:cl(.072+.0052*p.skills.body-.022*s.index/Math.max(1,s.box.plays.length)-(p.need.energy<25?.014:0)-.014*cl((50-(s.play.en622??p.bio.stamina))/50,0,1),.046,.115);''')
unique690('if(personal&&ringTarget&&s.u<window587(s))showTarget693', 'if(personal&&ringTarget&&!s.play.kick&&s.u<window587(s))showTarget693')
unique690('open=u<window587(s),late=s.done;', 'open=!v.kick&&u<window587(s),late=s.done;')
unique690('s.pitchNo,s.cue,m.speed,m.source369,','s.pitchNo,open&&m.playing?timed621(m,s):s.cue,m.speed,m.auto694,m.source369,')
unique690("tactics[decision]+' · Press again on green'", "tactics[decision]+(timed621(m,s)?' · Press again on green':' · Called')")
unique690("'Choose a play · move to the marker'", "'Choose a play · Reach the ring'")
unique690('`<div class="match-bar"><small>${specialist}${f.names[v.offense??v.side]} · ${progress}</small><b>${line}</b><div class="match-progress"><i></i></div>${live622(m,s)}${meter621(m,s)}${m.playing?`<div class="play-options">', '''`<div class="match-bar${m.playing?' play694':''}"><small><span>${specialist}${esc(f.names[v.offense??v.side])} · ${esc(progress)}</span>${m.playing?'<em id="beat694"></em>':''}</small><b>${esc(line)}</b><div class="track694"><div class="match-progress"><i></i></div>${meter621(m,s)}</div>${live622(m,s)}${m.playing&&open?`<div class="play-options">''')
unique690("${button('t',m.speed+'×')}${button('v',m.track?'Wide':'Track ball')}", "${button('t',m.auto694?'Auto':m.speed+'×')}${button('v',m.track?'Wide':'Track ball')}")
unique690("  if(!open)for(const b of el.querySelectorAll('.play-options button'))b.disabled=true", """  if(m.playing){
   const pace=el.querySelector('.box-control [data-key=t]');
   pace.title='Match pace · '+(m.auto694?'Auto':m.speed+'×')+' · Select to change';pace.classList.toggle('auto694',m.auto694);
   for(const b of el.querySelectorAll('.play-options button')){
    const picked=b.classList.contains('chosen');b.disabled=f.actions[s.index]?.time!=null||picked&&!timed621(m,s);b.setAttribute('aria-pressed',String(picked))
   }
  }""")
unique690("el.querySelector('.match-progress i').style.width=(100*(m.playing&&open?u/window587(s):s.pitch?s.pitchProgress:u))+'%'", """el.querySelector('.match-progress i').style.width=(100*(m.playing&&open?u/window587(s):s.pitch?s.pitchProgress:u))+'%';
 if(m.playing){paint694(m,s,open);sweep621()}""")
unique690("${touchMode()?'Drag the stick to move. Tap a play to call it.':keyHint('w')+' '+keyHint('a')+' '+keyHint('s')+' '+keyHint('d')+' to move · '+keyHint('e')+' / '+keyHint('r')+' to call a play.'} Full game · ${Math.round(seconds63(f)/60)} min at 1×. Change speed or camera, or simulate the rest.</div>", "${intro694(id)} Full game · ${Math.round(seconds63(f)/60)} min at 1×.</div>${option694()}")
# Use the existing cheat switch list and real venue / game requirements.
edit(1475,"['fit371','Keep immunity & nutrition full']", "['fit371','Keep immunity & nutrition full'],['timing694','Wider timing window']")
edit(1475,"'Varsity, scouting & form','gameday ", "'Match pace, scouting & form','auto tempo wider timing window cut sprint team pick up game day gameplay release meter gameday ")
edit(1475,'function sports371(o,{quick}){','function sports371(o,{quick,session}){')
edit(1475,"[id,leagueDefs[id].name])),k)+group371('Scouting report'", "[id,leagueDefs[id].name])),k)+desk694(k,quick,session)+group371('Scouting report'")
