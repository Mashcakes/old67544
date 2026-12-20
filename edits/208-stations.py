# The station owns the slot, including the paid breaks. The playhead that
# drives the actors and editor is the *content* position within that slot.
edit(1580,'function airTake100(index,ch){',part('stations208.js')+'\nfunction airTake100(index,ch){')
edit(1580,"return {...f,device:'tv',premium:false,air100:","return station208({...f,device:'tv',premium:false,air100:")
edit(1580,'alternate:news?false:ending56(f,false),...(news?{}:score99(f))}', 'alternate:news?false:ending56(f,false),...(news?{}:score99(f))})')
edit(1580,'(1-m.start)*(m.beats69||6)*(m.news100?7.1:m.lines?5.3:m.series?5.6:6.2)', '(1-m.start)*m.air100.seconds208')
edit(1580,'m.at=m.start+(1-m.start)*t;m.paid100=t;', 'position208(m,m.start+(1-m.start)*t);m.paid100=t;')
edit(1580,'const elapsed=q.duration*(m.at-start)/(1-start)', 'const elapsed=q.duration*((m.air100?.at??m.at)-start)/(1-start)')
edit(1889,'q.elapsed=q.live?.beacon?.clock192?spokenStep194(q,dt)', 'q.elapsed=q.live?.beacon?.clock192&&!q.live.beacon.air100?spokenStep194(q,dt)')
edit(3151,'(live128()||stream191())&&rate?1:rate', '(live128()||stream191()||isBroadcast43()?.air100)&&rate?1:rate')
edit(1580,'function renderFilm43(q){',part('commercial208.js')+'''\nfunction renderFilm43(q){
 if(q.live.beacon.spot208)return commercial208(q.live.beacon);''')
edit(1580,'for(const f of fs)furniture3({...f},l);', '''for(const f of fs){
  if(m.spot208){const a=furnPos(f);if(abs(a.x)<1.73&&a.z>-.8&&a.z<2.88)continue}
  furniture3({...f},l)
 }''')
edit(1580,'humanoid(extra136(5+i),x,e.z+side*1.97', 'humanoid(extra136(mod((m.spot208?.rank??m.seed)+5+i,38)),x,e.z+side*1.97')
edit(1580,'(side>0?0:PI)-.29+swing', '(side>0?0:PI)+(m.spot208?.rank%2?.297:-.29)+swing')
# The recorded read, captions and commercial director share the same spot.
edit(677,'  const c=cue43(m),speaker=', '''  if(m.spot208){
   const take=m.spot208.take;
   return {...say(m,ch,take[1],{name:take[0]},'cheerful',.87,'ad'+m.spot208.at),record204:take,offset208:m.spot208.elapsed}
  }
  const c=cue43(m),speaker=''')
edit(680,' const pace=cl((v.scope?.speed191||1)*(t.low?.975:1),.73,1.51),duration=clip.duration/pace;', ''' const offset=v.offset208||0;
 if(offset>=clip.duration-.06)return next133(v);
 const pace=cl((v.scope?.speed191||1)*(t.low?.975:1),.73,1.51),duration=(clip.duration-offset)/pace;''')
edit(680,'source.disconnect();level.disconnect();next133(v)};source.start(start);', 'source.disconnect();level.disconnect();next133(v)};source.start(start,offset);')
edit(719,'v?.beacon?.score99&&(!v.beacon.clock192||viewer189().score189)', 'v?.beacon?.score99&&!v.beacon.spot208&&(v.beacon.air100||!v.beacon.clock192||viewer189().score189)')
edit(714,'let cueBed194=null;',part('idents208.js')+'\nlet cueBed194=null;')
edit(714,''' const m=active&&rate&&!opt.muted&&opt.volume&&stream191();
 const audible=m&&!m.score99&&viewer189().score189;''',''' const m=active&&rate&&!opt.muted&&opt.volume&&isBroadcast43();
 ident208(m?.spot208,t);
 const audible=m&&!m.filming&&!m.news100&&!m.spot208&&!m.score99&&(m.air100||viewer189().score189);''')
edit(1580,'const a=m.air100,c=cue43(m),cc=web43().subtitles', 'const a=m.air100,b=m.spot208,c=b?{beat:"ad"+b.at,line:b.take[1]}:cue43(m),cc=web43().subtitles')
edit(1580,'const heading=m.news100?c.slug:m.title,hash=', 'const heading=b?"Back to "+m.title:m.news100?c.slug:m.title,hash=')
edit(1580,"el.className='watch56 air100'+(m.news100?' desk100':'')", "el.className='watch56 air100'+(b?' advert208':m.news100?' desk100':'')")
edit(1580,'const caption=cc?`<div class="subtitle43"><b>${esc(m.actors[c.i].name.split(\' \')[0])}</b> ${esc(c.line)}</div>`:\'\';\n  const strip=m.news100?', '''const caption=cc?`<div class="subtitle43">${b?'':`<b>${esc(m.actors[c.i].name.split(' ')[0])}</b> `}${esc(c.line)}</div>`:'';
  const strip=b?title208(b):m.news100?''')
edit(1580,'<small>LIVE</small><span>${esc(heading)}','<small>${b?\'Ad\':\'Live\'}</small><span>${esc(heading)}')
edit(1580,'<div class="storybar43">${strip}<div class="line56"', '''${b?strip:''}<div class="storybar43">${b?'':strip}<div class="line56"''')
edit(1580,'<div class="timeline43"><i></i></div><div>${button(\'f\',\'CH −\')}', '''<div class="timeline43"><i></i>${ticks208(a)}</div><div>${button('f','CH −')}''')
edit(1580,"el.querySelector('time').textContent=usClock44(mix(a.from,a.to,m.at));el.querySelector('.timeline43 i').style.width=m.at*100+'%';el.querySelector('.airNext100').hidden=m.at<.82", """el.querySelector('time').textContent=usClock44(mix(a.from,a.to,a.at));el.querySelector('.timeline43 i').style.width=a.at*100+'%';el.querySelector('.airNext100').hidden=a.at<.82||!!b;
 if(b)el.querySelector('.storyhead43 small').textContent='Ad · '+Math.ceil(b.length-b.elapsed)+'s';
 el.classList.toggle('cinema208',!!rate&&realTime>m.remote208&&!el.matches(':has(:focus-visible)'))""")
edit(1580,'function remote100(m,k){', 'function remote100(m,k){\n m.remote208=realTime+4;')
edit(1551,'Choose Watch TV to join the current broadcast.', 'Choose Watch TV to join the current broadcast. Local ads run between scenes, marked in gold on the timeline. Switching channels rejoins the station in progress. Tap the picture for the remote. Beacon on demand has no ads.')
edit(286,'</style>',part('air208.css')+'\n</style>')
