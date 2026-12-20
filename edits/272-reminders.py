# The schedule is a reference, not an automatic subscription. Store a
# player's alarm on its source, with the existing calendar serial/receipt.
edit(941,'events.push({id,name,day,minute:',"events.push({...planLinks272(t),id,name,day,minute:")
edit(941,'lead:leads227.includes(t.lead)?t.lead:0','lead:leads227.includes(t.lead)?t.lead:-1')
edit(941,'for(const v of pending.sort((a,b)=>a.at-b.at||a.t.id-b.t.id))notice227(v.t,v.n,v.at)', '''for(const v of pending.sort((a,b)=>a.at-b.at||a.t.id-b.t.id)){
  if(liveAlert272(v.t,v.at))notice227(v.t,v.n,v.at);else v.t.sent=v.n
 }''')
edit(941,"const meta232={name:t.name", "const meta232={alarm272:!!t.slot272,name:t.name")
# Use the existing short-lived, bounded toast queue. Focus and the per-device
# preview setting do not remove the dated receipt in Messages.
edit(729,"$('toast').append(m);", "placeToast272(m)\n}\nfunction placeToast272(m){\n $('toast').append(m);")
edit(941,"if(phone.charge>=1&&!phone.focus&&!p.ward&&!isBroadcast43()&&!liveMatch())toast(label,'#84dabe')", "if(!watching&&phone.calendar272!==false&&phone.charge>=1&&!phone.focus&&!(phone.found121>now())&&!p.ward&&!isBroadcast43()&&!liveMatch())preview272(t,n,at)")
edit(1580,'badges170:x?.badges170!==false', 'calendar272:x?.calendar272!==false,badges170:x?.badges170!==false')
edit(1580,"toggle('badges170','App badges','mail',pink)","toggle('badges170','App badges','mail',pink)+toggle('calendar272','Calendar previews','calendar',blue)")
edit(1580,'Quiet mode silences casual greetings and low battery notices. Turning off badges hides counts without reading your messages.', 'Calendar previews appear only for alerts you set. Quiet mode hides them. You can still read them in Messages. Turning off badges hides unread counts.')
edit(1187,'G.day++;G.h=0;G.dayCrime=false;', '''G.day++;G.h=0;G.dayCrime=false;
if(G.diary227.events.length)G.diary227.events=G.diary227.events.filter(e=>!(e.slot272||e.request273)||e.day>=G.day);''')
edit(1576,'return {meta232:{name:text(v.name', 'return {meta232:{alarm272:!!v.alarm272,name:text(v.name')
edit(1576,"${plannerClock227(start)} – ${plannerClock227(finish)}${finish>=24?' (+1)':''}","${plannerClock227(start)}${r.alarm272?'':' – '+plannerClock227(finish)+(finish>=24?' (+1)':'')}")
edit(1576,'function dailySlots(day){',part('reminders272.js')+'\nfunction dailySlots(day){')
edit(1576,"const open=()=>show('entry227',{id:t.id,day:n})", "if(t.slot272||t.request273&&t.owner!==p.id)continue;\n  const open=()=>show('entry227',{id:t.id,day:n})")
edit(1576,"const t=nextSlot(),when=t?forDay(t.from):G.day,day=Math.max(when,G.day);", "const t=nextSlot(),day=t?.date||G.day;")
section(1576," const time=t?.kind==='due'",' const order='," const time=t?short227(forDay(t.from))+' · '+plannerClock227(t.from):short227(G.day);")
section(1576,'function nextSlot(){','function skipRisks(','''function nextSlot(){
 const n=upcoming272()[0];if(!n)return null;
 return {from:n.at,date:n.date,label:n.t.name,info:'Calendar reminder',l:place232(n.t.place232)}
}''')
edit(1580,"t?.label||'No plans today'", "t?.label||'No reminders'")
edit(1580,'const badge=G.town.orders.filter(isReady).length,weather=', 'const badge=t?0:G.town.orders.filter(isReady).length,weather=')
edit(1580,"next?.label||'Nothing scheduled'", "next?.label||'No reminders'")
section(1573,'function clock238(u){',' const rows=alerts.sort', 'function clock238(u){\n const alerts=upcoming272();')
edit(1573,"show('entry227',{name:'Reminder'})", "show('entry227',{name:'Reminder',alert272:true})")
edit(1576,'lead:10,repeat:0,span:30,end:0,clip:o.clip||0', 'lead:o.alert272||o.clip?10:-1,repeat:0,span:30,end:0,clip:o.clip||0,place232:o.place232||\'\'')
edit(1576,"if(o.id&&!original)return panel('Calendar'", "if(original?.slot272)return alarm272(o,original);\n if(original?.request273)return visit273(o,original);\n if(o.id&&!original)return panel('Calendar'")
edit(1576,'function bindEntry227(){', "function bindEntry227(){\n if(!$('repeat227'))return;")
edit(1576,"let links='';if(l&&!past){", "let links=past?'':remind272(t,day);if(l&&!past){")
edit(1576,"const foot=btn('Plans',()=>show('plans'),'grow',false,'people')", "const foot=btn('Planning',()=>openPlanning272(n),'grow',false,'calendar')")
edit(1580,"const appViews83=new Set([", "const appViews83=new Set(['planning272','alarm272','visit273','route273',")
edit(1576,"<div class=\"calls219\">${on?link219('pin','Reporting office'", "<div class=\"calls219\">${due&&p===main()?link219('calendar','Plan check-in','Choose when to be reminded',()=>ask272(dailySlots(G.day).find(t=>t.key==='parole'),G.day)):''}${on?link219('pin','Reporting office'")
edit(1582,'${pendingReview()}${accountPanel()}', "${due219()&&p===main()?remind272(dailySlots(G.day).find(t=>t.key==='parole'),G.day):''}${pendingReview()}${accountPanel()}")
edit(1576,"const t=shiftSlot(j);if(!t)return '';", "const t=shiftSlot(j);if(!t)return '';const alarm=remind272(t,forDay(t.from));")
edit(1576,'if(t.from>now()+.00001)return `<div class="scheduled-link">', 'if(t.from>now()+.00001)return alarm+`<div class="scheduled-link">')
edit(1576,"return shiftReady(j)&&current()?.id!=='shift'?btn('Start shift',()=>show('shift'),'primary fill',false,'job'):''", "return alarm+(shiftReady(j)&&current()?.id!=='shift'?btn('Start shift',()=>show('shift'),'primary fill',false,'job'):'')")
edit(1654,'`<div class="plan-intro">', "`${tile('calendar','Planning','Calendar, reminders and appointments',()=>openPlanning272())}<div class=\"plan-intro\">")
edit(1576,"Calendar:'agenda planner schedule", "Calendar:'agenda planning planner contracts requests schedule")
# Keep booking confirmations, missed appointments and physical arrivals.
# Do not send a second unsolicited countdown for the same event.
edit(1654,"{m.reminded=true;if(owner===p)toast('Meet '+shortName(a)+' at '+L[m.place].n+' · '+clock(m.start),'var(--gold)')}", "m.reminded=true;")
section(1576,'  }else if(id===p.id&&!d.reminded&&left<4){','  }\n }\n}\nfunction custodyStock','')
edit(1580,"msg('Beacon Studios',shortName(a)+', '+line);if(a===p)toast(line,late?'var(--gold)':'var(--green)')", "if(late){msg('Beacon Studios',shortName(a)+', '+line);if(a===p)toast(line,'var(--gold)')}")
edit(1213,'if(!r.free&&r.checks>=7&&r.value>=80)', 'if(!r.free&&r.checks>=7&&r.value>=80&&!r.eligible272)')
edit(1213,"msg('Elena Vance','You qualify for a release hearing. Come to my office.');", "{r.eligible272=true;msg('Elena Vance','You qualify for a release hearing. Come to my office.')}")
after(1028,'g.parole.eligible272=!!rp.eligible272;')
edit(286,'</style>',part('planning272.css')+'\n</style>')
