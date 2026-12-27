# Calendar / Clock: keep the city's existing editors, alarm engine and diary.
# Only the device owns the visible calendars. Hiding a feed is not cancellation.
edit(1579,'function loadMachine(x,pc){return {', 'function loadMachine(x,pc){return {hide317:int(x?.hide317,0,0,63),')
edit(1580,"app==='day308'?'Planner':", "app==='cal317'?'Calendar':app==='tasks318'?'Reminders':app==='form317'?'Editor':app==='day308'?'Planner':")
edit(1580,'const shapes={write:',"const shapes={list:'M4 5h16M4 12h16M4 19h16',steps318:'m2 6 2 2 4-5m-6 14 2 2 4-5M11 6h11m-11 11h11',sort318:'M3 5h18M3 12h13M3 19h8',write:")
edit(1580,"const appViews83=new Set([", "const appViews83=new Set(['clock292','find317','sources317',")
# Use native editor sheets, with the same callbacks, drafts and validation. Keep
# the physical desk calendar accessible when the resident's phone isn't charged.
for n,a,b in [(1576,'V.venues232=o=>','function conflicts232'),(1576,'function alarm272(o,e){','function openPlanning272('),(1576,'V.dateSettings227=o=>','V.entry227=openEntry227;'),(1573,'V.clock292=o=>','function summary292()')]:
    fragment=src[n-1].split(a,1)[1].split(b,1)[0]
    edit(n,a+fragment+b,a+fragment.replace('return panel(', 'return sheet317(')+b)
after(1444,"if(el.querySelector('.cal317,.form317,.tasks318'))bind317(u);")
before(1576,part('window317.js'))
# Buttons retain the same accessibility labels for tap and keyboard players.
edit(1576,' const jump=d=>{o.day=cl(d,1,100000);redraw(true)};', ''' const u=client305(o),device=paper317()?null:u;
 const issue=device&&power305(device);if(issue)return issue;
 const jump=d=>{o.day=cl(d,1,100000);o.offset317=0;redraw()};''')
edit(1576,'cache.set(d,agenda227(d))','cache.set(d,agenda227(d).filter(t=>!hidden317(device,t)))')
edit(1576,'[...new Set(items.map(t=>t.kind))]', '[...new Set(items.map(t=>feed317(t)))]')
edit(1576,'dots.map(k=>`<i class="${k}"></i>`','dots.map(k=>`<i style="background:${feeds317[k][1]}"></i>`')
section(1576,' const tools=`<div class="bar227">','V.dateSettings227=o=>',part('month317.js'))
edit(1576,'class="diary-row ${t.kind}${past?', 'style="--source317:${feeds317[feed317(t)][1]}" class="diary-row ${t.kind}${past?')
edit(1576,"sub=t.key==='shift'?'Start by '","sub=t.kind==='wake292'?'Alarm':t.icon==='check'&&t.kind==='personal227'?'Due':t.key==='shift'?'Start by '")
# The picker remains tied to its source calendar, not the host computer clock.
edit(1573,'function quick306(day){','function quick306(day){\n const local=!paper317()&&!workspace83(),can=local||ready292();')
edit(1573,"<button ${action(()=>show('clock292',{date306:day}))}>","<button ${can?'':'disabled'} title=\"${local?'Clock':can?'On '+esc(handUnit().model.n):'Phone unavailable'}\" ${action(()=>show('clock292',{date306:day}))}>")
edit(1551,'Planner on a phone or computer finds openings', 'Swipe the month or use the arrows in Calendar. Calendars changes which sources this device displays, not the alerts. Search from the selected date, or use the date in Settings to jump. Planner on a phone or computer finds openings')
edit(286,'</style>',part('window317.css')+'\n</style>')
