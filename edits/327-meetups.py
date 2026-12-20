# 'Plans' stays the legacy package/save identifier; it is a built-in social
# client, separate from the Planner time-blocking app, on every handset.
edit(1579,'const appNames151={',"const appNames151={Plans:'Meetups',")
edit(1579,'const terms151={',"const terms151={Plans:'RSVP dates friends invitations social meetups hang out',")
edit(1579,"'Driver mode','Reminders','Planner'].includes(n)","'Driver mode','Reminders','Planner','Plans'].includes(n)")
edit(1580,"'Daybreak','Cloud','Reminders','Planner'];","'Daybreak','Cloud','Reminders','Planner','Plans'];")
edit(1580,"const appViews83=new Set([", "const appViews83=new Set(['plans','makePlan',")
edit(1580,"menu.planner=['calendar','Planner','#594cca','planning272'];", "menu.planner=['calendar','Planner','#594cca','planning272'];\n menu.Plans=['people','Meetups','#d9436d','plans'];")
edit(1580,"app==='cal317'?'Calendar':", "app==='meet327'?'Meetups':app==='cal317'?'Calendar':")
edit(1444,"'.cal317,.form317,.tasks318'", "'.cal317,.form317,.tasks318,.meet327'")
edit(1573,'${planningLink272()}', '${shortcut327()}${planningLink272()}')
edit(1576,"go308('Meetup',()=>show('plans'),'people')", "go308('Meetups',()=>show('plans',{tab:'invite',day:d.day}),'people')")
edit(1576,"()=>show('plans'),m.place,m.state", "()=>show('plans',{tab:m.state==='going'?'going':'inbox'}),m.place,m.state")
edit(1580,'Invitations &amp; plans · ', 'Meetups · ')
edit(1686,"myPlans().length?tile('chat','Plans & invitations',myPlans().length+' upcoming',()=>show('plans',{})):''",'shortcut327()')
edit(1826,"btn('Plans',()=>show('plans')", "btn('Meetups',()=>show('plans')")
edit(1411,"'.','Plans'];", "'.','Meetups'];")
edit(1654,"'Plans · '+dayStamp", "'Meetup · '+dayStamp")
edit(1654,"'View plans'", "'View meetups'")
edit(1654,' · Phone → Plans',' · Phone → Meetups')
edit(1549,'In Phone → Plans','In Phone → Meetups → Preferences')
edit(1549,'Open Plans to respond', 'Open Meetups from Pause or your phone to respond')
edit(1549,'Planning (N) keeps your week and reminders together.', 'Planner (N) organizes time blocks, travel and reminders. Meetups handles invitations, friends and dates. Accepted meetups appear in Calendar and Planner. On a computer, link Messages to use Meetups.')
for n in (1542,1546,1576,1580,1614,1654,1732,1733,2126):
    # Keep the case-sensitive openPlanning272 identifier intact.
    edit(n,'Planning','Planner')
    if 'openPlanner272' in src[n-1]: edit(n,'openPlanner272','openPlanning272')
    if 'PlannerLink272' in src[n-1]: edit(n,'PlannerLink272','PlanningLink272')
# One live G.plans list and the original RSVP, activity, permission, money
# and relationship logic. No duplicate social schedule or address book.
section(1654,'V.plans=()=>panel(', 'function portrait(a)',part('meetups327.js'))
section(1654,' return `<div class="box plan-invite">','function shortcut327(',''' return card327(m,a,l,buttons,inv,at,name,cost,duration)
}
''')
edit(1654,"btn('Cancel',()=>planResponse(m,'cancel'),'bad')", "btn('Cancel',()=>confirmBox('Cancel this meetup?',esc(l.n)+' · '+dayStamp(m.start)+'. '+esc(shortName(a))+' will be notified.',()=>{back();planResponse(m,'cancel')},'Cancel meetup'),'bad')")
edit(1654,"if(!available.length)return panel('Suggest a meetup',esc(a.f.name),'<p>No free time in the next three days. Try again tomorrow.</p>',btn('Back',back),'narrow','calendar');", "if(!available.length)return meetFrame327(o,'New invitation',`<p>${esc(a.f.name)} has no free time in the next three days.</p>`);")
edit(1654,"let list=[];for(let h=8;h<=20.5;h+=.5)", "let list=[];for(let h=8;h<=20.5;h+=.5)")
edit(1654,"selected.times.map(v=>[v,clock(v)+' – '+clock(v+dur)])", "selected.times.map(v=>[v,plannerClock227(v)+' – '+plannerClock227(v+dur)])")
section(1654," return panel('Suggest a meetup',esc(a.f.name)", 'function meetingHint(m)', ''' return compose327(o,a,l,kinds,choose,dates,time,details,act,dur,who)
};''')
edit(1654,"const choice=outings[place],common=sharedOuting", "if(!sendable327(a,o))return;\n const choice=outings[place],common=sharedOuting")
edit(1654," let decline=choice[1]>a.purse?", " sentText(a,(romantic?'Would you like to go on a date at ':'Want to meet at ')+L[place].n+'? '+short227(forDay(start))+' · '+plannerClock227(start));\n readPhone322(a);\n let decline=choice[1]>a.purse?")
edit(1654,"if(decline){if(choice[1]>a.purse)", "if(decline){reply327(a,decline);if(choice[1]>a.purse)")
edit(1654,"msg(a.f.name,decline);back();toast(name+': '+decline);", "back();toast(name+': '+decline);")
edit(1654,"forgetHello();replace('plans');toast(name+' accepted · '+clock(start)", "forgetHello();going327();toast(name+' accepted · '+plannerClock227(start)")
edit(1654,"msg(a.f.name,accept?'See you at '", "reply327(a,accept?'See you at '")
edit(1654,"if(!a||!planActive(m))return;useHands('texting',2.1);", "if(!a||!planActive(m)||m.owner!==p.id)return;\n const old=slot327(m),linked=old&&once307(old,forDay(m.start));useHands('texting',2.1);")
for txt in ('See you at ','No problem. See you at ','I was on my way, but thanks for letting me know.','No problem. Thanks for telling me.'):
    edit(1654,"msg(a.f.name,'"+txt,"reply327(a,'"+txt)
edit(1654,' syncNPCs();redraw();hudTimer=0\n}\nfunction doMeet', ''' if(linked)retime327(m,key,linked);
 if(key==='accept'&&current()?.id==='plans'){current().arg.tab='going';current().arg.offset317=0}
 saveTimer=39;syncNPCs();redraw();hudTimer=0
}
function doMeet''')
edit(286,'</style>',part('meetups327.css')+'\n</style>')