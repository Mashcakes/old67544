# The preview and the cast must resolve the same voice, including characters
# from before dialects were saved. Keep deliberate regional choices intact.
unique690('function localCast149(voices,t){', '''const region789=id=>[3,4,5].includes(id)?id:2;
function localCast149(voices,t){''')
region711(' const us=options.filter(v=>',' const quality=v=>',r''' const region=['','','CA','GB','IE','AU'][region789(t.region)];
 let pool=options.filter(v=>v.lang.toUpperCase().split(/[-_]/)[1]===region);
''')
unique690('const region=f.dialect167===1?2:f.dialect167,','const region=region789(f.dialect167),')
unique690('const f=v.f||{},a=voiceProfile109(f,f.gender),style=', 'const f=v.record204?host789(v.record204[0]):v.f||{},a=voiceProfile109(f,f.gender),style=')
unique690('Dialogue uses English voices on this device or the built-in voice bank.', 'Automatic uses Palmera Central for dialogue and broadcasts. Speech uses local English voices or the built-in bank.')
# Timed speech still goes through the TV or radio mixer. Reuse the character
# generator, EQ and intonation; the old studio files are offline fallbacks.
region711('async function builtin133(v,tuning){','function part204(v){',part('speech789.js')+'\n')
region711('async function speak204(v,take,t){','function play133(v){','')
unique690(' const take=part204(v);\n if(take)return speak204(v,take,t);','')
unique690('if(v.scope?.clock192){\n  const pace=v.scope.speed191||1;', 'if(v.scope?.clock192&&!part204(v)){\n  const pace=v.scope.speed191||1;')
unique690('function clip81(take){','function clip81(take,voice=null){')
region711(' const item={pending:true};if(buffers81.size>=12)', '  const data=await (bank===1?', ''' const tuning=voice||tuning133({line,channel:'radio',genre:bank===2?'Local news':'',f:host789(who)});
 const item={pending:true,tuning};if(buffers81.size>=12)buffers81.delete(buffers81.keys().next().value);buffers81.set(key,item);
 const unpack=async()=>{
  const clip=await render789(line,tuning);
  if(clip||bank===2)return clip;
''')
region711(' const pace=take[5]?1:', ' const len=(item.audio?.duration||take[4])/pace;', ' const pace=item.tuning?rate789(item.tuning):1;\n')
unique690('lp.frequency.value=4210;node.connect(hp);hp.connect(lp);lp.connect(gain)\n  }else node.connect(gain);', 'lp.frequency.value=4210;tone789(node,hp,item.tuning);hp.connect(lp);lp.connect(gain)\n  }else tone789(node,gain,item.tuning);')
unique690('node.playbackRate.value=pace;node.start(t,Math.max(0,ch.at-.026)*pace);', 'const offset=Math.max(0,ch.at-.026)*pace;curve789(node,item.tuning,pace,t,t+len-offset/pace);node.start(t,offset);')
