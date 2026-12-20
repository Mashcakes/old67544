# Real errands for the regular sidewalk population. Keep specialist casts,
# witnesses, the title camera, detainees and story actors on their own AI.
before(1169,part('routes250.js'))
after(2922,"for(const a of walkers)if(Number.isInteger(a.wid)&&!a.field&&!a.prom&&!a.guestWalker)a.origin250=coords(a);")
edit(1498,'initCommunity();publicRoomsReset();','initCommunity();prepare250();publicRoomsReset();')
edit(2423,"if(c.face&&typeof c.face===", "readLife250(a,c);\n  if(c.face&&typeof c.face===")
edit(2423,'s.foot=crossers.get(a)?.foot||footState(a);','s.foot=a.local250?.threshold||crossers.get(a)?.foot||footState(a);')
edit(2423,'if(a.atRest&&!rest)markArrival(a);a.atRest=rest;a.gone=rest||!!(a.release>now())', '''if(a.local250&&schedules250()){
    if(p.lot&&!a.lot&&a.local250.at!==p.lot&&!(a.release>now()))skip250(a);
   }else{if(a.atRest&&!rest)markArrival(a);a.atRest=rest;a.gone=rest||!!(a.release>now())}''')
edit(2423,'let rest=mod(h-r.shift,24)>=16,work=mod(h-r.shift,24)<8,held=', '''const shift=a.local250&&schedules250()?a.local250:null;
  let rest=shift?shift.at===shift.home:mod(h-r.shift,24)>=16,work=shift?shift.at===shift.work:mod(h-r.shift,24)<8,held=''')
edit(2423,'if(G.day!==r.lastWork&&mod(h-r.shift,24)>=8&&mod(h-r.shift,24)<19)', 'if(G.day!==r.lastWork&&(shift?h>=shift.end&&workday250(shift,G.day):mod(h-r.shift,24)>=8&&mod(h-r.shift,24)<19))')
edit(2423,'r.lastWork=G.day;if(!held)r.cash=', 'r.lastWork=G.day;if(!held&&(!shift||r.shift250===G.day))r.cash=')
edit(2423,'if(t-streetSurvey>=.48){ambientTime(Math.min(.56,t-streetSurvey));streetSurvey=t}', '''if(t-streetSurvey>=.48){ambientTime(Math.min(.56,t-streetSurvey));streetSurvey=t;
  if(p.lot&&p.lot!==homeId()&&schedules250()&&serviceOpen(L[p.lot])&&!G.access?.forced)localsInside250(L[p.lot])
 }''')
edit(2423,'function pauseCitizen(a,reason){\n if(!a)return;', 'function pauseCitizen(a,reason){\n if(!a)return;if(a.local250)interrupt250(a);')
edit(2924,'function walkStep139(dt){', 'function walkStep139(dt){\n plansLeft250=5;const live250=schedules250();')
edit(2924,'  if(a.inCare||a.inCustody||a.ride||a.atRest)continue;', '''  if(a.local250&&a.atRest&&!a.down&&!a.inCare&&!a.inCustody&&!a.ride&&live250)inside250(a,dt);
  if(a.inCare||a.inCustody||a.ride||a.atRest)continue;''')
