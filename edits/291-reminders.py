# Extend household calendar records instead of creating a second notification
# queue. A checked occurrence isn't a series cancellation or a deleted date.
after(941,part('repeat291.js'))
edit(941,"'Monthly','Yearly'],leads227=[-1,0,10,30,60,1440]", "'Monthly','Yearly','Custom weeks','Every other day'],leads227=[-1,0,5,10,15,30,60,120,1440]")
edit(941,'...planLinks272(t),id,name,day','...planLinks272(t),...read291(t,day),id,name,day')
edit(941,'repeat:int(t.repeat,0,0,5)','repeat:int(t.repeat,0,0,7)')
edit(941,'if(n<t.day||t.end&&n>t.end||t.omit.includes(n))', 'if(n<t.day||n>100000||t.end&&n>t.end||t.omit.includes(n)||t.done291?.includes(n))')
edit(941,'if(t.repeat===1)return true;', '''if(t.repeat===6)return custom291(t,n);
 if(t.repeat===7)return (n-t.day)%2===0;
 if(t.repeat===1)return true;''')
before(1576,part('lists291.js'))
edit(1576,'if(t.repeat>=4){','if(t.repeat===4||t.repeat===5){')
edit(1576,'first+7*(t.omit.length+2)','first+(t.repeat===6?7*(t.every291||1):7)*(t.omit.length+(t.done291?.length||0)+2)')
edit(1576,'i<=t.omit.length+1;i++','i<=t.omit.length+(t.done291?.length||0)+1;i++')
edit(1576,'const details=[t.repeat?repeat227[t.repeat]:', 'const details=[t.task291?listNames291[t.list291]:\'\',t.repeat?pattern291(t):')
edit(1576,"add('remind:'+t.id,t.name,t.clip?'file':'calendar'", "add('remind:'+t.id,t.name,t.task291?'check':t.clip?'file':'calendar'")
edit(1576,"return e&&t.from>now()?btn(e.lead<0?", "if(e?.task291)return btn('Complete',()=>check291(e,day),'small bell272',false,'check');\n  return e&&t.from>now()?btn(e.lead<0?")
edit(1576,'body=`<div class="between"><h3>Upcoming alerts</h3>', '''body=tools291(day)+`<div class="between"><h3>Upcoming alerts</h3>''')
edit(1576,'body=`<div class="week272">','body=tools291(day)+`<div class="week272">')
edit(1576,'if(original)e.clip=original.clip;', '''if(original)e.clip=original.clip;
 const task=!!(original?.task291||!original&&o.task291);
 if(task&&!original){e.lead=0;e.span=1;e.list291=o.list291||0}''')
edit(1576,"if(!name)return err('Enter an event name.');","if(!name)return err(task?'Enter a reminder.':'Enter an event name.');")
edit(1576,'const entry={id:one?data.serial+1:', '''const custom=repeat===6?form291():{};
  if(repeat===6&&!custom.mask291)return err('Choose at least one day of the week.');
  const entry={...custom,...(task?{task291:true,list291:+$('list291').value,high291:$('high291').checked,done291:one?[]:original?.done291||[]}:{}),id:one?data.serial+1:''')
edit(1576,'  if(!force){\n   // Check the next week', '''  if(repeat===6&&!occurs227(entry,next)&&(!original||day!==original.day||end!==original.end))return err('No selected weekday falls in this date range.');
  if(!force&&!task){
   // Check the next week''')
edit(1576,"if(t.key==='birthday'||t.key==='memory')", "if(t.key==='birthday'||t.key==='memory'||t.key.startsWith('remind:')&&data.events.find(v=>'remind:'+v.id===t.key)?.task291)")
edit(1576,'const fields=`<div class="inputs227"><label>Title<input id="what227"','const fields=`<div class="inputs227"><label>${task?\'Reminder\':\'Title\'}<input id="what227"')
edit(1576,"<label>Starts<input id=\"hour227\"", "<label>${task?'Due':'Starts'}<input id=\"hour227\"")
edit(1576,"${select('span','Duration'", "${task?'<input id=\"span227\" type=\"hidden\" value=\"1\">'+select('list','List',listNames291.map((v,i)=>[i,v]),e.list291||0).replace('list227','list291'):select('span','Duration'")
edit(1576,"['None','At start','10 min before','30 min before','1 hour before','1 day before'][i]", "['None',task?'When due':'At start','5 min before','10 min before','15 min before','30 min before','1 hour before','2 hours before','1 day before'][i]")
edit(1576,'  ${where}<label>Notes<textarea id="info227"', '''  ${pickDays291(e,one)}${task?`<label class="flag291"><input id="high291" type="checkbox" ${e.high291?'checked':''}>High priority</label>`:''}
  ${where}<label>Notes<textarea id="info227"''')
edit(1576,"'Delete series':'Delete event'", "'Delete series':task?'Delete reminder':'Delete event'")
edit(1576,"return panel(original?'Event details':'New event',long227(","return panel(task?original?'Reminder details':'New reminder':original?'Event details':'New event',long227(")
edit(1576,"const sync=()=>{$('ends227').hidden=", "const sync=()=>{$('custom291').hidden=+$('repeat227').value!==6||!!current().arg.one232;$('ends227').hidden=")
edit(1576,"if(own(draft,el.id))el.value=draft[el.id];\n  el.oninput=()=>{draft[el.id]=el.value;sync()}","const prop=el.type==='checkbox'?'checked':'value';\n  if(own(draft,el.id))el[prop]=draft[el.id];\n  el.oninput=()=>{draft[el.id]=el[prop];sync()}")
edit(1577,"['calendar','Calendar',()=>show('calendar',{})]", "['calendar','Calendar',()=>show('calendar',{})],['check','Reminders',()=>show('lists291')]")
edit(1580,"'Transit','Jotpad','Daybreak','Cloud'];", "'Transit','Jotpad','Daybreak','Cloud','Reminders'];")
edit(1579,"'Transit','Driver mode'].includes(n)","'Transit','Driver mode','Reminders'].includes(n)")
edit(1579,'const terms151={',"const terms151={Reminders:'tasks reminders planner checklist alarm due lists repeat calendar',")
edit(1579,"appTitle151=k=>k==='Photos'", "appTitle151=k=>k==='Reminders'&&handUnit().model.os==='droid'?'Tasks':k==='Photos'")
edit(1579,'const marks151={', '''const marks151={Reminders:['#fff','#e7eefb','<path d="M19 12h21M19 24h21M19 36h21" stroke="#7989aa" stroke-width="2"/><g fill="none" stroke-width="2.4"><circle cx="10" cy="12" r="4" stroke="#0098ff"/><circle cx="10" cy="24" r="4" stroke="#fe8013"/><circle cx="10" cy="36" r="4" stroke="#a054fb"/></g><circle cx="10" cy="12" r="2" fill="#0098ff"/>'],''')
edit(1580,"const appViews83=new Set([", "const appViews83=new Set(['lists291',")
edit(1580,"calendar:['calendar','Calendar','#cf4759','calendar']", "calendar:['calendar','Calendar','#cf4759','calendar'],lists291:['check','Reminders','#387dc6','lists291']")
edit(1580,"days[(G.day-1)%7]+' · Agenda'", "(next?dateLabel237(forDay(next.from),u):days[(G.day-1)%7])+' · Agenda'")
edit(286,'</style>',part('lists291.css')+'\n</style>')
