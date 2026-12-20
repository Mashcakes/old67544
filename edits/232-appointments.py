# One city clock, but each device can display it differently. Keep 24h
# values in native time inputs and keep older serialized messages readable.
edit(1576,'function addEvents227(',part('appointments232.js')+'\nfunction addEvents227(')
edit(1078,'date227:int(m.date227,1,1,100000)', 'date227:int(m.date227,1,1,100000),...alertData232(m)')
edit(1580,'<div>${esc(v.t)}${noticeLink227(v)}</div>', '${v.meta232?reminder232(v):`<div>${esc(v.t)}${noticeLink227(v)}</div>`}')
edit(1580,'${esc(last.t)}</p></div>${count', '${esc(last.meta232?summary232(last):last.t)}</p></div>${count')
edit(1444,"if(u.id==='thread')el.scrollTop=el.scrollHeight;", "if(u.id==='thread'){const area=$('windowPane83')||el;area.scrollTop=area.scrollHeight}")
edit(1444,"u.id==='messages'||u.id==='jots228'", "u.id==='messages'||u.id==='venues232'||u.id==='jots228'")
edit(1580,"const appViews83=new Set(['info230'", "const appViews83=new Set(['venues232','info230'")
# Passing time through a reminder uses the venue, exactly as for a shift.
for old,new in [
 ("'by '+clock(deadline)","'by '+plannerClock227(deadline)"),
 ("+'. Continue to '+dayStamp(now()+h)","+'. Continue to '+stamp232(now()+h)"),
 ("${clock(G.h)}</strong>${ic('right',23)}<strong>${clock(mod(o.end,24))}","${plannerClock227(G.h)}</strong>${ic('right',23)}<strong>${plannerClock227(o.end)}"),
 ("esc(p.f.name)+' · '+dayStamp(now()),html", "esc(p.f.name)+' · '+stamp232(now()),html"),
 ("'Time to leave · '+dayStamp(w.start131)","'Time to leave · '+stamp232(w.start131)"),
 ("panel('Pass time',dayStamp(now())", "panel('Pass time',stamp232(now())"),
 ("choice(spanLabel(h),clock(G.h+h)", "choice(spanLabel(h),plannerClock227(G.h+h)"),
 ("+' at '+clock(val)","+' at '+plannerClock227(val)"),
 ("const sub=t.kind==='personal227'?", "const sub=t.key==='shift'?'Start by '+plannerClock227(t.to):t.kind==='personal227'?"),
 ("whenDay(forDay(t.from))+' · '+usClock44(t.from)+' · '+esc(t.l.n)","whenDay(forDay(t.from))+' · '+plannerClock227(t.from)+' · '+esc(t.l.n)"),
]:
    edit(1576,old,new)
edit(1549,'add repeating events and alerts.', 'add repeating events and alerts. Pick a location to get directions or wait until it’s time to leave. Edit just one date without changing the series. Open an alert in Messages to find the current plan.')
edit(286,'</style>',part('appointments232.css')+'''
.book227 .inputs227 .where232{margin:0}.jot228 .posted232{display:block;margin-bottom:11px;color:var(--muted)}.jot228 .sheet228 strong,.jot228 .sheet228 span{color:inherit}.jot228 .tools228 .btn{overflow-wrap:anywhere;white-space:normal;min-width:0}
</style>''')
