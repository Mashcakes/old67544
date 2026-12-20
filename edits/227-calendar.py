# Day indices are part of the save format and the deterministic simulation.
# Convert only the presentation, not comparisons, seeds, IDs or durations.
after(941,part('dates227.js'))
edit(1014,'day:1,h:17.5','day:1,diary227:readDiary227(),h:17.5')
after(1025,'g.diary227=readDiary227(raw.diary227);')
after(1053,'a.bio.ageDays=int(v.bio?.ageDays,0,0,g.diary227.annual?365:27);')
edit(1078,'out:!!m?.out,read:!!m?.read','out:!!m?.out,read:!!m?.read,...(m?.from==="Calendar"&&m.entry227?{entry227:int(m.entry227),date227:int(m.date227,1,1,100000)}:{})')
edit(1180,'(t/24-21)*TAU/112','(t/24-21)*TAU/365.2425')
edit(1180,'sin(t*TAU/1344)','sin(t*TAU/4382.91)')
edit(1199,'if(G.flags.aging&&++a.bio.ageDays>=28){','if(G.flags.aging&&nextBirthday227(a,old)<=G.day){')
line(1199,src[1198]+'else if(G.flags.aging)a.bio.ageDays++;')
edit(1267,'G.h+=dt;if(G.h<24)', 'G.h+=dt;if(G.diary227?.events.length)alerts227(dt);if(G.h<24)')
edit(1293,"const dayStamp=at=>'Day '+(Math.floor(at/24)+1)","const dayStamp=at=>short227(Math.floor(at/24)+1)")
edit(1441,"if(u.id==='orders')bind214(u.arg);", "if(u.id==='entry227')bindEntry227();if(u.id==='orders')bind214(u.arg);")
edit(1548,'Every 28 days is a birthday when aging is enabled.', 'Adult birthdays come every 28 city days by default. Calendar settings can switch them to yearly.')
edit(1549,'Open the day card to see the week ahead.', 'Open Calendar in the dock. Select a date to see the agenda or add repeating events and alerts. Change the first weekday, view and birthday interval in Calendar settings.')
for n in (1550,1741):edit(n,'A city year is 28 days.', 'Family milestones run on a shorter timeline than calendar years.')
edit(1576,'if(G.flags.aging&&G.day+28-p.bio.ageDays===day)', 'addEvents227(day,add);\n if(G.flags.aging&&nextBirthday227()===day)')
edit(1576,"if(item.key===except||deadline<=now()", "if(item.key===except||item.key.startsWith('over:')||deadline<=now()")
edit(1576,"!['due','social'].includes(item.kind)","!['due','social','personal227'].includes(item.kind)")
edit(1576,"item.kind==='social'&&item.from+.12<t", "['social','personal227'].includes(item.kind)&&item.from+.12<t")
edit(1576,"(item.kind==='social'?clock(item.from):", "(['social','personal227'].includes(item.kind)?plannerClock227(item.from):")
section(1576,'function calendarScreen(o){','function directoryBar(o,label)',part('planner227.js'))
# The same appointment is reachable through Pass time, a Calendar message
# and the device widget. Only location-based commitments advertise a ride.
edit(1576,"const slot131=t=>t.l&&t.to>now()", "const slot131=t=>(t.l||t.key.startsWith('remind:'))&&t.to>now()")
edit(1576,"const id=t.key+':'+t.l.id,repeat=", "const id=t.key+':'+(t.l?.id||forDay(t.from)),repeat=")
edit(1576,"${esc(t.l.n)}</small></div><strong>${wait?usClock44(t.from):'Now'}<small>${wait?whenDay(forDay(t.from)):'Until '+usClock44(t.to)}", "${esc(t.l?.n||'Calendar')}</small></div><strong>${wait?plannerClock227(t.from):'Now'}<small>${wait?short227(forDay(t.from)):'Until '+plannerClock227(t.to)}")
edit(1576,"if(id.startsWith('social:'))return show('plans');", "if(id.startsWith('remind:'))return show('calendar',{day:forDay(w.end)});\n if(id.startsWith('social:'))return show('plans');")
edit(1576,"const sub=deadline?", "const sub=t.kind==='personal227'?'to '+plannerClock227(t.to):deadline?")
edit(1576,"?'midnight':usClock44(t.to))", "?'midnight':plannerClock227(t.to))")
edit(1576,"'Tomorrow · ':'')+usClock44(t.from):t?'Now':days[(G.day-1)%7]", "'Tomorrow · ':'')+plannerClock227(t.from):t?'Now':short227(G.day)")
edit(1580,"next?usClock44(next.from):time170(u)", "next?plannerClock227(next.from):time170(u)")
edit(1580,"return whenDay(v.day)+(v.hour>=0?' · '+clock(v.hour):'')", "return (v.day===G.day?'Today':v.day===G.day-1?'Yesterday':short227(v.day,date227(v.day).getUTCFullYear()!==date227(G.day).getUTCFullYear()))+(v.hour>=0?' · '+plannerClock227(v.hour):'')")
edit(1580,'<div>${esc(v.t)}</div><small>${messageStamp(v)}</small>', '<div>${esc(v.t)}${noticeLink227(v)}</div><small>${messageStamp(v)}</small>')
edit(1741,"(adopt?'Adoption approved · day ':'Your estimated due date is day ')+due", "(adopt?'Adoption approved · ':'Your estimated due date is ')+short227(due,true)")
# The agenda and its host device use the same clock preference.
a=src[1575].index('function calendarRow(');b=src[1575].index('function addEvents227(',a)
line(1576,src[1575][:a]+src[1575][a:b].replace('clock(t.', 'plannerClock227(t.')+src[1575][b:])
edit(1576,"Calendar:'agenda schedule week time'", "Calendar:'agenda planner schedule month day week time date alarm alert reminder event'")
edit(1579,'font-size="${G.day>999?12:G.day>99?19:25}" font-weight="720" fill="#1e273b">${G.day}</text>', 'font-size="25" font-weight="720" fill="#1e273b">${date227(G.day).getUTCDate()}</text>')
edit(1580,"const appViews83=new Set(['orders',", "const appViews83=new Set(['entry227','dateSettings227','orders',")
edit(1580,"${u.model.line} · ${days[(G.day-1)%7]}","${u.model.line} · ${short227(G.day)}")
edit(1654,'PALMERA · DAY ${G.day} OF ${b.end}', 'PALMERA · ${short227(G.day)} – ${short227(b.end)}')
edit(3013,'${days[(G.day-1)%7].slice(0,3)} · D${G.day}', '<span class="dow227">${days[(G.day-1)%7].slice(0,3)} · </span>D${G.day}')
edit(678,"' · Day '+set.day", "' · '+short227(set.day)")
edit(1826,"'Day '+(G.day-u.started+1)","'Since '+short227(u.started)")
edit(286,'</style>',part('diary227.css')+'''
@container (max-width:317px){.bar227 strong{font-size:15px;letter-spacing:-.5px}.bar227 button{min-width:27px;padding:2px}.bar227 .back227{padding:0 5px}.book227 .agenda227 h3{font-size:12px}}
#status{container-type:inline-size}#status .clock{gap:3px;white-space:nowrap}#status .clock .weather{display:flex;align-items:center;gap:2px}
@container (max-width:219px){#status .clock{gap:5px}#status .clock .dow227{display:none}}
@container (max-width:151px){#status .clock .weather svg{display:none}#status .clock{gap:3px}}
</style>''')
# Only known date-valued fields. In particular, leave cycle day, teaching
# day counters, licence periods, batch numbers and transmission D1 alone.
import re as _date_re
_date_expr='''G.day day d copy.day t.day set.day m.day v.day s.day u.due f.day h.day e.day r.day v.due post.until last.day f.due t.release f.release t.released||t.day n next off when G.cool.excludedUntil G.cool[passportKey(l)] G.cool['plan_'+p.id] G.pass G.room.harvest t.promo99 t.until m.joined m.until plan.until b.practice b.off b.until b.end b.day b.since b.offer140 fine.due past.day c.offer c.grant c.registered a.until a.card a.social a.proof a.suspended a.dependents[k] a.license a.passed[k] a.training a.lessons[k] book.permit book.placard G.municipal.contracts[l.id] record.retry v.until v.rent v.contracts[x.id] next.end leave parkingBook().permit g.observed127[i] s.due advisor.expires v.bond.day 1+Math.floor(e.at/24) forDay(o.end) forDay(v.at) forDay(e.at) forDay(a.at) forDay(t.at) (1+Math.floor(u.until/24)) (1+Math.floor(start/24)) (start+6) (G.day+4) (G.pass-1) (a.passed[k]+1) (G.day+3) (a.suspended-1) (G.day+13) saturday50(b.off) earliest t'''.split()
_dates='(?:'+'|'.join(_date_re.escape(x) for x in sorted(_date_expr+['x.day'],key=len,reverse=True))+')'
_template=_date_re.compile(r'\b(?:Day |day |DAY |D)\$\{('+_dates+r')\}')
_literal=_date_re.compile(r"\b(?:Day |day |DAY |D)'\+("+_dates+r")(?![\w.\[(])")
for n,t in enumerate(src.copy(),1):
    if n<720 or len(t)<6:continue
    t=_template.sub(r'${short227(\1)}',t)
    t=_literal.sub(r"'+short227(\1)",t)
    t=t.replace("stat('Day',G.day)","stat('Date',short227(G.day))")
    for x in ('r','x'):t=t.replace('Day ${int('+x+'.day,1)}','${short227(int('+x+'.day,1),true)}')
    line(n,t)
