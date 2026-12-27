# Keep sports coverage and recruitment separate. Day-of directions at
# the grounds are for the assigned performer, never for the audience.
edit(2179,'let b=leagueTitle()+link128()+tabs(', 'let b=leagueTitle()+tabs(')
edit(2179,"if(l.id==='stadium')h+=link128();",'')
edit(1826,'+info+link128()+travel+venueLeague(id)', '+info+travel+venueLeague(id)')
edit(1826,'if(sites128.includes(id))opts+=link128();', "if(inside&&(id==='commons'||id==='fieldhouse'))opts+=link128(true);")
edit(1826,"(tab==='schedule'&&enrolled()?northCampusLink():'')", "(tab==='schedule'&&enrolled()?northCampusLink():'')+(enrolled()&&tab==='society'?link128(true):'')")
edit(1826,"+({schedule:classSchedule,cohort:cohortView", "+(tab==='schedule'&&enrolled()?link128(true):'')+({schedule:classSchedule,cohort:cohortView")
edit(790,"sites128.includes(l.id)?'cheer cheerleading cheerleader pulse spirit squad gymnastics tryouts halftime'", "['gym','fieldhouse','commons','college'].includes(l.id)?'cheer cheerleading cheerleader pulse spirit squad gymnastics tryouts'")
edit(1646,"if(v==='cheer')return show('spirit128');", "if(v==='cheer')return show('cheer140');")
edit(1580,"uni:['Westgate.edu','Admissions, dorms, classes and Greek life','book']", "uni:['Westgate.edu','Admissions, dorms, classes, cheerleading and Greek life','book'],pulse:['Palmera Pulse','Cheerleading · dance team, tryouts & auditions','star']")
edit(1580,"uni:()=>show('uni')", "pulse:()=>open140(false),uni:()=>show('uni')")
edit(1580,"if(k==='uni')return (enrolled()", "if(k==='pulse')return link128()+tile('pin','Training studio','Iron Tide Gym · check in inside',()=>openMap('gym'));\n if(k==='uni')return link128(true)+(enrolled()")
edit(1580,"uni:'#29518b',rent:", "uni:'#29518b',pulse:'#c14335',rent:")
edit(1580,"jobs:['bank','uni','maps']", "jobs:['pulse','uni','maps'],pulse:['jobs','uni','social']")
edit(3003,"if(!c&&!G.heat&&!p.q.length&&trainingFloor128()&&!a.some(v=>v[0]==='b'))a.push(['b','Cheerleading',()=>show('spirit128')]);", "if(!c&&!G.heat&&!p.q.length&&!a.some(v=>v[0]==='b')){const call=notice140();if(call)a.push(call)}")
section(1551,'<h2>Palmera Pulse · cheerleading</h2>','<h2>Río Palma</h2>', '''<h2>Cheerleading</h2><p>Check Work → Cheer for notices or search for cheerleading on PalmeraNet. Palmera Pulse recruits at Iron Tide Gym. Enrolled students find Westgate Spirit through the university portal, Student Union and Fieldhouse. Stay in academic good standing. Graduation or withdrawal ends that place on the team, not your record.</p><p>Learn the counts, choose a position and register for a dated audition. Check in inside the correct training hall and accept the coach’s offer after passing. Rehearse to get on the game roster. The calendar tracks check-in windows and missed calls. Read the halftime score and choose your chant before you take the floor. University service earns campus standing, not a wage.</p><p>After the count-in, tap the lit pad as its ring closes or use the four number keys. One motion per cue. Choose Coach pace or Low impact in Squad. Rehearse the group feature first. Leaving a live set ends the booking without pay.</p>''')
# Legacy Pulse members keep every skill, booking and earned promotion.
edit(1092,'g.spirit128=readSquads128(g,raw.spirit128);', 'g.spirit128=readSquads128(g,raw.spirit128);g.west140=readSquads128(g,raw.west140,true);')
edit(2179,'return {signed:!!v?.signed,cleared:', '''return {school140:false,selected140:v?.selected140===true,
  trial140:!v?.signed&&Number.isInteger(v?.trial140)&&v.trial140>=day&&v.trial140<=day+7?v.trial140:0,
  offer140:!v?.signed&&v?.offer140>=day?bounded('offer140',0,day+2):0,
  roster140:!!v?.signed&&v?.roster140!==false,alum140:!!v?.alum140,chant140:bounded('chant140',0,2),boost140:bounded('boost140',0,9999),
  signed:!!v?.signed,cleared:''')
