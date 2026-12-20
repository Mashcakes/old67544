# Shared daily routines are optional and never change conception, delivery,
# adoption, custody or the wages for family leave. One per household, not per
# controlled character. No character references in saved calendar data.
before(1741,part('care165.js'))
after(1083,'g.care165=readCare165(g,raw.care165);')
edit(1835,'${expectingLink()}', '${expectingLink()}${routineCard165()}')
edit(1741," return panel('Family journal','Day '+G.day,html,", " return panel('Family journal','Day '+G.day,html+routineCard165(),")
edit(1267,'lifeTick(dt,sleeping);communityTime(', 'lifeTick(dt,sleeping);if(G.care165?.helper)cover165(dt);communityTime(')
edit(1576," if(G.preg?.due===day)add('family'", " if(here&&G.care165?.helper&&G.care165.day===day&&G.flags.family)add('relief165','Family routine','baby',18,21,'At home · '+shortName(G.people[G.care165.helper]),()=>show('house',{tab:'family'}),homeId(),'social');\n if(G.preg?.due===day)add('family'")
# Co-parents divide the dinner and homework runs. Work, standing plans and
# the actual walk home still come first; a plan isn't a completed visit.
edit(1169,"family:text(o?.family,'',50)","family:text(o?.family,'',50),homeBy165:num(o?.homeBy165,0,0,24),homeTask165:text(o?.homeTask165,'',55)")
edit(1169,"v.house=v.family='';", "v.house=v.family=v.homeTask165='';v.homeBy165=0;")
edit(1169," if(r.age65===8)say("," planHome165(a,b,r);\n  if(r.age65===8)say(")
edit(1169,"  if(a.afters.peer||b.afters.peer)continue;", "  if(a.afters.peer||b.afters.peer||[a,b].some(x=>x.afters.homeBy165&&x.afters.homeBy165<from+1.38))continue;")
edit(1169," if(v.place&&G.h>=v.from&&G.h<v.to){", " if(G.flags.family&&v.house&&v.homeBy165&&G.h>=v.homeBy165)return v.house;\n if(v.place&&G.h>=v.from&&G.h<v.to){")
edit(1169,"return v.house===a.where&&v.family?'Family time':''", "return v.house===a.where&&v.family?(v.homeTask165&&G.h>=v.homeBy165&&G.h<v.homeBy165+2?v.homeTask165:'Family time'):''")
edit(1169,"list.push('Family · '+v.family);", "list.push('Family · '+v.family);\n if(r.trust>=26&&v.homeBy165&&G.flags.family&&v.day===G.day)list.push(v.homeTask165+' · '+usClock44(v.homeBy165));")
edit(1654," if(r.trust>36&&G.uni?.roomie", " if(r.trust>=26&&a.afters?.homeTask165&&a.afters.day===G.day&&a.afters.homeBy165>G.h&&a.afters.homeBy165-G.h<1.25&&G.flags.family&&residentLife65())return 'I’ve got the early shift at home tonight. I’ve got a few minutes, though. How are you?';\n if(r.trust>36&&G.uni?.roomie")
# Require the same conditions for a discretionary leave day as a real shift.
edit(1741,'if(post.leave[p.id]||job.last===G.day)return;', 'if(post.leave[p.id]||job.last===G.day||!workDue50(p,G.day)||onShift159())return;')
edit(1741,'!!leave||!schoolDay()||job.last===G.day', '!!leave||!workDue50(p,G.day)||onShift159()||job.last===G.day')