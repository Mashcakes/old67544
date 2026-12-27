# Never silently choose the legacy pause menu because the speaker is busy,
# seated or out of reach. The explicit Live conversations preference remains.
after(1654,part('turns544.js'))
edit(1434,"['talk','ambient','hello'].includes(id)&&tryDialogue(id,arg)","['talk','ambient','hello'].includes(id)&&openTurn544(id,arg)")
edit(1654,'opt.liveChat===false||!playing||p.q.length||inFacility()', 'opt.liveChat===false||!playing||blocked544()||inFacility()')
edit(1654,'d.owner!==p.id||p.q.length||p.lot!==d.lot', 'd.owner!==p.id||blocked544()||p.lot!==d.lot')
edit(1654,'p.lot!==sceneLot(a)||dist(a,p)>8.2','p.lot!==sceneLot(a)||dist(a,p)>7.5')
edit(1654,'!a.seated)a.a=angle(a,p);p.a=angle(p,a);d.yaw=', '!a.seated)a.a=angle(a,p);if(!seat244()&&!bench413())p.a=angle(p,a);d.yaw=')
edit(1654,'if((!runAnim||runAnim<.2)&&!d.lead78)', 'if(!seat244()&&!bench413()&&(!runAnim||runAnim<.2)&&!d.lead78)')
edit(1654,'return mayFlirt(d)&&!d.walk&&!a.ride&&!a.seated', 'return mayFlirt(d)&&!p.q.length&&!d.walk&&!a.ride&&!a.seated')
edit(1654,"if(cmd==='walk'){if(d.phone", "if(cmd==='walk'){if(bench413())up413(bench413());if(d.phone")
edit(1889,' if(!nearby(a,12)||a.seated||unavailable(a))return toast(', ''' if(seat244())stand198();else if(bench413())up413(bench413());
 if(!nearby(a,12)||a.seated||unavailable(a))return toast(''')
edit(1889,'${seatTools315(f)}${tile(\'book\',\'Books\'', "${neighbors544()}${seatTools315(f)}${tile('book','Books'")
# Walk the normal collision-checked route to speak across a room. The
# intent lives on the destination only: direct movement cancels the walk.
edit(2969,'stands409=walkTarget.stands409;walkTarget=', 'stands409=walkTarget.stands409,speaker544=walkTarget.tap314?.speaker544;walkTarget=')
edit(2969,'else if(stands409)atAisle409(stands409);', 'else if(speaker544)arrive544(speaker544);else if(stands409)atAisle409(stands409);')
edit(1866,'const end=coords(t);walkTarget=null;stride113=null;', 'const end=coords(t);if(retry&&t.speaker544)end.speaker544=t.speaker544;walkTarget=null;stride113=null;')
# Keep questions and actual voiced replies together. A muted or unavailable
# speaker never holds up the simulation, nor does a stalled speech backend.
edit(719,'return {init,volume,play,tick,cue440,',"return {init,volume,play,tick,reply544:d=>utter133?.scope===d&&utter133?.channel==='player',cue440,")
edit(1654,'if(d.next&&worldTime>=d.next.when)return dialogueResult(d,d.next.cmd);', 'if(d.next&&worldTime>=d.next.when&&(elapsed>=6.8||!Sound.reply544(d)))return dialogueResult(d,d.next.cmd);')
edit(1654,'d.said=phrases250[cmd]', 'd.said=question544(d,cmd)||phrases250[cmd]')
edit(1654," if(repeat)return {line:'We just talked about that."," if(key==='ask59:moment'||key.startsWith('ask59:memory'))return remember544(d,key,repeat);\n if(repeat)return {line:'We just talked about that.")
s544=src[1653];a544=s544.index("  case 'moment':{",s544.index('function answer59('));b544=s544.index("  case 'space':{",a544)
line(1654,s544[:a544]+s544[b544:])
edit(1654,'${ic(icon,12)} ${esc(meta)}</small></div><button data-chat="topics"', '${ic(icon,12)} <span>${esc(meta)}</span></small></div><button data-chat="topics"')
edit(1654,'<button data-chat="topics" aria-label="Conversation topics">Topics</button><button data-chat="more"', '<button ${d.next||d.tone===\'boundary\'?\'hidden\':\'\'} data-chat="topics" aria-label="Conversation topics">Topics</button><button ${d.next||d.tone===\'boundary\'?\'hidden\':\'\'} data-chat="more"')
edit(1475," values:['Characters'", " turns544:['Conversations','chat','Live replies, voices & shared memories','two way dialogue social memories voice talk live chat player answers contacts',turns544],\n values:['Characters'")
edit(286,'</style>', '#dialogue header button[hidden]{display:none}#dialogue header small span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#dialogue header small svg{flex-shrink:0}\n</style>')
