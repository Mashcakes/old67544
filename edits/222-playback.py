# The viewer owns a bookmark, not the negative. A saved preference from a
# pre-215 session is valid only if this title has no recorded performance.
edit(1580," if(resume&&typeof viewer189().endings[f.key]==='boolean')return viewer189().endings[f.key];\n return !!(production54(f.key)?.picks?.[2]??(f.seed%2))", """ const picks=production54(f.key)?.picks;
 if(picks)return !!picks[2];
 const legacy=resume?viewer189().endings[f.key]:null;
 return typeof legacy==='boolean'?legacy:!!(f.seed%2)""")
edit(1580,'picks:production54(f.key)?.picks,alternate:ending56(f,start)', 'picks:readPicks56(production54(f.key)?.picks),alternate:ending56(f,start)')
edit(1580,'picks:news?null:production54(f.key)?.picks,alternate:', 'picks:news?null:readPicks56(production54(f.key)?.picks),alternate:')
edit(1580,'if(!m.start)delete w.endings[m.key]', 'if(!m.start||m.picks)delete w.endings[m.key]')
edit(1580,"+(t.picks&&t.key===key?' · Ending '+(t.picks[2]?'B':'A'):'')",'')
edit(1580,',choose=m.at<cutAt69(m);',';')
edit(1580,"['vod',m.key,m.angle,m.alternate,choose,m.speed191", "['vod',m.key,m.speed191")
# Cast speech and the sung stem of the score are separate. In particular,
# choosing subtitles instead of dialogue must not mute a licensed song.
section(677,'function songChannel132(){','function toggle132(',"function songChannel132(){return p?.q?.[0]?.live?.gig49?'stage':'music'}")
edit(1580,"${toggle190('Movie voices'", "${toggle190('Music & Roomtone vocals','music',opt.voices132.music,on=>toggle132('music',on),'Singing on recordings, including film and TV soundtracks.')}${toggle190('Movie voices'")
edit(1580,"${button190('Casting calls','camera',()=>show('roles43',{device:where190(o)}))}",'')
edit(1580," const shoot=!f.lines?button190('Casting calls','camera',()=>show('roles43',{device:where190(o)}),'more190'):'';",'')
edit(1580,'${credit}${how}${shoot}', '${credit}${how}')
edit(1551,'Work → Acting and Beacon TV → Casting calls show the same roles.', 'Open Work → Acting or visit Founders Film Set on foot to see the call board.')
edit(1551,'The audience can try another ending without changing your recording.', 'The recorded ending carries across screens and into the next episode. Watching never changes a recording.')
edit(1580,"row('voice191','English voices'", "row('voice191','English dialogue'")
edit(1580,"${m.score99?row('vocals215','Music &amp; Roomtone vocals',opt.voices132.music):''}","${vocal103(m.score99)?row('vocals215','Music &amp; Roomtone vocals',opt.voices132.music):''}")
edit(1580,'Voice changes apply to all ${m.series?', 'Dialogue settings apply to all ${m.series?')
edit(1580,"'series':'movies'}.</small></div>`", "'series':'movies'}.${vocal103(m.score99)?w.score189?' The vocals switch also applies to music outside Beacon.':' Turn on Original score to hear the song.':''}</small></div>`")
edit(1580,"const choice=menu.querySelector('button[aria-current]')", "const choice=(m.menu191==='options'&&active&&menu.querySelector(`button[data-key=\"${active}\"]`))||menu.querySelector('button[aria-current]')")
edit(1580,"||el.querySelector('[data-key=\"episodes191\"]'))?.focus", "||el.querySelector('[data-key=\"episodes191\"]')||el.querySelector('[data-key=\"options191\"]'))?.focus")
# Keep the transport off the actors' faces, even while paused on a phone.
transport222='''<div class="middle191">${tool('arrowleft','prev','Previous line')}${tool('pause191',paused?'play':'pause',paused?'Play':'Pause')}${tool('arrowright','next','Next line')}</div>'''
edit(1580,transport222,'')
edit(1580,"m.speed191+'×')}<i></i>","m.speed191+'×')}<i></i>"+transport222+'<i></i>')
edit(286,'</style>',part('transport222.css')+'\n</style>')
# A movie starts at the first projected frame, not on the walk to the TV.
# The station clock includes the sponsor, the music timecode does not.
edit(719,'v?.beacon?.score99&&!v.beacon.spot208', 'v?.beacon?.score99&&q.elapsed&&!v.beacon.spot208')
edit(719,"||G.party?.theme==='music'&&p.lot===homeId()&&!dialogue&&broadcast49(4).song", "||!v?.beacon&&G.party?.theme==='music'&&p.lot===homeId()&&!dialogue&&broadcast49(4).song")
edit(719,'function freeze211(){',part('timecode222.js')+'\nfunction freeze211(){\n sync222=null;')
edit(719,"const d=info.song,duck81=announce81(info,show,T,bus)*(p.q[0]?.live?.beacon?.score99?.55:1);", """const d=info.song,film=show&&p.q[0]?.live?.beacon;
const score=film&&film.score99===show&&!film.spot208?film:null,tempo=score?.speed191||1;
const duck81=announce81(info,show,T,bus)*(score?(utter133?.scope===score ? .415 : .64):1);""")
edit(719,'if(next<T-.18)next=T;', 'if(score)timecode222(score,d,T,tempo);else if(next<T-.18)next=T;')
edit(719,'bus.volume*.01*duck81,editor);','bus.volume*.01*duck81,editor,tempo);')
edit(719,'beat++;next+=tickLength98(d,pos.i);','beat++;next+=tickLength98(d,pos.i)/tempo;')
edit(719,'part=order[bar],sec=15/d.bpm;', 'part=order[bar],sec=15/d.bpm/tempo;')
edit(719,'function schedule98(g,d,pos,at,gain,o){', 'function schedule98(g,d,pos,at,gain,o,tempo=1){')
edit(719,'const {i,part,bar,soloClip}=pos,sec=15/d.bpm,', 'const {i,part,bar,soloClip}=pos,sec=15/d.bpm/tempo,')
edit(719,'times.push({at,pos,tick:beat})','times.push({at,pos,tick:beat,tempo})')
edit(719,'if(audible)sing103(g,d,pos,words,at,', 'if(audible)sing103(g,d,pos,tempo===1?words:{...words,span:words.span/tempo},at,')
edit(719,'age:Math.min(.35,T-t.at)', 'age:Math.min(.35,(T-t.at)*t.tempo)')
edit(1580,'const time=m.at*32,n=c.index,','const time=m.at*(m.seconds191||32),n=c.index,')
