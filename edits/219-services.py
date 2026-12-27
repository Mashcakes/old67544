# Keep 'Parole' as the persisted installation key. Only a live reporting
# requirement can provision it without the owner's permission.
before(1576,part('services219.js'))
edit(1577,"['file','Parole',()=>show('file',{})]", "['file','Parole',()=>phone219('CaseLink'),due219()?1:0]")
edit(1577,"['shield','Safety'", "['phone','Emergency',()=>phone219('Emergency')],['shield','Safety'")
edit(1579,"const appNames151={", "const appNames151={Parole:'CaseLink',")
edit(1579,"const terms151={", "const terms151={Emergency:'sos emergency service call 911 police help crash ambulance hospital dispatch law incident crime',Parole:'caselink records parole supervision check in vance county fines',")
edit(1579,'const programNotes={',"const programNotes={Parole:'County records, notices and case history',")
edit(1579,"'City':['Government'", "'City':['Parole','Government'")
edit(1579,'const marks151={', '''const marks151={
 Emergency:['#ff6667','#bb1836','<circle cx="24" cy="24" r="17" stroke="white" fill="none" stroke-width="2"/><text x="24" y="29.1" font-size="13" font-weight="850" text-anchor="middle">SOS</text>'],''')
edit(1579,'const builtIn=n=>coreHome.includes(n)',"const builtIn=n=>n==='Parole'?supervised219():coreHome.includes(n)")
edit(1579,'function removeProgram(u,k){',"function removeProgram(u,k){if(!u.pc&&k==='Parole'&&supervised219())return toast('CaseLink is managed by the county until release.');")
edit(1579,"if(!u.pc&&u.data.pin===k)u.data.pin='';saveTimer=38;back()", "if(!u.pc&&u.data.pin===k)u.data.pin='';saveTimer=38;back();if(k==='Parole'&&current()?.arg.app151==='CaseLink')home170()")
edit(1580,"'Health','Safety','Calendar','Parole','Settings'", "'Health','Safety','Emergency','Calendar','Settings'")
edit(1580,"'Health','Safety','Parole','Settings'", "'Health','Safety','Emergency','Parole','Settings'")
edit(1580,'catalog.filter(([,k])=>a.apps.includes(k))', 'catalog.filter(([,k])=>!builtIn(k)&&a.apps.includes(k))')
edit(1580,"group(row(phoneMarket(),'getapp',blue,'Manage',apps))+", "group(row(phoneMarket(),'getapp',blue,'Manage',apps))+(supervised219()?group(row('CaseLink','file',blue,'County managed',()=>phone219('CaseLink')),'Required until release'):'')+")
edit(1580,'const content=weather151(o);',"const content=name==='Emergency'?emergency219(o):name==='CaseLink'?caseLink219(o):weather151(o);")
edit(1580,"const home=()=>{if(ui.at(-2)?.id==='phone')back();else{delete o.app151;redraw()}};", "const home=()=>{if(o.dial219)endCall219(o);else if(ui.at(-2)?.id==='phone')back();else{delete o.app151;redraw()}};")
edit(1580,"if(a.buds)body+=`<div class=\"box\">${budsSwitch80(a)}", "body+=btn('Emergency SOS',()=>phone219('Emergency'),'bad fill',false,'phone');\n if(a.buds)body+=`<div class=\"box\">${budsSwitch80(a)}")
edit(1496,"if(u.id==='talk'&&u.arg.phone)return 'dial';", "if(u.id==='talk'&&u.arg.phone||u.id==='phone'&&u.arg.dial219)return 'dial';")
edit(1581,"btn('Parole file'", "btn(supervised219()?'CaseLink':'City record'")
edit(1582,"let r=G.parole;return panel('Parole file'", "if(!supervised219())return cityFile219();let r=G.parole;return panel('CaseLink · Parole'")
edit(2123,"add('shield','Review parole file','Appointments, strikes and standing'", "add('shield',supervised219()?'Review CaseLink':'City record',supervised219()?'Appointments, strikes and standing':'Local notices, cases and fines'")
edit(1542,'Parole file','City record / CaseLink')
edit(1542,'Cruise / parole file','Cruise / city record')
edit(1549,'the Parole file','the city record (K)')
edit(2423,"const buddies=concernPeople();b+=civicHero", "const buddies=concernPeople();b+=urgentLink219()+civicHero")
edit(2423,"if(!blocked)b+=assist201();", "b+=urgentLink219();if(!blocked)b+=assist201();")
edit(2423,'Give a statement with 9 or open Fines &amp; reports.', 'Call 911 in Emergency on the phone for ambulance dispatch, witnessed incidents and collisions. Give a statement with 9 or open Fines &amp; reports. CaseLink stays installed only during supervision. After release it is an optional records app.')
edit(1650,"const head=advisor?", "const head=callTile219()+(advisor?")
edit(1650,"No office guarantees a verdict.</p>';", "No office guarantees a verdict.</p>');")
# Retain one incident per collision. Use pre-contact velocities for both
# drivers, not whichever vehicle the physics loop happens to step first.
edit(2863,' if(c===player||b===player){', ''' const liable219=responsible219(c,b,old,nv,otherV,hit,speed);
 if(c===player||b===player){''')
