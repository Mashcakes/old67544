# The Reminders and Tasks clients use existing diary entries. Subtask ticks
# belong to one occurrence, not the entire recurrence, and never ring twice.
after(941,part('checklist318.js'))
edit(941,'extra.task291=true;extra.high291=','Object.assign(extra,read318(t));extra.task291=true;extra.high291=')
edit(941,'int(t.list291,0,0,listNames291.length-1)','int(t.list291,0,0,listNames291.length+7)')
edit(941,'return {time308:read308(x?.time308),', '''const lists318=arr(x?.lists318).slice(0,8).map(v=>text(v,'',30)||'Reminders');
 for(const t of events)if(t.task291&&t.list291>=listNames291.length+lists318.length)t.list291=0;
 return {lists318,time308:read308(x?.time308),''')
edit(1579,'return {hide317:int(x?.hide317,0,0,63),','return {sort318:int(x?.sort318,0,0,2),hide317:int(x?.hide317,0,0,63),')
edit(1580,"const appViews83=new Set([", "const appViews83=new Set(['label318',")
section(1576,'V.lists291=o=>{','const supervised219=',part('tasks318.js'))
edit(1576,"listNames291[t.list291]", "lists318()[t.list291]")
edit(1576,"listNames291.map((v,i)=>[i,v])", "lists318().map((v,i)=>[i,esc(v)])")
edit(1576,'e.list291=o.list291||0}', 'e.list291=o.list291||0;e.high291=!!o.high318}')
edit(1576,"if(prev?.id==='calendar')prev.arg.day=d;", "if(prev?.id==='calendar')prev.arg.day=d;if(prev?.id==='lists291'&&!original&&d){const a=prev.arg;a.find317='';a.offset317=0;if(a.tab==='Done'||a.tab==='Today'&&d>G.day||a.tab==='Flagged'&&!$('high291')?.checked)a.tab='All';if(a.list>=0)a.list=+$('list291').value}")
edit(1576,'done291:one?[]:original?.done291||[]', 'done291:one?[]:original?.done291||[],...write318(original,one,o.day,day)')
edit(1576,"if(!name)return err(task?", "if(task){const lines=lines318();if(lines.length>12||lines.some(v=>v.length>72))return err('Use up to 12 subtasks, 72 characters per line.')}\n  if(!name)return err(task?")
edit(1576,'${where}<label>Notes<textarea id="info227"','${where}${task?stepsEditor318(e,o):\'\'}<label>Notes<textarea id="info227"')
edit(1576,'id="what227" maxlength="54" value="${esc(e.name)}" autocomplete="off" placeholder="What’s happening?"','id="what227" maxlength="54" value="${esc(e.name)}" autocomplete="off" placeholder="${task?\'Reminder title\':\'Event title\'}"')
edit(1576,"if(done)t.done291=t.done291.filter(d=>d!==n);", "if(done){t.done291=t.done291.filter(d=>d!==n);if(t.ticks318)delete t.ticks318[n]}")
edit(1576,"t.done291.push(n);t.done291=t.done291.slice(-96)","t.done291.push(n);t.done291=t.done291.slice(-96);if(t.ticks318)delete t.ticks318[n]")
edit(1551,'Planner on a phone or computer finds openings', 'In Reminders (Tasks on Droid), make a list with the folder button. Add subtasks on separate lines. Check the parent to finish this occurrence; Done can reopen it. Use Plan to reserve a time. Planner on a phone or computer finds openings')
edit(286,'</style>',part('tasks318.css')+'\n</style>')
