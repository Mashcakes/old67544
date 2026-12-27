# Keep a single player across handset pages and desktop windows. A local
# dash preset must not overwrite the pause state of the disconnected phone.
edit(678,'return {artists,air204:', '''return {artists,step211:int(x?.step211,0,0,1e8),last211:history211(x?.last211),
  parked211:Object.fromEntries(Object.keys(x?.parked211||{}).filter(k=>/^\\d{1,7}$/.test(k)&&x.parked211[k]===true).slice(-36).map(k=>[k,true])),air204:''')
edit(678,'<span>ON AIR</span> <strong id="voice81">Open Lines</strong>', '''<span>${Sound.output().manual?'Paused':'On air'}</span> <strong id="voice81">${esc(t.air[music49().air204.step]?.[0]||'Open Lines')}</strong>''')
edit(678,'${esc(t.title)} · 90.3 FM</p>',"${esc(t.air[music49().air204.step]?.[1]||t.title)}</p>")
edit(678,"?'Ready':out==='phone'?'Audible nearby':'Playing'", "?'Ready':opt.muted||!opt.volume||!music49().volume?'Muted':out==='phone'?'Audible nearby':'Playing'")
edit(678,'v.seq=[2,0,0,1,1,3,4,1,1,5];v.bars=[0,1<<6,0,0,0,1<<4,0,0,0,0];radioVoice103(d,index,take);', '''const alt=mix69(seed,index,take,Math.floor(slot/48));
 v.seq=[[2,0,0,1,1,3,4,1,1,5],[2,0,1,0,3,1,1,4,0,1,1,5],[2,3,0,0,1,4,3,1,0,1,5],[2,0,4,1,0,3,3,1,1,5]][alt%4];
 v.bars=v.seq.map((section,i)=>section===0&&(i+alt)%2?1<<6:section===3?1<<4:section===4?((alt&4)?1<<2:1<<5):0);
 radioVoice103(d,index,take);''')
edit(719,"if(!state){silence81(true);mixOutput80('');return}","if(!state){freeze211();silence81(!playing);mixOutput80('');return}")
section(719,'const available=!live128()', 'if(!show&&station===9&&personal', '''const media=['wavePlayer','mixRoom','artist49','musicCut49','screen82'].includes(view);
// The game clock stops in menus; the device transport has its own clock.
const background=!!view&&rate&&!show&&!['pause','saves','settings','transfer','over','create','debug','look','timing','arcade'].includes(view);
const available=!G.over&&!live128()&&!state.pause&&(station||show)&&(active&&rate||media&&!show||background)&&!opt.muted&&opt.volume&&bus.volume;
mixOutput80(available?state.out:'');
if(!available){freeze211();silence81(!station);quiet80=0;return}
if(!running211){next=T+lead211;running211=true;lead211=0}
''')
edit(719,'const d=info.song,duck81=', '''if(!show){
 const playingNow=station===9?info.song:info;
 if(playingNow!==played211){played211=playingNow;listened211=0;const label=$('track211');if(label)label.textContent=info.title}
 if(listened211<2.4&&(listened211+=dt)>=2.4)remember211(info,station);
}
const d=info.song,duck81=''')
edit(719,'liveStep=pos.i;livePart=pos.part;beat++;next+=tickLength98(d,pos.i);', '''liveStep=pos.i;livePart=pos.part;beat++;next+=tickLength98(d,pos.i);
  if(!show&&station===9)bus.step211=mod(beat,d.studio98.seq.length*16);''')
edit(719,'captionFrame103(d,T);if(!editor)refreshWave49(info,liveStep,livePart);return', '''captionFrame103(d,T);if(!editor)refreshWave49(info,liveStep,livePart);
 if(view==='wavePlayer'&&!show&&station===9)stamp211(d);return''')
edit(719,'let musicIn80,',part('deck211.js')+'\nlet musicIn80,')
edit(719,"if(!changed&&prev&&!ride&&station&&!gear&&!b.paused80)","if(!changed&&prev&&!ride&&b.link&&station&&!gear&&!b.paused80)")
edit(719,"if(changed||last!==station){personal=station===9&&b.owner80===p.id?artist49().cuts.find(t=>t.id===b.record80)||null:null;next=beat=0;nowTitle=''}", """if(changed||last!==station){
  freeze211();lead211=0;silence81(true);
  personal=station===9&&b.owner80===p.id?artist49().cuts.find(t=>t.id===b.record80)||null:null;
  if(station===9&&(b.owner80!==p.id||b.record80&&!personal))station=0;
  next=0;beat=station===9?b.step211:0;nowTitle=station===9?currentSong().title:'';source=station===9?'player':''
 }""")
