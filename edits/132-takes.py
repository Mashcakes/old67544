# Playback preferences are not performance parameters. A muted lead must
# still move, score, display lyrics, retain its print and render into a master.
after(677,part('mix132.js'))
edit(678,'return {register109:int(f.register109,','return {pitch132:int(f.pitch132,0,-4,4),pace132:int(f.pace132,94+key%13,82,118),inflect132:int(f.inflect132,1,0,3),register109:int(f.register109,')
edit(678,'const skill=a?.skills?.art||0,warm=', 'const healing=a&&knownActor(a)&&a===p&&rack96().voiceAt132>now(),skill=a?.skills?.art||0,warm=')
edit(678,'strength*.12+(warm?12:0),20,99','strength*.12+(warm?12:0)-(healing?19:0),20,99')
edit(1539,"let body=tab==='controls'?", "let body=tab==='voices'?voicePanel132():tab==='controls'?")
edit(1540,"tabs({general:'General',controls:","tabs({general:'General',voices:'Voices',controls:")
edit(690,'function volume(){if(master)', 'function volume(){if(opt.muted||opt.volume<=0)stopSpeech132();if(master)')
edit(1580,'<h3>Singing voice</h3>', '<h3>Character voice</h3>')
edit(1580,"btn('Hear voice',()=>Sound.sample109(f)","btn('Hear singing',()=>Sound.sample109(f)")
edit(1580,'<p class="style-copy">Your range and tone follow you into Roomtone. Practice improves control and extends your comfortable range.</p>', '''${speechFields132(f,refresh)}<p class="style-copy">Your range and tone also shape your singing. After creation, changes require an appointment at Mercy General. Listening is optional under Settings → Voices.</p>''')
edit(1535,'jawAt:num(v?.jawAt),skin:', 'jawAt:num(v?.jawAt),voiceAt132:num(v?.voiceAt132,0,0,1e8),skin:')
edit(1535,"if(clinic)b+=tile('care','Chest contour'", "if(clinic)b+=voiceService132();\n if(clinic)b+=tile('care','Chest contour'")
edit(1535,'V.care96=()=>{',part('therapy132.js')+'\nV.care96=()=>{')
edit(1580,'b+=outputs80(o);',"b+=outputs80(o)+soundLink132();")
edit(1580,'const head=`<div class="voxHead103">','const head=monitor132()+`<div class="voxHead103">')
edit(719,'if(n&&vocal103(currentSong()?.song))voices103();',"if(n&&hear132('music')&&vocal103(currentSong()?.song))voices103();")
edit(719,'if(live&&vocal103(live)&&!samples103', 'if(live&&hear132(songChannel132())&&vocal103(live)&&!samples103')
edit(719,'if(vocal103(d)&&!samples103&&!failed103){voices103();next=T;return}', 'if(hear132(songChannel132())&&vocal103(d)&&!samples103&&!failed103)voices103();')
edit(719,"const words=phrase103(d,pos),voxOnly=", "const words=phrase103(d,pos),audible=g.ac!==ctx||hear132(songChannel132()),voxOnly=")
edit(719,'  sing103(g,d,pos,words,at,gain)', '  if(audible)sing103(g,d,pos,words,at,gain*(g.ac===ctx?opt.voiceLevel132:1))')
edit(719,'gain*(words&&(k===0||k===6)?.53:1)', 'gain*(audible&&words&&(k===0||k===6)?.63:1)')
# One radio timeline even on the muted bus. Open Lines still advances its
# transcript, and host breaks no longer silence the instrumental backing.
edit(719,' const item=clip81(take);if(item.pending)', ''' const on=hear132('radio');
 if(!on&&ch.node){ch.node.stop();ch.node.disconnect();ch.node=null}
 const item=on?clip81(take):{};if(item.pending)''')
