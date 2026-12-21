function wardRegion202(a){
 const b=recordOf(a)?.body120;if(!b)return -1;
 const worst=worst120(b);return worst>1?b.parts.findIndex(v=>v.pain===worst):-1
}
function rounds202(m){
 const sick=m.kind==='illness',post=m.kind==='postpartum';
 return [
  ['Intake',.35,0,'Can you tell me what’s bothering you most?',['Physical discomfort','Feeling overwhelmed'],['I’ll flag that for the care team.','We can arrange a quiet visit with a counselor.']],
  [post?'Postnatal check':sick?'Lab review':'Imaging review',.84,1,'What would you like to go over first?',['The findings','Aftercare'],['Let’s look at the chart together.','We’ll send you home with supplies for the rest of your course.']],
  ['Meal service',.55,2,'Would you prefer a warm meal or a cold tray?',['Soup and bread','Fruit and yogurt'],['One warm tray, coming up.','I’ll bring you a cold tray.']],
  [m.aid?'Mobility session':'Recovery session',.94,3,'How are you feeling about getting up?',['Ready to try','Not quite ready'],['Let’s take it at your pace.','That’s fine. We can go over the plan from here.']],
  ['Discharge planning',.57,4,'What should we make sure is clear before you go?',['Recovery plan','Charges'],['Your supplies keep working after you leave. Check Health to follow your progress.','Your share of the bill is '+money(m.cost)+'. You can review the breakdown under Health.']]
 ]
}
function markRound202(m,i,a){
 if(m.rounded202&(1<<i))return;
 m.rounded202=(m.rounded202||0)|(1<<i);m.round202=i+1;
 if(i===2&&a?.need)changeNeed({food:32,water:20,comfort:6},a)
}
function routineRounds202(m,a){
 const until=m.kind==='postpartum'?4:m.grade===3?10:.7,ratio=1-m.stay/until;
 const count=[.13,.32,.57,.78,.987].filter(t=>ratio>=t).length;
 if(a===p&&p.q[0]?.live?.round202!=null&&m.stay>.001)return;
 for(let i=m.round202||0;i<count;i++)markRound202(m,i,a)
}
function nextRound202(){
 const m=careOf(p);if(!onWard202()||suite202()||!m?.stay||p.q.length)return;
 const row=rounds202(m)[m.round202||0];if(!row)return bedRest202();
 const [title,h,i,question,choice,replies]=row,zone=wardRegion202(p),region=zone<0?'your symptoms':'your '+areas120[zone].toLowerCase();
 const intros=[m.ambulance201?'The ambulance crew brought us up to speed. I’m your nurse.':'Welcome to Mercy. Let’s get you settled.',m.kind==='postpartum'?'We’ll check how you’re recovering.':'Let’s go over what we found with '+region+'.','Hi there. You’re next on our meal round.',m.aid?'Your mobility aid is on loan for the rest of your treatment.':'We can take a few minutes together before the next round.','You’ll continue recovering after you leave Mercy.'];
 const v={category:'service',speaker:i===1?'Attending physician':i===3?'Recovery specialist':'Ward nurse',parts:[title,'Check-in',i===2?'Lunch tray':'Updating chart'],lines:[intros[i],question,'I’ll add that to your chart.'],detail:question,choice,replies,seconds:13.4,round202:i};
 if(i!==3&&m.walk202)rise202(false);
 livedStep('duet',title,Math.min(h,Math.max(.004,m.stay-.001)),0,null,v,()=>{
  if(careOf(p)!==m)return;markRound202(m,i,p);
  if(i===0)stress(v.answer?-9:-4);
  if(i===1){if(!v.answer&&zone>=0)msg('Mercy General',areas120[zone]+' · '+body120(p).parts[zone].cause+'. Follow your recovery under Health → Body map.');else stress(-5)}
  if(i===3&&!v.answer&&m.stay){if(!m.walk202)rise202(true);p.bio.stamina=Math.min(100,p.bio.stamina+12);changeNeed({comfort:7})}
  if(i===4)msg('Mercy General',v.answer?'Your account balance is '+money(recordOf(p).debt||0)+'. Open Health → Bills to review it.':treatmentLabel(m)+'. Supplies are included. Follow-up is available at Mercy.');
  changeNeed({comfort:6});saveTimer=38
 })
}
function bedRest202(){
 const m=careOf(p);if(!onWard202()||suite202()||!m?.stay||p.q.length)return;
 rise202(false);livedStep('rest','Rest in the ward',Math.min(1.5,m.stay/1.28+.002),0,null,{category:'solo',sleep:true,seconds:14,parts:['Get comfortable','Resting','Wake up']},()=>{changeNeed({energy:13,comfort:12});stress(-6)})
}
function rise202(stand){
 const m=careOf(p);if(!m?.stay||!onWard202()||suite202()||p.q.length)return;
 const old=m.walk202;m.walk202=stand;p.seated=!stand;camHold=0;shot95=null;
 const pos=stand?freeIndoor(old?p.x:4.55,old?p.z:3.25,'clinic'):{x:4.55,z:1.3};
 Object.assign(p,pos);p.a=stand?0:PI;hudTimer=0;saveTimer=38
}
function roomHint202(){
 if(suite202())return 'Wellness suite · '+Math.round(p.bio.stress)+'% stress';
 const m=careOf(p);return 'Mercy General · '+durationText(m?.stay||0)+' in observation'
}
function roomActions202(){
 if(p.q.length)return [];
 const r=mind202(p),m=careOf(p),talk=r.visit<=now()-3;
 if(suite202())return [['e',talk?'Counseling':'Peer circle',()=>quietActivity202(talk?0:1)],['r','Day room',()=>show('facility')],['v','Check out',leaveSuite202]];
 const name=rounds202(m)[m.round202||0]?.[0]||'Rest';
 return [['e',name,nextRound202],['r','Ward & care',()=>show('facility')],['v',m.walk202?'Return to bed':'Get up',()=>rise202(!m.walk202)]]
}
function roomMenu202(){
 const r=mind202(p),suite=suite202(),m=careOf(p),talk=r.visit<=now()-3;
 const sessions=[['Counseling','30 min · one-to-one'],['Peer circle','45 min · share or listen'],['Guided journal','20 min · write privately'],['Quiet time','15 min · rest on the sofa']];
 const conversation=tile('heart','Counseling',talk?'30 min · one-to-one':'Available '+dayStamp(r.visit+3),()=>counsel202(),'',!talk);
 const content=suite?bar('Stress',p.bio.stress,'#e7b279')+'<p>Pick a session or walk around at your own pace.</p><div class="stack">'+conversation+sessions.slice(1).map(([n,t],i)=>tile(['people','file','moon'][i],n,t,()=>quietActivity202(i+1))).join('')+'</div>':`<div class="box rounds202">${rounds202(m).map(([name,h,i])=>timeFact(name,(m.rounded202||0)&1<<i?'Complete':(m.round202||0)===i?'Up next':'Scheduled')).join('')}</div><p>The team keeps making rounds while you walk, talk or rest. Participate to give feedback and ask questions.</p><div class="stack">${tile('care',rounds202(m)[m.round202||0]?.[0]||'Rest','Join the next round',nextRound202)}${conversation}${tile('moon','Rest in bed','Up to 90 min',bedRest202)}${tile('clock','Sleep to discharge','Let the team handle remaining rounds',fastFacility)}</div>`+medicalProgress(m);
 return panel(suite?'Mercy wellness suite':'Ward 3 · Mercy General',roomHint202(),content,btn('Save / Load',()=>show('saves',{load:false}),'',false,'save')+(suite?btn('Check out',leaveSuite202):'')+btn('Return to room',closeAll,'primary'),'narrow','care')
}
function wardClock202(dt){
 if(!onWard202())return false;
 runAnim=0;walkTarget=null;
 const q=p.q[0];if(q?.live)queueTick(dt);
 else if(walking202())moveRoom202(dt,suite202()?2.57:needsCrutches(p)?1.19:1.9);
 if(!onWard202())return true;
 const nurse=guests.find(a=>a.role==='Staff');
 if(nurse){
  const visit=q?.live?.category==='service',t=worldTime*.23;
  // Approach around the foot of the cot, not through the privacy screen.
  const bedside=visit||!walking202();
  const end=suite202()?{x:-1.58,z:visit?-2.7:-1.88+.48*sin(t)}:bedside?nurse.z<1.62?{x:1.79,z:2.12}:{x:2.97,z:2.26}:nurse.x>1.89?{x:1.62,z:2.17}:{x:1.63,z:-1.38+.62*sin(t)};
  const speed=Math.min(dt*1.98,dist(nurse,end));nurse.a=angle(nurse,speed>.005?end:p);nurse.moving=speed>.005?.67:0;nurse.ph=(nurse.ph||0)+speed*4;
  if(speed>0)moveActor(nurse,sin(nurse.a)*speed,-cos(nurse.a)*speed,.18)
 }
 trafficTick(dt);walkerTick(dt);residentMotion(dt);processReports(dt);streetTick(dt);
 if(!p.q[0]?.elapsed)advance(dt*opt.timeScale/120);
 if(saveTimer>35&&!G.over)queueSave147();return true
}
function moveRoom202(dt,pace){
 const fw=cl((key.w||key.arrowup?1:0)-(key.s||key.arrowdown?1:0)-joy.y,-1,1),lr=cl((key.d||key.arrowright?1:0)-(key.a||key.arrowleft?1:0)+joy.x,-1,1);
 if(Math.hypot(fw,lr)<.14)return false;
 const step=dt*pace*walkRate(p.f);p.a=camYaw+Math.atan2(lr,fw);moveActor(p,sin(p.a)*step,-cos(p.a)*step);walkPhase+=dt*pace*3.24;runAnim=.67;return true
}
