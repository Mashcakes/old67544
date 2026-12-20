# Use the room's existing queue. A project isn't an instant inventory action;
# the same work surface has to be usable at the end of the job.
before(1971,part('bench240.js'))
edit(1889,"const actionDescription=f=>f.k==='stove'", "const actionDescription=f=>f.k==='bench'&&atShelf()?'Workbench projects':f.k==='stove'")
after(1895,"if(f.k==='bench'&&option==='use'&&atShelf()&&!auto)return show('bench240',{f});")
edit(1931,"if(k==='bench'){skill('mechanic',.7);addItem('parts');toast('Recovered a spare part.')}","if(k==='bench'){skill('mechanic',.47);toast('Practiced on the workbench.')}")
edit(1889,"if(q.live?.project124&&!other)","if((q.live?.project124||q.live?.bench240)&&!other)")
edit(1889,"else if(m.kind==='bench124')projectProp124(m,f);", "else if(m.kind==='bench124'&&!p.q[0]?.live?.bench240)projectProp124(m,f);")
edit(2684,"if(k==='stereo'||k==='phone'||k==='bench')", "if(k==='bench')worktop240(f,pos,location200);else if(k==='stereo'||k==='phone')")
# Bind a ticket to the site and day, not a fresh random roll after a reload.
# Reuse the existing break, shift handoff, payroll and performance logic.
before(2049,part('tickets240.js'))
edit(1636,'jobInfo()+clockPreview159(j,ok)+', 'jobInfo()+clockPreview159(j,ok)+(ok?ticketPreview240(L[j.id]):\'\')+')
edit(2049,'</div>${tasks.map((t,i)=>','</div>${ticketPreview240(l)}${tasks.map((t,i)=>')
edit(2049,'if(fast){closeAll();advance(total);endFloor(state)}else floorStep(state)', 'if(fast){closeAll();advance(total);endFloor(state)}else{setTicket240(state);floorStep(state)}')
edit(2049,' const [target,title,motion,detail,yes,no,first,second]=s.tasks[s.index]', ' if(s.order240)ticketStep240(s);\n const [target,title,motion,detail,yes,no,first,second]=s.tasks[s.index]')
edit(2049,' const duration=s.total/s.tasks.length-', ' if(s.order240)station240(s,v,f);\n const duration=s.total/s.tasks.length-')
edit(2049,'}s.time+=duration;s.team+=v.answer===1?1:0;s.index++;', '''}else if(s.order240)s.calls.push(v.answer??-1);
  s.time+=duration;
  if(s.order240&&!s.career)s.team+=Number(v.answer===s.order240.keys[s.index]);
  else if(!s.order240||s.index!==1)s.team+=v.answer===1?1:0;
  s.index++;''')
edit(2049,'if(!validFloor(s))return;s.done=true;', 'if(!validFloor(s))return;s.done=true;\n if(s.order240)closeTicket240(s);')
edit(1648,"b.last=(s?.calls.length===3?", "b.last=(s?.order240?s.order240.name+' · ':'')+(s?.calls.length===3?")
edit(1550,'<h2>Cooking at home</h2>', '<h2>Workbench</h2><p>Place a workbench at home in Build &amp; Buy. Salvage scrap once per household each day. Turn spare parts into a vehicle repair kit or a bookcase, or recover parts from a kit. Work from your bag and home shelves. New furniture goes into storage, ready to place.</p><h2>On the floor</h2><p>Check the ticket at the diner, bistro or repair shop. Your decisions affect the handoff and bonus. Finish a kitchen ticket with three good decisions to learn that recipe at home. Workplace supplies are separate.</p><h2>Cooking at home</h2>')
edit(286,'</style>',part('bench240.css')+'\n</style>')
