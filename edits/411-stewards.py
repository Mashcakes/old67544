after(2179,part('stewards411.js'))
edit(2179,'function leagueScenery(){','''function leagueScenery(){
 if(!watching)for(const id of leagueIds)if(dist(p,L[id])<69&&visible(L[id],48)){
  const f=dayFixture(id);if(now()>=f.start-.5&&now()<f.start&&gamePhase(f)==='soon')drawStaff411(f)
 }''')
edit(2179,'if(glReady)cheeringFans(s);sideline369(s,cast);',"if(glReady)cheeringFans(s);sideline369(s,cast);if(!personal&&s.f.mode==='public')drawStaff411(s.f);")
edit(2987,'accessTick(dt);', 'accessTick(dt);security411(dt);')
edit(2809,'if(opt.bubbles)label409();','if(opt.bubbles){staffLabels411();label409()}')
edit(3009,'return standPrompts409(a)','return staffPrompt411(standPrompts409(a))')
edit(2179,'if(onsite&&inside409(f.id,p))', 'if(onsite&&(inside409(f.id,p)||barred411(f)))')
edit(2179,"const primary=!here?btn('Walk to seats'", "const primary=barred411(f)?btn('Leave stands',()=>walk409(id,level,false,true),'primary grow',!ok,'exit'):!here?btn('Walk to seats'")
edit(2179,'const action=inPlay?()=>walk409(id)', 'const action=inPlay?()=>walk409(id,2,false,barred411(f))')
edit(1293,'for(let a of lot?guests:walkers)add(a);', '''if(!lot){
  const event=dutyNow411(true);if(event)for(const a of crew411(event).staff)add(a)
 }
 for(let a of lot?guests:walkers)add(a);''')
edit(1293,'const callTime=seconds=>seconds*opt.timeScale/120;', 'const callTime=seconds=>seconds*(fixture408()?cityRate63():opt.timeScale/120);')
edit(1293,"else if(s.id.startsWith('driver'))a=G.cars.find", "else if(s.id.startsWith('usher')){const f=dutyNow411(true);if(f)a=crew411(f).staff.find(w=>w.witnessKey===s.id)}\n  else if(s.id.startsWith('driver'))a=G.cars.find")
edit(2179,'<div class="note409">${ic(\'shield\',18)}<span>${!ok?', '''<div class="note409">${ic('shield',18)}<span>${barred411(f)?'Your stand access is suspended until the final whistle.':o.staff411?esc(advice411(f,s)):!ok?''')
