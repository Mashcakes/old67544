# Free-start preview, city joins and active play share the same biography.
# Never run a starter grant on save import, household switching or succession.
before(2423,part('life756.js')+'\n'+part('settle756.js'))
edit(286,'</style>',part('life756.css')+'\n</style>')
unique690("const tracks705={", """const tracks705={
 fleet756:['Fleet technician','mechanic','publicWorks service addr433','Engineering',[4,6,12,31],'parts water','Cars Travel'],
 tailor756:['Studio seamster','art','atelier outfit','Fine Arts',[1,2,38],'tea snack','Fashion Photography'],
 accounts756:['Payroll specialist','logic','bank equity office','Business',[2,14,32],'pass coffee','Books Games'],
 organizer756:['Neighborhood organizer','social','union socialOffice','General Studies',[0,6,15],'tea fruit','Volunteering Theater'],
 counter756:['Family restaurant','cooking','diner cantina cafe','Culinary Arts',[3,5,12],'meal tea','Cooking Gardening'],
 coast756:['Coastal maintenance','cleaning','boathouse shelter','Health Sciences',[4,5,7],'sportFull fruit','Nature Travel'],
 routes756:['Parcel route','drive','post depot','Business',[4,6,12],'water coffee','Travel Music'],""")
unique690("const want=usedSpace(g.inv),pickBag=student?draw(['pack','roller','satchel']):draw(['pack','tote','belt','mini','sling','satchel','roller']);", """const want=usedSpace(g.inv),pickBag=bag756(a.f,student?'college':a.job?.id,mix69(g.seed,756,17),want);
 const extra756=student?0:balance756(a.f,years,seniority,tier,g.seed);g.bank+=extra756;""")
unique690("pool[n%pool.length],color:isColor(x.color)","bag756(a.f,d.student?'college':d.work,n,3,pool),color:isColor(x.color)")
unique690('v.kit322={wear:wear[n%3],color:', 'v.kit322={wear:bag756(a.f,v.role350||v.job,n,2,wear),color:')
unique690("if(tab==='traits')left=`<h3>Choose one signature trait", "if(tab==='traits')left=temper756(o,f)+`<h3>Choose one signature trait")
unique690("personalityNames.map((n,i)=>range(n,f.personality[i],0,10,1,v=>f.personality[i]=v))", "personalityNames.map((n,i)=>range(n,f.personality[i],0,10,1,v=>{f.personality[i]=v;delete o.template756}))")
unique690("${overview724(o,f)}<div data-summary719>", "${overview724(o,f)}${historyPanel756(o,f)}<div data-summary719>")
unique690('if(k.phone!==\'leaf\'&&own(handsetModels,k.phone)){',"if(k.phone!=='leaf'&&own(handsetModels,k.phone)){")
unique690("return opening724(g)\n}","prepare756(g,o);return opening724(g)\n}")
unique690('opening724(g2,true);startWorld(g2,true);', 'transfer756(g,g2);opening724(g2,true);startWorld(g2,true);')
unique690('if(!watching){stock727(things652());portfolio733();seed736();','if(!watching){settle756(g,loaded);stock727(things652());portfolio733();seed736();')
unique690('a.workbook=readWork50(v.workbook);','a.workbook=readWork50(v.workbook);if(v.origin756)a.origin756=readOrigin756(v.origin756);')
unique690("const rollKey=f=>JSON.stringify([f.name,f.gender,int(f.age,27,18,99),f.background,f.trait,f.training,f.likes,f.asp,f.look]);", "const rollKey=f=>JSON.stringify([f.name,f.gender,int(f.age,27,18,99),f.background,f.trait,f.training,f.likes,f.asp,f.look]);")
unique690("${hobbyLink()}${skillRows()}","${originNote756(p)}${hobbyLink()}${skillRows()}")
unique690("field('Trait','trait',Object.fromEntries(Object.entries(traits)","field('Background','background',Object.fromEntries(Object.entries(historySkills).map(([id,v])=>[id,v[0].split(' · ')[0]]))),field('Trait','trait',Object.fromEntries(Object.entries(traits)")
unique690(" )+pack371(f.personality,personalityNames.map((name,i)=>[i,name,10])));", " )+pack371(f.personality,personalityNames.map((name,i)=>[i,name,10])))+debug756(a,o);")
unique690("if(channel==='paper')return 'In person", "if(channel==='On file')return 'On file · prior term paid';\n if(channel==='paper')return 'In person")
unique690("msg('Harbor Mutual',ref358('HM',a.id)+(prior?", "if(channel!=='On file')msg('Harbor Mutual',ref358('HM',a.id)+(prior?")
unique690("line421(p.id,'Harbor Health',name+' · covered through '", "if(channel!=='On file')line421(p.id,'Harbor Health',name+' · covered through '")
unique690("plate62(c)+' · '+termText(end),tag(end<G.day?", "plate62(c)+' · '+termText(end)+vehicleCover756(c),tag(end<G.day?")
unique690("function entryStanding(c){\n if(G.cool", "function entryStanding(c){\n if(p.origin756?.crew===c.key&&!G.cool['joined_'+p.id]&&!G.cool['break_'+p.id])return p.f.background==='oldhand'?58:32;\n if(G.cool")