edit(2863,"if(c===player&&!hit.environment&&!G.rideJob&&(!b||-nv*old>Math.max(1.6,otherV*.78))&&speed>3.7&&Math.abs(old)>3.2", "if(liable219===player&&player&&!hit.environment&&!G.rideJob&&speed>3.7")
edit(2863,"else{let kind=b?(b.type===8?'Municipal vehicle damage':'Collision damage'):'Property damage';settleImpact(c,b,kind,(b?35:18)","else{const other=c===player?b:c;let kind=other?(other.type===8?'Municipal vehicle damage':'Collision damage'):'Property damage';settleImpact(player,other,kind,(other?35:18)")
section(2863,' npcImpact(c,b,hit,old,speed,nv,otherV);', 'if(b){b.braking=true;', ''' if(liable219&&liable219!==player){
  const first=liable219===c,other=first?b:c;
  npcImpact(liable219,other,hit,first?old:b.s,speed,first?nv:-otherV/(b.s||1),first?otherV:-nv*old);
  if(other===player&&player)otherDriverImpact(liable219,player,speed)
 }else if(!liable219&&b&&player&&(c===player||b===player)&&speed>=5.1&&worldTime>(G.lastCitation??-1)){
  G.lastCitation=worldTime+6.8;recordCase('Collision','Shared impact','Responsibility disputed · damage only');toast('Shared impact · check both vehicles.');
 }else if(!liable219&&c!==player&&b!==player&&speed>5.1&&!hit.environment){impact(c,speed);if(b)impact(b,speed*.79)}
 ''')
edit(2423,'||speed<5.1||-nv*old<=Math.max(1.6,otherV*.78)||abs(old)<3.2||c.lastCivil', '||speed<5.1||abs(old)<3.2||c.lastCivil')
edit(2423,"c,{player:p.id,statements,level:fatal?3:major?2:1", "c,{player:p.id,victimKey:personKey(a),statements,level:fatal?3:major?2:1")
edit(2423,"actorKey:who,witnessed:!!target", "actorKey:who,victimKey:victim?personKey(victim):'',witnessed:!!target")
edit(2423," queueReport(e);\n if(serious)G.accident", " if(serious)askHelp219(e,a);queueReport(e);\n if(serious)G.accident")
edit(2423," queueReport(e);if(target)msg('Palmera services'", " if(victim?.down)askHelp219(e,victim);queueReport(e);if(target)msg('Palmera services'")
edit(2423," if(!left)c.stopFor=worldTime+9", " if(!left){c.stopFor=worldTime+(serious?17:9);if(serious&&!fatal&&a!==p&&citizen(c)?.restraint>.26){c.driverLine='I’m calling an ambulance.';c.lineUntil=worldTime+5;assistInjury219(a)}}")
edit(2423,"useHands('dial',4.6);if(e.fatal&&!G.local.log.some(x=>x.player&&x.kind==='Fatal road collision'&&x.at>=now()-.5&&(x.reported||x.pending)))changeHeat(2,'Fatal road collision',{self:true});e.reported=true;", "useHands('dial',4.6);fileImpact219(e);e.reported=true;")
edit(2423,'A passerby called for medical help after a collision','A driver called for medical help after a collision')
edit(1293,"e.pending=false;e.reported=true;e.known=calls.some(s=>s.person);", "e.pending=false;e.reported=true;e.known=calls.some(s=>s.person);if(e.victimKey)assistInjury219(actorFor(e.victimKey));")
edit(1576,"e.statements.push({id:p.id,name:p.f.name,call:true,person:true,filed:true,unit:false,vehicle:false});", "e.statements.push({id:p.id,name:p.f.name,call:true,person:true,filed:true,unit:false,vehicle:!!e.carId});")
edit(1576,"}else if(!e.outcome&&!e.returned){e.status='New victim statement", "}else if(e.citation&&e.actorKey){if(!e.review)reviewOtherDriver(e,e.statements.filter(s=>s.filed&&!s.failed))}else if(!e.outcome&&!e.returned){e.status='New victim statement")
edit(2423," if(d.key===personalId()){banner('Palmera Courthouse'", " if(d.key!==personalId())counsel219(d);\n if(d.key===personalId()){banner('Palmera Courthouse'")
edit(2423,"decideCase(d,recordOf(d.key).restraint>.5?'mitigate':'review')", "decideCase(d,d.prep==='record'?'review':recordOf(d.key).restraint>.5?'mitigate':'review')")
edit(2423,"if(self){d.advocate=advocateName();applyRepresentation(d);", "if(!self&&d.advocate===firmTypes.lyle[0])d.fee=Math.round(d.fee*.75);\n if(self){d.advocate=advocateName();applyRepresentation(d);")
edit(286,'</style>',part('services219.css')+'\n</style>')
