# The words are synthetic, not a stream or a speech API. Store lyrics, not
# audio, in the master. Older Roomtone projects and masters stay instrumental.
before(678,'const songs103='+part('vocalLines103.json')+',syllables103='+part('vox103.json')+';\n'+part('phrasing103.js'))
edit(678,'const v={seq:use,bars:', 'const v={sing103:readSong103(u.sing103,d.genre),seq:use,bars:')
edit(678,'v.bars=[0,1<<6,0,0,0,1<<4,0,0,0,0];return d','v.bars=[0,1<<6,0,0,0,1<<4,0,0,0,0];radioVoice103(d,index,take);return d')
edit(719,'let liveBus98=null,previewBus98=null,bouncing98=false;',part('voice103.js')+'\nlet liveBus98=null,previewBus98=null,bouncing98=false;')
edit(719,'const {i,part,bar,soloClip}=pos,sec=15/d.bpm,v=d.studio98,meters=[];', '''const {i,part,bar,soloClip}=pos,sec=15/d.bpm,v=d.studio98,meters=[];
 const words=phrase103(d,pos),voxOnly=o?.view98==='vox'&&o.only103&&v.sing103.mode;
 if(g===liveBus98){const times=g.times103??=[];if(times.length>4)times.shift();times.push({at,pos,tick:beat})}
 if(words)sing103(g,d,pos,words,at,gain);''')
edit(719,'if(!hit98(k,hit)||!audible98', 'if(voxOnly||!hit98(k,hit)||!audible98')
edit(719,'amp*gain*[.124,.135', 'amp*gain*(words&&(k===0||k===6)?.53:1)*[.124,.135')
edit(719,'if(!editor)refreshWave49(info,liveStep,livePart);return','captionFrame103(d,T);if(!editor)refreshWave49(info,liveStep,livePart);return')
edit(719,'if(liveBus98?.song!==d){stopGraph98();', '''if(vocal103(d)&&!samples103&&!failed103){voices103();next=T;return}
 if(liveBus98?.song!==d){stopGraph98();''')
edit(719,'const g=graph98(offline,offline.destination,d);let t=.032;', '''if(vocal103(d)&&!await voices103()){toast('Voice bank unavailable. Try exporting again.');return}
  const g=graph98(offline,offline.destination,d);let t=.032;''')
edit(719,'preview81,audition98,bounce98,seek98,', 'preview81,audition98,bounce98,seek98,voices103,band103,')
edit(719,'const pause=live?(v?.gig49', 'if(live&&vocal103(live)&&!samples103&&!failed103)voices103();\n const pause=live?(v?.gig49')
edit(719,'if(!station&&!stage80)mixOutput80', 'if(n&&vocal103(currentSong()?.song))voices103();\n if(!station&&!stage80)mixOutput80')
edit(1580,"drums:'Beats',mixer:'Mixer'", "drums:'Beats',vox:'Vocals',mixer:'Mixer'")
edit(1580,'function instrument98(o,d,k){',part('lyricDesk103.js')+'\nfunction instrument98(o,d,k){')
edit(1580,"editor=view==='arrange'?", "editor=view==='vox'?vocalDesk103(o,d):view==='arrange'?")
edit(1580,"${genre}${range('Density'", "${genre}${select('Vocals',v.sing103.mode,voiceModes103,x=>chooseMode103(o,d,+x))}${range('Density'")
edit(1580,'let b=musicRecord49(o);',"let b=musicRecord49(o)+playerSheet103(Sound.now()?.song);")
edit(1580,"if(tag)tag.textContent=j?'Hook':'Verse'", "if(tag)tag.textContent=clips98[j]||'Verse'")
edit(1580,"${t.released?'Released':'Recorded'} · Day ${t.released||t.day}", "${t.released?'Released':'Recorded'} · ${shortVoice103(d)} · Day ${t.released||t.day}")
edit(1580,"if(!t.released)body+=releaseView99", "body+=playerSheet103(t.song,true);if(!t.released)body+=releaseView99")
edit(1580,'return best?{score99:best.song,credit99:best.song.title+\' · \'+by}:{}', "return best?{score99:best.song,credit99:best.song.title+' · '+by}:houseScore103()")
edit(1580,'return {pulse:time*song.bpm*TAU/60,vocal:!!song?.studio98?.sing103?.mode,amount:.5+.5*sin(time*13.7)}','return measure103(song,time)')
edit(1580,"q?.live?.concert&&q.elapsed?liveTime102(q.live.gig49,q.elapsed)","q?.live?.concert&&q.elapsed&&q.live.gig49?liveTime102(q.live.gig49,q.elapsed)")
edit(1580,"const upbeat=[1,3,5,6].includes(t.song.genre),gig=", "const upbeat=[1,3,5,6].includes(t.song.genre),sung=vocal103(t.song),gig=")
edit(1580,"onStage:true,speaker:'Stage manager',seconds:18,", "onStage:true,speaker:'Stage manager',seconds:Math.max(18,Math.min(64,(t.song.studio98?.seq.length||4)*240/t.song.bpm+1.4)),")
edit(1580,"replies:['They sing along to the hook.','The melody carries the room.']", "replies:[sung?'They sing the hook back to you.':'They clap along to the beat.','The melody carries the room.']")
edit(517,'<div id="queue">','<div id="singing103" hidden></div><div id="queue">')
edit(1889,"$('hud').classList.toggle('performing',active);", "$('hud').classList.toggle('performing',active);stageWords103(q,active);")
edit(1551,'Roomtone has eight tracks,','Roomtone has a separate Vocals page. Pick Sung lyrics or Scat, edit words from the voice bank and choose your hook harmony. Play a phrase to hear it, or choose Instrumental to perform on keys. Soundwave has a synchronized lyric sheet. Vocal samples are synthesized. Roomtone has eight tracks,')
edit(286,'</style>',part('vox103.css')+'\n</style>')