section(2179,'function readSquads128(g,raw){','const rank128=',part('recruit140.js'))
section(2179,'const next128=', 'const live128=',part('standing140.js'))
section(2179,'function trainingFloor128(){','function call128(day,kind){', '''function trainingFloor128(){
 if(p.ride||!['gym','fieldhouse'].includes(p.lot)||!serviceOpen(L[p.lot]))return '';
 return p.lot
}''')
edit(2179,'function call128(day,kind){', '''function call128(day,kind,school=false){
 if(school)return westCall140(day,kind);''')
edit(2179,'function week128(day){const k=', 'function week128(day,b){if(b.school140)return weekWest140(day);const k=')
edit(2179,'const booking128=b=>b.book?call128(b.book.day,b.book.kind):null;', 'const booking128=b=>b.book?call128(b.book.day,b.book.kind,b.school140):null;')
edit(2179,'function fee128(b,k){return (', 'function fee128(b,k){if(b.school140)return 0;return (')
edit(2179,"if(!b.signed)return 'Make the squad first.';", """if(!b.signed)return 'Make the squad first.';
 const hold=hold140(b);if(hold)return hold;
 if(!b.roster140)return 'Complete a team rehearsal first.';""")
edit(2179,"if(id==='meet'&&!b.shows)return 'Finish one paid show first.';", "if(id==='meet'&&!b.shows)return 'Finish one game appearance first.';")
edit(1267,'if(G.spirit128)callsClock128();','if(G.spirit128||G.west140)callsClock128();')
section(2179,'function callsClock128(){','function bookCall128(c){',part('clock140.js'))
edit(2179,'const b=book128();if(b.book||b.lastCall===c.day', '''const b=book128();if(!c||!week128(c.day,b).some(v=>v.kind===c.kind&&v.at===c.at)||!!c.school140!==b.school140||c.day<G.day)return;
 if(b.book||b.lastCall===c.day''')
edit(2179,"msg('Palmera Pulse',c.title+", 'msg(squadName140(b),c.title+')
edit(2179,"if(kind==='learn')return '';", "if(kind==='learn')return '';\n const hold=hold140(b);if(hold)return hold;")
edit(2179,"if(b.lastTry===G.day)return 'Next audition tomorrow.'", "if(b.lastTry===G.day)return 'You already auditioned today.';return door140(b)")
edit(2179,"if(kind==='train'&&b.lastTrain===G.day)", "if(kind==='train'&&!b.signed)return 'Accept a roster offer first.';\n if(kind==='train'&&b.lastTrain===G.day)")
edit(2179,"const floor=trainingFloor128();if(!floor)return 'Meet at a training site.';", "const floor=trainingFloor128();if(floor!==hall140(b))return 'Enter '+L[hall140(b)].n+'.';")
edit(2179,"if(G.h<(kind==='try'?8:6)||G.h+hours128[kind]>22)return kind==='try'?'Auditions run from 08:00 to 22:00.':'Rehearsals run from 06:00 to 22:00.';", "if(G.h<6||G.h+hours128[kind]>22)return 'Rehearsals run from 6 AM to 10 PM.';")
edit(2179,"if(kind==='try')b.lastTry=G.day;", "if(kind==='try'){b.lastTry=G.day;b.trial140=0}")
edit(2179,"},c?'cheer128':'')", "},c?'cheer128':kind==='try'?'trial140':'')")
edit(1826,"delete G.students[p.id];G.uni=null;", "endWest140(p.id);delete G.students[p.id];G.uni=null;")
edit(2432,"u.grad=true;clearRoleNavigation('campus')", "u.grad=true;endWest140(p.id,true);clearRoleNavigation('campus')")
section(1576,' const cheer=G.spirit128?.[p.id]?.book;', ' const shoot=myCall55();', ' addSpirit140(day,add);')
edit(1576,"if(id==='cheer128')return show('spirit128',{page:'calls'});", "if(id==='cheer128'||id==='trial140')return open140(pending140(id==='trial140')?.school140,id==='trial140'?'floor':'calls');")
edit(1576,"cheer128:'Cheer',happening:", "cheer128:'Cheer',trial140:'Tryout',happening:")
edit(1576,"'casting','cheer128']", "'casting','cheer128','trial140']")
# Keep the shared mat, hit windows, queues and exercise consequences.
edit(2179,'const m={kind,owner:p.id,day:G.day,call,site,set,', 'const m={kind,school140:b.school140,chant140:b.chant140,owner:p.id,day:G.day,call,site,set,')
edit(2179,'role:b.signed?b.role:0,partner:b.partner', "role:b.signed||tryout?b.role:0,partner:b.partner")
edit(2179,'const pattern=lift&&i===length-1?7:chart[i],moves=counts128[pattern];', '''const pattern=lift&&i===length-1?7:call?.f&&i===2?[5,2,6][b.chant140]:tryout&&i===2?[1,4,3,5][b.role]:chart[i],moves=counts128[pattern];''')
edit(2179,'b.lastTrain=G.day;if(worked)b.reps++;', "b.lastTrain=G.day;if(worked){b.reps++;if(!b.roster140){b.roster140=true;extra='Cleared for game duty. Check the call sheet.'}}")
section(2179,"  b.signed=pass;note=pass?'Welcome to Palmera Pulse'",' if(c){\n  if(kind===\'meet\'){', '''  const made=score>=cut140(b)&&!hold140(b);
  note=made?'Roster offer received':'Audition · not selected';
  if(made){b.offer140=G.day+2;extra='Accept the offer by the end of Day '+b.offer140+'.';msg(coach140(b),squadName140(b)+' · '+score+' points. We have a place on the squad for you. '+extra)}
  else extra='Revisit the counts. The roster cutoff is '+cut140(b)+'. Register for another date.'
 }''')
