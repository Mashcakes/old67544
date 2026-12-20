# The sheet is another view of the live reply choices, not a second social
# engine. Keep the speaker, idle timer, boundaries and invitation intact.
after(1654,part('initiative78.js'))
edit(1654,'title="Open full interaction sheet · pauses the game"','title="All interactions · stay in conversation"')
edit(1654,"if(cmd==='more'||cmd.startsWith('page59:'))return browse59(d,cmd);", """if(cmd==='sheet59'||cmd.startsWith('section78:'))return sheet78(d,cmd);
 if(cmd==='more'||cmd.startsWith('page59:')){d.sheet78=null;return browse59(d,cmd)}
 if(d.sheet78){d.sheet78=null;if(!d.choices.some(row=>row[1]===cmd))d.offer=null}
 if(cmd.startsWith('act78:'))return activity78(d,cmd.slice(6));""")
section(1654," if(cmd==='sheet59'){", " if(cmd==='office'||cmd==='services')", '')
edit(1654,"if(cmd==='walk'){d.walk=true;", "if(cmd==='walk'){if(d.phone||d.busy||!d.known||a.seated||p.lot||d.r.giveSpace>now())return;d.walk=true;")
edit(1654,'d.said=playerLine65', 'd.said=words78[cmd]||playerLine65')
edit(1654,"if(key==='story65'||key.startsWith('reply65:')", "if(key.startsWith('say78:')){({line,answers,gain,love,tagline,tone,memory}=response78(d,key.slice(6),repeat))}\n else if(key==='story65'||key.startsWith('reply65:')")
edit(1654,"if(canSuggest(a)&&r.trust>=19){const m=makeOffer", "if(initiate78(d))return true;\n if(canSuggest(a)&&r.trust>=19){const m=makeOffer")
edit(1654,"if(!d.phone&&!d.walk&&!p.lot&&r.trust>=15&&a.need.energy>25)return ask('I’ve got a little time before I head back. Walk with me?',[['Walk together','walk'],['Stay here','share'],['Maybe later','bye']]);", '')
edit(1654,"if(friend&&tone!=='boundary'&&gain&&!repeat&&d.round>=2&&['yes','kind','joke','news','share','day'].includes(key)&&(readyTogether(d)||d.round>=3)&&theirTurn(d))return;", """if(friend&&G.flags.autonomy&&!repeat&&tone!=='boundary'&&!d.busy&&!d.offer&&!(r.giveSpace>now())&&gain){
  if((key==='flirt'||key==='say78:encore')&&romance&&!d.askedBack&&initiate78(d,true))return;
  if(['yes','kind','joke','news','share','day','ask59:music','ask59:place','ask65:me','ask65:you'].includes(key)&&d.round>=(r.trust>=14?2:3)&&theirTurn(d))return
 }""")
edit(1654,'d.askedBack=true;\n const ask=', 'if(!G.flags.autonomy)return false;d.askedBack=true;\n const ask=')
edit(1654, "if(elapsed>27||", "if(elapsed>(d.sheet78?52:31)||")
edit(1654,"if(elapsed>7.5&&!d.choices.some(v=>v[1].includes('65:'))", "if(elapsed>(d.sheet78?10:7.5)&&!d.choices.some(v=>v[1].includes('65:')||v[1].startsWith('say78:'))")
edit(1654,"if(!a.seated&&!d.busy&&gap>(follow?2.05:2.6)","if(!gesture78(d,dt,gap,follow)){\n  if(!a.seated&&!d.busy&&gap>(follow?2.05:2.6)")
edit(1654,"if(!runAnim||runAnim<.2)p.a+=ad(p.a,angle(p,a))*Math.min(1,dt*6);", "}\n  if((!runAnim||runAnim<.2)&&!d.lead78)p.a+=ad(p.a,angle(p,a))*Math.min(1,dt*6);")
edit(1654,"d.more59=null;d.line=line;", "if(tone==='boundary')d.sheet78=null;d.more59=null;d.line=line;")
edit(1654,'${tabs59(d)}<footer>', '${d.sheet78?sheetBody78(d):tabs59(d)}<footer>')
edit(1654,'${d.more59?\'Back to replies\'', '${d.sheet78?\'Back to replies\':d.more59?\'Back to replies\'')
edit(1654,'aria-expanded="${!!d.more59}">${d.more59?', 'aria-expanded="${!!(d.more59||d.sheet78)}" ${d.sheet78?\'data-sheet-back\':\'\'}>${d.sheet78||d.more59?')
edit(1654,'if(b.dataset.chat)chooseLine(b.dataset.chat);else dialogueActions()', "if(b.hasAttribute('data-sheet-back'))sheet78(d,'sheet59');else if(b.dataset.chat)chooseLine(b.dataset.chat,b.textContent);else dialogueActions()")
edit(1654,"!d.more59&&d.choices.some(v=>v[1]===b.dataset.chat)","!d.more59&&!d.sheet78&&d.choices.some(v=>v[1]===b.dataset.chat)")
edit(3037,"if(dialogue&&k==='tab'){", "if(dialogue?.sheet78&&(k==='escape'||k==='tab')){sheet78(dialogue,k==='escape'?'sheet59':'section78:'+mod(dialogue.sheet78.index+1,groups78(dialogue).length));return}if(dialogue&&k==='tab'){")
edit(1434,"&&!arg.sheet&&tryDialogue(id,arg))return;", "&&tryDialogue(id,arg)){if(arg.sheet&&dialogue)sheet78(dialogue,'sheet59');return}")
edit(1547,'Use Details for the full paused contact sheet.', 'Details opens all interactions without interrupting the conversation. When a friend takes the lead you can answer, decline or change the subject. Walk beside them or let them set the pace.')
edit(1496,"function routinePose(){", "function routinePose(){\n if(closePose78(p))return 'close78';")
edit(2432,'function socialPose(a){', "function socialPose(a){if(closePose78(a))return 'close78';")
edit(2554,"if(sportRig68){leanPose+=", "if(act==='close78'){const t=affection78();leanPose+=t*.198;roll+=t*.056}\n if(sportRig68){leanPose+=")
edit(2554,"if(act==='round53')clubHands53", "if(act==='close78'){const t=affection78();elbow[2]-=t*.16;hand[2]-=t*.286;hand[1]+=t*.28;hand[0]*=1+t*.24}\n  if(act==='round53')clubHands53")
edit(286,'</style>',part('conversation78.css')+'\n</style>')