# The phone's existing line still receives city mail, calendar links and
# resident replies. Drafts, pins and relay permission belong to the device.
edit(1579,'function loadMachine(x,pc){return {','function loadMachine(x,pc){return {chat305:load305(x?.chat305,pc),')
edit(1078,"out:!!m?.out,read:!!m?.read,", "out:!!m?.out,read:!!m?.read,...stamp305(m),")
edit(1577,'G.messages.filter(v=>!v.read).length','unread305()')
edit(1580,'const unread=G.messages.filter(a=>!a.read).length,night=', 'const unread=unread305(),night=')
edit(1580,"menu.Transit=['rail280'", "menu.messages=['mail','Messages',fruit?'#249d67':'#2479cf','messages'];\n menu.Transit=['rail280'")
edit(1580,'function threadLink(a){',part('native305.js')+'\n'+part('texting305.js')+'\nfunction threadLink(a){')
edit(1580,"()=>show('thread',{from:a.f.name})", "()=>openThread305(a)")
# Keep the original eligibility, reply scheduler and old check-in keys.
section(1580,'function sentText(a,t){','const checkIns=', '')
section(1580,'function textResident(a,kind){','function checkReplies(){','')
edit(1580,"const close=r.trust>25,kind=v.kind==='kind',shared=", "const typed=readBy305(a,v),close=r.trust>25,kind=v.kind==='kind',shared=")
edit(1580,"if(r.tension>24){line='I could use a little space right now.';r.giveSpace=now()+12}else if(!low||kind){", """line=personal305(a,typed,low,like)||line;
  const cooldown='chat305_'+p.id+'_'+a.id;
  if(r.tension>24){line='I could use a little space right now.';r.giveSpace=now()+12}else if((!low||kind)&&!(G.cool[cooldown]>now())){G.cool[cooldown]=now()+3;""")
edit(1580,"msg(a.f.name,line);toast('Message · '+shortName(a),'var(--blue)')", """msg(a.f.name,line);Object.assign(G.messages.at(-1),{owner305:p.id,peer305:a.id});saveTimer=38;
  if(!focusOnPhone()&&!(handUnit().data.quiet287&&linked287())&&signal305()&&!tagged305(handUnit(),'quiet',a.f.name))toast('Message · '+shortName(a),'var(--blue)')""")
section(1580,'V.messages=o=>{','// Reserving an order reduces real branch stock.',part('mail305.js'))
edit(1444,"u.id==='messages'||u.id==='venues232'", "u.id==='messages'||u.id==='thread'||u.id==='venues232'")
after(1444,"if(u.id==='thread'||u.id==='messages')bind305(u);")
edit(1551,'<h2>Computers</h2><p>Your active phone', '''<h2>Messages</h2><p>Tap the pen to choose a resident you know. Write a message or use a suggestion. The + opens photos and public map pins. Open a conversation to pin it or silence its alerts. People can be at work, asleep or taking space. Replies arrive as city time passes. Drafts stay on this device.</p><p>On a computer, open Messages and link your active phone to relay personal texts. MacFruit pairs with FruitOS, Chroma and Fernix with DroidOS, and WinBox with either. Only city notices are visible without a live connection. A paired phone must be charged and on your line.</p><h2>Computers</h2><p>Your active phone''')
edit(286,'</style>',part('native305.css')+'\n'+part('mail305.css')+'\n</style>')