edit(2179," if(c){\n  if(kind==='meet'){", """ if(c){
  const response=respond140(b,m,worked);if(response)extra=response;
  if(b.school140){
   const v=credit140(b,m,score,worked);rank=v.rank;rivals=v.rivals;note=v.note;
  }else if(kind==='meet'){""")
edit(2179,"   if(enrolled()){G.uni.standing=cl(G.uni.standing+2,0,100);campusLog(G.uni,c.title+' · '+score+' points')}", '')
edit(2179,"msg('Coach Ellis',extra+' Your next appearance will pay the new rate.')", "msg(coach140(b),extra+(b.school140?' Your teammates are counting on you.':' Your next appearance will pay the new rate.'))")
edit(2179,"const faces=crew128.map(([name],i)=>profile({name,age:", "const faces=crew128.map(([name],i)=>m.school140&&studentList()[i]?.f&&studentList()[i]!==p?studentList()[i].f:profile({name,age:")
edit(2179,"  return own?rememberActor(p,kit):kit", "  if(m.school140)Object.assign(kit.pal,{shirt:own?'#eba438':'#4645a4',accent:'#fcdf87',pants:'#272552'});\n  return own?rememberActor(p,kit):kit")
edit(2179,"-7.839,'PALMERA'", "-7.839,m.school140?'WESTGATE':'PALMERA'")
edit(2179,"m.kind==='meet'?'COASTAL CUP':'PULSE'", "m.school140?m.kind==='meet'?'VARSITY CUP':'SPIRIT':m.kind==='meet'?'COASTAL CUP':'PULSE'")
edit(2179,"m.site?L[m.site].n:'Palmera Pulse'", "m.site?L[m.site].n:squadName140(m)")
edit(2179,"pre?'Tap the lit pad as the ring closes':n?.special?", "pre?'Tap the lit pad as the ring closes':m.call?.f&&phrase===2?chants140[m.chant140].line:n?.special?")
edit(2179,"const title=m.call?.title||jobs128[m.kind]", "const title=m.call?.title||(m.kind==='try'?'Roster audition':jobs128[m.kind])")
edit(2179,"(m.wide?7.55:5.89)/ar", "(m.wide?8.64:7.85)/ar")
# Recruiting board, application, offer and team-specific fixtures.
section(2179,'function link128(){','function guide128()',part('desk140.js'))
edit(2179,'${onsite?\'\':trip128(c.site)}<div class="actions">', '''${onsite?'':trip128(c.site)}${c.f?chantBoard140(b,c):''}<div class="actions">''')
edit(2179,"return (c?card128(b,c):'')+`<div class=\"stats score128\">", "return (c?card128(b,c):recruitBoard140(b,o))+`<div class=\"stats score128\">")
section(2179,"${action('train',b.signed?", ' (b.signed&&b.set===2?', '''${b.signed?action('train',units128[b.set][0]+' · '+floors128[b.role]):''}${b.signed&&!c&&b.roster140?tile('clock','Find a call',b.school140?'Home games, outreach and Varsity Cup':'Game days, the Coastal Cup and coaching',()=>{o.page='calls';redraw()}):''}</div>`+
 (b.signed&&site!==hall140(b)?trip128(hall140(b)):'')+''')