edit(2924,"  if(a.flee>worldTime){sp*=2.36", "  if(live250&&a.local250&&!(a.flee>worldTime)&&(!G.heat||dist(a,p)>20)&&step250(a,dt,sp))continue;\n  if(a.flee>worldTime){sp*=2.36")
edit(789,'guests=guests.filter(registerVisitor);', 'guests=guests.filter(registerVisitor);if(schedules250()&&!l.private)localsInside250(l);')
edit(789,'for(let a of guests){\n  if(a.gone', 'for(let a of [...guests]){\n  if(a.local250&&a.atRest&&guest250(a,dt))continue;\n  if(a.gone')
edit(1887,"let l=L[L[p.lot]?.parent67]||L[p.lot];p.lot='';", "let l=L[L[p.lot]?.parent67]||L[p.lot];for(const a of guests)if(a.local250)hide250(a);p.lot='';")
# Exchange numbers without rerolling the new contact's job, shift and home.
edit(849,"const location=(x,v)=>own(L,x)&&!L[x].extra?x:v,work=", "if(!old&&w.local250){const {work,hang,home,start,end}=w.local250;t={...t,work,hang,home,start,end,from250:true}}\n const location=(x,v)=>own(L,x)&&(!L[x].extra||t.from250&&L[x].entry&&!L[x].parent67)?x:v,work=")
edit(849,"intro:true,role:'Local · '+L[work].n,start:9,end:16,", "intro:true,role:'Local · '+L[work].n,from250:!!t.from250,start:num(t.start,9,5,16),end:num(t.end,16,12,23),")
edit(849,'adoptRecord(w,a);','if(w.local250){w.gone=true;delete w.local250.r.at250;delete w.local250;crossers.delete(w);paths147.delete(w)}adoptRecord(w,a);')
edit(849,"+L[d.hang].n+' after 16:00.'", "+L[d.hang].n+' after '+usClock44(d.end)+'.'")
# One conversation resolver for the live dialogue, the interactions sheet
# and the compact accessibility panel. The original relationship pipeline
# still owns gains, boundaries, number exchange and spoken responses.
before(1654,part('talk250.js'))
edit(1654,'function streetHello(a,seen=1){', 'function streetHello(a,seen=1){\n if(a.local250&&!a.memory)return greet250(a);')
edit(1654,"{met:!!a.exchanges,trust:0,love:0,known:[],talks:0}", "{met:!!a.exchanges||!!echo250(a),trust:0,love:0,known:[],talks:0}")
edit(1654," else talkBeat(d,greeting,[canStory65(d)?", " else if(a.local250&&!a.memory&&!busy)talkBeat(d,greeting,[[first?'Introduce myself':'Catch up','day'],[a.lot?'How’s your day?':'Where to?','local250:day'],['Topics','topics']],'wave',first?'First meeting':'Catching up');\n else talkBeat(d,greeting,[canStory65(d)?")
edit(1654," const tabs=[['Talk',talk]];", " if(!busy&&!a.noContact&&(a.local250||known))talk.unshift(['Your plans today?','local250:day'],['A local favorite','local250:favorite']);\n const tabs=[['Talk',talk]];")
edit(1654,"d.said=words78[cmd]||playerLine65(d,cmd)","d.said=phrases250[cmd]||words78[cmd]||playerLine65(d,cmd)")
edit(1654," if(key.startsWith('life113:')){({line,answers", " if(key.startsWith('local250:')||a.local250&&!d.busy&&['day','work','ask59:day'].includes(key)){({line,answers,gain,tagline,tone,memory}=answer250(a,key,repeat))}\n else if(key.startsWith('life113:')){({line,answers")
edit(1654,'}else{a.exchanges=(a.exchanges||0)+1;r.talks++}', '}else{a.exchanges=(a.exchanges||0)+1;r.talks++;if(a.local250)echo250(a,true)}')
edit(1790,'${localLife(w)}${chatBtn}', '${localLife(w)}${chatBtn}${compact250(w,o,say)}')
edit(1169,'||afterWork65(a,d)||cookoutInvite67(a,d)', '||afterWork65(a,d)||cookoutInvite67(a,d)||detour250(a,d)')
edit(1654,"if(a.role==='Staff')return low?", "if(a.role==='Staff'&&p.lot==='pawn')return 'We test everything here. If it’s a loan, keep your slip. We hold it until closing on the due date.';\n if(a.role==='Staff')return low?")
edit(1550,'<h2>Money and shopping</h2>', '<h2>Meet the neighbors</h2><p>Ask a passerby where they’re headed, or open Talk → Your plans today. Ask for a local favorite to mark a place. Friends and neighbors can remember suggestions and tell you how a visit went. Schedules and autonomy control independent trips.</p><h2>Money and shopping</h2>')