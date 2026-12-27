# Competition brackets are independent of the six-game Westgate rank,
# skill, ratings, transactions and identity presentation. Keep older mixed teams.
after(2179,part('squads386.js'))
edit(286,'</style>',part('squads386.css')+'\n</style>')
edit(790,'team:own(sportNames,v.team)?v.team:',"squad386:branch386(v.squad386),team:own(sportNames,v.team)?v.team:")
edit(1826,'function teamSign(id){', '''function teamSign(id,choice){
 if(!own(sportNames,id)||G.uni?.team===id)return;
 const squad=choose386(choice);''')
edit(1826,"let sign=()=>{if(u.team){resetSeason(u);", "let sign=()=>{if(!enrolled()||G.uni!==u||underContract141()||u.team===id)return;if(u.team){resetSeason(u);")
edit(1826,"u.team=id;campusLog(u,'Joined the '+sportNames[id]+' team.');msg('Coach Rivera','Welcome to Westgate '+sportNames[id]", "u.team=id;u.squad386=squad;const club=brackets386[squad]+' '+sportNames[id];campusLog(u,'Joined the '+club+' team.');msg('Coach Rivera','Welcome to Westgate '+club")
edit(1826,"select('Sport',id,sportNames,x=>{o.id=x;redraw()})+info+travel+venueLeague(id)","select('Sport',id,sportNames,x=>{o.id=x;redraw()})+info+registration386(o,id,team)+travel+venueLeague(id)")
edit(1826,"u?teamSign(id):show('uni',{} )".replace('{} )','{})'),"u?teamSign(id,o.squad386):show('uni',{})")
edit(1826,"studentList().filter(a=>(DEF[a.id].i%2?'pitch':'court')===id).map(a=>btn", 'students386(id,u.squad386).map(a=>btn')
edit(2179,'const f={id,day,hour,fixed75:', "const f={id,day,hour,squad386:['woman','man','open'][mod(day-1+index,3)],fixed75:")
edit(2179,'return {id,day:G.day,names,tier369:varsity?', '''const squad386=school&&u?.team===id?branch386(u.squad386):'open';
 const mates386=school&&u?.team===id?students386(id,squad386).map(a=>a.id):[];
 return {id,day:G.day,names,squad386,mates386,tier369:varsity?''')
