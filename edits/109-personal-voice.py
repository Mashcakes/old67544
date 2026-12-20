# The character has a natural instrument. The editor has performance controls,
# not a character editor. Only a short, bounded voice print goes into a take.
before(678,part('range109.js'))
edit(814,'return{...copyKeys96(f),','return{...voiceProfile109(f,gender),...copyKeys96(f),')
edit(1535,"html+=choice('Resting expression','expression',expressionNames)","html+=choice('Resting expression','expression',expressionNames);if(creation)html+=voicePicker109(f,refresh)")
edit(678,'return {mode,theme,lines,singer:', 'return {mode,theme,lines,take109:readPrint109(raw?.take109),delivery109:int(raw?.delivery109,1,0,3),singer:')
edit(1580,'if(!d.studio98)readProject98(d);deskState98(o,d);', 'if(!d.studio98)readProject98(d);myVoice109(d);deskState98(o,d);')
edit(1580,'const s=v.sing103;s.mode=mode;', 'const s=v.sing103;s.mode=mode;myVoice109(d);')
edit(1580,'function vocalDesk103(o,d){',part('voiceUI109.js')+'\nfunction vocalDesk103(o,d){')
edit(1580,"s.mode?'Guide vocal · '+singers103[s.singer]", "s.mode?voiceName109(s)")
edit(1580,"${setting('Voice','singer',singers103)}", "${setting('Delivery','delivery109',styles109)}")
edit(1580,'return head+rack+`<div id="voxLine103"', 'return head+rangeCard109(o,d)+rack+`<div id="voxLine103"')
edit(1580,'${singers103[s.singer]}','${voiceName109(s)}')
edit(1580,'if(!d.levels[0]||notes.length<2||!d.studio98?.volume&&d.studio98)', '''myVoice109(d);
 if((!d.levels[0]||notes.length<2)&&!vocal103(d)||!d.studio98?.volume&&d.studio98)''')
edit(1580,'Turn up the master and use at least two audible lead notes.', 'Turn up the master and add a vocal or two audible lead notes.')
edit(1580,'+1.8*voices+takeBonus99(a,d,booth)', '+1.8*voices+vocalBonus109(d)+takeBonus99(a,d,booth)')
edit(1580,'gig49:t.song,speaker:\'Band rehearsal\'', "gig49:liveTake109(t.song),speaker:'Band rehearsal'")
edit(1580,'title:name,gig49:t.song,onStage:true','title:name,gig49:liveTake109(t.song),onStage:true')
edit(1580,'skill(\'art\',.29);changeNeed({fun:7,energy:-6})',"skill('art',vocal103(t.song)?.44:.29);changeNeed({fun:7,energy:-6,water:vocal103(t.song)?-5:0})")
edit(1826,'v.gig49=broadcast49(f.station||1).song;', 'v.gig49=liveTake109(broadcast49(f.station||1).song);')
# Pitch-period synthesis, not real-world speech services. Apply the same
# voice processing in headphones, every live venue, a remix, and WAV export.
edit(719,'cl(hz*period/sr,.676,1.62)','cl(hz*period/sr,.59,2.087)')
section(719,' // Prefer a chord tone on the strong beats.', 'function band103(d,T=',part('sing109.js'))
edit(719,'seek98,voices103,band103,','seek98,voices103,band103,sample109,')
edit(719,'if(words)sing103(g,d,pos,words,at,gain);', '''if(words&&v.volume){
  g.main.gain.value=v.volume*.01;g.wash.gain.value=v.swingFX*.01;g.tail.gain.value=v.room*.011;
  sing103(g,d,pos,words,at,gain)
 }''')
edit(1551,'Roomtone has a separate Vocals page.', 'Set the natural voice on Appearance → Motion at creation. In Roomtone, Vocals follows your own range. Rehearsal, skill, rest and water affect control. Fit key moves the band to a comfortable register. A master keeps the sound of the day you recorded it.')
edit(286,'</style>',part('voice109.css')+'\n</style>')