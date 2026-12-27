# Don't change voices of recorded performers on each screening. Accent is
# an explicit choice of available local English voice, not inferred identity.
edit(814,'...voiceProfile109(f,gender),','...voiceProfile109(f,gender),dialect167:int(f.dialect167,0,0,5),')
edit(677,"${select('Delivery',f.inflect132,expressions132,x=>{f.inflect132=+x;refresh()})}","""${select('Delivery',f.inflect132,expressions132,x=>{f.inflect132=+x;refresh()})}${select('English voice region',f.dialect167||0,['Automatic','United States','Canada','United Kingdom','Ireland','Australia'],x=>{f.dialect167=+x;refresh()})}<small>Uses installed voices. If unavailable, plays the built-in English voice.</small>""")
edit(1535,"'pitch132','pace132','inflect132'];","'pitch132','pace132','inflect132','dialect167'];")
edit(1580,"'forearms','calves','expressive','personality'])out[k]", "'forearms','calves','expressive','personality','pitch132','pace132','tone109','register109','inflect132','vibrato109','dialect167'])out[k]")
edit(677,"const us=options.filter(v=>/^en[-_]us\\b/i.test(v.lang)),pool=us.length?us:options;", """const us=options.filter(v=>/^en[-_]us\\b/i.test(v.lang)),region=['','US','CA','GB','IE','AU'][t.region];
 const pool=region?options.filter(v=>v.lang.toUpperCase().split(/[-_]/)[1]===region):us.length?us:options;""")
edit(677,"const c=cue43(m);return say(m,ch,c.line,m.actors[c.i],c.emotion,.93,c.beat)","""const c=cue43(m),speaker=m.actors[c.i],cue=say(m,ch,c.line,speaker,c.emotion,.93,c.beat);
  if(cue)cue.genre=m.d?.[1]||'';return cue""")
edit(677,"{name:'Ellis',register109:2}","s.play.points?{name:'Ellis Reed',register109:2,tone109:3,inflect132:2,pace132:99}:{name:'Jo Park',register109:3,tone109:0,pace132:94}")
edit(680,"lively=['happy','laugh','wave','excited','cheerful']", "lively=['happy','laugh','wave','excited','cheerful','confident','surprised']")
edit(680,"'quiet','sad','tense','worried','boundary'", "'quiet','sad','tense','worried','boundary','affectionate','tired','listen'")
edit(680,' const level=cl(opt.voiceLevel132*(v.distance||1)*(low?.843:1),.01,1);', ''' const level=cl(opt.voiceLevel132*(v.distance||1)*(low?.843:1),.01,1);
 const desk=v.genre==='Local news',dry=/spoof|satire|comedy/i.test(v.genre),suspense=/thriller|mystery|noir/i.test(v.genre);
 const warm=emotion==='affectionate',stern=emotion==='angry'||emotion==='tense',pause=desk?1.17:suspense?1.31:dry?1.26:low?1.24:.98;
 const rhythm=desk?.957:suspense?.925:dry?(lively?.99:.947):v.channel==='sport'?1:.964;
 const cadence=cl(rate*rhythm*(1+((f.personality?.[1]??5)-5)*.004+((seed>>4&15)-7)*.0027),.765,1.166);
 const shade=((seed%47)-23)*.014+(warm?.21:stern?-.33:emotion==='laugh'?.27:0);''')
edit(680,'return {bank,pitch,rate,level,seed,low,question,inflection:[.42,.91,1.19,.59][style]*(1+energy),tone:a.tone109}', '''return {bank,pitch:pitch+shade,rate:cadence,level,seed,low,question,region:f.dialect167,pause,
  inflection:[.42,.91,1.19,.59][style]*(1+energy)*(desk?.72:dry||lively?1.19:stern?.78:1),tone:a.tone109}''')
# Slow the joins, not the vowels in an intact phrase. Give commas, ellipses,
# sentence breaks and questions different timing in the bundled speaker.
edit(680,'parts.at(-1).wait=.112;',"parts.at(-1).wait=/[.!?…]/.test(line)?.245:/[:;—]/.test(line)?.177:.121;")
edit(680,'const speed=exact?1:cl((s.whole?1.072:1.02)+.037*sin(i*2.17),.79,1.32);', '''const speed=exact?1:cl((s.whole?.992:1)+.018*sin((tuning.seed%17)+i*1.43),.936,1.04);''')
edit(680,'offset+=length+Math.round(s.wait*hz)', 'offset+=length+Math.round(s.wait*hz*(s.wait>.07?tuning.pause:1))')
edit(680,'tempo=cl((rate*.56+.44)*2**(pitch/12),.816,1.28)', 'tempo=cl((rate*.71+.29)*2**(pitch/16),.755,1.176)')
edit(680,'  src.playbackRate.setValueAtTime(tempo,end-tail);', '''  const contour=low167(tuning),n=Math.min(14,Math.floor((span-tail)/.34));
  for(let i=1;i<n;i++)src.playbackRate.linearRampToValueAtTime(tempo*(1+contour(i/n)),start+(span-tail)*i/n);
  src.playbackRate.linearRampToValueAtTime(tempo,end-tail);''')
edit(680,'async function builtin133(v,tuning){', '''function low167(t){
 const arc=t.inflection*(t.low?.018:.027);
 return s=>arc*sin(PI*s)*(sin(PI*s*3+t.seed%7)+.39*sin(s*PI*7))
}
async function builtin133(v,tuning){''')
# Keep the station clock, pause / resume and host transcript aligned.
edit(719,' const len=item.audio?.duration||take[4];', ''' const pace=({Nina:.961,Dean:.921,Lenny:.977,Val:.923,Ana:.947,Luis:.966,Cara:.986,Sam:.955})[take[0]]||.952;
 const len=(item.audio?.duration||take[4])/pace;''')
edit(719,'if(ch.at>=len+.19)', 'if(ch.at>=len+(info.air?.324:.22))')
edit(719,'node.start(t,Math.max(0,ch.at-.026));ch.node=node;', 'node.playbackRate.value=pace;node.start(t,Math.max(0,ch.at-.026)*pace);ch.node=node;')
