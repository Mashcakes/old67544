# Service tickets and personal mail belong to an account, not to the active
# device. Keep household-wide utilities, shared purchases and bulletins intact.
after(1108,part('line421.js'))
edit(1580,"if(!v?.peer305||!v?.owner305)return {};", "if(!v?.owner305)return {};\n if(!v.peer305)return {owner305:text(v.owner305,'unassigned',30),case421:int(v.case421,0,0,9999999)};")
edit(1092,'g.cases395=read395(g,raw.cases395);','g.cases395=read395(g,raw.cases395);restoreLines421(g);')
edit(1677,'handOffBag(id);',"$('alerts283').replaceChildren();$('toast').replaceChildren();handOffBag(id);")
# A resident's trips to the counter can end while a different member is active.
edit(1654,"if(owner===p.id&&!a.checked)msg('City Hall',", "if(!a.checked)line421(owner,'City Hall',")
edit(1654,"else if(owner===p.id&&!a.checked&&!a.ping&&now()>=a.at-.5){a.ping=true;msg('City Hall',", "else if(!a.checked&&!a.ping&&now()>=a.at-.5){a.ping=true;line421(owner,'City Hall',")
edit(1654,"msg('City Hall',", "line421(p.id,'City Hall',")
edit(1654,"if(r.notify&&k>=2&&r.owner===p.id)msg(desc395(r),", "if(r.notify&&k>=2)ticket421(r,desc395(r),")
edit(1654,"msg(d.kind==='report'?'Palmera Police':'Palmera 311',id395(r)", "ticket421(r,d.kind==='report'?'Palmera Police':'Palmera 311',id395(r)")
edit(947,"msg('Palm Current',y.name+' · Report received.","line421(p.id,'Palm Current',y.name+' · Report received.")
edit(947,"msg('Palm Current','A crew is en route", "line421(p.id,'Palm Current','A crew is en route")
edit(1580,'${esc(v.t)}${noticeLink227(v)}', '${esc(v.t)}${noticeLink227(v)}${receipt421(v,u)}')
edit(941,"t.sent=n;msg('Calendar',", "t.sent=n;line421(t.owner||p.id,'Calendar',")
edit(941,"if(status306!=='Alarm'&&!watching", "if((!t.owner||t.owner===p.id)&&status306!=='Alarm'&&!watching")
edit(941,"msg('Clock',(powered?", "line421(r.owner,'Clock',(powered?")
edit(1576,'function upcoming272(){\n const rows=[];\n for(const t of G.diary227.events){', 'function upcoming272(){\n const rows=[];\n for(const t of G.diary227.events){\n  if(t.owner&&t.owner!==p.id)continue;')
# Keep family-list tasks shared. A private entry must not resurface via a
# search result, GameDay, a linked print or an old Calendar receipt.
edit(941,"memo:text(t.memo,'',240),owner:text(t.owner,'me',32)", "memo:text(t.memo,'',240),owner:text(t.owner,'me',32),share421:t.share421===true&&!t.task291&&!t.request273&&!t.roster307&&!t.slot272")
edit(1576,'const entry={...custom,type307:', "const entry={...custom,share421:!task&&!!$('share421')?.checked,type307:")
edit(1576,'${where}${task?stepsEditor318(e,o):\'\'}<label>Notes', '''${where}${task?stepsEditor318(e,o):`<label class="flag291"><input type="checkbox" id="share421" ${e.share421?'checked':''}>Share with household</label>`}<label>Notes''')
edit(1576,'Shared with your household. Alerts go to Messages.', "${task?'Only the Family list is shared.':'Only you can edit this event.'} Alerts go to your Messages.")
edit(1576,'if(original?.slot272||original?.roster307)return alarm272(o,original);', '''if(original?.owner&&original.owner!==p.id)return sharedEntry421(original,o.day);
 if(original?.slot272||original?.roster307)return alarm272(o,original);''')
edit(1576,'This event is no longer on the household calendar.', 'This event is not on your calendar.')
edit(1576,'G.messages.some(m=>m.entry227)', 'G.messages.some(m=>line305(m)&&m.entry227)')
edit(1576,'if(t.slot272||t.roster307||t.request273&&t.owner!==p.id)continue;', 'if(t.slot272||t.roster307||!entry421(t))continue;')
edit(1576,'if(!t.task291)continue;\n  for(const d of t.done291)', 'if(!t.task291||!entry421(t))continue;\n  for(const d of t.done291)')
edit(1576,'original=data.events.find(t=>t.id===o.id)', 'original=data.events.find(t=>t.id===o.id&&entry421(t))')
edit(1576,'t=G.diary227.events.find(a=>a.id===(moved||v.entry227))', 't=G.diary227.events.find(a=>a.id===(moved||v.entry227)&&entry421(a))')
edit(1576,'V.alarm272=o=>alarm272(o,G.diary227.events.find(e=>e.id===o.id));', "V.alarm272=o=>alarm272(o,G.diary227.events.find(e=>e.id===o.id&&e.owner===p.id));")
edit(1963,'G.diary227.events.filter(t=>t.clip===c.id)', 'G.diary227.events.filter(t=>entry421(t)&&t.clip===c.id)')
edit(1963,'o.event&&G.diary227.events.find(e=>e.id===o.event)', 'o.event&&G.diary227.events.find(e=>entry421(e)&&e.id===o.event)')
edit(2179,'const event369=f=>G.diary227.events.find(a=>a.day===f.day', 'const event369=f=>G.diary227.events.find(a=>entry421(a)&&a.day===f.day')
# Capture the recipient at the source, including a changed/canceled meetup.
edit(1654,"msg(a.f.name,m.line)", "direct421(m.owner,a,m.line)")
edit(1654,"msg(a.f.name,'I can’t make it. Let’s catch up another day.')", "direct421(m.owner,a,'I can’t make it. Let’s catch up another day.')")
edit(1654,"msg(a.f.name,'I waited at '","direct421(m.owner,a,'I waited at '")
edit(1654,"if(owner===p)msg(a.f.name,'I couldn’t get there", "direct421(m.owner,a,'I couldn’t get there")
edit(1654,"if(owner===p)msg(a.f.name,'I’m here at '", "direct421(m.owner,a,'I’m here at '")
edit(2432,"msg(G.people[u.partner].f.name,", "direct421(id,G.people[u.partner],")
for n421,who421 in [(790,'a'),(849,'a'),(1169,'a b'),(1576,'a b r.friend'),(1650,'a'),(1654,'a who'),(1741,'a'),(1826,'a host'),(2423,'a b contact'),(2432,'x')]:
 for k421 in who421.split():
  edit(n421,'msg('+k421+'.f.name,','direct421(p.id,'+k421+',')
for n421,name421 in [(1535,'Palmera Police'),(1576,'Safety'),(1576,'Community support'),(2105,'Traffic desk'),(2423,'Community support')]:
 edit(n421,"msg('"+name421+"',", "line421(p.id,'"+name421+"',")
edit(1551,'Drafts stay on this device.', 'Drafts stay on this device. Each resident has their own conversations, appointments and service receipts. Open a request number in Messages to check the current case. Family reminders and general household notices are shared.')