edit(2179,"for(const a of studentList())if(a!==p&&!unavailable(a)&&!silenced(a)&&(f.id==='stadium'?a.f.likes.includes('Sports')||a.id==='dante':(DEF[a.id].i%2?'pitch':'court')===f.id))", "for(const key of f.mates386||[]){const a=G.people[key];if(a&&!a.dead&&!a.down&&!a.ward&&!silenced(a))")
edit(2179,"recallMoment(a,'Played for Westgate · '+d.name)}", "recallMoment(a,'Played for Westgate · '+brackets386[f.squad386]+' '+d.name)}}")
edit(2179,"id:r.id,day:int(r.day),owner:r.owner,mode:valid(r.mode", "id:r.id,day:int(r.day),owner:r.owner,squad386:branch386(r.squad386),mode:valid(r.mode")
edit(2179,'list.push({id:f.id,owner:p.id,day:f.day,mode:f.mode,score:box.score','list.push({id:f.id,owner:p.id,day:f.day,squad386:branch386(f.squad386),mode:f.mode,score:box.score')
edit(2179,"return {role:field('role',0,1),tapes:","return {squad386:branch386(x?.squad386),role:field('role',0,1),tapes:")
edit(2179,'return {id,day:h.day,names,tier369:trial?', 'return {id,day:h.day,names,squad386:branch386(d.squad386),tier369:trial?')
edit(2179,'if(free)body+=prospect141(c,d,o);',"if(free)body+=proPick386(c,d)+prospect141(c,d,o);")
edit(2179,'<small>${level} · ${sport.name}</small>','<small>${level} · ${brackets386[branch386(d.squad386)]} ${sport.name}</small>')
edit(2179,"r.score.join(' – ')+' · '+r.mode", "r.score.join(' – ')+' · '+brackets386[branch386(r.squad386)]+' '+r.mode")
edit(2179,"<span class=\"league369\"><span>${d.name}</span>","<span class=\"league369\"><span>${brackets386[f.squad386]} ${d.name}</span>")
edit(2179,"<small>${tier}</small><h3>${coach}","<small>${tier} · ${brackets386[branch386(school?u.squad386:d.squad386)]}</small><h3>${coach}")
edit(2179,"line352(leagueDefs[v.id].name+' · '+short227(v.day)","line352(brackets386[branch386(v.squad386)]+' '+leagueDefs[v.id].name+' · '+short227(v.day)")
edit(2179,"${ic('trophy',14)} ${d.name}</span>", "${ic('trophy',14)} ${brackets386[branch386(f.squad386)]} ${d.name}</span>")
edit(2179,'${spanLabel(f.hours)}</div></div><div class="stats">', '${spanLabel(f.hours)}</div></div>${teamList386(f,true)}<div class="stats">')
edit(2179,'body+=review369(f,b);if(f.report141)', 'body+=teamList386(f,!pub)+review369(f,b);if(f.report141)')
# Preview, field actors, replays and the contact list use the same roster.
section(2179,' const d=leagueDefs[f.id],team=[];let r=rng(f.roster141??(f.seed+92994));', '   const own=personal&&!side&&!i;', ''' const d=leagueDefs[f.id],team=[],branch=branch386(f.squad386);
 for(let side=0;side<2;side++){
  const members=[];
  for(let i=0;i<d.count;i++){
   const student=personal&&!side&&i?G.people[f.mates386?.[i-1]]:null;
   const face=personal&&!side&&!i?p.f:student?.f||member386(f,branch,side,i);
''')
# Opt-in introductions use players' chosen names and pronouns. Trust and
# relationship memory still follow the normal conversation budget.
edit(1654,"  page('Interests',['Their hobbies'", "  if(!a.noContact)page('Introductions',['Share pronouns','ask59:pron386'],teamMate386(a)&&['Talk team plans','ask59:team386']);\n  page('Interests',['Their hobbies'")
edit(1654,"life=collect('Interests','Trust');", "life=collect('Introductions','Interests','Trust');")
edit(1654,"return {share322:'I’ve got a little extra.","return {pron386:'I use '+pronOf(p.f)+'. How should I introduce you?',team386:'How do you feel about our next game?',share322:'I’ve got a little extra.")
edit(1654,"switch(key.slice(6)){\n  case 'day':", """switch(key.slice(6)){
  case 'pron386':{
   tagline='Introductions';memory='Shared introductions · '+pronOf(f);
   line=low?'Just '+shortName(a)+' is fine for now.':(friend?'Thanks for asking. ':'')+'I’m '+shortName(a)+'. My pronouns are '+pronOf(f)+'.';
   if(low){gain=0;memory=''}
   answers=[['Nice to meet you','kind'],teamMate386(a)&&!low?['Talk team plans','ask59:team386']:again,['Topics','topics']];break
  }
  case 'team386':{
   if(!teamMate386(a)){line='I’m not on that team right now.';gain=0;break}
   const u=G.uni;tagline=brackets386[branch386(u.squad386)]+' '+sportNames[u.team];
   line=low?'I’m taking a recovery day. Let’s talk after practice.':u.played===G.day?'Let’s review the film before the next game.':u.trained===G.day?'Good practice today. Save some energy for the game.':'Meet me at '+L[u.team].n+'. We could work on '+drill369(u.team,false)[0].toLowerCase()+'.';
   memory='Talked about Westgate · '+tagline;answers=[['Sounds good','kind'],['How are you?','ask59:day'],['Topics','topics']];break
  }
  case 'day':""")