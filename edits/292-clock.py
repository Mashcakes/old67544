# Alarm clock is local hardware. Appointments remain backed by Calendar.
after(941,part('wake292.js'))
after(1573,part('clock292.js'))
edit(1580,'function readPhonePrefs(x){return {','function readPhonePrefs(x){return {alarms292:load292(x?.alarms292),')
edit(1573,'</button></div><div class="between"><h3>Calendar alerts','</button></div>${clockList292(u)}<div class="between"><h3>Calendar alerts')
edit(1573,"t.repeat?' · '+repeat227[t.repeat]", "t.repeat?' · '+pattern291(t)")
edit(1576,"const n=upcoming272()[0];if(!n)return null;", "const n=upcoming272()[0],a=next292();if(a&&(!n||a.at<n.at))return {from:a.at,date:forDay(a.at),label:a.row.name,info:'Clock alarm',l:null};if(!n)return null;")
edit(1576,'function addEvents227(n,add){','function addEvents227(n,add){\n days292(n,add);')
edit(1580,"alarm273?' · '+esc(alarm273.label)", "alarm273?' · '+short227(forDay(alarm273.from))+' · '+esc(alarm273.label)")
edit(1576,'body=tools291(day)+`<div class="between"><h3>Upcoming alerts', 'body=tools291(day)+alarmLink292()+`<div class="between"><h3>Upcoming alerts')
edit(1576,"if(!list.length)body+=`<div class=\"empty272", "if(!list.length&&!next292())body+=`<div class=\"empty272")
edit(1267,'G.h+=dt;if(G.pawn249', 'G.h+=dt;if(G.modern?.phones?.[G.modern.phone]?.alarms292?.length)tick292(dt);if(G.pawn249')
edit(1889,"const part=q.duration*q.elapsed/q.total-(q.rested||0);if(part<.25&&!done||part<=0)return;", """let part=q.duration*q.elapsed/q.total-(q.rested||0);if(part<=0)return;
 const alarm=G.modern.phones[G.modern.phone]?.alarms292?.length&&ready292()?next292():null;
 const wake=alarm&&alarm.at<=now()+part+1e-8;
 if(wake)part=Math.max(0,alarm.at-now());else if(part<.25&&!done)return;""")
edit(1889,'q.rested=(q.rested||0)+part;advance(part,p)','q.rested=(q.rested||0)+part;advance(part,p);return !!wake')
edit(1889,"if(q.option==='use'&&['bed','bed2','sofa'].includes(q.k))restIncrement(q,f,done);", "if(q.option==='use'&&['bed','bed2','sofa'].includes(q.k)&&restIncrement(q,f,done)&&p.q[0]===q)return abort();")
edit(515,'aria-atomic="true"></div></div>', 'aria-atomic="true"></div><div id="wake292" aria-live="polite" hidden></div></div>')
edit(3012,'if(!G||!playing)return;if(live134())', 'if(!G||!playing)return;showWake292();if(live134())')
edit(3066,'if(b.dataset.key!==undefined)handleKey(b.dataset.key);',"if(b.dataset.wake292)return answer292(b.dataset.wake292);if(b.dataset.key!==undefined)handleKey(b.dataset.key);")
edit(1441,"if(u.id==='exchange268')", "if(u.id==='clock292'&&$('tone292'))bind292();if(u.id==='exchange268')")
edit(700,"else if(k==='bell135')", """else if(k==='rise292'||k==='pulse292'){
  const tune=k==='rise292'?[523,659,784,1047]:[790,790,990,990];
  tune.forEach((f,i)=>note(f,f,k==='rise292'?.39:.13,k==='rise292'?'sine':'triangle',.128*(opt.ui221??1),i*.165))
 }
 else if(k==='bell135')""")
edit(286,'</style>',part('clock292.css')+'\n</style>')
