# Auto-fit only an untouched creator draft. A selected range, a voice clinic
# adjustment, or the register in an existing save always remains authoritative.
edit(1506, 'current().arg.section=cutFor(f);ccAngle=', '''if(!current().arg.rangePicked149)f.register109=voiceProfile109({name:f.name},v).register109;
 current().arg.section=cutFor(f);ccAngle=''')
edit(1532,'o.beforeRoll=clone(draft);','o.beforeRoll=clone(draft);o.keepRange149=o.rangePicked149;o.rangePicked149=false;')
edit(1532,'draft=o.beforeRoll;creatorGender=', 'draft=o.beforeRoll;o.rangePicked149=o.keepRange149;creatorGender=')
edit(1580,'names,v=>{f.register109=+v;refresh()}', 'names,v=>{current().arg.rangePicked149=true;f.register109=+v;refresh()}')
# Cast by register, not list order. No browser speech request for an unknown
# voice, no downloads, and no guessing a person's accent from their name.
before(677,part('cast149.js'))
section(680,'function tuning133(', 'function next133(',part('delivery149.js'))
section(680,'  const voices=os.getVoices()', '   u.onend=()=>next133(v);', '''  const speaker=localCast149(os.getVoices(),t);
  if(speaker){
   const u=new SpeechSynthesisUtterance(v.line);u.voice=speaker;u.lang=speaker.lang;
   u.pitch=cl(1+t.pitch*.049+(t.question?.029:0),.73,1.32);u.rate=t.rate;u.volume=cl(t.level*opt.volume*1.17,0,1);''')
section(680,'  for(let j=.163;', ' }\n src.onended=', '''  // A small rise on a question, a slower settling cadence on a quiet reply.
  const span=end-start,tail=Math.min(.47,span*.36);
  src.playbackRate.setValueAtTime(tempo,end-tail);
  src.playbackRate.linearRampToValueAtTime(tempo*(1+inflection*(tuning.question?.075:tuning.low?-.087:-.041)),end)
''')
edit(680,'if(last133&&last133.scope===cue.scope','cue.line=String(cue.line).slice(0,225);\n if(last133&&last133.scope===cue.scope')
edit(680," cue.line=String(cue.line).slice(0,225);\n if(utter133?.channel==='player'", " if(utter133?.channel==='player'")
edit(677,"a.f,d.said?'':d.tone,d.phone?.83:1", "a.f,feeling149(d,a),d.phone?.83:1")
# Keep dialogue UI, trust caps, invitations, mood, story and skip timing intact.
before(1654,part('stories149.js'))
edit(1654,"if(cmd==='joke'&&G.day%2===0)words.joke='My favorite workout? Running late and jumping to conclusions.';", """if(cmd==='joke'){d.joke149??=joke149(d);words.joke=d.joke149[0]}
 if(cmd==='more149')words.more149='What got you into it?';
 if(cmd==='work'&&d.known&&!d.busy)words.work=DEF[a.id]?.student?'How are classes going?':'What’s keeping you busy these days?';""")
section(1654," }else if(key==='work'){", " }else if(key==='flirt'){", """ }else if(key==='work'){
  line=work149(d,low);tone=low?'listen':'talk';answers=[['Tell me more','life113:share'],['Your hobbies','hobby'],['Thanks','bye']];
  if(d.busy)answers=[['Thank them','kind'],['See you','bye']]
 }else if(key==='hobby'){
  d.subject=dialogueTopic(a,r);const interest=d.subject,duo=sharedHobbies[interest]||sharedHobbies.Music;
  const seen=r.known.includes(interest);if(!seen)r.known.push(interest);
  const i=priorityOf(f)==='peace'||shy?1:0;d.lastActivity=duo[i];
  line=seen?'Still into '+interest.toLowerCase()+'. How does '+duo[i]+' sound?':(low?'When I need to clear my head, I make time for ':shy?'Most people don’t know how much I love ':'I can talk for hours about ')+interest.toLowerCase()+'. Would you be up for '+duo[i]+'?';
  tagline=(seen?'Catching up':'Discovered')+' · '+interest;tone=low?'listen':shy?'talk':'happy';answers=[['Sounds great','yes'],['Tell me more','more149'],['My turn','share']];gain=seen?1:3
 }else if(key==='more149'){
  line=repeat?'That’s the short version. How about you?':reasons149[s]||'I went along with a friend once. They lost interest. I kept going.';
  tone=low?'quiet':'happy';answers=[['I like that','kind'],['Open up','share'],['Topics','topics']];tagline=s;gain=repeat?0:2
 }else if(key==='joke'){
  const laugh=!repeat&&!low&&(f.personality[3]+affinity(a)*.08>7||f.trait==='smooth'),bit=d.joke149||joke149(d);
  tone=laugh?'laugh':'listen';gain=laugh?4:0;line=repeat?'Hey, that’s my line now.':laugh?bit[1]:low?'I know you’re trying to cheer me up. Could we sit a minute?':'Oh, that’s terrible. How long have you been saving that one?';
  if(laugh)memory=bit[2];if(low)answers=[['I’m listening','listen'],['Sit quietly','quiet'],['Give space','bye']]
""")
edit(1654,"line=key==='sorry'?'I appreciate that. Next time let’s talk sooner.':troubled?", "line=key==='sorry'?'I appreciate that. Next time let’s talk sooner.':key==='quiet'&&troubled?'Thanks. Just a minute like this would be good.':troubled?")
edit(1654,"if(seen>1)return 'Wait, haven’t we met before? How have you been?';", "if(seen>1)return G.h>=19?'Hey, you made it back! How did the rest of your day go?':'There you are. I meant to ask, how’s it going?';")