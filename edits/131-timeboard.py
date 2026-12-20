# Derive the shortcuts from the actual appointments, not a second calendar.
# No teleporting, free shifts or suppressing consequential late arrivals.
edit(1576,"add('concert',m[0],'music',m[1],m[1]+1.5", "add('concert',m[0],'music',m[1],m[1]+.5")
edit(1576,"set.venue,'shift')", "set.venue,'due')")
edit(1576,"if(id==='concert'&&artist49().booking)", """if(id==='leave131'){if(w.lot&&L[w.lot]){openMap(w.lot);toast('Time to leave · '+dayStamp(w.start131))}else show('calendar');return}
 if(id==='pause131'){toast('Time for a break. Check your needs before continuing.');show('life');return}
 if(id==='cheer128')return show('spirit128',{page:'calls'});
 if(id==='event'&&L[w.lot])return openMap(w.lot);
 if(id==='concert'&&artist49().booking)""")
edit(1576,"show('waitPlan',{end:t?.from??now()+h,key:t?.key||''", "show('waitPlan',{end:t?.from??now()+h,start131:t?.from??now()+h,target131:t?.key||'',key:t?.key||''")
edit(1576,' if(!early)html+=', ''' if(o.target131&&l&&o.start131-now()>.26)html+=early131(o);
 if(!early)html+=''')
edit(1576,"if(conflict.length)warnings.push", """if(bad&&w.shortAt>now()+.09)html+=btn('Simulate until '+dayStamp(w.shortAt)+' · take a break',()=>beginWait({...o,key:'pause131',end:w.shortAt},false),'fill',!early,'clock');
 if(conflict.length)warnings.push""")
edit(1576,'function waitScreen(){',part('agenda131.js')+'\nfunction waitScreen(){')
section(1576,' let next=dailySlots(G.day).find(t=>t.from>now()', '<h3 class="wait-label">Wait until', ''' const ready=canWaitHere();
 return panel('Pass time',dayStamp(now()),`${!ready?'<p>Park and finish your current activity before waiting.</p>':''}${agenda131()}
''')
edit(1573,"${tile('save','Save / Load'", "${tile('clock','Pass time','Wait for a shift, gig or event',()=>show('wait'))}${tile('save','Save / Load'")
edit(1646,"${body}`,btn('Back',back,'fill')", "${nextLink131(tab)}${body}`,btn('Back',back,'fill')")
edit(1643,".map(([k,n,d])=>tile(k==='race'?'flag':'job',n,d,()=>openMap(k),tag(Math.round(dist(outside(),L[k]))+'m')))",".map(([k,n,d])=>sideJob131(k,n,d))")
edit(2179,'const check=wait&&onsite&&c.day===G.day;', 'const check=wait;')
section(2179,'function wait128(c){','// One venue check', '''function wait128(c){
 const t=dailySlots(c.day).find(v=>v.key==='cheer128');if(!t||!same128(c,book128())||t.from<=now())return;
 waitForTime(t.from-now(),t)
}''')
edit(2993,"if(liveQuestion())return responseActionsLive();", """if(p.q[0]?.live?.onStage&&p.q[0].elapsed)return [...(liveQuestion()?responseActionsLive():[]),['b','Simulate set',simulateSet131],['r','Stop set',()=>{p.q.shift();hudTimer=0}]];
if(liveQuestion())return responseActionsLive();""")
edit(3038,"if(k===' '&&p.q[0]?.elapsed)","if(k==='b'&&p.q[0]?.live?.onStage)return simulateSet131();if(k===' '&&p.q[0]?.elapsed)")
edit(1551,'Choose Wait for shift in Work,', 'Open Pass time from Pause or the Work calendar shortcut. Select any scheduled start to simulate or wait in place, or stop 15, 30 or 60 minutes early for travel. Press B during a live gig to simulate the remaining set. Choose Wait for shift in Work,')
edit(286,'</style>',part('agenda131.css')+'\n</style>')
# Attach the lower lip to the side profile on the seated head as well as
# the standing and speaking rigs. Keep the opening and smile animated.
edit(2554,"if(open>.005)box(0,mouth", "oval(0,mouth-.001,-.126,.064,.034,.036,f.pal.skin,7);\n if(open>.005)box(0,mouth")