edit(719,'if(ch.at>.33&&ch.clips[ch.step+1])clip81', 'if(on&&ch.at>.33&&ch.clips[ch.step+1])clip81')
edit(719,'if(ch.at<0)return info.air?.44:.65;', 'if(ch.at<0)return !on?1:info.air?.44:.65;')
edit(719,'return info.air?.093:.22', 'return !on?1:info.air?.093:.22')
edit(719,'bus.volume*.012','bus.volume*.012*opt.voiceLevel132')
# Preserve consonant transients, keep the timbre of a singer between
# syllables, approach pitches from the previous note and stagger harmonies.
section(719,'function soundWord103(', 'function sing103(',part('legato132.js'))
edit(719,'const t=at+delay,duration=Math.max(.116,r.span*[.968,1,.987,.774][style]),end=t+duration;', '''const prev=back?null:g.last132,legato=!!(prev&&prev.bar===pos.bar&&prev.index+1===r.ix&&at-prev.end<.12&&style!==3);
  const t=at+delay+.0035*(1+sin(seed)),last=r.ix===r.words.length-1;
  const duration=Math.max(.115,r.span*[1.042,1.033,1.013,.827][style]+(last?.024:0)),end=t+duration;
  if(!back)g.last132={bar:pos.bar,index:r.ix,n,end};''')
edit(719,'const scoop=cl(duration*.28,.025,.097);', '''const glide=legato?cl((prev.n-n)*23,-104,102)*(style===2?.52:.89):-26;
  const scoop=cl(duration*(legato?.24:.177),.029,.105);''')
edit(719,'cents-(back?10:22)-off*21+9*cos(seed)', 'cents+(back?-12:glide)-off*15+6*cos(seed)')
edit(719,'cents+drift*sin(j*speed)*cl((j-.098)*3.65,0,1)+off*9*cos(10*j+seed)', 'cents+drift*sin(j*speed+.14*sin(j*11)+seed)*easeBody(portion(j,.112,.398))+off*8*cos(10*j+seed)+4*sin(j*6.7+seed*2)')
edit(719,'env.gain.linearRampToValueAtTime(gain,t+(style===0?.017:.008));env.gain.linearRampToValueAtTime(gain*(.99-stamina*.025-edge*.063),end-.034);', '''env.gain.linearRampToValueAtTime(gain*.904,t+(style===0?.017:.008));
  env.gain.linearRampToValueAtTime(gain*(1.039+.045*sin(seed)),t+duration*.39);
  env.gain.linearRampToValueAtTime(gain*((last?.79:.927)-edge*.052),end-Math.min(.065,duration*.29));''')
edit(719,'const leadVoice=profile?Number(base<53||profile.register109<3&&base<60):r.singer;', 'const leadVoice=profile?Number(profile.register109<=2):r.singer;')
edit(719,"sing(Number(harmony<55),harmony,amp*.39,.019+.005*cos(seed),r.singer?-.33:.33,true)","sing(Number(harmony<55),harmony,amp*.337,.023+.009*cos(seed),r.singer?-.316:.316,true)")
edit(719,'init();if(opt.muted||!ctx)return toast(\'Unmute sound to hear your voice.\');', "init();stopSpeech132();if(opt.muted||!ctx||!opt.volume)return toast('Unmute sound to hear your voice.');")
edit(719,'sample109,reset(){stopGraph98();', 'sample109,refresh132(){stopSpeech132();stopGraph98();if(channel81?.node)silence81(false);if(checkVoice109){disconnect98(checkVoice109);checkVoice109=null}},reset(){stopSpeech132();stopGraph98();')
edit(286,'</style>',part('mix132.css')+'\n</style>')
edit(1551,'<h2>Music &amp; radio</h2>', '''<h2>Character voices</h2><p>Generated voices start off. Use Settings → Voices to choose your playback channels. Subtitles, lyrics, music projects and game timing are separate. Choose your register, tone and speech in the creator’s Motion page. Visit Mercy General for voice therapy or a change of register. Completed recordings keep the old performance.</p><h2>Music &amp; radio</h2>''')