edit(2179,"rows=week128(day);", "rows=week128(day,b);")
edit(2179," rows.map(c=>{\n  const booked=same128(c,b)", " (rows.length?'':'<div class=\"box\">No home call today. Use the open mat for rehearsal.</div>')+rows.map(c=>{\n  const booked=same128(c,b)")
edit(2179,"${c.kind==='meet'?'$420 prize':money(fee128(b,c.kind))}", "${b.school140?'Varsity':c.kind==='meet'?'$420 prize':money(fee128(b,c.kind))}")
edit(2179,"${pick('Position','role',floors128)}", "${b.trial140||b.offer140?'<div class=\"box\"><small>Application</small><br>'+floors128[b.role]+'</div>':pick('Position','role',floors128)}")
edit(2179,"+'<p>One appearance per day. Arrive up to 30 minutes early. Check-in closes three minutes after call time. Score 50 for the fee or 88 for a crowd bonus. Cup prizes go to the top three.</p>'", "+'<p>One appearance per day. Check in from 30 minutes before to three minutes after the call. '+(b.school140?'These student assignments build campus standing, not wages.':'Score 50 for the fee or 88 for a crowd bonus. Cup prizes go to the top three.')+'</p>'")
edit(2179,'${name}</strong><small>${skill} · ${b.bond[i]}', '${esc(partner140(b,i))}</strong><small>${skill} · ${b.bond[i]}')
edit(2179,'${crew128[b.partner][0]}: “', '${esc(partner140(b,b.partner))}: “')
edit(2179,"${stat('Earned',money(b.earned),'good')}", "${b.school140?stat('Standing',b.boost140+' pts','good'):stat('Earned',money(b.earned),'good')}")
edit(2179," const b=book128(),page=o.page||'floor';", """ const b=o.school===undefined?book128():select140(o.school),page=o.page||'floor';
 o.school=b.school140;if(b.school140&&!enrolled())return closedWest140(b);""")
edit(2179,"<strong>Palmera <i>Pulse</i></strong><span>${b.signed?floors128[b.role]+' · '+units128[b.set][0]:'Westgate · Community squad'}", "<strong>${b.school140?'Westgate <i>Spirit</i>':'Palmera <i>Pulse</i>'}</strong><span>${b.signed?floors128[b.role]+' · '+(b.roster140?units128[b.set][0]:'Alternate'):b.school140?'Student programs · Varsity':'Iron Tide · City squad'}")
edit(2179,"const controls=tabs({floor:'Training',calls:'Bookings',team:'Squad',log:'Record'}", "const controls=tabs({floor:b.signed?'Training':'Tryouts',calls:'Calls',team:'Squad',log:'Record'}")
edit(2179,"page==='team'?roster128(b):log128(b);", "page==='team'?roster128(b)+releaseBoard140(b):log128(b);")
edit(2179,"head+controls+body,btn('Back',back)", "'<div class=\"'+(b.school140?'west140':'pulse140')+'\">'+head+controls+body+'</div>',btn('Back',back)")
edit(2179,'<span>Coach Ellis: “${advice}', '<span>${coach140(b)}: “${advice}')
edit(2179,"'<h3>Coastal Cup · final standings</h3>'+rivals", "'<h3>'+(b.school140?'Varsity':'Coastal')+' Cup · final standings</h3>'+rivals")
edit(2179,"btn('Cheerleading',()=>replace('spirit128')", "btn(b.offer140?'View offer':'Cheerleading',()=>replace('spirit128')")
edit(2179,"panel('Time-out','Palmera Pulse',guide128()", "panel('Time-out',squadName140(book128()),guide128()")
edit(286,'</style>',part('spirit140.css')+'\n</style>')
