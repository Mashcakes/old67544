# More changes the reply choices, not the conversation, UI stack, actor,
# clock or camera. The old relationship sheet is now an explicit destination.
edit(1654,'function dialogueActions(){return dialogue?.choices.map',part('threads59.js')+'\nfunction dialogueActions(){return (dialogue?.more59?.rows||dialogue?.choices)?.map')
edit(1654,'d.line=line;d.choices=answers;', 'd.more59=null;d.line=line;d.choices=answers;')
edit(1654,"if(cmd==='topics'||cmd==='closer')", """if(cmd==='more'||cmd.startsWith('page59:'))return browse59(d,cmd);
 if(d.more59){d.more59=null;if(cmd!=='sheet59')d.offer=null}
 if(cmd==='request59'){
  if(d.busy||!d.known||a.ride||p.ride||G.heat||G.rideJob)return endDialogue('Now’s not a good time.');
  endDialogue();openRides('lift',null,{resident:a.id});return
 }
 if(cmd==='study59'||cmd==='give59'){
  const lesson=cmd==='study59';if(d.phone||!d.known||d.busy||lesson&&d.r.trust<25||!lesson&&!gift59(a))return showTopics(d);
  endDialogue();socialRoutine({id:a.id},lesson?'teach':'gift',a,d.r);return
 }
 if(cmd==='topics'||cmd==='closer')""")
edit(1654,"if(cmd==='more'){\n  const arg=", "if(cmd==='sheet59'){\n  const arg=")
edit(1654,'d.said=words[cmd]||label;', 'd.said=words[cmd]||ask59(d,cmd)||label;')
edit(1654,"if(key==='campaign'&&friend){", "if(key.startsWith('ask59:')){({line,answers,gain,tagline,tone,memory}=answer59(d,key,repeat))}\n else if(key==='campaign'&&friend){")
edit(1654,"if(d.round>=10||a.bio?.battery<8||d.busy&&d.round>=2)answers=[['Until next time','bye'],['More','more']];", "if(d.round>=10||a.bio?.battery<8||d.busy&&d.round>=2){answers=[['Until next time','bye']];tone='boundary';if(!line.endsWith('!'))line+=' I should get going.'}")
edit(1654,'if(elapsed>7.5&&!d.next', 'if(elapsed>7.5&&!d.more59&&!d.next')
edit(1654,'<button data-chat="more" aria-label="More interactions">More</button>', '''<button data-chat="more" aria-label="${d.more59?'Back to replies':'More interactions'}" aria-expanded="${!!d.more59}">${d.more59?'Back':'More'}</button>''')
edit(1654,'</p><footer>${options', '</p>${tabs59(d)}<footer>${options')
edit(1654,'d.next||d.choices.some(v=>v[1]===b.dataset.chat)', 'd.next||!d.more59&&d.choices.some(v=>v[1]===b.dataset.chat)')
edit(3037,"if(dialogue&&k==='escape'){endDialogue();return}","if(dialogue&&k==='tab'){if(!dialogue.next&&dialogue.tone!=='boundary')browse59(dialogue,dialogue.more59?'page59:'+(dialogue.more59.index+1):'more');return}if(dialogue&&k==='escape'){if(dialogue.more59)browse59(dialogue,'more');else endDialogue();return}")
edit(1547,'The phone includes an app search.', 'In a live conversation, More (Tab) switches between extra replies. E, R and V answer, Esc returns to the previous choices. Use Details for the full paused contact sheet. The phone includes an app search.')
edit(286,'</style>',part('threads59.css')+'\n</style>')