edit(719,"stopGraph98();silence81(true);if(n&&!ctx)init();station=n;personal=cut;b.paused80='';ears80=wornAudio80();", """freeze211();lead211=0;silence81(true);if(n)init();station=n;personal=cut;
 if(local211())delete b.parked211[ride];else{b.paused80='';b.step211=0}ears80=wornAudio80();""")
edit(719," const pause=on??!b.paused80;", " const pause=on??!reason211();")
edit(719," b.paused80=pause?'Paused':'';if(!pause){init();ears80=wornAudio80();if(!ride)dock80=deviceDock80()}", """ if(local211()){if(pause)b.parked211[ride]=true;else delete b.parked211[ride]}
 else b.paused80=pause?'Paused':'';
 if(!pause){init();ears80=wornAudio80();if(!ride&&!dock80)dock80=deviceDock80()}""")
edit(719,"if(pause&&!stage80){silence81(false);", "if(pause&&!stage80){freeze211();silence81(false);")
edit(719,"if(stage80!==live){", "if(stage80!==live){\n  freeze211();lead211=0;silence81(false);")
edit(719,"station&&(b.paused80||busy)||'';", "station&&(reason211()||busy)||'';")
edit(719,'return {pause,portable,stage:live,out:', 'return {pause,portable,busy,manual:reason211(),stage:live,out:')
edit(719,'return {init,volume,play,tick,','return {init,volume,play,tick,transport211,position211,')
edit(719,'reset(){stopSpeech132();stopGraph98();','reset(){stopSpeech132();freeze211();played211=null;listened211=lead211=0;')
edit(719,"if(ride){dock80=null;if(!prev&&b.paused80==='Left vehicle')", "if(ride){dock80=null;if(b.link&&!prev&&b.paused80==='Left vehicle')")
# Transport in Soundwave, on the lockup and in the recording library.
section(1580,'function musicRecord49(o){','function musicSource49(o){',part('player211.js'))
edit(1580,"Sound.listen(n);redraw()", "if(n===Sound.station())Sound.pause();else Sound.listen(n);redraw(true)")
edit(1580,"t===Sound.cut()?'Stop':'Play',()=>{if(t===Sound.cut())Sound.listen(0);", "t===Sound.cut()?label211():'Play',()=>{if(t===Sound.cut())Sound.pause();")
edit(1580,"Sound.cut()===t?'Stop':'Play recording',()=>{if(Sound.cut()===t)Sound.listen(0);", "Sound.cut()===t?label211():'Play recording',()=>{if(Sound.cut()===t)Sound.pause();")
edit(1580,"<div class=\"app-list\">${apps}","${!o.library?mini211():''}<div class=\"app-list\">${apps}")
edit(1580,"if(v){w.station=Sound.station()}else if(Sound.station()!==9)w.presets[car().id]=Sound.station();w.link=v;", """const id=car().id;
  if(v){w.station=Sound.station();w.paused80=Sound.output().manual}
  else if(Sound.station()!==9){w.presets[id]=Sound.station();if(w.paused80)w.parked211[id]=true;else delete w.parked211[id]}
  w.link=v;""")
edit(1580,"<b>AirBuds · ${esc(Sound.name())}</b><div class=\"actions\">", "<b>AirBuds · ${esc(Sound.name())}</b><div class=\"actions\">${btn(label211(),()=>command211('toggle'),'small')}")
edit(1580,'if(interrupt191(m))return;',"if(m.view191>.043&&!m.shared211){m.shared211=true;remember211(m,-1)}\n if(interrupt191(m))return;")
edit(1580,'position208(m,m.start+(1-m.start)*t);m.paid100=t;', '''position208(m,m.start+(1-m.start)*t);m.paid100=t;
 if(!m.news100&&!m.spot208&&!m.shared211&&t*q.total>3.5){m.shared211=true;remember211(m,-1)}''')
edit(1654,'function say113(d,k){',part('listened211.js')+"\nfunction say113(d,k){\n if(k.startsWith('media'))return share211(d,k);")
edit(1654,'function answer113(d,k,repeat){',"function answer113(d,k,repeat){\n if(k.startsWith('media'))return discuss211(d,k,repeat);")
edit(1654,"if(!busy&&known){talk.unshift(['Life lately','story65']);", "if(!busy&&known){const clip=recent211();if(clip)talk.push([clip.type==='show'?'What I watched':'What I heard','life113:media']);talk.unshift(['Life lately','story65']);")
edit(286,'</style>',part('player211.css')+'\n</style>')
