# Keep personal stories in the existing two-speaker camera, turn system and
# relationship budget. Answers persist per pair, never per global player.
before(1654,part('voices65.js'))
edit(849,'...bondRead65(r),','...bondRead65(r),story65:readStory65(r.story65),')
edit(1654,"[busy?'Thank them':'Share news',busy?'kind':'news']", "busy?['Thank them','kind']:canStory65(d)?['Life lately','story65']:['Share news','news']")
edit(1654,"[first?'Introduce myself':'Catch up','day']", "canStory65(d)?[followUp65(d)?'How did it go?':first?'Say hello':'Catch up','story65']:[first?'Introduce myself':'Catch up','day']")
edit(1654,"d.said=words[cmd]||ask59(d,cmd)||label;", "d.said=playerLine65(d,cmd)||words[cmd]||ask59(d,cmd)||label;")
edit(1654,"if(key.startsWith('ask59:')){", "if(key==='story65'||key.startsWith('reply65:')||key.startsWith('ask65:')){({line,answers,gain,tagline,tone,memory}=sceneReply65(d,key,repeat))}\n else if(key.startsWith('ask59:')){")
edit(1654,"d.played.add(key);d.first=false;", "d.opening65=d.first;d.played.add(key);d.first=false;")
edit(1654,'if(elapsed>7.5&&!d.more59',"if(elapsed>7.5&&!d.choices.some(v=>v[1].includes('65:'))&&!d.more59")
edit(1654,'const pool=people().filter(a=>availableCivilian(a)&&a.lot===p.lot&&dist(p,a)<20&&!isOnDuty(a))', 'const pool=people().filter(a=>availableCivilian(a)&&!journeys65.has(a)&&!residentSteps.has(a)&&a.lot===p.lot&&dist(p,a)<20&&!isOnDuty(a)&&!(a.pause>worldTime)&&!a.seated&&!(a.flee>worldTime)&&!isSceneActor(a))')
edit(1654,'for(let a of pool){let b=pool.filter(x=>x!==a&&dist(a,x)<4', "for(let a of pool.sort((x,y)=>dist(p,x)-dist(p,y))){let b=pool.filter(x=>x!==a&&dist(a,x)<4")
section(1654,"  const line=!warm?'Not this again.'",'  if(Math.abs((r.last??0)-now())>3)', '''  const words=peerLines65(a,b,warm,r,shared);
  friendBanner={a,b,words,end:worldTime+8.85,warm};for(let x of [a,b]){x.pause=worldTime+8.85;x.a=angle(x,x===a?b:a);x.shout='';x.motion=0;changeNeed({social:4},x)}peerTurn65();
''')
section(1654,'let talk=b.end-worldTime>2.2;',"\n}\nfunction respondHello", """const i=peerIndex65(b);screenLabel(i===1?b.b:b.a,2.32,b.words[i],b.warm?'#ffce93':'#ff9988','',null,22)}""")
edit(1654,'if(friendsScan<=0){friendsScan=rnd(12,21);friendExchange()}', 'if(friendBanner)peerTurn65();if(friendsScan<=0){friendsScan=rnd(12,19);friendExchange()}')
edit(1654,'if(a===p||unavailable(a)||a.noContact||a.memory', 'if(a===p||peerTalking65(a)||journeys65.has(a)||unavailable(a)||a.noContact||a.memory')
edit(1654,'walkTarget=null;friendBanner=null;', 'walkTarget=null;clearPeer65();')