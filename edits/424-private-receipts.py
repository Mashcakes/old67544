# A clock advance can belong to a different playable resident than the patient.
# Use the appointment's existing file and inbox; never transfer it at handoff.
edit(1573,"function receipt367(who,cost=0,note='Paid at Mercy General'){\n const r=file367();", "function receipt367(who,cost=0,note='Paid at Mercy General',r=file367()){\n ")
edit(1573,"q.at=0;if(id===p.id){receipt367(name,0,'Missed visit · no charge');msg('Mercy Health',", "q.at=0;receipt367(name,0,'Missed visit · no charge',q);line421(id,'Mercy Health',")
edit(1573,"another visit in Health.')}}", "another visit in Health.')}")
edit(1573,"!q.sent&&id===p.id&&now()>=q.at-.5){q.sent=true;msg('Mercy Health',", "!q.sent&&now()>=q.at-.5){q.sent=true;line421(id,'Mercy Health',")
edit(1741,"msg('Mercy General',", "line421(a.id,'Mercy General',")
# Only addressed notices, not household balances or general police bulletins.
edit(1293,"if(o.owner===p.id)msg('Palmera District Court',", "line421(o.owner,'Palmera District Court',")
edit(1293,"if(f.owner===p.id)msg('Palmera District Court',", "line421(f.owner,'Palmera District Court',")
edit(1576,"msg('Palmera dispatch','Statement filed", "line421(p.id,'Palmera dispatch','Statement filed")
edit(2423,"msg('Traffic Court','Correction accepted", "line421(t.holder||p.id,'Traffic Court','Correction accepted")
private424={1535:['Mercy General'],1573:['Mercy Health'],1576:['Mercy outreach'],1650:['Harbor Health'],1654:['Court clerk','Traffic court'],1741:['Self-care'],2423:['Mercy General','Mercy nurse','Mercy counselor','Mercy pharmacy','Harbor Health','Health','Central Station','Palmera Traffic Court','Palmera Court']}
for slot424,senders424 in private424.items():
 for sender424 in senders424:
  edit(slot424,"msg('"+sender424+"',", "line421(p.id,'"+sender424+"',")
# Reuse the single-resident legacy fallback. On a shared line an unaddressed
# medical record has no certain owner; preserve it without publishing it.
legacy424=sorted({name for names in private424.values() for name in names}|{'Palmera District Court','Traffic Court'})
edit(1108,"const personal=new Set(['City Hall',", "const personal=new Set(["+','.join(map(repr,legacy424))+",'City Hall',")
edit(1108,"if(peer||m.entry227||personal.has(m.from)", "if(peer||m.entry227||m.from==='Palmera dispatch'&&m.t.startsWith('Statement filed')||personal.has(m.from)")